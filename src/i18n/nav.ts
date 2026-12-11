import { href, type Locale } from "./config";
import { getDictionary } from "./content";

/** Main navigation for one language */
export function navFor(lang: Locale) {
  const t = getDictionary(lang).nav;
  return {
    main: [
      { href: href(lang, "/about"), label: t.about },
      { href: href(lang, "/services"), label: t.services },
      { href: href(lang, "/watch-live"), label: t.watch },
      { href: href(lang, "/gallery"), label: t.gallery },
      { href: href(lang, "/contact"), label: t.visit },
    ],
    give: { href: href(lang, "/give"), label: t.give },
  };
}
