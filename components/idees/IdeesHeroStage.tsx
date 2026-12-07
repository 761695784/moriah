"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

const showcase = [
  {
    id: "coffret-beaute",
    label: "Pour elle",
    title: "Coffret beauté & soins",
    img: "/assets/idees/coffret-beaute",
    cls: "js-fan-left z-10 -mr-10 mt-8 w-[42%]",
  },
  {
    id: "fleurs-chocolats",
    label: "Coup de cœur",
    title: "Roses & chocolats fins",
    img: "/assets/idees/fleurs-chocolats",
    cls: "js-fan-center z-20 w-[48%]",
  },
  {
    id: "montre-homme",
    label: "Pour lui",
    title: "Montre & bracelet cuir",
    img: "/assets/idees/montre-homme",
    cls: "js-fan-right z-10 -ml-10 mt-10 w-[42%]",
  },
];

/**
 * Éventail 3D de trois coffrets phares pour le Hero de /idees-cadeaux.
 */
export function IdeesHeroStage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        gsap.set(q(".js-fan-left"), { rotate: -7 });
        gsap.set(q(".js-fan-right"), { rotate: 7 });
        gsap.to(q(".js-fan-center"), { y: -8, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[460px] py-3 lg:max-w-none">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(243,217,177,0.26),transparent_72%)] blur-2xl"
      />
      <div className="relative flex items-start justify-center">
        {showcase.map((item) => (
          <Link
            key={item.id}
            href={`/creer-mon-cadeau?idee=${item.id}`}
            className={`${item.cls} group relative overflow-hidden rounded-[18px] border border-[#f3d9b1]/35 bg-bordeaux-nuit shadow-[0_28px_65px_-22px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-300 hover:border-[#f3d9b1]`}
          >
            <div className="aspect-[4/5] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${item.img}-s.webp`}
                srcSet={`${item.img}-s.webp 480w, ${item.img}.webp 896w`}
                sizes="(max-width: 1023px) 40vw, 18vw"
                alt={item.title}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#24040a]/95 to-transparent"
            />
            <span className="absolute left-2.5 top-2.5 rounded-full bg-[#f3d9b1] px-2.5 py-0.5 text-[0.62rem] font-medium text-[#3b0b13]">
              {item.label}
            </span>
            <p className="absolute inset-x-2.5 bottom-2.5 font-serif text-xs leading-tight text-white sm:text-sm">
              {item.title}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
