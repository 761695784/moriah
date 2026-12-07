"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useRecipient } from "@/lib/recipient";
import { BrandMotif } from "@/components/ui/BrandWatermark";

interface DuoCard {
  nom: string;
  accroche: string;
  href: string;
  img: string;
  alt: string;
  statut: string;
  deja: boolean;
}

interface DuoScene {
  id: string;
  poeme: string;
  cards: [DuoCard, DuoCard];
}

/**
 * Six duos de deux créations / coffrets répartis à 360° (60° par face) :
 * chaque face réunit deux attentions complémentaires de Moriah Gift avec leurs statuts honnêtes.
 */
const duos: DuoScene[] = [
  {
    id: "gravure-coffret",
    poeme: "Son prénom sur ce qu’il touche chaque jour",
    cards: [
      {
        nom: "Objets personnalisés",
        accroche: "Un carnet, un motif, une phrase : l’objet devient le sien.",
        href: "/nos-creations/objets-personnalises",
        img: "/assets/objets/cahier",
        alt: "Carnet noir à élastique bordeaux, prêt à graver",
        statut: "Déjà réalisé",
        deja: true,
      },
      {
        nom: "Coffret masculin gravé",
        accroche: "Carnet, gourde et stylo réunis dans un écrin doublé de velours.",
        href: "/nos-creations/coffrets-sur-mesure",
        img: "/assets/objets/coffret-masculin",
        alt: "Coffret ivoire garni d’un carnet, d’une gourde bordeaux et d’un stylo",
        statut: "Déjà réalisé",
        deja: true,
      },
    ],
  },
  {
    id: "parfum-feminin",
    poeme: "La douceur d’un parfum, la délicatesse d’un écrin",
    cards: [
      {
        nom: "Beauté et parfums",
        accroche: "Des fragrances et des soins choisis pour la personne, pas au hasard.",
        href: "/nos-creations/beaute-et-parfums",
        img: "/assets/objets/parfum-deodorant",
        alt: "Flacon de parfum ambré et déodorant bordeaux",
        statut: "Déjà réalisé",
        deja: true,
      },
      {
        nom: "Coffret féminin sur mesure",
        accroche: "Parfum, bijou et carte manuscrite dans une boîte ivoire et bordeaux.",
        href: "/nos-creations/coffrets-sur-mesure",
        img: "/assets/objets/coffret-feminin",
        alt: "Coffret ivoire doublé de bordeaux avec parfum, collier et carte",
        statut: "Déjà réalisé",
        deja: true,
      },
    ],
  },
  {
    id: "bijoux-mode",
    poeme: "Des détails qui se portent et rappellent qui les a offerts",
    cards: [
      {
        nom: "Bijoux et accessoires",
        accroche: "Un collier ou un bracelet délicat, présenté dans son écrin de velours.",
        href: "/nos-creations/bijoux-et-accessoires",
        img: "/assets/objets/bijou-ecrin",
        alt: "Collier doré dans un écrin de velours bordeaux",
        statut: "Déjà réalisé",
        deja: true,
      },
      {
        nom: "Mode et élégance",
        accroche: "Sacs, chaussures et accessoires choisis ensemble selon ses goûts.",
        href: "/nos-creations/mode-et-elegance",
        img: "/assets/objets/sac-chaussures",
        alt: "Sac à main bordeaux et escarpins noirs",
        statut: "Déjà réalisé",
        deja: true,
      },
    ],
  },
  {
    id: "souvenirs-numerique",
    poeme: "Garder la trace d’une histoire — sur papier ou par lien",
    cards: [
      {
        nom: "Souvenirs et émotions",
        accroche: "Albums, lettres et créations autour d’une date ou d’un moment cher.",
        href: "/nos-creations/souvenirs-et-emotions",
        img: "/assets/objets/album",
        alt: "Album souvenir ouvert aux pages ivoire",
        statut: "En préparation",
        deja: false,
      },
      {
        nom: "Cadeaux numériques",
        accroche: "Une lettre scellée ou une page dédiée à ouvrir depuis un téléphone.",
        href: "/cadeaux-numeriques",
        img: "/assets/objets/enveloppe",
        alt: "Enveloppe ivoire scellée d’un cachet de cire bordeaux",
        statut: "Démo interactive",
        deja: false,
      },
    ],
  },
  {
    id: "quotidien-garni",
    poeme: "Plusieurs attentions réunies comme une seule histoire",
    cards: [
      {
        nom: "Gourdes & objets gravés",
        accroche: "Acier bordeaux, bouchon doré et gravure fine à son prénom.",
        href: "/nos-creations/objets-personnalises",
        img: "/assets/objets/gourde",
        alt: "Gourde bordeaux mat à bouchon doré",
        statut: "Déjà réalisé",
        deja: true,
      },
      {
        nom: "Coffret garni sur mesure",
        accroche: "Une composition libre adaptée à votre histoire et à votre budget.",
        href: "/nos-creations/coffrets-sur-mesure",
        img: "/assets/objets/coffret-garni",
        alt: "Coffret ivoire garni de plusieurs cadeaux personnalisés",
        statut: "Déjà réalisé",
        deja: true,
      },
    ],
  },
  {
    id: "soins-entreprises",
    poeme: "Du geste intime aux attentions pour vos équipes",
    cards: [
      {
        nom: "Soins & rituels beauté",
        accroche: "Crèmes, sérum et touches de soin choisis avec attention.",
        href: "/nos-creations/beaute-et-parfums",
        img: "/assets/objets/beaute",
        alt: "Pot de crème, rouge à lèvres et sérum sur fond clair",
        statut: "Déjà réalisé",
        deja: true,
      },
      {
        nom: "Stylos gravés & entreprises",
        accroche: "Un objet d’écriture gravé au nom de chaque proche ou collaborateur.",
        href: "/entreprises",
        img: "/assets/objets/stylo",
        alt: "Stylo bordeaux à attributs dorés",
        statut: "Sur étude",
        deja: false,
      },
    ],
  },
];

const INTERVAL_SECONDS = 3;

const Icon = ({ d }: { d: string }) => (
  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/**
 * ACTE III — Carrousel cylindrique 3D à 360° par duos de deux coffrets / créations.
 * Chaque groupe de deux coffrets reste face au visiteur 3 secondes avant une rotation 3D fluide
 * vers le duo suivant. Glisser pour tourner, flèches, points avec progression, bouton pause.
 */
export function UniversShowcase() {
  const N = duos.length;
  const STEP = 360 / N; // 60° par face = cylindre 3D parfait à 360°

  const root = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rot = useRef({ v: 0 });
  const drag = useRef<{ x: number; v: number; moved: boolean } | null>(null);
  const blockClickRef = useRef(false);

  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);

  const visible = useInView(stageRef, "-8% 0px");
  const reduced = useReducedMotion();
  const name = useRecipient();

  const indexOf = useCallback((v: number) => ((Math.round(-v / STEP) % N) + N) % N, [N, STEP]);

  const renderRing = useCallback(() => {
    if (ringRef.current) {
      ringRef.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${rot.current.v}deg)`;
    }
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const curIdx = Math.round(-rot.current.v / STEP);
      let delta = (((target - curIdx) % N) + N) % N;
      if (delta > N / 2) delta -= N;
      const to = -(curIdx + delta) * STEP;

      gsap.killTweensOf(rot.current);
      if (reduced) {
        rot.current.v = to;
        renderRing();
      } else {
        gsap.to(rot.current, {
          v: to,
          duration: 1.35,
          ease: "power3.inOut",
          onUpdate: renderRing,
        });
      }
      setActive(indexOf(to));
    },
    [N, STEP, reduced, renderRing, indexOf],
  );

  // Rotation automatique toutes les 3 secondes quand la scène est visible
  const autoplay = playing && !hold && visible && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const call = gsap.delayedCall(INTERVAL_SECONDS, () => goTo(active + 1));
    return () => {
      call.kill();
    };
  }, [autoplay, active, goTo]);

  // Barre de progression champagne sur la pastille active (3 s exactes)
  useGSAP(
    () => {
      const bar = root.current?.querySelector<HTMLElement>(`[data-duo-dot="${active}"] .rc-fill`);
      gsap.set(".rc-fill", { scaleX: 0 });
      if (!bar) return;
      if (autoplay) {
        gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: INTERVAL_SECONDS, ease: "none" });
      } else {
        gsap.set(bar, { scaleX: 1 });
      }
    },
    { scope: root, dependencies: [active, autoplay] },
  );

  // Inclinaison douce d'entrée au défilement (sans épinglage)
  useGSAP(
    () => {
      renderRing();
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".rc-tilt",
          { rotateX: 11, yPercent: 5 },
          {
            rotateX: 0,
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top bottom",
              end: "center center",
              scrub: 0.6,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const currentDuo = duos[active];

  return (
    <section
      id="acte-univers"
      ref={root}
      data-header-dark
      aria-labelledby="titre-univers"
      className="on-dark relative overflow-hidden bg-bordeaux pt-24 pb-16 md:py-20"
    >
      {/* Velours profond + motif logo Moriah Gift + halo champagne */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(95%_75%_at_50%_20%,#9b1d33_0%,#801624_45%,#3f0a14_100%)]"
      />
      <BrandMotif tone="dark" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[58%] h-[42vh] w-[min(90vw,1080px)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(243,217,177,0.22),rgba(212,175,124,0.06)_55%,transparent)] blur-3xl"
      />

      <div className="relative">
        {/* En-tête éditorial */}
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 text-[0.72rem] uppercase tracking-[0.2em] text-[#f3d9b1]/90">
            <span>Acte III · Galerie 360° de nos univers</span>
            <span className="font-serif text-sm tracking-normal text-white/85">
              Duo {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,26rem)] md:items-end">
            <h2 id="titre-univers" className="t-1">
              Bien plus que <span className="italic text-[#f3d9b1]">des coffrets.</span>
            </h2>
            <p className="text-[0.98rem] text-white/85">
              Nos créations tournent par duo autour de vous : glissez pour explorer à 360° ou laissez défiler chaque paire d’attentions.
            </p>
          </div>

          {/* Murmure poétique synchronisé avec le duo actif et le prénom saisi */}
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2.5 md:mt-7 md:gap-3">
            <p
              key={currentDuo.id}
              className="font-serif text-[clamp(1.2rem,2.1vw,1.75rem)] italic text-[#f3d9b1] transition-opacity duration-500"
            >
              {name ? `Pour ${name} — ${currentDuo.poeme.charAt(0).toLowerCase()}${currentDuo.poeme.slice(1)}` : currentDuo.poeme}
            </p>
            <Link href="/nos-creations" className="link text-xs">
              Parcourir tous les univers →
            </Link>
          </div>
        </div>

        {/* SCÈNE 3D 360° — 6 faces en cylindre, 2 coffrets/créations en relief par face */}
        <div ref={stageRef} className="mt-5 overflow-x-clip sm:mt-7">
          <div
            className="relative h-[calc(var(--h)+28px)] cursor-grab touch-pan-y select-none [--h:clamp(260px,50vw,330px)] [--r:calc(var(--w)*0.91)] [--w:86vw] [perspective:1650px] active:cursor-grabbing sm:[--h:clamp(340px,44vw,420px)] sm:[--w:min(76vw,840px)] lg:[--h:clamp(360px,45svh,445px)] lg:[--w:min(64vw,980px)]"
            role="region"
            tabIndex={0}
            aria-roledescription="carrousel"
            aria-label="Galerie 3D à 360 degrés des univers Moriah Gift, par groupes de deux créations"
            onPointerDown={(e) => {
              if (e.pointerType === "mouse" && e.button !== 0) return;
              gsap.killTweensOf(rot.current);
              drag.current = { x: e.clientX, v: rot.current.v, moved: false };
              blockClickRef.current = false;
              setHold(true);
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d) return;
              const dx = e.clientX - d.x;
              if (Math.abs(dx) > 8 && !d.moved) {
                d.moved = true;
                blockClickRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
              }
              if (d.moved) {
                rot.current.v = d.v + (dx / window.innerWidth) * 145;
                renderRing();
              }
            }}
            onPointerUp={() => {
              const d = drag.current;
              drag.current = null;
              setHold(false);
              if (d?.moved) {
                goTo(indexOf(rot.current.v));
                window.setTimeout(() => {
                  blockClickRef.current = false;
                }, 60);
              }
            }}
            onPointerCancel={() => {
              drag.current = null;
              blockClickRef.current = false;
              setHold(false);
            }}
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => !drag.current && setHold(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") goTo(active + 1);
              if (e.key === "ArrowLeft") goTo(active - 1);
            }}
          >
            <div className="rc-tilt absolute inset-0 [transform-style:preserve-3d]">
              <div
                ref={ringRef}
                className="absolute left-1/2 top-4 h-[var(--h)] w-[var(--w)] -translate-x-1/2 [transform-style:preserve-3d]"
              >
                {duos.map((duo, i) => {
                  const on = i === active;
                  return (
                    <div
                      key={duo.id}
                      role="group"
                      aria-roledescription="diapositive"
                      aria-label={`Duo ${i + 1} sur ${N} : ${duo.cards[0].nom} et ${duo.cards[1].nom}`}
                      aria-hidden={!on}
                      className="absolute inset-0 rounded-[20px] border border-[#f3d9b1]/25 bg-bordeaux-nuit/90 p-2.5 shadow-[0_32px_80px_-20px_rgba(16,2,5,0.75)] [backface-visibility:hidden] sm:p-4"
                      style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))` }}
                    >
                      {/* Grille de DEUX coffrets / créations côte à côte sur chaque face 3D */}
                      <div className="grid h-full grid-cols-2 gap-2.5 sm:gap-4">
                        {duo.cards.map((card, cardIdx) => (
                          <Link
                            key={`${duo.id}-${card.nom}`}
                            href={card.href}
                            tabIndex={on ? 0 : -1}
                            draggable={false}
                            onClick={(e) => {
                              if (blockClickRef.current || !on) {
                                e.preventDefault();
                                if (!on && !blockClickRef.current) goTo(i);
                              }
                            }}
                            className="group relative flex h-full flex-col justify-end overflow-hidden rounded-[13px] bg-bordeaux-nuit"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={`${card.img}-s.webp`}
                              srcSet={`${card.img}-s.webp 560w, ${card.img}.webp 1100w`}
                              sizes="(max-width: 639px) 42vw, (max-width: 1023px) 38vw, 31vw"
                              alt={card.alt}
                              loading={i <= 1 || i === N - 1 ? "eager" : "lazy"}
                              decoding="async"
                              draggable={false}
                              className="absolute inset-0 size-full object-cover transition-transform duration-[1.1s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
                            />

                            {/* Voile sombre doux sur les ailes latérales ; lumière sur le duo de face */}
                            <div
                              aria-hidden
                              className={`pointer-events-none absolute inset-0 bg-[#23050a] transition-opacity duration-700 ${
                                on ? "opacity-0" : "opacity-55"
                              }`}
                            />
                            <div
                              aria-hidden
                              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#2a060d]/92 via-[#2a060d]/45 to-transparent transition-opacity duration-700 ${
                                on ? "opacity-100" : "opacity-40"
                              }`}
                            />

                            {/* Pastille de statut honnête */}
                            <span
                              className={`absolute left-2.5 top-2.5 z-10 rounded-full px-2.5 py-0.5 text-[0.65rem] font-medium sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[0.72rem] ${
                                card.deja
                                  ? "bg-[#f3d9b1] text-[#3b0b13]"
                                  : "bg-bordeaux-nuit/85 text-[#f3d9b1] backdrop-blur-sm"
                              }`}
                            >
                              {card.statut}
                            </span>

                            {/* Légende éditoriale qui s'élève à l'arrivée du duo */}
                            <div className="relative z-10 p-3 text-white sm:p-5 lg:p-6">
                              <span className="block overflow-hidden">
                                <h3
                                  className={`font-serif text-[clamp(1.05rem,2.1vw,1.95rem)] leading-[1.05] text-white transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#f3d9b1] ${
                                    on
                                      ? cardIdx === 0
                                        ? "translate-y-0 opacity-100 delay-[400ms]"
                                        : "translate-y-0 opacity-100 delay-[520ms]"
                                      : "translate-y-[85%] opacity-0"
                                  }`}
                                >
                                  {card.nom}
                                </h3>
                              </span>
                              <span className="mt-1.5 hidden overflow-hidden sm:block">
                                <p
                                  className={`line-clamp-2 max-w-[30ch] text-[0.82rem] leading-snug text-white/80 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:text-[0.9rem] ${
                                    on
                                      ? cardIdx === 0
                                        ? "translate-y-0 opacity-100 delay-[520ms]"
                                        : "translate-y-0 opacity-100 delay-[620ms]"
                                      : "translate-y-[85%] opacity-0"
                                  }`}
                                >
                                  {card.accroche}
                                </p>
                              </span>
                              <span
                                className={`mt-2 inline-block border-b border-[#f3d9b1]/55 pb-0.5 text-[0.72rem] text-[#f3d9b1] transition-opacity duration-500 sm:text-xs ${
                                  on ? "opacity-90 delay-[650ms] group-hover:border-[#f3d9b1]" : "opacity-0"
                                }`}
                              >
                                Découvrir →
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contrôles inspirés du carrousel 360° : <  [progress pills]  >  [pause] */}
          <div className="shell mt-6 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Duo précédent"
              className="grid size-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-[#f3d9b1] hover:text-[#f3d9b1]"
            >
              <Icon d="M15 18l-6-6 6-6" />
            </button>

            <div className="flex items-center gap-2" role="group" aria-label="Choisir un groupe de deux créations">
              {duos.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  data-duo-dot={i}
                  aria-label={`Duo ${i + 1} : ${d.cards[0].nom} et ${d.cards[1].nom}`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => goTo(i)}
                  className={`relative h-1.5 overflow-hidden rounded-full bg-white/25 transition-[width] duration-500 ${
                    i === active ? "w-12" : "w-4 hover:bg-white/45"
                  }`}
                >
                  <span className="rc-fill absolute inset-0 origin-left scale-x-0 rounded-full bg-[#f3d9b1]" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Duo suivant"
              className="grid size-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-[#f3d9b1] hover:text-[#f3d9b1]"
            >
              <Icon d="M9 18l6-6-6-6" />
            </button>

            {!reduced && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Mettre la rotation en pause" : "Relancer la rotation automatique"}
                className="grid size-11 place-items-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-[#f3d9b1] hover:text-[#f3d9b1]"
              >
                <Icon d={playing ? "M10 5v14M15 5v14" : "M8 5l11 7-11 7z"} />
              </button>
            )}
          </div>

          <p className="sr-only" aria-live={autoplay ? "off" : "polite"}>
            {`Duo ${active + 1} sur ${N} : ${currentDuo.cards[0].nom} et ${currentDuo.cards[1].nom}`}
          </p>
        </div>

        {/* Mention discrète en pied de scène */}
        <p className="shell mt-6 text-center text-xs text-[#f3d9b1]/70">
          Chaque coffret est composé sur commande selon vos envies, votre budget et les disponibilités confirmées ensemble.
        </p>
      </div>
    </section>
  );
}
