import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { VideoClip } from "@/components/media/VideoClip";
import { MariageDabaGate } from "@/components/realisations/MariageDabaGate";
import { MariageDabaShowcase } from "@/components/realisations/MariageDabaShowcase";
import { realisationNumerique, realisations } from "@/data/realisations";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Nos réalisations",
  description:
    "Découvrez les créations personnalisées réalisées par Moriah Gift : coffrets gravés, compositions sur mesure et expériences uniques à Dakar.",
  path: "/nos-realisations",
});

export default function Page() {
  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Réalisations" }]}
        eyebrow="Authenticité · Créations sur mesure"
        badge="Capturées à l’atelier"
        title="Nos réalisations,"
        accent="en vrai."
        lead="Découvrez nos créations capturées à l’atelier au moment de la préparation et de la remise, pour ressentir le soin porté à chaque détail."
        aside={
          <div className="rounded-[20px] border border-[#f3d9b1]/25 bg-white/[0.04] p-6 backdrop-blur-md">
            <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#f3d9b1]">
              Promesse de transparence
            </p>
            <p className="mt-3 font-serif text-xl italic leading-snug text-white">
              « Montrer ce qui a vraiment quitté l’atelier, tel qu’il a été préparé et offert. »
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {realisations.map((r, idx) => (
                <a
                  key={r.slug}
                  href={`#${r.slug}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-[#f3d9b1]/35 bg-bordeaux-nuit/60 px-3.5 text-xs text-[#f3d9b1] transition-colors hover:bg-[#f3d9b1] hover:text-[#3b0b13]"
                >
                  0{idx + 1} · {r.titre}
                </a>
              ))}
              <MariageDabaGate>
                <a
                  href={`#${realisationNumerique.slug}`}
                  className="inline-flex min-h-9 items-center rounded-full bg-[#f3d9b1] px-3.5 text-xs font-medium text-[#3b0b13] transition-colors hover:bg-white"
                >
                  03 · Mariage Daba &amp; Daniel (En ligne)
                </a>
              </MariageDabaGate>
            </div>
          </div>
        }
      />

      {realisations.map((r, i) => {
        const dark = i % 2 === 1;
        return (
          <section
            key={r.slug}
            id={r.slug}
            data-header-dark={dark ? "" : undefined}
            aria-labelledby={`t-${r.slug}`}
            className={`scroll-mt-20 py-20 md:py-28 ${
              dark ? "on-dark relative overflow-hidden bg-bordeaux" : "bg-blanc"
            }`}
          >
            {dark && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_75%_at_18%_20%,#9b1d33_0%,#801624_48%,#4b0b16_100%)]"
              />
            )}
            <div className="shell relative grid gap-12 lg:grid-cols-[minmax(0,25rem)_1fr] lg:gap-16">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
                <Reveal>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                      dark
                        ? "bg-[#f3d9b1] text-[#3b0b13]"
                        : "bg-bordeaux text-white"
                    }`}
                  >
                    Commande 0{i + 1} / 0{realisations.length} · Vidéo réelle
                  </span>
                  <h2
                    id={`t-${r.slug}`}
                    className={`mt-4 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.06] ${
                      dark ? "text-white" : "text-bordeaux"
                    }`}
                  >
                    {r.titre}
                  </h2>
                  <p className={`mt-4 leading-relaxed ${dark ? "text-white/84" : "text-brun/85"}`}>
                    {r.resume}
                  </p>

                  <div
                    className={`mt-8 rounded-[16px] border p-5 ${
                      dark
                        ? "border-[#f3d9b1]/20 bg-bordeaux-nuit/50"
                        : "border-bordeaux/12 bg-bordeaux/[0.025]"
                    }`}
                  >
                    <h3
                      className={`text-xs font-medium uppercase tracking-[0.16em] ${
                        dark ? "text-[#f3d9b1]" : "text-taupe"
                      }`}
                    >
                      Dans ce cadeau
                    </h3>
                    <ul className="mt-3.5 space-y-2.5 text-sm">
                      {r.details.map((d) => (
                        <li key={d} className="flex items-start gap-2.5">
                          <span
                            aria-hidden
                            className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                              dark ? "bg-[#f3d9b1]" : "bg-bordeaux"
                            }`}
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.1}>
                <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-5">
                  {r.clips.map((c, k) => (
                    <li
                      key={c.src}
                      className={`${k === 1 ? "md:mt-14" : k === 2 ? "md:mt-6" : ""}`}
                    >
                      <div
                        className={`overflow-hidden rounded-[14px] border p-1.5 ${
                          dark
                            ? "border-[#f3d9b1]/22 bg-bordeaux-nuit/55"
                            : "border-bordeaux/12 bg-bordeaux/[0.03]"
                        }`}
                      >
                        <VideoClip src={c.src} poster={c.poster} title={c.titre} duree={c.duree} />
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Réalisation 03 : Cadeau numérique en ligne (affiché automatiquement le 14 déc. 2026 à 19h Dakar) */}
      <MariageDabaGate>
        <section
          id={realisationNumerique.slug}
          aria-labelledby="titre-daba-daniel"
          className="scroll-mt-20 bg-blanc py-20 md:py-28"
        >
          <div className="shell">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-brun/15 pb-5">
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.18em] text-taupe">
                    Réalisation 03 · Cadeau numérique sur mesure
                  </p>
                  <h2 id="titre-daba-daniel" className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.05] text-bordeaux">
                    Un patrimoine de mariage <em className="italic">vivant en ligne.</em>
                  </h2>
                </div>
                <a
                  href={realisationNumerique.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-sm"
                >
                  Ouvrir {realisationNumerique.urlLabel} ↗
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <MariageDabaShowcase />
            </Reveal>
          </div>
        </section>
      </MariageDabaGate>

      <section className="bg-blanc py-20 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-[22px] border border-bordeaux/15 bg-bordeaux/[0.03] p-8 sm:p-10">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-taupe">À votre tour</p>
                <p className="mt-2 font-serif text-3xl text-bordeaux sm:text-4xl">
                  La prochaine histoire pourrait être la vôtre.
                </p>
              </div>
              <Link href="/creer-mon-cadeau" className="btn btn-primary shrink-0">
                Créer mon cadeau →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
