#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const PLUGIN_ROOT = path.resolve(__dirname, '..');
const HOME = os.homedir();

// Platform detection and target directories
const platforms = {
    antigravity: {
        name: 'Antigravity (AGY)',
        globalDir: path.join(HOME, '.gemini', 'config', 'plugins', 'cobalt'),
        detect: () => fs.existsSync(path.join(HOME, '.gemini')),
    },
    claude: {
        name: 'Claude Code',
        globalDir: path.join(HOME, '.claude'),
        detect: () => {
            return fs.existsSync(path.join(HOME, '.claude'));
        },
    },
    cursor: {
        name: 'Cursor IDE',
        projectOnly: true,
        detect: () => {
            return true;
        },
    },
    codex: {
        name: 'OpenAI Codex CLI',
        globalDir: path.join(HOME, '.codex'),
        detect: () => fs.existsSync(path.join(HOME, '.codex')),
    },
    windsurf: {
        name: 'Windsurf (Codeium)',
        globalDir: path.join(HOME, '.codeium', 'windsurf'),
        detect: () => fs.existsSync(path.join(HOME, '.codeium', 'windsurf')) || fs.existsSync(path.join(HOME, '.windsurf')),
    },
    cline: {
        name: 'Cline / Roo Code',
        detect: () => fs.existsSync(path.join(HOME, '.cline')) || fs.existsSync(path.join(HOME, '.roo-cline')),
    },
    trae: {
        name: 'Trae IDE',
        detect: () => fs.existsSync(path.join(HOME, '.trae')),
    },
    kimi: {
        name: 'Kimi CLI',
        detect: () => fs.existsSync(path.join(HOME, '.kimi')),
    },
    kiro: {
        name: 'Kiro (Power / IDE / CLI)',
        globalDir: path.join(HOME, '.kiro'),
        detect: () => fs.existsSync(path.join(HOME, '.kiro')),
    },
    opencode: {
        name: 'OpenCode',
        globalDir: path.join(HOME, '.config', 'opencode'),
        detect: () => fs.existsSync(path.join(HOME, '.config', 'opencode')) || fs.existsSync(path.join(HOME, '.opencode')),
    },
};

const DEFAULT_EXCLUDES = new Set(['.git', 'node_modules']);
const BRAND_ASSET_FILES = ['icon.png', 'logo.png', 'logo.svg'];
let selectedSkillNames = null;

function copySkillsSync(skillsSrc, skillsDest) {
    if (!selectedSkillNames) {
        copyRecursiveSync(skillsSrc, skillsDest);
        return;
    }
    fs.mkdirSync(skillsDest, { recursive: true });
    for (const name of selectedSkillNames) {
        const source = path.join(skillsSrc, name);
        if (fs.existsSync(source)) {
            copyRecursiveSync(source, path.join(skillsDest, name));
        }
    }
}

function installBrandAssets(destinationRoot) {
    const sourceAssets = path.join(PLUGIN_ROOT, 'assets');
    const destinationAssets = path.join(destinationRoot, 'assets');
    fs.mkdirSync(destinationAssets, { recursive: true });
    for (const file of BRAND_ASSET_FILES) {
        const source = path.join(sourceAssets, file);
        if (fs.existsSync(source)) {
            fs.copyFileSync(source, path.join(destinationAssets, file));
        }
    }
    const manifestSource = path.join(PLUGIN_ROOT, 'plugin.json');
    const manifestDest = path.join(destinationRoot, 'plugin.json');
    if (fs.existsSync(manifestSource)) {
        fs.copyFileSync(manifestSource, manifestDest);
    }
    return destinationAssets;
}

function installPlatformBrand(destinationRoot, platformManifest) {
    const assetsDir = installBrandAssets(destinationRoot);
    if (platformManifest) {
        const source = path.join(PLUGIN_ROOT, platformManifest);
        if (fs.existsSync(source)) {
            const dest = path.join(destinationRoot, platformManifest);
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.copyFileSync(source, dest);
        }
    }
    return assetsDir;
}

function copyRecursiveSync(src, dest, excludes = DEFAULT_EXCLUDES) {
    const stat = fs.lstatSync(src);
    if (stat.isSymbolicLink()) {
        return;
    }
    if (stat.isDirectory()) {
        if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
        fs.readdirSync(src).forEach(child => {
            if (excludes && excludes.has(child)) return;
            copyRecursiveSync(path.join(src, child), path.join(dest, child), excludes);
        });
    } else if (stat.isFile()) {
        fs.copyFileSync(src, dest);
    }
}

function pruneStaleFiles(srcRoot, destRoot, relative = '') {
    let removed = 0;
    const destDir = path.join(destRoot, relative);
    if (!fs.existsSync(destDir)) return removed;
    for (const entry of fs.readdirSync(destDir, { withFileTypes: true })) {
        if (DEFAULT_EXCLUDES.has(entry.name)) continue;
        const rel = path.join(relative, entry.name);
        const srcPath = path.join(srcRoot, rel);
        const destPath = path.join(destRoot, rel);
        if (!fs.existsSync(srcPath)) {
            fs.rmSync(destPath, { recursive: true, force: true });
            removed++;
        } else if (entry.isDirectory()) {
            removed += pruneStaleFiles(srcRoot, destRoot, rel);
        }
    }
    return removed;
}

function writeFileAtomicSync(targetPath, content) {
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    const tempPath = `${targetPath}.${process.pid}.tmp`;
    fs.writeFileSync(tempPath, content, 'utf8');
    fs.renameSync(tempPath, targetPath);
}

function backupExistingFile(targetPath) {
    if (!fs.existsSync(targetPath)) return;
    try {
        fs.copyFileSync(targetPath, `${targetPath}.cobalt.bak`);
    } catch (err) {
        console.warn(`  ! Could not back up ${targetPath}: ${err.message}`);
    }
}

function mergeMcpConfigFile(destPath, incomingServers) {
    let existingMcp = { mcpServers: {} };
    if (fs.existsSync(destPath)) {
        try {
            existingMcp = JSON.parse(fs.readFileSync(destPath, 'utf8'));
        } catch (err) {
            console.warn(`  ⚠️ Could not parse existing MCP config (${destPath}): ${err.message}`);
            existingMcp = { mcpServers: {} };
        }
        if (!existingMcp || typeof existingMcp !== 'object') existingMcp = { mcpServers: {} };
        if (!existingMcp.mcpServers || typeof existingMcp.mcpServers !== 'object') {
            existingMcp.mcpServers = {};
        }
    }
    Object.assign(existingMcp.mcpServers, incomingServers);
    const nextContent = JSON.stringify(existingMcp, null, 2);
    if (fs.existsSync(destPath) && fs.readFileSync(destPath, 'utf8') === nextContent) return;
    backupExistingFile(destPath);
    writeFileAtomicSync(destPath, nextContent);
}

function mergeOpenCodeConfig(destPath, patch) {
    let config = {};
    if (fs.existsSync(destPath)) {
        try {
            config = JSON.parse(fs.readFileSync(destPath, 'utf8'));
        } catch (err) {
            console.warn(`  ! Could not parse existing OpenCode config (${destPath}): ${err.message}`);
            config = {};
        }
        if (!config || typeof config !== 'object' || Array.isArray(config)) config = {};
    }
    if (!config.$schema) config.$schema = 'https://opencode.ai/config.json';

    for (const key of ['instructions', 'skills']) {
        if (!Array.isArray(config[key])) config[key] = [];
        for (const value of patch[key] || []) {
            if (!config[key].includes(value)) config[key].push(value);
        }
    }

    if (!config.mcp || typeof config.mcp !== 'object') config.mcp = {};
    if (!config.mcp.servers || typeof config.mcp.servers !== 'object') config.mcp.servers = {};
    Object.assign(config.mcp.servers, patch.mcpServers || {});

    const nextContent = JSON.stringify(config, null, 2) + '\n';
    if (fs.existsSync(destPath) && fs.readFileSync(destPath, 'utf8') === nextContent) return;
    backupExistingFile(destPath);
    writeFileAtomicSync(destPath, nextContent);
}

function readAgentDefinitions() {
    const agentsDir = path.join(PLUGIN_ROOT, 'agents');
    if (!fs.existsSync(agentsDir)) return [];
    return fs.readdirSync(agentsDir)
        .filter((name) => name.endsWith('.md'))
        .sort()
        .map((file) => {
            const raw = fs.readFileSync(path.join(agentsDir, file), 'utf8');
            const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
            if (!match) return null;
            const fm = match[1];
            const nameMatch = fm.match(/^name:\s*(.+)$/m);
            const descMatch = fm.match(/^description:\s*(.+)$/m);
            if (!nameMatch) return null;
            const name = nameMatch[1].trim().replace(/^["']|["']$/g, '');
            const description = descMatch
                ? descMatch[1].trim().replace(/^["']|["']$/g, '')
                : 'Cobalt specialist subagent';
            const body = raw.slice(match[0].length).trim();
            return { file, name, description, body };
        })
        .filter(Boolean);
}

function buildKiroAgentConfig(agent, scope) {
    const home = scope === 'global' ? '~/.kiro' : '.kiro';
    const other = scope === 'global' ? '.kiro' : '~/.kiro';
    return {
        name: agent.name,
        description: agent.description,
        prompt: agent.body,
        tools: ['*'],
        includeMcpJson: true,
        resources: [
            `file://${home}/steering/**/*.md`,
            `skill://${home}/skills/**/SKILL.md`,
            `skill://${other}/skills/**/SKILL.md`
        ]
    };
}

function formatShellCommand(bin, script, arg) {
    const quote = (value) => `"${String(value).replace(/"/g, '\\"')}"`;
    return `${quote(bin)} ${quote(script)} ${arg}`;
}

function installKiroLayout(kiroRoot, scope) {
    const steeringSrc = path.join(PLUGIN_ROOT, 'dev.kiro', 'steering');
    const steeringDest = path.join(kiroRoot, 'steering');
    if (fs.existsSync(steeringSrc)) {
        copyRecursiveSync(steeringSrc, steeringDest);
        console.log(`  Copied Kiro steering -> ${steeringDest}`);
    }

    const skillsSrc = path.join(PLUGIN_ROOT, 'skills');
    const skillsDest = path.join(kiroRoot, 'skills');
    if (fs.existsSync(skillsSrc) && path.resolve(skillsSrc) !== path.resolve(skillsDest)) {
        copySkillsSync(skillsSrc, skillsDest);
        console.log(`  Copied Kiro skills -> ${skillsDest}`);
    }

    const agents = readAgentDefinitions();
    if (agents.length > 0) {
        const agentsDest = path.join(kiroRoot, 'agents');
        fs.mkdirSync(agentsDest, { recursive: true });
        for (const agent of agents) {
            const config = buildKiroAgentConfig(agent, scope);
            fs.writeFileSync(path.join(agentsDest, `${agent.name}.json`), JSON.stringify(config, null, 2) + '\n', 'utf8');
        }
        console.log(`  Generated ${agents.length} Kiro agents -> ${agentsDest}`);
    }

    const mcpDest = path.join(kiroRoot, 'settings', 'mcp.json');
    mergeMcpConfigFile(mcpDest, {
        'cobalt-tools': {
            command: process.execPath,
            args: [path.join(PLUGIN_ROOT, 'cli', 'mcp-server.mjs'), '--profile', 'core']
        }
    });
    console.log(`  Configured Kiro MCP -> ${mcpDest}`);

    const brandDest = installPlatformBrand(path.join(kiroRoot, 'cobalt'), null);
    console.log(`  Installed Cobalt logo & icon -> ${brandDest}`);

    const hookScript = path.join(PLUGIN_ROOT, 'scripts', 'kiro-hook-bridge.mjs');
    const hooksDest = path.join(kiroRoot, 'hooks');
    fs.mkdirSync(hooksDest, { recursive: true });
    const hookConfig = {
        version: 'v1',
        hooks: [
            {
                name: 'Cobalt Session Context',
                trigger: 'SessionStart',
                action: { type: 'command', command: formatShellCommand(process.execPath, hookScript, 'session-start') },
                timeout: 15
            },
            {
                name: 'Cobalt Skill Router',
                trigger: 'UserPromptSubmit',
                action: { type: 'command', command: formatShellCommand(process.execPath, hookScript, 'prompt-submit') },
                timeout: 15
            },
            {
                name: 'Cobalt Anti-Slop Guardrail',
                trigger: 'PostToolUse',
                matcher: 'write',
                action: { type: 'command', command: formatShellCommand(process.execPath, hookScript, 'post-tool-use') },
                timeout: 15
            }
        ]
    };
    fs.writeFileSync(path.join(hooksDest, 'cobalt-guard.json'), JSON.stringify(hookConfig, null, 2) + '\n', 'utf8');
    console.log(`  Configured Kiro hooks -> ${hooksDest}`);
}

function installOpenCodeLayout(baseDir, options = {}) {
    const isGlobal = Boolean(options.global);
    const agentsSrc = path.join(PLUGIN_ROOT, '.opencode', 'agents');
    const pluginSrc = path.join(PLUGIN_ROOT, '.opencode', 'plugins', 'cobalt');
    if (!isGlobal && path.resolve(baseDir) === path.resolve(PLUGIN_ROOT)) {
        console.log(`  OpenCode already configured at ${baseDir}`);
        return;
    }

    const opencodeDir = isGlobal ? baseDir : path.join(baseDir, '.opencode');
    if (fs.existsSync(agentsSrc)) {
        const agentsDest = path.join(opencodeDir, 'agents');
        copyRecursiveSync(agentsSrc, agentsDest);
        console.log(`  Copied OpenCode agents -> ${agentsDest}`);
    }

    if (fs.existsSync(pluginSrc)) {
        const pluginDest = path.join(opencodeDir, 'plugins', 'cobalt');
        copyRecursiveSync(pluginSrc, pluginDest);
        fs.writeFileSync(path.join(pluginDest, '.cobalt-root'), path.resolve(PLUGIN_ROOT) + '\n', 'utf8');
        installBrandAssets(path.join(opencodeDir, 'cobalt'));
        console.log(`  Installed OpenCode plugin -> ${pluginDest}`);
        console.log(`  Installed Cobalt logo & icon -> ${path.join(opencodeDir, 'cobalt')}`);
    }

    const configPath = path.join(opencodeDir, 'opencode.json');
    mergeOpenCodeConfig(configPath, {
        instructions: [path.join(PLUGIN_ROOT, 'rules', 'AGENTS.md')],
        skills: [path.join(PLUGIN_ROOT, 'skills')],
        mcpServers: {
            'cobalt-tools': {
                type: 'local',
                command: [process.execPath, path.join(PLUGIN_ROOT, 'cli', 'mcp-server.mjs'), '--profile', 'core'],
                cwd: path.resolve(PLUGIN_ROOT)
            }
        }
    });
    console.log(`  Configured OpenCode -> ${configPath}`);
}

function installForAntigravity() {
    const target = platforms.antigravity.globalDir;
    if (path.resolve(PLUGIN_ROOT) === path.resolve(target)) {
        console.log('  ✅ Already installed at correct location.');
        return;
    }
    console.log(`  📁 Copying to ${target}`);
    copyRecursiveSync(PLUGIN_ROOT, target);
    const removed = pruneStaleFiles(PLUGIN_ROOT, target);
    if (removed > 0) console.log(`  🧹 Removed ${removed} stale file(s)/folder(s)`);
    console.log('  ✅ Done.');
}

function installForClaude(projectDir) {
    const globalClaudeDir = platforms.claude.globalDir;
    if (!fs.existsSync(globalClaudeDir)) {
        fs.mkdirSync(globalClaudeDir, { recursive: true });
    }

    const claudeMdSrc = path.join(PLUGIN_ROOT, 'CLAUDE.md');
    const claudeMdDest = path.join(globalClaudeDir, 'CLAUDE.md');
    if (fs.existsSync(claudeMdSrc)) {
        fs.copyFileSync(claudeMdSrc, claudeMdDest);
        console.log(`  ✅ Copied CLAUDE.md → ${claudeMdDest}`);
    }

    const rulesDir = path.join(PLUGIN_ROOT, '.claude', 'rules');
    const targetRulesDir = path.join(globalClaudeDir, 'rules');
    if (fs.existsSync(rulesDir)) {
        copyRecursiveSync(rulesDir, targetRulesDir);
        console.log(`  ✅ Copied rules → ${targetRulesDir}`);
    }

    const skillsSrc = path.join(PLUGIN_ROOT, 'skills');
    const skillsDest = path.join(globalClaudeDir, 'skills');
    if (fs.existsSync(skillsSrc)) {
        copySkillsSync(skillsSrc, skillsDest);
        console.log(`  ✅ Copied skills → ${skillsDest}`);
    }

    const globalBrandDir = installPlatformBrand(path.join(globalClaudeDir, 'cobalt'), '.claude-plugin/plugin.json');
    console.log(`  ✅ Installed Cobalt logo & icon → ${globalBrandDir}`);

    if (projectDir) {
        const projClaude = path.join(projectDir, '.claude');
        if (!fs.existsSync(projClaude)) fs.mkdirSync(projClaude, { recursive: true });
        fs.copyFileSync(claudeMdSrc, path.join(projectDir, 'CLAUDE.md'));
        copyRecursiveSync(rulesDir, path.join(projClaude, 'rules'));
        installPlatformBrand(path.join(projClaude, 'cobalt'), '.claude-plugin/plugin.json');
        console.log(`  ✅ Per-project install → ${projectDir}`);
    }
}

function installForCursor(projectDir) {
    const targetDir = projectDir ? path.resolve(projectDir) : process.cwd();
    console.log(`  🎯 Target project: ${targetDir}`);

    // 1. Copy .cursorrules to project root
    const cursorRulesSrc = path.join(PLUGIN_ROOT, '.cursorrules');
    const cursorRulesDest = path.join(targetDir, '.cursorrules');
    if (fs.existsSync(cursorRulesSrc)) {
        fs.copyFileSync(cursorRulesSrc, cursorRulesDest);
        console.log(`  ✅ Copied .cursorrules → ${cursorRulesDest}`);
    }

    // 2. Copy .cursor/rules/ to project
    const mdcSrc = path.join(PLUGIN_ROOT, '.cursor', 'rules');
    const mdcDest = path.join(targetDir, '.cursor', 'rules');
    if (fs.existsSync(mdcSrc)) {
        copyRecursiveSync(mdcSrc, mdcDest);
        console.log(`  ✅ Copied .cursor/rules/ (*.mdc) → ${mdcDest}`);
    }

    // 3. Configure .cursor/mcp.json (non-destructive merge)
    const cursorMcpDir = path.join(targetDir, '.cursor');
    if (!fs.existsSync(cursorMcpDir)) fs.mkdirSync(cursorMcpDir, { recursive: true });
    const cursorMcpDest = path.join(cursorMcpDir, 'mcp.json');
    const mcpServers = {
        "cobalt-tools": {
            command: process.execPath,
            args: [path.join(PLUGIN_ROOT, 'cli', 'mcp-server.mjs'), '--profile', 'core']
        },
        "xerj": {
            command: "xerj",
            args: ["mcp"],
            env: {
                "XERJ_URL": "http://localhost:9200"
            }
        }
    };
    mergeMcpConfigFile(cursorMcpDest, mcpServers);
    console.log(`  ✅ Configured .cursor/mcp.json → ${cursorMcpDest}`);

    // 4. Copy skills/ for reference in .cursor/skills
    const skillsSrc = path.join(PLUGIN_ROOT, 'skills');
    const skillsDest = path.join(targetDir, '.cursor', 'skills');
    if (fs.existsSync(skillsSrc)) {
        copySkillsSync(skillsSrc, skillsDest);
        console.log(`  ✅ Copied skills → ${skillsDest}`);
    }

    installPlatformBrand(path.join(targetDir, '.cursor', 'cobalt'), '.cursor-plugin/plugin.json');
    console.log(`  ✅ Installed Cobalt logo & icon → ${path.join(targetDir, '.cursor', 'cobalt')}`);

    // 5. Global Cursor configuration if ~/.cursor exists
    const globalCursorDir = path.join(HOME, '.cursor');
    if (fs.existsSync(globalCursorDir)) {
        const globalRulesDir = path.join(globalCursorDir, 'rules');
        if (fs.existsSync(mdcSrc)) {
            copyRecursiveSync(mdcSrc, globalRulesDir);
            console.log(`  🌐 Copied global Cursor rules → ${globalRulesDir}`);
        }
        const globalMcpDest = path.join(globalCursorDir, 'mcp.json');
        mergeMcpConfigFile(globalMcpDest, mcpServers);
        console.log(`  🌐 Updated global Cursor MCP config → ${globalMcpDest}`);
        installPlatformBrand(path.join(globalCursorDir, 'cobalt'), '.cursor-plugin/plugin.json');
        console.log(`  🌐 Installed global Cursor Cobalt logo & icon → ${path.join(globalCursorDir, 'cobalt')}`);
    }
}

function installForCodex(projectDir) {
    const globalCodexDir = platforms.codex.globalDir;
    if (!fs.existsSync(globalCodexDir)) {
        fs.mkdirSync(globalCodexDir, { recursive: true });
    }

    const codexMdSrc = path.join(PLUGIN_ROOT, 'CODEX.md');
    const codexMdDest = path.join(globalCodexDir, 'CODEX.md');
    if (fs.existsSync(codexMdSrc)) {
        fs.copyFileSync(codexMdSrc, codexMdDest);
        console.log(`  ✅ Copied CODEX.md → ${codexMdDest}`);
    }

    const rulesDir = path.join(PLUGIN_ROOT, '.codex', 'rules');
    const targetRulesDir = path.join(globalCodexDir, 'rules');
    if (fs.existsSync(rulesDir)) {
        copyRecursiveSync(rulesDir, targetRulesDir);
        console.log(`  ✅ Copied rules → ${targetRulesDir}`);
    }

    const skillsSrc = path.join(PLUGIN_ROOT, 'skills');
    const skillsDest = path.join(globalCodexDir, 'skills');
    if (fs.existsSync(skillsSrc)) {
        copySkillsSync(skillsSrc, skillsDest);
        console.log(`  ✅ Copied skills → ${skillsDest}`);
    }

    installPlatformBrand(path.join(globalCodexDir, 'cobalt'), '.codex-plugin/plugin.json');
    console.log(`  ✅ Installed Cobalt logo & icon → ${path.join(globalCodexDir, 'cobalt')}`);

    if (projectDir) {
        const projCodex = path.join(projectDir, '.codex');
        if (!fs.existsSync(projCodex)) fs.mkdirSync(projCodex, { recursive: true });
        if (fs.existsSync(codexMdSrc)) {
            fs.copyFileSync(codexMdSrc, path.join(projectDir, 'CODEX.md'));
        }
        if (fs.existsSync(rulesDir)) {
            copyRecursiveSync(rulesDir, path.join(projCodex, 'rules'));
        }
        installPlatformBrand(path.join(projCodex, 'cobalt'), '.codex-plugin/plugin.json');
        console.log(`  ✅ Per-project install → ${projectDir}`);
    }
}

function installForWindsurf(projectDir) {
    const targetDir = projectDir ? path.resolve(projectDir) : process.cwd();
    const rulesSrc = path.join(PLUGIN_ROOT, '.windsurfrules');
    const rulesDest = path.join(targetDir, '.windsurfrules');
    if (fs.existsSync(rulesSrc)) {
        fs.copyFileSync(rulesSrc, rulesDest);
        console.log(`  ✅ Copied .windsurfrules → ${rulesDest}`);
    }
    const globalWindsurfDir = path.join(HOME, '.codeium', 'windsurf');
    if (fs.existsSync(globalWindsurfDir)) {
        const mcpDest = path.join(globalWindsurfDir, 'mcp_config.json');
        const mcpServers = {
            "cobalt-tools": {
                command: process.execPath,
                args: [path.join(PLUGIN_ROOT, 'cli', 'mcp-server.mjs'), '--profile', 'core']
            },
            "xerj": {
                command: "xerj",
                args: ["mcp"],
                env: { "XERJ_URL": "http://localhost:9200" }
            }
        };
        mergeMcpConfigFile(mcpDest, mcpServers);
        console.log(`  🌐 Configured Windsurf MCP config → ${mcpDest}`);
        installBrandAssets(path.join(globalWindsurfDir, 'cobalt'));
    }
    installBrandAssets(path.join(targetDir, '.windsurf', 'cobalt'));
    console.log(`  ✅ Installed Cobalt logo & icon → ${path.join(targetDir, '.windsurf', 'cobalt')}`);
}

function installForCline(projectDir) {
    const targetDir = projectDir ? path.resolve(projectDir) : process.cwd();
    const rulesSrc = path.join(PLUGIN_ROOT, '.clinerules');
    const rulesDest = path.join(targetDir, '.clinerules');
    if (fs.existsSync(rulesSrc)) {
        fs.copyFileSync(rulesSrc, rulesDest);
        console.log(`  ✅ Copied .clinerules → ${rulesDest}`);
    }
    installBrandAssets(path.join(targetDir, '.cline', 'cobalt'));
    for (const globalDirName of ['.cline', '.roo-cline']) {
        const globalDir = path.join(HOME, globalDirName);
        if (fs.existsSync(globalDir)) {
            installBrandAssets(path.join(globalDir, 'cobalt'));
        }
    }
    console.log(`  ✅ Installed Cobalt logo & icon → ${path.join(targetDir, '.cline', 'cobalt')}`);
}

function installForTrae(projectDir) {
    const targetDir = projectDir ? path.resolve(projectDir) : process.cwd();
    const rulesSrc = path.join(PLUGIN_ROOT, '.traerules');
    const rulesDest = path.join(targetDir, '.traerules');
    if (fs.existsSync(rulesSrc)) {
        fs.copyFileSync(rulesSrc, rulesDest);
        console.log(`  ✅ Copied .traerules → ${rulesDest}`);
    }
    installBrandAssets(path.join(targetDir, '.trae', 'cobalt'));
    const globalTraeDir = path.join(HOME, '.trae');
    if (fs.existsSync(globalTraeDir)) {
        installBrandAssets(path.join(globalTraeDir, 'cobalt'));
    }
    console.log(`  ✅ Installed Cobalt logo & icon → ${path.join(targetDir, '.trae', 'cobalt')}`);
}

function installForKimi(projectDir) {
    const targetDir = projectDir ? path.resolve(projectDir) : process.cwd();
    const rulesSrc = path.join(PLUGIN_ROOT, '.kimirules');
    const rulesDest = path.join(targetDir, '.kimirules');
    if (fs.existsSync(rulesSrc)) {
        fs.copyFileSync(rulesSrc, rulesDest);
        console.log(`  ✅ Copied .kimirules → ${rulesDest}`);
    }
    installBrandAssets(path.join(targetDir, '.kimi', 'cobalt'));
    const globalKimiDir = path.join(HOME, '.kimi');
    if (fs.existsSync(globalKimiDir)) {
        installBrandAssets(path.join(globalKimiDir, 'cobalt'));
    }
    console.log(`  ✅ Installed Cobalt logo & icon → ${path.join(targetDir, '.kimi', 'cobalt')}`);
}

function installForKiro(projectDir) {
    const targetDir = projectDir ? path.resolve(projectDir) : process.cwd();
    const rulesSrc = path.join(PLUGIN_ROOT, '.kirorules');
    const rulesDest = path.join(targetDir, '.kirorules');
    if (fs.existsSync(rulesSrc)) {
        fs.copyFileSync(rulesSrc, rulesDest);
        console.log(`  ✅ Copied .kirorules → ${rulesDest}`);
    }
    installKiroLayout(path.join(targetDir, '.kiro'), 'workspace');
    if (!projectDir && fs.existsSync(platforms.kiro.globalDir)) {
        installKiroLayout(platforms.kiro.globalDir, 'global');
    }
}

function installForOpenCode(projectDir) {
    const targetDir = projectDir ? path.resolve(projectDir) : process.cwd();
    installOpenCodeLayout(targetDir);
    if (!projectDir) {
        const globalDir = platforms.opencode.globalDir;
        if (fs.existsSync(globalDir)) {
            installOpenCodeLayout(globalDir, { global: true });
        }
    }
}

function removePathSafe(targetPath, dryRun) {
    if (!fs.existsSync(targetPath)) return false;
    console.log(`  ${dryRun ? 'Would remove' : 'Removing'} ${targetPath}`);
    if (!dryRun) fs.rmSync(targetPath, { recursive: true, force: true });
    return true;
}

function removeMcpServerEntry(destPath, serverName, mode = 'mcpServers', dryRun = false) {
    if (!fs.existsSync(destPath)) return false;
    let parsed;
    try {
        parsed = JSON.parse(fs.readFileSync(destPath, 'utf8'));
    } catch {
        return false;
    }
    const container = mode === 'opencode' ? parsed?.mcp?.servers : parsed?.mcpServers;
    if (!container || typeof container !== 'object' || !(serverName in container)) return false;
    console.log(`  ${dryRun ? 'Would remove' : 'Removing'} MCP entry "${serverName}" from ${destPath}`);
    delete container[serverName];
    if (!dryRun) {
        backupExistingFile(destPath);
        writeFileAtomicSync(destPath, JSON.stringify(parsed, null, 2) + '\n');
    }
    return true;
}

function getCobaltTargets(projectDir) {
    const cwd = projectDir ? path.resolve(projectDir) : process.cwd();
    // Brand/manifest directories are always removable; MCP configs are scrubbed entry-by-entry.
    return {
        antigravity: { dirs: [path.join(HOME, '.gemini', 'config', 'plugins', 'cobalt')], mcp: [] },
        claude: {
            dirs: [path.join(HOME, '.claude', 'cobalt'), ...(projectDir ? [path.join(cwd, '.claude', 'cobalt')] : [])],
            mcp: []
        },
        cursor: {
            dirs: [path.join(HOME, '.cursor', 'cobalt'), path.join(cwd, '.cursor', 'cobalt')],
            mcp: [{ path: path.join(HOME, '.cursor', 'mcp.json'), mode: 'mcpServers' }, { path: path.join(cwd, '.cursor', 'mcp.json'), mode: 'mcpServers' }]
        },
        codex: {
            dirs: [path.join(HOME, '.codex', 'cobalt'), ...(projectDir ? [path.join(cwd, '.codex', 'cobalt')] : [])],
            mcp: []
        },
        windsurf: {
            dirs: [path.join(HOME, '.codeium', 'windsurf', 'cobalt'), path.join(cwd, '.windsurf', 'cobalt')],
            mcp: [{ path: path.join(HOME, '.codeium', 'windsurf', 'mcp_config.json'), mode: 'mcpServers' }]
        },
        cline: {
            dirs: [path.join(HOME, '.cline', 'cobalt'), path.join(HOME, '.roo-cline', 'cobalt'), path.join(cwd, '.cline', 'cobalt')],
            mcp: []
        },
        trae: { dirs: [path.join(HOME, '.trae', 'cobalt'), path.join(cwd, '.trae', 'cobalt')], mcp: [] },
        kimi: { dirs: [path.join(HOME, '.kimi', 'cobalt'), path.join(cwd, '.kimi', 'cobalt')], mcp: [] },
        kiro: {
            dirs: [path.join(HOME, '.kiro', 'cobalt'), path.join(cwd, '.kiro', 'cobalt')],
            mcp: [{ path: path.join(HOME, '.kiro', 'settings', 'mcp.json'), mode: 'mcpServers' }]
        },
        opencode: {
            dirs: [
                path.join(HOME, '.config', 'opencode', 'cobalt'),
                path.join(HOME, '.config', 'opencode', 'plugins', 'cobalt'),
                path.join(cwd, '.opencode', 'cobalt'),
                path.join(cwd, '.opencode', 'plugins', 'cobalt')
            ],
            mcp: [
                { path: path.join(HOME, '.config', 'opencode', 'opencode.json'), mode: 'opencode' },
                { path: path.join(cwd, '.opencode', 'opencode.json'), mode: 'opencode' }
            ]
        }
    };
}

function runUninstall(selectedKeys, projectDir, dryRun) {
    const targets = getCobaltTargets(projectDir);
    let removed = 0;
    for (const key of selectedKeys) {
        const target = targets[key];
        if (!target) continue;
        for (const dir of target.dirs) {
            if (removePathSafe(dir, dryRun)) removed++;
        }
        for (const entry of target.mcp) {
            if (removeMcpServerEntry(entry.path, 'cobalt-tools', entry.mode, dryRun)) removed++;
        }
    }
    console.log(`\n${dryRun ? 'Dry-run' : 'Uninstall'} complete: ${removed} Cobalt artifact(s) ${dryRun ? 'would be removed' : 'removed'}.`);
    console.log('Shared skills/rules directories are intentionally preserved (remove them manually if no other IDE plugins rely on them).');
}

function runStatus(projectDir) {
    const targets = getCobaltTargets(projectDir);
    let installed = 0;
    for (const [key, platform] of Object.entries(platforms)) {
        const detected = platform.detect();
        const brandDir = targets[key]?.dirs?.[0];
        const assetsOk = Boolean(brandDir && BRAND_ASSET_FILES.every((file) => fs.existsSync(path.join(brandDir, 'assets', file))));
        const manifestPath = brandDir ? path.join(brandDir, 'plugin.json') : null;
        const manifestOk = Boolean(manifestPath && fs.existsSync(manifestPath) && (() => {
            try {
                return Boolean(JSON.parse(fs.readFileSync(manifestPath, 'utf8')).logo);
            } catch {
                return false;
            }
        })());
        if (assetsOk) installed++;
        console.log(`${detected ? '●' : '○'} ${platform.name}: ${detected ? 'detected' : 'not found'} | logo/icon: ${assetsOk ? 'installed' : 'missing'}${manifestOk ? ' | manifest logo: ok' : ''}`);
    }
    console.log(`\nBrand assets present for ${installed} platform target(s).`);
}

// --- CLI ---
async function main() {
    const args = process.argv.slice(2);
    if (args.length > 0 && !args[0].startsWith('-')) {
        const { spawnSync } = require('child_process');
        const cobaltCli = path.join(PLUGIN_ROOT, 'cli', 'cobalt.mjs');
        const result = spawnSync(process.execPath, [cobaltCli, ...args], {
            stdio: 'inherit',
            cwd: process.cwd()
        });
        if (result.error) {
            console.error(`❌ Failed to invoke cobalt CLI: ${result.error.message}`);
            process.exit(1);
        }
        process.exit(typeof result.status === 'number' ? result.status : 0);
    }
    const helpFlag = args.includes('--help') || args.includes('-h');
    const allFlag = args.includes('--all');
    const agyFlag = args.includes('--antigravity') || args.includes('--agy');
    const claudeFlag = args.includes('--claude');
    const cursorFlag = args.includes('--cursor');
    const codexFlag = args.includes('--codex');
    const windsurfFlag = args.includes('--windsurf');
    const clineFlag = args.includes('--cline');
    const traeFlag = args.includes('--trae');
    const kimiFlag = args.includes('--kimi');
    const kiroFlag = args.includes('--kiro');
    const opencodeFlag = args.includes('--opencode');
    const dryRunFlag = args.includes('--dry-run');
    const uninstallFlag = args.includes('--uninstall');
    const statusFlag = args.includes('--status');
    const projectIdx = args.indexOf('--project');
    let projectDir = null;
    if (projectIdx !== -1) {
        const nextArg = args[projectIdx + 1];
        if (!nextArg || nextArg.startsWith('--')) {
            console.error('❌ Error: --project flag requires a target directory path.');
            process.exit(1);
        }
        projectDir = nextArg;
    }
    const packIdx = args.indexOf('--pack');
    let packArg = null;
    if (packIdx !== -1) {
        packArg = args[packIdx + 1];
        if (!packArg || packArg.startsWith('--')) {
            console.error('❌ Error: --pack flag requires a value (comma-separated pack names or "smart").');
            process.exit(1);
        }
    }

    const pkg = require('../package.json');
    const version = pkg.version || '6.0.0';
    let skillCount = 160;
    try {
        skillCount = fs.readdirSync(path.join(PLUGIN_ROOT, 'skills'), { withFileTypes: true }).filter(e => e.isDirectory()).length || 160;
    } catch {
        skillCount = 160;
    }

    if (helpFlag || args.length === 0) {
        console.log(`
╔══════════════════════════════════════════════════════════╗
║       cobalt installer v${version.padEnd(6)} (2026 Edition)        ║
║   Universal AI Plugin for All Major AI IDE Platforms     ║
╚══════════════════════════════════════════════════════════╝

Usage: npx github:roedyrustam/cobalt [options] or node install.js [options]

Options:
  --all                   Install for all detected platforms
  --antigravity, --agy    Install for Antigravity
  --claude                Install for Claude Code (global + optional per-project)
  --cursor                Install for Cursor IDE (requires --project or defaults to cwd)
  --codex                 Install for OpenAI Codex CLI (global + optional per-project)
  --windsurf              Install for Windsurf (rules + MCP)
  --cline                 Install for Cline / Roo Code
  --trae                  Install for Trae IDE
  --kimi                  Install for Kimi CLI
  --kiro                  Install for Kiro (Power / IDE / CLI)
  --opencode              Install for OpenCode (config, plugin, agents, MCP)
  --project <path>        Target project directory (for per-project rules installation)
  --dry-run               Preview installation targets without writing to disk
  --uninstall             Remove Cobalt brand dirs + MCP entries (combine with platform flags or --all)
  --status                Show detected IDE platforms and Cobalt logo/icon installation status
  --pack <names|smart>    Install only selected skill packs (comma-separated) or auto-select for workspace
  --help, -h              Show this help message

Examples:
  npx github:roedyrustam/cobalt --all
  npx github:roedyrustam/cobalt --claude
  npx github:roedyrustam/cobalt --codex
  npx github:roedyrustam/cobalt --cursor --project ./my-app
  npx github:roedyrustam/cobalt --windsurf --project ./my-app
  node scripts/install.js --all
`);
        return;
    }

    if (statusFlag) {
        runStatus(projectDir);
        return;
    }

    if (uninstallFlag) {
        const selectedKeys = Object.keys(platforms).filter((key) =>
            allFlag || args.includes(`--${key}`) || (key === 'antigravity' && agyFlag));
        if (selectedKeys.length === 0) {
            console.error('❌ Specify --all or at least one platform flag (e.g. --antigravity, --claude, --cursor).');
            process.exit(1);
        }
        runUninstall(selectedKeys, projectDir, dryRunFlag);
        return;
    }

    if (packArg) {
        const { SKILL_PACKS, detectRecommendedPacks } = await import('./lib/skill-packs.mjs');
        if (packArg === 'smart') {
            const workspace = projectDir ? path.resolve(projectDir) : process.cwd();
            const rec = await detectRecommendedPacks(workspace);
            selectedSkillNames = new Set(rec.uniqueSkills);
            console.log(`🎯 Smart pack selection: [${rec.packs.join(', ')}] -> ${selectedSkillNames.size} skill(s)`);
        } else {
            const packNames = packArg.split(',').map((name) => name.trim()).filter(Boolean);
            const skills = new Set();
            for (const name of packNames) {
                const pack = SKILL_PACKS[name];
                if (!pack) {
                    console.error(`❌ Unknown skill pack '${name}'. Available: ${Object.keys(SKILL_PACKS).join(', ')}`);
                    process.exit(1);
                }
                for (const skill of pack.skills) skills.add(skill);
            }
            selectedSkillNames = skills;
            console.log(`🎯 Pack selection: [${packNames.join(', ')}] -> ${selectedSkillNames.size} skill(s)`);
        }
    }

    console.log(`\n🚀 cobalt installer v${version}\n`);

    console.log('📡 Detecting platforms...');
    Object.entries(platforms).forEach(([key, p]) => {
        const detected = p.detect();
        console.log(`  ${detected ? '✅' : '❌'} ${p.name}: ${detected ? 'detected' : 'not found'}`);
    });
    console.log('');

    if (dryRunFlag) {
        const cwd = path.resolve(projectDir || process.cwd());
        const brandDestinations = {
            antigravity: path.join(HOME, '.gemini', 'config', 'plugins', 'cobalt'),
            claude: path.join(HOME, '.claude', 'cobalt'),
            cursor: path.join(HOME, '.cursor', 'cobalt'),
            codex: path.join(HOME, '.codex', 'cobalt'),
            windsurf: path.join(HOME, '.codeium', 'windsurf', 'cobalt'),
            cline: path.join(cwd, '.cline', 'cobalt'),
            trae: path.join(cwd, '.trae', 'cobalt'),
            kimi: path.join(cwd, '.kimi', 'cobalt'),
            kiro: path.join(HOME, '.kiro', 'cobalt'),
            opencode: path.join(HOME, '.config', 'opencode', 'cobalt')
        };
        const selectedTargets = Object.entries(platforms)
            .filter(([key]) => allFlag || args.includes(`--${key}`) || (key === 'antigravity' && agyFlag))
            .map(([key, p]) => ({
                id: key,
                name: p.name,
                destination: p.globalDir || cwd,
                brandDestination: brandDestinations[key]
            }));
        console.log('🧪 Dry-run preview (no files written to disk):');
        for (const t of selectedTargets) {
            console.log(`  • ${t.name} -> ${t.destination}`);
            console.log(`    logo/icon -> ${t.brandDestination}`);
        }
        console.log('');
        return;
    }

    if (allFlag || agyFlag) {
        console.log('🔧 Installing for Antigravity...');
        installForAntigravity();
        console.log('');
    }

    if (allFlag || claudeFlag) {
        console.log('🔧 Installing for Claude Code...');
        installForClaude(projectDir);
        console.log('');
    }

    if (allFlag || cursorFlag) {
        console.log('🔧 Installing for Cursor IDE...');
        installForCursor(projectDir);
        console.log('');
    }

    if (allFlag || codexFlag) {
        console.log('🔧 Installing for OpenAI Codex CLI...');
        installForCodex(projectDir);
        console.log('');
    }

    if (allFlag || windsurfFlag) {
        console.log('🔧 Installing for Windsurf...');
        installForWindsurf(projectDir);
        console.log('');
    }

    if (allFlag || clineFlag) {
        console.log('🔧 Installing for Cline / Roo Code...');
        installForCline(projectDir);
        console.log('');
    }

    if (allFlag || traeFlag) {
        console.log('🔧 Installing for Trae IDE...');
        installForTrae(projectDir);
        console.log('');
    }

    if (allFlag || kimiFlag) {
        console.log('🔧 Installing for Kimi CLI...');
        installForKimi(projectDir);
        console.log('');
    }

    if (allFlag || kiroFlag) {
        console.log('🔧 Installing for Kiro (Power / IDE / CLI)...');
        installForKiro(projectDir);
        console.log('');
    }

    if (allFlag || opencodeFlag) {
        console.log('🔧 Installing for OpenCode...');
        installForOpenCode(projectDir);
        console.log('');
    }

    const installedSkillCount = selectedSkillNames ? selectedSkillNames.size : skillCount;
    console.log('✨ Installation complete!');
    console.log('⚡ Cobalt configuration synchronized for selected IDE platform(s).');
    console.log(`🔗 ${installedSkillCount} skill(s) are ready across configured IDE targets.\n`);
}

main().catch((err) => {
    console.error(`❌ Installer failed: ${err.message}`);
    process.exit(1);
});
