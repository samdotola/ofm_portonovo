import { notFound } from "next/navigation";
import { formatTime, site, telHref, weeklyServices } from "@/data/site";
import { photos } from "@/data/gallery";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { breadcrumbJsonLd, faqJsonLd, pageMeta } from "@/lib/seo";
import { cssVars as v, FireCta, JsonLd, MapBlock, PageHero, SectionHead, splitTitle } from "@/components/ui";
import { Faqs } from "@/components/Faqs";
import { ArrowUpRight, Clock, Facebook, MapPin, Phone, Youtube } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).visit;
  return pageMeta({ lang, path: "/contact", title: t.metaTitle, description: t.metaDescription });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const c = t.visit;
  const colon = lang === "fr" ? " :" : ":";
  const sunday = weeklyServices[0];
  const [ctA, ctB] = splitTitle(c.contactTitle, 2);

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(lang, [{ name: t.nav.visit, path: "/contact" }]), faqJsonLd(lang)]} />

      <PageHero
        lang={lang}
        kicker={c.heroEyebrow}
        a={c.heroTitleA}
        b={c.heroTitleB}
        lead={`${site.address.landmark[lang]}, ${site.address.city}, ${site.address.country}`}
        photo={photos.worship1}
        crumb={t.nav.visit}
      />

      {/* Landmark + Sunday, as two tall info tiles */}
      <section className="spotlight gridlines relative bg-ink py-24 sm:py-32">
        <div className="container-x grid gap-px bg-rule md:grid-cols-2">
          <div data-anim="up" className="bg-ink p-7 sm:p-10">
            <MapPin className="size-8 text-flame" />
            <p className="kicker mt-6">{c.landmarkLabel}</p>
            <p className="mt-4 text-lg leading-relaxed text-bone/85 sm:text-xl">{c.landmarkText}</p>
          </div>
          <div data-anim="up" style={v({ "--d": "120ms" })} className="bg-ink p-7 sm:p-10">
            <Clock className="size-8 text-flame" />
            <p className="kicker mt-6">{c.sundaysLabel}</p>
            <p className="h-display mt-4 text-6xl text-bone sm:text-7xl">
              {formatTime(sunday.start, lang)}
              <span className="ml-3 align-middle font-sans text-base font-semibold tracking-normal text-bone/50">→ {formatTime(sunday.end, lang)}</span>
            </p>
            <p className="mt-3 text-bone/70">
              {t.services.celebration.name}
            </p>
          </div>
        </div>
      </section>

      {/* Channels */}
      <section className="border-t border-rule bg-char py-24 sm:py-32">
        <div className="container-x">
          <SectionHead num="01" kicker={c.contactEyebrow} a={ctA} b={ctB} />
          <ul className="mt-14 border-t border-rule">
            {site.contact.phones.map((p, i) => (
              <li key={p} data-anim="flip" style={v({ "--d": `${i * 100}ms` })}>
                <a href={telHref(p)} className="group flex items-center justify-between gap-4 border-b border-rule py-6 transition-[padding] duration-500 hover:pl-3">
                  <span className="flex items-center gap-4">
                    <Phone className="size-6 shrink-0 text-flame" />
                    <span className="font-display text-3xl font-extrabold tracking-tight text-bone min-[400px]:text-4xl sm:text-5xl">{p}</span>
                  </span>
                  <span className="hidden text-xs font-bold uppercase tracking-[0.2em] text-bone/50 transition-colors group-hover:text-flame sm:block">
                    {c.callUs} <ArrowUpRight className="inline size-4" />
                  </span>
                </a>
              </li>
            ))}
            {[
              { name: "Facebook", link: site.socials.facebook, label: t.common.openFacebook, Icon: Facebook },
              { name: "YouTube", link: site.socials.youtube, label: t.common.openYoutube, Icon: Youtube },
            ].map(({ name, link, label, Icon }, i) => (
              <li key={name} data-anim="flip" style={v({ "--d": `${(i + 3) * 100}ms` })}>
                <a href={link} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border-b border-rule py-6 transition-[padding] duration-500 hover:pl-3">
                  <span className="flex items-center gap-4">
                    <Icon className="size-6 shrink-0 text-flame" />
                    <span className="font-display text-3xl font-extrabold uppercase tracking-tight text-bone min-[400px]:text-4xl sm:text-5xl">{name}</span>
                  </span>
                  <span className="hidden text-xs font-bold uppercase tracking-[0.2em] text-bone/50 transition-colors group-hover:text-flame sm:block">
                    {label} <ArrowUpRight className="inline size-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="sr-only">
            {c.landmarkLabel}
            {colon} {c.landmarkText}
          </p>
        </div>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <div className="container-x">
          <MapBlock lang={lang} />
        </div>
      </section>

      <Faqs lang={lang} num="02" />

      <FireCta lang={lang} />
    </>
  );
}
