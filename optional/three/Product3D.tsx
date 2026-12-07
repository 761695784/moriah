"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import { useWebGL } from "@/lib/webgl";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { LatheProfile } from "./LatheModel";

const ProductStage = dynamic(() => import("./ProductStage"), { ssr: false });

interface Props {
  profile: LatheProfile;
  /** Photo détourée utilisée comme texture et comme image de repli. */
  image: { src: string; alt: string; w: number; h: number };
  rotation?: React.RefObject<{ y: number; x: number }>;
  followPointer?: boolean;
  shadow?: boolean;
  cameraZ?: number;
  className?: string;
  fallbackClassName?: string;
}

/**
 * Produit réel en 3D, avec la photo comme repli :
 *  - pendant le chargement, sans WebGL matériel (rendu logiciel exclu) et en mouvement réduit → photo ;
 *  - scène chargée à l'approche (300 px), rendue seulement à l'écran ; fondu croisé quand elle est prête.
 * `?force3d` dans l'URL force la 3D (tests en navigateur sans GPU).
 */
export function Product3D({ profile, image, rotation, followPointer, shadow, cameraZ, className = "", fallbackClassName = "h-[78%]" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "300px", true);
  const visible = useInView(ref, "0px");
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const [ready, setReady] = useState(false);
  const use3D = webgl && !reduced && near;

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${use3D && ready ? "opacity-0" : "opacity-100"}`} aria-hidden={use3D}>
        <Image src={image.src} alt={image.alt} width={image.w} height={image.h} sizes="40vw" className={`w-auto object-contain ${fallbackClassName}`} />
      </div>
      {use3D && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <ProductStage profile={profile} texture={image.src} rotation={rotation} followPointer={followPointer} active={visible} shadow={shadow} cameraZ={cameraZ} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
