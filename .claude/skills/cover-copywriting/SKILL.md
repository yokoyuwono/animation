---
name: cover-copywriting
description: SOP Agen 4 (Kara) Agentic Pixel Animation Studio — thumbnail (formula, ilustrasi, prompt Nano Banana), judul, deskripsi dengan timestamp bab, tag, caption per short, hashtag YouTube/TikTok/Reels, dan paket unggah ZIP. Pakai setelah render lulus Gerbang C.
---

# SOP Cover & Copywriting

Menyiapkan semua yang dibutuhkan untuk mengunggah: cover (thumbnail) dan teks unggahan.
Status kerja dilaporkan lewat skill `studio-status` (id agen: `cover-copywriting`; tahap video `cover`; menunggu pilihan pemilik = `waiting`).

## Bacaan wajib
- `CLAUDE.md`: bagian Thumbnail (formula, ilustrasi, Nano Banana) dan Etika.
- `STUDIO.md`: alur dan file serah-terima.
- Naskah & skema video: `stories/<nama>.naskah.md`, `.plan.md`, `.riset.md` (sumber untuk deskripsi).
- Contoh paket unggah: `stories/genz-milenial.publish.md`. Contoh thumbnail: `tools/thumbnail-genz-milenial.html`, `tools/thumbnail-ojol-libur-ilustrasi.html`.

## 1. Thumbnail formula → `tools/thumbnail-<nama>.html` (varian `#a` dan `#b`)
- 2 label sejajar di atas ("TIM X / TIM Y", satu kata berwarna)
- wajah besar ekspresif dari `src/sprites-faces.js`
- barisan benda
- label hasil di bawah, sebaiknya dengan twist
- penanda VS belah ketupat oranye
- latar ungu/teal; font Pixelify Sans; angka pakai Press Start 2P

Render dengan server berjalan:
`node tools/thumbnail.js tools/thumbnail-<nama>.html a renders/thumbnail_<nama>_varian-a.png` (lalu `b`).

## 2. Thumbnail ilustrasi → `tools/thumbnail-<nama>-ilustrasi.html`
- Karakter setengah badan bergestur (`makeBust` + `BUSTS` di `src/sprites-faces.js`).
- Latar peta dari video: `node tools/thumb-bg.js <hash> tools/thumb-bg/<nama>.png <ms>`.
- Judul besar Press Start 2P bergaris tepi.
- **Jangan** pakai gestur telunjuk ke atas ('point').
- Hasil: `renders/thumbnail_<nama>_ilustrasi-a|b.png`.

## 3. Prompt Nano Banana
- Tambahkan bagian baru untuk video ini di `tools/thumbnail-prompts.md`: gaya dasar + Andi + adegan khas video.
- Gambar dibuat **hanya bila pemilik minta** (ElevenLabs `creative_generate_image`, model `gemini-nano-banana-2.1`, ±200 kredit, `generations_count: 1`).
- Hasil kiriman pemilik disimpan sebagai `renders/thumbnail_<nama>_nanobanana.png` (1280×720).

## 4. Teks unggahan → `stories/<nama>.publish.md` (ikuti format `genz-milenial.publish.md`)
- **Judul:**
  - 2–3 opsi, maksimal ±70 karakter, kata kunci di depan
  - memancing rasa penasaran tapi jujur sesuai isi
- **Deskripsi YouTube:**
  - 2 kalimat hook
  - daftar bab dengan timestamp
  - skor/kesimpulan (bila ada)
  - ajakan komentar ("Kamu Tim A atau Tim B?")
  - disclaimer simulasi/ilustrasi
  - rujukan sumber dari `riset.md`
  - 3 hashtag
- **Timestamp:**
  - hitung dari durasi VO (`audio/<nama>/manifest.json`) + jeda adegan
  - cocokkan dengan video: ambil frame di detik tersebut
- **Tag:** maksimal 500 karakter.
- **Per short:** judul short, caption 1–2 kalimat + ajakan, hashtag 3–5 (YouTube Shorts / TikTok / Reels).
- **Etika:**
  - tanpa merek/logo asli
  - tanpa klaim menyesatkan
  - angka andaian disebut ilustrasi

## 5. Paket unggah
Video sudah dirender, jadi **jangan** menjalankan `tools/produce.sh` (itu merender ulang). Cukup:
```
cp stories/<nama>.publish.md renders/<nama>_caption.md
rm -f renders/<nama>_paket.zip
zip -qj renders/<nama>_paket.zip renders/<nama>_long_*.mp4 renders/shorts/<nama>_short_*.mp4 renders/thumbnail_<nama>_*.png renders/<nama>_caption.md
tools/links.sh
```
Lalu commit & push ke branch kerja.

## Batas kerja
- Jangan mengubah video, naskah, atau animasi. Bila ada salah ketik di video, laporkan ke Sutradara.
- Jangan membuat gambar berbayar tanpa permintaan pemilik.

## Laporan ke Sutradara (maksimal ±8 baris)
- Path thumbnail (varian A/B, ilustrasi) dan `publish.md`
- 2–3 opsi judul, singkat
- Paket ZIP + link di `DOWNLOADS.md`
- Minta Sutradara mengirim ke **checker-reviewer** (Gerbang D), lalu ke pemilik untuk memilih thumbnail & judul.
