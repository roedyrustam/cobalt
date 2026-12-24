# Cobalt & XERJ MCP Tools Guide for Claude

Claude natively connects to the MCP servers configured in `.claude/mcp.json` (or claude.desktop_config.json).

## Active MCP Tools

The server starts with the `core` profile. For tools outside it (SQL eval, invariants, visual audit and others), call `cobalt_tool_profile` with `action: "set"` and the profile you need.

- `cobalt_critic_validate`: Run deep Critic-in-the-Loop audits on files against anti-slop rules before committing.
- `cobalt_eval_sql`: Safely simulate, parse, and dry-run PostgreSQL DDL migrations in-memory.
- `cobalt_ast_query`: Query symbol definitions, call graphs, and blast-radius across TypeScript and JavaScript.
- `cobalt_verify_invariants`: Verify state machine invariants (e.g. billing statuses, order transitions).
- `cobalt_visual_audit`: Audit rendered UI elements against Pillar 7 rules (borders, padding, contrast, 5-state contract).
- `cobalt_get_skill` / `cobalt_list_skills`: Fetch skill micro-slices (`mode: "compact"`, `<350t/slice`) or full instructions with automatic `SKILL_ALIASES` resolution.
- `cobalt_skill_dispatch`: Execute deterministic Skill-as-a-Tool (SaaT) actions (`audit`, `eval`, `verify`, `generate`, `blueprint`, `chain`) across all 160 skills.
- `cobalt_tool_profile`: Dynamically mask and select tool profiles (`core` default, `frontend`, `backend`, `security`, `ai-mcp`, `full`) to slash context tokens.
