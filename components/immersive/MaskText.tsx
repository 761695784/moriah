"use client";

import { Fragment, useRef, type ElementType } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";

interface Props {
  /** Balise du titre ou du paragraphe. */
  as?: ElementType;
  /** Une entrée par ligne visuelle (le texte reste lisible tel quel sans JavaScript). */
  lines: string[];
  /** Unité animée : lignes entières, mots ou lettres. */
  split?: "lines" | "words" | "chars";
  /** « load » : à l'affichage ; « view » : quand le bloc entre à l'écran. */
  trigger?: "load" | "view";
  delay?: number;
  stagger?: number;
  className?: string;
  /** Classe par ligne, dans l'ordre (ex. [undefined, "text-accent"]). Un tableau, pas une fonction :
   *  le composant est client, une fonction ne peut pas lui être passée depuis un composant serveur. */
  lineClassNames?: (string | undefined)[];
}

/**
 * Texte qui « sort » de son masque, ligne par ligne, mot par mot ou lettre par lettre.
 * Rendu serveur complet (lisible sans JS), lecteur d'écran : texte entier, une seule fois.
 * Le masque coupe seulement en bas : les unités peuvent ensuite s'écarter latéralement sans être rognées.
 */
export function MaskText({ as: Tag = "h2", lines, split = "words", trigger = "load", delay = 0, stagger, className, lineClassNames }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(root.current!.querySelectorAll(".mt-unit"), {
          yPercent: 115,
          rotate: split === "lines" ? 0 : 5,
          duration: 1.3,
          ease: "expo.out",
          delay,
          stagger: stagger ?? (split === "chars" ? 0.035 : split === "words" ? 0.06 : 0.12),
          scrollTrigger: trigger === "view" ? { trigger: root.current, start: "top 80%" } : undefined,
        });
      });
    },
    { scope: root },
  );

  const units = (line: string) => (split === "lines" ? [line] : split === "words" ? line.split(" ") : Array.from(line));

  return (
    <Tag ref={root} className={className}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, i) => (
        <span key={i} aria-hidden className={`block pb-[0.08em] [clip-path:inset(-0.4em_-100vw_0_-100vw)] ${lineClassNames?.[i] ?? ""}`}>
          {units(line).map((u, j, all) => (
            <Fragment key={j}>
              <span className="mt-unit inline-block will-change-transform">{u === " " ? " " : u}</span>
              {split === "words" && j < all.length - 1 ? " " : null}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
