"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

const etapes = [
  { titre: "Vous racontez", texte: "Pour qui, pour quelle occasion, ce que la personne aime. Avec le créateur de cadeau ou directement sur WhatsApp." },
  { titre: "On compose ensemble", texte: "Moriah Gift vous propose une composition adaptée à votre budget. Rien n’est lancé sans votre accord." },
  { titre: "La préparation", texte: "Gravure, choix des objets, emballage, carte : chaque détail est préparé à la main." },
  { titre: "La remise", texte: "Le cadeau est remis selon les modalités convenues ensemble. Zones et délais sont confirmés au moment de la demande." },
];

/**
 * Le déroulé d'une commande (une vraie séquence, d'où la numérotation) :
 * un ruban de satin se déroule le long des étapes au défilement et se noue à la fin.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        const list = q(".js-steps")[0];
        const tl = gsap.timeline({ scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: 0.6 } });
        tl.fromTo(q(".js-ribbon"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
        q(".js-dot").forEach((dot, i) => {
          tl.fromTo(dot, { scale: 0.4, backgroundColor: "#ffffff", color: "#a98768" }, { scale: 1, backgroundColor: "#801624", color: "#ffffff", duration: 0.08, ease: "back.out(3)" }, (i / etapes.length) * 0.95 + 0.02);
        });
        tl.fromTo(q(".js-bow"), { scale: 0, rotation: -40, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.12, ease: "back.out(2.5)" }, 0.92);
        gsap.fromTo(q(".js-compo"), { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        q(".js-step").forEach((s) => gsap.from(s, { y: 30, autoAlpha: 0, duration: 1.1, scrollTrigger: { trigger: s, start: "top 82%" } }));
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="titre-process" className="bg-blanc py-24 md:py-36">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
        <figure className="relative lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <div className="aspect-[4/5] overflow-hidden rounded-[3px] md:aspect-[16/11]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/vie/composition-s.webp"
              srcSet="/assets/vie/composition-s.webp 800w, /assets/vie/composition.webp 1672w"
              sizes="(max-width: 1023px) 92vw, 46vw"
              alt="Carnet, gourde, mug, parfum, écrin et carte flottent au-dessus d’un coffret ouvert, à côté d’un ruban bordeaux"
              loading="lazy"
              className="js-compo size-full object-cover object-[50%_50%]"
            />
          </div>
          <figcaption className="note-inspiration mt-2">Visuel d’inspiration</figcaption>
        </figure>
        <div>
          <h2 id="titre-process" className="t-1">
            De l’idée au ruban.
          </h2>
          <div className="js-steps relative mt-12">
            {/* Le ruban : deux tracés (satin et reflet) dessinés au défilement */}
            <svg aria-hidden className="absolute left-0 top-2 h-[calc(100%-1rem)] w-10 overflow-visible" viewBox="0 0 40 1000" preserveAspectRatio="none">
              <path
                className="js-ribbon"
                d="M20 0 C 34 90, 6 160, 20 250 S 34 410, 20 500 S 6 660, 20 750 S 34 910, 20 1000"
                pathLength={1}
                strokeDasharray="1"
                fill="none"
                stroke="#801624"
                strokeWidth="7"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="js-ribbon"
                d="M18.5 0 C 32.5 90, 4.5 160, 18.5 250 S 32.5 410, 18.5 500 S 4.5 660, 18.5 750 S 32.5 910, 18.5 1000"
                pathLength={1}
                strokeDasharray="1"
                fill="none"
                stroke="rgb(255 225 200 / 0.45)"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <ol className="space-y-12">
              {etapes.map((e, i) => (
                <li key={e.titre} className="js-step relative grid grid-cols-[2.5rem_1fr] gap-6">
                  <span aria-hidden className="js-dot relative z-10 grid size-10 place-items-center rounded-full bg-bordeaux font-serif text-lg text-white shadow-[0_0_0_6px_#fff]">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="t-3">{e.titre}</h3>
                    <p className="mt-2 max-w-[34rem]">{e.texte}</p>
                  </div>
                </li>
              ))}
            </ol>
            {/* Le nœud final */}
            <svg aria-hidden className="js-bow absolute -bottom-12 left-[-14px] h-14 w-[68px]" viewBox="0 0 68 56">
              <path d="M34 28 C 20 6, 2 10, 6 24 C 9 36, 24 32, 34 28 Z" fill="#801624" />
              <path d="M34 28 C 48 6, 66 10, 62 24 C 59 36, 44 32, 34 28 Z" fill="#801624" />
              <path d="M31 30 L 22 54 L 28 50 L 33 55 L 34 31 Z M37 30 L 46 54 L 40 50 L 35 55 L 34 31 Z" fill="#5f0f1b" />
              <ellipse cx="34" cy="28" rx="5" ry="6" fill="#9b2234" />
              <path d="M10 20 C 16 14, 24 16, 30 25" fill="none" stroke="rgb(255 225 200 / 0.5)" strokeWidth="1.2" />
            </svg>
          </div>
          <Link href="/informations-pratiques" className="link mt-20 inline-block">
            Commande, paiement, livraison : ce qui est déjà défini
          </Link>
        </div>
      </div>
    </section>
  );
}
