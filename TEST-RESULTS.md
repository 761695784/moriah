# Accueil v5 — résultats de test (05/12/2026)

Environnement : Linux, Chromium headless Playwright (rendu logiciel SwiftShader, sans GPU), `next start` local. **Aucun test sur appareil réel.**

| Vérification | Méthode | Résultat |
|---|---|---|
| `npm run check` | lint + types + build | 0 erreur, 0 avertissement, build OK |
| Parcours 390×844 et 1440×900 | `parcours5.py` : hero → plongée → « Vu de l’intérieur » (8 points de l’épinglage) → atelier → lettre fermée / mi-ouverture / ouverte | 0 erreur console, 0 débordement horizontal ; captures relues |
| Propagation du prénom | saisie « Aïssatou » dans l’étiquette du hero | atelier (champ), section 2 (« Bientôt, ce sera le visage d’Aïssatou. »), lettre (« Aïssatou, ») |
| Lettre | clic sur « Ouvrir la lettre » | cachet fendu → rabat (doublure) → lettre pliée qui sort → dépliage → prénom écrit puis signature ; « Refermer » rejoue à l’envers |
| Mouvement réduit (390) | `reduced_motion=reduce` | section 2 sans épinglage, dernière image (le visage) et textes complets ; lettre fermée, bascule sans animation |
| Vidéo du parcours | enregistrement Playwright 390×844 | `parcours-v5-mobile-390.mp4` (35 s) |

Média ajouté : `public/assets/sequences/interieur/{desktop 720×1280, mobile 540×960}/000–059.webp`, extraites de `moriah-vu-interieur.mp4` (Google Flow, Veo 3.1 Lite, plan généré, personne fictive).

---

# Résultats de test — Moriah Gift 0.1.0 (point de validation, 01/12/2026)

Environnement : Linux, Node 22, Chromium headless Playwright (rendu logiciel, sans GPU), `next start` local. **Aucun test sur appareil réel.**

| Vérification | Méthode | Résultat |
|---|---|---|
| Lint | `npm run lint` | 0 erreur, 0 avertissement |
| Types | `npm run typecheck` | 0 erreur |
| Build | `npm run build` | OK — 29 pages générées (dont 6 univers) |
| Routes | Playwright, 16 routes × desktop 1440×900 et mobile 390×844 | 200 partout, 404 sur une URL inconnue (page « Cette page s’est perdue en chemin ») ; 0 erreur console ; 0 débordement horizontal |
| Accueil, parcours complet | `scripts/qa-screenshots.py` (desktop, mobile, mouvement réduit) | 0 erreur, 0 débordement ; captures relues |
| Scène d’ouverture | captures à 0 / 0,4 / 0,8 / 1,2 / 1,6 / 2,1 écrans | étiquette → ruban dénoué → couvercle soulevé → cadeaux qui montent → composition, prénom sur la carte, légendes cliquables |
| Étiquette → propagation du prénom | saisie « Aïcha » | carte de la scène, gravures (carnet, gourde, mug, stylo), lettre numérique, titre final |
| Créateur de cadeau (desktop et mobile) | Playwright : paramètres `?occasion=anniversaire&univers=beaute-et-parfums`, 7 étapes, copie | pré-remplissage OK ; récapitulatif conforme ; texte copié = texte affiché ; bouton « Récapitulatif copié » |
| WhatsApp | sans `NEXT_PUBLIC_WHATSAPP_NUMBER` | bouton WhatsApp masqué, message d’attente, copie proposée — **lien wa.me non testé faute de numéro** |
| Lettre numérique | Playwright : clic sur le cachet, captures à 0,3 / 0,8 / 1,5 / 2,4 s | cachet → rabat → lettre → lettre dépliée → souvenirs |
| Sans JavaScript | `java_script_enabled=False` sur `/`, `/creer-mon-cadeau`, `/nos-realisations` | titres et contenus visibles (le `loading.tsx` qui masquait le contenu a été supprimé) ; le créateur affiche un message et renvoie au contact |
| Mouvement réduit | `reduced_motion=reduce` | pas d’épinglage, image d’ouverture et contenus statiques |
| Préproduction | `curl -I /`, `/robots.txt` | `X-Robots-Tag: noindex, nofollow` ; `Disallow: /` |

## Défauts trouvés et corrigés pendant les tests
1. Titre d’accueil trop grand : chevauchait le coffret → échelle réduite + travelling (le coffret part décalé à droite puis revient au centre).
2. Composition finale coupée en haut sur desktop → la scène est dimensionnée en `min(100vw, 165svh)`, bords fondus.
3. Mobile : étiquette coupée par le bord → étiquette déplacée sous les boutons ; cadrage serré puis recul.
4. Titre « Son prénom, là où il compte » débordait de sa colonne → taille et colonne ajustées.
5. En-tête illisible sur la page sombre de démonstration → en-tête plein sur cette page.
6. `loading.tsx` : sans JavaScript la page restait sur « Un instant… » → supprimé.
7. Captures erronées (erreur 500 sur un chunk) : ancien `next start` encore actif → arrêt systématique avant relance.

## Restant à faire
- iPhone (Safari) et Android (Chrome) réels : fluidité de la scène épinglée, barre d’adresse, clavier sur l’étiquette.
- Lighthouse (non lancé à ce stade).
- Lecteurs d’écran réels (VoiceOver, TalkBack).
- Intégration des vidéos Flow (fichiers à déplacer, voir `docs/04-google-flow.md`).
- Lien WhatsApp avec le vrai numéro.

---

# Accueil v2 « L’écrin » (refonte, 01/12/2026)

Même environnement (Chromium headless, sans GPU). **Aucun test sur appareil réel.**

| Vérification | Méthode | Résultat |
|---|---|---|
| Lint, types, build | `npm run lint`, `tsc --noEmit`, `npm run build` | 0 erreur |
| Ouverture épinglée (desktop 1440×900) | captures de 0 à 3,4 écrans | titre → ruban qui se dénoue (séquence Flow détourée, 80 images) → couvercle qui s’envole → attentions qui montent → composition avec « Pour Aïssatou » sur la carte → plongée dans la doublure → « Ce qu’on offre vraiment » |
| Mobile 390×844 | 12 captures, 0 à 9,6 écrans | composition entière à l’écran (recul de caméra), étiquette lisible, en-tête avec bouton et menu |
| Prénom saisi pendant l’entrée | saisie puis défilement immédiat | l’animation d’entrée est terminée dès le premier défilement : l’étiquette ne réapparaît plus |
| Sans JavaScript | `java_script_enabled=False` | titre, coffret, étiquette, boutons visibles ; en-tête clair sur fond bordeaux dès le rendu serveur |
| Mouvement réduit | `reduced_motion=reduce` | pas d’épinglage ; écran d’ouverture statique ; invitation à défiler masquée |
| Débordement | `scrollWidth − clientWidth` et `innerWidth` | 0 / 390 et 0 / 1440 |

## Défauts trouvés et corrigés
1. Petit rectangle blanc pendant le défilement : jambage du « q » de « Chaque » resté visible sous le masque → sortie du titre avec fondu.
2. Titre sur trois lignes, chevauchant le coffret → taille ramenée à `clamp(2.9rem, 8.3vw, 8.75rem)`.
3. Invitation à défiler cachée derrière le coffret → déplacée sous le texte de présentation.
4. Phrase finale posée sur la boîte (illisible) → placée en haut de l’écran.
5. **Mobile : page entière plus large que l’écran (1211 px)** à cause du carrousel de la section gravure (colonne de grille sans `minmax(0,1fr)`) — invisible pour l’ancien contrôle de débordement, qui comparait à `innerWidth` lui-même élargi. Corrigé, et contrôle modifié.
6. Mobile : objets coupés sur les bords → la caméra recule (×0,8) avant la montée des attentions.

---

# Accueil v3 — suite de page refaite (01/12/2026)

Sections après « Ce qu’on offre vraiment » : L’atelier (gravure en direct sur un objet 3D), galerie des univers épinglée à l’horizontale, « Filmées en vrai » (vidéos réelles en éventail), cadeau numérique (poussière d’or), « De l’idée au ruban » (ruban dessiné au défilement), final où le ruban se renoue (séquence d’ouverture jouée à l’envers).

| Vérification | Méthode | Résultat |
|---|---|---|
| Lint, types, build | `npm run lint`, `tsc --noEmit`, `npm run build` | 0 erreur |
| Atelier 3D | Chromium headless avec `?force3d` (rendu logiciel SwiftShader) : saisie « Aïssatou », changement d’objet et d’écriture | gravure animée avec étincelles, gourde → carnet → mug, écriture classique ; 0 erreur console |
| Atelier sans 3D | sans `?force3d` (le rendu logiciel est exclu volontairement), mouvement réduit | photo d’inspiration avec le prénom en surimpression |
| Parcours complet desktop 1440×900 | captures tous les 0,7 écran | galerie horizontale, éventail, ruban, final noué ; 0 débordement |
| Mobile 390×844 | captures tous les 0,8 écran | objet 3D collant en haut pendant les réglages, carrousel des univers, éventail lisible, coffret final centré avec l’étiquette |
| Mouvement réduit | `reduced_motion=reduce` | pas d’épinglage ; galerie à faire glisser ; éventail ouvert ; coffret final noué et textes visibles |

**Non vérifié** : fluidité réelle de la 3D sur téléphone (GPU), glisser pour tourner l’objet au doigt, lecture des vidéos avec le son sur iPhone.

## Défauts trouvés et corrigés
1. Objet 3D collant inactif sur mobile : `overflow: hidden` de la section empêchait `position: sticky` → `overflow: clip`.
2. Gourde trop trapue et rosée → profil élancé d’après le visuel MG08, teinte bordeaux profonde, rendu des couleurs neutre.
3. Pastille de statut des univers illisible (texte forcé en blanc par le mode sombre) → couleur explicite.
4. Coffret final et étiquette coupés à droite sur mobile → recentrage.
5. Titres des vidéos qui débordaient des petites cartes sur mobile → mode compact.
