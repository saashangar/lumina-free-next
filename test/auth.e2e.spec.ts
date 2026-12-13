import { describe, expect, it } from 'vitest';
import { api, uniqueEmail } from './client';

// The auth seam: register + login, served by app/api/auth/*. This is the reference spec —
// a mirrored feature copies this shape (hit the real HTTP surface, assert status + body, no mocks).
describe('Auth — register + login', () => {
  it('registers a new user and returns tokens', async () => {
    const email = uniqueEmail('auth');
    const res = await api('POST', '/api/auth/register', {
      body: { email, password: 'password123', name: 'Test User' },
    });

    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeTruthy();
    expect(res.body.refreshToken).toBeTruthy();
    expect(res.body.user.email).toBe(email);
    expect(res.body.user.name).toBe('Test User');
    expect(res.body.user.passwordHash).toBeUndefined();
  });

  it('rejects a duplicate email', async () => {
    const email = uniqueEmail('auth-dupe');
    await api('POST', '/api/auth/register', { body: { email, password: 'password123' } });
    const again = await api('POST', '/api/auth/register', {
      body: { email, password: 'password123' },
    });

    expect(again.status).toBe(409);
  });

  it('rejects a too-short password with 400', async () => {
    const res = await api('POST', '/api/auth/register', {
      body: { email: uniqueEmail('auth-weak'), password: 'short' },
    });

    expect(res.status).toBe(400);
  });

  it('logs in with the right password and reaches an authed route', async () => {
    const email = uniqueEmail('auth-login');
    await api('POST', '/api/auth/register', { body: { email, password: 'password123' } });

    const login = await api('POST', '/api/auth/login', {
      body: { email, password: 'password123' },
    });
    expect(login.status).toBe(200);
    expect(login.body.accessToken).toBeTruthy();

    const me = await api('GET', '/api/auth/me', { token: login.body.accessToken });
    expect(me.status).toBe(200);
    expect(me.body.email).toBe(email);
  });

  it('rejects a login with the wrong password', async () => {
    const email = uniqueEmail('auth-wrong');
    await api('POST', '/api/auth/register', { body: { email, password: 'password123' } });

    const login = await api('POST', '/api/auth/login', {
      body: { email, password: 'wrongpassword' },
    });
    expect(login.status).toBe(401);
  });

  it('rejects an unauthenticated /api/auth/me with 401', async () => {
    const res = await api('GET', '/api/auth/me');
    expect(res.status).toBe(401);
  });
});
