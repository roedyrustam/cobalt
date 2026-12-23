#!/usr/bin/env node

/**
 * Removes generated runtime state and temporary artifacts without touching
 * versioned source files. Supports --dry-run for previews.
 *
 * Usage:
 *   node scripts/clean.mjs [--dry-run]
 *   npm run clean
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const RUNTIME_DIRS = [
  '.agents/cache',
  '.agents/graph',
  '.agents/memory',
  '.agents/telemetry',
  '.agents/worktrees',
  '.test-bridge-cli-tmp',
  'coverage',
  'dist',
  'build'
];

const WALK_PATTERNS = [
  { dir: '__pycache__', type: 'dir' },
  { ext: '.pyc', type: 'file' },
  { ext: '.pyo', type: 'file' },
  { ext: '.tmp', type: 'file' },
  { ext: '.vsix', type: 'file' },
  { ext: '.tgz', type: 'file' }
];

function collectMatching(dir, matches) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '__pycache__') {
        matches.push(fullPath);
        continue;
      }
      collectMatching(fullPath, matches);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (WALK_PATTERNS.some((pattern) => pattern.type === 'file' && pattern.ext === ext)) {
        matches.push(fullPath);
      }
    }
  }
}

function main() {
  const dryRun = process.argv.includes('--dry-run');
  const targets = new Set();

  for (const rel of RUNTIME_DIRS) {
    const fullPath = path.join(ROOT, rel);
    if (fs.existsSync(fullPath)) targets.add(path.resolve(fullPath));
  }

  for (const entry of fs.readdirSync(ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && /^\.(test|tmp)-/.test(entry.name)) {
      targets.add(path.resolve(ROOT, entry.name));
    }
  }

  const walkedMatches = [];
  collectMatching(ROOT, walkedMatches);
  for (const match of walkedMatches) {
    const resolved = path.resolve(match);
    const insideTarget = [...targets].some((target) => resolved === target || resolved.startsWith(target + path.sep));
    if (!insideTarget) targets.add(resolved);
  }

  let removedDirs = 0;
  let removedFiles = 0;
  for (const target of targets) {
    const stat = fs.existsSync(target) ? fs.lstatSync(target) : null;
    if (!stat) continue;
    if (dryRun) {
      if (stat.isDirectory()) removedDirs++;
      else removedFiles++;
      console.log(`[dry-run] ${path.relative(ROOT, target)}`);
      continue;
    }
    if (stat.isDirectory()) {
      fs.rmSync(target, { recursive: true, force: true });
      removedDirs++;
    } else {
      fs.rmSync(target, { force: true });
      removedFiles++;
    }
    console.log(`removed ${path.relative(ROOT, target)}`);
  }

  const verb = dryRun ? 'Would remove' : 'Removed';
  console.log(`${verb} ${removedDirs} director${removedDirs === 1 ? 'y' : 'ies'} and ${removedFiles} file${removedFiles === 1 ? '' : 's'}.`);
}

main();
