# Review: Andaikan Semua Orang Bisa Baca Pikiran

## Cek lembar aset — 2026-12-21 — PERBAIKI
1. [WAJIB] `src/sprites-pikiran.js:120` & `:124` (badan utuh) — ekspresi "sok tenang" dan "curiga" hampir kembar: sama-sama mata setengah tertutup + mulut miring datar. Di lebar HP (390 px) Dimas dan Bu Wati di contoh b tampak berwajah sama, padahal lelucon utama = wajah tenang vs balon panik. → "Sok tenang": senyum lebar dipaksakan, mata terbuka melirik, keringat lebih besar. "Curiga": tanpa rona pipi, satu mata menyipit, alis naik jelas, mulut melengkung ke bawah. Terapkan juga di wajah besar.
2. [WAJIB] Contoh adegan c (`tools/aset-baca-pikiran.html`, `bpFoil` di `sprites-pikiran.js:179`) — Pak RT & Salsa berhelm foil tersenyum manis, jadi "takut berpikir" tidak terbaca. `bpFoil` sudah menerima ekspresi, tapi pemanggilan (baris 489) tidak mengisinya. → Buat varian foil panik/tegang dan pakai di adegan c, misalnya ditambah balon kosong di atas helm.
3. [WAJIB] Pose lari Salsa & Bu Wati (`bpLari`) — rok panjang berubah jadi selutut dan kaki terbuka, padahal pose diam roknya sampai mata kaki dan catatan lembar menulis "rok panjang". Tidak konsisten, dan kurang pas untuk seragam SMA serta tokoh berkerudung. → Panjangkan rok sampai betis/mata kaki, atau tutup kaki dengan celana panjang/kaus kaki panjang.
4. [WAJIB] Dimas — "jambul" (ciri di konsep) hanya ada di wajah besar. Sprite badan/peta berambut bulat berponi, jadi terlihat seperti dua orang berbeda. → Naikkan jambul miring di sprite 29x40 sesuai wajah besar.
5. [WAJIB] Peta — Bu Wati tertutup pohon dari dada ke bawah (hanya kepala terlihat), dan pohon itu menempel ke label WARUNG BU WATI. → Geser pohon di `BP_PETA.benda`, lalu taruh Bu Wati di depan warung.
6. [SARAN] Contoh a — ekor kotak ucapan jatuh di ruang kosong antara siswi dan Dimas, jadi pembicaranya kurang jelas. Contoh b lebih baik, tapi ekornya juga belum sampai. → Geser ekor ke atas kepala Dimas.
7. [SARAN] Contoh a — Dimas sudah panik di wajah, sehingga beda ucapan vs pikiran berkurang. → Mulai dari "sok tenang" (versi baru), lalu ganti panik setelah kelas bereaksi.
8. [SARAN] Ibu Dimas — tidak punya wajah besar dan tidak ada ekspresi haru/lembut, padahal momen 6 ("Ibu kangen ngobrol") adalah momen hangat. → Tambah ekspresi haru untuk Ibu & Dimas, plus wajah besar Ibu.
9. [SARAN] Pak Guru — sprite berponi tebal, wajah besar berambut pendek klimis. → Samakan.
10. [SARAN] Salsa — tetes keringat biru menempel di jepit cyan sehingga menyatu, dan hati di tote bag terbaca seperti gumpalan. → Pindahkan keringat ke sisi lain, rapikan bentuk hati.
11. [SARAN] Balon "bocor" — retakan menyentuh huruf A terakhir RAHASIA. Stiker "ketahuan" kecil dan terpenggal KETA/HUAN. → Beri jarak retakan; stiker satu baris, miring, seukuran stiker lain.
12. [SARAN] Andi — wajah besar (aset lama) berkulit lebih terang dan tanpa syal oranye dibanding sprite. → Samakan warna kulit dan tambah syal khusus di varian `bp_andi_face_*`; aset lama jangan diubah.
13. [SARAN] Judul lembar — huruf B Pixelify Sans terbaca G ("Gaca Pikiran", "Gu Wati"). → Pakai Press Start 2P untuk nama tokoh dan judul lembar.

Lolos:
- Kelengkapan: 6 tokoh konsep + Pak Guru, Ibu, siswa/siswi; diam/jalan/lari/duduk, 4 ekspresi, versi peta, perbandingan tinggi. Balon 3 ukuran teks + 6 ikon + gemetar/bocor/kosong/kresek. Peta dengan semua tempat, 5 latar, prop, 8 stiker.
- Andi memakai sprite tetap `andi` (`makeTokohHD('andi')`); tokoh lain satu sprite untuk peta dan adegan dekat, grid 29x40 setara `sprites-hd.js`.
- Contoh a & b terbaca di 390 px. Awan pikiran ungu-putih jelas beda dari kotak ucapan krem. Ekspresi panik, senang, dan semua wajah Oyen kuat.
- Etika: tanpa merek/logo/meme, tanpa telunjuk ke atas, tanpa isi merendahkan. Tidak ada sprite kosong.
- `src/engine.js`: video lama aman. Mesin sebelum vs sesudah d16eb96 pada bab-1 `tanpa-nyamuk`, `indonesia-2045`, `tanpa-gunung-api`: ±1.745 tekstur per cerita, 0 berbeda, 0 kunci bp_ termuat, 0 error halaman. Awalan bp_ tidak dipakai file lama. Uji `pikiran: true` di mesin asli: 578 tekstur bp_ termuat, 0 kosong, 0 error.
- 404 di `indonesia-2045`: `audio/indonesia-2045/manifest.json` belum ada karena video itu belum punya suara. Sudah terjadi di commit sebelumnya (d16eb96~1), bukan akibat perubahan ini.

Dicek: potongan penuh kedua lembar + perbesaran 1,7–3x, simulasi lebar HP 390 px, playwright bab-1 tiga cerita pada d16eb96~1 vs d16eb96, banding isi tekstur. Yang belum dicek: video lama selain tiga itu, dan putaran penuh sampai akhir.

## Cek ulang lembar aset (commit 59b3e76) — 2026-12-21 — PERBAIKI
Temuan WAJIB lama: kelimanya selesai.
- 1 ✔ "Sok tenang" (cengir + keringat) dan "curiga" (satu mata sipit, mulut turun, tangan bersedekap) langsung beda di 390 px.
- 2 ✔ Helm foil: mata melotot, mulut terbuka, tangan di pipi, keringat, balon kosong. Rasa takut terbaca di 390 px.
- 3 ✔ Rok Salsa & Bu Wati panjang sampai sepatu saat lari. 4 ✔ Jambul Dimas sama di badan, peta, dan wajah besar. 5 ✔ Bu Wati utuh di samping warung.
- SARAN 6–13 ✔ dikerjakan semua: ekor ucapan, wajah Dimas di adegan a, haru + wajah Ibu, rambut Pak Guru, keringat/hati Salsa, retakan & stiker, Andi, font. Sisa kecil di butir 3–5.

Cacat baru:
1. [WAJIB] Bu Wati "curiga" (`src/sprites-pikiran.js`, `bpTangan` pose 'lipat' lalu motif bunga di `bpBadan`) — bunga daster digambar di atas kulit lengan, jadi lengan bersedekap terbaca seperti perut terbuka. Muncul di contoh adegan b dan tidak pantas untuk tokoh berkerudung. → Jangan gambar bunga di area lengan; pakai lengan daster panjang sampai pergelangan, hanya telapak yang berwarna kulit.
2. [WAJIB] Pak RT "panik", "curiga", dan helm foil panik — tangan pemegang map biru tetap digambar, jadi tangannya tiga (dua di pipi/bersedekap + satu di map). Muncul di contoh adegan c. → Hilangkan map dan tangannya pada kedua pose itu, atau kepit map di bawah lengan tanpa tangan tambahan.
3. [SARAN] Mata "sok tenang" & "curiga" di badan utuh — garis tepi hitam menyatu dengan pupil, jadi terlihat seperti mata lebam/kacamata hitam di 390 px (paling terasa di siswi & Bu Wati). → Tipiskan tepi atau perlebar putih mata.
4. [SARAN] Helm foil ber-ekspresi — sisa tetes keringat wajah terpotong di tepi helm (titik biru kecil di atas tetes utama). → Hapus keringat `bpMuka` pada varian foil.
5. [SARAN] Wajah besar Ibu — kilau rambut melayang di atas garis kepala, dan pipi/mata kanan menimpa rambut. → Turunkan kilau ke dalam rambut, potong mata/pipi di batas wajah.

Font: Press Start 2P (judul) + VT323 (keterangan) terbaca jelas pada ukuran penuh, huruf B tidak lagi mirip G. Bila seluruh lembar dilihat di HP, keterangan perlu diperbesar; tidak masalah karena bukan bagian video.
Mesin: `src/engine.js` tidak berubah sejak cek sebelumnya. Banding ulang bab-1 tiga cerita vs mesin lama: 0 tekstur berbeda, 0 error. Uji `pikiran: true`: 628 tekstur bp_, 0 kosong, 0 error.
Dicek: potongan penuh kedua lembar, perbesaran 1,8–3,7x, adegan a–c di 390 px, playwright tiga cerita. Belum dicek: pose dan ekspresi yang tidak tampil di lembar.
