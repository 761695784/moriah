import type { Metadata } from "next";

/** Mode démonstration : noindex + accès protégé (voir proxy.ts). Mettre DEMO_MODE=false en production validée. */
export const isDemo = process.env.DEMO_MODE !== "false";

export const site = {
  name: "Moriah Gift",
  /** Description par défaut (accueil) : ~155 caractères, mots-clés locaux en tête. */
  description:
    "Cadeaux personnalisés et coffrets sur mesure à Dakar : objets au prénom, box anniversaire, cadeaux d’entreprise et numériques, composés sur commande.",
  // Repli sur le domaine de production : une canonique ne doit jamais pointer vers localhost.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://moriahgifts.com").replace(/\/$/, ""),
  locale: "fr_SN",
  language: "fr-SN",
  ogImage: { url: "/og-moriah-gift.jpg", width: 1200, height: 630, alt: "Coffret cadeau Moriah Gift noué d’un ruban bordeaux" },
};

/** Coupe un texte à la limite d'un mot (descriptions générées). */
export function clip(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.–-]+$/, "")}…`;
}

/**
 * Métadonnées d'une page : titre (≤ 60 caractères conseillés), description, canonique, Open Graph, Twitter.
 * `title` est le titre de la page ; la marque est ajoutée automatiquement, sauf si `absoluteTitle` est fourni.
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description = site.description,
  path = "/",
  image,
}: {
  title?: string;
  absoluteTitle?: string;
  description?: string;
  path?: string;
  image?: { url: string; width?: number; height?: number; alt: string };
}): Metadata {
  const fullTitle = absoluteTitle ?? (title ? `${title} | ${site.name}` : `${site.name} · Cadeaux personnalisés et coffrets sur mesure à Dakar`);
  const img = image ?? site.ogImage;
  return {
    title: { absolute: fullTitle },
    description,
    metadataBase: new URL(site.url),
    applicationName: site.name,
    appleWebApp: { capable: true, title: site.name, statusBarStyle: "black-translucent" },
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images: [img],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [img.url] },
    robots: isDemo
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
    },
    formatDetection: { telephone: false, email: false, address: false },
    category: "shopping",
  };
}
