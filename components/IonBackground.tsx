"use client";

import { useEffect, useRef } from "react";

// Hero animation: stacked, slightly wavy carbon layers (like hard carbon) with
// sodium ions drifting between them, as during charge and discharge.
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

    type Ion = { x: number; lane: number; speed: number; phase: number };
    let ions: Ion[] = [];
    const LAYERS = 7;

    const layerY = (i: number, x: number) => {
      const gap = h / (LAYERS + 1);
      return gap * (i + 1) + Math.sin(x / 140 + i * 1.7) * 6;
    };

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(40, w / 36));
      ions = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        lane: Math.floor(Math.random() * (LAYERS - 1)),
        speed: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 1;

      // Carbon layers: short, slightly misaligned segments (disordered "card-house" look).
      ctx.lineWidth = 1.4;
      for (let i = 0; i < LAYERS; i++) {
        ctx.strokeStyle = "rgba(15,118,110,0.16)";
        const segs = 6;
        const segW = w / segs;
        for (let s = 0; s < segs; s++) {
          const x0 = s * segW + 10 + ((i * 37) % 30);
          const x1 = x0 + segW - 30;
          ctx.beginPath();
          for (let x = x0; x <= x1; x += 8) {
            const y = layerY(i, x);
            if (x === x0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      // Sodium ions travelling between layers.
      for (const ion of ions) {
        const yTop = layerY(ion.lane, ion.x);
        const yBot = layerY(ion.lane + 1, ion.x);
        const y = (yTop + yBot) / 2 + Math.sin(t / 30 + ion.phase) * ((yBot - yTop) / 5);
        const glow = ctx.createRadialGradient(ion.x, y, 0, ion.x, y, 9);
        glow.addColorStop(0, "rgba(180,83,9,0.35)");
        glow.addColorStop(1, "rgba(180,83,9,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(ion.x, y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(180,83,9,0.75)";
        ctx.beginPath();
        ctx.arc(ion.x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        if (!reduce) {
          ion.x += ion.speed;
          if (ion.x > w + 10) {
            ion.x = -10;
            ion.lane = Math.floor(Math.random() * (LAYERS - 1));
          }
        }
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    // Pause when the hero is off-screen.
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
