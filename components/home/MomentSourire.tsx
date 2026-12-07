"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { ImageSequence, type ImageSequenceHandle } from "@/components/immersive/ImageSequence";
import { useRecipient } from "@/lib/recipient";

/**
 * « Ce moment-là » : la remise du cadeau (Google Flow V05, scène fictive), pilotée par le défilement.
 * On fait sourire la personne en descendant. Fond bordeaux nuit = continuité avec la plongée du hero.
 */
export function MomentSourire() {
  const root = useRef<HTMLElement>(null);
  const seq = useRef<ImageSequenceHandle>(null);
  const [load, setLoad] = useState(false);
  const name = useRecipient();

  // Précharge la séquence quand la section approche
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const state = { p: 0 };
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=180%",
            pin: true,
            scrub: 0.6,
            onEnter: () => setLoad(true),
            onEnterBack: () => setLoad(true),
          },
        });
        tl.fromTo(q(".js-frame"), { clipPath: "inset(12% 18% 12% 18% round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 2, ease: "power2.inOut" }, 0)
          .to(state, { p: 1, duration: 6, onUpdate: () => seq.current?.setProgress(state.p) }, 0.6)
          .fromTo(q(".js-l1"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" }, 1.4)
          .fromTo(q(".js-l2"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" }, 4.2)
          .to({}, { duration: 1 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-header-dark aria-labelledby="titre-moment" className="on-dark relative h-svh min-h-[560px] overflow-hidden bg-bordeaux-nuit">
      <div className="js-frame absolute inset-0">
        <ImageSequence ref={seq} basePath="/assets/sequences/sourire" desktopCount={48} mobileCount={48} load={load} label="Une femme reçoit un coffret et sourit (scène illustrée)" className="absolute inset-0 size-full" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(59,11,19,0.92)_0%,rgba(59,11,19,0.55)_38%,transparent_65%)] max-md:bg-[linear-gradient(0deg,rgba(59,11,19,0.95)_0%,rgba(59,11,19,0.5)_45%,transparent_70%)]" />
      </div>
      <div className="shell relative flex h-full flex-col justify-end pb-[10svh] md:justify-center md:pb-0">
        <h2 id="titre-moment" className="max-w-[13ch] font-serif text-[clamp(2.6rem,6.4vw,6.2rem)] font-medium leading-[0.95] text-white">
          <span className="js-l1 block">Ce qu’on offre vraiment,</span>
          <span className="js-l2 block italic text-[#f3d9b1]">c’est ce moment-là.</span>
        </h2>
        <p className="js-l2 mt-6 max-w-[26rem] text-white/80">
          {name ? `Le jour où ${name} défera le ruban, tout sera déjà là : le soin, le choix, le prénom.` : "Le jour où la personne défait le ruban, tout est déjà là : le soin, le choix, son prénom."}
        </p>
        <p className="mt-8 text-xs text-white/50">Scène illustrée, personnes fictives.</p>
      </div>
    </section>
  );
}
