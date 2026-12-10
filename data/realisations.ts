/**
 * Réalisations authentiques de Moriah Gift :
 * - Réalisations physiques filmées en vidéo à l'atelier (coffret gravé musique + composition féminine)
 * - Réalisation numérique en ligne co-créée avec Majeli Connect (mariage de Daba Diarra & Daniel Dione)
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

export type DigitalCapture = {
  id: string;
  onglet: string;
  legende: string;
  src: string;
  alt: string;
};

export const realisationNumerique = {
  slug: "mariage-daba-daniel",
  couple: "Daba Diarra & Daniel Dione",
  titre: "Le patrimoine numérique du mariage de Daba & Daniel",
  dateLieu: "16 Janvier 2027 · Parcelles Assainies & Notre Dame du Liban, Dakar",
  url: "https://mariage-daba.netlify.app",
  urlLabel: "mariage-daba.netlify.app",
  partenaire: {
    nom: "Majeli Connect",
    url: "https://majeliconnect.com",
  },
  intention:
    "Bien plus qu’un faire-part éphémère : un véritable écrin numérique vivant, co-réalisé avec notre partenaire Majeli Connect, pour réunir les familles Dione et Diarra autour des quatre cérémonies et conserver à jamais l’émotion de leur histoire.",
  attentions: [
    {
      titre: "Enveloppe velours & sceau DD",
      texte: "Les invités touchent un sceau de cire au monogramme du couple pour ouvrir l’expérience.",
    },
    {
      titre: "Histoire & regards croisés",
      texte: "Leur rencontre racontée en 4 chapitres avec les confidences personnelles de Daba et Daniel.",
    },
    {
      titre: "Quatre cérémonies, un seul serment",
      texte: "La Dot, le Mariage Civil, l’Église Universelle Parcelles et Notre Dame du Liban, avec itinéraires et compte à rebours en direct.",
    },
    {
      titre: "Galerie 3D à 360° & films",
      texte: "Un carrousel immersif à faire tourner du doigt, accompagné des films de la Mairie et d’un album plein écran.",
    },
    {
      titre: "Invitation 3D & Livre d’or",
      texte: "Une carte d’invitation scellée à briser et un espace dédié pour recueillir les vœux des proches.",
    },
    {
      titre: "Pensé pour le mobile & WhatsApp",
      texte: "Accessible instantanément par lien privé ou QR code, comme un souvenir familial à garder.",
    },
  ],
  mobileCapture: {
    src: "/assets/realisations/mariage-daba-mobile",
    alt: "Aperçu mobile du site de mariage Daba Diarra & Daniel Dione avec compte à rebours en direct",
  },
  captures: [
    {
      id: "ouverture",
      onglet: "01 · Ouverture",
      legende: "Ouverture cinématographique avec compte à rebours en direct, itinéraires et accès au livre d’or.",
      src: "/assets/realisations/mariage-daba-hero",
      alt: "Page d’ouverture du site de mariage de Daba Diarra et Daniel Dione",
    },
    {
      id: "sceau",
      onglet: "02 · Sceau DD",
      legende: "Enveloppe velours embossée scellée au monogramme DD : les invités brisent le sceau pour entrer.",
      src: "/assets/realisations/mariage-daba-sceau",
      alt: "Enveloppe velours bordeaux scellée au monogramme DD de Daba et Daniel",
    },
    {
      id: "galerie360",
      onglet: "03 · Galerie 360°",
      legende: "Galerie photo 3D rotative à 360° consacrée au Mariage Civil aux Parcelles Assainies, Dakar.",
      src: "/assets/realisations/mariage-daba-galerie360",
      alt: "Galerie 3D rotative à 360 degrés du mariage civil de Daba et Daniel",
    },
    {
      id: "invitation",
      onglet: "04 · Invitation 3D",
      legende: "Enveloppe d’invitation 3D « Nos chers invités » pour la cérémonie du 16 janvier 2027 à 16h00.",
      src: "/assets/realisations/mariage-daba-invitation",
      alt: "Invitation 3D scellée du mariage de Daba et Daniel",
    },
  ] as DigitalCapture[],
};

export const getRealisation = (slug: string) => realisations.find((r) => r.slug === slug);
