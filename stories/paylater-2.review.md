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
