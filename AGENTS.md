# AGENTS.md — SaasHangar flight manual

You're an agent (Cursor, Claude Code, …) working in a SaasHangar app. This file is your
control panel. Read it before you touch a file. It tells you **where the levers are** so you
reconfigure and extend the app by editing known places, not by hunting.

## What this is

A single Next.js 15 app — pages and API routes in one process — with Drizzle +
PostgreSQL, Tailwind v4 + shadcn UI, and a mock AI seam you swap for a real provider in one
file. Billing is a showcase page only on this tier: no checkout, no endpoints, no plan gating.

Every path below is relative to the **app root** — the directory holding `package.json`.
In a fresh clone that is the repo root, so `config/site.ts` is exactly where it says.

## The control panel — edit these, not scattered files

| To change… | Edit | Notes |
|---|---|---|
| **Brand** (name, wordmark, nav, hero copy, pricing, footer, flags) | `config/site.ts` | One seam. Landing, auth, dashboard shell, and metadata all read from it. |
| **Brand colors / theme** | `app/globals.css` | CSS-var tokens: `--primary` (coral CTA), `--bay-light` (accent), `--background`, etc. Light in `:root`, dark in `.dark`. Charts + sidebar follow automatically. |
| **Display font** | `app/layout.tsx` | `next/font` import → `--font-serif`, applied via `.font-display`. |
| **AI provider** (mock → real) | `lib/ai.ts` | Every AI feature calls `provider` from this ONE module; mock returns canned streaming chunks and placeholder images. Move the provider behind an API route before adding a key, then flip `flags.aiProvider` in `config/site.ts`. |
| **DB schema** | `lib/db/schema.ts` — ONE shared Drizzle file, then `pnpm db:push` | No per-feature entity files, no hand-written migrations. Route handlers import `db` from `lib/db/client.ts`. |

## Layout — one home per thing

```
./                      the app root — Next.js app + API routes (port 3250)
  app/(app)/            authed pages: dashboard · projects · chat · billing · settings · …
  app/(auth)/           sign-in · sign-up · forgot-password (split brand layout)
  app/api/<feature>/    route handlers — this tier's API lives here, not in a sibling service
  app/page.tsx          marketing landing (reads config/site.ts)
  components/ui/         shadcn primitives (shadcn-cli shape — match it)
  components/composed/   app-shell (sidebar nav), command-menu (palette nav), data-table, …
  config/site.ts         ← the brand/control seam
  hooks/use-*.ts         data hooks (TanStack Query)
  lib/db/schema.ts       Drizzle tables — ALL tables live in this ONE shared file
  lib/db/client.ts       Drizzle client — route handlers import `db` from here
  lib/schemas.ts         zod schemas
  lib/ai.ts              the AI seam (mock → real)
```

## To add a feature (the recipe)

Mirror the existing **`projects`** feature — it's the reference. Order matters:

1. **Table** — add the table to `lib/db/schema.ts` (the one shared Drizzle file — no per-feature migration), then `pnpm db:push`.
2. **API** — `app/api/<feature>/route.ts` (plus `[id]/route.ts` for per-row verbs, like `projects`). Wrap the handler body in `withAuth(req, async (u) => …)` from `@/lib/server/auth` and scope every query with `eq(<table>.userId, u.id)` — an unwrapped route answers anonymous callers. Parse every request body with a zod schema from `lib/schemas.ts`; the handler imports `db` from `@/lib/db/client`.
3. **Schema + hook** — zod in `lib/schemas.ts` (use `z.coerce.number()` for numeric form inputs — HTML number inputs return strings); data hook in `hooks/use-<feature>.ts` (TanStack Query).
4. **UI** — page under `app/(app)/<feature>/page.tsx`, built from `components/ui` primitives (use `DataTable` + a dialog like `projects`).
5. **Register in the nav** — the dashboard nav is NOT in config: add the page to the sidebar array in `components/composed/app-shell.tsx` AND the command palette array in `components/composed/command-menu.tsx`, each with a lucide icon.
6. **Verify** — `pnpm typecheck` stays green and the app boots.

## Commands

Run these from this directory — the repo root.

```
pnpm dev          # app :3250
pnpm build        # production build
pnpm typecheck    # tsc --noEmit
pnpm db:push      # apply Drizzle schema to Postgres
pnpm test         # vitest e2e — needs the app running (pnpm dev in another shell)
```

## Auth — getting a session

Every authed page sits behind a login. `pnpm seed` (boot the app first) registers one known
demo user — `demo@lumina.test` / `demo12345` — idempotently, and refuses to run when
`NODE_ENV=production`. Log in as that user to reach any authed page. Tokens live in
localStorage under `saas_starter_access` / `saas_starter_refresh` (`lib/auth-storage.ts`).

## Guardrails

- Reuse `components/ui` primitives; don't hand-roll inputs/buttons/dialogs.
- All landing/brand strings come from `config/site.ts` — don't hardcode the brand in JSX.
- Colors come from theme tokens (`bg-primary`, `text-primary`, `var(--bay-light)`) — no raw hex.
- Validate every route-handler body with a zod schema; don't trust the request shape.
- Every route handler wraps its body in `withAuth` and scopes rows by `userId` — an unwrapped route serves every user's data to anonymous callers.
- Drizzle tables go in the single `lib/db/schema.ts`; never hand-write migrations — change the schema and `pnpm db:push`.
- Numeric form inputs: `z.coerce.number()` on the zod schema (the input gives a string).
- A new authed page isn't reachable until it's registered in both `app-shell.tsx` (sidebar) and `command-menu.tsx` (palette).
- Billing and plan gating are mock on this tier (`hooks/use-plan.ts` returns `free` for everyone) — don't write code that assumes a real plan endpoint exists.
