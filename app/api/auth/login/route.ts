import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { db } from '@/lib/db/client';
import { users } from '@/lib/db/schema';
import { issueTokens, toPublic } from '@/lib/server/auth';
import { loginSchema } from '@/lib/schemas';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const parsed = loginSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ message: 'invalid input' }, { status: 400 });
  const { email, password } = parsed.data;

  const [u] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (!u) return NextResponse.json({ message: 'invalid credentials' }, { status: 401 });
  const ok = await bcrypt.compare(password, u.passwordHash);
  if (!ok) return NextResponse.json({ message: 'invalid credentials' }, { status: 401 });

  return NextResponse.json({ ...(await issueTokens(u)), user: toPublic(u) });
}
