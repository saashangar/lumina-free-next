'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bot,
  Boxes,
  ChevronsUpDown,
  CreditCard,
  Folder,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Palette,
  Settings,
  Sparkles,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/composed/theme-toggle';
import { CommandMenu } from '@/components/composed/command-menu';
import { useLogout, useMe } from '@/hooks/use-auth';
import { isPro, usePlan } from '@/hooks/use-plan';
import { siteConfig } from '@/config/site';

type NavItem = { href: string; label: string; icon: typeof LayoutDashboard };
const nav: { section: string; items: NavItem[] }[] = [
  {
    section: 'Workspace',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/projects', label: 'Projects', icon: Folder },
    ],
  },
  {
    section: 'AI playground',
    items: [
      { href: '/chat', label: 'Chat', icon: Bot },
      { href: '/image-gen', label: 'Image gen', icon: ImageIcon },
      { href: '/models', label: 'Models', icon: Boxes },
      { href: '/token-counter', label: 'Token counter', icon: Sparkles },
      { href: '/prompt-templates', label: 'Prompt templates', icon: ListChecks },
      { href: '/ai-runs', label: 'AI run history', icon: History },
    ],
  },
  {
    section: 'Account',
    items: [
      { href: '/billing', label: 'Billing', icon: CreditCard },
      { href: '/settings', label: 'Settings', icon: Settings },
    ],
  },
  {
    section: 'Developer',
    items: [{ href: '/design', label: 'Design system', icon: Palette }],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const me = useMe();
  const plan = usePlan();
  const logout = useLogout();
  const initials = (me.data?.name || me.data?.email || '?').slice(0, 2).toUpperCase();
  const pro = isPro(plan.data?.plan ?? 'free');

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild>
                <Link href="/dashboard">
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Sparkles className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="flex items-center gap-1.5">
                      <span className="truncate font-semibold">{siteConfig.name}</span>
                    </span>
                    <span className="truncate text-xs text-muted-foreground">starter kit</span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          {nav.map((group) => (
            <SidebarGroup key={group.section}>
              <SidebarGroupLabel>{group.section}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild isActive={active} tooltip={item.label}>
                        <Link href={item.href}>
                          <Icon />
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  >
                    <Avatar className="size-8 rounded-lg">
                      <AvatarFallback className="rounded-lg">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium">{me.data?.name || 'Signed in'}</span>
                      <span className="truncate text-xs text-muted-foreground">{me.data?.email}</span>
                    </div>
                    <ChevronsUpDown className="ml-auto size-4" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="right" align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{me.data?.name || 'Signed in'}</p>
                      <p className="text-xs text-muted-foreground">{me.data?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/settings">
                      <Settings /> Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/billing">
                      <CreditCard /> Billing
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => logout()}>
                    <LogOut /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <span className="text-sm font-medium">{breadcrumb(pathname)}</span>
          <Badge variant={pro ? 'success' : 'outline'} className="text-tiny">
            {pro ? 'Pro' : 'Free'}
          </Badge>
          <div className="ml-auto flex items-center gap-2">
            <CommandMenu />
            <Separator orientation="vertical" className="h-4" />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

const NAV_LABELS = Object.fromEntries(
  nav.flatMap((g) => g.items).map((i) => [i.href.replace('/', ''), i.label])
);

function breadcrumb(pathname: string): string {
  const seg = pathname.split('/').filter(Boolean)[0];
  if (!seg) return 'Home';
  return NAV_LABELS[seg] ?? seg.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
}
