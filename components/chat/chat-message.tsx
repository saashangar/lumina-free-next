'use client';
import { useState } from 'react';
import { Check, Copy, RefreshCw, Rocket, User } from 'lucide-react';
import type { ChatMessage as Msg } from '@/lib/ai';
import { Markdown } from './markdown';
import { cn } from '@/lib/utils';

export function ChatMessage({
  message,
  isLastAssistant,
  streaming,
  onRegenerate,
}: {
  message: Msg;
  isLastAssistant: boolean;
  streaming: boolean;
  onRegenerate: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* noop */
    }
  };

  return (
    <div className="group flex gap-4">
      <span
        className={cn(
          'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg',
          isUser ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground'
        )}
      >
        {isUser ? <User className="size-4" /> : <Rocket className="size-4" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="mb-1 font-mono text-tiny uppercase tracking-wider text-muted-foreground">
          {isUser ? 'You' : 'Assistant'}
        </p>
        {isUser ? (
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
        ) : message.content ? (
          <Markdown>{message.content}</Markdown>
        ) : (
          <span className="inline-block size-2 animate-pulse rounded-full bg-primary" />
        )}

        {!isUser && message.content && (
          <div
            className={cn(
              'mt-2 flex items-center gap-1 transition-opacity',
              streaming && isLastAssistant ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'
            )}
          >
            <button
              onClick={copy}
              className="flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {copied ? <Check className="size-3.5 text-primary" /> : <Copy className="size-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            {isLastAssistant && (
              <button
                onClick={onRegenerate}
                className="flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <RefreshCw className="size-3.5" /> Regenerate
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
