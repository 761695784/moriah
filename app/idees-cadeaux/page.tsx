import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { TrouveurCadeau } from "@/components/idees/TrouveurCadeau";
import { idees } from "@/data/idees";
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
        tone="bordeaux"
        crumbs={[{ label: "Idées cadeaux" }]}
        eyebrow="Atelier d’inspiration"
        badge={`${idees.length} pistes sur commande`}
        title="Des idées"
        accent="pour chacun."
        lead="Filtrez par personne et par occasion, ou laissez le hasard vous souffler un coup de cœur. Chaque idée est un point de départ : Moriah Gift l’adapte à la personne et à votre budget."
        personalize
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/creer-mon-cadeau"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#f3d9b1] px-5 text-xs font-medium uppercase tracking-[0.14em] text-[#3b0b13] transition-colors hover:bg-white"
          >
            J’ai déjà mon idée <span aria-hidden>→</span>
          </Link>
          <Link href="/occasions" className="btn btn-ghost min-h-10 px-4 text-xs">
            Parcourir par occasion
          </Link>
        </div>
      </PageHeader>
      <section className="bg-blanc py-14 md:py-20">
        <div className="shell">
          <TrouveurCadeau syncUrl />
        </div>
      </section>
    </main>
  );
}
