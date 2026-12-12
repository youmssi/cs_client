import 'server-only';

/**
 * Payload documents → the content shape the components read (`types/`).
 *
 * The components were written against Strapi; the Payload model keeps the same
 * structure with a few renames (see CS-7). This is the exact inverse of
 * `scripts/import-strapi.ts`, applied recursively.
 */

type Json = Record<string, unknown>;

const RENAMED_KEYS: Record<string, string> = {
  url: 'URL',
  ctas: 'CTAs',
  meta_title: 'metaTitle',
  meta_description: 'metaDescription',
  meta_image: 'metaImage',
  meta_robots: 'metaRobots',
  canonical_url: 'canonicalURL',
  layout: 'dynamic_zone',
  left_items: 'left_navbar_items',
  right_items: 'right_navbar_items',
  social_links: 'social_media_links',
};

/** Payload bookkeeping the components never read. */
const DROPPED_KEYS = new Set(['blockName', 'createdAt', 'updatedAt', 'prefix']);

/** Block slugs whose component lives outside `dynamic-zone`. */
const BLOCK_NAMESPACES: Record<string, string> = { story: 'blocks' };

function isObject(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isMedia(value: Json): boolean {
  return typeof value.filename === 'string' && typeof value.mimeType === 'string';
}

function toMedia(media: Json): Json {
  return {
    id: media.id,
    name: media.filename,
    alternativeText: media.alt ?? null,
    width: media.width ?? null,
    height: media.height ?? null,
    mime: media.mimeType,
    url: media.url,
  };
}

export function toFront<T>(value: unknown): T {
  return convert(value) as T;
}

function convert(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(convert);
  if (!isObject(value)) return value;
  if (isMedia(value)) return toMedia(value);

  const out: Json = {};
  for (const [key, child] of Object.entries(value)) {
    if (DROPPED_KEYS.has(key)) continue;
    if (key === 'blockType') {
      const slug = child as string;
      out.__component = `${BLOCK_NAMESPACES[slug] ?? 'dynamic-zone'}.${slug}`;
      continue;
    }
    out[RENAMED_KEYS[key] ?? key] = convert(child);
  }
  return out;
}
