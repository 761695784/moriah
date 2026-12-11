"use client";

import type { ReactNode } from "react";
import { useMariageDabaVisible } from "@/hooks/useMariageDabaVisible";

/**
 * Affiche `children` uniquement lorsque la réalisation « Mariage Daba & Daniel » est active
 * (automatiquement à partir du lundi 14 décembre 2026 à 19h00 heure de Dakar, ou via `lib/features.ts`).
 */
export function MariageDabaGate({
  children,
  fallback = null,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const visible = useMariageDabaVisible();
  return <>{visible ? children : fallback}</>;
}
