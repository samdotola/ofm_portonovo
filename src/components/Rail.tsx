"use client";

import { useRef, type ReactNode } from "react";
import { ArrowRight } from "./icons";

/** Horizontal photo rail: swipe on phones, drag with the mouse or use the arrows on desktop. */
export function Rail({ children, prev, next }: { children: ReactNode; prev: string; next: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const by = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={ref}
        className="rail pb-2"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          const el = ref.current!;
          drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4) { d.moved = true; ref.current!.classList.add("is-dragging"); }
          ref.current!.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => { drag.current.down = false; ref.current?.classList.remove("is-dragging"); }}
        onPointerLeave={() => { drag.current.down = false; ref.current?.classList.remove("is-dragging"); }}
      >
        {children}
      </div>
      <div className="mt-6 flex gap-2">
        <button type="button" onClick={() => by(-1)} aria-label={prev} className="flex size-12 items-center justify-center border border-rule text-bone transition hover:border-flame hover:bg-flame hover:text-ink">
          <ArrowRight className="rotate-180" />
        </button>
        <button type="button" onClick={() => by(1)} aria-label={next} className="flex size-12 items-center justify-center border border-rule text-bone transition hover:border-flame hover:bg-flame hover:text-ink">
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
