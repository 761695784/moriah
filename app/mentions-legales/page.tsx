import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales",
  path: "/mentions-legales",
  description: "Mentions légales du site Moriah Gift.",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Mentions légales" }]}
        eyebrow="Cadre légal"
        title="Mentions"
        accent="légales."
        lead="Page en cours de complément avec les informations officielles de l’entreprise."
      />
      <section className="bg-blanc py-16 md:py-24">
        <div className="shell max-w-[50rem] space-y-6">
          {[
            ["Éditeur du site", "Moriah Gift — Dieuppeul, près de l’Université Dakar Bourguiba, Dakar, Sénégal · contact@moriahgifts.com · +221 77 309 67 27."],
            ["Hébergement", "Informations d’hébergement disponibles sur demande."],
            ["Conception et réalisation", "Majeli Connect (majeliconnect.com), Dakar."],
            ["Propriété intellectuelle", "Le logo, les créations et l’identité de Moriah Gift appartiennent à Moriah Gift. Les vidéos de la page Réalisations sont publiées avec l’accord des personnes concernées."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-[16px] border border-bordeaux/12 bg-bordeaux/[0.02] p-6">
              <h2 className="font-serif text-2xl text-bordeaux">{t}</h2>
              <p className="mt-2.5 leading-relaxed text-brun/85">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
