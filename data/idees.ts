/**
 * Idées de cadeaux — catalogue « sur commande ».
 * Moriah Gift achète les articles et compose le cadeau après chaque commande (brief de Majeli Connect, 01/12/2026).
 * Aucune idée n'est présentée comme un produit en stock ; aucun prix n'est affiché (le visiteur indique son budget).
 * Images : visuels d'illustration générés avec Google Flow (Nano Banana, 01/12/2026), sans marque ni personne.
 * `deja` : idée correspondant à une commande réellement livrée (voir data/realisations.ts).
 */
export type PourQui = "elle" | "lui" | "enfants" | "couple" | "parents" | "entreprise";

export const pourQui: { id: PourQui; nom: string }[] = [
  { id: "elle", nom: "Pour elle" },
  { id: "lui", nom: "Pour lui" },
  { id: "enfants", nom: "Pour les enfants" },
  { id: "couple", nom: "Pour un couple" },
  { id: "parents", nom: "Pour les parents" },
  { id: "entreprise", nom: "Pour l’entreprise" },
];

export type Idee = {
  id: string;
  nom: string;
  texte: string;
  pour: PourQui[];
  occasions: string[];
  deja?: string;
};

export const idees: Idee[] = [
  { id: "coffret-beaute", nom: "Coffret beauté et soins", texte: "Crèmes, sérum, rouge à lèvres et un parfum, choisis selon sa peau et ses goûts.", pour: ["elle", "parents"], occasions: ["anniversaire", "fete-des-meres", "juste-pour-faire-plaisir", "amour-et-couple", "remerciement"], deja: "composition-feminine" },
  { id: "fleurs-chocolats", nom: "Fleurs et chocolats", texte: "Un bouquet de roses et une boîte de chocolats fins, livrés ensemble.", pour: ["elle", "parents", "couple"], occasions: ["amour-et-couple", "anniversaire", "juste-pour-faire-plaisir", "remerciement", "fete-des-meres"] },
  { id: "collier-prenom", nom: "Bijou en écrin", texte: "Un collier ou un bracelet délicat, présenté dans un écrin de velours.", pour: ["elle"], occasions: ["anniversaire", "amour-et-couple", "felicitations", "mariage", "fete-des-meres"] },
  { id: "sac-accessoires", nom: "Sac et accessoires", texte: "Un sac à main, un foulard, des boucles d’oreilles : un ensemble qui lui ressemble.", pour: ["elle"], occasions: ["anniversaire", "juste-pour-faire-plaisir", "fetes", "felicitations"], deja: "composition-feminine" },
  { id: "parfum-bougie", nom: "Parfum et bougie parfumée", texte: "Un parfum choisi pour elle et une bougie assortie pour la maison.", pour: ["elle", "couple"], occasions: ["anniversaire", "amour-et-couple", "juste-pour-faire-plaisir", "fetes"] },
  { id: "spa-bien-etre", nom: "Coffret bien-être", texte: "Peignoir, sels de bain et bougie : une soirée rien que pour elle.", pour: ["elle", "parents"], occasions: ["fete-des-meres", "anniversaire", "remerciement", "juste-pour-faire-plaisir"] },
  { id: "foulard-soie", nom: "Foulard et accessoires cheveux", texte: "Un foulard soyeux aux motifs élégants, avec des accessoires dorés.", pour: ["elle", "parents"], occasions: ["fetes", "fete-des-meres", "anniversaire"] },
  { id: "coffret-maman", nom: "Coffret pour maman", texte: "Un châle doux, un parfum et une carte écrite pour elle.", pour: ["parents", "elle"], occasions: ["fete-des-meres", "anniversaire", "fetes"] },

  { id: "montre-homme", nom: "Montre et bracelet", texte: "Une montre classique et un bracelet en cuir, dans un écrin.", pour: ["lui"], occasions: ["anniversaire", "felicitations", "fete-des-peres", "amour-et-couple"] },
  { id: "parfum-portefeuille", nom: "Parfum et portefeuille", texte: "Un parfum pour homme et un portefeuille en cuir, noués ensemble.", pour: ["lui"], occasions: ["anniversaire", "amour-et-couple", "fete-des-peres", "fetes"] },
  { id: "soin-barbe", nom: "Coffret soin homme", texte: "Huile à barbe, peigne en bois, blaireau et baume.", pour: ["lui"], occasions: ["fete-des-peres", "anniversaire", "juste-pour-faire-plaisir"] },
  { id: "carnet-stylo-gourde", nom: "Carnet, stylo et gourde gravés", texte: "Trois objets du quotidien gravés à son nom, avec un motif qui lui parle.", pour: ["lui", "elle", "entreprise"], occasions: ["felicitations", "remerciement", "evenements-professionnels", "anniversaire"], deja: "coffret-musique" },
  { id: "tech-accessoires", nom: "Accessoires high-tech", texte: "Écouteurs sans fil, batterie externe, câble : utile tous les jours.", pour: ["lui", "enfants"], occasions: ["anniversaire", "felicitations", "fetes"] },
  { id: "maillot-sport", nom: "Maillot et ballon", texte: "Pour le passionné de foot : un maillot et un ballon.", pour: ["lui", "enfants"], occasions: ["anniversaire", "fetes", "juste-pour-faire-plaisir"] },

  { id: "jouets-eveil", nom: "Jouets d’éveil", texte: "Anneaux à empiler, cubes en bois et une peluche toute douce.", pour: ["enfants"], occasions: ["anniversaire", "naissance-et-bapteme", "fetes"] },
  { id: "box-naissance", nom: "Box naissance", texte: "Bodys, couverture, chaussons et doudou pour accueillir bébé.", pour: ["enfants", "parents"], occasions: ["naissance-et-bapteme"] },
  { id: "cartable-ecole", nom: "Cartable et fournitures", texte: "Un cartable, une trousse et ses crayons pour bien commencer l’année.", pour: ["enfants"], occasions: ["felicitations", "anniversaire", "fetes"] },
  { id: "livre-puzzle", nom: "Livre et puzzle", texte: "Un bel album illustré et un puzzle en bois pour les petits curieux.", pour: ["enfants"], occasions: ["anniversaire", "fetes", "juste-pour-faire-plaisir"] },
  { id: "deco-surprise", nom: "Décor surprise", texte: "Ballons, gâteau et décoration préparés pour la surprise, selon le lieu.", pour: ["elle", "lui", "enfants", "couple", "parents"], occasions: ["anniversaire", "juste-pour-faire-plaisir", "amour-et-couple"] },

  { id: "duo-saint-valentin", nom: "Duo pour les amoureux", texte: "Deux mugs assortis, des chocolats et une rose, à graver à vos deux prénoms.", pour: ["couple"], occasions: ["amour-et-couple", "mariage", "anniversaire"] },
  { id: "diner-romantique", nom: "Panier soirée à deux", texte: "Jus de bissap, deux verres, bougies et douceurs pour un dîner à la maison.", pour: ["couple"], occasions: ["amour-et-couple", "mariage", "anniversaire"] },
  { id: "cadre-album", nom: "Cadre et album souvenir", texte: "Un cadre doré et un album à remplir de vos plus belles photos.", pour: ["couple", "parents", "elle"], occasions: ["mariage", "anniversaire", "naissance-et-bapteme", "amour-et-couple"] },
  { id: "coffret-maries", nom: "Coffret pour les mariés", texte: "Verres en cristal, cadre doré et linge brodé pour leur nouvelle maison.", pour: ["couple"], occasions: ["mariage"] },

  { id: "the-cafe", nom: "Coffret thé et café", texte: "Kinkéliba, café, théière et petits verres, pour les moments partagés.", pour: ["parents", "lui", "entreprise"], occasions: ["remerciement", "fetes", "fete-des-peres", "evenements-professionnels"] },
  { id: "coffret-fete", nom: "Coffret de fête", texte: "Tapis de prière, chapelet et huile de musc pour la Korité ou la Tabaski.", pour: ["parents", "lui", "elle"], occasions: ["fetes"] },
  { id: "panier-gourmand", nom: "Panier gourmand", texte: "Dattes, fruits secs, arachides grillées et jus de bissap.", pour: ["parents", "entreprise", "couple"], occasions: ["fetes", "remerciement", "evenements-professionnels"] },
  { id: "coffret-noel", nom: "Coffret de fin d’année", texte: "Bougie, chocolats et une petite décoration dorée.", pour: ["elle", "lui", "parents", "entreprise"], occasions: ["fetes", "evenements-professionnels"] },
  { id: "box-gourmande", nom: "Box gourmande", texte: "Macarons, truffes et sablés dans une boîte nouée de bordeaux.", pour: ["elle", "lui", "enfants", "parents", "couple", "entreprise"], occasions: ["juste-pour-faire-plaisir", "remerciement", "anniversaire", "fetes", "evenements-professionnels"] },
  { id: "coffret-diplome", nom: "Coffret réussite", texte: "Un beau stylo, un cadre pour le diplôme et un mot de félicitations.", pour: ["lui", "elle", "enfants"], occasions: ["felicitations"] },
  { id: "coffret-merci", nom: "Petit coffret merci", texte: "Une bougie, quelques chocolats et une carte, pour dire merci simplement.", pour: ["elle", "lui", "parents", "entreprise"], occasions: ["remerciement", "juste-pour-faire-plaisir"] },

  { id: "coffret-entreprise", nom: "Coffrets clients et partenaires", texte: "Des coffrets identiques pour toute une liste, personnalisés au nom de chacun.", pour: ["entreprise"], occasions: ["evenements-professionnels", "fetes", "remerciement"] },
  { id: "kit-bienvenue", nom: "Kit de bienvenue", texte: "Tote bag, mug, carnet et stylo pour accueillir un nouveau collaborateur.", pour: ["entreprise"], occasions: ["evenements-professionnels"] },
];

export const ideeImage = (id: string) => `/assets/idees/${id}`;
export const getIdee = (id: string) => idees.find((i) => i.id === id);
