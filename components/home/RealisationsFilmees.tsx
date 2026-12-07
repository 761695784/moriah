"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { VideoClip } from "@/components/media/VideoClip";
import { realisations, type Clip } from "@/data/realisations";

/** Clip principal : joue en silence quand il est à l'écran ; le visiteur active le son s'il le souhaite. */
function ClipVivant({ clip }: { clip: Clip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => undefined);
        } else v.pause();
      },
      { threshold: 0.45 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    document.querySelectorAll<HTMLVideoElement>("video[data-clip]").forEach((o) => o !== v && o.pause());
    v.muted = !muted;
    setMuted(!muted);
    v.play().catch(() => undefined);
  };

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-[10px] bg-encre shadow-[0_40px_80px_-30px_rgb(59_11_19/0.55)]">
      <video ref={ref} data-clip src={clip.src} poster={clip.poster} muted={muted} loop playsInline preload="none" aria-label={clip.titre} className="size-full object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-encre/70 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-blanc md:gap-3 md:p-4">
        <span>
          <span className="block font-serif text-base leading-tight md:text-xl">{clip.titre}</span>
          <span className="text-[0.7rem] text-blanc/75 md:text-xs">Vidéo réelle · {clip.duree}</span>
        </span>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={!muted}
          className="grid size-9 shrink-0 place-items-center rounded-full md:size-11 bg-blanc/90 text-bordeaux transition-transform hover:scale-105"
        >
          <span className="sr-only">{muted ? "Activer le son" : "Couper le son"}</span>
          <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
            {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" />}
          </svg>
        </button>
      </div>
    </div>
  );
}

/**
 * Les deux premières commandes, filmées par la fondatrice : trois vidéos par commande,
 * empilées comme des téléphones puis déployées en éventail au défilement.
 */
export function RealisationsFilmees() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 767px)" }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const q = gsap.utils.selector(root.current!);
        q(".js-fan").forEach((fan) => {
          const [left, right, center] = fan.querySelectorAll<HTMLElement>(".js-phone");
          const toCenter = (c: HTMLElement) => fan.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2);
          const tl = gsap.timeline({ scrollTrigger: { trigger: fan, start: "top 85%", end: "center 55%", scrub: 0.8, invalidateOnRefresh: true } });
          tl.from(left, { x: () => toCenter(left), y: 30, rotation: -2, ease: "power2.out" }, 0)
            .from(right, { x: () => toCenter(right), y: 30, rotation: 2, ease: "power2.out" }, 0)
            .from(center, { scale: 0.92, ease: "power2.out" }, 0);
        });
        q(".js-story-text").forEach((t) => {
          gsap.from(t.children, { y: 40, autoAlpha: 0, stagger: 0.08, duration: 1.1, scrollTrigger: { trigger: t, start: "top 80%" } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="titre-realisations" className="relative overflow-hidden bg-blanc py-24 md:py-36">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <h2 id="titre-realisations" className="t-1">
            Deux clientes, deux histoires, <span className="italic text-encre">filmées en vrai.</span>
          </h2>
          <p>Moriah Gift débute. Voici ses premières réalisations, telles que la fondatrice les a filmées : sans retouche ni mise en scène.</p>
        </div>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-40">
          {realisations.map((r, i) => {
            const [principal, a, b] = r.clips;
            return (
              <article key={r.slug} className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16">
                <div className={`js-story-text ${i % 2 ? "lg:order-2" : ""}`}>
                  <h3 className="t-2">{r.titre}</h3>
                  <p className="mt-4">{r.resume}</p>
                  <p className="mt-4 text-sm text-taupe">{r.details.join(" · ")}</p>
                  <Link href={`/nos-realisations#${r.slug}`} className="link mt-6 inline-block text-sm">
                    Toutes les vidéos de cette commande
                  </Link>
                </div>
                {/* Téléphone : les vraies vidéos en grand, à faire glisser */}
                <div className="md:hidden">
                  <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 no-scrollbar">
                    <li className="w-[68vw] max-w-[18rem] shrink-0 snap-center">
                      <ClipVivant clip={principal} />
                    </li>
                    {[a, b].map((c) => (
                      <li key={c.src} className="w-[68vw] max-w-[18rem] shrink-0 snap-center">
                        <VideoClip fondu src={c.src} poster={c.poster} title={c.titre} duree={c.duree} className="rounded-[10px]" />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-taupe">Faites glisser pour voir les {r.clips.length} vidéos.</p>
                </div>
                <div className="js-fan relative mx-auto hidden md:block aspect-[100/84] w-full max-w-[50rem] md:aspect-[100/74]">
                  <div className="js-phone absolute left-0 top-[9%] z-0 w-[33%] md:w-[30%]" style={{ transform: "rotate(-7deg)" }}>
                    <VideoClip fondu src={a.src} poster={a.poster} title={a.titre} duree={a.duree} className="rounded-[10px] shadow-[0_30px_60px_-30px_rgb(59_11_19/0.45)]" />
                  </div>
                  <div className="js-phone absolute right-0 top-[9%] z-0 w-[33%] md:w-[30%]" style={{ transform: "rotate(7deg)" }}>
                    <VideoClip fondu src={b.src} poster={b.poster} title={b.titre} duree={b.duree} className="rounded-[10px] shadow-[0_30px_60px_-30px_rgb(59_11_19/0.45)]" />
                  </div>
                  <div className="js-phone absolute left-[30%] top-0 z-10 w-[40%] md:left-[31.5%] md:w-[37%]">
                    <ClipVivant clip={principal} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
