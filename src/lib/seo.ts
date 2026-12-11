import type { Metadata } from "next";
import { site, weeklyServices } from "@/data/site";
import { href, locales, ogLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";

export const abs = (p: string) => new URL(p, site.url).toString();

type PageMetaInput = {
  lang: Locale;
  /** path without the locale, e.g. "/services" */
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  /** use the title as-is, without the site-name suffix */
  absoluteTitle?: boolean;
};

/**
 * Title, description, canonical URL, hreflang alternates (fr / en / x-default),
 * Open Graph and Twitter tags for one page in one language.
 */
export function pageMeta({ lang, path, title, description, keywords = [], absoluteTitle }: PageMetaInput): Metadata {
  const t = getDictionary(lang);
  const url = href(lang, path);
  const social = absoluteTitle ? title : `${title} | ${site.shortName}`;
  const image = `/${lang}/opengraph-image`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...keywords, ...t.meta.keywords],
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l === "fr" ? "fr-BJ" : "en", href(l, path)])),
        "x-default": href("fr", path),
      },
    },
    openGraph: {
      title: social,
      description,
      url,
      type: "website",
      siteName: site.name,
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      images: [{ url: image, width: 1200, height: 630, alt: social }],
    },
    twitter: { card: "summary_large_image", title: social, description, images: [image] },
  };
}

/** schema.org Church: shown on every page so Google understands who and where we are. */
export function churchJsonLd(lang: Locale) {
  const t = getDictionary(lang);
  const { address, contact, socials } = site;
  return {
    "@context": "https://schema.org",
    "@type": "Church",
    "@id": `${site.url}/#church`,
    name: site.name,
    alternateName: [site.shortName, `${site.shortName} ${site.branch}`, "OFM Agata Porto-Novo", "Omega Fire Ministries Agata"],
    description: t.meta.siteDescription,
    url: abs(href(lang)),
    logo: abs("/brand/ofm-logo.png"),
    image: [abs("/images/pastor-preaching.jpg"), abs("/images/congregation.jpg"), abs("/brand/ofm-logo.png")],
    inLanguage: ["fr", "en"],
    address: {
      "@type": "PostalAddress",
      streetAddress: address.landmark[lang],
      addressLocality: address.city,
      addressRegion: address.region,
      ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      addressCountry: address.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: address.geo.lat, longitude: address.geo.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.mapsQuery)}`,
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    openingHoursSpecification: weeklyServices.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${s.dayOfWeek}`,
      opens: s.start,
      closes: s.end,
    })),
    employee: { "@type": "Person", name: site.pastor.name, jobTitle: t.home.pastorRole, image: abs(site.pastor.photo), sameAs: [site.pastor.facebook] },
    founder: { "@type": "Person", name: site.apostle.name },
    parentOrganization: {
      "@type": "Organization",
      name: "Omega Fire Ministries International",
      url: site.hq.website,
      address: site.hq.address,
    },
    sameAs: [socials.facebook, socials.youtube, socials.instagram, socials.tiktok].filter(Boolean),
  };
}

export function websiteJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: site.shortName,
    url: abs(href(lang)),
    inLanguage: lang === "fr" ? "fr-BJ" : "en",
    publisher: { "@id": `${site.url}/#church` },
  };
}

export function faqJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getDictionary(lang).faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(lang: Locale, items: { name: string; path: string }[]) {
  const t = getDictionary(lang);
  const all = [{ name: t.nav.home, path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(href(lang, it.path)),
    })),
  };
}

export function apostleJsonLd() {
  const a = site.apostle;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: a.name,
    alternateName: [a.fullTitle, "The Restoration Apostle"],
    birthDate: "1971-03-24",
    jobTitle: "Founder and General Overseer, Omega Fire Ministries International",
    spouse: { "@type": "Person", name: a.wife },
    image: abs(a.photo),
    worksFor: { "@type": "Organization", name: "Omega Fire Ministries International", url: site.hq.website },
    sameAs: ["https://en.wikipedia.org/wiki/Johnson_Suleman"],
  };
}

export function galleryJsonLd(lang: Locale, title: string, photos: { src: string; alt: { fr: string; en: string } }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: title,
    url: abs(href(lang, "/gallery")),
    about: { "@id": `${site.url}/#church` },
    image: photos.map((p) => ({
      "@type": "ImageObject",
      contentUrl: abs(p.src),
      caption: p.alt[lang],
      creditText: site.name,
      copyrightNotice: site.name,
    })),
  };
}
