### CS-9 — Every page is correct and complete, in French and in English

**Type:** fix  ·  **Repos:** cs_client  ·  **Dependencies:** CS-8 (merged)  ·  **Size:** L

#### Why

The content imported from Strapi contradicts the company reference. Visitors
see the terms and privacy policy in English on the French site, with a
gmail address, the Berlin office as data controller and German law. Prices
are shown in euros although USD is the reference currency. The two home
pages differ, testimonials cannot be backed, and the product pages exist in
English only. Each language must say the same true thing.

#### Decision

Facts come from the MRVIN100 company reference (decisions D1–D14, product
register, parts 6 and 7). Legal blocks are copied verbatim from it.

Product owner decisions, 12 December 2026:

- **Home page**: the same sections, in the same order, in both languages:
  hero, references, how it works, why MRVIN100, pricing, custom budget, FAQ,
  call to action. "Why MRVIN100" uses the delivery-model card grid, so the
  how-it-works illustrations are not repeated.
- **Testimonials**: none is confirmed as a real, consenting customer (D12),
  so the section is removed in both languages until real quotes exist.
- **Geography**: the network and the promise are described as African, not
  Cameroonian, everywhere (copy, FAQ, SEO keywords).
- **Sany**: stays in the catalog, marked "coming soon", with no link to a
  page that does not exist.

Technical choices:

- **Corrections are applied by a versioned script**,
  `scripts/content/cs-9.ts`, run once per environment. The change is
  reviewed in the pull request, can be re-run, and media, logos and FAQs are
  found by name, not by database id.
- **USD for every price list** (D5): one constant, `PRICE_CURRENCY`, formats
  prices with the visitor's language (`$1,500` / `1 500 $US`). The
  per-product `pricing_currency` field is removed: a second source of truth
  for the same rule. Showing other currencies (D6) is a separate story.
- **Interface labels** that do not come from the CMS (pricing buttons,
  footer headings, catalog links, custom budget steps, product status) move
  to one FR/EN message table, `lib/messages.ts`.
- **The catalog links to product pages in the visitor's language**, in the
  same tab; external links still open a new tab.
- **Section headers show only what the CMS holds** for the page's language:
  the English fallback headings of the components are removed, so a field left
  empty never shows English on a French page.
- **The product structured data offer** points to the product page, not to
  the demo deployment (reference, part 6).

#### Behaviour

| Where | Before | After |
|---|---|---|
| `/fr/terms`, `/fr/privacy` | English text, Berlin, German law, gmail | French text, MRVIN100 SARLU block, Guinean law, contact@mrvin100.de |
| `/en/terms`, `/en/privacy` | Berlin as data controller, Berlin courts | Same corrections in English |
| Legal pages SEO | Site default description | Own title and description per page |
| Home | Different sections in FR and EN, sample testimonials | Same sections in both languages, no testimonials |
| Prices | `€1500`, English buttons on the French site | `$1,500` / `1 500 $US`, buttons in the page's language |
| Talent plans | "Populaire" in English, 24 h SLA in French | "Popular" / "Populaire", 4 h SLA in both |
| FAQ | Different questions per language, EUR / FCFA with live conversion | The same questions in both languages, USD reference, Dexpay payment |
| `/fr/apps/nbah`, `/fr/apps/suku` | 404 | Full French pages |
| Product pages | No SEO title or description, "Sping Boot", Nbâh "for Cameroonian institutions" | SEO in both languages, typos fixed, African positioning |
| Apps catalog | Sany "Explore" leads to a 404; Nbâh tagged On-Premise only | Sany "coming soon"; Nbâh SaaS · On-Premise · Hybrid |
| Footer | "Quick Links" / "Legal" on the French site, French GitHub link to the wrong account, no Facebook | Headings in each language, github.com/youmssi, Facebook added |

#### Acceptance criteria

- [x] Terms and privacy carry the legal block and the data-protection
      clause of the reference word for word, in each language
- [x] Terms are governed by Guinean law; no Berlin court, gmail address or
      Berlin data controller remains on any page
- [x] Home, apps, story, terms, privacy and both product pages exist in
      French and English with the same sections in both languages
- [x] Every price shows in USD, formatted for the page's language
- [x] No sample testimonial is shown; no page says the network is
      Cameroonian
- [x] Sany has no link to a missing page; Nbâh and Sukū cards open the
      product page in the visitor's language
- [x] Every page has its own SEO title and description in both languages
- [x] Interface labels outside the CMS exist in French and English
- [x] The script can be re-run and leaves the content unchanged the second time
- [x] Checked by hand on desktop and phone, in both languages

#### Out of scope

- Showing prices in the visitor's currency with a switcher (D6)
- The English text inside the how-it-works illustrations (sample brief,
  profiles, sprint board): a follow-up story
- A Sany product page
- Lawyer review of the privacy policy (EU representative, Guinean data law),
  listed as open in the reference
