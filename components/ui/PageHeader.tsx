"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { BrandMotif, BrandWatermark } from "@/components/ui/BrandWatermark";
import { useRecipient } from "@/lib/recipient";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";

export interface CrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  /** Surtitre éditorial en petites capitales champagne (ex. « Chapitre · Nos univers »). */
  eyebrow?: string;
  /** Titre principal Bodoni Moda. */
  title: string;
  /** Segment final du titre en italique champagne (#f3d9b1), pour l'écho avec la page d'accueil. */
  accent?: string;
  /** Chapeau explicatif sous le titre. */
  lead?: string;
  /** Fil d'Ariane après « Accueil ». */
  crumbs?: CrumbItem[];
  /** Repère discret à droite du filet haut (compteur, statut honnête, etc.). */
  badge?: string;
  /** Velours sombre bordeaux-nuit (défaut) ou bordeaux lumineux. */
  tone?: "nuit" | "bordeaux";
  /** Affiche un clin d'œil au prénom saisi par le visiteur, s'il existe. */
  personalize?: boolean;
  /** Contenu additionnel sous le chapeau (boutons, ancres rapides, statut). */
  children?: ReactNode;
  /** Visuel ou carte éditoriale dans la colonne de droite sur grand écran. */
  aside?: ReactNode;
}

/**
 * En-tête d'ouverture unifié des pages intérieures — « Bandeau Velours ».
 * Reprend la grammaire de la page d'accueil : fond sombre data-header-dark, filet or champagne,
 * typographie Bodoni Moda bicolore et entrée chorégraphiée respectant prefers-reduced-motion.
 */
export function PageHeader({
  eyebrow,
  title,
  accent,
  lead,
  crumbs,
  badge,
  tone = "nuit",
  personalize = false,
  children,
  aside,
}: PageHeaderProps) {
  const root = useRef<HTMLElement>(null);
  const recipient = useRecipient().trim();
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current!);
        gsap.from(q(".js-ph-anim"), {
          y: 22,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.075,
          ease: "expo.out",
          clearProps: "transform,opacity",
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const bgGradient =
    tone === "bordeaux"
      ? "bg-[radial-gradient(95%_80%_at_18%_0%,#9b1d33_0%,#801624_48%,#470a15_100%)]"
      : "bg-[radial-gradient(95%_85%_at_16%_0%,#6b1222_0%,#3b0b13_54%,#21050a_100%)]";

  return (
    <header
      ref={root}
      data-header-dark
      className={`on-dark relative overflow-hidden pb-14 pt-[calc(var(--header-h)+2.25rem)] md:pb-20 md:pt-[calc(var(--header-h)+3.5rem)] ${
        tone === "bordeaux" ? "bg-bordeaux" : "bg-bordeaux-nuit"
      }`}
    >
      {/* Velours profond + trame motif logo + halo champagne */}
      <div aria-hidden className={`absolute inset-0 ${bgGradient}`} />
      <BrandMotif tone="dark" />
      <BrandWatermark tone="dark" position="right" className="top-[56%]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(243,217,177,0.18),transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[280px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(212,175,124,0.1),transparent_72%)] blur-3xl"
      />

      <div className="shell relative">
        {/* Barre supérieure : fil d'Ariane + surtitre éditorial + repère */}
        <div className="js-ph-anim flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/15 pb-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-[#f3d9b1]/90">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {crumbs && crumbs.length > 0 ? (
              <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-1.5">
                <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href ?? pathname })))} />
                <Link href="/" className="text-white/65 transition-colors hover:text-[#f3d9b1]">
                  Accueil
                </Link>
                {crumbs.map((c) => (
                  <span key={c.label} className="inline-flex items-center gap-1.5">
                    <span aria-hidden className="text-white/35">
                      /
                    </span>
                    {c.href ? (
                      <Link href={c.href} className="text-white/75 transition-colors hover:text-[#f3d9b1]">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-[#f3d9b1]">
                        {c.label}
                      </span>
                    )}
                  </span>
                ))}
              </nav>
            ) : (
              <span>{eyebrow ?? "Moriah Gift · Dakar"}</span>
            )}
            {crumbs && crumbs.length > 0 && eyebrow && (
              <>
                <span aria-hidden className="hidden text-white/25 sm:inline">
                  ·
                </span>
                <span className="hidden text-white/70 sm:inline">{eyebrow}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {personalize && recipient && (
              <span className="rounded-full border border-[#f3d9b1]/35 bg-[#f3d9b1]/10 px-3 py-0.5 font-serif text-[0.82rem] normal-case italic tracking-normal text-[#f3d9b1]">
                Pour {recipient}
              </span>
            )}
            {badge && (
              <span className="font-serif text-[0.82rem] normal-case tracking-normal text-white/75">
                {badge}
              </span>
            )}
          </div>
        </div>

        {/* Corps de l'ouverture */}
        <div
          className={`mt-8 grid gap-10 md:mt-10 ${
            aside ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14" : ""
          }`}
        >
          <div className="max-w-[46rem]">
            <h1 className="js-ph-anim font-serif text-[clamp(2.35rem,5.4vw,4.35rem)] font-medium leading-[0.98] tracking-[-0.02em] text-white">
              {title}
              {accent && (
                <>
                  {" "}
                  <em className="italic text-[#f3d9b1]">{accent}</em>
                </>
              )}
            </h1>
            {lead && (
              <p className="js-ph-anim mt-5 max-w-[39rem] text-[1.02rem] leading-relaxed text-white/84 sm:text-[1.12rem]">
                {lead}
              </p>
            )}
            {children && <div className="js-ph-anim">{children}</div>}
          </div>

          {aside && <div className="js-ph-anim">{aside}</div>}
        </div>
      </div>

      {/* Filet champagne de transition en bas de bandeau */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f3d9b1]/45 to-transparent"
      />
    </header>
  );
}
