"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

export interface Layer {
  src: string;
  alt?: string;
  /** Vitesse relative : 0 = fixe, 1 = défile 1:1 avec la page. Valeurs typiques : 0.15 (loin) → 0.6 (près). */
  depth: number;
  className?: string;
}

interface Props {
  layers: Layer[];
  children?: ReactNode;
  className?: string;
  /** Hauteur de la scène. */
  heightClass?: string;
}

/**
 * Profondeur par calques : chaque image monte à sa propre vitesse pendant la traversée de la section.
 * Seul `yPercent` est animé (composite uniquement). Calques immobiles en mouvement réduit.
 * Les images de fond sont décoratives (alt vide) sauf si un `alt` est fourni.
 */
export function ParallaxLayers({ layers, children, className = "", heightClass = "h-[120svh]" }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".pl-layer").forEach((el) => {
          const depth = Number(el.dataset.depth ?? 0);
          gsap.fromTo(
            el,
            { yPercent: depth * 18 },
            { yPercent: -depth * 18, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
        gsap.fromTo(".pl-content", { yPercent: 10 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={`relative overflow-hidden ${heightClass} ${className}`}>
      {layers.map((l, i) => (
        <div key={l.src} data-depth={l.depth} className={`pl-layer absolute inset-x-0 -inset-y-[12%] ${l.className ?? ""}`} style={{ zIndex: i }}>
          <Image src={l.src} alt={l.alt ?? ""} fill sizes="100vw" className="object-cover" priority={i === 0} />
        </div>
      ))}
      <div className="pl-content relative grid h-full place-items-center" style={{ zIndex: layers.length }}>
        {children}
      </div>
    </section>
  );
}
