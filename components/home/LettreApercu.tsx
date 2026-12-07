"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useRecipient } from "@/lib/recipient";

/**
 * Accueil — une lettre à ouvrir (aperçu d'un cadeau numérique).
 * Le geste, en relief : le cachet de cire se fend, le rabat bascule (deux faces : papier dehors,
 * doublure bordeaux dedans), la lettre pliée sort de la poche puis se déplie vraiment (le pan du bas
 * pivote sur le pli), et le prénom s'écrit à la plume une fois la lettre ouverte.
 * Sur téléphone, l'enveloppe et son bouton arrivent juste sous le titre ; le texte vient après.
 * L'état ouvert est l'état HTML par défaut (sans JavaScript, la lettre se lit) ; en mouvement réduit,
 * la lettre reste ouverte et le bouton bascule sans animation.
 */

const PAPIER = "bg-[#fdfaf4] bg-[radial-gradient(120%_90%_at_20%_10%,#fffdf8_0%,#fbf6ec_55%,#f3ead9_100%)]";

function Feuille({ name, copie }: { name: string; copie?: boolean }) {
  return (
    <div aria-hidden={copie || undefined} className={`on-light absolute inset-x-0 top-0 h-[200%] px-[10%] py-[11%] ${PAPIER}`}>
      <p className="script min-h-[1.1em] text-[10cqw] leading-none text-bordeaux">
        <span className="js-name inline-block pr-[0.2em] [clip-path:inset(-20%_0%_-30%_0%)]">{name ? `${name},` : "Pour toi,"}</span>
      </p>
      <p className="mt-[7%] font-serif text-[4.6cqw] leading-[1.45] text-encre">Il y a des jours qui méritent qu’on s’arrête un instant. Aujourd’hui, c’est le tien.</p>
      <p className="mt-[5%] font-serif text-[4.6cqw] leading-[1.45] text-encre">Ouvre bien grand les yeux : la suite t’attend.</p>
      <p className="script mt-[8%] text-right text-[7cqw] leading-none text-bordeaux">
        <span className="js-sign inline-block pr-[0.2em] [clip-path:inset(-20%_0%_-30%_0%)]">Avec toute mon affection</span>
      </p>
    </div>
  );
}

/** Cachet de cire : bord irrégulier, cuvette imprimée, monogramme en creux. Coupé en deux le long d'une fêlure. */
function Cachet({ moitie }: { moitie: "l" | "r" }) {
  const fissure = "52% 0, 46% 21%, 55% 40%, 47% 61%, 54% 80%, 49% 100%";
  const clip = moitie === "l" ? `polygon(0 0, ${fissure}, 0 100%)` : `polygon(100% 0, ${fissure}, 100% 100%)`;
  return (
    <div className={`js-seal-${moitie} invisible absolute inset-0`} style={{ clipPath: clip }}>
      <svg viewBox="0 0 100 100" className="size-full overflow-visible">
        <path
          d="M50 3 C61 2 66 8 74 9 C83 11 86 19 91 26 C96 34 95 41 97 50 C98 60 93 65 91 73 C88 82 80 86 73 91 C65 96 58 95 50 97 C40 98 35 93 27 91 C18 88 13 80 9 73 C4 65 5 58 3 49 C2 40 8 35 10 27 C13 18 20 13 27 9 C35 4 41 4 50 3 Z"
          fill="url(#cire)"
        />
        <circle cx="50" cy="50" r="31" fill="url(#cuvette)" />
        <circle cx="50" cy="50" r="31" fill="none" stroke="rgb(255 210 200 / 0.28)" strokeWidth="1.4" transform="translate(0.8 1.2)" />
        <circle cx="50" cy="50" r="31" fill="none" stroke="rgb(40 0 8 / 0.45)" strokeWidth="1.4" transform="translate(-0.6 -0.9)" />
        <text x="50" y="62" textAnchor="middle" fontFamily="var(--font-serif)" fontStyle="italic" fontSize="34" fill="rgb(40 0 8 / 0.55)" transform="translate(-0.7 -1)">
          M
        </text>
        <text x="50" y="62" textAnchor="middle" fontFamily="var(--font-serif)" fontStyle="italic" fontSize="34" fill="#e9c08f" opacity="0.9">
          M
        </text>
        <ellipse cx="34" cy="26" rx="12" ry="6" fill="white" opacity="0.18" transform="rotate(-30 34 26)" />
      </svg>
    </div>
  );
}

export function LettreApercu() {
  const name = useRecipient();
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(true);
  // Une fois le JavaScript prêt, sur téléphone, le titre occupe l'espace où la lettre va monter
  const [ready, setReady] = useState(false);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mobile = window.matchMedia("(max-width: 1023px)").matches;

      const t = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.inOut" },
      });
      // 1. Le cachet tremble, se fend et tombe
      t.fromTo(q(".js-seal"), { x: 0 }, { keyframes: { x: [0, -2, 2, -1, 0] }, duration: 0.22, ease: "none" }, 0)
        .fromTo(
          q(".js-seal-l"),
          { x: 0, y: 0, rotation: 0, autoAlpha: 1 },
          {
            x: -20,
            y: 26,
            rotation: -38,
            autoAlpha: 0,
            duration: 0.5,
            ease: "power2.in",
          },
          0.2,
        )
        .fromTo(
          q(".js-seal-r"),
          { x: 0, y: 0, rotation: 0, autoAlpha: 1 },
          {
            x: 20,
            y: 30,
            rotation: 34,
            autoAlpha: 0,
            duration: 0.5,
            ease: "power2.in",
          },
          0.2,
        )
        // 2. Le rabat bascule : son ombre portée s'efface, la doublure apparaît
        .fromTo(q(".js-flap-shadow"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3 }, 0.35)
        .fromTo(q(".js-flap"), { rotationX: 0, zIndex: 40 }, { rotationX: 180, duration: 0.75 }, 0.4)
        .fromTo(q(".js-flap-light"), { autoAlpha: 0 }, { keyframes: { autoAlpha: [0, 0.5, 0] }, duration: 0.75 }, 0.4)
        .set(q(".js-flap"), { zIndex: 15 }, 0.78)
        // 3. La lettre pliée sort de la poche
        .fromTo(q(".js-letter"), { yPercent: 64, zIndex: 20 }, { yPercent: 0, duration: 0.85, ease: "power3.out" }, 1.0)
        .set(q(".js-letter"), { zIndex: 35 }, 1.72)
        // Sur téléphone, la lettre monte devant le titre, qui s'efface
        .fromTo(q(".js-titre"), { autoAlpha: 1 }, { autoAlpha: mobile ? 0.1 : 1, duration: 0.6 }, 1.05)
        // 4. Elle se déplie : le pan du bas pivote sur le pli
        .fromTo(q(".js-fold"), { rotationX: -180 }, { rotationX: 0, duration: 0.8, ease: "power2.inOut" }, 1.72)
        .fromTo(q(".js-fold-shade"), { autoAlpha: 0.55 }, { autoAlpha: 0, duration: 0.8 }, 1.72)
        .fromTo(q(".js-crease"), { autoAlpha: 0.9 }, { autoAlpha: 0.35, duration: 0.6 }, 2.1)
        // 5. Le prénom s'écrit, puis la signature
        .fromTo(
          q(".js-name"),
          { clipPath: "inset(-20% 100% -30% 0%)" },
          {
            clipPath: "inset(-20% 0% -30% 0%)",
            duration: 0.9,
            ease: "power1.inOut",
          },
          2.45,
        )
        .fromTo(
          q(".js-sign"),
          { clipPath: "inset(-20% 100% -30% 0%)" },
          {
            clipPath: "inset(-20% 0% -30% 0%)",
            duration: 0.8,
            ease: "power1.inOut",
          },
          3.2,
        );
      tl.current = t;

      // État de départ : enveloppe fermée (en mouvement réduit aussi ; le bouton bascule alors sans animation)
      t.progress(0);
      setOpen(false);
      setReady(true);

      // Relief : l'enveloppe suit légèrement le pointeur (souris uniquement)
      let off = () => {};
      if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const tilt = q(".js-tilt")[0];
        const rx = gsap.quickTo(tilt, "rotationX", {
          duration: 0.6,
          ease: "power3.out",
        });
        const ry = gsap.quickTo(tilt, "rotationY", {
          duration: 0.6,
          ease: "power3.out",
        });
        const move = (e: PointerEvent) => {
          const r = tilt.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          ry(gsap.utils.clamp(-7, 7, dx * 10));
          rx(gsap.utils.clamp(-6, 6, -dy * 8));
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        off = () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      }
      return () => {
        off();
        t.kill();
      };
    },
    { scope: root },
  );

  const toggle = () => {
    const t = tl.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open) {
      if (reduce) t.progress(0);
      else t.timeScale(2.2).reverse();
    } else if (reduce) t.progress(1);
    else t.timeScale(1).play();
    setOpen(!open);
  };

  const demo = "/cadeaux-numeriques/demo";

  return (
    <section id="acte-lettre" ref={root} data-header-dark aria-labelledby="titre-numerique" className="on-dark relative overflow-hidden bg-bordeaux-nuit pb-16 pt-16 md:py-28 lg:py-32">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_55%_at_70%_55%,color-mix(in_oklab,var(--color-bordeaux)_38%,var(--color-bordeaux-nuit))_0%,var(--color-bordeaux-nuit)_70%)] max-lg:bg-[radial-gradient(90%_45%_at_50%_42%,color-mix(in_oklab,var(--color-bordeaux)_38%,var(--color-bordeaux-nuit))_0%,var(--color-bordeaux-nuit)_75%)]"
      />
      <div className="shell relative mb-10 border-b border-white/15 pb-4 text-[0.72rem] uppercase tracking-[0.2em] text-[#f3d9b1]/90 flex flex-wrap items-center justify-between gap-2">
        <span>Acte V · Le cadeau numérique</span>
        <span className="text-white/60 normal-case tracking-normal text-xs">Touchez le cachet de cire pour ouvrir l’enveloppe</span>
      </div>
      {/* Ordre téléphone : titre, enveloppe + bouton, puis texte. Ordinateur : texte à gauche, enveloppe à droite. */}
      <div
        className={`shell relative grid grid-cols-[minmax(0,1fr)] items-center gap-x-16 gap-y-6 ${ready ? "[grid-template-areas:'e'_'x']" : "[grid-template-areas:'t'_'e'_'x']"} lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:[grid-template-areas:'t_e'_'x_e']`}
      >
        <h2
          id="titre-numerique"
          className={`js-titre t-1 relative max-lg:text-center lg:self-end lg:text-[clamp(2.6rem,3.6vw,3.8rem)] lg:[grid-area:t] ${ready ? "max-lg:z-0 max-lg:self-start max-lg:pt-[2%] max-lg:[grid-area:e]" : "[grid-area:t]"}`}
        >
          Certains cadeaux s’ouvrent avec un lien.
        </h2>

        <div className="[grid-area:x] max-lg:text-center lg:self-start">
          <p className="max-w-[28rem] max-lg:mx-auto">Une lettre, une page d’anniversaire, un album de souvenirs : Moriah Gift prépare des cadeaux numériques à offrir par message ou par QR code.</p>
          <p className="mt-4 text-sm text-white/60">Offre en préparation : formules et modalités à confirmer avant la commercialisation.</p>
          <Link href="/cadeaux-numeriques" className="link mt-5 inline-block text-sm">
            Tout savoir sur les cadeaux numériques
          </Link>
        </div>

        {/* L'enveloppe et ses actions, dans la même zone */}
        <div className="relative z-10 [grid-area:e]">
          {/* Dégradés partagés du cachet */}
          <svg aria-hidden className="absolute size-0">
            <defs>
              <radialGradient id="cire" cx="36%" cy="30%" r="78%">
                <stop offset="0" stopColor="#c23a50" />
                <stop offset="0.45" stopColor="#8e1a2c" />
                <stop offset="1" stopColor="#560c19" />
              </radialGradient>
              <radialGradient id="cuvette" cx="58%" cy="62%" r="70%">
                <stop offset="0" stopColor="#8a1829" />
                <stop offset="1" stopColor="#6a1020" />
              </radialGradient>
            </defs>
          </svg>

          <div className="mx-auto w-[min(80vw,30rem,46svh)] [container-type:inline-size] [perspective:1400px]">
            <div className="js-tilt relative aspect-[4/5] w-full [transform-style:preserve-3d]">
              {/* Ombre au sol */}
              <div aria-hidden className="absolute inset-x-[6%] bottom-[-5%] h-[10%] rounded-[50%] bg-black/45 blur-xl" />
              {/* Dos de l'enveloppe : l'intérieur, plus sombre vers le haut */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 z-10 h-[52%] rounded-[4px] bg-[linear-gradient(180deg,#cdbfa8_0%,#e2d6c2_35%,#ebe1d0_100%)] shadow-[inset_0_10px_18px_-8px_rgb(60_30_20/0.35)]"
              />

              {/* Rabat à deux faces : papier dehors, doublure bordeaux dedans */}
              <div aria-hidden className="js-flap absolute inset-x-0 top-[48%] z-[15] h-[30%] origin-top [transform-style:preserve-3d]" style={{ transform: "rotateX(180deg)" }}>
                <svg className="absolute inset-0 size-full overflow-visible [backface-visibility:hidden]" viewBox="0 0 100 60" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="rabat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#f3ebdf" />
                      <stop offset="1" stopColor="#e4d8c5" />
                    </linearGradient>
                  </defs>
                  <path d="M0 0 H100 L54 56 Q50 60 46 56 Z" fill="url(#rabat)" stroke="rgb(120 90 70 / 0.22)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <svg className="absolute inset-0 size-full overflow-visible [backface-visibility:hidden] [transform:rotateX(180deg)]" viewBox="0 0 100 60" preserveAspectRatio="none">
                  <defs>
                    <pattern id="doublure" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="6" height="6" fill="#9a2337" />
                      <path d="M0 3 H6" stroke="#e2bf8a" strokeOpacity="0.45" strokeWidth="0.7" />
                    </pattern>
                  </defs>
                  <path d="M0 60 H100 L54 4 Q50 0 46 4 Z" fill="#efe6d8" />
                  <path d="M4 58.5 H96 L53 9 Q50 6 47 9 Z" fill="url(#doublure)" />
                  <path d="M0 60 H100" stroke="rgb(60 20 20 / 0.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </svg>
                {/* Reflet qui passe pendant la bascule */}
                <div className="js-flap-light invisible absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.6),transparent)] [clip-path:polygon(0_0,100%_0,54%_93%,46%_93%)] [backface-visibility:hidden]" />
              </div>

              {/* La lettre : moitié haute + pan du bas qui pivote sur le pli */}
              <div className="js-letter absolute inset-x-[7%] top-[1%] z-[35] h-[80%] [transform-style:preserve-3d]">
                <div className="absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-t-[2px] shadow-[0_14px_30px_-16px_rgb(0_0_0/0.55)]">
                  <Feuille name={name} />
                </div>
                <div className="js-fold absolute inset-x-0 top-1/2 h-1/2 origin-top [transform-style:preserve-3d]">
                  <div className="absolute inset-0 overflow-hidden rounded-b-[2px] shadow-[0_22px_40px_-18px_rgb(0_0_0/0.6)] [backface-visibility:hidden]">
                    <div className="absolute inset-x-0 top-[-100%] h-full">
                      <Feuille name={name} copie />
                    </div>
                    <div aria-hidden className="js-crease absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-black/[0.12] to-transparent opacity-35" />
                    <div aria-hidden className="js-fold-shade invisible absolute inset-0 bg-[linear-gradient(180deg,rgb(80_50_30/0.5),rgb(80_50_30/0.1))]" />
                  </div>
                  {/* Dos du pan (visible quand la lettre est pliée) */}
                  <div
                    aria-hidden
                    className={`absolute inset-0 rounded-t-[2px] [backface-visibility:hidden] [transform:rotateX(180deg)] ${PAPIER} shadow-[inset_0_-12px_16px_-10px_rgb(80_50_30/0.25)]`}
                  />
                </div>
              </div>

              {/* Poche avant */}
              <svg aria-hidden className="absolute inset-x-0 bottom-0 z-30 h-[52%] w-full drop-shadow-[0_-3px_6px_rgb(0_0_0/0.12)]" viewBox="0 0 100 65" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="poche" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#f8f2e8" />
                    <stop offset="1" stopColor="#efe5d4" />
                  </linearGradient>
                </defs>
                <path d="M0 0 L50 36 L100 0 V65 H0 Z" fill="url(#poche)" />
                <path d="M0 0 L50 36 L100 0" stroke="rgb(255 255 255 / 0.7)" strokeWidth="0.6" fill="none" vectorEffect="non-scaling-stroke" />
                <path d="M0 65 L44 30 M100 65 L56 30" stroke="rgb(120 90 70 / 0.18)" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke" />
              </svg>
              {/* Ombre du rabat fermé sur la poche */}
              <div
                aria-hidden
                className="js-flap-shadow invisible absolute inset-x-0 top-[48%] z-[31] h-[33%] bg-[linear-gradient(180deg,rgb(60_30_20/0.22),transparent_70%)] [clip-path:polygon(0_0,100%_0,56%_100%,44%_100%)] blur-[3px]"
              />

              {/* Toute l'enveloppe ouvre la lettre quand elle est fermée */}
              {!open && <button type="button" tabIndex={-1} aria-hidden onClick={toggle} className="absolute inset-0 z-[60] cursor-pointer" />}

              {/* Cachet de cire */}
              <div aria-hidden className="js-seal absolute left-1/2 top-[73%] z-50 aspect-square w-[19%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_5px_6px_rgb(0_0_0/0.4)]">
                {!open && <span className="seal-pulse absolute inset-[-14%] rounded-full" />}
                <Cachet moitie="l" />
                <Cachet moitie="r" />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={toggle} aria-expanded={open} className="btn btn-primary min-w-[12rem]">
              {open ? "Refermer la lettre" : "Ouvrir la lettre"}
            </button>
            <Link href={demo} className="btn btn-ghost">
              Découvrir la démo complète
            </Link>
          </div>
          <p className="mt-3 text-center text-xs text-white/55">Aperçu : dans un vrai cadeau, c’est vous qui écrivez le message.</p>
        </div>
      </div>
      <style>{`
        .seal-pulse { box-shadow: 0 0 0 0 rgb(212 175 124 / 0.5); animation: sealPulse 2.4s ease-out infinite; }
        @keyframes sealPulse { 0% { box-shadow: 0 0 0 0 rgb(212 175 124 / 0.45); } 70%, 100% { box-shadow: 0 0 0 14px rgb(212 175 124 / 0); } }
        @media (prefers-reduced-motion: reduce) { .seal-pulse { animation: none; } }
      `}</style>
    </section>
  );
}
