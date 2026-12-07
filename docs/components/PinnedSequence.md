# PinnedSequence

## Rôle
Scène épinglée : la séquence d'images avance avec le défilement (scrub), avec une colonne de texte à côté (desktop) ou dessous (mobile).

## Props
`basePath`, `desktopCount`, `mobileCount`, `label`, `length` (`{desktop: 200, mobile: 150}` en % d'écran), `startAt` (0→1), `children` (texte), `className`, `mediaClassName`.

## Dépendances
`ImageSequence`, `gsap` + ScrollTrigger, `hooks/useReducedMotion`.

## Mobile
Épinglage plus court (`length.mobile`). Texte sous l'image.

## Performance
Chargement des images au premier défilement, à l'approche de la scène ou 2,5 s après le chargement — ne concurrence pas l'image principale.

## Erreurs fréquentes
- Section épinglée dans un parent `overflow: hidden` avec transform : l'épinglage saute. Garder le parent sans transform.
- Plusieurs scènes épinglées enchaînées sans `ScrollTrigger.refresh()` après chargement des polices : décalages.

## Exemple
```tsx
<PinnedSequence basePath="/sequences/produit" desktopCount={120} mobileCount={60}
  label="Le produit pivote et révèle son étiquette." startAt={0.1}>
  <h2>…</h2>
</PinnedSequence>
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
