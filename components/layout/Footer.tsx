import Link from "next/link";
import Image from "next/image";
import { brand, contact, nav, navLegal, navSecondaire, whatsappDisplay, whatsappLink } from "@/data/site";

export function Footer() {
  const wa = whatsappLink("Bonjour Moriah Gift, j’aimerais vous parler d’une idée de cadeau.");
  const reseaux = [
    { label: "Instagram", href: contact.instagram },
    { label: "TikTok", href: contact.tiktok },
    { label: "Facebook", href: contact.facebook },
  ].filter((r): r is { label: string; href: string } => !!r.href);

  return (
    <footer className="on-dark bg-bordeaux-nuit text-blanc/80">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:py-20">
        <div>
          <Image src="/assets/brand/moriah-gift-ivoire-or.webp" alt="Moriah Gift" width={641} height={327} className="h-16 w-auto" />
          <p className="mt-6 max-w-[26ch] font-serif text-xl italic text-blanc">{brand.signatureCommerciale}</p>
          <p className="mt-4 text-sm text-blanc/60">Atelier de cadeaux personnalisés · {brand.ville}</p>
        </div>
        <nav aria-label="Découvrir">
          <h2 className="mb-4 font-sans text-sm font-medium tracking-wide text-champagne">Découvrir</h2>
          <ul className="space-y-2">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-blanc">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/creer-mon-cadeau" className="hover:text-blanc">
                Créer mon cadeau
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Informations">
          <h2 className="mb-4 font-sans text-sm font-medium tracking-wide text-champagne">Informations</h2>
          <ul className="space-y-2">
            {navSecondaire.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-blanc">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-sans text-sm font-medium tracking-wide text-champagne">Nous écrire</h2>
          {wa ? (
            <div className="space-y-2.5">
              <a href={wa} className="btn btn-ghost min-h-11" target="_blank" rel="noopener noreferrer">
                WhatsApp · {whatsappDisplay}
              </a>
            </div>
          ) : (
            <p className="text-sm text-blanc/60">Le numéro WhatsApp officiel sera affiché ici dès sa confirmation.</p>
          )}
          {contact.email && (
            <p className="mt-4">
              <a href={`mailto:${contact.email}`} className="hover:text-blanc">
                {contact.email}
              </a>
            </p>
          )}
          {reseaux.length > 0 && (
            <ul className="mt-4 flex gap-4">
              {reseaux.map((r) => (
                <li key={r.label}>
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="hover:text-blanc">
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-blanc/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-blanc/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Moriah Gift. Visuels marqués « inspiration » : illustrations, pas des produits en stock.</p>
          <ul className="flex flex-wrap gap-5">
            {navLegal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-blanc">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>Conception : Majeli Connect</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
