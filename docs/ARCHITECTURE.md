# Cobalt Architecture Overview

## Runtime Surfaces

1. **Rules & Skills** (`rules/AGENTS.md`, `skills/*/SKILL.md`)
   - Single canonical rule source compiled to 9 IDE entrypoints by `scripts/sync-rule-files.mjs`.
   - 160 domain skills loaded on demand; 9 specialist subagents in `agents/`.
2. **MCP Server** (`cli/mcp-server.mjs`, `scripts/mcp/*`)
   - 51 tools exposed over stdio and loopback Streamable HTTP / SSE.
   - Tool profiles (`core`, `frontend`, `backend`, `security`, `ai-mcp`, `full`) mask context by task.
   - Every tool has an explicit permission tier (`read`, `compute`, `mutate`) in `scripts/mcp/tool-permissions.mjs`.
   - Opt-in strict mode: `COBALT_MCP_STRICT_TIERS=1` blocks `mutate` tools unless `COBALT_MCP_ALLOW_MUTATING=1`.
3. **Cross-IDE Installer & Bridge** (`scripts/install.js`, `install.ps1`, `install.sh`, `scripts/cross-ide-bridge.mjs`)
   - Installs rules, skills, MCP config, hooks, and brand assets into Antigravity, Claude Code, Cursor, Codex, Kiro, OpenCode, Windsurf, Cline/Roo, Trae, and Kimi.
   - Config merges are atomic (`tmp` + rename) with `*.cobalt.bak` backups.
   - `--status` reports detected platforms and brand asset status; `--uninstall --all` removes Cobalt brand dirs and MCP entries while preserving shared skills/rules.
   - `--pack <names|smart>` installs only selected skill packs instead of copying all 160 skills.
4. **Brand Assets** (`assets/`, `scripts/sync-brand-assets.mjs`)
   - Canonical masters in `assets/`; derived copies verified byte-identical via `npm run brand:check`.
   - See `docs/BRANDING.md` for manifest field mappings per IDE.
5. **VS Code / Cursor Extension** (`extensions/vscode/`, `scripts/package-extension.mjs`)
   - Zero-dependency VSIX builder bundles `icon.png`, manifest, commands, and README.

## Release & Supply Chain

- `npm test`: verify-sync → graph audit → skill validation → Anti-Slop strict → full test suite.
- `.github/workflows/ci.yml`: matrix on Ubuntu, Windows, macOS.
- `.github/workflows/publish.yml`: tag-only release → tests → tarball audit → CycloneDX SBOM → VSIX + SHA-256 → npm publish with provenance → GitHub Release.
- `scripts/generate-sbom.mjs`: deterministic CycloneDX 1.5 SBOM from `package-lock.json`.

## Key Verification Gates

| Gate | Command |
| --- | --- |
| Manifest + brand + tool tier sync | `node scripts/verify-sync.mjs` |
| Brand asset integrity | `npm run brand:check` |
| Anti-Slop strict | `npm run anti-slop:strict` |
| Skill prompt-injection heuristic audit | `npm run audit:skills` |
| Tarball security audit | `npm run audit:tarball` |
| Unified doctor | `npm run doctor` |
| SBOM generation | `npm run sbom` |
