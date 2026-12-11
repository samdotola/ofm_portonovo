import { notFound } from "next/navigation";
import { photos } from "@/data/gallery";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { breadcrumbJsonLd, faqJsonLd, pageMeta } from "@/lib/seo";
import { cssVars as v, FireCta, JsonLd, Kicker, PageHero, RevealPhoto, ScheduleBoard, SectionHead, splitTitle, Title } from "@/components/ui";
import { Faqs } from "@/components/Faqs";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).servicesPage;
  return pageMeta({ lang, path: "/services", title: t.metaTitle, description: t.metaDescription });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const s = t.servicesPage;
  const [wA, wB] = splitTitle(s.weeklyTitle, 2);
  const [spA, spB] = splitTitle(s.specialTitle, 1);
  const [exA, exB] = splitTitle(s.expectTitle, 2);

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(lang, [{ name: t.nav.services, path: "/services" }]), faqJsonLd(lang)]} />

      <PageHero lang={lang} kicker={s.heroEyebrow} a={s.heroTitleA} b={s.heroTitleB} lead={s.heroLead} photo={photos.pulpit} crumb={t.nav.services} position="object-[50%_30%]" />

      <section className="spotlight gridlines relative bg-ink py-24 sm:py-32">
        <div className="container-x">
          <SectionHead num="01" kicker={s.weeklyEyebrow} a={wA} b={wB} />
          <div className="mt-14">
            <ScheduleBoard lang={lang} />
          </div>
        </div>
      </section>

      {/* Specials: big cards on a horizontal-ish grid */}
      <section className="grain relative overflow-hidden border-t border-rule bg-char py-24 sm:py-32">
        <div aria-hidden className="absolute -right-40 -top-20 size-[36rem] rounded-full bg-ember/15 blur-[130px]" />
        <div className="container-x relative">
          <SectionHead num="02" kicker={s.specialEyebrow} a={spA} b={spB} lead={s.specialLead} />
          <ul className="mt-14 grid gap-px bg-rule md:grid-cols-2">
            {t.specials.map((p, i) => (
              <li key={p.name} data-anim="up" style={v({ "--d": `${(i % 2) * 120}ms` })} className="group relative isolate overflow-hidden bg-char p-7 sm:p-10">
                <span aria-hidden className="absolute inset-0 -z-10 translate-y-full bg-ember transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <div className="flex items-start justify-between gap-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold transition-colors group-hover:text-ink">{p.when}</p>
                  <span className="font-display text-5xl font-extrabold leading-none text-ash transition-colors group-hover:text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="h-display mt-10 text-4xl text-bone transition-colors group-hover:text-ink sm:text-5xl">{p.name}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-bone/65 transition-colors group-hover:text-ink/80">{p.blurb}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What to expect */}
      <section className="relative overflow-hidden bg-paper py-24 text-ink sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker num="03">{s.expectEyebrow}</Kicker>
            <Title a={exA} b={exB} className="mt-6 text-[2.9rem] text-ink min-[400px]:text-6xl sm:text-7xl" />
            <RevealPhoto photo={photos.worship3} lang={lang} className="mt-10 aspect-[4/3]" sizes="(min-width: 1024px) 34rem, 90vw" />
          </div>
          <ol className="border-t border-rule-dark">
            {s.expect.map((e, i) => (
              <li key={e.title} data-anim="up" style={v({ "--d": `${i * 90}ms` })} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-rule-dark py-8 sm:grid-cols-[5rem_1fr]">
                <span className="font-display text-4xl font-extrabold leading-none text-ember sm:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="h-display text-3xl text-ink sm:text-4xl">{e.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/70">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faqs lang={lang} num="04" />

      <FireCta lang={lang} />
    </>
  );
}
