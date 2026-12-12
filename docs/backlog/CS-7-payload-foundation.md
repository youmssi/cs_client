### CS-7 — Payload CMS runs inside the site, ready for Vercel

**Type:** feature  ·  **Repos:** cs_client  ·  **Dependencies:** CS-4 (CI job)  ·  **Size:** L

#### Why

The content lives in a separate Strapi app (cs_cms) with its own hosting and
database. We move to Payload inside the Next.js app, so the site and its CMS
are one deployment on Vercel, with Postgres on Neon and files on Vercel Blob.

This story lays the foundation only. The site keeps reading from Strapi until
CS-8 migrates the content and switches the pages to Payload.

#### Decision

- Hosting: Vercel. Cloudflare Workers (D1 + R2) was built first and dropped:
  production runs on Vercel, which runs Payload natively.
- Database: Postgres on Neon (`DATABASE_URL`, pooled connection), in the
  existing `cs_cms` Neon project (us-east-1, next to Vercel's default region).
  The schema changes only through committed migrations (`push: false`); Vercel
  runs `payload migrate` before each build (`vercel-build`).
- Files: Vercel Blob (`BLOB_READ_WRITE_TOKEN`). The admin uploads straight to
  Blob, avoiding Vercel's 4.5 MB request body limit. Without a token
  (local development) files are stored in `./media`.
- Next.js 16.0 → 16.5.1 and React 19.3.1, required by Payload 3.96.
  `middleware.ts` becomes `proxy.ts`, the Next 16 name.
- Payload admin at `/admin`, REST API at `/api/<collection>`. GraphQL is off:
  nothing uses it.
- The site moves into `app/(frontend)`, the admin into `app/(payload)`: each
  needs its own root layout.
- Content model mirrors Strapi so CS-8 only needs a thin adapter:
  pages, product pages, apps, FAQs, logos, media, users, and a `site` global
  (default SEO, navbar, footer). Field names stay snake_case; `URL` becomes
  `url`, `CTAs` becomes `ctas`, SEO fields become `meta_title` etc.
- French is the default locale, English the second one; localized fields match
  Strapi (whole block layouts are per locale).
- Blocks are stored as JSON (`blocksAsJSON`): one read per page instead of a
  table per block type. Relations inside blocks are still populated.
- Markdown stays plain text (story block), which keeps the front unchanged.
- Product prices default to USD and GNF is available (company overview D5/D6).
- Next 16.5 writes an `AGENTS.md` on `next dev`; this is turned off
  (`agentRules`, `experimental.agentUpgrade`).

#### Acceptance criteria

- [x] `/admin` works in French, with first-user sign-up and sign-in
- [x] Pages, product pages, apps, FAQs, logos, media and the site global can be edited
- [x] FR and EN content are stored separately; relations inside blocks are returned populated
- [x] Uploads are stored in Vercel Blob (on disk locally) and served from `/api/media/file/<name>`
- [x] An initial Postgres migration is committed
- [x] `pnpm build` passes without a database or secrets; the site still renders from Strapi
- [x] Deployment steps documented in `docs/deployment.md`

#### Out of scope

- Content migration from Strapi and switching the pages to Payload (CS-8)
- French field labels in the admin (CS-8)
- Creating the Vercel project, Neon database and Blob store (needs the account owner)
- Email adapter for password resets
