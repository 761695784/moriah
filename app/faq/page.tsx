import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo/schema";

export const metadata: Metadata = pageMetadata({
  title: "FAQ : commander un cadeau personnalisé",
  description: "Comment commander un cadeau personnalisé à Dakar, que peut-on graver, comment fixer son budget : les réponses aux questions fréquentes sur Moriah Gift.",
  path: "/faq",
});

/** Réponses limitées à ce qui est confirmé ; le reste renvoie explicitement à une confirmation. */
const faq = [
  { q: "Comment passer une demande ?", r: "Avec le créateur de cadeau : vous décrivez la personne, l’occasion et votre budget, puis vous envoyez le récapitulatif à Moriah Gift. Vous recevez une proposition avant tout engagement." },
  { q: "Le budget que j’indique est-il un prix ?", r: "Non. C’est le montant que vous souhaitez consacrer. Moriah Gift vous propose une composition adaptée et vous confirme le prix." },
  { q: "Que peut-on personnaliser ?", r: "Moriah Gift a déjà personnalisé des carnets, gourdes et stylos (prénom, motif) ainsi que des mugs. Les possibilités exactes dépendent des objets disponibles et vous sont confirmées." },
  { q: "Les visuels du site sont-ils exactement identiques à ma commande ?", r: "Chaque cadeau est préparé sur commande selon votre budget et vos envies : nous vous confirmons les modèles exacts et les personnalisations avant la préparation. Nos réalisations en vidéo montrent aussi des commandes déjà livrées." },
  { q: "Quels sont les délais ?", r: "Ils dépendent de la composition et de la personnalisation. Moriah Gift vous les indique au moment de la demande." },
  { q: "Livrez-vous ? Comment payer ?", r: "Les zones de remise, les frais et les moyens de paiement sont en cours de définition : Moriah Gift vous les précise au moment de votre demande." },
  { q: "Puis-je proposer une idée qui n’est pas sur le site ?", r: "Oui, c’est même l’esprit de Moriah Gift. Décrivez-la dans le créateur, à l’étape des goûts ou des précisions." },
  { q: "Les cadeaux numériques sont-ils disponibles ?", r: "Ils sont en préparation. Vous pouvez déjà essayer la démonstration de lettre à ouvrir et nous faire part de votre idée." },
];

export default function Page() {
  return (
    <main id="contenu">
      <JsonLd data={faqSchema(faq)} />
      <PageHeader
        crumbs={[{ label: "Questions fréquentes" }]}
        eyebrow="Transparence & repères"
        badge={`${faq.length} réponses claires`}
        title="Questions"
        accent="fréquentes."
        lead="Tout ce qui est déjà défini sur la façon dont Moriah Gift compose vos cadeaux — et ce qui se confirme avec vous à chaque demande."
      />

      <section className="bg-blanc py-16 md:py-24">
        <div className="shell max-w-[54rem]">
          <Reveal>
            <div className="space-y-3">
              {faq.map((f, idx) => (
                <details
                  key={f.q}
                  className="group rounded-[16px] border border-bordeaux/14 bg-bordeaux/[0.02] px-5 transition-colors hover:border-bordeaux/30 open:border-bordeaux/35 open:bg-blanc open:shadow-[0_14px_38px_-26px_rgba(59,11,19,0.28)] sm:px-7"
                >
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-xl text-bordeaux [&::-webkit-details-marker]:hidden sm:text-2xl">
                    <span className="flex items-baseline gap-3">
                      <span className="font-serif text-sm italic text-taupe">0{idx + 1}</span>
                      <span>{f.q}</span>
                    </span>
                    <span
                      aria-hidden
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-bordeaux/20 text-lg leading-none text-bordeaux transition-transform duration-300 group-open:rotate-45 group-open:bg-bordeaux group-open:text-white"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-[44rem] pb-6 pl-0 text-[0.96rem] leading-relaxed text-brun/85 sm:pl-8">
                    {f.r}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[18px] border border-bordeaux/15 bg-bordeaux/[0.03] p-6 sm:p-8">
              <div>
                <p className="font-serif text-2xl text-bordeaux">Une autre question ?</p>
                <p className="mt-1 text-sm text-brun/80">
                  Écrivez-nous directement ou commencez à décrire votre idée sans engagement.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Nous écrire →
                </Link>
                <Link href="/creer-mon-cadeau" className="btn btn-ghost">
                  Créer mon cadeau
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
