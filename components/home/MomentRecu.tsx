"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { useRecipient } from "@/lib/recipient";

const SEQ = { basePath: "/assets/sequences/sourire", count: 48 };
const VIDEO = { src: "/assets/videos/preparation.mp4", poster: "/assets/videos/preparation.webp" };

/** Vidéo d'ambiance : ne se charge et ne joue que lorsqu'elle est à l'écran (et jamais en mouvement réduit). */
function useAutoPlay(ref: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => undefined);
        } else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [ref]);
}

/**
 * « Ce moment-là » — une scène courte en deux temps, dans le prolongement de l'écrin :
 * 1. les mains qui nouent le ruban (Flow V04) ; 2. la personne qui découvre son cadeau (Flow V05).
 * Ordinateur : épinglage court (un écran) ; une lumière circulaire, comme celle sortie du coffret,
 * fait passer d'un plan à l'autre pendant que le sourire se dessine.
 * Téléphone : défilement naturel, les deux plans l'un après l'autre.
 * Mouvement réduit / sans JavaScript : les deux plans côte à côte, textes complets.
 */
export function MomentRecu() {
  const root = useRef<HTMLElement>(null);
  const seqD = useRef<ImageSequenceHandle>(null);
  const seqM = useRef<ImageSequenceHandle>(null);
  const vidD = useRef<HTMLVideoElement>(null);
  const vidM = useRef<HTMLVideoElement>(null);
  const [desktop, setDesktop] = useState<boolean | null>(null);
  const [near, setNear] = useState(false);
  const name = useRecipient();

  useAutoPlay(vidD);
  useAutoPlay(vidM);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "120% 0px" },
    );
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", on);
      io.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      // Ordinateur : deux temps, un écran d'épinglage, sortie nette
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const state = { p: 0 };
        gsap.set(q(".js-reveal"), { clipPath: "circle(0% at 58% 46%)" });
        gsap.set(q(".js-beat-b"), { opacity: 0.32 });
        // Entrée : le cadre sort de la lumière de l'écrin
        gsap.fromTo(
          q(".js-stage"),
          { scale: 0.9, filter: "brightness(1.7) saturate(0.8)" },
          { scale: 1, filter: "brightness(1) saturate(1)", ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top top", scrub: 0.4 } },
        );
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "+=100%", pin: true, scrub: 0.5, anticipatePin: 1 },
        });
        tl.to({}, { duration: 0.15 })
          .to(q(".js-reveal"), { clipPath: "circle(80% at 58% 46%)", duration: 0.5, ease: "power2.inOut" }, 0.15)
          .fromTo(q(".js-flare"), { scale: 0, autoAlpha: 0 }, { scale: 2.6, autoAlpha: 1, duration: 0.3, ease: "power2.out" }, 0.15)
          .to(q(".js-flare"), { autoAlpha: 0, duration: 0.25 }, 0.42)
          .to(q(".js-beat-a"), { opacity: 0.32, duration: 0.2 }, 0.22)
          .to(q(".js-beat-b"), { opacity: 1, duration: 0.2 }, 0.3)
          .to(state, { p: 1, duration: 0.7, onUpdate: () => seqD.current?.setProgress(state.p) }, 0.3);
      });

      // Téléphone et tablette : le sourire se dessine pendant qu'on fait défiler, sans épinglage
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const state = { p: 0 };
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => seqM.current?.setProgress(state.p),
          scrollTrigger: { trigger: q(".js-fig-b")[0], start: "top 85%", end: "bottom 45%", scrub: 0.4 },
        });
        q(".js-fig").forEach((f) =>
          gsap.fromTo(f, { clipPath: "inset(8% 6% 8% 6% round 3px)" }, { clipPath: "inset(0% 0% 0% 0% round 3px)", ease: "power2.out", scrollTrigger: { trigger: f, start: "top 95%", end: "top 55%", scrub: 0.4 } }),
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const phraseA = "Un ruban noué avec soin, pour une seule personne.";
  const de = name && /^[aeiouyhàâäéèêëîïôöûüœ]/i.test(name) ? "d’" : "de ";
  const phraseB = name ? `Puis le sourire ${de}${name}, quand tout s’ouvre.` : "Puis un sourire, quand tout s’ouvre.";
  const lastFrame = (set: "desktop" | "mobile") => `${SEQ.basePath}/${set}/${String(SEQ.count - 1).padStart(3, "0")}.webp`;

  return (
    <section ref={root} data-header-dark aria-labelledby="titre-moment" className="on-dark relative overflow-hidden bg-bordeaux-nuit lg:h-svh lg:min-h-[640px]">
      {/* Lumière de l'écrin qui se prolonge */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_60%_at_68%_45%,color-mix(in_oklab,var(--color-bordeaux)_40%,var(--color-bordeaux-nuit))_0%,var(--color-bordeaux-nuit)_70%)]" />

      <div className="shell relative grid grid-cols-[minmax(0,1fr)] gap-10 pb-20 pt-24 lg:h-full lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:py-0 lg:pt-[var(--header-h)]">
        <div>
          <h2 id="titre-moment" className="font-serif text-[clamp(2.3rem,3.7vw,3.7rem)] font-medium leading-[0.98] text-white">
            Ce qu’on offre vraiment, <span className="italic text-[#f3d9b1]">c’est ce moment-là.</span>
          </h2>
          {/* Les deux temps (ordinateur : ils s'allument l'un après l'autre) */}
          <ol className="mt-8 hidden space-y-5 border-l border-white/15 pl-5 lg:block">
            <li className="js-beat-a font-serif text-[1.45rem] leading-snug text-white transition-opacity">{phraseA}</li>
            <li className="js-beat-b font-serif text-[1.45rem] leading-snug text-[#f3d9b1] transition-opacity">{phraseB}</li>
          </ol>
          <p className="mt-6 max-w-[24rem] text-white/80 max-lg:hidden">Chaque cadeau Moriah Gift est préparé pour une personne précise. C’est ce qui se voit à l’ouverture.</p>
          <a href="#titre-atelier" className="link mt-6 inline-block text-sm max-lg:hidden">
            Graver son prénom dans l’atelier
          </a>
        </div>

        {/* Ordinateur : une scène, deux plans superposés */}
        <figure className="hidden lg:block">
          <div className="js-stage relative aspect-video max-h-[72svh] overflow-hidden rounded-[3px] bg-black/30 shadow-[0_50px_120px_-40px_rgb(0_0_0/0.7)]">
            <video ref={vidD} src={VIDEO.src} poster={VIDEO.poster} muted loop playsInline preload="none" aria-label="Deux mains nouent le ruban bordeaux d’un coffret ivoire" className="absolute inset-0 size-full object-cover" />
            <div className="js-reveal absolute inset-0 [clip-path:inset(0_0_0_50%)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lastFrame("desktop")} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
              <ImageSequence ref={seqD} basePath={SEQ.basePath} desktopCount={SEQ.count} mobileCount={SEQ.count} load={near && desktop === true} label="Une femme découvre son coffret et sourit" className="absolute inset-0 size-full" />
            </div>
            <div aria-hidden className="js-flare invisible pointer-events-none absolute left-[58%] top-[46%] size-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,240,214,0.9),rgba(255,214,166,0.35)_50%,transparent)] mix-blend-screen" />
          </div>
          <figcaption className="mt-2 text-xs text-white/55">Scènes illustrées (vidéos générées), personnes fictives.</figcaption>
        </figure>

        {/* Téléphone et tablette : les deux plans l'un après l'autre */}
        <div className="space-y-6 lg:hidden">
          <figure className="js-fig relative aspect-[4/5] overflow-hidden rounded-[3px] sm:aspect-video">
            <video ref={vidM} src={VIDEO.src} poster={VIDEO.poster} muted loop playsInline preload="none" aria-label="Deux mains nouent le ruban bordeaux d’un coffret ivoire" className="absolute inset-0 size-full object-cover object-[46%_50%]" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bordeaux-nuit/90 to-transparent p-5 pt-16 font-serif text-[1.3rem] leading-snug text-white">{phraseA}</figcaption>
          </figure>
          <figure className="js-fig js-fig-b relative aspect-[3/4] overflow-hidden rounded-[3px] sm:aspect-video">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lastFrame("mobile")} srcSet={`${lastFrame("mobile")} 420w, ${lastFrame("desktop")} 960w`} sizes="100vw" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <ImageSequence ref={seqM} basePath={SEQ.basePath} desktopCount={SEQ.count} mobileCount={SEQ.count} load={near && desktop === false} label="Une femme découvre son coffret et sourit" className="absolute inset-0 size-full" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bordeaux-nuit/90 to-transparent p-5 pt-16 font-serif text-[1.3rem] leading-snug text-[#f3d9b1]">{phraseB}</figcaption>
          </figure>
          <p className="text-xs text-white/55">Scènes illustrées (vidéos générées), personnes fictives.</p>
          <a href="#titre-atelier" className="link inline-block text-sm">
            Graver son prénom dans l’atelier
          </a>
        </div>
      </div>
    </section>
  );
}
