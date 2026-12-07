# Moriah Gift — Production Google Flow (01/12/2026)

Projet Flow : **« Moriah Gift — Préproduction »** (compte PRO de Majeli Connect). Mode classique (agent désactivé), « Images » (image de départ / de fin), 16:9, 720p, 8 s, 1 sortie.
Budget autorisé : 6 générations. **Utilisées : 4** (Veo 3.1 Lite, 10 crédits chacune = 40 crédits, coût vérifié avant chaque lancement). Restantes : 2.

| # | Plan | Entrées | Prompt | Résultat | Statut |
|---|---|---|---|---|---|
| 1 | V01 essai 1 | MG01 → MG02 | `prompts/V01.txt` (tel quel) | Recadrage vers 1,6 s, ruban resté sur le couvercle (dédoublé), couvercle à charnière, couvercle absent en fin | **Rejeté** |
| 2 | V01 essai 2 « ruban seul » | MG01 → **MG21** (créé : couvercle de MG02 reposé) | prompt ci-dessous | Caméra et coffret fixes, le ruban glisse au sol en S. Défaut : le nœud disparaît vite entre 1,5 et 2,5 s | **Retenu avec réserve** (scroll rapide = défaut peu visible) |
| 3 | V04 préparation | MG18 | `V04.txt` + « exactly ten fingers » | Gestes crédibles, nœud resserré, mains qui se posent | **Retenu** |
| 4 | V05 réception | MG19 | `V05.txt` + « exactly two hands per person » | Transfert fluide, sourire naturel, coffret constant | **Retenu** (scène fictive, à signaler) |

Pourquoi MG21 : MG01 et MG02 ne montrent pas exactement le même coffret (proportions différentes) ; demander à la fois le dénouement, l’ouverture et le changement de forme provoquait des incohérences. En séparant les rôles (Flow = ruban, code = couvercle et cadeaux), chaque partie est fiable.

### Prompt V01 essai 2 (utilisé)
```
Silent 8-second 16:9 photorealistic studio product shot for a scroll-controlled website. The supplied first and last frames show the same ivory gift box from the same locked camera. Only the ribbon moves: the box, its closed lid, the camera, the framing, the light and the shadows stay perfectly still for the whole shot. The lid never opens. 0-1.5 s: hold the tied box completely still. 1.5-5 s: the burgundy satin bow slowly loosens; the single continuous ribbon slides off the lid and down the left side of the box in one unbroken strip, without any piece of ribbon remaining on the box. 5-7 s: the ribbon settles on the floor to the left of the box in the gentle S-curve of the last frame. 7-8 s: hold the last frame exactly. One continuous take, believable satin weight, smooth ease-in and ease-out. No zoom, no camera move, no second ribbon, no extra objects, no hinge, no text, logos, particles, flashes or cuts.
```

## Récupération des fichiers — action requise
Les exports 720p ont été lancés depuis Flow et se trouvent dans le dossier **Téléchargements** de Chrome (noms attribués par Flow). L’accès à ce dossier n’a pas été accordé à Claude : merci de déplacer les 3 fichiers retenus (et l’essai 1 si vous souhaitez l’archiver) dans `Moriah-Gift/03_PRODUCTION/exports-flow/` sous ces noms :
- `V01-ruban-essai2.mp4` (miniature « Ribbon unties from gift box »)
- `V04-personnalisation.mp4` (« Hands tightening ribbon on box »)
- `V05-emotion-offrir.mp4` (« Woman opening gift box »)
- `V01-ouverture-essai1-rejete.mp4` (« Unboxing ivory gift box animation »), facultatif

## Intégration prévue
- V01 essai 2 → séquence WebP (≈ 96 images desktop, 48 mobile) avec `scripts/video-to-sequence.sh`, branchée dans `OpeningScene` via `data/scene.ts > untieSequence`. Raccord : la dernière image ≈ MG21 = état de départ des calques.
- V04 → boucle muette dans « De l’idée au ruban » (remplace l’image MG18), poster = MG18.
- V05 → boucle muette ou lecture au clic dans « De l’idée au ruban » / page Notre histoire, avec la mention « scène fictive ».
- 2 générations restantes : V03 (ruban en cœur) n’est plus nécessaire ; réserver pour une reprise du nœud de V01 si le défaut gêne.
