"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Flip, gsap } from "@/lib/animations/gsap";
import { idees, ideeImage, pourQui, type PourQui } from "@/data/idees";
import { occasions } from "@/data/occasions";

/** Ordre d'affichage des occasions dans le trouveur (les plus demandées d'abord). */
const ordre = [
  "anniversaire",
  "juste-pour-faire-plaisir",
  "amour-et-couple",
  "mariage",
  "naissance-et-bapteme",
  "fete-des-meres",
  "fete-des-peres",
  "fetes",
  "felicitations",
  "remerciement",
  "evenements-professionnels",
];
const occasionsTriees = ordre.map((s) => occasions.find((o) => o.slug === s)!).filter(Boolean);

interface Props {
  /** « dark » sur fond bordeaux, « light » sur fond blanc. */
  tone?: "dark" | "light";
  /** Nombre d'idées affichées (accueil) ; toutes si absent. */
  limit?: number;
  /** Lit et met à jour ?pour=…&occasion=… dans l'adresse (page catalogue). */
  syncUrl?: boolean;
  /** Variante accueil : les cartes glissent vers leur nouvelle place (GSAP Flip). Sinon, simple cascade. */
  flip?: boolean;
}

function Puce({ checked, onChange, name, children, dark }: { checked: boolean; onChange: () => void; name: string; children: React.ReactNode; dark: boolean }) {
  return (
    <label className="relative shrink-0 cursor-pointer">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-4 text-[0.95rem] transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 ${
          dark
            ? "text-white/85 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.28)] hover:shadow-[inset_0_0_0_1px_rgb(243_217_177/0.8)] peer-checked:bg-[#f3d9b1] peer-checked:text-[#3b0b13] peer-checked:shadow-none peer-focus-visible:outline-[#f3d9b1]"
            : "text-brun shadow-[inset_0_0_0_1px_rgb(93_64_55/0.25)] hover:shadow-[inset_0_0_0_1px_rgb(128_22_36/0.6)] peer-checked:bg-bordeaux peer-checked:text-blanc peer-checked:shadow-none peer-focus-visible:outline-bordeaux"
        }`}
      >
        {children}
      </span>
    </label>
  );
}

/**
 * « Pour qui ? Pour quelle occasion ? » : le visiteur filtre les idées de cadeaux,
 * chaque carte ouvre le créateur avec l'idée et l'occasion déjà renseignées.
 */
export function TrouveurCadeau({ tone = "light", limit, syncUrl = false, flip: flipMode = false }: Props) {
  const dark = tone === "dark";
  const [pour, setPour] = useState<PourQui | "tous">("tous");
  const [occ, setOcc] = useState<string>("toutes");
  const grid = useRef<HTMLUListElement>(null);
  const flip = useRef<Flip.FlipState | null>(null);

  // Transition 2D : on mémorise la position des cartes avant le changement de filtre…
  const changed = useRef(false);
  const capture = () => {
    if (!grid.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    changed.current = true;
    if (flipMode) flip.current = Flip.getState(grid.current.children);
  };
  const choisirPour = (v: PourQui | "tous") => {
    capture();
    setPour(v);
  };
  const choisirOcc = (v: string) => {
    capture();
    setOcc(v);
  };

  // Filtres reçus dans l'adresse (page catalogue)
  useEffect(() => {
    if (!syncUrl) return;
    const p = new URLSearchParams(window.location.search);
    const qp = p.get("pour");
    const qo = p.get("occasion");
    /* eslint-disable react-hooks/set-state-in-effect -- lecture unique de l'adresse au montage */
    if (qp && pourQui.some((x) => x.id === qp)) setPour(qp as PourQui);
    if (qo && occasions.some((o) => o.slug === qo)) setOcc(qo);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [syncUrl]);

  useEffect(() => {
    if (!syncUrl) return;
    const p = new URLSearchParams();
    if (pour !== "tous") p.set("pour", pour);
    if (occ !== "toutes") p.set("occasion", occ);
    const q = p.toString();
    window.history.replaceState(null, "", q ? `?${q}` : window.location.pathname);
  }, [pour, occ, syncUrl]);

  const resultats = useMemo(
    () => idees.filter((i) => (pour === "tous" || i.pour.includes(pour)) && (occ === "toutes" || i.occasions.includes(occ))),
    [pour, occ],
  );
  const visibles = limit ? resultats.slice(0, limit) : resultats;
  const query = new URLSearchParams({ ...(pour !== "tous" ? { pour } : {}), ...(occ !== "toutes" ? { occasion: occ } : {}) }).toString();
  const nomPour = pourQui.find((p) => p.id === pour)?.nom;
  const nomOcc = occasions.find((o) => o.slug === occ)?.nom;

  // …puis les cartes restantes glissent à leur nouvelle place et les nouvelles apparaissent
  useLayoutEffect(() => {
    if (!changed.current || !grid.current) return;
    changed.current = false;
    const state = flip.current;
    if (!state) {
      gsap.fromTo(grid.current.children, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.035, ease: "power3.out", overwrite: true });
      return;
    }
    flip.current = null;
    Flip.from(state, {
      targets: grid.current.children,
      duration: 0.45,
      ease: "power2.inOut",
      stagger: 0.012,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 14, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, delay: 0.1, stagger: 0.02, ease: "power2.out" }),
    });
  }, [pour, occ]);

  const sub = dark ? "text-white/70" : "text-taupe";

  return (
    <div>
      <div className="space-y-5">
        <fieldset className="min-w-0">
          <legend className={`text-sm ${sub}`}>Pour qui ?</legend>
          <div className="-mx-[var(--gutter)] mt-2 flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 no-scrollbar md:mx-0 md:flex-wrap md:px-0">
            <Puce name={`pour-${tone}`} checked={pour === "tous"} onChange={() => choisirPour("tous")} dark={dark}>
              Tout le monde
            </Puce>
            {pourQui.map((p) => (
              <Puce key={p.id} name={`pour-${tone}`} checked={pour === p.id} onChange={() => choisirPour(p.id)} dark={dark}>
                {p.nom}
              </Puce>
            ))}
          </div>
        </fieldset>
        <fieldset className="min-w-0">
          <legend className={`text-sm ${sub}`}>Pour quelle occasion ?</legend>
          <div className="-mx-[var(--gutter)] mt-2 flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 no-scrollbar md:mx-0 md:flex-wrap md:px-0">
            <Puce name={`occ-${tone}`} checked={occ === "toutes"} onChange={() => choisirOcc("toutes")} dark={dark}>
              Toutes
            </Puce>
            {occasionsTriees.map((o) => (
              <Puce key={o.slug} name={`occ-${tone}`} checked={occ === o.slug} onChange={() => choisirOcc(o.slug)} dark={dark}>
                {o.nom}
              </Puce>
            ))}
          </div>
        </fieldset>
      </div>

      <p aria-live="polite" className={`mt-8 text-sm ${sub}`}>
        {resultats.length === 0
          ? "Aucune idée enregistrée pour ce choix, pour l’instant."
          : `${resultats.length} idée${resultats.length > 1 ? "s" : ""}${nomPour ? ` · ${nomPour.toLowerCase()}` : ""}${nomOcc ? ` · ${nomOcc}` : ""}`}
      </p>

      {resultats.length === 0 ? (
        <div className={`mt-6 rounded-[3px] p-8 ${dark ? "bg-white/5" : "bg-bordeaux/5"}`}>
          <p className="max-w-[34rem]">Décrivez la personne et l’occasion : Moriah Gift compose aussi des cadeaux qui ne sont pas dans cette liste.</p>
          <Link href={`/creer-mon-cadeau${occ !== "toutes" ? `?occasion=${occ}` : ""}`} className="btn btn-primary mt-5">
            Créer mon cadeau
          </Link>
        </div>
      ) : (
        <ul ref={grid} className="mt-5 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {visibles.map((i) => (
            <li key={i.id}>
              <Link href={`/creer-mon-cadeau?${new URLSearchParams({ idee: i.id, ...(occ !== "toutes" ? { occasion: occ } : {}) }).toString()}`} className="group block">
                <div className={`relative aspect-[4/5] overflow-hidden rounded-[3px] ${dark ? "bg-bordeaux-nuit" : "bg-bordeaux/5"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${ideeImage(i.id)}-s.webp`}
                    srcSet={`${ideeImage(i.id)}-s.webp 480w, ${ideeImage(i.id)}.webp 896w`}
                    sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 22vw"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-[1.1s] ease-[var(--ease-expo)] group-hover:scale-[1.05]"
                  />
                  {i.deja && <span className="absolute left-2.5 top-2.5 rounded-full bg-[#f3d9b1] px-2.5 py-1 text-[0.7rem] text-[#3b0b13]">Déjà réalisé</span>}
                </div>
                <h3 className={`mt-3 font-serif text-[clamp(1.15rem,1.6vw,1.45rem)] leading-tight ${dark ? "text-white group-hover:text-[#f3d9b1]" : "text-bordeaux"} transition-colors`}>{i.nom}</h3>
                <p className={`mt-1 text-[0.9rem] leading-snug ${dark ? "text-white/70" : "text-brun/85"}`}>{i.texte}</p>
                <span className={`mt-2 inline-block border-b pb-0.5 text-sm ${dark ? "border-[#f3d9b1]/50 text-[#f3d9b1]" : "border-bordeaux/40 text-bordeaux"}`}>Composer ce cadeau</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {limit && resultats.length > limit && (
        <div className="mt-12">
          <Link href={`/idees-cadeaux${query ? `?${query}` : ""}`} className={dark ? "btn btn-primary" : "btn btn-primary"}>
            Voir les {resultats.length} idées
          </Link>
        </div>
      )}

      <p className={`mt-10 max-w-[44rem] text-xs leading-relaxed ${dark ? "text-[#f3d9b1]/70" : "text-taupe"}`}>
        Visuels d’illustration. Chaque cadeau est préparé sur commande : les articles sont choisis et achetés pour vous, selon votre budget. Le modèle exact peut varier selon les disponibilités ; il vous est confirmé avant l’achat.
      </p>
    </div>
  );
}
