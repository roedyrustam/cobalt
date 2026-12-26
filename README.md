<div align="center">
  <img src="./assets/logo.png" alt="Cobalt Logo" width="140" style="border-radius: 18px; margin-bottom: 12px;" />

# ⚡ Cobalt v6.0.1

**20 Core Deterministic Verifiers — < 2% False Positive, UU PDP Ready, Vendor-Agnostic PR Gate.**

Add executable AST guardrails, cross-IDE policy parity (`Cursor`, `Claude Code`, `Codex`, `Antigravity`), and SARIF v2.1.0 PR gates in 30 seconds — loading only the **10–18 active modules** matching your stack instead of bloated prompt packs.

<p align="center">
  <a href="https://cobalt.vercel.app/"><img src="./assets/badges/showcase.svg" alt="Web Showcase" height="28" /></a>
  <a href="https://github.com/roedyrustam/cobalt/releases"><img src="./assets/badges/npm.svg" alt="Release v6.0.1" height="28" /></a>
  <a href="https://github.com/roedyrustam/cobalt/actions/workflows/ci.yml"><img src="https://img.shields.io/badge/CI-passing-brightgreen.svg" alt="CI Status" height="28" /></a>
  <a href="docs/BENCHMARKS.md"><img src="./assets/badges/verifiers.svg" alt="20 Core Verifiers" height="28" /></a>
  <a href="https://github.com/roedyrustam/cobalt/blob/main/LICENSE"><img src="./assets/badges/license.svg" alt="License" height="28" /></a>
  <a href="https://github.com/roedyrustam/cobalt/blob/main/SECURITY.md"><img src="./assets/badges/telemetry.svg" alt="Security Policy" height="28" /></a>
</p>

[🇬🇧 English](#english) | [🇮🇩 Bahasa Indonesia](#bahasa-indonesia) | [🇨🇳 中文](#mandarin) | [🇩🇪 Deutsch](#german) | [🇯🇵 日本語](#japanese) | [📊 Benchmarks](docs/BENCHMARKS.md) | [🧭 Strategy](docs/DIFFERENTIATION_STRATEGY.md) | [⭐ Star](https://github.com/roedyrustam/cobalt)
</div>

---

### ⚡ Try It in 30 Seconds

```bash
# 1. Detect your stack and install only 10–18 relevant skills (95.8% fewer tokens)
npx github:roedyrustam/cobalt pack smart --install

# 2. Run deterministic guardrails & Anti-Slop strict gate (or emit SARIF v2.1.0)
npx github:roedyrustam/cobalt guard
npx github:roedyrustam/cobalt guard --format=sarif --sarif-out=reports/cobalt-guard.sarif

# 3. Preview safe auto-fixes as a unified diff before writing to disk
npx github:roedyrustam/cobalt fix src/app.css
```

**Drop into GitHub Actions as a PR Gate (`.github/workflows/ci.yml`):**

```yaml
- uses: roedyrustam/cobalt@main
  with:
    strict: 'true'
    sarif-out: 'reports/cobalt-guard.sarif'
```

<details>
<summary><b>More setup options (Cross-IDE dry-run, shell installers & benchmarks)</b></summary>

```bash
npx github:roedyrustam/cobalt profile init      # pin .cobaltrc.json profile
npx github:roedyrustam/cobalt doctor            # verify local setup
npx github:roedyrustam/cobalt --all --dry-run   # preview IDE rule targets without writing
npx github:roedyrustam/cobalt --claude --project .
```

- **Local verification:** `npm test` (Node test suite, CLI contract checks, and Anti-Slop strict gate) • `npm run doctor` (`8/8`) • `npm run eval:ab` (`12/12`) • `npm run bench:skills` (`100%` recall, `95.8%` token savings) • `npm run audit:tarball` (`2.4 MB`, `0` npm lifecycle scripts)
- **Full reports:** [`docs/BENCHMARKS.md`](docs/BENCHMARKS.md) • [`docs/DIFFERENTIATION_STRATEGY.md`](docs/DIFFERENTIATION_STRATEGY.md) • [`docs/CASE_STUDIES.md`](docs/CASE_STUDIES.md) • [`SECURITY.md`](SECURITY.md)
- **Optional shell installers:** [`install.sh`](install.sh) (Linux/macOS/WSL) • [`install.ps1`](install.ps1) (Windows PowerShell)

</details>

---

### 🎬 Deterministic Cross-IDE PR Gate in Action

<div align="center">
  <img src="./assets/cobalt-gate-flow.svg" alt="Cobalt Deterministic Cross-IDE PR Gate Flow" width="95%" />
</div>

---

### 🔒 Security & Transparency

- **Strictly Opt-In Telemetry**: Disabled by default (`enabled: false`), zero silent writes, zero events unless explicitly enabled via `cobalt telemetry enable` and `COBALT_TELEMETRY_KEY`.
- **Zero npm Lifecycle Scripts**: No `preinstall` / `postinstall` scripts; continuously audited by `npm run audit:tarball`.
- **Least-Privilege Local Services**: MCP SSE and Studio Cockpit bind to loopback (`127.0.0.1`) by default with Origin/Host checks, default-deny write handling, and per-session bearer tokens automatically generated if a non-loopback host is configured. Full policy in [`SECURITY.md`](SECURITY.md).

---

## 📊 Why Cobalt?

| Metric / Capability | Manual Ad-hoc Prompting | Static IDE Rules (.cursorrules) | ⚡ Cobalt Pro (Swarm) |
| :--- | :--- | :--- | :--- |
| **Deterministic PR Gate** | ❌ No merge enforcement | ⚠️ Advisory prose only | 🛡️ **20 Core Verifiers + SARIF v2.1.0 (< 2% FP target)** |
| **Regional & FinTech Compliance** | ❌ Generic prompts | ⚠️ Basic docs | 💳 **UU PDP No. 27/2022, DOKU SNAP BI HMAC, Double-Entry Ledger** |
| **Cross-IDE Policy Parity** | ❌ Locked to one session | ⚠️ Manual copy & drift | 🧭 **`cobalt bridge policy [compile\|check]` (SHA-256 Hash Gate)** |
| **Agent Coordination** | ❌ 1 confused LLM doing everything | ⚠️ Static rules without orchestration | 🤖 **Swarm Director & Focused Working Sets (10–18 active)** |
| **Full-Stack Lifecycle** | ❌ Fragmented & prone to regressions | ⚠️ Ad-hoc guidance | 🚀 **Autonomous 8-Phase Zero-To-Prod** |
| **Self-Evolving Rules** | ❌ Stale chat history | ❌ Manual rule authoring | 🧬 **`cobalt guard:promote` → `.cobalt/local-rules.json` → All IDEs** |
| **CI Resilience** | ❌ Breaks on node version mismatches | ❌ No auto-remediation | 🩺 **Autonomous CI Auto-Healer (`cobalt ci:heal`)** |
| **Tech Stack** | ⚠️ Often outputs legacy 2022 patterns | ⚠️ Stale prompts | ⚡ **React 19, Next.js 16+, Tailwind v4, Bun 1.2+** |
| **Code Gardening & QA** | ❌ Hallucinated dead code & slop | ❌ No automated debt check | 🧹 **Tech-Debt Auditor & Defensive Verification** |
| **Anti-Slop Gate** | ❌ Lazy stubs, placeholder stubs, & fluff | ⚠️ Untested static prompts | 🛡️ **Anti-Slop AST Scanner & Pre-Disk Gate** |
| **Visual Studio Cockpit** | ❌ None | ❌ None | 🎨 **Interactive 2D Graph, Policy Parity & Swarm Blackboard** |
| **Native MCP Server** | ❌ None | ❌ None | 🔌 **Stdio & SSE MCP v1.x Server with Profile Masking** |
| **Distribution** | ⚠️ Complex global installs | ⚠️ Manual copying | 📦 **Single-Binary (`cobalt package:binary`) & Zero Lifecycle Hooks** |
| **IDE Portability** | ❌ Locked to one interface | ⚠️ Cursor only | 🌐 **Antigravity, Cursor, Claude Code, Codex, Windsurf, Trae, Kiro, OpenCode** |

---

## 🧩 Verifier-Backed Domain Library (160 Optional Modules, Load Only 10–18)

Rather than dumping every prompt into your context window, Cobalt centers on **20 Core Deterministic Verifiers** (see [`docs/BENCHMARKS.md`](docs/BENCHMARKS.md)) backed by an optional library of **160 domain modules** that are auto-selected per stack (`npx github:roedyrustam/cobalt pack smart --install`) for **95.9% lower token overhead**.

> 📖 **Browse Complete Directory**: View the comprehensive [160-Skill Interactive Catalog (`CATALOG.md`)](CATALOG.md) or explore the interactive live showcase at [**cobalt.vercel.app**](https://cobalt.vercel.app/) or generate machine-readable indexes anytime via `cobalt docs markdown` or `cobalt docs json`.


| 🎨 **Frontend & Mobile UI/UX** (37 Skills) | ⚙️ **Backend, Systems & API Design** (24 Skills) |
| :--- | :--- |
| `angular-expert` <br> `apple-ecosystem-expert` <br> `astro-framework-expert` <br> `blockchain-web3-expert` <br> `browser-extension-mv3-pro` <br> `cdp-browser-debugging-expert` <br> `design-system-architect` <br> `desktop-electron-expert` <br> `ephemeral-generative-ui-architect` <br> `flutter-dart-expert` <br> `form-validation-expert` <br> `global-a11y-i18n-expert` <br> `glsl-shader-expert` <br> `hig` <br> `htmx-hypermedia-expert` <br> `micro-frontend-architect` <br> `mobile-expo-expert` <br> `modern-css-native-expert` <br> `nextjs-app-router-expert` <br> `performance-web-vitals` <br> `pwa-offline-first-expert` <br> `reactive-sync-engine-expert` <br> `rich-text-editor-expert` <br> `senior-frontend` <br> `solidjs-expert` <br> `spa-orchestrator` <br> `state-management-expert` <br> `svelte-sveltekit-expert` <br> `svg-animation-motion-expert` <br> `tailwind-expert` <br> `tanstack-query-expert` <br> `tauri-expert` <br> `ui-ux-pro-max` <br> `visual-ui-auditor` <br> `vue-frontend-expert` <br> `web-3d-graphics-expert` <br> `webxr-ar-vr-expert` | `ai-cloud-sandbox-expert` <br> `api-design-expert` <br> `api-gateway-proxy-expert` <br> `async-queue-temporal-expert` <br> `autonomous-api-drift-healer` <br> `bun-runtime-expert` <br> `cloudflare-workers-expert` <br> `composable-mach-architect` <br> `domain-driven-design-expert` <br> `event-driven-architect` <br> `fullstack-expert` <br> `go-programming-expert` <br> `graphql-apollo-expert` <br> `js-backend-expert` <br> `legacy-code-translator` <br> `living-codebase-ast-graph` <br> `monorepo-architect` <br> `python-programming-expert` <br> `rust-programming-expert` <br> `scalability-clean-code` <br> `spec-driven-development-expert` <br> `typescript-expert` <br> `wasm-edge-computing-expert` <br> `web-game-engine-expert` |

| 🤖 **Frontier AI, LLM, MCP & Multi-Agent** (33 Skills) | 💸 **SaaS, FinTech, E-Commerce & Growth** (16 Skills) |
| :--- | :--- |
| `a2a-agent-protocol-expert` <br> `affective-computing-emotion-ai` <br> `agent-evals-benchmark-expert` <br> `agentic-coding-workflow-expert` <br> `agentic-memory-architect` <br> `agentic-micro-economy-architect` <br> `ai-llm-integration-expert` <br> `ai-media-generation-expert` <br> `ai-prompt-engineering-expert` <br> `ai-safety-governance-expert` <br> `computer-use-os-agent-expert` <br> `deep-research-analyst` <br> `durable-agent-execution-expert` <br> `frontier-ai-models-expert` <br> `gemini-agent-booster` <br> `graph-rag-knowledge-expert` <br> `kv-cache-prefix-optimizer` <br> `llm-finops-router` <br> `llm-observability-expert` <br> `local-slm-edge-ai-expert` <br> `mcp-apps-ui-expert` <br> `mcp-server-architect` <br> `multi-agent-orchestration` <br> `neurosymbolic-genetic-synthesizer` <br> `parallel-tool-orchestrator` <br> `pydantic-ai-expert` <br> `speculative-multi-draft-synthesizer` <br> `synthetic-data-finetuning-expert` <br> `test-time-compute-optimizer` <br> `vector-db-rag-expert` <br> `vercel-ai-sdk-expert` <br> `voice-ai-realtime-agent` <br> `xerj-search-expert` | `agentic-m2m-settlement` <br> `app-promo-media-expert` <br> `chatbot-messaging-expert` <br> `data-telemetry-expert` <br> `doku-payment-gateway` <br> `double-entry-ledger-fintech-expert` <br> `ecommerce-expert` <br> `email-notification-expert` <br> `feature-flag-analytics-expert` <br> `headless-cms-expert` <br> `n8n-automation-expert` <br> `payment-gateway-expert` <br> `saas-architect` <br> `saas-billing` <br> `saas-multi-tenant` <br> `seo` |

| 🛡️ **Testing, Security, Anti-Slop & Reverse Engineering** (26 Skills) | 🚀 **Data, Media, Lifecycle & DevOps Orchestration** (24 Skills) |
| :--- | :--- |
| `ai-code-review-autonomous` <br> `anti-slop` <br> `app-analyzer-optimizer` <br> `authentication-identity-expert` <br> `autonomous-red-teamer` <br> `autonomous-tdd-debugger` <br> `biome-linter-formatter-expert` <br> `compliance-gdpr-privacy-expert` <br> `e2e-testing-expert` <br> `error-resilience-expert` <br> `fga-rebac-authorization-expert` <br> `firebase-security-expert` <br> `formal-spec-z3-verifier` <br> `logging-error-tracking-expert` <br> `mcp-sampling-critic` <br> `passkeys-webauthn-identity-expert` <br> `post-quantum-crypto-migrator` <br> `prompt-injection-firewall` <br> `property-mutation-testing-expert` <br> `rate-limit-abuse-prevention` <br> `reverse-engineer-anything` <br> `sbom-supply-chain-security-expert` <br> `sovereign-id-compliance-expert` <br> `supabase-security-expert` <br> `zero-tech-debt-auditor` <br> `zero-trust-secret-vault` | `brainstorming` <br> `browser-automation-expert` <br> `ci-cd-devops-architect` <br> `cloud-hosting-expert` <br> `data-pipeline-etl-expert` <br> `data-visualization-expert` <br> `database-orm-expert` <br> `dependency-upgrade-migrator` <br> `docker-container-expert` <br> `documentation-site-expert` <br> `file-upload-media-expert` <br> `geospatial-maps-expert` <br> `kubernetes-gitops-platform-expert` <br> `olap-columnar-analytics-expert` <br> `pdf-document-generation-expert` <br> `prd-architect` <br> `production-ready-hardener` <br> `realtime-collaboration-expert` <br> `search-engine-expert` <br> `self-healing-cloud-orchestrator` <br> `session-memory-manager` <br> `sse-websocket-streaming-expert` <br> `website-design-cloner` <br> `zero-to-prod-orchestrator` |

---

## 🤖 Native Specialist Subagents (Antigravity & Swarm Topologies)

Cobalt bundles 9 dedicated specialist subagents residing in `agents/`, ready to execute complex cross-domain tasks autonomously via Fan-Out / Fan-In and Critic-Validator loops:

| Specialist Subagent | File | Core Mission & Bound Skills |
| :--- | :--- | :--- |
| **`swarm-architect`** | [`agents/swarm-architect.md`](agents/swarm-architect.md) | **Discovery, PRD & ERD**: High-level system architecture, PostgreSQL DDL schemas, and DDD bounded contexts. |
| **`fullstack-craftsman`** | [`agents/fullstack-craftsman.md`](agents/fullstack-craftsman.md) | **Production Fullstack**: React 19, Next.js 16, Tailwind v4, Hono/Bun/Node backend, and Prisma/Drizzle ORM. |
| **`quality-guardian`** | [`agents/quality-guardian.md`](agents/quality-guardian.md) | **Quality & Security Gate**: TDD self-healing, Playwright E2E, defensive security checks, and Anti-Slop audit. |
| **`fintech-payment-sentinel`** | [`agents/fintech-payment-sentinel.md`](agents/fintech-payment-sentinel.md) | **FinTech & Payments**: DOKU Checkout, SNAP BI Direct API, HMAC-SHA512 webhook security, and atomic idempotency. |
| **`ai-mcp-engineer`** | [`agents/ai-mcp-engineer.md`](agents/ai-mcp-engineer.md) | **AI & MCP Protocols**: Model Context Protocol (MCP v1.x) servers, A2A agent interoperability, durable workflows, and Gemini booster. |
| **`cloud-devops-sre`** | [`agents/cloud-devops-sre.md`](agents/cloud-devops-sre.md) | **Cloud, DevOps & SRE**: Kubernetes GitOps (ArgoCD/Cilium), Docker hardening, CycloneDX SBOM supply chain security, and Zero-Trust secrets. |
| **`data-rag-architect`** | [`agents/data-rag-architect.md`](agents/data-rag-architect.md) | **Data, OLAP & RAG**: ClickHouse/DuckDB OLAP analytics, Linear-style reactive sync engines, hybrid Vector/Graph RAG, and OpenFGA/SpiceDB ReBAC. |
| **`mobile-spatial-craftsman`** | [`agents/mobile-spatial-craftsman.md`](agents/mobile-spatial-craftsman.md) | **Mobile, Desktop & Spatial**: React Native/Expo, Flutter, Tauri v2, 3D WebGPU/Three.js, TSL/WGSL shaders, and WebXR spatial computing. |
| **`reverse-security-auditor`** | [`agents/reverse-security-auditor.md`](agents/reverse-security-auditor.md) | **Reverse Engineering & Binary Audit**: REA/Ghidra/LLDB binary decompilation, Electron/firmware triage, `Evidence` spans, and Z3/SBOM verification. |

> 💡 **Custom Agent Generation**: Create tailored subagents for any project across Antigravity (`.agents/agents/`), Cursor (`.cursor/rules/`), and Claude Code (`.claude/rules/`) using `cobalt create-agent --name <name> --skills <skills>`.

---

## 🧠 Core Verification & Engineering Engines (P1 – P8)

Cobalt embeds 8 local CLI/MCP verification and context-compression engines alongside 30 standalone domain verifier scripts:

| Engine | Command | Description |
| :--- | :--- | :--- |
| **P1: Prompt-Cache Compiler** | `cobalt compile-cache` | Compiles deterministic prefix instruction set into `.cache-prefix.json` (>1024 tokens) to lock KV-Cache reuse, slashing billing by 75–90% and accelerating TTFT by 10x. |
| **P2: In-Memory DB Sandbox** | `cobalt db:eval [file\|--sql]` | In-memory SQLite DDL/migration simulation engine to audit RLS policies, catch missing FK indexes, and prevent destructive `DROP TABLE/COLUMN` before production. |
| **P3: AST Subgraph Engine** | `cobalt ast <action> [args]` | In-memory AST symbol inspection (`symbols`), targeted function isolation (`inspect`), and dependency blast radius calculation without token bloat. |
| **P4: Speculative PRM Arbiter**| `cobalt arbitrate [draftA] [draftB]`| Heuristic Process Reward Model (PRM) evaluator scoring competing code drafts across Type Safety, Anti-Slop, Error Resilience, and Algorithmic Complexity. |
| **P5: Invariant Verifier (SMT)**| `cobalt verify-invariants [file]` | Proves state machine transitions (SaaS billing, auth, orders), detects unreachable states and deadlocks, and generates SMT-LIB 2.0 specifications for Z3/CVC5. |
| **P6: Ephemeral Process Sandbox**| `cobalt sandbox "<code\|file>"` | Fresh permission-restricted child process (`--permission`, worker-only fs read, 64 MB memory cap, stripped env) evaluating AI code with wall-clock kill and no host fs/process access. |
| **P7: Universal SaaT Dispatcher** | `cobalt skill exec <skill> <act>` | Turns all 160 declarative skills & 1,004 smoke-tested code blueprints into deterministic executable tools across 8 domain adapters, per-skill AST/Regex guardrails (`rules`/`verify`), contextual file/intent auto-routing (`skill="auto"`), language-segmented loading (`read --lang=en\|id` for 45–55% token savings), 9 multi-skill chains (`cobalt skill chain`), and subagent micro-slices (`.skill-slices.json`). |
| **P8: Schema Drift Healer** | `cobalt drift:heal [sql] [ts]` | Detects structural drift between PostgreSQL DDL schemas and TypeScript/Zod/OpenAPI contracts (missing columns, nullability, RLS) and synthesizes a zero-drift healing patch. |

### ⚡ Executable Skill Engine & Contextual Auto-Router (`skill-rules-engine`)
Every skill in Cobalt is backed by deterministic execution and active guardrails rather than passive prose:
- **Per-Skill AST & Regex Guardrails (`rules` / `verify`)**: Enforces framework-specific invariants (e.g., Next.js 16 async `params`, React 19 Compiler & `useEffect` fetch bans, Tailwind v4 `@theme` CSS-first tokens, Vue 3.5 `<script setup>` & Pinia, Svelte 5 Runes, Rust `// SAFETY:` comments & `.unwrap()` bans, Go error handling, Python Pydantic v2 `.model_dump()`, PostgreSQL RLS, DOKU/SNAP BI constant-time `timingSafeEqual` HMAC & integer minor-unit currency, Docker `:latest` tag bans, and MCP stdio `stdout` protection).
- **Contextual File & Intent Auto-Router (`cobalt skill exec auto verify --file=<path>`)**: Automatically matches file extensions (`.rs`, `.go`, `.py`, `.vue`, `.svelte`, `.tsx`, `Dockerfile`, `.sql`, `.wgsl`) and import signatures to the appropriate domain skills and executes their guardrails inside `cobalt_verify_gate`.
- **Language-Segmented Skill Loading (`--lang=en|id`)**: Loads only the English or Bahasa Indonesia section of any `SKILL.md` (with optional boilerplate stripping), cutting context window consumption by **45–55%** with zero loss of technical blueprints.
- **Smart AST-Aware Blueprint Slicing**: Extracts complete function/component signatures and indexes all 1,004 code blocks by Markdown section headings (`--query=<keyword>`).
- **Model-Adaptive Skill Shaping (`--tier=reasoning|balanced|fast`)**: Tailors `cobalt_get_skill` & `cobalt skill slice` payloads to the active model tier (~220t Micro-Delta Invariants for reasoning models vs compact slice + primary blueprint + checklist for fast/edge models).
- **30 Standalone Executable Domain Verifiers & Comment-Aware Guards**: `stripCodeComments()` eliminates false positives in comments/URLs, while `cobalt skill exec <skill> verify --file=<path>` executes standalone `skills/*/scripts/*audit.mjs` verifiers across 30 critical stacks.
- **Dynamic Workspace Profile (`.cobaltrc.json`), Local Guardrails & Dynamic MCP Switching**: Pin 10–18 active skills via `cobalt profile init|sync`, install focused domain packs (`cobalt pack list|smart|install <pack>`) instead of all 160 skills, promote repo bugs into `.cobalt/local-rules.json` via `cobalt guard:promote`, catch per-table SQL RLS and unawaited async handler bugs via structural AST checks, benchmark pass@1 lift via `npm run eval:ab`, verify 30-framework freshness via `npm run freshness`, and auto-switch MCP tool profiles (`cobalt_tool_profile(action="auto")` emitting `notifications/tools/list_changed`).

### 🔬 Reverse Engineering & Binary Analysis (REA Unified Skill)
Cobalt integrates the unified **REA (`reverse-engineer-anything`)** suite for evidence-backed binary, firmware, managed/Electron, and runtime inspection:
- `reverse-engineer-anything` — Decompile & analyze native binaries (Ghidra/LLDB), Electron/JS bundles, APK/firmware images, capture live web `AgentEnv` bundles, and enforce REA tool contracts, analysis optimization, CI/test fixture audits, and release provenance (`references/rea-maintainers.md`).
---

## 🔌 Native Model Context Protocol (MCP v1.x) Server

Cobalt provides a native standalone MCP server running over standard I/O (JSON-RPC 2.0) and Server-Sent Events (SSE). Connect it to Claude Desktop, Cursor, Antigravity, Codex, Kiro, or OpenCode via `mcp_config.json` (or run `cobalt mcp:setup --client kiro|opencode`):

```bash
# Start the MCP server manually or via cobalt CLI
cobalt mcp
# or npm run mcp
```

**Default profile:** the bundled IDE configs start the server with `--profile core` (10 tools). Call `cobalt_tool_profile` with `action: "set"` to load `frontend`, `backend`, `security`, `ai-mcp`, or `full`.

**Claude Code plugin:** installing the plugin registers this MCP server and three lifecycle hooks from `hooks/claude-hooks.json`. The hooks run `scripts/hook-handler.mjs`, add context to the session, and write state under `.agents/memory/` in your project.

```bash
/plugin marketplace add roedyrustam/cobalt
/plugin install cobalt@cobalt
```

### Registered Frontier MCP Tools:
1. `cobalt_ast_query` — Query AST symbols, inspect function bodies, or compute refactoring blast radius.
2. `cobalt_eval_sql` — Evaluate DDL schemas and audit PostgreSQL RLS policies in an in-memory sandbox.
3. `cobalt_arbitrate_code` — Score and arbitrate competing code solutions via Process Reward Model (PRM).
4. `cobalt_verify_invariants` — Formally prove state machine invariants and generate SMT-LIB 2.0 formulas.
5. `cobalt_get_skill` — Fetch instructions and contracts from any of the 160 specialized skills (supports `mode: "compact"` micro-slices and `lang: "en"|"id"` language-segmented loading for 45–85% token savings).
6. `cobalt_list_skills` — Discover all 160 skills with domain categories, summaries, and tags.
7. `cobalt_inject_skill` — Directly inject one or more skills into `.agents/skills/<name>`.
8. `cobalt_compile_cache` — Compile and lock deterministic prompt prefix for KV-Cache optimization.
9. `cobalt_memory` — Read and write cross-session architectural decisions and emit compact checkpoints.
10. `cobalt_swarm` — Generate multi-agent execution plans (Fan-Out/Fan-In, Saga, Critic-Validator).
11. `cobalt_eval_sandbox` — Safely execute and verify ephemeral JavaScript/TypeScript code snippets in an isolated micro-sandbox.
12. `cobalt_critic_validate` — Autonomous Critic-in-the-Loop review gate verifying code quality and AST invariants.
13. `cobalt_visual_audit` — Multimodal visual UI compliance audit for Anti-Slop Pillar 7 rubrics.
14. `cobalt_swarm_dispatch` — Concurrently dispatch parallel multi-agent workers with automated skill binding, sandbox verification, and Critic-in-the-Loop auditing.
15. `cobalt_finops_report` — Query local FinOps token consumption metrics and estimated prompt caching (KV-Cache) cost savings.
16. `cobalt_graph_query` — Query indexed AST symbols and dependency blast radius in `.agents/graph/symbol_graph.json`.
17. `cobalt_graph_search` — High-precision local Hybrid GraphRAG search combining BM25, TF-IDF vector, and AST boost.
18. `cobalt_pr_review` — Autonomous GitHub PR review bot auditing git diffs against Sovereign Anti-Slop rubrics.
19. `cobalt_self_heal` — Autonomous test runner and self-healing failure diagnoser with proposed patch generation.
20. `cobalt_registry_search` — Search decentralized community skills registry by keyword or category.
21. `cobalt_registry_install` — Install gold-standard verified skills directly from registry into `.agents/skills/`.
22. `cobalt_bridge_status` — Inspect Universal Cross-IDE Bridge status across Antigravity, Claude, Cursor, Codex, Kiro, and OpenCode.
23. `cobalt_bridge_sync` — Synchronize rules, skills, and context bundles across all detected AI platforms.
24. `cobalt_verify_gate` — Atomic in-memory pre-commit verification gate evaluating candidate code before writing to disk.
25. `cobalt_swarm_bus` — Query active swarms, telemetry events, or emit inter-agent broadcast coordination signals.
26. `cobalt_package_extension` — Build zero-dependency `.vsix` companion extension archive for VS Code and Cursor.
27. `cobalt_learn_skill` — Synthesize complete gold-standard bilingual skills from raw project codebases or repository patterns.
28. `cobalt_skill_dispatch` — Universal Skill-as-a-Tool (SaaT) Dispatcher executing any of the 160 skills or `skill: "auto"` (`blueprint`, `slice`, `extract-code`, `rules`, `read`, `audit`, `eval`, `verify`, `generate`, `fuzz`, `chain` for multi-skill DAG workflows such as `saas-launch-gate`, `ai-agent-hardening`, `fintech-settlement-gate`, `zero-debt-release`).
29. `cobalt_batch` — Execute multiple MCP tools concurrently in a single JSON-RPC round-trip (`Promise.allSettled`).
30. `cobalt_run_benchmark` — Run performance, KV-Cache, and latency benchmark suite across all engines.
31. `cobalt_git_hooks` — Install, inspect, or remove Sovereign Guard Git pre-commit hooks.
32. `cobalt_optimize_budget` — Compute dynamic token budget allocations and context window slices.
33. `cobalt_skill_drift` — Audit all 160 skills for structural drift, frontmatter compliance, and health scores (`100/100`).
34. `cobalt_terminal_monitor` — Real-time system health, memory, and swarm telemetry monitor.
35. `cobalt_speculative_consensus` — Parallel multi-draft speculative execution with AST-aware consensus arbitration.
36. `cobalt_detect_stack` — Auto-detect project tech stack (`package.json`, `Cargo.toml`, `go.mod`, `pyproject.toml`) and recommend matching skills.
37. `cobalt_tool_profile` — Dynamically switch active MCP tool exposure profiles (`full`, `core`, `frontend`, `backend`, `security`, `ai-mcp`) to cut schema token overhead. The server starts in `core` (10 tools, about 8 KB of schema, against 33 KB for all 51).
38. `cobalt_gemini_cache` — Prepare repository context caching payloads and estimate tokens for Gemini 4 Pro / 3.8 Flash Context Caching API (>32k tokens, 75–90% discount).
39. `cobalt_gemini_budget` — Dynamic System-2 thinking budget controller generating calibrated `thinkingConfig` (`2K–64K` tokens) for Gemini 4 Pro / 3.8 Flash.
40. `cobalt_sentinel_audit` — Fast in-memory Sentinel Gate auditing candidate or workspace files against Anti-Slop Pillars 1–7, 5-state UI contracts, and SQL RLS before persistence.
41. `cobalt_blackboard` — Swarm A2A Shared Blackboard to read, write, or list shared schemas, API DTOs, and architectural decisions across concurrent subagents.
42. `cobalt_evolve_skill` — Autonomous Skill & Codex Evolver inspecting codebases, detecting framework drift, and synthesizing Gold-Standard skills and cross-IDE rules.
43. `cobalt_a2a_card` — Generate or export RFC-A2A Protocol Agent Card (`/.well-known/agent.json`) for federated multi-agent discovery and handshakes.
44. `cobalt_drift_heal` — P8 Tri-Layer Schema Drift Healer detecting structural drift across PostgreSQL DDL, Drizzle ORM, Prisma, and TypeScript/Zod/OpenAPI contracts.
45. `cobalt_worktree_swarm` — Ephemeral Git worktree isolation (`create`, `merge`, `remove`, `cleanup`) under `.agents/worktrees` to prevent subagent file collisions.
46. `cobalt_semantic_search` — Zero-cost local semantic code and skill search via in-process TF-IDF n-gram vectors with zero API tokens.
47. `cobalt_micro_tdd` — In-memory hot-loop micro-TDD compiler transpiling and running code assertions in `<15ms` isolated VM without disk I/O.
48. `cobalt_visual_heal` — Multimodal Vision UI and layout self-healing auditing WCAG 2.2 44px touch targets, focus rings, overflow, and synthesizing drop-in patches.
49. `cobalt_audit_tarball` — Supply-chain npm tarball and lifecycle hook auditor verifying zero forbidden files, secrets, or dangerous install scripts.
50. `cobalt_audit_bloat` — Zero-bloat skill compression and pairwise Jaccard overlap analyzer identifying oversized skills and redundancy candidates.
51. `cobalt_eval_skills` — Deterministic skill routing and token-compression eval harness measuring Top-8 recall, Precision@3, MRR, and negative routing rejection.

### ⚡ Cobalt Studio Cockpit & Remote MCP (Visual Dashboard)
Cobalt features a zero-dependency local web cockpit with interactive panels, topological DAG workflow designer, and Server-Sent Events (SSE) remote transport:
```bash
# Launch visual web cockpit (opens http://localhost:3888) with 11 interactive tabs & Remote MCP
cobalt studio

# Universal Cross-IDE State Bridge: synchronize rules & 160 skills across Antigravity, Claude, Cursor, Codex, Kiro, OpenCode
cobalt bridge [status|sync|bundle]

# Autonomous Skill Synthesizer: synthesize gold-standard bilingual skills from raw codebase patterns
cobalt learn <skill-name> [--repo <url>] [--category <cat>]

# Pre-Disk Verification Gate: validate candidate code in-memory (AST, Anti-Slop, security, sandbox)
cobalt verify-gate <code|file>

# Real-Time Swarm Concurrency Bus: observe active agent swarms and broadcast coordination events
cobalt swarm:bus [status|events|broadcast]

# Local Hybrid GraphRAG Search: search codebase symbols via BM25 + Vector Cosine + AST connectivity
cobalt graph:search "<query>" [--top-k 5]

# Zero-Dependency VSIX Packager: build companion extension archive for VS Code & Cursor in <50ms
cobalt package:vscode

# Interactive Project Scaffolding Wizard (custom stack & tailored skills)
cobalt wizard

# Execute and verify code in Ephemeral Process Sandbox (permission-restricted child process, timeout kill)
cobalt sandbox "<code|file>" [--timeout <ms>]

# Dispatch parallel multi-agent workers concurrently with automated skill binding & synthesis
cobalt swarm:dispatch "<task>" [--concurrency 3]

# Track token economics, KV-cache efficiency, and estimated financial savings
cobalt finops status

# Run Critic-in-the-Loop code / PRD audit
cobalt critic <file>

# Run Multimodal Visual UI audit (Pillar 7 Anti-Slop)
cobalt visual-audit <file|code>

# Or run standalone Remote MCP Server for Claude Desktop, Cursor, or remote agents
cobalt mcp --transport sse --port 3333

# Autonomous Skill & Codex Evolver: evolve skills & multi-platform codex rules
cobalt evolve <skill-name> [--category <cat>] [--from-repo <dir>]

# Autonomous CI Auto-Healer: diagnose stack traces and apply safe remediation
cobalt ci:heal [command|logPath] [--dry-run|--apply]

# Standalone Single-Binary Compiler: package zero-dependency executable
cobalt package:binary [--platform <os>] [--arch <arch>]

# Run the complete Sovereign Quality & Anti-Slop Guard (sync, skill validation, Anti-Slop, and all tests)
cobalt guard
```

### 💻 Native VSCode & Cursor IDE Companion Extension
Cobalt includes a native extension package in [`extensions/vscode/`](extensions/vscode/):
- **Status Bar Indicator**: Live status displaying `$(zap) Cobalt: 160 Skills Active`.
- **Command Palette & Context Menus**: 11 native commands including Studio Cockpit, Scaffolding Wizard, Sovereign Guard, Active Document Critic, Token FinOps Report, Pre-Disk Gate, and Swarm Dispatcher.
- **Packaging & Installation**: Build zero-dependency `.vsix` anytime via `cobalt package:vscode` or `npm run package:vscode` in <50ms and install directly into VSCode, Cursor, or Windsurf.

---

<a name="english"></a>
## 🇬🇧 English Version

Welcome to **Cobalt** — **20 Core Deterministic Verifiers — < 2% False Positive, UU PDP Ready, Vendor-Agnostic PR Gate.** Rather than competing on raw prompt count, Cobalt enforces deterministic AST checks, **UU PDP No. 27/2022** & **DOKU SNAP BI** compliance, and SHA-256 cross-IDE policy parity across Cursor, Claude Code, Codex, Antigravity, Kiro, and OpenCode. When you need domain context, it loads only the **10–18 active modules** matching your stack (from an optional library of 160).

### 🚀 Universal Installation Guide (All IDEs & LLMs)
*Supported Platforms: Google Antigravity (AGY), Claude Code, Cursor IDE, OpenAI Codex CLI, Windsurf, Trae, VSCode (Cline / Roo Code), Kimi, Kiro (Power / IDE / CLI), and OpenCode.*

#### Method 1: GitHub NPX Installation (Recommended — npm release pending)
The CLI runs directly from the GitHub repository until the npm package is published:
```bash
# Run installer for all detected IDEs & platforms
npx github:roedyrustam/cobalt --all

# Scaffold a new project
npx github:roedyrustam/cobalt init my-project
```
> **Note:** `@rudyrustam/cobalt` is not yet published on npm. Until the npm release, use the GitHub commands above (or the clone/manual methods below). The unscoped `cobalt` package on npm is an unrelated project.

#### Method 2: GitHub Clone or Global Git Install (Always Latest)
You can install or execute Cobalt directly from the GitHub repository using any of the following methods:

**Option A: Global Install from Git URL**
```bash
npm install -g git+https://github.com/roedyrustam/cobalt.git
cobalt --all
```

**Option B: Clone & Universal Multi-Platform Installer**
Clone the repository and run the built-in installer to auto-configure all your tools:
```bash
git clone https://github.com/roedyrustam/cobalt.git
cd cobalt
npm ci --ignore-scripts

# Run installer across all detected platforms:
npm run install-all
# (or node scripts/install.js --all)
```

**Option C: Direct Git Clone for Google Antigravity (AGY)**
Google Antigravity natively loads plugins from `~/.gemini/config/plugins/`. Clone directly into your Antigravity plugins directory:
```bash
# macOS & Linux:
git clone https://github.com/roedyrustam/cobalt.git ~/.gemini/config/plugins/cobalt

# Windows (PowerShell):
git clone https://github.com/roedyrustam/cobalt.git "$HOME\.gemini\config\plugins\cobalt"
```

**Option D: Targeted Per-Project Installation**
From your cloned `cobalt` directory, inject rules and skills into any specific project:
```bash
# For Claude Code (global + project):
node scripts/install.js --claude --project /path/to/my-project

# For Cursor IDE (project-specific):
node scripts/install.js --cursor --project /path/to/my-project

# For OpenAI Codex:
node scripts/install.js --codex --project /path/to/my-project

# For Kiro (Power / IDE / CLI):
node scripts/install.js --kiro --project /path/to/my-project

# For OpenCode (config, plugin, subagents, MCP):
node scripts/install.js --opencode --project /path/to/my-project

# For Windsurf, Trae, or VSCode (Cline):
cp .windsurfrules /path/to/my-project/
cp .traerules /path/to/my-project/
cp .clinerules /path/to/my-project/
```

**Option E: Staying Updated via GitHub**
To pull the latest skills and engine updates:
```bash
cd ~/.gemini/config/plugins/cobalt  # (or your cloned repository folder)
git pull origin main
npm test
```

#### Method 3: Platform-Specific Manual Configuration (ZIP Archive / Drop-in)
If you download the `.zip` archive, extract it and configure your IDE as follows:
- **Google Antigravity (AGY):** Move the folder to `~/.gemini/config/plugins/cobalt`.
- **Claude Code:** Run `cobalt --claude` or copy `CLAUDE.md` and `.claude/rules/` to your project root.
- **Cursor IDE:** Run `cobalt --cursor --project .` or copy `.cursorrules` and `.cursor/rules/` to your project root.
- **OpenAI Codex CLI:** Run `cobalt --codex` or copy `CODEX.md` and `.codex/rules/` to your project root.
- **Windsurf IDE:** Copy `.windsurfrules` to your project root.
- **Trae IDE:** Copy `.traerules` to your project root.
- **VSCode (Cline / Roo):** Copy `.clinerules` to your project root.
- **Kimi:** Copy `.kimirules` to your project root.
- **Kiro:** Install as a Power from the repository root (`plugin.json` + `dev.kiro/` + `mcp.json` + `skills/`), or run `cobalt --kiro --project .` to generate `.kiro/steering/`, `.kiro/skills/`, `.kiro/agents/`, `.kiro/hooks/`, and `.kiro/settings/mcp.json`.
- **OpenCode:** Run `cobalt --opencode --project .` to install `.opencode/opencode.json`, `.opencode/plugins/cobalt/`, and `.opencode/agents/`, or load the repository directly (root `opencode.json` + `.opencode/`).

### 💻 How to Use the Plugin & CLI

**1. Zero-Friction Prompting (In-IDE)**  
You do *not* need to tag skills manually. Just open your IDE's AI Chat and type your vision:
> *"Build me a multi-tenant SaaS platform with DOKU QRIS and Stripe billing, a Next.js 16 App Router frontend with Tailwind v4, and role-based access control with PostgreSQL RLS."*

The Swarm Director automatically intercepts the request, runs Step 1 Context Discovery, generates `PRD.md` and `ERD.md`, and orchestrates the cooperating skills through the 8-Phase Zero-To-Prod workflow.

**2. Comprehensive CLI Toolkit Reference**
```bash
# Workspace & Skill Management
cobalt init <project-name>        # Scaffolds 8-Phase Zero-To-Prod structure (README, PROGRESS, BLUEPRINT, PRD)
cobalt bootstrap <type> <name>    # Super-scaffolds project + skills (saas | ecommerce | mobile | api | fullstack | spec-api)
cobalt wizard                     # Interactive CLI wizard to scaffold project stack & custom skill bundle
cobalt sync                       # Verifies & synchronizes master trigger across all IDE rules
cobalt ui                         # Interactive terminal TUI to visually select & install skills
cobalt studio [--port <n>]        # Launches local web Studio Cockpit dashboard (visual 160-skill explorer)
cobalt list [filter]              # Lists all 160 skills (optional: keyword filter)
cobalt search <query>             # Searches 160 skills with relevance ranking
cobalt add <skill-name>           # Injects a skill from registry into local project (.agents/skills)
cobalt remove <skill-name>        # Removes an installed skill from local project
cobalt skill info <skill-name>    # Shows metadata, description, and orchestration connections
cobalt skill exec <s-name> <act>  # Universal SaaT Dispatcher (blueprint|slice|extract-code|rules|read|audit|eval|verify|generate|fuzz)
cobalt skill exec auto verify     # Contextual Auto-Router: matches file/imports (--file=<path>) & runs skill guardrails
cobalt skill chain <recipe>       # Executes multi-skill pipelines (saas-launch-gate, ai-agent-hardening, fintech-settlement-gate)
cobalt skill compile-slices       # Compiles 93%-compressed (<350 token) micro-slices into .skill-slices.json
cobalt skill matrix               # Displays domain capability & executable code-blueprint matrix across all skills
cobalt recipe list                # Lists curated skill bundles (ai-stack, fullstack-pro, fintech-core, spec-driven-api)
cobalt recipe apply <name>        # Applies a curated skill recipe to current workspace
cobalt docs [markdown|json]       # Exports full 160-skill catalog to terminal, CATALOG.md, or CATALOG.json
cobalt skill auto-diff [--staged] # Injects <350-token compact skill slices from git diff
cobalt bridge check [--json]      # Verifies multi-IDE rule parity against rules/AGENTS.md
cobalt create-skill <name>        # Scaffolds a new skill following the standard specification
cobalt create-agent --name <n>    # Generates a custom subagent across Antigravity, Cursor, Claude, Kiro, and OpenCode
cobalt create-mcp <server-name>   # Scaffolds a new Model Context Protocol server

# Verification & MCP Engines
cobalt guard                      # Runs full Sovereign Guard CI pipeline (P1–P5 + Anti-Slop + Swarm + Memory)
cobalt compile-cache              # Compiles deterministic KV-Cache prefix (>1024 tokens) for 75-90% token savings
cobalt db:eval [file|--sql]       # Simulates & audits SQL DDL migrations in-memory for RLS and schema safety
cobalt ast <action> [args]        # Queries AST symbols (symbols), inspects bodies (inspect), or computes blast-radius
cobalt arbitrate [fileA] [fileB]  # Scores & arbitrates competing code drafts using Process Reward Models (PRM)
cobalt verify-invariants [file]   # Formally proves state machine invariants & generates SMT-LIB 2.0 specs
cobalt swarm "<task>"             # Executes Autonomous Swarm Director (Fan-Out/Fan-In, Saga, Critic-Validator)
cobalt memory <record|query|cp>   # Local episodic project memory & ultra-compact checkpointing (<150 tokens)
cobalt mcp                        # Starts native stdio Model Context Protocol (MCP v1.x) server
cobalt mcp:setup --client <name>  # Auto-configures MCP clients (claude|cursor|windsurf|zed|kiro|opencode)

# Quality Gates & Diagnostics
cobalt anti-slop                  # Runs Sovereign Anti-Slop scanner (detects placeholders & empty stubs)
cobalt anti-slop --strict         # Strict CI mode: fails build on any warning
cobalt anti-slop --fix            # Automatically removes syntax-narrating redundant comments
cobalt audit                      # Runs zero-tech-debt-auditor for dead code, magic numbers & strict types
cobalt critic <file>              # Runs deep Critic-in-the-Loop audit on code/PRD before commit
cobalt visual-audit <file>        # Audits UI code or screenshot image against Pillar 7 & generates vision rubric
cobalt doctor                     # Checks environment health & IDE integration integrity
cobalt hooks install              # Installs pre-commit Git hook enforcing zero-slop gates
```

### 🛡️ Reusable GitHub Action (CI/CD Quality Gate)
Integrate the Sovereign Anti-Slop Gate and Critic-Validator directly into any repository:
```yaml
name: Sovereign Guard Gate
on: [push, pull_request]

jobs:
  guard:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: roedyrustam/cobalt/.github/actions/cobalt-guard@main
        with:
          strict: 'true'
```

---

<a name="bahasa-indonesia"></a>
## 🇮🇩 Versi Bahasa Indonesia

Selamat datang di **Cobalt** — **20 Core Deterministic Verifiers — < 2% False Positive, UU PDP Ready, Vendor-Agnostic PR Gate.** Cobalt tidak lagi berfokus pada kuantitas prompt, melainkan pada keandalan verifikasi deterministik (AST, Anti-Slop, SARIF PR gate), kepatuhan **UU PDP No. 27/2022** & **DOKU SNAP BI**, serta paritas kebijakan SHA-256 lintas Cursor, Claude Code, Codex, Antigravity, Kiro, dan OpenCode. Saat butuh konteks domain, sistem hanya memuat **10–18 modul aktif** sesuai stack proyek Anda (dari pustaka opsional 160 modul).

### 🚀 Panduan Instalasi Universal (Semua IDE & LLM)
*Platform Didukung: Google Antigravity (AGY), Claude Code, Cursor IDE, OpenAI Codex CLI, Windsurf, Trae, VSCode (Cline / Roo Code), Kimi, Kiro (Power / IDE / CLI), dan OpenCode.*

#### Metode 1: Instalasi GitHub NPX (Rekomendasi — rilis npm belum tersedia)
CLI dijalankan langsung dari repositori GitHub sampai package npm dirilis:
```bash
# Jalankan installer untuk seluruh platform IDE yang terdeteksi
npx github:roedyrustam/cobalt --all

# Scaffold proyek baru
npx github:roedyrustam/cobalt init proyek-saya
```
> **Catatan:** `@rudyrustam/cobalt` belum dirilis di npm. Sampai rilis npm tersedia, gunakan perintah GitHub di atas (atau metode clone/manual di bawah). Package `cobalt` tanpa scope di npm adalah proyek lain.

#### Metode 2: Clone GitHub atau Instalasi Global via Git URL (Selalu Versi Terbaru)
Anda dapat memasang atau mengeksekusi Cobalt langsung dari repositori GitHub dengan beberapa opsi berikut:

**Opsi A: Instalasi Global dari Git URL**
```bash
npm install -g git+https://github.com/roedyrustam/cobalt.git
cobalt --all
```

**Opsi B: Git Clone & Multi-Platform Universal Installer**
Clone repositori dan gunakan installer otomatis bawaan untuk mendeteksi serta mengonfigurasi seluruh IDE Anda:
```bash
git clone https://github.com/roedyrustam/cobalt.git
cd cobalt
npm ci --ignore-scripts

# Pasang ke semua platform yang terpasang di komputer Anda:
npm run install-all
# (atau jalankan node scripts/install.js --all)
```

**Opsi C: Git Clone Langsung untuk Google Antigravity (AGY)**
Google Antigravity memuat plugin secara otomatis dari folder `~/.gemini/config/plugins/`. Anda dapat langsung meng-clone ke direktori plugin tersebut:
```bash
# macOS & Linux:
git clone https://github.com/roedyrustam/cobalt.git ~/.gemini/config/plugins/cobalt

# Windows (PowerShell):
git clone https://github.com/roedyrustam/cobalt.git "$HOME\.gemini\config\plugins\cobalt"
```

**Opsi D: Pemasangan Spesifik per Proyek**
Dari direktori `cobalt` yang sudah di-clone, Anda dapat menyuntikkan rules dan skills ke folder proyek tertentu:
```bash
# Untuk Claude Code (global + proyek spesifik):
node scripts/install.js --claude --project /path/ke/proyek-anda

# Untuk Cursor IDE (proyek spesifik):
node scripts/install.js --cursor --project /path/ke/proyek-anda

# Untuk OpenAI Codex:
node scripts/install.js --codex --project /path/ke/proyek-anda

# Untuk Windsurf, Trae, atau VSCode (Cline):
cp .windsurfrules /path/ke/proyek-anda/
cp .traerules /path/ke/proyek-anda/
cp .clinerules /path/ke/proyek-anda/
```

**Opsi E: Pembaruan Rutin via GitHub**
Untuk mendapatkan update 160 skill dan engine terbaru:
```bash
cd ~/.gemini/config/plugins/cobalt  # (atau folder hasil clone Anda)
git pull origin main
npm test
```

#### Metode 3: Konfigurasi Manual Berdasarkan Platform (Arsip ZIP / Salin File)
Jika Anda mengunduh arsip `.zip`, ekstrak dan konfigurasikan IDE Anda sebagai berikut:
- **Google Antigravity (AGY):** Pindahkan folder ke `~/.gemini/config/plugins/cobalt`.
- **Claude Code:** Jalankan `cobalt --claude` atau salin `CLAUDE.md` dan `.claude/rules/` ke root proyek.
- **Cursor IDE:** Jalankan `cobalt --cursor --project .` atau salin `.cursorrules` dan `.cursor/rules/` ke root proyek.
- **OpenAI Codex CLI:** Jalankan `cobalt --codex` atau salin `CODEX.md` dan `.codex/rules/` ke root proyek.
- **Windsurf IDE:** Salin `.windsurfrules` ke root proyek Anda.
- **Trae IDE:** Salin `.traerules` ke root proyek Anda.
- **VSCode (Cline / Roo):** Salin `.clinerules` ke root proyek Anda.
- **Kimi:** Salin `.kimirules` ke root proyek Anda.
- **Kiro:** Pasang sebagai Power dari root repositori (`plugin.json` + `dev.kiro/` + `mcp.json` + `skills/`), atau jalankan `cobalt --kiro --project .` untuk membuat `.kiro/steering/`, `.kiro/skills/`, `.kiro/agents/`, `.kiro/hooks/`, dan `.kiro/settings/mcp.json`.
- **OpenCode:** Jalankan `cobalt --opencode --project .` untuk memasang `.opencode/opencode.json`, `.opencode/plugins/cobalt/`, dan `.opencode/agents/`, atau buka repositori langsung (root `opencode.json` + `.opencode/`).

### 💻 Cara Penggunaan Plugin & CLI

**1. Prompting Bebas Hambatan (Di dalam IDE)**  
Anda *tidak* perlu memanggil nama skill secara manual. Cukup buka Chat AI di IDE Anda dan ketik visi aplikasi Anda:
> *"Buatkan saya platform SaaS multi-tenant dengan sistem pembayaran DOKU Checkout dan QRIS SNAP BI, frontend Next.js 16 App Router dengan Tailwind v4, serta otentikasi role-based dengan RLS PostgreSQL."*

Swarm Director akan otomatis mencegat permintaan, menjalankan Tahap 1 Penemuan Konteks, membuat dokumen `PRD.md` dan `ERD.md`, serta mengorkestrasikan skill-skill yang bekerja sama melalui alur kerja 8-Fase Zero-To-Prod.

**2. Panduan Lengkap Perintah CLI Toolkit**
```bash
# Manajemen Workspace & Skill
cobalt init <project-name>        # Men-scaffold struktur Zero-To-Prod 8-Fase (README, PROGRESS, BLUEPRINT, PRD)
cobalt bootstrap <type> <name>    # Super-scaffold proyek + skill (saas | ecommerce | mobile | api | fullstack | spec-api)
cobalt sync                       # Verifikasi & sinkronisasi aturan pemicu utama di semua IDE
cobalt ui                         # TUI terminal interaktif untuk memilih dan memasang skill secara visual
cobalt studio [--port <n>]        # Membuka dashboard web lokal Studio Cockpit (eksplorasi visual 160 skill)
cobalt list [filter]              # Menampilkan daftar 160 skill (opsional: filter kata kunci)
cobalt search <query>             # Mencari 160 skill berdasarkan relevansi kata kunci
cobalt add <skill-name>           # Menyuntikkan skill dari repositori ke proyek lokal (.agents/skills)
cobalt remove <skill-name>        # Menghapus skill yang terpasang dari proyek lokal
cobalt skill info <skill-name>    # Menampilkan metadata, deskripsi, dan relasi orkestrasi skill
cobalt skill exec <s-name> <act>  # Universal SaaT Dispatcher (blueprint|slice|extract-code|rules|read|audit|eval|verify|generate|fuzz)
cobalt skill exec auto verify     # Auto-Router Kontekstual: deteksi otomatis skill dari file/import (--file=<path>) & jalankan guardrail
cobalt skill chain <recipe>       # Mengeksekusi pipeline multi-skill (saas-launch-gate, ai-agent-hardening, fintech-settlement-gate)
cobalt skill compile-slices       # Mengompilasi micro-slice terkompresi 93% (<350 token) ke .skill-slices.json
cobalt skill matrix               # Menampilkan matriks kapabilitas domain & 1.000+ blueprint kode eksekusi
cobalt recipe list                # Menampilkan daftar paket resep skill (ai-stack, fullstack-pro, fintech-core, spec-driven-api)
cobalt recipe apply <name>        # Menerapkan paket resep skill ke workspace proyek saat ini
cobalt docs [markdown|json]       # Mengekspor katalog 160 skill ke terminal, CATALOG.md, atau CATALOG.json
cobalt skill auto-diff [--staged] # Menyuntikkan slice skill ringkas (<350 token) dari git diff
cobalt bridge check [--json]      # Memverifikasi sinkronisasi rule multi-IDE terhadap rules/AGENTS.md
cobalt create-skill <name>        # Membuat boilerplate skill baru sesuai standar spesifikasi
cobalt create-agent --name <n>    # Menghasilkan custom subagent lintas Antigravity, Cursor, Claude, Kiro, dan OpenCode
cobalt create-mcp <server-name>   # Men-scaffold server Model Context Protocol baru

# Engine Verifikasi & MCP Formal
cobalt guard                      # Menjalankan seluruh pipeline CI Sovereign Guard (P1–P5 + Anti-Slop + Swarm)
cobalt compile-cache              # Mengompilasi prefix KV-Cache deterministik (>1024 token) hemat biaya 75-90%
cobalt db:eval [file|--sql]       # Simulasi & audit migrasi SQL DDL di memori untuk proteksi RLS
cobalt ast <action> [args]        # Kueri bedah simbol AST (symbols), isolasi fungsi (inspect), atau blast-radius
cobalt arbitrate [fileA] [fileB]  # Menilai & mengarbitrasi draf kode kompetitif dengan Process Reward Model (PRM)
cobalt verify-invariants [file]   # Membuktikan formal invarian state machine & menghasilkan spesifikasi SMT-LIB 2.0
cobalt swarm "<task>"             # Menjalankan Swarm Director otonom (Fan-Out/Fan-In, Saga, Critic-Validator)
cobalt memory <record|query|cp>   # Memori episodik proyek & pembuatan checkpoint ultra-ringkas (<150 token)
cobalt mcp                        # Memulai server native Model Context Protocol (MCP v1.x) melalui stdio
cobalt mcp:setup --client <name>  # Mengonfigurasi klien MCP otomatis (claude|cursor|windsurf|zed|kiro|opencode)

# Gerbang Kualitas & Diagnostik
cobalt anti-slop                  # Menjalankan scanner Sovereign Anti-Slop (deteksi placeholder & stub kosong)
cobalt anti-slop --strict         # Mode CI ketat: setiap peringatan slop membatalkan build
cobalt anti-slop --fix            # Menghapus otomatis komentar narasi sintaksis yang redundan
cobalt audit                      # Menjalankan zero-tech-debt-auditor untuk kode mati & penegakan tipe ketat
cobalt doctor                     # Memeriksa kesehatan lingkungan dan integrasi seluruh IDE
cobalt hooks install              # Memasang Git pre-commit hook untuk menegakkan gerbang anti-slop
```

### ⚡ Mesin Eksekusi Skill & Auto-Router Kontekstual (`skill-rules-engine`)
Setiap skill dari 160 skill dilengkapi dengan eksekusi deterministik dan guardrail aktif:
- **Guardrail AST & Regex Spesifik per Skill (`rules` / `verify`)**: Menegakkan invarian spesifik framework secara otomatis (Next.js 16 async `params`, React 19 Compiler & larangan `fetch` di dalam `useEffect`, Tailwind v4 `@theme`, Vue 3.5 `<script setup>` & Pinia, Svelte 5 Runes, komentar wajib `// SAFETY:` & larangan `.unwrap()` pada Rust, penanganan error Go, Pydantic v2 `.model_dump()`, PostgreSQL RLS, verifikasi tanda tangan HMAC `timingSafeEqual` & tipe mata uang integer pada DOKU/SNAP BI, larangan tag `:latest` Docker, serta proteksi `stdout` MCP stdio).
- **Auto-Router File & Intent Kontekstual (`cobalt skill exec auto verify --file=<path>`)**: Mencocokkan ekstensi file (`.rs`, `.go`, `.py`, `.vue`, `.svelte`, `.tsx`, `Dockerfile`, `.sql`, `.wgsl`) dan *import signature* secara otomatis ke skill terkait serta memvalidasinya di dalam `cobalt_verify_gate`.
- **Pemuatan Skill Terpilah Bahasa (`--lang=en|id`)**: Memuat hanya seksi Bahasa Inggris atau Bahasa Indonesia dari `SKILL.md` (dengan opsi pemangkasan tabel statis), menghemat **45–55% token *context window*** tanpa kehilangan satu pun blueprint kode.
- **Pemotongan Blueprint Cerdas Sadar-AST**: Mengekstrak tanda tangan fungsi/komponen secara utuh dan mengindeks seluruh 1.081 blok kode berdasarkan judul sub-bab Markdown (`--query=<kata-kunci>`).

---

<a name="mandarin"></a>
## 🇨🇳 中文版 (Mandarin)

欢迎使用 **Cobalt** — **20 个核心确定性验证器 — 误报率 < 2%、支持 UU PDP 第 27/2022 号法规合规、厂商无关 PR 门禁。** Cobalt 不再堆砌静态提示词，而是通过确定性 AST 检查、**UU PDP / DOKU SNAP BI** 合规验证以及跨 Cursor、Claude Code、Codex、Antigravity、Kiro 与 OpenCode 的 SHA-256 策略一致性门禁保障代码质量。按需仅加载与当前技术栈匹配的 **10–18 个活跃模块**（来自可选的 160 模块库），详情见 [`docs/BENCHMARKS.md`](docs/BENCHMARKS.md)。

### 🚀 通用安装指南 (所有 IDE 和 LLM)
*支持的平台: Google Antigravity, Claude Code, Cursor IDE, OpenAI Codex CLI, Windsurf, Trae, VSCode (Cline), Kimi, Kiro, OpenCode。*

#### 方法 1: GitHub NPX 安装 (推荐 — npm 尚未发布)
在 npm 包发布前，可直接从 GitHub 仓库运行 CLI：
```bash
# 运行安装程序至所有检测到的 IDE
npx github:roedyrustam/cobalt --all

# 创建新项目
npx github:roedyrustam/cobalt init my-project
```
> **注意：** `@rudyrustam/cobalt` 尚未发布到 npm。在 npm 发布前请使用上述 GitHub 命令（或下方的克隆/手动方式）。npm 上未带作用域的 `cobalt` 是无关项目。

#### 方法 2: GitHub 克隆或通过 Git URL 全局安装 (始终获取最新版)
您可以直接从 GitHub 仓库安装或运行 Cobalt：

**选项 A: 通过 Git URL 全局安装**
```bash
npm install -g git+https://github.com/roedyrustam/cobalt.git
cobalt --all
```

**选项 B: 克隆并运行多平台安装程序**
```bash
git clone https://github.com/roedyrustam/cobalt.git
cd cobalt
npm install
npm run install-all
```

**选项 C: 直接克隆至 Google Antigravity (AGY)**
```bash
# macOS / Linux
git clone https://github.com/roedyrustam/cobalt.git ~/.gemini/config/plugins/cobalt

# Windows (PowerShell)
git clone https://github.com/roedyrustam/cobalt.git "$HOME\.gemini\config\plugins\cobalt"
```

**选项 D: 针对特定项目的注入安装**
```bash
# Claude Code:
node scripts/install.js --claude --project /path/to/project

# Cursor IDE:
node scripts/install.js --cursor --project /path/to/project

# OpenAI Codex:
node scripts/install.js --codex --project /path/to/project

# Kiro (Power / IDE / CLI):
node scripts/install.js --kiro --project /path/to/project

# OpenCode:
node scripts/install.js --opencode --project /path/to/project
```

**选项 E: 通过 GitHub 保持最新**
```bash
cd ~/.gemini/config/plugins/cobalt
git pull origin main
npm test
```

#### 方法 3: 平台专属配置
- **Antigravity (Google):** 移至 `~/.gemini/config/plugins/cobalt`，规则位于 `rules/AGENTS.md`，MCP 服务配置在 `mcp_config.json`。
- **Claude Code:** 运行 `cobalt --claude` 或将 `CLAUDE.md` 与 `.claude/rules/` 复制到项目根目录。
- **Cursor IDE:** 运行 `cobalt --cursor --project .` 或将 `.cursorrules` 与 `.cursor/rules/` 复制到项目根目录。
- **OpenAI Codex:** 运行 `cobalt --codex` 或将 `CODEX.md` 与 `.codex/rules/` 复制到项目根目录。
- **Windsurf / Trae / VSCode (Cline):** 复制对应的 `.windsurfrules`、`.traerules` 或 `.clinerules` 到项目根目录。
- **Kiro / OpenCode:** 配置 Kiro Power (`plugin.json` + `dev.kiro/` + `mcp.json` + `skills/`) 或运行 `cobalt --kiro --project .` 生成 `.kiro/`；OpenCode 运行 `cobalt --opencode --project .` 生成 `opencode.json` + `.opencode/` 插件。

### 💻 核心 CLI 命令
- `cobalt init <project-name>` — 初始化 8 阶段端到端项目架构。
- `cobalt ui` — 终端交互式 TUI 界面，可视化选择与安装技能。
- `cobalt studio [--port <n>]` — 启动本地 Web Studio 驾驶舱仪表板 (策略一致性门禁、模块探索与 P1-P8 引擎)。
- `cobalt bridge policy [compile|check]` — 将 `.cobaltrc.json` 与 `.cobalt/local-rules.json` 编译为多 IDE 原生规则并校验 SHA-256 哈希一致性。
- `cobalt recipe list` — 列出预置技能配方套件 (ai-stack, fullstack-pro, fintech-core, spec-driven-api)。
- `cobalt docs [markdown|json]` — 导出可选模块目录至终端、`CATALOG.md` 或 `CATALOG.json`。
- `cobalt guard` — 运行完整的 20 个核心验证器与 Sovereign Guard CI 门禁流水线 (支持 SARIF v2.1.0)。
- `cobalt compile-cache` — 编译并锁定确定性 KV-Cache 前缀 (>1024 tokens)，降低 75-90% 代币开销。
- `cobalt db:eval` — 在内存沙箱中模拟和审计 SQL DDL 迁移及 RLS 策略。
- `cobalt ast <action>` — 精确查询 AST 代码符号并计算重构影响范围 (blast-radius)。
- `cobalt arbitrate` — 使用过程奖励模型 (PRM) 评分并仲裁竞品代码草稿。
- `cobalt verify-invariants` — 形式化验证状态机并生成用于 Z3 的 SMT-LIB 2.0 规格。
- `cobalt swarm "<task>"` — 启动自主多代理集群协同 (Fan-Out/Fan-In, Saga, Critic-Validator)。
- `cobalt memory` — 本地跨会话情节记忆与超紧凑检查点 (<150 tokens)。
- `cobalt mcp` — 在 stdio 上启动原生 Model Context Protocol (MCP v1.x) 51 项前沿工具服务。
- `cobalt anti-slop` — 运行零废话代码扫描器，消除未实现的代码桩与占位符。

---

<a name="german"></a>
## 🇩🇪 Deutsche Version (German)

Willkommen bei **Cobalt** — **20 deterministische Kern-Verifizierer — < 2 % Fehlalarme, UU-PDP-bereit, herstellerunabhängiges PR-Gate.** Statt reiner Prompt-Sammlungen setzt Cobalt deterministische AST-Prüfungen, **UU PDP Nr. 27/2022**- & **DOKU SNAP BI**-Compliance sowie SHA-256-Policy-Parität über Cursor, Claude Code, Codex, Antigravity, Kiro und OpenCode hinweg durch. Bei Bedarf werden nur **10–18 aktive Module** passend zum Stack geladen (aus einer optionalen Bibliothek mit 160 Modulen); Details in [`docs/BENCHMARKS.md`](docs/BENCHMARKS.md).

### 🚀 Universelle Installationsanleitung (Alle IDEs & LLMs)
*Unterstützte Plattformen: Antigravity, Claude Code, Cursor, OpenAI Codex, Windsurf, Trae, VSCode (Cline), Kimi, Kiro, OpenCode.*

#### Methode 1: GitHub-NPX-Installation (Empfohlen — npm-Veröffentlichung ausstehend)
Bis das npm-Paket veröffentlicht ist, wird die CLI direkt aus dem GitHub-Repository ausgeführt:
```bash
# Installer für alle erkannten IDEs ausführen
npx github:roedyrustam/cobalt --all

# Neues Projekt scaffolden
npx github:roedyrustam/cobalt init my-project
```
> **Hinweis:** `@rudyrustam/cobalt` ist noch nicht auf npm veröffentlicht. Nutzen Sie bis dahin die GitHub-Befehle (oder die Klon-/manuellen Methoden unten). Das ungescopte Paket `cobalt` auf npm ist ein anderes Projekt.

#### Methode 2: GitHub-Klon oder globale Git-URL-Installation (Immer aktuell)
Sie können Cobalt direkt aus dem GitHub-Repository ausführen oder installieren:

**Option A: Globale Installation über Git-URL**
```bash
npm install -g git+https://github.com/roedyrustam/cobalt.git
cobalt --all
```

**Option B: Git Clone & Universeller Installer**
```bash
git clone https://github.com/roedyrustam/cobalt.git
cd cobalt
npm install
npm run install-all
```

**Option C: Direktes Klonen für Google Antigravity (AGY)**
```bash
# macOS & Linux:
git clone https://github.com/roedyrustam/cobalt.git ~/.gemini/config/plugins/cobalt

# Windows (PowerShell):
git clone https://github.com/roedyrustam/cobalt.git "$HOME\.gemini\config\plugins\cobalt"
```

**Option D: Gezielte Installation pro Projekt**
```bash
# Claude Code:
node scripts/install.js --claude --project /pfad/zum/projekt

# Cursor IDE:
node scripts/install.js --cursor --project /pfad/zum/projekt

# OpenAI Codex:
node scripts/install.js --codex --project /pfad/zum/projekt

# Kiro (Power / IDE / CLI):
node scripts/install.js --kiro --project /pfad/zum/projekt

# OpenCode:
node scripts/install.js --opencode --project /pfad/zum/projekt
```

**Option E: Aktualisierung via GitHub**
```bash
cd ~/.gemini/config/plugins/cobalt
git pull origin main
npm test
```

#### Methode 3: Plattformspezifische manuelle Konfiguration
- **Antigravity (Google):** Nativ installiert in `~/.gemini/config/plugins/cobalt` mit Regeln in `rules/AGENTS.md` und MCP-Server in `mcp_config.json`.
- **Claude Code:** `cobalt --claude` ausführen oder `CLAUDE.md` & `.claude/rules/` kopieren.
- **Cursor IDE:** `cobalt --cursor --project .` ausführen oder `.cursorrules` & `.cursor/rules/` kopieren.
- **OpenAI Codex:** `cobalt --codex` ausführen oder `CODEX.md` & `.codex/rules/` kopieren.
- **Windsurf / Trae / Cline:** Entsprechende `.windsurfrules`, `.traerules` oder `.clinerules` in das Stammverzeichnis kopieren.
- **Kiro / OpenCode:** Kiro als Power installieren (`plugin.json` + `dev.kiro/` + `mcp.json` + `skills/`) oder `cobalt --kiro --project .` für `.kiro/` ausführen; OpenCode mit `cobalt --opencode --project .` für `opencode.json` + `.opencode/` Plugin installieren.

### 💻 Wichtigste CLI-Befehle
- `cobalt init <project-name>` — Initialisiert die 8-Phasen-Zero-To-Prod-Architektur.
- `cobalt ui` — Interaktives Terminal-TUI zur visuellen Auswahl und Installation von Skills.
- `cobalt studio [--port <n>]` — Startet das lokale Web-Studio-Dashboard (Policy-Paritäts-Gate, Modul-Explorer und P1–P8 Cockpit).
- `cobalt bridge policy [compile|check]` — Kompiliert `.cobaltrc.json` und `.cobalt/local-rules.json` in native IDE-Regeln mit SHA-256-Drift-Prüfung.
- `cobalt recipe list` — Listet kuratierte Skill-Pakete auf (ai-stack, fullstack-pro, fintech-core, spec-driven-api).
- `cobalt docs [markdown|json]` — Exportiert den optionalen Modulkatalog ins Terminal, als `CATALOG.md` oder `CATALOG.json`.
- `cobalt guard` — Führt alle 20 Kern-Verifizierer und das Sovereign Guard CI-Gate aus (inkl. SARIF v2.1.0).
- `cobalt compile-cache` — Kompiliert deterministische KV-Cache-Präfixe (>1024 Tokens) für 75–90% Kostensenkung.
- `cobalt db:eval` — Simuliert und prüft SQL-DDL-Migrationen im Speicher auf RLS-Sicherheit.
- `cobalt ast <action>` — Führt AST-Symbolabfragen durch und berechnet den Refactoring-Blast-Radius.
- `cobalt arbitrate` — Bewertet konkurrierende Code-Entwürfe mittels Process Reward Models (PRM).
- `cobalt verify-invariants` — Mathematischer Beweis von Zustandsübergängen & SMT-LIB 2.0 Generierung für Z3.
- `cobalt swarm "<task>"` — Führt den autonomen Swarm Director aus (Fan-Out/Fan-In, Saga, Critic-Validator).
- `cobalt memory` — Lokales episodisches Gedächtnis und ultrakompakte Checkpoints (<150 Tokens).
- `cobalt mcp` — Startet den nativen Model Context Protocol (MCP v1.x) Server über stdio.
- `cobalt anti-slop` — Erkennt und eliminiert unfertigen Code, `// TODO` und leere Stubs.

---

<a name="japanese"></a>
## 🇯🇵 日本語版 (Japanese)

**Cobalt** へようこそ — **20 のコア決定論的ベリファイア — 誤検知率 < 2%、UU PDP 対応、ベンダー非依存 PR ゲート。** 単なるプロンプト集ではなく、決定論的 AST チェック、**UU PDP No. 27/2022**・**DOKU SNAP BI** コンプライアンス、Cursor / Claude Code / Codex / Antigravity / Kiro / OpenCode 間の SHA-256 ポリシー整合性ゲートを提供します。必要に応じてスタックに合致する **10–18 のアクティブモジュール**のみを読み込みます（全160モジュールの任意ライブラリより選定）。詳細は [`docs/BENCHMARKS.md`](docs/BENCHMARKS.md) をご覧ください。

### 🚀 ユニバーサルインストールガイド (すべての IDE と LLM)
*サポートされているプラットフォーム: Google Antigravity, Claude Code, Cursor, OpenAI Codex, Windsurf, Trae, VSCode (Cline), Kimi, Kiro, OpenCode。*

#### 方法 1: GitHub NPX インストール (推奨 — npm 公開準備中)
npm パッケージ公開までは GitHub リポジトリから直接 CLI を実行します:
```bash
# 検出されたすべての IDE にインストーラーを実行
npx github:roedyrustam/cobalt --all

# 新しいプロジェクトを作成
npx github:roedyrustam/cobalt init my-project
```
> **注意:** `@rudyrustam/cobalt` はまだ npm に公開されていません。公開までは上記の GitHub コマンド（または下のクローン/手動方式）を使用してください。npm のスコープなし `cobalt` は別プロジェクトです。

#### 方法 2: GitHub クローンまたは Git URL によるグローバルインストール (常に最新版)
GitHub リポジトリから直接 Cobalt を実行またはインストールできます。

**オプション A: Git URL からのグローバルインストール**
```bash
npm install -g git+https://github.com/roedyrustam/cobalt.git
cobalt --all
```

**オプション B: Git クローンとユニバーサルインストーラー**
```bash
git clone https://github.com/roedyrustam/cobalt.git
cd cobalt
npm install
npm run install-all
```

**オプション C: Google Antigravity への直接クローン**
```bash
# macOS & Linux:
git clone https://github.com/roedyrustam/cobalt.git ~/.gemini/config/plugins/cobalt

# Windows (PowerShell):
git clone https://github.com/roedyrustam/cobalt.git "$HOME\.gemini\config\plugins\cobalt"
```

**オプション D: プロジェクト別のターゲットインストール**
```bash
# Claude Code:
node scripts/install.js --claude --project /path/to/project

# Cursor IDE:
node scripts/install.js --cursor --project /path/to/project

# OpenAI Codex:
node scripts/install.js --codex --project /path/to/project

# Kiro (Power / IDE / CLI):
node scripts/install.js --kiro --project /path/to/project

# OpenCode:
node scripts/install.js --opencode --project /path/to/project
```

**オプション E: GitHub 経由での最新版への更新**
```bash
cd ~/.gemini/config/plugins/cobalt
git pull origin main
npm test
```

#### 方法 3: プラットフォーム別手動インストール
- **Antigravity (Google):** `~/.gemini/config/plugins/cobalt` にネイティブ配置、ルールは `rules/AGENTS.md`、MCP サーバーは `mcp_config.json`。
- **Claude Code:** `cobalt --claude` を実行、または `CLAUDE.md` と `.claude/rules/` をプロジェクトルートにコピー。
- **Cursor IDE:** `cobalt --cursor --project .` を実行、または `.cursorrules` と `.cursor/rules/` をプロジェクトルートにコピー。
- **OpenAI Codex:** `cobalt --codex` を実行、または `CODEX.md` と `.codex/rules/` をプロジェクトルートにコピー。
- **Windsurf / Trae / Cline:** それぞれのルールファイルをプロジェクトルートにコピー。
- **Kiro / OpenCode:** Kiro は Power (`plugin.json` + `dev.kiro/` + `mcp.json` + `skills/`) をインストールするか `cobalt --kiro --project .` で `.kiro/` を生成。OpenCode は `cobalt --opencode --project .` で `opencode.json` + `.opencode/` プラグインを生成。

### 💻 主な CLI コマンド
- `cobalt init <project-name>` — 8フェーズ Zero-To-Prod 開発プロジェクトを初期化。
- `cobalt ui` — スキルを視覚的に選択してインストールするインタラクティブなターミナル TUI。
- `cobalt studio [--port <n>]` — ローカル Web Studio コックピットを起動 (ポリシー整合性ゲート、モジュール探索、P1–P8 エンジン)。
- `cobalt bridge policy [compile|check]` — `.cobaltrc.json` と `.cobalt/local-rules.json` を各 IDE ネイティブ形式へコンパイルし、SHA-256 ハッシュで整合性を検証。
- `cobalt recipe list` — キュレーションされたスキルレシピ一覧 (ai-stack, fullstack-pro, fintech-core, spec-driven-api)。
- `cobalt docs [markdown|json]` — 任意モジュールカタログをターミナル、`CATALOG.md`、または `CATALOG.json` に出力。
- `cobalt guard` — 20 のコアベリファイアおよび Sovereign Guard CI ゲートを実行 (SARIF v2.1.0 出力対応)。
- `cobalt compile-cache` — 決定論的 KV-Cache プレフィックス (>1024 トークン) をコンパイルし、コストを 75-90% 削減。
- `cobalt db:eval` — インメモリで SQL DDL マイグレーションをシミュレーションし、RLS ポリシーを監査。
- `cobalt ast <action>` — AST シンボルを外科的に検索し、依存関係の影響範囲 (blast-radius) を計算。
- `cobalt arbitrate` — Process Reward Model (PRM) を用いて競合するコードドラフトを評価・仲裁。
- `cobalt verify-invariants` — 状態遷移の不変条件を形式的に証明し、Z3 用の SMT-LIB 2.0 仕様を生成。
- `cobalt swarm "<task>"` — 自律型スウォームディレクターを実行 (Fan-Out/Fan-In, Saga, Critic-Validator)。
- `cobalt memory` — クロスセッションのエピソード記憶と超コンパクトなチェックポイント (<150 トークン)。
- `cobalt mcp` — stdio 経由で 51 つの高度なツールを備えたネイティブ MCP (v1.x) サーバーを起動。
- `cobalt anti-slop` — 未完成のコード、不要なコメント、プレースホルダーを検出・排除。

---

<a name="star-history"></a>
## 📈 Star History & Growth

Support open-source AI innovation! Drop a ⭐ star on this repo to help it reach more developers worldwide.

<div align="center">
  <p>
    <a href="https://star-history.com/#roedyrustam/cobalt&Date"><strong>📈 View live Star History chart on star-history.com →</strong></a>
  </p>
</div>

---

## 🤝 Community & Contributing

Contributions are warmly welcome! Whether you are:
- Submitting a new AI domain skill
- Reporting a bug or edge-case
- Improving multilingual prompts & docs

Check out our [Contributing Guide](CONTRIBUTING.md) to get started.

### 🏷️ GitHub Topics & Ecosystem Taxonomy
`ai-agents` • `multi-agent-systems` • `coding-agent` • `ai-coding-assistant` • `agent-skills` • `agent-plugins` • `claude-code` • `cursor-rules` • `openai-codex` • `kiro` • `opencode` • `mcp` • `model-context-protocol` • `developer-tools` • `static-analysis` • `guardrails` • `code-quality` • `code-review` • `reverse-engineering` • `fullstack`

Repository description, homepage, and topics are versioned in [`.github/repo-metadata.json`](.github/repo-metadata.json) and synced automatically via `npm run repo:optimize`.


## 📄 License

Distributed under the [MIT License](LICENSE). Built for the global developer ecosystem.

---
<div align="center">
  <sub>Engineered by <a href="https://github.com/roedyrustam">Roedy Rustam</a> & Open-Source Contributors. Empowered by Frontier AI with Human Reasoning.</sub>
</div>
