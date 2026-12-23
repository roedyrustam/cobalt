#!/usr/bin/env node

/**
 * Generates all 9 IDE root rule entrypoints from the canonical `rules/AGENTS.md`,
 * plus the Kiro Power steering mirror when `dev.kiro/` is present.
 * Usage:
 *   node scripts/sync-rule-files.mjs           # write drifted/missing targets
 *   node scripts/sync-rule-files.mjs --check   # exit 1 on any drift, no writes
 *   node scripts/sync-rule-files.mjs --dry-run # show pending writes
 */

import fs from 'node:fs';
import path from 'node:path';
import { PLUGIN_ROOT } from './lib/metadata.mjs';
import { checkRuleFiles, syncRuleFiles, CANONICAL_RULE_FILE, hashRuleText, readCanonicalRule } from './lib/rule-files.mjs';

export { checkRuleFiles, syncRuleFiles };

const KIRO_STEERING_RELS = [
  path.join('dev.kiro', 'steering', 'cobalt-core.md'),
  path.join('.kiro', 'steering', 'cobalt-core.md')
];

function parseRoot(args) {
  const idx = args.indexOf('--dir');
  if (idx !== -1 && args[idx + 1]) return path.resolve(args[idx + 1]);
  return PLUGIN_ROOT;
}

function inspectKiroSteerings(rootDir) {
  const canonicalHash = hashRuleText(readCanonicalRule(rootDir));
  const results = [];
  for (const rel of KIRO_STEERING_RELS) {
    const parent = path.join(rootDir, path.dirname(rel).split(path.sep)[0]);
    if (!fs.existsSync(parent)) continue;
    const targetPath = path.join(rootDir, rel);
    const drifted = !fs.existsSync(targetPath) || hashRuleText(fs.readFileSync(targetPath, 'utf8')) !== canonicalHash;
    results.push({ rel: rel.replace(/\\/g, '/'), targetPath, drifted });
  }
  return results;
}

function syncKiroSteerings(rootDir, dryRun) {
  const states = inspectKiroSteerings(rootDir);
  for (const state of states) {
    if (!state.drifted || dryRun) continue;
    fs.mkdirSync(path.dirname(state.targetPath), { recursive: true });
    fs.writeFileSync(state.targetPath, readCanonicalRule(rootDir), 'utf8');
  }
  return states;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]).endsWith('sync-rule-files.mjs');
if (isMain) {
  const args = process.argv.slice(2);
  const rootDir = parseRoot(args);
  const checkOnly = args.includes('--check');
  const dryRun = checkOnly || args.includes('--dry-run');

  if (checkOnly) {
    const report = checkRuleFiles(rootDir);
    const kiroStates = inspectKiroSteerings(rootDir);
    const steeringDrifts = kiroStates.filter((state) => state.drifted);
    const steeringDrifted = steeringDrifts.length > 0;
    console.log(`Rule parity check (${report.canonicalFile} -> ${report.checkedCount} targets, hash ${report.canonicalHash})`);
    if (!report.inSync || steeringDrifted) {
      for (const rel of report.driftedFiles) {
        console.error(`  DRIFT: ${rel}`);
      }
      for (const state of steeringDrifts) console.error(`  DRIFT: ${state.rel}`);
      console.error('Run `npm run sync:rules` to regenerate all rule entrypoints.');
      process.exit(1);
    }
    console.log(`All ${report.checkedCount} IDE rule entrypoints${kiroStates.length ? ' + Kiro steering mirrors' : ''} are in sync.`);
  } else {
    const report = syncRuleFiles(rootDir, { dryRun });
    const kiroStates = syncKiroSteerings(rootDir, dryRun);
    const kiroDrifts = kiroStates.filter((state) => state.drifted);
    const action = dryRun ? 'would update' : 'updated';
    console.log(`Canonical rule: ${report.canonicalFile} (${report.canonicalHash})`);
    console.log(`Targets checked: ${report.checkedCount}; ${action}: ${report.driftedFiles.length + kiroDrifts.length}`);
    for (const rel of report.driftedFiles) {
      console.log(`  ${action}: ${rel}`);
    }
    for (const state of kiroDrifts) console.log(`  ${action}: ${state.rel}`);
    if (!dryRun && report.driftedFiles.length === 0 && kiroDrifts.length === 0) {
      console.log('All IDE rule entrypoints already in sync.');
    }
  }
}
