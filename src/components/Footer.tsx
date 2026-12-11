import Image from "next/image";
import Link from "next/link";
import { formatTime, site, telHref, weeklyServices } from "@/data/site";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";
import { Facebook, Mail, MapPin, Phone, Youtube } from "./icons";
import { Marquee } from "./ui";

export function Footer({ lang, links }: { lang: Locale; links: { href: string; label: string }[] }) {
  const t = getDictionary(lang);
  const { address, contact, socials } = site;
  const socialLinks = [
    { href: socials.facebook, label: "Facebook", Icon: Facebook },
    { href: socials.youtube, label: "YouTube", Icon: Youtube },
  ].filter((s) => s.href);

  return (
    <footer className="grain relative overflow-hidden border-t border-rule bg-char text-bone">
      <Marquee items={t.marquee2} outline className="border-b border-rule py-6 text-6xl sm:text-8xl" />

      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr]">
          <div>
            <div className="flex items-center gap-4">
              <Image src="/brand/ofm-logo.png" alt="" width={64} height={64} className="size-16 object-contain" />
              <div className="leading-none">
                <p className="h-display text-3xl">Omega Fire</p>
                <p className="mt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.3em] text-flame">Porto-Novo · {site.branch}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/65">{t.footer.about}</p>
            <p className="h-serif fire-text mt-6 text-3xl">{t.footer.tagline}</p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.shortName} · ${label}`}
                  className="flex size-11 items-center justify-center border border-rule text-bone/80 transition hover:border-flame hover:bg-flame hover:text-ink"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="kicker">{t.footer.visit}</h2>
            <address className="mt-6 space-y-4 text-sm not-italic leading-relaxed text-bone/75">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 shrink-0 text-flame" />
                <span>
                  {address.landmark[lang]},<br />
                  {address.city}, {address.region}, {address.country}
                </span>
              </p>
              {contact.phones.map((n) => (
                <p key={n} className="flex gap-3">
                  <Phone className="shrink-0 text-flame" />
                  <a href={telHref(n)} className="link-grow whitespace-nowrap hover:text-bone">{n}</a>
                </p>
              ))}
              {contact.email && (
                <p className="flex gap-3">
                  <Mail className="shrink-0 text-flame" />
                  <a href={`mailto:${contact.email}`} className="link-grow">{contact.email}</a>
                </p>
              )}
            </address>
          </div>

          <div>
            <h2 className="kicker">{t.footer.times}</h2>
            <ul className="mt-6 text-sm">
              {weeklyServices.map((s) => (
                <li key={s.id} className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                  <span className="text-bone/75">{t.services[s.id].name}</span>
                  <span className="whitespace-nowrap font-display text-lg font-bold uppercase text-gold">
                    {t.days[s.day].slice(0, 3)} {formatTime(s.start, lang)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="kicker">{t.footer.explore}</h2>
            <ul className="mt-6 space-y-2.5 text-sm">
              {links.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-grow text-bone/75 hover:text-bone">{n.label}</Link>
                </li>
              ))}
              <li>
                <a href={site.hq.website} target="_blank" rel="noopener noreferrer" className="link-grow text-bone/75 hover:text-bone">
                  {t.footer.hq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p aria-hidden className="h-display mt-16 select-none text-center text-[19vw] leading-[0.8] text-bone/[0.04] lg:text-[13.5rem]">
          Victory Arena
        </p>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-rule pt-6 text-xs text-bone/45 lg:flex-row lg:gap-10">
          <p className="shrink-0">© {site.copyrightYear} {site.legalName}. {t.footer.rights}</p>
          <p className="max-w-2xl lg:text-right">{t.footer.scripture}</p>
        </div>
      </div>
    </footer>
  );
}
