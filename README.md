# Omega Fire Ministries Porto-Novo: website

Bilingual (French by default, English) website for **OFM Porto-Novo**, Agata, Porto-Novo, Bénin, a branch of Omega Fire Ministries International (Apostle Johnson Suleman).

Built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Every page is pre-rendered as static HTML in both languages.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000 (opens /fr or /en depending on your browser language)
npm run build
npm start
```
Needs Node.js 20.9 or newer.

## Where things live
| What | Where |
|------|-------|
| Church facts (address, times, socials, pastor, giving) | `src/data/site.ts` |
| Every visible text, in French and English | `src/i18n/content.ts` |
| Pages | `src/app/[lang]/<page>/page.tsx` (about, services, watch-live, contact, give) |
| Language redirect (`/` → `/fr` or `/en`) | `src/proxy.ts` |
| Header (with FR/EN switch), footer, shared blocks | `src/components/` |
| SEO helpers and Google structured data | `src/lib/seo.ts` |
| Sitemap, robots, share image, manifest | `src/app/sitemap.ts`, `robots.ts`, `[lang]/opengraph-image.tsx`, `manifest.ts` |
| Colours and fonts (from the OFM logo) | `src/app/globals.css` (`@theme`) |

Outstanding details are listed in **PLACEHOLDERS.md**.

## SEO built in
- French and English versions of every page, linked with `hreflang` (fr-BJ, en, x-default) so Google shows the right language
- Unique title, description, canonical URL, Open Graph and Twitter card per page and language, with a generated share image in each language
- `Church` structured data (address in Porto-Novo, geo, service hours, pastor, parent organisation), plus FAQ, Breadcrumb and Person (Apostle Johnson Suleman)
- `/sitemap.xml` with language alternates and images, `/robots.txt`, `/llms.txt`, web manifest, geo meta tags
- Local keywords in both languages: OFM Porto-Novo, OFM Agata, église Porto-Novo, Omega Fire Ministries Bénin

## Photo credit
Apostle Johnson Suleman's photo: [Londoncorner / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apostle_Johnson_Suleman.jpg), CC BY-SA 4.0. Keep the visible credit line. The OFM logo is the ministry's own emblem, used by all OFM branches.

## Deploy
Vercel is the easiest: push to GitHub, import the repo at vercel.com, connect the domain, then set `site.url` in `src/data/site.ts`.
