'use client';
import { useEffect, useRef } from 'react';
import { Rocket } from 'lucide-react';
import type { Conversation } from '@/lib/ai';
import { ModelSelector } from './model-selector';
import { ChatMessage } from './chat-message';
import { Composer } from './composer';

export function ChatArea({
  active,
  modelId,
  setModel,
  send,
  stop,
  regenerate,
  streaming,
}: {
  active: Conversation | null;
  modelId: string;
  setModel: (id: string) => void;
  send: (text: string) => void;
  stop: () => void;
  regenerate: () => void;
  streaming: boolean;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const messages = active?.messages ?? [];
  const lastAssistantIdx = (() => {
    for (let i = messages.length - 1; i >= 0; i--) if (messages[i].role === 'assistant') return i;
    return -1;
  })();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {/* header */}
      <div className="flex h-12 shrink-0 items-center gap-3 border-b px-4">
        <ModelSelector value={modelId} onChange={setModel} />
        <span className="truncate text-sm text-muted-foreground">{active?.title}</span>
      </div>

      {/* messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <span className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_0_40px_-8px_var(--primary)]">
              <Rocket className="size-7" />
            </span>
            <h2 className="font-display text-2xl tracking-tight">The bay is empty.</h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Pick a model and park a prompt. This is a mock stream — wire a real provider in{' '}
              <code className="text-foreground">lib/ai.ts</code> to make it live.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {['Write a typed React hook', 'Explain the AGENTS.md pattern', 'Draft a launch tweet'].map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
            {messages.map((m, i) => (
              <ChatMessage
                key={m.id}
                message={m}
                isLastAssistant={i === lastAssistantIdx}
                streaming={streaming}
                onRegenerate={regenerate}
              />
            ))}
          </div>
        )}
      </div>

      {/* composer */}
      <div className="shrink-0 px-4 pb-4">
        <div className="mx-auto max-w-3xl">
          <Composer onSend={send} onStop={stop} streaming={streaming} />
          <p className="mt-2 text-center text-micro text-muted-foreground">
            Mock responses · swap <code>lib/ai.ts</code> for a real provider
          </p>
        </div>
      </div>
    </div>
  );
}
