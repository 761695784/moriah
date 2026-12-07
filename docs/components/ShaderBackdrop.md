# ShaderBackdrop

## Rôle
Fond procédural « lumière dans l'eau » (caustiques, rais, bulles, halo au curseur) avec trois couleurs paramétrables, piloté par un état partagé `{intro, dive}`. `BackdropLayer` ajoute le repli en dégradé CSS.

## Props
`BackdropLayer` : `state` (ref `{intro, dive}` écrite par GSAP), `colors?: {deep, mid, light}`, `fallback` (dégradé CSS), `className`.

## Dépendances
`three`, `@react-three/fiber`.

## Mobile
dpr [0.6, 1] : la lumière diffuse supporte une résolution réduite.

## Performance
Un seul quad plein écran, 4 itérations de caustiques ; rendu suspendu hors écran.

## Erreurs fréquentes
- Contenu dépendant du shader : la section doit rester lisible avec le dégradé seul.
- Couleurs trop sombres : le shader écrit en sRGB, les couleurs sont converties en conséquence (`convertLinearToSRGB`).
- Mettre à jour les uniforms via `useMemo` réévalué : passer par `mat.current.uniforms` dans `useFrame`.

## Exemple
```tsx
const state = useRef({ intro: 0, dive: 0 });
<section className="relative">
  <BackdropLayer state={state} fallback="radial-gradient(#16264a, #050a18)" />
  …
</section>
```

## État de test
Vérifié le 28/11/2026 dans une copie du starter avec `three@0.187`, `@react-three/fiber@9.8`, `@react-three/drei@10.7` : lint, typecheck et build sans erreur ; captures Playwright de `/demo-3d` avec `?force3d` (desktop et mobile, rendu logiciel) : fond shader et objet 3D affichés, rotation au défilement observée, 0 erreur console ; sans `?force3d` (rendu logiciel) et en mouvement réduit : image et dégradé de repli affichés, aucun canvas créé. **Fluidité non mesurée sur GPU réel ni sur téléphone.**
