"use client";

import { useEffect, useState } from "react";
import {
  isMariageDabaReleased,
  MARIAGE_DABA_OVERRIDE,
  MARIAGE_DABA_RELEASE_AT,
} from "@/lib/features";

/**
 * Retourne `true` dès que la date de publication (14 déc. 2026 à 19h00 Dakar) est atteinte,
 * ou selon le forçage manuel défini dans `lib/features.ts`.
 * Hydratation sûre : démarre à `false` au rendu statique (sauf forçage `true`) puis se synchronise côté client.
 */
export function useMariageDabaVisible(): boolean {
  const [visible, setVisible] = useState<boolean>(MARIAGE_DABA_OVERRIDE === true);

  useEffect(() => {
    if (MARIAGE_DABA_OVERRIDE !== null) {
      /* eslint-disable-next-line react-hooks/set-state-in-effect -- synchronisation directe avec le forçage manuel */
      setVisible(MARIAGE_DABA_OVERRIDE);
      return;
    }

    const now = Date.now();
    if (isMariageDabaReleased(now)) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const target = Date.parse(MARIAGE_DABA_RELEASE_AT);
    if (Number.isNaN(target)) return;

    const delay = target - now;
    // setTimeout accepte un entier signé 32 bits (~24,8 jours max)
    const MAX_DELAY = 2_147_483_647;
    const timer = window.setTimeout(
      () => {
        if (isMariageDabaReleased(Date.now())) setVisible(true);
      },
      Math.min(delay + 50, MAX_DELAY),
    );
    return () => window.clearTimeout(timer);
  }, []);

  return visible;
}
