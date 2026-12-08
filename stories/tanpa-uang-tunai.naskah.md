# Andaikan Uang Tunai Dihapus Besok Pagi
*Naskah draf 1 · narator: Fikri · ±7 menit long · 8 short · riset: `tanpa-uang-tunai.riset.md` · skema: `tanpa-uang-tunai.plan.md`*

## Instruksi Sistem / AI Parser (Baca Sebelum Eksekusi)
Naskah ini dirancang untuk **satu kali jalan** menghasilkan **1 video panjang (16:9 / 9:16)** dan **8 video pendek / Shorts (9:16)**:
1. **Aturan Heading Bab (`## Bab ...`):**
   - Seluruh baris judul bab (`## Bab 1 ...` s/d `## Bab 11 ...`) dan label sub-bagian (`**ADA TUNAI**`, `**TANPA TUNAI**`) hanya **penanda struktur & layout**.
   - **JANGAN PERNAH** memasukkan judul bab ke narasi, subtitle, atau kartu judul di layar (`chapterCards: false`).
2. **Aturan Render Video Panjang (`LONG`):**
   - Ambil **semua bab** (Bab 1–11): baris bernomor, baris `*(jembatan)*`, dan baris `*(long only)*`.
   - **Buang** baris `*(short)*`, `*(short only)*`, `*(short outro)*`, dan keterangan `[SHORT: SKIP BAB INI]`.
3. **Aturan Render Video Pendek (`SHORT`):**
   - **Lewati** bab bertanda `[SHORT: SKIP BAB INI]` (Bab 1, Bab 2, Bab 11).
   - Untuk 8 bab sisanya (Bab 3–10): `*(short)*` → baris bernomor (kecuali `*(long only)*`, termasuk `Ns. *(short only)*`) → `*(short outro)*`.
   - **Buang** baris `*(jembatan)*` dan `*(long only)*`.
   - 9:16 memakai **`vSwap`**: satu sisi layar penuh, pindah sisi dengan sapuan (TIDAK ditumpuk atas–bawah).

**Cara baca umum**
- Teks biasa = ucapan narator. **[ … ]** = kata kunci di layar (kata *miring* = warna sorot). *Miring biasa* = catatan visual.
- **Label tetap di pojok layar sepanjang video & tiap short:** `ANDAIAN · RUPIAH TUNAI TETAP SAH`.
- Tokoh tetap: **Andi** (penjelajah Andaikan, kacamata selam cyan di dahi). Tempat pusat: **Pasar Kemuning** (fiktif).
  Tokoh lokal (fiktif): **Mbah Sumi** (68, penjual pecel, HP jadul), **Dimas** (11, cucu Mbah Sumi, celengan ayam),
  **Mbak Lilis** (warung kelontong serba pindai), **Pak Jaja** (tukang parkir), **Pak Rahmat** (bendahara masjid), **Bu Narti** (penjual sayur dari Dusun Atas).
- Layar terbelah: kiri **ADA TUNAI** (oranye, hari ini) · kanan **TANPA TUNAI** (teal, andaian). Jam: **HARI 1 → BULAN 6**.
- Papan skor berjalan **UNTUNG vs REPOT** (siapa yang diuntungkan vs siapa yang repot di dunia tanpa tunai); tiap bab menambah satu nama di tiap kolom.
- "Kode bayar" = kode QR generik (logo QRIS asli **tidak** digambar). Tanpa merek dompet digital/bank.

---

## Bab 1 — Hook: Senin pagi tanpa tunai `[META: JANGAN RENDER/UCAPKAN]` `[SHORT: SKIP BAB INI — kilas maju long]`

*Visual: peta Pasar Kemuning sisi TANPA TUNAI (kilas maju) → adegan dekat cepat 3 potong (lapak pecel, gang Dimas, warung Lilis), ±2–3 dtk tiap potong. `bigHook: 'ANDAIKAN TANPA TUNAI'`, chips UNTUNG · atau · REPOT?*

1. Senin pagi. Pembeli pecel Mbah Sumi mengangkat HP. **[SENIN *PAGI*]**
2. Mbah Sumi cuma bisa mengangkat bahu. **[BAYAR *PAKAI APA*?]**
3. Koin celengan Dimas tak bisa dibelikan apa-apa. **[KOIN *TAK LAKU*]**
4. Warung Mbak Lilis malah antre panjang. **[ANTRE *PANJANG*]**
5. Siapa yang untung? Siapa yang repot? **[*UNTUNG* atau *REPOT*?]**
6. Tenang, ini cuma andaian. Uang tunaimu tetap sah. **[INI *ANDAIAN* · TUNAI TETAP SAH]**
7. Andaikan uang tunai dihapus besok pagi… ayo kita lihat! **[Overlay: ANDAIKAN]** *(langsung masuk Bab 2, tanpa layar hitam)*

---

## Bab 2 — Pasar Kemuning hari ini `[META: JANGAN RENDER/UCAPKAN]` `[SHORT: SKIP BAB INI — perkenalan tokoh]`

*Visual: peta pusat utuh (belum terbelah), warga `walkers`; zoom ke tiap tokoh 2–3 dtk; kartu BI (D1–D4); Andi menurunkan kacamata selam → `transition: 'clouds'` → peta terbelah ADA TUNAI | TANPA TUNAI, papan skor kosong muncul.*

*(jembatan)* Semua berawal dari satu tempat: Pasar Kemuning.

1. Ini Pasar Kemuning, hari ini. Uang tunai masih ada. **[PASAR *KEMUNING*]**
2. Mbah Sumi, enam puluh delapan tahun, jualan pecel sejak muda. **[MBAH SUMI · *68 TAHUN*]**
3. HP-nya jadul. Cuma bisa telepon dan SMS. **[HP *JADUL*]**
4. Cucunya, Dimas, sebelas tahun. Celengan ayamnya hampir penuh. **[DIMAS · *11 TAHUN*]**
5. Di seberang, warung Mbak Lilis sudah serba pindai. **[MBAK LILIS · *SERBA PINDAI*]**
6. Pak Jaja menjaga parkir, dibayar dua ribuan. **[PAK JAJA · *PARKIR*]**
7. Pengguna QRIS kini hampir tujuh puluh dua juta orang. **[PINDAI *MELESAT* · *71,9 JUTA* PENGGUNA]**
8. Transaksinya naik tujuh puluh persen dalam setahun. **[TRANSAKSI *+71%* SETAHUN]**
9. Tapi uang kertas dan koin juga masih bertambah. **[UANG TUNAI BEREDAR *+11,5%*]**
10. Dua-duanya tumbuh bersamaan. **[DUA-DUANYA *TUMBUH*]**
11. Andi menurunkan kacamata selam, lalu menyelam. **[ANDI *MENYELAM*]**
12. Pasarnya kini dua: yang masih ada tunai, dan yang tanpa tunai. **[*ADA TUNAI* | *TANPA TUNAI*]**
13. Kita hitung: siapa yang untung, siapa yang repot. **[Papan *UNTUNG 0 : 0 REPOT*]**

---

## Bab 3 — Pecel Mbah Sumi `[META: JANGAN RENDER/UCAPKAN]`

*Visual: peta → zoom lapak pecel. Jam HARI 1. Kiri: pembeli menyerahkan lembaran, Mbah tersenyum. Kanan: antrean mengangkat HP, Mbah mengangkat bahu → pembeli berjalan (`crowd goto`) ke warung Lilis → Lilis menerima notifikasi "ting" beruntun → HARI 3: Mbah Sumi memegang kertas kode bayar milik Lilis. Akhir: papan skor +1/+1.*

*(jembatan)* Hari pertama, Andi mampir ke lapak pecel Mbah Sumi.
*(short)* Andaikan uang tunai dihapus. Nenek penjual pecel bagaimana? **[ANDAIKAN *TANPA TUNAI*]**

1. Hari pertama tanpa tunai. **[HARI *1*]**

**ADA TUNAI**
2. Di sisi tunai, pembeli menyodorkan sepuluh ribu. Beres. **[*Rp10.000* · BERES]**

**TANPA TUNAI**
3. Di sisi tanpa tunai, semua pembeli ingin bayar pakai pindai. **[MAU *PINDAI*]**
4. Tapi Mbah Sumi tak punya kode bayar. HP-nya tak bisa. **[TANPA *KODE BAYAR*]**
5. Sekitar satu dari delapan orang Indonesia adalah lansia. **[1 DARI 8 = *LANSIA*]**
6. Dan baru sekitar sepertiga lansia yang memakai internet. **[±⅓ LANSIA *ONLINE*]**
7. Pembeli pun pindah ke warung Mbak Lilis. **[PEMBELI *PINDAH*]**
8. Di sana tak ada urusan kembalian. Uang langsung masuk. **[TANPA *KEMBALIAN*]**
9. Catatan penjualannya rapi dengan sendirinya. **[CATATAN *OTOMATIS*]**
10. Hari ketiga, Mbah Sumi menumpang kode bayar Mbak Lilis. **[*NUMPANG* KODE]**
11. Uangnya masuk ke rekening Lilis. Mbah Sumi cuma bisa percaya. **[CUMA BISA *PERCAYA*]**
12. Yang siap digital makin ramai. Yang belum, ditinggal pembeli. *(punchline)* **[UNTUNG +1: *PEDAGANG SIAP PINDAI* · REPOT +1: *LANSIA*]**
*(short outro)* Di sekitarmu ada Mbah Sumi juga? Tulis di komentar. **[ADA *MBAH SUMI*?]**

---

## Bab 4 — Seribu, dua ribu `[META: JANGAN RENDER/UCAPKAN]`

*Visual: peta → zoom parkiran. Jam MINGGU 1. Kiri: lembaran dua ribu lecek berpindah tangan. Kanan: Pak Jaja menempel stiker kode di rompi; ikon HP · akun · kuota · baterai muncul satu-satu; pengendara memindai → silang merah → motor melaju; pengamen & tukang sapu menggaruk kepala. Lalu kasir warung: toples permen dicoret, struk "PAS". Akhir: skor +1/+1.*

*(jembatan)* Dari lapak pecel, Andi berjalan ke parkiran pasar.
*(short)* Andaikan uang tunai hilang. Bayar parkir dua ribu pakai apa? **[PARKIR *Rp2.000*?]**

1. Minggu pertama. Pak Jaja meniup peluit seperti biasa. **[MINGGU *1*]**

**ADA TUNAI**
2. Di sisi tunai, pengendara menyodorkan dua ribuan lecek. **[*Rp2.000* LECEK]**

**TANPA TUNAI**
3. Di sisi tanpa tunai, Pak Jaja menempel kode di rompinya. **[KODE BAYAR DI *ROMPI*]**
4. Biaya pindai transaksi kecil memang sudah nol rupiah. **[BIAYA PINDAI ≤Rp100 RB: *Rp0*]**
5. Tapi tetap butuh HP pintar, akun, kuota, dan baterai. **[HP · AKUN · *KUOTA* · BATERAI]**
6. Pengendara buru-buru. Pindainya gagal. Motornya sudah pergi. **[GAGAL *PINDAI*]**
7. Pengamen dan tukang sapu pasar ikut kebingungan. **[*RECEH* HILANG]**
8. Tapi ada yang senang: para pembeli. **[PEMBELI *SENANG*]**
9. Tak ada lagi kembalian diganti permen. **[KEMBALIAN ≠ *PERMEN*]**
10. Belanja dua puluh tiga ribu lima ratus, dibayar pas. **[*Rp23.500* · PAS]** *(ilustrasi)*
11. Receh itu kecil bagi pembeli, besar bagi yang hidup darinya. *(punchline)* **[UNTUNG +1: *PEMBELI* · REPOT +1: *PEKERJA RECEH*]**
*(short outro)* Kalau tunai hilang, siapa yang pertama kehilangan penghasilan? **[*SIAPA* DULUAN?]**

---

## Bab 5 — Celengan ayam Dimas `[META: JANGAN RENDER/UCAPKAN]`

*Visual: peta → zoom rumah Dimas (gang). Jam MINGGU 2. Kiri: Dimas menggoyang celengan, bunyi koin. Kanan: celengan diberi label "TAK BERLAKU", panah ke rekening; uang saku berubah jadi angka di HP ibu; ibu di kantor melihat notifikasi "Dimas jajan"; Dimas bingung (emote ?). Kartu SNLIK 2026; kartu Lebaran. Akhir: celengan ayam bertopi pensiun, skor +1/+1.*

*(jembatan)* Sore itu, Andi mampir ke rumah Dimas, cucu Mbah Sumi.
*(short)* Andaikan uang kertas tak berlaku. Celengan ayammu bagaimana? **[CELENGAN *AYAM*?]**

1. Dimas menatap celengan ayamnya yang hampir penuh. **[CELENGAN *AYAM*]**
2. Dua tahun menabung. Kini isinya tak bisa dibelanjakan. **[*TAK BISA* DIBELANJAKAN]** *(ilustrasi)*
3. Uangnya harus disetor dulu ke rekening orang dewasa. **[SETOR KE *REKENING*]**
4. Mulai sekarang, uang saku Dimas cuma angka di HP ibunya. **[UANG SAKU = *ANGKA*]**
5. Ibunya senang. Jajan Dimas bisa dipantau dari tempat kerja. **[JAJAN *TERPANTAU*]**
6. Tapi Dimas bingung. Uangnya tak terlihat, kapan habisnya? **[KAPAN *HABIS*?]**
7. Dulu, Dimas belajar dari dompet yang makin tipis. **[DOMPET *MENIPIS*]**
8. Survei nasional tahun ini menemukan hal penting. **[SURVEI *OJK · LPS · BPS 2026*]**
9. Melek keuangan paling rendah justru ada di usia remaja. **[USIA 15–17: *56%*]**
10. *(long only)* Salam tempel Lebaran pun ikut hilang. **[SALAM TEMPEL *HILANG*]** *(kartu kecil: "Lebaran 2026: BI siapkan Rp185,6 T uang tunai")*
11. Celengan ayam pensiun. Pelajaran menabungnya ikut pensiun? *(punchline)* **[UNTUNG +1: *ORANG TUA* · REPOT +1: *ANAK*]**
*(short outro)* Dulu kamu belajar menabung pakai celengan apa? **[CELENGAN *APA*?]**

---

## Bab 6 — Kotak amal & amplop kondangan `[META: JANGAN RENDER/UCAPKAN]`

*Visual: peta → zoom masjid di ujung pasar (tampak luar & serambi, hormat, tanpa tokoh di area salat). Jam MINGGU 3. Kiri: lembaran dilipat kecil masuk kotak kayu. Kanan: kotak kayu bertempel kode; Pak Rahmat tersenyum, grafik laporan muncul di papan pengumuman; kaca pembesar menyorot stiker (asli vs tempelan); daftar nama pemberi bergulir. Lalu undangan pernikahan berkode; Andi berpikir (emote ?). Akhir: skor +1/+1.*

*(jembatan)* Jumat siang, Andi ikut ke masjid di ujung pasar.
*(short)* Andaikan uang tunai dihapus. Kotak amal masjid bagaimana? **[KOTAK *AMAL*?]**

**ADA TUNAI**
1. Di sisi tunai, lembaran dilipat masuk kotak, tanpa nama. **[*TANPA NAMA*]**

**TANPA TUNAI**
2. Di sisi tanpa tunai, kotak amal kayu ditempeli kode bayar. **[KOTAK AMAL *+ KODE*]**
3. Pak Rahmat, bendahara masjid, lega. **[PAK RAHMAT · *BENDAHARA*]**
4. Tak perlu menghitung koin sampai larut malam. **[HITUNG *OTOMATIS*]**
5. Laporan infak muncul rapi, bisa dibaca semua jamaah. **[LAPORAN *TERBUKA*]**
6. Tapi stiker kode bayar harus dijaga. **[JAGA *STIKERNYA*]**
7. Dulu pernah ada stiker palsu di puluhan kotak amal. **[2023 · STIKER *PALSU*]**
8. Ada yang lebih halus. Dulu, orang bisa memberi diam-diam. **[MEMBERI *DIAM-DIAM*]**
9. Kini, tiap pindai meninggalkan nama di catatan. **[NAMA *TERCATAT*]**
10. Amplop kondangan pun berubah jadi kode di undangan. **[AMPLOP → *KODE*]**
11. *(long only)* Andi menatap undangan itu lama. Kasih berapa, ya? **[KASIH *BERAPA*?]**
12. Kotak amal makin rapi. Tapi rahasia kecil si pemberi hilang. *(punchline)* **[UNTUNG +1: *BENDAHARA* · REPOT +1: *PEMBERI DIAM-DIAM*]**
*(short outro)* Kamu lebih nyaman beramal pakai tunai atau pindai? **[TUNAI atau *PINDAI*?]**

---

## Bab 7 — Belanja jadi lebih boros? `[META: JANGAN RENDER/UCAPKAN]`

*Visual: peta → zoom deretan jajanan. Jam BULAN 1. Kiri: dompet Andi menipis → Andi berhenti. Kanan: "pindai · pindai · pindai" cepat (3 potong 1 dtk); struk panjang menjuntai ke lantai (label ilustrasi); kartu jurnal (71 studi · 17 negara); riwayat transaksi bergulir di HP; stempel "ES TEH ×14". Akhir: skor +1/+1.*

*(jembatan)* Bulan pertama, giliran Andi sendiri yang tergoda.
*(short)* Andaikan semua bayar pakai pindai. Kita jadi lebih boros? **[LEBIH *BOROS*?]**

**ADA TUNAI**
1. Dengan tunai, Andi berhenti jajan saat dompetnya tipis. **[DOMPET TIPIS = *STOP*]**

**TANPA TUNAI**
2. Tanpa tunai, dompetnya tak pernah terasa tipis. **[TAK TERASA *TIPIS*]**
3. Pindai gorengan. Pindai es teh. Pindai lagi. **[PINDAI · PINDAI · *PINDAI*]**
4. Akhir bulan, struknya panjang sekali. **[Struk Andi]** *(ilustrasi)*
5. Peneliti menyebutnya efek tanpa tunai. **[EFEK *TANPA TUNAI*]**
6. Tinjauan atas tujuh puluh satu penelitian menemukannya. **[*71 STUDI* · 17 NEGARA]**
7. Orang cenderung belanja lebih banyak saat tak memegang uang. **[BELANJA *LEBIH BANYAK*]**
8. Efeknya kecil, tapi nyata. **[KECIL, TAPI *NYATA*]**
9. Untungnya, tiap pindai tercatat di riwayat. **[RIWAYAT *TERCATAT*]**
10. Yang rajin mengecek riwayat, malah bisa lebih hemat. **[RAJIN CEK = *HEMAT*]**
11. *(long only)* Andi membuka riwayatnya. Empat belas kali beli es teh. **[ES TEH *×14*]** *(ilustrasi)*
12. Uangnya sama. Yang hilang cuma rasa "uangku berkurang". *(punchline)* **[UNTUNG +1: *YANG RAJIN MENCATAT* · REPOT +1: *YANG MUDAH TERGODA*]**
*(short outro)* Jujur, kamu lebih boros pakai tunai atau pindai? **[LEBIH BOROS *MANA*?]**

---

## Bab 8 — Copet menganggur, penipu pindah `[META: JANGAN RENDER/UCAPKAN]`

*Visual: peta → zoom lorong pasar. Jam BULAN 3. Kiri: tangan siluet merogoh saku (tanpa wajah). Kanan: siluet copet duduk bengong di bangku, dompet terbuka isinya hanya kartu identitas; uang palsu "dicoret". Lalu siluet yang sama "masuk" ke layar HP; gelembung pesan/tautan/kode palsu berjatuhan; kartu IASC; HP Mbah Sumi berbunyi "SELAMAT! HADIAH"; Dimas merebut HP (stiker JANGAN DIKLIK!). Akhir: skor +1/+1.*

*(jembatan)* Bulan ketiga, Andi mendengar kabar aneh dari pos parkir.
*(short)* Andaikan uang tunai hilang. Copet menganggur, penipu ke mana? **[PENIPU *PINDAH*?]**

**TANPA TUNAI**
1. Copet di Pasar Kemuning tak punya pekerjaan lagi. **[COPET *MENGANGGUR*]**
2. Dompet di saku belakang isinya cuma KTP. **[DOMPET = *KTP*]**
3. Uang palsu juga ikut hilang. **[UANG PALSU *HILANG*]**

**ADA TUNAI**
4. Padahal di dunia nyata, uang palsu sudah jarang. **[*SUDAH JARANG*]**
5. Tahun lalu, cuma empat lembar di tiap sejuta lembar uang. **[2025: *4 PER SEJUTA*]**

**TANPA TUNAI**
6. Tapi penjahatnya tidak pensiun. Mereka pindah ke HP. **[PINDAH KE *HP*]**
7. Pesan palsu, tautan palsu, kode bayar palsu. **[PESAN · TAUTAN · *KODE PALSU*]**
8. Pusat aduan penipuan milik OJK mencatat semuanya. **[PUSAT ADUAN *PENIPUAN* · OJK]**
9. Belum dua tahun, laporannya sudah lebih dari tujuh ratus ribu. **[*700 RIBU+* LAPORAN]**
10. Suatu sore, HP Mbah Sumi berbunyi: "Anda dapat hadiah!" **[*HADIAH*?!]**
11. Dimas buru-buru merebut HP neneknya. **[*JANGAN* DIKLIK!]**
12. Copetnya hilang dari pasar. Tapi kini ia masuk lewat layar. *(punchline)* **[UNTUNG +1: *WARGA PASAR* · REPOT +1: *YANG BELUM WASPADA*]**
*(short outro)* Pernah dapat pesan "hadiah" begini? Cerita di komentar. **[PERNAH *DAPAT*?]**

---

## Bab 9 — Dusun tanpa sinyal `[META: JANGAN RENDER/UCAPKAN]`

*Visual: peta diperluas ke atas (jalan menanjak ke Dusun Atas di bukit, menara sinyal jauh). Jam BULAN 6. Bu Narti memikul keranjang sayur turun ke pasar → sayur laku (notifikasi masuk) → naik ke dusun, warung dusun: ikon sinyal 1 garis berkedip → silang. Lalu adegan laut: kapal abu-abu generik (tanpa nomor lambung) membawa peti uang ke pulau kecil; kartu "Ekspedisi Rupiah". Akhir: skor +1/+1.*

*(jembatan)* Bulan keenam, Andi bertemu Bu Narti yang turun dari Dusun Atas.
*(short)* Andaikan tunai dihapus. Kampung tanpa sinyal bayar pakai apa? **[KAMPUNG *TANPA SINYAL*?]**

1. Bu Narti tinggal di dusun di balik bukit. **[DUSUN *ATAS*]**
2. Di rumahnya, sinyal cuma satu garis. Kadang hilang. **[SINYAL *1 GARIS*]**
3. Sekitar dua ribu desa belum dapat sinyal 4G. **[±2.000 DESA DI INDONESIA *TANPA 4G*]**

**TANPA TUNAI**
4. Di pasar, sayurnya laku dan dibayar pindai. **[SAYUR *LAKU*]**
5. Tapi pulang ke dusun, warung di sana tak bisa menerima pindai. **[WARUNG DUSUN: *TANPA SINYAL*]**
6. Saldonya ada. Tapi berasnya tak bisa dibeli. **[SALDO ADA · BERAS *TIDAK*]**

**ADA TUNAI**
7. Di dunia nyata, tunai justru diantar sampai pulau terluar. **[DIANTAR KE *PULAU TERLUAR*]**
8. BI dan TNI AL mengirimnya dengan kapal perang. **[BANK INDONESIA · KAPAL *TNI AL*]**
9. Tahun ini, ekspedisinya menyinggahi puluhan pulau. **[EKSPEDISI *RUPIAH* 2026]**

**TANPA TUNAI**
10. Kalau tunai dihapus, ongkos cetak dan kirim uang memang hemat. **[ONGKOS *HEMAT*]**
11. Tapi kampung terjauh kehilangan alat bayar yang pasti jalan. **[ALAT BAYAR *PASTI JALAN*]**
12. Uang digital butuh sinyal. Uang kertas cuma butuh tangan. *(punchline)* **[UNTUNG +1: *ONGKOS CETAK UANG* · REPOT +1: *KAMPUNG TANPA SINYAL*]**
*(short outro)* Di kampungmu, sinyalnya sudah kuat? **[SINYAL *KAMPUNGMU*?]**

---

## Bab 10 — Twist: skornya seri `[META: JANGAN RENDER/UCAPKAN]`

*Visual: peta pusat, Andi berdiri di garis belah. Papan skor penuh 7 : 7 → kolom REPOT disorot (ikon lansia, anak, tukang parkir, pemberi amal, dusun). Lalu garis belah memudar; kartu kutipan UU 7/2011 Pasal 23 (teks besar, untuk tangkapan layar); stempel "TETAP SAH"; kartu BI. Akhir: kartu kutipan `{ quote }` "Tunai dan pindai saling menambal."*

*(jembatan)* Enam bulan berlalu. Andi kembali ke tengah Pasar Kemuning.
*(short)* Uang tunai mau dihapus? Ini faktanya. **[UANG TUNAI *DIHAPUS*?]**

1. *(long only)* Papan skor akhirnya penuh. **[SKOR *AKHIR*]**
2. *(long only)* Tujuh untung, tujuh repot. Seri. **[*7 : 7*]**
3. *(long only)* Tapi lihat siapa yang ada di kolom repot. **[KOLOM *REPOT*]**
4. *(long only)* Lansia. Anak-anak. Pekerja receh. Kampung jauh. **[YANG PALING *RENTAN*]**
1s. *(short only)* Bayangkan uang tunai dihapus besok pagi. **[*TANPA TUNAI*]**
2s. *(short only)* Yang untung: pedagang dan pembeli yang sudah siap pindai. **[*UNTUNG*: YANG SIAP]**
3s. *(short only)* Yang repot: lansia, anak, pekerja receh, kampung jauh. **[*REPOT*: YANG RENTAN]**
5. Yang untung, kebanyakan sudah siap sejak awal. **[SUDAH *SIAP*]**
6. Yang repot, mereka yang paling sulit menyesuaikan diri. **[PALING *SULIT*]**
7. Untungnya, ini cuma andaian. **[INI *ANDAIAN*]**
8. Di dunia nyata, rupiah kertas dan logam tetap sah. **[RUPIAH TUNAI *TETAP SAH*]**
9. Undang-undang bahkan melarang orang menolak rupiah. **[*DILARANG* MENOLAK RUPIAH · UU 7/2011]**
10. Ancamannya kurungan, dan denda hingga dua ratus juta. **[KURUNGAN ≤1 TH · DENDA ≤*Rp200 JT*]**
11. Bank Indonesia juga menegaskan: tunai tidak dilarang. **[BI: TUNAI *TIDAK DILARANG*]**
12. Pedagang boleh pakai pindai, tapi tak boleh menolak tunai. **[PINDAI BOLEH · *TOLAK TUNAI* TIDAK]**
13. Rupiah digital yang sedang dikaji pun disebut pelengkap. **[RUPIAH DIGITAL = *PELENGKAP*]**
14. Tunai dan pindai bukan musuh. Mereka saling menambal. *(punchline)* **[SALING *MENAMBAL*]**
*(short outro)* Ada kabar "uang tunai dihapus"? Cek dulu. Tunai tetap sah. **[RUPIAH TUNAI *TETAP SAH*]**

---

## Bab 11 — Penutup `[META: JANGAN RENDER/UCAPKAN]` `[SHORT: SKIP BAB INI — penutup long]`

*Visual: Andi menaikkan kacamata selam → `transition: 'clouds'` → peta kembali utuh, pagi hari. Lapak pecel: Dimas menempel kode bayar di samping toples uang Mbah Sumi; pembeli pertama bayar lembaran, pembeli kedua memindai. Kartu kutipan akhir; Andi melambai.*

*(jembatan)* Andi menaikkan kacamata. Pasar kembali seperti hari ini.

1. Mbah Sumi masih menerima lembaran lecek, dengan senyum. **[MASIH *TERIMA TUNAI*]**
2. Dimas menempel kode bayar di lapak neneknya. **[DIMAS *BANTU NENEK*]**
3. Kini lapak pecel itu menerima dua-duanya. **[*TUNAI + PINDAI*]**
4. Masa depan makin digital. Tapi jangan tinggalkan siapa pun. **[JANGAN TINGGALKAN *SIAPA PUN*]**
5. Kamu tim tunai, tim pindai, atau tim dua-duanya? **[TIM *TUNAI* · TIM *PINDAI*]**
6. Tulis di kolom komentar. **[TULIS DI *KOMENTAR*]**
7. Sampai jumpa di andaian berikutnya! **[ANDAIKAN…]**

---

### Papan skor berjalan (UNTUNG vs REPOT, dunia tanpa tunai)
| Bab | UNTUNG +1 | REPOT +1 | Skor |
|---|---|---|---|
| 3 | Pedagang siap pindai | Lansia | 1 : 1 |
| 4 | Pembeli | Pekerja receh | 2 : 2 |
| 5 | Orang tua | Anak | 3 : 3 |
| 6 | Bendahara | Pemberi diam-diam | 4 : 4 |
| 7 | Yang rajin mencatat | Yang mudah tergoda | 5 : 5 |
| 8 | Warga pasar (copet & uang palsu hilang) | Yang belum waspada | 6 : 6 |
| 9 | Ongkos cetak uang | Kampung tanpa sinyal | 7 : 7 |

Skor = penilaian cerita *(ilustrasi)*, bukan data. Di short, skor tampil mini di pojok (`{ score, corner: true }`) hanya untuk bab itu (+1 / +1).

### Catatan ucapan (teks `speak`)
| Tulisan | Diucapkan |
|---|---|
| QRIS | "kris" (resmi BI; `internet-mati` dulu memakai "kyuris") |
| HP | "ha pe" |
| SMS | "es em es" |
| KTP | "ka te pe" |
| OJK | "o je ka" |
| BI (bila muncul di layar saja) | "be i" |
| TNI AL | "te en i a el" |
| 4G | "empat ge" |
| UU 7/2011 (layar saja) | tidak diucapkan; narasi: "undang-undang" |
| Rp2.000 / dua ribuan | "dua ribuan" |
| Rp23.500 | "dua puluh tiga ribu lima ratus" |
| Rp200 juta | "dua ratus juta" |
| 71,9 juta | "hampir tujuh puluh dua juta" |
| 70,95% | "tujuh puluh persen" (layar: +71%) |
| 11,5% | tidak diucapkan (layar saja) |
| 1 dari 8 | "satu dari delapan" |
| ⅓ | "sepertiga" |
| 56% | tidak diucapkan (layar saja) |
| 700 ribu+ | "lebih dari tujuh ratus ribu" |
| 4 per sejuta | "empat lembar di tiap sejuta lembar" |
| ±2.000 desa | "sekitar dua ribu desa" |
| 68 / 11 tahun | "enam puluh delapan" / "sebelas" |
| Andaikan… | jeda kecil sebelum "ayo kita lihat!" |

### Catatan fakta (rujukan ke `tanpa-uang-tunai.riset.md`)
- Bab 2 #8–9: pengguna QRIS 71,91 juta; transaksi +70,95% yoy (Okt 2026, RDG BI Nov 2026) → **D1, D3**.
- Bab 2 #10: uang kartal diedarkan +11,5% yoy (Okt 2026, BI) → **D4**.
- Bab 3 #5: lansia 11,97% penduduk ≈ 1 dari 8 (SUPAS 2025) → **L1**.
- Bab 3 #6: ±34% lansia mengakses internet (BPS 2025) → **L2** ⚠ cek tabel BPS.
- Bab 4 #4: MDR QRIS 0% untuk transaksi ≤ Rp100 ribu semua merchant (berlaku 1 Okt 2026) → **U1**.
- Bab 5 #8–9: SNLIK 2026, literasi usia 15–17 th 56,04% (terendah) → **L4, L5**.
- Bab 5 #11: Rp185,6 triliun uang tunai Ramadan–Idulfitri 2026 → **D6**.
- Bab 6 #7: stiker kode bayar palsu di 38 titik kotak amal, April 2023 → **P5**.
- Bab 7 #5–8: meta-analisis efek tanpa tunai (71 makalah, 17 negara; efek kecil tapi signifikan) → **U2**.
- Bab 8 #5: uang palsu 4 ppm (2025) → **U3**.
- Bab 8 #8–9: IASC OJK >700 ribu laporan (Nov 2024 – Sep 2026: 702.342) → **P1**.
- Bab 9 #3: ±2.000 desa belum terjangkau 4G (BAKTI, Agt 2026) → **L7** ⚠ angka beda antar sumber.
- Bab 9 #7–9: Ekspedisi Rupiah Berdaulat 2026, BI + TNI AL, kapal perang, puluhan pulau → **L8**.
- Bab 10 #8–10: UU 7/2011 Pasal 23 ayat 1 & Pasal 33 ayat 2 (kurungan ≤1 th, denda ≤Rp200 juta) → **F1, F2** ⚠ cek konsolidasi pasca-UU P2SK/KUHP.
- Bab 10 #11–12: BI tidak melarang tunai; merchant wajib menerima tunai (Sep 2026) → **F4**.
- Bab 10 #13: Rupiah Digital = komplemen (BI) → **F5**.
- Angka cerita (68/11 th, dua tahun menabung, Rp2.000, Rp23.500, struk Andi, es teh ×14, skor 7 : 7) = **ilustrasi**.
- Tanpa merek dompet digital/bank; tanpa logo QRIS; tanpa nama pejabat, masjid, atau pelaku nyata.

### Perkiraan durasi (rumus mesin: maks(1,3 dtk; huruf `speak` × 60 ms + 0,32 dtk) per kalimat + jeda 0,5 dtk/adegan)
| Bab | Long | Short |
|---|---|---|
| 1 Hook | ±23 dtk (kilas maju ±12 dtk) | — |
| 2 Pasar Kemuning hari ini | ±48 dtk | — |
| 3 Pecel Mbah Sumi | ±46 dtk | ±50 dtk |
| 4 Seribu, dua ribu | ±42 dtk | ±46 dtk |
| 5 Celengan ayam Dimas | ±43 dtk | ±44 dtk |
| 6 Kotak amal & amplop kondangan | ±44 dtk | ±44 dtk |
| 7 Belanja jadi lebih boros? | ±43 dtk | ±42 dtk |
| 8 Copet menganggur, penipu pindah | ±45 dtk | ±48 dtk |
| 9 Dusun tanpa sinyal | ±47 dtk | ±49 dtk |
| 10 Twist: skornya seri | ±49 dtk | ±51 dtk |
| 11 Penutup | ±26 dtk | — |
| **Total** | **±7,6 menit (±456 dtk, 133 kalimat)** | **8 short, 42–51 dtk** |

Semua kalimat ≤ ±63 huruf `speak`. Cek ulang dengan `node tools/pace.js stories/tanpa-uang-tunai.js` setelah animasi (jeda visual 2–4 dtk).
