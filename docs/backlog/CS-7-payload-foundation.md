### CS-7 — Payload CMS runs inside the site, ready for Cloudflare

**Type:** feature  ·  **Repos:** cs_client  ·  **Dependencies:** CS-4 (CI job)  ·  **Size:** L

#### Why

The content lives in a separate Strapi app (cs_cms) with its own hosting and
database. We move to Payload inside the Next.js app, hosted on Cloudflare
Workers with D1 (database) and R2 (files), so the site and its CMS are one
deployment.

This story lays the foundation only. The site keeps reading from Strapi until
CS-8 migrates the content and switches the pages to Payload.

#### Decision

- Next.js 16.0 → 16.5.1 and React 19.3.1, required by Payload 3.96 and
  OpenNext for Cloudflare.
- Payload admin at `/admin`, REST API at `/api/<collection>`. GraphQL is off:
  it is not guaranteed on Workers and nothing uses it.
- The site moves into `app/(frontend)`, the admin into `app/(payload)`: each
  needs its own root layout.
- Content model mirrors Strapi so CS-8 only needs a thin adapter:
  pages, product pages, apps, FAQs, logos, media, users, and a `site` global
  (default SEO, navbar, footer). Field names stay snake_case; `URL` becomes
  `url`, `CTAs` becomes `ctas`, SEO fields become `meta_title` etc.
- French is the default locale, English the second one; localized fields match
  Strapi (whole block layouts are per locale).
- Blocks are stored as JSON (`blocksAsJSON`): 27 tables instead of hundreds,
  one read per page. Relations inside blocks are still populated.
- Markdown stays plain text (story block) instead of a rich-text editor,
  which keeps the Worker smaller and the front unchanged.
- Product prices default to USD and GNF is available (company overview D5/D6).
- `middleware.ts` is kept rather than renamed to `proxy.ts`: `proxy` runs on
  Node.js, which OpenNext supports on Cloudflare only as an experiment.
- Next 16.5 writes an `AGENTS.md` on `next dev`; this is turned off
  (`agentRules`, `experimental.agentUpgrade`).

#### Measurements

| What | Result |
|---|---|
| Worker size (wrangler dry run) | **16.1 MiB uncompressed**, 3.84 MiB gzip |
| Size limit, Free and Paid | 64 MiB uncompressed; no compressed limit (Cloudflare limits page, 2026-11-25) — **fits both plans** |
| CPU time per request | Free 10 ms, Paid 30 s by default — to measure once deployed |
| Local workerd run | admin, sign-in, REST API, D1, R2 and FR/EN pages all respond |

The 3 MB (Free) / 10 MB (Paid) compressed limits quoted by the Payload
template are no longer in Cloudflare's documentation. CPU time can only be measured once deployed.

#### Acceptance criteria

- [x] `/admin` works in French, with first-user sign-up and sign-in
- [x] Pages, product pages, apps, FAQs, logos, media and the site global can be edited
- [x] FR and EN content are stored separately; relations inside blocks are returned populated
- [x] Uploads are stored in R2 and served from `/api/media/file/<name>`
- [x] An initial D1 migration is committed
- [x] `pnpm build` and the OpenNext build pass; the site still renders from Strapi
- [x] The Worker runs locally in workerd
- [x] Worker size measured against the plan limits

#### Out of scope

- Content migration from Strapi and switching the pages to Payload (CS-8)
- French field labels in the admin (CS-8)
- Creating the Cloudflare resources and deploying (needs the account owner)
- Email adapter for password resets
