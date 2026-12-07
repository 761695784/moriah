"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { univers, statutLabel } from "@/data/univers";

const entries = [
  ...univers.map((u) => ({ href: `/nos-creations/${u.slug}`, nom: u.nom, accroche: u.accroche, image: u.images[0], statut: statutLabel[u.statut] })),
  {
    href: "/cadeaux-numeriques",
    nom: "Cadeaux numériques",
    accroche: "Une lettre, une page, un souvenir à ouvrir depuis un lien.",
    image: { src: "/assets/objets/enveloppe", alt: "Enveloppe ivoire scellée de cire bordeaux" },
    statut: "Démonstration à vivre",
  },
];

/**
 * Index éditorial des univers : de grands noms en serif plutôt qu'une grille de cartes.
 * Pointeur fin : l'image de l'univers suit le curseur. Tactile : vignette dans la ligne.
 */
export function UniversIndex() {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !preview.current) return;
    preview.current.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 140}px, 0)`;
  };

  return (
    <section data-header-dark aria-labelledby="titre-univers" className="on-dark relative bg-bordeaux py-24 md:py-36" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,24rem)] md:items-end">
          <h2 id="titre-univers" className="t-1">
            Bien plus que des coffrets.
          </h2>
          <p>
            Sept univers pour partir d’une envie. Chacun indique honnêtement ce que Moriah Gift réalise déjà et ce qui est en préparation.
          </p>
        </div>

        <ul className="mt-14 border-t border-brun/15">
          {entries.map((e, i) => (
            <li key={e.href} className="border-b border-brun/15">
              <Link
                href={e.href}
                onPointerEnter={(ev) => ev.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(null)}
                className="group grid grid-cols-[4.5rem_1fr] items-center gap-4 py-5 md:grid-cols-[1fr_minmax(0,22rem)_9rem] md:gap-8 md:py-7"
              >
                <span className="relative aspect-[4/5] overflow-hidden rounded-[2px] md:hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${e.image.src}-s.webp`} alt="" loading="lazy" className="size-full object-cover" />
                </span>
                <span className="font-serif text-[clamp(1.7rem,4.2vw,3.6rem)] leading-none text-white transition-transform duration-500 ease-[var(--ease-expo)] md:group-hover:translate-x-4">
                  {e.nom}
                </span>
                <span className="col-start-2 text-[0.95rem] text-brun/85 md:col-start-auto">{e.accroche}</span>
                <span className="col-start-2 text-xs text-champagne md:col-start-auto md:text-right">{e.statut}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Aperçu qui suit le pointeur (souris uniquement) */}
      <div ref={preview} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[15rem] md:block" style={{ transform: "translate3d(-999px,-999px,0)" }}>
        {entries.map((e, i) => (
          <div
            key={e.href}
            className={`absolute inset-x-0 top-0 aspect-[4/5] overflow-hidden rounded-[2px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] transition-[opacity,transform] duration-500 ease-[var(--ease-expo)] ${
              active === i ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${e.image.src}-s.webp`} alt="" loading="lazy" className="size-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
