### CS-10 — Search engines and visitors see one correct site, in both languages

**Type:** fix  ·  **Repos:** cs_client  ·  **Dependencies:** CS-9 (merged)  ·  **Size:** M

#### Why

After CS-9 the pages are correct, but what search engines and share previews
read is not. Canonical URLs, hreflang links and the sitemap point to
`mrvin100.de`, which redirects to `www.mrvin100.de`. The sitemap leaves out
the apps page. An unknown address answers 200 with an error message instead
of a 404. The organisation data has no legal name, address or tax ID, and the
fallback titles say "enterprise" in French and "service delivery manager".
Most images have no alternative text, and some text is still English on the
French site: the how-it-works illustrations, the product labels ("OHADA
Compliant") and default button texts used when a CMS field is empty.

#### Decision

- **One site URL.** `lib/site-url.ts` reads `NEXT_PUBLIC_SITE_URL` once,
  fails fast when it is missing, and every canonical, alternate, sitemap and
  structured-data URL is built from it. Production uses
  `https://www.mrvin100.de`, the host the apex domain redirects to.
- **The sitemap lists every CMS page**, including the apps page that has a
  route of its own.
- **An unknown page is a real 404** (`notFound()`), not an error message
  with status 200.
- **Organisation structured data** carries the legal identity from the
  company reference: MRVIN100 SARLU, Kaporo Rails, Ratoma, Conakry, RCCM, NIF,
  contact email, from one `COMPANY` constant.
- **Product labels are a translated field**: `compliance_tags` becomes
  localized (migration keeps the English tags and seeds French with a copy).
- **Illustration texts** come from the FR/EN message table.
- **No English default** is shown when a CMS field is empty: a button
  without text is not rendered, a heading without text is not rendered, and
  image descriptions fall back to the name, never to an English word.
- **Image descriptions and French labels** are written by the versioned
  script `scripts/content/cs-10.ts`, run after the migration.

#### Behaviour

| Where | Before | After |
|---|---|---|
| Canonical, hreflang, sitemap, JSON-LD | `https://mrvin100.de/…` (redirects) | `https://www.mrvin100.de/…` |
| Sitemap | No `/fr/apps`, `/en/apps` | Both listed with alternates |
| `/fr/unknown-page` | 200 with an English error text | 404 page in the visitor's language |
| Organisation data | Name, logo, social links | Plus legal name, address, RCCM, tax ID, email, contact point |
| Fallback titles | "L'ingénierie enterprise…", "service delivery manager" | "L'ingénierie d'entreprise…", "Success Delivery Manager (SDM)" |
| How it works (FR) | "New Project Brief", "Sprint 3 — Week 2"… | "Nouveau brief projet", "Sprint 3 — Semaine 2"… |
| Product labels (FR) | "OHADA Compliant", "Audit Trail" | "Conforme OHADA", "Piste d'audit" |
| French copy | "équipes enterprise", "clients enterprise", "Systèmes enterprise" | "entreprises", "grandes entreprises", "Systèmes pour les entreprises" |
| Images | 26 without alternative text | Every image in use described in both languages |
| robots.txt | Admin allowed | `/admin` and `/api/` disallowed |

#### Acceptance criteria

- [x] Every canonical and hreflang URL uses the configured site URL; no code
      holds a second default
- [x] The sitemap lists home, every CMS page and every product page, per
      language, with alternates
- [x] An unknown slug answers 404
- [x] The organisation structured data carries the legal identity of the
      reference
- [x] The illustrations, product labels and buttons show no English on a
      French page
- [x] Every image in use has an alternative text in both languages
- [x] The migration and the script can run more than once without change
- [x] Checked by hand on desktop and phone, in both languages

#### Out of scope

- Setting `NEXT_PUBLIC_SITE_URL` in Vercel (an environment change, done at
  release)
- Images of unused testimonials, which are not shown anywhere
