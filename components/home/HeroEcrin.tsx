"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { GoldDust, type DustControl } from "@/components/home/GoldDust";
import { FRAME, base, diveOrigin, front, gifts, lid, ribbonFloor, boxMouth, untieSequence } from "@/data/scene";
import { recipientFallback, setRecipient, useRecipient } from "@/lib/recipient";

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const rectStyle = (r: { x: number; y: number; w: number; h: number }) => ({
  left: pct(r.x, FRAME.w),
  top: pct(r.y, FRAME.h),
  width: pct(r.w, FRAME.w),
  height: pct(r.h, FRAME.h),
});

/**
 * Hero « L'écrin » — tout se passe dans le velours bordeaux.
 * Le coffret flotte dans la lumière, la poussière d'or monte. On écrit le prénom sur l'étiquette.
 * Au défilement : le vrai ruban (Flow V01, détouré) se dénoue, le couvercle s'envole, la lumière sort
 * du coffret, les attentions montent et se rangent, puis la caméra plonge dans le coffret.
 * Sans JavaScript / mouvement réduit : titre, coffret noué, actions, sans épinglage.
 */
export function HeroEcrin() {
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const dust = useRef<DustControl>({ speed: 1, glow: 0 });
  const name = useRecipient();
  const [loadSeq, setLoadSeq] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Charger la séquence complète dès que la page est au repos
  useEffect(() => {
    const go = () => setLoadSeq(true);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(go, 900);
    return () => clearTimeout(t);
  }, []);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);

      // Lumière qui suit le pointeur (toutes configurations sauf mouvement réduit)
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 1023px)" }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const mobile = ctx.conditions.mobile;
        const lx = gsap.quickTo(el, "--lx", { duration: 1.2, ease: "power3" });
        const ly = gsap.quickTo(el, "--ly", { duration: 1.2, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          lx((e.clientX / window.innerWidth) * 100);
          ly((e.clientY / window.innerHeight) * 100);
        };
        window.addEventListener("pointermove", onMove, { passive: true });

        // Entrée : le titre se lève ligne à ligne, le coffret sort de l'ombre
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(q(".js-word"), { yPercent: 110, duration: 1.5, stagger: 0.08 }, 0.15)
          .from(q(".js-box"), { autoAlpha: 0, y: 60, scale: 0.94, duration: 2, ease: "power3.out" }, 0.3)
          .from(q(".js-halo"), { autoAlpha: 0, scale: 0.6, duration: 2.4, ease: "power2.out" }, 0.2)
          .from(q(".js-ui"), { autoAlpha: 0, y: 20, duration: 1.1, stagger: 0.1 }, 0.9)
          .from(q(".js-tag"), { autoAlpha: 0, rotate: -18, y: -30, duration: 1.6, ease: "elastic.out(1,0.55)" }, 1.1);

        const k = () => {
          const stage = q(".js-stage")[0] as HTMLElement;
          const cam = Number(gsap.getProperty(q(".js-camera")[0], "scale")) || 1;
          return stage.getBoundingClientRect().width / FRAME.w / cam;
        };
        const seqState = { p: 0 };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: mobile ? "+=230%" : "+=280%",
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Si l'on défile pendant l'entrée, on la termine pour ne pas écraser le défilement
              if (self.progress > 0 && intro.isActive()) intro.progress(1);
              setRevealed(self.progress > 0.66 && self.progress < 0.86);
            },
          },
        });

        // 1 — le titre s'efface, la lumière se concentre sur le coffret
        tl.to(q(".js-word"), { yPercent: -125, autoAlpha: 0, stagger: 0.05, duration: 1, ease: "power2.in" }, 0.2)
          .to(q(".js-ui"), { autoAlpha: 0, y: -20, duration: 0.8, stagger: 0.05 }, 0.2)
          .to(q(".js-tag"), { autoAlpha: 0, y: 40, rotate: 14, duration: 0.9, ease: "power2.in" }, 0.5)
          .to(q(".js-halo"), { scale: 1.15, autoAlpha: 1, duration: 2 }, 0.4);

        // 2 — le ruban se dénoue (séquence Flow)
        tl.set(q(".js-poster"), { autoAlpha: 0 }, 1.05);
        tl.to(seqState, { p: 1, duration: 3, onUpdate: () => seq.current?.setProgress(seqState.p) }, 1.1);
        tl.fromTo(q(".js-beat-1"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" }, 1.5).to(q(".js-beat-1"), { autoAlpha: 0, y: -30, duration: 0.7 }, 3.4);

        // Relais : la séquence laisse place aux calques (même géométrie)
        tl.set(q(".js-layers"), { autoAlpha: 1 }, 4.1).set(q(".js-seq"), { autoAlpha: 0 }, 4.12);

        // 3 — le couvercle se soulève, la lumière jaillit, il s'envole
        tl.to(q(".js-lid"), { y: () => -120 * k(), duration: 1.4, ease: "power2.inOut" }, 4.2)
          .fromTo(q(".js-inner"), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 1.6, ease: "power2.out" }, 4.4)
          .to(dust.current, { speed: 4, glow: 1, duration: 1.6, ease: "power2.in" }, 4.4)
          .to(q(".js-lid"), { y: () => -900 * k(), x: () => 520 * k(), rotate: 18, duration: 1.6, ease: "power2.in" }, 5.6)
          .to(q(".js-halo"), { scale: 1.5, duration: 1.6 }, 4.6);
        tl.fromTo(q(".js-beat-2"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" }, 4.6).to(q(".js-beat-2"), { autoAlpha: 0, y: -30, duration: 0.7 }, 6.2);

        // 4 — les attentions montent de la lumière et se rangent
        gifts.forEach((g, i) => {
          const dx = boxMouth.x - (g.x + g.w / 2);
          const dy = boxMouth.y - (g.y + g.h / 2);
          const rimY = 380 - (g.y + g.h / 2);
          tl.fromTo(
            q(`.js-gift-${g.id}`),
            { x: () => dx * k(), y: () => dy * k(), scale: 0.45, autoAlpha: 1 },
            {
              keyframes: [
                { x: () => dx * 0.7 * k(), y: () => rimY * k(), scale: 0.75, duration: 0.7, ease: "power2.out" },
                { x: 0, y: 0, scale: 1, duration: 1, ease: "power2.inOut" },
              ],
            },
            6 + i * 0.28,
          );
        });
        // Sur téléphone, la caméra recule pour que toute la composition tienne à l'écran
        if (mobile) tl.to(q(".js-camera"), { scale: 0.72, duration: 1.4, ease: "power2.inOut" }, 5.8);
        tl.to(dust.current, { speed: 1.2, glow: 0.35, duration: 1.4 }, 7);
        tl.fromTo(q(".js-card-name"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power1.inOut" }, 8.1);
        tl.fromTo(q(".js-final"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out" }, 8.2);
        tl.fromTo(q(".js-label"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06 }, 8.4);
        tl.to({}, { duration: 1 });

        // 5 — plongée dans le coffret : la doublure bordeaux devient la page suivante
        tl.to(q(".js-final, .js-label"), { autoAlpha: 0, duration: 0.5 }, 9.6)
          .to(q(".js-gift"), { autoAlpha: 0, y: () => -260 * k(), stagger: 0.03, duration: 0.8, ease: "power2.in" }, 9.6)
          .to(q(".js-ribbon"), { autoAlpha: 0, duration: 0.6 }, 9.7)
          .to(q(".js-camera"), { scale: mobile ? 9 : 11, duration: 1.6, ease: "power3.in" }, 9.8)
          .to(q(".js-veil"), { autoAlpha: 1, duration: 0.5 }, 10.9);

        return () => window.removeEventListener("pointermove", onMove);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const nameOnCard = name ? `Pour ${name}` : recipientFallback;
  const originX = `${(diveOrigin.x / FRAME.w) * 100}%`;
  const originY = `${(diveOrigin.y / FRAME.h) * 100}%`;

  return (
    <section
      ref={root}
      data-header-dark
      aria-labelledby="titre-accueil"
      className="hero-ecrin on-dark relative h-svh min-h-[560px] overflow-hidden bg-bordeaux-nuit [--lx:50] [--ly:55]"
    >
      {/* Velours : dégradé profond, grain, vignettage */}
      {/* Même jeton que le pied de page (bordeaux nuit), éclairé au centre par un peu de bordeaux */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(115% 90% at 50% 58%, color-mix(in oklab, var(--color-bordeaux) 42%, var(--color-bordeaux-nuit)) 0%, var(--color-bordeaux-nuit) 52%, color-mix(in oklab, var(--color-bordeaux-nuit) 72%, black) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />
      {/* Lumière qui suit le pointeur */}
      <div
        aria-hidden
        className="absolute inset-0 mix-blend-soft-light"
        style={{ background: "radial-gradient(42vmax 42vmax at calc(var(--lx) * 1%) calc(var(--ly) * 1%), rgba(255,226,186,0.55), transparent 70%)" }}
      />

      {/* Titre géant, derrière le coffret */}
      <div className="shell absolute inset-x-0 top-[calc(var(--header-h)+2svh)] lg:pointer-events-none lg:top-[calc(var(--header-h)+4svh)]">
        <h1 id="titre-accueil" className="hero-title font-serif font-medium leading-[0.92] tracking-[-0.02em] text-white lg:text-center">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="js-word inline-block">Chaque attention</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="js-word inline-block italic text-[#f3d9b1]">raconte une histoire.</span>
          </span>
        </h1>
        {/* Téléphone : l'essentiel tient dans le premier écran */}
        <div className="lg:hidden">
          <p className="js-ui hero-promise mt-3 max-w-[22rem] text-[0.98rem] leading-snug text-white/90">Coffrets et cadeaux personnalisés, composés sur demande à Dakar.</p>
          <div className="js-ui mt-4 flex flex-wrap gap-2.5">
            <Link href="/creer-mon-cadeau" className="btn btn-primary">
              Créer mon cadeau
            </Link>
            <Link href="/idees-cadeaux" className="btn btn-ghost">
              Voir les idées
            </Link>
          </div>
        </div>
      </div>

      {/* Scène (cadre 1672 × 941) */}
      <div className="hero-stage absolute bottom-[max(2svh,12px)] left-1/2 w-[178vw] -translate-x-1/2 lg:bottom-[-5svh] lg:w-[min(94vw,150svh)]">
        <div className="js-camera relative" style={{ transformOrigin: `${originX} ${originY}` }}>
          <div className="js-stage relative aspect-[1672/941] w-full">
            {/* Halo derrière le coffret */}
            <div aria-hidden className="js-halo absolute left-[22%] top-[18%] h-[80%] w-[56%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,166,0.38),rgba(212,175,124,0.12)_55%,transparent)] blur-2xl" />
            {/* Ombre portée sous le coffret */}
            <div aria-hidden className="absolute left-[28%] top-[84%] h-[9%] w-[46%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(20,2,6,0.65),transparent)]" />

            <div className="js-box absolute inset-0">
              {/* Calques (après la séquence) : ruban posé, cadeaux, base, lumière, paroi avant, couvercle */}
              <div className="js-layers invisible absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ribbonFloor.src} alt="" className="js-ribbon absolute" style={rectStyle(ribbonFloor)} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={base.src} alt="" className="absolute" style={rectStyle(base)} />
                {gifts.map((g) => (
                  <div key={g.id} className={`js-gift js-gift-${g.id} invisible absolute drop-shadow-[0_0_22px_rgba(255,214,166,0.45)]`} style={rectStyle(g)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.src} alt="" className="size-full" loading="lazy" decoding="async" />
                    {g.id === "carte" && (
                      <span aria-hidden className="on-light absolute inset-0 grid place-items-center">
                        <span className="js-card-name script block max-w-[80%] rotate-[13deg] truncate text-center text-[clamp(0.7rem,1.5vw,2rem)] leading-none text-encre">
                          {nameOnCard}
                        </span>
                      </span>
                    )}
                  </div>
                ))}
                <div aria-hidden className="js-inner invisible absolute left-[33%] top-[30%] h-[42%] w-[34%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,244,220,0.95),rgba(255,214,166,0.55)_45%,transparent)] mix-blend-screen blur-md" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={front.src} alt="" className="absolute" style={rectStyle(front)} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={lid.src} alt="" className="js-lid absolute origin-center" style={rectStyle(lid.closed)} />
              </div>

              {/* Séquence du ruban (et son image d'attente, rendue côté serveur) */}
              <div className="js-seq absolute" style={rectStyle(untieSequence.rect)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${untieSequence.basePath}/desktop/000.webp`}
                  srcSet={`${untieSequence.basePath}/mobile/000.webp 480w, ${untieSequence.basePath}/desktop/000.webp 880w`}
                  sizes="(max-width: 767px) 122vw, 65vw"
                  alt="Un coffret ivoire noué d’un ruban de satin bordeaux, flottant dans la lumière"
                  fetchPriority="high"
                  className="js-poster absolute inset-0 size-full"
                />
                <ImageSequence
                  ref={seq}
                  basePath={untieSequence.basePath}
                  desktopCount={untieSequence.desktopCount}
                  mobileCount={untieSequence.mobileCount}
                  load={loadSeq}
                  fit="contain"
                  label="Le ruban se dénoue"
                  className="absolute inset-0 size-full"
                />
              </div>
            </div>

            {/* Liens sur les cadeaux (actifs quand la composition est visible) */}
            {gifts.map((g) => (
              <Link
                key={`l-${g.id}`}
                href={g.href}
                tabIndex={revealed ? 0 : -1}
                aria-hidden={!revealed}
                className={`group absolute rounded-xl ${revealed ? "" : "pointer-events-none"}`}
                style={rectStyle(g)}
              >
                <span className="sr-only">{g.label}</span>
                <span className="js-label invisible absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap text-[0.8rem] text-white/80 lg:block">
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-champagne group-hover:text-champagne">{g.label}</span>
                </span>
              </Link>
            ))}

            {/* Étiquette (desktop) accrochée au nœud */}
            <div className="js-tag on-light absolute left-[66%] top-[44%] hidden w-[clamp(160px,14vw,240px)] origin-top-left lg:block [--tag-hole:#3b0b13]">
              <svg aria-hidden className="absolute -left-[42%] -top-[40%] h-[60%] w-[48%] overflow-visible text-[#f3d9b1]/70" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 0 C 40 10, 70 50, 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="tag -rotate-6 py-3 pl-10 pr-4">
                <span className="tag-hole" />
                <label htmlFor="destinataire" className="block text-[0.8rem] leading-tight text-brun">
                  Ce cadeau est pour
                </label>
                <input
                  id="destinataire"
                  autoComplete="off"
                  maxLength={24}
                  value={name}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="son prénom"
                  className="script mt-0.5 min-h-11 w-full bg-transparent text-[1.9rem] leading-[1.2] text-encre outline-none placeholder:text-taupe/70"
                />
              </div>
            </div>

            {/* Étiquette (téléphone) : accrochée à droite du nœud, au-dessus du couvercle */}
            <div className="js-tag on-light absolute left-[56%] top-[27%] w-[clamp(136px,35vw,180px)] origin-top-left lg:hidden [--tag-hole:#3b0b13]">
              <div className="tag rotate-[-5deg] py-2 pl-8 pr-3">
                <span className="tag-hole" />
                <label htmlFor="destinataire-m" className="block text-[0.72rem] leading-tight text-brun">
                  Ce cadeau est pour
                </label>
                <input
                  id="destinataire-m"
                  autoComplete="off"
                  maxLength={24}
                  value={name}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="son prénom"
                  className="script min-h-11 w-full bg-transparent text-[1.55rem] leading-[1.15] text-encre outline-none placeholder:text-taupe/70"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Poussière d'or (devant le coffret) */}
      <GoldDust control={dust} className="pointer-events-none absolute inset-0 size-full" />

      {/* Ordinateur : promesse et actions en bas de l'écran */}
      <div className="shell absolute inset-x-0 bottom-[7svh] max-lg:hidden">
        <div className="grid grid-cols-[minmax(0,25rem)_1fr_auto] items-end gap-5">
          <div className="js-ui">
            <p className="text-[1.05rem] leading-relaxed text-white/90">Coffrets et cadeaux personnalisés, composés sur demande à Dakar.</p>
            <p aria-hidden className="mt-4 flex items-center gap-3 text-xs tracking-wide text-[#f3d9b1]/80 motion-reduce:hidden">
              <span className="relative block h-px w-12 overflow-hidden bg-white/20">
                <span className="absolute inset-y-0 left-0 w-1/2 animate-[glisse_1.8s_ease-in-out_infinite] bg-[#f3d9b1]" />
              </span>
              Écrivez son prénom, puis faites défiler pour ouvrir
            </p>
          </div>
          <div className="js-ui col-start-3 flex flex-wrap items-center justify-end gap-3">
            <Link href="/creer-mon-cadeau" className="btn btn-primary">
              Créer mon cadeau
            </Link>
            <Link href="/idees-cadeaux" className="btn btn-ghost">
              Voir les idées
            </Link>
            <Link href="/nos-realisations" className="link ml-2 text-sm">
              Nos réalisations
            </Link>
          </div>
        </div>
      </div>

      {/* Temps forts du texte pendant l'ouverture */}
      <p className="js-beat-1 invisible pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+6svh)] px-6 text-center font-serif text-[clamp(1.55rem,4vw,3.6rem)] italic leading-tight text-[#f3d9b1]">
        D’abord, le ruban qu’on dénoue…
      </p>
      <p className="js-beat-2 invisible pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)+6svh)] px-6 text-center font-serif text-[clamp(1.55rem,4vw,3.6rem)] italic leading-tight text-[#f3d9b1]">
        …puis la lumière.
      </p>
      <div className="js-final invisible absolute inset-x-0 top-[calc(var(--header-h)+3svh)] text-center lg:top-[calc(var(--header-h)+5svh)]">
        <p className="px-6 font-serif text-[clamp(1.4rem,3.4vw,3rem)] leading-tight text-white">Un objet gravé, un parfum, un bijou, un mot.</p>
        <p className="mt-2 text-sm text-white/70">Touchez un objet pour découvrir son univers.</p>
      </div>

      {/* Voile final : la doublure devient la section suivante */}
      <div aria-hidden className="js-veil invisible pointer-events-none absolute inset-0 bg-bordeaux-nuit" />

      <style>{`
        .hero-title { font-size: clamp(2.25rem, 9.6vw, 4.2rem); }
        @media (min-width: 1024px) { .hero-title { font-size: clamp(3.4rem, 8.3vw, 8.75rem); } }
        @media (max-width: 1023px) and (max-height: 700px) {
          .hero-title { font-size: 2rem; }
          .hero-promise { font-size: 0.92rem; margin-top: 0.5rem; }
          .hero-stage { width: 150vw; }
        }
        .hero-ecrin .tag:focus-within { outline: 2px solid #f3d9b1; outline-offset: 4px; }
        @keyframes glisse { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } } @media (prefers-reduced-motion: reduce) { [class*="animate-[glisse"] { animation: none; } }`}</style>
    </section>
  );
}
