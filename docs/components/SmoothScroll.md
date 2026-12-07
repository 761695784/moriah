# SmoothScroll

## Rôle
Source unique de défilement : Lenis piloté par le ticker GSAP, ScrollTrigger mis à jour à chaque défilement. Remonte en haut et recalcule les déclencheurs à chaque changement de route.

## Props
Aucune. À monter **une seule fois** dans `app/layout.tsx`.

## Dépendances
`lenis`, `gsap` (via `lib/animations/gsap.ts`), `lib/animations/lenis-store.ts`, `hooks/useReducedMotion`.

## Mobile
Lenis lisse la molette ; le toucher reste natif (pas de `syncTouch`). Désactivé en mouvement réduit : défilement natif.

## Performance
Une seule boucle (ticker GSAP). `lagSmoothing(0)` évite les sauts après un onglet en arrière-plan.

## Erreurs fréquentes
- Monter deux défilements doux (Lenis + `scroll-behavior: smooth` ou un second Lenis) : saccades. Garder `scroll-behavior: auto` sur `html`.
- Utiliser `window.scrollTo` pour une ancre : passer par `scrollToTarget()` (gère Lenis et le natif).
- Oublier `ScrollTrigger.refresh()` après un changement de contenu qui modifie la hauteur.

## Exemple
```tsx
// app/layout.tsx
<body>
  <SmoothScroll />
  {children}
</body>
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
