import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { allPhotos, homeStrip } from "@/data/gallery";
import { href, locales } from "@/i18n/config";

/**
 * Served at /sitemap.xml: submit this URL in Google Search Console and Bing Webmaster Tools.
 * Every page is listed in French and English, each with its hreflang alternates.
 * Update `lastModified` whenever content changes so search engines re-crawl.
 */
const lastModified = "2026-12-11";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; images?: string[] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", images: ["/brand/ofm-logo.png", "/images/pastor-preaching.jpg", ...homeStrip.map((p) => p.src)] },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly", images: ["/images/apostle-suleman.jpg", "/images/pastor.jpg", "/images/pastor-stage.jpg"] },
  { path: "/gallery", priority: 0.7, changeFrequency: "monthly", images: allPhotos.map((p) => p.src) },
  { path: "/watch-live", priority: 0.7, changeFrequency: "monthly" },
  { path: "/give", priority: 0.5, changeFrequency: "yearly" },
];

const abs = (p: string) => new URL(p, site.url).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((r) =>
    locales.map((lang) => ({
      url: abs(href(lang, r.path)),
      lastModified,
      changeFrequency: r.changeFrequency,
      priority: lang === "fr" ? r.priority : Math.round(r.priority * 90) / 100,
      alternates: {
        languages: {
          "fr-BJ": abs(href("fr", r.path)),
          en: abs(href("en", r.path)),
          "x-default": abs(href("fr", r.path)),
        },
      },
      ...(r.images ? { images: [...new Set(r.images)].map(abs) } : {}),
    })),
  );
}
