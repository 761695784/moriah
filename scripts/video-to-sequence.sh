#!/usr/bin/env bash
# Extrait une séquence d'images WebP (desktop + mobile) d'une vidéo, pour PinnedSequence / ImageSequence.
#
# Usage : scripts/video-to-sequence.sh entree.mp4 public/sequences/produit [images_desktop=120] [largeur_desktop=1600] [largeur_mobile=720] [qualite=72]
# Résultat : <dossier>/desktop/000.webp … et <dossier>/mobile/000.webp … (moitié moins d'images sur mobile).
# Affiche le nombre d'images et le poids total : à reporter dans desktopCount / mobileCount.
# Requiert ffmpeg compilé avec libwebp.
set -euo pipefail
IN="$1"; OUT="$2"; N="${3:-120}"; WD="${4:-1600}"; WM="${5:-720}"; Q="${6:-72}"
command -v ffmpeg >/dev/null || { echo "ffmpeg introuvable"; exit 1; }
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
mkdir -p "$OUT/desktop" "$OUT/mobile"
rm -f "$OUT"/desktop/*.webp "$OUT"/mobile/*.webp
extract () { # $1 dossier  $2 nombre  $3 largeur
  local fps; fps=$(awk -v n="$2" -v d="$DUR" 'BEGIN{printf "%.5f", n/d}')
  ffmpeg -v error -i "$IN" -vf "fps=$fps,scale=$3:-2:flags=lanczos" -frames:v "$2" -c:v libwebp -quality "$Q" -start_number 0 "$OUT/$1/%03d.webp"
}
extract desktop "$N" "$WD"
extract mobile "$(( (N + 1) / 2 ))" "$WM"
for d in desktop mobile; do
  printf '%s : %s images, %s\n' "$d" "$(ls "$OUT/$d" | wc -l)" "$(du -sh "$OUT/$d" | cut -f1)"
done
