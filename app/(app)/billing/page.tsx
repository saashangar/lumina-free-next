'use client';
import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { siteConfig } from '@/config/site';

// Mock billing — the free tier has no real billing spine. Buttons are showcase-only
// (no checkout, no endpoints, no persistence). Wire real billing on the paid product.
export default function BillingPage() {
  const [pro, setPro] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Billing</h1>
          <p className="text-sm text-muted-foreground">Your plan and what each tier unlocks.</p>
        </div>
        <Badge variant={pro ? 'success' : 'outline'} className="text-sm">
          {pro ? 'Pro' : 'Free'}
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <CardDescription>What you have today.</CardDescription>
            <div className="pt-2">
              <span className="text-3xl font-semibold">$0</span>
              <span className="text-sm text-muted-foreground"> forever</span>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <Feat>Text-to-image, variations &amp; upscales</Feat>
              <Feat>80 generations an hour</Feat>
              <Feat>Standard resolution</Feat>
              <Feat>Personal gallery</Feat>
            </ul>
          </CardContent>
        </Card>

        <Card className={pro ? 'border-primary' : ''}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Pro
              {pro && <Badge variant="success">Current</Badge>}
            </CardTitle>
            <CardDescription>More throughput, higher resolution, priority queue.</CardDescription>
            <div className="pt-2">
              <span className="text-3xl font-semibold">{siteConfig.pricing.pro.price}</span>
              <span className="text-sm text-muted-foreground">{siteConfig.pricing.pro.period}</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <Feat>Everything in Free</Feat>
              <Feat>Unlimited generations</Feat>
              <Feat>4K upscaling</Feat>
              <Feat>Priority generation queue</Feat>
              <Feat>Commercial license</Feat>
            </ul>
            {pro ? (
              <Button variant="outline" className="w-full" onClick={() => setPro(false)}>
                Cancel Pro
              </Button>
            ) : (
              <Button className="cta-coral w-full" onClick={() => setPro(true)}>
                <Sparkles className="size-4" /> Upgrade to Pro
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Feat({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <Check className="mt-0.5 size-4 text-success" />
      <span>{children}</span>
    </li>
  );
}
