import { ECOSYSTEM_META } from '../lib/metadata.mjs';

// Legacy tool-call aliases retained for backward compatibility; validated against the canonical schema.
export const TOOL_ALIASES = Object.freeze({
  cobalt_ci_heal: 'cobalt_self_heal'
});

export const TOOLS = [
  {
    name: 'cobalt_ast_query',
    description: 'Surgically inspect code symbols, extract function bodies, or calculate dependency blast-radius without dumping thousands of tokens into the context window.',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['symbols', 'inspect', 'blast-radius'],
          description: 'Action to perform: list symbols in a file, inspect a specific function/class, or calculate blast radius.'
        },
        filePath: {
          type: 'string',
          description: 'Path to target source file (JS/TS/Python/Go).'
        },
        symbolName: {
          type: 'string',
          description: 'Name of the function or class to inspect (required for action: inspect).'
        }
      },
      required: ['action', 'filePath']
    }
  },
  {
    name: 'cobalt_eval_sql',
    description: 'Simulate and validate SQL DDL migrations in-memory before applying to a database. Checks for missing Row Level Security (RLS), missing Foreign Key indexes, and destructive drops.',
    inputSchema: {
      type: 'object',
      properties: {
        sql: {
          type: 'string',
          description: 'The raw SQL DDL statement(s) to evaluate.'
        },
        filePath: {
          type: 'string',
          description: 'Optional path to a .sql migration file.'
        }
      }
    }
  },
  {
    name: 'cobalt_arbitrate_code',
    description: 'Process Reward Model (PRM) Arbiter: scores and arbitrates competing code drafts based on Type Safety, Anti-Slop Directive, Error Resilience, and Complexity.',
    inputSchema: {
      type: 'object',
      properties: {
        candidates: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              label: { type: 'string' },
              code: { type: 'string' }
            },
            required: ['code']
          },
          description: 'Array of candidate implementations to score and arbitrate.'
        }
      },
      required: ['candidates']
    }
  },
  {
    name: 'cobalt_verify_invariants',
    description: 'Neuro-Symbolic Invariant Verifier: mathematically proves state machine transitions, reachability, deadlock freedom, and produces SMT-LIB 2.0 specifications for Z3/CVC5 theorem provers.',
    inputSchema: {
      type: 'object',
      properties: {
        stateMachine: {
          type: 'object',
          description: 'State machine JSON definition (states, initial, terminal, transitions, invariants).'
        },
        typeScriptCode: {
          type: 'string',
          description: 'Optional raw TypeScript code containing state union type definitions (e.g. type State = "A" | "B").'
        }
      }
    }
  },
  {
    name: 'cobalt_get_skill',
    description: 'Retrieve domain instructions, production patterns, and templates for any specialized skills in the cobalt registry. Supports compact micro-slice mode (<350 tokens) and language-segmented loading (lang: en|id) for 45-85% token savings.',
    inputSchema: {
      type: 'object',
      properties: {
        skillName: {
          type: 'string',
          description: 'Name of the skill (e.g. senior-frontend, database-orm-expert, doku-payment-gateway, anti-slop).'
        },
        mode: {
          type: 'string',
          enum: ['full', 'compact'],
          description: 'Optional retrieval mode: full (SKILL.md) or compact (<350-token pre-compiled micro-slice).'
        },
        tier: {
          type: 'string',
          enum: ['reasoning', 'balanced', 'fast'],
          description: 'Optional model-adaptive payload shaping tier: reasoning (ultra-lean ~130-200t delta invariants), balanced (compact slice), or fast (slice + primary blueprint + checklist).'
        },
        lang: {
          type: 'string',
          enum: ['full', 'en', 'id'],
          description: 'Optional language filter (en or id) to load only one language section and save ~45% context tokens.'
        },
        stripBoilerplate: {
          type: 'boolean',
          description: 'Optional flag to strip static execution matrix boilerplate when reading markdown.'
        }
      },
      required: ['skillName']
    }
  },
  {
    name: 'cobalt_list_skills',
    description: 'List all AI domain skills in the Cobalt ecosystem with domain categories, descriptions, and metadata.',
    inputSchema: {
      type: 'object',
      properties: {
        domain: {
          type: 'string',
          description: 'Optional filter by domain: frontend, backend, ai, saas, security, data.'
        }
      }
    }
  },
  {
    name: 'cobalt_inject_skill',
    description: 'Inject one or more skills from the global registry into the active project (.agents/skills/<name>).',
    inputSchema: {
      type: 'object',
      properties: {
        skillName: {
          type: 'string',
          description: 'Name of the skill to inject (e.g. senior-frontend, spec-driven-development-expert).'
        }
      },
      required: ['skillName']
    }
  },
  {
    name: 'cobalt_memory',
    description: 'Local Episodic Memory Engine: record architectural decisions with TTL decay, query past invariants, prune stale memories, or generate ultra-compact handoff checkpoints (<150 tokens).',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['record', 'query', 'prune', 'checkpoint', 'list', 'promote-rule'],
          description: 'Memory action to perform (including promote-rule to add a declarative rule to .cobalt/local-rules.json).'
        },
        rule: {
          type: 'object',
          description: 'Declarative local guardrail rule { id, name, pattern, flags, severity, remediation, extensions } for action: promote-rule.'
        },
        text: {
          type: 'string',
          description: 'Decision text (for action: record) or search keyword (for action: query).'
        },
        category: {
          type: 'string',
          description: 'Optional category (Architecture, Database, Security, UI).'
        },
        ttlDays: {
          type: 'number',
          description: 'Optional TTL in days for recorded decisions (default: 90).'
        },
        dryRun: {
          type: 'boolean',
          description: 'When action is prune, preview expired memories without deleting.'
        },
        minConfidence: {
          type: 'number',
          description: 'Minimum effective confidence threshold (0..1) for query/prune.'
        }
      },
      required: ['action']
    }
  },
  {
    name: 'cobalt_swarm',
    description: 'Autonomous Swarm Orchestrator: plan and execute Fan-Out/Fan-In, Pipeline Saga, or Critic-Validator topologies with Dynamic Thinking Budget control for complex multi-domain development tasks.',
    inputSchema: {
      type: 'object',
      properties: {
        taskDescription: {
          type: 'string',
          description: 'Natural language description of the development task.'
        },
        reasoningProfile: {
          type: 'string',
          enum: ['speed', 'balanced', 'deep', 'exhaustive'],
          description: 'Optional thinking budget profile: speed (0-1K tokens), balanced (4-8K tokens), deep (16-32K tokens), or exhaustive (64K+ tokens).'
        }
      },
      required: ['taskDescription']
    }
  },
  {
    name: 'cobalt_compile_cache',
    description: 'Deterministic KV-Cache Prefix Compiler: compiles and verifies canonical instruction prefix (>1024 tokens) for prompt caching across Gemini, Claude, Codex, and Cursor.',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'cobalt_batch',
    description: 'Parallel Tool Execution: execute multiple cobalt tools concurrently in a single turn and return aggregated results.',
    inputSchema: {
      type: 'object',
      properties: {
        calls: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              tool: { type: 'string', description: 'Name of the tool to execute' },
              arguments: { type: 'object', description: 'Arguments object for the tool' }
            },
            required: ['tool']
          },
          description: 'Array of tool invocations to run in parallel'
        }
      },
      required: ['calls']
    }
  },
  {
    name: 'cobalt_critic_validate',
    description: 'Autonomous Critic-in-the-Loop Quality Gate: audits code drafts, PRDs, or SQL against 7 Anti-Slop pillars, type safety, silent catch blocks, and 5-state UI contracts before disk writes.',
    inputSchema: {
      type: 'object',
      properties: {
        target: {
          type: 'string',
          description: 'The code, SQL, or specification text to audit.'
        },
        language: {
          type: 'string',
          enum: ['typescript', 'javascript', 'sql', 'markdown', 'python', 'go', 'general'],
          description: 'Programming or specification language.'
        },
        strictness: {
          type: 'string',
          enum: ['standard', 'hardcore', 'production-release'],
          description: 'Audit strictness level.'
        }
      },
      required: ['target']
    }
  },
  {
    name: 'cobalt_visual_audit',
    description: 'Multimodal Vision UI Auditor (Pillar 6): audits UI code or screenshot image files against Anti-Slop Pillar 7, 1px crisp borders, 3-tier radius, tabular numbers, and generates multimodal vision prompt rubrics for Gemini 4 Pro / Flash Vision and Claude 3.7 / 5.1.',
    inputSchema: {
      type: 'object',
      properties: {
        target: {
          type: 'string',
          description: 'UI source code string or path to screenshot image file (.png, .webp, .jpg) or component file (.tsx, .jsx, .html).'
        },
        viewport: {
          type: 'string',
          enum: ['desktop', 'tablet', 'mobile'],
          description: 'Target viewport for visual responsive audit.'
        }
      },
      required: ['target']
    }
  },
  {
    name: 'cobalt_eval_sandbox',
    description: 'Ephemeral Micro-Sandbox: dry-run untrusted JavaScript, TypeScript (native type stripping, enums supported), or WebAssembly binaries in a null-prototype realm with string/wasm code generation disabled, strict timeout, and zero host access.',
    inputSchema: {
      type: 'object',
      properties: {
        code: {
          type: 'string',
          description: 'JavaScript or TypeScript source to execute. Required unless wasmBase64 is provided.'
        },
        language: {
          type: 'string',
          enum: ['javascript', 'typescript'],
          description: 'Force language. Omit to auto-detect TypeScript syntax.'
        },
        wasmBase64: {
          type: 'string',
          description: 'Base64-encoded .wasm module to execute (no imports provided to the module).'
        },
        exportName: {
          type: 'string',
          description: 'WASM export to call (default: main).'
        },
        args: {
          type: 'array',
          items: { type: 'number' },
          description: 'Numeric arguments passed to the WASM export.'
        },
        timeoutMs: {
          type: 'number',
          description: 'Wall-clock execution timeout in milliseconds (default: 1000ms).'
        }
      }
    }
  },
  {
    name: 'cobalt_swarm_dispatch',
    description: 'Headless Concurrent Swarm Dispatcher: dispatches parallel multi-agent workers concurrently with automated skill binding, in-memory sandbox verification, and Critic-in-the-Loop auditing.',
    inputSchema: {
      type: 'object',
      properties: {
        task: {
          type: 'string',
          description: 'The development task to plan and dispatch across specialized subagent workers.'
        },
        concurrency: {
          type: 'number',
          description: 'Maximum number of parallel workers (default: 3).'
        },
        reasoning: {
          type: 'string',
          enum: ['speed', 'balanced', 'deep', 'exhaustive'],
          description: 'Reasoning depth profile.'
        }
      },
      required: ['task']
    }
  },
  {
    name: 'cobalt_finops_report',
    description: 'Local FinOps & Token Savings Tracker: query local token metrics, cache hit efficiency, and financial savings from KV-Cache prefix locking across Gemini, Claude, and OpenAI.',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['status', 'record', 'reset'],
          description: 'Action to perform: status (query report), record (track usage), or reset.'
        },
        model: { type: 'string', description: 'Model identifier (when recording)' },
        inputTokens: { type: 'number', description: 'Input tokens consumed' },
        outputTokens: { type: 'number', description: 'Output tokens produced' },
        cachedTokens: { type: 'number', description: 'Cached tokens reused' }
      }
    }
  },
  {
    name: 'cobalt_graph_query',
    description: 'Codebase AST Symbol Knowledge Graph: query symbols (functions, classes, interfaces, types) across project files in sub-milliseconds without LLM context flooding.',
    inputSchema: {
      type: 'object',
      properties: {
        symbolName: {
          type: 'string',
          description: 'Name of the function, class, type, or interface to query.'
        }
      },
      required: ['symbolName']
    }
  },
  {
    name: 'cobalt_pr_review',
    description: 'Autonomous Sovereign PR Review Critic Bot: inspects git diffs or file changes, audits Anti-Slop Directive rules and Pillar 7 visual standards, and generates a structured Markdown review scorecard.',
    inputSchema: {
      type: 'object',
      properties: {
        target: {
          type: 'string',
          description: 'Git commit range (e.g. HEAD~1, main...feature) or file path to review.'
        },
        outputFile: {
          type: 'string',
          description: 'Optional path to write the markdown review report.'
        }
      }
    }
  },
  {
    name: 'cobalt_self_heal',
    description: 'Autonomous Self-Healing CI & Test Diagnoser: executes a test suite, parses CI failure logs, isolates broken AST symbols, detects Node version incompatibilities, and formulates or applies verified remediation patches with automated rollback safety.',
    inputSchema: {
      type: 'object',
      properties: {
        command: {
          type: 'string',
          description: 'Test command, failure log path, or target file to execute and diagnose (default: npm test).'
        },
        dryRun: {
          type: 'boolean',
          description: 'Safe analysis mode without modifying files (default: true).'
        },
        apply: {
          type: 'boolean',
          description: 'Whether to safely apply synthesized patches with syntax verification and rollback (default: false).'
        }
      }
    }
  },
  {
    name: 'cobalt_registry_search',
    description: 'Skill Registry Hub Search: queries modular skills and plugins across core catalog and community packages by capability, keyword, or domain category.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Keyword to search across skill names, descriptions, and tags.'
        },
        category: {
          type: 'string',
          description: 'Optional category filter (e.g. Frontend, Backend, FinTech, AI).'
        }
      },
      required: ['query']
    }
  },
  {
    name: 'cobalt_registry_install',
    description: 'Skill Registry Hub Install: installs a curated skill from the registry into the local project .agents/skills/.',
    inputSchema: {
      type: 'object',
      properties: {
        skillName: {
          type: 'string',
          description: 'Kebab-case identifier of the skill to install.'
        }
      },
      required: ['skillName']
    }
  },
  {
    name: 'cobalt_bridge_status',
    description: 'Inspect cross-IDE state bridge: checks synchronization of rules, Anti-Slop Directive coverage, and episodic checkpoints across Google Gemini / Antigravity, Claude Code, Cursor IDE, OpenAI Codex, Windsurf, Trae, and Cline.',
    inputSchema: {
      type: 'object',
      properties: {
        targetDir: {
          type: 'string',
          description: 'Optional target project directory to inspect (defaults to current working directory).'
        }
      }
    }
  },
  {
    name: 'cobalt_bridge_sync',
    description: 'Synchronize multi-skill universal rules, Anti-Slop directives, and prompt caching prefixes to all or specific IDE platforms (claude, cursor, codex, windsurf, cline, trae, antigravity).',
    inputSchema: {
      type: 'object',
      properties: {
        target: {
          type: 'string',
          enum: ['all', 'claude', 'cursor', 'codex', 'windsurf', 'cline', 'trae', 'antigravity'],
          description: 'Target platform to synchronize (default: all).'
        },
        targetDir: {
          type: 'string',
          description: 'Optional target project directory (defaults to current working directory).'
        }
      }
    }
  },
  {
    name: 'cobalt_learn_skill',
    description: 'Autonomous Skill Synthesizer: analyzes a local repository, TypeScript definitions, or documentation to synthesize a 100% complete, fully implemented, bilingual Gold-Standard AI skill with zero placeholders.',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Kebab-case skill identifier to synthesize (e.g. fast-api-expert, trpc-v11-expert).'
        },
        fromRepo: {
          type: 'string',
          description: 'Optional path to local package or repository directory to inspect.'
        },
        category: {
          type: 'string',
          enum: ['frontend', 'backend', 'ai', 'saas', 'security', 'data'],
          description: 'Optional domain category.'
        },
        dest: {
          type: 'string',
          enum: ['project', 'core'],
          description: 'Destination: project (.agents/skills) or core (cobalt/skills). Default: project.'
        },
        dryRun: {
          type: 'boolean',
          description: 'Dry run preview without writing to disk.'
        }
      },
      required: ['name']
    }
  },
  {
    name: 'cobalt_verify_gate',
    description: 'Pre-Disk Verification Gate: performs in-memory pre-persistence audit on candidate code strings or files against AST syntax, Sovereign Anti-Slop Directive, and Pillar 7 visual standards before allowing disk write.',
    inputSchema: {
      type: 'object',
      properties: {
        code: {
          type: 'string',
          description: 'Candidate source code string to audit in-memory.'
        },
        filePath: {
          type: 'string',
          description: 'Optional path to candidate file.'
        },
        language: {
          type: 'string',
          description: 'Target language (e.g. typescript, javascript, python).'
        }
      }
    }
  },
  {
    name: 'cobalt_swarm_bus',
    description: 'Real-Time Swarm Concurrency Bus: queries active multi-agent swarms, event telemetry ring buffer, or broadcasts an inter-agent synchronization signal.',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['status', 'events', 'broadcast'],
          description: 'Action to perform: status (active swarms), events (recent telemetry), broadcast (emit message).'
        },
        type: {
          type: 'string',
          description: 'Filter events by type (e.g. swarm:start, worker:done).'
        },
        swarmId: {
          type: 'string',
          description: 'Filter events by specific swarm ID.'
        },
        limit: {
          type: 'number',
          description: 'Max events to return (default: 20).'
        },
        message: {
          type: 'string',
          description: 'Message to broadcast when action is broadcast.'
        }
      }
    }
  },
  {
    name: 'cobalt_graph_search',
    description: 'Local Hybrid GraphRAG Search: performs sub-millisecond lexical BM25 and TF-IDF vector cosine similarity search across AST symbol graph and project files.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query or concept to locate in the codebase graph.'
        },
        topK: {
          type: 'number',
          description: 'Maximum number of ranked results to return (default: 5).'
        }
      },
      required: ['query']
    }
  },
  {
    name: 'cobalt_package_extension',
    description: 'VS Code & Cursor Marketplace Packager: validates companion extension manifest and builds a zero-dependency Open Packaging Conventions (OPC) compliant .vsix binary package.',
    inputSchema: {
      type: 'object',
      properties: {
        dryRun: {
          type: 'boolean',
          description: 'Dry run preview without persisting .vsix to disk (default: false).'
        }
      }
    }
  },
  {
    name: 'cobalt_run_benchmark',
    description: 'Performance Benchmark Suite & Regression Fuzzer: benchmarks all 7 sovereign engines (Micro-Sandbox, Pre-Disk Gate, AST Symbol Indexer, GraphRAG Search, Deterministic KV-Cache, Cross-IDE Bridge, and VSIX Packager) against strict SLA latency and throughput budgets.',
    inputSchema: {
      type: 'object',
      properties: {
        save: {
          type: 'boolean',
          description: 'Save telemetry results to .agents/telemetry/benchmark_results.json (default: true).'
        }
      }
    }
  },
  {
    name: 'cobalt_git_hooks',
    description: 'Git Pre-Commit Hook Manager: inspects status, installs, or removes the automated Anti-Slop and Pre-Disk Verification Gate pre-commit hook in the repository.',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['status', 'install', 'remove'],
          description: 'Action to perform: status (check hook), install (set up hook), remove (uninstall hook).'
        },
        targetDir: {
          type: 'string',
          description: 'Optional path to target git repository directory (defaults to current working directory).'
        }
      },
      required: ['action']
    }
  },
  {
    name: 'cobalt_optimize_budget',
    description: 'Dynamic Token Budget Optimizer: scores multi-dimensional task complexity (domain breadth, architectural risk, code structure) and outputs calibrated thinking budgets (1K to 64K tokens), optimal model recommendations, and provider configurations for Gemini 4, Claude 3.7/5.1, and OpenAI o3.',
    inputSchema: {
      type: 'object',
      properties: {
        task: {
          type: 'string',
          description: 'Task prompt description, code snippet, or path to source file to analyze.'
        }
      },
      required: ['task']
    }
  },
  {
    name: 'cobalt_skill_drift',
    description: 'Automated Skill Health & Framework Drift Monitor: audits all registered skills across the Cobalt catalog or deep dives into a specific skill. Verifies 2026 framework alignment (React 19, Next 15, Tailwind v4, Node 24), cross-skill dependency graph integrity (in/out-degree centrality, 0 dead links), master orchestrator registration, and Anti-Slop Directive compliance.',
    inputSchema: {
      type: 'object',
      properties: {
        skillName: {
          type: 'string',
          description: 'Optional skill name to deep dive into (e.g. senior-frontend). If omitted, runs a full ecosystem audit.'
        }
      }
    }
  },
  {
    name: 'cobalt_terminal_monitor',
    description: 'Sovereign Cockpit & Live Monitor: queries current snapshot of Studio connectivity, Ecosystem Health, Token Economics & FinOps savings, Performance SLAs, and recent Swarm Event Bus telemetry.',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'cobalt_speculative_consensus',
    description: 'Speculative Multi-Draft Consensus Synthesizer: analyzes competing code implementations across 5 orthogonal vectors (Anti-Slop, Error Resilience, Cyclomatic Simplicity, Type Safety, and Micro-Sandbox Performance), ranks candidates, and synthesizes the optimal consensus code.',
    inputSchema: {
      type: 'object',
      properties: {
        drafts: {
          type: 'array',
          description: 'Array of candidate draft objects with code, model, and optional rationale.',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              name: { type: 'string' },
              code: { type: 'string' },
              model: { type: 'string' },
              rationale: { type: 'string' }
            },
            required: ['code']
          }
        },
        spec: {
          type: 'string',
          description: 'Optional specification or user requirement describing the expected functionality.'
        },
        verify: {
          type: 'boolean',
          description: 'Whether to benchmark candidate code in the ephemeral WASM/VM micro-sandbox.'
        }
      },
      required: ['drafts']
    }
  },
  {
    name: 'cobalt_detect_stack',
    description: 'Smart Project & Stack Detector: inspects target workspace files (package.json, Cargo.toml, go.mod, pubspec.yaml, wrangler.toml, etc.) to detect frameworks and recommend a tailored bundle of specialized Cobalt skills.',
    inputSchema: {
      type: 'object',
      properties: {
        targetDir: {
          type: 'string',
          description: 'Path to target workspace directory to inspect (defaults to current working directory).'
        },
        apply: {
          type: 'boolean',
          description: 'Whether to automatically install recommended skills to .agents/skills/ in target directory (default: false).'
        },
        writeProfile: {
          type: 'boolean',
          description: 'Whether to write a lean .cobaltrc.json dynamic workspace profile locking 10-18 active skills.'
        },
        tier: {
          type: 'string',
          enum: ['reasoning', 'balanced', 'fast'],
          description: 'Target model tier written into .cobaltrc.json when writeProfile is true.'
        }
      }
    }
  },
  {
    name: 'cobalt_skill_dispatch',
    description: 'Universal Skill-as-a-Tool (SaaT) Dispatcher: executes deterministic domain actions (blueprint, slice, extract-code, rules, read, audit, eval, verify, generate, fuzz, optimize, health, budget, chain) for any registered skill (or skill="auto" for contextual routing).',
    inputSchema: {
      type: 'object',
      properties: {
        skill: {
          type: 'string',
          description: 'Exact name of the skill from the multi-skill registry (or "auto" to auto-match by file/code/intent).'
        },
        action: {
          type: 'string',
          enum: ['blueprint', 'slice', 'extract-code', 'rules', 'read', 'audit', 'eval', 'verify', 'generate', 'fuzz', 'optimize', 'health', 'budget', 'chain'],
          description: 'Deterministic action to execute on the target skill.'
        },
        payload: {
          type: 'object',
          description: 'Action-specific parameters (e.g. sql, code, filePath, lang, query, target, endpoint, hue, task).'
        }
      },
      required: ['skill', 'action']
    }
  },
  {
    name: 'cobalt_tool_profile',
    description: 'Dynamic MCP Tool Profile & Context Masking Manager: inspect tool profiles (core, frontend, backend, security, ai-mcp, full) or switch the active MCP tool mask on-the-fly to slash context tokens by 60-75% without losing execution capability.',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['status', 'list', 'set', 'auto'],
          description: 'Action: status (current profile), list (available profiles & token savings), set (switch active profile), auto (recommend/switch profile from filePath/prompt/code context).'
        },
        profile: {
          type: 'string',
          enum: ['core', 'frontend', 'backend', 'security', 'ai-mcp', 'full'],
          description: 'Target profile to activate (when action: set).'
        },
        filePath: {
          type: 'string',
          description: 'File path hint used by action: auto (e.g. migration.sql, Button.tsx, Dockerfile).'
        },
        prompt: {
          type: 'string',
          description: 'Task prompt hint used by action: auto.'
        },
        code: {
          type: 'string',
          description: 'Optional code snippet hint used by action: auto.'
        },
        apply: {
          type: 'boolean',
          description: 'When action: auto, whether to immediately activate the recommended profile and emit tools/list_changed (default: true).'
        }
      },
      required: ['action']
    }
  },
  {
    name: 'cobalt_gemini_cache',
    description: 'Prepares monolithic repository context caching payload and estimates tokens for Google Gemini 4 Pro / 3.8 Flash Context Caching API (>32k tokens, 75-90% cost discount).',
    inputSchema: {
      type: 'object',
      properties: {
        targetDir: {
          type: 'string',
          description: 'Root directory of the repository to scan and cache (defaults to current working directory).'
        },
        ttlSeconds: {
          type: 'number',
          description: 'Time-to-live in seconds for the cached content (default: 7200).'
        }
      }
    }
  },
  {
    name: 'cobalt_gemini_budget',
    description: 'Dynamic System-2 Thinking Budget Controller: analyzes task complexity and generates calibrated Google GenAI thinkingConfig (thinkingBudget: 2K-64K tokens) for Gemini 4 Pro / Gemini 3.8 Flash.',
    inputSchema: {
      type: 'object',
      properties: {
        task: {
          type: 'string',
          description: 'Task description or code snippet to evaluate.'
        }
      },
      required: ['task']
    }
  },
  {
    name: 'cobalt_sentinel_audit',
    description: 'Fast In-Memory Sentinel Gate: audits a candidate file or workspace file against Anti-Slop Directive (Pillars 1-7), 5-state UI contract, and in-memory SQL security before persistence.',
    inputSchema: {
      type: 'object',
      properties: {
        filePath: {
          type: 'string',
          description: 'Path to target source file to audit.'
        },
        fix: {
          type: 'boolean',
          description: 'Whether to auto-synthesize visual and anti-slop fixes (default: false).'
        }
      },
      required: ['filePath']
    }
  },
  {
    name: 'cobalt_blackboard',
    description: 'Swarm A2A Shared Blackboard: read, write, or list shared contracts (schemas, API DTOs, architectural decisions) across concurrent subagents in real-time.',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['get', 'set', 'list'],
          description: 'Action to perform: get (read key), set (write contract), list (view all keys).'
        },
        key: {
          type: 'string',
          description: 'Key identifier (e.g. schema:users, api:contracts, ui:tokens).'
        },
        value: {
          description: 'Contract payload or shared data to store (when action is set).'
        },
        author: {
          type: 'string',
          description: 'Author agent identifier (e.g. swarm-architect, fullstack-craftsman).'
        }
      },
      required: ['action']
    }
  },
  {
    name: 'cobalt_evolve_skill',
    description: 'Autonomous Skill & Codex Evolver: inspects codebase architectures, detects framework drift, and synthesizes 100% complete Gold-Standard AI skills and multi-platform codex rules (Antigravity, Claude Code, Cursor, Codex, Windsurf) with zero placeholders.',
    inputSchema: {
      type: 'object',
      properties: {
        target: {
          type: 'string',
          description: 'Skill name or repository path to analyze and evolve.'
        },
        fromRepo: {
          type: 'string',
          description: 'Optional path to local repository or package directory.'
        },
        category: {
          type: 'string',
          enum: ['frontend', 'backend', 'ai', 'saas', 'security', 'data'],
          description: 'Optional domain category.'
        },
        dryRun: {
          type: 'boolean',
          description: 'Preview evolved skill and rules without writing to disk (default: true).'
        },
        generateRules: {
          type: 'boolean',
          description: 'Whether to synthesize multi-platform codex rule specifications (default: true).'
        }
      },
      required: ['target']
    }
  },
  {
    name: 'cobalt_a2a_card',
    description: 'RFC-A2A Protocol Agent Card: generates or exports official JSON agent discovery card for federated multi-agent handshakes and capabilities negotiation.',
    inputSchema: {
      type: 'object',
      properties: {
        save: {
          type: 'boolean',
          description: 'Whether to write card to /.well-known/agent.json and .agents/agent-card.json (default: false).'
        },
        url: {
          type: 'string',
          description: 'Custom host base URL for A2A endpoints.'
        }
      }
    }
  },
  {
    name: 'cobalt_drift_heal',
    description: 'P8 Tri-Layer Schema Drift Healer: detects structural drift across PostgreSQL DDL, Drizzle ORM (pgTable), Prisma (model), and TypeScript/Zod/OpenAPI contracts, synthesizing zero-drift TS/Zod + SQL patches.',
    inputSchema: {
      type: 'object',
      properties: {
        sql: {
          type: 'string',
          description: 'PostgreSQL DDL, Drizzle pgTable, or Prisma model schema text.'
        },
        ts: {
          type: 'string',
          description: 'TypeScript interface or Zod z.object contract text.'
        },
        sqlFile: {
          type: 'string',
          description: 'Optional file path to SQL/Drizzle/Prisma schema.'
        },
        tsFile: {
          type: 'string',
          description: 'Optional file path to TypeScript/Zod contract.'
        }
      }
    }
  },
  {
    name: 'cobalt_worktree_swarm',
    description: 'Ephemeral Git Worktree Swarm Isolation: creates, merges, removes, or cleans up isolated worker worktrees under .agents/worktrees to prevent subagent file collision.',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['create', 'merge', 'remove', 'list', 'cleanup'],
          description: 'Worktree action to perform.'
        },
        workerId: {
          type: 'string',
          description: 'Unique worker or subagent identifier.'
        },
        baseRef: {
          type: 'string',
          description: 'Base Git commit or branch ref (defaults to HEAD).'
        },
        commitMessage: {
          type: 'string',
          description: 'Custom commit message when merging worker tree.'
        }
      }
    }
  },
  {
    name: 'cobalt_semantic_search',
    description: 'Local Zero-Cost Semantic Code & Skills Search: embeds and hybrid-retrieves codebase symbols and all registered skills via in-process TF-IDF n-gram vectors with zero API tokens.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Natural language search query.'
        },
        topK: {
          type: 'number',
          description: 'Maximum number of results to return (default: 5).'
        },
        type: {
          type: 'string',
          enum: ['skill', 'code', 'all'],
          description: 'Target document type filter.'
        }
      },
      required: ['query']
    }
  },
  {
    name: 'cobalt_micro_tdd',
    description: 'In-Memory Micro-TDD & Contract Compiler: transpiles and executes code against test assertions in <15ms isolated VM without disk I/O, preventing broken code regressions.',
    inputSchema: {
      type: 'object',
      properties: {
        code: {
          type: 'string',
          description: 'Source code or function implementation to verify.'
        },
        spec: {
          type: 'string',
          description: 'Inline assertion test specs (e.g. assert.equal(fn(x), y)).'
        },
        timeoutMs: {
          type: 'number',
          description: 'Execution timeout in milliseconds (default: 250).'
        }
      },
      required: ['code']
    }
  },
  {
    name: 'cobalt_visual_heal',
    description: 'Multimodal Vision UI & Responsive Layout Self-Healing: audits UI components against WCAG 2.2 44px touch targets, naked focus rings, container overflow, and slop gradients, synthesizing drop-in patches.',
    inputSchema: {
      type: 'object',
      properties: {
        code: {
          type: 'string',
          description: 'Component TSX/JSX/HTML markup.'
        },
        targetFile: {
          type: 'string',
          description: 'Optional file path to UI component.'
        },
        apply: {
          type: 'boolean',
          description: 'Whether to write auto-patch directly to target file.'
        }
      }
    }
  },
  {
    name: 'cobalt_audit_tarball',
    description: 'Supply-Chain Tarball & Lifecycle Hook Auditor: verifies npm pack contents against forbidden files/binaries/secrets, validates zero dangerous lifecycle hooks, and optionally checks SHA-256 skill/script integrity manifests.',
    inputSchema: {
      type: 'object',
      properties: {
        writeManifest: {
          type: 'boolean',
          description: 'Generate and persist SHA-256 integrity manifest for skills and scripts.'
        },
        verifyManifest: {
          type: 'boolean',
          description: 'Verify current skills and scripts against the saved SHA-256 integrity manifest.'
        }
      }
    }
  },
  {
    name: 'cobalt_audit_bloat',
    description: 'Zero-Bloat Skill Compression & Overlap Analyzer: computes token footprint per skill and pairwise Jaccard similarity to identify oversized skills and redundant overlaps.',
    inputSchema: {
      type: 'object',
      properties: {
        maxTokens: {
          type: 'number',
          description: 'Token budget threshold for flagging oversized skills (default: 2500).'
        },
        overlapThreshold: {
          type: 'number',
          description: 'Jaccard similarity threshold (0..1) for flagging high overlap (default: 0.42).'
        },
        top: {
          type: 'number',
          description: 'Maximum number of top results to return (default: 10).'
        }
      }
    }
  },
  {
    name: 'cobalt_eval_skills',
    description: 'Deterministic Skill Routing & Token-Compression Eval Harness: measures domain routing recall, per-task slice token savings %, and canonical KV-cache prefix sorting.',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  }
];

export const TOOL_PROFILES = Object.freeze({
  full: {
    id: 'full',
    name: 'Full Sovereign Engine',
    description: 'All 51 sovereign superintelligence, orchestration, and domain tools (Default mode)',
    tools: null
  },
  core: {
    id: 'core',
    name: 'Core Agent Substrate',
    description: 'Ultra-lean essential tools for general coding, memory, and validation (~75% token reduction)',
    tools: [
      'cobalt_ast_query',
      'cobalt_critic_validate',
      'cobalt_memory',
      'cobalt_get_skill',
      'cobalt_list_skills',
      'cobalt_swarm',
      'cobalt_batch',
      'cobalt_detect_stack',
      'cobalt_skill_dispatch',
      'cobalt_tool_profile'
    ]
  },
  frontend: {
    id: 'frontend',
    name: 'Frontend & UI Craft',
    description: 'Core substrate + visual UI auditor, SaaT dispatcher, and extension packager (~65% token reduction)',
    tools: [
      'cobalt_ast_query',
      'cobalt_critic_validate',
      'cobalt_memory',
      'cobalt_get_skill',
      'cobalt_list_skills',
      'cobalt_swarm',
      'cobalt_batch',
      'cobalt_detect_stack',
      'cobalt_visual_audit',
      'cobalt_visual_heal',
      'cobalt_skill_dispatch',
      'cobalt_verify_gate',
      'cobalt_package_extension',
      'cobalt_tool_profile'
    ]
  },
  backend: {
    id: 'backend',
    name: 'Backend, Database & Systems',
    description: 'Core substrate + SQL evaluation, invariant verifier, AST symbol graph query & search, self-healing (~60% token reduction)',
    tools: [
      'cobalt_ast_query',
      'cobalt_critic_validate',
      'cobalt_memory',
      'cobalt_get_skill',
      'cobalt_list_skills',
      'cobalt_swarm',
      'cobalt_batch',
      'cobalt_detect_stack',
      'cobalt_eval_sql',
      'cobalt_verify_invariants',
      'cobalt_graph_query',
      'cobalt_graph_search',
      'cobalt_self_heal',
      'cobalt_drift_heal',
      'cobalt_skill_dispatch',
      'cobalt_blackboard',
      'cobalt_skill_drift',
      'cobalt_tool_profile'
    ]
  },
  security: {
    id: 'security',
    name: 'Security, TDD & Verification',
    description: 'Core substrate + micro-sandbox, pre-disk gate, PR review bot, git hooks, benchmark, bridge (~55% token reduction)',
    tools: [
      'cobalt_ast_query',
      'cobalt_critic_validate',
      'cobalt_memory',
      'cobalt_get_skill',
      'cobalt_list_skills',
      'cobalt_swarm',
      'cobalt_batch',
      'cobalt_detect_stack',
      'cobalt_eval_sandbox',
      'cobalt_micro_tdd',
      'cobalt_verify_gate',
      'cobalt_sentinel_audit',
      'cobalt_skill_dispatch',
      'cobalt_pr_review',
      'cobalt_git_hooks',
      'cobalt_bridge_status',
      'cobalt_bridge_sync',
      'cobalt_run_benchmark',
      'cobalt_audit_tarball',
      'cobalt_eval_skills',
      'cobalt_tool_profile'
    ]
  },
  'ai-mcp': {
    id: 'ai-mcp',
    name: 'AI Swarm & MCP Protocol',
    description: 'Core substrate + KV-cache compiler, swarm dispatcher & bus, FinOps tracker, consensus synthesizer (~50% token reduction)',
    tools: [
      'cobalt_ast_query',
      'cobalt_critic_validate',
      'cobalt_memory',
      'cobalt_get_skill',
      'cobalt_list_skills',
      'cobalt_swarm',
      'cobalt_batch',
      'cobalt_detect_stack',
      'cobalt_compile_cache',
      'cobalt_swarm_dispatch',
      'cobalt_swarm_bus',
      'cobalt_finops_report',
      'cobalt_learn_skill',
      'cobalt_optimize_budget',
      'cobalt_speculative_consensus',
      'cobalt_arbitrate_code',
      'cobalt_blackboard',
      'cobalt_a2a_card',
      'cobalt_evolve_skill',
      'cobalt_gemini_cache',
      'cobalt_gemini_budget',
      'cobalt_worktree_swarm',
      'cobalt_semantic_search',
      'cobalt_audit_bloat',
      'cobalt_eval_skills',
      'cobalt_tool_profile'
    ]
  }
});

let currentActiveProfile = (process.env.COBALT_TOOL_PROFILE || 'full').toLowerCase();
if (!TOOL_PROFILES[currentActiveProfile]) {
  currentActiveProfile = 'full';
}

export function getActiveProfile() {
  return currentActiveProfile;
}

export function setActiveProfile(profileName) {
  const norm = String(profileName || '').toLowerCase().trim();
  if (TOOL_PROFILES[norm]) {
    currentActiveProfile = norm;
    return { success: true, profile: norm, profileInfo: TOOL_PROFILES[norm] };
  }
  return { success: false, error: `Unknown profile '${profileName}'. Valid: ${Object.keys(TOOL_PROFILES).join(', ')}` };
}

export function getFilteredTools(profileName = currentActiveProfile) {
  const norm = String(profileName || '').toLowerCase().trim();
  const profile = TOOL_PROFILES[norm] || TOOL_PROFILES.full;
  if (!profile.tools) {
    return TOOLS;
  }
  const allowed = new Set(profile.tools);
  return TOOLS.filter(t => allowed.has(t.name));
}

/**
 * Deterministically recommends the optimal MCP tool profile for active file/prompt/code context.
 * @param {{ filePath?: string, prompt?: string, code?: string }} [context]
 * @returns {{ profile: string, reason: string }}
 */
export function recommendToolProfileForContext({ filePath = '', prompt = '', code = '' } = {}) {
  const f = String(filePath || '').toLowerCase();
  const p = String(prompt || '').toLowerCase();
  const c = String(code || '').toLowerCase();
  const combined = `${f}\n${p}\n${c}`;

  if (
    /dockerfile|docker-compose|compose\.yaml|\.github\/workflows|\.fga$|sandbox|webauthn|passkey|uu\s*pdp|security\s*audit|red\s*team|ssrf|sbom|cosign/.test(combined)
  ) {
    return { profile: 'security', reason: 'Detected security, DevOps/CI-CD, FGA, passkeys, or supply-chain audit context.' };
  }

  if (
    /@modelcontextprotocol|mcp|swarm|agent\s*eval|promptfoo|deepeval|kv-cache|llm\s*router|a2a\s*card|speculative\s*consensus/.test(combined)
  ) {
    return { profile: 'ai-mcp', reason: 'Detected MCP, multi-agent swarm, evaluation, or LLM orchestration context.' };
  }

  if (
    /\.(sql|prisma|go|rs|py)$/.test(f) ||
    /\b(create\s+table|alter\s+table|row\s+level\s+security|drizzle|prisma|postgres|supabase|sqlc|axum|fastapi|migration)\b/.test(combined)
  ) {
    return { profile: 'backend', reason: 'Detected SQL, database schema, migration, or backend systems context.' };
  }

  if (
    /\.(tsx|jsx|vue|svelte|astro|css|html)$/.test(f) ||
    /\b(react|next\.?js|tailwind|wcag|a11y|component|visual\s*ui|css\s*@theme)\b/.test(combined)
  ) {
    return { profile: 'frontend', reason: 'Detected UI component, CSS, Next.js/React, or accessibility context.' };
  }

  return { profile: 'core', reason: 'General workspace task matched ultra-lean core substrate.' };
}

export const MCP_RESOURCES = [
  {
    uri: 'cobalt://schemas/swarm-plan',
    name: 'Swarm Plan Output Schema',
    description: 'JSON Schema contract for Autonomous Swarm Director execution plans',
    mimeType: 'application/json'
  },
  {
    uri: 'cobalt://schemas/memory-checkpoint',
    name: 'Episodic Memory Checkpoint Schema',
    description: 'JSON Schema contract for ultra-compact project state handoff',
    mimeType: 'application/json'
  },
  {
    uri: 'cobalt://schemas/anti-slop-contract',
    name: 'Sovereign Anti-Slop Directive Contract',
    description: 'JSON Schema contract for 5-state UI, zero-placeholder, and error resilience',
    mimeType: 'application/json'
  },
  {
    uri: 'cobalt://cache/prefix',
    name: 'Deterministic KV-Cache Prefix',
    description: `Compiled ${ECOSYSTEM_META.skillCount}-skill canonical prefix (>1024 tokens) for prompt caching`,
    mimeType: 'application/json'
  },
  {
    uri: 'cobalt://memory/active',
    name: 'Active Episodic Memory Graph',
    description: 'Currently recorded architectural decisions and project state',
    mimeType: 'application/json'
  },
  {
    uri: 'ui://cobalt/cockpit',
    name: 'Cobalt Native MCP App Cockpit',
    description: 'Interactive Swarm Cockpit HTML UI rendered inside MCP App hosts',
    mimeType: 'text/html'
  },
  {
    uri: 'ui://cobalt/audit-report',
    name: 'Cobalt Verification Gate UI',
    description: 'Interactive Anti-Slop & Guardrail Audit report UI for MCP App hosts',
    mimeType: 'text/html'
  }
];
