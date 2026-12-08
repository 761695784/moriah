import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { BrandMotif, BrandWatermark } from "@/components/ui/BrandWatermark";
import { InspirationImage } from "@/components/ui/InspirationImage";
import { CreationsHeroStage } from "@/components/creations/CreationsHeroStage";
import { univers, statutLabel } from "@/data/univers";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Objets personnalisés, coffrets et bijoux",
  description: "Objets personnalisés gravés, coffrets sur mesure, beauté et parfums, bijoux, mode, souvenirs et cadeaux numériques : les univers de Moriah Gift à Dakar.",
  path: "/nos-creations",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Nos créations" }]}
        eyebrow="Sept univers d’attentions"
        badge="Sur commande · Dieuppeul, Dakar"
        title="Nos créations,"
        accent="pensées pour une seule personne."
        lead="Moriah Gift ne vend pas un catalogue figé : chaque univers est un point de départ pour imaginer une attention qui ressemble vraiment à celle ou celui qui l’ouvrira."
        personalize
        aside={<CreationsHeroStage />}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/creer-mon-cadeau"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
          >
            Créer mon cadeau <span aria-hidden>→</span>
          </Link>
          <Link href="/idees-cadeaux" className="btn btn-ghost">
            Explorer les 32 idées
          </Link>
        </div>

        <nav aria-label="Accès rapide aux univers" className="mt-6 flex flex-wrap gap-2">
          {univers.map((u) => (
            <a
              key={u.slug}
              href={`#${u.slug}`}
              className="inline-flex min-h-8 items-center rounded-full border border-white/18 bg-white/6 px-3 text-xs text-white/88 backdrop-blur-sm transition-colors hover:border-[#f3d9b1] hover:bg-[#f3d9b1] hover:text-[#3b0b13]"
            >
              {u.nom}
            </a>
          ))}
          <a
            href="#univers-numerique"
            className="inline-flex min-h-8 items-center rounded-full border border-[#f3d9b1]/45 bg-[#f3d9b1]/12 px-3 text-xs text-[#f3d9b1] transition-colors hover:bg-[#f3d9b1] hover:text-[#3b0b13]"
          >
            Cadeaux numériques
          </a>
        </nav>
      </PageHeader>

      {univers.map((u, i) => {
        const dark = i % 2 === 1;
        return (
          <section
            key={u.slug}
            id={u.slug}
            data-header-dark={dark ? "" : undefined}
            className={`relative scroll-mt-20 overflow-hidden py-20 md:py-28 ${
              dark ? "on-dark bg-bordeaux" : "bg-blanc"
            }`}
          >
            {dark ? (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_75%_at_80%_15%,#9b1d33_0%,#801624_48%,#4b0b16_100%)]"
                />
                <BrandMotif tone="dark" />
              </>
            ) : (
              <BrandWatermark tone="light" position={i % 4 === 0 ? "right" : "left"} />
            )}

            <div className="shell relative">
              <Reveal>
                <article className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
                  {/* Diptyque visuel asymétrique */}
                  <div className={`md:col-span-6 ${i % 2 ? "md:order-2" : ""}`}>
                    <div className="grid grid-cols-[1.22fr_1fr] items-start gap-4">
                      <div className="overflow-hidden rounded-[16px] shadow-[0_24px_55px_-24px_rgba(24,4,9,0.45)]">
                        <InspirationImage src={u.images[0].src} alt={u.images[0].alt} caption={null} />
                      </div>
                      {u.images[1] ? (
                        <div className="mt-10 overflow-hidden rounded-[16px] shadow-[0_24px_55px_-24px_rgba(24,4,9,0.45)] sm:mt-16">
                          <InspirationImage src={u.images[1].src} alt={u.images[1].alt} caption={null} />
                        </div>
                      ) : (
                        <span />
                      )}
                    </div>
                  </div>

                  {/* Contenu éditorial */}
                  <div className="md:col-span-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`font-serif text-sm italic ${
                          dark ? "text-[#f3d9b1]" : "text-taupe"
                        }`}
                      >
                        Univers {String(i + 1).padStart(2, "0")} / 07
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[0.72rem] font-medium ${
                          u.statut === "deja-realise"
                            ? dark
                              ? "bg-[#f3d9b1] text-[#3b0b13]"
                              : "bg-bordeaux text-white"
                            : dark
                              ? "border border-white/25 text-white/85"
                              : "border border-brun/20 text-taupe"
                        }`}
                      >
                        {statutLabel[u.statut]}
                      </span>
                    </div>

                    <h2
                      className={`mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] ${
                        dark ? "text-white" : "text-bordeaux"
                      }`}
                    >
                      {u.nom}
                    </h2>

                    <p
                      className={`mt-4 max-w-[32rem] font-serif text-[1.22rem] italic leading-snug ${
                        dark ? "text-[#f3d9b1]" : "text-brun"
                      }`}
                    >
                      {u.accroche}
                    </p>

                    <p
                      className={`mt-4 max-w-[34rem] leading-relaxed ${
                        dark ? "text-white/82" : "text-brun/85"
                      }`}
                    >
                      {u.texte}
                    </p>

                    {u.personnalisation.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {u.personnalisation.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className={`rounded-full px-3 py-1 text-xs ${
                              dark
                                ? "border border-[#f3d9b1]/25 bg-bordeaux-nuit/45 text-white/85"
                                : "border border-bordeaux/15 bg-bordeaux/[0.04] text-brun"
                            }`}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/nos-creations/${u.slug}`}
                        className={
                          dark
                            ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
                            : "btn btn-primary"
                        }
                      >
                        Découvrir cet univers <span aria-hidden>→</span>
                      </Link>
                      <Link
                        href={`/creer-mon-cadeau?univers=${u.slug}`}
                        className="btn btn-ghost"
                      >
                        Composer dans cet univers
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Univers 07 — Cadeaux numériques */}
      <section
        id="univers-numerique"
        data-header-dark
        className="on-dark relative scroll-mt-20 overflow-hidden bg-bordeaux-nuit py-20 md:py-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_75%_at_15%_15%,#6b1222_0%,#3b0b13_55%,#21050a_100%)]"
        />
        <BrandMotif tone="dark" />
        <div className="shell relative">
          <Reveal>
            <div className="grid items-center gap-10 rounded-[22px] border border-[#f3d9b1]/25 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-serif text-sm italic text-[#f3d9b1]">Univers 07 / 07</span>
                  <span className="rounded-full border border-[#f3d9b1]/45 bg-[#f3d9b1]/12 px-3 py-1 text-[0.72rem] text-[#f3d9b1]">
                    Démonstration interactive · Sur mesure
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] text-white">
                  Cadeaux <em className="italic text-[#f3d9b1]">numériques.</em>
                </h2>
                <p className="mt-4 max-w-[34rem] text-white/82">
                  Lettres scellées à la cire, sites web personnalisés d’invitation de mariage, pages d’anniversaire ou souvenirs à ouvrir depuis un lien ou un QR code glissé dans un coffret physique.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/cadeaux-numeriques"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
                  >
                    Découvrir les cadeaux numériques <span aria-hidden>→</span>
                  </Link>
                  <Link href="/cadeaux-numeriques/demo" className="btn btn-ghost">
                    Essayer la lettre à ouvrir
                  </Link>
                </div>
              </div>
              <figure className="lg:col-span-5">
                <div className="overflow-hidden rounded-[16px] border border-[#f3d9b1]/25 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/vie/cadeau-numerique-s.webp"
                    srcSet="/assets/vie/cadeau-numerique-s.webp 800w, /assets/vie/cadeau-numerique.webp 1672w"
                    sizes="(max-width: 1023px) 92vw, 38vw"
                    alt="Enveloppe scellée et expérience numérique Moriah Gift"
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
