#!/usr/bin/env node

/**
 * Cobalt Metadata & Single-Source-of-Truth Sync Verifier
 * Fails CI if package.json, plugin.json, CATALOG.json, MCP server, sidecar, or hooks drift in version or skill count.
 */

import fs from 'node:fs';
import path from 'node:path';
import { getEcosystemMetadata, PLUGIN_ROOT } from './lib/metadata.mjs';
import { SKILL_GUARD_RULES } from './rules/index.mjs';
import { SKILL_DOMAIN_MAP, SKILL_ALIASES } from './lib/domain-catalog.mjs';
import { checkRuleFiles } from './lib/rule-files.mjs';
import { checkBrandAssets } from './sync-brand-assets.mjs';
import { TOOLS } from './mcp/tool-registry.mjs';
import { summarizeToolTiers } from './mcp/tool-permissions.mjs';
import { auditSkillSafety } from './audit-skill-safety.mjs';

export function checkDocumentVersions(rootDir, version) {
  const violations = [];
  const docVersionChecks = [
    { rel: 'PRD.md', pattern: /\*\*Version\*\*:\s*([0-9]+\.[0-9]+\.[0-9]+)/, label: '**Version**' },
    { rel: 'DOCUMENTATION.md', pattern: /\*\*Release\*\*:\s*([0-9]+\.[0-9]+\.[0-9]+)/, label: '**Release**' },
    { rel: 'README.md', pattern: /^#\s+.*Cobalt\s+v([0-9]+\.[0-9]+\.[0-9]+)/m, label: 'title version' }
  ];
  for (const check of docVersionChecks) {
    const fullPath = path.join(rootDir, check.rel);
    if (!fs.existsSync(fullPath)) continue;
    const raw = fs.readFileSync(fullPath, 'utf8');
    const match = raw.match(check.pattern);
    if (!match) {
      violations.push(`${check.rel} missing ${check.label} (expected ${version})`);
    } else if (match[1] !== version) {
      violations.push(`${check.rel} ${check.label} (${match[1]}) !== package.json (${version})`);
    }
  }

  const securityPath = path.join(rootDir, 'SECURITY.md');
  if (fs.existsSync(securityPath)) {
    const securityRaw = fs.readFileSync(securityPath, 'utf8');
    const supportedMatch = securityRaw.match(/\|\s*([0-9]+\.[0-9]+)\.x\s*\|\s*:white_check_mark:/);
    const expectedSeries = version.split('.').slice(0, 2).join('.');
    if (!supportedMatch) {
      violations.push(`SECURITY.md missing supported version series row (expected ${expectedSeries}.x)`);
    } else if (supportedMatch[1] !== expectedSeries) {
      violations.push(`SECURITY.md supported version series (${supportedMatch[1]}.x) !== package.json (${expectedSeries}.x)`);
    }
  }
  return violations;
}

export function runVerifySync() {
  const meta = getEcosystemMetadata(true);
  const violations = [];

  const versionedJsonFiles = [
    'plugin.json',
    'gemini-extension.json',
    '.codex-plugin/plugin.json',
    '.cursor-plugin/plugin.json',
    '.claude-plugin/plugin.json',
    '.well-known/agent.json',
    '.agents/agent-card.json',
    'extensions/vscode/package.json'
  ];

  for (const rel of versionedJsonFiles) {
    const fullPath = path.join(PLUGIN_ROOT, rel);
    if (!fs.existsSync(fullPath)) continue;
    const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    if (parsed.version !== meta.version) {
      violations.push(`${rel} version (${parsed.version}) !== package.json (${meta.version})`);
    }
    if ((rel === '.well-known/agent.json' || rel === '.agents/agent-card.json') && parsed.metadata?.totalSkillsCount !== meta.skillCount) {
      violations.push(`${rel} totalSkillsCount (${parsed.metadata?.totalSkillsCount}) !== skills/ directory (${meta.skillCount})`);
    }
  }

  const brandManifestChecks = [
    { rel: 'plugin.json', get: (j) => [j.logo] },
    { rel: 'gemini-extension.json', get: (j) => [j.logo, j.icon] },
    { rel: '.codex-plugin/plugin.json', get: (j) => [j.logo, j.icon] },
    { rel: '.cursor-plugin/plugin.json', get: (j) => [j.logo, j.icon] },
    { rel: '.claude-plugin/plugin.json', get: (j) => [j.logo, j.icon] },
    { rel: '.claude-plugin/marketplace.json', get: (j) => [j.metadata?.logo, j.metadata?.icon] },
    { rel: 'package.json', get: (j) => [j.logo, j.icon] },
    { rel: 'extensions/vscode/package.json', baseDir: 'extensions/vscode', get: (j) => [j.icon] }
  ];
  for (const check of brandManifestChecks) {
    const fullPath = path.join(PLUGIN_ROOT, check.rel);
    if (!fs.existsSync(fullPath)) {
      violations.push(`${check.rel} is missing`);
      continue;
    }
    const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    const brandPaths = check.get(parsed);
    if (brandPaths.some((value) => !value)) {
      violations.push(`${check.rel} is missing Cobalt logo/icon manifest fields`);
    }
    for (const brandPath of brandPaths.filter(Boolean)) {
      if (path.isAbsolute(brandPath) || brandPath.startsWith('http')) {
        violations.push(`${check.rel} brand asset must be a repo-relative path: ${brandPath}`);
      } else if (!fs.existsSync(path.join(PLUGIN_ROOT, check.baseDir || '', brandPath))) {
        violations.push(`${check.rel} points to missing brand asset: ${brandPath}`);
      }
    }
  }
  const pluginManifest = JSON.parse(fs.readFileSync(path.join(PLUGIN_ROOT, 'plugin.json'), 'utf8'));
  const platformManifests = pluginManifest.extensions?.['org.cobalt.platforms'] || {};
  for (const [platform, config] of Object.entries(platformManifests)) {
    if (!config.logo || !config.icon) {
      violations.push(`plugin.json org.cobalt.platforms.${platform} missing logo/icon`);
    }
  }

  violations.push(...checkBrandAssets(PLUGIN_ROOT));

  const tierSummary = summarizeToolTiers(TOOLS);
  if (tierSummary.missing.length > 0) {
    violations.push(`MCP tools missing permission tier classification: ${tierSummary.missing.join(', ')}`);
  }

  const skillSafety = auditSkillSafety(PLUGIN_ROOT);
  for (const finding of skillSafety.findings) {
    violations.push(`Skill safety violation [${finding.rule}] ${finding.file}:${finding.line}`);
  }

  const catalogPath = path.join(PLUGIN_ROOT, 'CATALOG.json');
  if (fs.existsSync(catalogPath)) {
    const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
    const catalogCount = Array.isArray(catalog) ? catalog.length : (catalog.skills?.length ?? catalog.totalSkills ?? 0);
    if (catalogCount !== meta.skillCount) {
      violations.push(`CATALOG.json skill count (${catalogCount}) !== skills/ directory (${meta.skillCount})`);
    }
  }

  const slicesPath = path.join(PLUGIN_ROOT, '.skill-slices.json');
  if (fs.existsSync(slicesPath)) {
    const slices = JSON.parse(fs.readFileSync(slicesPath, 'utf8'));
    if (slices.version !== meta.version) {
      violations.push(`.skill-slices.json version (${slices.version}) !== package.json (${meta.version})`);
    }
    if (slices.totalSkills !== meta.skillCount) {
      violations.push(`.skill-slices.json totalSkills (${slices.totalSkills}) !== skills/ directory (${meta.skillCount})`);
    }
  }

  const showcaseDataPath = path.join(PLUGIN_ROOT, 'showcase', 'skills-data.js');
  if (fs.existsSync(showcaseDataPath)) {
    const rawShowcase = fs.readFileSync(showcaseDataPath, 'utf8');
    const jsonMatch = rawShowcase.match(/export const SKILLS_DATA = (\[[\s\S]*?\]);/);
    if (!jsonMatch) {
      violations.push('showcase/skills-data.js missing export const SKILLS_DATA array');
    } else {
      const showcaseSkills = JSON.parse(jsonMatch[1]);
      if (showcaseSkills.length !== meta.skillCount) {
        violations.push(`showcase/skills-data.js skill count (${showcaseSkills.length}) !== skills/ directory (${meta.skillCount})`);
      }
    }
  }

  const guardCount = Object.keys(SKILL_GUARD_RULES).length;
  if (guardCount !== meta.skillCount) {
    violations.push(`SKILL_GUARD_RULES coverage (${guardCount}) !== skills/ directory (${meta.skillCount})`);
  }

  const actualSkills = fs
    .readdirSync(path.join(PLUGIN_ROOT, 'skills'), { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
  const domainMapKeys = Object.keys(SKILL_DOMAIN_MAP).sort();
  const extraDomainKeys = domainMapKeys.filter((k) => !actualSkills.includes(k));
  const missingDomainKeys = actualSkills.filter((s) => !Object.prototype.hasOwnProperty.call(SKILL_DOMAIN_MAP, s));
  if (extraDomainKeys.length > 0) {
    violations.push(`SKILL_DOMAIN_MAP contains phantom skills not in skills/: ${extraDomainKeys.join(', ')}`);
  }
  if (missingDomainKeys.length > 0) {
    violations.push(`SKILL_DOMAIN_MAP missing skills from skills/: ${missingDomainKeys.join(', ')}`);
  }

  for (const [aliasName, targetName] of Object.entries(SKILL_ALIASES)) {
    if (actualSkills.includes(aliasName)) {
      violations.push(`SKILL_ALIASES key '${aliasName}' collides with active directory in skills/`);
    }
    if (!actualSkills.includes(targetName)) {
      violations.push(`SKILL_ALIASES target '${targetName}' (from '${aliasName}') does not exist in skills/`);
    }
  }

  const cursorSkillsRulePath = path.join(PLUGIN_ROOT, '.cursor', 'rules', 'cobalt-skills.mdc');
  if (fs.existsSync(cursorSkillsRulePath)) {
    const cursorRuleRaw = fs.readFileSync(cursorSkillsRulePath, 'utf8');
    const missingCursorSkills = actualSkills.filter((s) => !cursorRuleRaw.includes(`\`${s}\``));
    if (missingCursorSkills.length > 0) {
      violations.push(`.cursor/rules/cobalt-skills.mdc missing ${missingCursorSkills.length} skill(s): ${missingCursorSkills.slice(0, 5).join(', ')}`);
    }
    const staleCursorAliases = Object.keys(SKILL_ALIASES).filter((a) => cursorRuleRaw.includes(`\`${a}\``));
    if (staleCursorAliases.length > 0) {
      violations.push(`.cursor/rules/cobalt-skills.mdc contains merged alias keys: ${staleCursorAliases.join(', ')}`);
    }
  }

  const ruleReport = checkRuleFiles(PLUGIN_ROOT);
  if (!ruleReport.inSync) {
    violations.push(`IDE rule entrypoints drifted from ${ruleReport.canonicalFile}: ${ruleReport.driftedFiles.join(', ')} (run npm run sync:rules)`);
  }

  const docVersionViolations = checkDocumentVersions(PLUGIN_ROOT, meta.version);
  violations.push(...docVersionViolations);

  const guardedFiles = [
    'cli/mcp-server.mjs',
    'scripts/hook-handler.mjs',
    'sidecars/swarm-cockpit/server.mjs',
    'scripts/audit-graph.mjs',
    'scripts/verify-skill-snippets.mjs',
    'scripts/lib/metadata.mjs',
    'scripts/compile-skill-slices.mjs',
    'scripts/swarm-dispatcher.mjs',
    'gemini-extension.json',
    '.codex-plugin/plugin.json',
    '.cursor-plugin/plugin.json',
    'rules/cobalt-core.mdc',
    'extensions/vscode/package.json',
    'extensions/vscode/README.md',
    'extensions/vscode/extension.js',
    'showcase/index.html',
    'llms.txt',
    'README.md',
    'PRD.md',
    'DOCUMENTATION.md',
    'install.sh',
    'install.ps1',
    'index.js',
    'scripts/install.js',
    'scripts/studio-server.mjs',
    'scripts/cross-ide-bridge.mjs',
    'scripts/sync-rule-files.mjs',
    'rules/AGENTS.md',
    'scripts/agent-card-generator.mjs',
    'scripts/bundle-binary.mjs',
    'BENCHMARK_REPORT.md',
    'COMPARISON.md',
    'CONTRIBUTING.md',
    'PRODUCT_HUNT.md',
    'ERD.md',
    'docs/SKILL_STANDARD.md',
    'showcase/app.js',
    '.claude/rules/cobalt-core.md',
    '.codex/rules/cobalt-core.md',
    '.cursor/rules/cobalt-core.mdc',
    '.cursor/rules/cobalt-skills.mdc'
  ];

  const staleVersions = ['4.8.0', '4.9.0', '5.0.0', '5.1.0', '5.1.1'].filter((v) => v !== meta.version);
  const staleCounts = [178, 179, 183].filter((c) => c !== meta.skillCount);

  for (const rel of guardedFiles) {
    const fullPath = path.join(PLUGIN_ROOT, rel);
    if (!fs.existsSync(fullPath)) continue;
    const raw = fs.readFileSync(fullPath, 'utf8');
    for (const staleVer of staleVersions) {
      const escaped = staleVer.replace(/\./g, '\\.');
      const verRe = new RegExp(`(['"]${escaped}['"]|\\bv${escaped}\\b|\\*\\*Version\\*\\*:\\s*${escaped}\\b)`);
      if (verRe.test(raw)) {
        violations.push(`${rel} contains stale hardcoded version ${staleVer} (expected dynamic ECOSYSTEM_META.version=${meta.version})`);
      }
    }
    for (const staleCnt of staleCounts) {
      const cntRe = new RegExp(`\\b${staleCnt}(?:\\s*(?:Skills?|agents?|specialized|verified|Active|スキル|のスキル)|-(?:Skill|skill|agent))\\b`, 'i');
      if (cntRe.test(raw)) {
        violations.push(`${rel} contains stale hardcoded skill/agent count ${staleCnt} (expected dynamic ECOSYSTEM_META.skillCount=${meta.skillCount})`);
      }
    }
  }

  return {
    passed: violations.length === 0,
    version: meta.version,
    skillCount: meta.skillCount,
    subagentCount: meta.subagentCount,
    violations
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]).endsWith('verify-sync.mjs');
if (isMain) {
  const report = runVerifySync();
  console.log(`\n🔄 Cobalt Single-Source-of-Truth Sync Gate (v${report.version})`);
  console.log('------------------------------------------------------------');
  console.log(`Active Version  : ${report.version}`);
  console.log(`Active Skills   : ${report.skillCount}`);
  console.log(`Active Subagents: ${report.subagentCount}`);
  console.log(`Violations      : ${report.violations.length}`);
  if (!report.passed) {
    for (const v of report.violations) {
      console.error(`  ❌ ${v}`);
    }
    process.exit(1);
  }
  console.log('✅ All runtime entrypoints and manifests are 100% synchronized.\n');
}
