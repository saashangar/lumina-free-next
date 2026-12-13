'use client';
import { useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useMe } from '@/hooks/use-auth';

const THEME_OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const;

export default function SettingsPage() {
  const me = useMe();
  const { theme, setTheme } = useTheme();
  const [name, setName] = useState(me.data?.name ?? '');
  const [density, setDensity] = useState('comfortable');
  const [notif, setNotif] = useState({ product: true, billing: true, runs: false, marketing: false });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Demo of the controls the kit ships. Mutations are mocked — wire each section to your own endpoint.
        </p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Profile</CardTitle>
          <CardDescription>Identity attached to your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" readOnly value={me.data?.email ?? ''} />
            <p className="text-xs text-muted-foreground">Email changes go through a verification flow in the real kit.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Display name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </div>
          <Button className="cta-coral" onClick={() => toast.success('Profile saved', { description: 'Mock — no endpoint wired yet.' })}>
            Save profile
          </Button>
        </CardContent>
      </Card>

      {/* Appearance — this one is real */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Appearance</CardTitle>
          <CardDescription>Theme applies live. Density is a mock preference.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label>Theme</Label>
            <RadioGroup
              value={theme}
              onValueChange={setTheme}
              className="grid grid-cols-3 gap-3"
            >
              {THEME_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const selected = theme === opt.value;
                return (
                  <Label
                    key={opt.value}
                    htmlFor={`theme-${opt.value}`}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition-colors ${
                      selected ? 'border-primary bg-primary/5' : 'hover:border-foreground/30'
                    }`}
                  >
                    <RadioGroupItem id={`theme-${opt.value}`} value={opt.value} className="sr-only" />
                    <Icon className="size-4" /> {opt.label}
                  </Label>
                );
              })}
            </RadioGroup>
          </div>
          <div className="space-y-2">
            <Label htmlFor="density">Density</Label>
            <Select value={density} onValueChange={setDensity}>
              <SelectTrigger id="density">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="compact">Compact</SelectItem>
                <SelectItem value="comfortable">Comfortable</SelectItem>
                <SelectItem value="spacious">Spacious</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notifications</CardTitle>
          <CardDescription>Choose what lands in your inbox.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {[
            { key: 'product', label: 'Product updates', hint: 'New features and changelog.' },
            { key: 'billing', label: 'Billing & receipts', hint: 'Payments, invoices, plan changes.' },
            { key: 'runs', label: 'AI run alerts', hint: 'Notify when a long run finishes.' },
            { key: 'marketing', label: 'Marketing', hint: 'Occasional tips and offers.' },
          ].map((row, i, arr) => (
            <div key={row.key}>
              <div className="flex items-center justify-between py-3">
                <div className="space-y-0.5">
                  <Label htmlFor={`n-${row.key}`} className="cursor-pointer">{row.label}</Label>
                  <p className="text-xs text-muted-foreground">{row.hint}</p>
                </div>
                <Switch
                  id={`n-${row.key}`}
                  checked={notif[row.key as keyof typeof notif]}
                  onCheckedChange={(v) => {
                    setNotif((p) => ({ ...p, [row.key]: v }));
                    toast(`${row.label} ${v ? 'on' : 'off'}`);
                  }}
                />
              </div>
              {i < arr.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle className="text-base text-destructive">Danger zone</CardTitle>
          <CardDescription>Irreversible account actions.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-sm font-medium">Delete account</p>
            <p className="text-xs text-muted-foreground">Removes your workspace and all projects.</p>
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">Delete account</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                <AlertDialogDescription>
                  This permanently removes your workspace, projects, and run history. This cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-white hover:bg-destructive/90"
                  onClick={() => toast.error('Account deletion is disabled in the demo')}
                >
                  Delete account
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
