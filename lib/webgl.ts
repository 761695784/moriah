"use client";

import { useSyncExternalStore } from "react";

let webglCache: boolean | undefined;
export function hasWebGL() {
  if (webglCache === undefined) {
    try {
      const c = document.createElement("canvas");
      const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
      // Rendu logiciel (SwiftShader, llvmpipe…) : trop lent pour une scène continue, on garde la photo.
      const info = gl?.getExtension("WEBGL_debug_renderer_info");
      const renderer = info && gl ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
      webglCache = !!gl && (/[?&]force3d/.test(location.search) || !/swiftshader|llvmpipe|software|basic render/i.test(renderer));
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webglCache = false;
    }
  }
  return webglCache;
}
const noop = () => () => undefined;

/**
 * Vrai seulement côté client, avec une accélération matérielle.
 * Le rendu logiciel (SwiftShader, llvmpipe…) est exclu : trop lent pour une scène continue.
 * `?force3d` dans l'URL force la 3D (tests).
 */
export function useWebGL() {
  return useSyncExternalStore(noop, hasWebGL, () => false);
}
