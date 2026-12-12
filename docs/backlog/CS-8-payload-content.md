### CS-8 — The site reads its content from Payload; Strapi is retired

**Type:** feature  ·  **Repos:** cs_client  ·  **Dependencies:** CS-7  ·  **Size:** L

#### Why

CS-7 put Payload inside the app, but the pages still read from Strapi
(cs_cms). This story moves the content into Payload and switches every page to
it, so the site runs as one deployment and Strapi can be shut down.

#### Decision

- **Import, once.** `scripts/import-strapi.ts` reads the Strapi API and writes
  pages, product pages, apps, FAQs, logos, images and the site global, in
  French and English, through the Payload local API. It refuses to run on a
  database that already has content unless `IMPORT_REPLACE=1`. It is kept for
  the production import and removed once Strapi is shut down.
- **Content is not corrected here.** The import copies what Strapi holds, gaps
  and mistakes included, so this change can be checked as "same site, new
  CMS". Corrections in both languages are CS-9.
- **Thin adapter, unchanged components.** `features/cms/server` reads Payload
  and converts its documents to the shapes the components were written for
  (`URL`, `CTAs`, `metaTitle`, `dynamic_zone`, `__component`, media objects).
  The tRPC router keeps its procedures, so the pages are unchanged.
- **A page exists in a locale only if its layout has blocks in that locale**
  (`fallbackLocale: false`): a missing translation stays a 404, as before,
  instead of showing the other language.
- **Caching.** Reads go through `unstable_cache` with one tag, `cms`, and
  expire after an hour. Saving or deleting anything in the admin expires the
  tag at once (Payload `afterChange` / `afterDelete` hooks, `expire: 0`, so the
  next visit is never served the old version), which replaces the Strapi
  webhook and its `/api/revalidate` route. The import skips this
  (`context.disableRevalidate`), since it runs outside Next.
- **Media.** Files are served straight from the public Blob URL
  (`disablePayloadAccessControl`), so `next/image` optimises them from one
  allowed host, `*.public.blob.vercel-storage.com`.
- **SEO limits.** Meta title up to 90 characters and description up to 200,
  with the search-result lengths (about 60 and 155) shown as hints: the
  current French story description is 188 characters.
- **Removed:** the Strapi client and media helper, the revalidation webhook,
  `CMS_URL` / `NEXT_PUBLIC_CMS_URL` / `WEBHOOK_AUTH_TOKEN` / `SITE_URL`, the
  unused client-side prefetch and hook, `lib/i18n-config.ts` (locales come
  from `lib/constants.ts`, shared with `payload.config.ts`) and the `mprocs`
  setup that ran Strapi next to the site.

#### Acceptance criteria

- [x] Every page renders from Payload: home, story, apps, privacy, terms and
      the product pages, in both languages, plus the sitemap
- [x] Desktop and phone screenshots of each page match the Strapi version
- [x] A page missing in a language answers 404, as before (FR product pages)
- [x] A change saved in the admin shows on the next visit
- [x] Outside the import script, nothing in the app, its configuration or CI refers to Strapi
- [x] The import can be re-run on a non-empty database with `IMPORT_REPLACE=1`
- [x] `pnpm build` passes without a database (CI); pages fall back as before

#### Out of scope

- Content corrections in French and English (CS-9)
- French field labels in the admin
- Unknown slugs answer 200 with the not-found view instead of 404
  (existing behaviour)
- Shutting down cs_cms and its hosting, after the production import
- Email adapter for password resets
