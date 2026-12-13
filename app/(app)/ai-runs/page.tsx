'use client';
import { useEffect, useState } from 'react';
import { Activity, Bot, Coins, DollarSign, Image as ImageIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { provider, type AIRun } from '@/lib/ai';

export default function AIRunsPage() {
  const [runs, setRuns] = useState<AIRun[]>([]);

  useEffect(() => {
    setRuns(provider.listRuns());
    const t = setInterval(() => setRuns(provider.listRuns()), 2000);
    return () => clearInterval(t);
  }, []);

  const totalTokensIn = runs.reduce((acc, r) => acc + r.tokensIn, 0);
  const totalTokensOut = runs.reduce((acc, r) => acc + r.tokensOut, 0);
  const totalCost = runs.reduce((acc, r) => acc + r.costUsd, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">AI run history</h1>
        <p className="text-sm text-muted-foreground">
          Mock runs from <code className="text-xs">MockProvider</code>. Real provider would persist these to your DB so users can audit usage.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat icon={Activity} label="Total runs" value={runs.length.toLocaleString()} />
        <Stat icon={Coins} label="Tokens (in / out)" value={`${totalTokensIn.toLocaleString()} / ${totalTokensOut.toLocaleString()}`} />
        <Stat icon={DollarSign} label="Cost" value={`$${totalCost.toFixed(4)}`} />
      </div>

      <Card>
        <CardContent className="p-0">
          {runs.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">No runs yet. Hit Chatbot or Image gen to populate.</p>
          ) : (
            <ul className="divide-y">
              {runs.map((r) => (
                <li key={r.id} className="flex items-start gap-3 p-4">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    {r.kind === 'chat' ? <Bot className="size-4" /> : <ImageIcon className="size-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm">{r.promptPreview || '(empty)'}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.tokensIn.toLocaleString()} in · {r.tokensOut.toLocaleString()} out · ${r.costUsd.toFixed(4)} ·{' '}
                      {new Date(r.createdAt).toLocaleString()}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Activity; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="space-y-2 p-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon className="size-4" />
          <span className="text-sm">{label}</span>
        </div>
        <p className="text-3xl font-semibold tabular-nums tracking-tight">{value}</p>
      </CardContent>
    </Card>
  );
}
