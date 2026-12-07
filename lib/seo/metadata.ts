import type { Metadata } from "next";

/** Mode démonstration : noindex + accès protégé (voir proxy.ts). Mettre DEMO_MODE=false en production validée. */
export const isDemo = process.env.DEMO_MODE !== "false";

export const site = {
  name: "Moriah Gift",
  description:
    "Cadeaux personnalisés, coffrets sur mesure et cadeaux numériques à Dakar. Moriah Gift transforme une idée en attention qui raconte une histoire.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "fr_FR",
};

/** Métadonnées d'une page : titre, description, canonique, Open Graph. */
export function pageMetadata({ title, description = site.description, path = "/" }: { title?: string; description?: string; path?: string }): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · Chaque attention raconte une histoire`;
  return {
    title: fullTitle,
    description,
    metadataBase: new URL(site.url),
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images: [{ url: "/og-moriah-gift.jpg", width: 1200, height: 630, alt: "Coffret ivoire noué d’un ruban bordeaux" }],
    },
    robots: isDemo ? { index: false, follow: false } : undefined,
  };
}
