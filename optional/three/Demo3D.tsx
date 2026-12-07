"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { BackdropLayer } from "./BackdropLayer";
import { Product3D } from "./Product3D";
import type { BackdropState } from "./ShaderBackdrop";
import type { LatheProfile } from "./LatheModel";
import profiles from "@/data/demo-lathe-profiles.json";

/** Démonstration : fond shader + objet de révolution qui pivote au défilement (rotation bornée). */
export function Demo3D() {
  const root = useRef<HTMLElement>(null);
  const backdrop = useRef<BackdropState>({ intro: 0, dive: 0 });
  const rotation = useRef({ y: 0, x: 0 });

  useGSAP(
    () => {
      gsap.to(backdrop.current, { intro: 1, duration: 2.2, ease: "power2.out" });
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(backdrop.current, { dive: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(rotation.current, { y: 0.7, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <main id="contenu">
      <section ref={root} className="relative grid min-h-[160svh] text-paper">
        <BackdropLayer state={backdrop} fallback="radial-gradient(120% 80% at 50% 0%, #16264a, #050a18)" />
        <div className="sticky top-0 grid h-svh items-center">
          <div className="shell relative grid items-center gap-8 md:grid-cols-2">
            <div>
              <h1 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.95]">Objet réel en 3D</h1>
              <p className="mt-6 max-w-[42ch] text-paper/80">Géométrie de révolution calculée depuis le détourage de la photo ; la photo reste la texture. Rotation bornée : le dos n’est jamais inventé.</p>
            </div>
            <Product3D className="h-[70svh]" profile={(profiles as Record<string, LatheProfile>).flacon} image={{ src: "/demo/flacon.webp", alt: "Flacon de démonstration", w: 600, h: 1500 }} rotation={rotation} />
          </div>
        </div>
      </section>
      <section className="shell py-32">
        <p className="max-w-[50ch]">Fin de la démonstration 3D.</p>
      </section>
    </main>
  );
}
