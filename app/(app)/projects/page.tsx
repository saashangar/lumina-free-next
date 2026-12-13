'use client';
import { useMemo, useState } from 'react';
import { type ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { ArrowUpDown, CalendarIcon, MoreHorizontal, Pencil, Plus, Trash2, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { DataTable } from '@/components/composed/data-table';
import {
  useCreateProject,
  useDeleteProject,
  useProjects,
  useUpdateProject,
  type Project,
} from '@/hooks/use-projects';
import {
  PROJECT_PRIORITIES,
  PROJECT_STATUSES,
  projectInputSchema,
  type ProjectInput,
} from '@/lib/schemas';

const STATUS_VARIANT: Record<string, 'success' | 'secondary' | 'default' | 'outline'> = {
  active: 'success',
  paused: 'secondary',
  completed: 'default',
  archived: 'outline',
};
const PRIORITY_VARIANT: Record<string, 'destructive' | 'default' | 'secondary'> = {
  high: 'destructive',
  medium: 'default',
  low: 'secondary',
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function ProjectsPage() {
  const projects = useProjects();
  const del = useDeleteProject();
  const [editing, setEditing] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  const openEdit = (p: Project) => {
    setEditing(p);
    setOpen(true);
  };

  const columns = useMemo<ColumnDef<Project>[]>(
    () => [
      {
        accessorKey: 'name',
        header: ({ column }) => (
          <Button variant="ghost" className="-ml-3 h-8" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
            Name <ArrowUpDown className="size-3.5" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="min-w-0">
            <div className="font-medium">{row.original.name}</div>
            {row.original.description && (
              <div className="truncate text-xs text-muted-foreground">{row.original.description}</div>
            )}
          </div>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => (
          <Badge variant={STATUS_VARIANT[row.original.status] ?? 'outline'}>{cap(row.original.status)}</Badge>
        ),
      },
      {
        accessorKey: 'priority',
        header: 'Priority',
        cell: ({ row }) => (
          <Badge variant={PRIORITY_VARIANT[row.original.priority] ?? 'default'} className="capitalize">
            {row.original.priority}
          </Badge>
        ),
      },
      {
        accessorKey: 'tags',
        header: 'Tags',
        cell: ({ row }) => {
          const tags = row.original.tags ?? [];
          if (!tags.length) return <span className="text-muted-foreground">—</span>;
          return (
            <div className="flex flex-wrap gap-1">
              {tags.slice(0, 3).map((t) => (
                <Badge key={t} variant="outline" className="font-normal">
                  {t}
                </Badge>
              ))}
              {tags.length > 3 && <span className="text-xs text-muted-foreground">+{tags.length - 3}</span>}
            </div>
          );
        },
      },
      {
        accessorKey: 'budget',
        header: ({ column }) => (
          <Button variant="ghost" className="-ml-3 h-8" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
            Budget <ArrowUpDown className="size-3.5" />
          </Button>
        ),
        cell: ({ row }) =>
          row.original.budget != null ? (
            <span className="tabular-nums">${row.original.budget.toLocaleString()}</span>
          ) : (
            <span className="text-muted-foreground">—</span>
          ),
      },
      {
        accessorKey: 'dueDate',
        header: 'Due',
        cell: ({ row }) =>
          row.original.dueDate ? (
            <span className="text-muted-foreground">{format(new Date(row.original.dueDate), 'MMM d, yyyy')}</span>
          ) : (
            <span className="text-muted-foreground">—</span>
          ),
      },
      {
        accessorKey: 'updatedAt',
        header: ({ column }) => (
          <Button variant="ghost" className="-ml-3 h-8" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
            Updated <ArrowUpDown className="size-3.5" />
          </Button>
        ),
        cell: ({ row }) => (
          <span className="text-muted-foreground">{new Date(row.original.updatedAt).toLocaleDateString()}</span>
        ),
      },
      {
        id: 'actions',
        enableHiding: false,
        cell: ({ row }) => {
          const p = row.original;
          return (
            <div className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="size-8">
                    <MoreHorizontal className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => openEdit(p)}>
                    <Pencil /> Edit
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => {
                      if (confirm(`Delete “${p.name}”?`)) del.mutate(p.id);
                    }}
                  >
                    <Trash2 /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        },
      },
    ],
    [del]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">Sample CRUD entity scoped to your account.</p>
        </div>
        <Dialog
          open={open}
          onOpenChange={(v) => {
            setOpen(v);
            if (!v) setEditing(null);
          }}
        >
          <DialogTrigger asChild>
            <Button className="cta-coral" onClick={() => setEditing(null)}>
              <Plus className="size-4" />
              New project
            </Button>
          </DialogTrigger>
          <ProjectDialog
            editing={editing}
            onDone={() => {
              setOpen(false);
              setEditing(null);
            }}
          />
        </Dialog>
      </div>

      {projects.isError && <p className="text-sm text-destructive">{(projects.error as Error).message}</p>}

      <DataTable columns={columns} data={projects.data ?? []} searchKey="name" searchPlaceholder="Search projects…" />
    </div>
  );
}

function ProjectDialog({ editing, onDone }: { editing: Project | null; onDone: () => void }) {
  const create = useCreateProject();
  const update = useUpdateProject();
  const isEditing = Boolean(editing);

  const [name, setName] = useState(editing?.name ?? '');
  const [description, setDescription] = useState(editing?.description ?? '');
  const [status, setStatus] = useState<string>(editing?.status ?? 'active');
  const [priority, setPriority] = useState<string>(editing?.priority ?? 'medium');
  const [tags, setTags] = useState<string[]>(editing?.tags ?? []);
  const [tagDraft, setTagDraft] = useState('');
  const [budget, setBudget] = useState(editing?.budget != null ? String(editing.budget) : '');
  const [dueDate, setDueDate] = useState<Date | undefined>(
    editing?.dueDate ? new Date(editing.dueDate) : undefined
  );
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectInput, string>>>({});

  const pending = create.isPending || update.isPending;

  function commitTag() {
    const t = tagDraft.trim().replace(/,$/, '');
    if (t && !tags.includes(t) && tags.length < 8) setTags((p) => [...p, t]);
    setTagDraft('');
  }

  async function submit() {
    const parsed = projectInputSchema.safeParse({
      name: name.trim(),
      description: description.trim(),
      status,
      priority,
      tags,
      budget: budget.trim() ? Number(budget) : null,
      dueDate: dueDate ? dueDate.toISOString() : null,
    });
    if (!parsed.success) {
      const next: Partial<Record<keyof ProjectInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ProjectInput;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const input = parsed.data;
    if (isEditing && editing) await update.mutateAsync({ id: editing.id, ...input });
    else await create.mutateAsync(input);
    onDone();
  }

  return (
    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{isEditing ? 'Edit project' : 'New project'}</DialogTitle>
        <DialogDescription>
          {isEditing ? 'Update the project details.' : 'A demo entity showing the kit’s form controls.'}
        </DialogDescription>
      </DialogHeader>

      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Launch landing page"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PROJECT_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {cap(s)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget">Budget (USD)</Label>
            <Input
              id="budget"
              type="number"
              min={0}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="0"
              aria-invalid={Boolean(errors.budget)}
            />
            {errors.budget && <p className="text-xs text-destructive">{errors.budget}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Priority</Label>
          <RadioGroup value={priority} onValueChange={setPriority} className="grid grid-cols-3 gap-2">
            {PROJECT_PRIORITIES.map((p) => (
              <Label
                key={p}
                htmlFor={`pri-${p}`}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border p-2 text-sm capitalize transition-colors ${
                  priority === p ? 'border-primary bg-primary/5' : 'hover:border-foreground/30'
                }`}
              >
                <RadioGroupItem id={`pri-${p}`} value={p} className="sr-only" />
                {p}
              </Label>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label>Due date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button type="button" variant="outline" className="w-full justify-start font-normal">
                <CalendarIcon className="size-4" />
                {dueDate ? format(dueDate, 'PPP') : <span className="text-muted-foreground">Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={dueDate} onSelect={setDueDate} />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tags">Tags</Label>
          <Input
            id="tags"
            value={tagDraft}
            onChange={(e) => setTagDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                commitTag();
              }
            }}
            onBlur={commitTag}
            placeholder="Type a tag, press Enter"
          />
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {tags.map((t) => (
                <Badge key={t} variant="secondary" className="gap-1 font-normal">
                  {t}
                  <button type="button" onClick={() => setTags((p) => p.filter((x) => x !== t))}>
                    <X className="size-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button type="submit" className="cta-coral" disabled={pending || !name.trim()}>
            {isEditing ? 'Save changes' : 'Create project'}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
