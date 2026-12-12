### CS-6 — Every page has a designed share image and correct SEO tags

**Type:** feature  ·  **Repos:** cs_client  ·  **Dependencies:** CS-4 (CI job)  ·  **Size:** M

#### Why

Links shared on WhatsApp, LinkedIn or X showed no image or a generic one:
no page had a share image in the CMS. The fallback title and description
were English-only and still sold "Top Cameroonian Developers". The CMS
canonical URLs had no locale (`https://mrvin100.de/story`), so both
language versions pointed search engines at a URL that only redirects.
FAQ structured data was written into the page without escaping.

#### Decision

- Generate the share image per page with `next/og`, in the site's identity:
  cream `#F4EEE5`, the MRVIN100 wordmark in `#034CAD`, the page title in
  Instrument Serif and the description in Inter. Product pages show an
  "Apps" label and their accent colour. Fonts (SIL OFL) and a cropped
  wordmark are versioned in `assets/og/`.
- The image is always generated. A per-page uploaded image can come back
  as an optional override once the CMS moves to Payload.
- Fallback title, description and keywords per locale, matching the current
  positioning. Known pages (story, apps, privacy, terms) have their own
  fallback name.
- Canonical URLs are always built from locale and slug. A CMS canonical is
  kept only when it points to another site.
- Each page outputs a schema.org `WebPage` linked to the site-wide
  `Organization` and `WebSite`. The CMS `structuredData` field is not used:
  its URLs carry no locale.
- The apps list gets its own route (`/apps`) so its share image is not
  shadowed by `/apps/[product]`.

#### Acceptance criteria

- [x] Home, story, apps, privacy, terms and each product page return a 1200×630 PNG share image in FR and EN
- [x] `og:image` and `twitter:image` point to that image, with size and type
- [x] The French pages show French fallbacks when the CMS has no SEO fields
- [x] No title shows the brand twice
- [x] Canonical URLs carry the locale; hreflang alternates are unchanged
- [x] Every page outputs valid JSON-LD; all JSON-LD is escaped
- [x] The build passes with the CMS unreachable

#### Out of scope

- Rewriting the page texts and SEO copy (content story)
- Per-page image override (Payload migration)
