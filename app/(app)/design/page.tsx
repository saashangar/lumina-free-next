'use client';
import { useState } from 'react';
import { Bell, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const COLOR_PAIRS = [
  ['background', 'foreground'],
  ['card', 'card-foreground'],
  ['popover', 'popover-foreground'],
  ['primary', 'primary-foreground'],
  ['secondary', 'secondary-foreground'],
  ['muted', 'muted-foreground'],
  ['accent', 'accent-foreground'],
  ['destructive', 'destructive-foreground'],
  ['success', 'success-foreground'],
  ['sidebar', 'sidebar-foreground'],
] as const;

const LINE_TOKENS = ['border', 'input', 'ring'] as const;
const CHARTS = ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5'] as const;

// literal class strings so Tailwind's scanner emits them (no runtime construction)
const TYPE_SCALE = [
  ['hero', '48px', 'text-hero', 'font-display'],
  ['section', '36px', 'text-section', 'font-display'],
  ['card-title', '32px', 'text-card-title', 'font-display'],
  ['body-lg', '20px', 'text-body-lg', ''],
  ['body', '18px', 'text-body', ''],
  ['body-std', '16px', 'text-body-std', ''],
  ['nav', '15px', 'text-nav', ''],
  ['caption', '14px', 'text-caption', ''],
  ['small', '13px', 'text-small', ''],
  ['micro', '12px', 'text-micro', ''],
  ['tiny', '10px', 'text-tiny', ''],
] as const;

const RADII = [
  ['rounded-sm', 'sm'],
  ['rounded-md', 'md'],
  ['rounded-lg', 'lg'],
  ['rounded-xl', 'xl'],
  ['rounded-full', 'pill'],
] as const;

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{hint}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function DesignPage() {
  const [slider, setSlider] = useState([60]);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Design system</h1>
        <p className="text-sm text-muted-foreground">
          Living proof. Every swatch, size and component below is driven by tokens in{' '}
          <code className="text-xs">app/globals.css</code> + shadcn variants — nothing hardcoded. Toggle the theme to
          watch it all re-resolve.
        </p>
      </div>

      {/* COLORS */}
      <Section title="Color tokens" hint="CSS vars mapped into Tailwind via @theme inline — light + dark.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {COLOR_PAIRS.map(([bg, fg]) => (
            <div
              key={bg}
              className="rounded-lg border p-4"
              style={{ background: `var(--${bg})`, color: `var(--${fg})` }}
            >
              <div className="text-sm font-medium capitalize">{bg.replace('-', ' ')}</div>
              <div className="font-mono text-tiny opacity-70">--{bg}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-4">
          {LINE_TOKENS.map((t) => (
            <div key={t} className="flex items-center gap-2">
              <span className={`size-8 rounded-md border-2 border-${t} bg-transparent`} style={{ borderColor: `var(--${t})` }} />
              <span className="font-mono text-xs text-muted-foreground">--{t}</span>
            </div>
          ))}
          {CHARTS.map((c) => (
            <div key={c} className="flex items-center gap-2">
              <span className="size-8 rounded-md" style={{ background: `var(--${c})` }} />
              <span className="font-mono text-xs text-muted-foreground">--{c}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* TYPOGRAPHY */}
      <Section title="Type scale" hint="Locked hero→tiny scale — named, never arbitrary px.">
        <div className="space-y-3">
          {TYPE_SCALE.map(([name, px, cls, family]) => (
            <div key={name} className="flex items-baseline gap-4 border-b pb-3 last:border-0">
              <code className="w-24 shrink-0 font-mono text-xs text-muted-foreground">{name}</code>
              <span className="w-12 shrink-0 font-mono text-tiny text-muted-foreground">{px}</span>
              <span className={`truncate ${cls} ${family}`}>Turn a sentence into stunning art</span>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border p-3">
            <p className="font-display text-lg">Aa Display</p>
            <p className="font-mono text-tiny text-muted-foreground">--font-serif (Fraunces)</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="text-lg">Aa Sans</p>
            <p className="font-mono text-tiny text-muted-foreground">system sans</p>
          </div>
          <div className="rounded-lg border p-3">
            <p className="font-mono text-lg">Aa Mono</p>
            <p className="font-mono text-tiny text-muted-foreground">font-mono</p>
          </div>
        </div>
      </Section>

      {/* RADIUS */}
      <Section title="Radius" hint="Derived from a single --radius token.">
        <div className="flex flex-wrap gap-6">
          {RADII.map(([cls, label]) => (
            <div key={cls} className="flex flex-col items-center gap-2">
              <div className={`size-16 border-2 border-primary bg-primary/10 ${cls}`} />
              <span className="font-mono text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* EFFECTS */}
      <Section title="Effects & utilities" hint="Brand atmosphere utilities, centralized in globals.css.">
        <div className="flex flex-wrap items-center gap-4">
          <Button className="cta-coral">cta-coral</Button>
          <span className="rim-light font-display text-2xl">rim-light</span>
          <span className="font-display text-2xl font-semibold text-primary">Filled heading</span>
        </div>
      </Section>

      {/* BUTTONS */}
      <Section title="Buttons" hint="Variants × sizes — all from the cva config in components/ui/button.tsx.">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {(['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const).map((v) => (
              <Button key={v} variant={v}>
                {v}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">sm</Button>
            <Button size="default">default</Button>
            <Button size="lg">lg</Button>
            <Button size="icon" aria-label="icon">
              <Sparkles className="size-4" />
            </Button>
            <Button disabled>disabled</Button>
          </div>
        </div>
      </Section>

      {/* BADGES */}
      <Section title="Badges" hint="Including the new tokenized success variant.">
        <div className="flex flex-wrap items-center gap-3">
          {(['default', 'secondary', 'outline', 'destructive', 'success'] as const).map((v) => (
            <Badge key={v} variant={v}>
              {v}
            </Badge>
          ))}
        </div>
      </Section>

      {/* FORM CONTROLS */}
      <Section title="Form controls" hint="Inputs, selects, toggles, slider — the building blocks of every form in the kit.">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="d-input">Input</Label>
            <Input id="d-input" placeholder="Type here…" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="d-select">Select</Label>
            <Select defaultValue="one">
              <SelectTrigger id="d-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="one">Option one</SelectItem>
                <SelectItem value="two">Option two</SelectItem>
                <SelectItem value="three">Option three</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="d-textarea">Textarea</Label>
            <Textarea id="d-textarea" rows={2} placeholder="Longer text…" />
          </div>
          <div className="flex items-center gap-3">
            <Switch id="d-switch" defaultChecked />
            <Label htmlFor="d-switch">Switch</Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="d-check" defaultChecked />
            <Label htmlFor="d-check">Checkbox</Label>
          </div>
          <div className="space-y-2">
            <Label>Radio group</Label>
            <RadioGroup defaultValue="a" className="flex gap-4">
              {['a', 'b', 'c'].map((o) => (
                <Label key={o} htmlFor={`d-r-${o}`} className="flex items-center gap-1.5">
                  <RadioGroupItem id={`d-r-${o}`} value={o} /> {o.toUpperCase()}
                </Label>
              ))}
            </RadioGroup>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Slider</Label>
              <span className="font-mono text-xs text-muted-foreground">{slider[0]}</span>
            </div>
            <Slider value={slider} onValueChange={setSlider} max={100} step={1} />
          </div>
        </div>
      </Section>

      {/* FEEDBACK */}
      <Section title="Feedback" hint="Alerts, tooltips, toasts.">
        <div className="space-y-4">
          <Alert>
            <Bell className="size-4" />
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>Default alert using border + muted tokens.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <Bell className="size-4" />
            <AlertTitle>Something broke</AlertTitle>
            <AlertDescription>Destructive variant pulls the --destructive token.</AlertDescription>
          </Alert>
          <div className="flex flex-wrap gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover for tooltip</Button>
              </TooltipTrigger>
              <TooltipContent>Tokenized popover surface</TooltipContent>
            </Tooltip>
            <Button onClick={() => toast.success('Token-driven toast')}>Fire a toast</Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
