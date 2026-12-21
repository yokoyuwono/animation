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
