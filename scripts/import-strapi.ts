/**
 * One-off import of the Strapi content (cs_cms) into Payload.
 *
 *   STRAPI_URL=http://127.0.0.1:1337 STRAPI_TOKEN=… [IMPORT_REPLACE=1] pnpm payload run scripts/import-strapi.ts
 *
 * Reads the Strapi REST API, downloads the images the content uses, and writes
 * pages, product pages, apps, FAQs, logos, media and the site global through
 * the Payload local API. With IMPORT_REPLACE=1, existing content (not users) is
 * deleted first; without it, the import stops if content already exists.
 */
import { getPayload, type Payload } from 'payload';
import config from '../payload.config';
import { LOCALES } from '../lib/constants';

/**
 * Writes happen outside Next.js: there is no page cache to refresh. A new
 * object per call, because Payload keeps per-operation state in it (the
 * storage plugin stores the uploaded file there).
 */
function context(): Record<string, unknown> {
  return { disableRevalidate: true };
}

type Json = Record<string, unknown>;
const CONTENT_COLLECTIONS = ['pages', 'product-pages', 'apps', 'faqs', 'logos', 'media'] as const;

/** Strapi keys that have no meaning in Payload. */
const DROPPED_KEYS = new Set(['id', 'documentId', 'createdAt', 'updatedAt', 'publishedAt', 'locale', 'localizations']);

/** Strapi field names that changed in the Payload model. */
const RENAMED_KEYS: Record<string, string> = {
  URL: 'url',
  CTAs: 'ctas',
  metaTitle: 'meta_title',
  metaDescription: 'meta_description',
  metaImage: 'meta_image',
  metaRobots: 'meta_robots',
  canonicalURL: 'canonical_url',
  dynamic_zone: 'layout',
  left_navbar_items: 'left_items',
  right_navbar_items: 'right_items',
  social_media_links: 'social_links',
};

/** SEO fields the Payload model no longer has. */
const DROPPED_SEO_KEYS = new Set(['structuredData', 'metaViewport']);

/** Relation fields and the collection they point to. */
const RELATION_FIELDS: Record<string, 'faqs' | 'logos' | 'apps'> = { faqs: 'faqs', logos: 'logos', apps: 'apps' };

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

const STRAPI_URL = requireEnv('STRAPI_URL').replace(/\/$/, '');
const STRAPI_TOKEN = requireEnv('STRAPI_TOKEN');

async function strapi<T>(path: string): Promise<T> {
  const response = await fetch(`${STRAPI_URL}${path}`, { headers: { Authorization: `Bearer ${STRAPI_TOKEN}` } });
  if (!response.ok) throw new Error(`Strapi ${path}: ${response.status} ${response.statusText}`);
  return (await response.json()) as T;
}

/** Strapi answers 404 when a document has no version in this locale. */
async function strapiOptional<T>(path: string): Promise<T | null> {
  const response = await fetch(`${STRAPI_URL}${path}`, { headers: { Authorization: `Bearer ${STRAPI_TOKEN}` } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Strapi ${path}: ${response.status} ${response.statusText}`);
  return (await response.json()) as T;
}

const isObject = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value);
const isMedia = (value: unknown): value is Json => isObject(value) && typeof value.mime === 'string' && typeof value.url === 'string';

class Importer {
  /** Strapi file id → Payload media id. */
  private media = new Map<number, number>();
  /** Strapi documentId → Payload id, per collection. */
  private ids = { faqs: new Map<string, number>(), logos: new Map<string, number>(), apps: new Map<string, number>() };

  constructor(private payload: Payload) {}

  private log(message: string) {
    this.payload.logger.info(`[import] ${message}`);
  }

  async ensureEmpty(replace: boolean) {
    for (const collection of CONTENT_COLLECTIONS) {
      const { totalDocs } = await this.payload.count({ collection });
      if (totalDocs === 0) continue;
      if (!replace) throw new Error(`Collection ${collection} is not empty. Set IMPORT_REPLACE=1 to overwrite.`);
      await this.payload.delete({ context: context(), collection, where: { id: { exists: true } } });
      this.log(`emptied ${collection} (${totalDocs})`);
    }
  }

  /** Downloads a Strapi file once and returns its Payload media id. */
  async importMedia(file: Json, alt?: string): Promise<number> {
    const strapiId = file.id as number;
    const known = this.media.get(strapiId);
    if (known) return known;

    const url = file.url as string;
    const response = await fetch(url.startsWith('http') ? url : `${STRAPI_URL}${url}`);
    if (!response.ok) throw new Error(`Download ${url}: ${response.status}`);
    const data = Buffer.from(await response.arrayBuffer());

    const doc = await this.payload.create({
      context: context(),
      collection: 'media',
      locale: 'fr',
      data: { alt: (file.alternativeText as string | null) || alt || null },
      file: { data, mimetype: file.mime as string, name: file.name as string, size: data.length },
    });
    this.media.set(strapiId, doc.id);
    this.log(`media ${file.name as string} → ${doc.id}`);
    return doc.id;
  }

  /** Imports every media object found anywhere in a value, so convert() can be synchronous. */
  async collectMedia(value: unknown): Promise<void> {
    if (Array.isArray(value)) {
      for (const item of value) await this.collectMedia(item);
    } else if (isMedia(value)) {
      await this.importMedia(value);
    } else if (isObject(value)) {
      for (const child of Object.values(value)) await this.collectMedia(child);
    }
  }

  /** Converts a Strapi value to the Payload shape: renames, media and relation ids, cleanup. */
  convert(value: unknown, key?: string): unknown {
    if (Array.isArray(value)) {
      const relation = key ? RELATION_FIELDS[key] : undefined;
      if (relation) return value.map((item) => this.relationId(relation, item)).filter((id) => id !== undefined);
      return value.map((item) => this.convert(item));
    }
    if (isMedia(value)) return this.media.get(value.id as number);
    if (!isObject(value)) return value === '' ? null : value;

    const out: Json = {};
    for (const [rawKey, child] of Object.entries(value)) {
      if (DROPPED_KEYS.has(rawKey) || DROPPED_SEO_KEYS.has(rawKey)) continue;
      if (rawKey === '__component') {
        out.blockType = (child as string).split('.')[1];
        continue;
      }
      const name = RENAMED_KEYS[rawKey] ?? rawKey;
      const converted = this.convert(child, name);
      // Empty Strapi values are left unset, so Payload applies its defaults (a null group is invalid).
      if (converted !== null && converted !== undefined) out[name] = converted;
    }
    return out;
  }

  private relationId(collection: 'faqs' | 'logos' | 'apps', item: unknown): number | undefined {
    if (!isObject(item)) return undefined;
    const id = this.ids[collection].get(item.documentId as string);
    if (id === undefined) this.log(`warning: ${collection} ${String(item.documentId)} not imported, link dropped`);
    return id;
  }

  /** Logos are not localized: one document per Strapi documentId, from the API and from the content. */
  async importLogos(fromContent: Json[]) {
    const listed = await strapi<{ data: Json[] }>('/api/logos?populate=*&pagination[pageSize]=100');
    const byDocument = new Map<string, Json>();
    for (const logo of [...listed.data, ...fromContent]) byDocument.set(logo.documentId as string, logo);

    for (const logo of byDocument.values()) {
      if (!isMedia(logo.image)) {
        this.log(`warning: logo ${String(logo.company)} has no image, skipped`);
        continue;
      }
      const image = await this.importMedia(logo.image, logo.company as string);
      const doc = await this.payload.create({ context: context(), collection: 'logos', data: { company: logo.company as string, image } });
      this.ids.logos.set(logo.documentId as string, doc.id);
    }
    this.log(`logos: ${this.ids.logos.size}`);
  }

  /** Localized collections: create in the first locale found, then add the other locale. */
  async importLocalized(collection: 'faqs' | 'apps', pick: (doc: Json) => Json) {
    for (const locale of LOCALES) {
      const { data } = await strapi<{ data: Json[] }>(`/api/${collection}?locale=${locale}&populate=*&pagination[pageSize]=100`);
      for (const item of data) {
        await this.collectMedia(item);
        const fields = this.convert(pick(item)) as Json;
        const existing = this.ids[collection].get(item.documentId as string);
        if (existing) {
          await this.payload.update({ context: context(), collection, id: existing, locale, data: fields });
        } else {
          const doc = await this.payload.create({ context: context(), collection, locale, data: fields as never });
          this.ids[collection].set(item.documentId as string, doc.id);
        }
      }
    }
    this.log(`${collection}: ${this.ids[collection].size}`);
  }

  /** Pages and product pages: one document per slug, layout and SEO per locale. */
  async importPages(collection: 'pages' | 'product-pages', endpoint: string) {
    const ids = new Map<string, number>();
    for (const locale of LOCALES) {
      const pages = (await strapiOptional<Json[]>(`/api/${endpoint}/clean?locale=${locale}`)) ?? [];
      for (const page of pages) {
        await this.collectMedia(page);
        const fields = this.convert(page) as Json;
        const slug = page.slug as string;
        const existing = ids.get(slug);
        if (existing) {
          await this.payload.update({ context: context(), collection, id: existing, locale, data: fields });
        } else {
          const doc = await this.payload.create({ context: context(), collection, locale, data: fields as never });
          ids.set(slug, doc.id);
        }
        this.log(`${collection} ${slug} (${locale})`);
      }
    }
  }

  async importSite() {
    for (const locale of LOCALES) {
      const site = await strapi<Json>(`/api/global/clean?locale=${locale}`);
      await this.collectMedia(site);
      const navbar = site.navbar as Json;
      const footer = site.footer as Json;
      const logoId = (logo: unknown) => (isObject(logo) ? this.ids.logos.get(logo.documentId as string) : undefined);
      const data = this.convert({ seo: site.seo, navbar, footer }) as Json;
      (data.navbar as Json).logo = logoId(navbar?.logo);
      (data.footer as Json).logo = logoId(footer?.logo);
      for (const link of ((data.footer as Json).social_links as Json[] | undefined) ?? []) delete link.target;
      await this.payload.updateGlobal({ context: context(), slug: 'site', locale, data });
      this.log(`site (${locale})`);
    }
  }

  /** Logos referenced by the content but possibly unpublished in Strapi. */
  async logosInContent(): Promise<Json[]> {
    const found: Json[] = [];
    const walk = (value: unknown, key?: string) => {
      if (Array.isArray(value)) value.forEach((item) => walk(item, key));
      else if (isObject(value)) {
        if (key === 'logos' || key === 'logo') found.push(value);
        for (const [childKey, child] of Object.entries(value)) walk(child, childKey);
      }
    };
    for (const locale of LOCALES) {
      walk(await strapi<Json>(`/api/global/clean?locale=${locale}`));
      walk(await strapi<Json[]>(`/api/page/clean?locale=${locale}`));
      walk(await strapiOptional<Json[]>(`/api/product-page/clean?locale=${locale}`));
    }
    return found.filter((logo) => typeof logo.documentId === 'string' && 'company' in logo);
  }
}

const APP_FIELDS = ['name', 'slug', 'tagline', 'description', 'logo', 'external_url', 'category', 'is_saas', 'is_on_premise', 'is_hybrid', 'sort_order', 'featured'];
const FAQ_FIELDS = ['question', 'answer'];

const pickFields = (fields: string[]) => (doc: Json) => Object.fromEntries(fields.filter((field) => field in doc).map((field) => [field, doc[field]]));

async function main() {
  const payload = await getPayload({ config });
  const importer = new Importer(payload);

  await importer.ensureEmpty(process.env.IMPORT_REPLACE === '1');
  await importer.importLogos(await importer.logosInContent());
  await importer.importLocalized('faqs', pickFields(FAQ_FIELDS));
  await importer.importLocalized('apps', pickFields(APP_FIELDS));
  await importer.importPages('pages', 'page');
  await importer.importPages('product-pages', 'product-page');
  await importer.importSite();

  payload.logger.info('[import] done');
  process.exit(0);
}

// `payload run` exits once this module has loaded, so the import runs at the top level.
try {
  await main();
} catch (error) {
  console.error(error);
  process.exit(1);
}
