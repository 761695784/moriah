"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { VideoClip } from "@/components/media/VideoClip";
import { MariageDabaGate } from "@/components/realisations/MariageDabaGate";
import { MariageDabaShowcase } from "@/components/realisations/MariageDabaShowcase";
import { realisations, type Clip } from "@/data/realisations";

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
        } else {
          v.pause();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    document.querySelectorAll<HTMLVideoElement>("video[data-clip]").forEach((o) => {
      if (o !== v) o.pause();
    });
    v.muted = !muted;
    setMuted(!muted);
    v.play().catch(() => undefined);
  };

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-[10px] bg-encre shadow-[0_38px_72px_-28px_rgb(59_11_19/0.52)]">
      <video
        ref={ref}
        data-clip
        src={clip.src}
        poster={clip.poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        aria-label={clip.titre}
        className="size-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-encre/80 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 text-blanc md:p-4">
        <span>
          <span className="block font-serif text-base leading-tight md:text-xl">{clip.titre}</span>
          <span className="text-[0.7rem] text-blanc/80 md:text-xs">Vidéo réelle · {clip.duree}</span>
        </span>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={!muted}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-blanc/95 text-bordeaux transition-transform hover:scale-105 md:size-11"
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
 * ACTE IV — « Filmées en vrai » (fond blanc galerie).
 * Met en scène les deux premières commandes authentiques de Moriah Gift, strictement séparées
 * des visuels générés : manifeste éditorial + triptyque vidéo qui se déploie en éventail au scroll.
 */
export function RealisationsShowcase() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        q(".js-fan").forEach((fan) => {
          const [left, right, center] = fan.querySelectorAll<HTMLElement>(".js-phone");
          if (!left || !right || !center) return;
          const toCenter = (c: HTMLElement) => fan.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2);
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: fan,
              start: "top 86%",
              end: "center 52%",
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });
          tl.from(left, { x: () => toCenter(left), y: 26, rotation: -1.5, ease: "power2.out" }, 0)
            .from(right, { x: () => toCenter(right), y: 26, rotation: 1.5, ease: "power2.out" }, 0)
            .from(center, { scale: 0.93, ease: "power2.out" }, 0);
        });

        q(".js-story-text").forEach((t) => {
          gsap.from(t.children, {
            y: 30,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 0.95,
            scrollTrigger: { trigger: t, start: "top 82%" },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="acte-realisations" ref={root} aria-labelledby="titre-realisations" className="relative overflow-hidden bg-blanc py-20 md:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-brun/15 pb-5">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.2em] text-taupe">
            Acte IV · L’instant vrai · Nos réalisations en vidéo
          </p>
          <Link href="/nos-realisations" className="link text-xs">
            Toutes nos vidéos →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,26rem)] lg:items-end">
          <h2 id="titre-realisations" className="t-1">
            Des attentions uniques, <span className="italic text-encre">filmées en vrai.</span>
          </h2>
          <p className="text-[1.02rem]">
            Découvrez nos créations capturées à l’atelier, au moment de la préparation et de la découverte, pour vous projeter dans le soin porté à chaque détail.
          </p>
        </div>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-36">
          {realisations.map((r, i) => {
            const [principal, a, b] = r.clips;
            return (
              <article
                key={r.slug}
                className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-16"
              >
                <div className={`js-story-text ${i % 2 ? "lg:order-2" : ""}`}>
                  <span className="inline-block rounded-full border border-bordeaux/25 px-3 py-1 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-bordeaux">
                    Commande 0{i + 1} sur {realisations.length}
                  </span>
                  <h3 className="t-2 mt-4">{r.titre}</h3>
                  <p className="mt-4 leading-relaxed">{r.resume}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {r.details.map((d) => (
                      <li
                        key={d}
                        className="rounded-full bg-bordeaux/[0.05] px-3 py-1 text-xs text-brun"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link href={`/nos-realisations#${r.slug}`} className="link text-sm">
                      Voir les {r.clips.length} vidéos de cette commande
                    </Link>
                  </div>
                </div>

                {/* Mobile : carrousel vidéo grand format */}
                <div className="md:hidden">
                  <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 no-scrollbar">
                    <li className="w-[70vw] max-w-[18.5rem] shrink-0 snap-center">
                      <ClipVivant clip={principal} />
                    </li>
                    {[a, b].map((c) => (
                      <li key={c.src} className="w-[70vw] max-w-[18.5rem] shrink-0 snap-center">
                        <VideoClip fondu src={c.src} poster={c.poster} title={c.titre} duree={c.duree} className="rounded-[10px]" />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-taupe">Faites glisser pour voir les {r.clips.length} vidéos.</p>
                </div>

                {/* Ordinateur : éventail cinéma */}
                <div className="js-fan relative mx-auto hidden aspect-[100/74] w-full max-w-[50rem] md:block">
                  <div className="js-phone absolute left-0 top-[9%] z-0 w-[30%]" style={{ transform: "rotate(-6deg)" }}>
                    <VideoClip
                      fondu
                      src={a.src}
                      poster={a.poster}
                      title={a.titre}
                      duree={a.duree}
                      className="rounded-[10px] shadow-[0_30px_60px_-30px_rgb(59_11_19/0.45)]"
                    />
                  </div>
                  <div className="js-phone absolute right-0 top-[9%] z-0 w-[30%]" style={{ transform: "rotate(6deg)" }}>
                    <VideoClip
                      fondu
                      src={b.src}
                      poster={b.poster}
                      title={b.titre}
                      duree={b.duree}
                      className="rounded-[10px] shadow-[0_30px_60px_-30px_rgb(59_11_19/0.45)]"
                    />
                  </div>
                  <div className="js-phone absolute left-[31.5%] top-0 z-10 w-[37%]">
                    <ClipVivant clip={principal} />
                  </div>
                </div>
              </article>
            );
          })}

          {/* Réalisation numérique en ligne — Mariage de Daba & Daniel (affichée automatiquement le 14 déc. 2026 à 19h Dakar) */}
          <MariageDabaGate>
            <div className="pt-4">
              <MariageDabaShowcase compact />
            </div>
          </MariageDabaGate>
        </div>
      </div>
    </section>
  );
}
