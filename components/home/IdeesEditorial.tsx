"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { idees, ideeImage, pourQui, type Idee, type PourQui } from "@/data/idees";
import { occasions } from "@/data/occasions";
import { useRecipient } from "@/lib/recipient";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const OCCASION_ORDER = [
  { slug: "anniversaire", label: "Anniversaire" },
  { slug: "juste-pour-faire-plaisir", label: "Juste pour plaisir" },
  { slug: "amour-et-couple", label: "Amour & couple" },
  { slug: "mariage", label: "Mariage" },
  { slug: "naissance-et-bapteme", label: "Naissance" },
  { slug: "fete-des-meres", label: "Fête des mères" },
  { slug: "fete-des-peres", label: "Fête des pères" },
  { slug: "fetes", label: "Korité, Tabaski, Noël" },
  { slug: "felicitations", label: "Félicitations" },
  { slug: "remerciement", label: "Remerciement" },
  { slug: "evenements-professionnels", label: "Pro" },
];

const PERSONA_TABS: { id: PourQui | "tous"; label: string }[] = [
  { id: "tous", label: "Tous" },
  ...pourQui.map((p) => {
    const clean = p.nom.replace("Pour les ", "").replace("Pour un ", "").replace("Pour l’", "");
    return {
      id: p.id,
      label: clean.charAt(0).toUpperCase() + clean.slice(1),
    };
  }),
];

function buildCreateHref(ideeId: string, occ: string) {
  const params = new URLSearchParams({ idee: ideeId });
  if (occ !== "toutes") params.set("occasion", occ);
  return `/creer-mon-cadeau?${params.toString()}`;
}

interface MosaicCardProps {
  idee: Idee;
  index: number;
  occ: string;
  reduced: boolean;
  onPromote: (idee: Idee) => void;
}

/**
 * Carte éditoriale tactile : inclinaison 3D douce et reflet champagne au survol
 * (désactivés en mouvement réduit et sur écran tactile).
 */
function MosaicCard({ idee, index, occ, reduced, onPromote }: MosaicCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 8;
    gsap.to(frameRef.current, {
      rotateX: rx,
      rotateY: ry,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(240px circle at ${px * 100}% ${py * 100}%, rgba(243,217,177,0.26), transparent 72%)`;
      glowRef.current.style.opacity = "1";
    }
  };

  const handleLeave = () => {
    if (!frameRef.current) return;
    gsap.to(frameRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.65,
      ease: "power3.out",
      overwrite: "auto",
    });
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  };

  return (
    <article className="js-bento-card [perspective:1000px]">
      <div
        ref={frameRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="group relative flex h-full min-h-[235px] flex-col justify-end overflow-hidden rounded-[16px] border border-[#f3d9b1]/18 bg-bordeaux-nuit/85 shadow-[0_20px_50px_-24px_rgba(16,2,5,0.75)] transition-colors duration-300 hover:border-[#f3d9b1]/55 [transform-style:preserve-3d] sm:min-h-[265px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${ideeImage(idee.id)}-s.webp`}
          srcSet={`${ideeImage(idee.id)}-s.webp 480w, ${ideeImage(idee.id)}.webp 896w`}
          sizes="(max-width: 1023px) 46vw, 24vw"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-[1.15s] ease-[var(--ease-expo)] group-hover:scale-[1.07]"
        />

        {/* Voile éditorial */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(45,6,14,0.12)_0%,rgba(45,6,14,0.22)_42%,rgba(28,4,10,0.92)_100%)]"
        />

        {/* Reflet champagne dynamique */}
        <div
          ref={glowRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />

        {/* Barre haute : statut honnête + aperçu rapide */}
        <div className="relative z-10 flex items-center justify-between gap-2 p-3 sm:p-3.5">
          {idee.deja ? (
            <span className="rounded-full bg-[#f3d9b1] px-2.5 py-0.5 text-[0.66rem] font-medium tracking-wide text-[#3b0b13]">
              Déjà réalisé
            </span>
          ) : (
            <span className="rounded-full border border-white/20 bg-bordeaux-nuit/55 px-2.5 py-0.5 font-serif text-[0.72rem] italic text-[#f3d9b1]/90 backdrop-blur-sm">
              0{index + 2}
            </span>
          )}

          <button
            type="button"
            onClick={() => onPromote(idee)}
            aria-label={`Mettre en lumière ${idee.nom}`}
            className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-bordeaux-nuit/65 px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-white/90 backdrop-blur-md transition-colors hover:border-[#f3d9b1] hover:bg-[#f3d9b1] hover:text-[#3b0b13] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d9b1]"
          >
            <span aria-hidden>✦</span> Aperçu
          </button>
        </div>

        {/* Contenu bas */}
        <div className="relative z-10 mt-auto p-3.5 sm:p-4">
          <h3 className="font-serif text-[clamp(1.1rem,1.45vw,1.35rem)] leading-[1.12] text-white transition-colors group-hover:text-[#f3d9b1]">
            {idee.nom}
          </h3>
          <p className="mt-1 line-clamp-2 text-[0.8rem] leading-snug text-white/75">
            {idee.texte}
          </p>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <Link
              href={buildCreateHref(idee.id, occ)}
              className="inline-flex items-center gap-1 border-b border-[#f3d9b1]/55 pb-0.5 text-[0.74rem] uppercase tracking-[0.15em] text-[#f3d9b1] transition-colors hover:border-white hover:text-white"
            >
              Composer <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * ACTE VI — « L’Atelier des intentions » (fond bordeaux).
 * Concierge créatif interactif : barre magnétique Pour qui × Occasion, bouton muse « Surprenez-moi »,
 * scène Bento cinéma (grand coup de cœur en lumière + mosaïque 3D inclinable) et pavillon Entreprises.
 */
export function IdeesEditorial() {
  const root = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const mosaicRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);

  const reduced = useReducedMotion();
  const recipient = useRecipient();
  const name = recipient.trim();

  const [pour, setPour] = useState<PourQui | "tous">("tous");
  const [occ, setOcc] = useState<string>("toutes");
  const [featuredId, setFeaturedId] = useState<string | null>(null);
  const [animTick, setAnimTick] = useState(0);

  const resultats = useMemo(
    () =>
      idees.filter(
        (i) =>
          (pour === "tous" || i.pour.includes(pour)) &&
          (occ === "toutes" || i.occasions.includes(occ)),
      ),
    [pour, occ],
  );

  // Sélection du coup de cœur actif (si l'utilisateur en a promu un qui reste dans les résultats)
  const spotlight = useMemo<Idee | null>(() => {
    if (resultats.length === 0) return null;
    if (featuredId) {
      const found = resultats.find((r) => r.id === featuredId);
      if (found) return found;
    }
    return resultats[0];
  }, [resultats, featuredId]);

  const companions = useMemo<Idee[]>(() => {
    if (!spotlight) return [];
    return resultats.filter((r) => r.id !== spotlight.id).slice(0, 4);
  }, [resultats, spotlight]);

  const activeOccasion = useMemo(
    () => (occ === "toutes" ? null : occasions.find((o) => o.slug === occ) ?? null),
    [occ],
  );

  const activePersonaName = useMemo(
    () => (pour === "tous" ? null : pourQui.find((p) => p.id === pour)?.nom ?? null),
    [pour],
  );

  const catalogQuery = useMemo(() => {
    const p = new URLSearchParams();
    if (pour !== "tous") p.set("pour", pour);
    if (occ !== "toutes") p.set("occasion", occ);
    const s = p.toString();
    return s ? `?${s}` : "";
  }, [pour, occ]);

  // Glissement fluide de la pastille champagne derrière l'onglet « Pour qui ? » actif
  const syncIndicator = useCallback(
    (instant = false) => {
      const rail = railRef.current;
      const ind = indicatorRef.current;
      const btn = tabRefs.current[pour];
      if (!rail || !ind || !btn) return;
      const x = btn.offsetLeft;
      const width = btn.offsetWidth;
      if (instant || reduced) {
        gsap.set(ind, { x, width, opacity: 1 });
      } else {
        gsap.to(ind, {
          x,
          width,
          opacity: 1,
          duration: 0.45,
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

  // Chorégraphie au changement de filtre ou de coup de cœur
  useLayoutEffect(() => {
    if (reduced || animTick === 0) return;
    const ctx = gsap.context(() => {
      if (spotlightRef.current) {
        gsap.fromTo(
          spotlightRef.current.querySelectorAll(".js-spot-anim"),
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06, ease: "power3.out", overwrite: true },
        );
        const img = spotlightRef.current.querySelector(".js-spot-img");
        if (img) {
          gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 0.9, ease: "power3.out", overwrite: true });
        }
      }
      if (mosaicRef.current) {
        gsap.fromTo(
          mosaicRef.current.querySelectorAll(".js-bento-card"),
          { y: 20, autoAlpha: 0, scale: 0.97 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.055,
            ease: "power3.out",
            overwrite: true,
          },
        );
      }
    }, root);
    return () => ctx.revert();
  }, [animTick, reduced]);

  // Révélation d'entrée au défilement + parallaxe douce du pavillon Entreprises
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        gsap.from(q(".js-v6-reveal"), {
          y: 28,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 76%", once: true },
        });
        gsap.fromTo(
          q(".js-ent-card-1"),
          { y: 24, rotate: -3 },
          {
            y: -16,
            rotate: -1,
            ease: "none",
            scrollTrigger: { trigger: q(".js-ent-pavilion")[0], start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
        gsap.fromTo(
          q(".js-ent-card-2"),
          { y: -12, rotate: 4 },
          {
            y: 22,
            rotate: 2,
            ease: "none",
            scrollTrigger: { trigger: q(".js-ent-pavilion")[0], start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const handleSelectPour = (next: PourQui | "tous") => {
    setPour(next);
    setFeaturedId(null);
    setAnimTick((t) => t + 1);
  };

  const handleSelectOcc = (next: string) => {
    setOcc(next);
    setFeaturedId(null);
    setAnimTick((t) => t + 1);
  };

  const handlePromote = (idee: Idee) => {
    setFeaturedId(idee.id);
    setAnimTick((t) => t + 1);
  };

  const handleSurprise = () => {
    if (!reduced && starRef.current) {
      gsap.fromTo(
        starRef.current,
        { rotation: 0, scale: 0.85 },
        { rotation: 180, scale: 1, duration: 0.65, ease: "back.out(2)" },
      );
    }
    const pool = resultats.length > 1 ? resultats : idees;
    const candidates = pool.filter((item) => item.id !== spotlight?.id);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
    if (!chosen) return;
    if (resultats.length <= 1) {
      setPour("tous");
      setOcc("toutes");
    }
    setFeaturedId(chosen.id);
    setAnimTick((t) => t + 1);
  };

  return (
    <section
      id="acte-idees"
      ref={root}
      data-header-dark
      aria-labelledby="titre-idees"
      className="on-dark relative overflow-hidden bg-bordeaux py-20 md:py-28 lg:py-32"
    >
      {/* Velours profond + halos champagne d'ambiance */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(95%_70%_at_18%_0%,#9b1d33_0%,#801624_44%,#460a15_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(243,217,177,0.16),transparent_70%)] blur-3xl"
      />

      <div className="shell relative">
        {/* Ligne d'en-tête éditoriale */}
        <div className="js-v6-reveal flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 text-[0.72rem] uppercase tracking-[0.2em] text-[#f3d9b1]/90">
          <span>Acte VI · L’Atelier des intentions</span>
          <div className="flex items-center gap-4">
            <span className="hidden font-serif text-sm normal-case tracking-normal text-white/80 sm:inline">
              {resultats.length} idée{resultats.length > 1 ? "s" : ""} sur commande
            </span>
            <Link href={`/idees-cadeaux${catalogQuery}`} className="link text-xs">
              Explorer les 32 idées →
            </Link>
          </div>
        </div>

        {/* Titre monumental + accroche */}
        <div className="js-v6-reveal mt-8 grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,27rem)] md:items-end">
          <h2 id="titre-idees" className="t-1">
            {name ? (
              <>
                Imaginer l’attention <span className="italic text-[#f3d9b1]">pour {name}.</span>
              </>
            ) : (
              <>
                À chacun <span className="italic text-[#f3d9b1]">son intention.</span>
              </>
            )}
          </h2>
          <div>
            <p className="text-[0.98rem] text-white/85">
              Choisissez la personne et l’occasion, ou laissez-vous inspirer : chaque cadeau est composé à la demande, selon votre budget et vos envies.
            </p>
            <Link href="/nos-creations" className="link mt-3 inline-block text-sm">
              Ou parcourir nos sept univers →
            </Link>
          </div>
        </div>

        {/* CONSOLE D'INTENTION — Barre velours & verre champagne */}
        <div className="js-v6-reveal mt-9 rounded-[20px] border border-[#f3d9b1]/20 bg-bordeaux-nuit/60 p-4 shadow-[0_24px_60px_-24px_rgba(16,2,5,0.7)] backdrop-blur-md sm:p-5">
          {/* Ligne 1 : Segmented bar magnétique Pour qui ? + Bouton Muse Surprenez-moi */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span className="hidden shrink-0 text-[0.7rem] uppercase tracking-[0.18em] text-[#f3d9b1]/80 sm:inline">
                Pour qui
              </span>
              <div
                ref={railRef}
                role="tablist"
                aria-label="Filtrer par destinataire"
                className="relative flex min-w-0 items-center gap-1 overflow-x-auto rounded-full border border-white/12 bg-black/20 p-1 no-scrollbar"
              >
                <span
                  ref={indicatorRef}
                  aria-hidden
                  className="pointer-events-none absolute left-0 top-1 bottom-1 rounded-full bg-[#f3d9b1] opacity-0 shadow-[0_6px_20px_-6px_rgba(243,217,177,0.65)]"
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
                      onClick={() => handleSelectPour(tab.id)}
                      className={`relative z-10 min-h-9 shrink-0 whitespace-nowrap rounded-full px-3.5 text-[0.84rem] font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d9b1] sm:px-4 ${
                        active ? "text-[#3b0b13]" : "text-white/82 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSurprise}
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#f3d9b1]/45 bg-[#f3d9b1]/10 px-4 text-[0.78rem] font-medium uppercase tracking-[0.15em] text-[#f3d9b1] transition-colors hover:border-[#f3d9b1] hover:bg-[#f3d9b1] hover:text-[#3b0b13] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d9b1] lg:self-auto"
            >
              <svg
                ref={starRef}
                aria-hidden
                className="size-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 1.5 14.7 9.3 22.5 12 14.7 14.7 12 22.5 9.3 14.7 1.5 12 9.3 9.3Z" />
              </svg>
              Surprenez-moi
            </button>
          </div>

          {/* Ligne 2 : Ruban des occasions */}
          <div className="mt-3.5 flex items-center gap-2.5 border-t border-white/10 pt-3.5">
            <span className="hidden shrink-0 text-[0.7rem] uppercase tracking-[0.18em] text-[#f3d9b1]/75 sm:inline">
              Occasion
            </span>
            <div
              role="group"
              aria-label="Filtrer par occasion"
              className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
            >
              <button
                type="button"
                aria-pressed={occ === "toutes"}
                onClick={() => handleSelectOcc("toutes")}
                className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border px-3 text-[0.78rem] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d9b1] ${
                  occ === "toutes"
                    ? "border-[#f3d9b1]/80 bg-[#f3d9b1]/18 text-[#f3d9b1]"
                    : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                }`}
              >
                Toutes les occasions
              </button>
              {OCCASION_ORDER.map((item) => {
                const active = occ === item.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectOcc(item.slug)}
                    className={`min-h-8 shrink-0 whitespace-nowrap rounded-full border px-3 text-[0.78rem] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d9b1] ${
                      active
                        ? "border-[#f3d9b1]/80 bg-[#f3d9b1]/18 text-[#f3d9b1]"
                        : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Murmure poétique synchronisé avec l'occasion & le compteur live */}
          <div
            aria-live="polite"
            className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-3"
          >
            <p className="font-serif text-[1.05rem] italic text-[#f3d9b1]/95 sm:text-[1.18rem]">
              {activeOccasion
                ? `« ${activeOccasion.phrase} »`
                : name
                  ? `Sélection d’idées composées à la demande pour ${name}.`
                  : "Sélectionnez une envie ci-dessous ou cliquez sur « Aperçu » pour la mettre en lumière."}
            </p>
            <span className="text-[0.74rem] uppercase tracking-[0.14em] text-white/65">
              {resultats.length === 0
                ? "Sur mesure libre"
                : `${resultats.length} suggestion${resultats.length > 1 ? "s" : ""}${activePersonaName ? ` · ${activePersonaName.toLowerCase()}` : ""}`}
            </span>
          </div>
        </div>

        {/* SCÈNE BENTO CINÉMA : 1 grand Coup de Cœur + 4 cartes 3D interactives */}
        {!spotlight ? (
          <div className="mt-8 rounded-[20px] border border-[#f3d9b1]/25 bg-bordeaux-nuit/65 p-8 text-center backdrop-blur-sm sm:p-12">
            <p className="font-serif text-2xl italic text-[#f3d9b1]">
              Votre idée n’est pas encore dans cette sélection ?
            </p>
            <p className="mx-auto mt-3 max-w-[34rem] text-white/80">
              Décrivez la personne et l’occasion : Moriah Gift imagine et compose aussi des attentions entièrement libres, hors catalogue.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/creer-mon-cadeau${occ !== "toutes" ? `?occasion=${occ}` : ""}`}
                className="inline-flex min-h-11 items-center rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
              >
                Imaginer un cadeau libre →
              </Link>
              <button
                type="button"
                onClick={() => {
                  handleSelectPour("tous");
                  handleSelectOcc("toutes");
                }}
                className="btn btn-ghost"
              >
                Réinitialiser les filtres
              </button>
            </div>
          </div>
        ) : (
          <div className="js-v6-reveal mt-8 grid gap-4 lg:grid-cols-12 lg:gap-5">
            {/* GRAND COUP DE CŒUR EN LUMIÈRE (colonne gauche, pleine hauteur) */}
            <div
              ref={spotlightRef}
              className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[22px] border border-[#f3d9b1]/30 bg-bordeaux-nuit shadow-[0_32px_80px_-24px_rgba(16,2,5,0.85)] sm:min-h-[480px] lg:col-span-5 lg:min-h-[550px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={spotlight.id}
                src={`${ideeImage(spotlight.id)}.webp`}
                srcSet={`${ideeImage(spotlight.id)}-s.webp 480w, ${ideeImage(spotlight.id)}.webp 896w`}
                sizes="(max-width: 1023px) 94vw, 42vw"
                alt=""
                loading="lazy"
                decoding="async"
                className="js-spot-img absolute inset-0 size-full object-cover transition-transform duration-[1.5s] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(45,6,14,0.18)_0%,rgba(45,6,14,0.16)_38%,rgba(28,4,10,0.94)_100%)]"
              />

              {/* Badges haut */}
              <div className="relative z-10 flex items-center justify-between gap-2 p-5 sm:p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f3d9b1]/45 bg-bordeaux-nuit/65 px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] text-[#f3d9b1] backdrop-blur-md">
                  <span aria-hidden>✦</span> Mis en lumière
                </span>
                {spotlight.deja && (
                  <span className="rounded-full bg-[#f3d9b1] px-3 py-1 text-[0.7rem] font-medium text-[#3b0b13]">
                    Déjà réalisé
                  </span>
                )}
              </div>

              {/* Contenu bas */}
              <div className="relative z-10 mt-auto p-5 sm:p-7">
                <div className="js-spot-anim flex flex-wrap gap-1.5">
                  {spotlight.pour.slice(0, 3).map((tag) => {
                    const label = pourQui.find((p) => p.id === tag)?.nom;
                    return label ? (
                      <span
                        key={tag}
                        className="rounded-full border border-white/20 bg-white/8 px-2.5 py-0.5 text-[0.68rem] text-white/85 backdrop-blur-sm"
                      >
                        {label}
                      </span>
                    ) : null;
                  })}
                </div>

                <h3 className="js-spot-anim mt-3 font-serif text-[clamp(1.75rem,2.7vw,2.45rem)] leading-[1.06] text-white">
                  {spotlight.nom}
                </h3>

                <p className="js-spot-anim mt-2.5 max-w-[30rem] text-[0.95rem] leading-relaxed text-white/82">
                  {spotlight.texte}
                </p>

                <div className="js-spot-anim mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={buildCreateHref(spotlight.id, occ)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-5 text-sm font-medium text-[#3b0b13] shadow-[0_12px_30px_-10px_rgba(243,217,177,0.75)] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d9b1]"
                  >
                    {name ? `Composer pour ${name}` : "Composer ce cadeau"}
                    <span aria-hidden>→</span>
                  </Link>
                  <span className="text-[0.72rem] uppercase tracking-[0.14em] text-[#f3d9b1]/75">
                    Sur commande · Selon budget
                  </span>
                </div>
              </div>
            </div>

            {/* MOSAÏQUE 2×2 DE CARTES 3D INTERACTIVES (colonne droite) */}
            <div ref={mosaicRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
              {companions.map((item, idx) => (
                <MosaicCard
                  key={item.id}
                  idee={item}
                  index={idx}
                  occ={occ}
                  reduced={reduced}
                  onPromote={handlePromote}
                />
              ))}
            </div>
          </div>
        )}

        {/* Note d'honnêteté + accès catalogue complet */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-[44rem] text-xs leading-relaxed text-[#f3d9b1]/72">
            Visuels d’illustration. Chaque cadeau est préparé sur commande : les articles sont choisis et achetés pour vous, selon votre budget. Le modèle exact peut varier selon les disponibilités ; il vous est confirmé avant l’achat.
          </p>
          {resultats.length > 5 && (
            <Link
              href={`/idees-cadeaux${catalogQuery}`}
              className="btn btn-ghost shrink-0 text-xs"
            >
              Voir les {resultats.length} idées →
            </Link>
          )}
        </div>

        {/* PAVILLON ENTREPRISES & ÉVÉNEMENTS PROFESSIONNELS — mise en scène éditoriale avec parallaxe */}
        <div className="js-ent-pavilion js-v6-reveal relative mt-14 overflow-hidden rounded-[22px] border border-[#f3d9b1]/25 bg-[linear-gradient(125deg,rgba(45,6,14,0.92)_0%,rgba(74,12,24,0.86)_58%,rgba(33,5,11,0.96)_100%)] p-6 shadow-[0_28px_70px_-24px_rgba(12,2,5,0.85)] sm:p-8 lg:mt-16 lg:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(243,217,177,0.18),transparent_70%)] blur-2xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.2em] text-[#f3d9b1]">
                <span aria-hidden className="size-1.5 rounded-full bg-[#f3d9b1]" />
                Entreprises & événements professionnels
              </p>
              <h3 className="mt-3 font-serif text-[clamp(1.65rem,2.6vw,2.45rem)] leading-[1.1] text-white">
                Remercier une équipe, des partenaires{" "}
                <span className="italic text-[#f3d9b1]">ou vos invités.</span>
              </h3>
              <p className="mt-3 max-w-[36rem] text-[0.94rem] leading-relaxed text-white/78">
                Objets gravés au nom de chacun, coffrets collaborateurs ou attentions d’événement : chaque demande professionnelle est étudiée au cas par cas, sans engagement.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Gravure nominative", "Coffrets collaborateurs", "Étudié au cas par cas"].map(
                  (label) => (
                    <span
                      key={label}
                      className="rounded-full border border-[#f3d9b1]/25 bg-white/5 px-3 py-1 text-[0.74rem] text-[#f3d9b1]/90"
                    >
                      {label}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-6">
                <Link
                  href="/entreprises"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d9b1]"
                >
                  Découvrir l’offre entreprises <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            {/* Visuels flottants en parallaxe */}
            <div className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:max-w-none">
              <div className="relative flex items-center justify-center py-2">
                <div className="js-ent-card-1 relative z-10 w-[56%] overflow-hidden rounded-[14px] border border-[#f3d9b1]/30 bg-bordeaux-nuit shadow-[0_24px_50px_-16px_rgba(0,0,0,0.75)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/idees/coffret-entreprise-s.webp"
                    srcSet="/assets/idees/coffret-entreprise-s.webp 480w, /assets/idees/coffret-entreprise.webp 896w"
                    sizes="(max-width: 1023px) 45vw, 18vw"
                    alt="Visuel d’illustration de coffrets clients et partenaires"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="js-ent-card-2 relative -ml-8 mt-8 w-[50%] overflow-hidden rounded-[14px] border border-[#f3d9b1]/25 bg-bordeaux-nuit shadow-[0_24px_50px_-16px_rgba(0,0,0,0.75)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/idees/kit-bienvenue-s.webp"
                    srcSet="/assets/idees/kit-bienvenue-s.webp 480w, /assets/idees/kit-bienvenue.webp 896w"
                    sizes="(max-width: 1023px) 40vw, 16vw"
                    alt="Visuel d’illustration d’un kit de bienvenue collaborateur"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-right text-[0.66rem] uppercase tracking-[0.14em] text-[#f3d9b1]/60">
                Visuels d’illustration
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
