# Cobalt Brand Assets Guide

Single source of truth for Cobalt logos and icons across every supported IDE.

## Canonical Masters (`assets/`)

| File | Purpose | Format |
| --- | --- | --- |
| `assets/logo.svg` | Vector emblem for plugin manifests and SVG-aware surfaces | 512x512 viewBox, 256x256 default render |
| `assets/logo.png` | Card / marketplace logo and VS Code extension icon master | 256x256 PNG |
| `assets/icon.png` | Compact app/sidecar icon master | 256x256 PNG |

## Derived Copies

Run `npm run brand:sync` to regenerate byte-identical copies:

- `.opencode/plugins/cobalt/assets/{logo.svg,logo.png,icon.png}`
- `extensions/vscode/icon.png`
- `showcase/cobalt-logo.png`

`npm run brand:check` (also part of `verify-sync`, `npm test`, `doctor`, and CI) fails if any derived copy drifts from its master or if a PNG is non-square/invalid.

## IDE Manifest Fields

| IDE / Platform | Manifest | Fields |
| --- | --- | --- |
| Antigravity / Agent Plugins | `plugin.json` | top-level `logo` + `extensions["org.cobalt.platforms"].*` `logo`/`icon` |
| Gemini CLI / Antigravity extension | `gemini-extension.json` | `logo`, `icon` |
| Claude Code | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` | `logo`, `icon` (Claude Code ignores unknown fields but validates safely) |
| Cursor | `.cursor-plugin/plugin.json` | `logo`, `icon` |
| Codex | `.codex-plugin/plugin.json` | `logo`, `icon` |
| OpenCode | `.opencode/plugins/cobalt/package.json` | `icon`, `logo` + bundled `assets/` |
| VS Code extension | `extensions/vscode/package.json` | `icon` (bundled into VSIX) |
| NPM package | `package.json` | `icon`, `logo` |

## Installer Behavior

`node scripts/install.js --all` copies `icon.png`, `logo.png`, and `logo.svg` plus the platform manifest into the config root of each detected IDE:

- Antigravity: `~/.gemini/config/plugins/cobalt`
- Claude Code: `~/.claude/cobalt`
- Cursor: `~/.cursor/cobalt`
- Codex: `~/.codex/cobalt`
- Kiro: `~/.kiro/cobalt`
- OpenCode: `~/.config/opencode/cobalt` + `~/.config/opencode/plugins/cobalt/assets`
- Windsurf: `~/.codeium/windsurf/cobalt`
- Cline / Roo: `~/.cline/cobalt`
- Trae: `~/.trae/cobalt`
- Kimi: `~/.kimi/cobalt`

Config merges are atomic (temp file + rename) and preserve a `*.cobalt.bak` backup when an existing config is changed.

## Known Validator Warnings

- Antigravity reports `AGENTS.md` and `hooks/hooks.json` as structural notes/warnings because portable Agent Plugins load rules from `rules/AGENTS.md` and hooks from root `hooks.json`; both files are intentionally kept for cross-IDE compatibility.
- Claude Code reports unknown `logo`/`icon` fields as warnings; keeping them is safe and enables logo-aware third-party clients.
