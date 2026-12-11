import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { formatTime, site, telHref, weeklyServices } from "@/data/site";
import type { Photo } from "@/data/gallery";
import { href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { Embers } from "./Embers";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from "./icons";

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Structured data for search engines */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Splits a phrase into words that slide up one after another (the text stays whole for search engines). */
export function Words({ text, start = 0, wordClass = "" }: { text: string; start?: number; wordClass?: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w">
            <span className={wordClass} style={v({ "--i": start + i })}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/** Two-part title: condensed capitals, then the "fire" words in serif italic. */
export function Title({
  a,
  b,
  as: Tag = "h2",
  className = "",
}: {
  a: string;
  b?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const n = a.split(/\s+/).length;
  return (
    <Tag data-split className={`h-display ${className}`}>
      <Words text={a} />
      {b && (
        <>
          <br />
          <span className="h-serif text-[1.08em] leading-[0.9]">
            <Words text={b} start={n} wordClass="fire-text pr-[0.06em]" />
          </span>
        </>
      )}
    </Tag>
  );
}

export function Kicker({ num, children, className = "" }: { num?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-4 ${className}`}>
      {num && <span className="kicker-num">{num}</span>}
      <span className="kicker">{children}</span>
    </p>
  );
}

export function SectionHead({
  num,
  kicker,
  a,
  b,
  lead,
  dark = true,
  action,
  size = "text-[2.9rem] min-[400px]:text-6xl sm:text-7xl lg:text-8xl",
}: {
  num?: string;
  kicker: string;
  a: string;
  b?: string;
  lead?: ReactNode;
  dark?: boolean;
  action?: ReactNode;
  size?: string;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div className="min-w-0 max-w-4xl">
        <Kicker num={num}>{kicker}</Kicker>
        <Title a={a} b={b} className={`mt-6 ${size} ${dark ? "text-bone" : "text-ink"}`} />
        {lead && (
          <p data-anim="up" style={v({ "--d": "200ms" })} className={`mt-7 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? "text-bone/70" : "text-ink/70"}`}>
            {lead}
          </p>
        )}
      </div>
      {action && <div data-anim="up" style={v({ "--d": "300ms" })}>{action}</div>}
    </div>
  );
}

/** Full-bleed photo header for inner pages */
export function PageHero({
  lang,
  kicker,
  a,
  b,
  lead,
  photo,
  crumb,
  children,
  position = "object-center",
}: {
  lang: Locale;
  kicker: string;
  a: string;
  b: string;
  lead?: ReactNode;
  photo: Photo;
  crumb: string;
  children?: ReactNode;
  position?: string;
}) {
  const t = getDictionary(lang);
  const n = a.split(/\s+/).length;
  return (
    <section className="grain relative isolate flex min-h-[86svh] items-end overflow-hidden bg-ink pt-28 sm:min-h-[80svh]">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-[-8%_0]" data-parallax="0.12">
          <Image src={photo.src} alt={photo.alt[lang]} fill preload quality={85} sizes="100vw" className={`animate-kenburns object-cover ${position}`} />
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/25" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/20 to-transparent" />
      <Embers density={0.5} className="-z-10" />

      <div className="container-x relative pb-12 sm:pb-16">
        <nav aria-label="Breadcrumb" className="hero-in mb-8 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-bone/60">
          <Link href={href(lang)} className="link-grow hover:text-bone">{t.nav.home}</Link>
          <span className="mx-3 text-flame">/</span>
          <span className="text-bone">{crumb}</span>
        </nav>
        <p className="kicker hero-in" style={v({ "--d": "100ms" })}>{kicker}</p>
        <h1 className="h-display mt-5 !leading-[0.94] text-[3.4rem] text-bone min-[400px]:text-7xl sm:text-8xl lg:text-[9.5rem]">
          {a.split(/\s+/).map((w, i) => (
            <span key={i}>
              <span className="hero-word"><span style={v({ "--i": i })}>{w}</span></span>{" "}
            </span>
          ))}
          <br />
          <span className="h-serif text-[1.06em] leading-[0.92]">
            {b.split(/\s+/).map((w, i) => (
              <span key={i}>
                <span className="hero-word"><span className="fire-text pr-[0.06em]" style={v({ "--i": n + i })}>{w}</span></span>{" "}
              </span>
            ))}
          </span>
        </h1>
        {lead && (
          <div className="hero-in mt-8 max-w-2xl border-l-2 border-flame pl-5 text-base leading-relaxed text-bone/80 sm:text-lg" style={v({ "--d": "500ms" })}>
            {lead}
          </div>
        )}
        {children && <div className="hero-in mt-8" style={v({ "--d": "650ms" })}>{children}</div>}
      </div>
      <div aria-hidden className="absolute bottom-0 right-4 hidden h-24 w-px overflow-hidden bg-rule sm:right-10 sm:block">
        <span className="block h-full w-full animate-scroll-cue bg-flame" />
      </div>
    </section>
  );
}

/** Week schedule shown like a departures board */
export function ScheduleBoard({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <div className="border-t border-rule">
      <div className="hidden grid-cols-[9rem_13rem_1fr] gap-6 border-b border-rule py-3 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-bone/45 md:grid">
        <span>{t.common.board.day}</span>
        <span>{t.common.board.time}</span>
        <span>{t.common.board.service}</span>
      </div>
      <ul>
        {weeklyServices.map((s, i) => {
          const info = t.services[s.id];
          return (
            <li
              key={s.id}
              data-anim="flip"
              style={v({ "--d": `${i * 120}ms` })}
              className="row-hover group relative grid gap-2 border-b border-rule py-6 md:grid-cols-[9rem_13rem_1fr] md:gap-6 md:py-8 md:hover:bg-white/[0.03] md:hover:pl-4"
            >
              <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-flame transition-transform duration-500 group-hover:scale-y-100" />
              <p className={`text-sm font-bold uppercase tracking-[0.2em] ${s.featured ? "text-gold" : "text-flame"}`}>{t.days[s.day]}</p>
              <p className="font-display text-5xl font-extrabold leading-none tracking-tight text-bone md:text-6xl">
                {formatTime(s.start, lang)}
                <span className="ml-2 align-top font-sans text-xs font-semibold tracking-normal text-bone/45">
                  → {formatTime(s.end, lang)}
                </span>
              </p>
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-bone sm:text-3xl">{info.name}</h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-bone/60 sm:text-base">{info.blurb}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Closing call to action, with embers */
export function FireCta({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <section className="grain spotlight relative overflow-hidden border-t border-rule bg-ink py-24 sm:py-32">
      <div aria-hidden className="absolute -bottom-60 left-1/2 size-[46rem] -translate-x-1/2 rounded-full bg-ember/25 blur-[120px]" />
      <Embers density={1.2} />
      <div className="container-x relative text-center">
        <Image src="/brand/ofm-logo.png" alt="" width={112} height={112} className="mx-auto size-20 animate-float object-contain sm:size-28" />
        <Title a={t.cta.title} className="mx-auto mt-8 max-w-5xl text-[3rem] text-bone min-[400px]:text-6xl sm:text-8xl lg:text-[8.5rem]" />
        <p data-anim="up" className="mx-auto mt-6 max-w-xl text-lg text-bone/75">{t.cta.text}</p>
        <div data-anim="up" style={v({ "--d": "150ms" })} className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href={href(lang, "/contact")} className="btn btn-fire">
            {t.common.planVisit} <ArrowRight />
          </Link>
          <Link href={href(lang, "/watch-live")} className="btn btn-line">
            {t.common.watchLive} <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Address, Sunday time, phone and the map */
export function MapBlock({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const q = encodeURIComponent(site.address.mapsQuery);
  const sunday = weeklyServices[0];
  return (
    <div data-anim="up" className="grid border border-rule bg-char lg:grid-cols-5">
      <div className="flex flex-col justify-between gap-10 p-6 sm:p-10 lg:col-span-2">
        <div>
          <p className="kicker">{t.common.findUs}</p>
          <h3 className="h-display mt-5 text-5xl text-bone sm:text-6xl">
            {site.branch}
            <span className="h-serif fire-text block pb-1 text-[0.8em]">{site.address.city}</span>
          </h3>
          <ul className="mt-8 space-y-4 text-bone/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0 text-flame" />
              {site.address.landmark[lang]}, {site.address.city}, {site.address.country}
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 shrink-0 text-flame" />
              {t.days[sunday.day]} · {formatTime(sunday.start, lang)} → {formatTime(sunday.end, lang)}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 shrink-0 text-flame" />
              <a href={telHref(site.contact.phone)} className="link-grow font-semibold text-bone">
                {site.contact.phone}
              </a>
            </li>
          </ul>
        </div>
        <a className="btn btn-fire self-start" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">
          {t.common.getDirections} <ArrowUpRight />
        </a>
      </div>
      <iframe
        title={site.name}
        src={`https://www.google.com/maps?q=${q}&output=embed&hl=${lang}`}
        className="h-80 w-full border-0 lg:col-span-3 lg:h-full lg:min-h-[28rem]"
        style={{ filter: "invert(0.9) hue-rotate(180deg) saturate(0.6) contrast(0.9)" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

/** Giant moving words */
export function Marquee({ items, reverse = false, outline = false, className = "" }: { items: string[]; reverse?: boolean; outline?: boolean; className?: string }) {
  return (
    <div className={`marquee-mask overflow-hidden ${className}`} aria-hidden>
      <div className={`flex w-max gap-10 whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {[...items, ...items].map((m, i) => (
          <span key={i} className={`flex items-center gap-10 font-display font-extrabold uppercase leading-none ${outline ? "outline-text" : "text-bone"}`}>
            {m}
            <span className="text-[0.45em] text-flame">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Attribution line required by Creative Commons licences */
export function PhotoCredit({ text, href: link }: { text: string; href: string }) {
  return (
    <p className="mt-3 text-[0.7rem] leading-snug text-bone/45">
      <a href={link} target="_blank" rel="noopener noreferrer license" className="link-grow">
        {text}
      </a>
    </p>
  );
}

/** A photo that is uncovered by a curtain when it scrolls into view */
export function RevealPhoto({
  photo,
  lang,
  className = "",
  sizes = "(min-width: 1024px) 40vw, 90vw",
  delay = 0,
  position = "object-center",
}: {
  photo: Photo;
  lang: Locale;
  className?: string;
  sizes?: string;
  delay?: number;
  position?: string;
}) {
  return (
    <div data-anim="clip" style={v({ "--d": `${delay}ms` })} className={`zoom relative overflow-hidden bg-smoke ${className}`}>
      <Image src={photo.src} alt={photo.alt[lang]} fill quality={85} sizes={sizes} className={`object-cover ${position}`} />
    </div>
  );
}

export { v as cssVars };

/** Splits a sentence so its last words can be set in the serif "fire" italic. */
export function splitTitle(text: string, last = 2): [string, string] {
  const w = text.replace(/[.]$/, "").split(/\s+/);
  const k = Math.min(last, Math.max(1, w.length - 1));
  return [w.slice(0, -k).join(" "), w.slice(-k).join(" ") + (text.endsWith(".") ? "." : "")];
}
