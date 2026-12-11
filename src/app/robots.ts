import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * Served at /robots.txt.
 * Lets every search engine (and AI search assistants) crawl the whole site, and points them to the sitemap.
 * CSS/JS under /_next are deliberately NOT blocked: Google needs them to render and rank pages properly.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ["Googlebot", "Googlebot-Image", "Bingbot"], allow: "/" },
    ],
    sitemap: new URL("/sitemap.xml", site.url).toString(),
    host: site.url,
  };
}
