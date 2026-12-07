# RingCarousel

## Rôle
Anneau 3D en CSS (sans WebGL) : visuels disposés en cercle, rotation automatique vers le suivant, légende qui se lève.

## Props
`items: {src, alt, title, text}[]` (4 à 8 conseillés), `interval` (s, défaut 3,4), `ariaLabel`.

## Dépendances
`gsap`, `next/image`, `hooks/useInView`, `hooks/useReducedMotion`.

## Mobile
Ratio des panneaux par point de rupture (`--ar` 1.08 / 1.6 / 2.15) ; glisser horizontal (`touch-pan-y` garde le défilement vertical).

## Performance
Anime une seule propriété `transform` sur l'anneau. Lecture auto suspendue hors écran, au survol, pendant le glisser et en mouvement réduit.

## Erreurs fréquentes
- Débordement horizontal de la page : les panneaux latéraux sortent du cadre → `overflow-x-clip` sur la racine (corrigé dans le kit après détection par le script QA).
- Panneaux trop petits sur mobile si un seul ratio est utilisé.
- Contrôles : flèches, points, pause et clavier (←/→) sont fournis ; ne pas les retirer.

## Exemple
```tsx
<RingCarousel ariaLabel="Nos paysages" items={[{ src: "/img/1.webp", alt: "…", title: "…", text: "…" }]} />
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
