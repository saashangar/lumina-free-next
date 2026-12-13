// Seed the conventional demo/test account against the running app.
//
//   pnpm seed                     # against local :3250
//   API_BASE=http://host:3250 pnpm seed
//
// Idempotent: registers demo@lumina.test / demo12345 if absent, no-ops (confirms
// login still works) if it already exists. This is the ONE seed user the recipe
// documents in AGENTS.md — nothing else is seeded.
//
// Refuses to run when NODE_ENV=production, mirroring the fail-loud posture the
// rest of this app takes on config it can't safely guess: a seed script is a way
// to mint an account, and minting accounts against a live/prod database is not
// something this script should ever make easy.
//
// Boot the app first: `pnpm dev`. No separate backend on this tier — routes
// live under app/api on the same port.

if (process.env.NODE_ENV === 'production') {
  console.error('[seed-demo] refusing to run with NODE_ENV=production — this seeds a known-password account.');
  process.exit(1);
}

const BASE = (process.env.API_BASE ?? 'http://localhost:3250').replace(/\/$/, '');
const EMAIL = process.env.SEED_EMAIL ?? 'demo@lumina.test';
const PASSWORD = process.env.SEED_PASSWORD ?? 'demo12345';
const NAME = process.env.SEED_NAME ?? 'Demo User';

async function main() {
  const reg = await fetch(`${BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD, name: NAME }),
  });

  if (reg.ok) {
    console.error(`[seed-demo] registered ${EMAIL}`);
    return;
  }

  // Already registered → confirm the password still logs in, so the fixture is usable.
  const login = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  if (login.ok) {
    console.error(`[seed-demo] ${EMAIL} already exists, login OK — fixture ready`);
    return;
  }

  const body = await reg.text();
  console.error(`[seed-demo] could not seed ${EMAIL}: register ${reg.status}, login ${login.status}`);
  console.error(`[seed-demo] register said: ${body}`);
  process.exit(1);
}

main().catch((e) => {
  console.error('[seed-demo] failed:', e instanceof Error ? e.message : e);
  console.error('[seed-demo] is the app up? boot with `pnpm dev`');
  process.exit(1);
});
