# Product3D

## Rôle
Objet de révolution réel en 3D (bouteille, flacon, canette) construit depuis le détourage de **sa** photo, qui reste la texture. Repli sur la photo.

## Props
`profile` (JSON de `scripts/extract-lathe-profile.py`), `image: {src, alt, w, h}`, `rotation?` (ref `{y, x}` pilotée par GSAP), `followPointer`, `shadow`, `cameraZ`, `className`, `fallbackClassName`.

## Dépendances
`three`, `@react-three/fiber`, `@react-three/drei`, fichiers `LatheModel.tsx`, `ProductStage.tsx` ; `lib/webgl.ts`.

## Mobile
dpr limité à 1,5 ; pas de suivi du pointeur sur écran tactile.

## Performance
Scène chargée à 300 px de l'écran, rendue seulement visible (`frameloop`), éclairage procédural sans HDR. Rendu logiciel (SwiftShader/llvmpipe) exclu → photo.

## Erreurs fréquentes
- Faire tourner l'objet à 360° : le dos n'existe pas sur la photo (rotation bornée par `maxAngle`).
- Objet non cylindrique (brique, boîte) : la révolution est fausse ; utiliser une face photo sur un volume simple.
- Texture terne : `flat` (pas de tone mapping) et `colorSpace = SRGBColorSpace` sont requis.
- Muter une valeur de hook dans `useFrame` : refusé par le lint React Compiler → passer par une ref de matériau ou `frame.camera`.

## Exemple
```tsx
<Product3D profile={profiles.produit} image={{ src: "/p/produit.webp", alt: "…", w: 600, h: 1500 }} rotation={rotationRef} className="h-[70svh]" />
```

## État de test
Vérifié le 28/11/2026 dans une copie du starter avec `three@0.187`, `@react-three/fiber@9.8`, `@react-three/drei@10.7` : lint, typecheck et build sans erreur ; captures Playwright de `/demo-3d` avec `?force3d` (desktop et mobile, rendu logiciel) : fond shader et objet 3D affichés, rotation au défilement observée, 0 erreur console ; sans `?force3d` (rendu logiciel) et en mouvement réduit : image et dégradé de repli affichés, aucun canvas créé. **Fluidité non mesurée sur GPU réel ni sur téléphone.**
