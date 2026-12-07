"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { setRecipient, useRecipient } from "@/lib/recipient";
import { useWebGL } from "@/lib/webgl";
import type { AtelierApi, EcritureId, ObjetId } from "./scene";

type Motif = "aucun" | "coeur" | "musique";
const motifGlyph: Record<Motif, string> = { aucun: "", coeur: " ♥", musique: " ♪" };

const objets: { id: ObjetId; nom: string; src: string; alt: string; x: number; y: number; w: number; rot: number; finish: string }[] = [
  { id: "carnet", nom: "Carnet", src: "/assets/objets/cahier", alt: "Carnet noir à élastique bordeaux", x: 37, y: 45, w: 40, rot: -9, finish: "text-[#d8d2c8] opacity-80 [text-shadow:0_-1px_0_rgb(0_0_0/0.6)] mix-blend-screen" },
  { id: "gourde", nom: "Gourde", src: "/assets/objets/gourde", alt: "Gourde bordeaux à bouchon doré", x: 48, y: 56, w: 46, rot: -90, finish: "text-[#e6c48e] [text-shadow:0_1px_0_rgb(60_10_15/0.55)]" },
  { id: "mug", nom: "Mug", src: "/assets/objets/mug", alt: "Mug ivoire", x: 42, y: 54, w: 32, rot: 0, finish: "text-bordeaux opacity-90 mix-blend-multiply" },
];

const ecritures: { id: EcritureId; nom: string; cls: string }[] = [
  { id: "script", nom: "Calligraphiée", cls: "script" },
  { id: "serif", nom: "Classique", cls: "font-serif tracking-[0.08em] uppercase" },
  { id: "sans", nom: "Moderne", cls: "font-sans font-medium tracking-[0.18em] uppercase" },
];

function Choix<T extends string>({ legend, name, value, options, onChange }: { legend: string; name: string; value: T; options: { id: T; nom: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-sm text-taupe">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.id} className="cursor-pointer">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} className="peer sr-only" />
            <span className="inline-flex min-h-11 items-center rounded-full px-4 shadow-[inset_0_0_0_1px_rgb(93_64_55/0.25)] transition-colors peer-checked:bg-bordeaux peer-checked:text-blanc peer-checked:shadow-none peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bordeaux">
              {o.nom}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * L'atelier : le prénom de l'étiquette est gravé en direct sur un objet en 3D (carnet, gourde, mug).
 * Sans accélération 3D (ou sans JavaScript), la photo d'inspiration reçoit le prénom en surimpression.
 */
export function Atelier() {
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
  const query = new URLSearchParams({ ...(name ? { prenom: name } : {}), ecriture, motif }).toString();
  const fallback = objets.find((o) => o.id === objet)!;
  const ecr = ecritures.find((e) => e.id === ecriture)!;

  // Chargement de la scène 3D (module séparé, seulement si la machine a une vraie accélération)
  useEffect(() => {
    if (!webgl || !canvas.current || !stage.current) return;
    let disposed = false;
    let io: IntersectionObserver | undefined;
    const el = stage.current;
    const load = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        load.disconnect();
        const { createAtelier } = await import("./scene");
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
    // L'objet initial n'est lu qu'à la création de la scène
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webgl]);

  useEffect(() => {
    api.current?.setTexte(texte, ecriture);
  }, [texte, ecriture, ready]);

  // Nouvelle gravure quand le prénom ou l'écriture change (après une courte pause de frappe)
  useEffect(() => {
    if (!ready || !seen.current) return;
    const t = setTimeout(() => api.current?.graver(), 450);
    return () => clearTimeout(t);
  }, [texte, ecriture, ready]);

  useEffect(() => {
    api.current?.setObjet(objet);
  }, [objet]);

  return (
    <section aria-labelledby="titre-atelier" className="relative overflow-clip bg-blanc py-20 md:py-28">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <h2 id="titre-atelier" className="t-1 lg:text-[clamp(2.6rem,4.1vw,4.2rem)]">
            Son prénom, là où il compte.
          </h2>
          <p className="lead mt-5">
            Carnets, gourdes, mugs, stylos : Moriah Gift personnalise déjà ces objets. Écrivez un prénom, choisissez l’objet et regardez-le se graver.
          </p>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <div className="space-y-6 lg:mt-2">
            <div>
              <label htmlFor={fieldId} className="text-sm text-taupe">
                Prénom à graver
              </label>
              <input
                id={fieldId}
                autoComplete="off"
                maxLength={24}
                value={name}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Écrivez un prénom"
                className="mt-1 block w-full border-b border-brun/30 bg-transparent py-2 font-serif text-2xl text-encre outline-none transition-colors placeholder:text-taupe/60 focus:border-bordeaux"
              />
            </div>
            <Choix legend="Objet" name="atelier-objet" value={objet} options={objets} onChange={setObjet} />
            <Choix legend="Écriture" name="atelier-ecriture" value={ecriture} options={ecritures} onChange={setEcriture} />
            <Choix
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
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link href={`/creer-mon-cadeau?${query}`} className="btn btn-primary">
                Personnaliser un cadeau
              </Link>
              <Link href="/nos-realisations#coffret-musique" className="link text-sm">
                Voir une vraie commande gravée
              </Link>
            </div>
          </div>
        </div>

        <figure className="z-10 -mx-[var(--gutter)] bg-blanc px-[var(--gutter)] max-lg:sticky max-lg:top-[var(--header-h)] max-lg:row-start-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:self-center lg:px-0">
          <div ref={stage} className="relative mx-auto aspect-square w-full max-w-[44rem] max-lg:max-h-[48svh] max-lg:w-auto lg:max-h-[86svh] lg:w-auto">
            {/* Halo de studio */}
            <div aria-hidden className="absolute inset-[6%] rounded-[50%] bg-[radial-gradient(closest-side,#f6ece0,rgb(246_236_224/0.45)_55%,transparent)]" />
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
                  aria-label={`${fallback.nom} en 3D, gravé « ${texte} ». Glissez ou utilisez les flèches gauche et droite pour le faire tourner.`}
                  className={`absolute inset-0 size-full cursor-grab touch-pan-y rounded-[3px] transition-opacity duration-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bordeaux active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}
                />
                {!ready && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`${fallback.src}-s.webp`} alt="" className="absolute inset-[12%] size-[76%] rounded-[3px] object-cover opacity-60" />
                )}
              </>
            ) : (
              <div className="absolute inset-[4%] overflow-hidden rounded-[3px] sm:inset-[8%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={fallback.id}
                  src={`${fallback.src}-s.webp`}
                  srcSet={`${fallback.src}-s.webp 560w, ${fallback.src}.webp 1100w`}
                  sizes="(max-width: 1023px) 92vw, 44rem"
                  alt={fallback.alt}
                  className="size-full object-cover"
                />
                <span
                  aria-hidden
                  className="absolute grid place-items-center"
                  style={{ left: `${fallback.x}%`, top: `${fallback.y}%`, width: `${fallback.w}%`, transform: `translate(-50%,-50%) rotate(${fallback.rot}deg)` }}
                >
                  <span
                    className={`block w-full truncate text-center leading-[1.1] ${ecr.cls} ${fallback.finish}`}
                    style={{ fontSize: ecriture === "script" ? "clamp(1.4rem,3.4vw,2.8rem)" : "clamp(0.8rem,1.7vw,1.4rem)" }}
                  >
                    {texte}
                  </span>
                </span>
              </div>
            )}
          </div>
          <figcaption className="note-inspiration mt-1 pb-2 text-center max-lg:text-[0.7rem]">
            {webgl ? "Modèle 3D d’illustration : glissez (ou flèches du clavier) pour faire tourner l’objet." : "Visuel d’inspiration."} Le rendu de la gravure est indicatif et confirmé avant la commande.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
