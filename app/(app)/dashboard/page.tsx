'use client';
import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import { ArrowDownRight, ArrowUpRight, CreditCard, FolderKanban, Sparkles, Users } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useMe } from '@/hooks/use-auth';
import { useProjects } from '@/hooks/use-projects';

const usageData = [
  { month: 'Jan', runs: 120 },
  { month: 'Feb', runs: 210 },
  { month: 'Mar', runs: 180 },
  { month: 'Apr', runs: 320 },
  { month: 'May', runs: 290 },
  { month: 'Jun', runs: 410 },
];

const spendData = [
  { day: 'Mon', usd: 4 },
  { day: 'Tue', usd: 7 },
  { day: 'Wed', usd: 5 },
  { day: 'Thu', usd: 9 },
  { day: 'Fri', usd: 12 },
  { day: 'Sat', usd: 6 },
  { day: 'Sun', usd: 3 },
];

type Stat = {
  label: string;
  value: string;
  /** null = no prior-period comparison to show (e.g. a real metric sitting at 0) */
  delta: number | null;
  icon: typeof Users;
};

export default function DashboardPage() {
  const me = useMe();
  const projects = useProjects();

  const projectCount = projects.data?.length ?? 0;

  const stats = useMemo<Stat[]>(
    () => [
      // projects is the one real metric — a growth % on a real zero is nonsense, so drop the delta at 0
      { label: 'Projects', value: String(projectCount), delta: projectCount === 0 ? null : 12.5, icon: FolderKanban },
      { label: 'AI runs (mo)', value: '410', delta: 8.2, icon: Sparkles },
      { label: 'Active seats', value: '1', delta: 0, icon: Users },
      { label: 'Spend (mo)', value: '$46', delta: -3.1, icon: CreditCard },
    ],
    [projectCount]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back{me.data?.name ? `, ${me.data.name}` : ''}.
        </h1>
        <p className="text-sm text-muted-foreground">
          Overview of your workspace activity. Numbers other than the projects count are mock data — swap in real metrics.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          const up = s.delta !== null && s.delta >= 0;
          return (
            <Card key={s.label}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{s.value}</div>
                {s.delta !== null && (
                  <p
                    className={`mt-1 flex items-center gap-1 text-xs ${
                      s.delta === 0 ? 'text-muted-foreground' : up ? 'text-success' : 'text-destructive'
                    }`}
                  >
                    {s.delta !== 0 &&
                      (up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />)}
                    {s.delta === 0 ? 'No change' : `${up ? '+' : ''}${s.delta}% vs last month`}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-base">AI runs</CardTitle>
            <CardDescription>Monthly generation volume (mock).</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={usageData} margin={{ left: -16, right: 8, top: 4 }}>
                <defs>
                  <linearGradient id="fillRuns" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--popover)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    color: 'var(--popover-foreground)',
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="runs"
                  stroke="var(--chart-1)"
                  fill="url(#fillRuns)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-base">Daily spend</CardTitle>
            <CardDescription>This week, USD (mock).</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={spendData} margin={{ left: 0, right: 8, top: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} padding={{ left: 8, right: 8 }} />
                <Tooltip
                  cursor={{ fill: 'var(--muted)' }}
                  contentStyle={{
                    background: 'var(--popover)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    color: 'var(--popover-foreground)',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="usd" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
