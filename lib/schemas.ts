import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
  name: z.string().max(120).optional().or(z.literal('')),
});
export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const publicUserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().nullable(),
});
export type PublicUser = z.infer<typeof publicUserSchema>;

export const authResultSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  user: publicUserSchema,
});
export type AuthResult = z.infer<typeof authResultSchema>;

export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  status: z.string(),
  priority: z.string(),
  tags: z.array(z.string()),
  budget: z.number().nullable(),
  dueDate: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type Project = z.infer<typeof projectSchema>;

export const PROJECT_STATUSES = ['active', 'paused', 'completed', 'archived'] as const;
export const PROJECT_PRIORITIES = ['low', 'medium', 'high'] as const;

export const projectInputSchema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().max(1000).optional().or(z.literal('')),
  status: z.enum(PROJECT_STATUSES).default('active'),
  priority: z.enum(PROJECT_PRIORITIES).default('medium'),
  tags: z.array(z.string().min(1).max(24)).max(8).default([]),
  budget: z.coerce.number().int().min(0).max(10_000_000).nullable().optional(),
  dueDate: z.string().datetime().nullable().optional().or(z.literal('')),
});
export type ProjectInput = z.infer<typeof projectInputSchema>;
