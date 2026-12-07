"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";

/** État partagé avec la page : GSAP écrit, le shader lit (aucun rendu React par image). */
export interface BackdropState {
  /** 0 → 1 : la lumière se lève à l'ouverture. */
  intro: number;
  /** 0 → 1 : intensité pilotée au scroll (rais plus forts, motif plus proche). */
  dive: number;
}

const vertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/**
 * Fond procédural « lumière dans l'eau » : caustiques, rais obliques, bulles, halo qui suit le curseur.
 * Les trois couleurs sont des uniforms : à régler sur la palette du projet.
 */
const fragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uIntro;
uniform float uDive;
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uLight;

#define TAU 6.28318530718

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

// Caustiques tuilables (itérations de Dave Hoskins / joltz0r, réduites à 4).
float caustic(vec2 uv, float t) {
  vec2 p = mod(uv * TAU, TAU) - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0;
  c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.0);
}

// Bulles : une colonne par cellule, chacune monte à sa vitesse.
float bubbles(vec2 uv, float t, vec2 mouse) {
  float acc = 0.0;
  for (int layer = 0; layer < 2; layer++) {
    float scale = layer == 0 ? 9.0 : 16.0;
    vec2 q = uv * scale;
    float col = floor(q.x);
    float r = hash(vec2(col, float(layer) * 7.0));
    float speed = 0.25 + r * 0.45;
    q.y -= t * speed * (layer == 0 ? 1.0 : 0.7);
    // Le curseur écarte doucement les bulles.
    vec2 d = uv - mouse;
    q.x += 0.35 * exp(-dot(d, d) * 18.0) * sign(d.x);
    vec2 cell = floor(q);
    vec2 f = fract(q) - 0.5;
    float h = hash(cell + float(layer) * 13.0);
    if (h > (layer == 0 ? 0.88 : 0.84)) {
      f.x += (hash(cell + 3.1) - 0.5) * 0.5 + sin(t * 2.0 + h * 20.0) * 0.08;
      float rad = (layer == 0 ? 0.09 : 0.05) + h * 0.04;
      float dist = length(f);
      float ring = smoothstep(rad, rad - 0.025, dist) - smoothstep(rad - 0.03, rad - 0.06, dist) * 0.75;
      float spec = smoothstep(rad * 0.35, 0.0, length(f - vec2(-rad * 0.35, rad * 0.35)));
      acc += (ring + spec) * (layer == 0 ? 0.4 : 0.22);
    }
  }
  return acc;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 uv = vUv;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);
  vec2 m = vec2((uMouse.x - 0.5) * aspect, uMouse.y);
  float t = uTime;

  // Fond : sombre en bas, plus clair sous la surface (en haut).
  vec3 deep = uDeep;
  vec3 mid = uMid;
  float top = smoothstep(-0.1, 1.15, uv.y);
  vec3 col = mix(deep, mid, top * top);

  // Caustiques : fortes en haut, s'éteignent en profondeur ; plus vives près du curseur.
  float zoom = 1.25 - uDive * 0.35;
  vec2 cuv = vec2(p.x * zoom + t * 0.012, uv.y * zoom * 0.85 + t * 0.006);
  float c = caustic(cuv, t * 0.45 + 23.0);
  float c2 = caustic(cuv * 1.7 + 0.37, t * 0.32 + 11.0);
  float near = exp(-dot(p - m, p - m) * 5.5);
  float depthMask = smoothstep(0.0, 0.95, uv.y) * 0.85 + 0.15;
  float light = (c * 0.75 + c2 * 0.35) * depthMask * (0.55 + near * 1.3 + uDive * 0.6);
  col += uLight * light * 0.55;

  // Rais de soleil obliques depuis la surface.
  float x = p.x + (1.0 - uv.y) * 0.32;
  float rays = 0.5 + 0.5 * sin(x * 7.0 + t * 0.18) * sin(x * 17.0 - t * 0.11 + 1.3);
  rays = pow(rays, 3.0) * smoothstep(0.05, 1.0, uv.y) * (0.6 + 0.4 * sin(x * 3.0 + t * 0.07));
  col += uLight * rays * (0.16 + uDive * 0.22);

  // Halo du curseur.
  col += uLight * near * 0.09;

  // Bulles.
  col += mix(uLight, vec3(1.0), 0.5) * bubbles(p, t, m) * (0.5 + 0.5 * smoothstep(0.0, 0.7, uv.y));

  // Vignette et grain (anti-banding).
  float v = smoothstep(1.35, 0.35, length(vec2((uv.x - 0.5) * 1.3, (uv.y - 0.55) * 1.1)));
  col *= mix(0.55, 1.0, v);
  col += (hash(uv * uRes + t) - 0.5) * 0.018;

  gl_FragColor = vec4(col * uIntro, 1.0);
}
`;

export interface BackdropColors {
  deep: string;
  mid: string;
  light: string;
}

const DEFAULT_COLORS: BackdropColors = { deep: "#050a18", mid: "#16264a", light: "#9fc2ff" };

function Quad({ state, colors }: { state: React.RefObject<BackdropState>; colors: BackdropColors }) {
  const mouse = useRef({ x: 0.5, y: 0.62, tx: 0.5, ty: 0.62 });
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.62) },
      uIntro: { value: 0 },
      uDive: { value: 0 },
      // Le shader écrit directement dans le tampon sRGB : on lui passe donc des composantes sRGB.
      uDeep: { value: new THREE.Color(colors.deep).convertLinearToSRGB() },
      uMid: { value: new THREE.Color(colors.mid).convertLinearToSRGB() },
      uLight: { value: new THREE.Color(colors.light).convertLinearToSRGB() },
    }),
    [colors.deep, colors.mid, colors.light],
  );

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.tx = e.clientX / window.innerWidth;
      mouse.current.ty = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((frame, delta) => {
    const m = mouse.current;
    m.x = THREE.MathUtils.damp(m.x, m.tx, 3, delta);
    m.y = THREE.MathUtils.damp(m.y, m.ty, 3, delta);
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uTime.value = frame.clock.elapsedTime;
    u.uRes.value.set(frame.size.width, frame.size.height);
    u.uMouse.value.set(m.x, m.y);
    u.uIntro.value = state.current?.intro ?? 1;
    u.uDive.value = state.current?.dive ?? 0;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} depthWrite={false} depthTest={false} />
    </mesh>
  );
}

function Ready({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

export default function ShaderBackdrop({
  state,
  active,
  colors = DEFAULT_COLORS,
  onReady,
}: {
  state: React.RefObject<BackdropState>;
  active: boolean;
  colors?: BackdropColors;
  onReady?: () => void;
}) {
  return (
    <Canvas
      flat
      // Lumière diffuse : une résolution réduite suffit et garde le fond léger.
      dpr={[0.6, 1]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 1] }}
    >
      <Quad state={state} colors={colors} />
      <Ready onReady={onReady} />
    </Canvas>
  );
}
