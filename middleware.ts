import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { LOCALES, DEFAULT_LOCALE } from '@/lib/constants';

function getLocale(request: NextRequest): string {
  const acceptLanguage = request.headers.get('accept-language');
  if (acceptLanguage) {
    const preferred = acceptLanguage.split(',')[0]?.split(';')[0]?.split('-')[0]?.toLowerCase();
    const matched = (LOCALES as readonly string[]).find((l) => l === preferred);
    if (matched) return matched;
  }
  return DEFAULT_LOCALE;
}

/*
 * Kept as `middleware` (deprecated in Next 16 in favour of `proxy`) on purpose:
 * `proxy` runs on Node.js, which OpenNext supports on Cloudflare only as an
 * experiment, while `middleware` runs on the edge runtime it supports fully.
 */
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (
    pathname.startsWith('/api/') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/static/') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const pathnameHasLocale = (LOCALES as readonly string[]).some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    const currentLocale = pathname.split('/')[1] ?? DEFAULT_LOCALE;
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-locale', currentLocale);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // The Payload admin (/admin) is not localized.
  matcher: ['/((?!api|admin|_next|static|.*\\..*).*)'],
};
