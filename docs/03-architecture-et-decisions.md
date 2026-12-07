# Moriah Gift — Architecture et décisions techniques

## Routes
```
/                                   accueil immersif
/nos-creations                      index des univers
/nos-creations/[univers]            6 univers (generateStaticParams)
/cadeaux-numeriques                 offre en préparation
/cadeaux-numeriques/demo            lettre numérique interactive (éditeur + ouverture)
/occasions                          8 occasions, ancres, lien vers le créateur pré-rempli
/creer-mon-cadeau                   créateur en 7 étapes → récapitulatif → WhatsApp / copie
/nos-realisations                   2 commandes réelles, 6 vidéos
/notre-histoire  /entreprises  /contact  /faq  /informations-pratiques
/mentions-legales  /politique-de-confidentialite   (à compléter)
robots.txt (Disallow en démo) · sitemap.xml · 404
```
Paramètres acceptés par le créateur : `prenom`, `occasion` (slug), `univers` (slug ou `numerique`), `ecriture` (`script|serif|sans`), `motif` (`aucun|coeur|musique`).

## Pile
Starter Majeli Immersive conservé : Next.js 16.4 (App Router, `cacheComponents`), React 19.3, TypeScript strict, Tailwind 4, GSAP 3.15 + ScrollTrigger, Lenis 1.3, `proxy.ts` (Basic Auth + noindex). Ajouts : polices locales `@fontsource` (Bodoni Moda, Jost, Pinyon Script), `lucide-react` (installé, non utilisé à ce jour). Pas de Three.js : la scène signature n’en a pas besoin (voir ci-dessous).

## Données (prêtes pour un futur CMS)
`data/site.ts` (coordonnées via variables d’environnement, jamais en dur), `data/univers.ts` (statut honnête par univers), `data/occasions.ts`, `data/realisations.ts`, `data/scene.ts` (géométrie de la scène).

## Scène « L’ouverture » — choix de la technique
- **Calques découpés** plutôt que vidéo ou 3D : le couvercle, la paroi avant et six cadeaux sont découpés (rembg `isnet-general-use`) dans MG02/MG20 ; le fond (plateau) est MG02 dont le couvercle a été effacé par un modèle de fond polynomial + grain. Avantages : pilotable au défilement dans les deux sens, net à toutes les tailles, ≈ 0,25 Mo pour toute la scène, chaque objet devient un lien.
- La paroi avant est un calque au-dessus des cadeaux : ils « sortent » vraiment de la boîte.
- Le prénom s’écrit sur la carte (révélation `clip-path`).
- Le dénouement du ruban est pour l’instant un fondu MG01 → MG21 (même cadrage). **À remplacer** par la séquence Flow V01 essai 2 : `scripts/video-to-sequence.sh` puis renseigner `untieSequence` dans `data/scene.ts` (le composant `ImageSequence` du starter est prêt).
- Script de reproduction : `scripts/scene-layers.py` (chemins à adapter au poste).

## Médias
`scripts/prepare-media.py` : WebP 1100/560 px (objets), 1672/800 px (scènes), logos sans perte. Vidéos des réalisations : H.264 CRF 27, ≤ 832 px de haut, AAC 96 kb/s, `faststart`, `preload="none"` (rien n’est téléchargé avant le clic). Poids total `public/assets` ≈ 10 Mo, dont 8,3 Mo de vidéos chargées uniquement au clic.

## Accessibilité et repli
- Aucun écran de chargement (le `loading.tsx` a été retiré : il masquait le contenu sans JavaScript).
- Sans JS : titres, textes, image d’ouverture, liens visibles. Mouvement réduit : pas d’épinglage, état statique.
- Étiquette : `<label>` + `<input>` réel ; liens des objets inactifs (`tabIndex=-1`) tant que la composition n’est pas révélée.
- Créateur : focus déplacé sur le titre de chaque étape, `role="status"` sur la copie.

## Évolutions préparées
CMS (les `data/*.ts` deviennent des collections), commandes (le récapitulatif est déjà structuré), paiement Wave / Orange Money, téléversement sécurisé, assistant de recommandation (les choix du créateur sont typés).
