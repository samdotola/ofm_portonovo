export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Open Graph locale codes */
export const ogLocale: Record<Locale, string> = { fr: "fr_BJ", en: "en_US" };

/** Builds a path for a locale, e.g. href("fr", "/services") → "/fr/services" */
export const href = (lang: Locale, path = "/") => `/${lang}${path === "/" ? "" : path}`;
