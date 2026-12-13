'use client';
import { useState } from 'react';
import { ImageIcon, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { provider, type GeneratedImage } from '@/lib/ai';

const RATIOS = [
  { id: 'square', label: '1:1', box: 'aspect-square' },
  { id: 'portrait', label: '3:4', box: 'aspect-[3/4]' },
  { id: 'landscape', label: '4:3', box: 'aspect-[4/3]' },
  { id: 'wide', label: '16:9', box: 'aspect-video' },
] as const;

const STYLES = ['Auto', 'Photographic', 'Cinematic', 'Anime', '3D render', 'Watercolor', 'Pixel art'];

const TAGS = ['neon', 'golden hour', 'studio light', 'bokeh', 'isometric', 'minimalist', 'film grain'];

export default function ImageGenPage() {
  const [prompt, setPrompt] = useState('');
  const [negative, setNegative] = useState('');
  const [count, setCount] = useState(4);
  const [ratio, setRatio] = useState<(typeof RATIOS)[number]['id']>('square');
  const [style, setStyle] = useState('Auto');
  const [generating, setGenerating] = useState(false);
  const [images, setImages] = useState<GeneratedImage[]>([]);

  function addTag(t: string) {
    setPrompt((p) => (p.trim() ? `${p.trim()}, ${t}` : t));
  }

  async function generate() {
    if (!prompt.trim() || generating) return;
    setGenerating(true);
    const full = style === 'Auto' ? prompt.trim() : `${prompt.trim()}, ${style.toLowerCase()} style`;
    try {
      const out = await provider.generateImages({ prompt: full, count });
      setImages((prev) => [...out, ...prev]);
      toast.success(`Generated ${count} image${count > 1 ? 's' : ''}`, {
        description: `${style} · ${RATIOS.find((r) => r.id === ratio)?.label}`,
      });
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="grid h-full gap-4 lg:grid-cols-[360px_1fr]">
      <Card className="space-y-5 self-start p-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Image gen</h1>
          <p className="text-sm text-muted-foreground">
            Mock returns Unsplash placeholders. Swap <code className="text-xs">MockProvider</code> for a real image API in{' '}
            <code className="text-xs">lib/ai.ts</code>.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="prompt">Prompt</Label>
          <Textarea
            id="prompt"
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="cyberpunk neon cat sipping ramen at 3am"
          />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {TAGS.map((t) => (
              <button key={t} type="button" onClick={() => addTag(t)}>
                <Badge variant="outline" className="cursor-pointer font-normal hover:border-primary hover:text-primary">
                  + {t}
                </Badge>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="negative">Negative prompt</Label>
          <Textarea
            id="negative"
            rows={2}
            value={negative}
            onChange={(e) => setNegative(e.target.value)}
            placeholder="blurry, extra fingers, watermark"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label>Style</Label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STYLES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Count</Label>
            <Select value={String(count)} onValueChange={(v) => setCount(Number(v))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 4, 6, 8].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n} image{n > 1 ? 's' : ''}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Aspect ratio</Label>
          <div className="grid grid-cols-4 gap-2">
            {RATIOS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRatio(r.id)}
                className={`flex flex-col items-center gap-1.5 rounded-lg border p-2 text-xs transition-colors ${
                  ratio === r.id ? 'border-primary bg-primary/5 text-foreground' : 'text-muted-foreground hover:border-foreground/30'
                }`}
              >
                <span className={`w-5 rounded-sm border border-current ${r.box}`} />
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <Button className="cta-coral w-full" onClick={generate} disabled={generating || !prompt.trim()}>
          <Sparkles className="size-4" />
          {generating ? 'Generating…' : 'Generate'}
        </Button>
      </Card>

      <div>
        {images.length === 0 && (
          <Card className="flex h-64 flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
            <ImageIcon className="size-8" />
            <p>Generated images appear here.</p>
          </Card>
        )}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((img) => (
            <div key={img.id} className="overflow-hidden rounded-lg border bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt={img.prompt} className="aspect-square w-full object-cover" />
              <div className="p-2 text-xs text-muted-foreground line-clamp-2">{img.prompt}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
