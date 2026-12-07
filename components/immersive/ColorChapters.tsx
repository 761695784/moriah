"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, type ScrollTrigger } from "@/lib/animations/gsap";
import { scrollToTarget } from "@/lib/animations/lenis-store";

export interface Chapter {
  /** Couleur de fond du chapitre (de préférence relevée sur la marque ou le produit). */
  color: string;
  /** Couleur du texte, contrastée (AA) sur `color`. */
  ink: string;
  /** Mot géant affiché derrière le contenu. */
  word: string;
  title: string;
  text: string;
  /** Visuel facultatif au centre (image détourée, 3D…). */
  media?: React.ReactNode;
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => x * x * (3 - 2 * x);

/** Progression 0 → 1 → index flottant, avec un palier de lecture sur chaque chapitre. */
function toIndex(p: number, n: number) {
  const x = p * (n - 1 + 0.4);
  const base = Math.floor(x);
  const frac = clamp((x - base - 0.3) / 0.6, 0, 1);
  return Math.min(n - 1, base + smooth(frac));
}

/**
 * Chapitres de couleur : la scène est épinglée ; à chaque chapitre, une vague circulaire
 * de sa couleur recouvre la précédente, le mot géant glisse, le contenu change.
 * Mouvement réduit : chapitres empilés, sans épinglage (le contenu reste identique).
 */
export function ColorChapters({ chapters, ariaLabel }: { chapters: Chapter[]; ariaLabel: string }) {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const n = chapters.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>(".cc-layer");
        const words = gsap.utils.toArray<HTMLElement>(".cc-word");
        const panels = gsap.utils.toArray<HTMLElement>(".cc-panel");
        const bar = root.current!.querySelector<HTMLElement>(".cc-bar");
        let last = -1;
        const render = (p: number) => {
          const t = toIndex(p, n);
          layers.forEach((el, i) => {
            const r = i === 0 ? 1 : clamp(t - (i - 1), 0, 1);
            el.style.clipPath = `circle(${(r * 150).toFixed(2)}% at 50% 50%)`;
          });
          words.forEach((el, i) => {
            const d = i - t;
            el.style.transform = `translate3d(${(d * 55).toFixed(2)}vw, -50%, 0)`;
            el.style.opacity = String(clamp(1 - Math.abs(d) * 1.4, 0, 1));
          });
          panels.forEach((el, i) => {
            const d = Math.abs(i - t);
            el.style.opacity = String(clamp(1 - d * 2.2, 0, 1));
            el.style.transform = `translate3d(0, ${((i - t) * 40).toFixed(1)}px, 0)`;
            el.style.visibility = d < 0.5 ? "visible" : "hidden";
          });
          if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
          const idx = Math.round(clamp(t, 0, n - 1));
          if (idx !== last) {
            last = idx;
            setActive(idx);
          }
        };
        st.current = gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: `+=${n * 90}%`,
              pin: true,
              scrub: 0.4,
              onUpdate: (self) => render(self.progress),
            },
          })
          .to({}, { duration: 1 }).scrollTrigger!;
        render(0);
      });
    },
    { scope: root, dependencies: [n] },
  );

  const goTo = (i: number) => {
    const s = st.current;
    if (!s) return;
    // Centre du palier du chapitre i.
    const p = (i + 0.3 + 0.3) / (n - 1 + 0.4);
    scrollToTarget(s.start + (s.end - s.start) * Math.min(1, p));
  };

  return (
    <section ref={root} aria-label={ariaLabel} className="relative overflow-hidden motion-safe:h-svh">
      {/* Mouvement réduit (et sans JavaScript, via noscript) : chapitres empilés */}
      <noscript>
        {chapters.map((c) => (
          <div key={c.word} className="shell py-20" style={{ background: c.color, color: c.ink }}>
            <h3 className="font-display text-[clamp(2rem,5vw,4rem)] leading-none">{c.title}</h3>
            <p className="mt-4 max-w-[48ch]">{c.text}</p>
          </div>
        ))}
      </noscript>
      <div className="motion-safe:hidden">
        {chapters.map((c) => (
          <div key={c.word} className="shell py-20" style={{ background: c.color, color: c.ink }}>
            <h3 className="font-display text-[clamp(2rem,5vw,4rem)] leading-none">{c.title}</h3>
            <p className="mt-4 max-w-[48ch]">{c.text}</p>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 hidden motion-safe:block">
        {chapters.map((c, i) => (
          <div key={c.word} className="cc-layer absolute inset-0" style={{ background: c.color, clipPath: i === 0 ? "none" : "circle(0% at 50% 50%)" }} />
        ))}
        {chapters.map((c, i) => (
          <p
            key={c.word}
            aria-hidden
            className="cc-word font-display pointer-events-none absolute left-0 top-1/2 w-full -translate-y-1/2 select-none text-center text-[clamp(5rem,22vw,22rem)] leading-none"
            style={{ color: c.ink, mixBlendMode: "soft-light", opacity: i ? 0 : 1 }}
          >
            {c.word}
          </p>
        ))}
        {chapters.map((c, i) => (
          <div key={c.word} className={`cc-panel absolute inset-0 grid place-items-center ${i ? "invisible" : ""}`} style={{ color: c.ink }} aria-hidden={i !== active}>
            <div className="shell grid w-full items-center gap-8 md:grid-cols-2">
              <div className="grid min-h-[30svh] place-items-center">{c.media}</div>
              <div>
                <h3 className="font-display text-[clamp(2.2rem,5vw,4.6rem)] leading-[0.95]">{c.title}</h3>
                <p className="mt-4 max-w-[44ch] text-[1.1rem]">{c.text}</p>
              </div>
            </div>
          </div>
        ))}
        <nav aria-label="Chapitres" className="absolute inset-x-0 bottom-8 flex justify-center gap-2">
          {chapters.map((c, i) => (
            <button
              key={c.word}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === active ? "true" : undefined}
              className="min-h-11 rounded-full px-4 text-[0.9rem] font-semibold transition-colors"
              style={{ background: i === active ? chapters[active].ink : "transparent", color: i === active ? chapters[active].color : chapters[active].ink }}
            >
              {c.word}
            </button>
          ))}
        </nav>
        <span aria-hidden className="cc-bar absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0" style={{ background: chapters[active].ink }} />
      </div>
    </section>
  );
}
