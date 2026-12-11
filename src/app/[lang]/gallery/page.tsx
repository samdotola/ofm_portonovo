import { notFound } from "next/navigation";
import { allPhotos, galleryOrder } from "@/data/gallery";
import { photos } from "@/data/gallery";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { breadcrumbJsonLd, galleryJsonLd, pageMeta } from "@/lib/seo";
import { FireCta, JsonLd, Kicker, PageHero, Title, splitTitle } from "@/components/ui";
import { Lightbox } from "@/components/Lightbox";

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const g = getDictionary(lang).gallery;
  return pageMeta({ lang, path: "/gallery", title: g.metaTitle, description: g.metaDescription });
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const g = t.gallery;
  const labels = { prev: t.common.prev, next: t.common.next, close: t.common.close, open: t.common.openPhoto };

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(lang, [{ name: t.nav.gallery, path: "/gallery" }]), galleryJsonLd(lang, g.metaTitle, allPhotos)]} />

      <PageHero lang={lang} kicker={g.heroEyebrow} a={g.heroTitleA} b={g.heroTitleB} lead={g.heroLead} photo={photos.white} crumb={t.nav.gallery} position="object-[50%_55%]" />

      {/* Sticky chapter index */}
      <nav aria-label={g.heroEyebrow} className="sticky top-0 z-30 border-y border-rule bg-ink/90 backdrop-blur">
        <ul className="container-x flex gap-6 overflow-x-auto py-4 text-[0.7rem] font-bold uppercase tracking-[0.22em] [scrollbar-width:none]">
          {galleryOrder.map((group, i) => (
            <li key={group} className="shrink-0">
              <a href={`#${group}`} className="link-grow text-bone/70 hover:text-flame">
                <span className="text-flame">{String(i + 1).padStart(2, "0")}</span> {g.groups[group]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {galleryOrder.map((group, i) => {
        const items = allPhotos.filter((p) => p.group === group);
        if (!items.length) return null;
        const [a, b] = splitTitle(g.groups[group], 1);
        return (
          <section key={group} id={group} className={`scroll-mt-16 py-20 sm:py-28 ${i % 2 ? "bg-char" : "bg-ink"}`}>
            <div className="container-x">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <Kicker num={String(i + 1).padStart(2, "0")}>{`${items.length} photos`}</Kicker>
                  <Title a={a} b={b} className="mt-5 text-[2.6rem] text-bone min-[400px]:text-6xl sm:text-7xl" />
                </div>
                {group === "outpouring" && <p data-anim="up" className="max-w-md leading-relaxed text-bone/65">{g.outpouringText}</p>}
              </div>
              <div className="mt-12">
                <Lightbox items={items} lang={lang} labels={labels} layout={items.length > 4 ? "columns-2 lg:columns-3" : "columns-2 lg:columns-4"} />
              </div>
            </div>
          </section>
        );
      })}

      <FireCta lang={lang} />
    </>
  );
}
