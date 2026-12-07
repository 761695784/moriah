import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { InspirationImage } from "@/components/ui/InspirationImage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cadeaux d’entreprise",
  description: "Objets personnalisés, coffrets collaborateurs, cadeaux de remerciement et attentions événementielles : étudions ensemble votre demande.",
  path: "/entreprises",
});

const pistes = [
  { t: "Objets personnalisés", d: "Carnets, mugs, gourdes, stylos au nom de chaque collaborateur ou aux couleurs d’un événement." },
  { t: "Coffrets collaborateurs", d: "Pour un accueil, une fin d’année, un anniversaire d’équipe." },
  { t: "Cadeaux de remerciement", d: "Pour des clients, des partenaires, des intervenants." },
  { t: "Attentions événementielles", d: "Pour les invités d’un séminaire, d’un lancement, d’une cérémonie." },
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        title="Pour vos équipes, vos clients, vos invités."
        lead="Moriah Gift peut étudier des demandes professionnelles. Les quantités, délais et personnalisations possibles se définissent ensemble, au cas par cas."
        aside={<InspirationImage src="/assets/objets/coffret-masculin" alt="Coffret ivoire garni d’un carnet, d’une gourde et d’un stylo" sizes="(max-width: 1023px) 100vw, 35vw" />}
      />
      <section className="bg-blanc pb-20 md:pb-28">
        <div className="shell">
          <ul className="grid gap-8 border-t border-brun/15 pt-10 sm:grid-cols-2">
            {pistes.map((p) => (
              <li key={p.t}>
                <h2 className="t-3">{p.t}</h2>
                <p className="mt-2 max-w-[30rem]">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="on-dark bg-bordeaux py-20 md:py-28">
        <div className="shell grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="t-2">Pour préparer votre demande</h2>
            <p className="mt-4 max-w-[30rem]">Indiquez dans votre message :</p>
            <ul className="mt-4 space-y-1.5">
              {["le nom de votre structure", "l’occasion et la date", "le nombre de cadeaux", "le budget par cadeau ou global", "les personnalisations souhaitées (logo, prénoms…)"].map((x) => (
                <li key={x} className="before:mr-3 before:text-champagne before:content-['—']">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:self-end">
            <p className="text-sm text-taupe">Moriah Gift débute et ne présente pas encore de références professionnelles : chaque demande est étudiée avec soin, sans engagement.</p>
            <Link href="/creer-mon-cadeau?occasion=evenements-professionnels" className="btn btn-primary mt-6">
              Décrire ma demande
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
