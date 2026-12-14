/**
 * Content of story CS-11: every MRVIN100 solution in the apps collection,
 * with logo, status, price, licence and key features in French and English,
 * and the apps page map listing them in order.
 *
 *   pnpm payload run scripts/content/cs-11.ts
 *
 * Run it after the CS-11 migration. Safe to run more than once: solutions and
 * logos are found by slug and file name, and every value is written, not
 * appended.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPayload, type Payload } from 'payload';
import config from '../../payload.config';
import { LOCALES, type Locale } from '../../lib/constants';
import { appsPageSeoDescription, mapHeader, solutions, type Solution } from './cs-11/solutions';

type Json = Record<string, unknown>;

const LOGO_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'cs-11', 'logos');

/** Block of the apps page that renders the map. */
const MAP_BLOCK = 'app-catalog';

/** Writes happen outside Next.js; a new object per call (Payload keeps state in it). */
function context(): Record<string, unknown> {
  return { disableRevalidate: true };
}

function log(message: string): void {
  console.log(`[cs-11] ${message}`);
}

async function mediaId(payload: Payload, filename: string): Promise<number | undefined> {
  const { docs } = await payload.find({ collection: 'media', where: { filename: { equals: filename } }, depth: 0, limit: 1 });
  return docs[0]?.id as number | undefined;
}

async function logoId(payload: Payload, solution: Solution): Promise<number> {
  const { logo } = solution;
  if ('existing' in logo) {
    const id = await mediaId(payload, logo.existing);
    if (!id) throw new Error(`image ${logo.existing} not found for ${solution.slug}`);
    return id;
  }

  let id = await mediaId(payload, logo.file);
  if (!id) {
    const created = await payload.create({
      context: context(),
      collection: 'media',
      locale: 'fr',
      data: { alt: logo.alt.fr },
      filePath: path.join(LOGO_DIR, logo.file),
    });
    id = created.id as number;
    log(`image ${logo.file} uploaded`);
  }
  for (const locale of LOCALES) {
    await payload.update({ context: context(), collection: 'media', id, locale, data: { alt: logo.alt[locale] } });
  }
  return id;
}

async function upsertSolution(payload: Payload, solution: Solution, order: number): Promise<number> {
  const { text, ...fields } = solution;
  const shared = { ...fields, logo: await logoId(payload, solution), sort_order: order, featured: true };

  const { docs } = await payload.find({ collection: 'apps', where: { slug: { equals: solution.slug } }, depth: 0, limit: 1 });
  let id = docs[0]?.id as number | undefined;
  if (!id) {
    const created = await payload.create({
      context: context(),
      collection: 'apps',
      locale: 'fr',
      data: { ...shared, ...text.fr } as never,
    });
    id = created.id as number;
  }
  for (const locale of LOCALES) {
    await payload.update({
      context: context(),
      collection: 'apps',
      id,
      locale,
      data: { ...shared, ...text[locale] } as never,
    });
  }
  return id;
}

async function appsPage(payload: Payload, appIds: number[]): Promise<void> {
  for (const locale of LOCALES) {
    const { docs } = await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'apps' } },
      locale,
      fallbackLocale: false,
      depth: 0,
      limit: 1,
    });
    const page = docs[0] as unknown as Json | undefined;
    if (!page) throw new Error('apps page not found');

    const layout = structuredClone(page.layout as Json[]);
    const block = layout.find((item) => item.blockType === MAP_BLOCK);
    if (!block) throw new Error(`apps page (${locale}) has no ${MAP_BLOCK} block`);
    block.apps = appIds;
    block.header_section = { ...((block.header_section as Json | null) ?? {}), ...mapHeader[locale as Locale] };

    const seo = { ...((page.seo as Json | null) ?? {}), meta_description: appsPageSeoDescription[locale as Locale] };
    await payload.update({
      context: context(),
      collection: 'pages',
      id: page.id as number,
      locale,
      data: { layout, seo } as never,
    });
    log(`apps page (${locale})`);
  }
}

async function main(): Promise<void> {
  const payload = await getPayload({ config });
  const ids: number[] = [];
  for (const [index, solution] of solutions.entries()) {
    ids.push(await upsertSolution(payload, solution, index + 1));
    log(`solution ${solution.slug}`);
  }
  await appsPage(payload, ids);
  log('done');
  process.exit(0);
}

try {
  await main();
} catch (error) {
  console.error('[cs-11] failed:', error);
  process.exit(1);
}
