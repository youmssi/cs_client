import { ANCHORS } from '@/lib/constants';

export interface ContactPhone {
  /** Short country label shown next to the number, e.g. "GN". */
  label: string;
  /** Number in international format, e.g. "+224614179276". */
  number: string;
}

export interface BookingConfig {
  /** Default booking page, used for "#contact" links and generic buttons. */
  defaultUrl: string;
  email: string;
  phones: ContactPhone[];
  /** WhatsApp number in international format; empty hides the WhatsApp option. */
  whatsapp: string;
}

/**
 * Parses "GN:+224614179276,CM:+237658778110" into labelled numbers.
 * Entries without a label keep the number alone.
 */
export function parsePhones(raw: string): ContactPhone[] {
  return raw
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const separator = entry.indexOf(':');
      if (separator === -1) return { label: '', number: entry };
      return { label: entry.slice(0, separator).trim(), number: entry.slice(separator + 1).trim() };
    })
    .filter((phone) => phone.number.length > 0);
}

function digitsOnly(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function telHref(phone: string): string {
  return `tel:+${digitsOnly(phone)}`;
}

export function whatsappHref(phone: string, message: string): string {
  return `https://wa.me/${digitsOnly(phone)}?text=${encodeURIComponent(message)}`;
}

/** "+224614179276" → "+224 614 179 276", for display only. */
export function formatPhone(phone: string): string {
  const digits = digitsOnly(phone);
  const country = digits.slice(0, 3);
  const rest = digits.slice(3).replace(/(\d{3})(?=\d)/g, '$1 ');
  return `+${country} ${rest}`.trim();
}

function originOf(url: string): string | null {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

const CONTACT_ANCHORS = new Set([`#${ANCHORS.CONTACT}`, `/#${ANCHORS.CONTACT}`]);

/**
 * Returns the booking page a link should open in the booking dialog, or null
 * when the link is an ordinary link. A link opens the dialog when it targets
 * the contact anchor or a page on the same host as the default booking page.
 */
export function resolveBookingUrl(href: string | null | undefined, config: BookingConfig): string | null {
  if (!href) return null;
  if (CONTACT_ANCHORS.has(href)) return config.defaultUrl;
  const bookingOrigin = originOf(config.defaultUrl);
  if (bookingOrigin && originOf(href) === bookingOrigin) return href;
  return null;
}

export interface EmbedTarget {
  /** Booking host, e.g. "https://cal.com". */
  origin: string;
  /** Booking page relative to the host, e.g. "mrvin100/discovery". */
  link: string;
}

/** Splits a booking page address into what the inline embed needs. */
export function embedTarget(bookingUrl: string): EmbedTarget {
  const url = new URL(bookingUrl);
  return { origin: url.origin, link: `${url.pathname.replace(/^\/+|\/+$/g, '')}${url.search}` };
}
