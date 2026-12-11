/**
 * Single source of truth for church facts that do not change with the language.
 * Texts that do change with the language live in src/i18n/content.ts.
 * Search this file for TODO(parish) to find details still to confirm.
 */

export const site = {
  name: "Omega Fire Ministries Porto-Novo",
  shortName: "OFM Porto-Novo",
  legalName: "Omega Fire Ministries International, Porto-Novo",
  // TODO(parish): the real domain once bought (used for canonical URLs, the sitemap and robots.txt)
  url: "https://www.ofmportonovo.org",

  /** Branch name used on the church's own flyers */
  branch: "Victory Arena",

  address: {
    // From the church's flyers: "Green House, opposite Agata Market, Agata, Porto-Novo"
    street: "Green House, Agata",
    landmark: {
      fr: "Maison Verte (Green House), en face du marché d'Agata",
      en: "Green House, opposite Agata Market",
    },
    city: "Porto-Novo",
    region: "Ouémé",
    country: "Bénin",
    countryCode: "BJ",
    postalCode: "" as string,
    // TODO(parish): exact pin from Google Maps (press and hold on the church, copy the two numbers)
    geo: { lat: 6.4969, lng: 2.6289 },
    mapsQuery: "Marché Agata Porto-Novo Bénin",
  },

  contact: {
    // Numbers printed on the church's flyers (Benin's 10-digit format, with +229)
    phone: "+229 01 98 67 90 39",
    phones: ["+229 01 98 67 90 39", "+229 01 66 62 65 22", "+229 01 56 00 79 85"],
    // TODO(parish): which number is on WhatsApp? Digits only with country code, e.g. 2290198679039
    whatsapp: "" as string,
    // TODO(parish): email address, if the church has one
    email: "" as string,
  },

  socials: {
    facebook: "https://www.facebook.com/profile.php?id=100091254765632",
    youtube: "https://www.youtube.com/@esangbedoelliot7449",
    instagram: "" as string,
    tiktok: "" as string,
  },

  pastor: {
    name: "Pastor Dr Elliot Esangbedo",
    wife: "Pastor Mrs Happiness Elliot Esangbedo",
    photo: "/images/pastor.jpg",
    facebook: "https://www.facebook.com/people/Pastor-Elliot-Esangbedo/100063776551416/",
  },

  apostle: {
    name: "Apostle Johnson Suleman",
    fullTitle: "Apostle (Prof.) Johnson Suleman",
    wife: "Dr. Lizzy Johnson Suleman",
    // Freely licensed photo from Wikimedia Commons (CC BY-SA 4.0). The credit must stay visible.
    photo: "/images/apostle-suleman.jpg",
    photoCredit: {
      text: "",
      href: "",
    },
  },

  hq: {
    name: "The Restoration City",
    address: "KM 132 Benin/Okene–Abuja Expressway, Auchi, Edo State, Nigeria",
    website: "https://omegafireministrieshq.org",
  },

  giving: {
    // From the church's "Ways to give" flyer (tithes, seeds and offerings)
    accounts: [
      { label: { fr: "Mobile Money", en: "Mobile Money" }, provider: "MTN MoMo", name: "Esangbedo Elliot", number: "01 66 62 65 22" },
      { label: { fr: "Mobile Money", en: "Mobile Money" }, provider: "Moov Money", name: "Esangbedo Elliot", number: "01 98 67 90 39" },
      { label: { fr: "Virement bancaire", en: "Bank transfer" }, provider: "UBA", name: "Esangbedo Elliot", number: "2073676254" },
      { label: { fr: "Virement", en: "Transfer" }, provider: "OPay", name: "Esangbedo Elliot", number: "9033311139" },
    ] as { label: { fr: string; en: string }; provider: string; name: string; number: string }[],
  },

  copyrightYear: "2026",
} as const;

/* ───────── Weekly services ─────────
 * From the church's own "Welcome to OFM Porto-Novo (Victory Arena)" flyer.
 * `main` services are the three shown in the home page hero.
 */
export type DayKey = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

export type Service = {
  id: string;
  day: DayKey;
  dayOfWeek: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  start: string; // 24h "HH:MM"
  end: string;
  featured?: boolean;
  main?: boolean;
};

export const weeklyServices: Service[] = [
  { id: "celebration", day: "sunday", dayOfWeek: "Sunday", start: "08:30", end: "12:00", featured: true, main: true },
  { id: "prayer", day: "monday", dayOfWeek: "Monday", start: "19:00", end: "21:00" },
  { id: "bible", day: "tuesday", dayOfWeek: "Tuesday", start: "18:30", end: "20:00", main: true },
  { id: "solution", day: "friday", dayOfWeek: "Friday", start: "18:30", end: "20:00", main: true },
];

/** Digits for a tel: link, e.g. "+229 01 98 67 90 39" → "+2290198679039" */
export const telHref = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

/** Formats "18:00" as "18h00" in French and "6:00pm" in English. */
export function formatTime(t: string, lang: "fr" | "en") {
  const [h, m] = t.split(":").map(Number);
  if (lang === "fr") return `${h}h${String(m).padStart(2, "0")}`;
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")}${suffix}`;
}
