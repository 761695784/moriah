/**
 * Contrôle centralisé de visibilité — Réalisation « Mariage Daba Diarra & Daniel Dione ».
 *
 * Date de publication automatique : Lundi 14 décembre 2026 à 19h00 (heure de Dakar, UTC+0).
 * Tant que cette date n'est pas atteinte, tout ce qui concerne le site du mariage de Daba
 * est masqué partout sur le site (Accueil, Réalisations, Cadeaux numériques).
 * Dès le 14/12/2026 à 19h00 (heure de Dakar), l'ensemble s'affiche automatiquement sans redéploiement.
 *
 * Pour forcer manuellement l'affichage ou le masquage à tout moment :
 * commentez la ligne active de `MARIAGE_DABA_OVERRIDE` et décommentez celle souhaitée.
 */
export const MARIAGE_DABA_RELEASE_AT = "2026-12-14T19:00:00Z";

export const MARIAGE_DABA_OVERRIDE: boolean | null = null;
// export const MARIAGE_DABA_OVERRIDE: boolean | null = true;  // ← Décommenter pour afficher immédiatement
// export const MARIAGE_DABA_OVERRIDE: boolean | null = false; // ← Décommenter pour masquer en permanence

export function isMariageDabaReleased(nowMs: number = Date.now()): boolean {
  if (MARIAGE_DABA_OVERRIDE !== null) return MARIAGE_DABA_OVERRIDE;
  const target = Date.parse(MARIAGE_DABA_RELEASE_AT);
  if (Number.isNaN(target)) return false;
  return nowMs >= target;
}
