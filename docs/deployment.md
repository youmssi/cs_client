# Deployment

The site and its CMS (Payload, at `/admin`) are one Next.js app on Vercel.

| Piece | Service | Setting |
|---|---|---|
| App | Vercel project `cs-client`, Git-connected to `youmssi/cs_client` | build command from `vercel-build` |
| Database | Neon Postgres, database `payload` in the `cs_cms` project | `DATABASE_URL` |
| Files | Vercel Blob store (public), connected to the project | `BLOB_READ_WRITE_TOKEN` |
| Sessions | — | `PAYLOAD_SECRET` |

The other variables are listed in `env.example`.

## How a deployment runs

Vercel runs `pnpm vercel-build`: `payload migrate` applies any new migration
in `cms/migrations` to the database of that environment, then `next build`.
A failed migration stops the deployment before anything goes live.

Preview deployments must not use the production database: give the Preview
environment its own `DATABASE_URL` (a Neon branch of `payload`).

## Changing the content model

1. Edit the collections, blocks or globals in `cms/`.
2. `pnpm migrate:create <name>` with `DATABASE_URL` pointing at a local
   database that is up to date, then `pnpm generate:types`.
3. Commit the migration with the change. The next deployment applies it.

## Local development

```bash
createdb payload                     # any local Postgres
cp env.example .env.local            # set PAYLOAD_SECRET and DATABASE_URL
pnpm migrate
pnpm dev                             # site on :3000, admin on /admin
```

Without `BLOB_READ_WRITE_TOKEN`, uploads are written to `./media` (ignored by git).

## First setup (account owner)

1. Vercel: import `youmssi/cs_client` (framework Next.js, production branch `main`).
2. Neon: create the database `payload` and copy its pooled connection string.
3. Vercel → Settings → Environment Variables: `DATABASE_URL`, `PAYLOAD_SECRET`
   (`openssl rand -hex 32`) and the site variables from `env.example`.
4. Vercel → Storage → Create → Blob, connect it to the project: this adds
   `BLOB_READ_WRITE_TOKEN`.
5. Deploy, open `/admin` and create the first admin account.
6. Add the domain `mrvin100.de` under Settings → Domains.
