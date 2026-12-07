#!/usr/bin/env python3
"""Profil de révolution d'un objet détouré (bouteille, flacon, canette…) pour une géométrie « lathe ».

Entrée : image détourée (PNG/WebP avec transparence), objet vertical, vu de face.
Sortie : JSON {w, h, top, bottom, v[], c[], r[]} — format lu par examples/3d/LatheProduct.tsx :
  w, h       taille de l'image en px
  top/bottom première et dernière ligne opaque (px)
  v[i]       coordonnée de texture verticale de l'anneau i (1 - ligne/h)
  c[i]       centre horizontal de la silhouette sur cette ligne, en fraction de la largeur
  r[i]       demi-largeur de la silhouette, en fraction de la largeur

Usage :
  python scripts/extract-lathe-profile.py produit.webp --rings 160 --key produit --out data/lathe-profiles.json
  (si le fichier JSON existe, la clé est ajoutée ou remplacée)

Limites : la géométrie n'est juste que pour un objet de révolution (section circulaire).
La texture n'existe que pour la face photographiée : limiter la rotation (maxAngle) en conséquence.
"""
import argparse, json, pathlib
import numpy as np
from PIL import Image

def profile(path, rings, alpha_min, smooth):
    im = Image.open(path).convert("RGBA")
    a = np.asarray(im)[:, :, 3] >= alpha_min
    h, w = a.shape
    rows = np.where(a.any(axis=1))[0]
    if rows.size == 0:
        raise SystemExit("Aucun pixel opaque : l'image doit être détourée (canal alpha).")
    top, bottom = int(rows[0]), int(rows[-1])
    v, c, r = [], [], []
    for i in range(rings):
        y = round(top + (bottom - top) * i / (rings - 1))
        lo, hi = max(top, y - smooth), min(bottom, y + smooth)
        xs_l, xs_r = [], []
        for yy in range(lo, hi + 1):
            cols = np.where(a[yy])[0]
            if cols.size:
                xs_l.append(cols[0]); xs_r.append(cols[-1])
        if not xs_l:  # ligne vide (objet en deux parties) : reprendre l'anneau précédent
            c.append(c[-1] if c else 0.5); r.append(0.0); v.append(round(1 - y / h, 5)); continue
        left, right = float(np.median(xs_l)), float(np.median(xs_r)) + 1
        v.append(round(1 - y / h, 5))
        c.append(round((left + right) / 2 / w, 5))
        r.append(round((right - left) / 2 / w, 5))
    # anneaux fermés en haut et en bas
    r[0] = 0.0; r[-1] = 0.0
    return {"w": w, "h": h, "top": top, "bottom": bottom, "v": v, "c": c, "r": r}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("image")
    ap.add_argument("--rings", type=int, default=160)
    ap.add_argument("--alpha-min", type=int, default=128)
    ap.add_argument("--smooth", type=int, default=2, help="demi-fenêtre de lissage vertical, en px")
    ap.add_argument("--key", default=None, help="clé dans le JSON (défaut : nom du fichier)")
    ap.add_argument("--out", default=None, help="fichier JSON (défaut : affichage)")
    a = ap.parse_args()
    p = profile(a.image, a.rings, a.alpha_min, a.smooth)
    key = a.key or pathlib.Path(a.image).stem
    if a.out:
        out = pathlib.Path(a.out)
        data = json.loads(out.read_text()) if out.exists() else {}
        data[key] = p
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(data, separators=(",", ":")))
        print(f"{key}: {len(p['v'])} anneaux, rayon max {max(p['r']):.3f} → {out}")
    else:
        print(json.dumps({key: p}))
