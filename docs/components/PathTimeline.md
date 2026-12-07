# PathTimeline

## Rôle
Frise verticale dont le tracé SVG se dessine au défilement ; chaque étape apparaît quand le trait l'atteint.

## Props
`items: {label, title, text}[]`, `ariaLabel`.

## Dépendances
`gsap` + ScrollTrigger. Couleur du trait : `var(--color-accent)`.

## Mobile
Tracé à gauche, étapes en une colonne ; alternance gauche/droite à partir de `sm`.

## Performance
`stroke-dashoffset` sur un chemin `pathLength=1` : peinture d'un seul SVG.

## Erreurs fréquentes
- Dates ou étapes non vérifiées : la frise est souvent prise pour un historique officiel. N'y mettre que des faits sourcés.
- Utiliser une frise pour un contenu qui n'est pas une séquence : utiliser une liste simple.

## Exemple
```tsx
<PathTimeline ariaLabel="Étapes" items={[{ label: "2019", title: "…", text: "…" }]} />
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
