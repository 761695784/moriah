/**
 * Univers de Moriah Gift.
 * `statut` :
 *  - "deja-realise" : produits déjà vendus selon le brief de Majeli Connect (01/12/2026)
 *  - "a-confirmer"  : possibilité évoquée, catalogue et disponibilités à confirmer avec la fondatrice
 *  - "en-preparation" : offre envisagée, non commercialisée à ce jour
 * Les images sont des visuels d'inspiration générés (inventaire Moriah-Gift, MG03–MG17),
 * jamais présentés comme des produits en stock.
 */
export type Statut = "deja-realise" | "a-confirmer" | "en-preparation";

export type Univers = {
  slug: string;
  nom: string;
  accroche: string;
  texte: string;
  deja: string[];
  personnalisation: string[];
  statut: Statut;
  images: { src: string; alt: string }[];
  realisation?: string;
};

export const univers: Univers[] = [
  {
    slug: "objets-personnalises",
    nom: "Objets personnalisés",
    accroche: "Un prénom, un motif, une phrase : l’objet devient le sien.",
    texte:
      "Carnets, mugs, gourdes et stylos sont les objets que Moriah Gift personnalise déjà. On part de ce que vous savez de la personne — une passion, un surnom, une date — et on le fait apparaître sur l’objet.",
    deja: ["Cahiers et carnets personnalisés", "Mugs personnalisés", "Gourdes personnalisées", "Stylos personnalisés"],
    personnalisation: ["Prénom ou nom", "Court message", "Motif lié à une passion", "Choix des couleurs selon les modèles disponibles"],
    statut: "deja-realise",
    images: [
      { src: "/assets/objets/cahier", alt: "Carnet noir à élastique bordeaux, couverture vierge prête à personnaliser" },
      { src: "/assets/objets/gourde", alt: "Gourde bordeaux mat à bouchon doré" },
      { src: "/assets/objets/mug", alt: "Mug ivoire à face vierge" },
      { src: "/assets/objets/stylo", alt: "Stylo bordeaux à attributs dorés" },
    ],
    realisation: "coffret-musique",
  },
  {
    slug: "beaute-et-parfums",
    nom: "Beauté et parfums",
    accroche: "Des parfums et des soins choisis pour la personne, pas au hasard.",
    texte:
      "Parfums, déodorants et produits de beauté font partie des commandes déjà réalisées. Les marques et références proposées dépendent des disponibilités du moment : elles sont confirmées avec vous avant toute composition.",
    deja: ["Parfums", "Déodorants", "Produits de beauté féminins"],
    personnalisation: ["Choix selon les goûts de la personne", "Association avec d’autres attentions", "Carte et message"],
    statut: "deja-realise",
    images: [
      { src: "/assets/objets/parfum-deodorant", alt: "Flacon de parfum ambré et déodorant bordeaux" },
      { src: "/assets/objets/beaute", alt: "Pot de crème, rouge à lèvres et sérum sur fond ivoire" },
    ],
    realisation: "composition-feminine",
  },
  {
    slug: "bijoux-et-accessoires",
    nom: "Bijoux et accessoires",
    accroche: "Un détail qui se porte, et qui rappelle qui l’a offert.",
    texte:
      "Des bijoux ont déjà été offerts par Moriah Gift. La sélection varie selon les possibilités du moment ; dites-nous le style de la personne et votre budget, nous vous proposons ce qui est réellement disponible.",
    deja: ["Bijoux"],
    personnalisation: ["Écrin et présentation", "Carte et message", "Association dans un coffret"],
    statut: "deja-realise",
    images: [{ src: "/assets/objets/bijou-ecrin", alt: "Collier doré dans un écrin de velours bordeaux" }],
  },
  {
    slug: "mode-et-elegance",
    nom: "Mode et élégance",
    accroche: "Sacs, chaussures et accessoires, pour celles et ceux qui aiment être surpris.",
    texte:
      "Des sacs et des chaussures ont été intégrés à des compositions déjà livrées. Tailles, modèles et couleurs se décident ensemble, sur WhatsApp, à partir de ce qui est disponible.",
    deja: ["Sacs", "Chaussures"],
    personnalisation: ["Choix du modèle et de la couleur", "Taille à préciser", "Mise en coffret"],
    statut: "deja-realise",
    images: [{ src: "/assets/objets/sac-chaussures", alt: "Sac à main bordeaux et escarpins noirs" }],
    realisation: "composition-feminine",
  },
  {
    slug: "coffrets-sur-mesure",
    nom: "Coffrets sur mesure",
    accroche: "Plusieurs attentions réunies, pensées comme une seule histoire.",
    texte:
      "Le coffret réunit des objets choisis pour une personne : un objet gravé, un parfum, un accessoire, une carte. C’est la forme de nos deux premières commandes. La composition, le contenant et l’emballage s’adaptent à votre budget.",
    deja: ["Compositions de cadeaux réunissant plusieurs produits"],
    personnalisation: ["Thème du coffret", "Objets gravés au prénom", "Couleurs et emballage", "Message"],
    statut: "deja-realise",
    images: [
      { src: "/assets/objets/coffret-feminin", alt: "Coffret ivoire doublé de bordeaux avec parfum, collier et carte" },
      { src: "/assets/objets/coffret-masculin", alt: "Coffret ivoire avec carnet, gourde et stylo" },
      { src: "/assets/objets/coffret-garni", alt: "Coffret ivoire garni de petits cadeaux" },
    ],
    realisation: "coffret-musique",
  },
  {
    slug: "souvenirs-et-emotions",
    nom: "Souvenirs et émotions",
    accroche: "Garder une trace d’un moment, d’une personne, d’une histoire.",
    texte:
      "Albums, lettres, créations autour d’une date ou d’un message : cet univers est en préparation. Si vous avez une idée précise, décrivez-la : c’est exactement le type de demande que Moriah Gift aime étudier.",
    deja: [],
    personnalisation: ["Photos et souvenirs fournis par vous", "Texte ou lettre", "Mise en forme à définir ensemble"],
    statut: "en-preparation",
    images: [
      { src: "/assets/objets/album", alt: "Album souvenir ouvert aux pages ivoire" },
      { src: "/assets/objets/enveloppe", alt: "Enveloppe ivoire scellée d’un cachet de cire bordeaux" },
    ],
  },
];

export const statutLabel: Record<Statut, string> = {
  "deja-realise": "Déjà réalisé pour nos clientes",
  "a-confirmer": "Possibilité à confirmer",
  "en-preparation": "Offre en préparation",
};

export const getUnivers = (slug: string) => univers.find((u) => u.slug === slug);
