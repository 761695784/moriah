"use client";

import { useEffect, useRef } from "react";

export type DustControl = { speed: number; glow: number };

/**
 * Poussière d'or en suspension (bokeh) dessinée dans un canvas.
 * - suspendue hors écran et en mouvement réduit
 * - DPR plafonné à 1,5, nombre de particules réduit sur mobile
 * - `control.speed` / `control.glow` sont pilotés par la scène (éclat à l'ouverture)
 */
export function GoldDust({ control, className }: { control: React.RefObject<DustControl>; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const N = mobile ? 42 : 95;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    type P = { x: number; y: number; z: number; r: number; a: number; t: number; vx: number };
    const ps: P[] = [];
    const spawn = (p: Partial<P> = {}): P => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: 0.15 + Math.random() * 0.85,
      r: 0,
      a: 0.25 + Math.random() * 0.6,
      t: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.15,
      ...p,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!ps.length) for (let i = 0; i < N; i++) ps.push(spawn());
    };

    // Sprite de bokeh pré-rendu (dégradé radial champagne)
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sctx = sprite.getContext("2d")!;
    const g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,236,205,1)");
    g.addColorStop(0.35, "rgba(232,198,150,0.55)");
    g.addColorStop(1, "rgba(212,175,124,0)");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 64, 64);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const { speed, glow } = control.current ?? { speed: 1, glow: 0 };
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of ps) {
        p.t += 0.012;
        p.y -= (0.12 + p.z * 0.45) * speed;
        p.x += p.vx + Math.sin(p.t) * 0.12 * p.z;
        if (p.y < -20) Object.assign(p, spawn({ y: h + 20 }));
        const size = (2 + p.z * 9) * (1 + glow * 0.6);
        const px = p.x + pointer.x * p.z * 26;
        const py = p.y + pointer.y * p.z * 18;
        ctx.globalAlpha = Math.min(1, p.a * (0.55 + Math.sin(p.t * 1.7) * 0.25 + glow * 0.4));
        ctx.drawImage(sprite, px - size, py - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth - 0.5;
      pointer.ty = e.clientY / window.innerHeight - 0.5;
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(canvas);
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [control]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
