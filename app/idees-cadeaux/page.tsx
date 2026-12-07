import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { TrouveurCadeau } from "@/components/idees/TrouveurCadeau";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Idées cadeaux",
  description:
    "Idées de cadeaux pour elle, pour lui, pour les enfants, un couple, les parents ou l’entreprise : anniversaire, surprise, mariage, naissance, fêtes. Composés sur commande à Dakar.",
  path: "/idees-cadeaux",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        title="Des idées pour chacun."
        lead="Filtrez par personne et par occasion. Chaque idée est un point de départ : Moriah Gift l’adapte à la personne et à votre budget, puis prépare le cadeau sur commande."
      />
      <section className="bg-blanc pb-24 md:pb-32">
        <div className="shell">
          <TrouveurCadeau syncUrl />
        </div>
      </section>
    </main>
  );
}
