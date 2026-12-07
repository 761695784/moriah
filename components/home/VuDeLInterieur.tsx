"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { useRecipient } from "@/lib/recipient";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export const interieur = { basePath: "/assets/sequences/interieur", count: 60 };
const frame = (set: "desktop" | "mobile", i: number) => `${interieur.basePath}/${set}/${String(i).padStart(3, "0")}.webp`;

/**
 * « Vu de l'intérieur » — la suite directe de la plongée du hero : on est au fond de l'écrin.
 * Au défilement (Flow, plan généré, personne fictive) : le couvercle se soulève, la lumière entre,
 * un visage se penche et s'émeut. Le cadeau raconte ce qu'il voit. Puis la lumière envahit tout
 * et devient le blanc de l'atelier.
 * Mouvement réduit / sans JavaScript : la dernière image (le visage), textes complets, pas d'épinglage.
 */
export function VuDeLInterieur() {
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const [load, setLoad] = useState(false);
  const name = useRecipient();
  // Mouvement réduit : la séquence reste sur sa dernière image (le visage)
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
      { rootMargin: "150% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 1023px)" }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const state = { p: 0 };
        gsap.set(q(".js-poster"), { autoAlpha: 0 });
        seq.current?.setProgress(0);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: ctx.conditions.mobile ? "+=130%" : "+=150%", pin: true, scrub: 0.6, anticipatePin: 1 },
        });
        tl.to(state, { p: 1, duration: 3, onUpdate: () => seq.current?.setProgress(state.p) }, 0)
          // 1 → 2 : la lumière entre
          .to(q(".js-t1"), { autoAlpha: 0, y: -24, duration: 0.4 }, 0.9)
          .fromTo(q(".js-t2"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, 1.05)
          .fromTo(q(".js-glow"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 0.8)
          // 2 → 3 : le visage, le prénom
          .to(q(".js-t2"), { autoAlpha: 0, y: -24, duration: 0.4 }, 2.0)
          .fromTo(q(".js-t3"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 2.2)
          // Sortie : la lumière envahit l'écran et devient le blanc de l'atelier
          .fromTo(q(".js-white"), { autoAlpha: 0, "--r": "0vmax" }, { autoAlpha: 1, duration: 0.15 }, 3.2)
          .to(q(".js-white"), { "--r": "160vmax", duration: 0.65, ease: "power2.in" }, 3.2)
          .to({}, { duration: 0.15 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const de = name && /^[aeiouyhàâäéèêëîïôöûüœ]/i.test(name) ? "d’" : "de ";

  return (
    <section ref={root} data-header-dark aria-labelledby="titre-interieur" className="on-dark relative overflow-hidden bg-bordeaux-nuit lg:h-svh lg:min-h-[640px] max-lg:min-h-svh">
      {/* Velours de l'écrin, prolongé autour du plan vertical */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_45%,color-mix(in_oklab,var(--color-bordeaux)_55%,var(--color-bordeaux-nuit))_0%,var(--color-bordeaux-nuit)_62%,color-mix(in_oklab,var(--color-bordeaux-nuit)_70%,black)_100%)]" />

      {/* Le plan : plein écran sur téléphone, colonne verticale au centre sur ordinateur */}
      <div className="absolute inset-0 lg:inset-y-0 lg:left-1/2 lg:w-[min(56.25svh,46vw)] lg:-translate-x-1/2">
        <div className="relative size-full lg:[mask-image:linear-gradient(90deg,transparent,black_14%,black_86%,transparent)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={frame("desktop", interieur.count - 1)}
            srcSet={`${frame("mobile", interieur.count - 1)} 540w, ${frame("desktop", interieur.count - 1)} 720w`}
            sizes="(max-width: 1023px) 100vw, 46vw"
            alt="Vue depuis le fond d’un coffret ouvert : une femme se penche au-dessus et sourit, émue (scène mise en scène)"
            loading="lazy"
            className="js-poster absolute inset-0 size-full object-cover"
          />
          <ImageSequence
            ref={seq}
            basePath={interieur.basePath}
            desktopCount={interieur.count}
            mobileCount={interieur.count}
            load={load}
            initialFrame={reduced ? "last" : "first"}
            label="Depuis le fond du coffret : le couvercle se soulève, une femme se penche et sourit"
            className="absolute inset-0 size-full"
          />
          <div aria-hidden className="js-glow invisible absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(60%_70%_at_50%_30%,rgba(255,226,180,0.28),transparent)] mix-blend-screen" />
        </div>
      </div>
      {/* Lisibilité des textes sur téléphone */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(36_7_12/0.85)_0%,transparent_30%,transparent_62%,rgb(36_7_12/0.92)_100%)] lg:hidden" />

      <div className="shell relative flex min-h-svh flex-col justify-between pb-10 pt-[calc(var(--header-h)+1.5rem)] lg:grid lg:h-full lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_min(56.25svh,46vw)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:pb-0">
        <div className="lg:self-start lg:pt-[12svh]">
          <h2 id="titre-interieur" className="max-w-[14ch] font-serif text-[clamp(2.2rem,3.6vw,3.6rem)] font-medium leading-[1] text-white">
            Un cadeau attend toujours <span className="italic text-[#f3d9b1]">un visage.</span>
          </h2>
          <p className="js-t1 mt-4 max-w-[22rem] text-white/80">On est au fond de l’écrin. Quelqu’un s’apprête à l’ouvrir.</p>
        </div>

        <div className="hidden lg:block" />

        <div className="relative lg:self-end lg:pb-[12svh]">
          <p className="js-t2 invisible absolute bottom-[12svh] left-0 max-w-[22rem] font-serif text-[1.6rem] leading-snug text-[#f3d9b1] max-lg:static max-lg:hidden">
            Le couvercle se lève, la lumière entre…
          </p>
          <div className="js-t3">
            <p className="max-w-[22rem] font-serif text-[clamp(1.45rem,2vw,1.8rem)] leading-snug text-white">
              {name ? `Bientôt, ce sera le visage ${de}${name}.` : "Bientôt, ce sera le visage de la personne à qui vous pensez."}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href="/creer-mon-cadeau" className="btn btn-primary">
                Créer mon cadeau
              </Link>
              <a href="#titre-atelier" className="link text-sm">
                Graver son prénom
              </a>
            </div>
            <p className="mt-4 text-xs text-white/55">Scène mise en scène (vidéo générée), personne fictive.</p>
          </div>
        </div>
      </div>

      {/* Sortie : la lumière devient la page blanche de l'atelier */}
      <div
        aria-hidden
        className="js-white invisible pointer-events-none absolute inset-0 [--r:160vmax] [background:radial-gradient(circle_at_50%_38%,var(--color-blanc)_var(--r),rgb(255_255_255/0)_calc(var(--r)+45vmax))]"
      />
    </section>
  );
}
