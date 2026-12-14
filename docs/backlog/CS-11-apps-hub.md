### CS-11 — The apps page shows every MRVIN100 solution as one animated map

**Type:** feat  ·  **Repos:** cs_client  ·  **Dependencies:** CS-10 (merged)  ·  **Size:** L

#### Why

The apps page lists three cards. The company reference registers eight
solutions besides dedicated teams: Nbâh, Sukū, Sany, Jikū, Tûm, Coh0rt,
MRVIN100 Model and Collective. A visitor cannot see what MRVIN100 builds as
a whole, and five of them are missing.

#### Decision

Product owner decisions, 14 December 2026:

- **A map, not a list**: on the left the input ("your organisation, a real
  problem"), in the centre MRVIN100, on the right every solution, grouped by
  domain, linked by animated lines. Vertical on a phone.
- **All eight solutions** of the register, talent excluded. Sany is marked
  "coming soon".
- **Click opens a detail panel on mrvin100.de**, then "Visit the site" leads
  to the solution's canonical address (new tab), with "Book a demo" next to
  it. The panel has its own address (`/fr/apps?product=jiku`) so it can be
  shared. Nbâh and Sany, whose canonical page is on mrvin100.de, link to it.
- **Light theme, current brand**: same background and colours as the rest of
  the site.

Technical choices:

- **Data from the CMS `apps` collection**, so a solution added in the admin
  appears on the map. New localized fields: status, price from, key features,
  licence, domain. Content written by `scripts/content/cs-11.ts` from the
  reference (parts 3 and 5).
- **React Bits** (MIT + Commons Clause, allowed in a website): DotGrid
  background, BorderGlow around the centre, SpotlightCard for the panel,
  BlurText for the heading. Components that need gsap or WebGL are not used.
  The connecting lines are drawn with SVG and framer-motion, already a
  dependency.
- Animations stop when the visitor prefers reduced motion.

#### Acceptance criteria

- [x] The eight solutions appear in French and English, with logo, status
      and domain
- [x] Clicking a solution opens its panel; the panel's address can be shared
      and reopens it
- [x] "Visit the site" opens the canonical address; no solution links to a
      second address (D9)
- [x] A solution added in the admin appears without a code change
- [x] Keyboard and screen-reader usable; reduced motion respected
- [x] Checked on desktop and phone, in both languages

#### Out of scope

- Dedicated teams (talent) on this map
- Full product pages for solutions hosted on their own domain
