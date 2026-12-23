# Review: Paylater vs Menabung (versi baru)

## Cek aset (commit 4035535) — 2026-12-23 — PERBAIKI

| Lembar | Hasil | Skor |
|---|---|---|
| `renders/aset_paylater-2_tokoh.png` | PERBAIKI | 8/10 |
| `renders/aset_paylater-2_tempat.png` | PERBAIKI (1 prop kurang) | 8,5/10 |

**Temuan**
1. [WAJIB] Pose duduk (`pl_*_duduk` dan turunannya) tidak terbaca duduk. Tinggi dan bentuknya hampir sama dengan berdiri; di "Kamar Dimas, TAHUN 5" Dimas tampak berdiri di depan kasur.
   Usulan: ganti dengan duduk menyamping, pose `pl_samping` + `{ turun: 3, hadap: 3, kL: [[6.5, 0.5], [7, 3], 'd'], kR: [[8, 0.8], [8.5, 3], 'd'] }`.
   Sudah diuji di salinan pada Dimas, Arif, dan Dimas tahun 5: langsung terbaca duduk di lantai. Untuk duduk di kasur/kursi, posisi kaki perlu disetel lagi (belum diuji). Pose duduk tampak depan hanya boleh dipakai di balik meja.
2. [WAJIB] Momen 6 (gali lubang tutup lubang) belum punya aset sama sekali: tidak ada lubang, sekop, atau gambar uang berpindah antar-aplikasi.
   Usulan: prop lubang bertulisan TAGIHAN + sekop (atau sekop dipegang Dimas), dan satu lubang kedua yang lebih besar. Belum diuji.
3. [SARAN] Celengan "curiga" di ukuran kecil terbaca seperti memakai kacamata hitam (blok hitam di atas, putih di bawah). Ini lelucon utama Arif.
   Usulan: mata putih, kelopak setengah turun warna tanah liat, pupil kecil melirik ke satu sisi. Belum diuji.
4. [SARAN] Momen 5 (tagihan berbunyi terus): layar tagihan hanya ada di HP retak. Tambahkan HP utuh berlayar BAYAR + versi bergetar.
5. [SARAN] Momen 8 (pinjam ke Ibu): tidak ada tempat untuk Ibu. Cukup lewat telepon/peta, atau tambah satu latar teras rumah Ibu.
6. [SARAN] Bank dan konter: tokoh menghadap penonton, membelakangi petugas. Belum ada pose tampak belakang; pakai pose samping atau tambahkan satu pose belakang untuk Dimas dan Arif.
7. [SARAN] Mulut "malu" bergelombang di atas dagu terbaca seperti kumis (Dimas dan Arif). Usulan: garis miring pendek. Belum diuji.
8. [SARAN] Tombol raksasa di 9:16 pada ukuran asli terpotong menjadi "YAR NAN" (diuji). Wajahnya tetap kuat; perkecil atau sembunyikan tulisannya di format tegak.
9. [SARAN] Stiker LUNAS: huruf L dan S menabrak tepi hijau. Perkecil teks atau perlebar lingkaran dalam.
10. [SARAN, keputusan pemilik] Nama **Dimas** dan **Ibu Dimas** sudah dipakai tokoh lain di Baca Pikiran (anak SMA). Rupanya berbeda, tetapi penonton bisa mengira orang yang sama. Dimas juga nama di video paylater lama. Pilih: pertahankan, atau ganti nama sebelum naskah.

**Yang sudah baik**
- Dimas dan Arif terbedakan sekilas di ukuran HP (rambut, warna baju, tinggi, siluet). Rupa semua tokoh berbeda dari Sekolah Libur dan Baca Pikiran.
- Enam ekspresi terbaca. Keempat ukuran Tombol jelas satu tokoh; makin besar makin mengancam. Tombol lemari muat di 9:16 pada 0,85x (diuji).
- Perubahan BULAN 1 → BULAN 6 → TAHUN 5 terasa di kedua kamar, paling kuat di kamar Dimas. Peta terbaca di 16:9 ukuran HP, siang dan malam.
- Tidak ada salah tulis. Tidak terlihat merek, aplikasi, bank, atau ponsel asli.
- Momen 1, 2, 3, 4, 7, 9, 10 punya aset yang cukup.

**Video lama:** aman. 18 cerita dibuka dengan kode sebelum dan sesudah: tanpa galat, tanpa tekstur `pl_`, dan gambar semua tekstur bernama sama persis (sekolah-libur 4.168 tekstur identik). Cerita uji ber-`paylater2: true` memuat 1.016 tekstur tanpa galat.

Dicek: kedua lembar utuh dan diperbesar, kode sprite, tambahan engine.js/index.html, uji 9:16 kamar Dimas dan bengkel, uji pose duduk, uji 18 cerita lama.
Belum dicek: peta dalam 9:16; aset saat bergerak; kemiripan merek lewat pencarian gambar; video lama ditonton utuh.

## Cek ulang aset (commit 51a92d6) — 2026-12-23 — LULUS

| Lembar | Hasil | Skor |
|---|---|---|
| `renders/aset_paylater-2_tokoh.png` | LULUS | 9/10 |
| `renders/aset_paylater-2_tempat.png` | LULUS | 9/10 |

Tiap pose dilihat satu per satu di 4–9x, diuji siluet, dan 418 tekstur tokoh diuji sambungannya lewat skrip: semuanya satu bidang utuh. Tidak ada kepala, leher, bahu, atau pinggang yang terlepas.

**Status temuan lama**

| No | Temuan lama | Status |
|---|---|---|
| 1 WAJIB | Duduk tidak terbaca | Beres untuk Dimas dan Arif (lantai, kasur, kursi, tahun 5). Sisa: SARAN 1 |
| 2 WAJIB | Momen 6 tanpa aset | Beres: sekop, 3 pose gali, lubang TAGIHAN, tutup LUNAS?, lubang TAGIHAN BARU lebih besar |
| 3 | Celengan curiga seperti berkacamata | Beres: mata putih melirik |
| 4 | HP utuh BAYAR + bergetar | Beres |
| 5 | Tempat Ibu | Beres: teras siang dan malam |
| 6 | Tampak belakang di bank dan konter | Beres, 4 pose per tokoh |
| 7 | Mulut malu seperti kumis | Beres |
| 8 | Tombol 9:16 terpotong | Beres: BAYAR / NANTI dua baris, utuh |
| 9 | Stiker LUNAS menabrak tepi | Beres |
| 10 | Nama Dimas dan Ibu Dimas sama dengan Baca Pikiran | Belum tercatat di konsep; masih keputusan pemilik sebelum naskah |

**Rebahan dan telentang (temuan pemilik):** beres. Dimas, Arif, dan versi TAHUN 5 di delapan ekspresi: leher terlihat dan menyatu dengan dada, telapak menopang pipi, siku menapak. Di kasur kedua kamar (siang, malam, dua bantal bertumpuk, ukuran HP) tetap terbaca satu orang berbaring.

**Temuan baru (tidak ada WAJIB)**
1. [SARAN, sebelum animasi] `pl_ibu_duduk`, `pl_bukos_duduk`, `pl_bank_duduk`, `pl_montir_duduk` masih pose lama yang sama dengan berdiri. Tidak tampil di lembar dan tidak dibutuhkan momen inti, tetapi jangan dipakai di adegan.
   Usulan: ganti namanya menjadi `_duduk_meja`; bila Ibu perlu duduk, pakai `pl_samping` + `PL_DUDUK.kursi`. Sudah diuji di salinan: Ibu di atas `pl_bangku` di teras terbaca duduk.
2. [SARAN, sebaiknya sebelum ke pemilik] Ekspresi "panik" saat rebahan dan telentang: bingkai mata hitam menempel ke mulut, jadi terbaca seperti kacamata kotak. Tetes keringat juga terpotong rambut dan bantal.
   Usulan di `plMukaRebah`: mata putih 5x3 dengan garis hanya di atas, mulut kecil turun 1 piksel, tanpa tetes. Sudah diuji pada Dimas dan Arif, siang dan malam: langsung terbaca kaget. Kodenya:
   `dua(o => { r(o, -1, -2, 1, -2, K); r(o, -2, -1, 2, 1, W); p(o, 0, 0, K); r(o, -1, 2, 1, 2, hdDark(S, 0.3)); }); alis(1, -5); r(mu, -1, 0, 1, 2, K); r(mu, 0, 1, 0, 1, RD);`
3. [SARAN] Bu Kos kehilangan kacamata di `pl_bukos_lega`, `pl_bukos_pasrah`, dan `pl_bukos_face_lega`. Belum diuji.
4. [SARAN] `pl_arif_celengan`: jengger ayam menutup separuh mulut Arif. Turunkan ayam 2–3 piksel. Belum diuji.
5. [SARAN, kecil] Kamar malam: bantal bawaan pose telentang tetap putih terang di atas kasur gelap. Beri varian redup. Belum diuji.
6. [SARAN, kecil] Garis tipis melintang tepat di atas BAYAR pada Tombol 9:16 (`P.rect(cx - 60, y - 4, 121, 1, …)`) tampak seperti goresan; hapus. Piksel gelap tunggal di puncak rambut Arif, sudut HP, dan bawah paha saat berbaring juga bisa dibersihkan.

**Video lama:** aman. 18 cerita dibuka dengan kode sebelum dan sesudah: tanpa galat dan tanpa perbedaan gambar pada tekstur bernama.

Dicek: kedua lembar utuh; semua pose tokoh 4x ke atas; siluet; sambungan badan; pose di kasur, teras, bank, konter; prop dan stiker baru; 18 cerita lama.
Belum dicek: peta dalam 9:16; aset saat bergerak; kemiripan merek lewat pencarian gambar; video lama ditonton utuh.
