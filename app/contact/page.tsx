import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { contact, whatsappLink } from "@/data/site";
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
      <PageHeader title="Parlons de votre idée." lead="Le plus simple : décrire votre cadeau avec le créateur, puis envoyer le récapitulatif. Pour une question rapide, écrivez directement." />
      <section className="bg-blanc pb-24 md:pb-32">
        <div className="shell grid gap-6 md:grid-cols-3">
          <div className="rounded-[4px] border border-bordeaux/15 p-7">
            <h2 className="t-3">Créer mon cadeau</h2>
            <p className="mt-3">Sept étapes, un récapitulatif prêt à envoyer.</p>
            <Link href="/creer-mon-cadeau" className="btn btn-primary mt-6">
              Commencer
            </Link>
          </div>
          <div className="rounded-[4px] border border-bordeaux/15 p-7">
            <h2 className="t-3">WhatsApp</h2>
            {wa ? (
              <>
                <p className="mt-3">Réponse dans la conversation, photos bienvenues.</p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
                  Écrire sur WhatsApp
                </a>
              </>
            ) : (
              <p className="mt-3">Le numéro officiel sera publié ici dès sa confirmation par Moriah Gift.</p>
            )}
          </div>
          <div className="rounded-[4px] border border-bordeaux/15 p-7">
            <h2 className="t-3">E-mail et réseaux</h2>
            {contact.email || contact.instagram ? (
              <ul className="mt-3 space-y-2">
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
              <p className="mt-3">Adresse e-mail et réseaux sociaux à confirmer avant la mise en ligne.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
