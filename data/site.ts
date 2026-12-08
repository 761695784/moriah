/**
 * Informations de marque et de contact.
 * Règle : aucune donnée commerciale inventée. Ce qui n'est pas confirmé reste `null`
 * et l'interface affiche une alternative honnête (copie du récapitulatif, « à confirmer »).
 */
export const brand = {
  name: "Moriah Gift",
  signature: "Chaque attention raconte une histoire.",
  signatureCommerciale: "Bien plus qu’un cadeau, une attention qui vous ressemble.",
  adresse: "Dieuppeul, près de l’Université Dakar Bourguiba, Dakar, Sénégal",
  ville: "Dieuppeul · Dakar, Sénégal",
};

/** Numéro WhatsApp professionnel au format international sans « + » ni espaces (Sénégal : +221 77 309 67 27). */
export const whatsappNumber: string =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "221773096727";

/** Affichage lisible du numéro WhatsApp officiel. */
export const whatsappDisplay = "+221 77 309 67 27";

/** Coordonnées officielles de Moriah Gift. */
export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@moriahgifts.com",
  adresse: "Dieuppeul, près de l’Université Dakar Bourguiba, Dakar, Sénégal",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || null,
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || null,
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || null,
};

export function whatsappLink(message: string) {
  if (!whatsappNumber) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/nos-creations", label: "Nos créations" },
  { href: "/cadeaux-numeriques", label: "Cadeaux numériques" },
  { href: "/idees-cadeaux", label: "Idées cadeaux" },
  { href: "/nos-realisations", label: "Réalisations" },
  { href: "/notre-histoire", label: "Notre histoire" },
] as const;

export const navSecondaire = [
  { href: "/entreprises", label: "Entreprises" },
  { href: "/faq", label: "Questions fréquentes" },
  { href: "/informations-pratiques", label: "Informations pratiques" },
  { href: "/contact", label: "Contact" },
] as const;

export const navLegal = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-de-confidentialite", label: "Confidentialité" },
] as const;
