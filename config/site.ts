/**
 * config/site.ts — the one seam.
 *
 * Single source of truth for THIS app's identity: name, wordmark, nav, landing
 * copy, pricing, footer, feature flags. Rebrand the whole product by editing
 * this file — landing, auth pages, dashboard shell, and metadata all read here.
 *
 * This ships as a PLACEHOLDER brand ("Lumina AI"). Replace the strings below
 * with your product. Brand COLORS + fonts live in `app/globals.css` (CSS-var
 * tokens) and the `next/font` import in `app/layout.tsx`.
 */

export const siteConfig = {
  name: 'Lumina AI',
  /** Stack marker shown as a dev-only badge by the sidebar logo. N = single Next app, NN = Nest + Next. */
  stack: 'N',
  /** wordmark renders `lead` in foreground + `accent` in the bay-light color */
  wordmark: { lead: 'Lumina', accent: 'AI' },
  domain: 'lumina.ai',
  githubUrl: 'https://github.com/saashangar/lumina-free-next',
  cloneCommand: 'npx degit saashangar/lumina-free-next my-app',

  meta: {
    title: 'Lumina AI — generate stunning visuals from a prompt',
    description:
      'Lumina turns a sentence into art. Generate, upscale and remix images with state-of-the-art models — no design skills required.',
  },

  nav: [
    { label: 'Features', href: '#features' },
    { label: 'Showcase', href: '#showcase' },
    { label: 'How it works', href: '#how' },
    { label: 'Pricing', href: '#pricing' },
  ],

  hero: {
    eyebrow: 'Now with the latest diffusion models',
    badge: 'Generate · Upscale · Remix',
    headline: ['Turn a sentence', 'into stunning art.'],
    subhead:
      'Lumina turns plain words into striking visuals in seconds. Describe what you see — the model paints it. No prompts to memorize, no design skills required.',
    trustLine: 'Free to start · No credit card · 80 images/hr on the house',
  },

  /** quick-start prompt chips under the hero input */
  promptTags: ['Neon city', 'Watercolor fox', 'Cyberpunk ramen', 'Studio portrait', 'Isometric room'],

  pricing: {
    free: {
      name: 'Starter',
      price: '$0',
      period: '',
      blurb: 'Everything you need to play.',
      ctaLabel: 'Start free',
      features: [
        '80 generations / hour',
        'Standard resolution',
        'Core model library',
        'Personal gallery',
        'Community support',
      ],
    },
    pro: {
      name: 'Pro',
      price: '$19',
      period: '/mo',
      badge: 'Most popular',
      blurb: 'For creators who ship daily.',
      ctaLabel: 'Join the waitlist',
      ctaHref: '/sign-up',
      features: [
        'Everything in Starter, plus:',
        'Unlimited generations',
        '4K upscaling + variations',
        'All premium models',
        'Commercial license',
        'Priority queue + support',
      ],
    },
  },

  /** auth split-panel value bullets */
  authHooks: [
    'Describe it — the model paints it',
    'Generate, upscale & remix in one place',
    'Free to start · no credit card',
  ],

  footerTagline: 'AI image generation, end to end',

  /**
   * Demo-bridge ribbon — thin top bar that bridges a convinced visitor back to
   * the hub LP (where the agent-native wedge is actually sold). This sub-product
   * LP only proves the demo output is real; it does NOT repeat the wedge.
   * Destination URL comes from NEXT_PUBLIC_MOTHERBASE (local hub vs saashangar.com).
   */
  demoBridge: {
    lead: 'This is a live demo of the SaasHangar AI starter',
    cta: 'Clone the repo',
  },

  flags: {
    /** swap to 'anthropic' after wiring lib/ai.ts to a real provider */
    aiProvider: 'mock' as 'mock' | 'anthropic',
    showLiveDemo: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
