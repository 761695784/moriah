import { site } from "@/lib/seo/metadata";
import { brand, contact, whatsappNumber } from "@/data/site";

/**
 * Données structurées de Moriah Gift.
 * Règle : uniquement des informations confirmées dans data/site.ts (adresse, téléphone, e-mail, fondatrice).
 * Pas d'horaires, de prix, de note ni d'avis tant qu'ils ne sont pas réels et publiés.
 */
const id = (frag: string) => `${site.url}/#${frag}`;

export function organizationSchema() {
  const sameAs = [contact.instagram, contact.tiktok, contact.facebook].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "Store"],
        "@id": id("organisation"),
        name: brand.name,
        alternateName: "Moriah Gifts",
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/icon.png` },
        image: `${site.url}${site.ogImage.url}`,
        description: site.description,
        slogan: brand.signature,
        email: contact.email,
        telephone: whatsappNumber ? `+${whatsappNumber}` : undefined,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Dieuppeul, près de l’Université Dakar Bourguiba",
          addressLocality: "Dakar",
          addressCountry: "SN",
        },
        areaServed: [
          { "@type": "City", name: "Dakar" },
          { "@type": "Country", name: "Sénégal" },
        ],
        founder: { "@type": "Person", name: "Elisabeth Aissatou LEYE" },
        knowsAbout: [
          "Cadeaux personnalisés",
          "Coffrets cadeaux sur mesure",
          "Objets gravés au prénom",
          "Cadeaux d’entreprise",
          "Cadeaux numériques",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: whatsappNumber ? `+${whatsappNumber}` : undefined,
            email: contact.email,
            areaServed: "SN",
            availableLanguage: ["French"],
          },
        ],
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": id("site"),
        url: site.url,
        name: brand.name,
        description: site.description,
        inLanguage: site.language,
        publisher: { "@id": id("organisation") },
      },
    ],
  };
}

/** Fil d'Ariane : Accueil + étapes. Les URL sont absolues. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function faqSchema(items: { q: string; r: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.r },
    })),
  };
}
