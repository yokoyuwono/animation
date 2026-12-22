# Andaikan Sekolah Libur Setahun
*Naskah draf 1 (22 Des 2026) · narator: **Gemini Charon** (dipercepat 1,2×), cerita panjang + punchline pendek · long ±8 menit (12 bab) · 9 short (Bab 3–11, ±42–51 dtk) · riset: `sekolah-libur.riset.md` · skema: `sekolah-libur.plan.md` · versi baca: `sekolah-libur.narasi.md`*

## Instruksi Sistem / AI Parser (baca sebelum eksekusi)
1. **Heading bab** dan label sisi (`SEKOLAH`, `LIBUR`) hanya penanda. **JANGAN PERNAH** diucapkan atau dijadikan kartu judul (`chapterCards: false`).
2. **ID baris:** nomor = `p<bab>-<nomor>`, *(jembatan)* = `p<bab>-j`, *(short)* = `p<bab>-s`, *(short outro)* = `p<bab>-o`.
3. **LONG:** Bab 1–12, ambil *(jembatan)* dan baris bernomor. Buang *(short)* dan *(short outro)*.
4. **SHORT:** hanya Bab 3–11. Urutan *(short)* → baris bernomor → *(short outro)*. Buang *(jembatan)*.
5. **9:16:** `vSwap: true` (satu sisi layar penuh, pindah sisi dengan sapuan). Aset: `STORY.sekolah = true`, `hd: true`.

## Yang DIUCAPKAN dan yang hanya DI LAYAR
| Tanda | Arti | Diucapkan? |
|---|---|---|
| Baris bernomor, *(jembatan)*, *(short)*, *(short outro)* | Ucapan narator, apa adanya. Kutipan "…" dibaca narator sebagai bagian kalimat. | **YA, hanya ini** |
| `KOTAK Nama: …` | Kotak ucapan krem, maksimal ±8 kata | TIDAK |
| `TEKS: …`, `kartu`, `chip` | Kata kunci atau kartu data di layar | TIDAK |
| Sisanya di baris `LAYAR` | Gerak, pose, stiker, SFX | TIDAK |

- Baris `LAYAR` = titik perubahan visual (cue). Kata dalam «…» adalah kata pemicu di dalam ucapan. `KOTAK` dan `TEKS` muncul **tepat saat** katanya diucapkan, jangan lebih dulu, supaya leluconnya tidak bocor.
- Nama pose dalam `…` = pose yang sudah ada di lembar tokoh. Teman figuran memakai murid_a, murid_b, murid_d. **Bimo = murid_c** (baju main kaos hijau, versi seragam ada).
- Sisi SEKOLAH biru tua/putih, sisi LIBUR kuning/koral. Mata cilok **hanya** muncul saat LIBUR.
- Label kecil *ilustrasi* untuk angka cerita (tiga puluh Dodo, sepuluh menit, sepuluh bungkus).

**Tokoh (fiktif):** Andi, Raka (16), Naya (16), Dodo (8), Bu Lastri, Mang Ujang, Pak Jaya, Jago, Bimo (teman sebangku Raka), sopir angkot, tiga teman sekelas, tiga orang tua figuran.

**Benang yang ditanam lalu dibayar:**
| Tanam | Bayar |
|---|---|
| Pertanyaan hook: kenapa si juara rebahan memeluk seragamnya (Bab 1) | Memeluk, "kedinginan" (7) → memakai, "cuma nyoba" (9) → memanjat, "cuma lewat" (10) → dijawab (12) |
| Pak Jaya memukul bel masuk, tidak ada yang masuk (Bab 2) | Ketahuan alasannya (11), istirahat buka tiap hari (12) |
| Jago menolak ikut libur (Bab 3), membangunkan Naya jam lima (6) | Senin pertama Jago baru libur, Naya terlambat (12) |
| Andi datang untuk liburan, mencari tutup teko (Bab 4) | Pulang paling lelah, tutupnya di atas teko (12) |
| Mang Ujang hafal pesanan, cilok menatap balik (Bab 8) | Menyebut pesanan sebelum ditanya (11), cilok habis sebelum sempat menatap (12) |
| Bimo kuahnya dobel (Bab 8), mungkin tidak balik sekolah (9) | Jatuh dari pagar, "aku cuma lewat" (10), duduk lagi di bangkunya (12) |
| Orang tua demo "ambil anak kami" (Bab 1, 7) | Sepuluh menit tenang, Bu Lastri kangen (12) |

---

## Bab 1 — Hook `[SHORT: SKIP BAB INI]`
*Kilas maju ±17 dtk, gerbang yang sama di dua waktu. Spanduk dan sorak sudah terlihat di bingkai pertama, tanpa salam dan tanpa judul. `bigHook` sekali saja, di baris 3.*

1. Satu sekolah sorak "libur setahun!", dan orang tuanya loncat paling tinggi.
   LAYAR: «Satu sekolah» gerbang dengan spanduk LIBUR 1 TAHUN utuh sejak bingkai pertama, label HARI 1, Raka seragam dan murid `sorak` melompat | «libur setahun» KOTAK Murid: LIBUR SETAHUN! | «paling tinggi» zoom Bu Lastri `sorak` di tengah murid, lompatannya paling tinggi, orang tua lain ikut melompat `senang`
2. Bulan ketiga, di gerbang yang sama, giliran orang tuanya yang demo. "Ambil anak kami!"
   LAYAR: «Bulan ketiga» sapuan ke gerbang yang sama, label BULAN 3 (`tick`), spanduk pudar bersarang laba-laba | «giliran» papan demo naik satu per satu (`pop`) | «Ambil» papan AMBIL ANAK KAMI maju ke depan (`stamp`), orang tua `nangis`, Andi `haru`
3. Andaikan sekolah libur setahun, kenapa si juara rebahan malah memeluk seragamnya? Ayo kita lihat!
   LAYAR: «Andaikan» `bigHook` ANDAIKAN LIBUR SETAHUN di atas gerbang | «juara rebahan» kamera geser ke belakang orang tua: Raka `peluk` seragam, stiker kangen | «Ayo» awan → peta Santai Jaya, Andi melambai, KOTAK Andi: Ayo kita lihat!

**Yang terlihat (hook):** (1) satu gerbang penuh sorak, spanduk LIBUR 1 TAHUN; (2) gerbang yang sama, orang tua demo AMBIL ANAK KAMI; (3) pertanyaan terbuka: juara rebahan memeluk seragamnya. Jawabannya baru datang di Bab 12.

---

## Bab 2 — Sehari saja `[SHORT: SKIP BAB INI]`
*HARI 0, Minggu malam → HARI 1, Senin pagi. Kamar Raka → gerbang → peta → lapangan. Nada: lucu. Skor pojok: SEKOLAH 0 : 1 LIBUR (tidak ada PR).*

*(jembatan)* Semuanya berawal dari Minggu malam di Kampung Santai Jaya, waktu Raka si juara rebahan baru ingat satu hal. Pe er.
   LAYAR: «Semuanya» jam mundur ke HARI 0, peta malam (gelap) | «Kampung» gapura SANTAI JAYA | «Raka» kamar Raka, Raka `rebahan`, label RAKA, 16 | «Pe er» buku PR jatuh di samping kasur (`stamp`), Raka `panik`
1. Bukannya membuka buku, dia memohon ke langit-langit kamar supaya besok sekolah libur, sehari saja.
   LAYAR: «Bukannya» Raka mendorong buku PR ke bawah kasur | «langit-langit» kamera naik pelan, wajah besar Raka `haru` | «Sehari» KOTAK Raka: Sehari saja.
2. Senin paginya gerbang es em a digembok, dan di atasnya tergantung jawaban yang agak kebanyakan. "Libur satu tahun."
   LAYAR: «Senin» gerbang pagi, jam HARI 1, Raka seragam berjalan lemas | «digembok» zoom gembok (`tick`) | «jawaban» kamera naik ke spanduk | «Libur» spanduk terbuka penuh (`success`), murid `sorak`
3. Sekitar empat puluh juta murid di Indonesia tidur lagi, kecuali Naya si ranking satu, yang baru selesai menyusun jadwal setahun.
   LAYAR: «empat puluh» kartu ±40 JUTA MURID (label kecil: Dapodik, Kemendikdasmen 2026), peta: murid-murid berbalik pulang | «tidur» ikon stiker pulas muncul di atas rumah-rumah | «Naya» gerbang kosong, Naya seragam `papan_panik`, label NAYA, 16 | «jadwal» zoom papan JADWAL NAYA, KOTAK Naya: Terus jadwalku?
4. Di balik gerbang, Pak Jaya si penjaga sekolah melirik jam, lalu memukul bel masuk seperti biasa. Tidak ada yang masuk.
   LAYAR: «Di balik» lapangan masih bersih, bendera, Pak Jaya sendirian, label PAK JAYA | «melirik» wajah besar Pak Jaya `biasa` | «bel masuk» Pak Jaya memukul bel, TEKS: TENG | «Tidak ada» lapangan kosong dari jauh, bunyi bel memudar, skor pojok

---

## Bab 3 — Jago tidak ikut libur
*HARI 2. Peta → kamar Raka. Nada: nyaman. Skor pojok: 0 : 2 (tidur siang).*

*(short)* Satu warga kampung ini tidak setuju sekolah libur setahun, dan dia protes setiap jam lima pagi. Pakai paruh.
   LAYAR: «Satu warga» wajah besar Jago `kesal` memenuhi layar, label LIBUR 1 TAHUN | «tidak setuju» TEKS: TIDAK SETUJU (`stamp`) | «jam lima» weker menunjuk jam lima | «Pakai paruh» Jago `kokok` di samping kasur, layar bergetar
*(jembatan)* Besoknya pagi pertama tanpa sekolah datang, dan cita-cita Raka cuma satu, bangun jam dua belas siang.
   LAYAR: «Besoknya» peta pagi, jam HARI 2, jendela rumah-rumah masih gelap | «Raka» zoom ke rumah Raka | «Bangun» kamar, Raka `tidur`, TEKS: TARGET: JAM 12
1. Raka membanting weker yang tiap pagi bunyi lima kali, lalu menikmati kamarnya yang tenang. Selama tiga detik.
   LAYAR: «membanting» weker melayang dan jatuh, ganti sprite weker rusak (`stamp`) | «bunyi lima» TEKS: 5x TIAP PAGI (sisi SEKOLAH, biru) sekejap | «tenang» Raka `tidur` tersenyum, stiker pulas | «tiga detik» hitung 3, 2, 1 (`tick`)
2. Soalnya ada suara yang tidak punya tombol mati, milik seekor ayam bernama Jago, yang menolak ikut libur.
   LAYAR: «Soalnya» Raka membuka satu mata, `panik` | «tombol» weker rusak disorot, tombolnya sudah lepas | «Jago» Jago masuk dari pintu, label JAGO, wajah besar `kokok` (suara kokok) | «menolak» TEKS: CUTI: DITOLAK, Andi lewat di pintu `lelah`
3. Menutup gorden pun percuma, karena menurut penelitian di Jepang, ayam jago berkokok mengikuti jam di tubuhnya sendiri.
   LAYAR: «Menutup» kamar meredup, Raka menarik selimut | «penelitian» kartu JAM DI DALAM TUBUH AYAM (label kecil: Shimmura & Yoshimura, 2013) | «berkokok» Jago `kokok` di kamar yang gelap | «jam di tubuhnya» ikon weker kecil berdenyut di dada Jago
4. Untung Raka punya bantal, jadi dia tetap bangun jam dua belas, makan, lalu tidur siang. Capek habis bangun.
   LAYAR: «Untung» bantal menutup kepala Raka (`pop`) | «jam dua belas» cahaya kamar jadi siang, Raka `rebahan` | «makan» stiker santai | «Capek» Raka `tidur` lagi, stiker pulas, skor pojok
*(short outro)* Kalau besok libur, kamu bangun jam berapa? Tulis jujur, biar Jago tahu jendela mana yang harus didatangi.
   LAYAR: «jam berapa» weker besar, jarumnya berputar | «jujur» TEKS: TULIS JUJUR | «Jago» Jago menoleh ke penonton, `kesal`

---

## Bab 4 — Mumpung libur
*MINGGU 2. Peta → ruang keluarga. Nada: lucu. Skor pojok: 1 : 2 (PR ternyata lebih pendek).*

*(short)* Kalimat paling berbahaya waktu liburan cuma dua kata, dan biasanya diucapkan sambil tersenyum. "Mumpung libur."
   LAYAR: «Kalimat» Raka `rebahan`, label LIBUR 1 TAHUN, bayangan Bu Lastri muncul di pintu | «dua kata» wajah besar Raka `panik` | «Mumpung» wajah besar Bu Lastri `senang`, KOTAK Bu Lastri: Mumpung libur…
*(jembatan)* Minggu kedua, Bu Lastri sadar anaknya di rumah terus dan punya dua tangan yang menganggur. "Mumpung libur."
   LAYAR: «Minggu kedua» peta siang, jam MINGGU 2 | «Bu Lastri» Bu Lastri berdiri di depan rumah Raka, label BU LASTRI | «dua tangan» kamar, Raka `rebahan_bosan`, panah kecil ke tangannya | «Mumpung» Bu Lastri `sendok` di pintu, KOTAK Bu Lastri: Mumpung libur…
1. Daftar tugas dari Bu Lastri, ibunya Raka, menggelinding sampai ke lantai, dan cuci piring saja muncul tiga kali.
   LAYAR: «Daftar tugas» Bu Lastri `daftar`, kertas menggelinding melewati Raka | «lantai» zoom prop daftar TOLONG YA SAYANG IBU | «tiga kali» tiga baris CUCI PIRING menyala bergantian (`tick` ×3)
2. Nomor tujuh paling berat, yaitu menjaga Dodo, adiknya yang delapan tahun, yang tenaganya tidak habis-habis sampai Raka tumbang duluan.
   LAYAR: «Nomor tujuh» baris JAGA ADIK menyala | «Dodo» Dodo `lari` memutari ruangan, jubah berkibar, label DODO, 8 | «tidak habis» Dodo masih `lari`, jam dinding maju (`tick`) | «tumbang» Raka duduk `lelah`, stiker capek, TEKS: JAM 9 PAGI
3. Nomor sembilan malah untuk Andi, yang datang ke kampung ini buat liburan, dan kelihatannya gampang. Cari tutup teko.
   LAYAR: «Nomor sembilan» baris CARI TUTUP TEKO menyala | «Andi» Andi masuk `senang`, melambai | «kelihatannya» KOTAK Andi: Gampang! | «Cari» Andi `lelah`, jam dinding berputar, TEKS: DICARI: TUTUP TEKO
4. Raka protes, sebab pe er saja ada nomor terakhirnya, dan Bu Lastri menjawab dengan tenang. Dia membalik kertasnya.
   LAYAR: «protes» Raka berdiri, KOTAK Raka: PR saja ada akhirnya! | «nomor terakhirnya» buku PR di sampingnya, kecil sekali dibanding daftar | «tenang» wajah besar Bu Lastri `senang` | «membalik» prop daftar dibalik, TEKS: HALAMAN 2 DARI 5 (`scratch`), stiker menyerah, skor pojok
*(short outro)* Tugas "mumpung libur" paling aneh yang pernah kamu dapat apa? Andi sampai sekarang belum menemukan tutup tekonya.
   LAYAR: «Tugas» prop daftar tugas, satu baris kosong berkedip | «paling aneh» TEKS: TUGASMU APA? | «Andi» Andi duduk `lelah`, jam terus berputar

---

## Bab 5 — Hari apa sekarang
*BULAN 1. Peta → kamar → lapangan → kamar. Nada: bosan. Skor pojok: 2 : 2 (hari Minggu hilang rasanya).*

*(short)* Di kampung ini setiap hari adalah hari Minggu, dan ternyata itu kabar buruk. Coba tanya mereka ini hari apa.
   LAYAR: «setiap hari» kalender LIBUR penuh kata MINGGU jatuh ke layar (`stamp`) | «kabar buruk» Raka `bosan` menoleh | «hari apa» tiga teman baju main saling pandang, `bosan`
*(jembatan)* Genap sebulan libur, main sudah bosan, tidur sudah bosan, dan kalender di kamar Raka ikut-ikutan rusak.
   LAYAR: «sebulan» peta, jam BULAN 1, warga berjalan lambat (`roam`) | «bosan» Raka `rebahan_bosan`, stiker gabut | «kalender» kamera naik ke dinding kamar | «rusak» zoom kalender, semua kotak bertulis MINGGU (`scratch`)
1. Dulu Senin rasanya berat, Jumat rasanya lega, dan Sabtu malam paling enak, karena besoknya tidak ke mana-mana.
   LAYAR: «Dulu Senin» sisi SEKOLAH, gerbang buka, Raka seragam `lelah` | «Jumat» Raka seragam `senang` | «Sabtu» kamar, Raka `rebahan`, stiker santai | «tidak ke mana-mana» TEKS: BESOK MINGGU!
2. Sekarang semua hari rasanya sama, sampai waktu Raka bertanya ini hari apa, temannya menjawab mantap. "Hari libur."
   LAYAR: «Sekarang» sapuan ke sisi LIBUR, peta lapangan, Raka dan teman baju main duduk | «hari apa» KOTAK Raka: Ini hari apa? | «mantap» teman menatap langit, lalu `senang` | «Hari libur» KOTAK Teman: Hari libur.
3. Di lapangan semua permainan sudah habis, jadi mereka lomba diam, dan lombanya masih berjalan sejak Selasa. Atau Kamis.
   LAYAR: «Di lapangan» peta lapangan, bola diam di tengah | «lomba diam» empat anak duduk melingkar `bosan`, TEKS: LOMBA DIAM | «Selasa» jam maju cepat (`tick`), tidak ada yang bergerak | «Atau Kamis» TEKS: SELASA? KAMIS?, stiker gabut
4. Malamnya Raka menatap kalender yang isinya Minggu semua, dan baru paham, Minggu itu enak karena ada hari Senin.
   LAYAR: «Malamnya» kamar redup, Raka duduk menghadap dinding | «Minggu semua» zoom kalender | «baru paham» wajah besar Raka `bosan` berubah `haru` | «hari Senin» satu kotak MINGGU berganti SENIN warna biru (`success`), skor pojok
*(short outro)* Jawab tanpa melihat ha pe, sekarang tanggal berapa? Yang mengintip dulu, selamat datang di kampung ini.
   LAYAR: «Jawab» kalender besar menghadap penonton, satu kotak bertanda tanya | «tanggal» hitung mundur 3, 2, 1 (`tick`) | «selamat datang» gapura SANTAI JAYA, warga melambai

---

## Bab 6 — Sekolah Naya
*BULAN 2. Peta → ruang keluarga di rumah Naya. Nada: lucu, berakhir sedikit sepi. Skor pojok: 2 : 3 (Dodo bisa berhitung).*

*(short)* Sekolahnya libur setahun, jadi anak ini membuka sekolah sendiri di rumah. Muridnya tiga, dan yang manusia cuma satu.
   LAYAR: «Sekolahnya» papan SEKOLAH NAYA jatuh ke tempatnya (`stamp`), label LIBUR 1 TAHUN | «sekolah sendiri» Naya `papan_senang` di samping papan | «Muridnya tiga» kamera geser: Dodo, boneka beruang, Jago duduk berjajar | «manusia» panah kecil ke Dodo, `hadir`
*(jembatan)* Bulan kedua, waktu orang-orang lupa hari, tinggal rumah Naya yang jadwalnya masih jalan sampai ke menitnya.
   LAYAR: «Bulan kedua» peta, jam BULAN 2, warga berjalan tak tentu (`roam`) | «rumah Naya» zoom ke rumah Naya | «jadwalnya» zoom papan JADWAL NAYA | «menitnya» jam dinding berdetak (`tick`)
1. Di jadwal Naya, jam lima dibangunkan Jago, lalu belajar, belajar lagi, lalu istirahat lima menit sambil merasa bersalah.
   LAYAR: «Di jadwal» papan JADWAL NAYA, baris 05 BANGUN menyala, Jago `kokok` | «belajar» baris 07 dan 09 menyala bergantian | «istirahat» baris REHAT 5 MENIT, Naya duduk satu detik | «bersalah» Naya `panik` berdiri lagi
2. Waktu diabsen, Dodo teriak "hadir", Jago menjawab paling keras, dan boneka beruang diam saja. Murid teladan.
   LAYAR: «diabsen» Naya `papan`, KOTAK Naya: Absen dulu. | «hadir» Dodo `duduk_angkat`, KOTAK Dodo: HADIR! | «Jago» Jago `kokok`, layar bergetar | «boneka» zoom boneka beruang, hening | «Murid teladan» TEKS: MURID TELADAN (`success`)
3. Dodo belajar berhitung pakai kokok Jago, jadi waktu ditanya tujuh kali tiga, jawabannya mantap. "Dua puluh satu kokok."
   LAYAR: «Dodo belajar» Jago `kokok`, Dodo melompat ikut hitungan, TEKS: 7, 14, 21 (`tick` ×3) | «tujuh kali» KOTAK Naya: 7 x 3? | «mantap» wajah besar Dodo `senang` | «Dua puluh» KOTAK Dodo: 21 kokok!, Jago `kesal`
4. Malamnya Naya menghapus papan tulis sendirian, dan baru terasa, jadi ranking satu itu sepi kalau tidak ada ranking dua.
   LAYAR: «Malamnya» ruang redup, Dodo dan Jago pulang | «menghapus» Naya di depan papan, tulisannya memudar | «ranking satu» wajah besar Naya `bosan`, TEKS: RANKING 1 DARI 1 | «ranking dua» bangku kosong di sebelahnya, skor pojok
*(short outro)* Punya teman yang waktu liburan pun tetap bikin jadwal? Kirim ini jam lima pagi, dia pasti sudah bangun.
   LAYAR: «Punya teman» Naya `papan_senang` menghadap penonton | «jadwal» TEKS: KIRIM KE DIA | «jam lima» weker menunjuk jam lima, Jago `kokok`

---

## Bab 7 — Ambil anak kami
*BULAN 3. Peta → ruang keluarga → gerbang. Nada: kacau, puncak lucu. Gambar hook kembali lagi, kali ini lengkap dengan sebabnya. Skor pojok: 3 : 3.*

*(short)* Orang tua di kampung ini demo di depan sekolah, dan yang mereka tuntut bukan uang. "Ambil anak kami!"
   LAYAR: «Orang tua» gerbang BULAN 3, tiga orang tua dan Bu Lastri `demo` | «demo» Dodo dan Raka menonton dari pinggir | «bukan uang» kamera menyusuri papan BUKA SEKOLAH! dan KAMI MENYERAH | «Ambil» papan AMBIL ANAK KAMI maju ke depan (`stamp`)
*(jembatan)* Kabar sekolah Naya sampai ke Bu Lastri, jadi di bulan ketiga dia ikut mengajar di rumah, dan dia pikir cuma sebentar.
   LAYAR: «Kabar» peta, jam BULAN 3, tetangga berjalan dari rumah Naya ke rumah Raka | «Bu Lastri» ruang keluarga, Bu Lastri `senang` membuka buku | «mengajar» meja belajar dengan tumpukan buku | «sebentar» TEKS: 10 MENIT SAJA
1. Awalnya Bu Lastri cuma menemani anaknya belajar, lalu satu er te ikut mencari nilai eks sampai magrib. Tidak ketemu.
   LAYAR: «menemani» Bu Lastri duduk di meja belajar, buku 7X8 dan X+Y | «satu er te» satu per satu orang tua masuk dan duduk (`pop` ×3) | «nilai eks» TEKS: X = ? | «magrib» jendela berubah jingga (`tick`) | «Tidak ketemu» semua `nangis`, stiker menyerah
2. Di tengah itu Dodo bertanya kenapa langit biru, dan Bu Lastri baru sadar, guru di sekolah menghadapi tiga puluh Dodo sekaligus setiap hari.
   LAYAR: «Dodo bertanya» Dodo muncul di sofa, KOTAK Dodo: Bu, kenapa langit biru? | «baru sadar» wajah besar Bu Lastri `lelah`, lalu `haru` | «tiga puluh» Dodo bertambah jadi satu ruangan penuh (`pop` berantai) | «Setiap hari» TEKS: SETIAP HARI, label kecil ilustrasi
3. Besoknya gerbang sekolah penuh papan, dari yang sopan, "buka sekolah", sampai yang paling jujur. "Ambil anak kami."
   LAYAR: «Besoknya» sapuan ke gerbang, papan mulai naik | «buka sekolah» Bu Lastri `demo`, papan BUKA SEKOLAH! | «paling jujur» papan KAMI MENYERAH bergeser | «Ambil» papan AMBIL ANAK KAMI (`stamp`), Andi `lelah` ikut di ujung
4. Pak Jaya si penjaga sekolah menunjuk spanduknya, setahun ya setahun, dan di barisan belakang Raka memeluk seragamnya. Katanya kedinginan.
   LAYAR: «Pak Jaya» Pak Jaya berdiri di depan gerbang yang digembok | «setahun ya» KOTAK Pak Jaya: Setahun ya setahun. | «barisan belakang» kamera melewati orang tua | «memeluk» Raka `peluk` seragam, matahari terik | «kedinginan» KOTAK Raka: Dingin., stiker kangen, skor pojok
*(short outro)* Bantu Bu Lastri di komentar, eks tambah tujuh sama dengan dua belas. Eksnya berapa? Jelaskan pelan-pelan saja.
   LAYAR: «Bantu» Bu Lastri `lelah` di meja belajar menghadap penonton | «eks tambah» TEKS: X + 7 = 12 | «berapa» TEKS: X = ? | «pelan-pelan» Bu Lastri `sendok`, `senang`

---

## Bab 8 — Cilok yang menatap balik
*BULAN 5. Peta → kantin → pangkalan → kantin. Nada: mulai sepi. Skor pojok: 4 : 3 (dapur orang lain ikut libur).*

*(short)* Penjual cilok ini hafal pesanan satu sekolah, tapi sudah lima bulan tidak ada yang memesan. Sekarang ciloknya yang menatap dia.
   LAYAR: «Penjual cilok» kantin sepi, Mang Ujang `topang` di gerobak, label LIBUR 1 TAHUN | «lima bulan» jam BULAN 5, daun kering lewat | «menatap» zoom tumpukan cilok bermata, semua melihat ke Mang Ujang
*(jembatan)* Demo itu gagal, sekolah tetap digembok, dan di seberangnya ada Mang Ujang, yang tidak pernah minta libur.
   LAYAR: «Demo itu» peta, jam BULAN 5, papan demo tergeletak di depan gerbang | «digembok» zoom gembok | «seberangnya» kamera menyeberang ke KANTIN MANG UJANG | «Mang Ujang» label MANG UJANG, `bosan`
1. Mang Ujang masih hafal semua pesanan, Raka pedas, Naya tanpa saus, Bimo kuahnya dobel, jadi tiap pagi dia tetap merebus cilok, siapa tahu ada yang datang.
   LAYAR: «hafal» sisi SEKOLAH, kantin ramai, murid seragam mengantre, KOTAK Mang Ujang: Yang biasa, ya? | «Raka pedas» Raka lalu Naya disorot, plastik cilok berpindah tangan (`coin`) | «Bimo» Bimo disorot, label BIMO | «merebus» sapuan ke LIBUR, kantin sepi, Mang Ujang menata cilok sendirian | «Siapa tahu» Mang Ujang menengok ke pintu
2. Di pangkalan, sopir angkot menunggu penumpang berseragam sampai sore, dan yang naik cuma Jago. Tidak bayar.
   LAYAR: «Di pangkalan» angkot KOSONG, sopir `tunggu` | «berseragam» kilas sisi SEKOLAH: angkot PENUH, papan TARIF PELAJAR SENYUM | «cuma Jago» Jago tidur di bangku pangkalan | «Tidak bayar» sopir menoleh ke Jago `bosan`, stiker gabut
3. Uang jajan kelihatannya receh, padahal menurut data be pe es, uang saku dan ongkos memakan hampir tiga perempat biaya sekolah dari es de sampai es em a.
   LAYAR: «Uang jajan» koin receh berjatuhan (`coin`) | «be pe es» kartu BIAYA SEKOLAH SD–SMA (label kecil: BPS 2024, diolah Katadata) | «tiga perempat» batang terisi 74% UANG SAKU + ONGKOS (`kaching`) | «es de sampai» sisa batang berlabel LAINNYA
4. Ciloknya terus menumpuk dan mulai menatap balik, sampai Andi memborong sepuluh bungkus karena tidak tahan ditatap.
   LAYAR: «menumpuk» kantin, tumpukan cilok bermata makin tinggi (`pop`) | «menatap balik» zoom mata cilok, hening setengah detik | «Andi» Andi masuk, `panik`, KOTAK Andi: Sepuluh, Mang. | «tidak tahan» sepuluh plastik cilok, Mang Ujang `haru` tersenyum, skor pojok
*(short outro)* Siapa nama penjual jajanan paling legendaris di sekolahmu? Sebut di sini, siapa tahu dia masih hafal pesananmu.
   LAYAR: «Siapa nama» gerobak CILOK MANG UJANG di tengah layar | «legendaris» TEKS: SEBUT NAMANYA | «hafal» wajah besar Mang Ujang `senang`

---

## Bab 9 — Cuma nyoba
*BULAN 7. Peta → kamar Raka → depan warnet di peta. Nada: paling sepi, musik tipis, stiker hanya satu. Skor pojok: 5 : 3.*

*(short)* Sekolahnya masih libur, tapi anak yang paling susah bangun ini ketahuan pakai seragam lengkap. Di kamarnya sendiri.
   LAYAR: «Sekolahnya» kamar Raka, label LIBUR 1 TAHUN dan BULAN 7 | «susah bangun» pintu lemari, gantungan baju kosong bergoyang | «seragam lengkap» Raka seragam terlihat utuh, `panik` | «kamarnya» poster REBAHAN NO. 1 di belakangnya
*(jembatan)* Bulan ketujuh, rebahan sudah tidak ada rasanya, dan Raka membuka lemari yang lama tidak dia sentuh.
   LAYAR: «Bulan ketujuh» peta redup, jam BULAN 7, jalan sepi, `jangkrik` | «rebahan» kamar, Raka `rebahan_bosan` | «lemari» kamera geser ke lemari, seragam tergantung
1. Raka memakai seragamnya pelan-pelan, sampai adiknya muncul di pintu dan bertanya kenapa. "Cuma nyoba."
   LAYAR: «memakai» gantungan kosong, Raka seragam berdiri di depan lemari | «adiknya» Dodo muncul di pintu, KOTAK Dodo: Kak? Kok pakai seragam? | «Cuma» KOTAK Raka: Cuma nyoba., Raka `panik`
2. Sekalian dia membuka buku pe er, dan soal yang dulu gampang sekarang terasa seperti bahasa planet lain.
   LAYAR: «Sekalian» Raka seragam membuka buku PR yang bersarang laba-laba | «gampang» TEKS: 7 x 8 = ? | «planet lain» angka dan huruf di TEKS teracak pelan (`scratch`), Raka `lelah`
3. Ini pernah terjadi sungguhan. Setelah sekolah ditutup berbulan-bulan waktu pandemi, Bank Dunia mencatat murid kelas empat es de tertinggal pelajaran sekitar sebelas bulan.
   LAYAR: «Ini pernah» kelas berdebu, papan SAMPAI JUMPA HARI SENIN, musik hampir hilang | «ditutup» kamera menyusuri meja berdebu | «Bank Dunia» kartu BANK DUNIA, 2024 (label kecil: tes 2023 dibanding 2019) | «kelas empat» TEKS: MURID KELAS 4 SD | «sebelas bulan» TEKS: TERTINGGAL ±11 BULAN, tanpa stiker
4. Yang bikin Raka kangen ternyata bukan sekolahnya, tapi Bimo, teman sebangkunya, yang sekarang jaga warnet demi membantu ibunya. "Kayaknya aku tidak balik sekolah lagi."
   LAYAR: «Yang bikin» Raka seragam berjalan di peta menuju warnet | «Bimo» depan warnet, Bimo baju main, label BIMO | «warnet» Bimo menoleh ke pintu warnet, lalu kembali ke Raka | «Kayaknya» KOTAK Bimo: Kayaknya aku tidak balik sekolah lagi. | «sekolah lagi» Raka `haru`, dua anak berdiri berjauhan, kamera mundur, skor pojok
*(short outro)* Kirim satu kata malam ini ke teman sebangku pertamamu, apalagi kalau sudah lama tidak mengobrol. "Oi."
   LAYAR: «Kirim» dua meja kelas bersebelahan, satu kosong | «teman sebangku» TEKS: TEMAN SEBANGKU PERTAMAMU | «lama» Raka menoleh ke bangku kosong, `haru` | «Oi» KOTAK Raka: Oi., stiker kangen

---

## Bab 10 — Cuma lewat
*BULAN 9, sore. Peta → gerbang → kelas berdebu. Nada: hangat. Skor pojok: 5 : 4 (tanpa libur, tidak ada yang tahu rasanya kangen).*

*(short)* Sekolah ini libur setahun dan gerbangnya digembok, tapi murid-muridnya diam-diam memanjat pagar. Mereka mau masuk.
   LAYAR: «Sekolah ini» gerbang lama, spanduk pudar, label LIBUR 1 TAHUN | «digembok» zoom gembok | «diam-diam» dua murid seragam `panjat` dari kiri dan kanan | «mau masuk» satu murid `panjat_atas`, kaki sudah di sisi dalam
*(jembatan)* Bulan kesembilan, Raka nekat ke sekolah lengkap dengan seragam, dan ternyata pagarnya sudah ada yang memanjat.
   LAYAR: «Bulan kesembilan» peta sore, jam BULAN 9 | «Raka» Raka seragam mengendap dari rumah ke sekolah | «pagarnya» gerbang lama, Raka `panjat` | «memanjat» Naya seragam `panjat_atas_panik` di atas pagar
1. Dulu pagar itu dipanjat untuk bolos, sekarang yang di atasnya Naya, si ranking satu, dan dia bilang cuma lewat.
   LAYAR: «bolos» kilas sisi SEKOLAH: murid `panjat_atas` menghadap ke luar | «Naya» Naya `panjat_atas_panik`, menghadap ke dalam | «cuma lewat» KOTAK Naya: Cuma lewat.
2. Dua teman lagi muncul, sama-sama berseragam, sama-sama cuma lewat, lalu mereka mengobrol di bangku masing-masing sampai serak.
   LAYAR: «Dua teman» dua murid `panjat` muncul di kiri dan kanan (`pop` ×2) | «sama-sama cuma» KOTAK Murid: Cuma lewat juga. | «bangku» kelas berdebu, empat murid seragam duduk di meja masing-masing | «serak» mereka `senang`, jam dinding maju (`tick`), Andi dan Jago berjaga di luar gerbang
3. Waktu sekolah ditutup saat pandemi, sekitar separuh murid dalam jajak pendapat Unisef mengaku kangen teman. Bukan kangen ulangan.
   LAYAR: «Waktu sekolah» kelas berdebu, kamera menyusuri papan SAMPAI JUMPA HARI SENIN | «separuh» kartu 51% KANGEN TEMAN (label kecil: U-Report Unicef Indonesia, Juni 2020) | «kangen teman» stiker kangen | «ulangan» TEKS: BUKAN ULANGAN, stiker gabut
4. Tinggal satu bangku yang kosong, punya Bimo, yang sekarang jaga warnet. Lalu terdengar orang jatuh dari pagar. "Aku cuma lewat."
   LAYAR: «satu bangku» kamera berhenti di meja kelima yang kosong | «Bimo» kursi kosong, label kecil BIMO | «orang jatuh» bunyi gedebuk (`stamp`), semua kepala menoleh ke pintu | «Aku cuma» Bimo seragam di pintu, terengah `lelah`, KOTAK Bimo: Aku cuma lewat., semua `sorak`, skor pojok
*(short outro)* Kalau boleh balik ke satu kelas sehari saja, kamu pilih kelas berapa, dan siapa yang duduk di sebelahmu?
   LAYAR: «Kalau boleh» kelas terisi, warna terang | «kelas berapa» TEKS: KELAS BERAPA? | «sebelahmu» satu meja kosong di sebelah Raka, `senang`

---

## Bab 11 — Bel Pak Jaya
*BULAN 9, sore yang sama. Kelas → lapangan liar → kantin → lapangan liar. Momen haru: tanpa stiker lucu, tanpa skor, musik lembut, bunyi bel dibiarkan berdengung.*

*(short)* Sekolah ini kosong sembilan bulan, tapi belnya tetap berbunyi setiap jam. Hari ini ketahuan siapa yang membunyikannya.
   LAYAR: «Sekolah ini» lapangan liar, rumput tinggi, tidak ada orang, label BULAN 9 | «belnya» bel berayun sendiri di layar (`bel_bunyi`), TEKS: TENG | «siapa» kamera turun pelan: palu, lalu lengan seragam putih
*(jembatan)* Baru saja Bimo duduk, dari lapangan terdengar bunyi yang membuat seisi kelas berhenti bernapas. Teng.
   LAYAR: «Bimo duduk» kelas berdebu, lima murid di meja masing-masing | «bunyi» semua berhenti bergerak | «Teng» TEKS: TENG, lima wajah `panik`
1. Di lapangan yang penuh rumput, Pak Jaya si penjaga sekolah memukul bel untuk sekolah yang kosong, tiap jam, sejak hari pertama.
   LAYAR: «Di lapangan» lapangan liar dari jauh, Pak Jaya kecil di samping bel | «Pak Jaya» Pak Jaya `bel` memukul sekali, label PAK JAYA | «kosong» kamera mundur, halaman kosong | «sejak hari» jam mundur BULAN 9 → HARI 1 lalu kembali, Pak Jaya memukul bel di setiap bulan (`tick`)
2. Waktu menoleh, dia melihat lima kepala di jendela kelas, dan tugasnya untuk pemanjat pagar sudah jelas. Tiup peluit.
   LAYAR: «menoleh» Pak Jaya berhenti, menoleh ke gedung | «lima kepala» lima murid muncul setinggi dada di jendela bawah, `panik` | «tugasnya» wajah besar Pak Jaya `biasa` | «Tiup» wajah besar Pak Jaya, peluit di dadanya, musik berhenti
3. Peluit itu sudah di bibirnya, lalu pelan-pelan dia turunkan, dan yang dia bunyikan malah bel istirahat.
   LAYAR: «bibirnya» hening, lima murid membeku di jendela | «pelan-pelan» wajah besar Pak Jaya `haru` | «bel istirahat» Pak Jaya `bel_haru` memukul tiga kali, TEKS: BEL ISTIRAHAT
4. Gerbang dibuka lima belas menit, lima murid lari ke kantin, dan Mang Ujang menyebut pesanan mereka sebelum ditanya.
   LAYAR: «Gerbang» peta, pagar terbuka (`pop`), TEKS: 15 MENIT | «lari» lima murid `lari` menyeberang ke kantin, musik masuk lembut | «Mang Ujang» kantin ramai, mata cilok hilang, KOTAK Mang Ujang: Pedas. Tanpa saus. Kuah dobel. | «sebelum ditanya» Mang Ujang `haru`, Raka dan Bimo `senang`
5. Raka bertanya kenapa belnya tidak pernah berhenti, dan Pak Jaya menjawab pelan. "Kalau berhenti, saya takut kalian tidak kembali."
   LAYAR: «Raka bertanya» lapangan liar sore, Raka seragam di samping Pak Jaya | «menjawab» Pak Jaya menatap lapangan, `haru` | «Kalau berhenti» KOTAK Pak Jaya: Kalau berhenti, saya takut kalian tidak kembali. | «tidak kembali» Raka `haru`, bel berdengung pelan, tanpa skor
*(short outro)* Besok kalau lewat pos penjaga sekolahmu, sapa dulu orangnya. Mungkin dia hafal langkahmu.
   LAYAR: «Besok» Pak Jaya di depan gerbang, berdiri rapi | «sapa» murid lewat dan melambai | «langkahmu» wajah besar Pak Jaya `senang`

---

## Bab 12 — Senin pertama `[SHORT: SKIP BAB INI]`
*BULAN 12 → SENIN. Peta → kamar → gerbang → kelas → kantin → rumah. Nada: lucu lagi. Skor akhir 5 : 5 SERI.*

*(jembatan)* Sejak itu sekolahnya tetap libur, tapi istirahatnya buka tiap hari, sebab kata Pak Jaya, spanduknya tidak melarang istirahat.
   LAYAR: «Sejak itu» peta, jam BULAN 9 → BULAN 12, tiap hari pagar terbuka sebentar lalu tertutup | «istirahatnya» murid lari ke kantin dan kembali (`crowd`) | «Kata Pak Jaya» Pak Jaya di depan spanduk, KOTAK Pak Jaya: Yang libur sekolahnya. | «melarang» zoom spanduk LIBUR 1 TAHUN
1. Senin pertama pun tiba, semua menunggu kokok jam lima, dan Jago memilih libur. Naya terlambat untuk pertama kalinya.
   LAYAR: «Senin» peta subuh, jam SENIN, spanduk diturunkan | «kokok» semua jendela rumah gelap, hening, `jangkrik` | «memilih libur» Jago `tidur` di bangku pangkalan, stiker pulas | «Naya» Naya seragam `lari_panik`, stiker kesiangan
2. Yang paling dulu sampai di gerbang malah Raka, bangku Bimo terisi lagi, dan cilok Mang Ujang habis sebelum sempat menatap siapa-siapa.
   LAYAR: «paling dulu» gerbang buka, Raka seragam sudah berdiri sendirian, Pak Jaya `senang` | «Bimo» kelas terisi, Bimo duduk di sebelah Raka, TEKS: MULAI DARI AWAL, PELAN-PELAN | «cilok» kantin ramai, tumpukan cilok habis (`kaching`) | «menatap» satu cilok polos tersisa, tanpa mata
3. Di rumah, Bu Lastri menikmati ketenangan yang dia tuntut berbulan-bulan. Sepuluh menit kemudian dia kangen.
   LAYAR: «Di rumah» ruang keluarga sepi, Bu Lastri duduk `senang` | «ketenangan» stiker santai | «Sepuluh menit» jam dinding maju (`tick`) | «kangen» wajah besar Bu Lastri `haru`, KOTAK Bu Lastri: Kok sepi, ya.
4. Jadi kenapa si juara rebahan memeluk seragamnya? Karena libur baru terasa libur kalau ada tempat untuk kembali.
   LAYAR: «Jadi kenapa» kilas hook: Raka `peluk` seragam di gerbang BULAN 3 | «seragamnya» Raka seragam di gerbang hari ini, pose berdiri di tempat yang sama | «terasa libur» skor besar 5 : 4, belum ditutup | «kembali» kartu kutipan: LIBUR ENAK KALAU ADA TEMPAT KEMBALI (`quote`)
5. Andi pulang paling lelah, sebab tutup teko yang dia cari setahun ternyata ada di atas tekonya.
   LAYAR: «Andi» peta, Andi berjalan ke gapura `lelah`, membawa sebungkus cilok | «tutup teko» TEKS: DICARI SETAHUN: TUTUP TEKO | «di atas» TEKS: ADA DI ATAS TEKO (`success`), Andi duduk `lelah`, stiker capek
6. Kalau kamu, kuat libur berapa lama sebelum kangen sekolah? Tulis angkanya di komentar.
   LAYAR: «Kalau kamu» kelas terisi menghadap penonton | «berapa lama» chip 1 MINGGU, 1 BULAN, 1 TAHUN (`pop` ×3) | «komentar» TEKS: TULIS ANGKANYA
7. Raka sendiri baru masuk dua jam pelajaran, lalu mengangkat tangan dengan wajah serius. "Kapan libur?"
   LAYAR: «Raka sendiri» kelas terisi, jam dinding maju dua jam (`tick`) | «mengangkat» Raka seragam mengangkat tangan (bingkai `sorak`), seisi kelas menoleh | «serius» wajah besar Raka `bosan` | «Kapan» KOTAK Raka: KAPAN LIBUR?, skor jadi 5 : 5 SERI, seisi kelas `sorak` seperti HARI 1, bel berbunyi

---

## Catatan ucapan (Gemini Charon, tanpa `--style`, dipercepat 1,2×)
- **Pola:** cerita = kalimat panjang mengalir; punchline dan ucapan tokoh = kalimat pendek yang berdiri sendiri, maksimal 1–2 patahan per baris. Bab 9–11 sengaja paling lembut.
- Kirim ke TTS hanya teks ucapan, tanpa nomor, penanda, dan baris LAYAR. Tanda kutip, titik, dan tanda tanya **dipertahankan**, karena dari situ jedanya. Jangan memakai titik-titik (…).
- Sudah ditulis seperti diucapkan: "pe er" = PR, "es em a" = SMA, "es de" = SD, "er te" = RT, "ha pe" = HP, "be pe es" = BPS, "eks" = X, "Unisef" = UNICEF. Di layar tetap ditulis PR, SMA, SD, BPS, X, UNICEF.
- "Teng." (Bab 11 jembatan) dan "Pe er." (Bab 2 jembatan) harus terdengar terpisah. Bila menempel, buat ulang baris itu saja.
- "Kalau berhenti, saya takut kalian tidak kembali." dibaca pelan, jangan didramatisir.

## Catatan fakta (rinci di `sekolah-libur.riset.md`)
- Bab 2 baris 3 → **F1** (sekitar 40 juta murid tercatat di Dapodik, Feb 2026).
- Bab 3 baris 3 → **F2** (jam tubuh ayam jago, 2013).
- Bab 8 baris 3 → **F3** (uang saku + transportasi 74,4% pengeluaran pendidikan SD–SMA, 2024).
- Bab 9 baris 3 → **F4** (kelas 4 SD tertinggal ±11 bulan, 2023 dibanding 2019).
- Bab 10 baris 3 → **F5** (51% kangen teman, jajak pendapat Juni 2020).
- Bab 12 baris 2, TEKS "MULAI DARI AWAL, PELAN-PELAN" → **F6** (dasar adegan, tidak diucapkan sebagai data).
- Selain itu semuanya cerita (ilustrasi).

## Aset dan suara
- Semua tokoh, latar, prop, dan stiker di baris LAYAR ada di `renders/aset_sekolah-libur.png` dan `renders/cast_sekolah-libur.png` atau `src/sprites-sekolah.js`. Yang disusun dari aset lama: meja kelima di kelas berdebu (prop meja diulang, Bab 10–11), banyak Dodo (sprite diulang, Bab 7), kepala murid di jendela (sprite dipotong, Bab 11).
- **Jangan bocorkan lelucon lewat latar:** kalender di kamar Raka sudah bertulis MINGGU, jadi di Bab 2–4 potong bingkainya atau tutupi. Kantin di peta memakai versi tanpa mata sampai Bab 7, versi bermata mulai Bab 8. Weker di kamar tetap rusak sejak Bab 3.
- Tidak ada gambar guru, warnet bagian dalam, dan teko, jadi ketiganya memang tidak ditampilkan. Bimo selalu di **depan** warnet.
- **SFX yang belum ada di pustaka bersama:** kokok ayam dan bel sekolah ("teng"). Bunyi bel penting untuk Bab 2 dan 11. Pengganti sementara: `notif` untuk bel, tanpa suara kokok.

## Statistik ucapan (dihitung skrip)
- Seluruh ucapan (long + short): 80 baris, rata-rata 114, terpendek 75, terpanjang 171 huruf; total 9109 huruf.
- Long saja: 62 baris, total **7151 huruf ucapan** → ±7.0 menit suara.
- Tempo **58,9 ms/huruf**, dihitung dari 83 rekaman Charon Baca Pikiran (audio jadi 1,2×). Ditambah 0,6 dtk per baris.
- **Durasi long ±8 menit:** ±8,0 menit bila jeda antar-bab ±1,8 dtk (usul Cakra di Gerbang B Baca Pikiran), ±8,3 menit bila jedanya selama draf Baca Pikiran.

| Bab | Baris (long) | Huruf | Long ±dtk | Short ±dtk |
|---|---|---|---|---|
| 1 | 3 | 258 | 17 | - |
| 2 | 5 | 573 | 37 | - |
| 3 | 5 | 539 | 35 | 42 |
| 4 | 5 | 583 | 37 | 45 |
| 5 | 5 | 556 | 36 | 43 |
| 6 | 5 | 573 | 37 | 44 |
| 7 | 5 | 624 | 40 | 46 |
| 8 | 5 | 632 | 40 | 49 |
| 9 | 5 | 643 | 41 | 48 |
| 10 | 5 | 604 | 39 | 46 |
| 11 | 6 | 692 | 44 | 51 |
| 12 | 8 | 874 | 56 | - |
