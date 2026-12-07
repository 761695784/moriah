"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

/**
 * Mise en scène éditoriale flottante pour le Hero de /nos-creations :
 * triptyque asymétrique de trois univers emblématiques + sceau monogramme Moriah Gift.
 */
export function CreationsHeroStage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        gsap.to(q(".js-float-a"), { y: -8, duration: 3.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(q(".js-float-b"), { y: 9, duration: 4.1, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(q(".js-float-c"), { y: -6, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[460px] py-2 lg:max-w-none">
      {/* Halo champagne derrière le triptyque */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(243,217,177,0.24),transparent_72%)] blur-2xl"
      />

      <div className="relative grid grid-cols-12 items-center gap-3 sm:gap-4">
        {/* Carte principale gauche */}
        <Link
          href="/nos-creations/coffrets-sur-mesure"
          className="js-float-a group relative col-span-7 overflow-hidden rounded-[20px] border border-[#f3d9b1]/35 bg-bordeaux-nuit shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)]"
        >
          <div className="aspect-[4/5] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/objets/coffret-feminin-s.webp"
              srcSet="/assets/objets/coffret-feminin-s.webp 560w, /assets/objets/coffret-feminin.webp 1100w"
              sizes="(max-width: 1023px) 52vw, 24vw"
              alt="Coffret féminin sur mesure Moriah Gift"
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#26050b]/95 via-[#26050b]/50 to-transparent"
          />
          <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#f3d9b1]">Signature</p>
              <p className="font-serif text-lg leading-tight text-white">Coffrets sur mesure</p>
            </div>
            <span aria-hidden className="text-sm text-[#f3d9b1]">→</span>
          </div>
        </Link>

        {/* Colonne droite : deux créations empilées */}
        <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
          <Link
            href="/nos-creations/bijoux-et-accessoires"
            className="js-float-b group relative overflow-hidden rounded-[18px] border border-[#f3d9b1]/28 bg-bordeaux-nuit shadow-[0_22px_55px_-20px_rgba(0,0,0,0.8)]"
          >
            <div className="aspect-[4/4] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/objets/bijou-ecrin-s.webp"
                srcSet="/assets/objets/bijou-ecrin-s.webp 560w, /assets/objets/bijou-ecrin.webp 1100w"
                sizes="(max-width: 1023px) 38vw, 17vw"
                alt="Bijou délicat dans son écrin de velours"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#26050b]/92 to-transparent"
            />
            <p className="absolute bottom-2.5 left-3 font-serif text-sm text-white">Bijoux & écrins</p>
          </Link>

          <Link
            href="/nos-creations/objets-personnalises"
            className="js-float-c group relative overflow-hidden rounded-[18px] border border-[#f3d9b1]/28 bg-bordeaux-nuit shadow-[0_22px_55px_-20px_rgba(0,0,0,0.8)]"
          >
            <div className="aspect-[4/4] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/objets/coffret-masculin-s.webp"
                srcSet="/assets/objets/coffret-masculin-s.webp 560w, /assets/objets/coffret-masculin.webp 1100w"
                sizes="(max-width: 1023px) 38vw, 17vw"
                alt="Coffret masculin gravé au prénom"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#26050b]/92 to-transparent"
            />
            <p className="absolute bottom-2.5 left-3 font-serif text-sm text-white">Gravure nominative</p>
          </Link>
        </div>
      </div>

      {/* Médaillon monogramme flottant */}
      <div className="pointer-events-none absolute -bottom-3 -left-2 hidden items-center gap-2.5 rounded-full border border-[#f3d9b1]/40 bg-bordeaux-nuit/92 py-1.5 pl-1.5 pr-4 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md sm:inline-flex">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/brand/monogramme.webp"
          alt=""
          className="size-8 rounded-full border border-[#f3d9b1]/45 object-cover"
        />
        <span className="text-[0.68rem] uppercase tracking-[0.16em] text-[#f3d9b1]">
          Atelier · Sur commande
        </span>
      </div>
    </div>
  );
}
