"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Photo } from "@/data/gallery";
import type { Locale } from "@/i18n/config";
import { ArrowRight, Close } from "./icons";

/** Photo mosaic; tapping a photo opens it full screen (arrows, swipe, Esc to close). */
export function Lightbox({
  items,
  lang,
  labels,
  layout = "columns-2 lg:columns-3",
}: {
  items: Photo[];
  lang: Locale;
  labels: { prev: string; next: string; close: string; open: string };
  layout?: string;
}) {
  const [i, setI] = useState<number | null>(null);
  const touch = useRef(0);
  const go = useCallback((d: number) => setI((v) => (v === null ? v : (v + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (i === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [i, go]);

  const cur = i === null ? null : items[i];

  return (
    <>
      <div className={`${layout} gap-3 sm:gap-4`}>
        {items.map((p, n) => (
          <div key={p.src} className="mb-3 break-inside-avoid sm:mb-4">
          <figure data-anim="clip" style={{ "--d": `${(n % 3) * 120}ms` } as CSSProperties} className="zoom group relative overflow-hidden bg-smoke">
            <button type="button" onClick={() => setI(n)} className="block w-full cursor-zoom-in text-left" aria-label={`${labels.open}: ${p.alt[lang]}`}>
              <Image src={p.src} alt={p.alt[lang]} width={p.w} height={p.h} quality={85} sizes="(min-width: 1024px) 26rem, 50vw" className="h-auto w-full" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 bg-gradient-to-t from-ink/90 to-transparent p-3 pt-12 text-[0.72rem] font-medium leading-snug text-bone opacity-90 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-4 sm:pt-16 sm:text-sm">
                <span className="mr-2 font-display text-flame">{String(n + 1).padStart(2, "0")}</span>
                {p.alt[lang]}
              </figcaption>
            </button>
          </figure>
          </div>
        ))}
      </div>

      {cur && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={cur.alt[lang]}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-sm"
          onClick={() => setI(null)}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <span className="font-display text-lg font-bold tracking-widest text-gold">
              {String((i ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => setI(null)} aria-label={labels.close} className="flex size-11 items-center justify-center border border-rule text-bone hover:bg-bone hover:text-ink">
              <Close />
            </button>
          </div>
          <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image key={cur.src} src={cur.src} alt={cur.alt[lang]} fill quality={85} sizes="100vw" className="hero-in object-contain" />
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="flex size-12 shrink-0 items-center justify-center border border-rule text-bone hover:bg-flame hover:text-ink">
              <ArrowRight className="rotate-180" />
            </button>
            <p className="text-center text-sm text-bone/80">{cur.alt[lang]}</p>
            <button type="button" onClick={() => go(1)} aria-label={labels.next} className="flex size-12 shrink-0 items-center justify-center border border-rule text-bone hover:bg-flame hover:text-ink">
              <ArrowRight />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
