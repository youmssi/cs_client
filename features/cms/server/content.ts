import 'server-only';
import config from '@payload-config';
import { unstable_cache } from 'next/cache';
import { getPayload, type Where } from 'payload';
import { CMS_CACHE_TAG } from '@/cms/hooks/revalidate';
import type { Locale } from '@/lib/constants';
import type { Global, Page, ProductPage, ProductPageListItem } from '@/types';
import { toFront } from './to-front';

/*
 * Site content, read in-process through the Payload local API.
 *
 * Each locale is read on its own (no fallback to the other language): a page
 * missing in a language is missing, as it was with Strapi. Results are cached
 * under one tag that every content change in the admin refreshes.
 */

/** Relations inside blocks (FAQs, logos, apps) and their images are populated. */
const DEPTH = 3;

/** Safety net if a refresh is missed; edits normally show up at once. */
const REVALIDATE_SECONDS = 3600;

const cached = <Args extends unknown[], R>(name: string, fn: (...args: Args) => Promise<R>) =>
  unstable_cache(fn, ['cms', name], { tags: [CMS_CACHE_TAG], revalidate: REVALIDATE_SECONDS });

async function findAll(collection: 'pages' | 'product-pages', locale: Locale, where?: Where) {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection,
    locale,
    fallbackLocale: false,
    depth: DEPTH,
    pagination: false,
    sort: collection === 'product-pages' ? 'sort_order' : 'slug',
    where,
  });
  return docs;
}

/** A page exists in a language only if it has content in that language. */
const hasLayout = (doc: { layout?: unknown[] | null }) => Boolean(doc.layout?.length);

export const getSite = cached('site', async (locale: Locale): Promise<Global> => {
  const payload = await getPayload({ config });
  const site = await payload.findGlobal({ slug: 'site', locale, fallbackLocale: false, depth: DEPTH });
  return toFront<Global>(site);
});

export const getPages = cached('pages', async (locale: Locale): Promise<Page[]> => {
  const docs = await findAll('pages', locale);
  return toFront<Page[]>(docs.filter(hasLayout));
});

export const getPage = cached('page', async (slug: string, locale: Locale): Promise<Page | null> => {
  const [doc] = await findAll('pages', locale, { slug: { equals: slug } });
  return doc && hasLayout(doc) ? toFront<Page>(doc) : null;
});

export const getProductPage = cached(
  'product-page',
  async (slug: string, locale: Locale): Promise<ProductPage | null> => {
    const [doc] = await findAll('product-pages', locale, { slug: { equals: slug } });
    return doc && hasLayout(doc) ? toFront<ProductPage>(doc) : null;
  },
);

export const getProductPages = cached('product-pages', async (locale: Locale): Promise<ProductPageListItem[]> => {
  const docs = await findAll('product-pages', locale);
  // The catalog only needs the product card fields, not each page's blocks.
  const cards = docs.filter(hasLayout).map((doc) => ({ ...doc, layout: undefined, seo: undefined }));
  return toFront<ProductPageListItem[]>(cards);
});
