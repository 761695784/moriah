"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface RingItem {
  src: string;
  alt: string;
  title: string;
  text: string;
}

interface Props {
  items: RingItem[];
  /** Secondes à l'écran avant la rotation suivante. */
  interval?: number;
  ariaLabel: string;
}

const Icon = ({ d }: { d: string }) => (
  <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/**
 * Anneau 3D (CSS, sans WebGL) : les visuels sont disposés en cercle ; toutes les `interval` secondes,
 * l'anneau tourne et amène le suivant face au visiteur, sa légende se lève.
 * Glisser, flèches, clavier, points avec barre de progression, bouton pause.
 * Lecture automatique suspendue au survol, hors écran, pendant un glisser et en mouvement réduit.
 */
export function RingCarousel({ items, interval = 3.4, ariaLabel }: Props) {
  const N = items.length;
  const STEP = 360 / N;
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const rot = useRef({ v: 0 });
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const visible = useInView(root, "-10% 0px");
  const reduced = useReducedMotion();
  const indexOf = useCallback((v: number) => ((Math.round(-v / STEP) % N) + N) % N, [N, STEP]);

  const render = useCallback(() => {
    if (ring.current) ring.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${rot.current.v}deg)`;
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const curIdx = Math.round(-rot.current.v / STEP);
      let delta = (((target - curIdx) % N) + N) % N;
      if (delta > N / 2) delta -= N; // chemin le plus court
      const to = -(curIdx + delta) * STEP;
      gsap.killTweensOf(rot.current);
      if (reduced) {
        rot.current.v = to;
        render();
      } else gsap.to(rot.current, { v: to, duration: 1.5, ease: "power3.inOut", onUpdate: render });
      setActive(indexOf(to));
    },
    [N, STEP, reduced, render, indexOf],
  );

  const autoplay = playing && !hold && visible && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const call = gsap.delayedCall(interval, () => goTo(active + 1));
    return () => {
      call.kill();
    };
  }, [autoplay, active, goTo, interval]);

  useGSAP(
    () => {
      const bar = root.current?.querySelector<HTMLElement>(`[data-dot="${active}"] .rc-fill`);
      gsap.set(".rc-fill", { scaleX: 0 });
      if (!bar) return;
      if (autoplay) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: interval, ease: "none" });
      else gsap.set(bar, { scaleX: 1 });
    },
    { scope: root, dependencies: [active, autoplay, interval] },
  );

  useGSAP(
    () => {
      render();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".rc-tilt", { rotateX: 14, yPercent: 8 }, { rotateX: 0, yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: 0.6 } });
      });
    },
    { scope: root },
  );

  // Glisser pour tourner
  const drag = useRef<{ x: number; v: number; moved: boolean } | null>(null);

  return (
    <div ref={root} className="overflow-x-clip">
      <div
        className="relative h-[calc(var(--w)/var(--ar)+40px)] cursor-grab touch-pan-y select-none [--ar:1.08] [--r:calc(var(--w)*0.9)] [--w:80vw] [perspective:1500px] active:cursor-grabbing sm:[--ar:1.6] sm:[--w:min(70vw,980px)] lg:[--ar:2.15] lg:[--w:min(64vw,980px)]"
        role="region"
        tabIndex={0}
        aria-roledescription="carrousel"
        aria-label={ariaLabel}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          gsap.killTweensOf(rot.current);
          drag.current = { x: e.clientX, v: rot.current.v, moved: false };
          setHold(true);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 6 && !d.moved) {
            d.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          if (d.moved) {
            rot.current.v = d.v + (dx / window.innerWidth) * 140;
            render();
          }
        }}
        onPointerUp={() => {
          const d = drag.current;
          drag.current = null;
          setHold(false);
          if (d?.moved) goTo(indexOf(rot.current.v));
        }}
        onPointerCancel={() => {
          drag.current = null;
          setHold(false);
        }}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => !drag.current && setHold(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(active + 1);
          if (e.key === "ArrowLeft") goTo(active - 1);
        }}
      >
        <div className="rc-tilt absolute inset-0 [transform-style:preserve-3d]">
          <div ref={ring} className="absolute left-1/2 top-5 h-[calc(var(--w)/var(--ar))] w-[var(--w)] -translate-x-1/2 [transform-style:preserve-3d]">
            {items.map((it, i) => {
              const on = i === active;
              return (
                <figure
                  key={it.src}
                  role="group"
                  aria-roledescription="diapositive"
                  aria-label={`${i + 1} sur ${N} : ${it.title}`}
                  aria-hidden={!on}
                  className="absolute inset-0 overflow-hidden rounded-[20px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] [backface-visibility:hidden]"
                  style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))` }}
                >
                  <Image src={it.src} alt={it.alt} fill sizes="(min-width: 640px) 64vw, 80vw" draggable={false} className="object-cover" />
                  <div className={`absolute inset-0 bg-black transition-opacity duration-700 ${on ? "opacity-0" : "opacity-55"}`} />
                  <div className={`absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/75 to-transparent transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`} />
                  <figcaption className="absolute inset-x-0 bottom-0 p-[clamp(18px,3vw,40px)] text-white">
                    <span className="block overflow-hidden">
                      <span className={`font-display block text-[clamp(1.5rem,3.2vw,3rem)] leading-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "translate-y-0 delay-[650ms]" : "translate-y-[110%]"}`}>
                        {it.title}
                      </span>
                    </span>
                    <span className="mt-2 block overflow-hidden">
                      <span className={`block max-w-[44ch] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "translate-y-0 delay-[780ms]" : "translate-y-[110%]"}`}>{it.text}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <button type="button" onClick={() => goTo(active - 1)} className="grid size-11 place-items-center rounded-full border border-current/30" aria-label="Précédent">
          <Icon d="M15 18l-6-6 6-6" />
        </button>
        <div className="flex items-center gap-2" role="group" aria-label="Choisir un visuel">
          {items.map((it, i) => (
            <button
              key={it.src}
              type="button"
              data-dot={i}
              aria-label={`${i + 1}. ${it.title}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
              className={`relative h-1.5 overflow-hidden rounded-full bg-current/25 transition-[width] duration-500 ${i === active ? "w-12" : "w-4"}`}
            >
              <span className="rc-fill absolute inset-0 origin-left scale-x-0 rounded-full bg-accent" />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => goTo(active + 1)} className="grid size-11 place-items-center rounded-full border border-current/30" aria-label="Suivant">
          <Icon d="M9 18l6-6-6-6" />
        </button>
        {!reduced && (
          <button type="button" onClick={() => setPlaying((p) => !p)} className="grid size-11 place-items-center rounded-full" aria-label={playing ? "Mettre en pause" : "Relancer"}>
            <Icon d={playing ? "M10 5v14M16 5v14" : "M7 5l12 7-12 7z"} />
          </button>
        )}
      </div>
      <p className="sr-only" aria-live={autoplay ? "off" : "polite"}>{`Visuel ${active + 1} sur ${N} : ${items[active].title}`}</p>
    </div>
  );
}
