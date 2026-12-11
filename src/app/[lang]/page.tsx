import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { homeStrip, photos } from "@/data/gallery";
import { hasLocale, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { pageMeta } from "@/lib/seo";
import { cssVars as v, FireCta, Kicker, MapBlock, Marquee, PhotoCredit, RevealPhoto, ScheduleBoard, SectionHead, splitTitle, Title } from "@/components/ui";
import { Embers } from "@/components/Embers";
import { NextService } from "@/components/NextService";
import { CountUp } from "@/components/CountUp";
import { Rail } from "@/components/Rail";
import { Seal } from "@/components/Seal";
import { ArrowRight, ArrowUpRight, Facebook, Play, Youtube } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "/", title: t.meta.siteTitle, description: t.meta.siteDescription, absoluteTitle: true });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const h = t.home;
  const hero = photos.worshipHands;
  const nA = h.titleA.split(/\s+/).length;

  const [timesA, timesB] = splitTitle(h.timesTitle, 3);
  const [welA, welB] = splitTitle(h.welcomeTitle, 2);
  const [lifeA, lifeB] = splitTitle(h.lifeTitle, 2);
  const [ofmA, ofmB] = splitTitle(h.ofmTitle, 2);
  const [progA, progB] = splitTitle(h.programmesTitle, 2);
  const [watchA, watchB] = splitTitle(h.watchTitle, 3);

  const nextLabels = {
    nextService: t.common.nextService,
    liveNow: t.common.liveNow,
    startsIn: t.common.startsIn,
    units: t.common.units,
    days: t.days,
    names: Object.fromEntries(Object.entries(t.services).map(([k, x]) => [k, x.name])),
  };

  return (
    <>
      {/* ───────── HERO: full-screen worship photo, embers, giant type ───────── */}
      <section className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-[-10%_0]" data-parallax="0.18">
            <Image src={hero.src} alt={hero.alt[lang]} fill preload quality={85} sizes="100vw" className="animate-kenburns object-cover object-[60%_center]" />
          </div>
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
        <div aria-hidden className="absolute -bottom-48 -left-24 -z-10 size-[40rem] rounded-full bg-ember/30 blur-[130px]" />
        <Embers density={1.4} className="-z-10" />

        <div className="container-x relative pb-10 pt-32 sm:pb-14">
          <Seal text={`Omega Fire Ministries · ${site.branch} · Porto-Novo · `} className="hero-in absolute right-4 top-24 hidden w-36 sm:right-10 sm:block lg:top-28 lg:w-44" />
          <p className="kicker hero-in">{h.eyebrow}</p>
          <h1 className="h-display mt-6 !leading-[0.94] text-[3.7rem] text-bone min-[400px]:text-[4.6rem] sm:text-[7.5rem] lg:text-[10.5rem] xl:text-[12rem]">
            {h.titleA.split(/\s+/).map((w, i) => (
              <span key={i}>
                <span className="hero-word"><span style={v({ "--i": i })}>{w}</span></span>{" "}
              </span>
            ))}
            <br />
            <span className="h-serif text-[1.02em] leading-[0.9]">
              {h.titleB.split(/\s+/).map((w, i) => (
                <span key={i}>
                  <span className="hero-word"><span className="fire-text pr-[0.06em]" style={v({ "--i": nA + i })}>{w}</span></span>{" "}
                </span>
              ))}
            </span>
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="hero-in max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg" style={v({ "--d": "600ms" })}>
              {h.lead}
            </p>
            <div className="hero-in flex flex-wrap gap-3" style={v({ "--d": "750ms" })}>
              <Link href={href(lang, "/contact")} className="btn btn-fire">
                {t.common.planVisit} <ArrowRight />
              </Link>
              <Link href={href(lang, "/watch-live")} className="btn btn-line">
                <Play className="size-4" /> {t.common.watchLive}
              </Link>
            </div>
          </div>
          <div className="hero-in mt-12 border-t border-rule pt-6" style={v({ "--d": "900ms" })}>
            <NextService lang={lang} labels={nextLabels} />
          </div>
        </div>
      </section>

      {/* ───────── GIANT MARQUEE ───────── */}
      <div className="space-y-4 overflow-hidden border-y border-rule bg-ink py-8 sm:py-10">
        <Marquee items={t.marquee} className="text-6xl sm:text-8xl lg:text-9xl" />
        <Marquee items={t.marquee2} reverse outline className="text-5xl sm:text-7xl lg:text-8xl" />
      </div>

      {/* ───────── 01 · SCHEDULE BOARD ───────── */}
      <section className="spotlight gridlines relative bg-ink py-24 sm:py-32">
        <div className="container-x">
          <SectionHead
            num="01"
            kicker={h.timesEyebrow}
            a={timesA}
            b={timesB}
            lead={h.timesLead}
            action={
              <Link href={href(lang, "/services")} className="btn btn-line">
                {t.common.allServices} <ArrowRight />
              </Link>
            }
          />
          <div className="mt-16">
            <ScheduleBoard lang={lang} />
          </div>
        </div>
      </section>

      {/* ───────── 02 · PASTOR (light section) ───────── */}
      <section className="relative overflow-hidden bg-paper py-24 text-ink sm:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-6 overflow-hidden">
          <p className="h-display select-none whitespace-nowrap text-[24vw] leading-none text-ink/[0.045]" data-parallax="-0.08">
            Esangbedo
          </p>
        </div>
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="brackets relative mx-auto w-full max-w-md lg:max-w-none">
            <RevealPhoto photo={photos.pastor} lang={lang} className="aspect-[4/5]" position="object-top" sizes="(min-width: 1024px) 34rem, 90vw" />
            <div data-anim="up" style={v({ "--d": "500ms" })} className="absolute -bottom-6 -right-2 max-w-[85%] bg-ember px-5 py-4 text-white sm:-right-8">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-white/85">{h.pastorRole}</p>
              <p className="h-display mt-1 text-2xl">{t.people.pastor}</p>
            </div>
          </div>
          <div className="min-w-0">
            <Kicker num="02">{h.welcomeEyebrow}</Kicker>
            <Title a={welA} b={welB} className="mt-6 text-[2.9rem] min-[400px]:text-6xl sm:text-7xl lg:text-8xl" />
            <div data-anim="up" style={v({ "--d": "200ms" })} className="mt-8 space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
              {h.welcomeText.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div data-anim="up" style={v({ "--d": "350ms" })} className="mt-10 flex flex-wrap items-end gap-x-8 gap-y-5 border-t border-rule-dark pt-6">
              <div>
                <p className="h-serif text-4xl text-ember">Elliot Esangbedo</p>
                <p className="mt-1 text-sm text-ink/60">{t.people.pastorWife}</p>
              </div>
              <Link href={`${href(lang, "/about")}#pastor`} className="btn btn-line-dark sm:ml-auto">
                {t.common.learnMore} <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 03 · LIFE AT VICTORY ARENA (drag rail) ───────── */}
      <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
        <div className="container-x">
          <SectionHead
            num="03"
            kicker={h.lifeEyebrow}
            a={lifeA}
            b={lifeB}
            lead={h.lifeLead}
            action={
              <Link href={href(lang, "/gallery")} className="btn btn-line">
                {t.common.seeGallery} <ArrowRight />
              </Link>
            }
          />
        </div>
        <div className="mt-14 pl-4 sm:pl-7 lg:pl-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
          <Rail prev={t.common.prev} next={t.common.next}>
            {homeStrip.map((p, i) => (
              <div key={p.src} className="shrink-0">
              <figure data-anim="clip" style={v({ "--d": `${i * 110}ms` })} className="zoom relative h-[26rem] w-[78vw] overflow-hidden bg-smoke sm:h-[32rem] sm:w-[22rem] lg:h-[36rem] lg:w-[26rem]">
                <Image src={p.src} alt={p.alt[lang]} fill quality={85} sizes="(min-width: 1024px) 26rem, (min-width: 640px) 22rem, 78vw" className="object-cover" draggable={false} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent p-5 pt-20">
                  <span className="font-display text-4xl font-extrabold text-flame">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block text-sm leading-snug text-bone/85">{p.alt[lang]}</span>
                </figcaption>
              </figure>
              </div>
            ))}
            <span className="w-4 sm:w-10" aria-hidden />
          </Rail>
        </div>
      </section>

      {/* ───────── 04 · OFM WORLDWIDE + APOSTLE ───────── */}
      <section className="spotlight grain relative overflow-hidden border-t border-rule bg-char py-24 sm:py-32">
        <div aria-hidden className="absolute -right-40 top-0 size-[40rem] rounded-full bg-globe/20 blur-[130px]" />
        <div className="container-x relative grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="min-w-0">
            <SectionHead num="04" kicker={h.ofmEyebrow} a={ofmA} b={ofmB} lead={h.ofmText} />
            <dl className="mt-14 grid grid-cols-3 border-t border-rule">
              {h.stats.map((s, i) => (
                <div key={s.label} data-anim="up" style={v({ "--d": `${i * 120}ms` })} className={`flex flex-col-reverse py-6 ${i ? "border-l border-rule pl-3 sm:pl-6" : "pr-3"}`}>
                  <dt className="mt-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-flame sm:text-xs">{s.label}</dt>
                  <dd className="h-display whitespace-nowrap text-[2.3rem] text-bone min-[400px]:text-5xl sm:text-7xl">
                    <CountUp value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <article className="group relative self-end">
            <div className="relative aspect-[4/5] overflow-hidden bg-smoke">
              <div data-anim="clip" className="absolute inset-0">
                <Image src={site.apostle.photo} alt={t.people.apostleFull} fill sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover object-top grayscale transition duration-1000 group-hover:grayscale-0" />
              </div>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="kicker">{h.apostleEyebrow}</p>
                <h3 className="h-display mt-3 text-5xl text-bone sm:text-6xl">{t.people.apostle}</h3>
              </div>
            </div>
            <p className="mt-6 leading-relaxed text-bone/70">{h.apostleText}</p>
            <Link href={`${href(lang, "/about")}#apostle`} className="btn btn-line mt-6">
              {t.common.learnMore} <ArrowRight />
            </Link>
            <PhotoCredit {...site.apostle.photoCredit} />
          </article>
        </div>
      </section>

      {/* ───────── 05 · PROGRAMMES (editorial list) ───────── */}
      <section className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <SectionHead num="05" kicker={h.programmesEyebrow} a={progA} b={progB} />
          <ol className="mt-14 border-t border-rule">
            {t.specials.map((p, i) => (
              <li key={p.name} data-anim="up" style={v({ "--d": `${i * 90}ms` })} className="group relative isolate overflow-hidden border-b border-rule">
                <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ember transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                <div className="grid gap-3 py-8 md:grid-cols-[6rem_16rem_1fr] md:items-baseline md:gap-8 md:py-10 md:group-hover:px-4 md:transition-[padding] md:duration-500">
                  <span className="font-display text-5xl font-extrabold text-ash transition-colors group-hover:text-ink/40 md:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold transition-colors group-hover:text-ink">{p.when}</p>
                  <div>
                    <h3 className="h-display text-4xl text-bone transition-colors group-hover:text-ink sm:text-5xl">{p.name}</h3>
                    <p className="mt-2 max-w-2xl leading-relaxed text-bone/65 transition-colors group-hover:text-ink/80">{p.blurb}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 06 · WATCH LIVE ───────── */}
      <section className="relative isolate overflow-hidden border-t border-rule bg-ink">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-[-12%_0]" data-parallax="0.15">
            <Image src={photos.media.src} alt="" fill quality={80} sizes="100vw" className="object-cover object-[50%_30%] opacity-45" />
          </div>
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="container-x py-24 sm:py-36">
          <p data-anim="up" className="inline-flex items-center gap-3 border border-ember/60 bg-ember/10 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-flame">
            <span className="live-dot" /> Live · {h.watchEyebrow}
          </p>
          <Title a={watchA} b={watchB} className="mt-8 max-w-4xl text-[2.9rem] text-bone min-[400px]:text-6xl sm:text-7xl lg:text-8xl" />
          <p data-anim="up" className="mt-7 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">{h.watchText}</p>
          <div data-anim="up" style={v({ "--d": "150ms" })} className="mt-10 flex flex-wrap gap-3">
            <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-fire">
              <Facebook /> Facebook <ArrowUpRight />
            </a>
            <a href={site.socials.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <Youtube /> YouTube <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      {/* ───────── 07 · VISIT ───────── */}
      <section className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <MapBlock lang={lang} />
        </div>
      </section>

      <FireCta lang={lang} />
    </>
  );
}
