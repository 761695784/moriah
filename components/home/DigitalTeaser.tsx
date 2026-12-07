"use client";

import Link from "next/link";
import { useRef } from "react";
import { GoldDust, type DustControl } from "@/components/home/GoldDust";
import { LetterExperience } from "@/components/digital/LetterExperience";
import { useRecipient } from "@/lib/recipient";

/** Accueil : une lettre numérique à ouvrir sur place, puis la démonstration complète. */
export function DigitalTeaser() {
  const name = useRecipient();
  const dust = useRef<DustControl>({ speed: 0.6, glow: 0.25 });
  return (
    <section data-header-dark aria-labelledby="titre-numerique" className="on-dark relative overflow-hidden bg-bordeaux-nuit py-24 text-blanc/85 md:py-36">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_60%_at_28%_50%,#5a1220_0%,#3b0b13_60%,#240509_100%)]" />
      <GoldDust control={dust} className="pointer-events-none absolute inset-0 size-full" />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-20">
        <div className="lg:order-2">
          <h2 id="titre-numerique" className="t-1 text-blanc">
            Certains cadeaux s’ouvrent avec un lien.
          </h2>
          <p className="lead mt-6">
            Une lettre, une page d’anniversaire, un album de souvenirs : Moriah Gift prépare des cadeaux numériques à offrir par message ou par QR code. Essayez celle-ci{name ? `, elle est adressée à ${name}` : ""}.
          </p>
          <p className="mt-4 text-sm text-blanc/60">Offre en préparation : formules et modalités à confirmer avant la commercialisation.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/cadeaux-numeriques/demo" className="btn btn-primary">
              Écrire ma propre lettre
            </Link>
            <Link href="/cadeaux-numeriques" className="btn btn-ghost">
              Découvrir les cadeaux numériques
            </Link>
          </div>
        </div>
        <div className="lg:order-1">
          <LetterExperience
            compact
            content={{
              prenom: name,
              message: "Je voulais que tu ouvres quelque chose qui ne ressemble qu’à toi.\nAlors je t’ai écrit, plutôt que de tout dire en vitesse.",
              signature: "Quelqu’un qui pense à toi",
              souvenirs: [],
            }}
          />
        </div>
      </div>
    </section>
  );
}
