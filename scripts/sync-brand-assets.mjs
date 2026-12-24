#!/usr/bin/env node

/**
 * Cobalt Brand Asset Single-Source Sync & Integrity Gate.
 *
 * Canonical masters live in assets/. Derived copies across extension, showcase,
 * and OpenCode plugin packages must stay byte-identical.
 *
 * Usage:
 *   node scripts/sync-brand-assets.mjs --check   # verify hashes/dimensions (CI)
 *   node scripts/sync-brand-assets.mjs --write   # regenerate derived copies
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PLUGIN_ROOT = path.resolve(__dirname, '..');

export const BRAND_MASTERS = {
  svg: 'assets/logo.svg',
  logoPng: 'assets/logo.png',
  iconPng: 'assets/icon.png'
};

export const BRAND_SYNC_TARGETS = [
  { master: 'svg', target: '.opencode/plugins/cobalt/assets/logo.svg' },
  { master: 'logoPng', target: '.opencode/plugins/cobalt/assets/logo.png' },
  { master: 'iconPng', target: '.opencode/plugins/cobalt/assets/icon.png' },
  { master: 'logoPng', target: 'extensions/vscode/icon.png' },
  { master: 'logoPng', target: 'showcase/cobalt-logo.png' }
];

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

export function validatePng(filePath) {
  const violations = [];
  if (!fs.existsSync(filePath)) {
    violations.push(`missing PNG: ${filePath}`);
    return violations;
  }
  const buffer = fs.readFileSync(filePath);
  const signature = '89504e470d0a1a0a';
  if (buffer.length < 24 || buffer.subarray(0, 8).toString('hex') !== signature) {
    violations.push(`invalid PNG signature: ${filePath}`);
    return violations;
  }
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  if (width <= 0 || height <= 0 || width !== height) {
    violations.push(`PNG must be square with positive dimensions: ${filePath} (${width}x${height})`);
  }
  return violations;
}

export function validateSvg(filePath) {
  const violations = [];
  if (!fs.existsSync(filePath)) {
    violations.push(`missing SVG: ${filePath}`);
    return violations;
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  if (!/<svg\b[^>]*\bviewBox="/i.test(raw)) violations.push(`SVG missing viewBox: ${filePath}`);
  if (!/<\/svg>\s*$/i.test(raw)) violations.push(`SVG not properly closed: ${filePath}`);
  return violations;
}

export function validateBrandMasters(rootDir = PLUGIN_ROOT) {
  const violations = [];
  for (const relativePath of Object.values(BRAND_MASTERS)) {
    const fullPath = path.join(rootDir, relativePath);
    if (relativePath.endsWith('.png')) violations.push(...validatePng(fullPath));
    else violations.push(...validateSvg(fullPath));
  }
  return violations;
}

export function checkBrandAssets(rootDir = PLUGIN_ROOT) {
  const violations = validateBrandMasters(rootDir);
  for (const { master, target } of BRAND_SYNC_TARGETS) {
    const masterPath = path.join(rootDir, BRAND_MASTERS[master]);
    const targetPath = path.join(rootDir, target);
    if (!fs.existsSync(masterPath) || !fs.existsSync(targetPath)) {
      violations.push(`brand sync target missing: ${target}`);
      continue;
    }
    if (sha256(masterPath) !== sha256(targetPath)) {
      violations.push(`brand asset drift: ${target} differs from ${BRAND_MASTERS[master]} (run npm run brand:sync)`);
    }
  }
  return violations;
}

export function syncBrandAssets(rootDir = PLUGIN_ROOT) {
  const violations = validateBrandMasters(rootDir);
  if (violations.length > 0) return { copied: [], violations };
  const copied = [];
  for (const { master, target } of BRAND_SYNC_TARGETS) {
    const masterPath = path.join(rootDir, BRAND_MASTERS[master]);
    const targetPath = path.join(rootDir, target);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    const needsCopy = !fs.existsSync(targetPath) || sha256(masterPath) !== sha256(targetPath);
    if (needsCopy) {
      fs.copyFileSync(masterPath, targetPath);
      copied.push(target);
    }
  }
  return { copied, violations: checkBrandAssets(rootDir) };
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const writeMode = process.argv.includes('--write');
  if (checkOnly) {
    const violations = checkBrandAssets(PLUGIN_ROOT);
    if (violations.length > 0) {
      console.error('Cobalt brand asset check FAILED:');
      for (const violation of violations) console.error(`  - ${violation}`);
      process.exit(1);
    }
    console.log('Cobalt brand assets are synchronized and valid.');
    return;
  }
  if (!writeMode) {
    console.error('Usage: node scripts/sync-brand-assets.mjs --check | --write');
    process.exit(1);
  }
  const result = syncBrandAssets(PLUGIN_ROOT);
  if (result.violations.length > 0) {
    for (const violation of result.violations) console.error(`  - ${violation}`);
    process.exit(1);
  }
  console.log(result.copied.length > 0
    ? `Synchronized ${result.copied.length} brand asset(s): ${result.copied.join(', ')}`
    : 'Brand assets already synchronized.');
}

const isDirectExecution = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isDirectExecution) main();
