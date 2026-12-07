"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { useWebGL } from "@/lib/webgl";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { BackdropColors, BackdropState } from "./ShaderBackdrop";

const ShaderBackdrop = dynamic(() => import("./ShaderBackdrop"), { ssr: false });

/**
 * Calque de fond animé, posé en `absolute inset-0` derrière le contenu.
 * Repli : dégradé CSS (sans WebGL matériel, en mouvement réduit, pendant le chargement).
 * Le contenu de la section ne dépend JAMAIS du shader : la page reste lisible sans lui.
 */
export function BackdropLayer({ state, colors, fallback, className = "" }: { state: React.RefObject<BackdropState>; colors?: BackdropColors; fallback: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, "0px");
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const on = webgl && !reduced;
  return (
    <div ref={ref} aria-hidden className={`absolute inset-0 ${className}`} style={{ background: fallback }}>
      {on && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <ShaderBackdrop state={state} colors={colors} active={visible} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
