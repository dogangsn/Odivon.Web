import { NextResponse, type NextRequest } from 'next/server';

const CANONICAL_HOST = 'odivon.com';

/**
 * Cleans up junk URLs that Google reports as 404 in Search Console.
 *
 * Googlebot reads the React Server Components data inlined in every page and
 * picks up fragments such as "$", "&" or "/urunler/<slug>:<id>" as links.
 * Those addresses never existed; this sends them (and the www host) to the
 * real page with a permanent redirect so they leave the 404 report.
 */
export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const host = (request.headers.get('host') ?? url.host).toLowerCase();
  let changed = false;

  let pathname = url.pathname;
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    // Keep the raw path when it cannot be decoded.
  }

  const kept: string[] = [];
  for (const segment of pathname.split('/').filter(Boolean)) {
    // "$", "&", "$L1"... come from the RSC payload, never from a real page.
    if (/^[$&]/.test(segment) || !/[\p{L}\p{N}]/u.test(segment)) {
      changed = true;
      break;
    }
    // "odivon-rent-a-car:s3gz6" -> "odivon-rent-a-car"
    const colon = segment.indexOf(':');
    if (colon > 0) {
      kept.push(segment.slice(0, colon));
      changed = true;
      break;
    }
    kept.push(segment);
  }

  if (host === `www.${CANONICAL_HOST}`) changed = true;
  if (!changed) return NextResponse.next();

  const target = new URL(`/${kept.join('/')}`, `https://${CANONICAL_HOST}`);
  target.search = url.search;
  return NextResponse.redirect(target, 301);
}

export const config = {
  matcher: ['/((?!_next/|api/).*)'],
};
