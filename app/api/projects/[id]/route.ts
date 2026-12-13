import { NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { db } from '@/lib/db/client';
import { projects } from '@/lib/db/schema';
import { withAuth } from '@/lib/server/auth';
import { projectInputSchema } from '@/lib/schemas';

export const runtime = 'nodejs';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ message: 'bad id' }, { status: 400 });
  return withAuth(req, async (u) => {
    const parsed = projectInputSchema.partial().safeParse(await req.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ message: 'invalid input' }, { status: 400 });
    const d = parsed.data;
    const patch: Partial<typeof projects.$inferInsert> = { updatedAt: new Date() };
    if (d.name !== undefined) patch.name = d.name;
    if (d.description !== undefined) patch.description = d.description || null;
    if (d.status !== undefined) patch.status = d.status;
    if (d.priority !== undefined) patch.priority = d.priority;
    if (d.tags !== undefined) patch.tags = d.tags;
    if (d.budget !== undefined) patch.budget = d.budget ?? null;
    if (d.dueDate !== undefined) patch.dueDate = d.dueDate ? new Date(d.dueDate) : null;
    const [row] = await db
      .update(projects)
      .set(patch)
      .where(and(eq(projects.id, id), eq(projects.userId, u.id)))
      .returning();
    if (!row) return NextResponse.json({ message: 'project not found' }, { status: 404 });
    return NextResponse.json(row);
  });
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ message: 'bad id' }, { status: 400 });
  return withAuth(req, async (u) => {
    const deleted = await db
      .delete(projects)
      .where(and(eq(projects.id, id), eq(projects.userId, u.id)))
      .returning();
    if (!deleted.length) return NextResponse.json({ message: 'project not found' }, { status: 404 });
    return new NextResponse(null, { status: 204 });
  });
}
