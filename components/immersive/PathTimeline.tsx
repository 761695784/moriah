"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

export interface Milestone {
  /** Libellé court (année, étape…). Utiliser uniquement des faits vérifiés. */
  label: string;
  title: string;
  text: string;
}

interface Props {
  items: Milestone[];
  ariaLabel: string;
}

/**
 * Frise verticale : un tracé SVG se dessine au défilement (pathLength 1, stroke-dashoffset)
 * et chaque étape apparaît quand le trait l'atteint. Sans JS ou en mouvement réduit : tout est visible.
 * La liste est une <ol> : l'ordre est réellement une séquence.
 */
export function PathTimeline({ items, ariaLabel }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".pt-path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>(".pt-item").forEach((el) => {
          gsap.from(el, { autoAlpha: 0, y: 40, duration: 0.9, scrollTrigger: { trigger: el, start: "top 75%", toggleActions: "play none none reverse" } });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <svg aria-hidden className="absolute left-4 top-0 h-full w-6 sm:left-1/2 sm:-translate-x-1/2" viewBox="0 0 24 1000" preserveAspectRatio="none">
        <path d="M12 0 C 22 160, 2 330, 12 500 S 22 840, 12 1000" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path className="pt-path" d="M12 0 C 22 160, 2 330, 12 500 S 22 840, 12 1000" fill="none" stroke="var(--color-accent)" strokeWidth="3" pathLength={1} strokeDasharray="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol aria-label={ariaLabel} className="relative grid gap-16 sm:gap-24">
        {items.map((m, i) => (
          <li key={m.label + m.title} className={`pt-item relative pl-14 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-14" : "sm:pr-14 sm:text-right"}`}>
            <span className="font-display block text-[clamp(2.4rem,6vw,4.5rem)] leading-none text-accent">{m.label}</span>
            <h3 className="font-display mt-2 text-[clamp(1.3rem,2.4vw,2rem)]">{m.title}</h3>
            <p className="mt-2 max-w-[44ch] opacity-80 sm:inline-block">{m.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
