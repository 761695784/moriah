"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { GoldDust, type DustControl } from "@/components/home/GoldDust";
import { FRAME, base, boxMouth, front, gifts, lid, ribbonFloor, untieSequence } from "@/data/scene";
import { recipientFallback, setRecipient, useRecipient } from "@/lib/recipient";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const rectStyle = (r: { x: number; y: number; w: number; h: number }) => ({
  left: pct(r.x, FRAME.w),
  top: pct(r.y, FRAME.h),
  width: pct(r.w, FRAME.w),
  height: pct(r.h, FRAME.h),
});

const suggestions = ["Aïcha", "Maman", "Paul"];

/**
 * ACTE I — « Le Geste et l’Écrin »
 * Ouverture cinématographique sur le geste réel des mains qui nouent le ruban (vidéo d'ambiance + poster),
 * typographie éditoriale Bodoni Moda et étiquette interactive au prénom du destinataire.
 * Au défilement, le rideau d'ambiance s'efface au profit de l'écrin en apesanteur :
 * le ruban se dénoue (80 images), le couvercle se lève, et les 6 attentions émergent
 * avec le prénom calligraphié sur la carte.
 * Repli sans JS / mouvement réduit : composition éditoriale complète, sans épinglage.
 */
export function HeroMaison() {
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const dust = useRef<DustControl>({ speed: 0.7, glow: 0 });
  const name = useRecipient();
  const reduced = useReducedMotion();
  const [loadSeq, setLoadSeq] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  // Précharge la séquence du ruban dès que le navigateur est disponible
  useEffect(() => {
    const go = () => setLoadSeq(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(go, 700);
    return () => clearTimeout(t);
  }, []);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add({ motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 1023px)" }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const mobile = ctx.conditions.mobile;

        // Halo subtil suivant le pointeur sur ordinateur
        let removeMove = () => {};
        if (!mobile) {
          const lx = gsap.quickTo(el, "--lx", { duration: 1.1, ease: "power3" });
          const ly = gsap.quickTo(el, "--ly", { duration: 1.1, ease: "power3" });
          const onMove = (e: PointerEvent) => {
            lx((e.clientX / window.innerWidth) * 100);
            ly((e.clientY / window.innerHeight) * 100);
          };
          window.addEventListener("pointermove", onMove, { passive: true });
          removeMove = () => window.removeEventListener("pointermove", onMove);
        }

        // Chorégraphie d'ouverture au chargement (rapide, précise, lisible d'emblée)
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(q(".js-kicker"), { y: 18, autoAlpha: 0, duration: 0.9 }, 0.05)
          .from(q(".js-line"), { yPercent: 105, duration: 1.25, stagger: 0.09 }, 0.12)
          .from(q(".js-sub"), { y: 20, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.45)
          .from(q(".js-tag-card"), { y: 28, autoAlpha: 0, rotate: -3, duration: 1.2 }, 0.35);

        const k = () => {
          const stage = q(".js-stage")[0] as HTMLElement | undefined;
          if (!stage) return 1;
          const cam = Number(gsap.getProperty(q(".js-camera")[0], "scale")) || 1;
          return stage.getBoundingClientRect().width / FRAME.w / cam;
        };

        const seqState = { p: 0 };

        // État initial de la scène d'ouverture cachée sous le premier écran cinématographique
        gsap.set(q(".js-unbox-stage"), { autoAlpha: 0, y: 40, scale: 0.94 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: mobile ? "+=175%" : "+=215%",
            pin: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (self.progress > 0.01 && intro.isActive()) intro.progress(1);
              setRevealed(self.progress > 0.68 && self.progress < 0.97);
              const nextPhase: 0 | 1 | 2 = self.progress < 0.2 ? 0 : self.progress < 0.66 ? 1 : 2;
              setPhase((prev) => (prev === nextPhase ? prev : nextPhase));
            },
          },
        });

        // Phase 1 (0 → 1.4) : Le rideau cinématographique s'efface, l'écrin entre en lumière
        tl.to(q(".js-hero-ui"), { autoAlpha: 0, y: -32, duration: 1.1, ease: "power2.in" }, 0.15)
          .to(q(".js-cinema-bg"), { autoAlpha: 0.08, scale: 1.07, duration: 1.4, ease: "power2.inOut" }, 0.1)
          .to(q(".js-unbox-stage"), { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: "power2.out" }, 0.45)
          .fromTo(q(".js-halo"), { autoAlpha: 0, scale: 0.65 }, { autoAlpha: 1, scale: 1.15, duration: 1.4 }, 0.5);

        // Phase 2 (1.4 → 4.2) : Le vrai ruban se dénoue (séquence 80 frames)
        tl.set(q(".js-poster"), { autoAlpha: 0 }, 1.38)
          .to(seqState, { p: 1, duration: 2.7, onUpdate: () => seq.current?.setProgress(seqState.p) }, 1.4)
          .fromTo(q(".js-beat-1"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, 1.5)
          .to(q(".js-beat-1"), { autoAlpha: 0, y: -24, duration: 0.6 }, 3.45);

        // Relais calques découpés
        tl.set(q(".js-layers"), { autoAlpha: 1 }, 4.08).set(q(".js-seq"), { autoAlpha: 0 }, 4.1);

        // Phase 3 (4.15 → 6.0) : Le couvercle se lève, la lumière jaillit
        tl.to(q(".js-lid"), { y: () => -120 * k(), duration: 1.05, ease: "power2.inOut" }, 4.15)
          .fromTo(q(".js-inner"), { autoAlpha: 0, scale: 0.45 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: "power2.out" }, 4.25)
          .to(dust.current, { speed: 3.6, glow: 1, duration: 1.2, ease: "power2.in" }, 4.25)
          .to(q(".js-lid"), { y: () => -860 * k(), x: () => 500 * k(), rotate: 18, duration: 1.35, ease: "power2.in" }, 5.2)
          .to(q(".js-halo"), { scale: 1.45, duration: 1.3 }, 4.4)
          .fromTo(q(".js-beat-2"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.65, ease: "power2.out" }, 4.45)
          .to(q(".js-beat-2"), { autoAlpha: 0, y: -24, duration: 0.55 }, 5.85);

        // Phase 4 (5.7 → 8.8) : Les 6 attentions émergent, la carte écrit le prénom
        gifts.forEach((g, i) => {
          const dx = boxMouth.x - (g.x + g.w / 2);
          const dy = boxMouth.y - (g.y + g.h / 2);
          const rimY = 380 - (g.y + g.h / 2);
          tl.fromTo(
            q(`.js-gift-${g.id}`),
            { x: () => dx * k(), y: () => dy * k(), scale: 0.45, autoAlpha: 1 },
            {
              keyframes: [
                { x: () => dx * 0.68 * k(), y: () => rimY * k(), scale: 0.78, duration: 0.65, ease: "power2.out" },
                { x: 0, y: 0, scale: 1, duration: 0.95, ease: "power2.inOut" },
              ],
            },
            5.75 + i * 0.22,
          );
        });

        if (mobile) {
          tl.to(q(".js-camera"), { scale: 0.78, duration: 1.2, ease: "power2.inOut" }, 5.7);
        }

        tl.to(dust.current, { speed: 1.0, glow: 0.3, duration: 1.2 }, 6.6)
          .fromTo(q(".js-card-name"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.85, ease: "power1.inOut" }, 7.5)
          .fromTo(q(".js-final-head"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" }, 7.55)
          .fromTo(q(".js-label"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.05 }, 7.75)
          .to({}, { duration: 1.4 });

        return () => removeMove();
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const nameOnCard = name ? `Pour ${name}` : recipientFallback;

  return (
    <section
      id="acte-ouverture"
      ref={root}
      data-header-dark
      aria-labelledby="titre-accueil"
      className="hero-maison on-dark relative min-h-[620px] h-svh overflow-hidden bg-bordeaux-nuit [--lx:52] [--ly:48]"
    >
      {/* 1. Fond cinématographique plein cadre : les mains qui nouent le ruban */}
      <div className="js-cinema-bg pointer-events-none absolute inset-0">
        {!reduced ? (
          <video
            src="/assets/videos/preparation.mp4"
            poster="/assets/vie/preparation.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="size-full object-cover object-center opacity-55"
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src="/assets/vie/preparation.webp"
            alt=""
            className="size-full object-cover object-center opacity-45"
          />
        )}
        {/* Voile velours bordeaux-nuit asymétrique pour un contraste irréprochable */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(42,7,14,0.92) 0%, rgba(59,11,19,0.78) 46%, rgba(59,11,19,0.48) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(35,6,11,0.72) 0%, transparent 24%, transparent 66%, rgba(42,7,14,0.96) 100%)",
          }}
        />
      </div>

      {/* Lumière chaude qui suit le pointeur */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(40vmax 40vmax at calc(var(--lx) * 1%) calc(var(--ly) * 1%), rgba(243,217,177,0.42), transparent 70%)",
        }}
      />

      {/* Poussière d'or subtile */}
      <GoldDust control={dust} className="pointer-events-none absolute inset-0 size-full opacity-75" />

      {/* 2. PREMIER ÉCRAN ÉDITORIAL : Typographie monumentale + Étiquette interactive */}
      <div className="js-hero-ui shell relative z-20 flex h-full flex-col justify-between pb-6 pt-[calc(var(--header-h)+1.4rem)] sm:pb-10 lg:pb-12 lg:pt-[calc(var(--header-h)+3.2rem)]">
        {/* Bandeau d'ouverture */}
        <div className="js-kicker flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-[#f3d9b1]/90">
          <span>Maison d’attentions sur mesure · Dakar</span>
          <span className="hidden sm:inline text-white/65">Objets gravés · Coffrets · Cadeaux numériques</span>
        </div>

        {/* Cœur de la composition : Titre asymétrique à gauche, Étiquette vivante à droite */}
        <div className="my-auto grid items-center gap-6 py-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12">
          <div>
            <h1
              id="titre-accueil"
              className="hero-headline font-serif font-medium leading-[0.94] tracking-[-0.02em] text-white"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="js-line inline-block">Chaque attention</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span className="js-line inline-block">
                  raconte <em className="italic text-[#f3d9b1]">une histoire.</em>
                </span>
              </span>
            </h1>

            <p className="js-sub mt-4 max-w-[33rem] text-[0.98rem] leading-relaxed text-white/85 sm:mt-6 sm:text-[1.12rem]">
              Moriah Gift compose des cadeaux sur commande autour d’une seule personne : un objet gravé à son prénom, un coffret choisi pour ses goûts, ou une lettre numérique à ouvrir depuis un lien.
            </p>

            <div className="js-sub mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
              <Link href="/creer-mon-cadeau" className="btn btn-primary">
                Créer mon cadeau
              </Link>
              <Link href="/idees-cadeaux" className="btn btn-ghost">
                Explorer les idées
              </Link>
              <Link href="/nos-realisations" className="link ml-1 hidden text-sm sm:inline-block">
                Voir nos vraies réalisations
              </Link>
            </div>
          </div>

          {/* Signature interactive : L'Étiquette cadeau posée sur la scène */}
          <div className="js-tag-card lg:justify-self-end">
            <div className="relative max-w-[23rem] rounded-[4px] border border-[#f3d9b1]/25 bg-bordeaux-nuit/70 p-4 backdrop-blur-md sm:p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#f3d9b1]">
                Commencez par le geste essentiel
              </p>

              <div className="on-light mt-3">
                <div className="tag py-3 pl-10 pr-4 [--tag-hole:#3b0b13]">
                  <span className="tag-hole" />
                  <label htmlFor="destinataire-hero" className="block text-[0.76rem] leading-tight text-brun">
                    Ce cadeau est pour
                  </label>
                  <input
                    id="destinataire-hero"
                    autoComplete="off"
                    maxLength={24}
                    value={name}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="écrivez son prénom…"
                    className="script mt-0.5 min-h-11 w-full bg-transparent text-[1.95rem] leading-[1.15] text-encre outline-none placeholder:text-taupe/70 sm:text-[2.2rem]"
                  />
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-white/60">Ou essayez :</span>
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRecipient(s)}
                    className={`rounded-full px-2.5 py-1 transition-colors ${
                      name === s
                        ? "bg-[#f3d9b1] text-[#3b0b13] font-medium"
                        : "border border-white/20 text-white/80 hover:border-[#f3d9b1] hover:text-[#f3d9b1]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
                {name && (
                  <button
                    type="button"
                    onClick={() => setRecipient("")}
                    className="ml-auto text-white/55 underline decoration-white/30 underline-offset-2 hover:text-white"
                  >
                    Effacer
                  </button>
                )}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-white/65">
                {name
                  ? `Le prénom « ${name} » vous suit maintenant dans tout le site : sur la carte, la gravure 3D et la lettre.`
                  : "Écrivez un prénom : il apparaîtra sur la carte du coffret, gravé en 3D et dans la lettre à ouvrir."}
              </p>
            </div>
          </div>
        </div>

        {/* Pied du Hero : invite de défilement + mention honnête */}
        <div className="js-sub flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-3.5 text-xs text-white/65">
          <p className="flex items-center gap-3 text-[#f3d9b1]/90 motion-reduce:hidden">
            <span className="relative block h-px w-12 overflow-hidden bg-white/20">
              <span className="absolute inset-y-0 left-0 w-1/2 animate-[glisse_1.8s_ease-in-out_infinite] bg-[#f3d9b1]" />
            </span>
            <span>Faites défiler pour dénouer le ruban et ouvrir l’écrin</span>
          </p>
          <span className="text-[0.7rem] text-white/50">Scène de préparation illustrée, personne fictive</span>
        </div>
      </div>

      {/* 3. DEUXIÈME TEMPS AU DÉFILEMENT : Ouverture chorégraphiée de l'écrin Moriah Gift */}
      <div
        aria-hidden={phase === 0}
        className="js-unbox-stage pointer-events-none absolute inset-0 z-10 flex flex-col justify-between"
      >
        {/* Textes narratifs en haut */}
        <div className="relative pt-[calc(var(--header-h)+4svh)] text-center">
          <p className="js-beat-1 invisible absolute inset-x-0 px-6 font-serif text-[clamp(1.6rem,4vw,3.5rem)] italic leading-tight text-[#f3d9b1]">
            D’abord, le ruban qu’on dénoue…
          </p>
          <p className="js-beat-2 invisible absolute inset-x-0 px-6 font-serif text-[clamp(1.6rem,4vw,3.5rem)] italic leading-tight text-[#f3d9b1]">
            …puis ce qui raconte la personne.
          </p>
          <div className="js-final-head invisible px-6">
            <p className="font-serif text-[clamp(1.5rem,3.4vw,3.1rem)] leading-tight text-white">
              {name ? `Pour ${name}, chaque détail compte.` : "Un objet gravé, un parfum, un bijou, un mot."}
            </p>
            <p className="mt-1.5 text-sm text-[#f3d9b1]/85">
              Cliquez sur un objet pour explorer son univers — ou poursuivez vers l’atelier 3D.
            </p>
          </div>
        </div>

        {/* Scène de l'écrin (cadre 1672 × 941) — centrée mathématiquement à 50 % sur mobile comme sur desktop */}
        <div className="relative left-1/2 mb-[max(3svh,20px)] w-[132vw] -translate-x-1/2 sm:w-[114vw] lg:mb-[-3svh] lg:w-[min(92vw,144svh)]">
          <div className="js-camera relative origin-center">
            <div className="js-stage relative aspect-[1672/941] w-full">
              <div
                aria-hidden
                className="js-halo invisible absolute left-[22%] top-[16%] h-[82%] w-[56%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,166,0.42),rgba(212,175,124,0.14)_55%,transparent)] blur-2xl"
              />
              <div
                aria-hidden
                className="absolute left-[28%] top-[84%] h-[9%] w-[46%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(15,2,5,0.7),transparent)]"
              />

              {/* Calques après dénouement */}
              <div className="js-layers invisible absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ribbonFloor.src} alt="" className="absolute" style={rectStyle(ribbonFloor)} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={base.src} alt="" className="absolute" style={rectStyle(base)} />
                {gifts.map((g) => (
                  <div
                    key={g.id}
                    className={`js-gift js-gift-${g.id} invisible absolute drop-shadow-[0_0_24px_rgba(255,214,166,0.45)]`}
                    style={rectStyle(g)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.src} alt="" className="size-full" loading="lazy" decoding="async" />
                    {g.id === "carte" && (
                      <span aria-hidden className="on-light absolute inset-0 grid place-items-center">
                        <span className="js-card-name script block max-w-[80%] rotate-[13deg] truncate text-center text-[clamp(0.75rem,1.55vw,2rem)] leading-none text-encre">
                          {nameOnCard}
                        </span>
                      </span>
                    )}
                  </div>
                ))}
                <div
                  aria-hidden
                  className="js-inner invisible absolute left-[33%] top-[30%] h-[42%] w-[34%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,244,220,0.95),rgba(255,214,166,0.55)_45%,transparent)] mix-blend-screen blur-md"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={front.src} alt="" className="absolute" style={rectStyle(front)} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={lid.src} alt="" className="js-lid absolute origin-center" style={rectStyle(lid.closed)} />
              </div>

              {/* Séquence 80 images du ruban qui se dénoue */}
              <div className="js-seq absolute" style={rectStyle(untieSequence.rect)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${untieSequence.basePath}/desktop/000.webp`}
                  srcSet={`${untieSequence.basePath}/mobile/000.webp 480w, ${untieSequence.basePath}/desktop/000.webp 880w`}
                  sizes="(max-width: 767px) 120vw, 65vw"
                  alt="Coffret ivoire noué d’un ruban de satin bordeaux"
                  className="js-poster absolute inset-0 size-full"
                />
                <ImageSequence
                  ref={seq}
                  basePath={untieSequence.basePath}
                  desktopCount={untieSequence.desktopCount}
                  mobileCount={untieSequence.mobileCount}
                  load={loadSeq}
                  fit="contain"
                  label="Le ruban se dénoue autour du coffret"
                  className="absolute inset-0 size-full"
                />
              </div>

              {/* Liens cliquables sur les 6 objets une fois révélés */}
              {gifts.map((g) => (
                <Link
                  key={`link-${g.id}`}
                  href={g.href}
                  tabIndex={revealed ? 0 : -1}
                  aria-hidden={!revealed}
                  className={`group absolute rounded-xl ${revealed ? "pointer-events-auto" : "pointer-events-none"}`}
                  style={rectStyle(g)}
                >
                  <span className="sr-only">{g.label}</span>
                  <span className="js-label invisible absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap text-[0.8rem] text-white/85 lg:block">
                    <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#f3d9b1] group-hover:text-[#f3d9b1]">
                      {g.label}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Transition douce vers le blanc de l'atelier en bas de scène */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-[#f3d9b1]/35 to-transparent"
      />

      <style>{`
        .hero-headline { font-size: clamp(2.15rem, 8.2vw, 3.6rem); }
        @media (min-width: 640px) { .hero-headline { font-size: clamp(3rem, 6.6vw, 4.8rem); } }
        @media (min-width: 1024px) { .hero-headline { font-size: clamp(3.6rem, 6vw, 6.2rem); } }
        .hero-maison .tag:focus-within { outline: 2px solid #f3d9b1; outline-offset: 4px; }
        @keyframes glisse { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } }
        @media (prefers-reduced-motion: reduce) { [class*="animate-[glisse"] { animation: none; } }
      `}</style>
    </section>
  );
}
