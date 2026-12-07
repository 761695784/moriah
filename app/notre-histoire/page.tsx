import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Notre histoire",
  description: "Moriah Gift est né d’une idée simple : permettre à chacun de faire plaisir autrement, avec des cadeaux qui ont un sens pour la personne qui les reçoit.",
  path: "/notre-histoire",
});

const valeurs = [
  { nom: "Créativité", texte: "Donner vie à des idées, même quand elles sortent de l’ordinaire." },
  { nom: "Émotion", texte: "Penser d’abord à ce que la personne ressentira en ouvrant." },
  { nom: "Personnalisation", texte: "Partir de la personne, pas d’un catalogue." },
  { nom: "Authenticité", texte: "Montrer ce qui est vraiment fait, et dire ce qui ne l’est pas encore." },
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        title="Faire plaisir autrement."
        lead="Trouver un cadeau qui touche vraiment n’est pas toujours simple. On manque d’idées, ou on en a une sans savoir comment la réaliser. Moriah Gift est né pour ça : partir d’une idée, d’un souvenir ou d’une envie, et en faire une attention unique."
      />
      <section className="bg-blanc pb-20 md:pb-28">
        <div className="shell grid gap-12 md:grid-cols-2 md:gap-20">
          <div className="space-y-5 text-[1.1rem]">
            <p>Moriah Gift est une jeune marque de Dakar. Elle a commencé avec deux premières commandes : un coffret gravé autour de la musique, et une composition offerte à une jeune femme. Deux histoires, deux façons de dire « je pense à toi ».</p>
            <p>Sa vision dépasse le coffret : objets personnalisés, souvenirs, et bientôt des cadeaux numériques. Toujours avec la même question au départ : qui est la personne qui va ouvrir ce cadeau ?</p>
            <Link href="/nos-realisations" className="link inline-block">
              Voir les premières réalisations
            </Link>
          </div>
          <aside className="rounded-[4px] border border-bordeaux/15 p-8">
            <h2 className="t-3">La fondatrice</h2>
            <p className="mt-4">Cette section accueillera la présentation de la fondatrice, rédigée avec elle : son parcours, ce qui l’a menée à créer Moriah Gift, et une photo si elle le souhaite.</p>
            <p className="mt-4 text-sm text-taupe">Contenu à compléter avant publication : aucune information personnelle n’a été inventée.</p>
          </aside>
        </div>
      </section>
      <section className="on-dark bg-bordeaux py-20 md:py-28">
        <div className="shell">
          <h2 className="t-2">Ce qui guide chaque cadeau</h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {valeurs.map((v) => (
              <div key={v.nom} className="border-t border-brun/20 pt-5">
                <dt className="font-serif text-2xl text-bordeaux">{v.nom}</dt>
                <dd className="mt-2">{v.texte}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-16 font-serif text-[clamp(1.8rem,4vw,3.2rem)] italic leading-tight text-bordeaux">Bien plus qu’un cadeau, une attention qui vous ressemble.</p>
        </div>
      </section>
    </main>
  );
}
