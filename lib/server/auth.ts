import { SignJWT, jwtVerify } from 'jose';
import { NextResponse } from 'next/server';
import type { User } from '@/lib/db/schema';

export type PublicUser = { id: string; email: string; name: string | null };
export type AuthTokens = { accessToken: string; refreshToken: string };

const enc = new TextEncoder();
const accessSecret = () => enc.encode(process.env.JWT_SECRET || 'dev-access-secret');
const refreshSecret = () => enc.encode(process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret');

export function toPublic(u: User): PublicUser {
  return { id: u.id, email: u.email, name: u.name };
}

export async function issueTokens(u: { id: string; email: string }): Promise<AuthTokens> {
  const payload = { sub: u.id, email: u.email };
  const accessToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_EXPIRES_IN || '15m')
    .sign(accessSecret());
  const refreshToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_REFRESH_EXPIRES_IN || '30d')
    .sign(refreshSecret());
  return { accessToken, refreshToken };
}

export async function verifyRefresh(token: string): Promise<{ sub: string; email: string }> {
  const { payload } = await jwtVerify(token, refreshSecret());
  return payload as { sub: string; email: string };
}

/** Reads the Bearer token, verifies it, returns the user claims — or throws a 401 Response. */
export async function requireUser(req: Request): Promise<{ id: string; email: string }> {
  const header = req.headers.get('authorization');
  if (!header?.startsWith('Bearer ')) {
    throw unauthorized('missing bearer token');
  }
  try {
    const { payload } = await jwtVerify(header.slice(7), accessSecret());
    return { id: payload.sub as string, email: payload.email as string };
  } catch {
    throw unauthorized('invalid token');
  }
}

export function unauthorized(message: string) {
  return NextResponse.json({ message }, { status: 401 });
}

/** Run a handler that may throw a Response (from requireUser); return it if so. */
export async function withAuth<T>(
  req: Request,
  fn: (user: { id: string; email: string }) => Promise<T>
): Promise<T | Response> {
  let user: { id: string; email: string };
  try {
    user = await requireUser(req);
  } catch (e) {
    if (e instanceof Response) return e;
    throw e;
  }
  return fn(user);
}
