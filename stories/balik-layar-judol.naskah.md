# Andaikan Kita Tahu yang Terjadi di Balik Layar Judi Online
*Naskah draf 2 (24 Des 2026, 5 WAJIB Gerbang A dikerjakan) · 12 bab · 9 short (Bab 3–11) · skema: `balik-layar-judol.plan.md` · fakta: `balik-layar-judol.riset.md` · versi baca: `balik-layar-judol.narasi.md`*
*Semua klaim yang sumbernya belum dibuka memakai **versi aman**.*

## Cara membaca naskah ini
Tiap baris punya **id · PENUTUR**, lalu:
| Tanda | Arti | Diucapkan? |
|---|---|---|
| `UCAP` | Teks untuk mesin suara, angka dan singkatan ditulis seperti diucapkan. Kata dalam `[ ]` = penanda emosi, hanya untuk tokoh | **YA, hanya ini** |
| `TEKS` | Yang tampil di layar. Untuk tokoh = isi kotak dialog, untuk narator = kata kunci dan label | TIDAK |
| `ADEGAN` | Gambar dan gerak. «kata» = pemicu, muncul tepat saat kata itu diucapkan. `jd_…` = aset yang sudah disetujui | TIDAK |

- **Judul bab** tidak pernah diucapkan atau ditampilkan (`chapterCards: false`).
- Penanda **(long)** = hanya video panjang, **(short)** = hanya short, tanpa penanda = keduanya. Akhiran id: `j` jembatan, `k` pancingan, `s` pembuka short, `o` penutup short, `S` pengganti untuk short.
- **Long:** Bab 1–12 berurutan, jeda antarbab ±0,8 dtk, layar terus bergerak. **Short:** `s` → baris tanpa penanda dan baris (short) → `o` → `jk-s` (kartu bantuan).
- Tidak ada kalimat yang dibaca narator sekaligus tokoh. Saat tokoh bicara, narator diam.
- **Kotak dialog selalu memuat nama penutur.** Di short, kemunculan pertama tiap tokoh diberi label nama dan peran (mis. BOS ZONK, PEMILIK PABRIK · WULAN, ISTRI HENDRA).
- Nomor id yang meloncat memang dihapus, tidak ada baris yang hilang.
- **Andi tidak punya suara.** Tidak ada orang di atas yang bisa mendengarnya, dan itu baru terasa di Bab 9. Narator yang menceritakan pikirannya.

## Penutur dan suara (Gemini)
| Penutur | Suara | Tempo | Status |
|---|---|---|---|
| NARATOR | Charon | ×1,2 | disetujui |
| HENDRA | Enceladus | ×1,0–1,05 | disetujui |
| WULAN | Sulafat | ×1,0–1,05 | disetujui |
| NISA | Leda, nada ×1,19 | ×1,0–1,05 | disetujui |
| BOS ZONK | Algieba (halus, licin, seperti motivator) | ×1,05 | disetujui |
| MAS HAMPIR | Zubenelgenubi (santai, dibuat lelah) | ×1,0 | disetujui |
| MAS CICIL | Achird (ramah) | ×1,05 | disetujui |
| MBAK UMPAN | Laomedeia (ceria) | ×1,1 | disetujui |

## Jam, papan kas, dan label
- **Jam:** Bab 1 BULAN 3 · Bab 2–3 BULAN 1 · Bab 4 BULAN 1 → 2 (label di j4-6) · Bab 5 BULAN 2 · Bab 6 BULAN 3 · Bab 7–10 BULAN 4 · Bab 11 BULAN 4 → 7 · Bab 12 SETAHUN KEMUDIAN.
- **Papan kas pojok, sisi DISETOR** (label "ilustrasi"): Bab 3 50.000 · Bab 4 450.000 · Bab 5 900.000 · Bab 6 4.350.000 · Bab 7 7.850.000. Sisi DITERIMA tertutup terpal sampai Bab 8: 650.000.
- **Label "ilustrasi"** selalu tampil di adegan pabrik Bab 1, 3, 4, 5, 6, 8. Bab 7: "ilustrasi · pinjaman ilegal".
- **Papan pabrik:** pelat logam **PABRIK JUDI ONLEN** (keputusan pemilik), lapisan `jd_papan_…` di atas latar. Tidak menyala dan tidak berkedip; geraknya hanya baut bergetar dan asap. **Tidak tampil di detik 0–3 short mana pun.**
- **Waktu di dalam pabrik:** berbulan-bulan di rumah terasa satu malam bagi Andi (ditanam di j4-6, dibayar di j11-k dan j12-1).
- **Layar HP judi:** bilah nama aplikasi kecil **JUDI ONLEN** di atas layar, kecuali layar mati. Layar permainan memakai bentuk slot `jdHP(keadaan, saldo)` (`src/sprites-judol-hp.js`): `diam`, `putar_0-2`, `hampir`, `kalah`, `dapat`, `habis`; menggantikan `jd_hp_polos`, `jd_hp_hampir`, `jd_hp_kalah`, `jd_hp_saldo0` di semua ADEGAN. Simbol selalu berputar dulu sebelum hasil muncul. Angka saldo per adegan: tabel di `balik-layar-judol.plan.md`.
- **Satu tulisan utama per momen**, terbaca minimal 1,2 dtk; tulisan lain digilir. Label ilustrasi dan sumber tetap ada, kecil.
- **Bunyi:** HAMPIR MENANG memakai stempel, peluit, dan mesin pabrik. Tidak ada bunyi mesin judi, koin berjatuhan, atau kilau hadiah.

## Durasi dan jumlah baris
Perkiraan dari panjang teks: Charon ×1,2 = 52 ms/huruf (terukur di Paylater 2), tokoh ±72 ms/huruf, jeda antarbaris ±0,4–0,5 dtk, jeda antarbab 0,8 dtk. Angka pasti baru ada setelah suara dibuat; bila Charon membaca selambat Sekolah Libur dan Baca Pikiran, long bisa sampai ±10,9 menit.
| Bab | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Long (dtk) | 19 | 44 | 55 | 53 | 46 | 56 | 44 | 50 | 42 | 50 | 66 | 48 | ±9,7 menit |
| Short (dtk) | – | – | 51 | 52 | 50 | 62 | 55 | 60 | 52 | 59 | 61 | – | 9 short |

131 baris: Narator 103 (79 di long), Wulan 9, Hendra 7, Nisa 4, Bos Zonk 4, Mas Cicil 2, Mbak Umpan 1, Mas Hampir 1.

## Benang yang ditanam lalu dibayar
| Tanam | Bayar |
|---|---|
| "Apa pabriknya tutup?" (Bab 1), Andi yakin iya (5) | Semua orang tahu (8), tetap buka (9), satu layar mati (12) |
| Bunga supaya uangnya betah (2) | Bunganya sampai ke luar negeri (6), bunga pinjaman (7), bunga baru yang betah (12) |
| Wisata Nisa ke kebun binatang kurang dua ratus ribu (2) | Uangnya sempat ada lalu masuk lagi (5), stoplesnya ikut terkuras dan bus berangkat tanpa Nisa (6), Nisa berangkat (12) |
| Sandal Hendra yang putus, gantinya batal (5) | "Ini buat Ayah beli sandal" (10), sandal baru (12) |
| Bohong pertama, "ada yang bayar lebih" (3), lalu "aku sudah makan" dan "dipinjam dulu buat bengkel" (6) | "Ternyata ini?" (10) |
| Tabungan sekolah yang tidak ia bilang (6) | "Tabungan Nisa juga" (10) |
| Biaya iklan, nanti diambil lagi (3) | Stempel × 48 (8, hanya gambar) |
| Kopi Andi (2), "pulang kok nggak pamit?" (2) | "Kopimu sudah dingin" (12) |
| Andi mencari pintu keluar (4, 5) | Pintunya cuma bisa dibuka dari luar (11) |
| Mas Hampir hampir pulang (4) | Pulang, tidak pakai hampir (12) |
| Wulan duduk di sebelah Hendra (10) | Kalimat terakhir video (12) |

---

## Bab 1 · Hook (bukan short)
*BULAN 3, tengah malam. Bingkai pertama harus terbaca tanpa suara: wajah Hendra raksasa di kaca dan tulisan HAMPIR MENANG!*

**j1-1 · NARATOR (long)**
UCAP: Hendra sampai berdiri, karena layarnya bilang hampir menang. Di balik layar itu, kertas hasilnya sudah dicap kalah.
TEKS: HAMPIR MENANG! → HASIL JUDOL: KALAH · label: ilustrasi
ADEGAN: «Hendra» `jd_latar_dapur_2_malam`, `jd_hendra_tekan_0` berdiri, `jd_hp_hampir` memenuhi sisi layar | «hampir menang» wajah besar `jd_hendra_face_tegang` | «Di balik» kamera menembus layar ke `jd_latar_atap_kaca` + `jd_kaca_h_tegang`, `jd_andi_tempel` di kaca | «dicap» `jd_kertas` jadi `jd_kertas_kalah` (stempel)

**j1-2 · NARATOR (long)**
UCAP: Tiap menit, rata-rata delapan puluh lima juta rupiah disetor ke layar seperti ini.
TEKS: ±Rp85 JUTA TIAP MENIT DISETOR KE JUDOL · label: PPATK, Jan–Jun 2026, rata-rata
ADEGAN: «Tiap menit» kamera mundur ke `jd_latar_langit`, penuh layar | «delapan puluh lima» angka besar di tengah | «disetor» lembar uang turun lewat pipa di kiri dan kanan

**j1-3 · NARATOR (long)**
UCAP: Kalau semua orang bisa melihat kertas itu, apa pabrik di baliknya tutup? Andaikan kita tahu yang terjadi di balik layar judi online, ayo kita lihat!
TEKS: APA PABRIKNYA TUTUP? → bigHook: ANDAIKAN KITA TAHU → 2 BULAN SEBELUMNYA
ADEGAN: «Kalau» `jd_belah_h_1` utuh: rumah di atas, papan pelat `jd_papan_belah_h` (PABRIK JUDI ONLEN) di bawah | «tutup» pelatnya bergetar, satu bautnya kendur, asap mengepul dari cerobong | «ayo» peta Gang Kenanga, jam pojok mundur BULAN 3 → BULAN 1, tulisan 2 BULAN SEBELUMNYA bertahan sampai awal Bab 2

**Yang terlihat (hook):** (1) HAMPIR MENANG! di atas, stempel KALAH di bawah; (2) langit layar dan satu angka nyata; (3) seluruh dunia cerita dalam satu gambar, plus pertanyaan yang baru dijawab di Bab 9.

---

## Bab 2 · Amplop bunga (bukan short)
*BULAN 1. Peta siang → ruang makan penuh → malam. Nada: hangat, ringan.*

**j2-j · NARATOR (long)**
UCAP: Dua bulan sebelumnya, Hendra belum tahu ada pabrik itu. Yang ia pikirkan cuma wisata sekolah anaknya, Nisa, ke kebun binatang, yang masih kurang dua ratus ribu.
TEKS: 2 BULAN SEBELUMNYA · HENDRA, 39, MONTIR · NISA, 8 · WISATA KEBUN BINATANG, KURANG 200 RIBU · label: ilustrasi
ADEGAN: «Dua bulan» peta Gang Kenanga siang, tulisan 2 BULAN SEBELUMNYA, jam pojok BULAN 1 | «Hendra» `jd_latar_bengkel`, `jd_hendra_montir_pas` | «wisata» `jd_sekolah_top` di peta, lalu `jd_latar_dapur_1` | «kebun binatang» tulisan KEBUN BINATANG di atas stoples | «kurang» `jd_tabungan_1` (stoples WISATA, terisi separuh) di meja

**j2-2 · NARATOR (long)**
UCAP: Nisa malah tenang saja, sibuk menempelkan gambar bunga di amplop belanja ibunya.
TEKS: UANG BELANJA
ADEGAN: «Nisa» `jd_nisa_gambar`, Hendra di belakangnya memasukkan selembar ke stoples | «bunga» `jd_stiker_bunga` membesar | «amplop» stiker menempel di `jd_amplop_tebal`, `jd_wulan_senang` memegangnya, label WULAN, PENJAHIT

**j2-3 · NISA (long)**
UCAP: [excited] Biar uangnya betah di rumah, Bu.
TEKS: Biar uangnya betah di rumah, Bu.
ADEGAN: «betah» wajah besar `jd_nisa_face_senang`, bunga kecil muncul di lembar uang (`jd_uang_bunga`)

**j2-4 · NARATOR (long)**
UCAP: Malamnya, ha pe Hendra menyapa duluan. Layar itu hafal namanya, dan seolah tahu ia sedang kurang sedikit lagi.
TEKS: HALO, HENDRA! KURANG SEDIKIT LAGI? · label: ilustrasi
ADEGAN: «Malamnya» latar ganti `jd_latar_dapur_1_malam` | «menyapa» `jd_hp_iklan` menyala sendiri di meja | «hafal» zoom ke tulisan nama | «kurang» stoples dan layar sejajar

**j2-5 · NARATOR (long)**
UCAP: Andi, yang malam itu bertamu, baru mau menyeruput kopinya waktu Hendra menarik selembar uang dari amplop berbunga.
TEKS: ANDI, SI PENJELAJAH
ADEGAN: «Andi» `andi` duduk di `jd_kursi`, `jd_kopi_andi` mengepul | «menarik» selembar `jd_uang_bunga` keluar dari amplop | «berbunga» amplop jadi `jd_amplop_tipis`

**j2-6 · HENDRA (long)**
UCAP: [quietly] Cuma lima puluh ribu.
TEKS: Cuma lima puluh ribu.
ADEGAN: «Cuma» `jd_hendra_duduk_tekan_0`, jempol di atas layar

**j2-7 · NARATOR (long)**
UCAP: Tombolnya ditekan, uangnya tersedot ke dalam layar, dan Andi ikut.
TEKS: 50.000 ↓
ADEGAN: «ditekan» `jd_hendra_duduk_tekan_2` | «tersedot» uang berbunga mengecil ke dalam layar | «Andi ikut» `jd_andi_panik` terseret, syalnya paling akhir hilang, lalu kursinya kosong, kopi masih mengepul

**j2-8 · WULAN (long)**
UCAP: [puzzled] Lho, Andi pulang kok nggak pamit?
TEKS: Lho, Andi pulang kok nggak pamit?
ADEGAN: «pulang» `jd_wulan_curiga` di pintu, melihat kursi kosong

**j2-k · NARATOR (long)**
UCAP: Andi meluncur lewat pipa yang panjang sekali, lalu mendarat di karpet merah. Di ujungnya, ada yang sudah menunggu.
TEKS: —
ADEGAN: «meluncur» `jd_belah_v_rumah_1`/`jd_belah_h_1`, kamera turun mengikuti `jd_andi_meluncur_0/1` di pipa | «mendarat» `jd_latar_sambutan`, debu | «menunggu» siluet tiga orang di ujung karpet

---

## Bab 3 · Biaya iklan
*BULAN 1. Ruang sambutan ⇄ ruang makan. Nada: meriah, manis, sedikit mencurigakan. DISETOR 50.000.*

**j3-s · NARATOR (short)**
UCAP: Martabak ini dibeli dari uang judi online, dan di pabriknya dicatat sebagai biaya iklan. Andi melihat bukunya, karena ia terjebak di dalam ha pe Hendra.
TEKS: BIAYA IKLAN · HENDRA, 39, MONTIR · label: ilustrasi
ADEGAN: «Martabak» `jd_martabak` di meja, keluarga `duduk_meja_senang` | «judi online» `jd_hp_polos` menyala di sebelah martabak | «biaya iklan» `jd_buku_iklan` jatuh di sebelah martabak (stempel) | «terjebak» kamera menembus layar, `jd_andi_tempel`

**j3-j · NARATOR (long)**
UCAP: Yang menunggu ternyata panitia penyambutan, lengkap dengan pita dan kamera. Bukan untuk Andi, tapi untuk lima puluh ribu yang baru masuk.
TEKS: SELAMAT DATANG · label: ilustrasi
ADEGAN: «panitia» lampu menyala: `jd_umpan`, `jd_bos`, `jd_hampir` berjajar | «pita» `jd_pita_0` | «Bukan untuk» Andi melambai, semua melewatinya | «lima puluh» uang berbunga berjalan di karpet, disorot lampu

**j3-1 · MBAK UMPAN**
UCAP: [excited] Selamat datang di Pabrik Judi Onlen! Senyum dulu, ya!
TEKS: Selamat datang di Pabrik Judi Onlen! Senyum dulu, ya!
ADEGAN: «Selamat» `jd_umpan_senang`, label MBAK UMPAN | «Judi Onlen» papan pelat PABRIK JUDI ONLEN turun dari atas, bautnya bergetar | «Senyum» `jd_umpan_foto_kilat`, foto dipajang di dinding

**j3-2 · NARATOR**
UCAP: Di atas sana, lima puluh ribu Hendra kembali jadi seratus lima puluh ribu. Entah kebetulan, entah tidak. Yang jelas, pabrik ini tahu cara memakainya.
TEKS: DAPAT 150.000 (di layar HP, datar) · label: ilustrasi
ADEGAN: «Di atas» kaca atap, wajah Hendra kaget lalu lega | «seratus lima puluh» angka kecil saja, tanpa kilau atau konfeti | «kebetulan» Mbak Umpan mengangkat bahu | «memakainya» fotonya diberi `jd_bingkai_contoh` (CONTOH PEMENANG)

**j3-2S · NARATOR (short)**
UCAP: Sampai akhir cerita ini, Hendra menyetor tujuh juta delapan ratus lima puluh ribu. Yang pernah kembali, enam ratus lima puluh ribu.
TEKS: DISETOR 7.850.000 · DITERIMA 650.000 · label: ilustrasi
ADEGAN: «Sampai akhir» `jd_kas_terbuka` turun menutupi angka 150.000 (stempel) | «kembali» baris DITERIMA menyala

**j3-3 · NARATOR (long)**
UCAP: Di rumah, sebagian uang itu jadi martabak, dan sisanya masuk stoples wisata.
TEKS: KURANG 100 RIBU LAGI
ADEGAN: «martabak» `jd_martabak` turun ke `jd_meja_1` | «stoples» `jd_tabungan_1` jadi `jd_tabungan_2`, Wulan `senang` melihatnya, lalu satu alisnya naik

**j3-4 · WULAN (long)**
UCAP: [curious] Dari mana, Mas Hendra?
TEKS: Dari mana, Mas Hendra?
ADEGAN: «Dari mana» `jd_wulan_duduk_meja_senang` memegang sepotong martabak

**j3-5 · HENDRA (long)**
UCAP: [casually] Ada yang bayar lebih di bengkel, Lan.
TEKS: Ada yang bayar lebih di bengkel, Lan.
ADEGAN: «bayar lebih» Hendra `duduk_meja`, matanya ke piring

**j3-6 · NARATOR (long)**
UCAP: Itu bohongnya yang pertama, kecil saja, dan manis seperti martabak.
TEKS: BOHONG PERTAMA
ADEGAN: «pertama» Hendra mengunyah pelan, Nisa tertawa di sebelahnya | «manis» kamera turun menembus meja ke pabrik

**j3-7 · NARATOR (long)**
UCAP: Di pabrik, pemiliknya, Bos Zonk, mencatat martabak yang sama di buku merah berjudul biaya iklan.
TEKS: BIAYA IKLAN
ADEGAN: «Bos Zonk» `jd_bos_buku`, label BOS ZONK, PEMILIK PABRIK | «martabak» struk martabak menempel di halaman | «biaya iklan» `jd_buku_iklan` memenuhi layar (stempel)

**j3-8 · BOS ZONK**
UCAP: [warm] Itu bukan hadiah. Itu ongkos supaya dia kembali.
TEKS: Itu bukan hadiah. Itu ongkos supaya dia kembali.
ADEGAN: «hadiah» wajah besar `jd_bos_face_senang` | «kembali» berubah `jd_bos_face_licik`

**j3-9 · NARATOR**
UCAP: Di kolom sebelahnya ada target, dan satu kata ditulis paling besar. Besok.
TEKS: TARGET: HENDRA MAIN LAGI BESOK (BESOK paling besar) · coretan Andi: NANTI DIAMBIL LAGI
ADEGAN: «kolom» `jd_buku_iklan_buka`, Andi mengintip dari samping | «Besok» zoom ke kata BESOK | setelahnya `jd_coret_nanti` muncul di sebelah 150.000

**j3-k · NARATOR (long)**
UCAP: Besoknya Hendra memang kembali, karena stoples itu tinggal kurang seratus ribu. Kali ini ia tidak menang, tapi anehnya juga tidak merasa kalah.
TEKS: —
ADEGAN: «Besoknya» malam lagi, `jd_hendra_duduk_tekan_1` | «stoples» stoples WISATA di sampingnya | «tidak merasa» Hendra malah merapatkan kursinya ke layar

**j3-o · NARATOR (short)**
UCAP: Kalau ada yang bercerita baru menang, coba tanya pelan-pelan. Sejak awal, sudah berapa yang ia setor?
TEKS: SUDAH BERAPA YANG DISETOR?
ADEGAN: «tanya» foto CONTOH PEMENANG naik keluar | «berapa» papan kas DISETOR/DITERIMA yang masih kosong di bawah pertanyaan

---

## Bab 4 · Mesin Hampir Menang
*BULAN 1 → 2. `jd_latar_hampir`. Nada: lucu, datar, makin malam. DISETOR 450.000.*

**j4-s · NARATOR (short)**
UCAP: Lampu ini berhenti satu kotak sebelum bintang, dan itu bukan kerusakan. Itu pekerjaannya. Andi menontonnya dari dalam ha pe Hendra, tempat ia terjebak.
TEKS: SATU KOTAK LAGI · label: ilustrasi
ADEGAN: «Lampu» `jd_jalur_0` sampai `jd_jalur_6`, berhenti sebelum bintang, bingkai dekat **tanpa papan pabrik** (lapisan papan baru dinyalakan sesudah detik 3) | «kerusakan» teknisi tidak ada, hanya Mas Hampir | «terjebak» Andi berdiri di depan jalur lampu, wajah Hendra di kaca

**j4-j · NARATOR (long)**
UCAP: Waktu mencari pintu keluar, Andi menemukan sebabnya di mesin paling sibuk di pabrik itu. Lampunya berjalan cepat, melambat, lalu berhenti satu kotak sebelum bintang.
TEKS: HAMPIR MENANG! · label: ilustrasi
ADEGAN: «Andi» Andi mengetuk-ngetuk dinding pabrik, mencari pintu | «mesin» `jd_latar_hampir`, kamera masuk bersama Andi | «cepat» `jd_jalur_0`–`3` | «melambat» `jd_jalur_4`, `5` | «berhenti» `jd_jalur_6` (peluit pabrik)

**j4-1 · NARATOR**
UCAP: Penjaganya bernama Mas Hampir. Kopinya hampir diminum, gajinya hampir naik, dan sudah sembilan tahun ini ia hampir pulang.
TEKS: MAS HAMPIR, 9 TAHUN
ADEGAN: «Mas Hampir» `jd_hampir`, label nama | «Kopinya» `jd_hampir_kopi`, tangan berhenti satu senti | «gajinya» lembar gaji lewat lalu ditarik lagi | «pulang» berjalan ke pintu, peluit, balik badan

**j4-2 · NARATOR**
UCAP: Di pabrik rekaan ini, kertas hasilnya dicetak dulu, baru lampunya jalan. Jadi lampu itu berlari cuma untuk ditonton.
TEKS: KERTAS DULU, LAMPU BELAKANGAN · label: ilustrasi
ADEGAN: «dicetak» `jd_kertas_kalah` keluar di kiri | «lampunya jalan» sesudah itu `jd_jalur` mulai berjalan | «ditonton» wajah Hendra di kaca mengikuti lampu, kiri ke kanan

**j4-3 · NARATOR**
UCAP: Andi heran, kenapa tidak dibuat kalah telak saja sekalian?
TEKS: KENAPA TIDAK KALAH SAJA?
ADEGAN: «Andi heran» `andi` menggaruk kepala di depan mesin | «kalah telak» stempel KALAH besar lewat

**j4-4 · MAS HAMPIR**
UCAP: [tired] Kalau kalah telak, orang tidur, Mas. Kalau hampir menang, orang begadang.
TEKS: Kalau kalah telak, orang tidur, Mas. Kalau hampir menang, orang begadang.
ADEGAN: «tidur» satu layar kecil di dinding padam | «begadang» layar lain makin terang, `jd_hampir_letih` menguap

**j4-5 · NARATOR**
UCAP: Di sebuah penelitian, hampir menang lebih menyebalkan daripada kalah biasa, tapi justru membuat orang ingin main lagi.
TEKS: LEBIH MENYEBALKAN, MAKIN INGIN LAGI · label: Clark dkk., Neuron, 2009 · uji di laboratorium
ADEGAN: «penelitian» kartu catatan sederhana, dua wajah Hendra | «menyebalkan» wajah `letih` | «ingin main lagi» jempolnya bergerak sedikit

**j4-6 · NARATOR (long)**
UCAP: Buat Andi baru beberapa jam, tapi di atas sana sudah sebulan, dan Hendra masih begadang. Demi mengejar seratus ribu, sudah empat ratus ribu uang belanja yang masuk.
TEKS: BULAN 2 · MENGEJAR 100 RIBU, MASUK 400 RIBU · label: ilustrasi
ADEGAN: «beberapa jam» Andi melihat jam pabrik, jarumnya hampir tidak bergerak | «sebulan» kalender di dapur berganti lembar, label BULAN 2 | «begadang» jendela dapur malam, `jd_hendra_duduk_tekan_1` | «empat ratus» uang berbunga turun lewat pipa satu per satu, papan kas `jd_kas_terpal_450`

**j4-k · NARATOR (long)**
UCAP: Supaya tetap betah, orang yang kalah juga perlu merasa dirayakan, dan dari ruangan sebelah terdengar terompet.
TEKS: —
ADEGAN: «betah» Hendra mengucek mata, menaruh HP | «dirayakan» cahaya kuning dari celah pintu | «terompet» `jd_terompet` mengintip dari pintu, konfeti pertama melayang, Hendra mengangkat HP lagi

**j4-o · NARATOR (short)**
UCAP: Kapan terakhir kali kamu bilang sekali lagi saja, padahal sudah lewat tengah malam? Boleh cerita di komentar.
TEKS: "SEKALI LAGI SAJA"
ADEGAN: «sekali lagi» jalur lampu mulai lagi dari kotak pertama | «tengah malam» Mas Hampir melihat jam, hampir pulang

---

## Bab 5 · Pesta untuk yang kalah
*BULAN 2. `jd_latar_gudang`. Nada: meriah yang salah tempat. DISETOR 900.000.*

**j5-s · NARATOR (short)**
UCAP: Orang ini, Hendra, baru saja rugi enam ribu, dan satu pabrik bertepuk tangan untuknya. Andi yang menghitung, karena ia terjebak di dalam ha pe-nya.
TEKS: −6.000 · label: ilustrasi
ADEGAN: «rugi» `jd_rugi` kecil di lantai | «bertepuk» konfeti dan terompet menutupinya, Bos Zonk dan Mbak Umpan tepuk tangan | «Andi» `jd_andi_sapu_0` menemukan angkanya | «terjebak» wajah Hendra di kaca, label HENDRA, 39, MONTIR

**j5-j · NARATOR (long)**
UCAP: Terompet itu untuk Hendra, dan konfetinya turun begitu banyak sampai Andi mengira ia menang besar.
TEKS: GUDANG PESTA · label: ilustrasi
ADEGAN: «Terompet» `jd_latar_gudang`, `jd_terompet` | «konfetinya» `jd_konfeti` turun, `jd_umpan_foto` memotret | «Andi» Andi ikut bertepuk tangan, lalu berhenti

**j5-1 · NARATOR**
UCAP: Ternyata uang yang diputar sepuluh ribu, yang keluar cuma empat ribu. Rugi enam ribu pun dirayakan seperti ulang tahun.
TEKS: DIPUTAR 10.000 · KELUAR 4.000 → −6.000 · label: ilustrasi
ADEGAN: «sepuluh ribu» dua angka kecil di layar HP, tertutup konfeti | «Rugi» `jd_andi_sapu_0/1` menyapu, `jd_rugi` terlihat di lantai | «ulang tahun» Bos Zonk meniup terompet di atas angka itu

**j5-2 · NARATOR**
UCAP: Tubuh kita ikut tertipu. Di sebuah penelitian, kalah yang dirayakan membuat pemain bereaksi mirip dengan menang sungguhan.
TEKS: KALAH YANG DIRAYAKAN ≈ MENANG · label: Dixon dkk., Addiction, 2010 · pemain pemula
ADEGAN: «Tubuh» siluet Hendra di kaca, garis detak sederhana | «dirayakan» garisnya naik bersama konfeti | «menang sungguhan» dua garis berdampingan, hampir sama

**j5-3 · NARATOR**
UCAP: Pernah sekali Hendra menarik lima ratus ribu, cukup untuk wisata anaknya dan mengganti sandalnya sendiri yang putus. Besoknya, hampir semuanya sudah masuk lagi.
TEKS: DITARIK 500.000 → MASUK LAGI 450.000 · label: ilustrasi
ADEGAN: «lima ratus» lembar uang di tangan Hendra, stoples WISATA di depannya | «sandalnya» `jd_sandal_putus` di kaki Hendra, bayangan `jd_sandal_baru` muncul samar | «masuk lagi» uangnya tersedot ke layar, bayangan sandal hilang, `jd_coret_sisa` | papan kas `jd_kas_terpal_900`

**j5-4 · NARATOR**
UCAP: Andi jadi penasaran, kenapa Bos Zonk, si pemilik pabrik, tidak pernah ikut main.
TEKS: KENAPA BOS TIDAK IKUT?
ADEGAN: «Bos Zonk» `jd_bos`, jubah struknya berkibar | «ikut main» Andi menyodorkan HP ke Bos Zonk

**j5-5 · BOS ZONK**
UCAP: [laughing] Saya? Rugi, dong.
TEKS: Saya? Rugi, dong.
ADEGAN: «Saya» wajah besar `jd_bos_face_senang` | «Rugi» HP didorong balik ke Andi

**j5-6 · NARATOR (long)**
UCAP: Sejak itu Andi yakin. Kalau semua orang di atas sana tahu isi tempat ini, besok pagi pabriknya pasti tutup.
TEKS: KALAU SEMUA ORANG TAHU…
ADEGAN: «yakin» wajah Andi bertekad (`jd_andi_marah`) | «di atas sana» kamera menengadah ke langit layar | «tutup» papan TUTUP khayalan menggantung di gerbang

**j5-k · NARATOR (long)**
UCAP: Ia menyapu konfeti mencari jalan keluar, sampai sapunya tersangkut setangkai bunga, gambaran tangan anak kecil.
TEKS: —
ADEGAN: «menyapu» `jd_andi_sapu_0/1` | «tersangkut» sapu berhenti | «bunga» `jd_stiker_bunga` membesar, konfeti lain memudar

**j5-o · NARATOR (short)**
UCAP: Kalau yang kalah saja dirayakan, sebenarnya ini pesta siapa? Tulis tebakanmu di komentar.
TEKS: INI PESTA SIAPA?
ADEGAN: «pesta siapa» kamera mundur, struk di jubah Bos Zonk bertambah satu

---

## Bab 6 · Jejak bunga
*BULAN 3. Pipa bercabang ⇄ dapur, bergantian. Nada: petualangan di bawah, makin sepi di atas. DISETOR 4.350.000.*

**j6-s · NARATOR (short)**
UCAP: Bunga ini digambar Nisa di amplop belanja ibunya. Ayahnya, Hendra, memakai uangnya untuk judi online, dan sekarang bunga itu hanyut di pipa pabriknya.
TEKS: NISA, 8 · HENDRA, 39, MONTIR · ANDI, TERJEBAK DI DALAM HP · label: ilustrasi
ADEGAN: «digambar» `jd_nisa_gambar` | «amplop» amplop berbunga | «Hendra» `jd_hendra_lelah_duduk_tekan_0` | «hanyut» uang berbunga jatuh lewat pipa, `jd_andi_meluncur_0` mengejar di belakangnya

**j6-j · NARATOR (long)**
UCAP: Andi kenal bunga itu, gambar Nisa yang mestinya bikin uang betah di rumah, jadi ia mengejarnya masuk ke pipa.
TEKS: BIAR UANGNYA BETAH
ADEGAN: «kenal» kilasan `jd_nisa_gambar` di meja penuh | «mengejarnya» bunga terseret arus, `jd_andi_meluncur_0/1` menyusul

**j6-1 · NARATOR**
UCAP: Bunganya singgah di toko yang tidak menjual apa-apa, lalu di rekening atas nama orang yang tidak Hendra kenal.
TEKS: TOKO KOSONG → NAMA ORANG · label: pola menurut PPATK, 2026
ADEGAN: «toko» `jd_latar_pipa` cabang TOKO KOSONG, rak tanpa barang | «rekening» cabang NAMA ORANG, kartu tanpa wajah | Andi tertinggal satu cabang di belakang

**j6-2 · NARATOR**
UCAP: Di atas, telur di meja tinggal dua untuk bertiga.
TEKS: 2 TELUR, 3 ORANG
ADEGAN: «telur» `jd_latar_dapur_2`, `jd_meja_2`, `jd_telur_2` | «bertiga» tiga piring, satu kosong

**j6-3 · WULAN**
UCAP: [gently] Bengkel sepi lagi, Mas Hendra?
TEKS: Bengkel sepi lagi, Mas Hendra?
ADEGAN: «sepi» `jd_wulan_duduk_meja_sendu` menggeser piring telur

**j6-4 · HENDRA**
UCAP: [quietly] Iya, Lan. Telurnya buat kalian. Aku sudah makan, kok.
TEKS: Iya, Lan. Telurnya buat kalian. Aku sudah makan, kok.
ADEGAN: «buat kalian» Hendra `duduk_meja` mendorong piring ke Nisa | «sudah makan» HP bergetar di sakunya

**j6-5 · NARATOR**
UCAP: Di bawah, bunganya menyeberang laut lalu hancur jadi deretan angka. Di atas, telurnya tinggal satu, dipotong tiga.
TEKS: 1 TELUR, DIPOTONG 3
ADEGAN: «laut» cabang LAUT, bunga di atas ombak | «angka» cabang ANGKA, kelopaknya jadi titik-titik | «telurnya» `jd_latar_dapur_3`, `jd_telur_potong`

**j6-6 · NARATOR (long)**
UCAP: Rata-rata sekali setor cuma sembilan puluh tujuh ribu. Buat pabrik, itu receh. Buat dapur seperti ini, itu belanja sehari.
TEKS: ±Rp97 RIBU SEKALI SETOR · label 1: PPATK, Jan–Jun 2026, rata-rata → label 2: 7 dari 10 pemain berpenghasilan paling banyak Rp5 juta · PPATK, Jan–Mar 2025
ADEGAN: «sembilan puluh tujuh» angka di atas pipa, label 1 | «receh» uang jatuh ke tumpukan besar tanpa bunyi | «dapur» rak dapur kosong, lembar yang sama terlihat besar, label 1 diganti label 2

**j6-8 · NARATOR**
UCAP: Isi stoples wisata pun menyusul, kata Hendra dipinjam dulu buat bengkel. Tabungan sekolah juga, tapi yang itu ia tidak bilang. Busnya berangkat tanpa Nisa.
TEKS: UANG BELANJA + STOPLES + TABUNGAN SEKOLAH ↓ · DIKUMPULKAN SEJAK KELAS 1 · label: ilustrasi
ADEGAN: «stoples» `jd_tabungan_2` jadi `jd_tabungan_kosong`, Wulan melihatnya, Hendra menunjuk ke arah bengkel | «Tabungan sekolah» layar HP saja, tanpa saksi: uang turun lewat pipa, papan kas `jd_kas_terpal_4350` | «tidak bilang» kilasan bingkai hook: `jd_hp_hampir`, Hendra berdiri | «Busnya» peta gang, Nisa berdiri di gapura, `jd_bus_wisata_0/1` (kuning-oranye) lewat, teman-temannya melambai, satu kursi di jendela kosong

**j6-9 · NISA**
UCAP: [softly] Nggak apa-apa, Bu. Tahun depan aja.
TEKS: Nggak apa-apa, Bu. Tahun depan aja.
ADEGAN: «apa-apa» wajah besar `jd_nisa_face_sendu`, `jd_tabungan_kosong` di sebelahnya

**j6-10 · NARATOR**
UCAP: Bunga gambarannya sudah sampai ke luar negeri. Nisa sendiri belum sampai ke kebun binatang.
TEKS: —
ADEGAN: «luar negeri» bunga kecil di seberang laut | «kebun binatang» Nisa menempel bunga baru di kulkas, lampu dapur meredup satu tingkat

**j6-k · NARATOR (long)**
UCAP: Bunga terakhir lewat di depan Andi, lalu pipanya kering.
TEKS: —
ADEGAN: «terakhir» satu bunga lewat pelan | «kering» pipa bergetar sekali, lalu diam

**j6-o · NARATOR (short)**
UCAP: Di rumahmu, apa yang pertama kali berkurang waktu uang belanja menipis? Boleh cerita di komentar.
TEKS: APA YANG PERTAMA BERKURANG?
ADEGAN: «berkurang» tiga telur, dua, satu | «menipis» amplop kosong di meja

---

## Bab 7 · Loket gedung sebelah
*BULAN 4. `jd_latar_loket` ⇄ `jd_latar_bengkel`. Nada: terlalu ramah. DISETOR 7.850.000. Label "ilustrasi · pinjaman ilegal" tampil sepanjang adegan loket.*

**j7-s · NARATOR (short)**
UCAP: Ada loket yang baru buka tepat saat uangmu habis, persis di sebelah pabrik judi online. Andi melihatnya dari dalam ha pe Hendra, yang uang belanjanya baru ludes.
TEKS: SALDO Rp 0 · label: ilustrasi
ADEGAN: «loket» tembok bata terbuka (sekali ini saja di short), `jd_latar_loket` | «habis» `jd_hp_saldo0` | «sebelah» kamera mundur, pabrik dan loket terlihat sebagai dua bangunan terpisah, tanpa papan nama | «Andi» Andi di celah tembok | «Hendra» `jd_hendra_montir_pas_letih`, label HENDRA, 39, MONTIR

**j7-j · NARATOR (long)**
UCAP: Untuk pertama kalinya, pabrik itu hening, dan Andi sempat mengira semuanya sudah selesai.
TEKS: HENING
ADEGAN: «pertama kalinya» mesin berhenti satu per satu, musik ikut berhenti | «hening» lampu pabrik setengah padam, Mas Hampir melihat jam | «selesai» Andi mulai tersenyum | setelahnya tahan sunyi 1 dtk

**j7-1 · NARATOR (long)**
UCAP: Lalu tembok sebelah terbuka. Di baliknya ada loket Mas Cicil, bukan bagian dari pabrik, tapi jendelanya menghadap ke sini.
TEKS: MAS CICIL, GEDUNG SEBELAH
ADEGAN: «terbuka» bata bergeser, cahaya merah muda | «loket» `jd_latar_loket` penuh bunga, `jd_cicil_senang` membungkuk, label nama | «bukan bagian» kamera mundur, terlihat dua bangunan terpisah | «menghadap» Mas Cicil melambai dari jendela ke arah pabrik

**j7-1S · NARATOR (short)**
UCAP: Penjaganya Mas Cicil. Kantornya memang bukan bagian dari pabrik itu, tapi jendelanya menghadap tepat ke sana.
TEKS: MAS CICIL, GEDUNG SEBELAH
ADEGAN: «Mas Cicil» `jd_cicil_senang` membungkuk di loket yang sudah terbuka, label nama | «bukan bagian» garis batas antara dua bangunan | «menghadap» Mas Cicil melambai dari jendela ke arah pabrik

**j7-2 · MAS CICIL**
UCAP: [friendly] Butuh dana, Kak? Cepat dan mudah.
TEKS: Butuh dana, Kak? Cepat dan mudah.
ADEGAN: «Butuh» `jd_cicil_bunga` menyodorkan buket | «Cepat» papan CEPAT DAN MUDAH menyala, selalu bersama label pinjaman ilegal

**j7-4 · NARATOR**
UCAP: Hendra membaca pesannya di sela menambal ban, dan hari itu juga tiga juta lima ratus ribu masuk ke rekeningnya.
TEKS: 3.500.000 · label: ilustrasi · pinjaman ilegal
ADEGAN: «Hendra» `jd_latar_bengkel`, `jd_hendra_montir_hp` | «menambal» ban setengah jadi | «masuk» `jd_cicil_uang`, uang tanpa bunga terbang ke tangan Hendra

**j7-5 · NARATOR**
UCAP: Uang itu singgah di tangannya empat detik. Cukup untuk dilihat, belum sempat jadi telur.
TEKS: 4 DETIK
ADEGAN: «empat detik» hitungan 4, 3, 2, 1 di pojok | «dilihat» uang di telapak tangan | «telur» bayangan telur muncul, lalu uangnya tersedot, pipa menyala lagi, papan kas `jd_kas_terpal_7850`

**j7-6 · NARATOR (long)**
UCAP: Yang harus dikembalikan empat juta sembilan ratus ribu, karena pinjaman ini juga ada bunganya. Yang ini bukan gambar Nisa.
TEKS: DITAGIH 4.900.000 · label: ilustrasi · pinjaman ilegal
ADEGAN: «empat juta» struk panjang keluar dari loket | «bunganya» `jd_sulur` tumbuh dari struk | «Nisa» stiker bunga Nisa di amplop, kecil, di sebelah sulur yang besar

**j7-6S · NARATOR (short)**
UCAP: Yang harus dikembalikan empat juta sembilan ratus ribu, karena pinjaman ini ada bunganya. Bukan jenis bunga yang bisa disiram.
TEKS: DITAGIH 4.900.000 · label: ilustrasi · pinjaman ilegal
ADEGAN: «empat juta» struk panjang keluar dari loket | «bunganya» `jd_sulur` tumbuh dari struk | «disiram» sulurnya menggeser pot bunga di loket

**j7-7 · MAS CICIL**
UCAP: [softly] Jangan sampai lupa, ya, Kak. Kami ingat ibu Kakak.
TEKS: Jangan sampai lupa, ya, Kak. Kami ingat ibu Kakak.
ADEGAN: «lupa» `jd_cicil_senang` diam, senyumnya tidak berubah | setelah «ibu Kakak» papan `jd_loket_ingat` baru menyala

**j7-k · NARATOR (long)**
UCAP: Bunga pinjaman itu tumbuh cepat sekali, merambat ke tembok pabrik, sampai ke satu pintu yang selama ini terkunci.
TEKS: —
ADEGAN: «tumbuh» `jd_sulur` memanjang melewati loket | «merambat» sulur di sepanjang pipa, Andi mengikutinya | «terkunci» pintu besi, sulur masuk ke lubang kuncinya

**j7-o · NARATOR (short)**
UCAP: Sebelum meminjam, cek dulu izinnya ke o je ka di satu lima tujuh. Loket yang benar tidak perlu mengingat ibumu.
TEKS: CEK IZIN: OJK 157
ADEGAN: «cek» kartu OJK 157 | «ibumu» papan loket meredup

---

## Bab 8 · Layar jujur
*BULAN 4, malam. `jd_latar_ruang_kata` → `jd_latar_kota_malam`. Nada: tegang, lalu lega. Klimaks.*

**j8-s · NARATOR (short)**
UCAP: Semua layar judi online di kota ini sebentar lagi jujur, karena Andi, yang terjebak di dalam ha pe Hendra, baru menemukan kabelnya.
TEKS: KALAH · MESIN PEMANIS KATA · label: ilustrasi
ADEGAN: «Semua layar» `jd_latar_kota_malam`, kata KALAH di balik tulisan yang masih manis | «Andi» Andi di ruang kata, kaca di atasnya | «kabelnya» kamera menyusuri kabel hitam sampai colokan

**j8-j · NARATOR (long)**
UCAP: Sulurnya menjebol pintu itu. Di baliknya cuma ada satu mesin merah muda yang baunya seperti gulali.
TEKS: MESIN PEMANIS KATA · label: ilustrasi
ADEGAN: «menjebol» engsel lepas, Andi melangkahi sulur dan masuk | «satu mesin» `jd_latar_ruang_kata`, lampunya satu per satu menyala | «gulali» Andi mengendus, hidungnya kena serbuk gula

**j8-1 · NARATOR**
UCAP: Semua kata lewat di mesin ini sebelum naik ke layar. Masuk sebagai kalah, keluar sebagai hampir menang. Masuk sebagai uangmu sendiri, keluar sebagai bonus.
TEKS: KALAH → HAMPIR MENANG · UANGMU SENDIRI → BONUS
ADEGAN: «kata» papan kata putih berjalan di ban | «kalah» papan KALAH masuk | «hampir menang» keluar `jd_kata_0_0` | «uangmu» papan UANGMU SENDIRI masuk | «bonus» keluar `jd_kata_1_0`, Andi menepis serbuk gula

**j8-3 · NARATOR**
UCAP: Mesin sebesar itu kabelnya cuma satu, dan Andi menariknya sekuat tenaga.
TEKS: —
ADEGAN: «kabelnya» zoom colokan | «menariknya» `jd_andi_cabut_0/1` bergantian, musik menegang

**j8-4 · BOS ZONK**
UCAP: [panicked] Eh, jangan yang itu!
TEKS: Eh, jangan yang itu!
ADEGAN: «jangan» wajah besar `jd_bos_face_tegang`, berlari masuk | setelahnya `jd_andi_cabut_lepas`, semua bunyi berhenti setengah detik

**j8-5 · NARATOR**
UCAP: Dan di seluruh kota, semua layar mendadak jujur.
TEKS: —
ADEGAN: «seluruh kota» `jd_latar_ruang_kata_mati` → `jd_latar_kota_malam` | «jujur» tulisan di jendela-jendela luntur berantai dari kiri ke kanan

**j8-6 · NARATOR**
UCAP: Bonus luntur jadi uangmu sendiri, main lagi luntur jadi setor lagi. Hampir menang tinggal satu kata. Kalah.
TEKS: BONUS → UANGMU SENDIRI · MAIN LAGI → SETOR LAGI · HAMPIR MENANG → KALAH
ADEGAN: «Bonus» `jd_kata_1_1`–`3` | «main lagi» `jd_kata_2_1`–`3` | «Hampir menang» `jd_kata_0_1`–`3` | «Kalah» satu kata itu memenuhi layar, konfeti berhenti di udara lalu jatuh

**j8-7 · NARATOR**
UCAP: Bahkan kalau mesinnya jujur, pabrik tetap mengambil bagian tiap putaran, jadi makin sering diputar, makin habis.
TEKS: MAKIN SERING, MAKIN HABIS
ADEGAN: «bagian» dari setumpuk uang, satu lembar diambil tangan Bos Zonk | «makin sering» berulang makin cepat | «habis» meja kosong

**j8-8 · NARATOR**
UCAP: Terpal papan kas ikut jatuh. Hendra menyetor tujuh juta delapan ratus lima puluh ribu, dan yang pernah kembali cuma enam ratus lima puluh ribu.
TEKS: DISETOR 7.850.000 · DITERIMA 650.000 · label: ilustrasi · short saja: HENDRA, 39, MONTIR
ADEGAN: «Terpal» `jd_kas_terpal_7850` → `jd_kas_terbuka` | «tujuh juta» angka DISETOR membesar | «enam ratus» angka DITERIMA menyala, jauh lebih kecil | setelahnya (long) buku merah terbuka, `jd_coret_nanti_habis` lalu `jd_coret_sudah` (SUDAH DIAMBIL), stempel 150.000 × 48

**j8-k · NARATOR (long)**
UCAP: Sekarang semua orang sudah tahu, dan Andi duduk menghadap langit penuh layar, menunggu satu per satu dimatikan.
TEKS: SEMUA ORANG SUDAH TAHU
ADEGAN: «tahu» `jd_latar_langit`, semua layar bertuliskan kata jujur | «duduk» Andi duduk di lantai pabrik, membelakangi kamera | «dimatikan» hening, ia mulai menghitung dengan jari

**j8-o · NARATOR (short)**
UCAP: Kalau semua layar jujur seperti ini, menurutmu orang-orang akan berhenti? Jawabannya ada di bagian berikutnya.
TEKS: APA MEREKA BERHENTI?
ADEGAN: «jujur» langit penuh layar KALAH | «berhenti» Bos Zonk di pojok, tenang, mengambil ketel

---

## Bab 9 · Jempol itu
*BULAN 4, malam yang sama. Pabrik sunyi ⇄ wajah Hendra. Nada: pelan. Tidak ada lelucon sesudah j9-1.*

**j9-s · NARATOR (short)**
UCAP: Semua tulisan di layar judi Hendra baru saja jadi jujur, dan Andi, yang terjebak di dalamnya, menunggu pabriknya tutup. Bos Zonk malah menyeduh kopi.
TEKS: KALAH · SETOR LAGI · ANDI, TERJEBAK DI DALAM HP · label: ilustrasi
ADEGAN: «jujur» `jd_hp_kalah`, `jd_hp_uangmu` | «menunggu» Andi duduk menghadap langit layar | «kopi» `jd_bos_kopi`

**j9-j · NARATOR (long)**
UCAP: Sepuluh detik. Dua puluh detik. Beberapa memang mati, tapi ratusan lainnya tetap menyala, dan Bos Zonk malah menyeduh kopi.
TEKS: 00:10 → 00:20
ADEGAN: «Sepuluh» hitungan di pojok | «mati» dua layar kecil gelap | «tetap menyala» kamera menyusuri layar yang masih menyala | «kopi» `jd_bos_kopi`

**j9-1 · BOS ZONK**
UCAP: [calm] Mereka baca, kok. Tunggu saja.
TEKS: Mereka baca, kok. Tunggu saja.
ADEGAN: «baca» `jd_bos_cangkir`, wajah besar `licik` | «Tunggu» ia menarik kursi, duduk membelakangi langit

**j9-2 · NARATOR**
UCAP: Hendra memang membaca semuanya, sampai ke angka paling bawah. Air matanya jatuh tepat di atas kata kalah.
TEKS: HENDRA, 39, MONTIR (short saja)
ADEGAN: «membaca» `jd_kaca_h_letih`/`jd_kaca_v_letih` | «angka» pantulan 7.850.000 di matanya | «Air matanya» `jd_kaca_*_nangis`, setetes jatuh di `jd_hp_kalah`

**j9-3 · NARATOR**
UCAP: Andi berteriak dan memukul-mukul kaca, tapi dari dalam layar, tidak ada suara yang sampai ke atas.
TEKS: —
ADEGAN: «berteriak» `jd_andi_tempel_teriak`, mulutnya bergerak **tanpa bunyi** | «memukul» `jd_andi_ketuk_1`, getarannya tidak terdengar | «ke atas» sudut pandang Hendra: layar HP biasa, tidak ada siapa-siapa

**j9-4 · NARATOR**
UCAP: Jempol Hendra gemetar, berhenti sebentar di udara, lalu tetap turun.
TEKS: SETOR LAGI
ADEGAN: «gemetar» `jd_jempol_1` di atas `jd_hp_setor` | «berhenti» `jd_jempol_0`, tahan | «turun» `jd_jempol_2`. Sesudahnya **sunyi 1,2 dtk**, tanpa bunyi, tanpa kilau

**j9-5 · NARATOR**
UCAP: Jadi begitu jawabannya. Semua orang sudah tahu, dan pabriknya tetap buka.
TEKS: TAHU SAJA BELUM CUKUP
ADEGAN: «jawabannya» Andi turun dari kaca, bahunya jatuh (`jd_andi_sendu`) | «buka» lampu pabrik menyala lagi satu per satu

**j9-6 · NARATOR**
UCAP: Ini bukan lagi soal pintar atau bodoh. Ini kecanduan, dan orang yang kecanduan tidak cukup diberi tahu. Ia perlu ditolong.
TEKS: KECANDUAN → PERLU DITOLONG
ADEGAN: «pintar» kedua kata muncul lalu dicoret | «kecanduan» wajah besar `jd_hendra_lelah_face_sendu`, lampu dapur kecil di atasnya | «ditolong» kamera mundur, terlihat kursi kosong di sebelah Hendra

**j9-k · NARATOR (long)**
UCAP: Layar Hendra cuma menjawab nol. Lalu pintu dapur terbuka, dan ada yang masuk membawa uang.
TEKS: SALDO Rp 0
ADEGAN: «nol» `jd_hp_saldo0` | «pintu» `jd_latar_dapur_3_malam`, daun pintu bergerak, cahaya dari lorong | «uang» bayangan kecil di lantai, tangan menggenggam lembaran

**j9-o · NARATOR (short)**
UCAP: Kalau ada orang seperti Hendra di dekatmu, jangan cuma diberi tahu. Temani dia mencari pertolongan.
TEKS: TEMANI
ADEGAN: «Hendra» kursi kosong di sebelah Hendra | «Temani» lampu dapur sedikit lebih terang

---

## Bab 10 · Amplop kosong
*BULAN 4, malam yang sama. `jd_latar_dapur_3_malam`, satu lampu. Tanpa lelucon, tanpa angka statistik, musik hampir habis. Andi hanya bayangan kecil di balik kaca HP.*

**j10-s · NARATOR (short)**
UCAP: Uang belanja di amplop ini diam-diam habis untuk judi online. Nisa belum tahu, dan malam ini ia memasukkan uang jajannya sendiri.
TEKS: NISA, 8 · label: ilustrasi
ADEGAN: «amplop» `jd_amplop_kosong` di meja | «judi online» HP Hendra di sebelahnya, menyala | «Nisa» `jd_nisa_masuk_uang`

**j10-j · NARATOR (long)**
UCAP: Yang masuk Nisa, membawa uang jajannya sendiri. Ia menyelipkannya ke amplop berbunga, tanpa tahu amplop itu sudah kosong.
TEKS: —
ADEGAN: «Nisa» `jd_nisa` di pintu dapur | «menyelipkannya» `jd_nisa_masuk_uang` | «kosong» zoom ke isi amplop: hanya uang jajan itu. Hendra di kursinya, HP diturunkan pelan ke pangkuan

**j10-1 · NISA**
UCAP: [softly] Ini buat Ayah beli sandal.
TEKS: Ini buat Ayah beli sandal.
ADEGAN: «Ayah» wajah besar `jd_nisa_face_senang` | «sandal» `jd_sandal_putus` di bawah kursi Hendra | setelahnya `jd_hendra_lelah_tutup_muka`

**j10-2 · NARATOR**
UCAP: Sesudah Nisa tidur, Wulan mengangkat amplop itu, dan tangannya berhenti. Terlalu ringan.
TEKS: —
ADEGAN: «tidur» pintu kamar menutup, cahaya lorong mengecil | «mengangkat» `jd_wulan_amplop` | «ringan» `jd_wulan_amplop_sendu`

**j10-3 · WULAN**
UCAP: [quietly] Mas Hendra, uang belanja kita ke mana?
TEKS: Mas Hendra, uang belanja kita ke mana?
ADEGAN: «uang belanja» wajah besar `jd_wulan_face_curiga`

**j10-4 · HENDRA**
UCAP: [ashamed, quietly] Aku pakai, Lan. Buat judi online.
TEKS: Aku pakai, Lan. Buat judi online.
ADEGAN: «Aku» `jd_hendra_lelah_mengaku` | «judi online» HP ditaruh di meja, layarnya masih menyala

**j10-5 · WULAN**
UCAP: [quietly] Berapa?
TEKS: Berapa?
ADEGAN: «Berapa» Wulan tidak bergerak, hanya matanya ke layar

**j10-6 · HENDRA**
UCAP: [ashamed] Semuanya. Tabungan Nisa juga. Aku sampai ngutang.
TEKS: Semuanya. Tabungan Nisa juga. Aku sampai ngutang.
ADEGAN: «Semuanya» papan kas terpantul di layar HP, Wulan membacanya pelan | «ngutang» `jd_hendra_lelah_mengaku_nangis`

**j10-7 · WULAN**
UCAP: [hurt] Tiap malam kamu bilang sudah makan. Ternyata ini?
TEKS: Tiap malam kamu bilang sudah makan. Ternyata ini?
ADEGAN: «sudah makan» wajah besar `jd_wulan_face_marah` | «ini» berubah `jd_wulan_face_nangis`

**j10-8 · HENDRA**
UCAP: [crying] Aku kira bisa aku balikin. Aku nggak bisa berhenti, Lan. Tolong aku.
TEKS: Aku kira bisa aku balikin. Aku nggak bisa berhenti, Lan. Tolong aku.
ADEGAN: «balikin» `jd_hendra_lelah_face_nangis` | «Tolong» tangannya terbuka di atas meja, kosong

**j10-9 · NARATOR**
UCAP: Wulan marah, dan ia berhak marah. Lama sekali dapur itu diam. Lalu ia menarik kursi, dan duduk di sebelah Hendra.
TEKS: —
ADEGAN: «marah» `jd_wulan_amplop_marah` | «diam» tahan 1 dtk, hanya bunyi jangkrik | «kursi» Wulan menarik `jd_kursi` | «duduk» `jd_wulan_rangkul`, kursi yang kosong di Bab 9 kini terisi

**j10-10 · WULAN**
UCAP: [gently] Sini. Ha pe-nya aku yang pegang dulu.
TEKS: Sini. HP-nya aku yang pegang dulu.
ADEGAN: «Sini» `jd_wulan_duduk_tutup` | «pegang» tangannya menutup layar, wajah Hendra tidak lagi disinari cahaya ungu

**j10-k · NARATOR (long)**
UCAP: Tangannya menutup layar itu, dan di bawah sana, tempat Andi berdiri mendadak gelap.
TEKS: —
ADEGAN: «menutup» dari dalam pabrik: telapak tangan menutupi seluruh atap kaca | «gelap» layar hampir hitam, hanya lensa di dahi Andi yang berpendar

**j10-o · NARATOR (short)**
UCAP: Kalau malam ini kamu yang duduk di kursi Hendra, dua kata terakhirnya tadi sudah cukup untuk memulai.
TEKS: "TOLONG AKU"
ADEGAN: «kursi» dua kursi berdampingan, dari belakang | «dua kata» tulisan TOLONG AKU muncul, lampu dapur sedikit lebih terang

---

## Bab 11 · Dibuka dari luar
*BULAN 4 → 7. `jd_latar_pintu` ⇄ rumah, puskesmas. Nada: pelan-pelan terang. Tiap kunci terbuka, pabrik di belakang Andi sedikit lebih redup.*

**j11-s · NARATOR (short)**
UCAP: Pintu keluar dari judi online itu ada, tapi gagangnya tidak di dalam. Kuncinya empat, semuanya dipegang orang di luar.
TEKS: KELUAR · 4 KUNCI · label: ilustrasi
ADEGAN: «Pintu» `jd_latar_pintu`, Andi mendorong pintunya | «gagangnya» tangannya mencari, tidak ada | «empat» empat gembok menyala satu per satu

**j11-j · NARATOR (long)**
UCAP: Dalam gelap itu, Andi baru melihat segaris cahaya di bawah pintu keluar. Gagangnya tidak ada, karena keempat kuncinya dipegang orang di luar.
TEKS: KELUAR · 4 KUNCI
ADEGAN: «cahaya» garis kuning tipis di lantai | «pintu keluar» `jd_latar_pintu` | «Gagangnya» Andi meraba daun pintu | «keempat» `jd_kunci_cerita`, `titip`, `telepon`, `obati` menyala satu per satu | «di luar» bayangan dua orang di balik cahaya

**j11-2 · NARATOR (long)**
UCAP: Kunci pertama, cerita, sudah terbuka malam itu juga di dapur. Tidak semua rumah sempat sampai ke meja itu.
TEKS: 1 CERITA
ADEGAN: «cerita» `jd_kunci_cerita_buka` | «dapur» Hendra dan Wulan duduk bersebelahan | «meja itu» meja dapur dari atas, satu lampu

**j11-2S · NARATOR (short)**
UCAP: Kunci pertama, cerita. Hendra mengaku semuanya ke istrinya, Wulan.
TEKS: 1 CERITA · HENDRA · WULAN
ADEGAN: «cerita» `jd_kunci_cerita_buka` | «mengaku» `jd_hendra_lelah_mengaku` | «Wulan» `jd_wulan_rangkul`

**j11-3 · NARATOR**
UCAP: Kunci kedua, titip. Ha pe, rekening, dan dompet digitalnya dipegang Wulan dulu, dan aplikasinya dihapus.
TEKS: 2 TITIP
ADEGAN: «titip» `jd_kunci_titip_buka` | «Ha pe» `jd_hendra_titip_hp`, Wulan menerima | «dihapus» ikon ungu di layar menghilang

**j11-4 · NARATOR (long)**
UCAP: Kunci ketiga, telepon. Satu satu sembilan ekstensi delapan, gratis, untuk malam-malam yang terasa berat.
TEKS: 3 TELEPON · 119 EKSTENSI 8 · label kecil: utang pinjaman online, OJK 157 · kekerasan di rumah, SAPA 129
ADEGAN: «telepon» `jd_kunci_telepon_buka` | «Satu satu» angka besar muncul sesuai ucapan | «malam-malam» Hendra di teras, HP lama tanpa aplikasi di telinga

**j11-4S · NARATOR (short)**
UCAP: Kunci ketiga, telepon, untuk malam-malam yang terasa berat.
TEKS: 3 TELEPON · 119 EKSTENSI 8
ADEGAN: «telepon» `jd_kunci_telepon_buka`, angka besar 119 EKSTENSI 8 (diucapkan di kartu penutup) | «malam-malam» Hendra di teras, HP lama tanpa aplikasi di telinga

**j11-10 · NARATOR (long)**
UCAP: Kalau di rumahmu ada pintu seperti ini, nomornya ada di layar. Kalau belum tersambung, hubungi orang terdekat. Kalau darurat, langsung ke i ge de.
TEKS: `jd_kartu_bantuan` lengkap (4 baris)
ADEGAN: «Kalau di rumahmu» kartu bantuan muncul dan **diam sampai baris ini selesai (±8 dtk)**, tidak ada teks atau gerak lain

**j11-5 · NARATOR**
UCAP: Minggu ketiga, jari Hendra bergerak lagi. Bedanya, kali ini ia menahannya, lalu memanggil.
TEKS: MINGGU KE-3
ADEGAN: «jari» jempolnya bergerak sendiri di atas meja kosong | «menahannya» tangan satunya menggenggam jempol itu | «memanggil» Hendra menoleh ke pintu

**j11-6 · HENDRA**
UCAP: [anxious] Lan, jariku mulai lagi.
TEKS: Lan, jariku mulai lagi.
ADEGAN: «jariku» `jd_hendra_lelah_duduk_kursi`, tangan digenggam

**j11-7 · WULAN**
UCAP: [warmly] Aku di sini.
TEKS: Aku di sini.
ADEGAN: «di sini» `jd_wulan_rangkul`, tangannya menggenggam tangan Hendra

**j11-8 · NARATOR**
UCAP: Keinginan itu memang bisa datang lagi, dan itu bukan berarti gagal.
TEKS: BISA DATANG LAGI, BUKAN GAGAL
ADEGAN: «Keinginan» jempolnya perlahan diam di genggaman Wulan | «bukan berarti» HP tetap di tangan Wulan, layarnya gelap

**j11-8b · NARATOR**
UCAP: Kunci keempat, obati, dan ini tidak perlu menunggu parah. Di puskesmas, petugasnya tidak memarahi, cuma bertanya sudah berapa lama.
TEKS: 4 OBATI · TIDAK PERLU MENUNGGU PARAH
ADEGAN: «keempat» gembok `jd_kunci_obati` menyala, masih terkunci | «menunggu» Hendra dan Wulan berjalan di gang, siang | «puskesmas» `jd_latar_puskesmas`, `jd_petugas_dengar`, `jd_hendra_lelah_duduk_biru`

**j11-9 · NARATOR**
UCAP: Butuhnya berbulan-bulan. Wulan menemani, tapi kunci terakhir itu diputar Hendra sendiri.
TEKS: BULAN 7
ADEGAN: «berbulan-bulan» label BULAN 4 → 7, poster BUTUH WAKTU TIDAK APA | «Wulan» Wulan berdiri setengah langkah di belakang | «diputar» `jd_hendra_kunci`, `jd_kunci_obati_buka`, lalu `jd_latar_pintu_buka`, cahaya rumah masuk

**j11-k · NARATOR (long)**
UCAP: Pintunya sudah terbuka, dan Andi akhirnya keluar. Buatnya, semua itu cuma terasa satu malam. Baru tiga langkah, ia menoleh ke belakang.
TEKS: —
ADEGAN: «keluar» siluet Andi di depan cahaya kuning | «satu malam» ia menguap, konfeti masih menempel di rambut | «tiga langkah» jejak kaki | «menoleh» kamera berputar ke arah pandangnya

**j11-o · NARATOR (short)**
UCAP: Kunci pertama memang paling berat, tapi cukup satu meja dan satu orang yang mau mendengar.
TEKS: MULAI DARI CERITA
ADEGAN: «pertama» gembok CERITA terbuka lagi | «satu meja» meja dapur, dua kursi, lampu kuning

---

## Bab 12 · Satu layar mati (bukan short)
*BULAN 7, malam → SETAHUN KEMUDIAN. Langit pabrik → Gang Kenanga. Nada: hangat, tenang. Layar mati selalu berpasangan dengan jendela menyala, dan orangnya terlihat.*

**j12-j · NARATOR (long)**
UCAP: Di belakangnya masih ada langit penuh layar, dan satu di antaranya baru saja mati. Tepat saat itu, sebuah jendela di Gang Kenanga menyala.
TEKS: —
ADEGAN: «langit» `jd_latar_langit` | «mati» `jd_latar_langit_mati`, hanya layar HP Hendra | «jendela» `jd_latar_gang_malam` + `jd_jendela_nyala`: siluet Hendra, Wulan, dan Nisa di meja makan

**j12-1 · WULAN (long)**
UCAP: [surprised] Lho, Andi? Kopimu sudah dingin.
TEKS: Lho, Andi? Kopimu sudah dingin.
ADEGAN: «Andi» dapur, Andi berdiri di pintu dengan sisa konfeti di rambut | «Kopimu» `jd_kopi_andi` tanpa uap, masih di tempatnya (lelucon: di rumah sudah berbulan-bulan, bagi Andi satu malam)

**j12-2 · NARATOR (long)**
UCAP: Setahun kemudian, utang Hendra belum lunas dan terapinya masih jalan. Tapi telur di meja sudah tiga lagi, dan amplopnya punya bunga baru.
TEKS: SETAHUN KEMUDIAN · UTANG: BELUM LUNAS · TERAPI: MASIH JALAN
ADEGAN: «Setahun» kalender polos berganti lembar | «utang» `jd_utang_3` di kulkas, separuh dicoret | «telur» `jd_telur_3` di `jd_latar_dapur_1` | «bunga baru» stiker baru di `jd_amplop_tebal`

**j12-3 · NISA (long)**
UCAP: [excited] Yang ini pasti betah, Bu.
TEKS: Yang ini pasti betah, Bu.
ADEGAN: «betah» `jd_nisa_senang` menepuk amplop, Wulan tertawa

**j12-4 · NARATOR (long)**
UCAP: Paginya Nisa berangkat wisata, dan ayahnya mengantar sampai ujung gang, memakai sandal baru.
TEKS: —
ADEGAN: «Paginya» `jd_latar_gang_pagi`, `jd_nisa_tas` | «mengantar» `jd_hendra_senang` di sebelahnya | «sandal» zoom `jd_sandal_baru`

**j12-5 · NARATOR (long)**
UCAP: Di pabrik, Mas Hampir melepas seragamnya, menghabiskan kopinya, lalu pulang. Kali ini tidak pakai hampir.
TEKS: —
ADEGAN: «melepas» topi petugas digantung di mesin | «menghabiskan» `jd_hampir_biasa_kopi_minum` | «pulang» `jd_hampir_biasa_pulang_jalan` melewati pintu, peluit berbunyi, ia tidak menoleh

**j12-6 · NARATOR (long)**
UCAP: Pabriknya sendiri belum tutup. Tapi malamnya, satu layar lagi mati, dan satu jendela lagi menyala.
TEKS: —
ADEGAN: «belum tutup» papan pelat PABRIK JUDI ONLEN masih terpasang, berasap, Bos Zonk berdiri di bawahnya, untuk pertama kali tidak tersenyum | «layar lagi mati» satu layar tetangga gelap | «jendela» `jd_jendela_nyala_kecil` di rumah sebelah, dua orang terlihat duduk berdampingan

**j12-7 · NARATOR (long)**
UCAP: Tahu saja memang tidak cukup. Kadang yang ditunggu cuma satu orang yang mau duduk di sebelahnya.
TEKS: —
ADEGAN: «Tahu» meja dapur Hendra dari luar jendela | «satu orang» dua kursi berdampingan | «sebelahnya» kamera naik, Gang Kenanga dengan jendela-jendela kuning, Andi berjalan pulang membawa cangkirnya

**Kartu bantuan (long), 6 dtk, tanpa suara narator:** `jd_kartu_bantuan` lengkap, musik pelan, tidak ada teks lain.

---

## Kartu bantuan untuk semua short
**jk-s · NARATOR (short)**
UCAP: Kalau terasa berat, telepon satu satu sembilan ekstensi delapan. Gratis. Kalau belum tersambung, hubungi orang terdekat. Kalau darurat, langsung ke i ge de.
TEKS: di kartu: 119 EKSTENSI 8 · GRATIS · ATAU KE PUSKESMAS · di bawah kartu: BELUM TERSAMBUNG? HUBUNGI ORANG TERDEKAT → DARURAT? LANGSUNG KE IGD
ADEGAN: «Kalau terasa» `jd_kartu_bantuan_2` muncul sejak kata pertama dan diam sampai selesai (±8 dtk) | «belum tersambung» baris teks pertama muncul di bawah kartu | «darurat» diganti baris kedua. Kartunya sendiri tidak berubah

Satu rekaman dipakai untuk 9 short.

---

## Baris cadangan (TIDAK dipakai sampai sumbernya dibuka)
| Untuk | Ganti baris | Teks ucap | Syarat |
|---|---|---|---|
| C1 | j4-2 | Di permainan digital seperti ini, hasilnya umumnya sudah keluar begitu tombol ditekan. Lampu itu berlari cuma untuk ditonton. | buklet Wisconsin dibaca; label jadi "ilustrasi · cara kerja umum permainan digital", juga di Bab 1 dan short 4 |
| D3 | j3-2 | Di atas sana, lima puluh ribu Hendra kembali jadi seratus lima puluh ribu. Menurut polisi, menang sesekali itu strategi, supaya orang terus bermain. | Kompas 2 Mei 2025 dibaca |
| D1 | sesudah j8-1 | Di satu kasus yang dibongkar polisi, tersangkanya mengaku tiap akun bisa disetel, menang atau kalah. | Kompas 7 Nov 2024 dibaca; label "pengakuan tersangka, 2024" |
| F1 | sesudah j11-2 | Sepanjang dua ribu dua puluh lima, empat ribu enam ratus dua puluh tiga perceraian tercatat karena judi, semua jenis judi, bukan cuma yang online. | tabel BPS dibaca; label "semua jenis judi, 2025, BPS" |
| B3 | sesudah j7-j | Pada dua ribu dua puluh empat, tiga koma delapan juta dari delapan koma delapan juta pemain punya pinjaman di luar bank. | dokumen PPATK dibaca; label "PPATK, 2024", tidak boleh terdengar "meminjam karena judi" |

## Catatan ucapan
| Tertulis di layar | Diucapkan |
|---|---|
| HP | ha pe |
| judi onlen (nama pabrik) | judi onlen, "o" seperti "obat" |
| judi online | judi onlain |
| Rp85 juta · Rp97 ribu | delapan puluh lima juta rupiah · sembilan puluh tujuh ribu |
| 7.850.000 · 650.000 | tujuh juta delapan ratus lima puluh ribu · enam ratus lima puluh ribu |
| 3.500.000 · 4.900.000 | tiga juta lima ratus ribu · empat juta sembilan ratus ribu |
| 119 ekstensi 8 | satu satu sembilan ekstensi delapan |
| OJK 157 | o je ka satu lima tujuh |
| IGD | i ge de |

- Wulan selalu menyebut "Mas Hendra", tidak pernah "Mas" saja. Hendra menyebut "Lan".
- Bila mesin suara membaca "online" jadi "onlen" di luar nama pabrik, tulis `onlain` di UCAP.
- Penanda emosi paling banyak dua kata. Jangan pakai `[cheerful]`, ia ikut terucap; pakai `[excited]`.
- Setelah VO jadi, cek lewat transkripsi: penanda emosi tidak boleh ikut terbaca.

## Catatan fakta
| Baris | Isi | Rujukan riset | Catatan |
|---|---|---|---|
| j1-2 | ±Rp85 juta tiap menit | A1, hitungan turunan | rata-rata Jan–Jun 2026, "disetor" |
| j6-6 | ±Rp97 ribu sekali setor | A1, hitungan turunan | rata-rata Jan–Jun 2026 |
| j6-6 (label saja) | 7 dari 10 pemain ≤ Rp5 juta | B1 (71,6%) | Jan–Mar 2025, muncul sesudah label pertama hilang |
| j4-5 | hampir menang | C3 | uji laboratorium, sampel kecil |
| j5-2 | kalah yang dirayakan | C4 | pemain pemula, mesin fisik |
| j6-1 | toko fiktif, nama orang lain | E1 | digambar umum, tanpa urutan cara |
| j6-5, j6-10 | uangnya sampai ke luar negeri | E5 | PPATK, 2024; tanpa menyebut negara atau jumlah |
| j8-7 | pabrik mengambil bagian | C2 | hitungan umum, bukan klaim situs tertentu |
| j8-8 (stempel) | 48 kali | 7.200.000 ÷ 150.000 | ilustrasi, hanya tulisan, tidak diucapkan |
| j7-o, j11-4, jk-s | OJK 157, 119 ekstensi 8, SAPA 129 | G | dicoba ditelepon sehari sebelum terbit |
| j11-8, j11-9 | keinginan bisa datang lagi, butuh berbulan-bulan | F4 | tiap orang berbeda |

## Aset tambahan
Semua aset kecil yang diminta draf 1 sudah dibuat (commit 51d1f8d, 5a47648): `jd_kartu_bantuan_2`, `jd_kas_terpal_450/900/4350/7850`, `jd_coret_…`, `jd_bingkai_contoh`, `jd_utang_0/3`, `jd_tabungan_kosong`, `jd_bus_wisata_0/1`.
Tidak ada aset baru lain yang diminta draf 2.
