/**
 * Réalisations authentiques : deux commandes, deux clientes (brief du 01/12/2026).
 * Sources : 7 vidéos WhatsApp du 28/11/2026 (Moriah-Gift/01_REFERENCES/videos-sources, R08–R14).
 * R08 et R09 sont deux prises du même stylo : seule R09 est publiée.
 * Autorisation de publication (nom gravé, visage de la destinataire) déclarée obtenue par
 * Majeli Connect le 01/12/2026 — conserver la preuve écrite avant la mise en ligne.
 */
export type Clip = { src: string; poster: string; titre: string; duree: string; son: boolean };

export type Realisation = {
  slug: string;
  titre: string;
  resume: string;
  details: string[];
  clips: Clip[];
};

export const realisations: Realisation[] = [
  {
    slug: "coffret-musique",
    titre: "Un coffret autour de la musique",
    resume:
      "Pour un passionné de musique, un coffret noir où chaque objet porte son nom et une portée musicale. Sur le carnet, la signature de la marque devient « Chaque note raconte une histoire ».",
    details: ["Carnet gravé au nom du destinataire", "Gourde isotherme gravée", "Stylo gravé", "Ceinture et accessoires", "Coffret noir et frisure de papier"],
    clips: [
      { src: "/assets/realisations/carnet-grave.mp4", poster: "/assets/realisations/carnet-grave.webp", titre: "Le carnet gravé", duree: "26 s", son: true },
      { src: "/assets/realisations/gourde-gravee.mp4", poster: "/assets/realisations/gourde-gravee.webp", titre: "La gourde", duree: "14 s", son: true },
      { src: "/assets/realisations/stylo-grave.mp4", poster: "/assets/realisations/stylo-grave.webp", titre: "Le stylo", duree: "4 s", son: true },
    ],
  },
  {
    slug: "composition-feminine",
    titre: "Une composition pour elle",
    resume:
      "Un sac, des chaussures, des parfums et des soins réunis dans une composition transparente, puis le moment où elle la découvre.",
    details: ["Sac à main", "Chaussures", "Parfums et déodorant", "Produits de beauté", "Présentation transparente sur socle rouge"],
    clips: [
      { src: "/assets/realisations/composition-feminine.mp4", poster: "/assets/realisations/composition-feminine.webp", titre: "La composition", duree: "14 s", son: true },
      { src: "/assets/realisations/decouverte-2.mp4", poster: "/assets/realisations/decouverte-2.webp", titre: "La découverte", duree: "48 s", son: true },
      { src: "/assets/realisations/decouverte-1.mp4", poster: "/assets/realisations/decouverte-1.webp", titre: "Le sac", duree: "8 s", son: true },
    ],
  },
];

export const getRealisation = (slug: string) => realisations.find((r) => r.slug === slug);
