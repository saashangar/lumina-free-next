'use client';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { toast } from 'sonner';
import { MODELS, PROVIDER_META, DEFAULT_MODEL_ID, type Provider } from '@/lib/models';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';

const KEY_PROVIDERS: Provider[] = ['openai', 'google', 'anthropic'];

export default function ModelsPage() {
  const [defaultModel, setDefaultModel] = useState(DEFAULT_MODEL_ID);
  const [temperature, setTemperature] = useState([0.7]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Models</h1>
        <p className="text-sm text-muted-foreground">
          Mock catalog. Add a provider key to light up real models — wire `lib/ai.ts` to a real provider in the kit.
        </p>
      </div>

      {/* catalog */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Catalog</CardTitle>
          <CardDescription>Pick the default the chat opens with.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1.5">
          {MODELS.filter((m) => !m.needsSetup).map((m) => (
            <div key={m.id} className="flex items-center gap-3 rounded-lg border p-3">
              <span className="size-6 shrink-0 rounded-full" style={{ background: PROVIDER_META[m.provider].color }} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-medium">{m.name}</span>
                  {m.isNew && <span className="font-mono text-tiny font-semibold uppercase text-primary">new</span>}
                </div>
                <p className="text-xs text-muted-foreground">
                  {PROVIDER_META[m.provider].label} · {m.context} ctx
                </p>
              </div>
              {defaultModel === m.id ? (
                <Badge className="cta-coral border-0 gap-1 text-tiny">
                  <Check className="size-3" /> Default
                </Badge>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setDefaultModel(m.id);
                    toast.success(`Default model set to ${m.name}`);
                  }}
                >
                  Set default
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* provider keys */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Provider keys</CardTitle>
          <CardDescription>Bring your own keys. Stored server-side in the real kit — inert in the mock.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {KEY_PROVIDERS.map((p) => (
            <div key={p} className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <span className="size-3 rounded-full" style={{ background: PROVIDER_META[p].color }} />
                  {PROVIDER_META[p].label}
                </Label>
                <Badge variant="outline" className="text-tiny text-muted-foreground">Needs setup</Badge>
              </div>
              <Input placeholder={`${PROVIDER_META[p].label} API key`} type="password" disabled />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* generation defaults */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Generation defaults</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Temperature</Label>
              <span className="font-mono text-sm text-muted-foreground">{temperature[0].toFixed(1)}</span>
            </div>
            <Slider value={temperature} onValueChange={setTemperature} min={0} max={2} step={0.1} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sys">System prompt</Label>
            <Textarea id="sys" rows={3} placeholder="You are a helpful assistant…" />
          </div>
          <Button className="cta-coral" onClick={() => toast.success('Generation defaults saved')}>
            Save defaults
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
