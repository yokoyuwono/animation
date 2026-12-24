#!/usr/bin/env bash
# Rekam satu film panjang dengan beberapa perekam sekaligus lalu sambung (jauh lebih cepat dari tools/render.sh untuk versi long).
#   tools/render-paralel.sh <hash> <keluar.mp4> <perkiraan-detik> [jumlah=4] [lebar=600] [tinggi=1100] [skala=1]
# Contoh: tools/render-paralel.sh paylater-2--v renders/paylater-2_draf_long_v.mp4 512
set -euo pipefail
cd "$(dirname "$0")/.."
hash="$1"; out="$2"; dur="$3"; n="${4:-4}"; w="${5:-600}"; h="${6:-1100}"; sk="${7:-1}"
export PORT="${PORT:-8123}"; T="$(mktemp -d)"; SERVER=
trap '[ -z "$SERVER" ] || kill $SERVER 2>/dev/null; rm -rf "$T"' EXIT
curl -s -o /dev/null "http://localhost:$PORT/index.html" || { python3 -m http.server "$PORT" >/dev/null 2>&1 & SERVER=$!; sleep 1; }
pids=()
# bagian akhir juga menghitung ulang seluruh film (suara), jadi gambarnya dibuat lebih sedikit
for i in $(seq 0 $((n - 1))); do
  a=$(python3 -c "print(int($dur*30*($i/($n))**0.9))"); b=$(python3 -c "print(int($dur*30*(($i+1)/($n))**0.9))")
  [ "$i" = $((n - 1)) ] && b=
  DARI=$a SAMPAI=$b node tools/record-frames.js "$hash" "$T/$i.mkv" "$w" "$h" & pids+=($!)
done
for p in "${pids[@]}"; do wait "$p"; done
for i in $(seq 0 $((n - 1))); do echo "file '$T/$i.mkv'"; done > "$T/daftar.txt"
f32="$T/$((n - 1)).mkv.f32"
g=$(ffmpeg -hide_banner -nostats -f f32le -ar 48000 -ac 2 -i "$f32" -af ebur128 -f null - 2>&1 | awk '/^ *I:/ { i = $2 } END { g = -14 - i; if (g > 12) g = 12; printf "%.2f", g }')
ffmpeg -v error -y -f concat -safe 0 -i "$T/daftar.txt" -f f32le -ar 48000 -ac 2 -i "$f32" -map 0:v -map 1:a -vf "scale=iw*$sk:ih*$sk:flags=${SARING:-neighbor}" \
  -af "volume=${g}dB,aresample=192000,alimiter=limit=0.82:level=false:attack=3:release=80,aresample=48000" \
  -c:v libx264 -preset medium -crf "${CRF:-20}" -tune animation -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -movflags +faststart "$out"
echo "-> $out ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out") detik)"
