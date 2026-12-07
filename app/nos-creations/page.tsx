import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { InspirationImage } from "@/components/ui/InspirationImage";
import { univers, statutLabel } from "@/data/univers";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Nos créations",
  description: "Objets personnalisés, beauté et parfums, bijoux, mode, coffrets sur mesure, souvenirs et cadeaux numériques : les univers de Moriah Gift.",
  path: "/nos-creations",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        title="Nos créations"
        lead="Moriah Gift ne vend pas un catalogue figé : chaque univers est un point de départ. Les images sont des inspirations ; ce qui est disponible se confirme avec vous, au moment de la demande."
      />
      <section className="bg-blanc pb-24 md:pb-36">
        <div className="shell space-y-24 md:space-y-36">
          {univers.map((u, i) => (
            <article key={u.slug} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={i % 2 ? "md:order-2" : ""}>
                <div className="grid grid-cols-[1.25fr_1fr] gap-4">
                  <InspirationImage src={u.images[0].src} alt={u.images[0].alt} caption={null} />
                  {u.images[1] ? <InspirationImage src={u.images[1].src} alt={u.images[1].alt} caption={null} className="mt-16" /> : <span />}
                </div>
                <p className="note-inspiration mt-2">Visuels d’inspiration</p>
              </div>
              <div>
                <p className="text-sm text-taupe">{statutLabel[u.statut]}</p>
                <h2 className="t-2 mt-2">{u.nom}</h2>
                <p className="lead mt-4 max-w-[30rem]">{u.accroche}</p>
                <p className="mt-4 max-w-[34rem]">{u.texte}</p>
                <Link href={`/nos-creations/${u.slug}`} className="btn btn-ghost mt-8">
                  Découvrir cet univers
                </Link>
              </div>
            </article>
          ))}
          <article className="grid items-center gap-10 rounded-[4px] bg-bordeaux-nuit p-8 text-blanc/85 md:grid-cols-2 md:p-14 on-dark">
            <div>
              <h2 className="t-2 text-blanc">Cadeaux numériques</h2>
              <p className="mt-4 max-w-[30rem]">Lettres, pages d’anniversaire, souvenirs à ouvrir depuis un lien. Une démonstration interactive vous attend.</p>
            </div>
            <div className="md:text-right">
              <Link href="/cadeaux-numeriques" className="btn btn-primary">
                Découvrir les cadeaux numériques
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
