import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db/client';
import { users } from '@/lib/db/schema';
import { issueTokens, verifyRefresh } from '@/lib/server/auth';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { refreshToken?: string } | null;
  if (!body?.refreshToken) return NextResponse.json({ message: 'invalid input' }, { status: 400 });

  let claims: { sub: string };
  try {
    claims = await verifyRefresh(body.refreshToken);
  } catch {
    return NextResponse.json({ message: 'invalid refresh token' }, { status: 401 });
  }

  const [u] = await db.select().from(users).where(eq(users.id, claims.sub)).limit(1);
  if (!u) return NextResponse.json({ message: 'user not found' }, { status: 401 });

  return NextResponse.json(await issueTokens(u));
}
