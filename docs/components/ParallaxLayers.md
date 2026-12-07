# ParallaxLayers

## Rôle
Profondeur par calques : chaque image monte à sa vitesse pendant la traversée de la section.

## Props
`layers: {src, alt?, depth (0→1), className?}[]` (du plus loin au plus proche), `children` (contenu centré), `heightClass`, `className`.

## Dépendances
`gsap` + ScrollTrigger, `next/image`.

## Mobile
Fonctionne tel quel ; préférer 2 calques sur mobile si les images sont lourdes.

## Performance
Anime `yPercent` uniquement. Calques en WebP avec transparence ; le premier en `priority`.

## Erreurs fréquentes
- Calques sans marge verticale : bords visibles pendant le déplacement → le composant étend chaque calque de 12 % en haut et en bas.
- Texte important posé sur une image chargée : vérifier le contraste à chaque position.

## Exemple
```tsx
<ParallaxLayers layers={[{ src: "/l/far.webp", depth: 0.15 }, { src: "/l/near.webp", depth: 0.6 }]}>
  <h2>…</h2>
</ParallaxLayers>
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
