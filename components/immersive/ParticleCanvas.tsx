"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Props {
  /** « rain » : gouttes qui tombent. « bubbles » : bulles qui montent. */
  mode: "rain" | "bubbles";
  density?: number;
  color?: string;
  className?: string;
}

interface P {
  x: number;
  y: number;
  r: number;
  v: number;
  drift: number;
  phase: number;
  a: number;
}

/**
 * Particules en Canvas 2D (pas de WebGL : quelques dizaines d'éléments suffisent).
 * Suspendu hors écran, absent en mouvement réduit, densité divisée par deux sur mobile.
 */
export function ParticleCanvas({ mode, density = 60, color = "255,255,255", className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref, "100px");

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced || !visible) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const n = Math.round(density * (w < 768 ? 0.5 : 1));
    const spawn = (initial: boolean): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : mode === "rain" ? -20 : h + 20,
      r: mode === "rain" ? 0.8 + Math.random() * 1.4 : 1.5 + Math.random() * 5.5,
      v: mode === "rain" ? 380 + Math.random() * 420 : 30 + Math.random() * 70,
      drift: (Math.random() - 0.5) * (mode === "rain" ? 20 : 14),
      phase: Math.random() * Math.PI * 2,
      a: 0.15 + Math.random() * 0.45,
    });
    const ps: P[] = Array.from({ length: n }, () => spawn(true));

    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if (mode === "rain") {
          p.y += p.v * dt;
          p.x += p.drift * dt;
          ctx.strokeStyle = `rgba(${color},${p.a})`;
          ctx.lineWidth = p.r;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.drift * 0.03, p.y - p.v * 0.045);
          ctx.stroke();
          if (p.y > h + 30) ps[i] = spawn(false);
        } else {
          p.phase += dt * 1.6;
          p.y -= p.v * dt;
          p.x += Math.sin(p.phase) * p.drift * dt;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${color},${p.a + 0.2})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = `rgba(${color},${p.a * 0.35})`;
          ctx.fill();
          // reflet
          ctx.beginPath();
          ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.28, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${Math.min(1, p.a + 0.35)})`;
          ctx.fill();
          if (p.y < -20) ps[i] = spawn(false);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [mode, density, color, reduced, visible]);

  if (reduced) return null;
  return <canvas ref={ref} aria-hidden className={className} />;
}
