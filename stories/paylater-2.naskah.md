# Paylater vs Menabung (versi baru)
*Naskah draf 1 (23 Des 2026) · narator: **Gemini Charon** (dipercepat 1,2×), cerita panjang + punchline pendek · long ±9,3 menit (12 bab) · 9 short (Bab 3–11, ±50–55 dtk) · riset: `paylater-2.riset.md` · skema: `paylater-2.plan.md` · versi baca: `paylater-2.narasi.md`*

## Instruksi Sistem / AI Parser (baca sebelum eksekusi)
1. **Heading bab** dan label sisi (`NABUNG`, `BAYAR NANTI`) hanya penanda. **JANGAN PERNAH** diucapkan atau dijadikan kartu judul (`chapterCards: false`).
2. **ID baris:** nomor = `p<bab>-<nomor>`, *(jembatan)* = `p<bab>-j`, *(short)* = `p<bab>-s`, *(short outro)* = `p<bab>-o`.
3. **LONG:** Bab 1–12, ambil *(jembatan)* dan baris bernomor. Buang *(short)* dan *(short outro)*.
4. **SHORT:** hanya Bab 3–11. Urutan *(short)* → baris bernomor → *(short outro)*. Buang *(jembatan)*.
5. **9:16:** `vSwap: true`. Aset: `STORY.paylater2 = true`, `hd: true`.

## Yang DIUCAPKAN dan yang hanya DI LAYAR
| Tanda | Arti | Diucapkan? |
|---|---|---|
| Baris bernomor, *(jembatan)*, *(short)*, *(short outro)* | Ucapan narator, apa adanya. Kutipan "…" dibaca narator sebagai bagian kalimat. | **YA, hanya ini** |
| `KOTAK Nama: …` | Kotak ucapan krem, maksimal ±8 kata | TIDAK |
| `TEKS: …`, `kartu`, `chip`, `label` | Kata kunci, angka, atau kartu data di layar | TIDAK |
| Sisanya di baris `LAYAR` | Gerak, pose, stiker, SFX | TIDAK |

- Kata dalam «…» adalah kata pemicu di dalam ucapan. `KOTAK` dan `TEKS` muncul **tepat saat** katanya diucapkan, jangan lebih dulu.
- Nama pose dalam `…` = pose di `renders/aset_paylater-2_tokoh.png`.
- Sisi NABUNG teal, sisi BAYAR NANTI koral. Label kecil *ilustrasi* di setiap angka uang cerita.
- **Ukuran Tombol adalah alur cerita:** imut (Bab 2–3) → sedang (4) → sebesar lemari (akhir 4–5) → memenuhi kamar (6–8) → sebesar lemari, kempis (akhir 9) → sedang (10–11) → imut (12). Ucapannya selalu sopan, tidak pernah mengancam.

**Tokoh (fiktif):** Andi, Reza (23), Arif (23), Tombol Bayar Nanti, Bendahara (celengan ayam Arif), Ibu Reza, Bu Kos, Montir, Petugas bank.

**Benang yang ditanam lalu dibayar:**
| Tanam | Bayar |
|---|---|
| Uang di tangan mereka sama banyak, siapa yang mengambil uang Reza? (Bab 1) | Struk enam puluh juta (11) |
| Kata "cuma" (Bab 3) | Total yang tidak dihitung siapa pun (3–4), lalu jadi nama celengan Reza (12) |
| HP lahir lagi di aplikasi sebelah (Bab 7) | Alasan HP itu baru lunas di tahun kelima (12) |
| Reza membelikan Arif tiket (Bab 4), mendorong motor Arif (8) | Arif menarik Reza dari lubang (7), menemaninya menghitung (11), mengundangnya paling dulu (12) |
| Andi menambal ban pakai tombol (layar Bab 8) | Contoh memakai tombol dengan aman (11) |
| Kata "telat" sebagai denda (Bab 6) | Jadi pesan sayang Ibu, "Jangan telat makan" (9) |
| Reza belajar kata "nanti" dari tombol (Bab 3–6) | Dipakai untuk menolak tombolnya (9) |
| Bendahara tidak berkedip (Bab 5) | Menemani petugas bank (10), punya adik bernama Cuma (12) |

---

## Bab 1 — Hook `[SHORT: SKIP BAB INI]`
*TAHUN 5, siang, depan rumah baru. Bingkai pertama harus selesai bercerita tanpa suara: kiri Arif mengangkat kunci besar, kanan Reza memeluk HP retak.*

1. Dua teman ini gajinya sama persis. Lima tahun kemudian, Arif pulang membawa kunci rumah.
   LAYAR: «Dua teman» depan rumah baru, sejak bingkai pertama: Arif TAHUN 5 `kunci` di kiri dengan chip KUNCI RUMAH, Reza TAHUN 5 `malu` di kanan memegang HP retak dengan chip MASIH DICICIL | «gajinya» TEKS: GAJI SAMA, tanda sama dengan di antara keduanya | «Lima tahun» label TAHUN 5 (`tick`) | «kunci» prop kunci rumah besar (`success`)
2. Reza pulang membawa ha pe yang layarnya sudah retak. Cicilannya? Belum lunas.
   LAYAR: «Reza» kamera geser ke Reza | «retak» prop HP retak memenuhi layar (`scratch`) | «Cicilannya» wajah besar Reza TAHUN 5 `panik` | «Belum» stempel BELUM LUNAS (`stamp`)
3. Padahal uang yang lewat di tangan mereka sama banyak. Andaikan waktu diputar balik, siapa yang mengambil uang Reza? Ayo kita lihat!
   LAYAR: «Padahal» dua tumpukan koin sama tinggi | «Andaikan» jam mundur TAHUN 5 → BULAN 1, `bigHook` PAYLATER VS MENABUNG | «siapa yang» dari balik pagar, Tombol imut mengintip lalu sembunyi (`pop`) | «Ayo» awan → peta, KOTAK Andi: Ayo kita lihat!

**Yang terlihat (hook):** (1) kunci rumah vs HP retak MASIH DICICIL, terbaca tanpa suara di detik pertama; (2) stempel BELUM LUNAS; (3) pertanyaan terbuka: uangnya sama, siapa yang mengambil uang Reza? Dijawab di Bab 11.

---

## Bab 2 — Sisa sejuta `[SHORT: SKIP BAB INI]`
*BULAN 1, tanggal gajian. Peta → dua kamar bersebelahan → peta malam. Nada: hangat, lucu.*

*(jembatan)* Lima tahun sebelumnya, di Gang Tanggal Tua, Reza dan Arif tinggal di kos yang sama dan gajian di hari yang sama.
   LAYAR: «Lima tahun» label BULAN 1, peta siang | «Gang» kamera menyusuri gang, TEKS: GANG TANGGAL TUA | «Reza» Reza `senang` di pintu kiri, label REZA, 23 | «Arif» Arif `senang` di pintu kanan, label ARIF, 23 | «gajian» dua amplop gaji jatuh bersamaan (`coin`)
1. Gajinya lima juta, kos dan makan habis empat juta, jadi tiap bulan mereka sama-sama punya sisa satu juta.
   LAYAR: «lima juta» TEKS: 5 JUTA (label kecil: ilustrasi) | «empat juta» koin terbang ke kos dan warung (`kaching`) | «sisa» dua amplop tipis, TEKS: SISA 1 JUTA di kedua sisi
2. Reza orangnya murah hati, tiap gajian satu gang ikut kenyang, jadi sisa sejutanya belum pernah sempat menginap.
   LAYAR: «murah hati» depan warung, Reza `senang` membagi makanan, warga berkumpul (`crowd`) | «kenyang» stiker makanan muncul di atas warga (`pop` ×3) | «menginap» kamar Reza BULAN 1, prop dompet kosong terbuka (`scratch`)
3. Arif kebalikannya, sisa uangnya masuk ke celengan ayam, dan ayam itu punya nama sekaligus jabatan. Bendahara.
   LAYAR: «Arif» sapuan ke kamar Arif BULAN 1 | «celengan» Arif `celengan`, koin masuk (`coin`) | «jabatan» zoom Bendahara `bangga` | «Bendahara» papan nama BENDAHARA (`stamp`)
4. Andi, yang sedang menjelajah ke gang itu, langsung dicatat Bu Kos. Nama, asal, dan kemampuan bayarnya.
   LAYAR: «Andi» peta, Andi melambai di gapura, label ANDI | «Bu Kos» Bu Kos `mencatat`, label BU KOS | «kemampuan» KOTAK Bu Kos: Tanggal tua kuat, Mas?
5. Lalu suatu malam, ada warga yang baru pindah ke ujung gang. Badannya kecil, warnanya merah, dan sopannya luar biasa.
   LAYAR: «malam» peta malam, lampu konter HP menyala | «kecil» zoom konter, siluet bulat kecil di jendela | «merah» cahaya koral berkedip (`notif`) | «sopannya» tangan kecil melambai dari balik kaca, wajahnya belum terlihat

---

## Bab 3 — Cuma
*BULAN 1, siang. Peta → konter HP. Nada: lucu, manis. Skor pojok NABUNG 0 : 1 BAYAR NANTI (HP BARU).*

*(short)* Yang paling mahal di konter ini bukan ha pe-nya, tapi satu kata yang ditulis paling besar di dindingnya. "Cuma."
   LAYAR: «Yang paling» konter HP, kamera di deretan HP, Reza `belakang` memandangi etalase, label REZA, 23 | «bukan ha pe» harga 4 JUTA lewat begitu saja | «satu kata» kamera naik ke papan yang tulisannya tertutup kepala Reza | «Cuma» Reza bergeser, papan CUMA 400 RIBUAN PER BULAN (`stamp`)
*(jembatan)* Warga baru itu tinggal di konter ha pe, dan besoknya Reza datang ke sana cuma untuk melihat-lihat. Katanya.
   LAYAR: «Warga baru» peta siang, kamera ke konter HP | «Reza» Reza `jalan` dari kos ke konter | «melihat-lihat» Reza `belakang` di depan etalase | «Katanya» wajah besar Reza `tergoda`
1. Di etalase ada ha pe impiannya, harganya empat juta, sedangkan isi dompet Reza tinggal selembar. Struk parkir.
   LAYAR: «impiannya» HP baru bersinar di etalase | «empat juta» TEKS: 4 JUTA (label ilustrasi) | «dompet» prop dompet kosong | «Struk parkir» selembar kertas kecil melayang keluar (`scratch`)
2. Lalu tombol kecil di sebelah kasir melambaikan tangannya, dan bertanya dengan sopan sekali. "Mau bayar nanti saja, Kak?"
   LAYAR: «tombol kecil» Tombol imut `ramah` naik ke meja etalase (`pop`), label BAYAR NANTI | «melambaikan» Tombol melambai, hati kecil | «Mau bayar» KOTAK Tombol: Bayar nanti saja, Kak? | «Kak» Tombol imut `merayu`
3. Dua belas kali cicilan, sebulannya cuma empat ratus ribu. Reza mendengar semuanya, kecuali bagian dua belas kalinya.
   LAYAR: «Dua belas» TEKS: 12x (kecil, abu-abu) | «empat ratus» TEKS: CUMA 400 RIBU (besar, menutupi 12x) | «mendengar» wajah besar Reza `tergoda` | «kecuali» 12x mengintip dari balik tulisan, lalu didorong Tombol keluar layar
4. Kalau dikalikan, jumlahnya empat juta delapan ratus ribu, tapi siapa yang sempat berhitung di depan ha pe baru.
   LAYAR: «dikalikan» 12 x 400.000 | «empat juta» TEKS: 4,8 JUTA, selisih +800 RIBU menyala | «siapa yang» Reza `hp` memotret dirinya sendiri, hitungannya jatuh ke bawah layar
5. Reza memencetnya sekali, dan tombol itu tersenyum. Kalau dilihat baik-baik, badannya bertambah besar sedikit.
   LAYAR: «memencetnya» Tombol imut `terpencet` (`pop`), HP baru berpindah ke tangan Reza | «tersenyum» Tombol `ramah` | «baik-baik» kamera mendekat pelan | «bertambah» Tombol membesar satu langkah, papan di belakangnya miring terdesak, skor pojok
*(short outro)* Barang apa yang kamu beli gara-gara kata "cuma"? Tulis saja di komentar, tombolnya tidak akan marah. Dia ramah.
   LAYAR: «Barang apa» stiker cuma, etalase kosong bertanda tanya | «Tulis» TEKS: CUMA APA? | «ramah» Tombol `ramah` melambai ke penonton

---

## Bab 4 — Harus mendongak
*BULAN 4 → BULAN 6. Peta → kamar Reza, barangnya bertambah satu per satu. Nada: pesta. Skor pojok 0 : 2 (KONSER BERDUA).*

*(short)* Penghuni kamar ini punya sepatu baru, tiket ve i pe, dan monitor besar. Yang tidak dia punya cuma uang.
   LAYAR: «Penghuni» kamar Reza BULAN 6 penuh barang, Reza `rebahan`, label REZA, 23 | «sepatu» sepatu disorot | «monitor» monitor menyala | «uang» dompet kosong terbuka (`scratch`)
*(jembatan)* Bulan keempat, tombol itu sudah ikut pulang ke kamar Reza, dan sekarang dia minta tempat duduk sendiri.
   LAYAR: «Bulan keempat» peta, label BULAN 4, Tombol sedang berjalan di belakang Reza | «kamar Reza» kamar Reza BULAN 1, Reza `hp` | «tempat duduk» Tombol sedang duduk di kasur, Reza bergeser ke pinggir
1. Waktu Reza melirik sepatu, tombol itu berbisik, "cuma dua ratus dua puluh ribu." Sepatunya memang ringan sekali.
   LAYAR: «melirik» prop sepatu di layar HP | «berbisik» Tombol sedang `merayu` | «cuma dua» KOTAK Tombol: Cuma 220 ribu, Kak. (label ilustrasi, x6 BULAN kecil) | «Sepatunya» Reza `senang` melompat, sepatu baru (`pop`)
2. Tiket konsernya dia beli dua, satu untuk Arif, sebab memakai uang nanti rasanya seperti ditraktir orang lain.
   LAYAR: «Tiket» prop tiket konser berlipat jadi dua (`pop`) | «Arif» Arif `senang` di pintu, menerima tiket | «uang nanti» Reza dan Arif `sorak` berdampingan, lampu konser berkedip | «ditraktir» Tombol sedang di belakang mereka memegang struk, tersenyum
3. Bulan keenam cicilannya ada di tiga aplikasi, semuanya kecil, semuanya cuma, sampai Reza iseng menjumlahkannya. Satu koma dua juta.
   LAYAR: «Bulan keenam» label BULAN 6, kamar penuh kardus BARU | «tiga aplikasi» ikon CUMA CUMI, NANTI DEH, SIKAT YUK muncul (`tick` ×3) | «menjumlahkannya» empat angka turun jadi satu: 400 + 220 + 280 + 300 | «Satu koma» TEKS: 1,2 JUTA SEBULAN (`stamp`), wajah besar Reza `panik`
4. Itu masih di bawah tiga puluh persen gajinya, batas yang sering disebut aman. Masalahnya, sisa gaji Reza cuma satu juta.
   LAYAR: «tiga puluh» batang GAJI 5 JUTA, bagian cicilan 24%, garis patokan 30% (`success`) | «Masalahnya» batang gaji terpotong KOS + MAKAN 4 JUTA (`gunting`) | «sisa gaji» kotak SISA 1 JUTA, balok 1,2 JUTA didorong masuk dan tidak muat (`buzz`)
5. Reza menoleh ke tombol itu untuk protes, tapi harus mendongak dulu. Sekarang tingginya sudah sebesar lemari.
   LAYAR: «menoleh» Reza `samping`, KOTAK Reza: Eh, ini… | «mendongak» kamera naik pelan melewati badan merah | «lemari» Tombol sebesar lemari `ramah` memenuhi bingkai, rak baju terdesak ke dinding, skor pojok
*(short outro)* Berani menjumlahkan semua cicilanmu hari ini? Bandingkan dengan sisa gajimu, ya, bukan dengan gajinya.
   LAYAR: «Berani» kalkulasi kosong berkedip | «sisa gajimu» TEKS: CICILAN vs SISA GAJI | «bukan» GAJI dicoret (`scratch`)

---

## Bab 5 — Ayam tidak berkedip
*BULAN 8, jam dua pagi. Peta malam → kamar Arif, satu-satunya cahaya dari HP. Nada: seperti film menegangkan, tapi lucu. Skor pojok 0 : 3 (FOTO KONSER BENING).*

*(short)* Jam dua pagi, laki-laki paling hemat di gang ini hampir memencet tombol merah. Yang mencegahnya seekor ayam.
   LAYAR: «Jam dua» kamar Arif malam, label 02.00, Arif `telentang`, wajahnya diterangi HP, label ARIF, 23 | «memencet» layar HP: Tombol imut `merayu` | «mencegahnya» sepasang mata putih menyala di kegelapan | «seekor ayam» Bendahara `curiga` terlihat utuh (`notif`)
*(jembatan)* Di balik dinding yang sama, Arif tidak bisa tidur, sebab Reza baru mengirim foto konser mereka, dan fotonya bening sekali.
   LAYAR: «Di balik» peta malam, kamera melewati dinding kos dari jendela koral ke jendela teal, label BULAN 8 | «Arif» kamar Arif malam, Arif `telentang` | «foto» foto konser muncul di layar HP (`notif`) | «bening» wajah besar Arif `iri`, stiker iri
1. Ha pe Arif sendiri sudah tua, dan di foto konser yang dia ambil malam itu, penyanyinya mirip jemuran.
   LAYAR: «sudah tua» Arif `HP lama` | «foto konser» foto di layar HP lama, buram | «jemuran» foto membesar: jemuran di kamar Arif dengan lampu panggung (`scratch`)
2. Menurut o je ka, paylater di bank saja sudah tiga puluh lima koma lima juta rekening. Arif merasa cuma dia yang belum diajak.
   LAYAR: «o je ka» kartu 35,5 JUTA REKENING PAYLATER BANK (label kecil: OJK, Okt 2026, via Bisnis.com · rekening, bukan orang) | «rekening» jendela-jendela di peta menyala koral satu per satu | «cuma dia» satu jendela teal gelap sendirian
3. Jarinya sudah di atas tombol, lalu dia merasa ada yang menonton. Dari atas meja, Bendahara si celengan ayam tidak berkedip.
   LAYAR: «Jarinya» wajah besar Arif `tergoda`, Tombol imut `merayu` di layar HP | «menonton» musik berhenti, Arif membeku | «Bendahara» zoom Bendahara `curiga` | «tidak berkedip» tiga detik hening bergantian: mata ayam, mata Arif, mata ayam
4. Arif tidur dan bermimpi ayam itu pecah, jadi paginya dia membeli ha pe bekas, dua juta, tunai. Bendahara tetap tersinggung.
   LAYAR: «bermimpi» layar bergelombang, Bendahara `pecah` (`gunting`) | «paginya» Arif `panik` terbangun, Bendahara utuh, kamar pagi | «dua juta» koin keluar dari Bendahara, TEKS: TUNAI 2 JUTA, label TABUNGAN 6 JUTA (ilustrasi) | «tersinggung» Bendahara membelakangi Arif
5. Baterainya habis tiap magrib, fotonya tetap kalah, dan Arif tetap iri. Tapi ha pe itu tidak pernah menagih siapa-siapa.
   LAYAR: «magrib» jendela jingga, layar HP bekas mati (`buzz`) | «tetap iri» wajah besar Arif `iri`, dari dinding sebelah terdengar musik Reza | «tidak pernah» HP bekas tidur di meja di samping Bendahara, TEKS: LUNAS, skor pojok
*(short outro)* Siapa yang biasanya mencegah kamu waktu jarimu sudah di atas tombol beli? Arif punya ayam. Kamu punya siapa?
   LAYAR: «Siapa» Bendahara menoleh pelan ke penonton | «ayam» Bendahara `bangga` | «Kamu» wajah besar Bendahara `curiga` mendekat sampai penuh

---

## Bab 6 — Limit Kakak kami naikkan
*BULAN 12. Warung di peta siang → kamar Reza malam. Nada: kacau, puncak lucu. Skor pojok 1 : 3 (TIDUR NYENYAK).*

*(short)* Ada yang menyapa Reza setiap pagi, tidak pernah lupa, dan tidak pernah libur. Namanya tagihan.
   LAYAR: «Ada yang» kamar Reza pagi, Reza bangun `senang`, label REZA, 23 | «setiap pagi» KOTAK dari luar layar: Selamat pagi, Kak! | «tidak pernah libur» hari berganti tiga kali, sapaan sama (`tick` ×3) | «tagihan» prop HP ditagih bergetar memenuhi layar (`buzz`)
*(jembatan)* Akhir tahun pertama, ha pe Reza tidak pernah sepi lagi, sampai di warung pun Reza pura-pura tidak mengenalnya.
   LAYAR: «Akhir» peta siang, label BULAN 12 | «tidak pernah sepi» HP ditagih bergetar di meja warung (`notif` berantai) | «pura-pura» Reza bergeser menjauhi HP, bersiul, warga menoleh, KOTAK Reza: Bukan punya saya.
1. Tiap bulan bayarannya kurang dua ratus ribu, yang kurang jadi telat, yang telat jadi denda. Tombol itu tetap sopan, cuma tidak muat lagi di kamar.
   LAYAR: «kurang dua» kamar Reza malam, 1,2 JUTA masuk ke kotak 1 JUTA, sisanya jatuh (label ilustrasi) | «denda» lembar tagihan bertumpuk (`stamp`) | «tetap sopan» KOTAK Tombol: Selamat malam, Kak. | «tidak muat» Tombol membesar sampai memenuhi kamar, monitor dan kardus terdesak
2. Reza membalik ha pe-nya supaya diam, tapi ha pe itu bergetar terus sampai berjalan sendiri ke tepi kasur. Dia juga ingin kabur.
   LAYAR: «membalik» HP ditelungkupkan, hening | «bergetar» HP bergeser sedikit demi sedikit (`buzz`) | «tepi kasur» HP jatuh, retakan pertama di layarnya (`scratch`) | «kabur» wajah besar Reza `panik`
3. Waktu pintu diketuk, Reza sembunyi di balik selimut, karena mengira itu tagihan. Ternyata Bu Kos. Tagihan juga.
   LAYAR: «diketuk» pintu bergetar (`stamp` ×3) | «selimut» gundukan selimut di kasur, dua kaki bersepatu hijau terlihat | «Bu Kos» Bu Kos `menagih` di pintu | «Tagihan juga» KOTAK Bu Kos: Tanggal lima, Mas Reza.
4. Anehnya, setiap Reza sudah hampir selesai mencicil satu barang, tombol itu datang membawa kabar gembira. "Limit Kakak kami naikkan."
   LAYAR: «hampir selesai» batang cicilan 9 DARI 10 | «kabar gembira» Tombol besar `merayu`, konfeti hati | «Limit» TEKS: LIMIT NAIK (`success`) | «naikkan» wajah besar Reza berubah `panik` → `tergoda`, kardus BARU mendarat (`pop`)
5. Malam itu Reza tidur di lantai, di kamar yang sewanya dia bayar sendiri. Kasurnya sudah ada yang pakai.
   LAYAR: «lantai» Reza meringkuk di lantai, lampu redup | «bayar sendiri» sapuan sebentar ke kamar Arif: Arif `telentang` pulas, Bendahara berjaga | «Kasurnya» kembali: Tombol memenuhi kasur, tidur berselimut merah muda, skor pojok
*(short outro)* Kalau ha pe-mu bergetar sekarang, tebakan pertamamu pacar, ibu, atau tagihan? Jujur saja, Bu Kos tidak menonton.
   LAYAR: «bergetar» prop HP bergetar menghadap penonton | «pacar» tiga chip PACAR, IBU, TAGIHAN | «Bu Kos» Bu Kos mengintip dari pintu, `mencatat`

---

## Bab 7 — Pinjam tanah
*TAHUN 2, siang. Peta → tanah kosong di ujung gang. Nada: komedi fisik. Skor pojok 2 : 3 (TIDAK PUNYA LUBANG).*

*(short)* Reza baru saja melunasi utangnya, jadi seharusnya ini hari paling bahagia. Sayangnya, dia melunasinya pakai utang.
   LAYAR: «Reza» tanah kosong, Reza `sorak` di atas gundukan LUNAS?, label REZA | «paling bahagia» stiker lunas, konfeti | «Sayangnya» musik berhenti (`scratch`) | «pakai utang» kamera mundur: lubang kedua yang lebih besar menganga di sebelahnya, papan TAGIHAN BARU
*(jembatan)* Masuk tahun kedua, Reza keluar dari kos membawa sekop, dan satu ide yang menurutnya cerdas sekali.
   LAYAR: «tahun kedua» peta, label TAHUN 2 | «sekop» Reza `jalan` membawa sekop melewati warung, warga menoleh | «ide» TEKS: IDE!, Bu Kos `mencatat`
1. Lubang cicilannya mau dia tutup, tapi tanahnya tidak ada, jadi dia menggali di sebelahnya. Tanahnya pinjam online.
   LAYAR: «Lubang» lubang dengan papan TAGIHAN | «tanahnya tidak» Reza menengok kiri kanan, dompet kosong | «menggali» Reza `menancap` → `mengangkat` (`stamp`) | «pinjam online» label PINJAMAN ONLINE di gundukan tanah
2. Lubang pertama langsung rata, Reza bersorak, lalu mundur selangkah untuk mengagumi hasilnya. Masuk ke lubang kedua.
   LAYAR: «rata» Reza `melempar`, lubang pertama tertutup, papan LUNAS? | «bersorak» Reza `senang`, stiker lunas | «mundur» satu langkah, hening | «Masuk» Reza hilang dari bingkai (gedebuk, `stamp`), papan TAGIHAN BARU bergoyang
3. Yang resmi pun boleh menarik biaya sampai nol koma tiga persen sehari. Pinjam tiga juta selama tiga bulan, tambahannya bisa delapan ratus ribu.
   LAYAR: «nol koma» kartu PINJAMAN ONLINE RESMI, PALING TINGGI 0,3% PER HARI (label kecil: OJK, konsumtif sampai 6 bulan, sejak 1 Jan 2025) | «tiga bulan» 90 HARI berputar (`tick`) | «delapan ratus» TEKS: +810 RIBU (label kecil: contoh hitungan biaya tertinggi, belum denda)
4. Yang paling ajaib nasib cicilan ha pe itu, tiap kali lunas di satu aplikasi, dia lahir lagi di aplikasi sebelah.
   LAYAR: «ajaib» ikon HP di aplikasi CUMA CUMI, stempel LUNAS | «lahir lagi» ikon HP muncul di NANTI DEH dengan bunyi `pop` | «sebelah» pindah lagi ke SIKAT YUK, stempel LUNAS terus tertinggal
5. Arif datang, menarik Reza keluar dari lubang, lalu memberi satu-satunya bantuan yang terpikir olehnya. "Mau pinjam ayam?"
   LAYAR: «Arif» Arif `jalan` di tepi lubang | «menarik» tangan Arif menarik, Reza muncul berlumur tanah `malu` | «terpikir» Arif `celengan` | «Mau pinjam» KOTAK Arif: Mau pinjam ayam?, Bendahara `kaget`, skor pojok
*(short outro)* Menurutmu, kapan sebaiknya Reza berhenti menggali? Tulis jawabannya, dia membaca komentar dari bawah sana.
   LAYAR: «Menurutmu» lubang dari atas | «berhenti» sekop tergeletak, TEKS: KAPAN? | «bawah sana» cahaya HP menyala di dasar lubang

---

## Bab 8 — Maaf, Kak
*TAHUN 3, siang. Peta → bengkel → peta sore. Nada: lucu, lalu berhenti mendadak. Skor pojok 3 : 3 (BERES SORE ITU JUGA).*

*(short)* Dua motor mogok di hari yang sama dengan biaya yang sama. Sorenya, cuma satu yang bisa dibawa pulang.
   LAYAR: «Dua motor» bengkel, motor koral dan motor teal berasap berdampingan | «biaya yang sama» dua nota kembar 3 JUTA (label ilustrasi) | «Sorenya» cahaya jadi jingga | «cuma satu» motor teal keluar bengkel, motor koral ditutup terpal bayangan
*(jembatan)* Tahun ketiga, nasib akhirnya bersikap adil di Gang Tanggal Tua, motor Reza dan motor Arif mogok bersamaan.
   LAYAR: «Tahun ketiga» peta, label TAHUN 3 | «adil» dua motor berjalan berdampingan | «bersamaan» dua kepulan asap (`buzz` ×2), keduanya `panik`
1. Reza mendorong motornya, lalu balik lagi mendorong motor Arif, sebab biarpun dompetnya kosong, tenaganya selalu bisa dipinjam.
   LAYAR: «mendorong motornya» Reza mendorong motor koral ke bengkel di peta | «balik lagi» Reza berlari kembali, mendorong motor teal, Arif duduk di atasnya `malu` | «dipinjam» Reza `lega` berkeringat, TEKS: BUNGA 0%
2. Montir membuka mesinnya, melihat lama sekali, lalu menggeleng pelan seperti dokter di sinetron. "Tiga juta. Masing-masing."
   LAYAR: «Montir» bengkel, label MONTIR, `kunci pas` | «lama sekali» musik sinetron pelan, zoom bertahap tiga kali (`stamp`) | «menggeleng» Montir `geleng` | «Tiga juta» KOTAK Montir: Tiga juta. Masing-masing. | «Masing-masing» Reza dan Arif `panik` bersamaan
3. Arif pucat, pulang sebentar, lalu kembali membawa uang dari celengan ayamnya. Sorenya motor itu sudah bernyanyi lagi.
   LAYAR: «pulang» Bendahara di kamar Arif, ekspresi `bangga`, uang keluar (`coin`) | «kembali» label TABUNGAN 34 → 31 JUTA (ilustrasi) | «Sorenya» motor teal utuh, montir `senang` (`success`), di latar Andi memegang ban dan struk kecil, Tombol imut `ramah` di sampingnya
4. Reza membuka aplikasinya satu per satu, dan tombol yang biasanya bilang "bisa, Kak" hari ini belajar kata baru. "Maaf, Kak."
   LAYAR: «satu per satu» tiga ikon dibuka, tiga kali tanda silang (`buzz` ×3) | «biasanya» kilas Tombol imut `ramah` di konter | «kata baru» Tombol raksasa di belakang bengkel menoleh ke arah lain | «Maaf» KOTAK Tombol: Maaf, Kak., stempel DITOLAK
5. Pas uangnya sudah tidak ada, tombolnya ikut tidak ada, dan di daftar kontak Reza cuma tersisa satu nama. Ibu.
   LAYAR: «tidak ada» bengkel sepi, tempat Tombol tadi kosong, Reza duduk di kursi `malu` | «daftar kontak» layar HP retak bergulir pelan | «Ibu» satu nama di layar: IBU, musik berhenti, skor pojok
*(short outro)* Kalau besok kamu butuh tiga juta mendadak, siapa yang kamu cari lebih dulu, tabunganmu, tombol itu, atau ibumu?
   LAYAR: «tiga juta» nota 3 JUTA menghadap penonton | «siapa» tiga chip TABUNGAN, TOMBOL, IBU | «ibumu» chip IBU menyala lembut

---

## Bab 9 — Amplop Ibu
*TAHUN 3, sore yang sama → malam. Teras rumah Ibu → kamar Reza. Momen haru: tanpa stiker, tanpa skor, musik lembut. Tombol baru muncul di baris terakhir.*

*(short)* Dari semua utang Reza, yang ini bunganya nol dan tidak ada jatuh temponya. Justru ini yang paling berat.
   LAYAR: «semua utang» tumpukan tagihan di lantai, Reza `duduk di lantai`, label REZA | «nol» TEKS: BUNGA 0%, TANPA JATUH TEMPO | «Justru» tumpukan memudar, tersisa satu amplop putih | «berat» tangan Reza memegang amplop
*(jembatan)* Rumah Ibu letaknya di ujung peta, dan sepanjang jalan Reza menyiapkan tujuh alasan. Semuanya bagus.
   LAYAR: «Rumah Ibu» peta sore, Reza berjalan kaki ke pinggir peta | «tujuh alasan» TEKS: ALASAN 1 … 7 melayang di atas kepalanya (`tick`) | «Semuanya» Reza merapikan jaketnya di depan teras
1. Begitu pintu dibuka, Ibu melihat sepatunya, melihat matanya, dan ketujuh alasan itu hilang. "Kamu sudah makan?"
   LAYAR: «pintu» teras rumah Ibu, Ibu `diam`, label IBU | «sepatunya» sepatu hijau yang sudah kusam | «matanya» wajah besar Reza `malu` | «hilang» teks ALASAN memudar satu per satu | «Kamu sudah» KOTAK Ibu: Kamu sudah makan?
2. Selesai makan, Ibu masuk sebentar, lalu keluar membawa amplop berisi tiga juta, tabungannya untuk memperbaiki atap.
   LAYAR: «makan» Reza dan Ibu duduk di teras, piring kosong, langit jingga | «masuk» kursi Ibu kosong sesaat | «amplop» Ibu `memberi` | «atap» kamera naik ke genteng yang bergeser (`tetes`)
3. Ibu tidak bertanya uangnya untuk apa, dan pesannya waktu Reza pamit cuma satu. "Jangan telat makan, ya."
   LAYAR: «tidak bertanya» wajah besar Ibu tersenyum | «pamit» Reza berdiri di halaman, malam turun, lampu teras menyala | «Jangan telat» KOTAK Ibu: Jangan telat makan, ya.
4. Tahun ini Reza sudah mendengar kata telat ratusan kali, tapi baru yang satu itu membuatnya menangis di jalan pulang.
   LAYAR: «ratusan kali» HP ditagih berkilas-kilas, tanpa bunyi | «yang satu itu» amplop di tangan Reza | «menangis» peta malam, Reza kecil berjalan sendirian di bawah lampu jalan, `malu` dari belakang (jangan pakai `nangis lucu`)
5. Sampai di kamar, tombol itu sudah menunggu dengan ramah. "Kak, ada promo." Dan Reza menjawab dengan kata yang dia pelajari dari tombol itu. "Nanti."
   LAYAR: «tombol itu» kamar Reza malam, Tombol sebesar lemari `ramah` | «ada promo» KOTAK Tombol: Kak, ada promo! | «Reza menjawab» wajah besar Reza, tenang untuk pertama kalinya | «Nanti» KOTAK Reza: Nanti., Tombol `kempis` pelan, HP ditutup
*(short outro)* Kapan terakhir kali kamu menelepon orang rumah tanpa ada perlunya? Hari ini boleh jadi yang pertama.
   LAYAR: «Kapan» Ibu `telepon` di teras malam | «tanpa ada» TEKS: TANPA ADA PERLU | «Hari ini» Reza `hp` tersenyum di bawah lampu jalan

---

## Bab 10 — Ditabung di mana
*TAHUN 5, siang. Peta → bank. Nada: tegang yang lucu, akhirnya ramah. Skor pojok 4 : 3 (CATATAN BERSIH).*

*(short)* Dua sahabat ini mengajukan kredit rumah di meja yang sama, dengan gaji yang sama. Jawabannya dua.
   LAYAR: «Dua sahabat» bank, Reza dan Arif TAHUN 5 `belakang` di depan meja, label REZA dan ARIF, 28 | «meja yang sama» Petugas `berkas` | «gaji yang sama» TEKS: GAJI SAMA | «Jawabannya» stempel terangkat tinggi, layar berhenti
*(jembatan)* Sejak malam itu Reza berhenti memencet, barang-barangnya dia jual untuk mengembalikan uang Ibu, dan sisa cicilannya dia bayar pelan-pelan.
   LAYAR: «berhenti memencet» peta, jam berputar TAHUN 3 → TAHUN 5, Tombol mengecil dari lemari ke sedang | «barang-barangnya» kamar Reza: monitor, kardus, gantungan hilang satu per satu (`coin`) | «uang Ibu» amplop kembali ke teras Ibu | «pelan-pelan» TEKS: SISA CICILAN 15 JUTA → turun (label ilustrasi)
1. Tahun kelima, Arif mengajak Reza ke bank, dan di kursi tunggu keduanya duduk setegak murid yang dipanggil kepala sekolah.
   LAYAR: «ke bank» peta, dua sahabat masuk bank, label TAHUN 5 | «kursi tunggu» keduanya `di kursi`, papan ANTREAN A-07 | «setegak» kamera mendekat, dua wajah `panik`, jam berdetak (`tick`)
2. Giliran Arif, petugas melihat lima puluh lima juta dan catatan yang bersih, lalu bertanya awalnya ditabung di mana. "Di ayam, Bu."
   LAYAR: «lima puluh» TEKS: TABUNGAN 55 JUTA (label ilustrasi) | «bersih» berkas Arif, semua centang hijau (`success`) | «di mana» KOTAK Petugas: Awalnya ditabung di mana? | «Di ayam» KOTAK Arif: Di ayam, Bu., Petugas berhenti mengetik, lalu stempel DISETUJUI (`stamp`)
3. Giliran Reza, yang muncul di layar petugas bukan wajahnya, melainkan semua tanggal yang pernah dia lewatkan.
   LAYAR: «Giliran Reza» wajah besar Reza TAHUN 5 `panik` | «layar petugas» kalender memenuhi layar | «semua tanggal» lingkaran merah muncul berantai (`tick` cepat)
4. Catatan kredit memang bukan satu-satunya penilaian bank, tapi cicilan Reza masih berjalan dan tabungannya kosong. Stempelnya turun.
   LAYAR: «Catatan kredit» kartu RIWAYAT KREDIT (SLIK OJK) = SALAH SATU PERTIMBANGAN (label kecil: OJK, Juli 2026 · kredit di bawah Rp1 juta tidak ditampilkan) | «masih berjalan» chip CICILAN: MASIH | «kosong» chip TABUNGAN: 0 | «Stempelnya» stempel DITOLAK (`stamp`), hening
5. Petugas itu bilang catatan bisa membaik kalau bayarnya rapi, lalu mengembalikan berkasnya dengan dua tangan. "Ini bukan tidak, Mas. Ini belum."
   LAYAR: «membaik» Petugas `senang`, lingkaran merah terakhir di kalender diikuti kotak-kotak hijau | «dua tangan» Petugas `berkas` maju ke depan | «Ini bukan» KOTAK Petugas: Ini bukan tidak, Mas. | «belum» KOTAK Petugas: Ini belum., Arif berdiri merapat ke Reza, skor pojok
*(short outro)* Riwayat kreditmu sendiri bisa kamu lihat gratis lewat layanan o je ka. Sudah pernah mengintip, atau belum berani?
   LAYAR: «Riwayat» kalender kosong menghadap penonton | «gratis» TEKS: iDebKu OJK, GRATIS (kartu polos tanpa logo) | «belum berani» wajah besar Reza TAHUN 5 mengintip dari sela tangan `malu`

---

## Bab 11 — Struk lima tahun
*TAHUN 5, malam yang sama. Kamar Reza yang kosong. Nada: tenang, seperti detektif membuka kasus. Skor pojok 4 : 4 (BAN ANDI LUNAS TEPAT WAKTU).*

*(short)* Orang ini pernah memegang enam puluh juta, dan dia baru tahu malam ini. Masalahnya, uangnya sudah habis.
   LAYAR: «Orang ini» kamar Reza TAHUN 5 kosong, Reza `duduk di lantai`, label REZA, 28 | «enam puluh» TEKS: 60 JUTA (label ilustrasi) | «baru tahu» wajah besar Reza TAHUN 5 `panik` | «sudah habis» angka jatuh dan pecah jadi struk (`scratch`)
*(jembatan)* Malamnya Arif ikut duduk di lantai kamar Reza, dan mereka memecahkan satu misteri. Ke mana perginya uang Reza?
   LAYAR: «Malamnya» peta malam, dua jendela kos | «lantai» kamar Reza TAHUN 5, bekas poster di dinding, keduanya `duduk di lantai` | «misteri» lampu meja menyorot tumpukan kertas | «Ke mana» TEKS: SIAPA PELAKUNYA?
1. Arif menyisihkan sejuta sebulan selama lima tahun, jadi enam puluh juta. Reza menghitung uang yang dia bayarkan. Enam puluh juta juga.
   LAYAR: «Arif» sisi teal: koin sejuta bertumpuk, 60 BULAN (`coin` cepat), TEKS: 60 JUTA | «Reza menghitung» sisi koral: tumpukan struk berjalan | «juga» TEKS: 60 JUTA, dua angka sejajar (`stamp`), keduanya `panik`
2. Struknya menggelinding sampai ke pintu, dan sekitar tiga puluh sembilan juta memang jadi barang, jajan, dan malam konser yang indah.
   LAYAR: «menggelinding» prop struk panjang melewati lantai kosong | «tiga puluh» TEKS: BARANG + JAJAN ±39 JUTA (label ilustrasi) | «barang» bayangan sepatu, monitor, HP muncul di tempat lamanya lalu memudar | «konser» Reza dan Arif tersenyum, kilas lampu konser
3. Sisanya, dua puluh satu juta, tidak pernah berwujud, karena itu bunga, biaya, dan denda. Itulah harga untuk tidak menunggu.
   LAYAR: «Sisanya» sorotan pindah ke lantai kosong di tengah kamar | «dua puluh» TEKS: ±21 JUTA | «bunga» tiga baris struk menyala: BUNGA, BIAYA, DENDA | «harga untuk» Tombol sedang di sudut menunduk, menyembunyikan struknya di belakang badan
4. Lalu Andi mengeluarkan struk paling pendek, sebab dia pernah memencet tombol itu juga, sekali, waktu bannya pecah. Lunas pas gajian.
   LAYAR: «Andi» Andi di pintu, membuka struk sebesar kuku | «sekali» kilas bengkel TAHUN 3: Andi, ban, Tombol imut | «bannya» TEKS: BAN 200 RIBU, 1x BAYAR (label ilustrasi) | «Lunas» stiker lunas, Tombol imut `kempis` kecewa
5. Jadi tombolnya tidak jahat. Yang mahal itu memakai uang yang belum kita punya, untuk hal yang belum kita butuhkan.
   LAYAR: «tidak jahat» Tombol sedang mengangkat wajah, `ramah` | «Yang mahal» kartu kutipan (`quote`): UANG YANG BELUM DIPUNYA, UNTUK HAL YANG BELUM DIBUTUHKAN | «belum kita butuhkan» Reza dan Arif menatap HP retak di lantai, skor pojok
*(short outro)* Kalau lima tahun terakhirmu dicetak jadi satu struk, baris mana yang paling bikin kamu senyum malu? Reza sudah duluan.
   LAYAR: «dicetak» struk kosong keluar dari atas layar | «baris mana» satu baris berkedip | «Reza» Reza `malu` melambai

---

## Bab 12 — Bayar nanti, dua puluh tahun `[SHORT: SKIP BAB INI]`
*TAHUN 5, sebulan kemudian. Peta → rumah baru → konter → warung → rumah baru malam. Nada: lucu lagi. Skor 4 : 4 → 5 : 4 → 5 : 5 → 6 : 5.*

*(jembatan)* Sebulan kemudian kunci itu akhirnya datang, dan orang pertama yang Arif undang ke rumah barunya tentu saja Reza.
   LAYAR: «Sebulan» peta siang, gapura PERUMAHAN | «kunci» Arif TAHUN 5 `kunci` di depan rumah, papan TERJUAL, skor 5 : 4 (KUNCI RUMAH) | «Reza» Reza TAHUN 5 berjalan masuk, bingkai sama persis dengan hook
1. Reza menumpang wifi, lalu membayar cicilan terakhir ha pe-nya di depan pagar. Lunas. Semenit kemudian ha pe-nya mati.
   LAYAR: «wifi» KOTAK Reza: Numpang wifi, ya! | «terakhir» HP retak, TEKS: CICILAN TERAKHIR 400 RIBU (label ilustrasi) | «Lunas» stiker lunas, konfeti (`success`) | «Semenit» jam maju satu menit (`tick`) | «mati» prop HP mati (`buzz`)
2. Mereka berdua diam sebentar, menghormati ha pe yang baru jadi milik Reza sepenuhnya selama enam puluh detik.
   LAYAR: «diam» keduanya menunduk, `jangkrik` | «menghormati» HP mati diletakkan di samping pot bunga | «enam puluh» TEKS: MILIK SENDIRI: 60 DETIK
3. Skornya lima banding empat untuk menabung, dan Arif hampir bersorak, sampai dia ingat rumah ini juga dicicil. Dua puluh tahun.
   LAYAR: «Skornya» papan skor besar NABUNG 5 : 4 BAYAR NANTI | «bersorak» Arif `senang` membeku di udara | «dicicil» kartu ±977 RIBU SEBULAN (label ilustrasi) | «Dua puluh» skor berubah 5 : 5 (`stamp`), Tombol imut melambai dari balik pagar
4. Ternyata Arif juga bayar nanti. Bedanya, rumah itu dia butuhkan, cicilannya muat, dan kalau gentengnya bocor, Bendahara masih berisi.
   LAYAR: «Arif juga» wajah besar Arif TAHUN 5 `lega` | «dia butuhkan» chip BUTUH | «muat» kotak SISA 1 JUTA dari Bab 4, balok 977 RIBU masuk pas (`success`) | «Bendahara» Bendahara `bangga` di jendela, label SISA TABUNGAN 8 JUTA
5. Pulangnya Reza lewat konter ha pe, tombol kecil itu melambai lagi, dan jari Reza maju pelan-pelan.
   LAYAR: «konter» konter HP, HP baru bersinar persis seperti BULAN 1 | «melambai» Tombol imut `merayu`, KOTAK Tombol: Kangen, Kak? | «maju» wajah besar Reza TAHUN 5, musik menegang | «pelan-pelan» layar berhenti
6. Lalu dia belok ke warung sebelah dan keluar membawa celengan ayam, dibayar tunai. Isi pertamanya lima puluh ribu, dan skornya jadi enam lima.
   LAYAR: «belok» peta, Reza berbelok ke warung, Tombol imut `kempis` | «celengan» Reza `senang`, celengan ayam `kosong` di sampingnya | «lima puluh» koin masuk (`coin`) | «enam lima» skor akhir NABUNG 6 : 5 BAYAR NANTI, TEKS: POIN PENENTU: REZA (`success`)
7. Kalau kamu, lima tahun terakhir ini lebih mirip Arif, atau lebih mirip Reza? Jujur di komentar, dua-duanya boleh.
   LAYAR: «Kalau kamu» Arif dan Reza TAHUN 5 berdampingan menghadap penonton | «Arif» chip ARIF | «Reza» chip REZA | «dua-duanya» Andi di tengah, `senang`
8. Oh iya, ayam baru itu juga sudah punya nama, diambil dari kata yang paling mahal seumur hidup Reza. "Cuma."
   LAYAR: «ayam baru» teras rumah baru malam, celengan baru di samping Bendahara | «punya nama» Reza menulis papan nama, tertutup badannya | «paling mahal» kilas papan konter CUMA 400 | «Cuma» papan nama CUMA terbuka (`stamp`), Bendahara `curiga` melirik adiknya, layar selesai

---

## Catatan ucapan (Gemini Charon, tanpa `--style`, dipercepat 1,2×)
- **Pola:** cerita = kalimat panjang mengalir; punchline dan ucapan tokoh = kalimat pendek berdiri sendiri. Bab 9 sengaja paling lembut.
- Kirim ke TTS hanya teks ucapan, tanpa nomor, penanda, dan baris LAYAR. Tanda kutip, titik, dan tanda tanya **dipertahankan**. Jangan memakai titik-titik (…).
- Sudah ditulis seperti diucapkan: "ha pe" = HP, "o je ka" = OJK, "ve i pe" = VIP, "nol koma tiga persen" = 0,3%, "satu koma dua juta" = Rp1,2 juta, "tiga puluh lima koma lima juta" = 35,5 juta. Di layar tetap HP, OJK, VIP, dan angka.
- "Paylater" dibaca "pei-leter". Bila Charon salah, tulis "peyleter" untuk TTS saja. Muncul di Bab 5.
- "Nanti." (Bab 9 baris 5) dan "Cuma." (Bab 12 baris 8) harus terdengar terpisah dan tenang. Bila menempel, buat ulang baris itu saja.
- "Jangan telat makan, ya." dibaca biasa, jangan didramatisir.

## Catatan fakta (rinci di `paylater-2.riset.md`)
- Bab 4 baris 4 → **F4** (patokan cicilan 30%).
- Bab 5 baris 2 → **F1** (35,5 juta rekening paylater bank, Okt 2026).
- Bab 7 baris 3 → **F3** (batas 0,3% per hari, pinjaman online resmi, konsumtif sampai 6 bulan) + hitungan **H5**.
- Bab 10 baris 4 → **F5** (riwayat kredit salah satu pertimbangan; di bawah Rp1 juta tidak tampil).
- Bab 10 penutup short → **F6** (iDebKu gratis).
- Semua angka uang lain = ilustrasi, hitungannya di bagian **H1–H6**.

## Aset dan suara
- Latar, tokoh, prop, dan stiker diambil dari kedua lembar aset. **Tidak ada tokoh atau latar baru yang wajib.**
- **Disusun dari aset lama:** foto konser dan jemuran (Bab 5) dari latar kamar + lampu warna; gundukan selimut + dua sepatu (Bab 6); motor didorong = tokoh `jalan` + prop motor (Bab 8); Andi dan ban = sprite `andi` + ban dari latar bengkel (Bab 8, 11); kalender tanggal lewat = prop kalender TANGGAL TUA berlipat (Bab 10); celengan Reza = `pl_celengan` diletakkan di sampingnya, karena pose menggendong hanya ada untuk Arif (Bab 12).
- **Prop kecil baru (teks saja):** papan nama BENDAHARA dan CUMA, stempel BELUM LUNAS, struk pendek Andi.
- **Jangan bocorkan lelucon:** wajah Tombol belum terlihat di Bab 2; lubang kedua belum masuk bingkai sebelum baris 2 Bab 7; nama CUMA tertutup sampai kata terakhir.
- HP retak bertahap: utuh (Bab 3–5) → retak pertama (6) → retak penuh (8 dan seterusnya) → mati (12).
- SFX semua ada di pustaka bersama. Musik sinetron Bab 8 cukup `dengung` + `stamp`.

## Statistik ucapan (dihitung skrip)
- Seluruh ucapan (long + short): 90 baris, rata-rata 114, terpendek 77, terpanjang 148 huruf; total 10339 huruf.
- Long saja: 72 baris, total **8421 huruf ucapan**.
- Tempo 58,9 ms/huruf (patokan rekaman Charon di naskah Sekolah Libur) + 0,6 dtk per baris + jeda antarbab ±1,8 dtk → **long ±9,3 menit**.

| Bab | Baris (long) | Huruf | Long ±dtk | Short ±dtk |
|---|---|---|---|---|
| 1 | 3 | 296 | 19 | - |
| 2 | 6 | 655 | 42 | - |
| 3 | 6 | 673 | 43 | 51 |
| 4 | 6 | 683 | 44 | 50 |
| 5 | 6 | 713 | 46 | 52 |
| 6 | 6 | 729 | 47 | 53 |
| 7 | 6 | 703 | 45 | 53 |
| 8 | 6 | 705 | 45 | 52 |
| 9 | 6 | 693 | 44 | 51 |
| 10 | 6 | 771 | 49 | 54 |
| 11 | 6 | 745 | 47 | 55 |
| 12 | 9 | 1055 | 68 | - |
