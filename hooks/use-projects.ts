'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';
import { api } from '@/lib/api';
import { type Project, projectSchema, type ProjectInput } from '@/lib/schemas';

const projectsListSchema = z.array(projectSchema);

export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => projectsListSchema.parse(await api<unknown>('/projects', { auth: true })),
  });
}

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProjectInput) =>
      projectSchema.parse(
        await api<unknown>('/projects', {
          method: 'POST',
          auth: true,
          body: JSON.stringify({ ...input, description: input.description || undefined }),
        })
      ),
    onSuccess: (p) => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      toast.success(`Project “${p.name}” created`);
    },
    onError: (e) => toast.error((e as Error).message || 'Could not create project'),
  });
}

export function useUpdateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...input }: { id: string } & ProjectInput) =>
      projectSchema.parse(
        await api<unknown>(`/projects/${id}`, {
          method: 'PATCH',
          auth: true,
          body: JSON.stringify({ ...input, description: input.description || undefined }),
        })
      ),
    onSuccess: (p) => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      toast.success(`Project “${p.name}” updated`);
    },
    onError: (e) => toast.error((e as Error).message || 'Could not update project'),
  });
}

export function useDeleteProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => api<void>(`/projects/${id}`, { method: 'DELETE', auth: true }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project deleted');
    },
    onError: (e) => toast.error((e as Error).message || 'Could not delete project'),
  });
}

export type { Project };
