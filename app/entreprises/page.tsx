import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappDisplay, whatsappLink } from "@/data/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cadeaux d’entreprise",
  description: "Objets personnalisés, coffrets collaborateurs, cadeaux de remerciement et attentions événementielles : étudions ensemble votre demande.",
  path: "/entreprises",
});

const pistes = [
  { t: "Objets personnalisés", d: "Carnets, mugs, gourdes, stylos gravés au nom de chaque collaborateur ou aux couleurs d’un événement." },
  { t: "Coffrets collaborateurs", d: "Pour un accueil, une fin d’année, un anniversaire d’équipe ou une étape importante." },
  { t: "Cadeaux de remerciement", d: "Pour des clients, des partenaires, des intervenants ou des invités d’honneur." },
  { t: "Attentions événementielles", d: "Pour les participants d’un séminaire, d’un lancement, d’une cérémonie ou d’un gala." },
];

const elementsDemande = [
  "Le nom de votre structure",
  "L’occasion et la date souhaitée",
  "Le nombre approximatif de cadeaux",
  "Le budget par cadeau ou global",
  "Les personnalisations souhaitées (logo, prénoms, carte…)",
];

export default function Page() {
  const waPro = whatsappLink(
    "Bonjour Moriah Gift, je souhaite échanger autour d’un projet de cadeaux pour notre entreprise / événement.",
  );

  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Entreprises" }]}
        eyebrow="Professionnels & événements"
        badge="Étude au cas par cas"
        title="Pour vos équipes,"
        accent="vos clients, vos invités."
        lead="Moriah Gift étudie vos demandes professionnelles avec la même exigence d’attention. Les quantités, délais et personnalisations possibles se définissent ensemble, au cas par cas, sans engagement."
        aside={
          <div className="mx-auto w-full max-w-[380px] lg:max-w-none">
            <div className="relative flex items-center justify-center py-2">
              <div className="relative z-10 w-[56%] overflow-hidden rounded-[14px] border border-[#f3d9b1]/30 bg-bordeaux-nuit shadow-[0_24px_50px_-16px_rgba(0,0,0,0.75)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/idees/coffret-entreprise-s.webp"
                  srcSet="/assets/idees/coffret-entreprise-s.webp 480w, /assets/idees/coffret-entreprise.webp 896w"
                  sizes="(max-width: 1023px) 46vw, 20vw"
                  alt="Visuel d’illustration de coffrets clients et partenaires"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="relative -ml-8 mt-8 w-[50%] overflow-hidden rounded-[14px] border border-[#f3d9b1]/25 bg-bordeaux-nuit shadow-[0_24px_50px_-16px_rgba(0,0,0,0.75)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/idees/kit-bienvenue-s.webp"
                  srcSet="/assets/idees/kit-bienvenue-s.webp 480w, /assets/idees/kit-bienvenue.webp 896w"
                  sizes="(max-width: 1023px) 40vw, 18vw"
                  alt="Visuel d’illustration d’un kit de bienvenue collaborateur"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
            <p className="mt-3 text-right text-[0.68rem] uppercase tracking-[0.14em] text-[#f3d9b1]/60">
              Visuels d’illustration
            </p>
          </div>
        }
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/creer-mon-cadeau?occasion=evenements-professionnels"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
          >
            Décrire ma demande <span aria-hidden>→</span>
          </Link>
          {waPro && (
            <a href={waPro} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Écrire sur WhatsApp ({whatsappDisplay})
            </a>
          )}
        </div>
      </PageHeader>

      <section className="bg-blanc py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <div className="border-b border-brun/15 pb-5">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-taupe">Pistes d’accompagnement</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-bordeaux">
                Quatre façons de marquer l’attention
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {pistes.map((p, idx) => (
                <li
                  key={p.t}
                  className="rounded-[18px] border border-bordeaux/14 bg-bordeaux/[0.025] p-7 transition-colors hover:border-bordeaux/35"
                >
                  <span className="font-serif text-xl italic text-taupe">0{idx + 1}</span>
                  <h3 className="mt-3 font-serif text-2xl text-bordeaux">{p.t}</h3>
                  <p className="mt-2.5 max-w-[30rem] leading-relaxed text-brun/85">{p.d}</p>
                </li>
              ))}
            </ul>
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
            <div className="grid gap-10 rounded-[22px] border border-[#f3d9b1]/22 bg-bordeaux-nuit/55 p-7 backdrop-blur-sm sm:p-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#f3d9b1]">
                  Gagner du temps
                </p>
                <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.08] text-white">
                  Pour préparer <em className="italic text-[#f3d9b1]">votre demande.</em>
                </h2>
                <p className="mt-3 text-white/80">Indiquez simplement dans votre message :</p>
                <ul className="mt-5 space-y-2.5">
                  {elementsDemande.map((x, idx) => (
                    <li key={x} className="flex items-start gap-3 text-sm text-white/88">
                      <span className="font-serif italic text-[#f3d9b1]">0{idx + 1}</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-5 md:border-l md:border-white/12 md:pl-8">
                <p className="text-sm leading-relaxed text-[#f3d9b1]/80">
                  Moriah Gift débute et ne présente pas encore de références professionnelles : chaque demande est étudiée avec soin, au cas par cas et sans engagement.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="/creer-mon-cadeau?occasion=evenements-professionnels"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#f3d9b1] px-6 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
                  >
                    Ouvrir le formulaire guidé <span aria-hidden>→</span>
                  </Link>
                  {waPro && (
                    <a
                      href={waPro}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost justify-center"
                    >
                      Discuter sur WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
