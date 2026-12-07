# Moriah Gift — Audit des ressources, du prototype et du cahier des charges

Date : 01/12/2026 · Auteur : Claude (pour Majeli Connect)

## 1. Inventaire des ressources (`Moriah-Gift/`)

| Catégorie | Fichiers | Statut de publication |
|---|---|---|
| **Logos officiels** | `03_PRODUCTION/identite/Moriah-Logo-officiel.png` + 15 déclinaisons (`declinaisons/`) | Publiés tels quels (WebP sans perte) : original sur fond clair, ivoire/or sur fond sombre, favicon, apple-touch, monogramme. Aucune modification. |
| **Réalisations authentiques** | 7 MP4 WhatsApp `01_REFERENCES/videos-sources/R08–R14` | Publiées (6 sur 7, R08 = doublon de R09) après ré-encodage. Autorisation de publication (nom gravé, visage) **déclarée obtenue** par Majeli Connect le 01/12/2026 — conserver la preuve écrite. |
| **Visuels de production générés** | `03_PRODUCTION/images-flow/MG01–MG20` | Publiés comme **visuels d’inspiration** (mention visible) ; jamais présentés comme produits en stock. |
| **Visuel dérivé créé** | `MG21-coffret-ferme-denoue.png` (couvercle de MG02 reposé sur sa base) | Créé pour la scène d’ouverture et le prompt V01 essai 2. |
| **Concepts / affiches** | `02_CONCEPTS/C01–C09` | Non publiés (références d’ambiance, textes intégrés). |
| **Références tierces** | `01_REFERENCES/R01, R02` (sites tiers), `R05–R07` (inspirations) | **Non publiés.** Usage interne. |
| **Cahier des charges** | PDF 7 pages | Analysé (§3). |
| **Prompts Flow** | `04_GOOGLE_FLOW/` | Utilisés et améliorés (voir `04-google-flow.md`). |

Assets manquants : photos professionnelles des produits réels, portrait / biographie de la fondatrice, coordonnées officielles (WhatsApp, e-mail, réseaux), mentions légales, modalités de paiement et de livraison.

### Les deux commandes réelles (dérushage)
- **Commande 1 — coffret autour de la musique** : R08/R09 (stylo gravé), R10 (gourde isotherme gravée « Paul Ndour » + portée), R11 (carnet gravé, signature détournée « Chaque note raconte une histoire »). Coffret noir, ceinture, frisure.
- **Commande 2 — composition pour elle** : R12 (sac, parfums, déodorant, soins dans une présentation transparente sur socle rouge), R13–R14 (la destinataire découvre le cadeau).
Les marques tierces visibles (déodorant, parfums) sont des produits revendus ; à garder à l’esprit si une campagne publicitaire est tirée de ces images.

## 2. Prototype Teranga Box (v0-teranga-box-prototype.vercel.app)
- **Pages** : accueil, catalogue filtrable (occasion, prix), assistant IA, mode « urgence », panier, compte, profil, club fidélité.
- **Bonnes idées conservées** : entrée par occasion, personnalisation du message, déroulé en étapes, recherche d’idées guidée (devenue le créateur de cadeau).
- **Informations fictives supprimées** : « 500+ box livrées », « 4,9/5 », « livraison 24 h à Dakar », trois témoignages nominatifs, téléphone +221 77 123 45 67, e-mail contact@terangabox.sn, paliers de prix 10 000 / 20 000 / 40 000 FCFA.
- **Trop ambitieux pour le lancement** : panier transactionnel, comptes, fidélité, assistant IA, mode urgence 5 minutes.
- **Limites de design** : interface générique de boutique, cartes répétitives, aucune identité Moriah Gift.

## 3. Cahier des charges — synthèse et écarts proposés
Conservé : positionnement (cadeaux personnalisés, physiques et numériques, élégant mais accessible), palette, signature et signature commerciale, rubriques, WhatsApp prioritaire, SEO, mobile.

| Point du CDC | Proposition V1 | Raison |
|---|---|---|
| Catalogue administrable | Données typées dans `data/*.ts`, prêtes pour un CMS | Pas de catalogue réel à administrer aujourd’hui |
| Fiches produits | Pages **univers** avec statut honnête (« déjà réalisé », « en préparation ») | Pas de produits photographiés en stock |
| Formulaire sur mesure + upload | **Créateur en 7 étapes** → récapitulatif modifiable → WhatsApp / copie | Aucune donnée stockée côté serveur ; les photos passent par WhatsApp |
| Gestion des demandes | Conversation WhatsApp | Volume de lancement |
| Pages « Occasions/[slug] » | Une page d’occasions avec ancres | Évite 8 pages pauvres |
| Réalisations/[slug] | Une page, deux chapitres ancrés | Deux commandes seulement |
| Paiement, livraison, CGV | Page « Informations pratiques » qui dit ce qui est défini / à confirmer | Aucune information inventée |
