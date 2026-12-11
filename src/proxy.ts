import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * Sends visitors who arrive without a language in the URL (e.g. "/" or "/services")
 * to the French or English version, based on their browser language. French is the default.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  const accept = request.headers.get("accept-language") ?? "";
  const prefersEnglish = /^en\b/i.test(accept.trim()) && !/\bfr\b/i.test(accept.split(",")[0]);
  const lang = prefersEnglish ? "en" : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, files with an extension (images, robots.txt, sitemap.xml, llms.txt...) and metadata routes
  matcher: ["/((?!_next|api|.*\\..*|opengraph-image|icon|apple-icon|manifest).*)"],
};
