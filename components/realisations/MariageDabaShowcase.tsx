"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { BrandMotif, BrandWatermark } from "@/components/ui/BrandWatermark";
import { realisationNumerique } from "@/data/realisations";

interface Props {
  /** Version compacte (accueil Acte IV) ou complète (pages Réalisations & Cadeaux numériques). */
  compact?: boolean;
}

/**
 * Mise en scène interactive d'une vraie réalisation numérique :
 * « Le patrimoine numérique du mariage de Daba Diarra & Daniel Dione » (mariage-daba.netlify.app),
 * co-réalisée par Moriah Gift et son partenaire Majeli Connect (majeliconnect.com).
 */
export function MariageDabaShowcase({ compact = false }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCapture = realisationNumerique.captures[activeIdx];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        gsap.to(q(".js-daba-phone"), {
          y: -8,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const visibleAttentions = compact
    ? realisationNumerique.attentions.slice(0, 4)
    : realisationNumerique.attentions;

  return (
    <div
      ref={root}
      className="on-dark relative overflow-hidden rounded-[26px] border border-[#f3d9b1]/25 bg-[radial-gradient(95%_85%_at_16%_10%,#701223_0%,#3b0b13_54%,#20040a_100%)] p-6 text-white shadow-[0_32px_90px_-28px_rgba(16,2,6,0.85)] sm:p-9 lg:p-12"
    >
      <BrandMotif tone="dark" />
      <BrandWatermark tone="dark" position="right" className="top-[24%]" />

      <div className="relative">
        {/* Bandeau de signature & partenariat Majeli Connect */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3d9b1] px-3 py-1 text-[0.7rem] font-medium text-[#3b0b13]">
              ✦ Réalisation numérique en ligne
            </span>
            <a
              href={realisationNumerique.partenaire.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f3d9b1]/35 bg-white/[0.06] px-3 py-1 text-[0.7rem] text-[#f3d9b1] transition-colors hover:border-[#f3d9b1] hover:bg-[#f3d9b1] hover:text-[#3b0b13]"
            >
              <span>Co-réalisé avec</span>
              <strong className="font-semibold">{realisationNumerique.partenaire.nom}</strong>
              <span aria-hidden>↗</span>
            </a>
          </div>
          <span className="text-xs text-white/70">{realisationNumerique.dateLieu}</span>
        </div>

        {/* Grille principale : narration & attentions + mise en scène multi-écrans */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne gauche : récit de l'attention */}
          <div className="lg:col-span-5">
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[#f3d9b1]">
              Site web d’invitation &amp; patrimoine de mariage
            </p>
            <h3 className="mt-3 font-serif text-[clamp(1.9rem,3.1vw,2.85rem)] leading-[1.05] text-white">
              {realisationNumerique.couple.split("&")[0]}
              <em className="italic text-[#f3d9b1]">
                &amp;{realisationNumerique.couple.split("&")[1]}
              </em>
            </h3>
            <p className="mt-4 text-[0.96rem] leading-relaxed text-white/84">
              {realisationNumerique.intention}
            </p>

            {/* Détails des attentions conçues pour ce couple */}
            <ul className={`mt-6 grid gap-3 ${compact ? "sm:grid-cols-2 lg:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-1"}`}>
              {visibleAttentions.map((att, idx) => (
                <li
                  key={att.titre}
                  className="rounded-[14px] border border-white/12 bg-black/20 px-4 py-3 backdrop-blur-sm"
                >
                  <p className="flex items-baseline gap-2 font-serif text-[1.02rem] text-[#f3d9b1]">
                    <span className="text-xs italic opacity-75">0{idx + 1}</span>
                    <span>{att.titre}</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">{att.texte}</p>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={realisationNumerique.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] shadow-[0_12px_30px_-10px_rgba(243,217,177,0.65)] transition-colors hover:bg-white"
              >
                Visiter le site en direct <span aria-hidden>↗</span>
              </a>
              <Link
                href="/creer-mon-cadeau?univers=numerique&occasion=mariage"
                className="btn btn-ghost min-h-11"
              >
                Créer le vôtre →
              </Link>
            </div>
          </div>

          {/* Colonne droite : Aperçu interactif ordinateur + smartphone flottant */}
          <div className="lg:col-span-7">
            <div className="relative pb-6 sm:pb-10 lg:pr-10">
              {/* Cadre navigateur ordinateur */}
              <div className="overflow-hidden rounded-[20px] border border-[#f3d9b1]/35 bg-[#1b0409] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
                {/* Barre d'adresse du navigateur */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#26060d] px-4 py-2.5">
                  <div aria-hidden className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#f3d9b1]/45" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                  </div>
                  <a
                    href={realisationNumerique.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-black/30 px-3 py-0.5 text-[0.7rem] text-[#f3d9b1]/90 transition-colors hover:border-[#f3d9b1] hover:text-white"
                  >
                    <span aria-hidden>🔒</span>
                    <span>{realisationNumerique.urlLabel}</span>
                  </a>
                  <span className="hidden text-[0.65rem] uppercase tracking-[0.14em] text-white/45 sm:inline">
                    En ligne
                  </span>
                </div>

                {/* Capture réelle interactive */}
                <a
                  href={realisationNumerique.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ouvrir la réalisation ${realisationNumerique.couple} dans un nouvel onglet`}
                  className="group relative block aspect-[16/9.5] overflow-hidden bg-bordeaux-nuit"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={activeCapture.id}
                    src={`${activeCapture.src}-s.webp`}
                    srcSet={`${activeCapture.src}-s.webp 760w, ${activeCapture.src}.webp 1440w`}
                    sizes="(max-width: 1023px) 92vw, 54vw"
                    alt={activeCapture.alt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#f3d9b1]/45 bg-bordeaux-nuit/85 px-3 py-1 text-[0.7rem] text-[#f3d9b1] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    Ouvrir l’expérience complète ↗
                  </span>
                </a>
              </div>

              {/* Smartphone flottant avec la vraie vue mobile */}
              <div className="js-daba-phone pointer-events-none absolute -bottom-2 right-0 z-20 hidden w-[142px] rounded-[26px] border-[2.5px] border-[#f3d9b1]/55 bg-[#180307] p-1.5 shadow-[0_28px_65px_-14px_rgba(0,0,0,0.95)] sm:block lg:w-[162px]">
                <div aria-hidden className="mx-auto mb-1 h-2.5 w-12 rounded-full bg-black/80" />
                <div className="aspect-[9/17] overflow-hidden rounded-[19px] bg-bordeaux-nuit">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${realisationNumerique.mobileCapture.src}-s.webp`}
                    srcSet={`${realisationNumerique.mobileCapture.src}-s.webp 420w, ${realisationNumerique.mobileCapture.src}.webp 780w`}
                    sizes="170px"
                    alt={realisationNumerique.mobileCapture.alt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Sélecteur des 4 temps forts capturés */}
            <div className="mt-4 flex flex-wrap gap-2">
              {realisationNumerique.captures.map((cap, idx) => {
                const on = idx === activeIdx;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={on}
                    className={`min-h-9 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                      on
                        ? "border-[#f3d9b1] bg-[#f3d9b1] text-[#3b0b13]"
                        : "border-white/20 bg-white/5 text-white/82 hover:border-[#f3d9b1]/60 hover:text-white"
                    }`}
                  >
                    {cap.onglet}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-sm italic text-[#f3d9b1]/90">{activeCapture.legende}</p>

            {/* Mention de signature co-création */}
            <p className="mt-4 border-t border-white/12 pt-3 text-xs text-white/65">
              Une histoire d’amour sublimée par{" "}
              <strong className="font-medium text-white">Moriah Gift</strong> en partenariat avec{" "}
              <a
                href={realisationNumerique.partenaire.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f3d9b1] underline decoration-[#f3d9b1]/45 underline-offset-4 hover:text-white"
              >
                {realisationNumerique.partenaire.nom}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
