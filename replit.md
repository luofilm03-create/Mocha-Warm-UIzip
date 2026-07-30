# MovieBox

A movie/TV show browsing web app built with Vue 3, Express, and PostgreSQL.

## Architecture

This is a pnpm monorepo with three artifacts and shared libraries:

| Package | Path | Purpose |
|---|---|---|
| `@workspace/moviebox` | `artifacts/moviebox` | Vue 3 + Vite frontend (Tailwind CSS) |
| `@workspace/api-server` | `artifacts/api-server` | Express 5 + TypeScript REST API |
| `@workspace/mockup-sandbox` | `artifacts/mockup-sandbox` | Vite component preview server (dev tool) |
| `@workspace/db` | `lib/db` | Drizzle ORM + PostgreSQL (shared) |
| `@workspace/api-spec` | `lib/api-spec` | OpenAPI spec + Orval codegen |
| `@workspace/api-zod` | `lib/api-zod` | Zod validation schemas |
| `@workspace/api-client-react` | `lib/api-client-react` | React query hooks (generated) |

## Running the app

All workflows are configured and start automatically:

- **MovieBox frontend** — `pnpm --filter @workspace/moviebox run dev` (preview at `/`)
- **API server** — `pnpm --filter @workspace/api-server run dev` (preview at `/api`)
- **Component preview** — `pnpm --filter @workspace/mockup-sandbox run dev` (preview at `/__mockup`)

To install dependencies (first time or after adding packages):
```
pnpm install
```

## Database

Uses Replit's built-in PostgreSQL. `DATABASE_URL` is injected automatically.

The Drizzle schema lives in `lib/db/src/schema/`. After changing the schema, push it with:
```
cd lib/db && pnpm run push
```

## Environment variables

| Variable | Source | Required by |
|---|---|---|
| `DATABASE_URL` | Replit built-in (auto) | `@workspace/db`, `@workspace/api-server` |
| `SESSION_SECRET` | Replit Secret | API server sessions |
| `PORT` | Replit (per-artifact) | All servers |

## User preferences

- Keep the pnpm monorepo structure intact — do not flatten or restructure.
