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

## Moving the content from Strapi (once)

`scripts/import-strapi.ts` copies pages, product pages, apps, FAQs, logos,
images and the site settings, in French and English, from the Strapi API into
the database and file storage the environment variables point at. Run it
against an environment before its first deployment, so the site goes live with
its content:

```bash
DATABASE_URL=… PAYLOAD_SECRET=… BLOB_READ_WRITE_TOKEN=… pnpm migrate
DATABASE_URL=… PAYLOAD_SECRET=… BLOB_READ_WRITE_TOKEN=… \
STRAPI_URL=… STRAPI_TOKEN=… pnpm payload run scripts/import-strapi.ts
```

The script stops if the database already has content; `IMPORT_REPLACE=1`
deletes that content first. Users are not touched.

## Content scripts

Corrections that touch many pages at once are versioned as scripts in
`scripts/content/` (one per story, for example `cs-9.ts`). Each script can run
more than once. Run it after the deployment that ships its migrations:

```bash
DATABASE_URL=… PAYLOAD_SECRET=… pnpm payload run scripts/content/cs-9.ts
```

Scripts run in story order (`cs-9.ts`, then `cs-10.ts`).

A script writes outside the running site, so pages keep their cached content
for up to an hour. To show the change at once, save any document in the admin
(its hook refreshes the cache tag `cms`), or invalidate the tag `cms` in the
Vercel project's cache settings.
