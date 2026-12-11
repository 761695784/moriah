import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { BrandMotif, BrandWatermark } from "@/components/ui/BrandWatermark";
import { DigitalHeroStage } from "@/components/digital/DigitalHeroStage";
import { MariageDabaGate } from "@/components/realisations/MariageDabaGate";
import { MariageDabaShowcase } from "@/components/realisations/MariageDabaShowcase";
import { realisationNumerique } from "@/data/realisations";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cadeaux numériques : lettre, invitation, souvenirs",
  description:
    "Lettre à ouvrir, invitation de mariage en ligne, page d’anniversaire, album souvenir : des cadeaux numériques personnalisés à offrir par lien ou QR code.",
  path: "/cadeaux-numeriques",
});

const formesPhares = [
  {
    titre: "La lettre à ouvrir",
    texte:
      "Une enveloppe scellée à la cire, une lettre qui se déplie en 3D et vos mots qui apparaissent un à un sur l’écran de la personne.",
    tag: "Démonstration interactive",
    ctaLabel: "Vivre la démonstration",
    ctaHref: "/cadeaux-numeriques/demo",
    tone: "nuit" as const,
  },
  {
    titre: "Site web personnalisé d’invitation de mariage",
    texte:
      "Un site élégant à l’image de votre union : histoire du couple, programme du jour J, lieux et itinéraires, confirmation de présence (RSVP) et galerie souvenirs, partageable par lien WhatsApp ou QR code sur vos faire-part.",
    tag: "Sur mesure · Mariage",
    ctaLabel: "Imaginer notre site de mariage",
    ctaHref: "/creer-mon-cadeau?univers=numerique&occasion=mariage",
    tone: "bordeaux" as const,
  },
];

const autresFormes = [
  {
    titre: "La page d’anniversaire",
    texte: "Une page à son nom, avec vos messages, vos photos et ceux de ses proches réunis au même endroit.",
    tag: "Sur commande",
  },
  {
    titre: "La page souvenir",
    texte: "Un voyage, une rencontre, une année : une histoire racontée en images et en chapitres à conserver.",
    tag: "Sur commande",
  },
  {
    titre: "La déclaration",
    texte: "Pour dire « je t’aime », « merci » ou « pardon » autrement, dans un écrin digital intime.",
    tag: "Sur commande",
  },
  {
    titre: "Le cadeau au QR code",
    texte: "Un QR code délicatement glissé dans un coffret physique, qui ouvre une surprise en ligne au scan.",
    tag: "Sur commande",
  },
];

const etapes = [
  { titre: "Vos mots & photos", texte: "Vous choisissez la forme et vous nous confiez vos textes, dates, programme et souvenirs." },
  { titre: "Création sur mesure", texte: "Moriah Gift compose la page ou le site à l’image de votre histoire, dans un écrin soigné." },
  { titre: "Votre validation", texte: "Vous relisez, ajustez et validez chaque détail avant tout partage." },
  { titre: "Lien ou QR code", texte: "Vous recevez un lien privé et, si vous le souhaitez, un QR code à glisser dans un coffret ou un faire-part." },
];

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Cadeaux numériques" }]}
        eyebrow="Créations en ligne · Lien ou QR code"
        badge="Aperçu interactif en direct"
        title="Des cadeaux qui s’ouvrent"
        accent="avec un lien."
        lead="Bien plus qu’un message : une véritable expérience émotionnelle — site web personnalisé d’invitation de mariage, lettre scellée à la cire ou page souvenir — pensée pour être vécue sur téléphone."
        personalize
        aside={<DigitalHeroStage />}
      >
        <MariageDabaGate
          fallback={
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/cadeaux-numeriques/demo"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
              >
                Essayer la lettre à ouvrir <span aria-hidden>→</span>
              </Link>
              <Link href="/creer-mon-cadeau?univers=numerique&occasion=mariage" className="btn btn-ghost">
                Site d’invitation de mariage
              </Link>
            </div>
          }
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={realisationNumerique.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
            >
              Voir le mariage de Daba &amp; Daniel <span aria-hidden>↗</span>
            </a>
            <Link href="/cadeaux-numeriques/demo" className="btn btn-ghost">
              Essayer la lettre à ouvrir
            </Link>
          </div>
        </MariageDabaGate>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#f3d9b1]/85">
          <li>✦ Compatible iPhone &amp; Android</li>
          <li>✦ Partage WhatsApp ou QR code</li>
          <li>✦ 100 % personnalisé à vos noms</li>
        </ul>
      </PageHeader>

      {/* Preuve de réalisation réelle : affichée automatiquement le 14 déc. 2026 à 19h Dakar */}
      <MariageDabaGate>
        <section id="realisation-mariage-daba" className="bg-blanc pt-16 pb-4 md:pt-24">
          <div className="shell">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-brun/15 pb-5">
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.18em] text-taupe">
                    Preuve en direct · Moriah Gift × Majeli Connect
                  </p>
                  <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-bordeaux">
                    Déjà réalisé pour un mariage à Dakar
                  </h2>
                </div>
                <p className="max-w-[28rem] text-sm text-brun/80">
                  Un exemple concret de ce que Moriah Gift conçoit avec son partenaire{" "}
                  <a
                    href={realisationNumerique.partenaire.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link font-medium"
                  >
                    Majeli Connect
                  </a>{" "}
                  : un site de mariage complet, vivant et consultable dès maintenant.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <MariageDabaShowcase />
            </Reveal>
          </div>
        </section>
      </MariageDabaGate>

      <section className="relative overflow-hidden bg-blanc py-20 md:py-28">
        <BrandWatermark tone="light" position="left" className="top-[68%]" />
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brun/15 pb-5">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-taupe">Formats signatures</p>
                <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-bordeaux">
                  Les formes possibles
                </h2>
              </div>
              <p className="max-w-[28rem] text-sm text-brun/80">
                Chaque format est pensé comme un véritable geste émotionnel — seul ou associé à un coffret physique ou un faire-part.
              </p>
            </div>
          </Reveal>

          {/* Deux créations phares côte à côte : Lettre à ouvrir + Site web d'invitation de mariage */}
          <Reveal delay={0.06} className="mt-10 grid gap-5 lg:grid-cols-2">
            {formesPhares.map((item) => (
              <article
                key={item.titre}
                className={`on-dark relative flex flex-col justify-between overflow-hidden rounded-[22px] p-7 text-white shadow-[0_28px_70px_-28px_rgba(59,11,19,0.75)] sm:p-9 ${
                  item.tone === "bordeaux"
                    ? "bg-[radial-gradient(95%_85%_at_18%_12%,#9b1d33_0%,#801624_52%,#4c0b17_100%)]"
                    : "bg-bordeaux-nuit"
                }`}
              >
                <BrandWatermark tone="dark" position="right" className="opacity-70" />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3d9b1] px-3 py-1 text-[0.7rem] font-medium text-[#3b0b13]">
                    ✦ {item.tag}
                  </span>
                  <h3 className="mt-5 font-serif text-3xl leading-[1.08] text-white sm:text-[2.15rem]">
                    {item.titre}
                  </h3>
                  <p className="mt-4 leading-relaxed text-white/84">{item.texte}</p>
                </div>
                <div className="relative mt-8">
                  <Link
                    href={item.ctaHref}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-5 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
                  >
                    {item.ctaLabel} <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </Reveal>

          {/* 4 autres formes en grille équilibrée */}
          <Reveal delay={0.12} className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {autresFormes.map((item, idx) => (
              <article
                key={item.titre}
                className="flex flex-col justify-between rounded-[18px] border border-bordeaux/14 bg-bordeaux/[0.025] p-6 transition-colors hover:border-bordeaux/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-lg italic text-taupe">0{idx + 3}</span>
                    <span className="rounded-full border border-brun/15 px-2.5 py-0.5 text-[0.7rem] text-taupe">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-bordeaux">{item.titre}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-brun/85">{item.texte}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section data-header-dark className="on-dark relative overflow-hidden bg-bordeaux py-20 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_75%_at_20%_15%,#9b1d33_0%,#801624_48%,#4b0b16_100%)]"
        />
        <BrandMotif tone="dark" />
        <div className="shell relative">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:items-end">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#f3d9b1]">En 4 étapes simples</p>
                <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-white">
                  Comment nous créons <em className="italic text-[#f3d9b1]">votre page.</em>
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-white/80">
                Vous nous confiez votre histoire et vos photos : nous façonnons l’expérience sur mesure et vous validez chaque détail avant le partage.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {etapes.map((e, i) => (
                <li
                  key={e.titre}
                  className="rounded-[18px] border border-[#f3d9b1]/20 bg-bordeaux-nuit/50 p-6 backdrop-blur-sm"
                >
                  <span className="font-serif text-3xl italic text-[#f3d9b1]">0{i + 1}</span>
                  <h3 className="mt-3 font-serif text-xl text-white">{e.titre}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/78">{e.texte}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-blanc py-20">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-bordeaux/14 bg-bordeaux/[0.03] p-7 sm:p-10">
              <h2 className="max-w-[36rem] font-serif text-2xl text-bordeaux sm:text-3xl">
                Un mariage à annoncer ou une surprise numérique en tête ? Parlez-nous-en.
              </h2>
              <Link href="/creer-mon-cadeau?univers=numerique" className="btn btn-primary">
                Décrire mon projet →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
