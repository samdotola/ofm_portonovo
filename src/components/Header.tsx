"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import { ArrowRight, Close, Phone } from "./icons";

type NavItem = { href: string; label: string };

/**
 * Floats over the full-bleed page photos. Turns solid once you scroll, slides away when you scroll down
 * and comes back when you scroll up. On phones, "Menu" opens a full-screen list of big links.
 */
export function Header({
  lang,
  nav,
  give,
  phone,
  phoneHref,
  address,
  labels,
}: {
  lang: Locale;
  nav: NavItem[];
  give: NavItem;
  phone: string;
  phoneHref: string;
  address: string;
  labels: { openMenu: string; closeMenu: string; language: string; switchTo: string; home: string; menu: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > 160 && y > last.current + 4);
      if (y < last.current - 4 || y < 160) setHidden(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const other: Locale = lang === "fr" ? "en" : "fr";
  const switchHref = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`) || `/${other}`;
  const isActive = (h: string) => pathname === h;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid || open ? "border-b border-rule bg-ink/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-3 sm:h-20">
          <Link href={`/${lang}`} className="group flex min-w-0 items-center gap-3" aria-label={labels.home} onClick={() => setOpen(false)}>
            <Image
              src="/brand/ofm-logo.png"
              alt=""
              width={48}
              height={48}
              preload
              className="size-10 shrink-0 object-contain transition-transform duration-700 group-hover:rotate-[360deg] sm:size-12"
            />
            <span className="min-w-0 leading-none">
              <span className="block truncate font-display text-[1.05rem] font-extrabold uppercase tracking-wide text-bone min-[400px]:text-xl">
                Omega Fire
              </span>
              <span className="mt-1 block whitespace-nowrap text-[0.58rem] font-bold uppercase tracking-[0.3em] text-flame min-[400px]:text-[0.62rem]">
                Porto-Novo · Victory Arena
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
                    active ? "text-gold" : "text-bone/80 hover:text-bone"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-flame transition-transform duration-500 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href={switchHref}
              hrefLang={other}
              lang={other}
              aria-label={`${labels.language}: ${labels.switchTo}`}
              className="flex h-10 items-center gap-1 border border-rule px-2.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-bone transition hover:border-flame"
            >
              <span className={lang === "fr" ? "text-flame" : "text-bone/45"}>FR</span>
              <span className="text-bone/25">/</span>
              <span className={lang === "en" ? "text-flame" : "text-bone/45"}>EN</span>
            </Link>
            <Link href={give.href} className="btn btn-fire hidden !px-5 !py-3 sm:inline-flex">
              {give.label}
            </Link>
            <button
              type="button"
              className="flex h-10 items-center gap-2.5 border border-rule px-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-bone lg:hidden"
              aria-expanded={open}
              aria-controls="menu-overlay"
              aria-label={open ? labels.closeMenu : labels.openMenu}
              onClick={() => setOpen((x) => !x)}
            >
              <span className="hidden min-[360px]:inline">{labels.menu}</span>
              {open ? (
                <Close className="size-4" />
              ) : (
                <span className="flex w-4 flex-col gap-[5px]" aria-hidden>
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-2/3 bg-current" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu (phones and tablets) */}
      <div
        id="menu-overlay"
        className={`fixed inset-0 z-40 flex flex-col bg-ink transition-[clip-path] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <div aria-hidden className="absolute -right-32 bottom-0 size-96 rounded-full bg-ember/20 blur-3xl" />
        <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center gap-1 pt-20">
          {[...nav, give].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" } as CSSProperties}
              className={`group flex items-baseline gap-4 border-b border-rule py-3 transition-[transform,opacity] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <span className="font-display text-sm font-bold text-gold">{String(i + 1).padStart(2, "0")}</span>
              <span className={`h-display text-[2.6rem] min-[400px]:text-5xl ${isActive(item.href) ? "fire-text" : "text-bone"}`}>{item.label}</span>
              <ArrowRight className="ml-auto self-center text-flame opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </nav>
        <div className="container-x relative space-y-2 pb-8 pt-6 text-sm text-bone/60">
          <a href={phoneHref} tabIndex={open ? 0 : -1} className="flex items-center gap-2 font-semibold text-bone">
            <Phone className="size-4 text-flame" /> {phone}
          </a>
          <p>{address}</p>
        </div>
      </div>
    </>
  );
}
