import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { BrandMotif } from "@/components/ui/BrandWatermark";
import { IdeesHeroStage } from "@/components/idees/IdeesHeroStage";
import { TrouveurCadeau } from "@/components/idees/TrouveurCadeau";
import { idees } from "@/data/idees";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Idées cadeaux à Dakar pour elle, lui et les enfants",
  description:
    "Idées cadeaux pour elle, pour lui, les enfants, un couple ou l’entreprise : anniversaire, mariage, naissance, fêtes. Composés sur commande à Dakar.",
  path: "/idees-cadeaux",
});

const raccourcis = [
  { label: "Pour elle", href: "/idees-cadeaux?pour=elle#catalogue-idees" },
  { label: "Pour lui", href: "/idees-cadeaux?pour=lui#catalogue-idees" },
  { label: "Romantique", href: "/idees-cadeaux?occasion=amour-et-couple#catalogue-idees" },
  { label: "Mariage", href: "/idees-cadeaux?occasion=mariage#catalogue-idees" },
  { label: "Fête des mères", href: "/idees-cadeaux?occasion=fete-des-meres#catalogue-idees" },
  { label: "Entreprise", href: "/idees-cadeaux?pour=entreprise#catalogue-idees" },
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        tone="bordeaux"
        crumbs={[{ label: "Idées cadeaux" }]}
        eyebrow="Concierge sur commande"
        badge={`${idees.length} compositions`}
        title="Des idées"
        accent="pour chacun."
        lead="Filtrez par destinataire, par occasion ou par mot-clé — ou laissez notre muse choisir pour vous. Chaque idée est entièrement adaptée à la personne et à votre budget."
        personalize
        aside={<IdeesHeroStage />}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#catalogue-idees"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
          >
            Explorer les {idees.length} idées ↓
          </a>
          <Link href="/creer-mon-cadeau" className="btn btn-ghost">
            J’ai déjà une idée libre
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-[0.68rem] uppercase tracking-[0.16em] text-[#f3d9b1]/80">Accès rapide :</span>
          {raccourcis.map((r) => (
            <Link
              key={r.label}
              href={r.href}
              className="rounded-full border border-white/20 bg-white/6 px-3 py-1 text-xs text-white/88 transition-colors hover:border-[#f3d9b1] hover:bg-[#f3d9b1] hover:text-[#3b0b13]"
            >
              {r.label}
            </Link>
          ))}
        </div>
      </PageHeader>

      <section id="catalogue-idees" className="relative overflow-hidden bg-blanc py-14 md:py-20">
        <BrandMotif tone="light" />
        <div className="shell relative">
          <TrouveurCadeau syncUrl />
        </div>
      </section>
    </main>
  );
}
