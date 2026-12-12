import { getCaller } from '@/trpc/server';
import { LOCALES } from '@/lib/constants';

/** CMS pages served by a route of their own instead of [slug]. */
const PAGES_WITH_OWN_ROUTE = new Set(['apps']);

export async function generatePageStaticParams() {
  const caller = await getCaller();
  const params: Array<{ locale: string; slug: string }> = [];

  for (const locale of LOCALES) {
    try {
      const pages = await caller.comingSoon.getPages({ locale });
      for (const page of pages) {
        if (page?.slug && !PAGES_WITH_OWN_ROUTE.has(page.slug)) params.push({ locale, slug: page.slug });
      }
    } catch {
      // ignore locales with no pages
    }
  }

  return params;
}

export async function generateLocaleStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
