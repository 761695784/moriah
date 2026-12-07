import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { InspirationImage } from "@/components/ui/InspirationImage";
import { VideoClip } from "@/components/media/VideoClip";
import { univers, getUnivers, statutLabel } from "@/data/univers";
import { getRealisation } from "@/data/realisations";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return univers.map((u) => ({ univers: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/nos-creations/[univers]">): Promise<Metadata> {
  const { univers: slug } = await params;
  const u = getUnivers(slug);
  if (!u) return {};
  return pageMetadata({ title: u.nom, description: `${u.accroche} ${u.texte}`.slice(0, 158), path: `/nos-creations/${u.slug}` });
}

export default async function Page({ params }: PageProps<"/nos-creations/[univers]">) {
  const { univers: slug } = await params;
  const u = getUnivers(slug);
  if (!u) notFound();
  const real = u.realisation ? getRealisation(u.realisation) : undefined;
  const autres = univers.filter((x) => x.slug !== u.slug);

  return (
    <main id="contenu">
      <header className="bg-blanc pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+5rem)]">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center">
          <div>
            <nav aria-label="Fil d’Ariane" className="text-sm text-taupe">
              <Link href="/nos-creations" className="hover:text-bordeaux">
                Nos créations
              </Link>
              <span aria-hidden> / </span>
              <span aria-current="page">{u.nom}</span>
            </nav>
            <h1 className="t-1 mt-4">{u.nom}</h1>
            <p className="lead mt-5 max-w-[34rem]">{u.accroche}</p>
            <p className="mt-4 max-w-[36rem]">{u.texte}</p>
            <p className="mt-6 inline-block rounded-full bg-bordeaux/5 px-4 py-1.5 text-sm text-brun">{statutLabel[u.statut]}</p>
          </div>
          <InspirationImage src={u.images[0].src} alt={u.images[0].alt} sizes="(max-width: 1023px) 100vw, 40vw" />
        </div>
      </header>

      <section className="bg-blanc py-20 md:py-28">
        <div className="shell grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="t-3">Déjà réalisé pour nos clientes</h2>
            {u.deja.length ? (
              <ul className="mt-5 space-y-2">
                {u.deja.map((d) => (
                  <li key={d} className="border-b border-brun/10 pb-2">
                    {d}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5">Pas encore : cet univers est en préparation. Votre idée peut être la première.</p>
            )}
          </div>
          <div>
            <h2 className="t-3">Ce qui peut se personnaliser</h2>
            <ul className="mt-5 space-y-2">
              {u.personnalisation.map((d) => (
                <li key={d} className="border-b border-brun/10 pb-2">
                  {d}
                </li>
              ))}
            </ul>
            <p className="small mt-4 text-taupe">Possibilités indicatives, confirmées selon les objets disponibles.</p>
          </div>
        </div>
        {u.images.length > 1 && (
          <div className="shell mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            {u.images.slice(1).map((im) => (
              <InspirationImage key={im.src} src={im.src} alt={im.alt} sizes="(max-width: 767px) 50vw, 25vw" />
            ))}
          </div>
        )}
      </section>

      {real && (
        <section className="on-dark bg-bordeaux py-20 md:py-28">
          <div className="shell grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <p className="text-sm text-taupe">Une vraie commande</p>
              <h2 className="t-2 mt-2">{real.titre}</h2>
              <p className="mt-4 max-w-[32rem]">{real.resume}</p>
              <Link href={`/nos-realisations#${real.slug}`} className="link mt-6 inline-block">
                Voir la réalisation
              </Link>
            </div>
            <div className="grid max-w-[28rem] grid-cols-2 gap-3 md:justify-self-end">
              {real.clips.slice(0, 2).map((c) => (
                <VideoClip key={c.src} src={c.src} poster={c.poster} title={c.titre} duree={c.duree} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-blanc py-20 md:py-28">
        <div className="shell grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <h2 className="t-2">Une idée pour cet univers ?</h2>
            <p className="mt-4 max-w-[34rem]">Décrivez la personne et votre budget : Moriah Gift vous propose une composition.</p>
          </div>
          <Link href={`/creer-mon-cadeau?univers=${u.slug}`} className="btn btn-primary">
            Créer mon cadeau
          </Link>
        </div>
        <nav aria-label="Autres univers" className="shell mt-16 border-t border-brun/15 pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {autres.map((a) => (
              <li key={a.slug}>
                <Link href={`/nos-creations/${a.slug}`} className="font-serif text-xl text-bordeaux hover:underline">
                  {a.nom}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cadeaux-numeriques" className="font-serif text-xl text-bordeaux hover:underline">
                Cadeaux numériques
              </Link>
            </li>
          </ul>
        </nav>
      </section>
    </main>
  );
}
