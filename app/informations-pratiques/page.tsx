import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Commande, remise et délais",
  description: "Commander un cadeau personnalisé chez Moriah Gift à Dakar : demande, proposition, validation. Paiement, remise et délais précisés à chaque commande.",
  path: "/informations-pratiques",
});

const lignes = [
  { t: "Commande", etat: "Défini", d: "Par le créateur de cadeau ou directement sur WhatsApp. Une proposition vous est faite avant tout engagement." },
  { t: "Personnalisation", etat: "Défini", d: "Confirmée avec vous avant d’être lancée : texte, écriture, motif, couleurs." },
  { t: "Paiement", etat: "À confirmer", d: "Modalités en cours de définition (paiement à la commande, Wave, Orange Money… à préciser)." },
  { t: "Remise et livraison", etat: "À confirmer", d: "Zones desservies, frais et délais : précisés au moment de votre demande, en attendant leur publication ici." },
  { t: "Délais de préparation", etat: "Au cas par cas", d: "Indiqués au moment de la demande selon la composition." },
  { t: "Conditions de vente", etat: "À rédiger", d: "Document en préparation." },
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Informations pratiques" }]}
        eyebrow="Fonctionnement de l’atelier"
        badge="Transparence totale"
        title="Informations"
        accent="pratiques."
        lead="Ce qui est déjà défini, et ce qui le sera avant le lancement officiel. Aucune promesse que Moriah Gift ne peut pas encore tenir."
      />

      <section className="bg-blanc py-16 md:py-24">
        <div className="shell max-w-[60rem]">
          <Reveal>
            <dl className="space-y-3">
              {lignes.map((l) => {
                const defini = l.etat === "Défini";
                return (
                  <div
                    key={l.t}
                    className="grid gap-3 rounded-[16px] border border-bordeaux/14 bg-bordeaux/[0.02] p-6 md:grid-cols-[14rem_9rem_1fr] md:items-center md:gap-6"
                  >
                    <dt className="font-serif text-2xl text-bordeaux">{l.t}</dt>
                    <dd>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          defini
                            ? "bg-bordeaux text-white"
                            : "border border-brun/20 bg-blanc text-taupe"
                        }`}
                      >
                        {l.etat}
                      </span>
                    </dd>
                    <dd className="text-[0.95rem] leading-relaxed text-brun/85">{l.d}</dd>
                  </div>
                );
              })}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-brun/15 pt-8">
              <Link href="/faq" className="link text-sm">
                Consulter les questions fréquentes →
              </Link>
              <Link href="/creer-mon-cadeau" className="btn btn-primary">
                Décrire mon cadeau →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
