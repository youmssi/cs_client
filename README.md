# cs_client — mrvin100.de

The public site of MRVIN100 and its CMS, in one Next.js app: the site under
`app/(frontend)`, the Payload admin at `/admin` and its REST API at
`/api/<collection>`. French (default) and English.

## Stack

- Next.js 16 (App Router), React 19, TypeScript 5
- Tailwind CSS 4, shadcn/ui (Radix), Framer Motion
- Payload 3: Postgres (Neon in production), files on Vercel Blob
- tRPC 11 between the pages and the content layer
- pnpm; hosted on Vercel (see [docs/deployment.md](docs/deployment.md))

## Run it locally

Prerequisites: Node.js 22+, pnpm, and a Postgres database.

```bash
pnpm install
cp env.example .env.local   # then fill in PAYLOAD_SECRET and DATABASE_URL
pnpm migrate                # create the tables
pnpm dev
```

- Site: `http://localhost:3000/fr` and `/en`
- Admin: `http://localhost:3000/admin` (the first visit creates the first user)

Without `BLOB_READ_WRITE_TOKEN`, uploads are stored in `./media`.

To fill an empty database with the content of the former Strapi CMS, see
`scripts/import-strapi.ts`.

## How content reaches a page

```
Payload (Postgres)
  └─ features/cms/server     reads a locale, converts to the front shapes, caches (tag "cms")
       └─ features/cs/server tRPC router used by the pages (server-side caller)
            └─ app/(frontend)/[locale]/…  renders blocks with components/dynamic-zone
```

- Pages are rendered on the server and cached. Any change saved in the admin
  clears the `cms` cache tag, so the next visit shows it; the cache also
  expires after an hour.
- A page exists in a locale only if its layout has blocks in that locale.
- Each block type of the `layout` field maps to one component in
  `components/dynamic-zone/` (see `manager.tsx`).

## Change the content model

1. Edit the collection, global or block in `cms/`.
2. `pnpm generate:types` to update `cms/payload-types.ts`.
3. `pnpm migrate:create <name>` and commit the migration in `cms/migrations/`.
   Production applies it before the build (`pnpm vercel-build`).
4. For a new block, add its component in `components/dynamic-zone/` and its
   type in `types/`.

## Scripts

| Script | What it does |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm lint` / `pnpm typecheck` | Checks run by CI |
| `pnpm migrate` | Apply pending database migrations |
| `pnpm migrate:create <name>` | Create a migration from model changes |
| `pnpm generate:types` | Regenerate `cms/payload-types.ts` |
| `pnpm generate:importmap` | Regenerate the admin import map |
| `pnpm payload <command>` | Any other Payload command |

## Configuration

Every setting is an environment variable, listed with an explanation in
[`env.example`](env.example). Required at runtime: `NEXT_PUBLIC_SITE_URL`,
`NEXT_PUBLIC_BOOKING_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `PAYLOAD_SECRET`,
`DATABASE_URL` (and `BLOB_READ_WRITE_TOKEN` on Vercel).

## Contributing

Read [AGENTS.md](AGENTS.md) and [CONTRIBUTING.md](CONTRIBUTING.md). Stories are
in `docs/backlog/`, architecture decisions in `docs/adr/`.
