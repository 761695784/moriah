/**
 * Géométrie de la scène « L'ouverture » (accueil), en pixels du cadre d'origine 1672 × 941.
 * Calques découpés (rembg isnet) dans MG02 (couvercle, paroi avant) et MG20 (cadeaux) :
 * voir scripts/scene-layers.py et docs/inventaire-animations.md.
 */
export const FRAME = { w: 1672, h: 941 };

export type Rect = { x: number; y: number; w: number; h: number };

/** Couvercle : position posée (coffret fermé), position MG02 (soulevé), position finale MG20 (en haut à droite). */
export const lid = {
  src: "/assets/scene/lid.webp",
  closed: { x: 505, y: 427, w: 637, h: 211 },
  lifted: { x: 505, y: 227, w: 637, h: 211 },
  final: { x: 1150, y: 18, w: 470, h: 156 },
};

export const front: Rect & { src: string } = { src: "/assets/scene/front.webp", x: 515, y: 468, w: 616, h: 382 };

export type Gift = Rect & {
  id: string;
  src: string;
  alt: string;
  label: string;
  href: string;
};

/** Cadeaux à leur position finale (composition MG20). */
export const gifts: Gift[] = [
  { id: "carnet", src: "/assets/scene/carnet.webp", alt: "Carnet noir", label: "Objets personnalisés", href: "/nos-creations/objets-personnalises", x: 280, y: 224, w: 224, h: 277 },
  { id: "gourde", src: "/assets/scene/gourde.webp", alt: "Gourde bordeaux", label: "Gourdes gravées", href: "/nos-creations/objets-personnalises", x: 490, y: 150, w: 145, h: 236 },
  { id: "mug", src: "/assets/scene/mug.webp", alt: "Mug ivoire", label: "Mugs", href: "/nos-creations/objets-personnalises", x: 689, y: 143, w: 200, h: 173 },
  { id: "parfum", src: "/assets/scene/parfum.webp", alt: "Flacon de parfum", label: "Beauté et parfums", href: "/nos-creations/beaute-et-parfums", x: 872, y: 160, w: 163, h: 228 },
  { id: "ecrin", src: "/assets/scene/ecrin.webp", alt: "Écrin à bijou", label: "Bijoux", href: "/nos-creations/bijoux-et-accessoires", x: 1037, y: 258, w: 173, h: 157 },
  { id: "carte", src: "/assets/scene/carte.webp", alt: "Carte ivoire", label: "Votre message", href: "/creer-mon-cadeau", x: 1197, y: 287, w: 224, h: 196 },
];

/** Centre de l'ouverture du coffret : point de départ des cadeaux (caché derrière la paroi avant). */
export const boxMouth = { x: 823, y: 690 };

/** Base du coffret (avec doublure) et ruban posé, détourés dans MG02 : ils prennent le relais de la séquence. */
export const base: Rect & { src: string } = { src: "/assets/scene/base.webp", x: 513, y: 439, w: 620, h: 413 };
export const ribbonFloor: Rect & { src: string } = { src: "/assets/scene/ruban-sol.webp", x: 156, y: 569, w: 304, h: 302 };

/**
 * Séquence du ruban qui se dénoue : Google Flow V01 essai 2, 1,0 s → 7,6 s, 12 i/s, détourée image par image
 * (rembg) pour flotter sur le velours bordeaux. Recadrage 880 × 440 de la vidéo 1280 × 720 (y = 230),
 * soit ce rectangle dans le cadre 1672 × 941. La dernière image coïncide avec base + couvercle + ruban posé.
 */
export const untieSequence = {
  basePath: "/assets/sequences/ruban",
  desktopCount: 80,
  mobileCount: 80,
  rect: { x: 0, y: 300.4, w: 1149.5, h: 574.75 },
};

/** Centre de l'ouverture : point d'entrée de la caméra quand on « plonge » dans le coffret. */
export const diveOrigin = { x: 823, y: 520 };
