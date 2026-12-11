import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/big-shoulders-display";
import "@fontsource-variable/instrument-sans/wght.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion, motionBootScript } from "@/components/Motion";
import { JsonLd } from "@/components/ui";
import { site, telHref } from "@/data/site";
import { hasLocale, locales, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { navFor } from "@/i18n/nav";
import { churchJsonLd, websiteJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#08070b",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.siteTitle, template: `%s | ${site.shortName}` },
    description: t.meta.siteDescription,
    applicationName: site.name,
    authors: [{ name: site.name }],
    creator: site.name,
    publisher: site.name,
    category: "religion",
    formatDetection: { telephone: true, address: true, email: true },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: { siteName: site.name, locale: ogLocale[lang], type: "website" },
    other: {
      "geo.region": "BJ-OU",
      "geo.placename": "Porto-Novo",
      "geo.position": `${site.address.geo.lat};${site.address.geo.lng}`,
      ICBM: `${site.address.geo.lat}, ${site.address.geo.lng}`,
    },
    appleWebApp: { title: site.shortName, capable: true, statusBarStyle: "black-translucent" },
    // TODO(launch): paste the codes from Google Search Console and Bing Webmaster Tools
    // verification: { google: "GOOGLE_CODE", other: { "msvalidate.01": "BING_CODE" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const nav = navFor(lang);

  return (
    <html lang={lang === "fr" ? "fr-BJ" : "en"} className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ember focus:px-5 focus:py-3 focus:text-white"
        >
          {t.nav.skip}
        </a>
        <JsonLd data={[churchJsonLd(lang), websiteJsonLd(lang)]} />
        <Header
          lang={lang}
          nav={nav.main}
          give={nav.give}
          phone={site.contact.phone}
          phoneHref={telHref(site.contact.phone)}
          address={`${site.address.landmark[lang]}, ${site.address.city}`}
          labels={{
            menu: t.common.menu,
            openMenu: t.nav.openMenu,
            closeMenu: t.nav.closeMenu,
            language: t.nav.language,
            switchTo: t.nav.switchTo,
            home: `${site.name} · ${t.nav.home}`,
          }}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} links={[{ href: `/${lang}`, label: t.nav.home }, ...nav.main, nav.give]} />
        <Motion />
      </body>
    </html>
  );
}
