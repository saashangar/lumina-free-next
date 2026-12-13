'use client';
import Link from 'next/link';
import {
  ArrowRight,
  Boxes,
  Eraser,
  Image as ImageIcon,
  Layers,
  Sparkles,
  Star,
  Wand2,
  Zap,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Reveal } from '@/components/composed/reveal';
import { GenBox } from '@/components/composed/gen-box';
import { DemoRibbon } from '@/components/composed/demo-ribbon';
import { TestimonialSlider } from '@/components/composed/testimonial-slider';
import { ThemeToggle } from '@/components/composed/theme-toggle';
import { siteConfig } from '@/config/site';

const FEATURES = [
  { icon: Wand2, title: 'Text to image', body: 'Describe any scene in plain words. The model renders it in seconds — no prompt engineering required.' },
  { icon: Layers, title: 'Variations', body: 'Love one result? Spin off a dozen variations to explore the space around your favorite.' },
  { icon: Zap, title: '4K upscaling', body: 'Take any generation to print resolution with detail-preserving upscaling.' },
  { icon: Eraser, title: 'Smart edits', body: 'Inpaint, outpaint and remove objects with a brush. Edit like you mean it.' },
];

const STEPS = [
  { n: '01', title: 'Describe it', body: 'Type what you imagine — a phrase is enough.' },
  { n: '02', title: 'Generate', body: 'Pick a style and count. The bay fills with options.' },
  { n: '03', title: 'Refine & export', body: 'Upscale, vary, or download. Ship it anywhere.' },
];



// marquee gallery — varied sizes for a masonry feel; mock picsum seeds stand in for generations
const GALLERY = [
  { seed: 'aurora', w: 240, h: 300, prompt: 'aurora over a glass city at dusk' },
  { seed: 'koi', w: 280, h: 220, prompt: 'neon koi in a rainy neon-lit alley' },
  { seed: 'neon-city', w: 220, h: 300, prompt: 'cyberpunk skyline, volumetric fog' },
  { seed: 'ramen', w: 260, h: 260, prompt: 'steaming ramen bowl, cinematic light' },
  { seed: 'lighthouse', w: 220, h: 320, prompt: 'a lighthouse on a rocky cliff at golden hour' },
  { seed: 'isometric', w: 300, h: 220, prompt: 'isometric cozy reading room' },
  { seed: 'forest', w: 240, h: 280, prompt: 'misty pine forest at golden hour' },
  { seed: 'cyber', w: 270, h: 240, prompt: 'chrome android, macro detail' },
  { seed: 'watercolor', w: 230, h: 300, prompt: 'watercolor fox among autumn leaves' },
  { seed: 'cosmos', w: 290, h: 230, prompt: 'spiral galaxy, deep-space palette' },
];
// row two: its own distinct set of generations
const GALLERY_B = [
  { seed: 'b-mountain', w: 290, h: 230, prompt: 'mountain peak above a sea of clouds at sunrise' },
  { seed: 'b-jellyfish', w: 230, h: 300, prompt: 'bioluminescent jellyfish in the deep' },
  { seed: 'b-market', w: 280, h: 230, prompt: 'a futuristic night market in the rain' },
  { seed: 'b-desert', w: 300, h: 220, prompt: 'desert dunes under the milky way' },
  { seed: 'b-robot', w: 240, h: 280, prompt: 'a friendly robot in a sunlit workshop' },
  { seed: 'b-flowers', w: 260, h: 240, prompt: 'dewy wildflowers at dawn, macro' },
  { seed: 'b-castle', w: 240, h: 300, prompt: 'a fantasy castle on a floating island' },
  { seed: 'b-street', w: 220, h: 300, prompt: 'a rainy cobblestone street at night' },
  { seed: 'temple', w: 230, h: 290, prompt: 'an ancient temple at dawn, cherry blossoms' },
  { seed: 'b-coral', w: 290, h: 230, prompt: 'a vibrant coral reef, sun rays through water' },
];

type Gen = (typeof GALLERY)[number];
function GenTile({ g }: { g: Gen }) {
  return (
    <div
      className="group/tile relative shrink-0 overflow-hidden rounded-xl border bg-muted shadow-card"
      style={{ width: g.w, height: g.h }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/generations/${g.seed}.png`}
        alt={g.prompt}
        loading="lazy"
        className="size-full object-cover transition-transform duration-500 group-hover/tile:scale-110"
      />
      {/* prompt caption — the sentence that made it (reveals on hover) */}
      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 to-transparent p-3 transition-transform duration-300 group-hover/tile:translate-y-0">
        <p className="font-mono text-[11px] leading-snug text-white/90">&ldquo;{g.prompt}&rdquo;</p>
      </div>
    </div>
  );
}

function Wordmark() {
  return (
    <span className="font-display text-lg font-semibold tracking-tight">
      {siteConfig.wordmark.lead}{' '}
      <span style={{ color: 'var(--bay-light)' }}>{siteConfig.wordmark.accent}</span>
    </span>
  );
}

export default function LandingPage() {

  return (
    <div className="min-h-svh bg-background text-foreground">
      {/* DEMO BRIDGE — scrolls away under the sticky nav; bridges back to the hub LP */}
      <DemoRibbon />

      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <Wordmark />
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {siteConfig.nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="cta-coral">
              <Link href="/sign-up">{siteConfig.pricing.free.ctaLabel}</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="animate-hero-pulse pointer-events-none absolute inset-0 -z-10 opacity-60 [background:radial-gradient(60%_50%_at_50%_0%,color-mix(in_oklch,var(--primary)_22%,transparent),transparent)]" />
        {/* drifting secondary orb for life behind the rig */}
        <div className="animate-hero-drift pointer-events-none absolute -z-10 left-1/2 top-10 h-[40vh] w-[55vw] -translate-x-1/2 rounded-full blur-3xl [background:radial-gradient(circle,color-mix(in_oklch,var(--bay-light)_18%,transparent),transparent_70%)]" />
        <div className="mx-auto max-w-4xl px-6 pb-16 pt-16 text-center sm:pt-20">
          <Reveal>
            <Badge variant="outline" className="mb-5 gap-1.5">
              <Sparkles className="size-3 text-primary" />
              {siteConfig.hero.eyebrow}
            </Badge>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="font-display text-section font-semibold capitalize leading-[1.05] sm:text-hero">
              {siteConfig.hero.headline[0]}
              <br />
              <span className="text-primary">{siteConfig.hero.headline[1]}</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{siteConfig.hero.subhead}</p>
          </Reveal>

          {/* AI gen rig — wide, tabbed showcase (Basic/Generation/Variations/Upscales) */}
          <Reveal delay={180} className="mt-10">
            <GenBox />
          </Reveal>
          <Reveal delay={260}>
            <p className="mt-6 font-mono text-tiny uppercase tracking-wider text-muted-foreground">{siteConfig.hero.trustLine}</p>
          </Reveal>
        </div>
      </section>

      {/* SHOWCASE */}
      <section id="showcase" className="overflow-hidden py-16">
        <Reveal className="mb-20 px-6 text-center">
          <h2 className="font-display text-card-title font-semibold capitalize whitespace-nowrap">Made with {siteConfig.name}</h2>
          <p className="mt-4 text-muted-foreground">Every frame below started as a single sentence.</p>
        </Reveal>
        <div className="relative space-y-4">
          {/* edge fades into the page */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 [background:linear-gradient(to_right,var(--background),transparent)]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 [background:linear-gradient(to_left,var(--background),transparent)]" />
          {/* row one — slides left; tracks duplicated for a seamless loop */}
          <div className="flex w-max animate-marquee items-center gap-4 px-2">
            {[...GALLERY, ...GALLERY].map((g, i) => (
              <GenTile key={`a${i}`} g={g} />
            ))}
          </div>
          {/* row two — slides right, slower, for depth */}
          <div className="animate-marquee-rev flex w-max items-center gap-4 px-2">
            {[...GALLERY_B, ...GALLERY_B].map((g, i) => (
              <GenTile key={`b${i}`} g={g} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-y bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal className="mb-20 max-w-2xl">
            <Badge variant="outline" className="mb-3">Features</Badge>
            <h2 className="font-display text-card-title font-semibold capitalize whitespace-nowrap">Everything from prompt to print</h2>
            <p className="mt-4 text-muted-foreground">One canvas for generating, refining and shipping. No tab-hopping.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_40px_-12px_var(--primary)]">
                  <CardContent className="space-y-3 p-5">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                      <f.icon className="size-5" />
                    </span>
                    <h3 className="font-medium">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.body}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="mb-20 text-center">
          <h2 className="font-display text-card-title font-semibold capitalize whitespace-nowrap">Three steps to a finished image</h2>
          <p className="mt-4 text-muted-foreground">From a blank box to a polished frame — no setup, no learning curve.</p>
        </Reveal>
        <div className="relative grid gap-8 sm:grid-cols-3">
          {/* connector line threading the step nodes (sm+) */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent sm:block"
          />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="relative space-y-3 text-center sm:text-left">
                <span className="relative z-10 flex size-14 items-center justify-center rounded-full border border-primary/40 bg-background font-display text-2xl font-semibold text-primary shadow-[0_0_30px_-10px_var(--primary)] mx-auto sm:mx-0">
                  {s.n}
                </span>
                <h3 className="text-lg font-medium">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-y bg-muted/30">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <Reveal className="mb-20 text-center">
            <h2 className="font-display text-card-title font-semibold capitalize whitespace-nowrap">Simple pricing</h2>
            <p className="mt-4 text-muted-foreground">Start free. Upgrade when you outgrow it.</p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {[siteConfig.pricing.free, siteConfig.pricing.pro].map((tier, idx) => {
              const isPro = idx === 1;
              return (
                <Reveal key={tier.name} delay={idx * 100}>
                  <Card className={isPro ? 'relative border-primary shadow-card' : 'h-full'}>
                    {'badge' in tier && tier.badge && (
                      <Badge className="cta-coral absolute -top-3 left-6 border-0">{tier.badge}</Badge>
                    )}
                    <CardContent className="space-y-5 p-6">
                      <div>
                        <h3 className="text-lg font-semibold">{tier.name}</h3>
                        <p className="text-sm text-muted-foreground">{tier.blurb}</p>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-section font-semibold">{tier.price}</span>
                        <span className="text-sm text-muted-foreground">{tier.period}</span>
                      </div>
                      <ul className="space-y-2 text-sm">
                        {tier.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <ArrowRight className="mt-0.5 size-3.5 shrink-0 text-primary" />
                            <span className="text-muted-foreground">{f}</span>
                          </li>
                        ))}
                      </ul>
                      <Button asChild className={isPro ? 'cta-coral w-full' : 'w-full'} variant={isPro ? 'default' : 'outline'}>
                        <Link href={'ctaHref' in tier ? tier.ctaHref : '/sign-up'}>{tier.ctaLabel}</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative overflow-hidden py-20">
        {/* mood lighting */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-70 [background:radial-gradient(50%_60%_at_50%_35%,color-mix(in_oklch,var(--primary)_15%,transparent),transparent)]" />
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="mb-20 text-center">
            <h2 className="font-display text-card-title font-semibold capitalize whitespace-nowrap">Loved by people who make things</h2>
            <p className="mt-4 text-muted-foreground">Designers, marketers and game artists shipping faster with Lumina.</p>
          </Reveal>
          <Reveal>
            <TestimonialSlider />
          </Reveal>

          {/* trust strip */}
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span><strong className="text-foreground">12,000+</strong> creators</span>
            <span className="hidden text-border sm:inline">•</span>
            <span><strong className="text-foreground">4.2M</strong> images generated</span>
            <span className="hidden text-border sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="size-3.5 fill-primary text-primary" />
              <strong className="text-foreground">4.9</strong> / 5 average
            </span>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <div className="cta-coral relative overflow-hidden rounded-2xl px-8 py-14 text-center text-primary-foreground shadow-[0_40px_90px_-40px_var(--primary)]">
              {/* depth: top light bloom + faint grid texture */}
              <div className="pointer-events-none absolute inset-0 [background:radial-gradient(70%_90%_at_50%_-10%,rgba(255,255,255,0.22),transparent_70%)]" />
              <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:32px_32px]" />
              <div className="relative">
              <Boxes className="mx-auto mb-4 size-8 opacity-80" />
              <h2 className="font-display text-card-title font-semibold capitalize whitespace-nowrap">Your first image is one sentence away</h2>
              <p className="mx-auto mt-2 max-w-md opacity-90">Start free — 80 generations an hour, no card required.</p>
              <Button asChild size="lg" variant="secondary" className="mt-6">
                <Link href="/sign-up">
                  {siteConfig.pricing.free.ctaLabel} <ArrowRight className="size-4" />
                </Link>
              </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <ImageIcon className="size-3.5" />
            </span>
            <Wordmark />
          </div>
          <p className="font-mono text-tiny uppercase tracking-wider text-muted-foreground">
            {siteConfig.name} · {siteConfig.footerTagline}
          </p>
        </div>
      </footer>
    </div>
  );
}
