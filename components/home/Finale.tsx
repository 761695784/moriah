"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { untieSequence } from "@/data/scene";
import { setRecipient, useRecipient } from "@/lib/recipient";

/**
 * Final : la séquence d'ouverture rejouée à l'envers. Le ruban remonte et se noue autour du coffret,
 * l'étiquette revient avec le prénom choisi. Sans animation : le coffret noué, tout visible.
 */
export function Finale() {
  const name = useRecipient();
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const [load, setLoad] = useState(false);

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
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 767px)" }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const state = { p: 1 };
        gsap.set(q(".js-poster"), { autoAlpha: 0 });
        seq.current?.setProgress(1);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: ctx.conditions.mobile ? "+=90%" : "+=110%", pin: true, scrub: 0.7 },
        });
        // Geste bref : le ruban se renoue ; titre et actions restent visibles du début à la fin
        tl.to(state, { p: 0, duration: 2.2, onUpdate: () => seq.current?.setProgress(state.p) }, 0)
          .from(q(".js-glow"), { autoAlpha: 0, scale: 0.6, duration: 1.2 }, 1.2)
          .from(q(".js-tag"), { autoAlpha: 0, rotation: -30, y: -40, duration: 0.6, ease: "back.out(2)" }, 2)
          .to({}, { duration: 0.6 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-header-dark aria-labelledby="titre-final" className="on-dark relative h-svh min-h-[640px] overflow-hidden bg-bordeaux">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(110%_90%_at_62%_70%,#a3223a_0%,#801624_40%,#4c0d18_80%,#2c060d_100%)]" />

      {/* Fondu vers le pied de page (même bordeaux nuit) */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-transparent to-bordeaux-nuit" />
      {/* Coffret : la séquence du ruban, jouée à l'envers */}
      <div className="finale-stage absolute bottom-[3svh] left-1/2 w-[125vw] -translate-x-[71.5%] md:bottom-[1svh] md:left-[16vw] md:w-[min(74vw,128svh)] md:translate-x-0">
        <div className="relative" style={{ aspectRatio: `${untieSequence.rect.w} / ${untieSequence.rect.h}` }}>
          <div aria-hidden className="js-glow absolute left-[48%] top-[0%] h-[90%] w-[54%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,166,0.4),transparent)] blur-2xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${untieSequence.basePath}/desktop/000.webp`} alt="Le coffret ivoire, noué de son ruban bordeaux" loading="lazy" className="js-poster absolute inset-0 size-full" />
          <ImageSequence
            ref={seq}
            basePath={untieSequence.basePath}
            desktopCount={untieSequence.desktopCount}
            mobileCount={untieSequence.mobileCount}
            load={load}
            initialFrame="last"
            fit="contain"
            label="Le ruban se renoue autour du coffret"
            className="absolute inset-0 size-full"
          />
          {/* Étiquette accrochée au nœud */}
          <div className="js-tag on-light absolute left-[76%] top-[22%] w-[clamp(150px,15vw,250px)] origin-top-left [--tag-hole:#801624]">
            <div className="tag rotate-[8deg] py-3 pl-10 pr-4">
              <span className="tag-hole" />
              <label htmlFor="destinataire-final" className="block text-xs leading-tight text-taupe">
                Ce cadeau est pour
              </label>
              <input
                id="destinataire-final"
                autoComplete="off"
                maxLength={24}
                value={name}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="son prénom"
                className="script mt-0.5 w-full bg-transparent text-[clamp(1.5rem,2vw,2rem)] leading-[1.2] text-encre outline-none placeholder:text-taupe/60"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="shell relative pt-[calc(var(--header-h)+5svh)]">
        <p className="js-kicker script text-[clamp(2rem,3.6vw,3.4rem)] leading-none text-[#f3d9b1]">À votre tour de nouer le ruban.</p>
        <h2 id="titre-final" className="js-title t-hero mt-4 max-w-[13ch]">
          {name ? `Et pour ${name}, on imagine quoi ?` : "À qui pensez-vous ?"}
        </h2>
        <div className="js-cta mt-7 max-w-[28rem]">
          <p className="lead">Racontez-nous la personne. On s’occupe de trouver ce qui lui ressemble.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/creer-mon-cadeau" className="btn btn-primary">
              Créer mon cadeau
            </Link>
            <Link href="/idees-cadeaux" className="btn btn-ghost finale-second">
              Trouver une idée
            </Link>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 767px) and (max-height: 700px) { .finale-stage { width: 96vw; } .finale-second { display: none; } }`}</style>
    </section>
  );
}
