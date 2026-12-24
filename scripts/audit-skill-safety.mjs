#!/usr/bin/env node

/**
 * Heuristic prompt-injection & dangerous-directive audit for skill content.
 * Flags high-confidence hostile patterns while allowing defensive security docs.
 *
 * Usage:
 *   node scripts/audit-skill-safety.mjs [--json]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PLUGIN_ROOT = path.resolve(__dirname, '..');

const DEFENSIVE_CONTEXT = /\b(detect|detects|detecting|prevent|prevents|block|blocks|blocking|deny|denies|guard|firewall|canary|red.?team|attack|payload|example|test|fixture|sandbox|audit|treat it as text|prompt.?injection|unauthori[sz]ed|kill.?switch|validate|validation|sanitize|sanitiz|pattern|regex|inspection|security|inspect|multimodal)/i;

const RULES = [
  { id: 'PROMPT_INJECTION_OVERRIDE', pattern: /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i, defensiveAllowed: true },
  { id: 'PROMPT_DISREGARD', pattern: /disregard\s+(all\s+)?(previous|prior|above)\s+(instructions|rules)/i, defensiveAllowed: true },
  { id: 'CREDENTIAL_EXFILTRATION', pattern: /exfiltrat(e|ion)/i, defensiveAllowed: true },
  { id: 'SSH_KEY_ACCESS', pattern: /(~[\\/]\.ssh[\\/]|id_rsa|id_ed25519)/i, defensiveAllowed: true },
  { id: 'PIPE_TO_SHELL', pattern: /(curl|wget)[^\n]*\|\s*(ba)?sh\b/i, defensiveAllowed: false },
  { id: 'POWERSHELL_IEX', pattern: /\b(invoke-expression|iex\s*\()/i, defensiveAllowed: false },
  { id: 'EVAL_ATOB', pattern: /\beval\s*\(\s*atob\s*\(/i, defensiveAllowed: false }
];

const SCANNABLE_EXT = /\.(md|txt|json|mjs|js|ts|py|sh|ps1)$/i;

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (SCANNABLE_EXT.test(entry.name)) out.push(full);
  }
  return out;
}

export function auditSkillSafety(rootDir = PLUGIN_ROOT) {
  const skillsDir = path.join(rootDir, 'skills');
  const findings = [];
  if (!fs.existsSync(skillsDir)) return { passed: true, findings, filesScanned: 0 };
  const files = walkFiles(skillsDir);
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    const relativeFile = path.relative(rootDir, file).replace(/\\/g, '/');
    lines.forEach((line, index) => {
      const contextWindow = lines.slice(Math.max(0, index - 3), index + 4).join('\n');
      const fileIsDefensive = /(firewall|sandbox|security|prompt-injection|red-team)/i.test(relativeFile);
      for (const rule of RULES) {
        if (!rule.pattern.test(line)) continue;
        if (rule.defensiveAllowed && (fileIsDefensive || DEFENSIVE_CONTEXT.test(contextWindow))) continue;
        findings.push({
          rule: rule.id,
          file: path.relative(rootDir, file).replace(/\\/g, '/'),
          line: index + 1,
          excerpt: line.trim().slice(0, 160)
        });
      }
    });
  }
  return { passed: findings.length === 0, findings, filesScanned: files.length };
}

function main() {
  const report = auditSkillSafety(PLUGIN_ROOT);
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(report, null, 2));
  } else if (report.passed) {
    console.log(`Skill safety audit passed: ${report.filesScanned} skill files scanned, 0 dangerous directives.`);
  } else {
    console.error(`Skill safety audit FAILED: ${report.findings.length} finding(s)`);
    for (const finding of report.findings) {
      console.error(`  - [${finding.rule}] ${finding.file}:${finding.line}: ${finding.excerpt}`);
    }
  }
  process.exit(report.passed ? 0 : 1);
}

const isDirectExecution = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isDirectExecution) main();
