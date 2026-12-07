"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";

export interface ImageSequenceHandle {
  /** Affiche l'image correspondant à une progression 0 → 1. */
  setProgress: (p: number) => void;
}

interface Props {
  /** Dossier contenant desktop/ et mobile/ (000.webp, 001.webp…). */
  basePath: string;
  desktopCount: number;
  mobileCount: number;
  /** Démarrer le chargement des images (au-delà de la première). */
  load: boolean;
  /** Image affichée avant le chargement et en mouvement réduit. */
  initialFrame?: "first" | "last" | number;
  /** « cover » remplit le cadre ; « contain » conserve toute l'image (séquences transparentes). */
  fit?: "cover" | "contain";
  /** Ancrage de l'image dans le cadre (utile pour une séquence coupée sur un bord). */
  anchor?: "center" | "top-left";
  className?: string;
  label: string;
}

const pad = (n: number) => String(n).padStart(3, "0");

/**
 * Image sequence dessinée dans un canvas (cadrage « cover »).
 * La première image est chargée tout de suite, les autres seulement quand `load` passe à true.
 */
export const ImageSequence = forwardRef<ImageSequenceHandle, Props>(function ImageSequence(
  { basePath, desktopCount, mobileCount, load, initialFrame = "first", fit = "cover", anchor = "center", className, label },
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frames = useRef<HTMLImageElement[]>([]);
  const current = useRef(0);
  const count = useRef(desktopCount);
  const variant = useRef<"desktop" | "mobile">("desktop");

  const layout = useRef({ fit, anchor });
  useEffect(() => {
    layout.current = { fit, anchor };
  }, [fit, anchor]);

  const draw = useCallback((index: number) => {
    const { fit, anchor } = layout.current;
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Image demandée, ou la plus proche déjà chargée.
    let img = frames.current[index];
    if (!img?.complete || !img.naturalWidth) {
      for (let d = 1; d < count.current; d++) {
        const a = frames.current[index - d];
        const b = frames.current[index + d];
        if (a?.complete && a.naturalWidth) { img = a; break; }
        if (b?.complete && b.naturalWidth) { img = b; break; }
      }
    }
    if (!img?.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width: cw, height: ch } = canvas;
    const s = fit === "cover" ? Math.max(cw / img.naturalWidth, ch / img.naturalHeight) : Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
    ctx.clearRect(0, 0, cw, ch);
    const w = img.naturalWidth * s;
    const h = img.naturalHeight * s;
    const x = anchor === "top-left" ? 0 : (cw - w) / 2;
    const y = anchor === "top-left" ? 0 : (ch - h) / 2;
    ctx.drawImage(img, x, y, w, h);
  }, []);

  useImperativeHandle(ref, () => ({
    setProgress(p: number) {
      const i = Math.round(Math.min(1, Math.max(0, p)) * (count.current - 1));
      if (i === current.current) return;
      current.current = i;
      draw(i);
    },
  }));

  // Taille du canvas et première image
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    variant.current = mobile ? "mobile" : "desktop";
    count.current = mobile ? mobileCount : desktopCount;
    const start =
      typeof initialFrame === "number" ? Math.round(Math.min(1, Math.max(0, initialFrame)) * (count.current - 1)) : initialFrame === "last" ? count.current - 1 : 0;
    current.current = start;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      draw(current.current);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const first = new Image();
    first.decoding = "async";
    first.src = `${basePath}/${variant.current}/${pad(start)}.webp`;
    first.onload = () => draw(current.current);
    frames.current[start] = first;

    return () => ro.disconnect();
  }, [basePath, desktopCount, mobileCount, initialFrame, draw]);

  // Chargement progressif du reste de la séquence
  useEffect(() => {
    if (!load) return;
    let cancelled = false;
    const order: number[] = [];
    // D'abord une image sur quatre (aperçu rapide), puis le reste.
    for (let i = 0; i < count.current; i += 4) order.push(i);
    for (let i = 0; i < count.current; i++) if (i % 4) order.push(i);
    let cursor = 0;
    const next = () => {
      if (cancelled || cursor >= order.length) return;
      const i = order[cursor++];
      if (frames.current[i]) return next();
      const img = new Image();
      img.decoding = "async";
      img.src = `${basePath}/${variant.current}/${pad(i)}.webp`;
      img.onload = img.onerror = () => {
        if (i === current.current) draw(i);
        next();
      };
      frames.current[i] = img;
    };
    // 4 téléchargements en parallèle
    for (let k = 0; k < 4; k++) next();
    return () => {
      cancelled = true;
    };
  }, [load, basePath, draw]);

  return <canvas ref={canvasRef} className={className} role="img" aria-label={label} />;
});
