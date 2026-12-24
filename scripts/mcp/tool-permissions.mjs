/**
 * Explicit permission tiers for every MCP tool.
 *
 * Tiers:
 * - read: inspect local files, registries, graphs, reports (no writes)
 * - compute: deterministic analysis/simulation in-memory or in a sandbox
 * - mutate: writes files, configs, memory, worktrees, or registry state
 */
export const TOOL_TIERS = Object.freeze({
  cobalt_ast_query: 'read',
  cobalt_eval_sql: 'compute',
  cobalt_arbitrate_code: 'compute',
  cobalt_verify_invariants: 'compute',
  cobalt_get_skill: 'read',
  cobalt_list_skills: 'read',
  cobalt_inject_skill: 'mutate',
  cobalt_memory: 'mutate',
  cobalt_swarm: 'mutate',
  cobalt_compile_cache: 'mutate',
  cobalt_batch: 'compute',
  cobalt_critic_validate: 'compute',
  cobalt_visual_audit: 'compute',
  cobalt_eval_sandbox: 'compute',
  cobalt_swarm_dispatch: 'mutate',
  cobalt_finops_report: 'read',
  cobalt_graph_query: 'read',
  cobalt_pr_review: 'read',
  cobalt_self_heal: 'mutate',
  cobalt_registry_search: 'read',
  cobalt_registry_install: 'mutate',
  cobalt_bridge_status: 'read',
  cobalt_bridge_sync: 'mutate',
  cobalt_learn_skill: 'mutate',
  cobalt_verify_gate: 'compute',
  cobalt_swarm_bus: 'mutate',
  cobalt_graph_search: 'read',
  cobalt_package_extension: 'mutate',
  cobalt_run_benchmark: 'compute',
  cobalt_git_hooks: 'mutate',
  cobalt_optimize_budget: 'compute',
  cobalt_skill_drift: 'read',
  cobalt_terminal_monitor: 'read',
  cobalt_speculative_consensus: 'compute',
  cobalt_detect_stack: 'read',
  cobalt_skill_dispatch: 'compute',
  cobalt_tool_profile: 'mutate',
  cobalt_gemini_cache: 'compute',
  cobalt_gemini_budget: 'read',
  cobalt_sentinel_audit: 'compute',
  cobalt_blackboard: 'mutate',
  cobalt_evolve_skill: 'mutate',
  cobalt_a2a_card: 'read',
  cobalt_drift_heal: 'mutate',
  cobalt_worktree_swarm: 'mutate',
  cobalt_semantic_search: 'read',
  cobalt_micro_tdd: 'compute',
  cobalt_visual_heal: 'mutate',
  cobalt_audit_tarball: 'read',
  cobalt_audit_bloat: 'read',
  cobalt_eval_skills: 'compute'
});

export const MUTATING_TIERS = Object.freeze(new Set(['mutate']));

export function getToolTier(toolName) {
  return TOOL_TIERS[toolName] || null;
}

export function isMutatingTier(tier) {
  return MUTATING_TIERS.has(tier);
}

/**
 * Strict tier guard is opt-in via COBALT_MCP_STRICT_TIERS=1.
 * Mutating tools require COBALT_MCP_ALLOW_MUTATING=1 when enabled.
 */
export function evaluateStrictTierGuard(toolName, env = process.env) {
  if (env.COBALT_MCP_STRICT_TIERS !== '1') return { allowed: true, tier: getToolTier(toolName) };
  const tier = getToolTier(toolName);
  if (!tier) return { allowed: false, tier: null, reason: `Tool '${toolName}' has no permission tier classification.` };
  if (isMutatingTier(tier) && env.COBALT_MCP_ALLOW_MUTATING !== '1') {
    return {
      allowed: false,
      tier,
      reason: `Tool '${toolName}' is tier '${tier}' and blocked by COBALT_MCP_STRICT_TIERS=1. Set COBALT_MCP_ALLOW_MUTATING=1 to enable mutating tools.`
    };
  }
  return { allowed: true, tier };
}

export function summarizeToolTiers(toolDefs) {
  const missing = [];
  const counts = { read: 0, compute: 0, mutate: 0 };
  for (const tool of toolDefs) {
    const tier = getToolTier(tool.name);
    if (!tier) missing.push(tool.name);
    else counts[tier] = (counts[tier] || 0) + 1;
  }
  return { missing, counts };
}
