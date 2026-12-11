import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { photos } from "@/data/gallery";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { cssVars as v, FireCta, JsonLd, Kicker, Marquee, PageHero, SectionHead, splitTitle, Title } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/give">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).givePage;
  return pageMeta({ lang, path: "/give", title: t.metaTitle, description: t.metaDescription });
}

export default async function GivePage({ params }: PageProps<"/[lang]/give">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const g = t.givePage;
  const accounts = site.giving.accounts;
  const [wA, wB] = splitTitle(g.waysTitle, 2);
  const [acA, acB] = splitTitle(g.accountsTitle, 2);
  const [whyA, whyB] = splitTitle(g.whyTitle, 1);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, [{ name: t.nav.give, path: "/give" }])} />

      <PageHero lang={lang} kicker={g.heroEyebrow} a={g.heroTitleA} b={g.heroTitleB} lead={g.heroLead} photo={photos.worship2} crumb={t.nav.give} />

      <section className="spotlight gridlines relative bg-ink py-24 sm:py-32">
        <div className="container-x">
          <SectionHead num="01" kicker={g.waysEyebrow} a={wA} b={wB} />
          <ol className="mt-14 grid gap-px bg-rule md:grid-cols-3">
            {g.ways.map((w, i) => (
              <li key={w.title} data-anim="up" style={v({ "--d": `${i * 120}ms` })} className="group relative isolate overflow-hidden bg-ink p-7 sm:p-9">
                <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-0 bg-gradient-to-t from-ember/30 to-transparent transition-[height] duration-700 group-hover:h-full" />
                <span className="font-display text-7xl font-extrabold leading-none text-ash transition-colors group-hover:text-flame">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h-display mt-8 text-4xl text-bone">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-bone/65">{w.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Accounts on paper, like tickets */}
      <section className="relative overflow-hidden bg-paper py-24 text-ink sm:py-32">
        <div className="container-x">
          <Kicker num="02">{g.heroEyebrow}</Kicker>
          <Title a={acA} b={acB} className="mt-6 max-w-4xl text-[2.6rem] text-ink min-[400px]:text-6xl sm:text-7xl" />
          {accounts.length ? (
            <ul className="mt-14 grid gap-4 sm:grid-cols-2">
              {accounts.map((a, i) => (
                <li key={a.provider} data-anim="flip" style={v({ "--d": `${i * 110}ms` })} className="relative border border-ink bg-paper">
                  <div className="flex items-center justify-between gap-4 border-b border-dashed border-ink/40 px-5 py-4 sm:px-7">
                    <span className="h-display text-3xl text-ink sm:text-4xl">{a.provider}</span>
                    <span className="bg-ink px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-paper">{a.label[lang]}</span>
                  </div>
                  <div className="px-5 py-6 sm:px-7">
                    <p className="font-display text-[2.1rem] font-extrabold leading-none tracking-tight text-ember min-[400px]:text-5xl" style={{ fontVariantNumeric: "tabular-nums" }}>
                      {a.number}
                    </p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-ink/50">{g.accountName}</p>
                    <p className="mt-1 font-semibold text-ink">{a.name}</p>
                  </div>
                  <span aria-hidden className="absolute -left-3 top-[4.1rem] size-6 rounded-full border border-ink bg-paper [clip-path:inset(0_0_0_50%)]" />
                  <span aria-hidden className="absolute -right-3 top-[4.1rem] size-6 rounded-full border border-ink bg-paper [clip-path:inset(0_50%_0_0)]" />
                </li>
              ))}
            </ul>
          ) : (
            <p data-anim="up" className="mt-10 max-w-2xl text-lg text-ink/75">{g.pending}</p>
          )}
          <p data-anim="up" className="mt-8 max-w-2xl border-l-2 border-ember pl-4 text-sm leading-relaxed text-ink/70">{g.safety}</p>
        </div>
      </section>

      <div className="overflow-hidden border-y border-rule bg-ink py-8">
        <Marquee items={[g.giveVerse, g.heroTitleA + " " + g.heroTitleB]} className="text-5xl sm:text-7xl" />
      </div>

      <section className="bg-ink py-24 sm:py-32">
        <div className="container-x max-w-5xl">
          <SectionHead num="03" kicker={g.heroEyebrow} a={whyA} b={whyB} lead={g.why} />
        </div>
      </section>

      <FireCta lang={lang} />
    </>
  );
}
