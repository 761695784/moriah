import Link from "next/link";
import { VideoClip } from "@/components/media/VideoClip";
import { realisations } from "@/data/realisations";

/** Les deux premières commandes, filmées telles quelles. */
export function RealisationsTeaser() {
  return (
    <section aria-labelledby="titre-realisations" className="bg-blanc py-24 md:py-36">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:items-end">
          <h2 id="titre-realisations" className="t-1">
            Deux clientes, deux histoires, <span className="whitespace-nowrap">filmées en vrai.</span>
          </h2>
          <p>
            Moriah Gift débute. Voici ses premières réalisations, sans retouche ni mise en scène : un coffret gravé autour de la musique et une composition offerte à une jeune femme.
          </p>
        </div>

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10">
          {realisations.map((r, i) => (
            <article key={r.slug} className={i === 1 ? "md:mt-28" : ""}>
              <div className="grid grid-cols-[1.4fr_1fr] gap-3">
                <VideoClip src={r.clips[0].src} poster={r.clips[0].poster} title={r.clips[0].titre} duree={r.clips[0].duree} />
                <div className="grid content-end gap-3">
                  <VideoClip src={r.clips[1].src} poster={r.clips[1].poster} title={r.clips[1].titre} duree={r.clips[1].duree} />
                </div>
              </div>
              <h3 className="t-3 mt-6">{r.titre}</h3>
              <p className="mt-2 max-w-[34rem]">{r.resume}</p>
              <Link href={`/nos-realisations#${r.slug}`} className="link mt-4 inline-block text-sm">
                Toutes les images de cette commande
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
