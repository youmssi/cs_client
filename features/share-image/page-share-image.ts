import { getCaller } from '@/trpc/server';
import { getPageFallbackTitle } from '@/lib/constants';
import { renderShareImage } from './share-image';

/** Share image for a CMS page, from its SEO title and description. */
export async function renderPageShareImage(locale: string, slug: string) {
  const caller = await getCaller();
  const page = await caller.comingSoon.getPageBySlug({ slug, locale }).catch(() => null);

  return renderShareImage({
    title: page?.seo?.metaTitle || getPageFallbackTitle(locale, slug),
    description: page?.seo?.metaDescription,
  });
}
