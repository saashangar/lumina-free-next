'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { clearTokens, getAccessToken, setTokens } from '@/lib/auth-storage';
import {
  type AuthResult,
  authResultSchema,
  type LoginInput,
  type PublicUser,
  publicUserSchema,
  type RegisterInput,
} from '@/lib/schemas';

export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      if (!getAccessToken()) return null;
      try {
        const raw = await api<unknown>('/auth/me', { auth: true });
        return publicUserSchema.parse(raw);
      } catch {
        return null;
      }
    },
    staleTime: 30_000,
  });
}

export function useRegister() {
  const router = useRouter();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: RegisterInput) => {
      const raw = await api<unknown>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ ...input, name: input.name || undefined }),
      });
      return authResultSchema.parse(raw);
    },
    onSuccess: (data: AuthResult) => {
      setTokens(data.accessToken, data.refreshToken);
      qc.setQueryData(['me'], data.user);
      router.push('/dashboard');
    },
  });
}

export function useLogin() {
  const router = useRouter();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: LoginInput) => {
      const raw = await api<unknown>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      return authResultSchema.parse(raw);
    },
    onSuccess: (data: AuthResult) => {
      setTokens(data.accessToken, data.refreshToken);
      qc.setQueryData(['me'], data.user);
      router.push('/dashboard');
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const qc = useQueryClient();
  return () => {
    clearTokens();
    qc.setQueryData(['me'], null);
    qc.removeQueries();
    router.push('/');
  };
}

export type { PublicUser };
