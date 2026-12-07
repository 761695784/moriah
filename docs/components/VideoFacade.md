# VideoFacade

## Rôle
Vidéo au clic : seule une affiche locale est rendue ; au clic, iframe youtube-nocookie ou `<video>` MP4 avec message d'erreur.

## Props
`source: {kind: 'youtube', id} | {kind: 'mp4', src}`, `title`, `poster?`, `className`.

## Dépendances
`next/image`.

## Mobile
`playsInline` ; l'affiche doit être lisible à 390 px.

## Performance
Aucun octet ni cookie de l'hébergeur avant le clic.

## Erreurs fréquentes
- Charger la miniature YouTube distante comme affiche : contacte YouTube au chargement. Utiliser une affiche locale.
- Vidéo MP4 hébergée chez un tiers qui bloque le hotlink : le message d'erreur s'affiche ; héberger soi-même si les droits le permettent.
- Pas de sous-titres : à demander au client pour les vidéos parlées.

## Exemple
```tsx
<VideoFacade source={{ kind: "youtube", id: "XXXXXXXXXXX" }} title="…" poster="/posters/film.webp" />
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
