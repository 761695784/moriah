import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { contact, whatsappDisplay, whatsappLink } from "@/data/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Écrire à Moriah Gift pour une idée de cadeau, une question ou une demande sur mesure.",
  path: "/contact",
});

export default function Page() {
  const wa = whatsappLink("Bonjour Moriah Gift, j’aimerais vous parler d’une idée de cadeau.");

  return (
    <main id="contenu">
      <PageHeader
        crumbs={[{ label: "Contact" }]}
        eyebrow="Échanger avec l’atelier"
        badge={whatsappDisplay}
        title="Parlons de"
        accent="votre idée."
        lead="Le plus simple : décrire votre cadeau avec le créateur guidé, puis envoyer le récapitulatif. Pour une question rapide ou une photo d’inspiration, écrivez directement sur WhatsApp."
        personalize
      />

      <section className="bg-blanc py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {/* Carte 1 — Créateur guidé (mise en avant velours) */}
              <article className="on-dark relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-bordeaux-nuit p-7 text-white shadow-[0_24px_60px_-24px_rgba(59,11,19,0.7)] sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[radial-gradient(closest-side,rgba(243,217,177,0.22),transparent_72%)] blur-2xl"
                />
                <div className="relative">
                  <span className="inline-flex rounded-full bg-[#f3d9b1] px-3 py-1 text-[0.7rem] font-medium text-[#3b0b13]">
                    Recommandé
                  </span>
                  <h2 className="mt-4 font-serif text-3xl text-white">Créer mon cadeau</h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/82">
                    Sept étapes simples pour décrire la personne, l’occasion et votre budget : un récapitulatif clair, prêt à envoyer.
                  </p>
                </div>
                <Link
                  href="/creer-mon-cadeau"
                  className="relative mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#f3d9b1] px-5 text-sm font-medium text-[#3b0b13] transition-colors hover:bg-white"
                >
                  Commencer <span aria-hidden>→</span>
                </Link>
              </article>

              {/* Carte 2 — WhatsApp officiel */}
              <article className="flex flex-col justify-between rounded-[20px] border border-bordeaux/15 bg-bordeaux/[0.025] p-7 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-3 py-1 text-[0.72rem] font-medium text-encre">
                    <span aria-hidden className="size-2 rounded-full bg-[#25D366]" />
                    WhatsApp direct
                  </span>
                  <h2 className="mt-4 font-serif text-3xl text-bordeaux">WhatsApp</h2>
                  {wa ? (
                    <>
                      <p className="mt-3 text-sm leading-relaxed text-brun/85">
                        Réponse dans la conversation, photos et inspirations bienvenues.
                      </p>
                      <p className="mt-3 font-serif text-xl text-bordeaux">{whatsappDisplay}</p>
                    </>
                  ) : (
                    <p className="mt-3 text-sm text-brun/80">
                      Le numéro officiel sera publié ici dès sa confirmation par Moriah Gift.
                    </p>
                  )}
                </div>
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-8 justify-center"
                  >
                    Écrire sur WhatsApp →
                  </a>
                )}
              </article>

              {/* Carte 3 — E-mail & réseaux */}
              <article className="flex flex-col justify-between rounded-[20px] border border-bordeaux/15 bg-blanc p-7 sm:p-8">
                <div>
                  <span className="inline-flex rounded-full border border-brun/20 px-3 py-1 text-[0.72rem] text-taupe">
                    Autres canaux
                  </span>
                  <h2 className="mt-4 font-serif text-3xl text-bordeaux">E-mail et réseaux</h2>
                  {contact.email || contact.instagram ? (
                    <ul className="mt-4 space-y-2.5 text-sm">
                      {contact.email && (
                        <li>
                          <a className="link" href={`mailto:${contact.email}`}>
                            {contact.email}
                          </a>
                        </li>
                      )}
                      {contact.instagram && (
                        <li>
                          <a className="link" href={contact.instagram} target="_blank" rel="noopener noreferrer">
                            Instagram
                          </a>
                        </li>
                      )}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm leading-relaxed text-brun/80">
                      Adresse e-mail et réseaux sociaux à confirmer avant la mise en ligne. D’ici là, WhatsApp reste le canal direct de l’atelier.
                    </p>
                  )}
                </div>
                <Link href="/informations-pratiques" className="link mt-8 inline-block text-sm">
                  Voir les informations pratiques →
                </Link>
              </article>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
