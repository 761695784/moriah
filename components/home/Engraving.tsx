"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { setRecipient, useRecipient } from "@/lib/recipient";

type Style = "script" | "serif" | "sans";
type Motif = "aucun" | "coeur" | "musique";

/**
 * Placement du texte sur chaque photo (en % de l'image 1100 × 1375) et rendu de la matière.
 * Les photos sont des visuels d'inspiration (MG07–MG10) : l'aperçu reste indicatif.
 */
const objets = [
  {
    id: "carnet",
    nom: "Carnet",
    src: "/assets/objets/cahier",
    alt: "Carnet noir à élastique bordeaux",
    x: 37, y: 45, w: 40, rot: -9,
    finish: "gravure" as const,
  },
  {
    id: "gourde",
    nom: "Gourde",
    src: "/assets/objets/gourde",
    alt: "Gourde bordeaux à bouchon doré",
    x: 48, y: 56, w: 46, rot: -90,
    finish: "dorure" as const,
  },
  {
    id: "mug",
    nom: "Mug",
    src: "/assets/objets/mug",
    alt: "Mug ivoire",
    x: 42, y: 54, w: 32, rot: 0,
    finish: "impression" as const,
  },
  {
    id: "stylo",
    nom: "Stylo",
    src: "/assets/objets/stylo",
    alt: "Stylo bordeaux",
    x: 55, y: 47, w: 34, rot: -52,
    finish: "dorure-fine" as const,
  },
];

const finishClass = {
  gravure: "text-[#d8d2c8] opacity-80 [text-shadow:0_-1px_0_rgb(0_0_0/0.6),0_1px_0_rgb(255_255_255/0.15)] mix-blend-screen",
  dorure: "text-[#e6c48e] [text-shadow:0_1px_0_rgb(60_10_15/0.55)]",
  impression: "text-bordeaux opacity-90 mix-blend-multiply",
  "dorure-fine": "text-[#e8c995] [text-shadow:0_1px_0_rgb(40_6_10/0.6)]",
};

const styleClass: Record<Style, string> = {
  script: "script",
  serif: "font-serif tracking-[0.08em] uppercase",
  sans: "font-sans font-medium tracking-[0.18em] uppercase",
};

const motifGlyph: Record<Motif, string> = { aucun: "", coeur: " ♥", musique: " ♪" };

/**
 * « Gravé pour… » : le prénom écrit sur l'étiquette apparaît sur les objets que Moriah Gift personnalise déjà.
 * Le visiteur change le style d'écriture et le motif ; le choix est transmis au créateur de cadeau.
 */
export function Engraving() {
  const name = useRecipient();
  const [style, setStyle] = useState<Style>("script");
  const [motif, setMotif] = useState<Motif>("aucun");
  const fieldId = useId();
  const texte = (name || "Prénom") + motifGlyph[motif];
  const query = new URLSearchParams({ ...(name ? { prenom: name } : {}), ecriture: style, motif }).toString();

  return (
    <section aria-labelledby="titre-gravure" className="relative bg-blanc py-24 md:py-36">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <h2 id="titre-gravure" className="t-2">
            Son prénom, là où il compte.
          </h2>
          <p className="lead mt-6">
            Carnets, gourdes, mugs, stylos : Moriah Gift personnalise déjà ces objets. Pour l’une de ses premières commandes, un prénom et une portée musicale ont été gravés sur un carnet, une gourde et un stylo.
          </p>

          <div className="mt-10 space-y-7">
            <div>
              <label htmlFor={fieldId} className="text-sm text-taupe">
                Prénom à graver
              </label>
              <input
                id={fieldId}
                value={name}
                maxLength={24}
                autoComplete="off"
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Écrivez un prénom"
                className="mt-1 block w-full border-b border-brun/30 bg-transparent py-2 font-serif text-2xl text-encre outline-none transition-colors placeholder:text-taupe/60 focus:border-bordeaux"
              />
            </div>

            <fieldset>
              <legend className="text-sm text-taupe">Écriture</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    ["script", "Calligraphiée"],
                    ["serif", "Classique"],
                    ["sans", "Moderne"],
                  ] as const
                ).map(([v, l]) => (
                  <label key={v} className="cursor-pointer">
                    <input type="radio" name="ecriture" value={v} checked={style === v} onChange={() => setStyle(v)} className="peer sr-only" />
                    <span className="inline-flex min-h-11 items-center rounded-full px-4 shadow-[inset_0_0_0_1px_rgb(93_64_55/0.25)] transition-colors peer-checked:bg-bordeaux peer-checked:text-blanc peer-checked:shadow-none peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bordeaux">
                      {l}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm text-taupe">Motif</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    ["aucun", "Aucun"],
                    ["coeur", "Un cœur"],
                    ["musique", "Une note de musique"],
                  ] as const
                ).map(([v, l]) => (
                  <label key={v} className="cursor-pointer">
                    <input type="radio" name="motif" value={v} checked={motif === v} onChange={() => setMotif(v)} className="peer sr-only" />
                    <span className="inline-flex min-h-11 items-center rounded-full px-4 shadow-[inset_0_0_0_1px_rgb(93_64_55/0.25)] transition-colors peer-checked:bg-bordeaux peer-checked:text-blanc peer-checked:shadow-none peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bordeaux">
                      {l}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href={`/creer-mon-cadeau?${query}`} className="btn btn-primary">
                Personnaliser un cadeau
              </Link>
              <Link href="/nos-realisations" className="link text-sm">
                Voir la commande gravée
              </Link>
            </div>
          </div>
        </div>

        <div>
          <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0" aria-label="Aperçu de la personnalisation">
            {objets.map((o, i) => (
              <li key={o.id} className={`w-[72vw] shrink-0 snap-center md:w-auto ${i % 2 ? "md:mt-20" : ""}`}>
                <figure>
                  <div className="relative aspect-[1100/1375] overflow-hidden rounded-[3px] bg-bordeaux/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${o.src}-s.webp`} srcSet={`${o.src}-s.webp 560w, ${o.src}.webp 1100w`} sizes="(max-width: 767px) 72vw, 30vw" alt={o.alt} loading="lazy" decoding="async" className="size-full object-cover" />
                    <span
                      aria-hidden
                      className="absolute grid place-items-center"
                      style={{ left: `${o.x}%`, top: `${o.y}%`, width: `${o.w}%`, transform: `translate(-50%,-50%) rotate(${o.rot}deg)` }}
                    >
                      <span
                        className={`block w-full truncate text-center leading-[1.1] transition-[font-size] ${styleClass[style]} ${finishClass[o.finish]}`}
                        style={{ fontSize: style === "script" ? "clamp(1.1rem,2.8vw,2.4rem)" : "clamp(0.7rem,1.5vw,1.25rem)" }}
                      >
                        {texte}
                      </span>
                    </span>
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-encre">{o.nom}</span>
                    <span className="note-inspiration">Visuel d’inspiration · aperçu indicatif</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="small mt-6 max-w-[40rem] text-taupe">
            Les objets, couleurs et techniques (gravure, dorure, impression) dépendent des modèles disponibles au moment de la commande. Moriah Gift vous confirme le rendu avant de lancer la personnalisation.
          </p>
        </div>
      </div>
    </section>
  );
}
