import { Suspense } from "react";
import type { Metadata } from "next";
import { GiftCreator } from "@/components/creator/GiftCreator";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Créer mon cadeau",
  description: "Décrivez la personne, l’occasion et votre budget : Moriah Gift vous propose une composition sur mesure. Votre demande est prête à envoyer sur WhatsApp.",
  path: "/creer-mon-cadeau",
});

export default function Page() {
  return (
    <main id="contenu" className="bg-blanc pb-24 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+5rem)]">
      <div className="shell">
        <header className="mb-12 max-w-[44rem] md:mb-16">
          <h1 className="t-1">Racontez-nous la personne.</h1>
          <p className="lead mt-5">Sept étapes courtes, aucune obligation. À la fin, votre demande est rédigée : vous la relisez, vous la modifiez, puis vous l’envoyez à Moriah Gift.</p>
        </header>
        <Suspense fallback={<p className="text-taupe">Le créateur de cadeau s’affiche avec JavaScript. Vous pouvez aussi nous écrire depuis la page Contact.</p>}>
          <GiftCreator />
        </Suspense>
      </div>
    </main>
  );
}
