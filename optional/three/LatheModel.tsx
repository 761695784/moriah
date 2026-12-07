"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

/** Format produit par scripts/extract-lathe-profile.py. */
export interface LatheProfile {
  w: number;
  h: number;
  top: number;
  bottom: number;
  v: number[];
  c: number[];
  r: number[];
}

/** Couleurs exactes de la photo (sRGB) et netteté en biais. Fonction de module : pas de mutation d'une valeur de hook. */
function prepare(t: THREE.Texture | THREE.Texture[]) {
  for (const tex of Array.isArray(t) ? t : [t]) {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
  }
}

/**
 * Géométrie de révolution construite à partir du détourage réel :
 * rayon de chaque anneau = demi-largeur mesurée sur la photo, ligne par ligne.
 * UV : la photo est projetée sur la face avant (u = centre + rayon × sin φ),
 * l'étiquette reste donc exactement celle de la photo.
 */
export function buildLatheGeometry(p: LatheProfile, height: number, segments = 96) {
  const px = height / (p.bottom - p.top);
  const rings = p.v.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i < rings; i++) {
    const rowPx = (1 - p.v[i]) * p.h;
    const y = (p.bottom - rowPx) * px - height / 2;
    const radius = Math.max(p.r[i] * p.w * px, 0.001);
    for (let s = 0; s <= segments; s++) {
      const phi = (s / segments) * Math.PI * 2 - Math.PI; // φ = 0 face caméra
      positions.push(radius * Math.sin(phi), y, radius * Math.cos(phi));
      uvs.push(p.c[i] + p.r[i] * Math.sin(phi), p.v[i]);
    }
  }
  for (let i = 0; i < rings - 1; i++) {
    for (let s = 0; s < segments; s++) {
      const a = i * (segments + 1) + s;
      const b = a + segments + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export interface LatheModelProps {
  profile: LatheProfile;
  /** Photo détourée (la même que celle qui a servi au profil). */
  texture: string;
  /** Rotation pilotée (scroll, pointeur), en radians. */
  rotation?: React.RefObject<{ y: number; x: number }>;
  /** La photo n'existe que pour la face avant : ne jamais montrer un dos inventé. */
  maxAngle?: number;
  height?: number;
}

export function LatheModel({ profile, texture, rotation, maxAngle = 0.75, height = 3.2 }: LatheModelProps) {
  const group = useRef<THREE.Group>(null);
  const map = useTexture(texture, prepare);
  const geometry = useMemo(() => buildLatheGeometry(profile, height), [profile, height]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const target = (rotation?.current?.y ?? 0) + Math.sin(state.clock.elapsedTime * 0.45) * 0.12;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, THREE.MathUtils.clamp(target, -maxAngle, maxAngle), 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, (rotation?.current?.x ?? 0) * 0.15, 4, delta);
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial map={map} transparent alphaTest={0.35} roughness={0.22} metalness={0} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={0.9} />
      </mesh>
    </group>
  );
}
