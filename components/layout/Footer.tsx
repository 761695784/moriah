import Link from "next/link";
import Image from "next/image";
import { BrandWatermark } from "@/components/ui/BrandWatermark";
import { brand, contact, nav, navLegal, navSecondaire, whatsappDisplay, whatsappLink } from "@/data/site";

export function Footer() {
  const wa = whatsappLink("Bonjour Moriah Gift, j’aimerais vous parler d’une idée de cadeau.");
  const reseaux = [
    { label: "Instagram", href: contact.instagram },
    { label: "TikTok", href: contact.tiktok },
    { label: "Facebook", href: contact.facebook },
  ].filter((r): r is { label: string; href: string } => !!r.href);

  return (
    <footer className="on-dark relative overflow-hidden bg-bordeaux-nuit text-blanc/80">
      {/* Filigrane subtil du logo dans le velours du pied de page */}
      <BrandWatermark tone="dark" position="right" className="opacity-90" />

      <div className="shell relative grid gap-12 py-16 md:grid-cols-[1.35fr_1fr_1fr_1.1fr] md:py-20">
        <div>
          <Image src="/assets/brand/moriah-gift-ivoire-or.webp" alt="Moriah Gift" width={641} height={327} className="h-16 w-auto" />
          <p className="mt-6 max-w-[26ch] font-serif text-xl italic text-blanc">{brand.signatureCommerciale}</p>
          <p className="mt-4 text-sm text-blanc/68">Atelier de cadeaux personnalisés</p>
          <p className="mt-1 text-sm text-[#f3d9b1]/85">{brand.adresse}</p>
        </div>

        <nav aria-label="Découvrir">
          <h2 className="mb-4 font-sans text-sm font-medium tracking-wide text-champagne">Découvrir</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-blanc">
                Accueil
              </Link>
            </li>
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
          {wa && (
            <a href={wa} className="btn btn-ghost min-h-11 whitespace-nowrap" target="_blank" rel="noopener noreferrer">
              WhatsApp · {whatsappDisplay}
            </a>
          )}
          {contact.email && (
            <p className="mt-4 text-sm">
              <a href={`mailto:${contact.email}`} className="text-white/85 underline decoration-[#f3d9b1]/45 underline-offset-4 transition-colors hover:text-[#f3d9b1]">
                {contact.email}
              </a>
            </p>
          )}
          <p className="mt-2 text-xs text-white/60">{brand.adresse}</p>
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

      {/* Barre inférieure avec « Made by Majeli Connect » cliquable au milieu */}
      <div className="relative border-t border-blanc/12">
        <div className="shell grid grid-cols-1 items-center gap-4 py-6 text-xs text-blanc/60 md:grid-cols-3">
          <p className="text-center md:text-left">
            © 2026 Moriah Gift · Liberté 6 Conashap, Dakar
          </p>

          <p className="text-center">
            <a
              href="https://majeliconnect.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f3d9b1]/25 bg-white/[0.04] px-3.5 py-1.5 text-[0.74rem] tracking-wide text-[#f3d9b1] transition-colors hover:border-[#f3d9b1] hover:bg-[#f3d9b1] hover:text-[#3b0b13]"
            >
              <span>Made by</span>
              <strong className="font-semibold">Majeli Connect</strong>
            </a>
          </p>

          <ul className="flex flex-wrap justify-center gap-5 md:justify-end">
            {navLegal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-blanc">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
