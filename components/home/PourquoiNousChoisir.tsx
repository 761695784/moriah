"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { BrandMotif, BrandWatermark } from "@/components/ui/BrandWatermark";
import { whatsappDisplay, whatsappLink } from "@/data/site";

const piliers = [
  {
    num: "01",
    titre: "Zéro catalogue figé, 100 % pensé pour la personne",
    texte:
      "Nous ne cherchons pas à écouler un stock standard. Chaque attention part de celle ou celui qui va l’ouvrir : ses goûts, son prénom, vos souvenirs et l’émotion que vous voulez transmettre.",
  },
  {
    num: "02",
    titre: "Vous avez l’intention, nous gérons tout le reste",
    texte:
      "Manque d’idées ou manque de temps ? Vous indiquez votre budget : nous imaginons la composition, trouvons les articles, coordonnons la gravure et l’emballage jusqu’au ruban final.",
  },
  {
    num: "03",
    titre: "Objets personnalisés, coffrets et numérique réunis",
    texte:
      "Un carnet ou une gourde gravés à la main, un coffret sur mesure ou une page web dédiée à ouvrir par lien : tout se combine librement dans un seul atelier.",
  },
  {
    num: "04",
    titre: "Transparence totale et validation avant chaque étape",
    texte:
      "Aucun achat ni aucune personnalisation n’est lancé sans votre accord. Nous montrons nos vraies commandes en vidéo et vous accompagnons directement sur WhatsApp.",
  },
];

/**
 * Section « Pourquoi choisir Moriah Gift » :
 * met en lumière le portrait réel de la fondatrice, le besoin concret à l'origine de la marque
 * et les 4 piliers de valeur ajoutée qui différencient l'atelier.
 */
export function PourquoiNousChoisir() {
  const root = useRef<HTMLElement>(null);
  const wa = whatsappLink("Bonjour Moriah Gift, j’aimerais échanger autour d’une idée de cadeau.");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        gsap.fromTo(
          q(".js-why-reveal"),
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: root.current, start: "top 94%", once: true },
          },
        );
        gsap.fromTo(
          q(".js-founder-img"),
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.7 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="pourquoi-nous-choisir"
      ref={root}
      aria-labelledby="titre-pourquoi"
      className="relative overflow-hidden border-t border-bordeaux/10 bg-blanc py-20 md:py-28 lg:py-32"
    >
      <BrandMotif tone="light" />
      <BrandWatermark tone="light" position="right" className="top-[18%]" />
      <div className="shell relative">
        {/* En-tête éditorial */}
        <div className="js-why-reveal flex flex-wrap items-center justify-between gap-3 border-b border-brun/15 pb-4 text-[0.72rem] uppercase tracking-[0.2em] text-taupe">
          <span>La Maison & notre valeur ajoutée</span>
          <Link href="/notre-histoire" className="link text-xs">
            Découvrir notre histoire →
          </Link>
        </div>

        <div className="js-why-reveal mt-8 grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,28rem)] md:items-end">
          <h2 id="titre-pourquoi" className="t-1">
            Pourquoi choisir <span className="italic text-bordeaux">Moriah Gift ?</span>
          </h2>
          <p className="text-[0.98rem] leading-relaxed text-brun/85">
            Parce qu’offrir un cadeau qui touche vraiment ne devrait jamais être un casse-tête — ni se résumer à un objet impersonnel choisi à la dernière minute.
          </p>
        </div>

        {/* Composition asymétrique : Portrait & genèse à gauche, 4 piliers valeur ajoutée à droite */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Colonne gauche : Portrait réel de la fondatrice + récit du besoin */}
          <div className="js-why-reveal lg:col-span-5">
            <div className="relative overflow-hidden rounded-[22px] border border-bordeaux/15 bg-bordeaux-nuit shadow-[0_28px_70px_-28px_rgba(59,11,19,0.45)]">
              <div className="relative aspect-[4/5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/brand/fondatrice-s.webp"
                  srcSet="/assets/brand/fondatrice-s.webp 640w, /assets/brand/fondatrice.webp 1122w"
                  sizes="(max-width: 1023px) 92vw, 38vw"
                  alt="Portrait d’Elisabeth Aissatou LEYE, fondatrice de Moriah Gift"
                  loading="lazy"
                  decoding="async"
                  className="js-founder-img size-full object-cover object-top"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#3b0b13] via-[#3b0b13]/45 to-transparent"
                />
                <span className="absolute left-4 top-4 rounded-full border border-[#f3d9b1]/45 bg-bordeaux-nuit/75 px-3 py-1 text-[0.7rem] uppercase tracking-[0.14em] text-[#f3d9b1] backdrop-blur-md">
                  Elisabeth Aissatou LEYE · Fondatrice
                </span>
              </div>

              <div className="on-dark relative bg-bordeaux-nuit px-6 pb-7 pt-3 text-white sm:px-7">
                <p className="text-[0.7rem] uppercase tracking-[0.18em] text-[#f3d9b1]">
                  L’origine & le sens de Moriah
                </p>
                <blockquote className="mt-2.5 font-serif text-[1.22rem] italic leading-snug text-white">
                  « Au-delà de ce que l’on offre, c’est l’intention qui donne toute sa valeur au cadeau. »
                </blockquote>
                <p className="mt-3 text-sm leading-relaxed text-white/78">
                  Fondée à Dakar par <strong className="font-medium text-white">Elisabeth Aissatou LEYE</strong> en référence au mont Moriah — symbole de don et de sens —, la maison répond à un besoin concret : transformer chaque envie sincère en une attention sur mesure, physique ou numérique, sans le manque d’idées ni de temps.
                </p>
                <Link
                  href="/notre-histoire"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-[#f3d9b1]/55 pb-0.5 text-xs uppercase tracking-[0.16em] text-[#f3d9b1] transition-colors hover:border-white hover:text-white"
                >
                  Lire l’histoire de la maison <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Colonne droite : 4 piliers de valeur ajoutée */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {piliers.map((p) => (
                <article
                  key={p.num}
                  className="js-why-reveal group flex flex-col justify-between rounded-[20px] border border-bordeaux/14 bg-bordeaux/[0.025] p-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-bordeaux/35 hover:bg-blanc hover:shadow-[0_20px_50px_-28px_rgba(59,11,19,0.28)] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-2xl italic text-[#D4AF7C]">{p.num}</span>
                      <span
                        aria-hidden
                        className="size-2 rounded-full bg-bordeaux/25 transition-colors group-hover:bg-bordeaux"
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-[1.45rem] leading-[1.14] text-bordeaux">
                      {p.titre}
                    </h3>
                    <p className="mt-3 text-[0.93rem] leading-relaxed text-brun/85">{p.texte}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Bandeau d'engagement et passage à l'action */}
            <div className="js-why-reveal rounded-[20px] border border-bordeaux/15 bg-bordeaux/[0.04] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="max-w-[26rem]">
                  <p className="text-[0.72rem] uppercase tracking-[0.18em] text-taupe">
                    Votre idée, votre budget
                  </p>
                  <p className="mt-1.5 font-serif text-2xl text-bordeaux">
                    Confiez-nous qui vous voulez surprendre — on s’occupe du reste.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/creer-mon-cadeau" className="btn btn-primary whitespace-nowrap">
                    Créer mon cadeau →
                  </Link>
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost whitespace-nowrap"
                    >
                      WhatsApp · {whatsappDisplay}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
