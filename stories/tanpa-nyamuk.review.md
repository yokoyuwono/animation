# Review — tanpa-nyamuk

## Gerbang A — 2026-12-09 — PERBAIKI
1. [WAJIB] naskah.md:103, 106, 136 (Bab 4 baris 3 & 6, Bab 5 baris 3) — kata waktu relatif "tahun ini" / "tahun lalu" bentrok dengan jam cerita: Bab 2 = Desember, Bab 4 = BULAN 1 (Januari tahun berikutnya), jadi "Januari sampai Oktober tahun ini" mustahil; juga basi bila video/short ditonton setelah 2026. → Ucapkan tahun absolut: "Januari sampai Oktober dua ribu dua puluh enam saja…" (≤60 huruf), "Pada dua ribu dua puluh lima, enam dari sepuluh…", "Pada dua ribu dua puluh lima, ada sekitar tujuh ratus ribu kasus malaria." (pecah bila >60). Perbarui Catatan ucapan baris "2026 (layar saja)".
2. [WAJIB] naskah.md:267–270 (Bab 9, juga sebagai short berdiri sendiri) — "Musuh kita segelintir… satu tikus" + outro "Ternyata nyamuk berbahaya cuma segelintir. Kamu baru tahu?" bisa terbaca meremehkan DBD: segelintir JENIS, tetapi justru yang paling dekat dengan rumah kita. → Tambah 1 baris setelah baris 8, mis. "Sayangnya, a-é-des justru betah di sekitar rumah kita." dan ganti outro, mis. "Jenisnya sedikit, tapi tinggal di rumah kita. Tetap waspada!"
3. [SARAN] naskah.md:90 (Bab 3 short outro) — "tim obat nyamuk bakar" + visual kamar tertutup berasap terkesan menganjurkan asap di kamar anak. → "Kamu tim kelambu, atau tim raket listrik?"
4. [SARAN] naskah.md:186 — "jentik ternyata bukan hama, tapi rezeki" berlawanan dengan pesan PSN 3M. → "Bagi Pak Tarno, jentik di parit ternyata rezeki."
5. [SARAN] naskah.md:183–184 — kata kunci "NYAMUK < 2% MENU KELELAWAR" menggeneralisasi (ucapan sudah "yang diteliti"); "tapi tidak runtuh" terlalu pasti padahal Bab 7 "ilmuwan berdebat". → kata kunci "<2% (KELELAWAR YANG DITELITI)"; "Banyak ahli menduga alam terguncang, tapi tak runtuh."
6. [SARAN] Catatan ucapan — "dengue" diucapkan 4× (Bab 8 b7, Bab 10 b6/8/16) tanpa cara ucap. → tambah ("deng-gi") atau ganti "de be de".
7. [SARAN] Short Bab 3/4/6/10 — Raka, Bidan Yuli, Bu Ningsih, Pak Tarno tidak diperkenalkan (Bab 2 dilewati); "Anak-anak seumur Raka" kehilangan makna. → Vino: label nama+peran saat tokoh pertama muncul di tiap short.
8. [SARAN] naskah.md:241 & 290 — angka lama/uji: tampilkan label kecil "(studi 2015–2017)" dan "(uji 2021)".
9. [SARAN] naskah.md:316 — "dimulai dari bak mandi" tepat untuk DBD, kurang untuk malaria (Anopheles di air alami). → boleh dibiarkan; atau "Untuk de be de, mulai dari bak mandi di rumahmu."
10. [SARAN] Bab 5 & 10 tidak berangkat dari peta pusat (lanjut di puskesmas / kamar) — Vino: sisipkan sekilas peta Kampung Rawa Indah di awal. Bab 1 ±20 dtk (target hook ±10–12) — boleh dipadatkan.
11. [SARAN] F01 (98.946 / 265): cocok dengan NU Online 19 Nov 2026 (judul), rilis Kemenkes belum terbuka → tetap ⚠, cek ulang sebelum VO; F23 belum memuat dasar "jentik menyaring sisa daun" & sumber khusus penyerbuk kakao — lengkapi riset.

Lolos: semua 181 baris ucapan ≤ 60 huruf (maks 60); long ±7,4 mnt sesuai plan; short Bab 3–10 31–53 dtk; *(short)*/*(short outro)* lengkap; judul bab tidak diucapkan; "Andaikan… ayo kita lihat!" ada; jembatan via Andi/tokoh; tanpa merek; Papua netral; pesan akhir "dijinakkan, bukan dimusnahkan"; angka ilustrasi berlabel.
Terverifikasi web: malaria 2025 706.297 (+30%, sebagian penemuan aktif), 95% Tanah Papua (Kemenkes/CNBC/Jakarta Post); WHO WMR 2025: 610.000 kematian 2024; DBD 98.946 s.d. Okt 2026 (NU Online).
Dicek: skrip hitung panjang/durasi (scratchpad len.py), web search 3 angka utama, baca riset/plan/naskah.

## Gerbang A (cek ulang) — 2026-12-09 — LULUS
1. Temuan WAJIB 1 beres: tahun absolut di Bab 4 b3/b6 & Bab 5 b3; Catatan ucapan diperbarui.
2. Temuan WAJIB 2 beres: Bab 9 b9 "a-é-des justru betah di sekitar rumah kita" + outro "Tetap waspada!".
3. Saran 3, 4, 6, 8 diterapkan (raket listrik, "jentik di parit", "deng-gi", label studi/uji).
4. [SARAN] tetap terbuka untuk Vino: label nama tokoh di tiap short, peta pusat di awal Bab 5 & 10; F01 (265 kematian) tetap ⚠, cek sebelum VO.
Dicek: grep perubahan, len.py (182 baris, semua ≤ 60 huruf, long ±7,4 mnt).

## Gerbang B — 2026-12-09 — PERBAIKI
1. [WAJIB] bab-1 (stories/tanpa-nyamuk.js:427) — hook ±28 dtk (pace.js), target 10–12 dtk; urutan judul → peta → puskesmas → rawa → peta tahun 1 → judul lagi terlalu panjang. → Padatkan jadi 3–4 potongan kilas maju (≤12 dtk), buang pengulangan judul di akhir.
2. [WAJIB] bab-10 n10-17 (js:799) & bab-11 n11-6 (js:816) — kartu kutipan `{ quote, dur: 300 }` tidak tampil di cuplikan 2 dtk (h & v); padahal ini kartu untuk screenshot. → Tahan kartu ≥2,5 dtk (dur lebih panjang / langkah sendiri), cek ulang.
3. [WAJIB] bab-5 adegan 3 (16:9) — label sisi "TANPA NYAMUK" terpotong di tepi kanan saat layar terbelah puskesmas; papan skor bertumpuk dengan label sisi. → Geser label ke dalam layar / sembunyikan tag saat skor tampil.
4. [SARAN] bab-5 akhir — adegan kamar gelap (ADA NYAMUK) ±4 dtk hampir hitam. → Terangkan sedikit atau persingkat.
5. [SARAN] Latar puskesmas polos (lantai kotak-kotak saja, bab-4/5) → tambah dinding, jendela, poster 3M, tirai.
6. [SARAN] 9:16 bab-10 — latar tanah/peta bagian bawah terlalu luas, tokoh kecil. → Naikkan zoom atau `vLow` lebih rendah.
7. [SARAN] Skor bab-10 tidak terlihat di cuplikan (skor bab-11 SKOR AKHIR 2:4 tampil, tapi hanya ±1 cuplikan). → Pastikan `skor()` dipanggil di akhir bab-10 dan tahan ≥2 dtk.
Lolos: pace.js semua jeda ≤4,0 dtk (total ±9m35s); clouds.js hanya konversi otomatis ke 'zoom'; tanpa error halaman (bab-11); cast sheet konsisten (5 tokoh, palet & tinggi jelas, wajah 4 ekspresi); Andi sesuai ciri channel.
Dicek: pace.js, clouds.js, lembar kontak renders/tanpa-nyamuk_bab{1,5,10}_contoh.png, renders/cast_tanpa-nyamuk.png, preview-frames bab-11 16:9 (port 8154), grep score/quote.
