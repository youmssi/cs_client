# ADR-001: Payload inside the site, hosted on Vercel with Neon and Blob

- **Status:** accepted
- **Date:** 2026-12-12
- **Story:** CS-7

## Context

The site reads its content from Strapi (cs_cms), a second app with its own
hosting and a Neon database. Two deployments, two sets of secrets and a CMS
API round trip for every page. Payload 3 runs inside a Next.js app, so the
CMS can live in this repository and ship with the site.

The site needs a database, file storage for images, and a host for Next.js 16.

## Options considered

1. **Cloudflare Workers with D1 and R2** — built first (OpenNext). Pros: low
   cost, data can be pinned to the EU. Cons: Next.js runs through an adapter,
   the free plan allows 10 ms of CPU per request, no image processing, a
   second platform to learn.
2. **Vercel with Postgres on Neon and Vercel Blob** — Pros: Next.js and
   Payload run natively, previews per branch, Neon is already used by Strapi.
   Cons: the Hobby plan is for non-commercial use, so production needs Pro.
3. **Do nothing (keep Strapi)** — two apps to host and keep in sync.

## Decision

Option 2. Production runs on Vercel, the platform Next.js and Payload are
built and tested on; the Cloudflare build is dropped before release.

## Consequences

- One deployment for the site and its admin; migrations run in the Vercel build.
- The Payload database is a new `payload` database in the existing Neon
  project (us-east-1). Functions run in Vercel's default region next to it.
- Preview deployments need their own database (a Neon branch) so they never
  write to production.
- A commercial site needs the Vercel Pro plan.
- Revisit if hosting costs or EU data residency requirements change.
