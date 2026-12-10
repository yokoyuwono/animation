# Andaikan Semua Nyamuk Hilang dari Indonesia
*Naskah draf 1 (Bab 1 direvisi 10 Des 2026: standar hook) · narator: Fikri · long ±7 menit (11 bab) · 8 short (Bab 3–10) · riset: `tanpa-nyamuk.riset.md` · skema: `tanpa-nyamuk.plan.md`*

## Instruksi Sistem / AI Parser (baca sebelum eksekusi)
Naskah ini dipakai **satu kali jalan** untuk **1 video panjang (16:9 / 9:16)** dan **8 short (9:16)**.
1. **Heading bab (`## Bab …`)** dan label sisi (`**ADA NYAMUK**`, `**TANPA NYAMUK**`) hanya penanda struktur & tata letak.
   **JANGAN PERNAH** diucapkan, dijadikan subtitle, atau kartu judul (`chapterCards: false`).
2. **LONG:** ambil Bab 1–11. Sertakan baris bernomor, `*(jembatan)*`, dan `*(long only)*`.
   Buang `*(short)*`, `*(short only)*`, `*(short outro)*`, dan keterangan `[SHORT: SKIP BAB INI]`.
3. **SHORT:** lewati bab bertanda `[SHORT: SKIP BAB INI]` (Bab 1, 2, 11). Untuk Bab 3–10:
   `*(short)*` → baris bernomor (kecuali `*(long only)*`; termasuk `*(short only)*`) → `*(short outro)*`. Buang `*(jembatan)*`.
4. **9:16:** `STORY.vSwap = true` (tidak ditumpuk atas–bawah; satu sisi layar penuh, pindah sisi dengan sapuan mengikuti sisi yang dibicarakan).

**Cara baca**
- Teks biasa = ucapan narator (sudah ditulis seperti diucapkan: angka dieja, singkatan dilafalkan; lihat Catatan ucapan).
- **[KATA *KUNCI*]** = teks kata kunci di layar; kata *miring* = warna sorot. *(ilustrasi)* = angka cerita, bukan data (wajib label kecil di layar).
- *Catatan visual* (miring, di bawah judul bab) = apa yang terlihat/berubah tiap 2–4 detik.
- Tempat pusat: **Kampung Rawa Indah** (fiktif, peta tampak atas). Tokoh: **Andi** (penjelajah Andaikan), **Raka** (9 th),
  **Bu Ningsih** (ibu Raka, kader jumantik), **Pak Tarno** (peternak ikan cupang), **Bidan Yuli** (puskesmas). Semua tokoh lokal fiktif.
- Layar terbelah: kiri **ADA NYAMUK** (oranye/merah) · kanan **TANPA NYAMUK** (teal/hijau). Jam: **MALAM 1 → BULAN 1 → … → TAHUN 1**.
- Papan skor mini di pojok (`score, corner: true`) di akhir Bab 3–8; skor akhir di Bab 11.

---

## Bab 1 — Hook: malam tanpa dengung `[META: JANGAN RENDER/UCAPKAN]` `[SHORT: SKIP BAB INI — trailer/long]`
*Revisi 10 Des 2026 (standar hook). Kilas maju ±14 dtk, 4 tempat yang jelas: kamar Raka → ruang rawat DBD puskesmas (kosong, tanpa Raka) →
kolam Pak Tarno (jaring makanan) → peta Kampung Rawa Indah terbelah. Judul `bigHook` hanya SEKALI, di kalimat 5 (bukan di kalimat 1:
kalimat 1 = kejadian, bukan judul). Tanpa jeda hitam, tanpa pengulangan judul.*

1. Ngiiing… nyamuk mengerubungi Raka. Pop! Lenyap. **[NYAMUK *LENYAP*]**
2. Seratus enam puluh ribu kasus de be de setahun… nyaris nol. **[*160 RIBU+* KASUS DBD → *0*]** *(±161 ribu = data 2025; nyaris nol = andaian, penularan lokal putus)*
3. Kabar baik? Tunggu dulu… **[*TUNGGU DULU…*]**
4. Ikan, capung, burung, kelelawar… mereka makan apa? **[MEREKA *MAKAN APA?*]**
5. Andaikan… ayo kita lihat! **[ANDAIKAN]**

**Yang terlihat (per kalimat hook)**
| # | ±Dtk | Tempat | Yang terlihat |
|---|---|---|---|
| 1 | 3 | **Kamar Raka sendiri**, malam (lampu tidur, jendela, lemari; Andi tidur di kasur lantai karena menginap) | Jam `MALAM 1`. Kawanan ±10 nyamuk berputar zig-zag di atas ranjang Raka; Raka gelisah menggaruk kaki, Andi menepuk pipi (stiker PLAK). Pada "Pop!" semua nyamuk meletus serentak jadi kepulan kecil (`sfx: pop` berantai), stiker NGIIING dicoret. Raka berhenti menggaruk, tersenyum, Zzz. |
| 2 | 3,5 | **Ruang rawat DBD puskesmas** Bidan Yuli, siang (papan "RUANG DBD", tiang infus kosong) | Deretan ranjang rapi dan **kosong**: tanpa pasien, tanpa Raka. Bidan Yuli melipat selimut. Kartu angka Press Start 2P "160 RIBU+ KASUS DBD/TAHUN" (label kecil "2025 · Kemenkes") menghitung mundur cepat ke **0** tepat di kata "nol" (label kecil "andaian"); jam berputar `MALAM 1 → TAHUN 1` (`tick`). |
| 3 | 2 | Masih di ruang rawat | Musik berhenti (`sfx: scratch`), layar sekejap hitam-putih; Andi melangkah ke depan, menoleh ke kamera, alis naik, stiker "?". (Tanpa gestur telunjuk ke atas.) |
| 4 | 3,5 | **Kolam & parit Pak Tarno** (awan/zoom) | Jaring makanan sederhana: ikon nyamuk + jentik di tengah, garis ke 4 pemangsa yang menyala sinkron kata: ikan cupang di toples Pak Tarno (menyambar jentik), capung, burung kecil, kelelawar. Di "makan apa?" ikon nyamuk di tengah POP hilang, garis-garisnya putus, tiap hewan dapat gelembung "?", wajah Pak Tarno pusing (`mug`). |
| 5 | 2 | **Peta Kampung Rawa Indah** pagi (tempat pusat) | Garis belah turun di tengah peta: kiri ADA NYAMUK, kanan TANPA NYAMUK; `bigHook: 'ANDAIKAN TANPA NYAMUK'` + chips (ADA NYAMUK · vs · TANPA?), satu kali saja. Andi melambai di tengah peta. |

---

## Bab 2 — Kampung Rawa Indah `[META: JANGAN RENDER/UCAPKAN]` `[SHORT: SKIP BAB INI — perkenalan tokoh]`
*Peta pusat siang → sore hujan (`rain`), genangan muncul satu-satu, jentik berkedip di genangan. Tokoh diperkenalkan dengan label nama
saat lewat di peta. Awan → adegan dekat kamar Raka malam: nyamuk terbang (zig-zag), Andi menepuk pipi (stiker PLAK), Zzz.
Pagi: garis belah turun di tengah peta → kiri ADA NYAMUK, kanan TANPA NYAMUK (`bigTags`).*

*(jembatan)* Semuanya berawal dari satu kampung di tepi rawa.
1. Ini Kampung Rawa Indah. Ada sawah, rawa, dan selokan. **[KAMPUNG *RAWA INDAH*]**
2. Bulan Desember. Hujan turun hampir tiap sore. **[MUSIM *HUJAN*]**
3. Kata be em ka ge, puncaknya Desember sampai Februari. **[PUNCAK HUJAN: *DES–FEB*]**
4. Genangan air di mana-mana. Surga bagi jentik. **[GENANGAN = *SARANG*]**
5. Ini Raka, sembilan tahun. Langganan digigit nyamuk. **[RAKA · *9 TAHUN*]**
6. Kakinya penuh bentol merah. "Gatal, Bu!"
7. Ibunya, Bu Ningsih, kader jumantik. **[BU NINGSIH · *JUMANTIK*]**
8. Jumantik artinya juru pemantau jentik.
9. Seminggu sekali, dia memeriksa bak mandi tetangga. **[CEK JENTIK *SEMINGGU SEKALI*]**
10. Di sebelah rumah, Pak Tarno beternak ikan cupang. **[PAK TARNO · *IKAN CUPANG*]**
11. Di ujung jalan, Bidan Yuli menjaga puskesmas. **[BIDAN *YULI*]**
12. Malam ini, Andi menginap di rumah Raka. **[ANDI]**
13. Ngiiing… Andi menepuk pipinya sendiri. **[*PLAK!*]**
14. "Andai semua nyamuk hilang," gerutunya.
15. Lalu dia tertidur. Dan keinginannya terkabul. **[KEINGINAN *TERKABUL*]**
16. Paginya, Kampung Rawa Indah terbelah dua. **[*ADA* NYAMUK vs *TANPA* NYAMUK]**

---

## Bab 3 — Malam pertama tanpa dengung `[META: JANGAN RENDER/UCAPKAN]`
*Jam MALAM 1. Peta pusat malam → awan → adegan dekat dua kamar berdampingan (layar terbelah). Kiri: kelambu turun, obat nyamuk bakar
berasap (spiral generik, tanpa merek), jendela ditutup, keringat menetes, satu nyamuk menyelinap, Raka menggaruk (stiker GATAL), bangun 3×.
Kanan: jendela dibuka, tirai bergoyang angin, Raka tidur telentang, jangkrik (`sfx: jangkrik`). Andi tidur di teras (long). Skor pojok.*

*(jembatan)* Malam berikutnya, Andi ingin membuktikan bedanya sendiri.
*(short)* Bayangkan tidur tanpa satu pun nyamuk. Senyenyak apa? **[TIDUR *TANPA NYAMUK*]**
1. Malam pertama. Dua kamar Raka, berdampingan. **[MALAM *1*]**
1s. *(short only)* Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk. **[*ADA* vs *TANPA*]**

**ADA NYAMUK**
2. Di sisi kiri, kelambu dipasang rapat. **[*KELAMBU*]**
3. Obat nyamuk bakar mengepul di sudut kamar.
4. Jendela ditutup. Kamar jadi gerah. **[*GERAH*]**
5. Tetap saja, ngiiing… satu nyamuk lolos.
6. Nyamuk melacak napas, bau badan, dan panas tubuh kita. **[NAPAS · BAU · *PANAS*]**
7. Raka terbangun tiga kali, menggaruk kaki. **[BANGUN *3×*]** *(ilustrasi)*

**TANPA NYAMUK**
8. Di sisi kanan, jendela dibuka lebar. **[JENDELA *TERBUKA*]**
9. Angin malam masuk. Tanpa kelambu, tanpa asap.
10. Raka tidur pulas sampai azan subuh. **[TIDUR *PULAS*]**
11. *(long only)* Andi malah tidur di teras. Tidak digigit sekali pun.
12. Tidur nyenyak ternyata bisa sesederhana ini. **[Skor: TIDUR → *TANPA NYAMUK*]**
*(short outro)* Kamu tim kelambu, atau tim raket listrik? **[TIM *KELAMBU*?]**

---

## Bab 4 — Ranjang DBD kosong `[META: JANGAN RENDER/UCAPKAN]`
*Jam BULAN 1, hujan deras di peta. Awan → adegan dekat puskesmas (tampak samping), Bidan Yuli. Kartu angka 98.946 & 265 (Press Start 2P).
Kiri: ranjang penuh, termometer merah, kantong infus, kartu "TROMBOSIT ↓", nyamuk loreng hitam-putih menggigit di siang hari (matahari di jendela).
Kanan: ranjang kosong & rapi, Bidan Yuli menimbang balita. Rantai (ikon nyamuk → orang → nyamuk) putus. Skor pojok.*

*(jembatan)* Sebulan kemudian, Andi mampir ke puskesmas Bidan Yuli.
*(short)* Bagaimana kalau demam berdarah hilang dari Indonesia? **[DBD *HILANG*?]**
1. Puncak musim hujan tiba. **[BULAN *1*]**
2. Inilah musim yang paling ditakuti Bidan Yuli.
3. Januari sampai Oktober dua ribu dua puluh enam saja… **[JAN–OKT *2026*]**
4. …hampir sembilan puluh sembilan ribu orang kena de be de. **[*98.946* KASUS DBD]**
5. Dua ratus enam puluh lima orang meninggal. **[*265* MENINGGAL]**
6. Di dua ribu dua puluh lima, enam dari sepuluh korban anak. **[6 DARI 10 · *ANAK-ANAK*]**
7. Anak-anak seumur Raka. **[SEUMUR *RAKA*]**
7s. *(short only)* Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk. **[*ADA* vs *TANPA*]**

**ADA NYAMUK**
8. Di sisi kiri, ranjang puskesmas penuh. **[RANJANG *PENUH*]**
9. Demam tinggi, bintik merah, trombosit turun. **[TROMBOSIT *TURUN*]**
10. Penularnya nyamuk a-é-des é-jip-ti betina. **[*AEDES AEGYPTI*]**
11. Ia menggigit siang hari, terutama pagi dan sore. **[MENGGIGIT *SIANG HARI*]**

**TANPA NYAMUK**
12. Di sisi kanan, ranjang de be de kosong. **[RANJANG *KOSONG*]**
13. Bidan Yuli bisa fokus ke ibu hamil dan balita.
14. Tanpa nyamuk, rantai penularan de be de putus. **[RANTAI *PUTUS*]**
15. *(long only)* Andi melirik kaki Raka. Mulus, tanpa bentol.
16. Musim hujan tak lagi berarti musim demam berdarah. **[Skor: KESEHATAN → *TANPA NYAMUK*]**
*(short outro)* Kamu pernah kena de be de? Cerita di kolom komentar. **[PERNAH *KENA DBD*?]**

---

## Bab 5 — Hewan paling mematikan `[META: JANGAN RENDER/UCAPKAN]`
*Jam BULAN 2. Masih di puskesmas: Bidan Yuli menunjuk peta Indonesia di dinding; titik merah menyala paling padat di timur (Tanah Papua),
tanpa warna mencolok yang menghakimi. Kartu 706.297, panah naik ±30%, catatan kecil "pencarian kasus makin aktif". Ikon kaki gajah & sendi
(cikungunya). Bola dunia + angka ±610.000. Kiri: petugas keliling tes darah, membagikan kelambu. Kanan: bendera "TARGET 2030" tercentang. Skor pojok.*

*(jembatan)* Bidan Yuli lalu menunjuk peta Indonesia di dinding.
*(short)* Hewan paling mematikan bukan harimau. Tapi nyamuk. **[HEWAN *PALING MEMATIKAN*]**
1. *(long only)* "Nyamuk tidak cuma membawa de be de," katanya. **[BUKAN CUMA *DBD*]**
1s. *(short only)* Nyamuk tidak cuma membawa demam berdarah. **[BUKAN CUMA *DBD*]**
2. Ada malaria, dibawa nyamuk a-no-fe-les. **[*MALARIA* · ANOPHELES]**
3. Di dua ribu dua puluh lima, ada tujuh ratus ribu kasus. **[*706.297* KASUS · 2025]**
4. Kasus malaria itu naik sekitar tiga puluh persen. **[NAIK *±30%*]**
5. Sebagian karena pencarian kasus makin gencar. **[PENCARIAN *MAKIN AKTIF*]**
6. Sembilan puluh lima persennya ada di Tanah Papua. **[*95%* DI TANAH PAPUA]**
7. Ada juga kaki gajah dan cikungunya. **[KAKI GAJAH · *CHIKUNGUNYA*]**
8. Di seluruh dunia, malaria saja…
9. …merenggut sekitar enam ratus ribu nyawa setahun. **[±610.000 *NYAWA*/TAHUN]**
10. Karena itu nyamuk dijuluki hewan paling mematikan. **[HEWAN *PALING MEMATIKAN*]**
10s. *(short only)* Kiri, dunia dengan nyamuk. Kanan, tanpa nyamuk. **[*ADA* vs *TANPA*]**

**ADA NYAMUK**
11. Di sisi kiri, petugas masih keliling memeriksa darah warga. **[TES *DARAH*]**
12. Kelambu dibagikan dari rumah ke rumah. **[BAGI *KELAMBU*]**

**TANPA NYAMUK**
13. Di sisi kanan, malaria berhenti menular. **[MALARIA *BERHENTI*]**
14. Target bebas malaria tercapai lebih cepat. **[TARGET *2030* ✓]**
15. *(long only)* Andi membayangkan ratusan ribu orang tak lagi menggigil.
16. Serangga sekecil ini, nyawa yang dipertaruhkan sebanyak itu. **[Skor: NYAWA → *TANPA NYAMUK*]**
*(short outro)* Musuh paling berbahaya ternyata lebih kecil dari kuku. **[LEBIH KECIL *DARI KUKU*]**

---

## Bab 6 — Kolam Pak Tarno `[META: JANGAN RENDER/UCAPKAN]`
*Jam BULAN 3. Peta pusat → zoom ke kolam & parit samping rumah (awan/zoom). Adegan dekat tampak samping: Pak Tarno dengan saringan kecil,
deretan toples ikan cupang warna-warni. Kiri: saringan penuh jentik bergerak, ikan melahap, warna cerah. Kanan: saringan kosong (stiker "?"),
Pak Tarno membawa kantong cacing sutra & kutu air, struk mini "PAKAN NAIK (ilustrasi)". Potongan rawa: ikan kecil liar, nimfa capung mencari.
Kelelawar terbang dengan gelembung menu (ngengat besar, nyamuk kecil "<2%"). Skor pojok berpindah ke ADA NYAMUK.*

*(jembatan)* Tiga bulan berlalu. Andi mendengar Pak Tarno menggerutu.
*(short)* Nyamuk hilang. Kenapa peternak ikan ini malah pusing? **[KOK *PUSING*?]**
1. Pak Tarno beternak ikan cupang di kolam kecil. **[IKAN *CUPANG*]**
1s. *(short only)* Kiri, kampung dengan nyamuk. Kanan, tanpa nyamuk. **[*ADA* vs *TANPA*]**
2. Pakan favorit ikannya: jentik nyamuk. **[PAKAN: *JENTIK*]**
3. Gratis, masih hidup, dan disukai ikan.

**ADA NYAMUK**
4. Di sisi kiri, Pak Tarno menyaring jentik dari parit. **[SARING *JENTIK*]**
5. Ikannya gemuk, warnanya cerah. **[IKAN *SEHAT*]**

**TANPA NYAMUK**
6. Di sisi kanan, saringannya kosong. **[SARINGAN *KOSONG*]**
7. Pak Tarno terpaksa membeli cacing sutra dan kutu air. **[BELI *PAKAN*]**
8. Ongkos pakannya naik. **[ONGKOS *NAIK*]** *(ilustrasi)*
9. Di rawa, ikan kecil liar kehilangan sebagian makanannya.
10. Nimfa capung, si pemburu jentik, ikut kehilangan mangsa. **[NIMFA *CAPUNG*]**
11. Tapi kebanyakan pemangsa bisa ganti menu. **[GANTI *MENU*]**
12. Bagi kelelawar yang diteliti, nyamuk cuma camilan kecil. **[*<2%* (KELELAWAR YANG DITELITI)]**
13. Banyak ahli menduga alam terguncang, tapi tak runtuh. **[TERGUNCANG, *TAK RUNTUH*]**
14. *(long only)* Andi ikut membantu Pak Tarno memberi makan ikannya.
15. Bagi Pak Tarno, jentik di parit ternyata rezeki. **[Skor: KOLAM → *ADA NYAMUK*]**
*(short outro)* Ternyata jentik nyamuk punya penggemar setia. **[JENTIK *PUNYA FANS*]**

---

## Bab 7 — Rawa dan bunga `[META: JANGAN RENDER/UCAPKAN]`
*Jam BULAN 6. Peta pusat → jalan setapak ke rawa (Andi & Raka berjalan). Adegan dekat: bunga rawa, nyamuk jantan (antena berbulu) hinggap
di bunga, butir serbuk sari kuning menempel. Sisipan kartu "anggrek + nyamuk (penelitian 2020)". Jentik di air menyaring partikel daun.
Kiri: rawa ramai (katak melompat, capung, burung kecil, kunang-kunang). Kanan: rawa lebih sepi, satu bunga menunggu (stiker "…").
Kartu ILMUWAN BERDEBAT (dua gelembung pendapat). Kartu MITOS: cokelat → buah kakao + agas kecil. Skor pojok ke ADA NYAMUK.*

*(jembatan)* Enam bulan kemudian, Andi dan Raka berjalan ke rawa.
*(short)* Nyamuk ternyata juga minum nektar bunga. Kamu tahu? **[NYAMUK *MINUM NEKTAR*]**
1. Raka heran. "Nyamuk itu makannya darah, kan?" **[MAKAN *DARAH*?]**
2. Ternyata, nyamuk jantan dan betina sama-sama minum nektar. **[*NEKTAR* BUNGA]**
3. Darah hanya diisap betina, sebagai bekal bertelur. **[DARAH = BEKAL *TELUR*]**
4. Sambil minum nektar, sebagian nyamuk membawa serbuk sari. **[PENYERBUK *KECIL*]**
5. Peneliti bahkan melihat nyamuk menyerbuki sejenis anggrek. **[NYAMUK + *ANGGREK*]**
6. Di air, jentiknya ikut menyaring sisa daun dan kotoran. **[JENTIK = *PENYARING*]**
6s. *(short only)* Lalu apa jadinya rawa tanpa nyamuk? **[RAWA *TANPA NYAMUK*?]**

**ADA NYAMUK**
7. Di sisi kiri, rawa ramai: katak, capung, burung kecil. **[RAWA *RAMAI*]**

**TANPA NYAMUK**
8. Di sisi kanan, rawa terasa lebih sepi. **[RAWA *SEPI*]**
9. Beberapa bunga kehilangan satu tamunya.
10. Seberapa besar dampaknya? Ilmuwan masih berdebat. **[ILMUWAN *BERDEBAT*]**
11. Ada yang yakin serangga lain akan menggantikan.
12. Ada yang khawatir rantai makanan jadi goyah. **[RANTAI MAKANAN *GOYAH?*]**
13. Oh ya, kabar "tanpa nyamuk tak ada cokelat" itu keliru. **[MITOS *COKELAT*]**
14. Bunga kakao diserbuki agas, kerabat jauh nyamuk. **[KAKAO ← *AGAS*]**
15. *(long only)* Andi menggaruk kepala. "Jadi selama ini aku salah sangka."
16. Yang pasti, nyamuk bukan makhluk tanpa peran. **[Skor: ALAM → *ADA NYAMUK*]**
*(short outro)* Kalau bisa menghapus semua nyamuk, kamu mau? **[HAPUS *ATAU* JANGAN?]**

---

## Bab 8 — Struk setahun `[META: JANGAN RENDER/UCAPKAN]`
*Jam TAHUN 1. Peta pusat → rumah Raka, adegan dekat meja makan: Bu Ningsih dengan buku belanja & kalkulator. Kiri: struk panjang tercetak baris
demi baris (`kaching`): OBAT NYAMUK BAKAR · LOSION · SEMPROTAN · RAKET LISTRIK · KELAMBU → TOTAL ±Rp900.000 *(ilustrasi)*, kemasan generik tanpa merek.
Kartu "RATUSAN JUTA DOLAR/TAHUN" dengan ikon obat, ranjang, kalender kerja. Kanan: struk Rp0 (stempel), Raka mencoba sepatu sekolah baru.
Papan skor besar sebentar: TANPA NYAMUK 4 : 2 ADA NYAMUK.*

*(jembatan)* Setahun berlalu. Bu Ningsih membuka buku belanjanya.
*(short)* Berapa uang yang kamu habiskan untuk nyamuk setahun? **[BIAYA *NYAMUK*/TAHUN?]**
1. Bu Ningsih menghitung belanja anti-nyamuk setahun. **[TAHUN *1*]**
1s. *(short only)* Kiri, rumah dengan nyamuk. Kanan, tanpa nyamuk. **[*ADA* vs *TANPA*]**

**ADA NYAMUK** *(struk — ilustrasi)*
2. Obat nyamuk bakar, dua kotak sebulan.
3. Losion anti-nyamuk untuk Raka.
4. Semprotan, raket listrik, dan kelambu baru.
5. Totalnya hampir sembilan ratus ribu rupiah setahun. **[±Rp900 RIBU/TAHUN]** *(ilustrasi)*
6. Itu belum termasuk biaya kalau ada yang kena de be de.
7. Beban dengue nasional ditaksir ratusan juta dolar setahun. **[RATUSAN JUTA *DOLAR*/TAHUN (studi 2015–2017)]**
8. Untuk obat, rawat inap, dan hari kerja yang hilang.

**TANPA NYAMUK**
9. Di sisi kanan, struknya nol. **[STRUK *Rp0*]**
10. Uangnya dipakai membeli sepatu sekolah Raka. **[SEPATU *BARU*]** *(ilustrasi)*
11. *(long only)* Andi menghitung: satu kampung, satu kota, satu negara.
12. Nyamuk itu kecil, tapi tagihannya besar. **[Skor: DOMPET → *TANPA NYAMUK*]**
*(short outro)* Coba hitung belanja anti-nyamuk di rumahmu. Berapa? **[HITUNG *PUNYAMU*]**

---

## Bab 9 — Twist: salah sasaran `[META: JANGAN RENDER/UCAPKAN]`
*Peta pusat, papan skor 4 : 2 berkedip lalu muncul tanda "?" di atasnya. Puskesmas: Andi bertanya ke Bidan Yuli. Barisan ikon nyamuk 10×10
(100 ikon mewakili ±3.500 jenis) → hanya 2–3 ikon menyala merah (±2,5%). Ikon jantan (antena berbulu) diberi bunga, betina diberi tetes darah.
Kaca pembesar ke dua jenis: AEDES (loreng putih) & ANOPHELES (posisi menungging). Analogi: rumah dibongkar karena satu tikus (stiker SALAH SASARAN).*

*(jembatan)* Papan skor jelas: tanpa nyamuk menang. Tapi Andi ragu.
*(short)* Semua nyamuk itu jahat? Ternyata tidak. **[SEMUA *JAHAT*?]**
1. Andi bertanya ke Bidan Yuli, "Semua nyamuk berbahaya?"
2. Jawabannya: tidak. **[*TIDAK*]**
3. Di dunia ada sekitar tiga ribu lima ratus jenis nyamuk. **[±3.500 *JENIS*]**
4. Yang terbukti menularkan penyakit ke manusia… **[TERBUKTI *MENULARKAN*]**
5. …kurang dari seratus jenis. Sekitar dua setengah persen. **[*88 JENIS* · ±2,5%]**
6. Dan yang menggigit hanya nyamuk betina. **[HANYA *BETINA*]**
7. Jadi, musuh kita bukan semua nyamuk. **[BUKAN *SEMUA NYAMUK*]**
8. Musuh kita segelintir, seperti a-é-des dan a-no-fe-les. **[*AEDES* · *ANOPHELES*]**
9. Sayangnya, a-é-des justru betah di sekitar rumah kita. **[BETAH *DI RUMAH KITA*]**
10. Menghapus semuanya seperti membongkar rumah demi satu tikus. **[SALAH *SASARAN*]**
11. *(long only)* Lagi pula, belum ada cara memusnahkan semuanya.
*(short outro)* Jenisnya sedikit, tapi tinggal di rumah kita. Tetap waspada! **[TETAP *WASPADA*]**

---

## Bab 10 — Twist: dijinakkan, bukan dimusnahkan `[META: JANGAN RENDER/UCAPKAN]`
*Adegan dekat kamar Raka (dunia nyata, tanpa garis belah): Andi bangun, satu nyamuk berdengung — Andi tersenyum, bukan menepuk.
Peta Indonesia kecil: Yogyakarta menyala, lalu 5 titik (Jakarta Barat, Bandung, Semarang, Kupang, Bontang). Nyamuk dengan lencana "W" biru;
virus (ikon) memantul dari perisai. Grafik dua batang: KASUS −77%, RAWAT INAP −86%. Long: tabung lab "jantan mandul".
Peta pusat siang: Bu Ningsih & Andi keliling (`work`): menguras bak, menutup tempayan, ban bekas didaur ulang, ikan pemakan jentik masuk kolam.
Pak Tarno mengangkat toples cupang (stiker PAHLAWAN). Kartu kutipan "BUKAN DIMUSNAHKAN, TAPI DIJINAKKAN".*

*(jembatan)* Andi terbangun di kamar Raka. Ngiiing… nyamuknya kembali.
*(short)* Indonesia melawan de be de dengan… nyamuk juga. **[LAWAN NYAMUK *DENGAN NYAMUK*]**
1. *(long only)* Kali ini Andi tidak menggerutu. Dia ingat sesuatu.
2. Jawabannya datang dari Yogyakarta. **[*YOGYAKARTA*]**
3. Peneliti menitipkan bakteri wol-ba-ki-a ke nyamuk a-é-des. **[*WOLBACHIA*]**
4. Bakteri alami ini ada di lebih dari separuh jenis serangga. **[ADA DI *>50%* SERANGGA]**
5. Bukan rekayasa genetik. **[BUKAN *REKAYASA GENETIK*]**
6. Wol-ba-ki-a menghambat virus dengue di tubuh nyamuk. **[VIRUS *TERHAMBAT*]**
7. Nyamuknya tetap ada. Tapi sulit menularkan de be de. **[NYAMUK *ADA* · DBD *TURUN*]**
8. Di Yogyakarta, kasus dengue turun tujuh puluh tujuh persen. **[KASUS *−77%* (uji 2021)]**
9. Pasien yang dirawat turun delapan puluh enam persen. **[RAWAT INAP *−86%*]**
10. Kini dipakai di lima kota lagi, sekitar tujuh juta warga. **[5 KOTA · *±7 JUTA WARGA*]**
11. *(long only)* Peneliti brin juga menguji nyamuk jantan yang dimandulkan. **[JANTAN *MANDUL*]**
12. Lalu Bu Ningsih? Dia tetap jumantik. **[JUMANTIK *TETAP JALAN*]**
13. Tiga em plus: menguras, menutup, mendaur ulang. **[*3M PLUS*]**
14. Plusnya, antara lain memelihara ikan pemakan jentik. **[+ IKAN *PEMAKAN JENTIK*]**
15. Pak Tarno tertawa. "Berarti cupang saya pahlawan!" **[CUPANG *PAHLAWAN*]**
16. Targetnya: nol kematian dengue di dua ribu tiga puluh. **[NOL KEMATIAN · *2030*]**
17. Bukan dimusnahkan. Tapi dijinakkan. **[*DIJINAKKAN*]**
*(short outro)* Di kotamu sudah ada nyamuk wol-ba-ki-a? Tulis di komentar! **[KOTAMU *SUDAH*?]**

---

## Bab 11 — Penutup `[META: JANGAN RENDER/UCAPKAN]` `[SHORT: SKIP BAB INI — penutup cerita panjang]`
*Peta pusat pagi cerah, kembali satu (tanpa garis belah). Papan skor akhir besar: TANPA NYAMUK 4 : 2 ADA NYAMUK, lalu ikon kolam/rawa/bunga
"ikut membayar" menyala. Kartu kutipan untuk tangkapan layar (`quote`, `sub`): "Bukan dunia tanpa nyamuk. Tapi dunia tanpa DBD & malaria."
Raka menutup tempayan, Andi menguras bak (`work`), Bu Ningsih mencentang kartu jentik. Andi melambai ke kamera.*

*(jembatan)* Pagi itu, Andi ikut Bu Ningsih keliling memeriksa jentik.
1. Kampung Rawa Indah kembali seperti biasa. **[KEMBALI *NYATA*]**
2. Di dunia andaian, tanpa nyamuk menang empat lawan dua. **[SKOR AKHIR: TANPA *4* : *2* ADA]**
3. Tidur nyenyak, ranjang kosong, dompet aman.
4. Tapi kolam, rawa, dan bunga ikut membayar harganya. **[ALAM *IKUT MEMBAYAR*]**
5. Ternyata yang kita butuhkan bukan dunia tanpa nyamuk. **[BUKAN *TANPA NYAMUK*]**
6. Tapi dunia tanpa de be de dan malaria. **[TAPI *TANPA DBD & MALARIA*]**
7. Untuk de be de, mulai dari bak mandi di rumahmu. **[MULAI *DARI BAK MANDI*]**
8. Raka menutup tempayan. Andi menguras bak mandi.
9. Kamu pilih dunia yang mana? Tulis di kolom komentar. **[PILIH *DUNIAMU*]**
10. Andaikan… kita mulai malam ini. **[ANDAIKAN…]**

---

### Catatan ucapan (teks `speak` ≠ subtitle)
| Di layar / subtitle | Diucapkan |
|---|---|
| DBD | "de be de" |
| BMKG | "be em ka ge" |
| 3M Plus | "tiga em plus" |
| BRIN | "brin" (dibaca satu kata) |
| *Aedes aegypti* / Aedes | "a-é-des é-jip-ti" / "a-é-des" |
| *Anopheles* | "a-no-fe-les" |
| Wolbachia | "wol-ba-ki-a" |
| chikungunya | "cikungunya" |
| 160 RIBU+ (Bab 1) | "seratus enam puluh ribu" |
| Pop! (Bab 1) | "pop", pendek & ringan; boleh ditimpa SFX pop berantai |
| 98.946 kasus | "hampir sembilan puluh sembilan ribu" |
| 265 | "dua ratus enam puluh lima" |
| 706.297 | "sekitar tujuh ratus ribu" |
| ±30% · 95% | "sekitar tiga puluh persen" · "sembilan puluh lima persen" |
| ±610.000 | "sekitar enam ratus ribu" |
| ±3.500 jenis | "sekitar tiga ribu lima ratus jenis" |
| 88 jenis · ±2,5% | "kurang dari seratus jenis" · "sekitar dua setengah persen" |
| >50% | "lebih dari separuh" |
| −77% · −86% | "turun tujuh puluh tujuh persen" · "turun delapan puluh enam persen" |
| ±7 juta | "sekitar tujuh juta" |
| ±Rp900 ribu · Rp0 | "hampir sembilan ratus ribu rupiah" · "nol" |
| 2026 · 2025 · 2030 | "dua ribu dua puluh enam" · "dua ribu dua puluh lima" · "dua ribu tiga puluh" |
| dengue | "deng-gi" |
| 9 tahun · 3× | "sembilan tahun" · "tiga kali" |
| Ngiiing… | bunyi dengung, ucapkan pelan dan panjang; boleh diganti SFX dengung + kata dipotong dari `speak` |
| Des–Feb | "Desember sampai Februari" |

### Catatan fakta (rujukan ke `tanpa-nyamuk.riset.md`)
- **Bab 1 (hook):** ±161 ribu kasus DBD setahun (2025, Kemenkes) → **F02** ⚠ (dibulatkan "seratus enam puluh ribu"; "nol" = andaian, label kecil di layar).
  Nyamuk (jentik & dewasa) dimakan ikan, capung, burung, dan kelelawar → **F33** (+ F25, F26, F23). Kalimat 4 berupa **pertanyaan**, bukan klaim
  hewan-hewan itu kelaparan; jawabannya di Bab 6–7 (kebanyakan pemangsa bisa ganti menu, ilmuwan masih berdebat). Katak sengaja tidak disebut (bukti lemah).
- Puncak musim hujan Des 2026–Feb 2027 (BMKG) → **F09**.
- Jumantik, cek jentik seminggu sekali, 3M Plus + ikan pemakan jentik → **F31**.
- Nyamuk melacak napas (CO₂), bau badan, panas tubuh → **F21**.
- 98.946 kasus & 265 kematian DBD Jan–Okt 2026 → **F01** ⚠ (kutipan media dari Kemenkes; cek rilis resmi sebelum suara).
- 6 dari 10 korban jiwa DBD 2025 adalah anak (59% usia 0–14) → **F05** ⚠.
- *Aedes aegypti* betina, menggigit siang (puncak pagi & sore) → **F07**.
- Malaria 706.297 kasus (2025), naik ±30%, sebagian karena pencarian kasus aktif; 95% di Tanah Papua → **F11, F12** ⚠.
- Kaki gajah & cikungunya ditularkan nyamuk → **F17**. Malaria dunia ±610.000 kematian (2024) → **F14**. Julukan "hewan paling mematikan" → **F15, F16**.
- Target eliminasi malaria 2030 → **F13**. Nol kematian dengue 2030 → **F06**.
- Jentik sebagai pakan cupang → **F25**. Nimfa capung pemangsa jentik → **F26**. Kelelawar: nyamuk <2% isi perut; ilmuwan berdebat; kakao diserbuki agas → **F23**.
- Jantan & betina minum nektar; betina mengisap darah untuk bertelur → **F20**. Nyamuk menyerbuki anggrek → **F24**. Jentik menyaring sisa organik → **F23**.
- Beban ekonomi dengue nasional ratusan juta dolar/tahun → **F08**.
- ±3.500 jenis; 88 jenis (2,5%) terbukti menularkan penyakit ke manusia → **F18, F19**. Hanya betina menggigit → **F20**.
- Wolbachia: bakteri alami di >50% jenis serangga, bukan rekayasa genetik → **F28**; hasil Yogyakarta −77% kasus, −86% rawat inap → **F27**;
  5 kota (Jakarta Barat, Bandung, Semarang, Kupang, Bontang), ±7 juta warga → **F29**; nyamuk jantan mandul (BRIN) → **F32**.
- **Ilustrasi (label di layar):** Raka bangun 3× (I01), struk ±Rp900 ribu/tahun (I02), ongkos pakan naik (I03), sepatu baru (I04), skor 4 : 2 (I05).
- Netral & aman: tanpa merek obat nyamuk/losion/raket, tanpa nama pejabat, tanpa ajakan fogging; dampak ekologi disebut "mungkin"/"masih diperdebatkan".
