import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db/client';
import { users } from '@/lib/db/schema';
import { toPublic, withAuth } from '@/lib/server/auth';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  return withAuth(req, async (claims) => {
    const [u] = await db.select().from(users).where(eq(users.id, claims.id)).limit(1);
    if (!u) return NextResponse.json({ message: 'user not found' }, { status: 401 });
    return NextResponse.json(toPublic(u));
  });
}
