#!/usr/bin/env node

/**
 * Synchronizes GitHub repository metadata (description, homepage, topics)
 * from `.github/repo-metadata.json` using the GitHub CLI.
 *
 * Usage:
 *   node scripts/optimize-repo-metadata.mjs [--dry-run]
 *   npm run repo:optimize
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const METADATA_PATH = path.join(PLUGIN_ROOT, '.github', 'repo-metadata.json');
const PACKAGE_PATH = path.join(PLUGIN_ROOT, 'package.json');

const TOPIC_PATTERN = /^[a-z0-9][a-z0-9-]{0,49}$/;

function fail(message) {
  console.error(`repo-metadata: ${message}`);
  process.exit(1);
}

function runGh(args, options = {}) {
  const result = spawnSync('gh', args, {
    cwd: PLUGIN_ROOT,
    encoding: 'utf8',
    stdio: options.capture === false ? 'inherit' : ['ignore', 'pipe', 'pipe']
  });
  if (result.error) {
    fail(`GitHub CLI unavailable: ${result.error.message}`);
  }
  if (result.status !== 0) {
    const detail = (result.stderr || result.stdout || '').trim();
    fail(`gh ${args.slice(0, 2).join(' ')} failed: ${detail || `exit ${result.status}`}`);
  }
  return (result.stdout || '').trim();
}

export function validateRepoMetadata(metadata, packageJson = null) {
  const violations = [];
  if (!metadata || typeof metadata !== 'object') return ['metadata must be a JSON object'];
  if (typeof metadata.description !== 'string' || metadata.description.length === 0) {
    violations.push('description is required');
  } else if (metadata.description.length > 350) {
    violations.push(`description exceeds 350 characters (${metadata.description.length})`);
  }
  if (typeof metadata.homepage !== 'string' || !/^https:\/\//.test(metadata.homepage)) {
    violations.push('homepage must be an https URL');
  }
  if (!Array.isArray(metadata.topics) || metadata.topics.length === 0) {
    violations.push('topics must be a non-empty array');
  } else {
    if (metadata.topics.length > 20) violations.push(`topics exceeds GitHub limit of 20 (${metadata.topics.length})`);
    const seen = new Set();
    for (const topic of metadata.topics) {
      if (typeof topic !== 'string' || !TOPIC_PATTERN.test(topic)) {
        violations.push(`invalid topic '${topic}' (lowercase alphanumeric and hyphen, 1-50 chars)`);
      }
      if (seen.has(topic)) violations.push(`duplicate topic '${topic}'`);
      seen.add(topic);
    }
  }
  if (packageJson && Array.isArray(packageJson.keywords) && Array.isArray(metadata.topics)) {
    const keywordSet = new Set(packageJson.keywords);
    for (const topic of metadata.topics) {
      if (!keywordSet.has(topic)) {
        violations.push(`topic '${topic}' missing from package.json keywords`);
      }
    }
  }
  return violations;
}

function main() {
  const dryRun = process.argv.includes('--dry-run');
  const metadata = JSON.parse(fs.readFileSync(METADATA_PATH, 'utf8'));
  const packageJson = JSON.parse(fs.readFileSync(PACKAGE_PATH, 'utf8'));

  const violations = validateRepoMetadata(metadata, packageJson);
  if (violations.length > 0) {
    for (const violation of violations) console.error(`  - ${violation}`);
    fail(`metadata validation failed with ${violations.length} violation(s)`);
  }

  const repo = metadata.repository || JSON.parse(runGh(['repo', 'view', '--json', 'nameWithOwner'])).nameWithOwner;
  const currentView = JSON.parse(runGh(['repo', 'view', repo, '--json', 'description,homepageUrl']));
  const currentTopicsRaw = runGh(['api', `repos/${repo}/topics`]);
  const currentTopics = JSON.parse(currentTopicsRaw).names || [];

  const desiredTopics = [...metadata.topics];
  const added = desiredTopics.filter((topic) => !currentTopics.includes(topic));
  const removed = currentTopics.filter((topic) => !desiredTopics.includes(topic));
  const descriptionChanged = (currentView.description || '') !== metadata.description;
  const homepageChanged = (currentView.homepageUrl || '') !== metadata.homepage;

  const plan = {
    repository: repo,
    description: descriptionChanged ? metadata.description : '(unchanged)',
    homepage: homepageChanged ? metadata.homepage : '(unchanged)',
    addedTopics: added,
    removedTopics: removed,
    totalTopics: desiredTopics.length
  };

  if (dryRun) {
    console.log(JSON.stringify({ dryRun: true, ...plan }, null, 2));
    return;
  }

  if (!descriptionChanged && !homepageChanged && added.length === 0 && removed.length === 0) {
    console.log(`Repository metadata already optimized for ${repo} (${desiredTopics.length} topics).`);
    return;
  }

  const args = ['repo', 'edit', repo];
  if (descriptionChanged) args.push('--description', metadata.description);
  if (homepageChanged) args.push('--homepage', metadata.homepage);
  for (const topic of added) args.push('--add-topic', topic);
  for (const topic of removed) args.push('--remove-topic', topic);
  runGh(args, { capture: false });

  console.log(`Optimized ${repo}: ${descriptionChanged ? 'description updated' : 'description unchanged'}, ${homepageChanged ? 'homepage updated' : 'homepage unchanged'}, +${added.length}/-${removed.length} topics (${desiredTopics.length} total).`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]).endsWith('optimize-repo-metadata.mjs');
if (isMain) main();
