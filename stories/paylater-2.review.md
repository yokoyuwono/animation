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

## Gerbang A (naskah draf 1, commit a64792a) — 2026-12-23 — PERBAIKI
**Skor hook Bab 1: 8,5/10** (Sekolah Libur: 8). Kunci rumah dan HP retak MASIH DICICIL terbaca tanpa suara di bingkai pertama, dan "uangnya sama banyak" adalah pertanyaan yang benar-benar dijawab di Bab 11. Kurangnya: ±19 dtk (standar ±10–15) dan kalimat pertama masih keadaan, belum kejadian (SARAN 1).

| Bab | Nilai | Pembuka short | Catatan |
|---|---|---|---|
| 2 Sisa sejuta | 7 | - | **Terlemah**: perkenalan berderet, konflik baru di baris terakhir (SARAN 2) |
| 3 Cuma | 9 | 8,5 | 12x didorong keluar layar: lelucon sekaligus penjelasan |
| 4 Harus mendongak | 8,5 | 8 | Cicilan lawan sisa gaji terlihat, tidak diceramahkan |
| 5 Ayam tidak berkedip | 9 | 9 | Lihat WAJIB 2 |
| 6 Limit Kakak kami naikkan | 8,5 | 7,5 | "Namanya tagihan" mudah ditebak (SARAN 3) |
| 7 Pinjam tanah | 9,5 | 9 | Terkuat: "Mau pinjam ayam?" |
| 8 Maaf, Kak | 8,5 | 8 | Berhenti mendadaknya bagus |
| 9 Amplop Ibu | 9 | 8,5 | Paling hangat; lihat WAJIB 2 |
| 10 Ditabung di mana | 8 | 8 | Lihat WAJIB 3 |
| 11 Struk lima tahun | 8,5 | 7,5 | Pembuka terlalu menjelaskan (SARAN 3) |
| 12 Bayar nanti | 9 | - | 5 : 5 lalu Reza mencetak poin penentu |

**WAJIB**
1. [WAJIB] Short Bab 4, 6, 8, 9, 11 — "tombol itu" dipakai tanpa pernah dikenalkan, karena perkenalannya ada di jembatan atau bab lain. Di Bab 11, Andi juga muncul tanpa penjelasan. Ganti satu baris per bab (berlaku juga untuk long):
   - Bab 4 baris 1 → **"Waktu Reza melirik sepatu, si tombol bayar nanti berbisik, "cuma dua ratus dua puluh ribu." Sepatunya memang ringan sekali."**
   - Bab 6 baris 1 → **"Tiap bulan bayarannya kurang dua ratus ribu, yang kurang jadi telat, yang telat jadi denda. Tombol bayar nantinya tetap sopan, tapi sudah tidak muat di kamar."**
   - Bab 8 baris 4 → **"Reza membuka aplikasinya satu per satu, dan tombol bayar nanti yang biasanya bilang "bisa, Kak" hari ini belajar kata baru. "Maaf, Kak.""**
   - Bab 9 baris 5 → **"Sampai di kamar, tombol bayar nanti sudah menunggu dengan ramah. "Kak, ada promo." Reza menjawab dengan kata yang dia pelajari dari tombol itu. "Nanti.""**
   - Bab 11 baris 4 → **"Lalu Andi, teman mereka, mengeluarkan struk paling pendek, sebab dia pernah memencet tombol bayar nanti juga, sekali, waktu bannya pecah. Lunas pas gajian."**
2. [WAJIB] Short Bab 5 dan 9 — leluconnya kehilangan persiapan karena jembatannya dibuang.
   - Bab 5: penonton short tidak tahu foto Reza lebih bening, jadi "malam itu", "fotonya tetap kalah", dan iri Arif tidak punya sebab. Baris 1 → **"Ha pe Arif sudah tua, jadi di foto konsernya penyanyinya mirip jemuran, sedangkan di foto Reza, keringat penyanyinya saja kelihatan."** LAYAR: «mirip jemuran» foto Arif, «foto Reza» foto bening di sebelahnya, label REZA.
   - Bab 9: "ketujuh alasan itu" tidak pernah disebut di short. Pembuka short → **"Reza menyiapkan tujuh alasan untuk satu utang yang bunganya nol dan tidak ada jatuh temponya. Soalnya, pemberinya Ibu."** LAYAR: «tujuh alasan» TEKS ALASAN 1 … 7 melayang, «bunganya nol» BUNGA 0%, TANPA JATUH TEMPO, «Ibu» pintu teras.
3. [WAJIB] Bab 10 baris 4 — salah satu alasan penolakan adalah "cicilan Reza masih berjalan", padahal menurut H3 sisa utangnya saat itu ±400 ribu, dan sebulan kemudian Bab 12 menampilkan CICILAN TERAKHIR 400 RIBU. Penonton akan merasa Reza ditolak karena 400 ribu. Ini juga di bawah batas Rp1 juta yang tertulis di kartunya sendiri. → **"Catatan kredit memang bukan satu-satunya penilaian bank, tapi riwayat telat Reza panjang, dan uang mukanya belum ada. Stempelnya turun."** LAYAR: «riwayat telat» chip RIWAYAT TELAT: PANJANG, «uang mukanya» chip UANG MUKA: 0. Sesuaikan batas klaim F5 di riset. TEKS "SISA CICILAN 15 JUTA → turun" di jembatan berakhir di 400 RIBU.

**SARAN**, urut dari yang paling berpengaruh
1. [SARAN, utama] Bab 1, kejadian dulu dan ±4 dtk lebih pendek → baris 1 **"Lima tahun kerja, Arif pulang membawa kunci rumah. Reza pulang membawa ha pe retak."** Baris 2 **"Itu pun cicilannya belum lunas."** Baris 3 **"Padahal gaji mereka sama persis, uang yang lewat sama banyak. Andaikan waktu diputar balik, siapa yang mengambil uang Reza? Ayo kita lihat!"** LAYAR bingkai pertama tetap.
2. [SARAN, utama] Bab 2, jembatan dan baris 1 mengulang "gaji sama" dari hook. Gabung jadi satu → **"Lima tahun sebelumnya, di Gang Tanggal Tua, gaji mereka lima juta, kos dan makan habis empat juta, jadi sisanya sama-sama satu juta."** Label nama dan umur cukup di layar. Hemat ±6 dtk.
3. [SARAN] Dua pembuka short di bawah 8. Bab 6 → **"Ha pe ini bergetar terus sampai bisa berjalan sendiri. Pemiliknya malah bersembunyi di balik selimut."** Bab 11 → **"Pelaku yang menghabiskan uang Reza ternyata meninggalkan bukti sepanjang lantai kamar. Struk."**
4. [SARAN, dari versi lama] Peringatan pinjaman ilegal dan "cek legalitas di OJK" hilang, padahal ini satu-satunya nasihat keamanan yang tidak punya pengganti. Cukup di layar Bab 7 baris 3: kartu kecil **CEK DULU: TERDAFTAR DI OJK?**
5. [SARAN, dari versi lama] "Dana darurat" juga hilang. Bab 8 baris 3, TEKS **DANA DARURAT** di samping TABUNGAN 34 → 31 JUTA. Empat aturan lama tidak perlu kembali sebagai daftar; di struk Andi (Bab 11) cukup tiga centang: **BUTUH, MUAT, LUNAS PAS GAJIAN**.
6. [SARAN] Bab 11 baris 2 — barang yang pernah terlihat hanya 9,7 juta, jadi 39 juta terasa muncul tiba-tiba. Tampilkan rinciannya di struk: BARANG AWAL 9,7 · BELANJA LAGI 26,3 · JAJAN 2,7 (label ilustrasi), dan tambah kardus baru di kamar Reza pada Bab 6–7.
7. [SARAN] Kata "cuma" dipakai narator di luar temanya (Bab 5 baris 2; Bab 8 pembuka dan baris 5; Bab 9 baris 3), sehingga bayaran di Bab 12 sedikit tumpul. Ganti dengan "hanya" atau "tinggal".
8. [SARAN] Bab 5 baris 5 — skor untuk BAYAR NANTI muncul bersama TEKS LUNAS, jadi alasannya terbalik. Pindahkan skor ke «fotonya tetap kalah».
9. [SARAN] Short Bab 10 — "Di ayam, Bu." butuh gambar: gelembung celengan ayam di atas kepala Arif. Baris 3 → "semua tanggal **bayar** yang pernah dia lewatkan". Short Bab 8 — label REZA dan ARIF belum ada di pembuka.
10. [SARAN] Bab 3, 6, 9, 10, 11 — di short, sekitar separuh baris berakhir potongan ≤4 kata. Masih di bawah batas pola seragam; jangan ditambah.
11. [SARAN, kecil] Titik visual berjarak 4,2–5,3 dtk: Bab 7 baris 5 «terpikir», Bab 8 baris 1 «dipinjam», Bab 10 baris 4 «masih berjalan», Bab 11 baris 1 «Reza menghitung» dan baris 4 «sekali», Bab 12 jembatan «Reza», penutup Bab 5 «ayam». Tambah satu gerak di tengah. "wifi" di Bab 12: tulis "wai fai" untuk TTS. Riset H2 menulis sepatu di Bulan 3, naskah di Bulan 4; samakan.

**Hitungan cerita (dihitung ulang)**
| Bagian | Hasil |
|---|---|
| H1 60 × 1 juta = 60 juta | Benar |
| H2 cicilan 400 + 220 + 280 + 300 = 1,2 juta; total 11,4 juta; 24% gaji; kurang 200 ribu | Benar |
| H3 utang bulan 12/24/36/48/60 = 7,9 / 10,8 / 15,4 / 9,6 / 0,4 juta | Benar, dengan utang awal ±6,9 juta di Bulan 6 (belum ditulis di riset, tambahkan) |
| H3 struk 9,7 + 26,3 + 2,7 = 38,7 juta; sisanya 21,3 juta | Benar |
| H4 55 juta; 37 + 10 → sisa 8 juta; cicilan 148 juta, 5%, 20 tahun = 976.734 | Benar |
| H5 3 juta × 0,3% × 90 = 810 ribu | Benar |
| H6 urutan skor sampai 6 : 5 | Benar dan runtut |
| Durasi 8.421 huruf → ±9,3 menit | Benar |

Twist 60 juta adil: keduanya mendapat sisa gaji yang sama, uang Ibu dihitung terpisah, dan poin terakhir datang dari perubahan Reza.

**Kalimat yang bergantung pada sumber** (saya hanya melihat cuplikan pencarian, bukan halaman aslinya)
| Fakta | Kalimat | Kecocokan dengan batas klaim |
|---|---|---|
| F1 | Bab 5 baris 2 "di bank saja … rekening" | Cocok; cuplikan lain juga menyebut 35,5 juta dan "rekening bukan pengguna" |
| F3 | Bab 7 baris 3 "yang resmi pun boleh … sampai", "bisa" | Cocok; tidak terlihat perubahan untuk 2026, tetapi pasal terbaru belum terbaca. Paling perlu dibuka |
| F4 | Bab 4 baris 4 "batas yang sering disebut aman" | Cocok |
| F5 | Bab 10 baris 4 "bukan satu-satunya penilaian" | Cocok; alasan penolakannya perlu diganti (WAJIB 3). Media berbeda soal batas Rp1 juta: sisa utang atau plafon awal gabungan. Kartu jangan merinci lebih jauh |
| F6 | Bab 10 penutup short "gratis lewat layanan o je ka" | Cocok; tidak saya cari ulang |

**Aset yang belum ada atau perlu disiasati**
- Amplop polos untuk uang Ibu: `pl_amplop_gaji` bertulisan GAJI, jangan dipakai di Bab 9.
- Tombol tidur berselimut dan gundukan selimut (Bab 6), Tombol menoleh ke arah lain (Bab 8). Pengganti murah: Tombol `ramah` + selimut di depannya; Tombol dibalik lalu mundur dari bingkai.
- Bendahara membelakangi Arif (Bab 5): pakai versi dibalik `curiga`.
- Layar HP besar berisi foto konser dan daftar kontak (Bab 5, 8), nota bengkel 3 JUTA (Bab 8), kartu sisa gaji (Bab 4, 12).
- Pose dan wajah lain yang disebut naskah tersedia, termasuk wajah tenang Reza (`face_biasa`), Ibu, dan Bu Kos duduk.

**Etika dan merek:** aman. Reza murah hati, lucu, dan berubah atas kemauannya sendiri; penolakan bank berakhir "belum". Tidak ada merek asli, penagih, atau kekerasan. Pinjaman online disebut dengan batas yang benar.

**Dibanding versi lama:** lebih kuat di semua bagian. Bagian 2 yang berupa ceramah sudah melebur ke adegan, dan angka yang keliru sudah dibuang. Yang layak dibawa kembali hanya SARAN 4 dan 5.

Lolos: 90 baris naskah = narasi; semua kata pemicu ada dan urut; baris terpanjang 148 huruf; semua balon ≤8 kata; jembatan, pembuka, dan penutup lengkap; benang tanam–bayar semuanya terbayar; nama Reza dan Arif tidak dipakai cerita lain.
Dicek: naskah, narasi, skema, riset, konsep, naskah `paylater.js` lama, kode sprite, skrip hitung ulang, 3 pencarian fakta (F1, F3, F5).
Belum dicek: halaman asli OJK/Bisnis.com; bunyi Gemini Charon; F4, F6–F9 tidak dicari ulang.

## Gerbang A cek ulang (naskah draf 2, commit 3627a51) — 2026-12-23 — LULUS
**Skor hook Bab 1: 9/10** (draf 1: 8,5). Kejadian ada di kalimat pertama, ±15 dtk, dan pertanyaannya tetap terbuka sampai Bab 11.

**WAJIB lama**
- 1 ✔ Tombol bayar nanti disebut lengkap di short 4, 6, 8, 9, 11; Andi dikenalkan sebagai "teman mereka" di 11-4s.
- 2 ✔ Short 5 kini memperlihatkan foto Reza lebih dulu, dan pembuka short 9 menyebut tujuh alasannya.
- 3 ✔ Penolakan bank bersandar pada riwayat telat dan uang muka. Sisa 400 ribu tidak lagi jadi alasan, dan kartu tidak merinci batas Rp1 juta.

**Dua versi satu baris** ✔ p9-5/p9-5s dan p11-4/p11-4s: isi dan urutan sama, semua kata pemicu LAYAR ada di kedua versi, aturan pemakaiannya jelas.

**Short berdiri sendiri** ✔ kesembilannya. Nilai pembuka yang berubah: Bab 5 **9**, Bab 6 **9** (sebelumnya 7,5), Bab 9 **8,5**, Bab 10 **8,5**, Bab 11 **8,5** (sebelumnya 7,5).

**Saran yang tidak diambil utuh:** saya setuju dengan keempatnya. Pembuka short 6 milik Rina lebih baik dari usul saya: tidak membocorkan baris 2–3, dan "pacar" terbayar lagi di penutupnya. Menghapus "sama banyak" dari hook membuat "Enam puluh juta juga" benar-benar kejutan.

**Bab 2** naik ke 8: ±36 dtk, tidak lagi mengulang hook. Kini tidak ada bab di bawah 8.

**Angka** ✔ Struk 9,7 + 26,3 + 2,7 = 38,7 juta, sisanya 21,3 juta, jumlah 60 juta. Utang awal Bulan 6 dihitung ulang dari tabel cicilan (sepatu mulai Bulan 4) = ±6,9 juta, dan jajan tunai ±2,7 juta. Durasi 8.221 huruf → ±9,1 menit.

0 WAJIB. SARAN kecil, boleh diterapkan langsung:
1. [SARAN] Bab 9 baris 5 dan 5s — "yang dia pelajari darinya" terdengar kaku, dan "darinya" kabur bila hanya didengar, padahal ini puncak bab. → **"… "Kak, ada promo." Reza menjawab dengan kata andalan tombol itu sendiri. "Nanti.""**
2. [SARAN] Bab 10 baris 2 — "melihat tabungan Arif lima puluh lima juta dan catatannya bersih" kurang mengalir. → **"Tabungan Arif lima puluh lima juta dan catatannya bersih, jadi petugas hanya bertanya awalnya ditabung di mana. "Di ayam, Bu.""** Pemicu LAYAR tetap berlaku.
3. [SARAN] Short Bab 9 tidak menyebut kenapa Reza butuh tiga juta. Cukup di layar, pembuka short «Reza»: TEKS **MOTOR RUSAK: 3 JUTA**.
4. [SARAN, untuk Vino] Titik visual masih berjarak ±4,3 dtk di pembuka short 6 «pacar» dan Bab 11 baris 1 «Reza menghitung». Tambah satu gerak kecil di tengah.

Masih terbuka: F1, F4, F5, F6 perlu dibuka sekali di halaman aslinya sebelum video diunggah (F3 dilaporkan cocok oleh Sutradara; saya tidak membuka PDF-nya).
Dicek: diff draf 1 → draf 2 (naskah, skema, riset), semua baris ucapan dibaca ulang, narasi = naskah, pemicu ada dan urut, balon ≤8 kata, baris terpanjang 159 huruf, hitungan ulang.
Belum dicek: bunyi Gemini Charon, terutama "Nanti.", "Cuma.", dan "wai fai".

## Gerbang B — Bab 1, 9:16 draf tanpa suara (commit d2806fc) — 2026-12-23 — PERBAIKI
**Nilai 9/10. Skor hook 9/10** (Sekolah Libur: 8). Hanya satu perbaikan kecil yang wajib.

**Hook 0–3 detik tanpa suara:** lolos. Bingkai pertama sudah memperlihatkan kunci rumah lawan HP retak, chip KUNCI RUMAH lawan MASIH DICICIL, dan wajah senang lawan malu. Detik 2,3 kunci raksasa muncul. Tidak ada layar kosong atau awan.

**Gerak hidup:** setara atau lebih ramai dari Bab 1 Sekolah Libur. Perubahan gambar rata-rata 13,6 lawan 11,8, dan tidak ada jeda diam. `pace.js`: 61 perubahan, jeda terlama 1,0 dtk. Terbaik: stempel menghantam wajah, dua orang kembali muda, dompet kosong setelah tiga koin terbang.

1. [WAJIB] Detik ±1,0–2,9 — chip MASIH DICICIL keluar dari tepi kanan layar: bingkai kanannya hilang begitu kamera mendekat, tepat di bagian hook. Tulisannya masih utuh. → Di `props` Bab 1: chipB `x: v(115, 112)`, `scale: v(1, 0.92)`; chipA `scale: v(1, 0.95)`. **Sudah diuji di salinan:** kedua chip utuh dengan jarak dari tepi sepanjang adegan, termasuk saat kamera pindah ke Reza.
2. [SARAN] Detik 11,5–13 — mulut Tombol tertutup pagar dan matanya menempel di ujung pagar, jadi pelakunya kurang terbaca sebagai tokoh. Naikkan Tombol 2–3 sel (`y: 81.5` → ±79) supaya kedua matanya bebas. Belum diuji.
3. [SARAN] Detik 3–5,5 — konfeti kemenangan Arif masih jatuh di atas Reza dan HP retak, sehingga momen sedihnya kurang tegas. Kurangi jumlahnya di «kunci rumah» atau hilangkan di «Reza».
4. [SARAN, kecil] Detik ±9,3 — amplop GAJI masih terbang di balik judul PAYLATER VS MENABUNG selama ±0,3 dtk. Mulai judul 150 ms lebih lambat.
5. [SARAN, kecil] Detik 11,5–13,3 — potongan papan TERJUAL muncul sebagai coretan merah di tepi kanan 9:16. Geser kamera sedikit ke kiri atau sembunyikan papannya di adegan ini.

**Kecocokan LAYAR:** semua kata pemicu ada dan urut. Perpindahan ke peta memakai sapuan, bukan awan seperti di naskah; ini lebih cepat dan boleh dipertahankan.
**Tubuh:** semua pose di video menyambung, termasuk saat dipipihkan untuk waktu mundur.
**Area aman 9:16:** jam, judul, chip, dan kata kunci di dalam bingkai kecuali temuan 1. Kata kunci setinggi Sekolah Libur (±83%).
**16:9 (bingkai diam):** rapi, tidak ada label terpotong. Chip sedikit tertutup kotak [draf], yang hilang setelah suara ada.

**Dua pose di `aset_paylater-2_tambahan.png` (dilihat 4x ke atas): lolos**
- Tidur di lantai: kepala, leher, bahu, pinggang, dan kaki menyambung; bantal guling dan lutut tertekuk terbaca jelas.
- Amplop Ibu: kedua tangan memegang amplop polos bersegel hati, tanpa tulisan GAJI, tubuh utuh.

**Video lama:** aman. `src/engine.js` berubah, jadi 18 cerita dibuka dengan kode sebelum dan sesudah: tanpa galat, tanpa perbedaan gambar pada tekstur bernama.

Dicek: MP4 2–6 bingkai per detik, putaran langsung 16:9 (tanpa galat), `pace.js`, diff mesin, uji perbaikan chip, 18 cerita lama.
Belum dicek: ketepatan kata terhadap suara (rekaman belum ada), gerak 16:9 penuh, isi lembar tambahan selain dua pose di atas, video lama ditonton utuh.

## Gerbang A — alur (naskah draf 3, commit 64ba10b) — 2026-12-23 — PERBAIKI
**Nilai alur 8,5/10.** Versi long sekarang terasa seperti satu cerita: benda terakhir di satu bab membuka bab berikutnya (ide → sekop, batuk → mogok, ha pe berbunyi → tiap jam). Tersisa tiga titik yang membuat pendengar berhenti sejenak. Setelah ketiganya diganti: 9,5.

**WAJIB** (semuanya kalimat, tidak mengubah angka atau urutan)
1. [WAJIB] Bab 5 jembatan (sambungan 4 → 5) — "Cahayanya" tidak punya pemilik. Kalimat sebelumnya hanya bicara tinggi badan, dan cahaya tombol belum pernah disebut. → **"Cahaya tombol itu tembus ke kamar sebelah, jadi Arif tidak bisa tidur. Apalagi Reza baru mengirim foto konser mereka."** Pemicu LAYAR «Cahayanya» → «Cahaya tombol».
2. [WAJIB] Sambungan 9 → 10 — sebab-akibatnya dipaksakan. Kata "nanti" tidak pernah diuji di bank (yang diuji catatan telat dan uang muka), dan "Karena telanjur bilang nanti, Reza harus berhenti" membuat perubahan Reza terdengar terpaksa, padahal ini keputusannya sendiri.
   - Bab 9 pancingan → **"Tombol itu mulai mengecil. Sayangnya, catatan telat Reza tidak ikut mengecil."** LAYAR: «mengecil» Tombol `kempis` menyusut satu langkah | «catatan telat» lembar kalender berlingkar merah tersisa di lantai kamar.
   - Bab 10 jembatan → **"Sejak malam itu Reza tidak pernah memencet lagi. Barang-barangnya dia jual untuk mengembalikan uang Ibu, dan sisa cicilannya dibayar pelan-pelan."** Pemicu LAYAR «berhenti memencet» → «tidak pernah memencet».
   Pancingan ini terbayar tepat di Bab 10 baris 3 (tanggal yang dia lewatkan).
3. [WAJIB] Bab 10 baris 1 — di versi long tidak pernah diucapkan bahwa mereka ke bank untuk rumah. "Cukup" untuk apa dan "uang mukanya" untuk apa jadi menggantung. → **"Di tahun kelima tabungan Arif cukup untuk uang muka rumah, jadi dia mengajak Reza ke bank. Mereka menunggu setegak murid yang dipanggil kepala sekolah."** Pemicu LAYAR tetap berlaku.

**SARAN**
1. [SARAN, utama] Empat jembatan (Bab 3, 4, 9, 10) dan Bab 12 baris 5 dibuka "Karena". WAJIB 2 menghapus satu. Ganti dua lagi:
   - Bab 3 → **"Besoknya Reza yang penasaran mendatangi rumah warga baru itu, sebuah konter ha pe. Katanya cuma mau lihat-lihat."**
   - Bab 4 → **"Tombol itu merasa sudah akrab, jadi ikut pulang ke kamar Reza, lalu minta tempat duduk sendiri."**
   Bab 9 dan 12 dipertahankan, sebab-akibatnya nyata.
2. [SARAN] Bab 11 jembatan, "Supaya kata belum itu tidak jadi selamanya" agak berputar. → **"Kata belum itu ikut pulang bersama mereka. Malamnya, di lantai kamar Reza, mereka memecahkan satu misteri. Ke mana perginya uang Reza?"** Sesuaikan pemicu LAYAR.
3. [SARAN] Bab 11 baris 4 dan 4s, "ikut mengeluarkan struk paling pendek" rancu. → long: **"Andi yang dari tadi menyimak ikut mengeluarkan struknya, yang paling pendek. Dia juga pernah memencet tombol itu sekali, waktu bannya pecah. Lunas pas gajian."** Short: **"Andi, teman mereka, ikut mengeluarkan struknya, yang paling pendek. Dia juga pernah memencet tombol bayar nanti sekali, waktu bannya pecah. Lunas pas gajian."**
4. [SARAN, untuk Vino] Jeda visual ±4,3 dtk di Bab 2 baris 3 «kemampuan» dan Bab 7 baris 3 «nol koma». Tambah satu gerak kecil.

**11 sambungan**
| Sambungan | Nilai | Catatan |
|---|---|---|
| 1 → 2 | 9 | "uang itu masih ada" langsung menyambung pertanyaannya |
| 2 → 3 | 9 | |
| 3 → 4 | 9 | |
| 4 → 5 | 7 | WAJIB 1 |
| 5 → 6 | 9,5 | |
| 6 → 7 | 10 | Terbaik: "Ide itu butuh sekop." → "Mau melunasi utang." |
| 7 → 8 | 9 | |
| 8 → 9 | 9,5 | |
| 9 → 10 | 6 | WAJIB 2 |
| 10 → 11 | 8 | SARAN 2 |
| 11 → 12 | 9 | |

**Pancingan:** Bab 6 (10), 5 (9), 11 (9), 7 (8,5) membuat ingin lanjut. Bab 9 (6) diganti di WAJIB 2.
**Kronologi:** runtut. Bulan 12 → "paginya" (Tahun 2) → motor batuk → mogok Tahun 3 → Ibu di hari yang sama → jual barang → bank Tahun 5 → struk malam itu → lunas sebulan kemudian. Cicilan ha pe yang "lahir lagi" di Bab 7 menjelaskan sisa cicilan di Bab 11–12.
**Lelucon dibanding draf 2:** tidak ada yang melemah. Lebih lucu: "bertemu kenalan lama, cicilan ha pe-nya sendiri", "Mau melunasi utang", "Batuk itu menular".
**Twist Bab 12:** tidak bocor. "Belum membaca struknya sendiri" memancing tanpa menyebut rumahnya dicicil.
**9 short:** tetap berdiri sendiri; jembatan dan pancingan tidak ikut. WAJIB 3 juga memperjelas short 10.
**Angka dan ejaan:** semua angka sama dengan draf 2. Ejaan lisan siap untuk Charon.

Dicek: versi long dibaca sekali jalan, Bagian B, jembatan dan pancingan di naskah, skrip pemicu/jeda/balon, angka dibanding draf 2, durasi perkiraan ±9,6 menit. Panjang dan pemicu kalimat pengganti dicek; pengganti belum dianimasikan.
Belum dicek: bunyi Charon, isi lengkap baris LAYAR yang berubah.

## Gerbang B — Bab 1–12, 9:16 bersuara (Bab 1–6 commit e25b275, Bab 7–9 1d14e26, Bab 10–12 fa0bfdc) — 2026-12-23 — PERBAIKI
**Nilai keseluruhan 8,4/10.** Ceritanya sudah terasa satu alur, lucu, dan tamat dengan utuh. Yang menahan nilai adalah kerapian: kartu menutup wajah di titik lucu, papan «Cuma» terbuka sebelum katanya, dan beberapa tokoh berdiri di tempat yang salah. Setelah 7 WAJIB beres: ±9,2.

Waktu "long" = detik di video long utuh (±8,6 menit). Tanda ✔ = usulan sudah kucoba di salinan terpisah.

**WAJIB**
1. [WAJIB] **Punchline «Cuma» bocor 0,45 dtk** — Bab 12 baris 8 (long 510,6). Papan CUMA terbuka dan stempel berbunyi di tengah hening, suaranya baru 511,0. Sebabnya jangkar waktu kata meleset. Tiga baris lain di tabel yang sama juga meleset (gambar telat 0,4–0,7 dtk, atau mendahului). Ganti di `WAKTU_KATA`:
   - ✔ `'p12-8': [[0,0],[43,2220],[45,2663],[99,4705],[100,5610],[105,5865]]`
   - ✔ `'p12-4': [[0,0],[31,1345],[32,1646],[64,2941],[65,3216],[81,3813],[82,4165],[131,5956]]` (kotak 977 RIBU sekarang jatuh saat narator sudah bicara genteng)
   - ✔ `'p12-7': [[0,0],[11,493],[12,654],[62,2232],[63,2905],[81,3556],[82,3939],[99,4571]]`
   - `'p5-5'`: ganti `[71,4421]` menjadi `[70,3961],[71,4800]` · `'p12-2'`: ganti `[22,1460]` menjadi `[20,798],[22,1006]` (belum dicoba)
2. [WAJIB] **Suara `kokok` (7 tempat) dan `dengung` (3 tempat) tidak pernah berbunyi**, termasuk reaksi Bendahara di detik penutup dan dengung sinetron Bab 8. Kedua nama tidak ada di daftar mesin. ✔ Tambah `sfxTambah: ['kokok', 'dengung']` di STORY.
3. [WAJIB] **Kartu atau kata kunci menutup wajah tepat di titik lucunya.** Pindahkan ke dinding/langit kosong di atas (±0,16–0,25) atau lantai bawah (±0,75), atau geser tokohnya:
   - Bab 4 baris 3 «menjumlahkannya» (long ±114, short 25,6–26,8): tumpukan +220/+280/+300 di wajah Reza
   - Bab 4 baris 4 «sisa gajinya» (short 33,4–35,3): SISA GAJI 1 JUTA menutup seluruh kepala Reza
   - Bab 5 baris 4 «tunai» (long ±167, short 40–40,9): TUNAI 2 JUTA di wajah Arif
   - Bab 6 baris 1 «dua ratus» (long 186,8–187,4): KURANG 200 RIBU di wajah Reza
   - Bab 6 baris 5 «sudah ada yang pakai» (long 217–218): kata kunci di kepala Reza yang tidur
   - Bab 7 baris 3 «delapan ratus» (long 248,4–249,3): label kecil +810 RIBU di wajah Reza
   - Bab 8 baris 3 (long 292–294): koin menempel ±2 dtk di wajah Arif, DANA DARURAT menutup mahkota Bendahara
   - Bab 8 baris 4 «Maaf, Kak» (long 304,3–305,8): stempel DITOLAK di wajah Reza. Turunkan ke badan, reaksinya justru lucunya
   - Bab 9 jembatan (long 316,4–317,8): ALASAN 5 di wajah Reza
   - Bab 9 baris 2 «tiga juta» (long 331–331,7): 3 JUTA di wajah Ibu
   - Bab 11 baris 2 «jajan» (long ±425,7): JAJAN 2,7 di wajah Arif
   - Bab 12 baris 4 «muat» (long 482,2–483,6): SISA GAJI 1 JUTA di wajah Reza dan setengah wajah Arif
4. [WAJIB] **Tokoh berdiri di tempat yang salah:**
   - Bab 2 baris 4 (long 40,2–41,6): Andi berjalan ke atas atap rumah nomor 7, matanya tertutup WARGA BARU → arahkan ke jalan (x ±134, y ±80)
   - Bab 5 jembatan «foto konser» (long 134,4–135): Andi kecil berdiri di bingkai HP, di luar fotonya
   - Bab 6 baris 5 «sewa sendiri» (long 215,8–216,9, short 38,7–39,9): kepala Arif yang tidur terpotong tepi kiri → kamera lebih kiri atau lebih lebar
   - Bab 8 jembatan (long 270–274): Reza dan Arif berdiri di pucuk pohon
   - Bab 9 jembatan (long 315,5–317,5): Andi berdiri di atap bank
   - Bab 10 baris 1 (long 371,6–372,9): Arif dan Reza menembus atap dan papan bank → turun lewat sisi kanan bank, masuk dari bawah
   - Bab 12 baris 6 (long 494,7–500): tiang lampu tepat di bawah Reza, dia terlihat seperti boneka di atas tongkat justru saat POIN PENENTU → geser Reza ±8 ke kanan atau sembunyikan lampunya
5. [WAJIB] **Pembuka short 11 gelap dan datar** (0–3 dtk). Kamar gelap, Reza tersenyum, tidak ada senter dan tidak ada wajah panik seperti di naskah. Skor hook 6,5. → Lingkaran cahaya menyapu lantai sejak detik 0 (pakai cahaya penutup short 7), wajah besar Reza `panik` di «uang Reza», ujung struk tersorot di «bukti».
6. [WAJIB] Bab 5 baris 2 «hanya dia yang belum diajak» (long ±146–150, short 17,6–23) — jendela kamar Arif ikut menyala koral, jadi gambarnya membantah kalimatnya. → Matikan cahaya di jendela Arif, satu-satunya yang gelap.
7. [WAJIB, kecil] Latar tanah kosong dan dasar lubang (Bab 7) habis di bawah: pita biru tua muncul sekejap tiap layar berguncang (long 236,8 · 239,9–240,3 · 241,2 · 244,8 · 248,6 · 254,6; short 7 ±10 kali). → Perpanjang tanahnya ±8 satuan ke bawah.

**SARAN utama**
1. [SARAN] Bab 10 baris 4 (long 395,2–396,9) — Petugas tertawa lebar saat menjatuhkan DITOLAK, terasa mengejek. Pakai wajah biasa atau prihatin; tawanya cocok untuk DISETUJUI.
2. [SARAN] Bab 9 baris 3 «tidak bertanya uangnya untuk apa» (long 334–336) — wajah besar Ibu tertawa terbuka, terlalu ramai untuk momen paling lembut. Senyum tertutup, mata lembut.
3. [SARAN] Bab 9 (long 319–328, 336–341) — sandal merah di lantai terbaca seperti benda di atas kepala Reza. Geser sandal atau Reza.
4. [SARAN] Bab 12 baris 8 (long 505–516) — wajah Reza terpotong separuh di tepi kanan sampai video habis. Geser Reza ke x ±114.
5. [SARAN] Bab 12 baris 8 «paling mahal» — papan CUMA 400 terbaca jelas ±2 dtk sebelum punchline. Tampilkan hanya angka 400-nya, atau kata CUMA tertutup, supaya nama ayamnya tetap kejutan.
6. [SARAN] Bab 12 baris 5 (long 489,7–492,2) — ada dua Tombol bertumpuk, yang belakang redup. Sembunyikan yang di latar. Jari Reza yang "maju pelan-pelan" juga tidak terlihat (sama dengan Bab 6).
7. [SARAN] Bab 10 baris 5 «dua tangan» (long 400–401,7) — berkasnya nyaris tidak kelihatan. Majukan map di atas meja ke arah Reza.
8. [SARAN] Bab 7 baris 5 «menariknya keluar» (long ±258) — Arif diam, Reza melompat sendiri. Dekatkan tangan mereka. Bab 8 baris 2 «membuka mesin»: Montir hanya berdiri.
9. [SARAN] Bab 7 baris 2 «lubang pertama rata» (long 235–239) — lubang pertama dan papan LUNAS? hampir keluar layar di kiri. Geser kamera ke kiri dulu.
10. [SARAN] Bab 11 jembatan (long 409,7–413,7) — Reza dan Andi terpotong di dua tepi, lampu meja melayang besar. Kamera ±10% lebih lebar.

**SARAN kecil**
- Short 3: hati menutup BAYAR NANTI (17,4–19); 4 JUTA dan +1 UKURAN di badan Reza (41,6–43). Tag REZA tertinggal tanpa Reza di short 3 (6,6–7,3) dan short 4 (3,2–4,2); tertutup HP di short 6 dan tertutup stempel LUNAS di short 7 (1–4), jadi namanya nyaris tidak terbaca.
- Bab 5: tiga baris papan 35,5 JUTA terlalu rapat dan mepet tepi. Bab 4: rincian KOS + MAKAN terlalu kecil di HP; Reza membeku dalam pose melangkah ±3 dtk.
- Bab 6: centang di mulut Tombol; JANGAN LUPA AKU di dahi Reza; jam HP 18.00 saat narator bilang "paginya".
- Bab 8: BERNYANYI LAGI menutup Tombol kecil; spanduk bengkel tertutup jam. Bab 9: Reza tersenyum tepat setelah menangis (long 347,5).
- Bab 10: iDebKu OJK menutup wajah Petugas (short 45–46). Bab 11: DENDA menutup Tombol; CICILAN HP: 1 LAGI dan +1 BAN ANDI… menyentuh tepi. Bab 12: kartu 977 RIBU masih lewat di wajah Arif (long 478,7).

**Skor hook (3 dtk pertama)**
| Bab 1 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | S11 |
|---|---|---|---|---|---|---|---|---|---|
| 9 | 8,5 | 8 | 8,5 | 8,5 | 9 | 8,5 | 8 | 8 | **6,5** |

**Per bab:** 1: 9 · 2: 8,5 · 3: 8,8 · 4: 8 · 5: 8 · 6: 8 · 7: 8,3 · 8: 8 · 9: 8,5 · 10: 8,5 · 11: 8,3 · 12: 8,3

**Yang ditanyakan Sutradara**
- **Satu alur:** ya. Kesebelas sambungan (1→2 sampai 11→12) tanpa layar kosong atau gelap; benda terakhir satu bab membuka bab berikutnya. Bagus sekali: 9→10 (Tombol mengecil sambil jam berputar TAHUN 3 → 5) dan 10→11 (stempel BELUM ikut pulang).
- **Jeda sebelum «Cuma»:** terasa sengaja, bukan macet. Musik berhenti, kamera mendekat, papan masih tertutup kain. Yang merusaknya hanya papan yang terbuka terlalu cepat (WAJIB 1); setelah dibetulkan jedanya bekerja. ±5 dtk sesudahnya aman karena Bendahara melirik, asal suaranya berbunyi (WAJIB 2).
- **Janji terjawab:** semua. Ha pe lunas lalu mati, kata paling mahal, catatan telat → bank, uang Ibu kembali, struk Arif → dua puluh tahun, poin penentu dari Reza.
- **Angka:** layar = narasi di semua bab (60 = ±39 + ±21; 9,7 + 26,3 + 2,7; 977 ribu < 1 juta; skor 4:3 → 6:5) dan berlabel ilustrasi. Kartu OJK menyebut sumbernya.
- **MASIH DICICIL (Bab 1):** sudah beres, utuh di dalam bingkai.
- **Pose, zoom 4x:** rebahan, telentang, meringkuk, berselimut, duduk (kasur, kursi, lantai), mendorong motor, menggendong ayam — semua menyambung.
- **Bab 9:** lembut. Tanpa stiker dan skor, tangis Reza dilihat dari belakang. Sisa: SARAN 2 dan 3.
- **Cerita lama:** aman. 18 cerita dibuka dengan mesin lama dan baru, 20 bingkai per cerita: tanpa galat dan gambar sama. Tiga cerita sempat berbeda tipis, saat diulang identik.

Dicek: rekaman long utuh Bab 1–9 dan 9–12, sembilan short, ucapan = narasi, jangkar kata dibanding hening di audio, `pace.js` (jeda terlama 2,4 dtk, yang disengaja), galat konsol, perbaikan WAJIB 1–2.
Belum dicek: bunyi suara didengar langsung (hanya diukur), 16:9, usulan tanpa tanda ✔.

## Gerbang B — cek ulang, 9:16 bersuara (commit 9f4aa94) — 2026-12-24 — LULUS
**Nilai 9,2/10** (sebelumnya 8,4). Ketujuh WAJIB beres, tidak ada WAJIB baru. Rekaman long 9:16 boleh dijalankan.

| WAJIB | Hasil |
|---|---|
| 1. Papan «Cuma» dan jangkar kata | Beres. Papan terbuka 5,63 dtk setelah kalimat mulai, tepat saat katanya terdengar (5,63). Kotak 977 RIBU jatuh di «muat» |
| 2. Suara kokok dan dengung | Beres, benar-benar terputar (lihat bawah) |
| 3. Kartu di wajah (12 titik) | Beres semua. Koin Bab 8 kini hilang setelah sampai |
| 4. Tokoh salah tempat (7 titik) | Beres semua, termasuk tiang lampu di POIN PENENTU |
| 5. Pembuka short 11 | Beres. Senter menyapu, wajah panik 1,5 dtk, struk tersorot. Skor hook 6,5 → 8,5 |
| 6. Jendela Arif Bab 5 | Beres, hanya kamarnya yang gelap |
| 7. Pita gelap Bab 7 | Beres, tidak muncul lagi di long maupun short 7 |

**SARAN utama:** 1–5, 7, 9, 10 beres. 6 separuh (Tombol tidak dobel lagi, jari belum ada). 8 belum (Arif menarik tanpa menyentuh, Montir hanya berdiri); tidak menahan.

**Yang sengaja dibiarkan Vino: semuanya boleh lewat**
- Stempel di punggung kepala (bank): tidak ada wajah yang tertutup; wajah Arif saat DISETUJUI kelihatan.
- Tiket dan struk di Tombol (Bab 4): saat itu yang dibicarakan memang tiket dan struknya.
- Montir di balik Tombol (Bab 8): Montir bukan pusat adegan dan wajahnya tetap terbaca.
- Jari Reza (SARAN 6): wajah tergoda yang membesar sudah menyampaikan godaannya.

**Suara, direkam dari keluaran mesin secara langsung (Bab 8 dan 12 long):** pola `kokok` ditemukan di rekaman pada keempat pemanggilan Bab 12 dan `dengung` pada kedua pemanggilan Bab 8, tepat waktu. `dengung` sangat pelan dibanding musik dan suara.

**Sisa [SARAN], boleh menyusul**
1. [SARAN] Bab 10 baris 4 → 5: sekitar 1 dtk setelah DITOLAK, saat stempelnya masih memudar, Petugas sudah tertawa lebar. Tahan wajah prihatinnya sampai «bisa membaik».
2. [SARAN] Bab 3: kartu CUMA 400 RIBU (±1,4 dtk) dan 4,8 JUTA (±2,6 dtk) menutup sebagian wajah Tombol. Naikkan sedikit.
3. [SARAN] `dengung` Bab 8: naikkan volumenya kira-kira dua kali supaya lelucon sinetronnya terdengar.
4. [SARAN] Short 7: umur di tag REZA, 23 masih tertutup stempel LUNAS. Geser stempelnya ke kanan.

Dicek: rekaman long Bab 1–12 (empat potong yang tumpang tindih, jadi semua sambungan ikut), pembuka sembilan short, tepi layar di semua rekaman, jangkar kata dibanding hening audio, `cek-tutup.js` 12 bab long, galat konsol nol, diff mesin.
Cerita lama tidak dibuka ulang: tambahan mesin hanya langkah `senter` (tidak dipakai cerita lain) dan lantai cadangan khusus cerita ini.
Belum dicek: 16:9, isi tengah short secara terpisah (adegannya sama dengan long), volume dinilai lewat ukuran, bukan didengar.

## Rekaman draf long 9:16 (`renders/paylater-2_draf_long_v.mp4`, commit 954c16a) — 2026-12-24 — LULUS
**Nilai 9,3/10.** Tidak ada WAJIB.
- **Bab 3:** beres. Kartu CUMA 400 RIBU dan 4,8 JUTA tidak lagi menutup wajah Tombol.
- **Bab 10:** beres. Petugas tetap prihatin setelah DITOLAK sampai kalender perbaikan muncul.
- **Bab 8:** beres. `dengung` sekitar 4 kali lebih kuat dari rekaman mesin sebelumnya (283,8 dan 302,8 dtk) dan tetap di bawah suara narator.
- **Short 7:** stempel LUNAS tidak muncul di film panjang; dicek saat short direkam.
- **Sapuan seluruh film (tiap 1 dtk):** tidak ada layar kosong (hitam hanya di 0,07 dtk terakhir), sambungan antar-bab wajar, semua kalimat ada dan berurutan, teks cocok dengan ucapan, papan «Cuma» terbuka tepat di katanya (510,8). Suara -14,1 LUFS, puncak -1,2 dBFS.

## Gerbang B — 16:9, rekaman draf (`renders/paylater-2_draf_long_h.mp4`, commit 62664b4) — 2026-12-24 — PERBAIKI
**Nilai 8,5/10. 6 WAJIB**, semuanya letak kartu/balon khusus 16:9. Baris merujuk ke `stories/paylater-2.js`; dalam `v(a, b)`, ubah angka pertama saja supaya 9:16 tidak berubah. Usulan angka belum diuji.

1. [WAJIB] Bab 10, baris 995 dan 1009 (380–381,3 dan 402,4–405 dtk): balon Petugas menutup wajahnya sendiri, termasuk di «Ini bukan tidak, Mas. Ini belum.» Usul: taruh balon di samping kepalanya, atau turunkan kepala dengan menaikkan pusat kamera ±12 supaya ada ruang di atas.
2. [WAJIB] Bab 10, baris 1003–1004 (389,5–397 dtk): RIWAYAT KREDIT dan RIWAYAT TELAT menutup separuh wajah Petugas ±7 dtk; RIWAYAT TELAT juga menempel tepi kiri. Usul: pindah ke kanan Petugas (x ±0,76) atau perkecil dan naikkan ke y ±0,1.
3. [WAJIB] Bab 12, baris 1106 (472–478 dtk): papan 5 : 4 menutup sebagian tulisan NABUNG dan BAYAR NANTI, dan menutup mata Arif saat ia melompat bersorak (474,3–475,2). Usul: satu baris NABUNG 5 : 4 BAYAR NANTI di y ±0,14, ukuran angka ±50.
4. [WAJIB] Bab 12, baris 1119 (488,5–489,5 dtk): Tombol terpotong tepi atas, lalu balon «Kangen, Kak?» menutup wajahnya. Ini momen godaan terakhir. Usul: kamera lebih naik, balon di sisi kiri Tombol.
5. [WAJIB] Bab 11, tulisan kunci tidak terbaca:
   - baris 1062 (425–425,8): gambar monitor menutup tulisan BELANJA LAGI 26,3. Pindahkan monitor ke sisi kanan.
   - kartu BUNGA (430,3–432,9): tertindih label «angka ilustrasi». Turunkan ketiga kartu ±0,04 dan beri jarak.
   - baris 1076 (447–449): UNTUK HAL… menutup BELUM DIPUNYA, lalu «+1 BAN ANDI LUNAS TEPAT WAKTU» menutup UANG YANG dan terpotong tepi kanan. Kecilkan dan jarakkan kedua kartu, pendekkan label jadi «+1 BAN LUNAS».
6. [WAJIB] Kartu di wajah tokoh yang sedang dibicarakan:
   - Bab 6, baris 715 (208,3–209,5): CICILAN menutup mata dan mulut Tombol, dan centang menimpa tulisan 10 KALI BAYAR. Geser kartu ke x ±0,72 dan centang ke bawahnya.
   - Bab 8, baris 855 (292–294): DANA DARURAT menutup wajah Bendahara.
   - Bab 10, baris 983 (370,3–371,5): UANG MUKA: CUKUP menutup wajah Bendahara. Untuk keduanya, geser ayam/kamera ke kiri atau kecilkan kartu.

**[SARAN]**
7. Bab 3 (75–79): 12 x 400.000 dan 4,8 JUTA menutup Tombol sepenuhnya, tinggal ujung tangannya. Sembunyikan Tombol sementara atau geser.
8. Bab 6 (209,5–214): mata Tombol terpotong tepi atas. Boleh sebagai lelucon «kebesaran», tetapi kedipannya hilang.
9. Bab 2 (36–38): NAMA, BU KOS, ANDI, dan papan PERUMAHAN bertumpuk.
10. Bab 4 (113–114): deret 400 + 220 + 280 + 300 saling memotong; beri jarak.
11. Bab 5 (169–170) TERSINGGUNG menyentuh wajah Arif; Bab 9 (351,5–352,5) balon promo menutup sebagian mata Tombol; Bab 9 (330–331,6) amplop menutup kepala Ibu bagian atas.
12. Bab 10 (377,5–378,6) TABUNGAN 55 JUTA menutup UANG MUKA di daftar; Bab 12 (477–478) 20 TAHUN menyentuh dagu Reza.

**Yang sudah baik:** tidak ada ruang kosong di sisi maupun layar kosong; kaki tokoh umumnya terlihat, dan pemotongan yang ada berasal dari kamera dekat; semua kalimat ada dan berurutan, teks cocok dengan ucapan; sambungan 12 bab wajar; suara -14,1 LUFS, puncak -1,3 dBFS.
Dicek: seluruh film tiap 0,5 dtk, 75 bingkai ukuran penuh, letak tiap kalimat di jalur suara, layar hitam/beku, volume. Belum dicek: suara didengar langsung, gerak di antara cuplikan 0,5 dtk.

## Gerbang B — cek ulang 16:9 (`renders/paylater-2_draf_long_h.mp4`, commit acc44f5) — 2026-12-24 — LULUS
**Nilai 9,2/10** (sebelumnya 8,5). Keenam WAJIB beres, tidak ada WAJIB baru.

| WAJIB | Hasil |
|---|---|
| 1. Balon Petugas (Bab 10) | Beres, balon di atas kepala dan wajahnya terlihat penuh |
| 2. RIWAYAT KREDIT / TELAT (Bab 10) | Beres, di kanan Petugas dan tidak menempel tepi |
| 3. Papan 5 : 4 (Bab 12) | Beres, sebaris dengan labelnya; wajah Arif terlihat saat melompat |
| 4. «Kangen, Kak?» (Bab 12) | Beres. Tombol masih terpotong tipis di atas ±0,3 dtk saat kamera masuk, lalu utuh |
| 5. Tulisan kunci (Bab 11) | Beres, semua kartu terbaca |
| 6. Kartu di wajah (Bab 6, 8, 10) | Beres; centang tidak lagi menimpa tulisan |

**SARAN 7 dan 9–12:** beres. Di Bab 2 kartu NAMA/ASAL sudah terpisah; ANDI masih menempel papan (lihat bawah).

**Sisa yang dibiarkan Vino: semuanya boleh lewat**
- DENDA di kepala Tombol (Bab 11): hanya puncak kepala, mata dan mulut terlihat, kartunya terbaca.
- ANDI di papan PERUMAHAN (Bab 2): papan hanya latar dan terbaca lagi setelah labelnya hilang.
- Mata Tombol terpotong (Bab 6): cocok dengan lelucon badannya yang makin besar; satu mata dan senyumnya masih terbaca.

**[SARAN] kecil, tidak perlu rekam ulang**
1. Bab 12 (476–478,5): kartu ±977 RIBU SEBULAN menyentuh dagu Arif. Turunkan sedikit bila berkas ini disentuh lagi.
2. Bab 11 (448–449): papan skor mini menempel ujung kartu YANG MAHAL; masih terbaca.

Dicek: semua bagian yang diubah tiap 0,4 dtk dan 18 bingkai penuh, letak semua kalimat di jalur suara, layar hitam, volume (-14,1 LUFS, puncak -1,4 dBFS). Diff `stories/paylater-2.js`: nilai untuk 9:16 tetap sama dan mesin tidak berubah, jadi hasil LULUS 9:16 tetap berlaku.
Belum dicek: bagian yang tidak diubah tidak ditonton ulang; suara tidak didengar langsung.
