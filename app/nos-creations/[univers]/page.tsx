import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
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
      <PageHeader
        crumbs={[
          { label: "Nos créations", href: "/nos-creations" },
          { label: u.nom },
        ]}
        badge={statutLabel[u.statut]}
        title={u.nom}
        lead={u.accroche}
        personalize
        aside={
          <div className="overflow-hidden rounded-[18px] border border-[#f3d9b1]/28 bg-bordeaux-nuit/70 p-2 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.8)]">
            <div className="overflow-hidden rounded-[12px]">
              <InspirationImage src={u.images[0].src} alt={u.images[0].alt} caption={null} sizes="(max-width: 1023px) 92vw, 40vw" />
            </div>
            <p className="px-2 pt-2 pb-1 text-right text-[0.68rem] uppercase tracking-[0.14em] text-[#f3d9b1]/65">
              Visuel d’inspiration
            </p>
          </div>
        }
      >
        <p className="mt-4 max-w-[36rem] text-[0.95rem] leading-relaxed text-white/75">{u.texte}</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={`/creer-mon-cadeau?univers=${u.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
          >
            Composer dans cet univers <span aria-hidden>→</span>
          </Link>
          <span className="rounded-full border border-white/20 px-3.5 py-2 text-xs text-white/80">
            {statutLabel[u.statut]}
          </span>
        </div>
      </PageHeader>

      <section className="bg-blanc py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
              <div className="rounded-[18px] border border-bordeaux/12 bg-bordeaux/[0.025] p-7 sm:p-9">
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-taupe">Réalité de l’atelier</p>
                <h2 className="mt-2 font-serif text-2xl text-bordeaux sm:text-3xl">
                  Déjà réalisé pour nos clientes
                </h2>
                {u.deja.length ? (
                  <ul className="mt-6 space-y-3">
                    {u.deja.map((d) => (
                      <li key={d} className="flex items-start gap-3 border-b border-brun/10 pb-3 last:border-b-0 last:pb-0">
                        <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-bordeaux" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-brun/85">
                    Pas encore : cet univers est en préparation. Votre idée peut être la première.
                  </p>
                )}
              </div>

              <div className="rounded-[18px] border border-bordeaux/12 bg-blanc p-7 shadow-[0_18px_45px_-28px_rgba(93,64,55,0.28)] sm:p-9">
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-taupe">Sur mesure</p>
                <h2 className="mt-2 font-serif text-2xl text-bordeaux sm:text-3xl">
                  Ce qui peut se personnaliser
                </h2>
                <ul className="mt-6 space-y-3">
                  {u.personnalisation.map((d) => (
                    <li key={d} className="flex items-start gap-3 border-b border-brun/10 pb-3 last:border-b-0 last:pb-0">
                      <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#D4AF7C]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-taupe">
                  Possibilités indicatives, confirmées selon les objets disponibles au moment de votre demande.
                </p>
              </div>
            </div>
          </Reveal>

          {u.images.length > 1 && (
            <Reveal delay={0.1} className="mt-16">
              <div className="flex items-baseline justify-between gap-4 border-b border-brun/12 pb-3">
                <h2 className="font-serif text-2xl text-bordeaux">Pistes visuelles d’inspiration</h2>
                <span className="text-xs uppercase tracking-[0.14em] text-taupe">Illustrations</span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                {u.images.slice(1).map((im) => (
                  <div key={im.src} className="overflow-hidden rounded-[12px]">
                    <InspirationImage src={im.src} alt={im.alt} sizes="(max-width: 767px) 50vw, 25vw" />
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {real && (
        <section data-header-dark className="on-dark relative overflow-hidden bg-bordeaux py-20 md:py-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_75%_at_18%_20%,#9b1d33_0%,#801624_50%,#4b0b16_100%)]"
          />
          <div className="shell relative">
            <Reveal>
              <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#f3d9b1] px-3 py-1 text-[0.72rem] font-medium text-[#3b0b13]">
                    Une vraie commande · Filmée sans retouche
                  </span>
                  <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.06] text-white">
                    {real.titre}
                  </h2>
                  <p className="mt-4 max-w-[32rem] text-white/82">{real.resume}</p>
                  <Link href={`/nos-realisations#${real.slug}`} className="link mt-6 inline-block">
                    Voir la réalisation complète →
                  </Link>
                </div>
                <div className="grid max-w-[28rem] grid-cols-2 gap-3.5 md:justify-self-end">
                  {real.clips.slice(0, 2).map((c) => (
                    <VideoClip key={c.src} src={c.src} poster={c.poster} title={c.titre} duree={c.duree} />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="bg-blanc py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <div className="grid gap-8 rounded-[20px] border border-bordeaux/14 bg-bordeaux/[0.03] p-7 sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-taupe">Sur commande</p>
                <h2 className="mt-2 font-serif text-3xl text-bordeaux sm:text-4xl">
                  Une idée pour cet univers ?
                </h2>
                <p className="mt-3 max-w-[34rem] text-brun/85">
                  Décrivez la personne et votre budget : Moriah Gift vous propose une composition adaptée avant tout engagement.
                </p>
              </div>
              <Link href={`/creer-mon-cadeau?univers=${u.slug}`} className="btn btn-primary shrink-0">
                Créer mon cadeau →
              </Link>
            </div>
          </Reveal>

          <nav aria-label="Autres univers" className="mt-14 border-t border-brun/15 pt-8">
            <p className="text-xs uppercase tracking-[0.18em] text-taupe">Continuer la visite</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {autres.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/nos-creations/${a.slug}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-bordeaux/18 px-4 font-serif text-lg text-bordeaux transition-colors hover:bg-bordeaux hover:text-white"
                  >
                    {a.nom}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/cadeaux-numeriques"
                  className="inline-flex min-h-10 items-center rounded-full border border-bordeaux/18 px-4 font-serif text-lg text-bordeaux transition-colors hover:bg-bordeaux hover:text-white"
                >
                  Cadeaux numériques
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </section>
    </main>
  );
}
