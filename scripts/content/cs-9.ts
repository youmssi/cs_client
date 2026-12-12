/**
 * Content corrections of story CS-9, in French and English.
 *
 *   pnpm payload run scripts/content/cs-9.ts
 *
 * Safe to run more than once: every value is written, not appended. Images,
 * logos and FAQs are looked up in the target database, never by a fixed id.
 */
import { getPayload, type Payload } from 'payload';
import config from '../../payload.config';
import { LOCALES, type Locale } from '../../lib/constants';
import type { Json, Seo } from './cs-9/types';
import { faqs } from './cs-9/faqs';
import { footerDescription, siteSeo, socialLinks } from './cs-9/site';
import { homeLayout, homeSeo } from './cs-9/home';
import { privacy, privacySeo, terms, termsSeo } from './cs-9/legal';
import { storyFixes, storySeo } from './cs-9/story';
import { APPS_PAGE_BLOCKS, appEntries, appsPageSeo, appsPageText, appText } from './cs-9/apps';
import { products } from './cs-9/products';

/**
 * Writes happen outside Next.js: there is no page cache to refresh. A new
 * object per call, because Payload keeps per-operation state in it.
 */
function context(): Record<string, unknown> {
  return { disableRevalidate: true };
}

function log(message: string): void {
  console.log(`[cs-9] ${message}`);
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

/** Drops block and array row ids so Payload creates new rows for a copied layout. */
function withoutIds(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withoutIds);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Json)
        .filter(([key]) => key !== 'id')
        .map(([key, item]) => [key, withoutIds(item)]),
    );
  }
  return value;
}

/**
 * Sets `layout[0].header_section.heading` from the path `0.header_section.heading`.
 * Array rows must exist (a missing row means the page changed); group keys are created.
 */
function setPath(root: unknown[], path: string, value: string): void {
  const keys = path.split('.');
  let node: unknown = root;
  keys.forEach((key, i) => {
    const last = i === keys.length - 1;
    if (Array.isArray(node)) {
      const index = Number(key);
      if (!Number.isInteger(index) || index >= node.length) throw new Error(`No row ${key} in path ${path}`);
      if (last) node[index] = value;
      else node = node[index];
      return;
    }
    const object = node as Json;
    if (last) {
      object[key] = value;
      return;
    }
    if (object[key] === null || object[key] === undefined) object[key] = {};
    node = object[key];
  });
}

function applyText(layout: Json[], values: Record<string, string>): Json[] {
  const next = clone(layout);
  for (const [path, value] of Object.entries(values)) setPath(next, path, value);
  return next;
}

function assertBlocks(name: string, layout: Json[], expected: string[]): void {
  const actual = layout.map((block) => block.blockType);
  if (actual.join() !== expected.join()) {
    throw new Error(`${name}: expected blocks ${expected.join(', ')}, found ${actual.join(', ')}`);
  }
}

function seoValue(current: unknown, seo: Seo): Json {
  return { ...((current as Json | null) ?? {}), ...seo, canonical_url: null };
}

class Cs9 {
  constructor(private readonly payload: Payload) {}

  private async page(slug: string, locale: Locale): Promise<Json> {
    const { docs } = await this.payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      locale,
      depth: 0,
      limit: 1,
    });
    if (!docs[0]) throw new Error(`Page ${slug} not found`);
    return docs[0] as unknown as Json;
  }

  private async updatePage(id: number, locale: Locale, data: Json): Promise<void> {
    await this.payload.update({ context: context(), collection: 'pages', id, locale, data: data as never });
  }

  /** One FAQ set in both locales; returns the ids in display order. */
  async faqs(): Promise<number[]> {
    const ids: number[] = [];
    for (const faq of faqs) {
      const { docs } = await this.payload.find({
        collection: 'faqs',
        where: { question: { equals: faq.en.question } },
        locale: 'en',
        depth: 0,
        limit: 1,
      });
      let id = docs[0]?.id;
      if (!id) {
        const doc = await this.payload.create({ context: context(), collection: 'faqs', locale: 'en', data: faq.en });
        id = doc.id;
      }
      for (const locale of LOCALES) {
        await this.payload.update({ context: context(), collection: 'faqs', id, locale, data: faq[locale] });
      }
      ids.push(id);
    }
    log(`faqs: ${ids.length}`);
    return ids;
  }

  /** Deletes the FAQs the home pages no longer use. */
  async removeOldFaqs(keep: number[]): Promise<void> {
    const { docs } = await this.payload.delete({
      context: context(),
      collection: 'faqs',
      where: { id: { not_in: keep } },
    });
    log(`faqs removed: ${docs.length}`);
  }

  async site(): Promise<void> {
    for (const locale of LOCALES) {
      const current = (await this.payload.findGlobal({ slug: 'site', locale, depth: 0 })) as unknown as Json;
      const footer = (current.footer as Json | null) ?? {};
      await this.payload.updateGlobal({
        context: context(),
        slug: 'site',
        locale,
        data: {
          seo: seoValue(current.seo, siteSeo[locale]),
          footer: { ...footer, description: footerDescription[locale], social_links: socialLinks[locale] },
        } as never,
      });
      log(`site (${locale})`);
    }
  }

  async home(faqIds: number[]): Promise<void> {
    const pages = { fr: await this.page('home', 'fr'), en: await this.page('home', 'en') };
    const logos = LOCALES.map((locale) => (pages[locale].layout as Json[] | null) ?? [])
      .flat()
      .find((block) => block.blockType === 'social-proof')?.logos as number[] | undefined;
    if (!logos?.length) throw new Error('home: no reference logos found');

    for (const locale of LOCALES) {
      await this.updatePage(pages[locale].id as number, locale, {
        layout: homeLayout(locale, { logos, faqs: faqIds }),
        seo: seoValue(pages[locale].seo, homeSeo[locale]),
      });
      log(`home (${locale})`);
    }
  }

  async story(): Promise<void> {
    for (const locale of LOCALES) {
      const page = await this.page('story', locale);
      const layout = clone(page.layout as Json[]);
      const block = layout.find((item) => item.blockType === 'story');
      if (!block) throw new Error(`story (${locale}): no story block`);
      let content = String(block.content ?? '');
      for (const [from, to] of storyFixes[locale]) {
        if (content.includes(from)) content = content.replace(from, to);
        else if (!content.includes(to)) throw new Error(`story (${locale}): text not found: ${from}`);
      }
      block.content = content;
      await this.updatePage(page.id as number, locale, { layout, seo: seoValue(page.seo, storySeo[locale]) });
      log(`story (${locale})`);
    }
  }

  async legal(): Promise<void> {
    const pages = [
      { slug: 'terms', content: terms, seo: termsSeo },
      { slug: 'privacy', content: privacy, seo: privacySeo },
    ];
    for (const { slug, content, seo } of pages) {
      for (const locale of LOCALES) {
        const page = await this.page(slug, locale);
        await this.updatePage(page.id as number, locale, {
          layout: [{ blockType: 'story', content: content[locale] }],
          seo: seoValue(page.seo, seo[locale]),
        });
        log(`${slug} (${locale})`);
      }
    }
  }

  async appsPage(): Promise<void> {
    for (const locale of LOCALES) {
      const page = await this.page('apps', locale);
      const layout = page.layout as Json[];
      assertBlocks(`apps (${locale})`, layout, APPS_PAGE_BLOCKS);
      await this.updatePage(page.id as number, locale, {
        layout: applyText(layout, appsPageText[locale]),
        seo: seoValue(page.seo, appsPageSeo[locale]),
      });
      log(`apps page (${locale})`);
    }
  }

  async apps(): Promise<void> {
    for (const [slug, entry] of Object.entries(appEntries)) {
      const { docs } = await this.payload.find({ collection: 'apps', where: { slug: { equals: slug } }, depth: 0, limit: 1 });
      const app = docs[0];
      if (!app) throw new Error(`app ${slug} not found`);
      for (const locale of LOCALES) {
        await this.payload.update({
          context: context(),
          collection: 'apps',
          id: app.id,
          locale,
          data: { ...entry, ...appText[slug][locale] },
        });
      }
      log(`app ${slug}`);
    }
  }

  async productPages(): Promise<void> {
    for (const [slug, product] of Object.entries(products)) {
      const { docs } = await this.payload.find({
        collection: 'product-pages',
        where: { slug: { equals: slug } },
        locale: 'en',
        depth: 0,
        limit: 1,
      });
      const page = docs[0] as unknown as Json | undefined;
      if (!page) throw new Error(`product page ${slug} not found`);
      const id = page.id as number;
      const current = page.layout as Json[];
      assertBlocks(`product ${slug}`, current, product.blocks);

      // The French layout is rebuilt from the English one on every run.
      const layouts: Record<Locale, Json[]> = {
        en: applyText(current, product.layout.en),
        fr: [],
      };
      layouts.fr = applyText(withoutIds(layouts.en) as Json[], product.layout.fr);

      for (const locale of LOCALES) {
        const localized = locale === 'en' ? page : ((await this.payload.findByID({
          collection: 'product-pages',
          id,
          locale,
          depth: 0,
        })) as unknown as Json);
        await this.payload.update({
          context: context(),
          collection: 'product-pages',
          id,
          locale,
          data: {
            ...product.fields[locale],
            layout: layouts[locale],
            seo: seoValue(localized.seo, product.seo[locale]),
          } as never,
        });
        log(`product ${slug} (${locale})`);
      }
    }
  }
}

async function main(): Promise<void> {
  const payload = await getPayload({ config });
  const run = new Cs9(payload);

  const faqIds = await run.faqs();
  await run.site();
  await run.home(faqIds);
  await run.removeOldFaqs(faqIds);
  await run.story();
  await run.legal();
  await run.appsPage();
  await run.apps();
  await run.productPages();

  log('done');
  process.exit(0);
}

try {
  await main();
} catch (error) {
  console.error('[cs-9] failed:', error);
  process.exit(1);
}
