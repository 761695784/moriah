# MaskText

## Rôle
Titre ou paragraphe qui sort de son masque, par lignes, mots ou lettres, au chargement ou à l'entrée dans l'écran.

## Props
| Prop | Type | Défaut | Rôle |
|---|---|---|---|
| `lines` | `string[]` | — | une entrée par ligne visuelle |
| `as` | balise | `h2` | balise sémantique |
| `split` | `lines \| words \| chars` | `words` | unité animée |
| `trigger` | `load \| view` | `load` | moment du départ |
| `delay`, `stagger` | `number` | 0 / auto | rythme |
| `className` | `string` | — | style du bloc |
| `lineClassNames` | `(string\|undefined)[]` | — | classe par ligne (accent) |

## Dépendances
`gsap`, `@gsap/react`.

## Mobile
Les lignes sont fixées par `lines` : vérifier qu'aucune ligne ne déborde à 360 px (réduire le `clamp` de la taille de police plutôt que couper autrement).

## Performance
Anime `yPercent` et `rotate` (composite uniquement). En `chars`, rester sous ~60 lettres par bloc.

## Erreurs fréquentes
- Passer une **fonction** en prop depuis un composant serveur (erreur de prérendu « Functions cannot be passed directly to Client Components ») : d'où `lineClassNames` en tableau.
- Masque avec `overflow: hidden` : rogne les lettres qui s'écartent ; le composant utilise un `clip-path` qui ne coupe qu'en bas.
- Texte dupliqué pour les lecteurs d'écran : le texte complet est en `sr-only`, les unités animées en `aria-hidden`.

## Exemple
```tsx
<MaskText as="h1" lines={["Une histoire", "qui se déroule"]} split="words"
  lineClassNames={[undefined, "text-accent"]}
  className="font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.92]" />
```

## État de test
Vérifié le 28/11/2026 dans le starter : `npm run lint`, `npm run typecheck`, `npm run build` sans erreur ; captures Playwright (Chrome headless, rendu logiciel) en desktop 1440×900, mobile 390×844 et mouvement réduit, 0 erreur console, 0 débordement horizontal ; page lisible sans JavaScript. **Non vérifié sur appareil réel** (iPhone/Android) : à faire avant toute livraison client.
