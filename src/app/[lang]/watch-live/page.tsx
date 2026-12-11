import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { photos } from "@/data/gallery";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { cssVars as v, FireCta, JsonLd, Kicker, PageHero, RevealPhoto, ScheduleBoard, splitTitle, Title } from "@/components/ui";
import { ArrowUpRight, Facebook, Play, Youtube } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/watch-live">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).watch;
  return pageMeta({ lang, path: "/watch-live", title: t.metaTitle, description: t.metaDescription });
}

export default async function WatchPage({ params }: PageProps<"/[lang]/watch-live">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const w = t.watch;
  const [cA, cB] = splitTitle(w.channelsTitle, 1);
  const [tvA, tvB] = splitTitle(w.celebrationTitle, 1);

  const channels = [
    { name: "Facebook", text: w.facebookText, link: site.socials.facebook, label: t.common.openFacebook, Icon: Facebook, photo: photos.worship1 },
    { name: "YouTube", text: w.youtubeText, link: site.socials.youtube, label: t.common.openYoutube, Icon: Youtube, photo: photos.preaching },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, [{ name: t.nav.watch, path: "/watch-live" }])} />

      <PageHero lang={lang} kicker={w.heroEyebrow} a={w.heroTitleA} b={w.heroTitleB} lead={w.heroLead} photo={photos.media} crumb={t.nav.watch}>
        <p className="inline-flex items-center gap-3 border border-ember/60 bg-ember/10 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-flame">
          <span className="live-dot" /> Live · Facebook · YouTube
        </p>
      </PageHero>

      {/* Channels as two big screens */}
      <section className="spotlight gridlines relative bg-ink py-24 sm:py-32">
        <div className="container-x">
          <Kicker num="01">{w.heroEyebrow}</Kicker>
          <Title a={cA} b={cB} className="mt-6 text-[2.9rem] text-bone min-[400px]:text-6xl sm:text-7xl lg:text-8xl" />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {channels.map(({ name, text, link, label, Icon, photo }, i) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" data-anim="up" style={v({ "--d": `${i * 140}ms` })} className="group relative block overflow-hidden border border-rule bg-char">
                <div className="relative aspect-video overflow-hidden">
                  <div className="absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100">
                    <RevealPhoto photo={photo} lang={lang} className="h-full w-full" position="object-[50%_30%]" sizes="(min-width: 1024px) 40rem, 95vw" />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-char via-char/30 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ember text-white transition-transform duration-500 group-hover:scale-110 sm:size-24">
                    <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-ember" />
                    <Play className="ml-1 size-8" />
                  </span>
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 bg-ink/80 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.25em] text-bone">
                    <span className="live-dot" /> Live
                  </span>
                </div>
                <div className="flex items-end justify-between gap-6 p-6 sm:p-8">
                  <div>
                    <h3 className="h-display flex items-center gap-3 text-4xl text-bone sm:text-5xl">
                      <Icon className="size-7 text-flame" /> {name}
                    </h3>
                    <p className="mt-3 max-w-md leading-relaxed text-bone/65">{text}</p>
                  </div>
                  <span aria-label={label} className="flex size-12 shrink-0 items-center justify-center border border-rule text-bone transition-colors group-hover:border-flame group-hover:bg-flame group-hover:text-ink">
                    <ArrowUpRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Celebration TV */}
      <section className="grain relative overflow-hidden border-t border-rule bg-char py-24 sm:py-32">
        <div aria-hidden className="absolute -left-40 top-0 size-[36rem] rounded-full bg-globe/25 blur-[130px]" />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Kicker num="02">24/7</Kicker>
            <Title a={tvA} b={tvB} className="mt-6 text-[3.2rem] text-bone min-[400px]:text-7xl sm:text-8xl lg:text-9xl" />
            <p data-anim="up" className="mt-8 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">{w.celebrationText}</p>
          </div>
          <div data-anim="up" style={v({ "--d": "150ms" })} className="border border-rule p-7 sm:p-10">
            <p className="kicker">{w.tipsTitle}</p>
            <ol className="mt-6 space-y-5">
              {w.tips.map((tip, i) => (
                <li key={tip} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-3xl font-extrabold leading-none text-flame">{i + 1}</span>
                  <span className="leading-relaxed text-bone/80">{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <Kicker num="03">{t.home.timesEyebrow}</Kicker>
          <div className="mt-10">
            <ScheduleBoard lang={lang} />
          </div>
        </div>
      </section>

      <FireCta lang={lang} />
    </>
  );
}
