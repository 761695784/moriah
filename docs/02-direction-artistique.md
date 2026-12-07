# Moriah Gift — Direction artistique et storyboard

> La Casamançaise devait impressionner. Moriah Gift doit émouvoir.

## Idée directrice : « L’étiquette »
Le geste le plus intime d’un cadeau, c’est d’écrire le prénom sur l’étiquette. Le site commence par là : le visiteur écrit **pour qui** est le cadeau sur l’étiquette attachée au ruban, et ce prénom le suit ensuite partout — sur la carte qui sort du coffret, gravé sur le carnet, doré sur la gourde, imprimé sur le mug, dans la lettre numérique, dans le titre final et dans la demande envoyée. C’est la réalité du métier de Moriah Gift (la première commande portait un nom gravé sur chaque objet).

**Registre des signatures** : nature « personnalisation en direct par le visiteur ». Différente du « tracé qui relie les chapitres » et du « fond shader + mot géant » de La Casamançaise. Le ruban fil conducteur du brief a été volontairement écarté pour cette raison (trop proche du trait d’or).

## Palette (origine de chaque valeur)
Décision Majeli Connect du 01/12/2026 : **les fonds de page sont blancs ou bordeaux** (l’ivoire `#F8F5EF` et le beige « studio » sont abandonnés). Les photos ne sont pas retouchées : leur fond beige reste visible, fondu sur les bords dans la scène d’ouverture.

| Nom | Hex | Origine | Rôle |
|---|---|---|---|
| Blanc | `#FFFFFF` | décision du 01/12/2026 | fond dominant (lecture, scène d’ouverture, créateur) |
| Bordeaux | `#801624` | Cahier des charges / planche de marque | titres, actions principales, sections fortes (univers, final, réalisations, pages intérieures) |
| Bordeaux nuit | `#3B0B13` | dérivé du bordeaux | cadeaux numériques, pied de page, menu mobile |
| Champagne | `#D4AF7C` | CDC | détails, numéros, liens sur fond sombre — jamais du texte courant sur ivoire (contraste insuffisant) |
| Taupe | `#A98768` | CDC | mentions secondaires |
| Brun | `#5D4037` | CDC | texte courant (≈ 9:1 sur ivoire) |
| Encre | `#502212` | relevé sur le logo officiel | écriture sur l’étiquette et la carte |

Écart constaté : le logo officiel PNG est brun/bronze (`#502212`, `#683C10`), la planche de marque est bordeaux/or. Le site utilise le PNG officiel sur fond clair et la déclinaison ivoire/or sur fond sombre, sans modification.

## Typographies (locales, OFL)
- **Bodoni Moda** (variable, axe optique) — titres. Écho des pleins et déliés du « Moriah » du logo, registre parfumerie sans être distant.
- **Jost** — texte, interface. Géométrique, lisible, accents français complets.
- **Pinyon Script** — uniquement pour l’écriture du visiteur (étiquette, carte, gravure calligraphiée, lettre). C’est une écriture « à la main », pas une décoration.

Écartés : Cormorant + Manrope (piste du brief) — trop présents dans les gabarits « luxe » génériques.

## Règles de composition
- Texte ferré à gauche, titres à l’échelle de l’écran, une colonne de lecture ≤ 38 rem.
- Alternance blanc / bordeaux : accueil = blanc, blanc, bordeaux (univers), blanc, bordeaux nuit (numérique), blanc, bordeaux (final avec l’étiquette).
- Index éditoriaux (grandes lignes en serif) au lieu de grilles de cartes.
- Numérotation seulement là où il y a une vraie séquence (déroulé de commande, étapes du créateur).
- Visuels générés : mention « Visuel d’inspiration » systématique. Réalisations : vidéos réelles, jamais mélangées.

## Révision anti-générique (faite avant le code)
- Blanc + bordeaux + serif : la différence se fait par la signature interactive, l’écriture manuscrite et les grands aplats bordeaux.
- Pas de sur-titres en capitales, pas de cartes à ombre grise, pas de fondu-glissé sur chaque section : une seule orchestration (l’ouverture), le reste répond aux gestes.

## Storyboard de l’accueil
| # | Scène | Idée | Geste | Repli (sans JS / mouvement réduit / mobile) |
|---|---|---|---|---|
| 1 | **L’ouverture** (épinglée +210 % / +150 % mobile) | Un cadeau se prépare pour quelqu’un | écrire le prénom ; défiler : le ruban se dénoue, le couvercle se lève et s’écarte, six attentions montent du coffret, la carte porte le prénom | image du coffret noué + titre + actions ; mobile : cadrage serré puis recul |
| 2 | **Son prénom, là où il compte** | La personnalisation est le métier | taper un prénom, choisir écriture et motif → aperçu sur carnet, gourde, mug, stylo | aperçu statique ; carrousel horizontal sur mobile |
| 3 | **Bien plus que des coffrets** | La diversité des univers | survol : l’image suit le curseur | vignettes dans chaque ligne |
| 4 | **Deux clientes, deux histoires** | Preuve réelle, sans exagération | lancer les vidéos (son) | posters |
| 5 | **Certains cadeaux s’ouvrent avec un lien** | Le cadeau numérique | briser le cachet → la lettre se déplie | lettre ouverte d’emblée |
| 6 | **De l’idée au ruban** | Comment ça se passe | lecture | — |
| 7 | **Final** | Retour au coffret noué, au prénom choisi | « Et pour Aïcha, on imagine quoi ? » | — |

## Alternatives créatives (à discuter au point de validation)
1. **Ouverture 100 % vidéo** : remplacer le fondu du ruban par la séquence Flow V01 essai 2 (prête dès que le fichier est récupéré).
2. **Coffret en 3D temps réel** (R3F) : boîte et ruban modélisés, ouverture manipulable au doigt ; plus lourd, à réserver aux appareils capables.
3. **Version « lettre d’abord »** : l’accueil s’ouvre sur l’enveloppe scellée au lieu du coffret, pour mettre le numérique au premier plan.
