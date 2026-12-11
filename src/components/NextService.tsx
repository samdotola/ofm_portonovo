"use client";

import { useEffect, useState } from "react";
import { formatTime, weeklyServices } from "@/data/site";
import type { Locale } from "@/i18n/config";

const DAY_INDEX = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 } as const;
const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

/** Minutes since Sunday 00:00 in Porto-Novo (West Africa Time, UTC+1, no daylight saving). */
function nowInPortoNovo(d = new Date()) {
  const wat = new Date(d.getTime() + 60 * 60 * 1000);
  return wat.getUTCDay() * 1440 + wat.getUTCHours() * 60 + wat.getUTCMinutes() + wat.getUTCSeconds() / 60;
}

function compute() {
  const now = nowInPortoNovo();
  const slots = weeklyServices.map((s) => ({ s, start: DAY_INDEX[s.dayOfWeek] * 1440 + toMin(s.start), end: DAY_INDEX[s.dayOfWeek] * 1440 + toMin(s.end) }));
  const live = slots.find((x) => now >= x.start && now < x.end);
  if (live) return { live: true as const, s: live.s, left: 0 };
  const next = slots
    .map((x) => ({ ...x, wait: (x.start - now + 10080) % 10080 }))
    .sort((a, b) => a.wait - b.wait)[0];
  return { live: false as const, s: next.s, left: next.wait };
}

type Labels = {
  nextService: string;
  liveNow: string;
  startsIn: string;
  units: { d: string; h: string; m: string; s: string };
  days: Record<string, string>;
  names: Record<string, string>;
};

/** "Next service: Tuesday 18h30 — starts in 1d 04h 12min 09s", or a live badge while a service is on. */
export function NextService({ lang, labels, className = "" }: { lang: Locale; labels: Labels; className?: string }) {
  const [state, setState] = useState<ReturnType<typeof compute> | null>(null);

  useEffect(() => {
    const update = () => setState(compute());
    const first = setTimeout(update, 0);
    const id = setInterval(update, 1000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);

  const sunday = weeklyServices[0];
  const s = state?.s ?? sunday;
  const total = Math.max(0, Math.floor((state?.left ?? 0) * 60));
  const d = Math.floor(total / 86400), h = Math.floor((total % 86400) / 3600), m = Math.floor((total % 3600) / 60), sec = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  const u = labels.units;

  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`} aria-live="off">
      <div className="flex items-center gap-3">
        <span className={state?.live ? "live-dot" : "size-2.5 rotate-45 bg-gold"} />
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.24em] text-bone/70">
          {state?.live ? labels.liveNow : labels.nextService}
        </span>
      </div>
      <p className="font-display text-xl font-bold uppercase tracking-wide text-bone sm:text-2xl">
        {labels.days[s.day]} · {formatTime(s.start, lang)} <span className="text-bone/50">—</span>{" "}
        <span className="text-flame">{labels.names[s.id]}</span>
      </p>
      {state && !state.live && (
        <p className="font-display text-xl font-bold tabular-nums tracking-wider text-gold sm:text-2xl">
          <span className="mr-2 font-sans text-[0.68rem] font-bold uppercase tracking-[0.2em] text-bone/55">{labels.startsIn}</span>
          {d > 0 && <>{d}{u.d} </>}
          {pad(h)}{u.h} {pad(m)}{u.m} <span className="text-gold/70">{pad(sec)}{u.s}</span>
        </p>
      )}
    </div>
  );
}
