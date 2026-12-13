'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Wand2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { siteConfig } from '@/config/site';

/** Showcase-only AI gen rig — wide, short, tabbed. No real generation; all controls are static UI. */

const PROMPT_SAMPLES = [
  'a neon koi in a rainy neon-lit alley',
  'misty pine forest at golden hour',
  'isometric cozy reading room, soft light',
  'chrome android portrait, macro detail',
];

/** Types example prompts into the empty field so the rig feels alive. */
function useTypedPlaceholder(): string {
  const [text, setText] = useState('');
  useEffect(() => {
    let i = 0;
    let c = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const full = PROMPT_SAMPLES[i];
      if (!deleting) {
        c += 1;
        setText(full.slice(0, c));
        if (c === full.length) {
          deleting = true;
          timer = setTimeout(tick, 1900);
          return;
        }
      } else {
        c -= 1;
        setText(full.slice(0, c));
        if (c === 0) {
          deleting = false;
          i = (i + 1) % PROMPT_SAMPLES.length;
        }
      }
      timer = setTimeout(tick, deleting ? 32 : 58);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, []);
  return text ? `${text}▍` : 'Describe what you want or hit a tag below';
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5 text-left">
      <label className="text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}

function ModelSelect() {
  return (
    <Select>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Enter a model name" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="lumina-xl">Lumina XL</SelectItem>
        <SelectItem value="lumina-fast">Lumina Fast</SelectItem>
        <SelectItem value="lumina-anime">Lumina Anime</SelectItem>
      </SelectContent>
    </Select>
  );
}

function SizeSelect() {
  return (
    <Select>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Enter a size" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="512">512 × 512</SelectItem>
        <SelectItem value="768">768 × 768</SelectItem>
        <SelectItem value="1024">1024 × 1024</SelectItem>
        <SelectItem value="1024x1536">1024 × 1536</SelectItem>
      </SelectContent>
    </Select>
  );
}

const GenerateButton = ({ className = '' }: { className?: string }) => (
  <Button asChild className={`cta-coral ${className}`}>
    <Link href="/sign-up">
      <Wand2 className="size-4" /> Generate
    </Link>
  </Button>
);

function PopularTags({ onPick }: { onPick: (t: string) => void }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
      <span className="text-sm font-medium text-muted-foreground">Popular Tags</span>
      {siteConfig.promptTags.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onPick(t)}
          className="cursor-pointer rounded-md border border-primary/50 px-3 py-1 text-xs text-foreground transition-colors hover:border-primary hover:bg-primary/10"
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export function GenBox() {
  const [prompt, setPrompt] = useState('');
  const typed = useTypedPlaceholder();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Tabs defaultValue="generation">
        <TabsList className="mx-auto mb-5 flex w-fit">
          <TabsTrigger value="basic">Basic</TabsTrigger>
          <TabsTrigger value="generation">Generation</TabsTrigger>
          <TabsTrigger value="variations">Variations</TabsTrigger>
          <TabsTrigger value="upscales">Upscales</TabsTrigger>
        </TabsList>

        {/* BASIC — single wide prompt + inline generate */}
        <TabsContent value="basic">
          <div className="flex items-center gap-2 rounded-xl border bg-card p-2 shadow-card">
            <Input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={typed}
              className="border-0 bg-transparent shadow-none focus-visible:ring-0"
            />
            <GenerateButton className="shrink-0" />
          </div>
          <PopularTags onPick={setPrompt} />
        </TabsContent>

        {/* GENERATION — prompt+negative | model+size, generate full width */}
        <TabsContent value="generation">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Prompt">
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={typed}
              />
            </Field>
            <Field label="Model (Optional)">
              <ModelSelect />
            </Field>
            <Field label="Negative Prompt (Optional)">
              <Input placeholder="Describe what you don't want" />
            </Field>
            <Field label="Size (Optional)">
              <SizeSelect />
            </Field>
          </div>
          <GenerateButton className="mt-4 w-full" />
          <PopularTags onPick={setPrompt} />
        </TabsContent>

        {/* VARIATIONS — image+prompt+negative | model+size+generate */}
        <TabsContent value="variations">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Image">
              <Input type="file" className="cursor-pointer" />
            </Field>
            <Field label="Model (Optional)">
              <ModelSelect />
            </Field>
            <Field label="Prompt">
              <Input placeholder={typed} />
            </Field>
            <Field label="Size (Optional)">
              <SizeSelect />
            </Field>
            <Field label="Negative Prompt (Optional)">
              <Input placeholder="Describe what you don't want" />
            </Field>
            <div className="flex items-end">
              <GenerateButton className="w-full" />
            </div>
          </div>
          <PopularTags onPick={setPrompt} />
        </TabsContent>

        {/* UPSCALES — image+scale | model+generate */}
        <TabsContent value="upscales">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Image">
              <Input type="file" className="cursor-pointer" />
            </Field>
            <Field label="Model (Optional)">
              <ModelSelect />
            </Field>
            <Field label="Scale Factor">
              <Input type="number" placeholder="Enter a scale factor" />
            </Field>
            <div className="flex items-end">
              <GenerateButton className="w-full" />
            </div>
          </div>
          <PopularTags onPick={setPrompt} />
        </TabsContent>
      </Tabs>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Limits per hour: 80 images for all visitors and up to 2 requests from a single visitor.
      </p>
    </div>
  );
}
