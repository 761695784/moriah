# Marquee

## Rôle
Bandeau de mots qui défile en continu, en CSS pur (composant serveur).

## Props
`items: string[]`, `duration` (s), `reverse`, `className`, `ariaLabel`.

## Dépendances
Classe `.ticker` et `@keyframes ticker` dans `globals.css`.

## Mobile
Taille via `clamp` ; s'arrête au survol (desktop).

## Performance
Une animation `transform` CSS, exécutable hors du fil principal.

## Erreurs fréquentes
- Liste trop courte : un vide apparaît en fin de boucle → au moins ~1,5 largeur d'écran de contenu.
- Information indispensable dans un bandeau : elle n'est pas lisible confortablement ; la répéter ailleurs.

## Exemple
```tsx
<Marquee items={["Raconter", "Montrer", "Convaincre"]} ariaLabel="Mots clés" />
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
