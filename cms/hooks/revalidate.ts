import { revalidateTag } from 'next/cache';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload';

/**
 * Cache tag of everything the site reads from Payload. Content is small and
 * linked (a page shows FAQs, logos, apps and images), so any change refreshes
 * all of it: no dependency can be missed.
 */
export const CMS_CACHE_TAG = 'cms';

/** Set `context: { disableRevalidate: true }` when writing outside Next.js (scripts). */
function revalidateContent(context: Record<string, unknown>): void {
  if (context.disableRevalidate) return;
  // Expire now rather than serve stale once: editors expect the next visit to show their change.
  revalidateTag(CMS_CACHE_TAG, { expire: 0 });
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  revalidateContent(req.context);
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidateContent(req.context);
  return doc;
};

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = ({ doc, req }) => {
  revalidateContent(req.context);
  return doc;
};

/** Refreshes the site when content changes. */
export const revalidateContentHooks = {
  afterChange: [revalidateAfterChange],
  afterDelete: [revalidateAfterDelete],
};
