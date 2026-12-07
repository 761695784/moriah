# Moriah Gift — expérience web immersive

Site de **Moriah Gift** (cadeaux personnalisés, Dakar), conçu par **Majeli Connect** à partir du Majeli Immersive Starter.
Signature : *Chaque attention raconte une histoire.*

## Démarrer
```bash
npm install
cp .env.example .env.local   # renseigner NEXT_PUBLIC_WHATSAPP_NUMBER quand il est confirmé
npm run dev                  # http://localhost:3000
npm run check                # lint + types + build
```
Node 20 ou plus récent.

## À lire
| Document | Contenu |
|---|---|
| `docs/01-audit-ressources-et-prototype.md` | inventaire des ressources, audit du prototype Teranga Box, synthèse du cahier des charges |
| `docs/02-direction-artistique.md` | palette (avec origines), typographies, signature, storyboard, alternatives |
| `docs/03-architecture-et-decisions.md` | routes, données, scène d’ouverture, médias, accessibilité |
| `docs/04-google-flow.md` | générations Flow réellement faites, prompts, intégration à venir |
| `docs/05-contenus-a-confirmer.md` | tout ce qui doit être validé avant la mise en ligne |
| `TEST-RESULTS.md` | vérifications exécutées |
| `docs/components/` | fiches des composants du starter |

## Arborescence utile
```
app/                    pages (accueil, créations, numériques, occasions, créateur, réalisations, …)
components/home         OpeningScene, Engraving, UniversIndex, RealisationsTeaser, DigitalTeaser, Process, Finale
components/creator      GiftCreator (7 étapes → WhatsApp / copie)
components/digital      LetterExperience, LetterDemo
components/immersive    composants du starter (SmoothScroll, ImageSequence, MaskText, …)
data/                   site, univers, occasions, réalisations, géométrie de scène
lib/recipient.ts        prénom du destinataire partagé dans tout le site
public/assets/          médias optimisés uniquement
scripts/                prepare-media.py, scene-layers.py, video-to-sequence.sh, qa-screenshots.py
```

## Préproduction
`DEMO_MODE=true` (par défaut) : en-tête `noindex`, robots `Disallow`. Basic Auth activée si `DEMO_USER` et `DEMO_PASSWORD` sont définis.
