#!/usr/bin/env python3
"""Convertit un dossier d'images (JPG/PNG/WebP/TIFF) en WebP redimensionné, en conservant l'arborescence.

Usage :
  python scripts/optimize-images.py source/ public/images --max 2400 --quality 78 [--suffix-sizes 640,1280]
- Les originaux ne sont jamais modifiés (le dossier de sortie doit être différent).
- La transparence est conservée. L'orientation EXIF est appliquée puis les métadonnées sont retirées.
- --suffix-sizes produit en plus des variantes nom-640.webp, nom-1280.webp (images d'art direction).
Affiche le poids avant/après.
"""
import argparse, pathlib
from PIL import Image, ImageOps

EXT = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}

def save(im, path, width, quality):
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "WEBP", quality=quality, method=6)
    return path.stat().st_size

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("src"); ap.add_argument("dst")
    ap.add_argument("--max", type=int, default=2400)
    ap.add_argument("--quality", type=int, default=78)
    ap.add_argument("--suffix-sizes", default="")
    a = ap.parse_args()
    src, dst = pathlib.Path(a.src).resolve(), pathlib.Path(a.dst).resolve()
    if src == dst:
        raise SystemExit("Le dossier de sortie doit être différent de la source.")
    sizes = [int(s) for s in a.suffix_sizes.split(",") if s]
    before = after = n = 0
    for f in sorted(p for p in src.rglob("*") if p.suffix.lower() in EXT):
        im = ImageOps.exif_transpose(Image.open(f))
        im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
        rel = f.relative_to(src).with_suffix(".webp")
        before += f.stat().st_size
        after += save(im, dst / rel, a.max, a.quality)
        for s in sizes:
            after += save(im, dst / rel.with_name(f"{rel.stem}-{s}.webp"), s, a.quality)
        n += 1
    print(f"{n} images : {before/1e6:.1f} Mo → {after/1e6:.1f} Mo")
