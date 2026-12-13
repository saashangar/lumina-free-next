import * as dotenv from 'dotenv';
import { defineConfig } from 'drizzle-kit';

// PROD config — loads .env.production (dev uses .env via db:push). Versioned
// migrations (generate → migrate), committed under ./drizzle, applied on the VPS.
// drizzle-kit auto-loads .env before this file runs, so process.env may already
// hold the dev DATABASE_URL (caught live 2026-07-06). The prod url is therefore
// read only from what .env.production itself defines; a missing file or key throws.
const { parsed } = dotenv.config({ path: '.env.production', override: true });
const url = parsed?.DATABASE_URL;
if (!url) throw new Error('Missing required env var: DATABASE_URL in .env.production');

export default defineConfig({
  schema: './lib/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: { url },
});
