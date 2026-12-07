"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { setRecipient, useRecipient } from "@/lib/recipient";
import { useWebGL } from "@/lib/webgl";
import type { AtelierApi, EcritureId, ObjetId } from "./atelier/scene";

type Motif = "aucun" | "coeur" | "musique";
const motifGlyph: Record<Motif, string> = { aucun: "", coeur: " ♥", musique: " ♪" };

const objets: {
  id: ObjetId;
  nom: string;
  sous: string;
  src: string;
  alt: string;
  x: number;
  y: number;
  w: number;
  rot: number;
  finish: string;
}[] = [
  {
    id: "gourde",
    nom: "Gourde",
    sous: "Acier bordeaux & laiton",
    src: "/assets/objets/gourde",
    alt: "Gourde bordeaux à bouchon doré",
    x: 48,
    y: 56,
    w: 46,
    rot: -90,
    finish: "text-[#e6c48e] [text-shadow:0_1px_0_rgb(60_10_15/0.55)]",
  },
  {
    id: "carnet",
    nom: "Carnet",
    sous: "Toile noire & élastique bordeaux",
    src: "/assets/objets/cahier",
    alt: "Carnet noir à élastique bordeaux",
    x: 37,
    y: 45,
    w: 40,
    rot: -9,
    finish: "text-[#d8d2c8] opacity-85 [text-shadow:0_-1px_0_rgb(0_0_0/0.6)] mix-blend-screen",
  },
  {
    id: "mug",
    nom: "Mug",
    sous: "Céramique ivoire vernissée",
    src: "/assets/objets/mug",
    alt: "Mug ivoire",
    x: 42,
    y: 54,
    w: 32,
    rot: 0,
    finish: "text-bordeaux opacity-90 mix-blend-multiply",
  },
];

const ecritures: { id: EcritureId; nom: string; cls: string }[] = [
  { id: "script", nom: "Calligraphiée", cls: "script" },
  { id: "serif", nom: "Classique", cls: "font-serif tracking-[0.08em] uppercase" },
  { id: "sans", nom: "Moderne", cls: "font-sans font-medium tracking-[0.18em] uppercase" },
];

function SegmentedChoice<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: { id: T; nom: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[0.74rem] font-medium uppercase tracking-[0.16em] text-taupe">{legend}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.id} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] text-brun shadow-[inset_0_0_0_1px_rgb(93_64_55/0.22)] transition-all duration-200 hover:shadow-[inset_0_0_0_1px_rgb(128_22_36/0.55)] peer-checked:bg-bordeaux peer-checked:text-blanc peer-checked:shadow-none peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bordeaux">
              {o.nom}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * ACTE II — L'Atelier de gravure 3D (fond blanc galerie).
 * Réinvente la mise en scène autour du moteur Three.js existant (`./atelier/scene`) :
 * socle architectural, étiquette de matière, bouton « Rejouer la gravure » et lien direct
 * vers le créateur pré-rempli avec les choix exacts du visiteur.
 */
export function AtelierSection() {
  const name = useRecipient();
  const webgl = useWebGL();
  const [objet, setObjet] = useState<ObjetId>("gourde");
  const [ecriture, setEcriture] = useState<EcritureId>("script");
  const [motif, setMotif] = useState<Motif>("aucun");
  const [ready, setReady] = useState(false);
  const fieldId = useId();
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const api = useRef<AtelierApi | null>(null);
  const seen = useRef(false);

  const texte = (name || "Son prénom") + motifGlyph[motif];
  const query = new URLSearchParams({
    ...(name ? { prenom: name } : {}),
    ecriture,
    motif,
    univers: "objets-personnalises",
  }).toString();
  const currentObj = objets.find((o) => o.id === objet)!;
  const ecr = ecritures.find((e) => e.id === ecriture)!;

  useEffect(() => {
    if (!webgl || !canvas.current || !stage.current) return;
    let disposed = false;
    let io: IntersectionObserver | undefined;
    const el = stage.current;

    const load = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        load.disconnect();
        const { createAtelier } = await import("./atelier/scene");
        if (disposed || !canvas.current) return;
        api.current = createAtelier(canvas.current, objet);
        setReady(true);
        io = new IntersectionObserver(
          ([v]) => {
            api.current?.setActive(v.isIntersecting);
            if (v.isIntersecting && v.intersectionRatio > 0.3 && !seen.current) {
              seen.current = true;
              api.current?.graver();
            }
          },
          { threshold: [0, 0.35] },
        );
        io.observe(el);
      },
      { rootMargin: "60% 0px" },
    );

    load.observe(el);
    return () => {
      disposed = true;
      load.disconnect();
      io?.disconnect();
      api.current?.dispose();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webgl]);

  useEffect(() => {
    api.current?.setTexte(texte, ecriture);
  }, [texte, ecriture, ready]);

  useEffect(() => {
    if (!ready || !seen.current) return;
    const t = setTimeout(() => api.current?.graver(), 420);
    return () => clearTimeout(t);
  }, [texte, ecriture, ready]);

  useEffect(() => {
    api.current?.setObjet(objet);
  }, [objet]);

  return (
    <section id="acte-atelier" aria-labelledby="titre-atelier" className="relative overflow-clip bg-blanc py-20 md:py-32">
      <div className="shell">
        {/* En-tête éditorial d'acte */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-brun/15 pb-5">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.2em] text-taupe">
            Acte II · L’atelier de gravure en direct
          </p>
          <p className="text-xs text-taupe">Objets déjà personnalisés pour nos clientes</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-[minmax(0,29rem)_minmax(0,1fr)] lg:items-center lg:gap-16">
          {/* Colonne contrôles & récit */}
          <div className="order-2 lg:order-1">
            <h2 id="titre-atelier" className="t-1 lg:text-[clamp(2.6rem,4.2vw,4.3rem)]">
              Son prénom, <span className="italic text-encre">gravé dans la matière.</span>
            </h2>
            <p className="lead mt-4 max-w-[29rem]">
              Carnets, gourdes, mugs, stylos : testez ici le rendu de la gravure avant que Moriah Gift ne façonne votre cadeau.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <label htmlFor={fieldId} className="text-[0.74rem] font-medium uppercase tracking-[0.16em] text-taupe">
                  Prénom à graver
                </label>
                <div className="relative mt-1.5">
                  <input
                    id={fieldId}
                    autoComplete="off"
                    maxLength={24}
                    value={name}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Écrivez un prénom"
                    className="block w-full border-b border-brun/30 bg-transparent py-2.5 font-serif text-3xl text-encre outline-none transition-colors placeholder:text-taupe/55 focus:border-bordeaux"
                  />
                  {ready && (
                    <button
                      type="button"
                      onClick={() => api.current?.graver()}
                      className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border border-bordeaux/25 px-3 py-1.5 text-xs font-medium text-bordeaux transition-colors hover:bg-bordeaux hover:text-blanc"
                    >
                      Rejouer la gravure
                    </button>
                  )}
                </div>
              </div>

              <SegmentedChoice legend="Objet" name="atelier-objet" value={objet} options={objets} onChange={setObjet} />
              <SegmentedChoice legend="Écriture" name="atelier-ecriture" value={ecriture} options={ecritures} onChange={setEcriture} />
              <SegmentedChoice
                legend="Motif"
                name="atelier-motif"
                value={motif}
                options={[
                  { id: "aucun", nom: "Aucun" },
                  { id: "coeur", nom: "Un cœur" },
                  { id: "musique", nom: "Une note de musique" },
                ]}
                onChange={setMotif}
              />

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link href={`/creer-mon-cadeau?${query}`} className="btn btn-primary">
                  Composer avec cette gravure
                </Link>
                <Link href="/nos-realisations#coffret-musique" className="link text-sm">
                  Voir une vraie commande gravée
                </Link>
              </div>
            </div>
          </div>

          {/* Piédestal de studio 3D / repli photo */}
          <figure className="order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-[4px] border border-brun/12 bg-blanc p-4 sm:p-6">
              {/* Repères de studio discret */}
              <div className="flex items-center justify-between text-[0.72rem] uppercase tracking-[0.16em] text-taupe">
                <span>{currentObj.nom}</span>
                <span>{currentObj.sous}</span>
              </div>

              <div
                ref={stage}
                className="relative mx-auto mt-2 aspect-square w-full max-w-[38rem] max-lg:max-h-[46svh] max-lg:w-auto lg:max-h-[70svh]"
              >
                <div
                  aria-hidden
                  className="absolute inset-[8%] rounded-[50%] bg-[radial-gradient(closest-side,#f5ece0,rgb(245_236_224/0.4)_58%,transparent)]"
                />

                {webgl ? (
                  <>
                    <canvas
                      ref={canvas}
                      role="img"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                          e.preventDefault();
                          api.current?.tourner(e.key === "ArrowLeft" ? -0.25 : 0.25);
                        }
                      }}
                      aria-label={`${currentObj.nom} en 3D, gravé « ${texte} ». Glissez ou utilisez les flèches gauche et droite pour le faire tourner.`}
                      className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bordeaux active:cursor-grabbing ${
                        ready ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    {!ready && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={`${currentObj.src}-s.webp`}
                        alt=""
                        className="absolute inset-[10%] size-[80%] rounded-[3px] object-cover opacity-65"
                      />
                    )}
                  </>
                ) : (
                  <div className="absolute inset-[4%] overflow-hidden rounded-[3px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      key={currentObj.id}
                      src={`${currentObj.src}-s.webp`}
                      srcSet={`${currentObj.src}-s.webp 560w, ${currentObj.src}.webp 1100w`}
                      sizes="(max-width: 1023px) 90vw, 38rem"
                      alt={currentObj.alt}
                      className="size-full object-cover"
                    />
                    <span
                      aria-hidden
                      className="absolute grid place-items-center"
                      style={{
                        left: `${currentObj.x}%`,
                        top: `${currentObj.y}%`,
                        width: `${currentObj.w}%`,
                        transform: `translate(-50%,-50%) rotate(${currentObj.rot}deg)`,
                      }}
                    >
                      <span
                        className={`block w-full truncate text-center leading-[1.1] ${ecr.cls} ${currentObj.finish}`}
                        style={{
                          fontSize: ecriture === "script" ? "clamp(1.4rem,3.4vw,2.7rem)" : "clamp(0.8rem,1.7vw,1.35rem)",
                        }}
                      >
                        {texte}
                      </span>
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-brun/10 pt-3 text-[0.72rem] text-taupe">
                <span>
                  {webgl
                    ? "Glissez (ou flèches ← →) pour observer l’objet sous tous les angles."
                    : "Aperçu de personnalisation en direct."}
                </span>
                <span>Rendu indicatif confirmé avant fabrication</span>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
