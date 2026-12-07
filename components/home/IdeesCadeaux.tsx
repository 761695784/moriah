import Link from "next/link";
import { TrouveurCadeau } from "@/components/idees/TrouveurCadeau";

/** Accueil : « À chacun son cadeau » — idées filtrées par destinataire et par occasion. */
export function IdeesCadeaux() {
  return (
    <section data-header-dark aria-labelledby="titre-idees" className="on-dark relative overflow-hidden bg-bordeaux py-24 md:py-32">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_60%_at_20%_0%,#9b1d33_0%,#801624_45%,#5a0f1c_100%)]" />
      <div className="shell relative">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:items-end">
          <h2 id="titre-idees" className="t-1">
            À chacun son cadeau.
          </h2>
          <div>
            <p>
              Une maman, un collègue, un enfant, deux amoureux ; un anniversaire, une naissance, une surprise sans raison. Choisissez pour qui et pour quelle occasion : Moriah Gift compose le cadeau sur commande.
            </p>
            <Link href="/nos-creations" className="link mt-3 inline-block text-sm">
              Ou parcourir nos univers
            </Link>
          </div>
        </div>
        <div className="mt-12">
          <TrouveurCadeau tone="dark" limit={8} flip />
        </div>
      </div>
    </section>
  );
}
