import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { occasions } from "@/data/occasions";
import { getUnivers } from "@/data/univers";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Idées par occasion",
  description: "Anniversaire, amour, mariage, remerciement, fêtes, événements professionnels : des pistes de cadeaux personnalisés pour chaque occasion.",
  path: "/occasions",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader title="Une occasion, des pistes." lead="Pas un catalogue : quelques idées pour démarrer. Choisissez une occasion, le créateur de cadeau s’ouvre avec elle déjà sélectionnée." />
      <section className="bg-blanc pb-24 md:pb-32">
        <div className="shell">
          <nav aria-label="Occasions" className="mb-12 flex flex-wrap gap-2">
            {occasions.map((o) => (
              <a key={o.slug} href={`#${o.slug}`} className="inline-flex min-h-11 items-center rounded-full px-4 shadow-[inset_0_0_0_1px_rgb(93_64_55/0.25)] hover:bg-bordeaux hover:text-blanc">
                {o.nom}
              </a>
            ))}
          </nav>
          <div className="border-t border-brun/15">
            {occasions.map((o) => (
              <article key={o.slug} id={o.slug} className="grid scroll-mt-28 gap-6 border-b border-brun/15 py-10 md:grid-cols-[minmax(0,20rem)_1fr_auto] md:gap-10">
                <div>
                  <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.8rem)] leading-none text-bordeaux">{o.nom}</h2>
                  <p className="mt-3 text-brun/90">{o.phrase}</p>
                </div>
                <div>
                  <ul className="space-y-1.5">
                    {o.idees.map((i) => (
                      <li key={i} className="before:mr-3 before:text-champagne before:content-['—']">
                        {i}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-taupe">
                    Univers liés :{" "}
                    {o.univers.map((s, idx) => {
                      const u = getUnivers(s);
                      return u ? (
                        <span key={s}>
                          {idx > 0 && ", "}
                          <Link href={`/nos-creations/${s}`} className="link">
                            {u.nom}
                          </Link>
                        </span>
                      ) : null;
                    })}
                  </p>
                </div>
                <div className="md:self-center">
                  <Link href={`/creer-mon-cadeau?occasion=${o.slug}`} className="btn btn-ghost">
                    Créer pour cette occasion
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
