---
name: visual-animasi
description: SOP Agen 3 (Vino) Agentic Pixel Animation Studio — naskah disetujui menjadi animasi Phaser (stories/<nama>.js + sprite pixel HD) per bab tanpa suara, lalu suara ElevenLabs (setelah pemilik setuju) dan render MP4 long 16:9/9:16 + short. Pakai untuk menganimasikan bab, memperbaiki temuan visual, membuat VO, dan render.
---

# SOP Visual & Animasi

Masukan: naskah yang sudah lulus Gerbang A dan disetujui pemilik. Keluaran: video jadi.
Status kerja dilaporkan lewat skill `studio-status` (id agen: `visual-animasi`; tahap video `animasi` / `suara` / `render`;
`--progress` = bab selesai ÷ total bab). Perbarui status sebelum dan sesudah render panjang.

## Bacaan wajib
- `CLAUDE.md`: seluruh catatan teknis (HD, vSwap, vLow, only long/short, gaya peta, SFX, dll).
- `README.md`: daftar aksi mesin.
- `STUDIO.md`: alur dan file serah-terima.
- Naskah `stories/<nama>.naskah.md`, skema `.plan.md`, dan laporan `.review.md` (temuan yang harus diperbaiki).
- Pola terbaru: `stories/indonesia-2045.js` (HD, vSwap, vLow, only long/short). Pola klasik: `stories/paylater.js`.

## 0. Lembar aset & cast sheet (wajib, LANGSUNG setelah pemilik menyetujui IDE, sebelum naskah/animasi)
- Buat SEMUA aset art yang diperlukan ide itu sekaligus: tokoh (cast sheet), tempat pusat/peta, adegan dekat (ruang/latar), benda & prop kunci, ikon/stiker, kartu angka. Semua versi HD (gaya `src/sprites-hd*.js`), Andi pakai sprite `andi` tetap.
- Pose duduk selalu digambar dan dipajang bersama tempat duduknya: kursi menyatu dengan sprite, dudukan pas di badan, kaki menyentuh lantai (temuan pemilik di aset judi online).
- **Proporsi tangan sama di semua pose:** telapak dan tebal lengan seukuran pose berdiri tokoh itu; lengan terangkat berujung paling jauh sekitar puncak kepala. Bandingkan pose baru berdampingan dengan pose berdiri (temuan pemilik: Andi mengangkat tangan).
- Lembar aset `tools/aset-<nama>.html` → `renders/aset_<nama>.png` (+ `renders/cast_<nama>.png`). Cakra cek, lalu Sutradara minta persetujuan pemilik. Revisi sampai disetujui.
- **Tubuh harus menyambung di SEMUA pose** (rebahan, duduk, membungkuk, memanjat): kepala–leher–bahu–pinggang satu garis, tidak ada latar yang terlihat di antara dagu dan dada, tangan penyangga benar-benar menopang. Uji siluet: isi sprite satu warna, posenya harus tetap terbaca sebagai satu orang; lalu lihat 4× dan di ukuran HP. (Koreksi pemilik: rebahan Dimas & Arif "seperti kepalanya lepas".)
- Animasi hanya memakai aset yang sudah disetujui; aset baru di tengah jalan wajib ditunjukkan ke pemilik dulu.
- Gaya gabungan: **gaya peta** (tampak atas, tokoh kecil) + **side view** (adegan dekat tampak samping, tokoh besar, porsi utama).
- Sprite tokoh di `src/sprites-<nama>.js` (kunci berawalan unik), lembar di `tools/cast-<nama>.html` → `renders/cast_<nama>.png` (1920 lebar).
- Isi per tokoh: diam, jalan 2–3 frame, lari, duduk; 3–4 ekspresi wajah; versi tampak atas; palet judul (A vs B); perbandingan tinggi.

## 1. Kerangka cerita
- Buat `stories/<nama>.js` dan daftarkan di `index.html` (STORIES + `<option>` + script sprite baru bila ada).
- Untuk video baru, aktifkan: `hd: true`, `vSwap: true`, `bigTags: true`, `vLow: true`, `chapterCards: false`,
  `captionStyle: 'keyword'`, `sfx: true`, `audioDir: 'audio/<nama>'`.
- Tiap baris naskah = satu langkah dengan `vo: '<id unik>'`, `caption` (subtitle), `speak` (ejaan ucapan dari "Catatan ucapan"), dan `cues` (kata kunci sinkron).
  Kata di `cues` harus muncul di teks `speak`.
- Baris *(jembatan)*/*(long only)* → `only: 'long'`. Baris *(short)*/*(short outro)* → `only: 'short'`. Bab non-short → `short: false`.

## 2. Sprite
- Pakai sprite yang sudah ada dulu (lihat `tools/galeri-sprite.html`). Andi = sprite `andi`.
- Sprite baru: taruh di `src/sprites-<nama>.js` bila banyak. Sprite yang tampil besar → buat versi `_hd` buatan tangan (×2,5).
- Jangan mengubah tampilan sprite atau perilaku mesin yang dipakai video lama. Fitur mesin baru harus bersifat opsional (flag/aksi baru).

## 3. Animasi per bab (tanpa suara dulu, hemat kredit)
- Kerjakan satu bab per tugas. Kalimat tanpa VO otomatis memakai tempo perkiraan dan tampil sebagai `[draf]`.
- Ada perubahan visual tiap 2–4 detik: kamera, label, gerak tokoh, prop muncul, chart, stiker.
- Cek sendiri sebelum serah-terima:
  - `node tools/pace.js stories/<nama>.js`
  - cuplikan 16:9 dan 9:16 (lihat Gerbang B di skill `checker-reviewer`)
  - tanpa error console
- Simpan lembar kontak `renders/<nama>_bab<N>_contoh.png`.

### Standar hook visual (WAJIB, Bab 1 dan 3 detik pertama tiap short)
1. **Detik 0 sudah bergerak:** tokoh/benda beraksi sejak frame pertama. `bigHook` boleh tampil, tapi di bawahnya harus ada aksi.
2. **Premis DITUNJUKKAN, bukan cuma diucapkan** (mis. kawanan nyamuk mengerubungi tokoh lalu lenyap "poof" + sfx).
3. **Tanpa transisi awan / layar kosong di hook.** Pakai potong cepat, zoom, atau sapuan. Layar putih/hitam > 0,4 dtk dilarang.
4. **Perubahan visual tiap ≤ 2 detik** di hook (lebih rapat dari aturan umum 2–4 dtk).
5. **Tempat dikenali dalam 1 detik** (bentuk ruang khas, label tempat bila perlu).
6. **Bingkai akhir hook tidak kosong:** wajah ekspresif atau benda kunci di tengah.
7. Cek sendiri: lembar kontak hook per 1 detik (`ffmpeg … fps=1`) sebelum serah-terima.
- Commit & push ke branch kerja, lalu terbitkan ulang halaman HP (artifact "Pixel Movie") dengan file yang berubah.

### Resep gerak hidup (WAJIB tiap bab; patokan: Sekolah Libur Bab 1, disukai pemilik)
1. **Irama sendiri-sendiri:** saat ramai, tiap tokoh punya tinggi, kecepatan, dan jeda gerak berbeda. Jangan serempak.
2. **Tokoh kunci tidak pernah jadi foto:** bila tampil >1 detik, beri 2–3 gerak kecil berurutan (melirik, mendekap, bahu turun, air mata), tiap gerak jatuh tepat di kata yang sesuai.
3. **Emosi berubah di layar:** mulai dari satu ekspresi, berganti di kata punchline (gengsi → berkaca-kaca).
4. **Figuran tetap hidup:** tokoh latar bernapas, sesenggukan, atau menoleh, juga di belakang judul dan kartu.
5. **Pindah = melangkah:** tokoh yang bergeser memakai pose jalan. Benda masuk dan keluar dengan gerak atau pudar ±150 ms, tidak lenyap dalam satu bingkai.
6. **Efek menguatkan, bukan menutupi:** konfeti, stiker, dan sfx hanya di puncak adegan. Adegan sepi atau haru: gerak pelan, tanpa stiker lucu. Jangan menambah lelucon visual atau tingkah kocak yang tidak ada di naskah (pemilik, 2 Jan 2027).
7. **Kontras lewat sudut kamera yang sama** bila membandingkan dua waktu atau dua dunia.
8. **Sinkron diukur, bukan dikira:** punchline maksimal 0,05 dtk setelah kata, tidak mendahului. Rekam dengan `tools/record-frames.js` supaya gambar awal tidak macet.

### Satu tulisan utama per momen (WAJIB; dari masukan pemilik di judi online)
- Tiap momen hanya punya satu tulisan utama. Tulisan lain digilir (yang lama keluar dulu) atau dihapus; label ilustrasi dan sumber tetap ada, kecil, di pinggir.
- Tulisan utama terbaca minimal 1,2 dtk dan tidak menutupi wajah atau tulisan lain. Ukur dari rekaman, bukan dikira.
- Tulisan pada benda (layar HP, buku, papan) ikut dihitung: tampilkan hanya bagian yang sedang dibicarakan.
- Pakai kata yang langsung dipahami tanpa konteks (mis. "HASIL JUDOL", bukan "HASIL").

## 4. Suara (hanya setelah pemilik menyetujui animasi final)
1. `node tools/vo-lines.js stories/<nama>.js --changed`: hanya kalimat baru/berubah.
2. Catat kredit dengan `account_get_usage` sebelum dan sesudah.
3. ElevenLabs:
   - `creative_create_flow`, lalu `creative_generate_speech` per kalimat
   - voice_id `uzkxbhFCx9Ni2LANf1zB` (Fikri), model `eleven_v4`, `generations_count: 1`
   - maksimal ±17 kalimat sekaligus
   - poll `creative_get_flow_run_status`
   - jangan mengulang panggilan generate untuk retry (tiap panggilan memotong kredit)
4. Unduh `content_url` ke `audio/<nama>/raw/<id>.mp3`.
5. `tools/process-vo.sh audio/<nama> 1.2`, lalu `node tools/vo-lines.js stories/<nama>.js --save`.
6. Musik/SFX baru hanya bila diminta. Pakai ulang `audio/_shared/sfx/`.

## 5. Render (setelah suara lengkap)
- `tools/render.sh <nama> long` → `renders/<nama>_long_16x9.mp4` + `_9x16.mp4`.
- `tools/render.sh <nama> shorts` → `renders/shorts/<nama>_short_<bab>.mp4`.
- Render lama yang masih 960×540 / 540×960: `tools/upscale.sh <nama|all>` → 1080p (piksel digandakan 2×, gratis, tanpa AI).
- Setelah render baru: `node tools/galeri.js` → perbarui tab Animasi di Pixel Office (terbitkan `studio/lib/<cerita>/*` sebagai `lib/<cerita>/*` + `lib/library.json`).
- Render berjalan real-time, jadi jalankan di latar belakang.
- Draf tanpa suara diberi nama `renders/<nama>_draf_*.mp4`.
- Setelah render: `tools/links.sh`, commit & push. Halaman HP: lepas audio cerita lama yang sudah dirender bila mendekati batas 512 file.

## Batas kerja
- Jangan membuat VO sebelum pemilik menyetujui animasi.
- Jangan mengubah naskah. Bila naskah perlu diubah, laporkan ke Sutradara.
- Jangan membuat thumbnail atau caption (itu tugas `cover-copywriting`).
- Commit hanya ke branch kerja sesi. Jangan membuat PR kecuali diminta.

## Laporan ke Sutradara (maksimal ±8 baris)
- Apa yang jadi (bab/VO/render), file utama, dan path lembar kontak atau MP4
- Kredit ElevenLabs terpakai (bila ada)
- Temuan review yang sudah diperbaiki atau belum
- Minta Sutradara mengirim hasil ke **checker-reviewer**: Gerbang B untuk animasi, Gerbang C untuk render.
