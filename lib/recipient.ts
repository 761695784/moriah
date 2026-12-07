"use client";

import { useSyncExternalStore } from "react";

/**
 * Prénom du destinataire saisi par le visiteur sur l'étiquette de l'accueil.
 * Conservé uniquement dans l'onglet (sessionStorage) pour être repris dans les aperçus
 * de gravure et le créateur de cadeau. Rien n'est envoyé à un serveur.
 */
const KEY = "moriah:destinataire";
const listeners = new Set<() => void>();
let cache: string | null = null;

function read() {
  if (cache !== null) return cache;
  try {
    cache = sessionStorage.getItem(KEY) ?? "";
  } catch {
    cache = "";
  }
  return cache;
}

export function setRecipient(value: string) {
  cache = value.slice(0, 24);
  try {
    if (cache) sessionStorage.setItem(KEY, cache);
    else sessionStorage.removeItem(KEY);
  } catch {
    /* stockage indisponible : la valeur reste en mémoire */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useRecipient() {
  return useSyncExternalStore(subscribe, read, () => "");
}

/** Texte affiché quand aucun prénom n'est saisi. */
export const recipientFallback = "Pour toi";
