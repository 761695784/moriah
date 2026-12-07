"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { LatheModel, type LatheProfile } from "./LatheModel";

export interface StageProps {
  profile: LatheProfile;
  texture: string;
  rotation?: React.RefObject<{ y: number; x: number }>;
  followPointer?: boolean;
  /** Rendu seulement quand la scène est visible. */
  active: boolean;
  shadow?: boolean;
  cameraZ?: number;
  /** Teinte des reflets latéraux et de l'ombre (à accorder à la page). */
  tint?: string;
  shadowColor?: string;
  onReady?: () => void;
}

function Ready({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

/**
 * Scène produit : éclairage procédural (aucun fichier HDR), tone mapping neutre (`flat`)
 * pour garder les couleurs exactes de l'emballage, frameloop coupée hors écran.
 * À charger avec next/dynamic { ssr: false } (voir Product3D).
 */
export default function ProductStage({ profile, texture, rotation, followPointer = true, active, shadow = true, cameraZ = 6.2, tint = "#dfe7f2", shadowColor = "#0f1830", onReady }: StageProps) {
  const pointer = useRef({ y: 0, x: 0 });
  const drive = useRef({ y: 0, x: 0 });
  const [dpr] = useState(() => Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));

  useEffect(() => {
    if (!active) return;
    const fine = followPointer && window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      pointer.current.y = (e.clientX / window.innerWidth - 0.5) * 0.9;
      pointer.current.x = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    let raf = 0;
    const loop = () => {
      drive.current.y = (rotation?.current?.y ?? 0) + pointer.current.y;
      drive.current.x = (rotation?.current?.x ?? 0) + pointer.current.x;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [active, followPointer, rotation]);

  return (
    <Canvas flat dpr={dpr} frameloop={active ? "always" : "never"} camera={{ position: [0, 0, cameraZ], fov: 32 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} style={{ background: "transparent" }}>
      <ambientLight intensity={1.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <directionalLight position={[-4, 1, 2]} intensity={0.45} color={tint} />
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.5} floatingRange={[-0.06, 0.08]}>
          <LatheModel profile={profile} texture={texture} rotation={drive} />
        </Float>
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={2.2} position={[2.5, 2, 3]} scale={[1.2, 5, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={1.2} position={[-3, 0, 2]} scale={[1, 6, 1]} color={tint} />
        </Environment>
        <Ready onReady={onReady} />
        {shadow && <ContactShadows frames={1} position={[0, -1.75, 0]} opacity={0.32} scale={6} blur={2.6} far={2.5} color={shadowColor} />}
      </Suspense>
    </Canvas>
  );
}
