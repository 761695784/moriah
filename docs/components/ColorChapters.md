# ColorChapters

## Rôle
Chapitres de couleur épinglés : une vague circulaire de la couleur suivante recouvre la précédente, un mot géant glisse, le contenu change. Navigation par chapitres.

## Props
`chapters: {color, ink, word, title, text, media?}[]`, `ariaLabel`.

## Dépendances
`gsap` + ScrollTrigger, `lib/animations/lenis-store` (`scrollToTarget`). Classes `.shell` et `.font-display` (globals.css).

## Mobile
Même scène, mot géant réduit (`clamp`).

## Performance
`clip-path: circle()` animé : coût de peinture, acceptable sur 3 à 5 chapitres plein écran ; ne pas empiler d'autres effets lourds dans la même scène.

## Erreurs fréquentes
- Couleur d'encre non contrastée sur `color` : vérifier AA (4,5:1) pour chaque paire.
- Mot géant sans `pointer-events: none` : bloque les clics.
- Sans JS / mouvement réduit : les chapitres sont empilés (contenu identique) — ne rien mettre d'important uniquement dans la version animée.

## Exemple
```tsx
<ColorChapters ariaLabel="Nos gammes" chapters={[{ color: "#0f1830", ink: "#f2f1ee", word: "Un", title: "…", text: "…" }]} />
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
