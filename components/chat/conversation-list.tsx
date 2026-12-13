'use client';
import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import type { Conversation } from '@/lib/ai';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export function ConversationList({
  conversations,
  activeId,
  onSelect,
  onNew,
}: {
  conversations: Conversation[];
  activeId: string;
  onSelect: (id: string) => void;
  onNew: () => void;
}) {
  const [q, setQ] = useState('');
  const filtered = conversations.filter((c) => c.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r bg-sidebar/40">
      <div className="space-y-2 p-3">
        <Button className="cta-coral w-full justify-start gap-2" size="sm" onClick={onNew}>
          <Plus className="size-4" /> New chat
        </Button>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search chats…"
            className="h-8 pl-8 text-sm"
          />
        </div>
      </div>
      <div className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-3">
        {filtered.length === 0 && (
          <p className="px-2 py-6 text-center text-xs text-muted-foreground">No chats found.</p>
        )}
        {filtered.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={cn(
              'block w-full truncate rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-accent',
              c.id === activeId ? 'bg-accent font-medium' : 'text-muted-foreground'
            )}
          >
            {c.title}
          </button>
        ))}
      </div>
    </aside>
  );
}
