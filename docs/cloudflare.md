# Cloudflare: setup and deployment

The site and its CMS (Payload) run as one Cloudflare Worker, built with
OpenNext. Content is stored in D1, uploaded files in R2.

## Plan

The Worker is about 16 MiB uncompressed. Both Workers Free and Workers Paid
accept up to 64 MiB uncompressed, so size is not the constraint. CPU time is:
Workers Free allows 10 ms per request, Workers Paid 30 s by default. Start on
Free; if pages fail with error 1102 (CPU limit exceeded), move to Paid.

## One-time setup

Run these with an account that can create Workers resources
(`npx wrangler login` first).

```bash
npx wrangler d1 create mrvin100
```

Copy the `database_id` it prints into `wrangler.jsonc` (`d1_databases[0].database_id`).

```bash
npx wrangler r2 bucket create mrvin100-media
```

```bash
openssl rand -hex 32 | npx wrangler secret put PAYLOAD_SECRET
```

Set the other variables from `env.example` as Worker variables or secrets
(dashboard → Workers → mrvin100 → Settings → Variables).

## Deploy

```bash
pnpm deploy
```

This runs the D1 migrations (`pnpm deploy:database`), then builds and uploads
the Worker (`pnpm deploy:app`). Open `/admin` and create the first user.

## Changing the content model

1. Edit the collections in `cms/`.
2. Regenerate types: `pnpm generate:types`.
3. If you added admin components: `pnpm generate:importmap`.
4. Create a migration: `pnpm migrate:create <name>` and commit it.

In local development Payload updates the local D1 schema automatically.

## Local development

- `pnpm dev`: the site and `/admin`, with D1 and R2 emulated in `.wrangler/`.
- `pnpm preview`: the real Worker build in workerd, at http://localhost:8787.
  Its secrets come from `.dev.vars` (not committed; same names as `env.example`).
