#!/usr/bin/env bash
# Memproses voice over mentah dari ElevenLabs:
#   1. potong hening di awal & akhir
#   2. percepat (default 1.2x) tanpa mengubah nada
#   3. samakan kerasnya suara (loudnorm, -16 LUFS)
#   4. tulis manifest.json berisi durasi tiap file (dipakai mesin animasi)
#
# Pakai: tools/process-vo.sh audio/perang-dunia [kecepatan]
#   ONLY='p10-*' tools/process-vo.sh ...   -> hanya proses file yang cocok (manifest tetap lengkap)
#
# Kecepatan khusus: <folder>/speeds.txt, satu aturan per baris: <pola id> <kecepatan> [hening di akhir, detik]
#   p10-* 1.0        (adegan lembut, tidak dipercepat)
#   p12-6 1.0 1      (punchline akhir + 1 detik hening)
set -euo pipefail
dir="${1:?folder audio, mis. audio/perang-dunia}"
speed="${2:-1.2}"

for raw in "$dir"/raw/*.mp3; do
  id="$(basename "$raw" .mp3)"
  [[ -z "${ONLY:-}" || "$id" == ${ONLY} ]] || continue
  sp="$speed"; tail=0
  if [ -f "$dir/speeds.txt" ]; then
    while read -r pat v t _; do
      [[ -z "$pat" || "$pat" == \#* ]] && continue
      if [[ "$id" == $pat ]]; then sp="$v"; tail="${t:-0}"; fi
    done < "$dir/speeds.txt"
  fi
  pad=""; [ "$tail" = 0 ] || pad=",apad=pad_dur=$tail"
  ffmpeg -nostdin -v error -y -i "$raw" -af "\
silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,\
areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,\
atempo=${sp},loudnorm=I=-16:TP=-1.5:LRA=11${pad}" -ar 44100 -ac 1 -b:a 128k "$dir/$id.mp3"
done

# manifest: { "b4-01": 3.12, ... }
{
  echo "{"
  first=1
  for f in "$dir"/*.mp3; do
    id="$(basename "$f" .mp3)"
    d="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")"
    [ $first -eq 1 ] || echo ","
    printf '  "%s": %.3f' "$id" "$d"
    first=0
  done
  echo
  echo "}"
} > "$dir/manifest.json"
cat "$dir/manifest.json"
