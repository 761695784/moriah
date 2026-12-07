import type { Metadata } from "next";
import Link from "next/link";
import { LetterDemo } from "@/components/digital/LetterDemo";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Démonstration de lettre numérique",
  description: "Écrivez une lettre et vivez son ouverture : une démonstration du cadeau numérique imaginé par Moriah Gift.",
  path: "/cadeaux-numeriques/demo",
});

export default function Page() {
  return (
    <main id="contenu" className="on-dark bg-bordeaux-nuit pb-24 pt-[calc(var(--header-h)+3rem)] text-blanc/85 md:pb-32 md:pt-[calc(var(--header-h)+5rem)]">
      <div className="shell">
        <nav aria-label="Fil d’Ariane" className="text-sm text-blanc/60">
          <Link href="/cadeaux-numeriques" className="hover:text-blanc">
            Cadeaux numériques
          </Link>
          <span aria-hidden> / </span>
          <span aria-current="page">Démonstration</span>
        </nav>
        <h1 className="t-1 mt-4 max-w-[18ch] text-blanc">Écrivez-la. Puis ouvrez-la comme elle l’ouvrira.</h1>
        <p className="lead mt-5 max-w-[38rem]">La personne reçoit un lien ou un QR code. Elle brise le cachet, la lettre se déplie, les souvenirs apparaissent.</p>
        <div className="mt-14">
          <LetterDemo />
        </div>
      </div>
    </main>
  );
}
