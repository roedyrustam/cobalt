#!/usr/bin/env node

/**
 * Kiro native hook bridge.
 * Adapts Kiro workspace hook events (SessionStart, UserPromptSubmit, PostToolUse)
 * to Cobalt routing and deterministic guardrails.
 */

import fs from 'node:fs';
import path from 'node:path';
import { ECOSYSTEM_META } from './lib/metadata.mjs';
import { fastAuditEditedFile, matchPromptSkills } from './hook-handler.mjs';
import { loadWorkspaceProfileSync } from './lib/workspace-profile.mjs';

const action = process.argv[2] || 'session-start';

function readStdin() {
  return new Promise((resolve) => {
    if (process.stdin.isTTY) {
      resolve({});
      return;
    }
    let raw = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => { raw += chunk; });
    process.stdin.on('end', () => {
      try {
        const parsed = JSON.parse(raw || '{}');
        resolve(parsed && typeof parsed === 'object' ? parsed : {});
      } catch {
        resolve({});
      }
    });
    setTimeout(() => resolve({}), 250);
  });
}

function collectModifiedPaths(event) {
  const toolName = String(event.tool_name || '');
  if (!/(write|edit|replace|patch|append|str_replace|fs_write|fs_append)/i.test(toolName)) {
    return [];
  }
  const input = event.tool_input && typeof event.tool_input === 'object' ? event.tool_input : {};
  const found = [];
  for (const key of ['path', 'Path', 'file_path', 'target_file', 'TargetFile']) {
    if (typeof input[key] === 'string' && input[key].length > 0) found.push(input[key]);
  }
  return [...new Set(found)];
}

async function main() {
  const event = await readStdin();
  const cwd = typeof event.cwd === 'string' && event.cwd.length > 0 ? event.cwd : process.cwd();

  if (action === 'session-start') {
    const profile = loadWorkspaceProfileSync(cwd);
    const profileSuffix = profile
      ? ` Active workspace profile: ${profile.activeSkills?.length || 0} skills, tier=${profile.modelTier || 'balanced'}, toolProfile=${profile.toolProfile || 'core'}.`
      : '';
    process.stdout.write(`[Cobalt v${ECOSYSTEM_META.version}] Workspace context ready: ${ECOSYSTEM_META.skillCount} domain skills and ${ECOSYSTEM_META.subagentCount} specialist subagents available.${profileSuffix}`);
    return;
  }

  if (action === 'prompt-submit') {
    const promptText = String(event.prompt || '');
    const profile = loadWorkspaceProfileSync(cwd);
    const rawTier = process.env.COBALT_MODEL_TIER || profile?.modelTier || 'balanced';
    const modelTier = ['reasoning', 'balanced', 'fast'].includes(rawTier) ? rawTier : 'balanced';
    const skills = matchPromptSkills(promptText, {
      cwd,
      workspaceSkills: profile?.activeSkills
    });
    if (skills.length > 0) {
      process.stdout.write(`[Cobalt Router] Matched domain skills for this turn: ${skills.join(', ')}. Load them with the skill tool or cobalt_get_skill (mode="compact", tier="${modelTier}").`);
    }
    return;
  }

  if (action === 'post-tool-use') {
    const violations = [];
    for (const relPath of collectModifiedPaths(event)) {
      const absPath = path.isAbsolute(relPath) ? relPath : path.resolve(cwd, relPath);
      if (!fs.existsSync(absPath)) continue;
      for (const violation of fastAuditEditedFile(absPath, cwd)) {
        violations.push(`${path.basename(absPath)}: ${violation}`);
      }
    }
    if (violations.length > 0) {
      process.stdout.write(JSON.stringify({
        decision: 'block',
        reason: `[Cobalt Guardrail] Fix before continuing: ${violations.join('; ')}`,
        systemMessage: `Cobalt flagged ${violations.length} issue(s)`
      }));
    }
  }
}

main().catch(() => {
  process.stdout.write('');
});
