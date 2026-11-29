---
name: pixel-art
description: Menjaga dan meningkatkan kualitas pixel art Pixel Movie — menggambar/merapikan sprite di src/sprites-*.js, memilih skala sprite di naskah, ukuran teks, kamera, dan hasil render. Pakai saat membuat/mengubah sprite atau adegan, saat pemilik bilang gambar "kurang tajam/kurang bagus/buram/pecah", dan sebelum render final.
---

# Pixel art berkualitas — Pixel Movie

Gaya: pixel art bersih, garis tepi gelap, palet terbatas (dasar: `PALETTE` di `src/sprites.js`, keluarga Sweetie-16).
Dunia: grid 192×108 piksel-seni, 1 piksel-seni = `S` = 5 piksel kanvas (kanvas 960×540, render dibesarkan 2× → 1080p).

## Tiga sumber "kurang tajam" (sudah diuji, 29-11-2026)
1. **Rekaman video** (paling parah): `MediaRecorder` Chrome di `index.html` hanya ±2 Mbps berapa pun `videoBitsPerSecond`
   (diuji 8 vs 40 Mbps, VP9 & H.264 sama). Hasil: tepi lembek, warna kecil (lampu, mata) jadi kusam.
   Kanvas aslinya tajam → bandingkan dengan `tools/pixel-frame.js`.
2. **Ukuran piksel campur (mixel)**: `scale` selain 1 membuat piksel sprite ≠ 5 px (mis. 0.75 → 3,75 px, 1.2 → 6 px).
   Semua naskah lama penuh ini (`node tools/pixel-check.js stories/<nama>.js`).
3. **Zoom pecahan**: kamera "bernapas" (±1,8%) dan zoom naskah membuat 5×zoom bukan bilangan bulat → lebar piksel tidak rata
   (anak tangga 5-6-5-5-6). Zoom diam yang aman: 1, 1.2, 1.4, 1.6, 2 (5×zoom bulat).

## Aturan skala (WAJIB untuk adegan baru)
- Semua sprite dunia memakai **scale 1**. Butuh lebih kecil/besar → **gambar ulang** sprite di ukuran itu, jangan di-scale.
- Tokoh peta (tampak atas, jauh) dan tokoh dekat (tampak samping, besar) = **dua sprite berbeda**, bukan satu sprite di-scale.
- Warga jalan (`walkers`) default scale 0.5 → buat sprite warga mini khusus peta lalu set `scale: 1`.
- Kit beda grid (mis. `ta2_*` digambar di grid 480 dan dipakai 0.4) = mixel; hanya untuk uji, bukan video final.
- Pengecualian: stiker/UI/kartu di layar (bukan dunia) boleh kelipatan bulat 2×, 3×, 4×.

## Aturan menggambar sprite
- **Satu arah cahaya**: kiri-atas, untuk semua benda dan tokoh.
- **Ramp warna 3 tingkat** per bahan (gelap–dasar–terang). Bayangan geser ke biru/ungu, sorotan geser ke kuning;
  jangan hanya menggelapkan warna yang sama. Maks ±4 warna per bahan, ±12–16 per sprite.
- **Garis tepi**: luar = gelap (`K` / ink), tebal 1 px. Garis dalam pakai warna gelap ramp (selout), bukan hitam penuh.
- **Garis & lengkung bersih**: anak tangga teratur (1-1-1, 2-2-2, 3-2-1-1) — hindari 1-3-1 / acak.
  Tidak ada "doubles" (piksel gemuk berbentuk L di belokan garis 1 px).
- **Tanpa piksel yatim/noise**: titik tunggal hanya untuk detail sengaja (mata, kilau, kancing).
- **Hindari banding**: jangan tumpuk garis-garis warna sejajar mengikuti tepi (terlihat seperti kue lapis).
- **Anti-alias manual** hanya di lengkung besar, 1 warna perantara, tidak di tepi luar sprite (latar berganti).
- **Dither** hanya untuk gradasi besar (langit, tanah), tidak di tokoh.
- **Siluet terbaca**: isi sprite dengan satu warna — pose & benda harus tetap dikenali.
- **Wajah**: mata 1–2 px, jarak & tinggi mata sama di semua frame; tokoh besar boleh 2×2 mata + kilau 1 px.
- **Ukuran tetap**: tokoh peta 12×15 (pola `BOY_BODY`), Andi = `andi` di `src/sprites-map.js`. Tokoh baru ikut proporsi ini.
- **Animasi**: frame jalan/napas mempertahankan garis tepi & volume; geser per 1 piksel-seni, bukan setengah.

## Teks
- Font `Press Start 2P` dirancang di grid 8 px → pakai **8, 16, 24, 32, 40, 48** px. Ukuran lain (10, 11, 13, 14, 15, 17…)
  membuat huruf tebal-tipis tidak rata. Angka tetap Press Start 2P (5 di Pixelify mirip S).

## Alur kerja
1. Gambar/ubah sprite di `src/sprites-*.js` (teks per baris = 1 piksel; atau `Grid` di `src/sprites-ta.js`).
2. Lihat sprite besar: `tools/lihat-sprite.html?awalan=<awalan>&skala=4` (server lokal `python3 -m http.server 8123`).
3. Cek skala naskah: `node tools/pixel-check.js stories/<nama>.js` → targetkan 0 baris bermasalah untuk adegan baru.
4. Nilai hasil di kanvas asli (tanpa kompresi), diperbesar:
   `node tools/pixel-frame.js <nama>--h--<bab> <ms> <out.png> x:y:w:h 4` lalu buka PNG-nya.
   Bandingkan dengan frame dari MP4 (`ffmpeg -ss <dtk> -i renders/... -frames:v 1 out.png`) bila menilai render.
5. Baru render (`tools/render.sh`). Jangan menaikkan `videoBitsPerSecond` lagi — tidak berpengaruh.

## Daftar cek sebelum render final
- [ ] `pixel-check` bersih untuk adegan baru (atau pengecualian sengaja dicatat di naskah).
- [ ] Ukuran teks baru kelipatan 8.
- [ ] Zoom adegan diam termasuk 1 / 1.2 / 1.4 / 1.6 / 2.
- [ ] Frame `pixel-frame` diperbesar: garis tepi utuh, tidak ada doubles/piksel yatim, warna kecil terbaca.

## Peningkatan mesin yang belum dibuat (tanya pemilik dulu)
- **Perekam lossless frame-per-frame** (waktu Phaser dijalankan manual + `canvas` PNG per frame → ffmpeg, audio dirakit dari log
  pemutaran VO/SFX). Menghapus sumber buram no. 1; render jadi lebih lama.
- **Kanvas 2× (1920×1080 internal)**: ketidakrataan zoom & blur kompresi tinggal separuh; perlu menyesuaikan tata letak UI.
- **Unggah 4K** (nearest 4×): YouTube memberi bitrate lebih tinggi → piksel lebih tajam di penonton;
  file bisa > 100 MB (batas GitHub) → jangan di-commit, simpan terpisah.
