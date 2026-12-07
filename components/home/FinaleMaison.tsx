"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { untieSequence } from "@/data/scene";
import { setRecipient, useRecipient } from "@/lib/recipient";

/**
 * ACTE VII — Le Final : « À votre tour de nouer le ruban. »
 * La séquence du ruban se rejoue à l'envers au passage de la section (sans épinglage bloquant),
 * le nœud se reforme autour de l'écrin et l'étiquette au prénom du visiteur revient une dernière fois
 * avant le pied de page bordeaux nuit.
 */
export function FinaleMaison() {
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

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const state = { p: 1 };
        gsap.set(q(".js-poster"), { autoAlpha: 0 });
        seq.current?.setProgress(1);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "center 45%",
            scrub: 0.65,
          },
        });

        tl.to(state, { p: 0, duration: 1, onUpdate: () => seq.current?.setProgress(state.p) }, 0)
          .fromTo(q(".js-glow"), { autoAlpha: 0.2, scale: 0.75 }, { autoAlpha: 1, scale: 1, duration: 0.8 }, 0.2)
          .fromTo(q(".js-tag"), { autoAlpha: 0, rotation: -14, y: -22 }, { autoAlpha: 1, rotation: 6, y: 0, duration: 0.4, ease: "back.out(1.8)" }, 0.65);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="acte-final"
      ref={root}
      data-header-dark
      aria-labelledby="titre-final"
      className="on-dark relative overflow-hidden bg-bordeaux-nuit py-24 md:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(100%_85%_at_72%_55%,#961d34_0%,#761423_38%,#3b0b13_78%,#2c060d_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-bordeaux-nuit"
      />

      <div className="shell relative">
        <p className="text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#f3d9b1]/90">
          Acte VII · À votre tour de nouer le ruban
        </p>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
          {/* Texte et appel à l'action */}
          <div>
            <p className="script text-[clamp(2rem,3.4vw,3.1rem)] leading-none text-[#f3d9b1]">
              Bien plus qu’un cadeau.
            </p>
            <h2 id="titre-final" className="t-hero mt-3 max-w-[13ch]">
              {name ? `Et pour ${name}, on imagine quoi ?` : "À qui pensez-vous aujourd’hui ?"}
            </h2>
            <p className="lead mt-6 max-w-[30rem] text-white/85">
              Racontez-nous la personne, l’occasion et votre budget en quelques clics. Moriah Gift vous répond avec une proposition sur mesure, sans engagement.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/creer-mon-cadeau" className="btn btn-primary">
                Créer mon cadeau
              </Link>
              <Link href="/idees-cadeaux" className="btn btn-ghost">
                Parcourir les idées
              </Link>
              <Link href="/contact" className="link ml-1 text-sm">
                Nous écrire directement
              </Link>
            </div>
          </div>

          {/* Scène du ruban qui se renoue + Étiquette interactive */}
          <div className="relative mx-auto w-full max-w-[44rem] lg:ml-[-18%] lg:w-[126%] lg:max-w-none">
            <div className="relative" style={{ aspectRatio: `${untieSequence.rect.w} / ${untieSequence.rect.h}` }}>
              <div
                aria-hidden
                className="js-glow absolute left-[46%] top-[4%] h-[92%] w-[52%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,166,0.45),transparent)] blur-2xl"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${untieSequence.basePath}/desktop/000.webp`}
                alt="Coffret ivoire noué de son ruban de satin bordeaux"
                loading="lazy"
                className="js-poster absolute inset-0 size-full object-contain"
              />
              <ImageSequence
                ref={seq}
                basePath={untieSequence.basePath}
                desktopCount={untieSequence.desktopCount}
                mobileCount={untieSequence.mobileCount}
                load={load}
                initialFrame="first"
                fit="contain"
                label="Le ruban se renoue autour du coffret Moriah Gift"
                className="absolute inset-0 size-full"
              />

              {/* Étiquette de clôture (toujours synchronisée) */}
              <div className="js-tag on-light absolute right-[2%] top-[16%] w-[clamp(146px,36vw,210px)] origin-top-left sm:right-[4%] [--tag-hole:#5b101d]">
                <div className="tag rotate-[5deg] py-2.5 pl-9 pr-3.5">
                  <span className="tag-hole" />
                  <label htmlFor="destinataire-final" className="block text-[0.72rem] leading-tight text-brun">
                    Ce cadeau est pour
                  </label>
                  <input
                    id="destinataire-final"
                    autoComplete="off"
                    maxLength={24}
                    value={name}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="son prénom"
                    className="script mt-0.5 min-h-10 w-full bg-transparent text-[1.6rem] leading-[1.15] text-encre outline-none placeholder:text-taupe/65"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
