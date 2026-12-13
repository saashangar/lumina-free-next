# Lumina — SaasHangar starter

A single Next.js 15 app — pages and API routes in one process — with Drizzle +
PostgreSQL, Tailwind v4 + shadcn UI, and a mock AI seam.

```
git clone https://github.com/saashangar/lumina-free-next.git
cd lumina-free-next
cp .env.example .env   # then point DATABASE_URL at your Postgres
pnpm install
pnpm db:push      # apply the Drizzle schema to Postgres
pnpm dev          # app :3250
```

**License:** MIT — see [`LICENSE`](LICENSE).

**Working with an AI agent?** Point it at [`AGENTS.md`](AGENTS.md) — the flight manual: where
every lever lives, the add-a-feature recipe, and the guardrails.
