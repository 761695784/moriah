import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoClip } from "@/components/media/VideoClip";
import { realisations } from "@/data/realisations";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Nos réalisations",
  description: "Les premières commandes de Moriah Gift, filmées telles quelles : un coffret gravé autour de la musique et une composition offerte à une jeune femme.",
  path: "/nos-realisations",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        title="Nos réalisations, en vrai."
        lead="Moriah Gift débute : deux commandes, pour deux clientes. Les vidéos ci-dessous ont été tournées au moment de la préparation et de la remise, sans retouche. Aucune image générée ici."
      />
      {realisations.map((r, i) => (
        <section key={r.slug} id={r.slug} aria-labelledby={`t-${r.slug}`} className={`${i % 2 ? "on-dark bg-bordeaux" : "bg-blanc"} scroll-mt-20 py-20 md:py-28`}>
          <div className="shell grid gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
              <p className="text-sm text-taupe">Commande {i + 1} sur 2</p>
              <h2 id={`t-${r.slug}`} className="t-2 mt-2">
                {r.titre}
              </h2>
              <p className="mt-4">{r.resume}</p>
              <h3 className="mt-8 text-sm font-medium text-brun">Dans ce cadeau</h3>
              <ul className="mt-2 space-y-1.5">
                {r.details.map((d) => (
                  <li key={d} className="before:mr-3 before:text-champagne before:content-['—']">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {r.clips.map((c, k) => (
                <li key={c.src} className={k === 1 ? "md:mt-16" : k === 2 ? "md:mt-6" : ""}>
                  <VideoClip src={c.src} poster={c.poster} title={c.titre} duree={c.duree} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <section className="bg-blanc py-20">
        <div className="shell flex flex-wrap items-center justify-between gap-6">
          <p className="t-3 max-w-[32rem]">La prochaine histoire pourrait être la vôtre.</p>
          <Link href="/creer-mon-cadeau" className="btn btn-primary">
            Créer mon cadeau
          </Link>
        </div>
      </section>
    </main>
  );
}
