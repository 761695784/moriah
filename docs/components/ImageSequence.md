# ImageSequence

## Rôle
Canvas qui dessine une séquence d'images (cadrage cover ou contain), avec chargement progressif et variantes desktop/mobile. Brique de base de `PinnedSequence`.

## Props
`basePath` (dossier avec `desktop/` et `mobile/`, fichiers `000.webp`…), `desktopCount`, `mobileCount`, `load` (démarrer le chargement), `initialFrame`, `fit`, `anchor`, `label` (texte alternatif), `className`. Ref : `ImageSequenceHandle` pour piloter l'image courante.

## Dépendances
Aucune bibliothèque. `scripts/video-to-sequence.sh` pour produire les images.

## Mobile
Variante `mobile/` (moitié moins d'images, plus petites) choisie selon la largeur ; image la plus proche déjà chargée affichée en attendant.

## Performance
Première image immédiate ; les autres une sur quatre d'abord, 4 en parallèle. Budget conseillé : < 6 Mo desktop, < 2 Mo mobile par séquence.

## Erreurs fréquentes
- Séquence qui commence par une image noire : la scène paraît vide à l'arrivée → `startAt` > 0 dans `PinnedSequence`.
- Oublier de mettre à jour `desktopCount` / `mobileCount` après une nouvelle extraction (le script affiche les nombres).
- Images JPEG lourdes : extraire en WebP qualité 70–75.

## Exemple
Voir `PinnedSequence`.

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
