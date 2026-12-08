import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { GiftCreator } from "@/components/creator/GiftCreator";
import { whatsappDisplay } from "@/data/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Créer un cadeau personnalisé sur mesure",
  description: "Créez votre cadeau personnalisé à Dakar : la personne, l’occasion, votre budget. Moriah Gift vous propose une composition sur mesure, à valider sur WhatsApp.",
  path: "/creer-mon-cadeau",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Créer mon cadeau" }]}
        eyebrow="L’Atelier sur mesure"
        badge="7 étapes · Sans engagement"
        title="Racontez-nous"
        accent="la personne."
        lead="Sept étapes courtes, aucune obligation. À la fin, votre demande est rédigée automatiquement : vous la relisez, vous la modifiez, puis vous l’envoyez directement à Moriah Gift."
        personalize
        aside={
          <div className="rounded-[18px] border border-[#f3d9b1]/25 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
            <p className="text-[0.7rem] uppercase tracking-[0.18em] text-[#f3d9b1]">Comment ça fonctionne</p>
            <ul className="mt-3.5 space-y-2 text-sm text-white/84">
              <li className="flex items-start gap-2.5">
                <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#f3d9b1]" />
                <span>Votre brouillon reste enregistré dans l’onglet pendant la saisie.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#f3d9b1]" />
                <span>Envoi en un clic sur WhatsApp ({whatsappDisplay}) ou copie du récapitulatif.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#f3d9b1]" />
                <span>Aucune commande n’est lancée sans votre accord explicite.</span>
              </li>
            </ul>
          </div>
        }
      />

      <section className="bg-blanc py-14 md:py-20">
        <div className="shell">
          <Suspense
            fallback={
              <p className="text-taupe">
                Le créateur de cadeau s’affiche avec JavaScript. Vous pouvez aussi nous écrire depuis la page Contact.
              </p>
            }
          >
            <GiftCreator />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
