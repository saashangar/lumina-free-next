import Link from 'next/link';
import { Check, Rocket } from 'lucide-react';
import { siteConfig } from '@/config/site';

const wm = siteConfig.wordmark;

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark relative min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Brand hook panel */}
        <aside className="relative hidden flex-col justify-between overflow-hidden border-r p-12 lg:flex">
          {/* ambient bay lighting */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 left-[10%] h-[90vh] w-44 rotate-[26deg] opacity-[0.12] blur-2xl [background:linear-gradient(to_bottom,var(--bay-light),transparent_72%)]" />
            <div className="absolute -top-40 right-[8%] h-[80vh] w-40 -rotate-[24deg] opacity-[0.08] blur-2xl [background:linear-gradient(to_bottom,var(--bay-light),transparent_72%)]" />
            <div className="absolute inset-0 [background:radial-gradient(ellipse_70%_50%_at_50%_-10%,transparent,oklch(0_0_0/0.5))]" />
          </div>

          <Link href="/" className="relative flex items-center gap-2 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_20px_-4px_var(--primary)]">
              <Rocket className="size-4" />
            </span>
            {wm.lead}{' '}
            <span className="[color:var(--bay-light)]">{wm.accent}</span>
          </Link>

          <div className="relative max-w-md">
            <h2 className="font-display text-4xl tracking-tight">
              Your next image
              <span className="block [color:var(--bay-light)]">is one sentence away.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Sign in and turn words into art — generate, upscale, and remix in one place.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {siteConfig.authHooks.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-muted-foreground">
                  <Check className="size-4 shrink-0 text-primary" /> {h}
                </li>
              ))}
            </ul>

            {/* sample generations — show the product's output, fills the panel */}
            <div className="mt-10 flex gap-3">
              {['aurora', 'koi', 'lighthouse', 'cosmos'].map((seed, i) => (
                <div
                  key={seed}
                  className={`overflow-hidden rounded-xl border shadow-card ${i % 2 === 1 ? 'mt-5' : ''}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/generations/${seed}.png`}
                    alt="Made with Lumina"
                    loading="lazy"
                    className="h-40 w-28 object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          <p className="relative font-mono text-xs text-muted-foreground">
            {siteConfig.name} · {siteConfig.footerTagline}
          </p>
        </aside>

        {/* Form */}
        <main className="flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <Link
              href="/"
              className="mb-8 flex items-center justify-center gap-2 font-semibold lg:hidden"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Rocket className="size-4" />
              </span>
              {wm.lead}{' '}
            <span className="[color:var(--bay-light)]">{wm.accent}</span>
            </Link>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
