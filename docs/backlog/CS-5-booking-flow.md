### CS-5 — Booking a call always works, without leaving the site

**Type:** fix  ·  **Repos:** cs_client  ·  **Dependencies:** CS-4 (CI job)  ·  **Size:** M

#### Why

Visitors who want to talk to us hit three different behaviours: English
"Book a call" buttons scrolled to a section whose button only opened a
Formbricks survey (nothing happened when Formbricks was blocked or not set
up), French buttons and the navbar sent people off the site to cal.com, and
the pricing cards relied on the same survey. Phone numbers were plain text.

#### Decision

One booking dialog for every booking entry point: the cal.com calendar
embedded in place with cal.com's official React embed, and WhatsApp, call
and email options always visible underneath. The booking page, email and
phone numbers are configuration, not code. The custom-project survey stays
on Formbricks and falls back to the dialog when it cannot open.

#### Behaviour

| Where | Before | After |
|---|---|---|
| Hero and CTA buttons on `#contact` (EN) | scroll to CTA, survey or nothing | booking dialog |
| Buttons linking to cal.com (FR, navbar, product pages) | new tab on cal.com | booking dialog on that event (demo, discovery…) |
| Pricing card buttons | Formbricks survey or nothing | booking dialog |
| Custom project button | Formbricks survey or nothing | survey; booking dialog if the survey cannot open |
| Footer phone numbers | plain text | tap-to-call links |

#### Acceptance criteria

- [x] Every booking button opens the dialog and the visitor stays on the page
- [x] Ctrl/Cmd-click and middle-click still open the booking page in a new tab
- [x] The booking address stays in each link's `href` (works without JavaScript)
- [x] WhatsApp, call (GN, CM) and email options are visible in the dialog
- [x] A link to open the calendar in a new tab is always present, highlighted after 8 s without loading
- [x] Texts in French and English
- [x] Desktop and phone layouts checked

#### Out of scope

- The cal.com event texts themselves (edited in cal.com)
- Replacing the gmail address still stored as footer content (content migration story)
