/**
 * Content corrections of story CS-10: image alternative texts, product
 * labels and French wording.
 *
 *   pnpm payload run scripts/content/cs-10.ts
 *
 * Run it after the CS-10 migration. Safe to run more than once: every value
 * is written, not appended. Images and pages are found by file name and slug.
 */
import { getPayload, type Payload } from 'payload';
import config from '../../payload.config';
import { LOCALES } from '../../lib/constants';
import { mediaAlt } from './cs-10/media';
import { complianceTags } from './cs-10/products';
import { frenchWording } from './cs-10/wording';

/** Writes happen outside Next.js; a new object per call (Payload keeps state in it). */
function context(): Record<string, unknown> {
  return { disableRevalidate: true };
}

function log(message: string): void {
  console.log(`[cs-10] ${message}`);
}

async function findId(payload: Payload, collection: 'media' | 'product-pages', field: string, value: string) {
  const { docs } = await payload.find({ collection, where: { [field]: { equals: value } }, depth: 0, limit: 1 });
  return docs[0]?.id;
}

async function media(payload: Payload): Promise<void> {
  for (const [filename, alt] of Object.entries(mediaAlt)) {
    const id = await findId(payload, 'media', 'filename', filename);
    if (!id) {
      log(`image ${filename} not found, skipped`);
      continue;
    }
    for (const locale of LOCALES) {
      await payload.update({ context: context(), collection: 'media', id, locale, data: { alt: alt[locale] } });
    }
    log(`image ${filename}`);
  }
}

async function productTags(payload: Payload): Promise<void> {
  for (const [slug, tags] of Object.entries(complianceTags)) {
    const id = await findId(payload, 'product-pages', 'slug', slug);
    if (!id) throw new Error(`product page ${slug} not found`);
    for (const locale of LOCALES) {
      await payload.update({
        context: context(),
        collection: 'product-pages',
        id,
        locale,
        data: { compliance_tags: tags[locale] },
      });
    }
    log(`product ${slug} labels`);
  }
}

/** Replaces phrases in every string of a layout; a phrase already replaced is left alone. */
function replaceText(value: unknown, pairs: Array<[string, string]>): unknown {
  if (typeof value === 'string') return pairs.reduce((text, [from, to]) => text.replaceAll(from, to), value);
  if (Array.isArray(value)) return value.map((item) => replaceText(item, pairs));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, replaceText(item, pairs)]));
  }
  return value;
}

async function wording(payload: Payload): Promise<void> {
  for (const [slug, pairs] of Object.entries(frenchWording)) {
    const { docs } = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      locale: 'fr',
      fallbackLocale: false,
      depth: 0,
      limit: 1,
    });
    const page = docs[0];
    if (!page?.layout) throw new Error(`page ${slug} has no French layout`);
    const layout = replaceText(page.layout, pairs);
    if (JSON.stringify(layout) === JSON.stringify(page.layout)) {
      log(`page ${slug} wording already correct`);
      continue;
    }
    await payload.update({
      context: context(),
      collection: 'pages',
      id: page.id,
      locale: 'fr',
      data: { layout } as never,
    });
    log(`page ${slug} wording`);
  }
}

async function main(): Promise<void> {
  const payload = await getPayload({ config });
  await media(payload);
  await productTags(payload);
  await wording(payload);
  log('done');
  process.exit(0);
}

try {
  await main();
} catch (error) {
  console.error('[cs-10] failed:', error);
  process.exit(1);
}
