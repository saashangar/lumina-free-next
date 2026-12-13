import { beforeAll, describe, expect, it } from 'vitest';
import { api, uniqueEmail } from './client';

// The projects seam: authed CRUD, served by app/api/projects. This is the reference spec a
// mirrored feature copies — register a user, then exercise list/create/update/delete
// through the real HTTP surface.
describe('Projects — authed CRUD', () => {
  let token: string;

  beforeAll(async () => {
    const reg = await api('POST', '/api/auth/register', {
      body: { email: uniqueEmail('projects'), password: 'password123' },
    });
    token = reg.body.accessToken;
  });

  it('rejects unauthenticated access with 401', async () => {
    const res = await api('GET', '/api/projects');
    expect(res.status).toBe(401);
  });

  it('creates, lists, updates and deletes a project', async () => {
    const created = await api('POST', '/api/projects', {
      token,
      body: { name: 'First project', description: 'from the e2e spec', priority: 'high' },
    });
    expect(created.status).toBe(200);
    expect(created.body.id).toBeTruthy();
    expect(created.body.name).toBe('First project');
    expect(created.body.priority).toBe('high');
    const id = created.body.id;

    const list = await api('GET', '/api/projects', { token });
    expect(list.status).toBe(200);
    expect(list.body.map((p: { id: string }) => p.id)).toContain(id);

    const updated = await api('PATCH', `/api/projects/${id}`, {
      token,
      body: { name: 'Renamed project', status: 'paused' },
    });
    expect(updated.status).toBe(200);
    expect(updated.body.name).toBe('Renamed project');
    expect(updated.body.status).toBe('paused');

    const deleted = await api('DELETE', `/api/projects/${id}`, { token });
    expect(deleted.status).toBe(204);

    const after = await api('GET', '/api/projects', { token });
    expect(after.body.map((p: { id: string }) => p.id)).not.toContain(id);
  });

  it('rejects an invalid create body with 400', async () => {
    const res = await api('POST', '/api/projects', { token, body: { name: '' } });
    expect(res.status).toBe(400);
  });

  it("does not leak another user's projects", async () => {
    const mine = await api('POST', '/api/projects', { token, body: { name: 'Private project' } });
    const other = await api('POST', '/api/auth/register', {
      body: { email: uniqueEmail('projects-other'), password: 'password123' },
    });

    const theirList = await api('GET', '/api/projects', { token: other.body.accessToken });
    expect(theirList.status).toBe(200);
    expect(theirList.body.map((p: { id: string }) => p.id)).not.toContain(mine.body.id);
  });
});
