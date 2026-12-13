// AI provider seam — swap MockProvider for a real one in this file.
//
// In the OSS slim, every AI feature calls `provider` from this module. Mock returns canned
// streaming chunks and placeholder images so the UI works out of the box.
//
// To wire a real provider (paid kit ships an AnthropicProvider with caching + clamp):
//   1. Move the provider into your API (don't expose API keys to the browser).
//   2. Implement the AIProvider interface against your backend route.
//   3. Replace the `provider` export below.

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
};

export type StreamChatInput = {
  messages: { role: 'user' | 'assistant'; content: string }[];
};

export type GenerateImageInput = {
  prompt: string;
  count?: number;
};

export type GeneratedImage = {
  id: string;
  prompt: string;
  url: string;
  createdAt: number;
};

export type AIRun = {
  id: string;
  kind: 'chat' | 'image';
  promptPreview: string;
  tokensIn: number;
  tokensOut: number;
  costUsd: number;
  createdAt: number;
};

export interface AIProvider {
  readonly label: string;
  streamChat(input: StreamChatInput): AsyncIterable<string>;
  generateImages(input: GenerateImageInput): Promise<GeneratedImage[]>;
  countTokens(text: string): number;
  listRuns(): AIRun[];
}

const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=70',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=70',
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=70',
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=70',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=70',
  'https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=800&q=70',
  'https://images.unsplash.com/photo-1488229297570-58520851e868?w=800&q=70',
  'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=800&q=70',
];

const CANNED_REPLIES = [
  `Sure — here's a typed mutation hook:

\`\`\`ts
export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ProjectInput) =>
      api('/projects', { method: 'POST', body: JSON.stringify(input), auth: true }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  });
}
\`\`\`

> This is a **mock** stream. Swap \`MockProvider\` for a real provider in \`lib/ai.ts\` and these become real answers.`,
  `A few ways to think about it:

1. Keep the seam in \`lib/ai.ts\`
2. Swap \`MockProvider\` → your provider
3. Flip \`flags.aiProvider\` in \`config/site.ts\`

Inline code like \`provider.streamChat()\` renders too.`,
  `Quick comparison:

| Tier | AI | Persistence |
| --- | --- | --- |
| Free | mock | in-memory |
| Pro | real | database |

That's a GFM table, rendered out of the box.`,
  `Streaming chunks land word-by-word so the UI shows realistic flow without burning real tokens. Try the **image gen** tab next — same seam, same swap.`,
];

class MockProvider implements AIProvider {
  readonly label = 'mock';
  private readonly runs: AIRun[] = seedRuns();

  async *streamChat(input: StreamChatInput): AsyncIterable<string> {
    const reply = pickReply(input.messages);
    const words = reply.split(' ');
    for (const w of words) {
      await sleep(40 + Math.random() * 60);
      yield w + ' ';
    }
    const lastUser = [...input.messages].reverse().find((m) => m.role === 'user');
    this.runs.unshift({
      id: cryptoRandomId(),
      kind: 'chat',
      promptPreview: (lastUser?.content ?? '').slice(0, 80),
      tokensIn: this.countTokens(input.messages.map((m) => m.content).join('\n')),
      tokensOut: this.countTokens(reply),
      costUsd: 0,
      createdAt: Date.now(),
    });
  }

  async generateImages(input: GenerateImageInput): Promise<GeneratedImage[]> {
    await sleep(700);
    const count = Math.max(1, Math.min(input.count ?? 4, 8));
    const seed = hash(input.prompt);
    const out = Array.from({ length: count }, (_, i) => ({
      id: cryptoRandomId(),
      prompt: input.prompt,
      url: PLACEHOLDER_IMAGES[(seed + i) % PLACEHOLDER_IMAGES.length],
      createdAt: Date.now(),
    }));
    this.runs.unshift({
      id: cryptoRandomId(),
      kind: 'image',
      promptPreview: input.prompt.slice(0, 80),
      tokensIn: this.countTokens(input.prompt),
      tokensOut: 0,
      costUsd: 0,
      createdAt: Date.now(),
    });
    return out;
  }

  countTokens(text: string): number {
    // Rough heuristic: ~4 chars per token. Real provider replaces with tiktoken / Claude tokenizer.
    return Math.max(1, Math.ceil(text.length / 4));
  }

  listRuns(): AIRun[] {
    return [...this.runs];
  }
}

function pickReply(messages: StreamChatInput['messages']): string {
  const last = [...messages].reverse().find((m) => m.role === 'user');
  const seed = hash(last?.content ?? '');
  return CANNED_REPLIES[seed % CANNED_REPLIES.length];
}

function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function cryptoRandomId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function seedRuns(): AIRun[] {
  const now = Date.now();
  return [
    {
      id: 'seed-1',
      kind: 'chat',
      promptPreview: 'What is the AGENTS.md file for?',
      tokensIn: 12,
      tokensOut: 142,
      costUsd: 0.0021,
      createdAt: now - 1000 * 60 * 5,
    },
    {
      id: 'seed-2',
      kind: 'image',
      promptPreview: 'cyberpunk neon cat sipping ramen',
      tokensIn: 8,
      tokensOut: 0,
      costUsd: 0.04,
      createdAt: now - 1000 * 60 * 32,
    },
    {
      id: 'seed-3',
      kind: 'chat',
      promptPreview: 'Draft a cold email for indie founders',
      tokensIn: 18,
      tokensOut: 384,
      costUsd: 0.0058,
      createdAt: now - 1000 * 60 * 60 * 2,
    },
  ];
}

export const provider: AIProvider = new MockProvider();

// ── Conversations (mock, in-memory) ───────────────────────────────────────
export type Conversation = {
  id: string;
  title: string;
  modelId: string;
  messages: ChatMessage[];
  updatedAt: number;
};

export function seedConversations(): Conversation[] {
  const now = Date.now();
  return [
    {
      id: 'c-welcome',
      title: 'Wiring a real provider',
      modelId: 'claude-opus-4.8',
      updatedAt: now - 1000 * 60 * 8,
      messages: [
        { id: 'm1', role: 'user', content: 'How do I make the chat real instead of mock?', createdAt: now - 1000 * 60 * 9 },
        {
          id: 'm2',
          role: 'assistant',
          createdAt: now - 1000 * 60 * 8,
          content:
            'Open `lib/ai.ts` and swap `MockProvider` for a real one, then flip `flags.aiProvider` in `config/site.ts`. Every AI surface in the app calls the same seam, so the whole thing goes live at once.',
        },
      ],
    },
    {
      id: 'c-ideas',
      title: 'Naming the launch',
      modelId: 'gpt-5.4',
      updatedAt: now - 1000 * 60 * 60 * 3,
      messages: [
        { id: 'm3', role: 'user', content: 'Give me 3 punchy names for an AI starter kit.', createdAt: now - 1000 * 60 * 60 * 3 },
      ],
    },
  ];
}
