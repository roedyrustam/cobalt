#!/usr/bin/env node

/**
 * Deterministic CycloneDX 1.5 SBOM generator for @rudyrustam/cobalt.
 *
 * Reads package-lock.json (lockfileVersion 3) and emits a reproducible SBOM
 * suitable for supply-chain verification and release evidence.
 *
 * Usage:
 *   node scripts/generate-sbom.mjs [--output <path>] [--print]
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PLUGIN_ROOT = path.resolve(__dirname, '..');

function toUuidFromHash(hex) {
  const h = hex.slice(0, 32).split('');
  h[12] = '4';
  h[16] = ((parseInt(h[16], 16) & 0x3) | 0x8).toString(16);
  const s = h.join('');
  return `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20, 32)}`;
}

function npmPurl(name, version) {
  const encoded = name.startsWith('@')
    ? `@${encodeURIComponent(name.slice(1))}`
    : encodeURIComponent(name);
  return `pkg:npm/${encoded}@${version}`;
}

function npmIntegrityToCycloneDxHash(integrity) {
  if (typeof integrity !== 'string') return null;
  const [algorithm, value] = integrity.split('-', 2);
  if (!algorithm || !value || !['sha512', 'sha384', 'sha256', 'sha1'].includes(algorithm)) return null;
  try {
    const hex = Buffer.from(value, 'base64').toString('hex');
    return { alg: `SHA-${algorithm.replace('sha', '')}`, content: hex };
  } catch {
    return null;
  }
}

export function generateSbom(rootDir = PLUGIN_ROOT) {
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
  const lock = JSON.parse(fs.readFileSync(path.join(rootDir, 'package-lock.json'), 'utf8'));
  const packages = lock.packages || {};

  const components = [];
  const depMap = new Map();

  for (const [lockPath, info] of Object.entries(packages)) {
    if (!lockPath || !info || !info.version) continue;
    const name = info.name || lockPath.replace(/^node_modules\//, '').replace(/\/node_modules\//g, '/');
    if (!lockPath.startsWith('node_modules/')) continue;
    const purl = npmPurl(name, info.version);
    const component = {
      type: 'library',
      'bom-ref': purl,
      name,
      version: info.version,
      purl
    };
    if (info.license) component.licenses = [{ license: { name: info.license } }];
    if (info.resolved) component.externalReferences = [{ type: 'distribution', url: info.resolved }];
    const hash = npmIntegrityToCycloneDxHash(info.integrity);
    if (hash) component.hashes = [hash];

    const depRefs = [];
    for (const depName of Object.keys(info.dependencies || {})) {
      const targetKey = `${lockPath}/node_modules/${depName}`;
      const nested = packages[targetKey];
      const top = packages[`node_modules/${depName}`];
      const resolved = nested || top;
      if (resolved?.version) depRefs.push(npmPurl(depName, resolved.version));
    }
    if (depRefs.length > 0) depMap.set(purl, depRefs.sort());
    components.push(component);
  }
  components.sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));

  const rootRef = npmPurl(pkg.name, pkg.version);
  const rootDeps = Object.keys(pkg.dependencies || {}).map((depName) => {
    const resolved = packages[`node_modules/${depName}`];
    return resolved?.version ? npmPurl(depName, resolved.version) : depName;
  }).sort();
  depMap.set(rootRef, rootDeps);

  const canonical = JSON.stringify({ name: pkg.name, version: pkg.version, components, depMap: [...depMap.entries()] });
  const digest = crypto.createHash('sha256').update(canonical).digest('hex');

  const bom = {
    bomFormat: 'CycloneDX',
    specVersion: '1.5',
    serialNumber: `urn:uuid:${toUuidFromHash(digest)}`,
    version: 1,
    metadata: {
      tools: {
        components: [{ type: 'application', name: 'cobalt-sbom-generator', version: pkg.version }]
      },
      component: {
        type: 'application',
        'bom-ref': rootRef,
        name: pkg.name,
        version: pkg.version,
        licenses: [{ license: { id: pkg.license || 'MIT' } }],
        purl: rootRef,
        externalReferences: pkg.repository?.url
          ? [{ type: 'vcs', url: pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '') }]
          : []
      }
    },
    components,
    dependencies: [...depMap.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([ref, dependsOn]) => ({ ref, dependsOn }))
  };
  return bom;
}

function main() {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--output');
  const outputFile = outIdx !== -1 ? path.resolve(args[outIdx + 1] || 'sbom.cdx.json') : path.join(PLUGIN_ROOT, 'sbom.cdx.json');
  const bom = generateSbom(PLUGIN_ROOT);
  const json = JSON.stringify(bom, null, 2) + '\n';
  if (args.includes('--print')) {
    process.stdout.write(json);
    return;
  }
  fs.writeFileSync(outputFile, json, 'utf8');
  console.log(`CycloneDX SBOM written to ${outputFile} (${bom.components.length} components)`);
}

const isDirectExecution = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isDirectExecution) main();
