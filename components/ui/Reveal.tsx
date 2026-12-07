"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Délai optionnel en secondes. */
  delay?: number;
  /** Décalage vertical d'entrée en pixels. */
  y?: number;
}

/**
 * Révélation éditoriale douce au défilement (respecte prefers-reduced-motion).
 */
export function Reveal({ children, className, delay = 0, y = 26 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current, {
          y,
          autoAlpha: 0,
          duration: 0.85,
          delay,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 96%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
