/**
 * Public origin of the site, without a trailing slash. Every canonical URL,
 * hreflang alternate, sitemap entry and structured-data URL is built from it,
 * so it must be the host the site is actually served from.
 */
function readSiteUrl(): string {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) throw new Error('Missing required environment variable: NEXT_PUBLIC_SITE_URL');
  return value.replace(/\/+$/, '');
}

export const SITE_URL = readSiteUrl();

/** Absolute URL for a path on this site; absolute URLs are returned unchanged. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
