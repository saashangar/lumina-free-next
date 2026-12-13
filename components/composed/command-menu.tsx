'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Bot,
  Boxes,
  CreditCard,
  Folder,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  ListChecks,
  Monitor,
  Moon,
  Palette,
  Search,
  Settings,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';

const routes = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'Projects', icon: Folder },
  { href: '/chat', label: 'Chat', icon: Bot },
  { href: '/image-gen', label: 'Image gen', icon: ImageIcon },
  { href: '/models', label: 'Models', icon: Boxes },
  { href: '/token-counter', label: 'Token counter', icon: Sparkles },
  { href: '/prompt-templates', label: 'Prompt templates', icon: ListChecks },
  { href: '/ai-runs', label: 'AI run history', icon: History },
  { href: '/billing', label: 'Billing', icon: CreditCard },
  { href: '/settings', label: 'Settings', icon: Settings },
  { href: '/design', label: 'Design system', icon: Palette },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="relative h-8 w-40 justify-start gap-2 px-2 text-muted-foreground sm:pr-12"
        onClick={() => setOpen(true)}
      >
        <Search className="size-4" />
        <span className="hidden sm:inline">Search…</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1/2 hidden h-5 -translate-y-1/2 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-tiny font-medium sm:flex">
          ⌘K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigation">
            {routes.map((r) => {
              const Icon = r.icon;
              return (
                <CommandItem
                  key={r.href}
                  value={r.label}
                  onSelect={() => run(() => router.push(r.href))}
                >
                  <Icon />
                  <span>{r.label}</span>
                </CommandItem>
              );
            })}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Theme">
            <CommandItem value="light theme" onSelect={() => run(() => setTheme('light'))}>
              <Sun /> Light
            </CommandItem>
            <CommandItem value="dark theme" onSelect={() => run(() => setTheme('dark'))}>
              <Moon /> Dark
            </CommandItem>
            <CommandItem value="system theme" onSelect={() => run(() => setTheme('system'))}>
              <Monitor /> System
              <CommandShortcut>auto</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
