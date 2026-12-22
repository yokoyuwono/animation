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

## Gerbang A (naskah draf 1, commit ac4f761) — 2026-12-22 — PERBAIKI
**Skor hook: 7/10.** Kejadian memalukan, untung lalu ancaman, dan pertanyaan terbuka sudah ada. Yang kurang: di 3 detik pertama hanya terlihat Dimas menyapa. Balon pikiran, yaitu premisnya, baru muncul di ±6,2 dtk, dan total 21 dtk (standar 10–15).

1. [WAJIB] Bab 1 — hook kepanjangan dan premis terlambat. Pangkas kalimat 1 dan 2, dan balon harus terlihat sebelum 3 dtk. Usul (±17 dtk, tetap kalimat utuh, kelonggaran untuk Leo):
   - (1) Mulut Dimas bilang "biasa aja", tapi balon di kepalanya menulis "jantung tolong diam", dan satu kelas membacanya.
   - (2) Hari itu semua bohong tamat, tapi seminggu kemudian satu kampung memakai helm foil.
   - (3) Andaikan semua orang bisa baca pikiran, bohong atau sayang yang lebih dulu ketahuan? Ayo kita lihat!
   "Karena takut pada isi kepalanya sendiri" cukup ditunjukkan lewat gambar.
2. [WAJIB] Bab 10 pembuka short, baris 1–2 — lubang logika. Ibu tidak pernah memakai helm dan balon sudah ada sejak HARI 1, jadi mengapa Dimas "baru malam ini" (HARI 14) membacanya? → Beri alasan di ucapan, mis. selama dua minggu Dimas selalu menjawab sambil lewat dan tidak pernah menoleh. Ini juga menguatkan pesannya.
3. [WAJIB] Bab 4–6 — ketegangan utama bocor. Dimas dan Salsa sekelas di HARI 1 siang dan sekelompok di HARI 2, semua balon terbaca, dan teman sekelas sudah melihat balon Salsa. Tetapi sampai Bab 11 Dimas tetap tidak tahu. → Beri satu lelucon penutup lubang, mis. di Bab 5 setiap kali Dimas menoleh, balon Salsa buru-buru berubah jadi 2 x 2 = 4, sedangkan teman-temannya terlalu menikmati tontonan untuk memberi tahu.
4. [WAJIB] Short Bab 11 — punchline "penghapusnya kok empat" bergantung pada Bab 2 yang bukan short, dan "balon yang dulu terlewat" bergantung pada Bab 3. Pembuka short juga belum menyebut bahwa pikiran bisa dibaca. → Tanam balon dan penghapus di pembuka short (mis. Dimas tiga bulan meminjam penghapus padahal punya empat).
5. [SARAN] Bab 12 baris 3 — jawabannya bertabrakan dengan Bab 3, karena rasa suka Dimas bocor di hari pertama, bersamaan dengan bohongnya. → Geser jawabannya: bohong ketahuan dalam sehari, tetapi sayang baru sampai setelah diucapkan.
6. [SARAN] Bab yang datar: Bab 9 (baris 2 abstrak, lucunya baru di baris 4), Bab 5 baris 3–4 (kartu riset lalu rangkuman tanpa punchline), Bab 6 baris 4 (rangkuman). Bab terkuat: 3, 4, 7, 10. → Bab 9 baris 2: ganti dengan satu contoh salah paham yang konkret.
7. [SARAN] Pesan "ucapkan saja" dinyatakan tiga kali (Bab 10 baris 5, penutup short Bab 11, Bab 12 baris 4). → Di Bab 10 cukup lewat adegan supaya Bab 12 tetap terasa baru.
8. [SARAN] Pola kalimat mirip: "…, tapi" di 20 dari 84 kalimat, "karena" 16, "cuma" 15. Enam dari 9 penutup short dibuka "Kalau", dan 4 menutup dengan "tulis di komentar/pilihanmu". → Variasikan beberapa, terutama penutup short.
9. [SARAN] Pertanyaan ditulis dengan koma ("…siapa orang pertama yang bakal kamu hindari, tulis di komentar", juga Bab 6, 7, 8, 9, 12), sehingga Leo kemungkinan membacanya datar dan kalimatnya terasa menyambung paksa. → Pakai "?" lalu ajakan pendek.
10. [SARAN] Bab 7 baris 4 — butuh wajah Bu Wati terluka/netral, padahal asetnya hanya tenang, panik, curiga, senang, dan pose diamnya tersenyum. → Tampilkan dari kejauhan sambil pergi, atau minta satu ekspresi `haru` (aset baru, perlu persetujuan pemilik) dan catat di tabel aset.
11. [SARAN] Lelucon "biasa aja kok → jantung tolong diam" diulang persis di Bab 1 dan Bab 3 baris 2. → Pada kali kedua, beri isi balon tambahan yang baru.

Lolos:
- Panjang kalimat (hitung skrip): 84 kalimat, 107–158 huruf, tidak ada di atas 200 atau potongan pendek beruntun. Umumnya nyaman satu napas (±6–9 dtk). Yang paling berbelit: Bab 12 baris 5, Bab 6 penutup short.
- Cue: semua kata pemicu ada di ucapan dan berurutan, 3–4 per kalimat, jeda terpanjang ≤ 4,2 dtk.
- Cerita menanjak: lucu → untung → canggung → kacau → sepi → hangat → jujur. Oyen terbayar (ikan → ikan goreng), Salsa terbayar di Bab 11.
- Kedekatan usia 13–24 kuat: naksir, menyontek, kerja kelompok, utang jajan, "sudah makan belum". Slang wajar.
- Ucapan narator, balon, dan kotak dibedakan jelas; hanya baris narator yang diucapkan. Catatan ucap RT ada. Durasi long ±8 mnt cocok dengan plan.
- Etika: tanpa merek/meme, tanpa ejekan fisik/agama/suku/gender, romansa SMA sopan, menyontek berakhir rugi, angka cerita berlabel ilustrasi.
- Aset lain yang disebut tersedia; tiga aset baru opsional punya pengganti.

Fakta — **tautan sumber TIDAK bisa dibuka** (PubMed, MIT, Harvard, Yale, Essex diblokir jaringan sesi). Hanya dicocokkan dengan ringkasan hasil pencarian atas abstraknya:
- F1 cocok: 77 mahasiswa, 2 bohong per hari, pengakuan sendiri (DePaulo dkk. 1996). Catatan: dua ulangan kecil menemukan lebih rendah (0,59 dan 0,90 per hari). Kalimat naskah aman karena menyebut "77 mahasiswa mengaku".
- F2 cocok: diminta tidak memikirkan beruang putih, tetap terpikir rata-rata lebih dari sekali per menit (Wegner dkk. 1987; APA Monitor 2011).
- F3 cocok: orang meremehkan seberapa besar lawan bicara menyukai mereka (Boothby dkk. 2018). Kata "biasanya" tepat.
- Sebelum suara dibuat, seseorang dengan akses internet biasa tetap perlu membuka ketiga tautan sekali.

Dicek: skrip hitung huruf, posisi cue, dan pola kata atas 84 kalimat; baca penuh naskah, plan, riset; pencocokan kunci aset dengan `src/sprites-pikiran.js`; 6 percobaan buka tautan (gagal), 3 pencarian web.
