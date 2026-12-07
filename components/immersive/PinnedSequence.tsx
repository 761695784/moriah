"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ImageSequence, type ImageSequenceHandle } from "./ImageSequence";

interface Props {
  /** Dossier contenant desktop/ et mobile/ (000.webp, 001.webp…). */
  basePath: string;
  desktopCount: number;
  mobileCount: number;
  /** Description de ce que montre la séquence (lecteurs d'écran). */
  label: string;
  /** Longueur du défilement épinglé, en % de la hauteur d'écran. */
  length?: { desktop: number; mobile: number };
  /**
   * Image affichée à l'arrivée (0 → 1). Éviter 0 si la vidéo source commence au noir :
   * la scène paraîtrait vide en entrant.
   */
  startAt?: number;
  /** Colonne de texte, à côté (desktop) ou sous (mobile) la séquence. */
  children?: React.ReactNode;
  className?: string;
  mediaClassName?: string;
}

/**
 * Scène épinglée : la séquence d'images avance avec le défilement (scrub).
 * - Chargement différé : 1re image immédiate, le reste au premier défilement, à l'approche de la scène
 *   ou 2,5 s après le chargement de la page (ne concurrence pas l'image principale).
 * - Mouvement réduit : pas d'épinglage, dernière image affichée.
 */
export function PinnedSequence({
  basePath,
  desktopCount,
  mobileCount,
  label,
  length = { desktop: 200, mobile: 150 },
  startAt = 0,
  children,
  className = "",
  mediaClassName = "",
}: Props) {
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const reduced = useReducedMotion();
  const [load, setLoad] = useState(false);

  useGSAP(
    () => {
      let timer = 0;
      const start = () => {
        setLoad(true);
        window.removeEventListener("scroll", start);
        window.clearTimeout(timer);
      };
      window.addEventListener("scroll", start, { passive: true, once: true });
      const afterLoad = () => (timer = window.setTimeout(start, 2500));
      if (document.readyState === "complete") afterLoad();
      else window.addEventListener("load", afterLoad, { once: true });
      ScrollTrigger.create({ trigger: root.current, start: "top 90%", once: true, onEnter: start });

      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" }, (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) {
          seq.current?.setProgress(1);
          return;
        }
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: `+=${desktop ? length.desktop : length.mobile}%`,
              pin: true,
              scrub: 0.5,
              onUpdate: (self) => seq.current?.setProgress(Math.min(1, startAt + self.progress * (1 - startAt))),
            },
          })
          .fromTo(".ps-media", { scale: 0.9, opacity: 0.75 }, { scale: 1, opacity: 1, duration: 0.35 }, 0)
          .to({}, { duration: 0.65 });
      });
      return () => window.removeEventListener("scroll", start);
    },
    { scope: root },
  );

  return (
    <section ref={root} className={`relative flex min-h-svh items-center overflow-hidden ${className}`}>
      <div className="shell relative z-10 grid w-full items-center gap-8 py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-0">
        <div className="order-2 md:order-1">{children}</div>
        <div className={`ps-media relative order-1 mx-auto aspect-square w-full max-w-[min(80svh,100%)] md:order-2 ${mediaClassName}`}>
          <ImageSequence
            ref={seq}
            basePath={basePath}
            desktopCount={desktopCount}
            mobileCount={mobileCount}
            load={load || reduced}
            initialFrame={reduced ? "last" : startAt}
            label={label}
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
