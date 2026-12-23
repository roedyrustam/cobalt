#!/usr/bin/env node

/**
 * Agent Plugins 1.1 portable hook handler.
 * Implements SessionStart, UserPromptSubmit, and PostToolUse for any
 * specification-compliant client (including Kiro powers).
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

function writeResult(payload) {
  if (payload) {
    process.stdout.write(JSON.stringify(payload));
  }
}

function collectModifiedPaths(event) {
  const paths = new Set();
  const profile = event.tool_profile;
  if (profile && profile.name === 'file.modify' && Array.isArray(profile.input?.operations)) {
    for (const op of profile.input.operations) {
      if ((op.kind === 'write' || op.kind === 'edit') && typeof op.path === 'string') {
        paths.add(op.path);
      }
    }
    return [...paths];
  }

  const toolName = String(event.tool_name || '');
  if (!/(write|edit|replace|patch|append|fs_write|file\.modify)/i.test(toolName)) {
    return [];
  }
  const input = event.tool_input && typeof event.tool_input === 'object' ? event.tool_input : {};
  for (const key of ['path', 'Path', 'file_path', 'target_file', 'TargetFile']) {
    if (typeof input[key] === 'string' && input[key].length > 0) {
      paths.add(input[key]);
    }
  }
  return [...paths];
}

async function main() {
  const event = await readStdin();
  const cwd = typeof event.cwd === 'string' && event.cwd.length > 0 ? event.cwd : process.cwd();

  if (action === 'session-start') {
    const profile = loadWorkspaceProfileSync(cwd);
    const profileSuffix = profile
      ? ` Active workspace profile: ${profile.activeSkills?.length || 0} skills, tier=${profile.modelTier || 'balanced'}, toolProfile=${profile.toolProfile || 'core'}.`
      : '';
    writeResult({
      additional_context: `[Cobalt v${ECOSYSTEM_META.version}] Workspace context ready: ${ECOSYSTEM_META.skillCount} domain skills and ${ECOSYSTEM_META.subagentCount} specialist subagents available.${profileSuffix}`
    });
    return;
  }

  if (action === 'user-prompt-submit') {
    const promptText = String(event.prompt || '');
    const profile = loadWorkspaceProfileSync(cwd);
    const rawTier = process.env.COBALT_MODEL_TIER || profile?.modelTier || 'balanced';
    const modelTier = ['reasoning', 'balanced', 'fast'].includes(rawTier) ? rawTier : 'balanced';
    const skills = matchPromptSkills(promptText, {
      cwd,
      workspaceSkills: profile?.activeSkills
    });
    if (skills.length > 0) {
      writeResult({
        additional_context: `[Cobalt Router] Matched domain skills for this turn: ${skills.join(', ')}. Load them with the skill tool or cobalt_get_skill (mode="compact", tier="${modelTier}").`
      });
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
      writeResult({
        additional_context: `[Cobalt Guardrail] Fix before continuing: ${violations.join('; ')}`
      });
    }
  }
}

main().catch(() => {
  process.stdout.write('');
});
