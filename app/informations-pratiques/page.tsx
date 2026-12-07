import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Informations pratiques",
  description: "Commande, paiement, remise et délais : ce qui est défini et ce qui reste à confirmer chez Moriah Gift.",
  path: "/informations-pratiques",
});

const lignes = [
  { t: "Commande", etat: "Défini", d: "Par le créateur de cadeau ou directement sur WhatsApp. Une proposition vous est faite avant tout engagement." },
  { t: "Personnalisation", etat: "Défini", d: "Confirmée avec vous avant d’être lancée : texte, écriture, motif, couleurs." },
  { t: "Paiement", etat: "À confirmer", d: "Modalités en cours de définition (paiement à la commande, Wave, Orange Money… à préciser)." },
  { t: "Remise et livraison", etat: "À confirmer", d: "Zones desservies, frais et délais seront publiés avant la mise en ligne." },
  { t: "Délais de préparation", etat: "Au cas par cas", d: "Indiqués au moment de la demande selon la composition." },
  { t: "Conditions de vente", etat: "À rédiger", d: "Document en préparation." },
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader title="Informations pratiques" lead="Ce qui est déjà défini, et ce qui le sera avant le lancement officiel. Aucune promesse que Moriah Gift ne peut pas encore tenir." />
      <section className="bg-blanc pb-24 md:pb-32">
        <div className="shell max-w-[60rem]">
          <dl className="border-t border-brun/15">
            {lignes.map((l) => (
              <div key={l.t} className="grid gap-2 border-b border-brun/15 py-6 md:grid-cols-[14rem_8rem_1fr] md:gap-6">
                <dt className="font-serif text-xl text-bordeaux">{l.t}</dt>
                <dd className={`text-sm ${l.etat === "Défini" ? "text-brun" : "text-taupe"}`}>{l.etat}</dd>
                <dd>{l.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
