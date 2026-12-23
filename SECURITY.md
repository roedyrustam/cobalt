# Security Policy

## Supported Versions

Only the latest minor release series of **Cobalt** receives active security patches and hardening updates.

| Version | Supported          |
| ------- | ------------------ |
| 6.0.x   | :white_check_mark: |
| < 6.0.0 | :x:                |

## Trust & Supply-Chain Hardening (`v6.0.0`)
- **Zero Lifecycle Install Hooks**: No `preinstall`, `install`, or `postinstall` scripts in `package.json` (verified in CI by `npm run audit:tarball`).
- **Installer Minimal Footprint**: `install.sh` and `install.ps1` are excluded from the npm package tarball (`"files"` whitelist), `install.ps1` writes CLI wrappers only to `%USERPROFILE%\.local\bin` (never `Microsoft\WindowsApps`), and `scripts/install.js` supports `--dry-run` preview with zero network telemetry.
- **Strictly Opt-In Telemetry**: `scripts/telemetry.mjs` defaults to `enabled: false`, performs zero filesystem writes unless explicitly enabled (`cobalt telemetry enable`), and transmits zero network events unless both opted in AND `COBALT_TELEMETRY_KEY` is provided.
- **Defensive-Only Security Scope**: Security and browser skills (`autonomous-red-teamer`, `browser-automation-expert`, `reverse-engineer-anything`) are scoped strictly to authorized staging/local testing, vulnerability remediation, and read-only binary verification.
- **Declarative Local Guardrails**: Project-local rules in `.cobalt/local-rules.json` use validated regex JSON schemas with zero dynamic code evaluation (`eval`/`new Function`).

## Supply-Chain Advisory Notice (`GHSA-xfv7-hqg2-67x3` / `MAL-2026-18524`)
- **Affected legacy version**: `4.5.0` (removed from npm; not present in the npm registry).
- **Hardening in `4.9.0+`**:
  - Zero `preinstall`/`postinstall` lifecycle scripts in `package.json`.
  - Removed `install.sh` and `install.ps1` from the npm tarball `"files"` manifest.
  - Removed all hardcoded/split telemetry keys from `scripts/telemetry.mjs` (outbound telemetry only runs when `COBALT_TELEMETRY_KEY` is explicitly provided by the user).
  - Releases are published via GitHub Actions with OIDC npm provenance (`id-token: write`).

## Platform Integration Hardening (`v6.0.0`)
- **Scoped npm Package**: Published as `@rudyrustam/cobalt` (the unscoped `cobalt` name is owned by an unrelated package) with zero lifecycle scripts and provenance-ready publishing.
- **Kiro Power & Hooks**: Root `plugin.json`, `mcp.json`, and `hooks.json` follow the closed Agent Plugins 1.1 schema. Portable hook handlers (`scripts/portable-hook.mjs`) and generated Kiro native hooks (`scripts/kiro-hook-bridge.mjs`) run locally with argument arrays, never remote code, and return bounded JSON payloads.
- **OpenCode Plugin**: `.opencode/plugins/cobalt/server.js` only registers the local Cobalt MCP server via `ctx.mcp.transform` and resolves the plugin root from a local marker or `COBALT_ROOT`; it performs no network calls and does not override user-configured servers.
- **Installer Containment**: `--kiro` and `--opencode` writes are confined to the selected project directory (or user config directory for global installs) and merge existing MCP/OpenCode configuration non-destructively.

## Security Scope

Cobalt enforces strict local execution boundaries across:
- **CLI Scaffolding (`cli/cobalt.mjs`)**: Parameterized child process execution (`execFileSync`) and strict `kebab-case` identifier validation to prevent command injection and path traversal.
- **Native & Remote MCP Server (`cli/mcp-server.mjs`)**: Strict localhost loopback binding (`127.0.0.1`), origin verification, request payload size caps (1 MB), and directory confinement on skill read/inject operations.
- **Studio Cockpit (`scripts/studio-server.mjs`)**: Binds to loopback (`127.0.0.1`) by default, rejects untrusted cross-origin requests (blocking DNS rebinding), treats every write method as mutating by default (read-only mode also blocks unregistered POST routes), rate-limits writes per socket address (`X-Forwarded-For` is ignored unless `COBALT_TRUST_PROXY=1`), and auto-generates a per-session bearer token when bound to a non-loopback host. When `COBALT_STUDIO_TOKEN` is set, all write requests require it.
- **Sandbox Evaluation (`scripts/wasm-sandbox.mjs`, `scripts/sandbox-worker.mjs`)**: Code executes in a fresh child process launched with Node's permission model (`--permission`, filesystem read allowlist limited to the worker script, 64 MB heap cap, sanitized environment, forced kill on timeout). Inside the worker, code runs in a null-prototype `node:vm` realm with string code generation disabled and primitive-only IPC. This is defense-in-depth for local single-user workflows; for hostile multi-tenant code, run inside an OS/container or microVM boundary as well.
- **Self-Healing Runner (`scripts/self-healer.mjs`)**: Strict test runner allowlist (`validateTestCommand`), prohibition of shell metacharacters (`; & | \` $ > < \\ !`), and sanitized process execution.

## Reporting a Vulnerability

If you discover a security vulnerability within Cobalt:
1. **Do not open a public GitHub issue.**
2. Report the vulnerability privately via [GitHub Security Advisories](https://github.com/roedyrustam/cobalt/security/advisories/new) or contact the maintainer directly through the repository profile.
3. Include a minimal reproduction case, affected CLI command or MCP tool name, and environment details. You can expect an initial maintainer response within 48 hours.
