#!/usr/bin/env bash
# Render video (dengan suara) ke MP4 lewat browser headless.
#
#   tools/render.sh <cerita> long            -> renders/<cerita>_long_16x9.mp4 + _9x16.mp4
#   tools/render.sh <cerita> shorts          -> renders/shorts/<cerita>_short_<bab>.mp4 (9:16, semua bab)
#   tools/render.sh <cerita> <bab-id> [h|v]  -> satu bab saja
#
# Contoh: tools/render.sh paylater long
# Rekaman berjalan real-time (video 4 menit = ±4 menit render).
# PEREKAM=tools/record-frames.js tools/render.sh ... -> rekam bingkai demi bingkai (30 fps penuh, tanpa gambar macet di awal; durasi render mirip).
set -euo pipefail
cd "$(dirname "$0")/.."
story="${1:?nama cerita, mis. paylater}"
what="${2:-long}"
PORT="${PORT:-8123}"; export PORT
TMP="$(mktemp -d)"

# server lokal (dimatikan otomatis di akhir)
if ! curl -s -o /dev/null "http://localhost:$PORT/index.html"; then
  python3 -m http.server "$PORT" >/dev/null 2>&1 &
  SERVER=$!
  trap 'kill $SERVER 2>/dev/null || true; rm -rf "$TMP"' EXIT
  sleep 1
else
  trap 'rm -rf "$TMP"' EXIT
fi

# cerita STORY.pikiran / STORY.sekolah: perekam butuh ±1 detik untuk siap; pangkas awal sampai 0,2 dtk sebelum suara pertama
# (akhir hening pembuka). Cerita lain, tanpa jalur suara, atau tanpa hening pembuka -> 0 (tidak dipangkas).
adasuara() { [ -n "$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$1")" ]; }
awal() {
  if ! grep -qE "(pikiran|sekolah): true" "stories/$story.js" || ! adasuara "$1"; then echo 0; return; fi
  ffmpeg -hide_banner -nostats -i "$1" -t 6 -vn -af "silencedetect=noise=-45dB:d=0.1" -f null - 2>&1 |
    awk '/silence_start:/ { sub(/.*silence_start: */, ""); a = $1 }      # sisa bunyi <0,5 dtk sebelum hening diabaikan
         /silence_end:/ && !n { sub(/.*silence_end: */, ""); n = 1; if (a < 0.5 && $1 - a > 0.4) t = $1 - 0.2 }
         END { printf "%.3f", (t > 0 && t < 4) ? t : 0 }'
}
# keras akhir ±-14 LUFS, puncak <= -1 dBTP: naikkan rata lalu tahan puncak (dicuplik 192 kHz agar puncak antar-sampel ikut tertahan)
keras() { # file detik-awal -> filter audio (kosong bila tanpa suara / hening)
  adasuara "$1" || return 0
  ffmpeg -hide_banner -nostats -ss "$2" -i "$1" -vn -af ebur128 -f null - 2>&1 |
    awk '/^ *I:/ { i = $2 } END { if (i + 0 < -50 || i == "" || i ~ /inf|nan/) exit; g = -14 - i; if (g > 12) g = 12;
      printf "volume=%.2fdB,aresample=192000,alimiter=limit=0.82:level=false:attack=3:release=80,aresample=48000", g }'
}
mp4() {
  local ss af; ss="$(awal "$1")"; af="$(keras "$1" "$ss")"
  ffmpeg -v error -y -ss "$ss" -i "$1" -vf "scale=iw*2:ih*2:flags=neighbor" ${af:+-af "$af"} -c:v libx264 -preset medium -crf 18 -tune animation -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -movflags +faststart "$2"
  echo "-> $2 ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$2") detik, awal dipangkas $ss)"
}
rec() { # hash out.mp4 w h
  node "${PEREKAM:-tools/record.js}" "$1" "$TMP/rec.webm" "$3" "$4" | grep -v '^audio'
  mp4 "$TMP/rec.webm" "$2"
}

OUT="${OUT:-renders}"        # folder lain untuk uji coba: OUT=/tmp/uji tools/render.sh ...
mkdir -p "$OUT/shorts"
case "$what" in
  long)
    rec "$story--h" "$OUT/${story}_long_16x9.mp4" 1100 700
    rec "$story--v" "$OUT/${story}_long_9x16.mp4" 600 1100 ;;
  shorts)
    for ch in $(node -e "
      const fs=require('fs');const files=['sprites.js','sprites-city.js','sprites-war.js','sprites-money.js','sprites-politik.js','sprites-map.js','sprites-aturan.js','sprites-ta.js','sprites-faces.js'];
      const src=files.map(f=>fs.readFileSync('src/'+f,'utf8')).join(';\n')+';\n'+fs.readFileSync('stories/$story.js','utf8')+';module.exports=STORY;';
      const m={exports:{}};new Function('module',src)(m);(m.exports.chapters||[]).filter(c=>c.short!==false).forEach(c=>console.log(c.id));"); do
      rec "$story--v--$ch" "$OUT/shorts/${story}_short_${ch}.mp4" 600 1100
    done ;;
  *)
    fmt="${3:-v}"; [ "$fmt" = h ] && size="1100 700" || size="600 1100"
    rec "$story--$fmt--$what" "$OUT/${story}_${what}_${fmt}.mp4" $size ;;
esac
