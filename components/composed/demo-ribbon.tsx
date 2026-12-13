import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

/**
 * Demo-bridge ribbon — thin, unobtrusive bar above the nav. Its only job is to
 * tell a convinced visitor "this output is real, the kit that made it lives here"
 * and bridge them back to the hub LP. The agent-native wedge is NOT repeated here;
 * the hub sells that end-to-end. Scrolls away under the sticky header, so it never
 * fights the hero.
 *
 * Destination = NEXT_PUBLIC_MOTHERBASE (local hub dev url / saashangar.com in prod).
 *
 * GATED — this is OUR hosted-demo chrome, not the buyer's. It has no business in
 * a downloaded copy that gets rebranded, so it renders only when
 * NEXT_PUBLIC_SHOW_DEMO_RIBBON is explicitly "true". Unset (a fresh clone, a
 * buyer's env) means off — never fall back to on. Only our hosted demo
 * deployment sets the flag.
 */
export function DemoRibbon() {
  if (process.env.NEXT_PUBLIC_SHOW_DEMO_RIBBON !== 'true') return null;

  const href = process.env.NEXT_PUBLIC_MOTHERBASE;
  if (!href) throw new Error('NEXT_PUBLIC_MOTHERBASE must be set when NEXT_PUBLIC_SHOW_DEMO_RIBBON=true');
  const { lead, cta } = siteConfig.demoBridge;

  return (
    <a
      href={href}
      className="group flex items-center justify-center gap-1.5 border-b border-border/60 bg-muted/40 px-4 py-2 text-center text-xs text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
    >
      <span>{lead}</span>
      <span className="inline-flex items-center gap-1 font-medium text-primary">
        {cta}
        <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
