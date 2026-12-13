'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Plus, Settings2 } from 'lucide-react';
import { MODELS, PROVIDER_META, getModel, type ModelInfo } from '@/lib/models';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

function Dot({ model }: { model: ModelInfo }) {
  return (
    <span
      className="size-5 shrink-0 rounded-full"
      style={{ background: PROVIDER_META[model.provider].color }}
      aria-hidden
    />
  );
}

export function ModelSelector({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const current = getModel(value);
  const newModels = MODELS.filter((m) => m.isNew);
  const rest = MODELS.filter((m) => !m.isNew);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="secondary" size="sm" className={cn('h-8 gap-2 font-mono', className)}>
          <Dot model={current} />
          {current.name}
          <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80 p-1.5">
        {newModels.length > 0 && (
          <>
            <p className="px-2 py-1.5 font-mono text-tiny uppercase tracking-wider text-muted-foreground">
              New models
            </p>
            {newModels.map((m) => (
              <Row key={m.id} model={m} active={m.id === value} onPick={() => { onChange(m.id); setOpen(false); }} />
            ))}
            <div className="my-1.5 h-px bg-border" />
          </>
        )}
        {rest.map((m) => (
          <Row key={m.id} model={m} active={m.id === value} onPick={() => { onChange(m.id); setOpen(false); }} />
        ))}
        <div className="my-1.5 h-px bg-border" />
        <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground" asChild>
          <Link href="/models" onClick={() => setOpen(false)}>
            <Settings2 className="size-4" /> Manage models
          </Link>
        </Button>
      </PopoverContent>
    </Popover>
  );
}

function Row({ model, active, onPick }: { model: ModelInfo; active: boolean; onPick: () => void }) {
  return (
    <button
      onClick={onPick}
      className={cn(
        'flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent',
        active && 'bg-accent'
      )}
    >
      <Dot model={model} />
      <div className="min-w-0 flex-1 leading-tight">
        <div className="flex items-center gap-1.5 leading-tight">
          <span className="truncate font-medium leading-tight">{model.name}</span>
          {model.isNew && (
            <span className="font-mono text-tiny font-semibold uppercase leading-none text-primary">new</span>
          )}
        </div>
        {model.needsSetup && (
          <p className="mt-0.5 truncate text-xs leading-tight text-muted-foreground">{model.context}</p>
        )}
      </div>
      {model.needsSetup ? (
        <Badge variant="outline" className="text-tiny text-muted-foreground">Need setup</Badge>
      ) : (
        <>
          <span className="font-mono text-tiny text-muted-foreground">{model.context}</span>
          <span className="flex size-5 items-center justify-center rounded-md border text-muted-foreground">
            <Plus className="size-3" />
          </span>
        </>
      )}
    </button>
  );
}
