'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const TESTIMONIALS = [
  { quote: 'I replaced three stock-photo subscriptions with Lumina in a week. The quality is unreal.', name: 'Maya Chen', role: 'Brand designer', img: 47 },
  { quote: 'Our whole campaign moodboard came out of one afternoon of prompting. Wild.', name: 'Devon Park', role: 'Creative director', img: 12 },
  { quote: 'The variations feature alone is worth it. I find the shot I didn’t know I wanted.', name: 'Sofia Almeida', role: 'Indie game artist', img: 44 },
  { quote: 'Lumina cut our asset production in half — the team ships campaigns far faster now.', name: 'Aria Voss', role: 'Marketing lead', img: 31 },
  { quote: 'I prototype whole game environments in minutes. The flow never breaks.', name: 'Theo Marsh', role: 'Art director', img: 15 },
];

export function TestimonialSlider() {
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;
  const go = (d: number) => setI((p) => (p + d + n) % n);

  // auto-advance; pauses are handled by clearing on unmount
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % n), 6000);
    return () => clearInterval(t);
  }, [n]);

  const t = TESTIMONIALS[i];

  return (
    <div className="mx-auto max-w-2xl">
      <Card className="relative overflow-hidden">
        <CardContent className="flex flex-col items-center gap-6 p-8 text-center sm:p-10">
          <Quote className="size-8 text-primary/40" />
          <p key={t.name} className="animate-fade-up text-lg leading-relaxed sm:text-xl">
            “{t.quote}”
          </p>
          <div className="flex items-center gap-3">
            <span className="overflow-hidden rounded-full ring-2 ring-primary/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.pravatar.cc/96?img=${t.img}`}
                alt={t.name}
                width={48}
                height={48}
                className="size-12 object-cover"
              />
            </span>
            <div className="text-left">
              <div className="font-medium">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.role}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ChevronLeft className="size-4" />
        </button>
        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((_, d) => (
            <button
              key={d}
              type="button"
              onClick={() => setI(d)}
              aria-label={`Go to testimonial ${d + 1}`}
              className={`h-2 rounded-full transition-all ${d === i ? 'w-6 bg-primary' : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
