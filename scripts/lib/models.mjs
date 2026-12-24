/**
 * Single source of truth for provider model IDs used by routing code.
 * IDs checked against provider docs on 2026-12-24.
 * Each fallback differs from its primary so a retry never hits the same model.
 */
export const MODELS = {
  anthropic: {
    fast: { id: 'claude-haiku-5-5', fallback: 'claude-sonnet-5-6', label: 'Anthropic Claude Haiku 5.5' },
    balanced: { id: 'claude-sonnet-5-6', fallback: 'claude-haiku-5-5', label: 'Anthropic Claude Sonnet 5.6' },
    deep: { id: 'claude-opus-5-6', fallback: 'claude-sonnet-5-6', label: 'Anthropic Claude Opus 5.6' },
    exhaustive: { id: 'claude-fable-5-2', fallback: 'claude-opus-5-6', label: 'Anthropic Claude Fable 5.2' }
  },
  google: {
    fast: { id: 'gemini-3.5-flash-lite', fallback: 'gemini-3.8-flash', label: 'Google Gemini 3.5 Flash-Lite' },
    balanced: { id: 'gemini-3.8-flash', fallback: 'gemini-3.6-flash', label: 'Google Gemini 3.8 Flash' },
    deep: { id: 'gemini-4-argon', fallback: 'gemini-3.8-flash', label: 'Google Gemini 4 Argon' }
  },
  openai: {
    fast: { id: 'gpt-6-luna', label: 'OpenAI GPT-6 Luna' },
    balanced: { id: 'gpt-6.2-sol', label: 'OpenAI GPT-6.2 Sol' },
    deep: { id: 'gpt-6.3-astra', label: 'OpenAI GPT-6.3 Astra' }
  }
};

/** Claude models control thinking depth with `output_config.effort`, not a token budget. */
export const CLAUDE_EFFORT_BY_TIER = {
  LOW: 'low',
  MODERATE: 'medium',
  HIGH: 'high',
  CRITICAL: 'xhigh'
};

export const CLAUDE_MODEL_BY_TIER = {
  LOW: MODELS.anthropic.fast,
  MODERATE: MODELS.anthropic.balanced,
  HIGH: MODELS.anthropic.deep,
  CRITICAL: MODELS.anthropic.exhaustive
};
