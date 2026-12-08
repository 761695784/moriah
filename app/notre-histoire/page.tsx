import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Notre histoire, une maison de cadeaux à Dakar",
  description:
    "Fondée à Dakar par Elisabeth Aissatou LEYE, Moriah Gift transforme chaque intention en cadeau personnalisé, physique ou numérique. Découvrez son histoire.",
  path: "/notre-histoire",
});

const valeurs = [
  { nom: "Créativité", texte: "Donner vie à des idées, même quand elles sortent de l’ordinaire." },
  { nom: "Émotion", texte: "Penser d’abord à ce que la personne ressentira en ouvrant." },
  { nom: "Personnalisation", texte: "Partir de la personne, pas d’un catalogue." },
  { nom: "Authenticité", texte: "Montrer ce qui est vraiment fait, et dire ce qui ne l’est pas encore." },
];

const pourquoiNous = [
  {
    titre: "Répondre au manque d’idées et de temps",
    texte: "Vous racontez la personne et votre budget : nous cherchons, sélectionnons et assemblons pour vous.",
  },
  {
    titre: "Des attentions vraiment uniques",
    texte: "Gravure nominative, compositions sur mesure, mots manuscrits ou pages numériques dédiées.",
  },
  {
    titre: "Un accompagnement humain jusqu’à validation",
    texte: "Chaque proposition est confirmée avec vous sur WhatsApp avant tout achat ou préparation.",
  },
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Notre histoire" }]}
        eyebrow="Une histoire, une inspiration, une intention"
        badge="Offrir avec du sens"
        title="Faire plaisir"
        accent="autrement."
        lead="Fondée à Dakar par Elisabeth Aissatou LEYE, Moriah Gift réunit sens du don, créativité et sur-mesure pour transformer chaque intention en une attention véritablement unique."
      />

      {/* Genèse & Portrait réel de la fondatrice */}
      <section className="bg-blanc py-20 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-12 md:items-center md:gap-14">
          {/* Portrait de la fondatrice */}
          <Reveal className="md:col-span-5">
            <figure className="relative overflow-hidden rounded-[22px] border border-bordeaux/15 bg-bordeaux-nuit shadow-[0_28px_70px_-28px_rgba(59,11,19,0.45)]">
              <div className="aspect-[4/5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/brand/fondatrice-s.webp"
                  srcSet="/assets/brand/fondatrice-s.webp 640w, /assets/brand/fondatrice.webp 1122w"
                  sizes="(max-width: 767px) 92vw, 38vw"
                  alt="Portrait d’Elisabeth Aissatou LEYE, fondatrice de Moriah Gift"
                  className="size-full object-cover object-top"
                />
              </div>
              <figcaption className="on-dark flex flex-wrap items-center justify-between gap-2 bg-bordeaux-nuit px-5 py-4 text-xs">
                <span className="font-serif text-base italic text-[#f3d9b1]">Elisabeth Aissatou LEYE</span>
                <span className="uppercase tracking-[0.14em] text-white/75">Fondatrice · Moriah Gift</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Récit fusionné : besoin concret + origine du nom Moriah (ton éditorial professionnel, sans « je ») */}
          <Reveal delay={0.08} className="space-y-5 text-[1.04rem] leading-relaxed text-brun/90 md:col-span-7">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-taupe">
              Un mot autour de la fondatrice · Offrir avec du sens
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.06] text-bordeaux">
              Transformer une intention en <em className="italic">émotion durable.</em>
            </h2>
            <p>
              Moriah Gift est né d’une passion pour la créativité et d’un besoin vécu au quotidien : lorsqu’une occasion compte — un anniversaire, un mariage, une réussite ou un simple merci — chacun souhaite offrir un cadeau qui touche réellement. Pourtant, faute d’idées, de temps ou d’un atelier capable de tout orchestrer sur mesure, le geste se réduit trop souvent à un présent ordinaire.
            </p>
            <p>
              Fondée à Dakar par <strong>Elisabeth Aissatou LEYE</strong>, la maison porte un nom profondément symbolique : <strong>Moriah</strong>, en référence au mont Moriah du récit biblique d’Abraham et Isaac. Marquée par le don, le sacrifice et la foi, cette histoire fonde toute la philosophie de la marque : l’action d’offrir est bien plus qu’un simple geste, elle est l’expression de quelque chose de précieux.
            </p>
            <p>
              À travers Moriah Gift, chaque idée prend vie sous forme de créations personnalisées et d’expériences uniques, physiques comme numériques — objets gravés, coffrets sur mesure, lettres à ouvrir, sites web personnalisés d’invitation de mariage et pages souvenirs — entièrement pensées autour de la personne et de votre budget.
            </p>

            <blockquote className="rounded-[16px] border border-bordeaux/14 bg-bordeaux/[0.03] px-6 py-5">
              <p className="font-serif text-xl italic leading-snug text-bordeaux sm:text-2xl">
                « Au-delà de ce que l’on offre, c’est l’intention qui donne toute sa valeur au cadeau. »
              </p>
              <footer className="mt-2.5 text-xs uppercase tracking-[0.16em] text-taupe">
                Elisabeth Aissatou LEYE — Fondatrice de Moriah Gift
              </footer>
            </blockquote>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/nos-realisations" className="btn btn-primary">
                Voir nos réalisations →
              </Link>
              <Link href="/creer-mon-cadeau" className="btn btn-ghost">
                Parler de votre idée
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Valeur ajoutée : Pourquoi nous choisir */}
        <div className="shell mt-20 border-t border-brun/15 pt-16">
          <Reveal>
            <p className="text-[0.72rem] uppercase tracking-[0.2em] text-taupe">Notre valeur ajoutée</p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.6rem)] text-bordeaux">
              Pourquoi nous choisir
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {pourquoiNous.map((item, idx) => (
                <article
                  key={item.titre}
                  className="rounded-[18px] border border-bordeaux/14 bg-bordeaux/[0.025] p-6"
                >
                  <span className="font-serif text-xl italic text-[#D4AF7C]">0{idx + 1}</span>
                  <h3 className="mt-3 font-serif text-xl text-bordeaux">{item.titre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brun/85">{item.texte}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section data-header-dark className="on-dark relative overflow-hidden bg-bordeaux py-20 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_75%_at_18%_15%,#9b1d33_0%,#801624_48%,#470a15_100%)]"
        />
        <div className="shell relative">
          <Reveal>
            <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[#f3d9b1]">Nos repères</p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] text-white">
              Ce qui guide <em className="italic text-[#f3d9b1]">chaque cadeau.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {valeurs.map((v, i) => (
                <div
                  key={v.nom}
                  className="rounded-[18px] border border-[#f3d9b1]/22 bg-bordeaux-nuit/50 p-6 backdrop-blur-sm"
                >
                  <span className="font-serif text-2xl italic text-[#f3d9b1]">0{i + 1}</span>
                  <dt className="mt-3 font-serif text-2xl text-white">{v.nom}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/80">{v.texte}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/15 pt-10 md:flex-row md:items-end">
              <p className="max-w-[38rem] font-serif text-[clamp(1.75rem,3.6vw,3rem)] italic leading-tight text-[#f3d9b1]">
                « Bien plus qu’un cadeau, une attention qui vous ressemble. »
              </p>
              <Link
                href="/creer-mon-cadeau"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
              >
                Imaginer un cadeau <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
