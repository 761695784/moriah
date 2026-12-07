# ParticleCanvas

## Rôle
Particules Canvas 2D (pluie ou bulles) en fond décoratif.

## Props
`mode: 'rain' | 'bubbles'`, `density` (défaut 60), `color` ("r,g,b"), `className`.

## Dépendances
`hooks/useInView`, `hooks/useReducedMotion`.

## Mobile
Densité divisée par deux.

## Performance
Suspendu hors écran, absent en mouvement réduit. Pas de WebGL : quelques dizaines d'éléments suffisent.

## Erreurs fréquentes
- Canvas au-dessus du contenu : le placer avant le contenu, en `absolute inset-0`, sans `pointer-events`.

## Exemple
```tsx
<section className="relative">
  <ParticleCanvas mode="bubbles" className="absolute inset-0" />
  …
</section>
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
