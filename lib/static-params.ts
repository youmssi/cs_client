import { getCaller } from '@/trpc/server';
import { LOCALES } from '@/lib/constants';

/** CMS pages served by a route of their own instead of [slug]. */
const PAGES_WITH_OWN_ROUTE = new Set(['apps']);

/** Every published CMS page, once per locale that has it. */
export async function listCmsPages() {
  const caller = await getCaller();
  const pages: Array<{ locale: string; slug: string }> = [];

  for (const locale of LOCALES) {
    try {
      for (const page of await caller.comingSoon.getPages({ locale })) {
        if (page?.slug) pages.push({ locale, slug: page.slug });
      }
    } catch {
      // ignore locales with no pages
    }
  }

  return pages;
}

export async function generatePageStaticParams() {
  return (await listCmsPages()).filter(({ slug }) => !PAGES_WITH_OWN_ROUTE.has(slug));
}

export async function generateLocaleStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
