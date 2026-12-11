import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { SectionHead, splitTitle } from "./ui";

/** Questions as an accordion with a rotating plus sign (native <details>, no JavaScript needed). */
export function Faqs({ lang, num }: { lang: Locale; num?: string }) {
  const t = getDictionary(lang);
  const [a, b] = splitTitle(t.visit.faqTitle, 1);
  return (
    <section className="bg-ink py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead num={num} kicker={t.visit.faqEyebrow} a={a} b={b} size="text-[2.9rem] min-[400px]:text-6xl sm:text-7xl" />
        </div>
        <div className="border-t border-rule">
          {t.faqs.map((f, i) => (
            <details key={f.q} data-anim="up" style={{ ["--d" as string]: `${i * 60}ms` }} className="faq group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
                <span className="font-display text-xl font-bold uppercase tracking-wide text-bone transition-colors group-open:text-flame sm:text-2xl">{f.q}</span>
                <span aria-hidden className="relative mt-1.5 size-5 shrink-0 transition-transform duration-500 group-open:rotate-[135deg]">
                  <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-flame" />
                  <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-flame" />
                </span>
              </summary>
              <p className="max-w-2xl pb-7 leading-relaxed text-bone/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
