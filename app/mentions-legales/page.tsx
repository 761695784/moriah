import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({ title: "Mentions légales", path: "/mentions-legales", description: "Mentions légales du site Moriah Gift." });

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader title="Mentions légales" lead="Page à compléter avec les informations officielles de l’entreprise avant la mise en ligne." />
      <section className="bg-blanc pb-24">
        <div className="shell max-w-[46rem] space-y-8">
          {[
            ["Éditeur du site", "Raison sociale, forme juridique, adresse, NINEA / RCCM, responsable de la publication : à fournir par Moriah Gift."],
            ["Hébergement", "Nom et adresse de l’hébergeur : à définir lors du choix de l’hébergement."],
            ["Conception et réalisation", "Majeli Connect, Dakar."],
            ["Propriété intellectuelle", "Le logo et l’identité de Moriah Gift appartiennent à Moriah Gift. Les visuels marqués « visuel d’inspiration » sont des illustrations ; les vidéos de la page Réalisations sont publiées avec l’accord des personnes concernées."],
          ].map(([t, d]) => (
            <div key={t}>
              <h2 className="t-3">{t}</h2>
              <p className="mt-2">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
