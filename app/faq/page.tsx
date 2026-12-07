import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Questions fréquentes",
  description: "Comment commander, personnaliser, choisir un budget : les réponses aux questions fréquentes sur Moriah Gift.",
  path: "/faq",
});

/** Réponses limitées à ce qui est confirmé ; le reste renvoie explicitement à une confirmation. */
const faq = [
  { q: "Comment passer une demande ?", r: "Avec le créateur de cadeau : vous décrivez la personne, l’occasion et votre budget, puis vous envoyez le récapitulatif à Moriah Gift. Vous recevez une proposition avant tout engagement." },
  { q: "Le budget que j’indique est-il un prix ?", r: "Non. C’est le montant que vous souhaitez consacrer. Moriah Gift vous propose une composition adaptée et vous confirme le prix." },
  { q: "Que peut-on personnaliser ?", r: "Moriah Gift a déjà personnalisé des carnets, gourdes et stylos (prénom, motif) ainsi que des mugs. Les possibilités exactes dépendent des objets disponibles et vous sont confirmées." },
  { q: "Les visuels du site sont-ils les produits vendus ?", r: "Les images marquées « visuel d’inspiration » illustrent des possibilités. Les vraies réalisations sont présentées dans la page Réalisations, en vidéo." },
  { q: "Quels sont les délais ?", r: "Ils dépendent de la composition et de la personnalisation. Moriah Gift vous les indique au moment de la demande." },
  { q: "Livrez-vous ? Comment payer ?", r: "Les zones de remise, les frais et les moyens de paiement sont en cours de définition et seront précisés avant la mise en ligne du site." },
  { q: "Puis-je proposer une idée qui n’est pas sur le site ?", r: "Oui, c’est même l’esprit de Moriah Gift. Décrivez-la dans le créateur, à l’étape des goûts ou des précisions." },
  { q: "Les cadeaux numériques sont-ils disponibles ?", r: "Ils sont en préparation. Vous pouvez déjà essayer la démonstration de lettre à ouvrir et nous faire part de votre idée." },
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader title="Questions fréquentes" />
      <section className="bg-blanc pb-24 md:pb-32">
        <div className="shell max-w-[52rem]">
          <div className="border-t border-brun/15">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-brun/15">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-serif text-xl text-bordeaux [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-2xl transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[44rem] pb-6">{f.r}</p>
              </details>
            ))}
          </div>
          <p className="mt-10">
            Une autre question ?{" "}
            <Link href="/contact" className="link">
              Écrivez-nous
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
