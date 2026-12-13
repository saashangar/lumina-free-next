// Model catalog — drives the model selector + manager. Mock in the free tier
// (no keys wired). Swap to a real registry when you wire lib/ai.ts to a provider.

export type Provider = 'openai' | 'google' | 'anthropic' | 'custom';

export type ModelInfo = {
  id: string;
  name: string;
  provider: Provider;
  context: string; // display badge, e.g. "1M"
  isNew?: boolean;
  needsSetup?: boolean;
};

export const PROVIDER_META: Record<Provider, { label: string; color: string }> = {
  openai: { label: 'OpenAI', color: 'oklch(0.72 0.13 165)' },
  google: { label: 'Google', color: 'oklch(0.68 0.14 250)' },
  anthropic: { label: 'Anthropic', color: 'oklch(0.72 0.13 45)' },
  custom: { label: 'Custom', color: 'oklch(0.6 0.02 255)' },
};

export const MODELS: ModelInfo[] = [
  { id: 'gpt-5.4', name: 'GPT-5.4', provider: 'openai', context: '1M' },
  { id: 'gemini-3.5-flash', name: 'Gemini 3.5 Flash', provider: 'google', context: '1M', isNew: true },
  { id: 'claude-opus-4.8', name: 'Claude Opus 4.8', provider: 'anthropic', context: '1M', isNew: true },
  { id: 'claude-sonnet-4.6', name: 'Claude Sonnet 4.6', provider: 'anthropic', context: '1M' },
  { id: 'gemini-3.1-pro', name: 'Gemini 3.1 Pro', provider: 'google', context: '1M' },
  { id: 'custom', name: 'Custom models', provider: 'custom', context: 'Llama, Mistral, Perplexity…', needsSetup: true },
];

export const DEFAULT_MODEL_ID = 'gpt-5.4';

export function getModel(id: string): ModelInfo {
  return MODELS.find((m) => m.id === id) ?? MODELS[0];
}
