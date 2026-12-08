import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { occasions } from "@/data/occasions";
import { getUnivers } from "@/data/univers";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cadeaux pour anniversaire, mariage, naissance",
  description: "Anniversaire, Saint-Valentin, mariage, naissance, remerciement, fêtes, événements pro : des idées de cadeaux personnalisés à Dakar pour chaque occasion.",
  path: "/occasions",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Occasions" }]}
        eyebrow="Moments qui comptent"
        badge={`${occasions.length} occasions`}
        title="Une occasion,"
        accent="des pistes."
        lead="Pas un catalogue figé : quelques idées pour démarrer. Choisissez une occasion, le créateur de cadeau s’ouvre avec elle déjà sélectionnée."
        personalize
      >
        <nav aria-label="Accès rapide aux occasions" className="mt-7 flex flex-wrap gap-2">
          {occasions.map((o) => (
            <a
              key={o.slug}
              href={`#${o.slug}`}
              className="inline-flex min-h-9 items-center rounded-full border border-white/20 bg-white/6 px-3.5 text-xs text-white/88 backdrop-blur-sm transition-colors hover:border-[#f3d9b1] hover:bg-[#f3d9b1] hover:text-[#3b0b13]"
            >
              {o.nom}
            </a>
          ))}
        </nav>
      </PageHeader>

      <section className="bg-blanc py-16 md:py-24">
        <div className="shell space-y-5">
          {occasions.map((o, idx) => (
            <Reveal key={o.slug}>
              <article
                id={o.slug}
                className="grid scroll-mt-28 gap-6 rounded-[20px] border border-bordeaux/12 bg-bordeaux/[0.02] p-6 transition-colors hover:border-bordeaux/30 sm:p-8 md:grid-cols-[minmax(0,22rem)_1fr_auto] md:items-center md:gap-10"
              >
                <div>
                  <span className="font-serif text-sm italic text-taupe">
                    {String(idx + 1).padStart(2, "0")} / {String(occasions.length).padStart(2, "0")}
                  </span>
                  <h2 className="mt-1 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.06] text-bordeaux">
                    {o.nom}
                  </h2>
                  <p className="mt-3 font-serif text-lg italic text-brun/90">« {o.phrase} »</p>
                </div>

                <div>
                  <ul className="space-y-2">
                    {o.idees.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-[0.95rem]">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[#D4AF7C]" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-taupe">
                    <span>Univers liés :</span>
                    {o.univers.map((s) => {
                      const u = getUnivers(s);
                      return u ? (
                        <Link
                          key={s}
                          href={`/nos-creations/${s}`}
                          className="rounded-full border border-bordeaux/18 bg-blanc px-3 py-1 text-bordeaux transition-colors hover:bg-bordeaux hover:text-white"
                        >
                          {u.nom}
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2 md:items-end">
                  <Link href={`/creer-mon-cadeau?occasion=${o.slug}`} className="btn btn-primary whitespace-nowrap">
                    Créer pour cette occasion →
                  </Link>
                  <Link href={`/idees-cadeaux?occasion=${o.slug}`} className="link text-xs">
                    Voir les idées illustrées
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
