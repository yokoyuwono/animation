#!/usr/bin/env bash
# Menaikkan render lama (960x540 / 540x960) ke 1080p tanpa AI dan tanpa kredit:
# tiap piksel digandakan 2x (nearest neighbor), sama seperti render.sh untuk render baru.
#
#   tools/upscale.sh <nama|all>
#
# Memproses renders/<nama>_long_*.mp4 dan renders/shorts/<nama>_short_*.mp4 yang belum 1080p, lalu menggantinya di tempat.
# File yang sudah 1080p dilewati. Batas GitHub 100 MB per file: mulai CRF 26, naik ke 28/30 bila hasil > 95 MB.
# Paket ZIP (tidak masuk git) dibuat ulang lewat tools/produce.sh bila perlu.
set -euo pipefail
cd "$(dirname "$0")/.."
name="${1:?nama cerita atau all}"
[ "$name" = all ] && pat='*' || pat="$name"
shopt -s nullglob
files=(renders/${pat}_long_*.mp4 renders/shorts/${pat}_short_*.mp4)
[ ${#files[@]} -eq 0 ] && { echo "Tidak ada render untuk '$name'"; exit 1; }
for f in "${files[@]}"; do
  IFS=, read -r w h < <(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$f")
  if [ "$w" -ge 1080 ] && [ "$h" -ge 1080 ]; then echo "lewati $f (${w}x${h})"; continue; fi
  tmp="${f%.mp4}.up.mp4"
  for crf in 26 28 30; do
    ffmpeg -v error -y -i "$f" -vf "scale=iw*2:ih*2:flags=neighbor" -c:v libx264 -preset medium -crf "$crf" -tune animation \
      -pix_fmt yuv420p -c:a copy -movflags +faststart "$tmp"
    [ "$(stat -c %s "$tmp")" -lt 95000000 ] && break
  done
  mv "$tmp" "$f"
  echo "-> $f $((w * 2))x$((h * 2)) crf $crf $(( $(stat -c %s "$f") / 1000000 )) MB"
done
