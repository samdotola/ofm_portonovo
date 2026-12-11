"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * All scroll motion for the site, in one place:
 * - [data-anim="up" | "clip" | "line" | "flip"] and [data-split] get the class "in" when they scroll into view
 * - [data-parallax="0.15"] drifts while you scroll
 * - .spotlight sections get a glow that follows the pointer
 * - the flame bar at the very top shows how far down the page you are
 * The <html> gets "js-motion" from an inline script in the layout, so nothing flashes before this runs.
 */
export function Motion() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (window as unknown as { __motion?: boolean }).__motion = true;
    const root = document.documentElement;
    root.classList.add("js-motion");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targets = document.querySelectorAll<HTMLElement>("[data-anim],[data-split]");
    // A photo hidden by clip-path has no visible area, so the browser never reports it as on screen.
    // For those, watch the parent box instead and reveal the photo when the parent appears.
    const watched = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            watched.get(e.target)?.forEach((el) => el.classList.add("in"));
            watched.delete(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    targets.forEach((el) => {
      if (el.classList.contains("in")) return;
      const box = el.dataset.anim === "clip" && el.parentElement ? el.parentElement : el;
      watched.set(box, [...(watched.get(box) ?? []), el]);
      io.observe(box);
    });

    const parallax = reduce ? [] : [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        bar.current?.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
        const vh = window.innerHeight;
        for (const el of parallax) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const f = parseFloat(el.dataset.parallax || "0.15");
          const off = (r.top + r.height / 2 - vh / 2) * -f;
          el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const onMove = (ev: PointerEvent) => {
      const el = (ev.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      el.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    if (!reduce) document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
    };
  }, [pathname]);

  return <div ref={bar} className="progress-bar" aria-hidden />;
}

/** Inline script for <head>: hide animated content before first paint, but show it anyway if JS is slow or fails. */
export const motionBootScript = `document.documentElement.classList.add('js-motion');setTimeout(function(){if(!window.__motion)document.documentElement.classList.remove('js-motion')},4000);`;
