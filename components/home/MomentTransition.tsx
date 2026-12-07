"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { useRecipient } from "@/lib/recipient";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Interlude émotionnel (fond blanc galerie entourant une fenêtre cinéma qui s'élargit au défilement).
 * Utilise la séquence « sourire » (48 images, remise en lumière naturelle à Dakar) SANS épinglage bloquant :
 * le sourire naît naturellement pendant la traversée de la section.
 */
export function MomentTransition() {
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const [load, setLoad] = useState(false);
  const name = useRecipient();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "120% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const state = { p: 0 };
        gsap.set(q(".js-poster"), { autoAlpha: 0 });
        seq.current?.setProgress(0);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 25%",
            scrub: 0.6,
          },
        });

        tl.fromTo(
          q(".js-aperture"),
          { clipPath: "inset(6% 7% 6% 7% round 10px)" },
          { clipPath: "inset(0% 0% 0% 0% round 4px)", duration: 0.45, ease: "power2.out" },
          0,
        ).to(state, { p: 1, duration: 1, onUpdate: () => seq.current?.setProgress(state.p) }, 0);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const de = name && /^[aeiouyhàâäéèêëîïôöûüœ]/i.test(name) ? "d’" : "de ";

  return (
    <section aria-labelledby="titre-moment" className="bg-blanc py-16 md:py-24" ref={root}>
      <div className="shell">
        <div className="js-aperture on-dark relative overflow-hidden rounded-[4px] bg-bordeaux-nuit">
          <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[21/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/vie/reception-s.webp"
              srcSet="/assets/vie/reception-s.webp 800w, /assets/vie/reception.webp 1672w"
              sizes="(max-width: 1023px) 92vw, 1360px"
              alt="Une femme reçoit un coffret ivoire noué d’un ruban bordeaux et sourit (scène mise en scène)"
              loading="lazy"
              className="js-poster absolute inset-0 size-full object-cover"
            />
            <ImageSequence
              ref={seq}
              basePath="/assets/sequences/sourire"
              desktopCount={48}
              mobileCount={48}
              load={load}
              initialFrame={reduced ? "last" : "first"}
              label="Remise d’un coffret Moriah Gift et sourire de la personne qui le reçoit"
              className="absolute inset-0 size-full"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(92deg,rgba(42,7,14,0.92)_0%,rgba(59,11,19,0.68)_42%,rgba(59,11,19,0.12)_76%,transparent_100%)] max-md:bg-[linear-gradient(0deg,rgba(42,7,14,0.94)_0%,rgba(59,11,19,0.58)_46%,rgba(59,11,19,0.15)_100%)]"
            />

            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:justify-center lg:p-16">
              <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[#f3d9b1]">
                L’émotion avant l’objet
              </p>
              <h2 id="titre-moment" className="mt-3 max-w-[15ch] font-serif text-[clamp(2rem,4.6vw,4.3rem)] font-medium leading-[0.98] text-white">
                Ce qu’on offre vraiment, <span className="italic text-[#f3d9b1]">c’est ce moment-là.</span>
              </h2>
              <p className="mt-4 max-w-[27rem] text-[0.98rem] text-white/85">
                {name
                  ? `Le jour où ${name} défera le ruban, tout sera déjà là : le soin, le choix, son prénom.`
                  : "Un cadeau attend toujours un visage. Quand le ruban cède, on sait tout de suite qu’il a été pensé pour soi."}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href="/creer-mon-cadeau" className="btn btn-primary">
                  {name ? `Imaginer le cadeau ${de}${name}` : "Imaginer ce moment"}
                </Link>
                <span className="text-xs text-white/55">Scène mise en scène, personnes fictives.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
