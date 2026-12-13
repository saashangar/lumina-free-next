'use client';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PROMPT_TEMPLATES, type PromptTemplate } from '@/lib/prompt-templates';

const CATEGORIES: PromptTemplate['category'][] = ['writing', 'code', 'product', 'research'];

export default function PromptTemplatesPage() {
  const [category, setCategory] = useState<PromptTemplate['category'] | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = category === 'all' ? PROMPT_TEMPLATES : PROMPT_TEMPLATES.filter((t) => t.category === category);

  async function copy(t: PromptTemplate) {
    await navigator.clipboard.writeText(t.body);
    setCopiedId(t.id);
    setTimeout(() => setCopiedId((cur) => (cur === t.id ? null : cur)), 1500);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Prompt templates</h1>
        <p className="text-sm text-muted-foreground">Starter prompts you can copy + tweak. Add your own to <code className="text-xs">lib/prompt-templates.ts</code>.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant={category === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setCategory('all')}>
          All
        </Button>
        {CATEGORIES.map((c) => (
          <Button key={c} variant={category === c ? 'default' : 'outline'} size="sm" onClick={() => setCategory(c)}>
            {c}
          </Button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((t) => (
          <Card key={t.id}>
            <CardHeader className="flex flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle className="text-base">{t.title}</CardTitle>
                <CardDescription className="capitalize">{t.category}</CardDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={() => void copy(t)}>
                {copiedId === t.id ? <Check className="size-4" /> : <Copy className="size-4" />}
              </Button>
            </CardHeader>
            <CardContent>
              <pre className="whitespace-pre-wrap rounded-md bg-muted p-3 text-xs text-foreground">{t.body}</pre>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
