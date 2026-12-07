#!/usr/bin/env python3
"""
Génère les médias NEUTRES de la démonstration du starter (aucune ressource de client).

    python3 scripts/make-demo-media.py

Sorties dans public/demo/ :
  - sequence/desktop/000..047.webp (900 px) et sequence/mobile/000..023.webp (560 px)
    → un objet abstrait qui pivote : sert à tester ImageSequence / PinnedSequence ;
  - ring/01..06.webp → visuels en dégradé pour RingCarousel ;
  - layer-*.webp → calques transparents pour ParallaxLayers ;
  - loop.mp4 + loop-poster.webp → vidéo courte pour VideoFacade (si FFmpeg est installé).

Prérequis : Python 3.10+, Pillow, numpy ; FFmpeg facultatif.
"""
import math
import os
import shutil
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "demo")


def path(*p: str) -> str:
    full = os.path.join(OUT, *p)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    return full


def orb_frame(size: int, t: float) -> Image.Image:
    """Sphère éclairée + anneau incliné qui tourne (t de 0 à 1)."""
    y, x = np.mgrid[0:size, 0:size].astype(np.float32) / size - 0.5
    bg = np.zeros((size, size, 3), np.float32)
    bg[...] = (0.055, 0.105, 0.17)  # fond nuit
    glow = np.exp(-(x**2 + y**2) * 9)[..., None] * np.array([0.2, 0.35, 0.55])
    img = bg + glow * (0.5 + 0.5 * t)
    r = 0.24
    d2 = x**2 + y**2
    inside = d2 < r * r
    z = np.sqrt(np.clip(r * r - d2, 0, None)) / r
    ang = t * math.pi * 2
    lx, ly, lz = math.cos(ang) * 0.7, -0.5, 0.6
    shade = np.clip((x / r) * lx + (y / r) * ly + z * lz, 0, 1)
    base = np.array([1.0, 0.45, 0.25]) * (0.25 + 0.75 * shade[..., None]) + (shade[..., None] ** 24) * 0.8
    img = np.where(inside[..., None], base, img)
    out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8))
    # Anneau elliptique qui tourne
    dr = ImageDraw.Draw(out, "RGBA")
    tilt = 0.28 + 0.12 * math.sin(ang)
    w, h = size * 0.78, size * 0.78 * tilt
    box = [size / 2 - w / 2, size / 2 - h / 2, size / 2 + w / 2, size / 2 + h / 2]
    dr.ellipse(box, outline=(244, 246, 248, 200), width=max(2, size // 160))
    return out


def sequence() -> None:
    for variant, size, n in (("desktop", 900, 48), ("mobile", 560, 24)):
        for i in range(n):
            orb_frame(size, i / (n - 1)).save(path("sequence", variant, f"{i:03d}.webp"), "WEBP", quality=78, method=6)


def ring() -> None:
    palettes = [
        ((14, 27, 43), (255, 90, 54)),
        ((22, 48, 38), (150, 210, 160)),
        ((40, 20, 60), (240, 150, 200)),
        ((10, 40, 60), (120, 200, 230)),
        ((60, 40, 10), (250, 200, 90)),
        ((20, 20, 25), (200, 200, 210)),
    ]
    w, h = 1600, 760
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    for i, (a, b) in enumerate(palettes):
        t = (y / h) ** 1.2
        img = np.array(a)[None, None] * (1 - t[..., None]) + np.array(b)[None, None] * t[..., None]
        # « Horizon » ondulé
        hor = h * 0.62 + np.sin(x / w * math.pi * (2 + i)) * h * 0.06
        img = np.where((y > hor)[..., None], img * 0.55, img)
        sun = np.exp(-(((x - w * (0.3 + i * 0.08)) / 180) ** 2 + ((y - h * 0.38) / 180) ** 2))
        img = img + sun[..., None] * 90
        Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(path("ring", f"{i + 1:02d}.webp"), "WEBP", quality=80)


def layers() -> None:
    for name, count, size, alpha in (("far", 18, 1600, 70), ("mid", 10, 1600, 120), ("near", 6, 1600, 200)):
        im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        dr = ImageDraw.Draw(im)
        rng = np.random.default_rng(len(name) * 7)
        for _ in range(count):
            r = rng.uniform(20, 140 if name == "near" else 80)
            cx, cy = rng.uniform(0, size), rng.uniform(0, size)
            dr.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(244, 246, 248, alpha))
        im = im.filter(ImageFilter.GaussianBlur(10 if name == "far" else 4 if name == "mid" else 1))
        im.save(path(f"layer-{name}.webp"), "WEBP", quality=80, alpha_quality=80)


def video() -> None:
    if not shutil.which("ffmpeg"):
        print("FFmpeg absent : vidéo de démonstration non générée.")
        return
    frames = os.path.join(OUT, "_vid")
    os.makedirs(frames, exist_ok=True)
    for i in range(72):
        orb_frame(540, (i % 72) / 71).convert("RGB").save(os.path.join(frames, f"{i:03d}.png"))
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-framerate", "24", "-i", os.path.join(frames, "%03d.png"),
         "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-crf", "26", path("loop.mp4")],
        check=True,
    )
    orb_frame(1080, 0.2).save(path("loop-poster.webp"), "WEBP", quality=80)
    shutil.rmtree(frames)




# --- Flacon neutre détouré (pour l'exemple 3D optionnel « lathe ») -----------------------------
def make_flask(out=None):
    out = out or path("flacon.webp")
    import math
    from PIL import Image, ImageDraw, ImageFilter
    W, H = 600, 1500
    S = 2  # suréchantillonnage pour des bords lisses
    mask = Image.new("L", (W * S, H * S), 0)
    d = ImageDraw.Draw(mask)
    cx = W * S / 2
    def half(y):  # demi-largeur en fonction de la hauteur (0 = haut)
        t = y / (H * S)
        if t < 0.04: return 0.11 * W * S              # bouchon
        if t < 0.16: return 0.085 * W * S             # col
        if t < 0.34:                                  # épaule (courbe douce)
            k = (t - 0.16) / 0.18
            return (0.085 + (0.36 - 0.085) * (1 - math.cos(k * math.pi)) / 2) * W * S
        if t < 0.96: return 0.36 * W * S              # corps
        k = (t - 0.96) / 0.04
        return (0.36 - 0.03 * k) * W * S              # pied arrondi
    pts_l, pts_r = [], []
    for y in range(int(0.02 * H * S), int(0.995 * H * S), 2):
        h = half(y); pts_l.append((cx - h, y)); pts_r.append((cx + h, y))
    d.polygon(pts_l + pts_r[::-1], fill=255)
    mask = mask.resize((W, H), Image.LANCZOS)
    body = Image.new("RGB", (W, H))
    px = body.load()
    for y in range(H):
        for x in range(W):
            u = x / W
            shade = 0.55 + 0.45 * math.sin(u * math.pi)          # volume
            spec = math.exp(-((u - 0.33) ** 2) / 0.002) * 0.5    # reflet
            r, g, b = (48, 92, 160) if y > 0.06 * H else (255, 122, 26)
            px[x, y] = tuple(min(255, int(c * shade + 255 * spec)) for c in (r, g, b))
    lab = ImageDraw.Draw(body)
    lab.rectangle([0, int(0.48 * H), W, int(0.78 * H)], fill=(242, 241, 238))
    lab.rectangle([0, int(0.60 * H), W, int(0.64 * H)], fill=(255, 122, 26))
    for i in range(6):
        lab.rectangle([int(W * (0.32 + i * 0.06)), int(0.68 * H), int(W * (0.35 + i * 0.06)), int(0.72 * H)], fill=(22, 26, 36))
    body = body.filter(ImageFilter.SMOOTH)
    out_im = body.convert("RGBA"); out_im.putalpha(mask)
    out_im.save(out, "WEBP", quality=88)
    print("flacon →", out)


if __name__ == "__main__":
    sequence()
    ring()
    layers()
    video()
    make_flask()
    print("Médias de démonstration générés dans", os.path.abspath(OUT))
