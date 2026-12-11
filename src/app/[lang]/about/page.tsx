import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { photos } from "@/data/gallery";
import { hasLocale, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { apostleJsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { cssVars as v, FireCta, JsonLd, Kicker, Marquee, PageHero, PhotoCredit, RevealPhoto, SectionHead, splitTitle, Title } from "@/components/ui";
import { ArrowUpRight, Facebook } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).about;
  return pageMeta({ lang, path: "/about", title: t.metaTitle, description: t.metaDescription });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const a = t.about;
  const [storyA, storyB] = splitTitle(a.storyTitle, 2);
  const [belA, belB] = splitTitle(a.beliefsTitle, 2);
  const [apA, apB] = splitTitle(a.apostleTitle, 2);
  const [pA, pB] = splitTitle(t.people.pastor, 2);

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(lang, [{ name: t.nav.about, path: "/about" }]), apostleJsonLd()]} />

      <PageHero lang={lang} kicker={a.heroEyebrow} a={a.heroTitleA} b={a.heroTitleB} lead={a.heroLead} photo={photos.stage} crumb={t.nav.about} />

      {/* 01 · Story: sticky title, scrolling paragraphs */}
      <section className="spotlight gridlines relative bg-ink py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker num="01">{a.storyEyebrow}</Kicker>
            <Title a={storyA} b={storyB} className="mt-6 text-[2.9rem] text-bone min-[400px]:text-6xl sm:text-7xl" />
            <RevealPhoto photo={photos.congregation} lang={lang} className="mt-10 aspect-[4/3]" sizes="(min-width: 1024px) 36rem, 90vw" />
          </div>
          <ol className="relative border-l border-rule">
            {a.story.map((p, i) => (
              <li key={i} data-anim="up" style={v({ "--d": `${i * 80}ms` })} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
                <span aria-hidden className="absolute -left-[0.4rem] top-2 size-3 rotate-45 bg-flame" />
                <span className="font-display text-6xl font-extrabold leading-none text-ash">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-4 text-base leading-relaxed text-bone/80 sm:text-lg">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 · Mandate & vision on paper */}
      <section className="relative overflow-hidden bg-paper py-24 text-ink sm:py-32">
        <div className="container-x grid divide-y divide-rule-dark lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div data-anim="up" className="pb-12 lg:pb-0 lg:pr-14">
            <Kicker num="02">{a.mandateTitle}</Kicker>
            <p className="h-serif mt-8 text-3xl leading-snug text-ink sm:text-4xl lg:text-[2.6rem]">{lang === "fr" ? `« ${a.mandate} »` : `“${a.mandate}”`}</p>
          </div>
          <div data-anim="up" style={v({ "--d": "150ms" })} className="pt-12 lg:pt-0 lg:pl-14">
            <Kicker>{a.visionTitle}</Kicker>
            <p className="h-display mt-8 text-4xl text-ink sm:text-5xl">{a.vision}</p>
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-ember">{a.visionRef}</p>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-rule bg-ink py-8">
        <Marquee items={t.marquee2} outline className="text-5xl sm:text-7xl" />
      </div>

      {/* 03 · Beliefs grid */}
      <section className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <SectionHead num="03" kicker={a.beliefsEyebrow} a={belA} b={belB} />
          <ul className="mt-14 grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
            {a.beliefs.map((b, i) => (
              <li key={b.title} data-anim="up" style={v({ "--d": `${(i % 3) * 110}ms` })} className="group relative isolate overflow-hidden border-b border-r border-rule p-7 sm:p-9">
                <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-br from-ember/25 to-transparent transition-transform duration-700 group-hover:scale-x-100" />
                <span className="font-display text-sm font-bold tracking-[0.3em] text-flame">{String(i + 1).padStart(2, "0")} /</span>
                <h3 className="h-display mt-6 text-4xl text-bone">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-bone/65">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 · Apostle */}
      <section id="apostle" className="spotlight grain relative scroll-mt-24 overflow-hidden border-t border-rule bg-char py-24 sm:py-32">
        <div aria-hidden className="absolute -left-40 top-20 size-[36rem] rounded-full bg-globe/20 blur-[130px]" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="brackets group relative aspect-[4/5] overflow-hidden bg-smoke">
              <div data-anim="clip" className="absolute inset-0">
                <Image src={site.apostle.photo} alt={t.people.apostleFull} fill sizes="(min-width: 1024px) 30rem, 90vw" className="object-cover object-top grayscale transition duration-1000 group-hover:grayscale-0" />
              </div>
            </div>
            <PhotoCredit {...site.apostle.photoCredit} />
          </div>
          <div className="min-w-0">
            <Kicker num="04">{a.apostleEyebrow}</Kicker>
            <Title a={apA} b={apB} className="mt-6 text-[2.9rem] text-bone min-[400px]:text-6xl sm:text-7xl" />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-bone/75 sm:text-lg">
              {a.apostleBio.map((p, i) => (
                <p key={i} data-anim="up" style={v({ "--d": `${i * 100}ms` })}>{p}</p>
              ))}
            </div>
            <ol className="mt-12 border-t border-rule">
              {a.timeline.map((x, i) => (
                <li key={x.year} data-anim="flip" style={v({ "--d": `${i * 120}ms` })} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-5 sm:grid-cols-[9rem_1fr]">
                  <span className="h-display text-3xl text-flame sm:text-4xl">{x.year}</span>
                  <span className="leading-relaxed text-bone/75">{x.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 05 · Pastor */}
      <section id="pastor" className="relative scroll-mt-24 overflow-hidden bg-paper py-24 text-ink sm:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-4 overflow-hidden">
          <p className="h-display select-none whitespace-nowrap text-[22vw] leading-none text-ink/[0.045]" data-parallax="0.06">
            Victory Arena
          </p>
        </div>
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="order-2 min-w-0 lg:order-1">
            <Kicker num="05">{a.pastorEyebrow}</Kicker>
            <Title a={pA} b={pB} className="mt-6 text-[2.6rem] text-ink min-[400px]:text-6xl sm:text-7xl" />
            <p data-anim="up" className="mt-8 text-base leading-relaxed text-ink/75 sm:text-lg">{a.pastorBio}</p>
            <div data-anim="up" style={v({ "--d": "150ms" })} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-rule-dark pt-6">
              <p className="text-sm text-ink/60">{t.people.pastorWife}</p>
              <a href={site.pastor.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-line-dark sm:ml-auto">
                <Facebook /> Facebook <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="brackets relative order-1 mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
            <RevealPhoto photo={photos.pastor} lang={lang} className="aspect-[4/5]" position="object-top" sizes="(min-width: 1024px) 30rem, 90vw" />
          </div>
        </div>
      </section>

      {/* 06 · HQ */}
      <section className="bg-ink py-20 sm:py-24">
        <div data-anim="up" className="container-x flex flex-col gap-6 border border-rule p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Kicker num="06">{a.hqEyebrow}</Kicker>
            <p className="mt-4 text-bone/70">{a.hqText}</p>
            <p className="h-display mt-2 text-3xl text-bone sm:text-4xl">{site.hq.name}</p>
            <p className="mt-1 text-sm text-bone/55">{site.hq.address}</p>
          </div>
          <a href={site.hq.website} target="_blank" rel="noopener noreferrer" className="btn btn-line shrink-0">
            {t.footer.hq.replace(" ↗", "")} <ArrowUpRight />
          </a>
        </div>
        <div className="container-x mt-6 text-right">
          <Link href={href(lang, "/services")} className="link-grow text-sm font-semibold uppercase tracking-[0.2em] text-flame">
            {t.common.allServices} →
          </Link>
        </div>
      </section>

      <FireCta lang={lang} />
    </>
  );
}
