// ============================================================
//  "ANDAIKAN SEMUA NYAMUK HILANG DARI INDONESIA" — seri Andaikan
//  Naskah: stories/tanpa-nyamuk.naskah.md · skema: .plan.md · review: .review.md
//  Gaya: peta Kampung Rawa Indah (pusat) + adegan dekat tampak samping (porsi utama,
//  tokoh HD yang sama (andi + ny_*: src/sprites-nyamuk.js, pola src/sprites-hd.js) di peta & adegan dekat). Layar terbelah: kiri ADA NYAMUK, kanan TANPA NYAMUK.
//  Bab 1, 2, 11 khusus long (short: false). Short: Bab 3–10. Angka cerita = ilustrasi (diberi label).
// ============================================================
// id → [teks layar, teks ucapan, kata kunci, only]
const SP = {
  // bab 1 (hook, revisi 10 Des 2026: standar hook) — VO lama n1-* dihapus; semua kalimat draf
  "n1-1": ["Ngiiing… nyamuk mengerubungi Raka. Pop! Lenyap.", "Ngiiing... nyamuk mengerubungi Raka. Pop! Lenyap.", "NYAMUK *LENYAP*"],
  "n1-2": ["160 ribu kasus DBD setahun… nyaris nol.", "Seratus enam puluh ribu kasus de be de setahun... nyaris nol.", "*160 RIBU+* KASUS DBD → *0*"],
  "n1-3": ["Kabar baik? Tunggu dulu…", "Kabar baik? Tunggu dulu...", "*TUNGGU DULU…*"],
  "n1-4": ["Ikan, capung, burung, kelelawar… mereka makan apa?", "Ikan, capung, burung, kelelawar... mereka makan apa?", "MEREKA *MAKAN APA?*"],
  "n1-5": ["Andaikan… ayo kita lihat!", "Andaikan... ayo kita lihat!", "ANDAIKAN"],
  // bab 2
  "n2-j": ["Semuanya berawal dari satu kampung di tepi rawa.", "Semuanya berawal dari satu kampung di tepi rawa.", "", "long"],
  "n2-1": ["Ini Kampung Rawa Indah. Ada sawah, rawa, dan selokan.", "Ini Kampung Rawa Indah. Ada sawah, rawa, dan selokan.", "KAMPUNG *RAWA INDAH*"],
  "n2-2": ["Bulan Desember. Hujan turun hampir tiap sore.", "Bulan Desember. Hujan turun hampir tiap sore.", "MUSIM *HUJAN*"],
  "n2-3": ["Kata BMKG, puncaknya Desember sampai Februari.", "Kata be em ka ge, puncaknya Desember sampai Februari.", "PUNCAK HUJAN: *DES–FEB*"],
  "n2-4": ["Genangan air di mana-mana. Surga bagi jentik.", "Genangan air di mana-mana. Surga bagi jentik.", "GENANGAN = *SARANG*"],
  "n2-5": ["Ini Raka, 9 tahun. Langganan digigit nyamuk.", "Ini Raka, sembilan tahun. Langganan digigit nyamuk.", "RAKA · *9 TAHUN*"],
  "n2-6": ["Kakinya penuh bentol merah. \"Gatal, Bu!\"", "Kakinya penuh bentol merah. Gatal, Bu!", ""],
  "n2-7": ["Ibunya, Bu Ningsih, kader jumantik.", "Ibunya, Bu Ningsih, kader jumantik.", "BU NINGSIH · *JUMANTIK*"],
  "n2-8": ["Jumantik artinya juru pemantau jentik.", "Jumantik artinya juru pemantau jentik.", ""],
  "n2-9": ["Seminggu sekali, dia memeriksa bak mandi tetangga.", "Seminggu sekali, dia memeriksa bak mandi tetangga.", "CEK JENTIK *SEMINGGU SEKALI*"],
  "n2-10": ["Di sebelah rumah, Pak Tarno beternak ikan cupang.", "Di sebelah rumah, Pak Tarno beternak ikan cupang.", "PAK TARNO · *IKAN CUPANG*"],
  "n2-11": ["Di ujung jalan, Bidan Yuli menjaga puskesmas.", "Di ujung jalan, Bidan Yuli menjaga puskesmas.", "BIDAN *YULI*"],
  "n2-12": ["Malam ini, Andi menginap di rumah Raka.", "Malam ini, Andi menginap di rumah Raka.", "ANDI"],
  "n2-13": ["Ngiiing… Andi menepuk pipinya sendiri.", "Ngiiing... Andi menepuk pipinya sendiri.", "*PLAK!*"],
  "n2-14": ["\"Andai semua nyamuk hilang,\" gerutunya.", "Andai semua nyamuk hilang, gerutunya.", ""],
  "n2-15": ["Lalu dia tertidur. Dan keinginannya terkabul.", "Lalu dia tertidur. Dan keinginannya terkabul.", "KEINGINAN *TERKABUL*"],
  "n2-16": ["Paginya, Kampung Rawa Indah terbelah dua.", "Paginya, Kampung Rawa Indah terbelah dua.", "*ADA* NYAMUK vs *TANPA* NYAMUK"],
  // bab 3
  "n3-j": ["Malam berikutnya, Andi ingin membuktikan bedanya sendiri.", "Malam berikutnya, Andi ingin membuktikan bedanya sendiri.", "", "long"],
  "n3-s": ["Bayangkan tidur tanpa satu pun nyamuk. Senyenyak apa?", "Bayangkan tidur tanpa satu pun nyamuk. Senyenyak apa?", "TIDUR *TANPA NYAMUK*", "short"],
  "n3-1": ["Malam pertama. Dua kamar Raka, berdampingan.", "Malam pertama. Dua kamar Raka, berdampingan.", "MALAM *1*"],
  "n3-1s": ["Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk.", "Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk.", "*ADA* vs *TANPA*", "short"],
  "n3-2": ["Di sisi kiri, kelambu dipasang rapat.", "Di sisi kiri, kelambu dipasang rapat.", "*KELAMBU*"],
  "n3-3": ["Obat nyamuk bakar mengepul di sudut kamar.", "Obat nyamuk bakar mengepul di sudut kamar.", ""],
  "n3-4": ["Jendela ditutup. Kamar jadi gerah.", "Jendela ditutup. Kamar jadi gerah.", "*GERAH*"],
  "n3-5": ["Tetap saja, ngiiing… satu nyamuk lolos.", "Tetap saja, ngiiing... satu nyamuk lolos.", ""],
  "n3-6": ["Nyamuk melacak napas, bau badan, dan panas tubuh kita.", "Nyamuk melacak napas, bau badan, dan panas tubuh kita.", "NAPAS · BAU · *PANAS*"],
  "n3-7": ["Raka terbangun 3 kali, menggaruk kaki.", "Raka terbangun tiga kali, menggaruk kaki.", "BANGUN *3×*"],
  "n3-8": ["Di sisi kanan, jendela dibuka lebar.", "Di sisi kanan, jendela dibuka lebar.", "JENDELA *TERBUKA*"],
  "n3-9": ["Angin malam masuk. Tanpa kelambu, tanpa asap.", "Angin malam masuk. Tanpa kelambu, tanpa asap.", ""],
  "n3-10": ["Raka tidur pulas sampai azan subuh.", "Raka tidur pulas sampai azan subuh.", "TIDUR *PULAS*"],
  "n3-11": ["Andi malah tidur di teras. Tidak digigit sekali pun.", "Andi malah tidur di teras. Tidak digigit sekali pun.", "", "long"],
  "n3-12": ["Tidur nyenyak ternyata bisa sesederhana ini.", "Tidur nyenyak ternyata bisa sesederhana ini.", "Skor: TIDUR → *TANPA NYAMUK*"],
  "n3-o": ["Kamu tim kelambu, atau tim raket listrik?", "Kamu tim kelambu, atau tim raket listrik?", "TIM *KELAMBU*?", "short"],
  // bab 4
  "n4-j": ["Sebulan kemudian, Andi mampir ke puskesmas Bidan Yuli.", "Sebulan kemudian, Andi mampir ke puskesmas Bidan Yuli.", "", "long"],
  "n4-s": ["Bagaimana kalau demam berdarah hilang dari Indonesia?", "Bagaimana kalau demam berdarah hilang dari Indonesia?", "DBD *HILANG*?", "short"],
  "n4-1": ["Puncak musim hujan tiba.", "Puncak musim hujan tiba.", "BULAN *1*"],
  "n4-2": ["Inilah musim yang paling ditakuti Bidan Yuli.", "Inilah musim yang paling ditakuti Bidan Yuli.", ""],
  "n4-3": ["Januari sampai Oktober 2026 saja…", "Januari sampai Oktober dua ribu dua puluh enam saja...", "JAN–OKT *2026*"],
  "n4-4": ["…hampir 99 ribu orang kena DBD.", "...hampir sembilan puluh sembilan ribu orang kena de be de.", "*98.946* KASUS DBD"],
  "n4-5": ["265 orang meninggal.", "Dua ratus enam puluh lima orang meninggal.", "*265* MENINGGAL"],
  "n4-6": ["Di 2025, 6 dari 10 korban anak.", "Di dua ribu dua puluh lima, enam dari sepuluh korban anak.", "6 DARI 10 · *ANAK-ANAK*"],
  "n4-7": ["Anak-anak seumur Raka.", "Anak-anak seumur Raka.", "SEUMUR *RAKA*"],
  "n4-7s": ["Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk.", "Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk.", "*ADA* vs *TANPA*", "short"],
  "n4-8": ["Di sisi kiri, ranjang puskesmas penuh.", "Di sisi kiri, ranjang puskesmas penuh.", "RANJANG *PENUH*"],
  "n4-9": ["Demam tinggi, bintik merah, trombosit turun.", "Demam tinggi, bintik merah, trombosit turun.", "TROMBOSIT *TURUN*"],
  "n4-10": ["Penularnya nyamuk Aedes aegypti betina.", "Penularnya nyamuk a-é-des é-jip-ti betina.", "*AEDES AEGYPTI*"],
  "n4-11": ["Ia menggigit siang hari, terutama pagi dan sore.", "Ia menggigit siang hari, terutama pagi dan sore.", "MENGGIGIT *SIANG HARI*"],
  "n4-12": ["Di sisi kanan, ranjang DBD kosong.", "Di sisi kanan, ranjang de be de kosong.", "RANJANG *KOSONG*"],
  "n4-13": ["Bidan Yuli bisa fokus ke ibu hamil dan balita.", "Bidan Yuli bisa fokus ke ibu hamil dan balita.", ""],
  "n4-14": ["Tanpa nyamuk, rantai penularan DBD putus.", "Tanpa nyamuk, rantai penularan de be de putus.", "RANTAI *PUTUS*"],
  "n4-15": ["Andi melirik kaki Raka. Mulus, tanpa bentol.", "Andi melirik kaki Raka. Mulus, tanpa bentol.", "", "long"],
  "n4-16": ["Musim hujan tak lagi berarti musim demam berdarah.", "Musim hujan tak lagi berarti musim demam berdarah.", "Skor: KESEHATAN → *TANPA NYAMUK*"],
  "n4-o": ["Kamu pernah kena DBD? Cerita di kolom komentar.", "Kamu pernah kena de be de? Cerita di kolom komentar.", "PERNAH *KENA DBD*?", "short"],
  // bab 5
  "n5-j": ["Bidan Yuli lalu menunjuk peta Indonesia di dinding.", "Bidan Yuli lalu menunjuk peta Indonesia di dinding.", "", "long"],
  "n5-s": ["Hewan paling mematikan bukan harimau. Tapi nyamuk.", "Hewan paling mematikan bukan harimau. Tapi nyamuk.", "HEWAN *PALING MEMATIKAN*", "short"],
  "n5-1": ["\"Nyamuk tidak cuma membawa DBD,\" katanya.", "Nyamuk tidak cuma membawa de be de, katanya.", "BUKAN CUMA *DBD*", "long"],
  "n5-1s": ["Nyamuk tidak cuma membawa demam berdarah.", "Nyamuk tidak cuma membawa demam berdarah.", "BUKAN CUMA *DBD*", "short"],
  "n5-2": ["Ada malaria, dibawa nyamuk Anopheles.", "Ada malaria, dibawa nyamuk a-no-fe-les.", "*MALARIA* · ANOPHELES"],
  "n5-3": ["Di 2025, ada sekitar 700 ribu kasus.", "Di dua ribu dua puluh lima, ada tujuh ratus ribu kasus.", "*706.297* KASUS · 2025"],
  "n5-4": ["Kasus malaria itu naik sekitar 30%.", "Kasus malaria itu naik sekitar tiga puluh persen.", "NAIK *±30%*"],
  "n5-5": ["Sebagian karena pencarian kasus makin gencar.", "Sebagian karena pencarian kasus makin gencar.", "PENCARIAN *MAKIN AKTIF*"],
  "n5-6": ["95% di antaranya ada di Tanah Papua.", "Sembilan puluh lima persennya ada di Tanah Papua.", "*95%* DI TANAH PAPUA"],
  "n5-7": ["Ada juga kaki gajah dan chikungunya.", "Ada juga kaki gajah dan cikungunya.", "KAKI GAJAH · *CHIKUNGUNYA*"],
  "n5-8": ["Di seluruh dunia, malaria saja…", "Di seluruh dunia, malaria saja...", ""],
  "n5-9": ["…merenggut sekitar 600 ribu nyawa setahun.", "...merenggut sekitar enam ratus ribu nyawa setahun.", "±610.000 *NYAWA*/TAHUN"],
  "n5-10": ["Karena itu nyamuk dijuluki hewan paling mematikan.", "Karena itu nyamuk dijuluki hewan paling mematikan.", "HEWAN *PALING MEMATIKAN*"],
  "n5-10s": ["Kiri, dunia dengan nyamuk. Kanan, tanpa nyamuk.", "Kiri, dunia dengan nyamuk. Kanan, tanpa nyamuk.", "*ADA* vs *TANPA*", "short"],
  "n5-11": ["Di sisi kiri, petugas masih keliling memeriksa darah warga.", "Di sisi kiri, petugas masih keliling memeriksa darah warga.", "TES *DARAH*"],
  "n5-12": ["Kelambu dibagikan dari rumah ke rumah.", "Kelambu dibagikan dari rumah ke rumah.", "BAGI *KELAMBU*"],
  "n5-13": ["Di sisi kanan, malaria berhenti menular.", "Di sisi kanan, malaria berhenti menular.", "MALARIA *BERHENTI*"],
  "n5-14": ["Target bebas malaria tercapai lebih cepat.", "Target bebas malaria tercapai lebih cepat.", "TARGET *2030* ✓"],
  "n5-15": ["Andi membayangkan ratusan ribu orang tak lagi menggigil.", "Andi membayangkan ratusan ribu orang tak lagi menggigil.", "", "long"],
  "n5-16": ["Serangga sekecil ini, nyawa yang dipertaruhkan sebanyak itu.", "Serangga sekecil ini, nyawa yang dipertaruhkan sebanyak itu.", "Skor: NYAWA → *TANPA NYAMUK*"],
  "n5-o": ["Musuh paling berbahaya ternyata lebih kecil dari kuku.", "Musuh paling berbahaya ternyata lebih kecil dari kuku.", "LEBIH KECIL *DARI KUKU*", "short"],
  // bab 6
  "n6-j": ["Tiga bulan berlalu. Andi mendengar Pak Tarno menggerutu.", "Tiga bulan berlalu. Andi mendengar Pak Tarno menggerutu.", "", "long"],
  "n6-s": ["Nyamuk hilang. Kenapa peternak ikan ini malah pusing?", "Nyamuk hilang. Kenapa peternak ikan ini malah pusing?", "KOK *PUSING*?", "short"],
  "n6-1": ["Pak Tarno beternak ikan cupang di kolam kecil.", "Pak Tarno beternak ikan cupang di kolam kecil.", "IKAN *CUPANG*"],
  "n6-1s": ["Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk.", "Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk.", "*ADA* vs *TANPA*", "short"],
  "n6-2": ["Pakan favorit ikannya: jentik nyamuk.", "Pakan favorit ikannya: jentik nyamuk.", "PAKAN: *JENTIK*"],
  "n6-3": ["Gratis, masih hidup, dan disukai ikan.", "Gratis, masih hidup, dan disukai ikan.", ""],
  "n6-4": ["Di sisi kiri, Pak Tarno menyaring jentik dari parit.", "Di sisi kiri, Pak Tarno menyaring jentik dari parit.", "SARING *JENTIK*"],
  "n6-5": ["Ikannya gemuk, warnanya cerah.", "Ikannya gemuk, warnanya cerah.", "IKAN *SEHAT*"],
  "n6-6": ["Di sisi kanan, saringannya kosong.", "Di sisi kanan, saringannya kosong.", "SARINGAN *KOSONG*"],
  "n6-7": ["Pak Tarno terpaksa membeli cacing sutra dan kutu air.", "Pak Tarno terpaksa membeli cacing sutra dan kutu air.", "BELI *PAKAN*"],
  "n6-8": ["Ongkos pakannya naik.", "Ongkos pakannya naik.", "ONGKOS *NAIK*"],
  "n6-9": ["Di rawa, ikan kecil liar kehilangan sebagian makanannya.", "Di rawa, ikan kecil liar kehilangan sebagian makanannya.", ""],
  "n6-10": ["Nimfa capung, si pemburu jentik, ikut kehilangan mangsa.", "Nimfa capung, si pemburu jentik, ikut kehilangan mangsa.", "NIMFA *CAPUNG*"],
  "n6-11": ["Tapi kebanyakan pemangsa bisa ganti menu.", "Tapi kebanyakan pemangsa bisa ganti menu.", "GANTI *MENU*"],
  "n6-12": ["Bagi kelelawar yang diteliti, nyamuk cuma camilan kecil.", "Bagi kelelawar yang diteliti, nyamuk cuma camilan kecil.", "*<2%* (KELELAWAR YANG DITELITI)"],
  "n6-13": ["Banyak ahli menduga alam terguncang, tapi tak runtuh.", "Banyak ahli menduga alam terguncang, tapi tak runtuh.", "TERGUNCANG, *TAK RUNTUH*"],
  "n6-14": ["Andi ikut membantu Pak Tarno memberi makan ikannya.", "Andi ikut membantu Pak Tarno memberi makan ikannya.", "", "long"],
  "n6-15": ["Bagi Pak Tarno, jentik di parit ternyata rezeki.", "Bagi Pak Tarno, jentik di parit ternyata rezeki.", "Skor: KOLAM → *ADA NYAMUK*"],
  "n6-o": ["Ternyata jentik nyamuk punya penggemar setia.", "Ternyata jentik nyamuk punya penggemar setia.", "JENTIK *PUNYA FANS*", "short"],
  // bab 7
  "n7-j": ["Enam bulan kemudian, Andi dan Raka berjalan ke rawa.", "Enam bulan kemudian, Andi dan Raka berjalan ke rawa.", "", "long"],
  "n7-s": ["Nyamuk ternyata juga minum nektar bunga. Kamu tahu?", "Nyamuk ternyata juga minum nektar bunga. Kamu tahu?", "NYAMUK *MINUM NEKTAR*", "short"],
  "n7-1": ["Raka heran. \"Nyamuk itu makannya darah, kan?\"", "Raka heran. Nyamuk itu makannya darah, kan?", "MAKAN *DARAH*?"],
  "n7-2": ["Ternyata, nyamuk jantan dan betina sama-sama minum nektar.", "Ternyata, nyamuk jantan dan betina sama-sama minum nektar.", "*NEKTAR* BUNGA"],
  "n7-3": ["Darah hanya diisap betina, sebagai bekal bertelur.", "Darah hanya diisap betina, sebagai bekal bertelur.", "DARAH = BEKAL *TELUR*"],
  "n7-4": ["Sambil minum nektar, sebagian nyamuk membawa serbuk sari.", "Sambil minum nektar, sebagian nyamuk membawa serbuk sari.", "PENYERBUK *KECIL*"],
  "n7-5": ["Peneliti bahkan melihat nyamuk menyerbuki sejenis anggrek.", "Peneliti bahkan melihat nyamuk menyerbuki sejenis anggrek.", "NYAMUK + *ANGGREK*"],
  "n7-6": ["Di air, jentiknya ikut menyaring sisa daun dan kotoran.", "Di air, jentiknya ikut menyaring sisa daun dan kotoran.", "JENTIK = *PENYARING*"],
  "n7-6s": ["Lalu apa jadinya rawa tanpa nyamuk?", "Lalu apa jadinya rawa tanpa nyamuk?", "RAWA *TANPA NYAMUK*?", "short"],
  "n7-7": ["Di sisi kiri, rawa ramai: katak, capung, burung kecil.", "Di sisi kiri, rawa ramai: katak, capung, burung kecil.", "RAWA *RAMAI*"],
  "n7-8": ["Di sisi kanan, rawa terasa lebih sepi.", "Di sisi kanan, rawa terasa lebih sepi.", "RAWA *SEPI*"],
  "n7-9": ["Beberapa bunga kehilangan satu tamunya.", "Beberapa bunga kehilangan satu tamunya.", ""],
  "n7-10": ["Seberapa besar dampaknya? Ilmuwan masih berdebat.", "Seberapa besar dampaknya? Ilmuwan masih berdebat.", "ILMUWAN *BERDEBAT*"],
  "n7-11": ["Ada yang yakin serangga lain akan menggantikan.", "Ada yang yakin serangga lain akan menggantikan.", ""],
  "n7-12": ["Ada yang khawatir rantai makanan jadi goyah.", "Ada yang khawatir rantai makanan jadi goyah.", "RANTAI MAKANAN *GOYAH?*"],
  "n7-13": ["Oh ya, kabar \"tanpa nyamuk tak ada cokelat\" itu keliru.", "Oh ya, kabar tanpa nyamuk tak ada cokelat itu keliru.", "MITOS *COKELAT*"],
  "n7-14": ["Bunga kakao diserbuki agas, kerabat jauh nyamuk.", "Bunga kakao diserbuki agas, kerabat jauh nyamuk.", "KAKAO ← *AGAS*"],
  "n7-15": ["Andi menggaruk kepala. \"Jadi selama ini aku salah sangka.\"", "Andi menggaruk kepala. Jadi selama ini aku salah sangka.", "", "long"],
  "n7-16": ["Yang pasti, nyamuk bukan makhluk tanpa peran.", "Yang pasti, nyamuk bukan makhluk tanpa peran.", "Skor: ALAM → *ADA NYAMUK*"],
  "n7-o": ["Kalau bisa menghapus semua nyamuk, kamu mau?", "Kalau bisa menghapus semua nyamuk, kamu mau?", "HAPUS *ATAU* JANGAN?", "short"],
  // bab 8
  "n8-j": ["Setahun berlalu. Bu Ningsih membuka buku belanjanya.", "Setahun berlalu. Bu Ningsih membuka buku belanjanya.", "", "long"],
  "n8-s": ["Berapa uang yang kamu habiskan untuk nyamuk setahun?", "Berapa uang yang kamu habiskan untuk nyamuk setahun?", "BIAYA *NYAMUK*/TAHUN?", "short"],
  "n8-1": ["Bu Ningsih menghitung belanja anti-nyamuk setahun.", "Bu Ningsih menghitung belanja anti-nyamuk setahun.", "TAHUN *1*"],
  "n8-1s": ["Kiri, rumah dengan nyamuk. Kanan, tanpa nyamuk.", "Kiri, rumah dengan nyamuk. Kanan, tanpa nyamuk.", "*ADA* vs *TANPA*", "short"],
  "n8-2": ["Obat nyamuk bakar, dua kotak sebulan.", "Obat nyamuk bakar, dua kotak sebulan.", ""],
  "n8-3": ["Losion anti-nyamuk untuk Raka.", "Losion anti-nyamuk untuk Raka.", ""],
  "n8-4": ["Semprotan, raket listrik, dan kelambu baru.", "Semprotan, raket listrik, dan kelambu baru.", ""],
  "n8-5": ["Totalnya hampir Rp900 ribu setahun.", "Totalnya hampir sembilan ratus ribu rupiah setahun.", "±Rp900 RIBU/TAHUN"],
  "n8-6": ["Itu belum termasuk biaya kalau ada yang kena DBD.", "Itu belum termasuk biaya kalau ada yang kena de be de.", ""],
  "n8-7": ["Beban dengue nasional ditaksir ratusan juta dolar setahun.", "Beban deng-gi nasional ditaksir ratusan juta dolar setahun.", "RATUSAN JUTA *DOLAR*"],
  "n8-8": ["Untuk obat, rawat inap, dan hari kerja yang hilang.", "Untuk obat, rawat inap, dan hari kerja yang hilang.", ""],
  "n8-9": ["Di sisi kanan, struknya nol.", "Di sisi kanan, struknya nol.", "STRUK *Rp0*"],
  "n8-10": ["Uangnya dipakai membeli sepatu sekolah Raka.", "Uangnya dipakai membeli sepatu sekolah Raka.", "SEPATU *BARU*"],
  "n8-11": ["Andi menghitung: satu kampung, satu kota, satu negara.", "Andi menghitung: satu kampung, satu kota, satu negara.", "", "long"],
  "n8-12": ["Nyamuk itu kecil, tapi tagihannya besar.", "Nyamuk itu kecil, tapi tagihannya besar.", "Skor: DOMPET → *TANPA NYAMUK*"],
  "n8-o": ["Coba hitung belanja anti-nyamuk di rumahmu. Berapa?", "Coba hitung belanja anti-nyamuk di rumahmu. Berapa?", "HITUNG *PUNYAMU*", "short"],
  // bab 9
  "n9-j": ["Papan skor jelas: tanpa nyamuk menang. Tapi Andi ragu.", "Papan skor jelas: tanpa nyamuk menang. Tapi Andi ragu.", "", "long"],
  "n9-s": ["Semua nyamuk itu jahat? Ternyata tidak.", "Semua nyamuk itu jahat? Ternyata tidak.", "SEMUA *JAHAT*?", "short"],
  "n9-1": ["Andi bertanya ke Bidan Yuli, \"Semua nyamuk berbahaya?\"", "Andi bertanya ke Bidan Yuli, Semua nyamuk berbahaya?", ""],
  "n9-2": ["Jawabannya: tidak.", "Jawabannya: tidak.", "*TIDAK*"],
  "n9-3": ["Di dunia ada sekitar 3.500 jenis nyamuk.", "Di dunia ada sekitar tiga ribu lima ratus jenis nyamuk.", "±3.500 *JENIS*"],
  "n9-4": ["Yang terbukti menularkan penyakit ke manusia…", "Yang terbukti menularkan penyakit ke manusia...", "TERBUKTI *MENULARKAN*"],
  "n9-5": ["…kurang dari 100 jenis. Sekitar 2,5%.", "...kurang dari seratus jenis. Sekitar dua setengah persen.", "*88 JENIS* · ±2,5%"],
  "n9-6": ["Dan yang menggigit hanya nyamuk betina.", "Dan yang menggigit hanya nyamuk betina.", "HANYA *BETINA*"],
  "n9-7": ["Jadi, musuh kita bukan semua nyamuk.", "Jadi, musuh kita bukan semua nyamuk.", "BUKAN *SEMUA NYAMUK*"],
  "n9-8": ["Musuh kita segelintir, seperti Aedes dan Anopheles.", "Musuh kita segelintir, seperti a-é-des dan a-no-fe-les.", "*AEDES* · *ANOPHELES*"],
  "n9-9": ["Sayangnya, Aedes justru betah di sekitar rumah kita.", "Sayangnya, a-é-des justru betah di sekitar rumah kita.", "BETAH *DI RUMAH KITA*"],
  "n9-10": ["Menghapus semuanya seperti membongkar rumah demi satu tikus.", "Menghapus semuanya seperti membongkar rumah demi satu tikus.", "SALAH *SASARAN*"],
  "n9-11": ["Lagi pula, belum ada cara memusnahkan semuanya.", "Lagi pula, belum ada cara memusnahkan semuanya.", "", "long"],
  "n9-o": ["Jenisnya sedikit, tapi tinggal di rumah kita. Tetap waspada!", "Jenisnya sedikit, tapi tinggal di rumah kita. Tetap waspada!", "TETAP *WASPADA*", "short"],
  // bab 10
  "n10-j": ["Andi terbangun di kamar Raka. Ngiiing… nyamuknya kembali.", "Andi terbangun di kamar Raka. Ngiiing... nyamuknya kembali.", "", "long"],
  "n10-s": ["Indonesia melawan DBD dengan… nyamuk juga.", "Indonesia melawan de be de dengan... nyamuk juga.", "LAWAN NYAMUK *DENGAN NYAMUK*", "short"],
  "n10-1": ["Kali ini Andi tidak menggerutu. Dia ingat sesuatu.", "Kali ini Andi tidak menggerutu. Dia ingat sesuatu.", "", "long"],
  "n10-2": ["Jawabannya datang dari Yogyakarta.", "Jawabannya datang dari Yogyakarta.", "*YOGYAKARTA*"],
  "n10-3": ["Peneliti menitipkan bakteri Wolbachia ke nyamuk Aedes.", "Peneliti menitipkan bakteri wol-ba-ki-a ke nyamuk a-é-des.", "*WOLBACHIA*"],
  "n10-4": ["Bakteri alami ini ada di lebih dari separuh jenis serangga.", "Bakteri alami ini ada di lebih dari separuh jenis serangga.", "ADA DI *>50%* SERANGGA"],
  "n10-5": ["Bukan rekayasa genetik.", "Bukan rekayasa genetik.", "BUKAN *REKAYASA GENETIK*"],
  "n10-6": ["Wolbachia menghambat virus dengue di tubuh nyamuk.", "Wol-ba-ki-a menghambat virus deng-gi di tubuh nyamuk.", "VIRUS *TERHAMBAT*"],
  "n10-7": ["Nyamuknya tetap ada. Tapi sulit menularkan DBD.", "Nyamuknya tetap ada. Tapi sulit menularkan de be de.", "NYAMUK *ADA* · DBD *TURUN*"],
  "n10-8": ["Di Yogyakarta, kasus dengue turun 77%.", "Di Yogyakarta, kasus deng-gi turun tujuh puluh tujuh persen.", "KASUS *−77%* (uji 2021)"],
  "n10-9": ["Pasien yang dirawat turun 86%.", "Pasien yang dirawat turun delapan puluh enam persen.", "RAWAT INAP *−86%*"],
  "n10-10": ["Kini dipakai di 5 kota lagi, sekitar 7 juta warga.", "Kini dipakai di lima kota lagi, sekitar tujuh juta warga.", "5 KOTA · *±7 JUTA WARGA*"],
  "n10-11": ["Peneliti BRIN juga menguji nyamuk jantan yang dimandulkan.", "Peneliti brin juga menguji nyamuk jantan yang dimandulkan.", "JANTAN *MANDUL*", "long"],
  "n10-12": ["Lalu Bu Ningsih? Dia tetap jumantik.", "Lalu Bu Ningsih? Dia tetap jumantik.", "JUMANTIK *TETAP JALAN*"],
  "n10-13": ["3M Plus: menguras, menutup, mendaur ulang.", "Tiga em plus: menguras, menutup, mendaur ulang.", "*3M PLUS*"],
  "n10-14": ["Plusnya, antara lain memelihara ikan pemakan jentik.", "Plusnya, antara lain memelihara ikan pemakan jentik.", "+ IKAN *PEMAKAN JENTIK*"],
  "n10-15": ["Pak Tarno tertawa. \"Berarti cupang saya pahlawan!\"", "Pak Tarno tertawa. Berarti cupang saya pahlawan!", "CUPANG *PAHLAWAN*"],
  "n10-16": ["Targetnya: nol kematian dengue di 2030.", "Targetnya: nol kematian deng-gi di dua ribu tiga puluh.", "NOL KEMATIAN · *2030*"],
  "n10-17": ["Bukan dimusnahkan. Tapi dijinakkan.", "Bukan dimusnahkan. Tapi dijinakkan.", "*DIJINAKKAN*"],
  "n10-o": ["Di kotamu sudah ada nyamuk Wolbachia? Tulis di komentar!", "Di kotamu sudah ada nyamuk wol-ba-ki-a? Tulis di komentar!", "KOTAMU *SUDAH*?", "short"],
  // bab 11
  "n11-j": ["Pagi itu, Andi ikut Bu Ningsih keliling memeriksa jentik.", "Pagi itu, Andi ikut Bu Ningsih keliling memeriksa jentik.", "", "long"],
  "n11-1": ["Kampung Rawa Indah kembali seperti biasa.", "Kampung Rawa Indah kembali seperti biasa.", "KEMBALI *NYATA*"],
  "n11-2": ["Di dunia andaian, tanpa nyamuk menang 4 lawan 2.", "Di dunia andaian, tanpa nyamuk menang empat lawan dua.", "SKOR AKHIR: TANPA *4* : *2* ADA"],
  "n11-3": ["Tidur nyenyak, ranjang kosong, dompet aman.", "Tidur nyenyak, ranjang kosong, dompet aman.", ""],
  "n11-4": ["Tapi kolam, rawa, dan bunga ikut membayar harganya.", "Tapi kolam, rawa, dan bunga ikut membayar harganya.", "ALAM *IKUT MEMBAYAR*"],
  "n11-5": ["Ternyata yang kita butuhkan bukan dunia tanpa nyamuk.", "Ternyata yang kita butuhkan bukan dunia tanpa nyamuk.", "BUKAN *TANPA NYAMUK*"],
  "n11-6": ["Tapi dunia tanpa DBD dan malaria.", "Tapi dunia tanpa de be de dan malaria.", "TAPI *TANPA DBD & MALARIA*"],
  "n11-7": ["Untuk DBD, mulai dari bak mandi di rumahmu.", "Untuk de be de, mulai dari bak mandi di rumahmu.", "MULAI *DARI BAK MANDI*"],
  "n11-8": ["Raka menutup tempayan. Andi menguras bak mandi.", "Raka menutup tempayan. Andi menguras bak mandi.", ""],
  "n11-9": ["Kamu pilih dunia yang mana? Tulis di kolom komentar.", "Kamu pilih dunia yang mana? Tulis di kolom komentar.", "PILIH *DUNIAMU*"],
  "n11-10": ["Andaikan… kita mulai malam ini.", "Andaikan... kita mulai malam ini.", "ANDAIKAN…"],
};

const VERT = typeof location !== 'undefined' && location.hash.split('--')[1] === 'v';
const R = x => x + 192;
const ADA = '#c8452f', TANPA = '#1f8f86', NAVY = '#29366f', MALAM = '#0b0f2a';
const TAGS = { tags: ['ADA NYAMUK', 'TANPA NYAMUK'], tagColors: [ADA, TANPA] };
const TS = 1.15, TK = 0.85;                       // skala tokoh HD di adegan dekat (dewasa / Raka 9 th); bingkai HD 12x16 → ±18 px dunia
const NOTE = 'Simulasi · ilustrasi';

// kata kunci otomatis: muncul saat kata pertamanya diucapkan
function kwCue(id) {
  const kw = SP[id][2]; if (!kw || /^Skor:/.test(kw)) return [];
  const sp = SP[id][1].toLowerCase(), words = kw.replace(/[*·:→←=+<>±%()\[\]?!…]/g, ' ').toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const w = words.find(x => sp.includes(x));
  return [{ at: w || 0, kw }];
}
const C = (id, cues = []) => ({ caption: SP[id][0], vo: id, speak: SP[id][1], cues: cues.some(c => 'kw' in c) ? cues : [...kwCue(id), ...cues] });
// satu kalimat + aksi visual serentak (vis = langkah/daftar langkah); only dari naskah ikut otomatis
const L = (id, vis = [], cues = [], extra = {}) => {
  const st = { together: [...[].concat(vis), C(id, cues)], ...extra };
  if (SP[id][3] && !st.only) st.only = SP[id][3];
  return st;
};
const cam = (x, y, zoom, dur = 1000, side) => ({ camera: { x, y, zoom }, dur, ease: 'Sine.easeInOut', ...(side ? { side } : {}) });
const camL = (x, y, zH, zV = zH, dur) => cam(x, y, VERT ? zV : zH, dur);
const camR = (x, y, zH, zV = zH * 0.85, dur) => cam(R(x), y, VERT ? zV : zH, dur, 'right');
const SKOR = [['Tidur', 'B'], ['Kesehatan', 'B'], ['Nyawa', 'B'], ['Kolam', 'A'], ['Alam', 'A'], ['Dompet', 'B']];
const skor = n => ({ at: 0.4, score: SKOR.slice(0, n), corner: true, dur: 1900 });
const mug = (face, name, color, extra = {}) => ({ mug: face, name, color, life: 1900, ...extra });
// 9:16: kamera di tokoh (bukan di tengah ruang)
const v = (h, t) => VERT ? t : h;
const kiri = { focus: 'left' }, kanan = { focus: 'right' }, dua = { focus: 'both' };

// ---------- PETA KAMPUNG RAWA INDAH (tempat pusat, tampak atas) ----------
// Jalan utama y 44, jalan desa x 96 ke rawa. Rumah Raka (108,62), rumah & kolam Pak Tarno (130,60/134,72),
// puskesmas Bidan Yuli di ujung jalan (34,36), sekolah (156,34), pos ronda (84,50), rawa kiri bawah, sawah kanan bawah.
const RAWA_MAP = {
  roads: [[0, 44, 192, 44], [96, 22, 96, 80]],
  paths: [[96, 66, 140, 66], [40, 44, 40, 72], [150, 44, 150, 78]],
  dirt: [[0, 47, 192, 1, '#3a6a8a'], [0, 76, 70, 32, '#2f6f6a'], [70, 84, 10, 24, '#2f6f6a'], [0, 76, 70, 1, '#5aa89a'], [95, 80, 3, 6, '#c9b98a']],
};
const pohon = (pts, dx) => pts.map(([x, y]) => ({ sprite: 'pohon_top', x: x + dx, y }));
const petaProps = (dx = 0, s = 'A') => [
  ...[10, 24, 52, 66, 120, 134, 176, 188].map((x, i) => ({ sprite: `rumah_top_${i % 4}`, x: x + dx, y: 28 })),
  { id: s + 'pusk', sprite: 'puskesmas_top', x: 22 + dx, y: 41 },
  { id: s + 'sekolah', sprite: 'sekolah_top', x: 166 + dx, y: 40 },
  { id: s + 'pos', sprite: 'nyp_pos_top', x: 84 + dx, y: 54 },
  { id: s + 'rumahRaka', sprite: 'rumah_top_0', x: 110 + dx, y: 63 },
  { id: s + 'rumahTarno', sprite: 'rumah_top_2', x: 128 + dx, y: 60 },
  { id: s + 'kolam', sprite: 'nyp_kolam_top', x: 132 + dx, y: 78 },
  ...[[56, 60], [70, 62], [62, 72], [168, 60], [182, 62]].map(([x, y], i) => ({ sprite: `rumah_top_${(i + 1) % 4}`, x: x + dx, y })),
  ...[[150, 92], [174, 92], [150, 106], [174, 106], [118, 100]].map(([x, y], i) => ({ id: `${s}sw${i}`, sprite: 'sawah_top_subur', x: x + dx, y })),
  ...[[12, 86], [30, 94], [48, 84], [22, 102], [58, 98]].map(([x, y]) => ({ sprite: 'nyp_teratai_top', x: x + dx, y })),
  ...[[4, 80], [40, 80], [64, 92], [8, 106], [66, 106], [34, 106]].map(([x, y]) => ({ sprite: 'nyp_rumput_top', x: x + dx, y })),
  ...[[30, 50], [104, 50], [150, 50], [84, 72], [46, 66], [164, 72], [118, 86]].map(([x, y], i) => ({ id: `${s}g${i}`, sprite: 'nyp_genangan', x: x + dx, y, hidden: true })),
  ...pohon([[4, 56], [88, 30], [104, 30], [144, 28], [78, 92], [100, 96], [190, 76]], dx),
];
const WARGA = ['warga', 'warga2', 'girl', 'boy', 'kid', 'grandpa'];
const topTokoh = (k, x, y, ex = {}) => ({ id: k, sprite: k === 'andi' ? 'andi' : `ny_${k}`, x, y, scale: k === 'raka' ? 0.42 : 0.5, ...ex });   // tokoh HD yang sama dengan adegan dekat
// peta tunggal (dunia nyata / sebelum terbelah)
const peta = (steps, o = {}) => ({
  transition: o.transition ?? 'clouds', sky: 'map', map: RAWA_MAP, noClouds: true, clock: o.clock, note: NOTE,
  camera: o.camera || { x: 96, y: 60, zoom: VERT ? 1.15 : 1.1 },
  props: [...petaProps(), ...(o.props || [])], actors: o.actors || [],
  walkers: { n: o.walkers ?? 10, sprites: WARGA, scale: 0.45 }, only: o.only, steps,
});
// peta terbelah (dunia andaian): kiri ADA, kanan TANPA
const petaBelah = (steps, o = {}) => ({
  transition: o.transition ?? 'clouds', sky: 'map', map: RAWA_MAP, mapB: RAWA_MAP, split: true, focus: o.focus || 'both', ...TAGS, noClouds: true,
  clock: o.clock, note: NOTE,
  camera: o.camera || { x: 96, y: 60, zoom: 1.1 }, cameraB: o.cameraB || { x: R(96), y: 60, zoom: 1.1 },
  props: [...petaProps(0, 'A'), ...petaProps(192, 'B'), ...(o.props || [])], actors: o.actors || [],
  walkers: { n: [8, 8], sprites: WARGA, scale: 0.45 }, only: o.only, endPause: o.endPause, steps,
});
const genangan = (s, at = 0) => [0, 1, 2, 3, 4, 5, 6].map(i => ({ at, pop: `${s}g${i}` }));

// ---------- ADEGAN DEKAT: KAMAR RAKA (tampak samping) ----------
// Dipan di tengah (x 104), jendela kiri, obat nyamuk bakar di sudut (A). Raka tidur = sprite cast diputar (prop),
// Raka duduk/bangun = aktor ny_raka. Kamar kanan (B): jendela terbuka, tanpa kelambu, tanpa asap.
const kamarProps = (dx, s, buka) => [
  { id: s + 'jendela', sprite: buka ? 'jendela_buka' : 'jendela_tutup', x: 56 + dx, y: 82, scale: 0.42, depth: 2 },
  { id: s + 'dipan', sprite: 'nyp_dipan', x: 104 + dx, y: 101, depth: 6 },
  { id: s + 'rakaTidur', sprite: 'ny_raka_tidur', x: 106 + dx, y: 94, scale: TK, angle: -90, depth: 7 },
  { sprite: 'lampu_gantung', x: 104 + dx, y: 40, depth: 3, scale: 0.8 },
  { sprite: 'jam_dinding', x: 150 + dx, y: 60, depth: 2 },
];
const kamar = (steps, o = {}) => ({
  transition: o.transition ?? 'clouds', vGeser: 0.09, sky: 'rumah', split: o.split !== false, focus: o.focus || 'both', ...(o.split !== false ? TAGS : {}),
  clock: o.clock || 'MALAM 1', note: NOTE,
  camera: { x: 104, y: 80, zoom: VERT ? 1.5 : 1.6 }, cameraB: { x: R(104), y: 80, zoom: VERT ? 1.5 : 1.6 },
  props: [
    ...kamarProps(0, 'A', false),
    { id: 'Akelambu', sprite: 'nyp_kelambu', x: 104, y: 101, depth: 9, hidden: true },
    { id: 'Aspiral', sprite: 'nyp_spiral', x: 150, y: 101, depth: 8, smoke: { dy: -5, every: 260 } },
    { id: 'Anyamuk', anim: 'ny_nyamuk_betina', sprite: 'ny_nyamuk_betina', x: 30, y: 62, scale: 0.3, depth: 40 },
    ...(o.split !== false ? [...kamarProps(192, 'B', true),
      { id: 'Btirai', sprite: 'nyp_tirai', x: R(56), y: 82, scale: 0.42, depth: 3 }] : []),
    ...(o.props || []),
  ],
  actors: [
    { id: 'rakaA', sprite: 'ny_raka', x: 112, y: 101, scale: TK, hidden: true, face: 'left' },
    { id: 'andiA', sprite: 'andi', x: 170, y: 101, scale: TS, face: 'left', hidden: !o.andi },
    ...(o.split !== false ? [{ id: 'andiB', sprite: 'andi', x: R(178), y: 101, scale: TS, face: 'left', hidden: true }] : []),
    ...(o.actors || []),
  ],
  steps,
});

// ---------- ADEGAN DEKAT: PUSKESMAS BIDAN YULI ----------
const puskProps = (dx, s, isi) => [
  { sprite: 'nyp_poster_peta', x: 150 + dx, y: 70, depth: 2 },
  ...[40, 78, 116].map((x, i) => ({ id: `${s}r${i}`, sprite: isi ? 'nyp_ranjang_isi' : 'nyp_ranjang', x: x + dx, y: 101, depth: 6 })),
  ...(isi ? [56, 94, 132].map((x, i) => ({ id: `${s}inf${i}`, sprite: 'nyp_infus', x: x + dx - 2, y: 101, depth: 5 })) : []),
  { sprite: 'jendela_buka', x: 22 + dx, y: 70, scale: 0.36, depth: 2 },
  { sprite: 'nyp_tirai', x: 22 + dx, y: 70, scale: 0.36, depth: 3 },
  { sprite: 'kalender', x: 186 + dx, y: 62, scale: 0.6, depth: 2 }, { sprite: 'timbangan', x: 186 + dx, y: 101, depth: 4 },
  { sprite: 'lampu_gantung', x: 96 + dx, y: 40, depth: 3, scale: 0.8 },
];
const puskesmas = (steps, o = {}) => ({
  transition: o.transition ?? 'clouds', vGeser: 0.09, sky: 'rumah', split: o.split !== false, focus: o.focus || 'both', ...(o.split !== false ? TAGS : {}),
  clock: o.clock, note: NOTE,
  camera: { x: 96, y: 80, zoom: VERT ? 1.4 : 1.5 }, cameraB: { x: R(96), y: 80, zoom: VERT ? 1.4 : 1.5 },
  props: [...puskProps(0, 'A', o.split !== false), ...(o.split !== false ? puskProps(192, 'B', false) : []), ...(o.props || [])],
  actors: [
    { id: 'yuliA', sprite: 'ny_yuli', x: 166, y: 101, scale: TS, face: 'left' },
    ...(o.split !== false ? [{ id: 'yuliB', sprite: 'ny_yuli', x: R(166), y: 101, scale: TS, face: 'left' }] : []),
    ...(o.actors || []),
  ],
  steps,
});

// ---------- ADEGAN DEKAT: KOLAM & PARIT PAK TARNO ----------
const kolamProps = (dx, s) => [
  { sprite: 'house', x: 30 + dx, y: 101, scale: 1.6, depth: 1 },
  { sprite: 'tree', x: 176 + dx, depth: 1 }, { sprite: 'bush', x: 160 + dx, depth: 2 },
  { sprite: 'table', x: 70 + dx, y: 101, depth: 3 },
  { id: s + 'rak', sprite: 'nyp_rak_toples', x: 70 + dx, y: 95, depth: 4 },
  ...[56, 64, 72, 80].map((x, i) => ({ id: `${s}tp${i}`, sprite: i % 2 ? 'nyp_toples_b' : 'nyp_toples', x: x + dx, y: 93.5, depth: 5 })),
  { id: s + 'kolam', sprite: 'nyp_kolam', x: 120 + dx, y: 101, depth: 4 },
  { id: s + 'parit', sprite: 'nyp_parit', x: 150 + dx, y: 107, depth: 20 },
];
const kolam = (steps, o = {}) => ({
  transition: o.transition ?? 'clouds', vGeser: 0.09, sky: 'day', split: true, focus: 'both', ...TAGS, clock: o.clock || 'BULAN 3', note: NOTE,
  camera: { x: 110, y: 82, zoom: VERT ? 1.5 : 1.6 }, cameraB: { x: R(110), y: 82, zoom: VERT ? 1.5 : 1.6 },
  props: [
    ...kolamProps(0, 'A'), ...kolamProps(192, 'B'),
    ...[134, 146, 158, 170].map((x, i) => ({ id: 'Ajt' + i, anim: 'ny_jentik', sprite: 'ny_jentik', x, y: 108, scale: 0.3, depth: 21 })),
    { id: 'Asar', sprite: 'nyp_saringan', x: 171, y: 98, depth: 30, hidden: true },
    { id: 'Bsar', sprite: 'nyp_saringan_kosong', x: R(171), y: 98, depth: 30, hidden: true },
    { id: 'Bcacing', sprite: 'nyp_cacing', x: R(86), y: 101, depth: 30, hidden: true },
    { id: 'Bkutu', sprite: 'nyp_toples_b', x: R(114), y: 101, depth: 30, hidden: true },
    ...(o.props || []),
  ],
  actors: [
    { id: 'tarnoA', sprite: 'ny_tarno', x: 100, y: 101, scale: TS },
    { id: 'tarnoB', sprite: 'ny_tarno', x: R(100), y: 101, scale: TS },
    { id: 'andiA', sprite: 'andi', x: -12, y: 101, scale: TS, hidden: true },
    { id: 'andiB', sprite: 'andi', x: R(-12), y: 101, scale: TS, hidden: true },
  ],
  steps,
});

// ---------- ADEGAN DEKAT: RAWA (tampak samping) ----------
const rawaProps = (dx, s, ramai) => [
  { sprite: 'tree', x: 20 + dx, depth: 1, scale: 1.2 }, { sprite: 'tree', x: 182 + dx, depth: 1 },
  { sprite: 'nyp_air_rawa', x: 110 + dx, y: 109, depth: 20 },
  ...[60, 94, 150, 176].map((x, i) => ({ sprite: 'nyp_rumput_rawa', x: x + dx, y: 101, depth: 8 + i * 0.1 })),
  ...[[86, 101], [124, 101], [160, 101]].map(([x, y], i) => ({ id: `${s}bunga${i}`, sprite: 'nyp_bunga_rawa', x: x + dx, y, depth: 9 })),
  { id: s + 'anggrek', sprite: 'nyp_anggrek', x: 140 + dx, y: 101, depth: 9 },
  ...[[100, 101.5], [140, 102], [168, 101.5]].map(([x, y]) => ({ sprite: 'nyp_teratai', x: x + dx, y, depth: 21 })),
  ...(ramai ? [
    { id: s + 'katak', sprite: 'nyp_katak', x: 112 + dx, y: 101, depth: 22 },
    { id: s + 'capung', sprite: 'nyp_capung', x: 70 + dx, y: 74, depth: 30, float: true },
    { id: s + 'capung2', sprite: 'nyp_capung', x: 164 + dx, y: 66, depth: 30, float: true, flip: true },
    { id: s + 'nyJantan', anim: 'ny_nyamuk_jantan', sprite: 'ny_nyamuk_jantan', x: 128, y: 86, scale: 0.3, depth: 31 },
    { id: s + 'nyBetina', anim: 'ny_nyamuk_betina', sprite: 'ny_nyamuk_betina', x: 40, y: 70, scale: 0.3, depth: 31 },
    ...[120, 136].map((x, i) => ({ id: `${s}jt${i}`, anim: 'ny_jentik', sprite: 'ny_jentik', x, y: 108, scale: 0.3, depth: 22 })),
  ] : []),
];
const rawa = (steps, o = {}) => ({
  transition: o.transition ?? 'clouds', vGeser: 0.09, sky: 'dawn', split: true, focus: 'both', ...TAGS, clock: o.clock || 'BULAN 6', note: NOTE,
  camera: { x: 110, y: 82, zoom: VERT ? 1.5 : 1.6 }, cameraB: { x: R(110), y: 82, zoom: VERT ? 1.5 : 1.6 },
  props: [...rawaProps(0, 'A', true), ...rawaProps(192, 'B', false),
    ...[0, 1, 2].map(i => ({ id: 'serbuk' + i, sprite: 'nyp_serbuk', x: 126 + i * 2, y: 84 + i, depth: 32, hidden: true })), ...(o.props || [])],
  actors: [
    { id: 'andiA', sprite: 'andi', x: -10, y: 101, scale: TS }, { id: 'rakaA', sprite: 'ny_raka', x: -24, y: 101, scale: TK },
    { id: 'andiB', sprite: 'andi', x: R(100), y: 101, scale: TS }, { id: 'rakaB', sprite: 'ny_raka', x: R(86), y: 101, scale: TK },
  ],
  steps,
});

// ---------- ADEGAN DEKAT: RUANG MAKAN RUMAH RAKA ----------
const makanProps = (dx, s) => [
  { sprite: 'jendela_malam', x: 30 + dx, y: 70, depth: 2 }, { sprite: 'kalender', x: 150 + dx, y: 62, scale: 0.6, depth: 2 },
  { sprite: 'lampu_gantung', x: 100 + dx, y: 40, depth: 31 },
  { sprite: 'meja_makan', x: 100 + dx, y: 106, depth: 12 },
  { id: s + 'buku', sprite: 'nyp_buku_belanja', x: 92 + dx, y: 92, depth: 13 }, { id: s + 'kalk', sprite: 'kalkulator', x: 106 + dx, y: 92, scale: 0.9, depth: 13 },
];
const makan = (steps, o = {}) => ({
  transition: o.transition ?? 'clouds', vGeser: 0.09, sky: 'rumah', split: true, focus: 'both', ...TAGS, clock: 'TAHUN 1', note: NOTE,
  camera: { x: 104, y: 76, zoom: VERT ? 1.4 : 1.5 }, cameraB: { x: R(104), y: 76, zoom: VERT ? 1.4 : 1.5 },
  props: [...makanProps(0, 'A'), ...makanProps(192, 'B'),
    ...[['nyp_spiral', 70], ['nyp_losion', 80], ['nyp_semprot', 118], ['nyp_raket', 126], ['nyp_kelambu', 134]].map(([sp, x], i) => ({ id: 'Abeli' + i, sprite: sp, x, y: 92, scale: sp === 'nyp_kelambu' ? 0.3 : 1, depth: 14, hidden: true })),
    { id: 'Bsepatu', sprite: 'nyp_sepatu', x: R(160), y: 101, depth: 14, hidden: true }],
  actors: [
    { id: 'ningsihA', sprite: 'ny_ningsih', x: 76, y: 88, scale: TS }, { id: 'rakaA', sprite: 'ny_raka', x: 147, y: 101, scale: TK, face: 'left' },
    { id: 'ningsihB', sprite: 'ny_ningsih', x: R(76), y: 88, scale: TS }, { id: 'rakaB', sprite: 'ny_raka', x: R(147), y: 101, scale: TK, face: 'left' },
    { id: 'andiA', sprite: 'andi', x: 170, y: 101, scale: TS, face: 'left', hidden: true },
    { id: 'andiB', sprite: 'andi', x: R(174), y: 101, scale: TS, face: 'left', hidden: true },
  ],
  steps,
});
// label nama tokoh di adegan dekat (short berdiri sendiri: tiap tokoh diperkenalkan)
const nama = (id, text, color = NAVY) => ({ tag: id, text, color });

// ---------- HOOK BAB 1 (standar hook: bergerak sejak detik 0, premis ditunjukkan, tanpa awan/layar kosong) ----------
// 4 tempat: kamar Raka (malam) → ruang rawat DBD puskesmas (kosong) → kolam Pak Tarno (jaring makanan) → peta terbelah.
// Pindah tempat: potong cepat ('cut') / sapuan ('swipe'). Judul bigHook hanya sekali, di kalimat 5. Tanpa jam MALAM 1.
const HK = VERT ? { andi: 122, win: 84, cam: [108, 74, 1.5], push: [0, 1.7] } : { andi: 148, win: 70, cam: [116, 80, 1.55], push: [-8, 1.86] };
// kawanan nyamuk: tiap ekor berputar zig-zag di sekitar titiknya (prop `buzz`), meletus serentak lewat { poof }
const kawanan = (cx, cy, n, s, rx = 12, ry = 7) => Array.from({ length: n }, (_, i) => ({
  id: `${s}${i}`, anim: 'ny_nyamuk_betina', sprite: 'ny_nyamuk_betina', center: true, scale: 0.3, depth: 42,
  x: cx + ((i * 7) % 11 - 5) * 1.5, y: cy + ((i * 5) % 7 - 3) * 1.3, buzz: [rx * (0.45 + (i % 3) * 0.22), ry * (0.55 + (i % 2) * 0.4)],
}));
const hookKamar = steps => ({
  transition: null, sky: 'rumah', note: NOTE, endPause: 60,
  camera: { x: HK.cam[0], y: HK.cam[1], zoom: HK.cam[2] },
  props: [
    { sprite: 'jendela_malam', x: HK.win, y: 74, depth: 2 },
    { sprite: 'lampu_gantung', x: 116, y: 40, depth: 3, scale: 0.8 },
    { sprite: 'jam_dinding', x: 160, y: 58, depth: 2 },
    { sprite: 'nyp_dipan', x: 100, y: 101, depth: 6 },
    { id: 'hRaka', sprite: 'ny_raka_sit', x: 101, y: 96, scale: TK, depth: 7, tag: 'RAKA', tagColor: '#3b5dc9' },
    { id: 'hRakaTidur', sprite: 'ny_raka_tidur', x: 102, y: 94, scale: TK, angle: -90, depth: 7, hidden: true },
    { sprite: 'kasur', x: HK.andi + 1, y: 101, depth: 6 },
    { id: 'hAndi', sprite: 'ny_andi_sit', x: HK.andi, y: 99, scale: TS, depth: 7, flip: true },
    ...kawanan(101, 86, 8, 'hNy', 12, 6), ...kawanan(HK.andi - 2, 84, 3, 'hNz', 7, 5),
  ],
  actors: [], steps,
});
const RR = VERT ? { yuli: 116, andi: 90, cam: [100, 82, 1.3], camA: 102 } : { yuli: 140, andi: 158, cam: [96, 78, 1.4], camA: 140 };
const hookRawat = steps => ({
  transition: 'hard', sky: 'rumah', note: NOTE, endPause: 80,
  camera: { x: RR.cam[0], y: RR.cam[1], zoom: RR.cam[2] },
  props: [
    ...puskProps(0, 'h', false),
    ...[56, 94, 132].map((x, i) => ({ id: `hInf${i}`, sprite: 'nyp_infus_kosong', x: x - 2, y: 101, depth: 5, hidden: true })),
    { id: 'hSelimut', sprite: 'nyp_selimut', x: 118, y: 95.5, depth: 7, hidden: true },
  ],
  actors: [
    { id: 'yuli', sprite: 'ny_yuli', x: RR.yuli, y: 101, scale: TS, face: 'left' },
    { id: 'andi', sprite: 'andi', x: 214, y: 101, scale: TS, face: 'left', hidden: true },
  ],
  steps,
});
// jaring makanan: nyamuk + jentik di tengah, 4 pemangsa di sudut (simpul krem + garis yang putus)
const JW = VERT ? { c: [106, 54], d: [15, 20], ns: 0.85, tarno: 92, cam: [106, 56, 1.1] } : { c: [108, 56], d: [32, 17], ns: 1, tarno: 54, cam: [106, 64, 1.25] };
const simpul = (id, dx, dy, sprite, sc) => {
  const x = JW.c[0] + dx * JW.d[0], y = JW.c[1] + dy * JW.d[1];
  return [{ id: `s_${id}`, sprite: 'nyp_simpul', x, y, center: true, scale: JW.ns, depth: 28, hidden: true },
    { id, sprite, x, y, center: true, scale: sc * JW.ns, depth: 30, hidden: true }];
};
const hookJaring = steps => ({
  transition: 'swipe', sky: 'sunset', note: NOTE, endPause: 80,
  camera: { x: JW.cam[0], y: JW.cam[1], zoom: JW.cam[2] },
  props: [
    { sprite: 'house', x: 18, y: 101, scale: 1.6, depth: 1 }, { sprite: 'tree', x: 178, depth: 1 }, { sprite: 'bush', x: 160, depth: 2 },
    { sprite: 'table', x: 70, y: 101, depth: 3 }, { sprite: 'nyp_rak_toples', x: 70, y: 95, depth: 4 },
    ...[58, 66, 74, 82].map((x, i) => ({ sprite: i % 2 ? 'nyp_toples_b' : 'nyp_toples', x, y: 93.5, depth: 5 })),
    { sprite: 'nyp_kolam', x: 124, y: 101, depth: 4 }, { sprite: 'nyp_parit', x: 150, y: 107, depth: 20 },
    { id: 'jPusat', sprite: 'nyp_simpul', x: JW.c[0], y: JW.c[1], center: true, scale: 1.35 * JW.ns, depth: 28 },
    { id: 'jNy', anim: 'ny_nyamuk_betina', sprite: 'ny_nyamuk_betina', x: JW.c[0] - 3, y: JW.c[1] - 3, center: true, scale: 0.62 * JW.ns, depth: 31, buzz: [1.2, 0.8] },
    { id: 'jJt', anim: 'ny_jentik', sprite: 'ny_jentik', x: JW.c[0] + 6, y: JW.c[1] + 4, center: true, scale: 0.55 * JW.ns, depth: 31 },
    ...simpul('jCapung', -1, -1, 'nyp_capung', 1.3), ...simpul('jBurung', 1, -1, 'nyp_burung', 1.35),
    ...simpul('jIkan', -1, 1, 'nyp_cupang', 1.15), ...simpul('jKelelawar', 1, 1, 'nyp_kelelawar', 1.15),
  ],
  actors: [{ id: 'tarno', sprite: 'ny_tarno', x: JW.tarno, y: 101, scale: TS }],
  steps,
});
// satu pemangsa "menyala" pada katanya: simpul + hewan muncul, garis tumbuh dari pusat
const nyala = (word, id) => [{ at: word, show: `s_${id}`, dur: 150 }, { at: word, pop: id }, { at: word, link: ['jPusat', `s_${id}`], color: '#ffcd75' }];

// pembuka bab: peta pusat (sisipan) — long: kalimat jembatan; short: pembuka khusus
// 100 ikon jenis nyamuk (Bab 9): di 9:16 kisi dirapatkan supaya seluruhnya terlihat
const KISI = i => VERT ? { x: 98 + (i % 10 - 4.5) * 5, y: 38 + Math.floor(i / 10) * 4.3, scale: 0.66 } : { x: 74 + (i % 10) * 8, y: 34 + Math.floor(i / 10) * 6 };

const STORY = {
  title: 'Andaikan Semua Nyamuk Hilang dari Indonesia',
  hd: true,
  vSwap: true,
  bigTags: true,
  vLow: true,
  chapterCards: false,
  audioDir: 'audio/tanpa-nyamuk',
  sfx: true,
  captionStyle: 'keyword',
  chapters: [
    // ================= BAB 1 — HOOK (khusus long; standar hook) =================
    {
      id: 'bab-1', title: 'Malam tanpa dengung', short: false,
      scenes: [
        // 1. Kamar Raka, malam: kawanan nyamuk mengerubungi Raka → "Pop!" meletus serentak
        hookKamar([
          { tint: 0.3, color: MALAM, dur: 0 },
          L('n1-1', [cam(HK.cam[0] + HK.push[0], HK.cam[1] + 1, HK.push[1], 3000), { label: 'NGIIING…', x: VERT ? 104 : 100, y: VERT ? 72 : 66, bg: ADA, size: 13, dur: 0 },
            { jump: 'hRaka', height: 1.2, times: 2 }],
          [{ at: 'nyamuk', emote: 'hRaka', icon: 'sweat', size: 1, dx: -9, dy: 8, dur: 900 }, { at: 'nyamuk', jump: 'hRaka', height: 1.2, times: 3 },
            { at: 'mengerubungi', mug: 'ny_andi_face_kaget', name: 'PLAK!', color: '#ffcd75', life: 1200, at_: VERT ? [0.78, 0.2] : [0.86, 0.3] },
            { at: 'mengerubungi', shake: 160 }, { at: 'mengerubungi', jump: 'hAndi', height: 1.5 },
            { at: 'pop', poof: ['hNy*', 'hNz*'] }, { at: 'pop', strike: true }, { at: 'pop', kw: 'NYAMUK *LENYAP*' },
            { at: 'lenyap', untag: 'hRaka' }, { at: 'lenyap', hide: 'hRaka', dur: 120 }, { at: 'lenyap', show: 'hRakaTidur', dur: 160 },
            { at: 'lenyap', emote: 'hRakaTidur', icon: 'zzz', dur: 1100 },
            { at: 'lenyap', mug: 'ny_raka_face_senang', name: 'RAKA', color: TANPA, life: 1300, at_: VERT ? [0.22, 0.2] : [0.14, 0.3] }]),
        ]),
        // 2. Ruang rawat DBD puskesmas, siang: ranjang kosong, kartu 160 RIBU+ menghitung mundur ke 0 tepat di "nol"
        hookRawat([
          L('n1-2', [{ label: 'RUANG DBD', x: VERT ? 112 : 47, y: VERT ? 61 : 47, bg: '#257179', size: 16, dur: 0 },
            { counter: 'KASUS DBD SETAHUN', value: 160, unit: ' RIBU+', src: '2025 · KEMENKES' },
            cam(RR.cam[0] + 2, RR.cam[1] + 2, RR.cam[2] * 1.1, 3600)],
          [{ at: 0, kw: '' }, { at: 'puluh', pop: 'hInf0' }, { at: 'ribu', pop: 'hInf1' }, { at: 'kasus', pop: 'hInf2' },
            { at: 'kasus', jump: 'yuli', height: 1.2, times: 2 }, { at: 'kasus', pop: 'hSelimut' },
            { at: 'de be', count: 0, until: 'nol', unit: ' RIBU', final: '0', src: 'ANDAIAN', srcColor: TANPA, color: '#a7f070' },
            { at: 'de be', clock: 'BULAN', from: 1, to: 12, until: 'nyaris' }, { at: 'nol', clock: 'TAHUN 1' },
            { at: 'nol', emote: 'yuli', icon: 'heart', size: 1, dx: -9, dy: 9, dur: 600 }]),
          // 3. Masih di ruang rawat: musik berhenti, hitam-putih sekejap, Andi menoleh ke kamera + stiker "?"
          L('n1-3', [{ enter: 'andi', from: 'right', to: RR.andi, dur: 520 }, cam(RR.camA, 84, RR.cam[2] * 1.45, 700),
            { sticker: 'party', at: VERT ? [0.5, 0.42] : [0.86, 0.2], life: 750 }],
          [{ at: 'tunggu', music: false }, { at: 'tunggu', clear: true }, { at: 'tunggu', mono: true },
            { at: 'tunggu', mug: 'ny_andi_face_curiga', name: 'ANDI', color: '#c4a6f7', life: 1500, at_: VERT ? [0.24, 0.2] : [0.78, 0.32] },
            { at: 'tunggu', sticker: 'tanya', at_: VERT ? [0.8, 0.2] : [0.6, 0.3], life: 1400 }, { at: 'dulu', emote: 'andi', icon: 'question', size: 1.5, dur: 900 }]),
        ]),
        // 4. Kolam Pak Tarno: jaring makanan menyala sinkron kata → nyamuk hilang, garis putus, "?" tiap hewan
        hookJaring([
          L('n1-4', [cam(JW.cam[0], JW.cam[1], JW.cam[2] * 1.08, 3400), { label: 'KOLAM PAK TARNO', x: VERT ? 122 : 124, y: VERT ? 88 : 89, bg: '#257179', size: 13, dur: 0 }],
            [{ at: 'mereka', clearLabels: true }, ...nyala('ikan', 'jIkan'), { at: 0.08, jump: 'jIkan', height: 2.5 },
              ...nyala('capung', 'jCapung'), ...nyala('burung', 'jBurung'), ...nyala('kelelawar', 'jKelelawar'),
              { at: 'mereka', poof: ['jNy', 'jJt'] }, { at: 'mereka', emote: 'jPusat', icon: 'question', size: VERT ? 1.8 : 2.1, dy: VERT ? 19 : 22, dur: 1300 },
              { at: 'makan', unlink: true, sfx: 'buzz' },
              ...[['jIkan', 0], ['jCapung', -1], ['jBurung', 1], ['jKelelawar', 0]].map(([id, side]) => ({ at: 'makan', emote: id, icon: 'question', size: VERT ? 1.3 : 1.6, dur: 1100,
                ...(side ? (VERT ? { dx: side * 6, dy: 21.5 } : { dx: side * 18, dy: 17 }) : {}) })),
              { at: 'makan', mug: 'ny_tarno_face_pusing', name: 'PAK TARNO', color: '#a7f070', life: 1500, at_: VERT ? [0.5, 0.5] : [0.09, 0.44] },
              { at: 'apa', jump: 'tarno', height: 2 }]),
        ]),
        // 5. Peta Kampung Rawa Indah, pagi: garis belah turun, judul sekali, Andi melambai (tanpa jam)
        petaBelah([
          L('n1-5', [{ music: true }, { focus: 'both', dur: 600 }, cam(96, 62, VERT ? 1.5 : 1.3, 1800), camR(96, 62, VERT ? 1.5 : 1.3, VERT ? 1.5 : 1.3, 1800),
            { bigHook: 'ANDAIKAN TANPA NYAMUK', chips: [['ADA NYAMUK', ADA], ['vs'], ['TANPA?', TANPA]], chipSize: VERT ? 20 : undefined, dur: 1300, keep: true, dim: 0.3 }],
          [{ at: 0, kw: '' }, { at: 'ayo', jump: 'andiA', height: 4, times: 2 }, { at: 'ayo', jump: 'andiB', height: 4, times: 2 },
            { at: 'ayo', mug: 'ny_andi_face_senang', name: 'ANDI', color: '#c4a6f7', life: 2400, at_: VERT ? [0.5, 0.74] : [0.86, 0.74] },
            VERT ? { at: 'lihat', focus: 'right', dur: 420 } : { at: 'lihat', emote: 'andiB', icon: 'exclaim', dur: 900 }]),
        ], { transition: 'swipe', focus: 'left', endPause: 400, actors: [{ ...topTokoh('andi', 108, 72), id: 'andiA' }, { ...topTokoh('andi', R(108), 72), id: 'andiB' }] }),
      ],
    },
    // ================= BAB 2 — KAMPUNG RAWA INDAH (khusus long) =================
    {
      id: 'bab-2', title: 'Kampung Rawa Indah', short: false,
      scenes: [
        peta([
          // tanda kilas balik (hook = kilas maju): jam "<< KILAS BALIK" lalu kembali ke awal cerita (NOVEMBER)
          L('n2-j', [camL(96, 60, 1.2, 1.1, 1800), { clock: 'KILAS BALIK', prefix: '<< ' }], [{ at: 0.05, sfx: 'tick', vol: 0.6 }, { at: 'tepi rawa', clock: 'NOVEMBER' }]),
          L('n2-1', [camL(40, 88, 2.2, 1.8, 900)], [{ at: 'sawah', camera: { x: 160, y: 96, zoom: VERT ? 1.8 : 2.2 }, dur: 900 },
            { at: 'rawa', camera: { x: 34, y: 92, zoom: VERT ? 1.8 : 2.2 }, dur: 900 }, { at: 'selokan', camera: { x: 96, y: 48, zoom: VERT ? 2 : 2.4 }, dur: 900 },
            { at: 'selokan', label: 'SELOKAN', x: 96, y: 40, bg: NAVY, size: 13, dur: 0 }]),
          L('n2-2', [{ clearLabels: true }, camL(96, 60, 1.3, 1.2, 1200), { rain: true }, { tint: 0.3, color: '#2a3550', dur: 1200 }], [{ at: 'Desember', clock: 'DESEMBER' }]),
          L('n2-3', [{ label: 'BMKG: PUNCAK DES–FEB', x: 96, y: 30, bg: NAVY, size: 15, dur: 0 }]),
          L('n2-4', [{ clearLabels: true }, camL(96, 56, 1.6, 1.4, 1200)], [...genangan('A'), { at: 'jentik', glow: 'Ag4', times: 2 }]),
          // perkenalan tokoh (label nama saat lewat di peta)
          L('n2-5', [{ rain: false }, { tint: 0, dur: 600 }, camL(110, 66, 3, 2.4, 1000)], [{ at: 'Raka', tag: 'raka', text: 'RAKA · 9 TH', color: '#3b5dc9' },
            { at: 'Raka', mug: 'ny_raka_face_senang', name: 'RAKA', color: '#73eff7', life: 1500 }, { at: 'digigit', emote: 'raka', icon: 'sweat', dur: 900 }]),
          L('n2-6', [{ move: 'raka', to: 116, dur: 900 }], [{ at: 'bentol', mug: 'ny_raka_face_gatal', name: 'RAKA', color: '#ef7d57', life: 1800 }, { at: 'Gatal', dialog: 'rakaD', face: 'ny_raka_face_gatal', name: 'RAKA', text: 'Gatal, Bu!', dur: 400 }]),
          L('n2-7', [camL(100, 62, 2.6, 2.2, 900)], [{ at: 0, untag: 'raka' }, { at: 'Ningsih', tag: 'ningsih', text: v('BU NINGSIH · JUMANTIK', 'BU NINGSIH'), color: ADA },
            { at: 'jumantik', mug: 'ny_ningsih_face_senang', name: 'BU NINGSIH', color: '#ffcd75', life: 1600 }]),
          L('n2-8', [{ move: 'ningsih', to: 70, toY: 66, dur: 2400, follow: true }], [{ at: 'jentik', label: 'JURU PEMANTAU JENTIK', x: 80, y: v(52, 42), bg: ADA, size: 13, dur: 0 }]),
          L('n2-9', [{ clearLabels: true }, { glow: 'Ag2', times: 2 }], [{ at: 'bak', emote: 'ningsih', icon: 'exclaim', dur: 900 }]),
          L('n2-10', [{ untag: 'ningsih' }, camL(130, 70, 2.6, 2.2, 1000)], [{ at: 'Tarno', tag: 'tarno', text: v('PAK TARNO · CUPANG', 'PAK TARNO'), color: '#257179' },
            { at: 'cupang', glow: 'Akolam', times: 2 }, { at: 'cupang', mug: 'ny_tarno_face_senang', name: 'PAK TARNO', color: '#a7f070', life: 1500 }]),
          L('n2-11', [{ untag: 'tarno' }, camL(26, 46, 2.4, 2, 1100)], [{ at: 'Yuli', tag: 'yuli', text: 'BIDAN YULI', color: '#38b764' }, { at: 'puskesmas', glow: 'Apusk', times: 2 }]),
          L('n2-12', [{ untag: 'yuli' }, camL(104, 56, 2.4, 2, 1000), { tint: 0.5, color: MALAM, dur: 1400 }], [{ at: 0, move: 'andi', to: 108, toY: 70, dur: 2600, follow: true },
            { at: 'Andi', tag: 'andi', text: 'ANDI', color: '#5d3fa6' }, { at: 'menginap', clock: 'MALAM' }]),
        ], { walkers: 12, actors: [topTokoh('raka', 110, 70), topTokoh('ningsih', 100, 70), topTokoh('tarno', 140, 68),
          topTokoh('yuli', 26, 50), topTokoh('andi', 96, 30), { id: 'rakaD', sprite: 'ny_raka', x: -40, y: 50, scale: 0.42, hidden: true }] }),
        kamar([
          { tint: 0.45, color: MALAM, dur: 0 },
          L('n2-13', [cam(v(150, 162), 84, VERT ? 1.9 : 2.8, 1200)], [{ at: 0, sfx: 'jangkrik', vol: 0.4 }, { at: 0, move: 'Anyamuk', to: 120, toY: 70, dur: 1200 },
            { at: 'Andi', move: 'Anyamuk', to: 166, toY: 80, dur: 900 }, { at: 'menepuk', mug: 'ny_andi_face_kaget', name: 'PLAK!', color: '#ffcd75', life: 1300 },
            { at: 'menepuk', shake: 250 }, { at: 'pipinya', move: 'Anyamuk', to: 120, toY: 58, dur: 700 }]),
          L('n2-14', [cam(v(160, 166), 80, VERT ? 2 : 2.5, 900)], [{ at: 0, dialog: 'andiA', face: 'ny_andi_face_pusing', name: 'ANDI', text: 'Andai semua nyamuk hilang…', dur: 300 }]),
          L('n2-15', [{ swap: 'andiA', to: 'ny_andi_sit', dur: 0 }, cam(v(140, 160), 86, VERT ? 1.8 : 2, 1600), { tint: 0.75, color: MALAM, dur: 1800 }],
            [{ at: 'tertidur', emote: 'andiA', icon: 'zzz', dur: 1400 }, { at: 'terkabul', sfx: 'success', vol: 0.6 }, { at: 'terkabul', hide: 'Anyamuk', dur: 300 }]),
        ], { split: false, andi: true, clock: 'MALAM' }),
        petaBelah([
          L('n2-16', [{ focus: 'both', dur: 500 }, cam(96, 60, 1.2, 1600)], [{ at: 'terbelah', shake: 300 }, { at: 'dua', glow: 'ArumahRaka', times: 2 }, { at: 'dua', glow: 'BrumahRaka', times: 2 }]),
        ], { clock: 'PAGI' }),
      ],
    },
    // ================= BAB 3 — MALAM PERTAMA (short) =================
    {
      id: 'bab-3', title: 'Malam pertama tanpa dengung',
      scenes: [
        petaBelah([
          { tint: 0.5, color: MALAM, dur: 0 },
          L('n3-j', [cam(108, 64, 2.2, 2400)], [{ at: 0, move: 'andi', to: 110, toY: 70, dur: 2600 }]),
        ], { only: 'long', clock: 'MALAM 1', actors: [topTokoh('andi', 96, 46)] }),
        kamar([
          { tint: 0.35, color: MALAM, side: 'left', dur: 0 }, { tint: 0.25, color: MALAM, side: 'right', dur: 0 },
          L('n3-s', [{ bigHook: 'TIDUR TANPA NYAMUK?', chips: [['ADA', ADA], ['vs'], ['TANPA', TANPA]], dur: 2400 }]),
          L('n3-1', [{ clock: 'MALAM 1' }, ...(VERT ? [kiri] : []), cam(104, 84, 1.6, 1200)], [{ at: 'Raka', tag: 'ArakaTidur', text: 'RAKA · 9 TH', color: '#3b5dc9' }, ...(VERT ? [{ at: 'berdampingan', focus: 'right' }] : []), { at: 'berdampingan', glow: 'BrakaTidur', times: 2 }]),
          L('n3-1s', [{ focus: 'left', dur: 700 }], [{ at: 'Kanan', focus: 'right' }]),
          L('n3-2', [kiri, camL(104, 86, 2.4, 2, 900)], [{ at: 0, untag: 'ArakaTidur' }, { at: 'kelambu', show: 'Akelambu', dur: 700 }]),
          L('n3-3', [camL(144, 92, 3, 2.4, 900)], [{ at: 'mengepul', glow: 'Aspiral', times: 2 }]),
          L('n3-4', [camL(70, 80, 2.2, 1.9, 900)], [{ at: 'Jendela', glow: 'Ajendela', times: 2 }, { at: 'gerah', emote: 'ArakaTidur', icon: 'sweat', dur: 1200 }]),
          L('n3-5', [camL(90, 78, 2.6, 2.2, 700)], [{ at: 0, move: 'Anyamuk', to: 70, toY: 74, dur: 900 }, { at: 'ngiiing', move: 'Anyamuk', to: 96, toY: 82, dur: 900 },
            { at: 'lolos', move: 'Anyamuk', to: 108, toY: 88, dur: 800 }, { at: 'lolos', sticker: 'shock', at_: VERT ? [0.75, 0.3] : [0.25, 0.3] }]),
          L('n3-6', [camL(106, 88, 3.2, 2.6, 900)], [{ at: 'napas', label: 'NAPAS', x: 92, y: v(74, 81), bg: ADA, size: 12, dur: 0 }, { at: 'bau', label: 'BAU BADAN', x: 106, y: v(68, 75), bg: ADA, size: 12, dur: 0 },
            { at: 'panas', label: 'PANAS TUBUH', x: 120, y: v(74, 81), bg: ADA, size: 12, dur: 0 }, { at: 'panas', move: 'Anyamuk', to: 104, toY: 92, dur: 600 }]),
          L('n3-7', [{ clearLabels: true }, { hide: 'ArakaTidur', dur: 200 }, { show: 'rakaA', dur: 200 }, { swap: 'rakaA', to: 'ny_raka_sit', dur: 0 }, camL(110, 88, 3, 2.4, 600)],
            [{ at: 'terbangun', mug: 'ny_raka_face_gatal', name: 'RAKA', color: ADA, life: 2200 }, { at: 'tiga', label: 'BANGUN 3× (ilustrasi)', x: v(110, 102), y: v(66, 74), bg: ADA, size: 12, dur: 0 },
              { at: 'menggaruk', emote: 'rakaA', icon: 'sweat', dur: 1100 }, { at: 'kaki', jump: 'rakaA' }]),
          L('n3-8', [{ clearLabels: true }, kanan, camR(64, 80, 2.2, 1.9, 900)], [{ at: 'jendela', glow: 'Bjendela', times: 2 }]),
          L('n3-9', [camR(78, 80, 1.8, 1.6, 1400)], [{ at: 'Angin', sfx: 'jangkrik', vol: 0.5 }, { at: 'Tanpa', emote: 'BrakaTidur', icon: 'zzz', dur: 1400 }]),
          L('n3-10', [camR(106, 88, 3, 2.4, 1200)], [{ at: 'pulas', mug: 'ny_raka_face_senang', name: 'RAKA', color: TANPA, life: 1800 }, { at: 'subuh', clock: 'SUBUH' }]),
          L('n3-11', [{ show: 'andiB', dur: 400 }, { swap: 'andiB', to: 'ny_andi_sit', dur: 0 }, camR(170, 88, 2.6, 2.2, 1000)], [{ at: 'teras', emote: 'andiB', icon: 'zzz', dur: 1200 },
            { at: 'digigit', mug: 'ny_andi_face_senang', name: 'ANDI', color: TANPA, life: 1500 }]),
          L('n3-12', [dua, cam(104, 84, 1.4, 1000)], [skor(1)]),
          L('n3-o', [kanan, camR(104, 84, 2, 1.7, 900)], [{ at: 'kelambu', sticker: 'sus', at_: [0.5, 0.3] }]),
        ]),
      ],
    },
    // ================= BAB 4 — RANJANG DBD KOSONG (short) =================
    {
      id: 'bab-4', title: 'Ranjang DBD kosong',
      scenes: [
        petaBelah([
          { rain: true }, { tint: 0.3, color: '#2a3550', dur: 0 },
          L('n4-j', [cam(30, 48, 2, 2600)], [{ at: 0, move: 'andi', to: 26, toY: 50, dur: 2600 }, { at: 'puskesmas', glow: 'Apusk', times: 2 }]),
        ], { only: 'long', clock: 'BULAN 1', actors: [topTokoh('andi', 96, 50)] }),
        puskesmas([
          L('n4-s', [{ bigHook: 'DBD HILANG?', chips: [['ADA', ADA], ['vs'], ['TANPA', TANPA]], dur: 2400 }, cam(96, 82, 1.4, 2000)]),
          L('n4-1', [{ clock: 'BULAN 1' }, cam(96, 80, 1.3, 1200)], [{ at: 'hujan', sfx: 'tetes', vol: 0.5 }]),
          L('n4-2', [kiri, camL(160, 84, 2.6, 2.2, 1000)], [{ at: 0, tag: 'yuliA', text: 'BIDAN YULI', color: '#38b764' },
            { at: 'ditakuti', mug: 'ny_yuli_face_kaget', name: 'BIDAN YULI', color: ADA, life: 1700 }]),
          L('n4-3', [{ untag: 'yuliA' }, camL(150, 72, 2.2, 1.9, 900)], [{ at: 'Januari', label: 'JAN–OKT 2026', x: 150, y: 52, bg: NAVY, size: 15, dur: 0 }]),
          L('n4-4', [{ label: '98.946 KASUS DBD', x: 100, y: 46, bg: ADA, size: 20, dur: 0 }, camL(100, 70, 1.6, 1.4, 900)], [{ at: 'kena', glow: 'Ar0', times: 1 }, { at: 'kena', glow: 'Ar1', times: 1 }]),
          L('n4-5', [{ label: '265 MENINGGAL', x: 100, y: 58, bg: '#1a1c2c', size: 18, dur: 0 }]),
          L('n4-6', [{ clearLabels: true }, camL(78, 84, 2.4, 2, 900)], [{ at: 'enam', label: '6 DARI 10 KORBAN: ANAK (2025)', x: v(90, 78), y: v(56, 70), bg: ADA, size: 13, dur: 0 }]),
          L('n4-7', [{ clearLabels: true }, { show: 'rakaA', dur: 400 }, camL(60, 86, 2.6, 2.2, 900)], [{ at: 'Raka', tag: 'rakaA', text: 'RAKA · 9 TH', color: '#3b5dc9' },
            { at: 'Raka', mug: 'ny_raka_face_kaget', name: 'RAKA', color: ADA, life: 1500 }]),
          L('n4-7s', [{ untag: 'rakaA' }, { focus: 'left', dur: 600 }], [{ at: 'Kanan', focus: 'right' }]),
          L('n4-8', [kiri, camL(78, 86, 1.8, 1.6, 900)], [{ at: 0, untag: 'rakaA' }, { at: 'penuh', glow: 'Ar0', times: 1 }, { at: 'penuh', glow: 'Ar2', times: 1 }]),
          L('n4-9', [camL(40, 86, 2.8, 2.3, 900)], [{ at: 'Demam', pop: 'Atermo' }, { at: 'trombosit', label: 'TROMBOSIT ↓', x: 40, y: 66, bg: ADA, size: 14, dur: 0 }]),
          L('n4-10', [{ clearLabels: true }, camL(116, 74, 3, 2.4, 900)], [{ at: 0, show: 'Anyamuk', dur: 300 }, { at: 0, move: 'Anyamuk', to: 116, toY: 78, dur: 1600 },
            { at: 'betina', label: 'AEDES AEGYPTI ♀', x: 116, y: 62, bg: NAVY, size: 13, dur: 0 }]),
          L('n4-11', [{ clearLabels: true }, camL(30, 72, 2.2, 1.9, 900)], [{ at: 'siang', label: 'MENGGIGIT SIANG', x: 30, y: 50, bg: '#e4a63a', size: 13, dur: 0 }, { at: 'pagi', move: 'Anyamuk', to: 40, toY: 70, dur: 900 }]),
          L('n4-12', [{ clearLabels: true }, kanan, camR(78, 86, 1.8, 1.6, 900), { rain: false }], [{ at: 'kosong', glow: 'Br0', times: 1 }, { at: 'kosong', glow: 'Br2', times: 1 },
            { at: 'kosong', emote: 'yuliB', icon: 'heart', dur: 1000 }]),
          L('n4-13', [{ move: 'yuliB', to: R(130), dur: 1600, follow: true }], [{ at: 'balita', show: 'ibuB', dur: 400 }, { at: 'balita', mug: 'ny_yuli_face_senang', name: 'BIDAN YULI', color: TANPA, life: 1500 }]),
          L('n4-14', [VERT ? cam(R(130), 80, 1.5, 900, 'right') : camR(96, 70, 1.6, 1.4, 900)], [{ at: 'rantai', label: 'NYAMUK → ORANG → NYAMUK', x: R(v(96, 130)), y: v(50, 61), bg: NAVY, size: 13, dur: 0 },
            { at: 'putus', label: '✂ RANTAI PUTUS', x: R(v(96, 130)), y: v(62, 68), bg: TANPA, size: 15, dur: 0 }, { at: 'putus', sfx: 'gunting', vol: 0.6 }]),
          L('n4-15', [{ clearLabels: true }, { show: 'rakaB', dur: 300 }, { show: 'andiB', dur: 300 }, camR(56, 88, 2.8, 2.3, 900)],
            [{ at: 'melirik', emote: 'andiB', icon: 'question', dur: 800 }, { at: 'Mulus', mug: 'ny_raka_face_senang', name: 'RAKA', color: TANPA, life: 1500 }]),
          L('n4-16', [dua, cam(96, 82, 1.3, 1000)], [skor(2)]),
          L('n4-o', [kanan, camR(v(150, 138), 84, 2.4, 2, 900)], [{ at: 'Cerita', emote: 'yuliB', icon: 'note', dur: 1000 }]),
        ], { clock: 'BULAN 1', props: [{ id: 'Anyamuk', anim: 'ny_nyamuk_betina', sprite: 'ny_nyamuk_betina', x: 160, y: 60, scale: 0.3, depth: 40, hidden: true },
          { id: 'Atermo', sprite: 'nyp_termometer', x: 46, y: 90, depth: 9, hidden: true }],
          actors: [{ id: 'rakaA', sprite: 'ny_raka', x: 58, y: 101, scale: TK, hidden: true }, { id: 'rakaB', sprite: 'ny_raka', x: R(48), y: 101, scale: TK, hidden: true },
            { id: 'andiB', sprite: 'andi', x: R(66), y: 101, scale: TS, face: 'left', hidden: true }, { id: 'ibuB', sprite: 'ny_ningsih', x: R(146), y: 101, scale: TS, hidden: true }] }),
      ],
    },
    // ================= BAB 5 — HEWAN PALING MEMATIKAN (short) =================
    {
      id: 'bab-5', title: 'Hewan paling mematikan',
      scenes: [
        // sisipan peta pusat (review Cakra): kampung tetap jadi titik awal bab
        petaBelah([
          L('n5-j', [cam(30, 48, 2.2, 2000)], [{ at: 'menunjuk', glow: 'Apusk', times: 2 }]),
          L('n5-s', [{ bigHook: 'HEWAN PALING MEMATIKAN?', chips: [['BUKAN HARIMAU', NAVY], ['NYAMUK!', ADA]], dur: 2600 }, cam(30, 48, 2, 2000)]),
        ], { clock: 'BULAN 2' }),
        {
          transition: 'clouds', sky: 'ocean', clock: 'BULAN 2', note: NOTE, noExt: true, camera: { x: v(96, 142), y: 56, zoom: 1 },
          props: [{ id: 'indo', sprite: 'map_indo', x: 96, y: 108, depth: 2 },
            ...[[150, 48], [156, 52], [162, 50], [166, 56], [158, 58], [170, 54], [146, 44], [164, 62]].map(([x, y], i) => ({ id: 'pt' + i, sprite: 'nyp_titik_merah', x, y, center: true, depth: 6, hidden: true, blink: 700 })),
            { id: 'glob', sprite: 'earth', x: v(40, 96), y: 50, center: true, depth: 6, hidden: true }],
          actors: [{ id: 'yuli', sprite: 'ny_yuli', x: v(26, 128), y: v(104, 74), scale: TS * v(1.3, 1), depth: 20 }],
          steps: [
            L('n5-1', [cam(v(96, 142), 56, 1.1, 1000)], [{ at: 0, tag: 'yuli', text: 'BIDAN YULI', color: '#38b764' }, { at: 'DBD', dialog: 'yuli', face: 'ny_yuli_face_senang', name: 'BIDAN YULI', text: 'Nyamuk tidak cuma membawa DBD.', dur: 300 }]),
            L('n5-1s', [cam(v(96, 142), 56, 1.1, 1000)], [{ at: 0, tag: 'yuli', text: 'BIDAN YULI', color: '#38b764' }]),
            L('n5-2', [{ untag: 'yuli' }, cam(v(110, 146), 56, v(1.5, 1.2), 1000)], [{ at: 'malaria', label: v('MALARIA · NYAMUK ANOPHELES', 'NYAMUK ANOPHELES'), x: v(110, 146), y: 30, bg: ADA, size: 14, dur: 0 }]),
            L('n5-3', [{ clearLabels: true }, { label: '706.297 KASUS (2025)', x: v(96, 146), y: v(22, 26), bg: ADA, size: 18, dur: 0 }], [{ at: 'tujuh', pop: 'pt0' }, { at: 'tujuh', pop: 'pt1' }, { at: 'kasus', pop: 'pt2' }]),
            L('n5-4', [{ label: 'NAIK ±30% ↑', x: v(96, 146), y: v(34, 35), bg: '#e4a63a', size: 15, dur: 0 }], [{ at: 'naik', pop: 'pt3' }, { at: 'persen', pop: 'pt4' }]),
            L('n5-5', [cam(v(96, 150), 56, v(1.2, 1.35), 900)], VERT ? [{ at: 'pencarian', emote: 'yuli', icon: 'note', dur: 900 }] : [{ at: 'pencarian', label: 'PENCARIAN KASUS MAKIN AKTIF', x: 96, y: 46, bg: NAVY, size: 13, dur: 0 }]),
            L('n5-6', [{ clearLabels: true }, cam(158, 54, v(2.2, 1.7), 1200)], [{ at: 0, pop: 'pt5' }, { at: 0, pop: 'pt6' }, { at: 'Papua', pop: 'pt7' }, { at: 'Papua', label: '±95% DI TANAH PAPUA', x: 158, y: v(36, 34), bg: ADA, size: 14, dur: 0 }]),
            L('n5-7', [{ clearLabels: true }, cam(96, 60, v(1.3, 1), 1000)], [{ at: 'gajah', label: 'KAKI GAJAH', x: v(70, 92), y: v(40, 34), bg: NAVY, size: 14, dur: 0 }, { at: 'cikungunya', label: 'CHIKUNGUNYA', x: v(124, 100), y: v(40, 46), bg: NAVY, size: 14, dur: 0 }]),
            L('n5-8', [{ clearLabels: true }, { show: 'glob', dur: 600 }, cam(v(60, 96), 56, v(1.4, 1), 1000)]),
            L('n5-9', [{ label: v('±610.000 NYAWA / TAHUN (WHO 2024)', 'PER TAHUN · WHO 2024'), x: v(60, 96), y: v(22, 20), bg: ADA, size: 14, dur: 0 }], [{ at: 'nyawa', glow: 'glob', times: 2 }]),
            L('n5-10', [{ clearLabels: true }, cam(96, 56, 1.1, 1000)], [{ at: 'mematikan', sticker: 'shock', at_: [0.5, 0.32] }]),
          ],
        },
        puskesmas([
          L('n5-10s', [{ focus: 'left', dur: 600 }], [{ at: 'Kanan', focus: 'right' }]),
          L('n5-11', [kiri, { move: 'yuliA', to: 60, dur: 1800, follow: true }], [{ at: 'darah', label: 'TES DARAH', x: 60, y: 60, bg: ADA, size: 14, dur: 0 }, { at: 'warga', emote: 'wargaA', icon: 'sweat', dur: 900 }]),
          L('n5-12', [{ clearLabels: true }, { move: 'yuliA', to: 20, dur: 1600, follow: true }], [{ at: 'Kelambu', show: 'Akel', dur: 400 }, { at: 'rumah', label: 'BAGI KELAMBU', x: 30, y: 60, bg: NAVY, size: 14, dur: 0 }]),
          L('n5-13', [{ clearLabels: true }, kanan, VERT ? cam(R(150), 82, 1.4, 900, 'right') : camR(96, 84, 1.6, 1.4, 900)], [{ at: 'berhenti', label: 'MALARIA BERHENTI', x: R(v(96, 150)), y: 58, bg: TANPA, size: 15, dur: 0 }]),
          L('n5-14', [camR(150, 76, 2.2, 1.9, 900)], [{ at: 'Target', stamp: 'TARGET 2030 ✓', color: TANPA, ...(VERT ? { size: 30 } : {}), at_: [0.5, 0.4] }]),
          L('n5-15', [{ clearLabels: true }, { show: 'andiB', dur: 400 }, camR(70, 86, 2.6, 2.2, 900)], [{ at: 'membayangkan', mug: 'ny_andi_face_senang', name: 'ANDI', color: TANPA, life: 1800 }]),
          L('n5-16', [kanan, camR(v(96, 84), 82, 1.5, 1.4, 1000)], [skor(3)]),
          L('n5-o', [kiri, camL(110, 78, 3, 2.4, 900)], [{ at: 'kecil', show: 'Anyk', dur: 300 }, { at: 'kuku', emote: 'yuliA', icon: 'exclaim', dur: 900 }]),
        ], { clock: 'BULAN 2', props: [{ id: 'Akel', sprite: 'nyp_kelambu', x: 26, y: 92, scale: 0.35, depth: 30, hidden: true },
          { id: 'Anyk', anim: 'ny_nyamuk_betina', sprite: 'ny_nyamuk_betina', x: 110, y: 74, scale: 0.4, depth: 40, hidden: true }],
          actors: [{ id: 'wargaA', sprite: 'ny_tarno', x: 44, y: 101, scale: TS, face: 'right' }, { id: 'andiB', sprite: 'andi', x: R(70), y: 101, scale: TS, hidden: true }] }),
      ],
    },
    // ================= BAB 6 — KOLAM PAK TARNO (short) =================
    {
      id: 'bab-6', title: 'Kolam Pak Tarno',
      scenes: [
        petaBelah([
          L('n6-j', [cam(132, 72, 2.4, 2000)], [{ at: 0, move: 'andi', to: 128, toY: 70, dur: 2400 }, { at: 'menggerutu', emote: 'tarno', icon: 'sweat', dur: 1000 }]),
          L('n6-s', [{ bigHook: 'NYAMUK HILANG, KOK PUSING?', chips: [['PAK TARNO', TANPA]], dur: 2400 }, cam(132, 72, 2.2, 1800)], [{ at: 'pusing', mug: 'ny_tarno_face_pusing', name: 'PAK TARNO', color: TANPA, life: 1800 }]),
        ], { clock: 'BULAN 3', actors: [topTokoh('andi', 96, 60), topTokoh('tarno', 140, 72)] }),
        kolam([
          L('n6-1', [cam(100, 84, 1.5, 1000)], [{ at: 'Tarno', tag: 'tarnoA', text: v('PAK TARNO · CUPANG', 'PAK TARNO'), color: '#257179' }, { at: 'cupang', glow: 'Atp0', times: 1 }, { at: 'kolam', glow: 'Akolam', times: 1 }]),
          L('n6-1s', [{ untag: 'tarnoA' }, { focus: 'left', dur: 600 }], [{ at: 'Kanan', focus: 'right' }]),
          L('n6-2', [{ untag: 'tarnoA' }, dua, cam(150, 96, 2.2, 1000)], [{ at: 'jentik', label: 'PAKAN: JENTIK', x: 150, y: v(80, 90), bg: NAVY, size: 14, dur: 0 }]),
          L('n6-3', [cam(150, 100, 3, 900)], [{ at: 'hidup', glow: 'Ajt1', times: 2 }, { at: 'disukai', glow: 'Ajt2', times: 2 }]),
          L('n6-4', [{ clearLabels: true }, kiri, ...(VERT ? [cam(162, 88, 1.8, 900)] : []), { move: 'tarnoA', to: 156, dur: 1400, follow: 0 }], [{ at: 'menyaring', show: 'Asar', dur: 300 }, { at: 'menyaring', move: 'Asar', toY: 104, dur: 500 },
            { at: 'parit', move: 'Asar', toY: 97, dur: 500 }, { at: 'parit', hide: 'Ajt0', dur: 300 }, { at: 'parit', hide: 'Ajt1', dur: 300 }]),
          L('n6-5', [camL(68, 88, 3, 2.4, 900)], [{ at: 'gemuk', glow: 'Atp0', times: 2 }, { at: 'cerah', glow: 'Atp1', times: 2 }, { at: 'cerah', mug: 'ny_tarno_face_senang', name: 'PAK TARNO', color: ADA, life: 1500 }]),
          L('n6-6', [kanan, camR(150, 86, 1.7, 1.5, 900), { move: 'tarnoB', to: R(156), dur: 1400, follow: 0 }], [{ at: 'saringannya', show: 'Bsar', dur: 300 }, { at: 'kosong', emote: 'tarnoB', icon: 'question', dur: 1100 }]),
          L('n6-7', [{ hide: 'Bsar', dur: 200 }, camR(106, 84, 1.8, 1.5, 1300), { move: 'tarnoB', to: R(100), dur: 1500, follow: 0 }], [{ at: 'cacing', show: 'Bcacing', dur: 300 }, { at: 'kutu', show: 'Bkutu', dur: 300 }]),
          L('n6-8', [camR(100, 82, 2.6, 2.2, 800)], [{ at: 'naik', mug: 'ny_tarno_face_pusing', name: 'PAK TARNO', color: TANPA, life: 1600 }]),
          L('n6-9', [{ clearLabels: true }, { hide: 'Bcacing', dur: 200 }, { hide: 'Bkutu', dur: 200 }, { move: 'tarnoB', to: R(143), dur: 1200, follow: 0 }, camR(150, 100, 2.6, 2.2, 900)], [{ at: 'ikan', show: 'Bikan', dur: 300 }, { at: 'kehilangan', emote: 'tarnoB', icon: 'sweat', dur: 900 }]),
          L('n6-10', [VERT ? cam(R(157), 98, 1.7, 900, 'right') : camR(170, 102, 3, 2.4, 900)], [{ at: 'Nimfa', show: 'Bnimfa', dur: 300 }, { at: 'mangsa', emote: 'tarnoB', icon: 'question', dur: 900 }]),
          L('n6-11', [camR(v(110, 134), 74, 1.6, 1.3, 900)], [{ at: 'ganti', show: 'Bbat', dur: 300 }, { at: 'menu', move: 'Bbat', to: R(v(150, 132)), toY: v(50, 56), dur: 1600 }]),
          L('n6-12', [{ label: v('<2% MENU KELELAWAR (YANG DITELITI)', '<2% MENU KELELAWAR'), x: R(v(130, 128)), y: v(56, 64), bg: NAVY, size: 11, dur: 0 }], [{ at: 'camilan', show: 'Bngengat', dur: 300 }]),
          L('n6-13', [{ clearLabels: true }, camR(v(100, 130), 82, 1.4, 1.3, 900)], [{ at: 'terguncang', shake: 250 }]),
          L('n6-14', [{ show: 'andiB', dur: 200 }, { move: 'andiB', to: R(120), dur: 1600, follow: 0 }], [{ at: 'membantu', emote: 'andiB', icon: 'heart', dur: 900 }]),
          L('n6-15', [dua, cam(110, 84, 1.3, 900)], [skor(4)]),
          L('n6-o', [kiri, camL(150, 100, 2.8, 2.3, 900)], [{ at: 'penggemar', emote: 'tarnoA', icon: 'heart', dur: 1000 }]),
        ], { props: [{ id: 'Bikan', sprite: 'ikan', x: R(150), y: 106, depth: 21, hidden: true }, { id: 'Bnimfa', sprite: 'nyp_nimfa', x: R(172), y: 108, depth: 21, hidden: true },
          { id: 'Bbat', sprite: 'nyp_kelelawar', x: R(60), y: 40, depth: 40, hidden: true }, { id: 'Bngengat', sprite: 'nyp_ngengat', x: R(v(150, 144)), y: v(46, 54), depth: 40, hidden: true }] }),
      ],
    },
    // ================= BAB 7 — RAWA DAN BUNGA (short) =================
    {
      id: 'bab-7', title: 'Rawa dan bunga',
      scenes: [
        petaBelah([
          L('n7-j', [cam(60, 80, 2.2, 2400)], [{ at: 0, move: 'andi', to: 60, toY: 80, dur: 2600 }, { at: 0, move: 'raka', to: 52, toY: 82, dur: 2600 }]),
          L('n7-s', [{ bigHook: 'NYAMUK MINUM NEKTAR?', chips: [['BUKAN CUMA DARAH', NAVY]], dur: 2400 }, cam(40, 90, 2, 1800)]),
        ], { clock: 'BULAN 6', actors: [topTokoh('andi', 96, 56), topTokoh('raka', 104, 58)] }),
        rawa([
          L('n7-1', [kiri, { move: 'andiA', to: 100, dur: 2200, follow: 0 }, { move: 'rakaA', to: 86, dur: 2200 }], [{ at: 'Raka', tag: 'rakaA', text: 'RAKA', color: '#3b5dc9' },
            { at: 'darah', dialog: 'rakaA', face: 'ny_raka_face_kaget', name: 'RAKA', text: 'Nyamuk itu makannya darah, kan?', dur: 200 }]),
          L('n7-2', [{ untag: 'rakaA' }, camL(128, 86, 3.2, 2.6, 900)], [{ at: 'jantan', glow: 'AnyJantan', times: 2 }, { at: 'nektar', move: 'AnyJantan', to: 124, toY: 84, dur: 700 }]),
          L('n7-3', [camL(84, 80, 2.4, 2, 900)], [{ at: 'betina', move: 'AnyBetina', to: 90, toY: 80, dur: 900 }, { at: 'telur', label: 'DARAH = BEKAL TELUR', x: 90, y: 62, bg: ADA, size: 13, dur: 0 }]),
          L('n7-4', [{ clearLabels: true }, camL(126, 84, 3.4, 2.7, 900)], [{ at: 'serbuk', show: 'serbuk0', dur: 200 }, { at: 'serbuk', show: 'serbuk1', dur: 200 }, { at: 'sari', show: 'serbuk2', dur: 200 }]),
          L('n7-5', [camL(140, 88, 3.2, 2.6, 900)], [{ at: 'anggrek', glow: 'Aanggrek', times: 2 }, { at: 'anggrek', label: 'ANGGREK + NYAMUK (riset 2020)', x: 140, y: 68, bg: NAVY, size: 12, dur: 0 }]),
          L('n7-6', [{ clearLabels: true }, camL(128, 104, 3.4, 2.7, 900)], [{ at: 'jentiknya', glow: 'Ajt0', times: 2 }, { at: 'menyaring', glow: 'Ajt1', times: 2 }]),
          L('n7-6s', [dua, cam(110, 84, 1.3, 900)]),
          L('n7-7', [kiri, camL(110, 84, 1.7, 1.5, 900)], [{ at: 'katak', jump: 'Akatak' }, { at: 'capung', glow: 'Acapung', times: 2 }, { at: 'burung', birds: 3 }]),
          L('n7-8', [kanan, camR(110, 84, 1.7, 1.5, 900)], [{ at: 'sepi', emote: 'rakaB', icon: 'question', dur: 1000 }]),
          L('n7-9', [camR(124, 88, 3, 2.4, 900)], [{ at: 'bunga', glow: 'Bbunga1', times: 2 }, { at: 'tamunya', sticker: 'sweat', at_: [0.5, 0.3] }]),
          L('n7-10', [camR(100, 80, 1.6, 1.4, 900)], [{ at: 'berdebat', label: 'ILMUWAN BERDEBAT', x: R(100), y: 58, bg: NAVY, size: 15, dur: 0 }]),
          L('n7-11', [{ label: '"SERANGGA LAIN MENGGANTIKAN"', x: R(90), y: 68, bg: TANPA, size: 11, dur: 0 }]),
          L('n7-12', [{ label: '"RANTAI MAKANAN GOYAH"', x: R(112), y: 76, bg: ADA, size: 11, dur: 0 }], [{ at: 'goyah', shake: 200 }]),
          L('n7-13', [{ clearLabels: true }, camR(84, 82, 2.4, 2, 900)], [{ at: 'cokelat', stamp: 'MITOS', at_: [0.5, 0.36] }]),
          L('n7-14', [{ show: 'Bkakao', dur: 300 }, camR(76, 80, 3, 2.4, 800)], [{ at: 'agas', show: 'Bagas', dur: 300 }, { at: 'agas', move: 'Bagas', to: R(72), toY: 76, dur: 900 },
            { at: 'kerabat', label: 'KAKAO ← AGAS', x: R(76), y: 62, bg: NAVY, size: 13, dur: 0 }]),
          L('n7-15', [{ clearLabels: true }, camR(96, 86, 3, 2.4, 900)], [{ at: 'menggaruk', mug: 'ny_andi_face_pusing', name: 'ANDI', color: TANPA, life: 1800 },
            { at: 'salah', dialog: 'andiB', face: 'ny_andi_face_pusing', name: 'ANDI', text: 'Jadi selama ini aku salah sangka.', dur: 200 }]),
          L('n7-16', [dua, cam(110, 84, 1.3, 900)], [skor(5)]),
          L('n7-o', [kiri, camL(126, 86, 2.8, 2.3, 900)], [{ at: 'menghapus', emote: 'rakaA', icon: 'question', dur: 1000 }]),
        ], { props: [{ id: 'Bkakao', sprite: 'nyp_kakao', x: R(70), y: 84, depth: 25, hidden: true }, { id: 'Bagas', sprite: 'nyp_agas', x: R(50), y: 60, depth: 40, hidden: true }],
          // tokoh sudah di rawa (setelah berjalan masuk di n7-1 sisi A); sisi B langsung di tempat
        }),
      ],
    },
    // ================= BAB 8 — STRUK SETAHUN (short) =================
    {
      id: 'bab-8', title: 'Struk setahun',
      scenes: [
        petaBelah([
          L('n8-j', [cam(110, 64, 2.6, 2200)], [{ at: 'Bu', glow: 'ArumahRaka', times: 2 }, { at: 'buku', glow: 'BrumahRaka', times: 2 }]),
          L('n8-s', [{ bigHook: 'BIAYA NYAMUK SETAHUN?', chips: [['ADA', ADA], ['vs'], ['TANPA', TANPA]], dur: 2400 }, cam(110, 64, 2.2, 1800)]),
        ], { clock: 'TAHUN 1' }),
        makan([
          L('n8-1', [cam(v(96, 86), 80, 1.8, 1000)], [{ at: 'Ningsih', tag: 'ningsihA', text: 'BU NINGSIH', color: ADA }, { at: 'menghitung', glow: 'Akalk', times: 2 },
            { at: 'setahun', clock: 'TAHUN 1' }]),
          L('n8-1s', [{ untag: 'ningsihA' }, { focus: 'left', dur: 600 }], [{ at: 'Kanan', focus: 'right' }]),
          L('n8-2', [{ untag: 'ningsihA' }, kiri, camL(80, 86, 2.8, 2.3, 900)], [{ at: 'Obat', pop: 'Abeli0' }, { at: 'kotak', sfx: 'kaching', vol: 0.5 }]),
          L('n8-3', [camL(90, 86, 2.8, 2.3, 700)], [{ at: 'Losion', pop: 'Abeli1' }, { at: 'Raka', emote: 'rakaA', icon: 'sweat', dur: 900 }]),
          L('n8-4', [camL(120, 86, 2.6, 2.2, 800)], [{ at: 'Semprotan', pop: 'Abeli2' }, { at: 'raket', pop: 'Abeli3' }, { at: 'kelambu', pop: 'Abeli4' }]),
          { together: [{ receipt: 'ANTI-NYAMUK SETAHUN', stagger: 260,
              lines: [['Obat nyamuk bakar', 'Rp360.000'], ['Losion', 'Rp240.000'], ['Semprotan', 'Rp150.000'], ['Raket listrik', 'Rp80.000'], ['Kelambu', 'Rp60.000']],
              total: ['TOTAL', '±Rp890.000'], note: 'ilustrasi · bukan data', dur: 400 }, camL(100, 82, 1.6, 1.4, 1200), C('n8-5')] },
          L('n8-6', [{ clear: true }, camL(84, v(80, 72), 1.8, 1.6, 900)], [{ at: 'de be de', mug: 'ny_ningsih_face_pusing', name: 'BU NINGSIH', color: ADA, life: 1800 }]),
          L('n8-7', [{ clearLabels: true }, { counter: 'BEBAN DENGUE NASIONAL', value: 'RATUSAN JUTA US$', ukNilai: v(34, 27), src: 'studi 2015–2017', at: [0.5, v(0.32, 0.25)], dur: 0 }, camL(v(64, 84), v(80, 66), 1.5, 1.5, 700)],
            [{ at: 'ratusan', sfx: 'kaching', vol: 0.5 }]),
          L('n8-8', [camL(v(64, 84), v(82, 68), 1.6, 1.4, 900)], [{ at: 'rawat', emote: 'ningsihA', icon: 'sweat', dur: 1000 }]),
          L('n8-9', [{ clearLabels: true }, kanan, camR(v(100, 88), 84, 2.4, v(2, 1.7), 900)], [{ at: 'nol', stamp: 'Rp0', color: TANPA, at_: [0.5, 0.4] }]),
          L('n8-10', [camR(144, 86, 2.4, 1.9, 700)], [{ at: 'sepatu', show: 'Bsepatu', dur: 300 }, { at: 'sepatu', mug: 'ny_raka_face_senang', name: 'RAKA', color: TANPA, life: 1800 },
            { at: 'Raka', jump: 'rakaB', times: 2 }, { at: 'sekolah', label: v('SEPATU BARU (ilustrasi)', 'ILUSTRASI'), x: R(150), y: v(72, 69), bg: TANPA, size: 12, dur: 0 }]),
          L('n8-11', [{ clearLabels: true }, { hide: 'Bsepatu', dur: 200 }, { show: 'andiB', dur: 300 }, camR(160, 84, 2.4, 2, 900)], [{ at: 'kampung', label: 'KAMPUNG', x: R(152), y: v(72, 68), bg: NAVY, size: 11, dur: 0 },
            { at: 'kota', label: 'KOTA', x: R(152), y: v(79, 76), bg: NAVY, size: 13, dur: 0 }, { at: 'negara', label: 'NEGARA', x: R(152), y: v(86, 84), bg: NAVY, size: 15, dur: 0 }]),
          L('n8-12', [{ clearLabels: true }, dua, cam(100, 80, 1.3, 900)], [{ at: 0.35, score: SKOR, dur: 2200 }]),
          L('n8-o', [kiri, camL(v(100, 86), 86, 2.6, 2.2, 900)], [{ at: 'Berapa', emote: 'ningsihA', icon: 'question', dur: 1000 }]),
        ]),
      ],
    },
    // ================= BAB 9 — TWIST: SALAH SASARAN (short) =================
    {
      id: 'bab-9', title: 'Twist: salah sasaran',
      scenes: [
        petaBelah([
          L('n9-j', [cam(96, 60, 1.2, 1600)], [{ at: 'Papan', score: SKOR, corner: true, dur: 1600 }, { at: 'ragu', sticker: 'sus', at_: [0.5, 0.3] }]),
          L('n9-s', [{ bigHook: 'SEMUA NYAMUK JAHAT?', chips: [['TERNYATA', NAVY], ['TIDAK', TANPA]], dur: 2400 }, cam(30, 48, 2, 1800)]),
        ], { clock: 'TAHUN 1' }),
        {
          transition: 'clouds', sky: 'rumah', vGeser: 0.09, clock: 'TAHUN 1', note: NOTE, camera: { x: 96, y: 74, zoom: VERT ? 1.4 : 1.5 },
          props: [{ sprite: 'nyp_poster_peta', x: 30, y: 64, depth: 2 }, { sprite: 'nyp_ranjang', x: 40, y: 101, depth: 6 },
            ...Array.from({ length: 100 }, (_, i) => ({ id: 'ik' + i, sprite: 'nyp_ikon', ...KISI(i), depth: 4, hidden: true })),
            ...[22, 57, 83].map((i, k) => ({ id: 'ikM' + k, sprite: 'nyp_ikon_merah', ...KISI(i), depth: 5, hidden: true })),
            { id: 'kaca', sprite: 'nyp_kaca_pembesar', x: 156, y: 70, depth: 30, hidden: true, scale: 1.4 },
            { id: 'aedes', anim: 'ny_nyamuk_betina', sprite: 'ny_nyamuk_betina', x: 140, y: 68, scale: 0.5, depth: 31, hidden: true },
            { id: 'anofel', anim: 'ny_nyamuk_betina', sprite: 'ny_nyamuk_betina', x: 164, y: 60, scale: 0.5, depth: 31, hidden: true, flip: true },
            { id: 'jantan', anim: 'ny_nyamuk_jantan', sprite: 'ny_nyamuk_jantan', x: 60, y: 60, scale: 0.4, depth: 31, hidden: true },
            { id: 'bunga', sprite: 'nyp_bunga_rawa', x: 60, y: 76, depth: 30, hidden: true }],
          actors: [{ id: 'andi', sprite: 'andi', x: v(80, 90), y: 101, scale: TS }, { id: 'yuli', sprite: 'ny_yuli', x: v(128, 114), y: 101, scale: TS, face: 'left' }],
          steps: [
            L('n9-1', [cam(v(104, 102), 82, v(2, 1.6), 900)], [{ at: 0, tag: 'yuli', text: 'BIDAN YULI', color: '#38b764' }, { at: 0, tag: 'andi', text: 'ANDI', color: '#5d3fa6' },
              { at: 'Semua', dialog: 'andi', face: 'ny_andi_face_kaget', name: 'ANDI', text: 'Semua nyamuk berbahaya?', dur: 200 }]),
            L('n9-2', [{ untag: ['yuli', 'andi'] }, cam(v(128, 114), 84, v(2.6, 2), 800)], [{ at: 'tidak', mug: 'ny_yuli_face_senang', name: 'BIDAN YULI', color: TANPA, life: 1500 }]),
            L('n9-3', [cam(v(110, 98), 58, v(1.6, 1), 1000), { move: 'andi', to: 50, dur: 900 }, { move: 'yuli', to: 160, dur: 900 }], [...Array.from({ length: 100 }, (_, i) => ({ at: 0.05 + (i / 100) * 0.7, show: 'ik' + i, dur: 120 })),
              { at: 'jenis', label: '±3.500 JENIS (1 ikon ≈ 35)', x: v(110, 98), y: v(24, 29), bg: NAVY, size: 13, dur: 0 }]),
            L('n9-4', [cam(v(110, 98), 58, v(1.7, 1.08), 900)], [{ at: 'menularkan', glow: 'ik57', times: 2 }]),
            L('n9-5', [{ clearLabels: true }, cam(v(110, 98), 58, v(1.6, 1), 900)], [{ at: 'kurang', show: 'ikM0', dur: 200 }, { at: 'kurang', show: 'ikM1', dur: 200 }, { at: 'seratus', show: 'ikM2', dur: 200 },
              { at: 'setengah', label: '88 JENIS (±2,5%)', x: v(110, 98), y: v(24, 29), bg: ADA, size: 15, dur: 0 }]),
            L('n9-6', [{ clearLabels: true }, cam(v(60, 54), 74, v(2.4, 1.7), 900)], [{ at: 0, show: 'jantan', dur: 300 }, { at: 0, show: 'bunga', dur: 300 },
              { at: 'betina', label: v('JANTAN: NEKTAR · BETINA: DARAH', 'JANTAN: NEKTAR'), x: v(60, 64), y: 47, bg: NAVY, size: 11, dur: 0 }]),
            L('n9-7', [{ clearLabels: true }, cam(v(110, 98), 60, v(1.6, 1.05), 900)], [{ at: 'bukan', glow: 'ikM1', times: 2 }]),
            L('n9-8', [...(VERT ? [] : [...Array.from({ length: 100 }, (_, i) => 'ik' + i), 'ikM0', 'ikM1', 'ikM2'].map(id => ({ hide: id, dur: 150 }))), { show: 'kaca', dur: 400 }, { show: 'aedes', dur: 400 }, ...(VERT ? [] : [{ move: 'yuli', to: 182, dur: 350 }]), cam(152, 74, v(2.4, 1.6), 350)], [{ at: 0.3, label: 'AEDES', x: 140, y: 73, bg: ADA, size: 14, dur: 0 }, { at: 'a-no-fe', show: 'anofel', dur: 200 },
              { at: 'a-no-fe', label: 'ANOPHELES', x: v(170, 161), y: v(69, 47), bg: ADA, size: 14, dur: 0 }]),
            L('n9-9', [{ clearLabels: true }, ...(VERT ? [] : [{ move: 'yuli', to: 160, dur: 900 }]), cam(v(96, 56), 80, v(1.6, 1.3), 900)], [{ at: 'rumah', emote: 'andi', icon: 'exclaim', dur: 900 }]),
            L('n9-10', [{ clearLabels: true }, cam(v(60, 54), 84, v(2.4, 1.7), 900)], [{ at: 'membongkar', mug: 'ny_andi_face_kaget', name: 'ANDI', color: ADA, life: 1600 }, { at: 'tikus', stamp: 'SALAH SASARAN', ...(VERT ? { size: 32 } : {}), at_: [v(0.5, 0.5), v(0.3, 0.26)] }]),
            L('n9-11', [cam(v(104, 150), 82, 1.6, 900)], [{ at: 'memusnahkan', emote: 'yuli', icon: 'note', dur: 1000 }]),
            L('n9-o', [cam(v(140, 156), 82, v(2.2, 1.8), 900)], [{ at: 'waspada', sticker: 'sus', at_: [0.5, 0.3] }]),
          ],
        },
      ],
    },
    // ================= BAB 10 — TWIST: DIJINAKKAN (short; dunia nyata, tanpa layar terbelah) =================
    {
      id: 'bab-10', title: 'Twist: dijinakkan, bukan dimusnahkan',
      scenes: [
        // sisipan peta pusat (review Cakra): dunia nyata, peta kembali satu
        peta([
          L('n10-s', [{ bigHook: 'LAWAN NYAMUK DENGAN NYAMUK', chips: [['WOLBACHIA', TANPA]], dur: 2600 }, camL(110, 64, 1.8, 1.6, 2000)]),
          L('n10-j', [camL(110, 64, 2.6, 2.2, 1800), { tint: 0.45, color: MALAM, dur: 800 }], [{ at: 'Ngiiing', glow: 'ArumahRaka', times: 2 }]),
        ], { clock: 'HARI INI', actors: [topTokoh('andi', 110, 70)], walkers: 6 }),
        kamar([
          { tint: 0.3, color: MALAM, dur: 0 },
          L('n10-1', [cam(v(150, 162), 86, VERT ? 1.8 : 2.6, 1000)], [{ at: 0, move: 'Anyamuk', to: 150, toY: 74, dur: 1400 }, { at: 'menggerutu', mug: 'ny_andi_face_senang', name: 'ANDI', color: TANPA, life: 1600 },
            { at: 'ingat', emote: 'andiA', icon: 'exclaim', dur: 900 }]),
        ], { split: false, andi: true, clock: 'HARI INI', only: 'long' }),
        {
          transition: 'clouds', sky: 'ocean', clock: 'HARI INI', note: 'Data: uji Yogyakarta (NEJM 2021) · WMP', noExt: true, camera: { x: 96, y: 56, zoom: 1 },
          props: [{ sprite: 'map_indo', x: 96, y: 108, depth: 2 },
            { id: 'jogja', sprite: 'nyp_titik_merah', x: 66, y: 64, center: true, depth: 6, hidden: true, blink: 500, scale: 2 },
            ...[[52, 60], [57, 61], [63, 60], [118, 71], [90, 38]].map(([x, y], i) => ({ id: 'kota' + i, sprite: 'nyp_titik_merah', x, y, center: true, depth: 6, hidden: true, scale: 1.5 })),
            { id: 'nyW', anim: 'ny_nyamuk_w', sprite: 'ny_nyamuk_w', x: 140, y: 40, scale: 0.9, center: true, depth: 30, hidden: true },
            { id: 'perisai', sprite: 'nyp_perisai', x: 152, y: 46, center: true, depth: 31, hidden: true, scale: 1.4 },
            { id: 'virus', sprite: 'nyp_virus', x: 186, y: 30, center: true, depth: 31, hidden: true, scale: 1.4 },
            { id: 'tabung', sprite: 'nyp_tabung', x: 40, y: 50, depth: 31, hidden: true, scale: 1.5 }],
          actors: [],
          steps: [
            L('n10-2', [cam(66, 60, v(2.4, 1.7), 1200)], [{ at: 'Yogyakarta', show: 'jogja', dur: 300 }, { at: 'Yogyakarta', label: 'YOGYAKARTA', x: 66, y: 50, bg: TANPA, size: 14, dur: 0 }]),
            L('n10-3', [{ clearLabels: true }, cam(140, 46, v(2.2, 1.6), 1000)], [{ at: 'bakteri', show: 'nyW', dur: 400 }, { at: 'wol-ba', jump: 'nyW' }]),
            L('n10-4', [cam(140, v(46, 46), v(2.5, 1.8), 1400)], [{ at: 'alami', glow: 'nyW', times: 2 }]),
            L('n10-5', [{ clearLabels: true }, cam(140, v(34, 40), v(2.4, 1.6), 1200), { stamp: 'BUKAN REKAYASA\nGENETIK', color: TANPA, size: v(36, 28), angle: -4, at: [0.5, v(0.24, 0.22)], life: 2200 }]),
            L('n10-6', [cam(v(160, 152), v(42, 48), v(2.4, 1.6), 900)], [{ at: 'menghambat', show: 'perisai', dur: 300 }, { at: 'menghambat', show: 'virus', dur: 200 },
              { at: 'virus', move: 'virus', to: 158, toY: 40, dur: 600 }, { at: 'tubuh', move: 'virus', to: 190, toY: 20, dur: 500 }]),
            L('n10-7', [cam(v(140, 145), v(44, 48), v(1.8, 1.4), 900)], [{ at: 'sulit', glow: 'nyW', times: 1 }]),
            L('n10-8', [{ clearLabels: true }, { chart: 'TURUN DI YOGYAKARTA (uji 2021)', bars: [['Kasus dengue', 77, TANPA], ['Rawat inap', 86, TANPA]], suffix: '%', max: 100, place: 'left', dur: 0 }]),
            L('n10-9', [cam(v(96, 66), 60, v(1.1, 1.2), 900)], [{ at: 'delapan', sfx: 'success', vol: 0.5 }]),
            L('n10-10', [{ clearLabels: true }, cam(v(84, 66), 56, v(1.3, 1), 900)], [...(VERT ? [{ at: 0.42, camera: { x: 100, y: 56, zoom: 1 }, dur: 900 }] : []), ...[0, 1, 2, 3, 4].map(i => ({ at: 0.15 + i * 0.12, show: 'kota' + i, dur: 200 }))]),
            L('n10-11', [{ clearLabels: true }, cam(50, 50, 2, 900)], [{ at: 'jantan', show: 'tabung', dur: 300 }, { at: 'dimandulkan', label: 'BRIN: JANTAN MANDUL', x: 50, y: 30, bg: NAVY, size: 13, dur: 0 }]),
          ],
        },
        peta([
          L('n10-12', [{ clearLabels: true }, camL(84, 62, 2.6, 2.2, 1000)], [{ at: 'Ningsih', tag: 'ningsih', text: 'BU NINGSIH', color: ADA },
            { at: 'jumantik', untag: 'ningsih' }, { at: 'jumantik', move: 'ningsih', to: 70, toY: 62, dur: 1600, follow: true }, { at: 'jumantik', mug: 'ny_ningsih_face_senang', name: 'BU NINGSIH', color: TANPA, life: 1500 }]),
          L('n10-13', [camL(70, 62, 2.6, 2.2, 600)], [{ at: 'menguras', label: 'MENGURAS', x: 60, y: 50, bg: NAVY, size: 12, dur: 0 },
            { at: 'menutup', label: 'MENUTUP', x: 70, y: 44, bg: NAVY, size: 12, dur: 0 }, { at: 'mendaur', label: 'MENDAUR ULANG', x: 80, y: 38, bg: NAVY, size: 12, dur: 0 },
            { at: 'menguras', move: 'andi', to: 64, toY: 66, dur: 1400 }]),
          L('n10-14', [{ clearLabels: true }, camL(132, 74, 2.8, 2.3, 1000)], [{ at: 'ikan', glow: 'Akolam', times: 2 }, { at: 'jentik', move: 'tarno', to: 136, toY: 70, dur: 1000 }]),
          L('n10-15', [camL(136, 72, 3.2, 2.6, 800)], [{ at: 'tertawa', mug: 'ny_tarno_face_senang', name: 'PAK TARNO', color: TANPA, life: 1500 },
            { at: 'pahlawan', dialog: 'tarnoD', face: 'ny_tarno_face_senang', name: 'PAK TARNO', text: 'Berarti cupang saya pahlawan!', dur: 200 }]),
          L('n10-16', [camL(96, 60, 1.3, 1.2, 1200)], [{ at: 'nol', sfx: 'success', vol: 0.4 }]),
          L('n10-17', [{ clearLabels: true }, cam(96, 60, 1.1, 1400), { quote: 'Bukan dimusnahkan. Tapi dijinakkan.', sub: v('Wolbachia + 3M Plus · Andaikan', 'Wolbachia + 3M Plus'), dur: 2800 }]),
          L('n10-o', [camL(110, 64, 1.8, 1.6, 900)], [{ at: 'komentar', emote: 'andi', icon: 'note', dur: 1000 }]),
        ], { clock: 'HARI INI', actors: [topTokoh('ningsih', 100, 66), topTokoh('andi', 108, 70), topTokoh('tarno', 140, 66), topTokoh('raka', 116, 70),
          { id: 'tarnoD', sprite: 'ny_tarno', x: -40, y: 50, scale: 0.5, hidden: true }] }),
      ],
    },
    // ================= BAB 11 — PENUTUP (khusus long) =================
    {
      id: 'bab-11', title: 'Penutup', short: false,
      scenes: [
        peta([
          L('n11-j', [camL(84, 62, 2.4, 2, 1600)], [{ at: 0, move: 'ningsih', to: 62, toY: 70, dur: 2400 }, { at: 0, move: 'andi', to: 68, toY: 72, dur: 2400 }]),
          L('n11-1', [camL(96, 60, 1.2, 1.1, 1400)], [{ at: 'biasa', sfx: 'success', vol: 0.4 }]),
          L('n11-2', [{ score: SKOR, head: 'SKOR AKHIR', dur: 2200 }, cam(96, 60, 1.4, 2000)]),
          L('n11-3', [camL(110, 64, 2.4, 2, 900)], [{ at: 'ranjang', glow: 'Apusk', times: 1 }, { at: 'dompet', glow: 'ArumahRaka', times: 1 }]),
          L('n11-4', [camL(70, 86, 2, 1.7, 1000)], [{ at: 'kolam', glow: 'Akolam', times: 1 }, { at: 'rawa', camera: { x: 34, y: 92, zoom: VERT ? 1.8 : 2.2 }, dur: 700 }]),
          L('n11-5', [cam(96, 60, 1.3, 1000)]),
          L('n11-6', [cam(96, 60, 1.1, 1600), { quote: 'Bukan dunia tanpa nyamuk. Tapi dunia tanpa DBD dan malaria.', sub: v('Andaikan · Kampung Rawa Indah', 'Kampung Rawa Indah'), dur: 2800 }]),
          L('n11-7', [camL(110, 66, 2.8, 2.3, 1000)], [{ at: 'bak', label: 'MULAI DARI BAK MANDI', x: 110, y: 52, bg: TANPA, size: 13, dur: 0 }]),
          L('n11-8', [{ clearLabels: true }, camL(110, 66, 3, 2.4, 1000)], [{ at: 'Raka', move: 'raka', to: 116, toY: 66, dur: 900 }, { at: 'Andi', move: 'andi', to: 104, toY: 66, dur: 1100 }]),
          L('n11-9', [camL(104, 64, 2, 1.8, 900)], [{ at: 'komentar', emote: 'andi', icon: 'heart', dur: 1100 }]),
          L('n11-10', [{ bigHook: 'ANDAIKAN…', chips: [['KITA MULAI MALAM INI', TANPA]], dur: 2000 }, cam(96, 58, 1.1, 1600)]),
        ], { clock: 'PAGI', actors: [topTokoh('ningsih', 96, 50), topTokoh('andi', 104, 52), topTokoh('raka', 116, 70)] }),
      ],
    },
  ],
};
