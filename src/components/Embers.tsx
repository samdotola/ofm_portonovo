"use client";

import { useEffect, useRef } from "react";

/** Glowing embers rising through a section, drawn on a canvas. Pauses when off screen; off for reduced motion. */
export function Embers({ density = 1, className = "" }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type P = { x: number; y: number; r: number; vy: number; vx: number; life: number; max: number; hue: number; wob: number };
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let ps: P[] = [];

    const spawn = (anywhere = false): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: Math.random() * 1.9 + 0.5,
      vy: Math.random() * 0.7 + 0.35,
      vx: (Math.random() - 0.5) * 0.3,
      life: 0,
      max: Math.random() * 380 + 220,
      hue: 18 + Math.random() * 28,
      wob: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, (w / 14) * density));
      ps = Array.from({ length: n }, () => spawn(true));
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.life++; p.wob += 0.03;
        p.y -= p.vy; p.x += p.vx + Math.sin(p.wob) * 0.25;
        const t = p.life / p.max;
        if (t >= 1 || p.y < -10) { ps[i] = spawn(); continue; }
        const a = Math.sin(t * Math.PI) * 0.9;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        g.addColorStop(0, `hsla(${p.hue + 15}, 100%, 70%, ${a})`);
        g.addColorStop(0.35, `hsla(${p.hue}, 100%, 55%, ${a * 0.5})`);
        g.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2); ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(tick);
    };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
