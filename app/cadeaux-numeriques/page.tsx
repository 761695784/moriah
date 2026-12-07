import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cadeaux numériques",
  description: "Lettres à ouvrir, pages d’anniversaire, souvenirs en ligne : les cadeaux numériques que prépare Moriah Gift, à offrir par lien ou QR code.",
  path: "/cadeaux-numeriques",
});

const idees = [
  { titre: "La lettre à ouvrir", texte: "Une enveloppe scellée, une lettre qui se déplie, vos mots qui apparaissent un à un.", demo: true },
  { titre: "La page d’anniversaire", texte: "Une page à son nom, avec vos messages, vos photos et ceux de ses proches." },
  { titre: "La page souvenir", texte: "Un voyage, une rencontre, une année : une histoire racontée en images." },
  { titre: "La déclaration", texte: "Pour dire « je t’aime », « merci » ou « pardon » autrement." },
  { titre: "Le cadeau au QR code", texte: "Un QR code glissé dans un coffret physique, qui ouvre une surprise en ligne." },
];

const etapes = [
  "Vous choisissez la forme et vous nous confiez vos textes et photos.",
  "Moriah Gift compose la page à l’image de la personne.",
  "Vous relisez et validez avant l’envoi.",
  "Vous recevez un lien et, si vous le souhaitez, un QR code à offrir.",
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        title="Des cadeaux qui s’ouvrent avec un lien."
        lead="Pas une prestation technique : une attention, comme un coffret, mais qui se reçoit sur un téléphone. Ces offres sont en préparation ; leurs formules et leurs modalités seront confirmées avant leur commercialisation."
        aside={
          <figure className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/vie/cadeau-numerique-s.webp" srcSet="/assets/vie/cadeau-numerique-s.webp 800w, /assets/vie/cadeau-numerique.webp 1672w" sizes="(max-width: 1023px) 100vw, 40vw" alt="Une enveloppe scellée posée à côté d’un téléphone" className="aspect-[16/10] w-full rounded-[3px] object-cover" />
            <figcaption className="note-inspiration mt-2">Visuel d’inspiration</figcaption>
          </figure>
        }
      >
        <Link href="/cadeaux-numeriques/demo" className="btn btn-primary mt-8">
          Essayer la lettre à ouvrir
        </Link>
      </PageHeader>

      <section className="bg-blanc py-20 md:py-28">
        <div className="shell">
          <h2 className="t-2">Les formes possibles</h2>
          <ul className="mt-10 border-t border-brun/15">
            {idees.map((i) => (
              <li key={i.titre} className="grid gap-2 border-b border-brun/15 py-6 md:grid-cols-[minmax(0,22rem)_1fr_auto] md:items-baseline md:gap-8">
                <h3 className="font-serif text-2xl text-bordeaux">{i.titre}</h3>
                <p>{i.texte}</p>
                {i.demo ? (
                  <Link href="/cadeaux-numeriques/demo" className="link text-sm">
                    Démonstration
                  </Link>
                ) : (
                  <span className="text-sm text-taupe">En préparation</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-bordeaux py-20 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="t-2">Comment ça se passera</h2>
            <p className="mt-4 max-w-[30rem]">Certaines formes pourront être standardisées, d’autres demanderont un échange préalable et un devis. Ce déroulé sera confirmé au lancement de l’offre.</p>
          </div>
          <ol className="space-y-6">
            {etapes.map((e, i) => (
              <li key={e} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-brun/15 pt-4">
                <span className="font-serif text-2xl text-champagne">{i + 1}</span>
                <p>{e}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-blanc py-20">
        <div className="shell flex flex-wrap items-center justify-between gap-6">
          <h2 className="t-3 max-w-[30rem]">Vous avez déjà une idée de cadeau numérique ? Parlez-nous-en.</h2>
          <Link href="/creer-mon-cadeau?univers=numerique" className="btn btn-primary">
            Décrire mon idée
          </Link>
        </div>
      </section>
    </main>
  );
}
