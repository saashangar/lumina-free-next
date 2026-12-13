import 'dotenv/config';

// e2e specs run against a LIVE app. Boot it first: `pnpm dev` (from the repo root or
// fullstack/). This tier has no separate API service — the routes live in app/api, so the
// base URL is the app's own PORT. No fallback: a missing PORT fails loud right here.
if (!process.env.PORT) {
  throw new Error('PORT is not set — refusing to guess the app URL. Set PORT in fullstack/.env.');
}
export const BASE = `http://localhost:${process.env.PORT}`;

export type Resp = { status: number; body: any };

export const api = async (
  method: string,
  path: string,
  opts: { body?: unknown; token?: string } = {}
): Promise<Resp> => {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (opts.token) headers['Authorization'] = `Bearer ${opts.token}`;
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const text = await res.text();
  let data: any;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  return { status: res.status, body: data };
};

export const uniqueEmail = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}@test.example`;
