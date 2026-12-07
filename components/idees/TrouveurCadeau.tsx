"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "@/lib/animations/gsap";
import { idees, ideeImage, pourQui, type Idee, type PourQui } from "@/data/idees";
import { occasions } from "@/data/occasions";
import { useRecipient } from "@/lib/recipient";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const OCCASION_ORDER = [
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
const occasionsTriees = OCCASION_ORDER.map((s) => occasions.find((o) => o.slug === s)!).filter(Boolean);

const PERSONA_TABS: { id: PourQui | "tous"; label: string }[] = [
  { id: "tous", label: "Tous" },
  ...pourQui.map((p) => {
    const clean = p.nom.replace("Pour les ", "").replace("Pour un ", "").replace("Pour l’", "");
    return { id: p.id, label: clean.charAt(0).toUpperCase() + clean.slice(1) };
  }),
];

interface Props {
  tone?: "dark" | "light";
  limit?: number;
  syncUrl?: boolean;
  flip?: boolean;
}

function CatalogCard({
  idee,
  occ,
  highlighted,
  reduced,
  recipient,
}: {
  idee: Idee;
  occ: string;
  highlighted: boolean;
  reduced: boolean;
  recipient: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    gsap.to(cardRef.current, {
      rotateX: (0.5 - py) * 6,
      rotateY: (px - 0.5) * 7,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const onLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const href = `/creer-mon-cadeau?${new URLSearchParams({
    idee: idee.id,
    ...(occ !== "toutes" ? { occasion: occ } : {}),
  }).toString()}`;

  return (
    <li className="js-cat-card [perspective:950px]">
      <div
        ref={cardRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`group flex h-full flex-col overflow-hidden rounded-[18px] border bg-blanc transition-[border-color,box-shadow] duration-300 [transform-style:preserve-3d] ${
          highlighted
            ? "border-bordeaux ring-2 ring-bordeaux/30 shadow-[0_24px_60px_-20px_rgba(128,22,36,0.35)]"
            : "border-bordeaux/12 shadow-[0_14px_38px_-24px_rgba(59,11,19,0.22)] hover:border-bordeaux/35 hover:shadow-[0_24px_55px_-22px_rgba(59,11,19,0.3)]"
        }`}
      >
        <Link href={href} className="flex h-full flex-col">
          <div className="relative aspect-[4/5] overflow-hidden bg-bordeaux/[0.04]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${ideeImage(idee.id)}-s.webp`}
              srcSet={`${ideeImage(idee.id)}-s.webp 480w, ${ideeImage(idee.id)}.webp 896w`}
              sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 23vw"
              alt={idee.nom}
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-[1.15s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
            />
            <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
              {idee.deja ? (
                <span className="rounded-full bg-[#f3d9b1] px-2.5 py-1 text-[0.68rem] font-medium text-[#3b0b13] shadow-sm">
                  Déjà réalisé
                </span>
              ) : (
                <span />
              )}
              {highlighted && (
                <span className="rounded-full bg-bordeaux px-2.5 py-1 text-[0.68rem] font-medium text-white shadow-sm">
                  ✦ Sélection du moment
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <h3 className="font-serif text-[clamp(1.18rem,1.55vw,1.45rem)] leading-tight text-bordeaux transition-colors group-hover:text-bordeaux-nuit">
              {idee.nom}
            </h3>
            <p className="mt-1.5 flex-1 text-[0.88rem] leading-snug text-brun/85">{idee.texte}</p>
            <div className="mt-4 flex items-center justify-between border-t border-brun/10 pt-3">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-bordeaux group-hover:underline">
                {recipient ? `Composer pour ${recipient}` : "Composer ce cadeau"}
              </span>
              <span aria-hidden className="text-sm text-bordeaux transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </div>
        </Link>
      </div>
    </li>
  );
}

/**
 * Catalogue interactif complet (32 compositions sur commande) :
 * recherche instantanée, console magnétique Pour qui × Occasion, coup de cœur mis en lumière
 * et grille de cartes tactiles 3D.
 */
export function TrouveurCadeau({ limit, syncUrl = false }: Props) {
  const [pour, setPour] = useState<PourQui | "tous">("tous");
  const [occ, setOcc] = useState<string>("toutes");
  const [search, setSearch] = useState("");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [animTick, setAnimTick] = useState(0);

  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const indRef = useRef<HTMLSpanElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  const reduced = useReducedMotion();
  const recipient = useRecipient().trim();

  // Lecture initiale de l'URL (?pour=...&occasion=...)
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

  const resultats = useMemo(() => {
    const q = search.trim().toLowerCase();
    return idees.filter((i) => {
      const okPour = pour === "tous" || i.pour.includes(pour);
      const okOcc = occ === "toutes" || i.occasions.includes(occ);
      const okSearch =
        !q || i.nom.toLowerCase().includes(q) || i.texte.toLowerCase().includes(q);
      return okPour && okOcc && okSearch;
    });
  }, [pour, occ, search]);

  const spotlight = useMemo<Idee | null>(() => {
    if (resultats.length === 0) return null;
    if (highlightedId) {
      const found = resultats.find((x) => x.id === highlightedId);
      if (found) return found;
    }
    return resultats[0];
  }, [resultats, highlightedId]);

  const visibles = useMemo(() => {
    const rest = spotlight ? resultats.filter((x) => x.id !== spotlight.id) : resultats;
    return limit ? rest.slice(0, limit) : rest;
  }, [resultats, spotlight, limit]);

  const query = new URLSearchParams({
    ...(pour !== "tous" ? { pour } : {}),
    ...(occ !== "toutes" ? { occasion: occ } : {}),
  }).toString();
  const nomPour = pourQui.find((p) => p.id === pour)?.nom;
  const activeOcc = occasions.find((o) => o.slug === occ) ?? null;

  const syncIndicator = useCallback(
    (instant = false) => {
      const btn = tabRefs.current[pour];
      const ind = indRef.current;
      if (!btn || !ind) return;
      if (instant || reduced) {
        gsap.set(ind, { x: btn.offsetLeft, width: btn.offsetWidth, opacity: 1 });
      } else {
        gsap.to(ind, {
          x: btn.offsetLeft,
          width: btn.offsetWidth,
          opacity: 1,
          duration: 0.42,
          ease: "power3.out",
          overwrite: true,
        });
      }
    },
    [pour, reduced],
  );

  useLayoutEffect(() => {
    syncIndicator(false);
  }, [syncIndicator]);

  useEffect(() => {
    const onResize = () => syncIndicator(true);
    window.addEventListener("resize", onResize);
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => syncIndicator(true)).catch(() => {});
    }
    return () => window.removeEventListener("resize", onResize);
  }, [syncIndicator]);

  useLayoutEffect(() => {
    if (reduced || animTick === 0 || !gridRef.current) return;
    gsap.fromTo(
      gridRef.current.querySelectorAll(".js-cat-card"),
      { y: 18, opacity: 0, scale: 0.98 },
      { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.03, ease: "power3.out", clearProps: "transform,opacity", overwrite: true },
    );
  }, [animTick, reduced]);

  const choisirPour = (v: PourQui | "tous") => {
    setPour(v);
    setHighlightedId(null);
    setAnimTick((t) => t + 1);
  };
  const choisirOcc = (v: string) => {
    setOcc(v);
    setHighlightedId(null);
    setAnimTick((t) => t + 1);
  };
  const surprendre = () => {
    const pool = resultats.length > 1 ? resultats : idees;
    const candidates = pool.filter((x) => x.id !== spotlight?.id);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
    if (!chosen) return;
    if (resultats.length <= 1) {
      setPour("tous");
      setOcc("toutes");
      setSearch("");
    }
    setHighlightedId(chosen.id);
    setAnimTick((t) => t + 1);
  };

  return (
    <div>
      {/* Console d'intention + recherche instantanée */}
      <div className="rounded-[22px] border border-bordeaux/14 bg-blanc/95 p-4 shadow-[0_22px_55px_-30px_rgba(59,11,19,0.28)] backdrop-blur-sm sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <span className="hidden shrink-0 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-taupe sm:inline">
              Pour qui
            </span>
            <div
              ref={railRef}
              role="tablist"
              aria-label="Filtrer par destinataire"
              className="relative flex min-w-0 items-center gap-1 overflow-x-auto rounded-full border border-bordeaux/15 bg-bordeaux/[0.03] p-1 no-scrollbar"
            >
              <span
                ref={indRef}
                aria-hidden
                className="pointer-events-none absolute bottom-1 left-0 top-1 rounded-full bg-bordeaux opacity-0 shadow-sm"
              />
              {PERSONA_TABS.map((tab) => {
                const active = pour === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => choisirPour(tab.id)}
                    className={`relative z-10 min-h-9 shrink-0 whitespace-nowrap rounded-full px-3.5 text-[0.86rem] font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux sm:px-4 ${
                      active ? "text-blanc" : "text-brun hover:text-bordeaux"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Champ de recherche rapide */}
            <label className="relative flex-1 sm:w-56 sm:flex-none">
              <span className="sr-only">Rechercher une idée cadeau</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Parfum, montre, fleurs…"
                className="min-h-10 w-full rounded-full border border-bordeaux/20 bg-bordeaux/[0.02] px-4 text-sm text-encre outline-none transition-colors placeholder:text-taupe/80 focus:border-bordeaux focus:bg-blanc"
              />
            </label>
            <button
              type="button"
              onClick={surprendre}
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-bordeaux px-4 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-bordeaux-nuit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordeaux"
            >
              <span aria-hidden>✦</span> Surprenez-moi
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-bordeaux/10 pt-4">
          <span className="hidden shrink-0 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-taupe sm:inline">
            Occasion
          </span>
          <div
            role="group"
            aria-label="Filtrer par occasion"
            className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar md:flex-wrap"
          >
            <button
              type="button"
              aria-pressed={occ === "toutes"}
              onClick={() => choisirOcc("toutes")}
              className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border px-3.5 text-[0.8rem] transition-colors ${
                occ === "toutes"
                  ? "border-bordeaux bg-bordeaux/10 font-medium text-bordeaux"
                  : "border-brun/20 bg-blanc text-brun/85 hover:border-bordeaux/45 hover:text-bordeaux"
              }`}
            >
              Toutes
            </button>
            {occasionsTriees.map((o) => {
              const active = occ === o.slug;
              return (
                <button
                  key={o.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choisirOcc(o.slug)}
                  className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border px-3.5 text-[0.8rem] transition-colors ${
                    active
                      ? "border-bordeaux bg-bordeaux/10 font-medium text-bordeaux"
                      : "border-brun/20 bg-blanc text-brun/85 hover:border-bordeaux/45 hover:text-bordeaux"
                  }`}
                >
                  {o.nom}
                </button>
              );
            })}
          </div>
        </div>

        <div aria-live="polite" className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-bordeaux/10 pt-3.5">
          <p className="font-serif text-lg italic text-bordeaux">
            {activeOcc
              ? `« ${activeOcc.phrase} »`
              : recipient
                ? `Des compositions sur commande à adapter pour ${recipient}.`
                : "Cliquez sur une composition pour ouvrir le créateur déjà pré-rempli."}
          </p>
          <span className="text-xs uppercase tracking-[0.14em] text-taupe">
            {resultats.length === 0
              ? "Création libre disponible"
              : `${resultats.length} idée${resultats.length > 1 ? "s" : ""}${nomPour ? ` · ${nomPour.toLowerCase()}` : ""}${activeOcc ? ` · ${activeOcc.nom}` : ""}`}
          </span>
        </div>
      </div>

      {/* Coup de cœur mis en lumière (bannière éditoriale horizontale velours) */}
      {spotlight && (
        <article className="on-dark relative mt-8 grid overflow-hidden rounded-[22px] border border-[#f3d9b1]/25 bg-bordeaux-nuit text-white shadow-[0_28px_70px_-28px_rgba(59,11,19,0.75)] md:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden md:col-span-5 md:aspect-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${ideeImage(spotlight.id)}.webp`}
              srcSet={`${ideeImage(spotlight.id)}-s.webp 480w, ${ideeImage(spotlight.id)}.webp 896w`}
              sizes="(max-width: 767px) 92vw, 40vw"
              alt={spotlight.nom}
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-7 lg:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3d9b1] px-3 py-1 text-[0.7rem] font-medium text-[#3b0b13]">
                ✦ Mis en lumière
              </span>
              {spotlight.deja && (
                <span className="rounded-full border border-[#f3d9b1]/40 px-3 py-1 text-[0.7rem] text-[#f3d9b1]">
                  Déjà réalisé
                </span>
              )}
            </div>
            <h3 className="mt-4 font-serif text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.06] text-white">
              {spotlight.nom}
            </h3>
            <p className="mt-3 max-w-[34rem] leading-relaxed text-white/82">{spotlight.texte}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={`/creer-mon-cadeau?${new URLSearchParams({
                  idee: spotlight.id,
                  ...(occ !== "toutes" ? { occasion: occ } : {}),
                }).toString()}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
              >
                {recipient ? `Composer pour ${recipient}` : "Composer ce cadeau"} <span aria-hidden>→</span>
              </Link>
              <button type="button" onClick={surprendre} className="btn btn-ghost min-h-11">
                Autre suggestion ✦
              </button>
            </div>
          </div>
        </article>
      )}

      {resultats.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-bordeaux/15 bg-bordeaux/[0.03] p-8 text-center sm:p-12">
          <p className="font-serif text-2xl italic text-bordeaux">Aucune idée enregistrée pour cette recherche.</p>
          <p className="mx-auto mt-3 max-w-[34rem] text-brun/85">
            Décrivez la personne et l’occasion : Moriah Gift compose aussi des cadeaux entièrement libres qui ne figurent pas dans cette liste.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={`/creer-mon-cadeau${occ !== "toutes" ? `?occasion=${occ}` : ""}`} className="btn btn-primary">
              Créer mon cadeau →
            </Link>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                choisirPour("tous");
                choisirOcc("toutes");
              }}
              className="btn btn-ghost"
            >
              Tout afficher
            </button>
          </div>
        </div>
      ) : (
        <ul ref={gridRef} className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {visibles.map((i) => (
            <CatalogCard
              key={i.id}
              idee={i}
              occ={occ}
              highlighted={highlightedId === i.id}
              reduced={reduced}
              recipient={recipient}
            />
          ))}
        </ul>
      )}

      {limit && resultats.length > limit && (
        <div className="mt-12">
          <Link href={`/idees-cadeaux${query ? `?${query}` : ""}`} className="btn btn-primary">
            Voir les {resultats.length} idées →
          </Link>
        </div>
      )}

      <p className="mt-10 max-w-[44rem] text-xs leading-relaxed text-taupe">
        Chaque cadeau est préparé sur commande selon votre budget : les articles et personnalisations exactes sont confirmés avec vous avant la préparation.
      </p>
    </div>
  );
}
