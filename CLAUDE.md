# Project: Next.js Lite Template

Small single-app starter. No monorepo, no workspaces, no Docker.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (CSS-first, no `tailwind.config`)
- Drizzle ORM + SQLite (local) / Turso libSQL (cloud)
- ESLint (Next.js config) + Prettier, pnpm

## Conventions

- Code style: 4-space indent, no semicolons, double quotes, trailing commas. Enforced by Prettier (`.prettierrc`).
- Import alias: `@/*` maps to `src/*`.
- Comments: 3 lines max. Keep the reason, not a restatement of the code.

## Database

- Schema lives in `src/db/schema.ts`. The client is `src/db/index.ts`.
- One driver (`libsql`) serves both local file and Turso. Switch via `DATABASE_URL` only.
- After a schema change: `pnpm db:generate` then `pnpm db:migrate`.
- Migrations in `drizzle/` are committed (schema history).

## Commands

- `pnpm dev` — dev server
- `pnpm lint` / `pnpm format` — check and fix style
- `pnpm db:studio` — browse data

## When extending

- Keep it light. Add a dependency only when a small task genuinely needs it.
- For auth later: add `better-auth` with the Drizzle adapter.
