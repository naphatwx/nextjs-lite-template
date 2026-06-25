# Next.js Lite Template

Lightweight starter for small projects. One app, no monorepo.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Drizzle ORM + SQLite (local) / Turso libSQL (cloud)
- ESLint (Next.js config) + Prettier
- pnpm (Node 22+)

## Folder layout

```
src/
  app/
    layout.tsx       root layout
    page.tsx         demo page, lists todos from the database
    add-todo.tsx     client form, posts a new todo
    globals.css      @import "tailwindcss"
    api/todos/       GET/POST todos
  db/
    index.ts         Drizzle client (switches local <-> Turso by env)
    schema.ts        table definitions
  env.ts             reads DB connection from env
drizzle/             generated migrations
```

## Getting started

1. Copy the env file.

    ```bash
    cp .env.example .env.local
    ```

2. Install dependencies.

    ```bash
    pnpm install
    ```

3. Create the database tables.

    ```bash
    pnpm db:generate
    pnpm db:migrate
    ```

4. Start the dev server.

    ```bash
    pnpm dev
    ```

Open http://localhost:3000 — add a todo to confirm the database works.

## Local vs Turso

The same Drizzle driver talks to both. Only the env changes.

Local (default), a file in the project root:

```bash
DATABASE_URL=file:./dev.db
```

Turso cloud, for deploys or sharing data across devices:

```bash
DATABASE_URL=libsql://your-db-name.turso.io
TURSO_AUTH_TOKEN=...
```

No code change is needed to switch.

## Scripts

| Command            | What it does                     |
| ------------------ | -------------------------------- |
| `pnpm dev`         | Run the dev server               |
| `pnpm build`       | Production build                 |
| `pnpm start`       | Run the production build         |
| `pnpm lint`        | Lint with ESLint                 |
| `pnpm format`      | Format with Prettier             |
| `pnpm db:generate` | Generate a migration from schema |
| `pnpm db:migrate`  | Apply migrations to the database |
| `pnpm db:push`     | Push schema without a migration  |
| `pnpm db:studio`   | Open Drizzle Studio              |

## Adding a table

1. Add it to `src/db/schema.ts`.
2. Run `pnpm db:generate` then `pnpm db:migrate`.
