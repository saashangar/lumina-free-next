import { NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { db } from '@/lib/db/client';
import { projects } from '@/lib/db/schema';
import { withAuth } from '@/lib/server/auth';
import { projectInputSchema } from '@/lib/schemas';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  return withAuth(req, async (u) => {
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.userId, u.id))
      .orderBy(desc(projects.createdAt));
    return NextResponse.json(rows);
  });
}

export async function POST(req: Request) {
  return withAuth(req, async (u) => {
    const parsed = projectInputSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ message: 'invalid input' }, { status: 400 });
    const d = parsed.data;
    const [row] = await db
      .insert(projects)
      .values({
        userId: u.id,
        name: d.name,
        description: d.description || null,
        status: d.status,
        priority: d.priority,
        tags: d.tags ?? [],
        budget: d.budget ?? null,
        dueDate: d.dueDate ? new Date(d.dueDate) : null,
      })
      .returning();
    return NextResponse.json(row);
  });
}
