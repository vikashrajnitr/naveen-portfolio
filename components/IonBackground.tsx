"use client";

import { useEffect, useRef } from "react";

// Hero animation on the dark background: faint, wavy carbon layers (like hard carbon)
// with glowing sodium ions drifting between them.
export function IonBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, t = 0;

    type Ion = { x: number; lane: number; speed: number; phase: number; size: number };
    let ions: Ion[] = [];
    const LAYERS = 8;

    const layerY = (i: number, x: number) => {
      const gap = h / (LAYERS + 1);
      return gap * (i + 1) + Math.sin(x / 150 + i * 1.7 + t / 240) * 7;
    };

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(46, w / 30));
      ions = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        lane: Math.floor(Math.random() * (LAYERS - 1)),
        speed: 0.3 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        size: 1.8 + Math.random() * 1.8,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 1;

      ctx.lineWidth = 1.3;
      for (let i = 0; i < LAYERS; i++) {
        ctx.strokeStyle = "rgba(204,251,241,0.09)";
        const segs = 7;
        const segW = w / segs;
        for (let s = 0; s < segs; s++) {
          const x0 = s * segW + 8 + ((i * 41) % 34);
          const x1 = x0 + segW - 34;
          ctx.beginPath();
          for (let x = x0; x <= x1; x += 8) {
            const y = layerY(i, x);
            if (x === x0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      for (const ion of ions) {
        const yTop = layerY(ion.lane, ion.x);
        const yBot = layerY(ion.lane + 1, ion.x);
        const y = (yTop + yBot) / 2 + Math.sin(t / 30 + ion.phase) * ((yBot - yTop) / 5);
        const r = ion.size * 4;
        const glow = ctx.createRadialGradient(ion.x, y, 0, ion.x, y, r);
        glow.addColorStop(0, "rgba(252,211,77,0.45)");
        glow.addColorStop(1, "rgba(245,158,11,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(ion.x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(253,230,138,0.9)";
        ctx.beginPath();
        ctx.arc(ion.x, y, ion.size, 0, Math.PI * 2);
        ctx.fill();
        if (!reduce) {
          ion.x += ion.speed;
          if (ion.x > w + 12) {
            ion.x = -12;
            ion.lane = Math.floor(Math.random() * (LAYERS - 1));
          }
        }
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />;
}
