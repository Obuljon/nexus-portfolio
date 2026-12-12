import { NextResponse, type NextRequest } from "next/server";

// Kept local on purpose: proxy runs separately from render code. Must match lib/types `locales`.
const LOCALES = new Set(["en", "ru", "uz"]);
export const LOCALE_HEADER = "x-nexus-locale";

/**
 * Exposes the URL locale to the root layout so the server-rendered <html lang> is correct
 * for crawlers. No redirects or rewrites; any client-sent value of the header is replaced.
 */
export function proxy(request: NextRequest) {
  const segment = request.nextUrl.pathname.split("/")[1] ?? "";
  const headers = new Headers(request.headers);
  headers.delete(LOCALE_HEADER);
  if (LOCALES.has(segment)) headers.set(LOCALE_HEADER, segment);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Pages only: skip API routes, Next internals, metadata files and static assets.
  matcher: ["/((?!api|_next|icon|apple-icon|robots.txt|sitemap.xml|resume|icons|.*\\..*).*)"],
};
