'use client';
import { useRef, useState } from 'react';
import { ArrowUp, Paperclip, Mic, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Composer({
  onSend,
  onStop,
  streaming,
}: {
  onSend: (text: string) => void;
  onStop: () => void;
  streaming: boolean;
}) {
  const [value, setValue] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);

  const grow = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  };

  const submit = () => {
    if (!value.trim() || streaming) return;
    onSend(value);
    setValue('');
    if (ref.current) ref.current.style.height = 'auto';
  };

  return (
    <div className="rounded-2xl border bg-card shadow-sm transition-colors focus-within:border-primary/50">
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          grow();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        rows={1}
        placeholder='Park a prompt…  ( "/" for commands )'
        className="block max-h-[200px] w-full resize-none bg-transparent px-4 pt-3.5 text-sm outline-none placeholder:text-muted-foreground"
      />
      <div className="flex items-center justify-between px-2.5 pb-2.5">
        <div className="flex items-center gap-1 text-muted-foreground">
          <button className="flex size-8 items-center justify-center rounded-lg hover:bg-accent hover:text-foreground" aria-label="Attach">
            <Paperclip className="size-4" />
          </button>
          <button className="flex size-8 items-center justify-center rounded-lg hover:bg-accent hover:text-foreground" aria-label="Voice">
            <Mic className="size-4" />
          </button>
        </div>
        {streaming ? (
          <Button size="icon" variant="secondary" className="size-8 rounded-lg" onClick={onStop} aria-label="Stop">
            <Square className="size-3.5 fill-current" />
          </Button>
        ) : (
          <Button
            size="icon"
            className="cta-coral size-8 rounded-lg"
            onClick={submit}
            disabled={!value.trim()}
            aria-label="Send"
          >
            <ArrowUp className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
