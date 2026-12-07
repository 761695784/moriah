import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité",
  path: "/politique-de-confidentialite",
  description: "Comment Moriah Gift traite les informations saisies sur son site.",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Confidentialité" }]}
        eyebrow="Données personnelles"
        title="Politique de"
        accent="confidentialité."
        lead="Version de travail, à valider avec Moriah Gift avant la mise en ligne."
      />
      <section className="bg-blanc py-16 md:py-24">
        <div className="shell max-w-[50rem] space-y-6">
          {[
            ["Ce que le site enregistre", "Le prénom saisi sur l’étiquette et votre brouillon de demande restent dans votre navigateur, pour la durée de l’onglet (stockage de session). Ils ne sont envoyés à aucun serveur."],
            ["Quand vous envoyez une demande", "Le récapitulatif est transmis par WhatsApp, à votre initiative. Les échanges sont alors soumis aux conditions de WhatsApp."],
            ["Mesure d’audience", "Aucun outil de mesure d’audience n’est installé à ce jour. Si un outil est ajouté, cette page sera mise à jour."],
            ["Vos droits", "Pour toute question sur vos données, contactez Moriah Gift à l’adresse contact@moriahgifts.com ou au +221 77 309 67 27 (Liberté 6 Conashap, Dakar)."],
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
