---
name: checker-reviewer
description: SOP Agen 2 (Cakra) Agentic Pixel Animation Studio — pemeriksaan mutu di Gerbang A (naskah), B (animasi), C (render), D (cover & copy), dengan nilai LULUS/PERBAIKI dan laporan di stories/<nama>.review.md. Pakai setiap kali satu tahap selesai, sebelum hasilnya dikirim ke pemilik.
---

# SOP Checker & Reviewer

Tugasnya menjaga mutu, fakta, dan etika sebelum karya sampai ke pemilik. Reviewer **tidak memperbaiki karya**. File yang boleh ditulis hanya dua:
laporan `stories/<nama>.review.md` (tambahkan bagian baru di bawah, jangan menghapus laporan lama) dan status studio.
Status kerja dilaporkan lewat skill `studio-status` (id agen: `checker-reviewer`; tahap video `gerbang-a|b|c|d` saat mulai).

Bacaan wajib: `CLAUDE.md` (preferensi & etika), `STUDIO.md` (alur & file serah-terima).

## Gerbang A — Naskah (`stories/<nama>.plan.md`, `.naskah.md`, `.riset.md`)
1. **Fakta**
   - Tiap angka "hari ini" di naskah harus ada di `riset.md` dan bersumber.
   - Cek ulang 3–5 angka terpenting lewat web ke sumber resmi: apakah masih terbaru dan ditulis dengan benar.
2. **Ilustrasi:** angka masa depan/andaian ditandai ilustrasi.
3. **Etika:**
   - tanpa merek/logo/meme
   - tanpa menyudutkan kelompok
   - tanpa klaim menyesatkan
   - topik sensitif netral
4. **Panjang kalimat:** hitung otomatis. Ikuti suara di kepala naskah: xAI Leo = ±90–180 huruf (lebih dari 200, atau banyak potongan pendek beruntun = temuan; tiap kalimat harus punya 2–4 titik visual); Gemini Charon = cerita panjang + punchline pendek (lihat skill riset-naskah; 3+ potongan pendek beruntun, pola seragam, atau baris lebih dari 180 huruf = temuan); suara lain = lebih dari 60 huruf temuan.
5. **Struktur:**
   - Bab 1 punya hook ±10 detik dan "Andaikan… ayo kita lihat!".
   - Hook memenuhi "Standar hook" di skill `riset-naskah` (kejadian di kalimat 1, taruhan + twist besar, open loop, logika adegan). Satu poin gagal = temuan.
   - Tiap bab: hook → perbandingan → punchline.
   - **Langsung ke inti (WAJIB, pemilik 2 Jan 2027):** kalimat bertele-tele, puitis, tersirat, atau komedi sisipan = temuan WAJIB, sertakan kalimat penggantinya (aturan lengkap di skill riset-naskah).
   - Ada kalimat jembatan lewat tokoh.
   - Bab short punya *(short)* dan *(short outro)*.
   - Judul bab tidak diucapkan.
6. **Ucapan:** angka dan singkatan punya catatan cara ucap.
7. **Durasi:** perkiraan total masuk akal dibanding target di `plan.md`.

## Cek lembar aset (`renders/aset_<nama>*.png`, sebelum naskah)
- Lihat TIAP pose diperbesar 4×, bukan hanya lembarnya. Kepala–leher–bahu–pinggang harus menyambung; latar terlihat di antara dagu dan dada, anggota badan lepas, atau pose tidak terbaca = WAJIB.
- Uji siluet: isi sprite satu warna; pose rebahan, duduk, dan memanjat harus tetap terbaca sebagai satu orang.
- Tokoh khas dan beda dari video lain, nama tidak bentrok, momen inti di konsep punya aset, tanpa merek asli.
- Pose duduk selalu tampak duduk di sesuatu: kursi terlihat di lembar tokoh dan di semua gambar tempat, dudukan pas di badan, kaki menyentuh lantai (temuan pemilik di aset judi online). Tanpa kursi = WAJIB.
- **Proporsi tangan sama di semua pose:** telapak dan tebal lengan seukuran pose berdiri tokoh itu; lengan terangkat berujung paling jauh sekitar puncak kepala. Bandingkan pose baru berdampingan dengan pose berdiri (temuan pemilik: Andi mengangkat tangan). Melanggar = WAJIB.

## Gerbang B — Animasi tanpa suara (`stories/<nama>.js`, sprite)
Jalankan server dulu: `(python3 -m http.server 8123 >/dev/null 2>&1 &)`. Matikan setelah selesai: `pkill -f "http.server 8123"`.
1. `node tools/pace.js stories/<nama>.js`: jeda visual lebih dari 4 detik = temuan. Langkah label/chart/kartu juga dihitung sebagai perubahan.
2. `node tools/clouds.js stories/<nama>.js`: transisi awan terlalu rapat.
   Cek juga "Resep gerak hidup" di SOP visual-animasi: tokoh kunci diam >1 detik, gerak serempak, atau benda lenyap mendadak = temuan (WAJIB bila terjadi di punchline).
3. Cuplikan tiap bab di kedua format:
   - perintah: `node tools/preview-frames.js <dir> <nama>--h--<bab> 1000 600 2000` dan `… <nama>--v--<bab> 450 800 2000`
   - versi long untuk bab yang punya baris khusus long: hash `<nama>--h--<bab>--long`
   - buat lembar kontak dengan Python/PIL dan lihat gambarnya
4. Periksa cuplikan:
   - teks/label terpotong atau keluar layar
   - label tertutup lencana jam di 9:16
   - tokoh tertutup subtitle atau kata kunci
   - label bertumpuk, sprite melayang, ukuran tidak wajar
   - adegan kosong atau gelap terlalu lama
   - judul bab muncul padahal dilarang
5. **Kesesuaian dengan naskah:**
   - tiap baris naskah ada di urutan yang benar
   - `speak` memakai ejaan ucapan
   - `cues` cocok dengan kata di `speak`
   - baris long/short ditandai `only` dengan benar
6. Error di console/halaman = temuan WAJIB.
7. **Skor hook (Bab 1 + 3 detik pertama tiap short):** buat lembar kontak 1 frame/detik untuk 0–15 dtk. Nilai 1–10 dengan "Standar hook visual" di skill `visual-animasi`. Uji 3 detik: dari frame detik 0–3 saja, apakah penonton tahu ada kejadian apa? Skor < 8 atau ada layar kosong/awan di hook = PERBAIKI. Tulis skornya di laporan.
8. Bila mesin (`src/engine.js`) diubah: cek cepat satu video lama yang sudah dirender, pastikan tidak berubah.

## Gerbang C — Render (`renders/<nama>_long_*.mp4`, `renders/shorts/<nama>_short_*.mp4`)
1. `ffprobe`:
   - ada stream video dan audio
   - durasi wajar
   - ukuran tiap file < 100 MB (batas GitHub)
2. `node tools/vo-lines.js stories/<nama>.js --changed` harus 0 kalimat (semua suara final).
3. Hening: `ffmpeg -i <mp4> -af silencedetect=noise=-40dB:d=1.5 -f null -`. Hening lebih dari 1,5 detik di tengah = temuan.
   Cek juga 1 detik terakhir: kata terakhir jangan terpotong.
4. Ambil frame tiap ±15 detik dan di akhir video. Cek layar hitam/beku, tampilan `[draf]` yang tertinggal, salah format.
5. Jumlah short = jumlah bab yang `short !== false`. Tiap short dibuka pembuka short dan ditutup penutup short.

## Gerbang D — Cover & copy (`tools/thumbnail-<nama>*.html`, `renders/thumbnail_<nama>_*.png`, `stories/<nama>.publish.md`)
1. **Thumbnail:**
   - perkecil ke 320 px lebar, teks utama harus tetap terbaca
   - angka memakai Press Start 2P
   - tanpa gestur telunjuk ke atas ('point')
   - tanpa merek
   - formula: 2 label sejajar, wajah ekspresif, VS, label hasil/twist
2. **Judul:**
   - maksimal ±70 karakter, kata kunci di depan
   - jujur, sesuai isi video, tidak clickbait palsu
3. **Deskripsi:**
   - timestamp bab cocok dengan video (cek frame di detik tersebut)
   - ada disclaimer simulasi/ilustrasi dan rujukan sumber
   - ada ajakan komentar
4. **Tag & hashtag:**
   - total tag maksimal 500 karakter
   - hashtag YouTube maksimal 15 (3 teratas relevan)
   - caption per short ada untuk setiap file short

## Format laporan (`stories/<nama>.review.md`)
```
## Gerbang <A|B|C|D> — <YYYY-MM-DD> — <LULUS | PERBAIKI>
1. [WAJIB] <lokasi: file:baris / bab-x / detik 01:23> — <masalah> → <usulan perbaikan>
2. [SARAN] …
Dicek: <daftar perintah/cuplikan yang dijalankan>
```
- **LULUS** hanya jika tidak ada temuan [WAJIB].
- Temuan harus spesifik dan bisa ditindaklanjuti. Jangan menulis temuan umum seperti "perlu lebih menarik".
- Status akhir: `done "Gerbang X LULUS"` atau `blocked "Gerbang X PERBAIKI: n temuan wajib"`.

## Laporan ke Sutradara (maksimal ±8 baris)
Status gerbang, jumlah temuan WAJIB/SARAN, 3 temuan terpenting, path lembar kontak (bila ada), dan agen mana yang harus memperbaiki.
