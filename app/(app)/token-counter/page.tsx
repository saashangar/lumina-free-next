'use client';
import { useState } from 'react';
import { Hash, Type, WholeWord } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { provider } from '@/lib/ai';

export default function TokenCounterPage() {
  const [text, setText] = useState('');
  // empty input is zero tokens — the mock heuristic rounds up to 1, which reads as a bug
  const tokens = text ? provider.countTokens(text) : 0;
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Token counter</h1>
        <p className="text-sm text-muted-foreground">
          Real counting via the provider seam. Mock uses a rough 4-chars-per-token heuristic — swap for tiktoken or your model&apos;s tokenizer.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <Card>
          <CardContent className="p-4">
            <Textarea
              rows={16}
              placeholder="Paste any text — model prompts, blog drafts, anything."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </CardContent>
        </Card>

        <div className="space-y-3">
          <Stat icon={Hash} label="Tokens" value={tokens} />
          <Stat icon={Type} label="Characters" value={chars} />
          <Stat icon={WholeWord} label="Words" value={words} />
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-muted-foreground">
              <p>Most Anthropic models bill per input token + per output token.</p>
              <p>System prompts count too — include them in your tally for budgeting.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Hash; label: string; value: number }) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-4">
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon className="size-4 text-primary" />
          {label}
        </span>
        <span className="text-2xl font-semibold tabular-nums">{value.toLocaleString()}</span>
      </CardContent>
    </Card>
  );
}
