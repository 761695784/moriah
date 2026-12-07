# Exemples 3D optionnels

Hors build par défaut (`tsconfig.json` et `eslint.config.mjs` excluent `optional/`).

| Fichier | Rôle |
|---|---|
| `LatheModel.tsx` | géométrie de révolution depuis un profil + photo en texture, rotation bornée |
| `ProductStage.tsx` | Canvas R3F : éclairage procédural, ombre de contact, frameloop visible seulement |
| `Product3D.tsx` | enveloppe : photo de repli, chargement à l’approche, fondu croisé, exclusion du rendu logiciel |
| `ShaderBackdrop.tsx` | fond shader (caustiques, rais, bulles) à trois couleurs |
| `BackdropLayer.tsx` | calque de fond avec dégradé CSS de repli |
| `Demo3D.tsx`, `demo-page.tsx` | démonstration |

## Activer

```bash
npm i three@^0.187.0 @react-three/fiber@^9.8.2 @react-three/drei@^10.7.9
npm i -D @types/three@^0.187.0
mkdir -p components/three app/demo-3d
cp optional/three/*.tsx components/three/
mv components/three/demo-page.tsx app/demo-3d/page.tsx
npm run check && npm run dev   # http://localhost:3000/demo-3d
```

Navigateur sans GPU (CI, headless) : la photo s’affiche ; ajouter `?force3d` à l’URL pour forcer la 3D.

## Avec un vrai produit

1. Photo **détourée** du client, de face, haute définition (PNG/WebP avec transparence).
2. `python scripts/extract-lathe-profile.py produit.webp --key produit --out data/lathe-profiles.json`
3. Remplacer dans `Demo3D.tsx` le profil et l’image ; régler `maxAngle` pour ne jamais montrer le dos.

Uniquement pour des objets à section circulaire. Pour une boîte ou une brique : photo sur la face avant d’un volume simple, flancs d’une couleur relevée sur l’emballage, rotation bornée.
