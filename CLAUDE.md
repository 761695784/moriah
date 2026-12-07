# Consignes pour Claude — Moriah Gift (projet issu du Majeli Immersive Starter)

## Règles du starter (toujours valables)
- Lire `README.md`, `docs/0*-*.md` et la fiche `docs/components/<Composant>.md` avant de modifier un composant.
- Une scène = une idée. Chaque scène a : repli sans JS, version mouvement réduit, variante mobile vérifiée. Aucun écran de chargement bloquant (pas de `loading.tsx` global).
- Après chaque changement visible : `npm run check`, puis captures desktop / mobile / mouvement réduit ; regarder les captures avant d’annoncer un résultat. Arrêter l’ancien `next start` avant de relancer.
- Ne jamais passer une fonction en prop d’un composant client depuis un composant serveur. Ne pas mélanger utilitaires de transformation Tailwind et GSAP sur un même élément (utiliser une variable CSS, cf. `--pan`).
- Ne pas retirer `noindex` / Basic Auth sans validation écrite.
- Ne pas présenter comme testé ce qui n’a pas été exécuté ; distinguer « headless » et « appareil réel ».

## Règles propres à Moriah Gift
- **Aucune information commerciale inventée** : pas de prix, délais garantis, avis, chiffres, stocks, promotions, références clients. Ce qui n’est pas confirmé est marqué « à confirmer » ou « en préparation » (`docs/05-contenus-a-confirmer.md`).
- Deux clientes, deux commandes : ne jamais présenter les vidéos comme plus de deux commandes. Ne jamais mêler visuels générés et réalisations.
- Tout visuel généré (MG01–MG21) porte la mention « Visuel d’inspiration ». Les scènes avec personnes (MG18, MG19, V04, V05) sont fictives : ne jamais les présenter comme la fondatrice ou une cliente.
- Coordonnées uniquement via variables d’environnement (`data/site.ts`). Pas de numéro WhatsApp en dur.
- Logos : fichiers officiels de `public/assets/brand/` sans modification ; original sur fond clair, ivoire/or sur fond sombre.
- Ressources brutes (`Moriah-Gift/`, `majeli-immersive-knowledge-base/`) : jamais publiées ni versionnées (voir `.gitignore`).
- Identité : fonds **blancs ou bordeaux uniquement** (pas d’ivoire ni de beige) ; jetons de `app/globals.css` (blanc, bordeaux, bordeaux-nuit, champagne, taupe, brun, encre). Ne pas retoucher les photos. Sur fond bordeaux, ajouter `on-dark` à la section (et `on-light` sur un papier clair à l’intérieur) ; Bodoni Moda / Jost / Pinyon Script (Pinyon réservée à l’écriture du visiteur). Ne pas réutiliser l’identité de La Casamançaise.
- Signature : le prénom écrit sur l’étiquette (`lib/recipient.ts`) se propage dans tout le site. Toute nouvelle fonctionnalité de personnalisation doit le reprendre.
- Google Flow : vérifier le coût affiché et le budget autorisé avant chaque génération ; consigner chaque essai dans `docs/04-google-flow.md`.
