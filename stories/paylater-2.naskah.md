# Paylater vs Menabung (versi baru)
*Naskah draf 3 (23 Des 2026, alur long disambung jadi satu cerita) · narator: **Gemini Charon** (dipercepat 1,2×), cerita panjang + punchline pendek · long ±9,6 menit (12 bab) · 9 short (Bab 3–11, ±51–57 dtk) · riset: `paylater-2.riset.md` · skema: `paylater-2.plan.md` · versi baca: `paylater-2.narasi.md`*

## Instruksi Sistem / AI Parser (baca sebelum eksekusi)
1. **Heading bab** dan label sisi (`NABUNG`, `BAYAR NANTI`) hanya penanda. **JANGAN PERNAH** diucapkan atau dijadikan kartu judul (`chapterCards: false`).
2. **ID baris:** nomor = `p<bab>-<nomor>`, *(jembatan)* = `p<bab>-j`, *(short)* = `p<bab>-s`, *(short outro)* = `p<bab>-o`, *(pancingan)* = `p<bab>-k`.
3. **LONG:** Bab 1–12, ambil *(jembatan)*, baris bernomor, lalu *(pancingan)* bila ada (Bab 5, 6, 7, 9, 11). Antarbab dibaca sebagai satu cerita, jadi jedanya pendek (±0,8 dtk, layar tetap bergerak). Buang *(short)* dan *(short outro)*.
4. **SHORT:** hanya Bab 3–11. Urutan *(short)* → baris bernomor → *(short outro)*. Buang *(jembatan)* dan *(pancingan)*.
   **Dua versi satu baris** (Bab 9 baris 5, Bab 11 baris 4): *(long only)* = `p9-5`, `p11-4` untuk LONG; *(short only)* = `p9-5s`, `p11-4s` untuk SHORT. Baris LAYAR-nya sama.
5. **9:16:** `vSwap: true`. Aset: `STORY.paylater2 = true`, `hd: true`.

## Yang DIUCAPKAN dan yang hanya DI LAYAR
| Tanda | Arti | Diucapkan? |
|---|---|---|
| Baris bernomor, *(jembatan)*, *(pancingan)*, *(short)*, *(short outro)* | Ucapan narator, apa adanya. Kutipan "…" dibaca narator sebagai bagian kalimat. | **YA, hanya ini** |
| `KOTAK Nama: …` | Kotak ucapan krem, maksimal ±8 kata | TIDAK |
| `TEKS: …`, `kartu`, `chip`, `label` | Kata kunci, angka, atau kartu data di layar | TIDAK |
| Sisanya di baris `LAYAR` | Gerak, pose, stiker, SFX | TIDAK |

- Kata dalam «…» adalah kata pemicu di dalam ucapan. `KOTAK` dan `TEKS` muncul **tepat saat** katanya diucapkan, jangan lebih dulu.
- Nama pose dalam `…` = pose di `renders/aset_paylater-2_tokoh.png`.
- Sisi NABUNG teal, sisi BAYAR NANTI koral. Label kecil *ilustrasi* di setiap angka uang cerita.
- **Ukuran Tombol adalah alur cerita:** imut (Bab 2–3) → sedang (4) → sebesar lemari (akhir 4–5) → memenuhi kamar (6–8) → sebesar lemari, kempis (akhir 9) → sedang (10–11) → imut (12). Ucapannya selalu sopan, tidak pernah mengancam.

**Tokoh (fiktif):** Andi, Reza (23), Arif (23), Tombol Bayar Nanti, Bendahara (celengan ayam Arif), Ibu Reza, Bu Kos, Montir, Petugas bank.

**Andi tidak menghilang:** terlihat singkat di Bab 3 (melirik tombol), 4 (menoleh di gang), 5 (di foto konser), 6 (di warung), 7 ("Pakai sekop?"), 8 (ban dan struk kecil), 9 (melambai di jalan), dan 10 (menunggu di luar bank), sebelum bicara lewat struknya di Bab 11.

**Benang yang ditanam lalu dibayar:**
| Tanam | Bayar |
|---|---|
| Gaji mereka sama, siapa yang mengambil uang Reza? (Bab 1) | Struk enam puluh juta (11) |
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

1. Lima tahun kerja, Arif pulang membawa kunci rumah. Reza pulang membawa ha pe retak.
   LAYAR: «Lima tahun» depan rumah baru, sejak bingkai pertama: Arif TAHUN 5 `kunci` di kiri dengan chip KUNCI RUMAH, Reza TAHUN 5 `malu` di kanan memegang HP retak dengan chip MASIH DICICIL, label TAHUN 5 | «kunci» prop kunci rumah besar (`success`) | «Reza» kamera geser ke Reza | «retak» prop HP retak memenuhi layar (`scratch`)
2. Itu pun cicilannya belum lunas.
   LAYAR: «Itu pun» wajah besar Reza TAHUN 5 `panik` | «belum lunas» stempel BELUM LUNAS (`stamp`)
3. Padahal gaji mereka sama persis. Andaikan waktu diputar balik, siapa yang mengambil uang Reza? Ayo kita lihat!
   LAYAR: «gaji» TEKS: GAJI SAMA, tanda sama dengan di antara Arif dan Reza | «Andaikan» jam mundur TAHUN 5 → BULAN 1, `bigHook` PAYLATER VS MENABUNG | «siapa yang» dari balik pagar, Tombol imut mengintip lalu sembunyi (`pop`) | «Ayo» awan → peta, KOTAK Andi: Ayo kita lihat!

**Yang terlihat (hook):** (1) kunci rumah vs HP retak MASIH DICICIL, terbaca tanpa suara di detik pertama; (2) stempel BELUM LUNAS; (3) pertanyaan terbuka: gajinya sama, siapa yang mengambil uang Reza? Dijawab di Bab 11.

---

## Bab 2 — Sisa sejuta `[SHORT: SKIP BAB INI]`
*BULAN 1, tanggal gajian. Peta → dua kamar bersebelahan → peta malam. Nada: hangat, lucu.*

*(jembatan)* Lima tahun lalu, uang itu masih ada. Di Gang Tanggal Tua, gaji mereka lima juta, dan setelah bayar kos dan makan, sisanya sama-sama satu juta.
   LAYAR: «Lima tahun» label BULAN 1, peta siang, dua tumpukan koin utuh di atas kos | «Gang» TEKS: GANG TANGGAL TUA | «gaji mereka» Reza dan Arif `senang` di dua pintu kos, label REZA, 23 dan ARIF, 23, dua amplop gaji jatuh bersamaan (`coin`) | «bayar kos» TEKS: 5 JUTA − 4 JUTA, koin terbang ke kos dan warung (`kaching`) | «sisanya» TEKS: SISA 1 JUTA di kedua sisi (label kecil: ilustrasi)
1. Di tangan Reza, sisa sejuta itu belum pernah sempat menginap, sebab orangnya murah hati. Tiap gajian, satu gang ikut kenyang.
   LAYAR: «Di tangan» Reza memegang amplop tipis di depan warung | «menginap» amplop langsung kosong, prop dompet kosong (`scratch`) | «murah hati» Reza `senang` membagi makanan, warga berkumpul (`crowd`), dari kos Arif `senang` ikut kebagian | «kenyang» stiker makanan muncul di atas warga (`pop` ×3)
2. Di tangan Arif, uangnya masuk ke celengan ayam yang punya nama sekaligus jabatan. Bendahara.
   LAYAR: «Arif» sapuan ke kamar Arif BULAN 1 | «celengan» Arif `celengan`, koin masuk (`coin`) | «jabatan» zoom Bendahara `bangga` | «Bendahara» papan nama BENDAHARA (`stamp`)
3. Bu Kos hafal keduanya, dan Andi yang baru datang menjelajah pun langsung dia catat. Nama, asal, dan kemampuan bayarnya.
   LAYAR: «Bu Kos» peta, Bu Kos `mencatat` di depan dua pintu, label BU KOS | «Andi» Andi melambai di gapura, label ANDI | «kemampuan» KOTAK Bu Kos: Tanggal tua kuat, Mas?
4. Yang luput hanya satu, warga yang baru pindah ke ujung gang. Badannya kecil, warnanya merah, dan sopannya luar biasa.
   LAYAR: «luput» buku catatan ditutup, malam turun, lampu konter HP menyala | «ujung gang» kamera melewati Bu Kos yang sudah masuk | «kecil» zoom konter, siluet bulat kecil di jendela | «merah» cahaya koral berkedip (`notif`) | «sopannya» tangan kecil melambai dari balik kaca, wajahnya belum terlihat

---

## Bab 3 — Cuma
*BULAN 1, siang. Peta → konter HP. Nada: lucu, manis. Skor pojok NABUNG 0 : 1 BAYAR NANTI (HP BARU).*

*(short)* Yang paling mahal di konter ini bukan ha pe-nya, tapi satu kata yang ditulis paling besar di dinding. "Cuma."
   LAYAR: «Yang paling» konter HP, kamera di deretan HP, Reza `belakang` memandangi etalase, label REZA, 23 | «bukan ha pe» harga 4 JUTA lewat begitu saja | «satu kata» kamera naik ke papan yang tulisannya tertutup kepala Reza | «Cuma» Reza bergeser, papan CUMA 400 RIBUAN PER BULAN (`stamp`)
*(jembatan)* Besoknya Reza yang penasaran mendatangi rumah warga baru itu, sebuah konter ha pe. Katanya cuma mau lihat-lihat.
   LAYAR: «penasaran» peta siang, Reza menengok ke ujung gang | «mendatangi» Reza `jalan` dari kos ke konter, Andi ikut di belakangnya | «konter» konter HP, Reza `belakang` di depan etalase | «cuma mau» wajah besar Reza `tergoda`
1. Di etalase ada ha pe impiannya seharga empat juta, sedangkan isi dompet Reza tinggal selembar. Struk parkir.
   LAYAR: «impiannya» HP baru bersinar di etalase | «empat juta» TEKS: 4 JUTA (label ilustrasi) | «dompet» prop dompet kosong | «Struk parkir» selembar kertas kecil melayang keluar (`scratch`)
2. Tombol kecil di sebelah kasir langsung melambaikan tangan dan bertanya dengan sopan sekali. "Mau bayar nanti saja, Kak?"
   LAYAR: «tombol kecil» Tombol imut `ramah` naik ke meja etalase (`pop`), label BAYAR NANTI | «melambaikan» Tombol melambai, hati kecil | «Mau bayar» KOTAK Tombol: Bayar nanti saja, Kak? | «Kak» Tombol imut `merayu`
3. Cicilannya dua belas kali, sebulan cuma empat ratus ribu. Reza mendengar semuanya kecuali bagian dua belas kalinya.
   LAYAR: «Dua belas» TEKS: 12x (kecil, abu-abu) | «empat ratus» TEKS: CUMA 400 RIBU (besar, menutupi 12x) | «mendengar» wajah besar Reza `tergoda` | «kecuali» 12x mengintip dari balik tulisan, lalu didorong Tombol keluar layar
4. Kalau dikalikan jadi empat juta delapan ratus ribu, tapi siapa yang sempat berhitung di depan ha pe baru?
   LAYAR: «dikalikan» 12 x 400.000 | «empat juta» TEKS: 4,8 JUTA, selisih +800 RIBU menyala | «siapa yang» Reza `hp` memotret dirinya sendiri, hitungannya jatuh ke bawah layar
5. Jadi Reza memencetnya sekali, dan tombol itu tersenyum. Kalau dilihat baik-baik, badannya bertambah besar sedikit.
   LAYAR: «memencetnya» Tombol imut `terpencet` (`pop`), HP baru berpindah ke tangan Reza, Andi di belakang ikut melirik tombolnya | «tersenyum» Tombol `ramah` | «baik-baik» kamera mendekat pelan | «bertambah» Tombol membesar satu langkah, papan di belakangnya miring terdesak, skor pojok
*(short outro)* Barang apa yang pernah kamu beli gara-gara kata "cuma"? Tulis saja di komentar. Tombolnya tidak akan marah, dia ramah.
   LAYAR: «Barang apa» stiker cuma, etalase kosong bertanda tanya | «Tulis» TEKS: CUMA APA? | «ramah» Tombol `ramah` melambai ke penonton

---

## Bab 4 — Harus mendongak
*BULAN 4 → BULAN 6. Peta → kamar Reza, barangnya bertambah satu per satu. Nada: pesta. Skor pojok 0 : 2 (KONSER BERDUA).*

*(short)* Penghuni kamar ini punya sepatu baru, tiket ve i pe, dan monitor besar. Yang tidak dia punya cuma uang.
   LAYAR: «Penghuni» kamar Reza BULAN 6 penuh barang, Reza `rebahan`, label REZA, 23 | «sepatu» sepatu disorot | «monitor» monitor menyala | «uang» dompet kosong terbuka (`scratch`)
*(jembatan)* Tombol itu merasa sudah akrab, jadi ikut pulang ke kamar Reza, lalu minta tempat duduk sendiri.
   LAYAR: «akrab» peta, label BULAN 4, Tombol sedang berjalan bergandengan dengan Reza, Andi dan Bu Kos menoleh | «kamar Reza» kamar Reza BULAN 1, Reza `hp` | «tempat duduk» Tombol sedang duduk di kasur, Reza bergeser ke pinggir
1. Waktu Reza melirik sepatu, si tombol bayar nanti berbisik, "cuma dua ratus dua puluh ribu." Sepatunya memang ringan sekali.
   LAYAR: «melirik» prop sepatu di layar HP | «berbisik» Tombol sedang `merayu` | «cuma dua» KOTAK Tombol: Cuma 220 ribu, Kak. (label ilustrasi, x6 BULAN kecil) | «Sepatunya» Reza `senang` melompat, sepatu baru (`pop`)
2. Habis sepatu, giliran tiket konser. Reza beli dua, satu untuk Arif, sebab uang nanti rasanya seperti ditraktir orang lain.
   LAYAR: «giliran» sepatu bergeser, layar HP berganti | «tiket» prop tiket konser berlipat jadi dua (`pop`) | «Arif» Arif `senang` di pintu, menerima tiket | «uang nanti» Reza dan Arif `sorak` berdampingan, lampu konser berkedip | «ditraktir» Tombol sedang di belakang mereka memegang struk, tersenyum
3. Di bulan keenam cicilannya ada di tiga aplikasi, dan semuanya terasa kecil sampai Reza iseng menjumlahkannya. Satu koma dua juta.
   LAYAR: «bulan keenam» label BULAN 6, kamar penuh kardus BARU | «tiga aplikasi» ikon CUMA CUMI, NANTI DEH, SIKAT YUK muncul (`tick` ×3) | «menjumlahkannya» empat angka turun jadi satu: 400 + 220 + 280 + 300 | «Satu koma» TEKS: 1,2 JUTA SEBULAN (`stamp`), wajah besar Reza `panik`
4. Itu masih di bawah tiga puluh persen gajinya, batas yang sering disebut aman. Masalahnya, sisa gaji Reza cuma satu juta.
   LAYAR: «tiga puluh» batang GAJI 5 JUTA, bagian cicilan 24%, garis patokan 30% (`success`) | «Masalahnya» batang gaji terpotong KOS + MAKAN 4 JUTA (`gunting`) | «sisa gaji» kotak SISA 1 JUTA, balok 1,2 JUTA didorong masuk dan tidak muat (`buzz`)
5. Reza menoleh ke tombol itu untuk protes, tapi harus mendongak dulu. Sekarang dia setinggi lemari.
   LAYAR: «menoleh» Reza `samping`, KOTAK Reza: Eh, ini… | «mendongak» kamera naik pelan melewati badan merah | «lemari» Tombol sebesar lemari `ramah` memenuhi bingkai, rak baju terdesak ke dinding, skor pojok
*(short outro)* Berani menjumlahkan semua cicilanmu hari ini? Bandingkan dengan sisa gajimu ya, bukan dengan gajinya.
   LAYAR: «Berani» kalkulasi kosong berkedip | «sisa gajimu» TEKS: CICILAN vs SISA GAJI | «bukan» GAJI dicoret (`scratch`)

---

## Bab 5 — Ayam tidak berkedip
*BULAN 8, jam dua pagi. Peta malam → kamar Arif, satu-satunya cahaya dari HP. Nada: seperti film menegangkan, tapi lucu. Skor pojok 0 : 3 (FOTO KONSER BENING).*

*(short)* Jam dua pagi, laki-laki paling hemat di gang ini hampir memencet tombol bayar nanti. Yang mencegahnya seekor ayam.
   LAYAR: «Jam dua» kamar Arif malam, label 02.00, Arif `telentang`, wajahnya diterangi HP, label ARIF, 23 | «memencet» layar HP: Tombol imut `merayu`, label BAYAR NANTI | «mencegahnya» sepasang mata putih menyala di kegelapan | «seekor ayam» Bendahara `curiga` terlihat utuh (`notif`)
*(jembatan)* Cahaya tombol itu tembus ke kamar sebelah, jadi Arif tidak bisa tidur. Apalagi Reza baru mengirim foto konser mereka.
   LAYAR: «Cahaya tombol» Tombol sebesar lemari menyala koral di kamar Reza, label BULAN 8 | «tembus» kamera ikut cahayanya menembus dinding | «Arif» kamar Arif malam, Arif `telentang`, garis cahaya koral di wajahnya | «foto konser» foto konser muncul di layar HP (`notif`), Andi terlihat di antara penonton | «mereka» wajah besar Arif `iri`, stiker iri
1. Ha pe Arif sudah tua, jadi di foto konsernya penyanyinya mirip jemuran. Di foto Reza, keringat penyanyinya saja kelihatan.
   LAYAR: «sudah tua» Arif `HP lama` | «mirip jemuran» foto Arif buram, label ARIF, membesar: jemuran dengan lampu panggung (`scratch`) | «foto Reza» foto bening bergeser ke sebelahnya, label REZA (`pop`) | «keringat» zoom satu tetes keringat berkilau (`tetes`), wajah besar Arif `iri`
2. Lagi pula, menurut o je ka, paylater di bank saja sudah tiga puluh lima koma lima juta rekening. Arif merasa hanya dia yang belum diajak.
   LAYAR: «o je ka» peta malam di luar jendela, kartu 35,5 JUTA REKENING PAYLATER BANK (label kecil: OJK, Okt 2026, via Bisnis.com · rekening, bukan orang) | «rekening» jendela-jendela di peta menyala koral satu per satu | «hanya dia» satu jendela teal gelap sendirian
3. Tahu-tahu jarinya sudah di atas tombol, dan dia merasa ada yang menonton. Dari atas meja, Bendahara si celengan ayam tidak berkedip.
   LAYAR: «Jarinya» wajah besar Arif `tergoda`, Tombol imut `merayu` di layar HP | «menonton» musik berhenti, Arif membeku | «Bendahara» zoom Bendahara `curiga` | «tidak berkedip» tiga detik hening bergantian: mata ayam, mata Arif, mata ayam
4. Arif batal memencet, lalu bermimpi ayam itu pecah, jadi paginya dia membeli ha pe bekas, dua juta, tunai. Bendahara tetap tersinggung.
   LAYAR: «batal» jari Arif mundur pelan, HP diletakkan | «bermimpi» layar bergelombang, Bendahara `pecah` (`gunting`) | «paginya» Arif `panik` terbangun, Bendahara utuh, kamar pagi | «dua juta» koin keluar dari Bendahara, TEKS: TUNAI 2 JUTA, label TABUNGAN 6 JUTA (ilustrasi) | «tersinggung» Bendahara `curiga` dibalik, memunggungi Arif
5. Baterainya habis tiap magrib, fotonya tetap kalah, dan Arif tetap iri. Tapi ha pe itu tidak pernah menagih siapa-siapa.
   LAYAR: «magrib» jendela jingga, layar HP bekas mati (`buzz`) | «tetap kalah» foto Reza menimpa foto Arif, skor pojok 0 : 3 FOTO KONSER BENING | «tetap iri» wajah besar Arif `iri`, dari dinding sebelah terdengar musik Reza | «tidak pernah» HP bekas di meja di samping Bendahara, TEKS: LUNAS
*(pancingan)* Di kamar sebelah, ha pe yang satunya mulai berbunyi.
   LAYAR: «kamar sebelah» kamera menembus dinding dari teal ke koral, Bendahara menoleh ke arah dinding | «berbunyi» prop HP Reza menyala merah dalam gelap (`buzz`), potong tepat di getaran pertama
*(short outro)* Siapa yang biasanya mencegah kamu waktu jarimu sudah di atas tombol beli? Arif punya ayam. Kamu punya siapa?
   LAYAR: «Siapa» Bendahara menoleh pelan ke penonton | «jarimu» layar HP: tombol BELI berkedip | «ayam» Bendahara `bangga` | «Kamu punya» wajah besar Bendahara `curiga` mendekat sampai penuh

---

## Bab 6 — Limit Kakak kami naikkan
*BULAN 12. Warung di peta siang → kamar Reza malam. Nada: kacau, puncak lucu. Skor pojok 1 : 3 (TIDUR NYENYAK).*

*(short)* Setiap pagi ha pe Reza penuh sapaan manis, seperti orang yang baru punya pacar. Reza tidak punya pacar. Dia punya cicilan.
   LAYAR: «Setiap pagi» prop HP memenuhi layar, balon SELAMAT PAGI, KAK! berhati bermunculan (`notif` ×3), label HP REZA | «pacar» Reza bangun `senang`, rambut berantakan, label REZA, 23 | «tidak punya» hati-hati pecah satu per satu (`pop`), KOTAK Reza: Siapa, ya? | «cicilan» balon berganti jadi lembar TAGIHAN, HP bergetar (`buzz`)
*(jembatan)* Awalnya sehari sekali, lama-lama tiap jam, sampai di warung pun Reza pura-pura tidak kenal ha pe-nya sendiri.
   LAYAR: «sehari sekali» kamar Reza, satu balon tagihan, label BULAN 12 | «tiap jam» balon berlipat ganda, jam dinding berputar (`notif` berantai) | «warung» warung di peta siang, HP ditagih bergetar di meja, Andi yang sedang makan menoleh | «pura-pura» Reza bergeser menjauhi HP, bersiul, KOTAK Reza: Bukan punya saya.
1. Tiap bulan bayarannya kurang dua ratus ribu, jadi telat, lalu kena denda. Tombol bayar nantinya tetap sopan, tapi sudah tidak muat di kamar.
   LAYAR: «kurang dua» kamar Reza malam dengan kardus baru, 1,2 JUTA masuk ke kotak 1 JUTA, sisanya jatuh (label ilustrasi) | «denda» lembar tagihan bertumpuk (`stamp`) | «tetap sopan» KOTAK Tombol: Selamat malam, Kak. | «tidak muat» Tombol, label BAYAR NANTI, membesar sampai memenuhi kamar, monitor dan kardus terdesak
2. Malamnya Reza membalik ha pe itu supaya diam, tapi dia terus bergetar sampai berjalan sendiri ke tepi kasur. Sepertinya ha pe-nya juga ingin kabur.
   LAYAR: «membalik» HP ditelungkupkan, hening | «bergetar» HP bergeser sedikit demi sedikit (`buzz`) | «tepi kasur» HP jatuh, retakan pertama di layarnya (`scratch`) | «kabur» wajah besar Reza `panik`
3. Baru mau dipungut, pintunya diketuk, dan Reza sembunyi di balik selimut karena mengira itu tagihan. Ternyata Bu Kos. Tagihan juga.
   LAYAR: «diketuk» pintu bergetar (`stamp` ×3) | «selimut» gundukan selimut di kasur, dua kaki bersepatu hijau terlihat | «Bu Kos» Bu Kos `menagih` di pintu | «Tagihan juga» KOTAK Bu Kos: Tanggal lima, Mas Reza.
4. Yang masih ramah tinggal si tombol. Setiap satu cicilan hampir selesai, dia datang membawa kabar gembira. "Limit Kakak kami naikkan."
   LAYAR: «ramah» Tombol besar mengetuk bahu gundukan selimut | «hampir selesai» batang cicilan 9 DARI 10 | «kabar gembira» Tombol besar `merayu`, konfeti hati | «Limit» TEKS: LIMIT NAIK (`success`) | «naikkan» wajah besar Reza berubah `panik` → `tergoda`, kardus BARU mendarat (`pop`)
5. Badannya ikut naik, jadi malam itu Reza tidur di lantai kamar yang dia sewa sendiri. Kasurnya sudah ada yang pakai.
   LAYAR: «ikut naik» Tombol membesar sekali lagi, kasur berderit | «lantai» Reza meringkuk di lantai, lampu redup | «sewa sendiri» sapuan sebentar ke kamar Arif: Arif `telentang` pulas, Bendahara berjaga | «Kasurnya» kembali: Tombol `ramah` memenuhi kasur, selimut diletakkan di depannya, skor pojok
*(pancingan)* Paginya dia bangun dengan satu ide. Ide itu butuh sekop.
   LAYAR: «Paginya» cahaya pagi, Reza di lantai membuka mata | «satu ide» wajah besar Reza `tergoda` | «sekop» bayangan sekop di dinding (`stamp`), Tombol `ramah` ikut mengangguk
*(short outro)* Kalau ha pe-mu bergetar sekarang, tebakan pertamamu pacar, ibu, atau tagihan? Jujur saja, Bu Kos tidak menonton.
   LAYAR: «bergetar» prop HP bergetar menghadap penonton | «pacar» tiga chip PACAR, IBU, TAGIHAN | «Bu Kos» Bu Kos mengintip dari pintu, `mencatat`

---

## Bab 7 — Pinjam tanah
*TAHUN 2, siang. Peta → tanah kosong di ujung gang. Nada: komedi fisik. Skor pojok 2 : 3 (TIDAK PUNYA LUBANG).*

*(short)* Reza baru saja melunasi utangnya, jadi seharusnya ini hari paling bahagia. Sayangnya, dia melunasinya pakai utang.
   LAYAR: «Reza» tanah kosong, Reza `sorak` di atas gundukan LUNAS?, label REZA | «paling bahagia» stiker lunas, konfeti | «Sayangnya» musik berhenti (`scratch`) | «pakai utang» kamera mundur: lubang kedua yang lebih besar menganga di sebelahnya, papan TAGIHAN BARU
*(jembatan)* Satu gang bertanya dia mau ke mana, dan Reza menjawab dengan bangga. "Mau melunasi utang."
   LAYAR: «Satu gang» peta pagi, label TAHUN 2, Reza `jalan` memanggul sekop melewati warung | «mau ke mana» Andi, Bu Kos, dan warga menoleh satu per satu (`pop` ×3) | «bangga» wajah besar Reza `senang` | «Mau melunasi» KOTAK Reza: Mau melunasi utang! | «utang» KOTAK Andi: Pakai sekop?
1. Dia mau menutup lubang cicilannya tapi tidak punya tanah, jadi dia menggali di sebelahnya. Tanahnya pinjam online.
   LAYAR: «lubang cicilannya» lubang dengan papan TAGIHAN | «tidak punya» Reza menengok kiri kanan, dompet kosong | «menggali» Reza `menancap` → `mengangkat` (`stamp`), kardus baru dari kamar ikut terlihat di tepi lubang | «pinjam online» label PINJAMAN ONLINE di gundukan tanah
2. Begitu lubang pertama rata, Reza bersorak dan mundur selangkah untuk mengagumi hasilnya. Masuk ke lubang kedua.
   LAYAR: «rata» Reza `melempar`, lubang pertama tertutup, papan LUNAS? | «bersorak» Reza `senang`, stiker lunas | «mundur» satu langkah, hening | «Masuk» Reza hilang dari bingkai (gedebuk, `stamp`), papan TAGIHAN BARU bergoyang
3. Lubang ini lebih dalam, sebab pinjaman online resmi pun boleh menarik biaya sampai nol koma tiga persen sehari. Tiga juta selama tiga bulan bisa bertambah delapan ratus ribu.
   LAYAR: «lebih dalam» Reza kecil di dasar lubang, menengadah | «nol koma» kartu PINJAMAN ONLINE RESMI, PALING TINGGI 0,3% PER HARI (label kecil: OJK, konsumtif sampai 6 bulan, sejak 1 Jan 2025) | «tiga bulan» 90 HARI berputar (`tick`) | «delapan ratus» TEKS: +810 RIBU (label kecil: contoh hitungan biaya tertinggi, belum denda), lalu kartu kecil CEK DULU: BERIZIN OJK?
4. Di dasarnya Reza bertemu kenalan lama, cicilan ha pe-nya sendiri. Tiap kali lunas di satu aplikasi, dia lahir lagi di aplikasi sebelah.
   LAYAR: «kenalan lama» di dasar lubang, ikon HP berlengan melambai ke Reza | «lunas» ikon HP di aplikasi CUMA CUMI, stempel LUNAS | «lahir lagi» ikon HP muncul di NANTI DEH (`pop`) | «sebelah» pindah lagi ke SIKAT YUK, stempel LUNAS terus tertinggal
5. Untung Arif datang menariknya keluar, lalu menawarkan satu-satunya bantuan yang dia punya. "Mau pinjam ayam?"
   LAYAR: «Arif» Arif `jalan` di tepi lubang | «menarik» tangan Arif menarik, Reza muncul `malu`, tanah berjatuhan | «bantuan» Arif merogoh ke belakang badannya (`tick`) | «dia punya» Arif `celengan`, label CELENGAN ARIF | «Mau pinjam» KOTAK Arif: Mau pinjam ayam?, Bendahara `kaget`, skor pojok
*(pancingan)* Reza menolak dengan halus. Sayangnya, di parkiran kos, motornya mulai batuk.
   LAYAR: «menolak» Reza `malu`, Bendahara `bangga` lega | «parkiran» sapuan ke depan kos di peta, motor koral sendirian | «batuk» motor koral mengepulkan satu asap kecil (`buzz`), motor teal di sebelahnya bergeser menjauh
*(short outro)* Menurutmu, kapan sebaiknya Reza berhenti menggali? Tulis jawabannya, dia membaca komentar dari bawah sana.
   LAYAR: «Menurutmu» lubang dari atas | «berhenti» sekop tergeletak, TEKS: KAPAN? | «bawah sana» cahaya HP menyala di dasar lubang

---

## Bab 8 — Maaf, Kak
*TAHUN 3, siang. Peta → bengkel → peta sore. Nada: lucu, lalu berhenti mendadak. Skor pojok 3 : 3 (BERES SORE ITU JUGA).*

*(short)* Dua motor mogok di hari yang sama dengan biaya yang sama. Sorenya hanya satu yang bisa dibawa pulang.
   LAYAR: «Dua motor» bengkel, motor koral dan motor teal berasap berdampingan, Reza dan Arif di sampingnya, label REZA dan ARIF | «biaya yang sama» dua nota kembar 3 JUTA (label ilustrasi) | «Sorenya» cahaya jadi jingga | «hanya satu» motor teal keluar bengkel, motor koral ditutup terpal bayangan
*(jembatan)* Batuk itu menular ke motor Arif, sampai di tahun ketiga dua-duanya mogok di hari yang sama. Nasib akhirnya adil.
   LAYAR: «menular» motor koral mengepul, motor teal di sebelahnya ikut batuk (`buzz` ×2) | «tahun ketiga» peta, label TAHUN 3, dua motor berjalan tersendat berdampingan | «hari yang sama» dua kepulan asap, Reza dan Arif `panik` | «adil» TEKS: 1 : 1
1. Reza mendorong motornya ke bengkel, lalu balik lagi mendorong motor Arif. Dompetnya kosong, tapi tenaganya selalu bisa dipinjam.
   LAYAR: «mendorong motornya» Reza mendorong motor koral ke bengkel di peta | «balik lagi» Reza berlari kembali, mendorong motor teal, Arif duduk di atasnya `malu` | «Dompetnya» prop dompet kosong sekilas | «tenaganya» Reza `lega` berkeringat, TEKS: BUNGA 0%
2. Montir membuka mesin keduanya, melihat lama sekali, lalu menggeleng pelan seperti dokter di sinetron. "Tiga juta. Masing-masing."
   LAYAR: «Montir» bengkel, label MONTIR, `kunci pas` | «lama sekali» musik sinetron pelan, zoom bertahap tiga kali (`stamp`) | «menggeleng» Montir `geleng` | «Tiga juta» KOTAK Montir: Tiga juta. Masing-masing. | «Masing-masing» Reza dan Arif `panik` bersamaan
3. Arif pucat, pulang sebentar, lalu kembali membawa uang dari Bendahara, celengan ayamnya. Sorenya motor itu sudah bernyanyi lagi.
   LAYAR: «Bendahara» kamar Arif, Bendahara, ekspresi `bangga`, uang keluar (`coin`) | «celengan» label TABUNGAN 34 → 31 JUTA (ilustrasi), TEKS: DANA DARURAT | «Sorenya» motor teal utuh, montir `senang` (`success`), di latar Andi memegang ban dan struk kecil, Tombol imut `ramah` di sampingnya
4. Giliran Reza membuka aplikasinya satu per satu. Tombol bayar nanti yang biasanya bilang "bisa, Kak" hari ini belajar kata baru. "Maaf, Kak."
   LAYAR: «satu per satu» tiga ikon dibuka, tiga kali tanda silang (`buzz` ×3) | «biasanya» kilas Tombol imut `ramah` di konter, label BAYAR NANTI | «kata baru» Tombol raksasa di belakang bengkel dibalik, lalu mundur pelan dari bingkai | «Maaf» KOTAK Tombol: Maaf, Kak., stempel DITOLAK
5. Begitu uangnya tidak ada, tombolnya ikut tidak ada, dan di daftar kontak Reza tinggal satu nama. Ibu.
   LAYAR: «tidak ada» bengkel sepi, tempat Tombol tadi kosong, Reza duduk di kursi `malu` | «daftar kontak» layar HP retak bergulir pelan | «Ibu» satu nama di layar: IBU, musik berhenti, skor pojok
*(short outro)* Kalau besok kamu butuh tiga juta mendadak, siapa yang kamu cari lebih dulu? Tabunganmu, tombol itu, atau ibumu?
   LAYAR: «tiga juta» nota 3 JUTA menghadap penonton | «siapa» tiga chip TABUNGAN, TOMBOL, IBU | «ibumu» chip IBU menyala lembut

---

## Bab 9 — Amplop Ibu
*TAHUN 3, sore yang sama → malam. Teras rumah Ibu → kamar Reza. Momen haru: tanpa stiker, tanpa skor, musik lembut. Tombol baru muncul di baris terakhir.*

*(short)* Pinjaman ini bunganya nol dan tidak ada jatuh temponya, tapi Reza sampai menyiapkan tujuh alasan. Soalnya, yang meminjamkan ibunya sendiri.
   LAYAR: «Pinjaman ini» TEKS: MOTOR RUSAK: 3 JUTA | «bunganya nol» TEKS: BUNGA 0%, TANPA JATUH TEMPO, stiker lega | «Reza» peta sore, Reza berjalan kaki, label REZA | «tujuh alasan» TEKS: ALASAN 1 … 7 melayang di atas kepalanya (`tick`) | «ibunya» pintu teras rumah Ibu, Reza berhenti melangkah
*(jembatan)* Karena motornya masih di bengkel, Reza berjalan kaki ke rumah Ibu sambil menyiapkan tujuh alasan. Semuanya bagus.
   LAYAR: «di bengkel» motor koral sendirian di bengkel sore | «berjalan kaki» peta sore, Reza berjalan ke pinggir peta, Andi di tepi jalan melambai pelan | «tujuh alasan» TEKS: ALASAN 1 … 7 melayang di atas kepalanya (`tick`) | «Semuanya» Reza merapikan jaketnya di depan teras
1. Begitu pintu dibuka, Ibu melihat sepatunya lalu melihat matanya, dan ketujuh alasan itu hilang. "Kamu sudah makan?"
   LAYAR: «pintu» teras rumah Ibu, Ibu `diam`, label IBU | «sepatunya» sepatu hijau yang sudah kusam | «matanya» wajah besar Reza `malu` | «hilang» teks ALASAN memudar satu per satu | «Kamu sudah» KOTAK Ibu: Kamu sudah makan?
2. Selesai makan, Ibu masuk sebentar lalu keluar membawa amplop berisi tiga juta, tabungannya untuk memperbaiki atap.
   LAYAR: «makan» Reza dan Ibu duduk di teras, piring kosong, langit jingga | «masuk» kursi Ibu kosong sesaat | «amplop» Ibu `memberi` (amplop polos, bukan amplop GAJI) | «atap» kamera naik ke genteng yang bergeser (`tetes`)
3. Ibu tidak bertanya uangnya untuk apa. Waktu Reza pamit, pesannya hanya satu. "Jangan telat makan, ya."
   LAYAR: «tidak bertanya» wajah besar Ibu tersenyum | «pamit» Reza berdiri di halaman, malam turun, lampu teras menyala | «Jangan telat» KOTAK Ibu: Jangan telat makan, ya.
4. Tahun ini Reza sudah mendengar kata telat ratusan kali, tapi baru yang satu itu membuatnya menangis di jalan pulang.
   LAYAR: «ratusan kali» HP ditagih berkilas-kilas, tanpa bunyi | «yang satu itu» amplop di tangan Reza | «menangis» peta malam, Reza kecil berjalan sendirian di bawah lampu jalan, `malu` dari belakang (jangan pakai `nangis lucu`)
5. *(long only)* Sampai di kamar, tombol itu sudah menunggu dengan ramah. "Kak, ada promo." Reza menjawab dengan kata andalan tombol itu sendiri. "Nanti."
5s. *(short only)* Sampai di kamar, tombol bayar nanti sudah menunggu dengan ramah. "Kak, ada promo." Reza menjawab dengan kata andalan tombol itu sendiri. "Nanti."
   LAYAR: «menunggu» kamar Reza malam, Tombol sebesar lemari `ramah`, label BAYAR NANTI | «ada promo» KOTAK Tombol: Kak, ada promo! | «Reza menjawab» wajah besar Reza, tenang untuk pertama kalinya | «Nanti» KOTAK Reza: Nanti., Tombol `kempis` pelan, HP ditutup
*(pancingan)* Tombol itu mulai mengecil. Sayangnya, catatan telat Reza tidak ikut mengecil.
   LAYAR: «mengecil» Tombol `kempis` menyusut satu langkah | «catatan telat» lembar kalender berlingkar merah tersisa di lantai kamar | «tidak ikut» kamera mendekat ke lingkaran merah (`tick`), musik tetap lembut
*(short outro)* Kapan terakhir kali kamu menelepon orang rumah tanpa ada perlunya? Hari ini boleh jadi yang pertama.
   LAYAR: «Kapan» Ibu `telepon` di teras malam | «tanpa ada» TEKS: TANPA ADA PERLU | «Hari ini» Reza `hp` tersenyum di bawah lampu jalan

---

## Bab 10 — Ditabung di mana
*TAHUN 5, siang. Peta → bank. Nada: tegang yang lucu, akhirnya ramah. Skor pojok 4 : 3 (CATATAN BERSIH).*

*(short)* Dua sahabat ini mengajukan kredit rumah di meja yang sama dengan gaji yang sama. Stempelnya beda.
   LAYAR: «Dua sahabat» bank, Reza dan Arif TAHUN 5 `belakang` di depan meja, label REZA dan ARIF, 28 | «meja yang sama» Petugas `berkas` | «gaji yang sama» TEKS: GAJI SAMA | «Stempelnya» stempel terangkat tinggi, layar berhenti
*(jembatan)* Sejak malam itu Reza tidak pernah memencet lagi. Barang-barangnya dia jual untuk mengembalikan uang Ibu, dan sisa cicilannya dibayar pelan-pelan.
   LAYAR: «tidak pernah memencet» peta, jam berputar TAHUN 3 → TAHUN 5, Tombol mengecil dari lemari ke sedang | «barang-barangnya» kamar Reza: monitor, kardus, gantungan hilang satu per satu (`coin`) | «uang Ibu» amplop kembali ke teras Ibu | «pelan-pelan» TEKS: SISA CICILAN 15 JUTA → 400 RIBU (label ilustrasi)
1. Di tahun kelima tabungan Arif cukup untuk uang muka rumah, jadi dia mengajak Reza ke bank. Mereka menunggu setegak murid yang dipanggil kepala sekolah.
   LAYAR: «cukup» kamar Arif, Bendahara `bangga`, label TAHUN 5 | «ke bank» peta, dua sahabat masuk bank, Andi menunggu di luar sambil mengangkat jempol | «menunggu» keduanya `di kursi`, papan ANTREAN A-07 | «setegak» punggung keduanya menegak, kamera mendekat, dua wajah `panik`, jam berdetak (`tick`)
2. Tabungan Arif lima puluh lima juta dan catatannya bersih, jadi petugas hanya bertanya awalnya ditabung di mana. "Di ayam, Bu."
   LAYAR: «lima puluh» TEKS: TABUNGAN 55 JUTA (label ilustrasi) | «bersih» berkas Arif, semua centang hijau (`success`) | «di mana» KOTAK Petugas: Awalnya ditabung di mana? | «Di ayam» KOTAK Arif: Di ayam, Bu., gelembung berisi Bendahara di atas kepalanya, label CELENGAN, Petugas berhenti mengetik, lalu stempel DISETUJUI (`stamp`)
3. Giliran Reza, yang muncul di layar petugas bukan wajahnya, melainkan semua tanggal bayar yang pernah dia lewatkan.
   LAYAR: «Giliran Reza» label REZA, wajah besar Reza TAHUN 5 `panik` | «layar petugas» kalender memenuhi layar | «semua tanggal» lingkaran merah muncul berantai (`tick` cepat)
4. Catatan kredit memang bukan satu-satunya penilaian bank, tapi riwayat telat Reza panjang dan uang mukanya belum ada. Stempelnya turun.
   LAYAR: «Catatan kredit» kartu RIWAYAT KREDIT (SLIK OJK) = SALAH SATU PERTIMBANGAN (label kecil: OJK, Juli 2026) | «riwayat telat» chip RIWAYAT TELAT: PANJANG (`buzz`) | «uang mukanya» chip UANG MUKA: 0 | «Stempelnya» stempel DITOLAK (`stamp`), hening
5. Kata petugas itu, catatan bisa membaik kalau bayarnya rapi, lalu berkasnya dikembalikan dengan dua tangan. "Ini bukan tidak, Mas. Ini belum."
   LAYAR: «membaik» Petugas `senang`, lingkaran merah terakhir di kalender diikuti kotak-kotak hijau | «dua tangan» Petugas `berkas` maju ke depan | «Ini bukan» KOTAK Petugas: Ini bukan tidak, Mas. | «belum» KOTAK Petugas: Ini belum., Arif berdiri merapat ke Reza, skor pojok
*(short outro)* Riwayat kreditmu sendiri bisa kamu lihat gratis lewat layanan o je ka. Sudah pernah mengintip, atau belum berani?
   LAYAR: «Riwayat» kalender kosong menghadap penonton | «gratis» TEKS: iDebKu OJK, GRATIS (kartu polos tanpa logo) | «belum berani» wajah besar Reza TAHUN 5 mengintip dari sela tangan `malu`

---

## Bab 11 — Struk lima tahun
*TAHUN 5, malam yang sama. Kamar Reza yang kosong. Nada: tenang, seperti detektif membuka kasus. Skor pojok 4 : 4 (BAN ANDI LUNAS TEPAT WAKTU).*

*(short)* Pelaku yang menghabiskan uang Reza ternyata meninggalkan bukti sepanjang lantai kamar. Struk.
   LAYAR: «Pelaku» kamar Reza TAHUN 5 kosong dan gelap, lampu senter menyapu lantai, label REZA, 28 di pintu | «uang Reza» wajah besar Reza TAHUN 5 `panik` | «bukti» sorotan menemukan ujung kertas (`tick`) | «Struk» lampu menyala, struk membentang dari pintu sampai kasur (`kaching`)
*(jembatan)* Kata belum itu ikut pulang bersama mereka. Malamnya, di lantai kamar Reza, mereka memecahkan satu misteri. Ke mana perginya uang Reza?
   LAYAR: «belum itu» stempel BELUM ikut berjalan di atas kepala Reza | «Malamnya» peta malam, dua jendela kos | «lantai» kamar Reza TAHUN 5, bekas poster di dinding, Reza dan Arif `duduk di lantai`, Andi di pintu | «misteri» lampu meja menyorot tumpukan kertas | «Ke mana» TEKS: SIAPA PELAKUNYA?
1. Arif menyisihkan sejuta sebulan selama lima tahun, jadi enam puluh juta. Reza menghitung semua yang sudah dia bayarkan. Enam puluh juta juga.
   LAYAR: «Arif» sisi teal: koin sejuta bertumpuk, 60 BULAN (`coin` cepat), TEKS: 60 JUTA | «Reza menghitung» sisi koral: tumpukan struk berjalan | «dia bayarkan» angka naik cepat 10, 30, 50 (`tick`) | «Enam puluh juta juga» TEKS: 60 JUTA, dua angka sejajar (`stamp`), keduanya `panik`
2. Struk Reza menggelinding sampai ke pintu. Sekitar tiga puluh sembilan juta memang jadi barang, jajan, dan malam konser yang indah.
   LAYAR: «menggelinding» prop struk panjang melewati lantai kosong | «tiga puluh» TEKS: ±39 JUTA, rinciannya menyala satu per satu: BARANG AWAL 9,7 · BELANJA LAGI 26,3 · JAJAN 2,7 (label ilustrasi) | «barang» bayangan sepatu, monitor, HP muncul di tempat lamanya lalu memudar | «konser» Reza dan Arif tersenyum, kilas lampu konser
3. Sisanya dua puluh satu juta tidak pernah berwujud, karena itu bunga, biaya, dan denda. Itulah harga untuk tidak menunggu.
   LAYAR: «Sisanya» sorotan pindah ke lantai kosong di tengah kamar | «dua puluh» TEKS: ±21 JUTA | «bunga» tiga baris struk menyala: BUNGA, BIAYA, DENDA | «harga untuk» Tombol sedang di sudut menunduk, menyembunyikan struknya di belakang badan
4. *(long only)* Andi yang dari tadi menyimak ikut mengeluarkan struknya, yang paling pendek. Dia juga pernah memencet tombol itu sekali, waktu bannya pecah. Lunas pas gajian.
4s. *(short only)* Andi, teman mereka, ikut mengeluarkan struknya, yang paling pendek. Dia juga pernah memencet tombol bayar nanti sekali, waktu bannya pecah. Lunas pas gajian.
   LAYAR: «Andi» Andi maju dari pintu, label ANDI | «struk» struk sebesar kuku terbuka (`pop`) | «sekali» kilas bengkel TAHUN 3: Andi, ban, Tombol imut, label BAYAR NANTI | «bannya» TEKS: BAN 200 RIBU, 1x BAYAR (label ilustrasi) | «Lunas» tiga centang: BUTUH, MUAT, LUNAS PAS GAJIAN (`success`), Tombol imut `kempis` kecewa
5. Jadi tombolnya tidak jahat. Yang mahal itu memakai uang yang belum kita punya untuk hal yang belum kita butuhkan.
   LAYAR: «tidak jahat» Tombol sedang mengangkat wajah, `ramah` | «Yang mahal» kartu kutipan (`quote`): UANG YANG BELUM DIPUNYA, UNTUK HAL YANG BELUM DIBUTUHKAN | «belum kita butuhkan» Reza dan Arif menatap HP retak di lantai, skor pojok
*(pancingan)* Di struk Reza tinggal satu baris yang belum lunas, cicilan ha pe itu. Arif ikut lega, padahal belum membaca struknya sendiri.
   LAYAR: «satu baris» baris terakhir struk berkedip: CICILAN HP, 1 LAGI | «Arif ikut lega» wajah besar Arif TAHUN 5 `lega` | «struknya sendiri» map berkas bank menyembul dari tas pinggang Arif, isinya **tidak** terlihat (`tick`), Bendahara `curiga`
*(short outro)* Kalau lima tahun terakhirmu dicetak jadi satu struk, baris mana yang paling bikin kamu senyum malu? Reza sudah duluan.
   LAYAR: «dicetak» struk kosong keluar dari atas layar | «baris mana» satu baris berkedip | «Reza» Reza `malu` melambai

---

## Bab 12 — Bayar nanti, dua puluh tahun `[SHORT: SKIP BAB INI]`
*TAHUN 5, sebulan kemudian. Peta → rumah baru → konter → warung → rumah baru malam. Nada: lucu lagi. Skor 4 : 4 → 5 : 4 → 5 : 5 → 6 : 5.*

*(jembatan)* Cicilan terakhir itu jatuh tempo sebulan kemudian, tepat di hari Arif menerima kunci rumah dan mengundang Reza paling dulu.
   LAYAR: «jatuh tempo» kalender berputar satu bulan, satu tanggal dilingkari (`tick`) | «kunci» peta siang, gapura PERUMAHAN, Arif TAHUN 5 `kunci` di depan rumah, papan TERJUAL, skor 5 : 4 (KUNCI RUMAH) | «mengundang» pintu dibuka, lampu teras menyala | «Reza» Reza TAHUN 5 berjalan masuk, bingkai sama persis dengan hook
1. Jadi Reza menumpang wai fai dan membayarnya di depan pagar. Lunas. Semenit kemudian ha pe-nya mati.
   LAYAR: «wai fai» KOTAK Reza: Numpang wifi, ya! | «membayarnya» HP retak, TEKS: CICILAN TERAKHIR 400 RIBU (label ilustrasi) | «Lunas» stiker lunas, konfeti (`success`) | «Semenit» jam maju satu menit (`tick`) | «mati» prop HP mati (`buzz`)
2. Mereka diam sebentar, menghormati ha pe yang baru jadi milik Reza sepenuhnya selama enam puluh detik.
   LAYAR: «diam» keduanya menunduk, `jangkrik` | «menghormati» HP mati diletakkan di samping pot bunga | «enam puluh» TEKS: MILIK SENDIRI: 60 DETIK
3. Skornya lima banding empat untuk menabung dan Arif hampir bersorak, sampai dia ingat rumah ini juga dicicil. Dua puluh tahun.
   LAYAR: «Skornya» papan skor besar NABUNG 5 : 4 BAYAR NANTI | «bersorak» Arif `senang` membeku di udara | «dicicil» kartu ±977 RIBU SEBULAN (label ilustrasi) | «Dua puluh» skor berubah 5 : 5 (`stamp`), Tombol imut melambai dari balik pagar
4. Ternyata Arif juga bayar nanti. Bedanya, rumah itu dia butuhkan, cicilannya muat, dan kalau gentengnya bocor Bendahara masih berisi.
   LAYAR: «Arif juga» wajah besar Arif TAHUN 5 `lega` | «dia butuhkan» chip BUTUH | «muat» kotak SISA 1 JUTA dari Bab 4, balok 977 RIBU masuk pas (`success`) | «Bendahara» Bendahara `bangga` di jendela, label SISA TABUNGAN 8 JUTA
5. Karena ha pe-nya mati, pulangnya Reza lewat konter. Tombol kecil itu melambai lagi, dan jari Reza maju pelan-pelan.
   LAYAR: «mati» HP mati di saku Reza, peta sore | «konter» konter HP, HP baru bersinar persis seperti BULAN 1 | «melambai» Tombol imut `merayu`, KOTAK Tombol: Kangen, Kak? | «maju» wajah besar Reza TAHUN 5, musik menegang | «pelan-pelan» layar berhenti
6. Di detik terakhir dia belok ke warung sebelah, lalu keluar membawa celengan ayam, tunai. Isinya baru lima puluh ribu, tapi skornya jadi enam lima.
   LAYAR: «detik terakhir» jari berhenti sesenti dari Tombol | «belok» peta, Reza berbelok ke warung, Tombol imut `kempis` | «celengan» Reza `senang`, celengan ayam `kosong` di sampingnya | «lima puluh» koin masuk (`coin`) | «enam lima» skor akhir NABUNG 6 : 5 BAYAR NANTI, TEKS: POIN PENENTU: REZA (`success`)
7. Kalau kamu, lima tahun terakhir ini lebih mirip Arif atau Reza? Jujur di komentar, dua-duanya boleh.
   LAYAR: «Kalau kamu» Arif dan Reza TAHUN 5 berdampingan menghadap penonton | «Arif» chip ARIF | «Reza» chip REZA | «dua-duanya» Andi di tengah, `senang`
8. Oh iya, ayam baru itu juga sudah punya nama, diambil dari kata yang paling mahal seumur hidup Reza. "Cuma."
   LAYAR: «ayam baru» teras rumah baru malam, celengan baru di samping Bendahara | «punya nama» Reza menulis papan nama, tertutup badannya | «paling mahal» kilas papan konter CUMA 400 | «Cuma» papan nama CUMA terbuka (`stamp`), Bendahara `curiga` melirik adiknya, layar selesai

---

## Catatan ucapan (Gemini Charon, tanpa `--style`, dipercepat 1,2×)
- **Pola:** cerita = kalimat panjang mengalir; punchline dan ucapan tokoh = kalimat pendek berdiri sendiri. Bab 9 sengaja paling lembut.
- Kirim ke TTS hanya teks ucapan, tanpa nomor, penanda, dan baris LAYAR. Tanda kutip, titik, dan tanda tanya **dipertahankan**. Jangan memakai titik-titik (…).
- Sudah ditulis seperti diucapkan: "ha pe" = HP, "o je ka" = OJK, "ve i pe" = VIP, "wai fai" = wifi, "nol koma tiga persen" = 0,3%, "satu koma dua juta" = Rp1,2 juta, "tiga puluh lima koma lima juta" = 35,5 juta. Di layar tetap HP, OJK, VIP, dan angka.
- "Paylater" dibaca "pei-leter". Bila Charon salah, tulis "peyleter" untuk TTS saja. Muncul di Bab 5.
- "Nanti." (Bab 9 baris 5) dan "Cuma." (Bab 12 baris 8) harus terdengar terpisah dan tenang. Bila menempel, buat ulang baris itu saja.
- "Jangan telat makan, ya." dibaca biasa, jangan didramatisir.

## Catatan fakta (rinci di `paylater-2.riset.md`)
- Bab 4 baris 4 → **F4** (patokan cicilan 30%).
- Bab 5 baris 2 → **F1** (35,5 juta rekening paylater bank, Okt 2026).
- Bab 7 baris 3 → **F3** (SEOJK 19/2025: batas 0,3% per hari, pinjaman online resmi, konsumtif sampai 6 bulan) + hitungan **H5**.
- Bab 10 baris 4 → **F5** (riwayat kredit salah satu pertimbangan).
- Bab 10 penutup short → **F6** (iDebKu gratis).
- Semua angka uang lain = ilustrasi, hitungannya di bagian **H1–H6**.

## Aset dan suara
- Latar, tokoh, prop, dan stiker diambil dari kedua lembar aset. **Tidak ada tokoh atau latar baru yang wajib.**
- **Disusun dari aset lama:** foto konser dan jemuran (Bab 5) dari latar kamar + lampu warna; gundukan selimut + dua sepatu (Bab 6); motor didorong = tokoh `jalan` + prop motor (Bab 8); Andi dan ban = sprite `andi` + ban dari latar bengkel (Bab 8, 11); kalender tanggal lewat = prop kalender TANGGAL TUA berlipat (Bab 10); celengan Reza = `pl_celengan` diletakkan di sampingnya, karena pose menggendong hanya ada untuk Arif (Bab 12).
- **Prop kecil baru (teks saja):** papan nama BENDAHARA dan CUMA, stempel BELUM LUNAS, struk pendek Andi, amplop polos untuk uang Ibu, layar HP besar berisi foto konser dan daftar kontak, nota bengkel 3 JUTA, kotak SISA 1 JUTA.
- **Jangan bocorkan lelucon:** wajah Tombol belum terlihat di Bab 2; lubang kedua belum masuk bingkai sebelum baris 2 Bab 7; nama CUMA tertutup sampai kata terakhir.
- HP retak bertahap: utuh (Bab 3–5) → retak pertama (6) → retak penuh (8 dan seterusnya) → mati (12).
- SFX semua ada di pustaka bersama. Musik sinetron Bab 8 cukup `dengung` + `stamp`.

## Statistik ucapan (dihitung skrip)
- Seluruh ucapan (long + short): 96 baris, rata-rata 116, terpendek 31, terpanjang 174 huruf; total 11159 huruf.
- Long saja: 76 baris, total **8887 huruf ucapan**.
- Tempo 58,9 ms/huruf (patokan rekaman Charon di naskah Sekolah Libur) + 0,6 dtk per baris + jeda antarbab ±0,8 dtk (draf sebelumnya 1,8; sekarang satu cerita tanpa jeda bab) → **long ±9,6 menit**.

| Bab | Baris (long) | Huruf | Long ±dtk | Short ±dtk |
|---|---|---|---|---|
| 1 | 3 | 224 | 15 | - |
| 2 | 5 | 595 | 38 | - |
| 3 | 6 | 677 | 43 | 51 |
| 4 | 6 | 688 | 44 | 51 |
| 5 | 7 | 805 | 52 | 55 |
| 6 | 7 | 830 | 53 | 57 |
| 7 | 7 | 809 | 52 | 55 |
| 8 | 6 | 738 | 47 | 54 |
| 9 | 7 | 755 | 49 | 53 |
| 10 | 6 | 800 | 51 | 55 |
| 11 | 7 | 918 | 58 | 55 |
| 12 | 9 | 1048 | 67 | - |
