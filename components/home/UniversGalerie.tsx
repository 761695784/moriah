"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { univers, statutLabel } from "@/data/univers";

const entries = [
  ...univers.map((u) => ({
    href: `/nos-creations/${u.slug}`,
    nom: u.nom,
    accroche: u.accroche,
    image: u.images[0],
    statut: statutLabel[u.statut],
    deja: u.statut === "deja-realise",
  })),
  {
    href: "/cadeaux-numeriques",
    nom: "Cadeaux numériques",
    accroche: "Une lettre, une page, un souvenir à ouvrir depuis un lien.",
    image: { src: "/assets/objets/enveloppe", alt: "Enveloppe ivoire scellée de cire bordeaux" },
    statut: "Démonstration à vivre",
    deja: false,
  },
];

/**
 * Les univers défilent à l'horizontale, comme une enfilade de vitrines.
 * Ordinateur : la section est épinglée, le défilement vertical fait glisser la galerie.
 * Téléphone et mouvement réduit : carrousel natif à faire glisser.
 */
export function UniversGalerie() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const tr = track.current!;
        const q = gsap.utils.selector(el);
        // La galerie devient une bande translatée (au lieu d'un carrousel à faire glisser)
        gsap.set(tr, { overflow: "visible", scrollSnapType: "none" });
        const distance = () => tr.scrollWidth - window.innerWidth + 48;
        const tween = gsap.to(tr, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(q(".js-progress"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${distance()}`, scrub: true } });
        // Chaque vitrine : l'image glisse dans son cadre, le nom se lève à l'entrée
        q(".js-card").forEach((card) => {
          gsap.fromTo(
            card.querySelector(".js-img"),
            { xPercent: -9 },
            { xPercent: 9, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } },
          );
          gsap.from(card.querySelector(".js-name"), {
            yPercent: 60,
            autoAlpha: 0,
            duration: 1.1,
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 85%" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-header-dark aria-labelledby="titre-univers" className="on-dark relative overflow-hidden bg-bordeaux lg:min-h-svh">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_70%_at_30%_40%,#9b1d33_0%,#801624_45%,#4c0d18_100%)]" />
      <div className="relative flex h-full flex-col pt-[calc(var(--header-h)+3rem)] pb-14 lg:pb-[6svh] lg:pt-[calc(var(--header-h)+4svh)]">
        <div className="shell grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:items-end">
          <h2 id="titre-univers" className="t-1">
            Bien plus que des coffrets.
          </h2>
          <div>
            <p>Sept univers pour partir d’une envie. Chacun dit honnêtement ce que Moriah Gift réalise déjà et ce qui est en préparation.</p>
            <div aria-hidden className="mt-5 hidden h-px bg-white/20 lg:block">
              <div className="js-progress h-full origin-left scale-x-0 bg-[#f3d9b1]" />
            </div>
          </div>
        </div>

        <ul
          ref={track}
          className="mt-10 flex flex-1 snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-2 no-scrollbar lg:mt-[5svh] lg:gap-[3vw] lg:pl-[max(var(--gutter),calc((100vw-1360px)/2+var(--gutter)))] lg:pr-[12vw]"
        >
          {entries.map((e, i) => (
            <li key={e.href} className={`js-card w-[74vw] shrink-0 snap-center sm:w-[46vw] lg:w-[min(27vw,23rem)] ${i % 2 ? "lg:mt-[5svh]" : ""}`}>
              <Link href={e.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-bordeaux-nuit lg:h-[min(48svh,28rem)] lg:w-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${e.image.src}-s.webp`}
                    srcSet={`${e.image.src}-s.webp 560w, ${e.image.src}.webp 1100w`}
                    sizes="(max-width: 1023px) 74vw, 27vw"
                    alt={e.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="js-img absolute inset-y-0 -left-[10%] h-full w-[120%] max-w-none object-cover transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
                  />
                  <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs ${e.deja ? "bg-[#f3d9b1] text-[#3b0b13]" : "bg-bordeaux-nuit/80 text-[#f3d9b1] backdrop-blur"}`}>{e.statut}</span>
                </div>
                <div className="overflow-hidden pt-4">
                  <h3 className="js-name font-serif text-[clamp(1.7rem,2.4vw,2.4rem)] leading-[1.02] text-white transition-colors group-hover:text-[#f3d9b1]">{e.nom}</h3>
                </div>
                <p className="mt-2 max-w-[22rem] text-[0.95rem] text-white/75">{e.accroche}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="shell mt-4 text-xs text-[#f3d9b1]/70">Visuels d’inspiration : les modèles disponibles sont confirmés au moment de la commande.</p>
      </div>
    </section>
  );
}
