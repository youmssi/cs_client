import type { Locale } from '../../../lib/constants';

/** The same value written once per locale. */
export type Localized<T> = Record<Locale, T>;

export type Json = Record<string, unknown>;

export interface Seo {
  meta_title: string;
  meta_description: string;
  keywords: string;
}
