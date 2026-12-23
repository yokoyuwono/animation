# Review: Andaikan Sekolah Libur Setahun

## Cek lembar aset (commit ffcddfe) — 2026-12-22 — PERBAIKI
1. [WAJIB] Raka "memeluk seragam" dan "kangen, gengsi" (`src/sprites-sekolah.js:187` pose `peluk` dan `:290` benda `seragam`) — rompi biru menempel lurus di seluruh badan, dari leher sampai lutut, lalu kaki telanjang di bawahnya. Di 390 px terbaca seperti Raka MEMAKAI celemek/terusan, bukan memeluk seragam. Padahal ini gambar kunci twist hook (contoh b). → Seragam dimiringkan dan lebih kecil dari badan; gantungan baju atau kerah terlihat di samping pipi; satu lengan putih seragam menjuntai keluar dari pelukan; kaos kuning dan celana pendek Raka tetap terlihat di kedua sisi.
2. [WAJIB] Tunik tokoh berkerudung (`src/sprites-sekolah.js:20` Naya baju main, `:34` murid_d baju main, motif di `:263`) — di bawah kerudung hanya tersisa pita sempit berwarna mirip kulit (krem dan salmon) dengan satu titik gelap di tengah. Di 390 px terbaca seperti perut terbuka dengan pusar, paling parah murid_d. Tidak pantas untuk tokoh berkerudung, dan Naya tokoh utama. → Hapus titik kancing tunggal, ganti warna tunik yang jauh dari warna kulit (mis. biru muda, hijau, atau putih bergaris), dan panjangkan tunik menutupi atas rok dengan keliman yang jelas. Terapkan hapus titik juga ke ortu_b.
3. [WAJIB] Lengan pendek yang menyilang di depan perut (`:180` pose `demo`, juga `:173` `bosan` dan `:176` `haru`) — lengan bawah jadi pita kulit selebar badan tepat di atas pinggang, tanpa garis tepi, sehingga terbaca seperti perut terbuka. Paling jelas: ortu_a dan Bu Lastri saat demo (keduanya di hook, contoh b). Juga kena: ortu_c demo; ortu_a, Mang Ujang, Pak Jaya, Raka seragam, murid laki-laki saat bosan/haru. Cacat yang sama pernah WAJIB di Baca Pikiran (Bu Wati). → Naikkan lengan 2–3 sel supaya kain baju terlihat di bawahnya, dan beri garis tepi gelap di atas dan bawah lengan. Khusus demo: kedua tangan menggenggam tongkat di sisi kanan, tidak melintang penuh.
4. [WAJIB] Pak Jaya memukul bel (`:661` `sl_jaya_bel`, `:184–185`) — (i) bingkai 0 dan 2 menangis, bingkai 1 tersenyum biasa, jadi wajahnya berkedip nangis–senyum di setiap pukulan; (ii) palu mengenai tiang kayu, bukan bel (contoh "Lapangan saat LIBUR"). Ini inti haru cerita. → Pakai satu ekspresi di semua bingkai dan sediakan dua varian (biasa dan haru). Palu digambar melewati depan tiang sampai menyentuh bibir bel, atau ganti dengan menarik tali bel.
5. [WAJIB] Atap rumah Raka di peta (`:614`, dua `P.rect` abu-abu) — antena digambar sebagai satu tiang dan satu palang, jadi terlihat seperti salib. Peta ini muncul di semua bab dan bisa ditafsirkan soal agama. → Jadikan antena TV jelas (3–4 palang makin pendek, berdiri di puncak atap) atau hapus.
6. [SARAN, kerjakan sekalian] Jadwal Naya "06 KUCING PIKET" (`:434`, catatan Naya `:41`, dan tabel tokoh di konsep) — ya, lebih baik Jago. Tidak ada kucing di aset, kucing sudah identik dengan Oyen (Baca Pikiran), dan Jago nyambung: bangun jam 5, lalu piket jam 6, lalu diabsen di papan "AYAM: 1". → Tulis "JAGO PIKET".
7. [SARAN] Dodo — berdiri, duduk, dan "hadir/hadir duduk" nyaris sama, karena jubah melebar sampai tanah dan kaki hanya terlihat ±3 sel. Di contoh c ia tampak duduk di ambang pintu. → Jubah berdiri cukup sampai pinggul (`:198` dst.), kaki 2–3 sel lebih panjang.
8. [SARAN] Cilok menatap — mata cilok sudah ada di etalase gerobak (`:466`) dan kantin peta (`:617`), termasuk saat kantin ramai, jadi punchline "cilok menatap balik" bocor. → Etalase polos saat SEKOLAH; mata muncul hanya saat LIBUR.
9. [SARAN] Peta — kaki Pak Jaya tertutup atap, jadi ia tampak berdiri di atap rumah Raka (`tools/aset-sekolah-libur.html:107`). → Taruh di depan gerbang sekolah, sesuai perannya.
10. [SARAN] Contoh b — papan BUKA SEKOLAH! paling rendah, menempel ke KAMI MENYERAH, dan menutup gelung Bu Lastri. Tanda "!" dan huruf H juga menempel ke garis tepi papan (`:413`). → Beri jarak 3 sel di dalam papan; papan Bu Lastri dibuat paling tinggi karena ini pesan utama.
11. [SARAN] Contoh c — "CUMA NYOBA." berada di kiri, jadi jawabannya terbaca sebelum pertanyaan. → Saat animasi munculkan bergantian, atau tukar posisi Raka dan Dodo.
12. [SARAN] Label BULAN 3 memakai biru tua (warna sisi SEKOLAH), padahal masih LIBUR. → Kuning pudar seperti spanduknya.
13. [SARAN] Kacamata Naya bulat di wajah besar, kotak di badan. → Potong sudut bingkainya 1 sel.
14. [SARAN] Kelas terisi — sisa sepatu murid terlihat sebagai titik-titik di bawah meja. → Tutup, atau gambar sepatunya utuh di lantai.
15. [SARAN] Belum ada untuk momen di konsep: Raka memanjat pagar (momen 8) dan sopir angkot (momen 6, uang jajan menghidupi banyak orang). → Putuskan sebelum naskah: tambah pose/figuran, atau ubah momennya.

Lolos:
- Kelengkapan: 8 tokoh konsep, 2 versi seragam, 4 murid (seragam dan baju main), 3 orang tua. Semua punya diam/jalan/lari/duduk, 5 ekspresi, wajah besar tokoh utama. Tempat konsep ada di peta; interior warnet tidak ada, dan konsep memang tidak memintanya. Prop dan 8 stiker lengkap.
- Hook HARI 1 → BULAN 3 langsung terbaca di 390 px: gerbang dan spanduk sama, lalu pudar, bersarang laba-laba, rumput liar, orang tua menggantikan murid. Setelah butir 1–3 beres, pasangan ini kuat.
- Lucu dan dekat: cilok menumpuk dengan mata, daftar tugas ("cuci piring" tiga kali, "beli garam lagi"), kalender Minggu semua, "PR dikumpulkan / ya, semuanya / iya, kamu juga", "Hari Senin" dicoret jadi "tahun depan", absen boneka dan ayam. Contoh a–d terbaca tanpa keterangan.
- 5 ekspresi jelas berbeda di 390 px, untuk badan dan wajah besar. Tokoh konsisten antara badan, peta, dan wajah besar (kecuali butir 13).
- Pakaian (selain butir 2 dan 3): rok tetap sampai mata kaki saat lari/sorak/duduk, kerudung utuh di semua pose, tidak ada tangan ketiga, tidak ada gestur telunjuk. Jubah lari Dodo utuh; tumpang tindihnya hanya di tata letak lembar tokoh.
- Teks tidak terpotong, ekor kotak ucapan mengarah ke pembicara yang benar.
- Etika: orang tua digambar lelah dan sayang, bukan bodoh; Mang Ujang dan Pak Jaya hangat. Tanpa merek, logo, atau lambang instansi. Topi Pak Jaya berlencana matahari polos dengan seragam putih–biru umum. Bendera hanya berkibar di adegan upacara.
- Identitas beda dari Baca Pikiran: biru tua–kuning–koral, tokoh dan siluet baru, ayam bukan kucing.
- Mesin: `src/engine.js` aman. Bab-1 `tanpa-nyamuk`, `baca-pikiran`, `tanpa-gunung-api` mesin lama vs baru: 0 tekstur bernama yang berbeda, 0 kunci sl_ termuat, 0 galat. Uji `sekolah: true`: 1.936 tekstur sl_, 0 kosong, 0 galat.

Dicek: kedua lembar per bagian pada ukuran penuh (perbesaran 2–4x), simulasi 390 px untuk contoh a–d, 9 adegan dekat, dan semua ekspresi; seluruh pose tokoh dan figuran, termasuk yang tidak tampil di lembar, kecuali murid_c; playwright tiga cerita lama. Belum dicek: gerak sebenarnya di video dan bingkai 9:16, karena belum ada naskah.

## Cek ulang lembar aset (commit bd80b60) — 2026-12-22 — LULUS
Lima WAJIB selesai, dicek pada ukuran penuh dan 390 px:
- 1 ✔ Raka memeluk seragam: seragam miring di samping badan, gantungan dan lengan putihnya terlihat, kaos kuning dan celana pendek Raka utuh. Di 390 px langsung terbaca sebagai seragam yang dipeluk.
- 2 ✔ Tunik Naya biru muda dan murid_d hijau, panjang menutupi atas rok, titik kancing hilang. Tidak lagi terbaca sebagai kulit. ortu_b juga beres.
- 3 ✔ Demo: lengan bergaris tepi dan naik, kain baju terlihat di bawahnya. Bosan jadi berkacak pinggang, haru jadi tangan di dada. Berlaku di semua tokoh berlengan pendek.
- 4 ✔ Pak Jaya: palu melewati depan tiang sampai bibir bel, satu ekspresi di semua bingkai, ada varian biasa dan haru.
- 5 ✔ Antena di atap rumah Raka dihapus.

SARAN lama 6–15 ✔ semua dikerjakan: JAGO PIKET (prop, catatan, konsep), Dodo berdiri vs bersila jelas beda, cilok bermata hanya saat LIBUR, Pak Jaya di samping gerbang, BUKA SEKOLAH! paling tinggi, urutan ucapan contoh c, label BULAN 3 kuning pudar, kacamata Naya bulat, kolong meja bersih, pose dan figuran tambahan.

Aset tambahan ✔ Memanjat pagar terbaca di 390 px; kerudung utuh, rok mengikuti lutut dengan celana panjang di dalamnya, tidak ada kulit terbuka. Angkot PENUH vs KOSONG dan dua pangkalan jelas berlawanan ("tarif pelajar: senyum" lucu dan hangat). Murid_c lengkap tanpa cacat.

Sisa, tidak menahan persetujuan:
1. [SARAN, prioritas: sebelum bab angkot dianimasikan] Sopir angkot (`src/sprites-sekolah.js:27`, topi `rimba` `:114`) — pinggiran topi jerami sangat lebar + kumis hitam tebal membuatnya terbaca seperti karikatur orang Meksiko bertopi sombrero, bukan sopir angkot kampung. → Ganti topi pet kain atau topi rimba berpinggiran sempit warna gelap, tipiskan kumis, tambah handuk kecil di bahu.
2. [SARAN] Penumpang angkot PENUH — murid di pintu tidak punya kaki (badan berhenti di atas jok), dan mata dua murid laki-laki menyatu dengan poni. → Tambah celana abu-abu dan sepatu, turunkan mata 1 sel.
3. [SARAN] Lari B tokoh berlengan panjang (Naya, murid_d baju main) — tersisa satu titik hitam lepas di atas garis lengan. → Hapus.
4. [SARAN] Dodo bosan/haru — ujung jubah kanan tersisa sebagai duri kecil di siku. → Potong atau lebarkan seperti sisi kiri.

Dicek: potongan kedua PNG baru (contoh b–d, peta, 12 adegan dekat, prop, tokoh yang berubah, panjat, figuran, murid_c), simulasi 390 px untuk contoh b dan adegan baru, dan seluruh pose murid_c, murid_d, Dodo, Raka, Mang Ujang. Uji mesin `sekolah: true`: 2.140 tekstur sl_, 0 kosong, 0 galat; `src/engine.js` tidak berubah sejak cek pertama. Belum dicek: pose sopir yang tidak tampil di lembar, gerak di video, dan bingkai 9:16.

## Gerbang A (naskah draf 1, commit a756b94) — 2026-12-22 — PERBAIKI
**Skor hook Bab 1: 8/10**, setara patokan Baca Pikiran draf 3. Kejadian langsung terlihat, untung dan ancamannya jelas, twist-nya lebih besar dari premis. Kurangnya: ±17 dtk (standar ±10–15) dan "orang tuanya" di baris 1 rancu.

| Pembuka short | Skor | Catatan |
|---|---|---|
| 3 Pakai paruh | 7 | Teka-tekinya bagus, tetapi gambarnya membocorkan jawaban (WAJIB 3) |
| 4 Mumpung libur | 8 | Dekat dengan penonton |
| 5 Hari Minggu | 6,5 | Paling lemah: "kabar buruk" menjelaskan, belum memancing (SARAN 4) |
| 6 Muridnya tiga | 8,5 | |
| 7 Ambil anak kami | 9 | Paling kuat |
| 8 Cilok menatap | 8,5 | |
| 9 Seragam di kamar | 7,5 | Lihat SARAN 4 |
| 10 Mereka mau masuk | 8,5 | |
| 11 Bel | 7 | Pertanyaannya "siapa", habis terjawab di detik ke-8 (SARAN 4) |

**WAJIB**
1. [WAJIB] Bab 10 baris 3 + kartu 51% — arti angka 51% tidak bisa dipastikan. Di slide UNICEF kolomnya bercampur, basis respondennya tertulis dua versi (4.016 dan 1.016), dan "kangen teman" tidak muncul di cuplikan siaran persnya. Angka yang disebut siaran pers UNICEF 16 Juni 2020 adalah **87% ingin segera kembali ke sekolah**. → **"Waktu sekolah ditutup saat pandemi, hampir sembilan dari sepuluh murid dalam jajak pendapat Unisef ingin cepat balik ke sekolah. Bukan karena kangen ulangan."** LAYAR: kartu **87% INGIN SEGERA KEMBALI** (label: U-Report UNICEF Indonesia, Juni 2020), pemicu «sembilan dari sepuluh». Perbarui F5 di riset. Pilihan lain: potong baris ini, sebab Bab 9 sudah punya fakta pandemi dan baris 2 menyambung mulus ke baris 4.
2. [WAJIB] Bab 12 baris 2 — Bimo berhenti sekolah karena membantu ibunya (Bab 9), lalu di Bab 12 bangkunya "terisi lagi" tanpa sebab. Masalah paling serius di cerita ini jadi terkesan selesai hanya karena bel dan cilok. → **"Yang paling dulu sampai di gerbang malah Raka, lalu Bimo, yang sekarang jaga warnetnya sore saja, dan cilok Mang Ujang habis sebelum sempat menatap siapa-siapa."** TEKS "MULAI DARI AWAL, PELAN-PELAN" tetap.
3. [WAJIB] Bab 3 pembuka short, LAYAR — wajah besar Jago sudah memenuhi layar di kata pertama, jadi "Pakai paruh" tidak mengejutkan lagi. Ini melanggar aturan naskah sendiri ("supaya leluconnya tidak bocor"). Ucapannya tidak perlu diubah. → LAYAR: **«Satu warga» siluet gelap di balik gorden kamar Raka, label WARGA KAMPUNG, spanduk LIBUR 1 TAHUN | «tidak setuju» TEKS: TIDAK SETUJU (`stamp`) | «jam lima» weker menunjuk jam lima | «Pakai paruh» gorden tersibak, wajah besar Jago `kokok`, layar bergetar.**

**SARAN**, urut dari yang paling berpengaruh:
1. [SARAN, utama] Bayaran hook — jawabannya bocor di Bab 5 baris 4 ("Minggu itu enak karena ada hari Senin"), lalu Bab 12 mengulang gagasan yang sama secara abstrak tanpa menyentuh seragamnya. Bab 5 baris 4 → **"Malamnya Raka menatap kalender yang isinya Minggu semua, dan untuk pertama kali dalam hidupnya, dia mencari hari Senin."** Bab 12 baris 4 → **"Jadi kenapa si juara rebahan memeluk seragamnya? Karena di situ ada hari Senin, ada bel istirahat, dan ada Bimo. Libur cuma enak kalau ada tempat untuk kembali."** (sekaligus membayar Bab 5, 9, dan 11)
2. [SARAN, utama] Tidak ada ha pe sama sekali. Penonton 13–24 tahun pasti bertanya, setahun libur kok tidak scroll? Bab 5 jembatan → **"Genap sebulan libur, tidur sudah bosan, video di ha pe sudah habis sampai cara pasang genteng, dan kalender di kamar Raka ikut-ikutan rusak."** LAYAR: TEKS **VIDEO TERAKHIR: CARA PASANG GENTENG**; sprite `phone` lama tersedia.
3. [SARAN] Bab 5 baris 2 — "Hari libur." mudah ditebak. → **"… temannya menjawab mantap. "Siang.""**
4. [SARAN] Pembuka short — kesembilannya memakai pola yang sama (penjelasan panjang, lalu potongan pendek). Tiga ini juga di bawah 8, ambang lulus hook short di Gerbang B, jadi lebih murah diganti sekarang:
   - Bab 5 → **"Kalender di kamar ini isinya hari Minggu semua. Kedengarannya seperti surga, sampai kamu tinggal di dalamnya sebulan penuh."**
   - Bab 9 → **"Anak paling susah bangun sekampung ketahuan memakai seragam lengkap. Padahal sekolahnya masih libur lima bulan lagi."** Bila kalimat lama dipakai, jangan tampilkan kamar sebelum "Di kamarnya sendiri".
   - Bab 11 → **"Sekolah ini kosong sembilan bulan, tapi belnya tetap berbunyi setiap jam. Hari ini ada yang berani bertanya kenapa."** (terbayar tepat di baris 5)
5. [SARAN] Bab 2 baris 3 — liburnya satu sekolah atau se-Indonesia? Hook dan spanduk hanya satu gerbang, tiba-tiba 40 juta murid. → **"Ternyata satu Indonesia ikut libur, jadi sekitar empat puluh juta murid tidur lagi, kecuali Naya si ranking satu, yang baru selesai menyusun jadwal setahun."** Kartu: ±40 JUTA MURID **TERCATAT DI DAPODIK**.
6. [SARAN] Bab 9 baris 4 — bila hanya didengar, kutipannya bisa dikira ucapan Raka; "bukan sekolahnya, tapi" juga memanjangkan. → **"Yang bikin Raka kangen ternyata Bimo, teman sebangkunya, yang sekarang jaga warnet demi membantu ibunya. Kata Bimo pelan, "kayaknya aku tidak balik sekolah lagi.""**
7. [SARAN] Bab 8 baris 3 — "biaya sekolah" bisa dikira SPP. Yang dihitung BPS adalah pengeluaran keluarga, termasuk uang saku. → **"Uang jajan kelihatannya receh, padahal menurut data be pe es, hampir tiga perempat pengeluaran sekolah anak habis untuk uang saku dan ongkos."** Kartu: **PENGELUARAN SEKOLAH ANAK, SD–SMA**.
8. [SARAN] Bab 9 baris 3 dan Bab 10 baris 3, LAYAR — papan "HARI SENIN" dicoret "TAHUN DEPAN" adalah lelucon, dan Bab 10 memakai stiker gabut, padahal keduanya bicara pandemi sungguhan. → Kamera di meja berdebu, papan tidak masuk bingkai, tanpa stiker.
9. [SARAN] Bab 1 baris 1 — "orang tuanya" milik siapa? → **"Satu sekolah sorak "libur setahun!", dan yang loncat paling tinggi malah para orang tua."** Di Bab 2 baris 2 LAYAR hanya murid yang sorak, jadi janji ini tidak terlihat lagi: tambah Bu Lastri `sorak`.
10. [SARAN] Bab 7 baris 1 — "nilai eks" bisa terdengar seperti mantan. → **"Awalnya Bu Lastri cuma menemani anaknya belajar matematika, lalu …"**
11. [SARAN] Bab 7 baris 4 — di short, lima dari enam baris berakhir potongan pendek. → **"… dan di barisan belakang Raka memeluk seragamnya, katanya kedinginan."**
12. [SARAN] Bab 9 jembatan — "lemari yang lama tidak dia sentuh" bertabrakan dengan Bulan 3, saat seragamnya dipeluk. → **"Bulan ketujuh, rebahan sudah tidak ada rasanya, dan Raka membuka lemari yang tidak dia sentuh sejak hari demo itu."**
13. [SARAN] Bab 11 baris 2 — urutan kata janggal. → **"Waktu menoleh, dia melihat lima kepala di jendela kelas, dan untuk pemanjat pagar tugasnya sudah jelas. Tiup peluit."**
14. [SARAN] Bab 11 baris 3 — belum ada gambar peluit di bibir. LAYAR sudah menyiasati lewat wajah murid, tetapi ini titik balik cerita. → Minta Vino satu wajah besar Pak Jaya dengan peluit di bibir.
15. [SARAN, untuk Vino] Bab 6: foto keluarga Raka tergantung di latar `ruang` yang dipakai sebagai rumah Naya, tutupi dengan papan SEKOLAH NAYA. Bab 6 pembuka short: Dodo, beruang, dan Jago baru terlihat di «manusia». Bab 10 baris 4: `kelas_debu` tidak punya pintu, Bimo masuk dari tepi layar. Bab 11–12: `sl_pagar_buka_top` tidak berspanduk, tempelkan spanduk karena lelucon Pak Jaya bergantung padanya. Tiap short perlu label nama saat tokoh pertama muncul (Raka di Bab 3, 5, 9).

**Fakta**
| Klaim | Hasil |
|---|---|
| F1 ±40 juta murid (Dapodik) | Cocok dengan siaran pers Kemendikdasmen 3 Feb 2026. Sebut "tercatat di Dapodik" di kartu, karena cakupan madrasah belum jelas |
| F2 jam tubuh ayam jago | Kuat (Shimmura & Yoshimura 2013, Universitas Nagoya) |
| F3 74,4% uang saku + ongkos | Boleh dipakai dengan kata "pengeluaran" (SARAN 7). Katadata (SD–SMA 74,4%) sejalan dengan Suara Surabaya yang mengutip BPS (SMA 50,98% + 22,11% = 73,1%). Tabel BPS belum terlihat |
| F4 ±11 bulan, kelas 4 SD | Kuat. Abstrak Bank Dunia 2024: 10,6 bulan bahasa, 11 bulan matematika; "kelas 4" dari paparan Bank Dunia Juni 2023 |
| F5 51% kangen teman | **Buang**, ganti 87% (WAJIB 1) |

Semua dicek dari cuplikan pencarian. Situs UNICEF, BPS, Katadata, Bank Dunia, dan Kemendikdasmen diblokir jaringan sesi ini, jadi dokumennya belum pernah dibuka. Buka F3 dan F5 sekali sebelum publikasi.

**Jawaban fokus**
- Lucu: paling kuat "Selama tiga detik.", "Atau Kamis.", "Dia membalik kertasnya.", "Dua puluh satu kokok.", "Sepuluh menit kemudian dia kangen.", dan "Kapan libur?". "Cuma lewat" tiga kali di Bab 10 tetap jalan karena tiap kali orangnya berganti dan yang terakhir Bimo.
- Taruhan naik tiap bab: nyaman → repot → bosan → sepi → kacau → nafkah orang → Bimo berhenti → kembali. Haru Bab 11 terasa; "saya takut kalian tidak kembali" adalah kalimat terbaik naskah ini, jangan diubah.
- Bab 9 menyampaikan pandemi dan Bimo dengan hormat: tanpa ejekan, tanpa menyalahkan. Yang kurang hanya penyelesaiannya (WAJIB 2) dan papan lelucon (SARAN 8).

Bila perlu lebih pendek, potong berurutan: Bab 10 baris 3 (±8 dtk, sekaligus menutup WAJIB 1), Bab 8 baris 3 (±10 dtk), Bab 3 baris 3 (±8 dtk) → total ±26 dtk, jadi ±7,5 menit. Jangan potong Bab 9 baris 2, karena "Ini pernah terjadi sungguhan" bergantung padanya.

Lolos: struktur 12 bab dan 9 short, jembatan, label ilustrasi, skor pojok 0:1 → 5:4 → 5:5 utuh, jam HARI 0 → SENIN runtut, pose tokoh di LAYAR ada di kode, weker rusak dan mata cilok konsisten, tanpa merek atau meme.
Dicek: baca penuh naskah, narasi, skema, riset; skrip 80 baris (naskah = narasi, maks 171 huruf, maks 2 patahan per baris, semua pemicu ada dan urut, tidak ada jeda visual > 4,2 dtk); hitung ulang long ±458 dtk ucapan → ±8,0 menit; nama pose dan latar dibanding `src/sprites-sekolah.js` dan kedua lembar aset; 10 pencarian web. Belum dicek: bunyi TTS (belum ada rekaman), SFX kokok dan bel (belum ada di pustaka).

Sumber: [Kemendikdasmen](https://www.kemendikdasmen.go.id/siaran-pers/14659-perkuat-manajemen-talenta-murid-melalui-permendikdasmen-nomor-25-tahun-2025) · [Universitas Nagoya](https://www.itbm.nagoya-u.ac.jp/en_backup/research/2013/06/how-a-rooster-knows-to-crow-at-dawn.php) · [BPS](https://www.bps.go.id/id/publication/2025/05/28/1d3b07ea55c4e8d8ce5d5859/statistik-penunjang-pendidikan-2024.html) · [Katadata](https://katadata.co.id/amp/infografik/68955a1b0672e/infografik-tren-kenaikan-biaya-pendidikan-di-indonesia/) · [Suara Surabaya](https://www.suarasurabaya.net/ekonomibisnis/2025/biaya-pendidikan-kian-tinggi-orang-tua-diminta-cermat-kelola-keuangan/) · [Bank Dunia 2024](https://openknowledge.worldbank.org/entities/publication/d95b85a8-1ca6-40d7-8e2b-8bf08ea09bb6) · [Bank Dunia Juni 2023](https://thedocs.worldbank.org/en/doc/457da45acbde48279842a1a03d7d737f-0070012023/original/IEP-June-2023-Invisible-Toll-Part-B.pdf) · [UNICEF 16 Juni 2020](https://www.unicef.org/indonesia/press-releases/new-surveys-show-how-students-are-learning-from-home) · [slide U-Report](https://www.unicef.org/indonesia/id/media/8251/file)

### Tanggapan Rina (draf 2, 2026-12-22)
WAJIB 1–3 dikerjakan. SARAN 2, 3, 4, 6, 7, 8, 10–15 dikerjakan; SARAN 1 dan 5 memakai usul Cakra dengan ubahan kecil. Yang berbeda dari usul:
- SARAN 9, ucapan Bab 1 baris 1: **tidak diambil**, karena Sutradara mengunci hook. Gantinya di LAYAR: label ORANG TUA di baris 1, dan Bu Lastri `sorak` di Bab 2 baris 2.
- SARAN 2: lelucon ha pe dipindah dari jembatan ke Bab 5 baris 2, supaya terdengar juga di versi short.
- SARAN 4, Bab 11: pembukanya dimulai dengan "Teng." supaya bunyi bel jadi pengait pertama; pertanyaan "kenapa" tetap.
- WAJIB 3: pembuka Bab 3 ikut ditulis ulang (Jago = siluet yang berdemo di jendela), jadi LAYAR-nya disesuaikan. Jago tetap baru terlihat di «pakai paruh».
- WAJIB 2: alasan Bimo kembali ditambah "gantian sama Raka"; cilok habis pindah ke baris 3.
- SARAN 7: digabung dengan baris sopir angkot (Bab 8 kini 4 baris) supaya total tidak bertambah. F3 jadi di Bab 8 baris 2.

Perubahan di luar temuan (tolong ikut dicek): Bab 4 baris 2, Bab 7 jembatan, Bab 9 baris 3, Bab 12 jembatan dan baris 7 dipadatkan tanpa mengubah isi; Bab 8 baris 1 kini berakhir "Siapa tahu."
Skrip: long 61 baris, 7.163 huruf, ±8,0 menit (±8,3 bila jedanya selama draf Baca Pikiran); short 41–52 dtk.

## Gerbang A cek ulang (naskah draf 2, commit 2f27011) — 2026-12-22 — LULUS
**Skor hook Bab 1: 8/10** (tidak berubah, hook dikunci Sutradara). Semua pembuka short kini ≥ 8, rata-rata 8,4 (sebelumnya 7,8).

| Pembuka short | Draf 1 | Draf 2 | Catatan |
|---|---|---|---|
| 3 Pakai paruh | 7 | 8,5 | "Demo di depan jendela" membuat penonton mengira manusia; Jago baru terlihat di kata terakhir |
| 5 Kalender | 6,5 | 8 | |
| 9 Seragam | 7,5 | 8 | |
| 11 Teng | 7 | 9 | Bunyi jadi pengait pertama, pertanyaan "kenapa" bertahan sampai baris 5 |

**WAJIB**
- 1 ✔ Bab 10 baris 3 memakai 87% (F5 siaran pers), kartu dan riset ikut diganti, 51% dicatat sebagai angka yang tidak dipakai.
- 2 ✔ Bimo kembali karena jaga warnetnya tinggal sore, gantian dengan Raka. Lebih baik dari usul saya: masalahnya selesai lewat teman.
- 3 ✔ Jago tidak lagi tampil di bingkai pertama (lihat catatan 2).

**Jawaban hook** ✔ Bab 5 sekarang hanya bertanya ("dia mencari hari Senin"), lalu Bab 12 menjawab dengan tiga hal yang sudah ditanam: hari Senin, bel istirahat, Bimo. Kotak MINGGU yang baru berganti SENIN di Bab 12 memperkuat bayarannya.

**Baris yang digabung/dipadatkan** ✔ Bab 4 baris 2, Bab 7 jembatan, 1, dan 4, Bab 8 baris 1, Bab 9 jembatan, 3, dan 4, Bab 12 jembatan, 2, 3, 4, dan 7: isinya utuh dan mengalir. Bab 5 baris 1 jadi lebih lucu ("menatap langit sebelum menjawab. "Siang.""). Yang masih mengganjal hanya Bab 8 baris 2.

0 WAJIB. SARAN kecil, siap diterapkan:
1. [SARAN, utama] Bab 8 baris 2 — "padahal" tidak menyambung antara Jago dan data BPS, punchline "Tidak bayar" hilang dari ucapan, dan di short Jago belum dikenalkan, jadi bila hanya didengar terdengar seperti nama orang. → **"Menurut data be pe es, hampir tiga perempat pengeluaran sekolah anak itu uang saku dan ongkos, jadi waktu sekolah libur, penumpang angkot tinggal seekor ayam. Tidak bayar."** (171 huruf, +0,4 dtk). LAYAR: **«be pe es» kilas sisi SEKOLAH, angkot PENUH, kartu PENGELUARAN SEKOLAH ANAK, SD–SMA (label kecil: BPS 2024, diolah Katadata) | «tiga perempat» batang terisi 74% (`kaching`) | «uang saku» koin mengalir ke gerobak cilok, lalu ke angkot (`coin`), label UANG SAKU + ONGKOS | «waktu sekolah libur» sapuan ke LIBUR, angkot KOSONG, sopir `tunggu` | «seekor ayam» Jago tidur di bangku pangkalan | «Tidak bayar» sopir menoleh ke Jago `bosan`, stiker gabut**
2. [SARAN] Bab 3 pembuka short, LAYAR — siluet ayam langsung dikenali dari jengger dan ekornya. → «Pagi pertama» **… gorden tertutup, di baliknya hanya bayangan samar, jengger dan ekor tidak terlihat**; «pakai paruh» **gorden tersibak: wajah besar Jago `kokok`, layar bergetar**.
3. [SARAN] Bab 5 baris 2 — tulis seperti diucapkan. → **"Skrol ha pe pun sudah mentok, …"**, pemicu LAYAR «Skrol», dan tambahkan "skrol" = scroll di Catatan ucapan.
4. [SARAN] Bab 9 — kepala bab menulis "tanpa stiker", tetapi penutup short masih memakai stiker kangen. → Tulis **"tanpa stiker, kecuali di penutup short"**.

Lolos: naskah = narasi (79 dari 79 baris), semua pemicu ada dan urut, tidak ada jeda visual > 4,2 dtk, maks 167 huruf, long ±459 dtk ucapan → ±8,0 menit, skor pojok tetap utuh, pose baru yang dipakai ada di kode (Bimo haru, Dodo panik, Bu Lastri sorak).
Aset yang masih harus dibuat: wajah besar Pak Jaya dengan peluit di bibir (Bab 11), SFX kokok dan bel.
Masih terbuka: sumber F3 dan F5 perlu dibuka sekali sebelum publikasi (situsnya diblokir di sesi ini).
Dicek: diff draf 1 → draf 2 untuk naskah, narasi, skema, dan riset; skrip hitung ulang. Bagian yang sudah lolos di draf 1 tidak diulang. Bunyi TTS belum bisa dinilai.

**Sutradara (2026-12-22):** keempat SARAN draf 2 diterapkan (Bab 8 baris 2, LAYAR short Bab 3, "Skrol", kepala Bab 9); 79 baris narasi = naskah, semua pemicu cocok.

## Gerbang B — Bab 1 (commit f986837) — 2026-12-22 — LULUS
**Skor hook: 9/10** (16:9 = 9; 9:16 = 8,5). 0 WAJIB, 6 SARAN.

**1. Hook** ✔ Bingkai 0 sudah penuh: spanduk LIBUR 1 TAHUN, murid di udara, konfeti. Dalam 3 detik kejadiannya terbaca tanpa suara. HARI 1 → BULAN 3 (6,47–6,87 dtk) memakai sudut kamera yang persis sama, jadi spanduk cerah dan pudar langsung terbanding; ini bagian terbaiknya. Pertanyaan soal Raka jelas: layar tinggal dia, label RAKA, lalu MEMELUK dan SERAGAMNYA? tepat di katanya.

**2. Sinkron** ✔ Posisi suara diukur dengan mencocokkan rekaman VO ke audio video (korelasi 0,96–0,97), awal kata dari jeda dan energi suara. Tidak ada yang mendahului secara terasa.
| Kejadian | Ucapan | Gambar |
|---|---|---|
| Kotak LIBUR SETAHUN! | 1,77 | 1,76 |
| Label ORANG TUA | "orang tuanya" ±3,9 | 3,90 (16:9) · 4,23 (9:16) |
| Loncatan tertinggi | "paling tinggi" ±5,1–5,8 | naik 4,9, puncak 5,2–5,7 |
| Papan AMBIL ANAK KAMI | 11,04 | 11,07, satu bingkai sesudahnya, kedua format |
| Kotak Ayo kita lihat! | 17,21 | ±17,23 |

**3. Tata layar** ✔ Teks hanya menimpa badan atau kaki, tidak menutupi muka, spanduk, atau papan. Spanduk dan papan utuh di kedua format (9:16 saat AMBIL: huruf L berjarak 11 px dari tepi, masih aman). Aspal di bawah garis jalan 9:16 ±18%, wajar untuk ruang tombol aplikasi. Di 390 px semua teks utama terbaca. Tidak ada bingkai macet; hitam hanya 2–3 bingkai terakhir berkas.

**4. Gerak** ✔ HARI 1 sangat hidup, irama lompat tiap tokoh berbeda, sapuan ke peta 0,2 dtk mulus dan Andi langsung bicara. Yang masih kaku: butir 1–3.

SARAN, urut dari yang paling berpengaruh:
1. [SARAN, utama] 14,5–15,7 dan 16,4–17,05 dtk, kedua format — Raka nyaris seperti foto (hanya ±1–3% area berubah), padahal ini gambar kunci pertanyaannya. → 14,6 melirik kiri, 15,1 melirik kanan (takut ketahuan), di "memeluk" 15,67 badannya mengempis sedikit seperti mendekap lebih erat, lalu satu tetes air mata jatuh ±16,5.
2. [SARAN] 10,87 dan 12,57 dtk — papan lenyap dalam satu bingkai. Sebelum AMBIL ada ±0,2 dtk tangan kosong, terasa seperti gambar hilang. → BUKA SEKOLAH dan KAMI MENYERAH turun ke bawah ±150 ms; AMBIL ANAK KAMI meredup bersama munculnya judul.
3. [SARAN] 12,7–14,1 dtk — di balik judul, 9:16 nyaris membeku (1–2% berubah), dan di 16:9 ibu berol rambut menggeser badan tanpa melangkah. → Semua orang tua sesenggukan (naik turun 1 sel, irama berbeda); ibu berol memakai gambar jalan, atau sudah berdiri di x 106 sejak awal adegan.
4. [SARAN] 4,1–6,6 dtk, 9:16 — separuh muka Raka tertutup bapak berkacamata dan Naya hampir hilang di balik ibu berkerudung, padahal Raka yang ditanyakan nanti. → Geser bapak ke x ±60 dan Raka ke x ±79, Naya ke x ±115.
5. [SARAN] 16:9 di 390 px — jam HARI 1 / BULAN 3 paling kecil di layar. → Besarkan ±1,3×.
6. [SARAN, untuk render utuh] 18,8–19,5 dtk — pudar ke hitam wajar sebagai akhir pratinjau. Pastikan tidak ikut di antara Bab 1 dan Bab 2.

Mesin: `src/engine.js` berubah, jadi dibandingkan versi lama dan baru untuk `baca-pikiran` Bab 1 (9:16), `tanpa-gunung-api` Bab 1 (16:9), `indonesia-2045` Bab 3 (9:16), 6 cuplikan tiap video: tidak ada beda yang terlihat, 0 galat.
Dicek: seluruh 586 bingkai per format (hitam, macet, perubahan piksel), lembar 0,5 dtk, bingkai demi bingkai di empat perpindahan, simulasi 390 px; `pace.js` jeda terlama 1,6 dtk; `clouds.js` 0 awan; kalimat = rekaman final; suara −14,1 LUFS, puncak −1,7 dBFS.
Belum dicek: mutu suara dan musik dengan telinga, dan bunyi SFX satu per satu.

## Gerbang B — Bab 2 (commit 45aa6f4) — 2026-12-23 — PERBAIKI
**Skor bab: 8,5/10** (16:9 = 8,5; 9:16 = 8). Skor hook Bab 1 tetap 9/10. 2 WAJIB, 7 SARAN. Kedua WAJIB kecil, cukup dirender ulang.

**Polesan Bab 1** ✔ Enam saran lama sudah beres tanpa cacat baru: Raka melirik kiri–kanan, mendekap, setetes air mata; papan turun atau meredup; orang tua sesenggukan di balik judul dan ibu berol berjalan; muka Raka dan Naya terbuka di 9:16; jam 16:9 lebih besar; tidak ada hitam di antara bab.

**1. Resep gerak hidup** ✔ kecuali penutup (WAJIB 2). Raka di kasur, dorong PR, wajah memohon, Naya, dan sorak semuanya punya gerak berurutan tiap 0,2–0,5 dtk, irama lompat berbeda-beda. Papan jadwal meredup 150 ms. Emosi ganti tepat di kata.

**2. Sambungan Bab 1→2** ✔ Bingkai 18,80 sama dengan akhir Bab 1, lalu `<< BULAN 3 → 2 → 1` dan HARI 0 di 19,47. Spanduk pudar, rumput hilang, siang jadi malam, lampu menyala, teks MINGGU MALAM. Langsung terbaca sebagai mundur; 0 bingkai hitam.

**3. Punchline** ✔ Tidak ada yang bocor. Spanduk tergulung sejak 35 dtk, tanpa tulisan. Kalender 16:9 terpotong, kata MINGGU tidak terlihat.
| Kejadian | Ucapan | Gambar |
|---|---|---|
| Buku PR mendarat | "Pe er" 26,54 | 26,53 |
| Kotak Sehari saja. | 33,21 | 33,20–33,23 |
| Spanduk terbuka | "Libur" 40,40 | 40,40 |
| Pukulan + TENG! | "bel" ±56,45–56,5 | 56,43 |
| Lapangan kosong | "Tidak ada" 58,18 | kamera menjauh dari 57,65 |

**4. Tata layar dan aset** — Kartu ±40 JUTA beserta KEMENDIKDASMEN · FEB 2026 terbaca di 390 px, kedua format. Papan jadwal Naya 9:16 utuh dan terbaca, muka Naya bebas. Kamar malam, spanduk tergulung, Raka rebahan panik, dan Raka lemas serasi dengan aset lain, tanpa cacat. Yang kurang: WAJIB 1, butir 3–4.

WAJIB:
1. [WAJIB] 32,17–32,97 dtk, 9:16 — teks SEKOLAH LIBUR melintang tepat di kedua mata Raka, padahal ini gambar wajah besar menjelang punchline. → Naikkan `muka` (y 104 → ±84) sampai dagunya di atas teks; sekaligus mengisi dinding kosong di atas kepalanya. Atau pindahkan teks ini saja ke dinding di bawah jendela.
2. [WAJIB] 57,5–61,4 dtk, kedua format — di "Tidak ada yang masuk" Pak Jaya terlihat seperti foto. Naskah animasi memang memuat dua kali menoleh (58,20 dan 59,02) dan satu kali lunglai (59,40), tetapi gambarnya nyaris simetris menghadap depan, jadi yang berubah hanya tali peluit dan kilau topi; lunglainya 4% tertelan kamera yang mundur. Mukanya juga tidak berubah di kata punchline (resep butir 2 dan 3). → Buat gambar kepala menoleh seperti `sl_raka_peluk_lirik_*`: 58,2 menoleh ke gerbang, ±59,0 ke sisi lain, lalu di "masuk" ±59,2 ganti `sl_jaya_lelah` atau `sl_jaya_haru` dengan bahu turun, sebelum tokohnya jadi kecil. Tetap pelan dan tanpa stiker; sepinya sudah pas.

SARAN, urut dari yang paling berpengaruh:
3. [SARAN, utama] 38,2–40,37 dtk, 16:9 — saat kamera naik ke spanduk, murid hanya tampak pucuk rambut di balik teks, tulisan sekolah terpotong, dan kedua ujung gulungan keluar layar, jadi 2 detik ini paling datar. → Zoom 2,3/2,6 → ±1,8/1,95 dan kamera sedikit turun, supaya gulungan utuh dan muka-muka yang mendongak terlihat.
4. [SARAN] 9:16 — ADA JAWABAN (38,3–39,1) menimpa rambut Raka, AGAK KEBANYAKAN (39,1–40,07) menimpa dada dua murid, SENIN PAGI (35,1–36,0) menutup kaki Raka sehingga ia tampak meluncur. → Turunkan teks di tiga potongan ini, atau naikkan tokoh ±8.
5. [SARAN] 59,43–60,17 dan 61,06–akhir — suara benar-benar nol, bisa disangka video bisu. → Beri angin atau sisa dengung bel yang sangat pelan (±-45 dB) sampai akhir adegan.
6. [SARAN] 27,600 dtk, kedua format — satu bingkai buku PR berdiri tegak menembus kasur sebelum menjadi rebah. → Pasang ukuran gepeng sejak prop dibuat, bukan lewat `gerak` 1 ms.
7. [SARAN] 26,6–27,5 dtk, 16:9 — rambut Raka terpotong tepi atas dan bersentuhan dengan label HARI 0, tepat di reaksi panik. → Kamera y 80 → ±76.
8. [SARAN] 46,2–47,5 dtk, 16:9 — dua murid berhenti di tepi layar: pucuk rambut tertinggal di bawah, badan terpotong di atas. → Teruskan jalannya sampai keluar (y 118 → ±128, y 24 → ±10).
9. [SARAN] 19,0–19,8 dtk — Andi menembus Dodo, lalu Dodo berdiri di atap rumah Raka dan memudar di sana. → Dodo mundur ke jalan di kiri, atau hilang ke balik rumah.

Mesin: opsi baru semuanya opsional. `indonesia-2045` Bab 3 (9:16) dan `paylater` Bab 1 (16:9), versi e77275e dan 45aa6f4, 6 cuplikan tiap video: tampilan sama (satu cuplikan hanya beda posisi kamera sesaat), 0 galat.
Dicek: 1.860 + 1.868 bingkai (hitam 0; macet terlama 0,4 dtk), lembar 0,5 dtk, bingkai demi bingkai di perpindahan dan punchline, simulasi 390 px; posisi VO dari pencocokan rekaman (korelasi 0,96–0,98); `pace.js` Bab 2 jeda terlama 1,8 dtk; `clouds.js` 0; suara −14,0 LUFS, puncak −1,7 dBFS.
Belum dicek: mutu suara, musik, dan bunyi bel dengan telinga.

## Gerbang B — Bab 3, vertikal saja (commit ef5af12) — 2026-12-23 — LULUS
**Skor long 8,5/10 · short 8,5/10** (hook short 8). 0 WAJIB, 7 SARAN. 16:9 tidak dinilai.
**Dibanding Bab 1–2:** gerak dan detail setara Bab 1 dan lebih baik daripada Bab 2 vertikal (8). Lebih kaya lelucon gambar (weker pecah berkeping, bantal, piring kosong bertahap) dan tidak ada tokoh yang membeku di punchline. Yang lebih lemah: campuran musik di satu kalimat dan kesinambungan cahaya.

**1. Resep gerak hidup** ✔ Raka bernapas, menggeliat, mengintip; Jago mendongak bergantian; emosi ganti di kata. Benda masuk dan keluar lewat gerak atau pudar.

**2. Hook short** ✔ Sampai 7,433 dtk hanya gumpalan tanpa jengger, ekor, atau paruh; Jago muncul di 7,467, tepat di "paruh". Bayangan bergerak sejak bingkai 0, kamera pindah ke weker di 2,2 dtk. Yang menahan nilai di 8: rasa "ada yang demo" baru terbaca di ±4 dtk (butir 2).

**3. Sinkron** ✔ (detik versi long; short = +2,63)
| Kejadian | Ucapan | Gambar |
|---|---|---|
| Weker dilempar | "membanting" ±7,2–7,9 | 7,50, pecah 8,15 |
| Hitungan 3 | "Selama tiga detik" ±14,1 | 14,1; 2 di 15,1; 1 di 16,1 |
| Kokok pertama | sesudah hening, narasi selesai 15,6 | 17,10 |
| Raka ambruk, CAPEK | "Capek" 40,75 | 40,73 |

**4. Tata layar dan aset** ✔ Kartu penelitian dan sumbernya terbaca di 390 px. Teks tidak menutupi mata atau mulut siapa pun. Sprite turunan (tidur panik, mengintip, menggeliat, Jago mendongak, weker rusak, gorden) serasi, tanpa cacat. Jarum weker benar menunjuk jam lima.

**5. Suara** — Weker saat narasi ±8 dB di bawah suara, aman. Dua kokok (long 17,1 dan 26,0) jatuh di jeda narasi; kokok short (7,80) hanya menyentuh ekor kata "paruh". Yang mengganggu justru musik (butir 1).

SARAN, urut dari yang paling berpengaruh:
1. [SARAN, utama] long 20,4–25,7 dtk; short 23,1–28,3 dtk — musik dan efek hanya ±4–6 dB di bawah narasi, padahal kalimat lain ±15 dB. Sebabnya `{ music: true }` di p3-2 (1060 ms) menaikkan musik ke volume penuh di tengah kalimat, melewati pengecilan otomatis. → Nyalakan musik sebelum kalimat mulai, atau buat `music: true` mengikuti volume kecil bila narasi sedang jalan. Kecilkan juga lima `tick` ketukan (vol 0,8 → ±0,45).
2. [SARAN] short 0–3 dtk — bayangan mirip boneka salju dan teks PAGI PERTAMA belum memancing. → Teks pembuka PAGI PERTAMA LIBUR, dan bayangan mengentak gorden lebih keras sejak bingkai 0.
3. [SARAN] short 7,80–9,47 dtk — Raka tidak bereaksi pada kokok, sikapnya sama sejak 6,7. → Ganti ke `sl_raka_tidur_panik` dan melonjak di 7,9.
4. [SARAN] short 7,8–8,5 dtk — KUKURUYUUUK! menimpa pucuk rambut Raka. Mukanya bebas, jadi tidak merusak. → Naikkan teks ±25 px, ke dinding di bawah jendela.
5. [SARAN] long 2–4,4 dtk — peta sudah terang seperti siang, lalu kamar kembali fajar berbintang. → Sisakan tint fajar ±0,3 di peta.
6. [SARAN] 14,1–17,1 dtk — angka 3, 2, 1 kecil untuk lelucon utama bab. → Besarkan ±2×.
7. [SARAN] long 26,0–26,4 dan 27,2–27,5 dtk — Andi masih terpotong tepi kanan saat kokok dimulai, dan lengannya menempel tepi sesudahnya. → Mulai masuk ±250 ms lebih awal, berhenti di x ±177.

Mesin: hanya dibaca, belum dibandingkan di video lama. `lempar`, `kuat`, `ukNilai`, dan `gerak` dur 0 opsional; nilai bawaan `shake` dan kartu angka tidak berubah.
Dicek: 1.341 + 1.655 bingkai (hitam hanya 2 bingkai penutup berkas, tidak ada macet ≥0,3 dtk), lembar 0,3–0,6 dtk, bingkai demi bingkai di punchline utama, simulasi 390 px; VO cocok (korelasi 0,92–0,99); `pace.js` jeda terlama 1,2 dtk; −14,0 LUFS, puncak −1,5 dBFS.
Belum dicek: mutu suara dengan telinga; perbaikan 2 WAJIB Bab 2 (belum diserahkan).

## Gerbang B cek ulang — Bab 2 & 3, vertikal (commit 7b978b6) — 2026-12-23 — Bab 2 PERBAIKI, Bab 3 LULUS
**Skor: Bab 2 = 8,5/10 · Bab 3 long = 9/10 · Bab 3 short = 9/10** (hook short 8,5). 1 WAJIB baru (satu angka, Bab 2), 3 SARAN. Detik = detik di berkas masing-masing.

**2 WAJIB Bab 2: keduanya beres**
- Teks SEKOLAH LIBUR (13,56–14,4) sekarang di dada; mata, air mata, dan mulut Raka bebas. Tetapi cara memindahkannya menimbulkan cacat baru (WAJIB di bawah).
- Pak Jaya ✔ Menoleh ke kiri di "Tidak ada" (39,6), ke kanan (40,0), lalu lunglai dengan mata sayu (40,4). Tiga sikap jelas berbeda, juga di 390 px, dan emosinya jatuh sebelum ia mengecil. Gambar barunya bersih.

**Saran utama Bab 3: keduanya beres**
- Musik p3-2 ✔ Selisih narasi terhadap musik + efek kini 13,1 dB (long) dan 12,7 dB (short), sama dengan kalimat lain (12,5–15,2); dulu 4–6.
- Raka melonjak ✔ Kokok 7,80 → mata melotot 8,00 → terlempar bersama selimut 8,07–8,27 → gemetar.

**Saran lain** ✔ Bab 2: bingkai buku tegak hilang; Dodo mundur ke kiri bersama Andi; SENIN PAGI, ADA JAWABAN, dan AGAK KEBANYAKAN tidak lagi menimpa tokoh atau gembok; ujung bab tidak bisu (±-40 sampai -53 dBFS). Bab 3: peta tetap fajar sampai masuk kamar; 3-2-1 besar; Andi utuh saat kokok; KUKURUYUUUK! bersih di dinding; pembuka short lebih jelas berkat teks PAGI PERTAMA LIBUR dan gorden yang terdorong; Jago tetap tidak bocor sebelum 7,47.

WAJIB:
1. [WAJIB] Bab 2, 12,9–16,4 dtk — badan Raka putus di tengah ruangan. Sejak `muka` naik ke y 86, tepi bawah gambar setengah badan tidak lagi tertutup tepi layar: dadanya terpotong rata di atas lantai, dan saat ia memiringkan kepala di "Sehari saja." (14,6–15,3) potongannya ikut terangkat, seperti patung dada yang melayang. Terjadi 3,5 dtk di gambar wajah terbesar bab ini. **Ini akibat usulan pertama saya di laporan lalu; usulan itu keliru.** → Pakai usulan kedua: kembalikan `muka` ke y 104 dan pindahkan teks ke dinding di atas rambut dengan opsi baru `y: ±0,6`. Teks hilang di 14,4, sebelum kotak dialog muncul di 14,6, jadi tidak bertabrakan. Bila mulutnya terasa terlalu rendah, perbesar saja gambarnya (skala 0,6 → ±0,75) asal tepi bawahnya tetap di luar layar saat miring.

SARAN:
2. [SARAN] Bab 3 short, 8,3–9,47 dtk — reaksi Raka ada di ±15% terbawah layar dan mulutnya terpotong tepi; di TikTok/Reels bagian ini tertutup caption. → Perkecil zoom ±10% atau naikkan kasur sedikit di adegan ini. Kamera jangan diturunkan: jengger Jago sudah dekat tepi atas.
3. [SARAN] Bab 3 short, 0,3–2,1 dtk — potongan gorden yang terdorong ikut mengangkat batang gordennya, sehingga tampak seperti balok meloncat. → Pisahkan batangnya, atau dorong ke samping/miring, bukan ke atas.
4. [SARAN, opsional] Bayangan short masih mirip botol labu. Aman untuk rahasianya, jadi tidak perlu diubah bila waktunya sempit.

Mesin: `musikIkut`, `y`, `besar`, `lempar`, `kuat`, dan `ukNilai` opsional. `indonesia-2045` Bab 3 dan `baca-pikiran` Bab 1 (9:16), mesin 45aa6f4 lawan 7b978b6, 6 cuplikan tiap video: tampilan sama, 0 galat. Ini menutup catatan "belum dibandingkan" di laporan Bab 3.
Dicek: 1.311 + 1.341 + 1.655 bingkai (hitam hanya 2 bingkai penutup, tidak ada macet ≥0,3 dtk), lembar rapat dan simulasi 390 px di semua bagian yang berubah; posisi VO cocok (korelasi 0,97–0,99); −14,0 s.d. −14,1 LUFS, puncak −1,5 dBFS; `pace.js` jeda terlama 1,5 dtk; `clouds.js` 0.
Belum dicek: mutu suara dan dengung baru dengan telinga; 16:9 (Bab 2 yang diperbarui dan Bab 3).

## Gerbang B cek akhir — Bab 2 & 3, vertikal (commit 5d4e178) — 2026-12-23 — LULUS
**Skor: Bab 2 = 9/10 · Bab 3 short = 9/10** (hook 8,5) · Bab 3 long tetap 9/10 (tidak berubah). 0 WAJIB, 0 SARAN untuk vertikal.
- Bab 2, 12,9–16,4 dtk ✔ Badan Raka menyambung sampai tepi bawah layar, juga saat ia miring (14,6–15,3). SEKOLAH LIBUR ada di dinding di atas rambut (13,56–14,4) dan hilang sebelum kotak "Sehari saja." muncul; kotaknya utuh dan tidak menutup rambut.
- Bab 3 short, 0–2,2 dtk ✔ Gorden melebar ke samping, batangnya diam. Bayangan tetap tidak membocorkan Jago.
- Bab 3 short, 7,4–9,5 dtk ✔ Muka panik Raka utuh dan naik ke ±67–85% tinggi layar (dulu 85–100%, terpotong). KUKURUYUUUK! bersih di dinding; saat Raka melonjak (8,07–8,17) pucuk rambutnya hanya menyentuh garis tepi teks, mukanya bebas. Jago tetap muncul di 7,47.

**Catatan untuk 16:9 nanti:** Bab 2, kata LIBUR menutupi dagu Raka ±0,8 dtk (32,17–32,97 di render bab1-2 lama; kode 16:9-nya belum berubah). Mata dan mulut bebas. → Geser teks ke kiri, atau pakai `y` supaya jatuh di bawah dagu.

Dicek: hanya bagian yang berubah, lembar 0,1–0,17 dtk dan simulasi 330 px; kedua berkas 1.311 + 1.655 bingkai: hitam hanya 2 bingkai penutup, tidak ada macet ≥0,3 dtk, −14,0/−14,1 LUFS, puncak −1,6 dBFS.
Belum dicek: suara dengan telinga; 16:9.

## Gerbang B — Bab 4, 5, 6 vertikal (commit 70a8436) — 2026-12-23 — Bab 4 LULUS, Bab 5 & 6 PERBAIKI
| Video | Hasil | Skor | Hook short |
|---|---|---|---|
| Bab 4 long | LULUS | 9 | |
| Bab 4 short | LULUS | 9 | 9 |
| Bab 5 long | LULUS | 8,5 | |
| Bab 5 short | PERBAIKI (1) | 8,5 | 8 |
| Bab 6 long | PERBAIKI (1) | 8 | |
| Bab 6 short | PERBAIKI (1) | 8 | 9 |

16:9 tidak dinilai. Semua WAJIB soal tata letak, bukan gerak atau cerita. Detik = detik di berkas masing-masing.

**Yang sudah baik** ✔ Resep gerak hidup jalan: Dodo berputar mengelilingi Raka, Jago lewat di tengah lomba diam, beruang diam justru jadi leluconnya. LAYAR naskah diikuti; tambahan (Raka mengintip di balik atap, anak yang ketiduran) memperkuat. Lelucon tidak bocor:
| Punchline | Ucapan | Gambar |
|---|---|---|
| Mumpung libur (B4 long) | 5,85 | kotak 5,90 |
| Halaman 2 (B4 long) | "membalik" ±40 | dibalik 40,2–40,3 |
| Siang (B5 long) | 17,89 | kotak 17,93–17,97 |
| Murid teladan (B6 long) | 23,60 | teks 23,60 |
| 21 kokok (B6 long) | 33,17 | kotak 33,20–33,23 |

WAJIB:
1. [WAJIB] Bab 5 short, 51,8–55,2 dtk — label LIBUR 1 TAHUN menutup kata SANTAI di gapura, padahal gapura itu isi leluconnya ("selamat datang di kampung ini"). Di gambar yang sama Andi tampak berdiri di atas pohon. → Hapus `clock` di adegan gapura ini saja, dan buang pohon di kakinya dengan opsi `buang` pada `peta`. *Sudah diuji: tanpa `clock`, SANTAI JAYA terbaca utuh dan tidak ada yang bergeser. Opsi `buang` baru dibaca, belum dicoba.*
2. [WAJIB] Bab 6 long, 0,6–2,8 dtk — BULAN KEDUA lalu SEMUA LUPA HARI melintang di kepala dan mata Andi. → Beri kedua teks `y: 0.4`. *Sudah diuji: teks jatuh di halaman sekolah, di atas kepala warga; muka Andi bebas.*
3. [WAJIB] Bab 6, papan tulis — long 26–29 dan 30,5–42,3; short 27–30 dan 31,5–43,3 — label BULAN 2 menutup SEKOLAH NAYA, dan di punchline "21 kokok" soal 7 x 3 terpotong tepi atas sekaligus tertutup label. Di penutup short (46,6–53,5) LIBUR 1 TAHUN menutup judul JADWAL NAYA. → (a) `papan(...)` y 53 → 62 di adegan 7x3, muka Dodo, 21 kokok, malam, dan ranking; penghapus `lap` ikut +9. (b) Adegan berhitung 7-14-21: jangan digeser, cukup hapus `clock` di sana, sebab papan yang turun bertumpuk dengan angka. (c) Penutup short: hapus `clock`. *Sudah diuji (a) dan (c): judul terbaca di adegan 7x3 dan malam, 7 x 3 = 21 KOKOK terlihat, muka tidak tertutup. Judul tetap keluar layar di adegan 21 kokok; itu tidak masalah karena isi papannya yang penting. (b) belum dicoba.*

SARAN, urut dari yang paling berpengaruh:
4. [SARAN, utama] Bab 5 long, 6,85–7,2 dtk — bunyi `scratch` menelan kata "rusak": efek setara bahkan 1–2 dB lebih keras dari suaranya. → Beri `vol` ±0,35.
5. [SARAN] Bab 4, "Cari tutup teko" (long 31,3–32; short 31,9–32,5) — `scratch` + tik jam hanya 0–6 dB di bawah narasi tepat di kata leluconnya. → `scratch` 0,6 → 0,3 dan lewati dua tik pertama. Titik −6 s.d. −9 dB lainnya jatuh di jeda atau sangat singkat, aman.
6. [SARAN] Bab 4 long, 23,8–24,3 dtk (short juga) — Dodo lewat di depan muka Raka tepat setelah ia tumbang. → Mulai putaran terakhir di belakang Raka (depth lebih kecil).
7. [SARAN] Bab 5 long, 0,6–1,8 dtk — GENAP SEBULAN menyentuh pipi dan dagu Andi. Mata bebas. → Turunkan teks sedikit atau geser Andi.
8. [SARAN] Bab 5 long 43,2–46 dan short 44–47 dtk — SENIN? menempel di rambut Raka dan berwarna kuning; naskah meminta biru. → Warnai biru seperti kotak pencarinya, naikkan ±10 px.
9. [SARAN] Bab 5 short, 0–3,5 dtk — tulisan MINGGU di kalender kecil untuk 390 px dan separuh bawah layar kosong. → Mulai dari zoom lebih dekat ke dua baris kalender, lalu mundur.
10. [SARAN] Bab 6 short, 50,4–53,5 dtk — weker terpotong tepi kiri. → x 66 → 71 (sudah diuji: utuh, tetap menutup sebagian baris PR SENDIRI).
11. [SARAN] Bab 4, 40,8–43 dtk — bendera menyerah menutup ujung judul HALAMAN 2. → Geser ke kanan bawah.

Dicek: 8.954 bingkai (hitam hanya penutup berkas; macet terlama 0,33 dtk), lembar 0,5 dtk seluruh video, bingkai rapat di punchline, contoh 390 px; posisi VO dan selisih narasi–efek per kata; −14,0/−14,1 LUFS, puncak −1,6/−1,7 dBFS. Usulan diuji di salinan terpisah, bukan di folder kerja Vino.
Belum dicek: suara dengan telinga; 16:9; perubahan mesin terhadap video lama.

## Gerbang B — Bab 4–6 cek ulang, Bab 7–9 vertikal (commit fdf7f0c) — 2026-12-23 — PERBAIKI (hanya Bab 9: 2 wajib)

| Video | Hasil | Skor | Hook short |
|---|---|---|---|
| Bab 4 long / short | LULUS / LULUS | 9 / 9 | 9 |
| Bab 5 long / short | LULUS / LULUS | 9 / 9 | 8,5 (tadinya 8) |
| Bab 6 long / short | LULUS / LULUS | 9 / 8,5 | 9 |
| Bab 7 long / short | LULUS / LULUS | 9 / 9 | 9 |
| Bab 8 long / short | LULUS / LULUS | 9 / 8,5 | 8 |
| Bab 9 long / short | PERBAIKI / PERBAIKI | 8 / 7,5 | 7,5 |

**A. Tiga WAJIB Bab 4–6**
1. Papan SANTAI JAYA di penutup Bab 5 short: beres. Labelnya hilang, Andi berdiri di rumput.
2. BULAN KEDUA / SEMUA LUPA HARI: beres. Teks di atas kepala, mata Andi bebas.
3. Papan Bab 6: beres untuk yang merusak. Hitungan 7-14-21 tanpa label, "21 KOKOK" utuh, JADWAL NAYA bebas label. Sisanya ringan, lihat SARAN 5.
- Saran volume beres: "rusak" (Bab 5 long) kini 14,5 dB di atas efek (tadinya 11,1); "Cari tutup teko" 13,7–14,5 dB.
- Bagian lain yang berubah (Raka tumbang dan bendera di Bab 4, SENIN? biru, kalender besar di hook Bab 5) baik.

**B. Pemeriksaan khusus**
- AMBIL ANAK KAMI (Bab 7): utuh dan terbaca di 390 px, tidak terpotong saat berhenti. Muncul sedikit terlalu awal (SARAN 3).
- Cilok bermata (Bab 8): tidak bocor. Mata muncul short 7,76 dan long 34,9, dalam ±0,1 dtk dari awal kata "menatap" (dibaca dari spektrogram).
- Gerobak menutupi angkot: bukan WAJIB. PENUH dan penumpang sudah terlihat ±4,5 dtk sebelumnya (SARAN 4).
- Batang biaya: terisi 74,0% (diukur dari piksel). Teks kartu dan "BPS 2024, DIOLAH KATADATA" sama dengan naskah, terbaca di 390 px.
- Bank Dunia (Bab 9): "BANK DUNIA, 2024", "TES 2023 DIBANDING 2019", "MURID KELAS 4 SD", "TERTINGGAL ±11 BULAN" sama dengan naskah, terbaca di 390 px, tanpa stiker.
- Bimo dan ibunya: nadanya haru, sepi, dan hormat; musik berhenti, tidak ada lelucon. Yang mengganggu hanya bingkainya (WAJIB 2).
- Volume efek: rata-rata narasi di atas efek 11,5–27 dB di semua kalimat (Bab 9: 18–27). Titik keras (termasuk −9 dB di Bab 6 short 49,4) paling lama ±0,2 dtk, umumnya di jeda atau tepi kata. Tidak ditemukan ucapan tertelan, jadi bukan WAJIB.

**Temuan**
1. [WAJIB] Bab 9 short, 3,05–3,45: seragam bocor. Raka sudah tampak utuh berseragam sambil tersenyum ±0,4 dtk sebelum kata "seragam" (±3,5); naskah meminta baru terlihat di «seragam lengkap». KETAHUAN... juga melintasi kepalanya di 3,0. → Pindahkan kamera `cam([150,74,1.9],[150,76,1.02],620)` dari `pada(2560)` ke `pada(3080)` dengan durasi 240. Sudah diuji di salinan: gantungan kosong bertahan, lalu Raka panik muncul tepat bersama teks. Tambahkan `kw('')` di 3080 agar teks tidak melintasi rambut (bagian ini belum diuji).
2. [WAJIB] Bab 9 puncak Bimo, long ±43–47,8 dan short ±44–48,7: muka dan badan Raka terbelah tepi kiri layar, dan perubahan Raka menjadi haru terjadi saat ia terpotong. Sepanjang adegan kaki Raka juga menempel di atap pangkalan, jadi ia tampak berdiri di atas atap. → Kamera `cam([172,40,3.4],[169.5,38,2.08],2200)` dan `y: 38` untuk Raka dan Bimo (sekarang 41). Sudah diuji di salinan (short): keduanya utuh, haru Raka terlihat, kaki lepas dari atap, balon tidak terpotong. Angka 16:9 di usulan ini belum diuji.
3. [SARAN] Bab 7, papan AMBIL ANAK KAMI: terbaca ±0,2 dtk sebelum "Ambil" (long 34,87 untuk kata 35,1; short 4,9 untuk kata 5,1–5,16). Papan masih bergerak naik di jeda, jadi leluconnya tidak rusak. → Mundurkan munculnya ±150 ms (belum diuji).
4. [SARAN] Bab 8 long 24,4–26,1, short 26,6–28,4: gerobak menutup PENUH dan badan penumpang. → `grb` ke y 122, scale 0.66, tujuan koin gerobak `toY` 110. Sudah diuji: PENUH dan penumpang tetap terlihat, gerobak tidak terpotong.
5. [SARAN] Bab 6: label BULAN 2 masih menutup sebagian SEKOLAH NAYA (long 33,5–36; short 34,5–37) dan papan skor menutupnya di akhir. Judul sudah terbaca utuh sebelumnya. → Hapus `clock` di adegan itu. Di penutup short, weker menutup baris PR SENDIRI (50,5–53,5) dan kolom jam mepet tepi kiri. → Turunkan weker ±8, geser kamera ±2 ke kiri. Belum diuji.
6. [SARAN] Bab 9 short 3,5–8,5: Raka dan Dodo memakai pose panik yang sama selama 5 dtk. → Dodo kembali ke pose biasa di «padahal» (±5,4).
7. [SARAN] Bab 8 short 0–6: sepertiga atas layar kosong dan gerobak kecil, hook jadi agak datar. → Mulai lebih dekat ke muka Mang Ujang. Papan skor di akhir Bab 8 (long 40; short 42) menyentuh topinya; muka tetap bebas.

Dicek: 12 video dari commit fdf7f0c per 0,5 dtk (Bab 4–6 hanya bagian yang berubah), tampilan 390 px di momen penting, layar beku, layar hitam, volume, sinkron VO, dan teks LAYAR naskah.
Belum dicek: 16:9, suara dengan telinga manusia, perubahan mesin (`tipis`, `warna`, `sisi: null`) pada video lama, sumber BPS dan Bank Dunia di halaman aslinya.

## Gerbang B — Bab 9 cek ulang, Bab 10–12 vertikal, sambungan long 1–12 (commit 06185ad) — 2026-12-23 — PERBAIKI (3 wajib: Bab 10 dan 12)

| Video | Hasil | Skor | Hook short |
|---|---|---|---|
| Bab 9 long / short | LULUS / LULUS | 9 / 9 | 8,5 (tadinya 7,5) |
| Bab 10 long / short | PERBAIKI / PERBAIKI | 8 / 8,5 | 8,5 |
| Bab 11 long / short | LULUS / LULUS | 9 / 9 | 9 |
| Bab 12 long | PERBAIKI | 8,5 | – |
| Sambungan long 1–12 | LULUS | – | – |

**A. Dua WAJIB Bab 9: beres**
- Hook short: sampai ±3,3 hanya gantungan; Raka berseragam muncul bersama «SERAGAM LENGKAP» (±3,5). Dodo kembali ke pose biasa di «padahal».
- Puncak Bimo (long dan short): kedua anak utuh, perubahan Raka menjadi haru terlihat, kaki lepas dari atap pangkalan, balon utuh.

**B. Pemeriksaan khusus**
- UNICEF: "87%", "INGIN SEGERA KEMBALI", "U-REPORT UNICEF INDONESIA, JUNI 2020" sama dengan naskah, terbaca di 390 px, kartu utuh, tanpa stiker.
- Pak Jaya dengan peluit: palet, garis tepi, dan gaya serasi. Sudut kamera Bab 11 cermin Bab 2 (lapangan, lonceng, jarak, gerak mundur sama).
- Bagian haru Bab 11–12: hormat, tanpa stiker lucu; Bab 11 tanpa skor.
- Bab 12: kartu pesan, pilihan 1 MINGGU / 1 BULAN / 1 TAHUN, TULIS ANGKANYA, KAPAN LIBUR?, 5:5 SERI, lalu layar hitam dan hening ±2 dtk: lengkap.

**C. Sambungan long 1–12** (direkam bersambung dalam 4 bagian yang bertumpang satu bab, jadi ke-11 sambungan terliput)
- Skor runtut: 0:1, 0:2, 1:2, 2:2, 2:3, 3:3, 4:3, 5:3, 5:4, lalu papan besar 5:4 dan 5:5 SERI.
- Tidak ada bingkai hitam di sambungan; hitam hanya di penutup Bab 12. Bingkai pembuka tiap rekaman uji juga hitam, itu dari alat rekam.

**Temuan**
1. [WAJIB] Bab 10 long, 3,95–6,1: Naya sudah tampak utuh dan panik di pagar ±2 dtk sebelum "memanjat" (±6,0), jadi kejutannya bocor; naskah meminta ia terlihat di «memanjat». → Adegan `gerbang_lama` di jembatan: `awalKam([[22, 90, 3], [21.5, 88, 1.9]])`; `pada(3760, cam([22, 88, 3.2], [21.5, 86.5, 2], 700))`; pindahkan kamera melebar dari `pada(5360)` ke `pada(5620)` dengan dur 300. Nilai pertama tiap pasangan (16:9) belum diuji. Sudah diuji di 9:16: Raka utuh selama memanjat, Naya baru masuk saat kamera melebar. Rambut Raka menyentuh label BULAN 9 sebentar, muka bebas.
2. [WAJIB] Bab 10, balon "Aku cuma lewat." (long ±40,9–43,2; short ±41,4–43,7): ekornya menunjuk siswi di belakang, jadi punchline bab terbaca diucapkan orang yang salah. → `dy: -120` menjadi `dy: 0`, dan kamera 9:16 di `pada(6640)` dari `[101, 97, 1.12]` ke `[111, 92, 1.8]`. Sudah diuji di long: Bimo besar di tengah dan ekor tepat di atas kepalanya. Akibat samping: balon menutup mulut siswi, dan ±0,9 dtk saat kamera melebar ia menutup muka barisan belakang. Karena itu majukan `buang('bimo')` ke sebelum `cam([97, 96, 1.8], …)` (bagian ini belum diuji). Jangan hanya mengubah `dy` (balon menutup muka) atau menambah label BIMO (menutup muka siswi); keduanya sudah dicoba. Short memakai kode yang sama, belum direkam ulang.
3. [WAJIB] Bab 12 long, ±26,9–28,8: badan Mang Ujang terpotong, hanya kakinya menggantung di tepi atas selama TIDAK SEMPAT MENATAP. → Di `pada(1400)` ganti `jadi('ujang', 'sl_ujang_senang')` dengan `{ hide: 'ujang', dur: 100 }`. Sudah diuji: layar tinggal piring dan satu cilok.
4. [SARAN] Bab 11, LIMA KEPALA (long 21,5–24,3; short 22–25): kepala tidak sejajar jendela, tampak berdiri di luar. → x `[19.6, 31.7, 43.8, 55.9, 68]`, kamera 9:16 `[43.8, 56, 1]`. Sudah diuji di long: tiap kepala tepat di satu jendela, kelimanya utuh.
5. [SARAN] Bab 12, 26,3–26,7: HABIS! menutup topi Mang Ujang. → y 0.17 menjadi 0.125 (sudah diuji: topi bebas).
6. [SARAN] Bab 12, 39,5–40,3: lengan kanan seragam terpotong tepi layar. → Kurangi zoom sedikit (belum diuji).
7. [SARAN] Bab 10, 22–23: label BULAN 9 menutup sebagian tulisan papan "…TAHUN DEPAN". → Hapus `clock` di adegan itu (belum diuji).
8. [SARAN] Bab 11, TIUP PELUIT (long 26–27): peluit belum tampak di dada, padahal naskah menyebutnya. → Tampilkan talinya sejak awal (belum diuji).

Dicek: 7 video hasil render (lembar 0,5 dtk, bingkai rapat di momen penting, 390 px), layar beku (terlama 0,6 dtk selain kartu pesan 2,3 dtk), layar hitam, −14,0/−14,1 LUFS dan puncak −1,4 s.d. −1,8 dBFS, narasi rata-rata 13,7–27 dB di atas efek, dan rekaman sambungan. Usulan diuji di salinan terpisah.
Belum dicek: suara dengan telinga manusia (termasuk di sambungan), 16:9 Bab 3 ke atas, berkas long gabungan hasil render (belum ada), perubahan mesin pada video lama, sumber BPS, Bank Dunia, dan UNICEF di halaman aslinya.

## Gerbang B — cek akhir Bab 10 dan 12, long vertikal utuh Bab 1–12 (commit 75330fc) — 2026-12-23 — LULUS

| Video | Hasil | Skor | Hook short |
|---|---|---|---|
| Bab 10 long / short | LULUS / LULUS | 9 / 9 | 8,5 |
| Bab 12 long | LULUS | 9 | – |
| Long utuh 9:27 | LULUS | 9 | – |

**A. Tiga WAJIB: beres**
1. Bab 10 long: hanya Raka sampai ±5,9; Naya masuk saat kamera melebar (±5,93–6,07), bersama "memanjat".
2. Bab 10 balon "Aku cuma lewat." (long dan short): Bimo besar di tengah, ekor tepat di atas kepalanya. Siswi belakang merunduk di balik kursi, jadi balon tidak lagi menempel di dagunya; balon hilang sebelum kamera melebar.
3. Bab 12: Mang Ujang hilang sebelum kamera mendekat; layar tinggal piring dan satu cilok.
- Saran yang diterapkan juga baik: TAHUN DEPAN bebas label, HABIS! di atas topi, lengan seragam utuh di 39,5–40,2.

**B. Long utuh (17.011 bingkai, 567,0 dtk)**
- Sambungan bab ada di 18,8 · 61,6 · 105,4 · 148,4 · 194,2 · 239,2 · 286,0 · 327,0 · 377,6 · 422,6 · 485,9 dtk. Ke-11-nya bersih: tidak ada bingkai hitam, ganda, atau kosong, narasi tidak terpotong, tidak tampak klik pada gelombang suara (diukur, bukan didengar).
- Tiga titik potong rekaman: letaknya tidak disebut dalam serah-terima dan tidak terlacak dari berkas. Seluruh berkas dibandingkan dengan 12 video per bab: suara bergeser paling banyak 0,1 dtk (Bab 11, gambar ikut bergeser), tidak ada bagian hilang atau terulang.
- Volume per bab −13,5 sampai −14,4 LUFS (selisih 0,9); keseluruhan −14,1 LUFS, puncak −1,4 dBFS.
- Skor runtut 0:1, 0:2, 1:2, 2:2, 2:3, 3:3, 4:3, 5:3, 5:4, lalu 5:4 dan 5:5 SERI.
- Hitam hanya di akhir (565,2–567,0). Gambar beku terlama 2,3 dtk (kartu pesan, disengaja).
- Lompatan satu bingkai yang terdeteksi dan dilihat adalah getaran layar yang disengaja. Kilat Bab 5 dan 7 yang sedang diperbaiki tidak tertangkap alat saya, jadi tidak bisa saya pastikan letaknya di long.

**C. Penilaian alur** (penilaian saya, bukan data penonton)
- Paling kuat: **Bab 11** (7:03–8:06). Kelucuan memanjat pagar dibayar perasaan: peluit diturunkan, bel istirahat dibunyikan, lalu "Kalau berhenti, saya takut kalian tidak kembali." menjawab bel misterius di Bab 2. Bab 10 ke 11 bersambung tanpa lompatan waktu, dorongan terbaik di seluruh video.
- Paling rawan ditinggal: **Bab 6** (3:14–3:59), terutama 15 dtk pertamanya. Alasannya: Bab 5 baru melambat dan gelap, lalu Bab 6 membuka dengan membaca jadwal; ini daftar kedua setelah Bab 4, di ruang keluarga yang mirip; ceritanya belum maju karena belum ada yang ingin atau takut kehilangan sesuatu. Setelah "HADIR!" (3:32) bab ini pulih.
- Rawan kedua: Bab 4 bagian tengah (1:57–2:20), daftar tugas dan dinding kosong bergantian.
- Bab 7–12 terus naik: demo, cilok, Bimo, pagar, bel, Senin. Hook "kenapa memeluk seragam" terjawab di Bab 12.

**Temuan**
1. [SARAN] Long 199–210 dtk: ringkas jadwal Naya, misalnya langsung ke REHAT 5 MENIT dan muka bersalahnya, supaya "HADIR!" datang ±5 dtk lebih cepat. Perlu memotong atau mengganti kalimat VO p6-1 (belum diuji).
2. [SARAN] Long 373,3–377,6 (akhir Bab 9): suara benar-benar nol 4,3 dtk sementara skor berganti. Haru, tetapi dalam tontonan panjang bisa dikira suara mati. → Isi `jangkrik` atau angin pelan ±−40 dB (belum diuji).

Dicek: Bab 10 long/short dan Bab 12 di bagian yang berubah; long utuh dari berkas commit 75330fc: semua bingkai lewat alat, dilihat per 2 dtk, dan rapat di tiap sambungan.
Belum dicek: suara dengan telinga manusia; Bab 5 dan 7 yang sedang direkam ulang beserta long yang memuatnya; 16:9 Bab 3 ke atas; perubahan mesin pada video lama; sumber BPS, Bank Dunia, dan UNICEF di halaman aslinya.

## Gerbang B — Bab 6 dan 9 vertikal (bagian yang berubah), 16:9 Bab 1–6 (commit 0156d94) — 2026-12-23 — LULUS

| Video | Hasil | Skor |
|---|---|---|
| Bab 6 long / short, 9:16 | LULUS / LULUS | 9 / 9 |
| Bab 9 long / short, 9:16 | LULUS / LULUS | 9 / 9 |
| Bab 1, 16:9 | LULUS | 9 (hook 9) |
| Bab 2, 16:9 | LULUS | 8,5 |
| Bab 3, 16:9 | LULUS | 8,5 |
| Bab 4, 16:9 | LULUS | 9 |
| Bab 5, 16:9 | LULUS | 9 |
| Bab 6, 16:9 | LULUS | 8,5 |

**A. Vertikal**
- Bab 6: HADIR! kini ±13,9 dtk (long) dan ±14,9 dtk (short). Jembatan "…jadwalnya masih jalan sampai ke menitnya" langsung disambut "Jam istirahatnya cuma lima menit": nyambung. Short juga nyambung, dan penutup "jam lima pagi" masih didukung baris 05 di papan.
- Bab 9: suara malam terukur −42 sampai −50 dB, 26–30 dB di bawah narasi. Tidak lagi nol, tetap sepi.

**B. 16:9, pemeriksaan khusus**
- Ukuran tokoh: cukup besar; tokoh kecil hanya di adegan peta. Sisi kiri–kanan terisi, kecuali SARAN 5.
- Lelucon: tidak ada yang bocor di sisi layar. Spanduk masih tergulung, kalender masih normal sampai "rusak", boneka beruang baru terlihat pada gilirannya.
- Teks: tidak ada mata atau mulut tokoh utama yang tertutup teks. Pengecualian: kartu penelitian di Bab 3 (SARAN 3).
- Tepi latar: tidak terlihat, termasuk saat guncangan (tepi semua bingkai diperiksa alat; garis tipis yang tertangkap adalah karpet, jalan, atau lemari).
- Catatan 16:9 lama: LIBUR tidak lagi menutup dagu Raka, jam lebih besar, gulungan spanduk utuh. Belum tuntas: SARAN 1 dan 4.

**Temuan** (detik = berkas per bab; semua 16:9)
1. [SARAN, utama] Bab 2, 19,9–21,9: Raka tinggal gumpalan rambut di tepi bawah dan menutup mulut siswi di belakangnya. → `cam([96, 53, 1.8]…)` menjadi `[96, 61, 1.7]`, `cam([96, 52, 1.95]…)` menjadi `[96, 62, 1.75]`. Sudah diuji: muka Raka, Bu Lastri, dan Dodo terlihat, gulungan tetap utuh. Akibat samping: teks jatuh di atas gembok, jadi naikkan `y: 0.55` ke ±0,45 (belum diuji); Raka masih menutup dagu siswi.
2. [SARAN, utama] Bab 6, 13,4–14,7: muka Naya terbelah tepi kiri selama "HADIR!". → `cam([104, 74, 2.3]…)` menjadi `[116, 74, 2.3]`. Sudah diuji: Naya keluar penuh, Dodo dan Jago utuh.
3. [SARAN] Bab 3, 32,0–32,9: kartu penelitian menutup jengger dan ujung paruh saat Jago berkokok. → Kecilkan kartu. Uji dengan `besar: 1.05` dan y 0.17: Jago bebas, tetapi tepi atas kartu terpotong. Pakai ±`besar: 0.95`, y 0.2 (nilai ini belum diuji).
4. [SARAN] Bab 2, 8,0–8,2: rambut Raka terpotong tepi atas dan menyentuh HARI 0 (catatan lama). Lalu ±27,9: satu murid terpotong tepi atas. → Turunkan Raka sedikit di layar; teruskan jalan murid sampai keluar (belum diuji).
5. [SARAN] Bab 4, 16,0–17,8 dan 26,0–26,9: hanya kertas di tengah, kiri–kanan kosong. → Biarkan Raka (nomor tujuh) dan Andi (nomor sembilan) mengintip dari samping kertas (belum diuji).
6. [SARAN] Bab 6, 36,5–37,9: RANKING 1 DARI 1 menempel tepi kanan. → x 0.71 menjadi 0.68 (sudah diuji: ada jarak ke tepi).
7. [SARAN] Bab 3, 11,2–11,5: muka Raka di luar layar saat ia merebahkan diri. → Geser kamera ±300 ms lebih awal (belum diuji).

Dicek: 10 video dari commit 0156d94; 16:9 per 0,5 dtk dan rapat di momen penting; hitam hanya di penutup berkas; −14,0/−14,1 LUFS, puncak −1,6 s.d. −1,8 dBFS. Usulan diuji di salinan terpisah.
Belum dicek: suara dengan telinga manusia; 16:9 Bab 7–12; long utuh yang memuat Bab 6 dan 9 baru; perubahan mesin (`x` pada teks kata kunci, opsional) pada video lama; sumber BPS, Bank Dunia, dan UNICEF di halaman aslinya.

## Gerbang B — 16:9 Bab 7–12, bagian yang berubah Bab 2, 3, 4, 6 (commit 47a4f08) — 2026-12-23 — PERBAIKI (hanya Bab 12: 1 wajib)

| Video 16:9 | Hasil | Skor |
|---|---|---|
| Bab 7 | LULUS | 9 |
| Bab 8 | LULUS | 8,5 |
| Bab 9 | LULUS | 8,5 |
| Bab 10 | LULUS | 9 |
| Bab 11 | LULUS | 9,5 |
| Bab 12 | PERBAIKI | 8,5 |
| Bab 2 / 3 / 4 / 6 (yang berubah) | LULUS semua | 9 / 9 / 9 / 9 |

**A. Pemeriksaan khusus**
- Bab 7, Raka memeluk seragam: tidak bocor. Selama BARISAN BELAKANG (sampai ±42,6) ia tidak ada di layar; masuk ±42,7 dari tepi kanan, utuh ±42,8, teks MEMELUK SERAGAM ±43,3. Ia hanya terpotong selama kamera bergeser (±0,1 dtk).
- Bab 10, Naya: sampai ±5,9 hanya Raka; ujung sepatu Naya ±5,93, utuh ±6,07, bersama "memanjat". Balon "Aku cuma lewat." menunjuk Bimo. Balon menyentuh mulut murid di belakang, bukan tokoh utama: tidak perlu diubah. Rambut Raka ±5,3–5,8 hanya menyentuh tepi atas, muka utuh: aman.
- Bab 11: cermin Bab 2 terasa (lapangan, lonceng, jarak, gerak mundur sama; kini berumput dan berdua). Lima kepala, peluit, dan kalimat Pak Jaya terbaca utuh. Tanpa stiker lucu dan tanpa skor.
- Bab 12: kaki Mang Ujang tidak ada lagi; tinggal piring dan satu cilok. Pilihan 1 MINGGU/1 BULAN/1 TAHUN (±58–62) menutup bingkai bawah papan tulis, tetapi IYA, KAMU JUGA tetap terbaca dan muka bebas: aman. Penutup 5:5 SERI, gelap, hening: lengkap.
- Pudar akhir Bab 3, 7, 9: 20 bingkai terakhir dibuka satu per satu. Gelap turun merata sampai satu bingkai hitam di ujung berkas; tidak ada kilat atau gambar asing.
- Tepi latar: tidak terlihat (semua bingkai diperiksa alat; yang tertangkap adalah jalan, lantai, rumput, dan langit).

**B. Tujuh SARAN lama**: semua beres. Raka, Bu Lastri, dan Dodo terlihat di gerbang dan teks bebas dari gembok (Bab 2); Jago bebas dari kartu dan kartu utuh (Bab 3); Raka dan Andi mengisi sisi kertas (Bab 4); Naya keluar penuh, RANKING 1 DARI 1 berjarak dari tepi (Bab 6). Sisa kecil Bab 4 ±17,0–17,9 dan ±26,9: siku mereka menyentuh tepi kanan, muka utuh, boleh dibiarkan.

**Temuan** (detik = berkas per bab)
1. [WAJIB] Bab 12, 12,5–14,2: separuh muka Naya yang panik sudah tampak di pojok kiri bawah selama JAGO MEMILIH LIBUR, ±1,8 dtk sebelum "Naya terlambat". Lelucon berikutnya bocor dan mukanya terbelah tepi. → `demo('naya', 'naya_srg_lari_panik', 8, 107, 1.6)` menjadi `v(-8, 8)` untuk x. Sudah diuji: Jago sendirian, Naya berlari masuk saat namanya disebut, TERLAMBAT! dan PERTAMA KALINYA tetap pas.
2. [SARAN, utama] Bab 9, ±37,0–38,0 dan ±40,5–41,6; Bab 12, ±22,0: teks menimpa papan ANGKOT, terbaca "ANGKOTEMAN SEBANGKU" dan "ANGKOTPAGI SEKOLAH". → TEMAN SEBANGKU `x: 0.77, besar: 0.82`; MEMBANTU IBUNYA `x: 0.77, besar: 0.8`; PAGI SEKOLAH, `x: 0.76, besar: 0.88`. Ketiganya sudah diuji: papan ANGKOT terbaca utuh dan teks tidak menyentuh tepi kanan. JAGA WARNET masih menyentuh huruf T: samakan ke x 0.77 (belum diuji).
3. [SARAN] Bab 8, ±27,3–29,1: paruh lalu jengger Jago mengintip di tepi kiri sebelum "seekor ayam". → `cam([108, 74, 1.7]…)` menjadi `[114, 74, 1.7]`. Sudah diuji: Jago baru muncul di kalimatnya, sopir dan angkot tetap utuh.
4. [SARAN] Bab 12, ±7,2–8,8: tinggal topi Pak Jaya di tepi bawah, tertimpa TIDAK MELARANG, dan nama sekolah terpotong atas. → `cam([96, 46, 2.2]…)` menjadi `[96, 41, 2.2]`. Sudah diuji: BANGUN PAGI dan spanduk utuh; ujung topi masih muncul sedikit di ±1 dtk terakhir, jadi sembunyikan Pak Jaya setelah kamera mendekat (bagian ini belum diuji).
5. [SARAN] Bab 12, ±49,1–49,3: label ANDI terpotong tepi atas saat muncul. → Label 380 menjadi `v(620, 380)` dan `cam([98, 31, 3.2]…)` menjadi `[98, 27, 3.2]`. Sudah diuji: label utuh.
6. [SARAN] Bab 7, ±35,2–37,3: papan KAMI MENYERAH menempel tepi kanan. → `cam([97, 60, 1.15], [97, 58, 0.82], 380…)` menjadi `[98.5, 60, 1.1]` di nilai pertama. Sudah diuji: tiga papan berjarak dari kedua tepi.

Dicek: 10 video dari commit 47a4f08, semua 1280x720; Bab 7–12 dilihat per 0,5 dtk dan rapat di momen penting; Bab 2, 3, 4, 6 di bagian yang berubah; −14,0/−14,1 LUFS, puncak −1,2 s.d. −1,7 dBFS; hitam hanya di ujung berkas dan penutup Bab 12. Usulan diuji di salinan terpisah.
Belum dicek: suara dengan telinga manusia; long utuh vertikal yang sedang direkam dan long 16:9; perubahan mesin (`x` pada teks kata kunci, opsional) pada video lama; sumber BPS, Bank Dunia, dan UNICEF di halaman aslinya.

## Cek akhir — 16:9 Bab 7, 8, 9, 12 (yang berubah) dan long utuh 9:16 + 16:9 (commit dffa049) — 2026-12-23 — LULUS

| Video | Hasil | Skor |
|---|---|---|
| Bab 7 / 8 / 9, 16:9 | LULUS | 9 / 9 / 9 |
| Bab 12, 16:9 | LULUS | 9 |
| Long utuh 9:16 (562,6 dtk) | LULUS | 9 |
| Long utuh 16:9 (562,4 dtk) | LULUS | 9 |

**A. 16:9 yang berubah**
- WAJIB Bab 12 beres: selama JAGO MEMILIH LIBUR hanya ada Jago; Naya masuk ±14,2 saat namanya disebut.
- Lima SARAN beres: papan ANGKOT terbaca utuh (Bab 9, 12), Jago tidak lagi mengintip (Bab 8), topi Pak Jaya hilang dan BANGUN PAGI utuh (Bab 12), label ANDI utuh (Bab 12), tiga papan demo berjarak dari tepi (Bab 7). Satu akibat samping kecil: SARAN 1.

**B. Long utuh, kedua format**
- 11 sambungan bab: berganti bersih, tanpa kilat, bingkai hitam, atau bingkai ganda. Suara bab baru masuk ±0,2 dtk setelah gambar berganti.
- 3 titik potong (156,23/288,70/425,80 dan 156,47/288,93/426,03): tepat di pergantian adegan, tanpa bingkai ganda. Suara tidak meletup; kalimat berikutnya masuk utuh.
- Suara dan gambar: selisih terhadap video per bab paling besar ±0,13 dtk (Bab 11), dan gambar bergeser searah dengan suara, jadi tetap pas.
- Isi: urutan dan adegan ke-12 bab sama dengan video per bab yang lulus. Skor berjalan 0:1, 0:2, 1:2, 2:2, 2:3, 3:3, 4:3, 5:3, 5:4, lalu 5:5 SERI.
- Volume: −14,1 LUFS, puncak −1,6 dBFS; selisih long dan per bab paling besar 0,8 dB (Bab 1). Hitam hanya ±1,8 dtk di akhir.

**Alur**
- Bab 5 ke 6: 9 (sebelumnya titik terlemah). "Mencari hari Senin" langsung disambut "orang-orang lupa hari, tinggal rumah Naya"; dari awal Bab 6 ke HADIR! kini ±14 dtk dengan lelucon REHAT 5 MENIT di tengahnya. Tidak perlu dipotong lagi.
- Akhir Bab 9: 9. Setelah kalimat Bimo ada ±0,5 dtk nyaris hening, lalu suara malam ±−40 dB sampai skor. Sepi yang disengaja, tidak lagi terkesan suara mati.

**Temuan**
1. [SARAN] Bab 12 16:9, 50,9–53,4 (long 16:9 ±532–534,5): kamera naik terlalu tinggi (y 19), Andi terdorong ke tepi bawah, kakinya terpotong, dan TUTUP TEKO menyentuh bahunya; muka tetap bebas. → `cam([98, 19, 3.2]…)` menjadi `[98, 27, 3.2]`. Sudah diuji di cek sebelumnya: badan utuh dan label ANDI tetap utuh. Boleh menunggu rekam ulang berikutnya.

Dicek: 4 video 16:9 di bagian yang berubah; kedua long: semua bingkai lewat alat, dilihat per 2 dtk, rapat di 11 sambungan dan 3 titik potong; suara dicocokkan dengan 24 berkas per bab.
Belum dicek: suara dengan telinga manusia; perubahan mesin (`x` pada teks kata kunci, opsional) pada video lama; sumber BPS, Bank Dunia, dan UNICEF di halaman aslinya.

## Gerbang D — cover, judul, caption (commit 3116407) — 2026-12-23 — LULUS

| Bagian | Hasil | Skor |
|---|---|---|
| 4 thumbnail | LULUS | 9 / 9 / 8 / 7,5 (ilustrasi-a, ilustrasi-b, varian-a, varian-b) |
| Judul, deskripsi, tag | LULUS | 9 |
| Caption 9 short | LULUS | 9 |
| Prompt Nano Banana bagian 4 | LULUS | 8,5 |

**Peringkat thumbnail**
1. `ilustrasi-a`: konflik terbaca sekejap; ibu menangis dengan papan AMBIL ANAK KAMI tetap terbaca di 200 px.
2. `ilustrasi-b`: twist Raka memeluk seragam bikin penasaran, tetapi seragam di 200 px perlu dilihat dua kali.
3. `varian-a`: muka paling besar dan teks jelas, tetapi konteks "setahun" tidak ada.
4. `varian-b`: KOK KANGEN? sedikit membocorkan jawaban hook, dan enam elemen teks/benda berebut tempat.

**Peringkat judul**
1. "Andaikan Sekolah Libur Setahun: Kenapa Malah Orang Tua yang Demo?" (65 huruf): pertentangannya langsung jelas dan benar terjadi di video; pasangan ilustrasi-a.
2. "Sekolah Libur Setahun, Kok Si Juara Rebahan Memeluk Seragamnya?" (63): sama dengan hook video, tetapi "juara rebahan" belum dikenal penonton baru; pasangan ilustrasi-b.
3. "Andaikan Sekolah Libur 1 Tahun: Enaknya Tahan Berapa Bulan?" (59): jujur dan mengajak menjawab, tetapi tanpa kejutan.

**Pemeriksaan**
- Thumbnail: 1280x720; mata dan mulut bebas; tangan mengepal, tanpa telunjuk; tanpa merek; pojok kanan bawah bebas teks. Rambut, kaus, sarung, celemek, tusuk gelung, dan seragam sama dengan lembar tokoh. Tidak ada yang menampilkan akhir atau skor.
- Timestamp: 12 baris cocok dengan awal bab di long preview 16:9 (selisih di bawah 1 dtk).
- Angka: ±40 juta, 74,4%, ±11 bulan, dan 87% sesuai batas klaim F1–F5, tanpa pengakuan "terverifikasi". Bagian CATATAN UNTUK PEMILIK terpisah garis dan judul, dan jujur menyebut halaman asli belum dibuka.
- Tag 297 huruf; hashtag 3 untuk YouTube. Sembilan caption cocok dengan isi dan ajakan penutup short masing-masing; Bab 1, 2, dan 12 memang tanpa short.

**Temuan**
1. [SARAN, utama] Caption short Bab 9: batas klaim F4 hanya ada di deskripsi panjang. → "Sumber: Bank Dunia (2024), murid kelas 4 SD, ±11 bulan untuk matematika, tes 2023 dibanding 2019; saat itu ada belajar dari rumah."
2. [SARAN] Deskripsi: "angka di dalam cerita hanya ilustrasi" berdampingan dengan data nyata. → Tambahkan "kecuali data di bagian Sumber".
3. [SARAN] `ilustrasi-a`: di video papan AMBIL ANAK KAMI dipegang bapak berkacamata, Bu Lastri memegang BUKA SEKOLAH!. Tetap jujur karena keduanya ikut demo, jadi boleh dibiarkan.
4. [SARAN] `ilustrasi-a`/`-b`: kepalan kanan Raka tertindih lencana VS. → Geser lengannya ±20 px ke kiri (belum diuji).
5. [SARAN] Prompt bagian 4: GAYA DASAR meminta kiri teal dan kanan ungu, sedangkan ilustrasi kita kebalikannya; prompt B juga tidak menyebut sarung. → Tambahkan "left half purple, right half teal" dan "same red plaid sarong".

Dicek: 4 PNG di ukuran penuh dan 200 px; publish.md dibandingkan dengan naskah, riset.md, long preview 16:9, dan 9 short preview.
Belum dicek: timestamp dan nama berkas pada render final 1080p (Gerbang C); sumber F1–F5 di halaman aslinya; hasil gambar Nano Banana.

## Gerbang C — render final 1080p (commit 39a4c7d) — 2026-12-23 — LULUS

| Berkas | Hasil | Skor | Durasi |
|---|---|---|---|
| `sekolah-libur_long_16x9.mp4` | LULUS | 10/10 | 562,40 dtk |
| `sekolah-libur_long_9x16.mp4` | LULUS | 10/10 | 562,63 dtk |
| short Bab 3 / 4 / 5 | LULUS | 10/10 | 55,17 / 52,73 / 55,30 dtk |
| short Bab 6 / 7 / 8 | LULUS | 10/10 | 49,33 / 56,40 / 51,63 dtk |
| short Bab 9 / 10 | LULUS | 10/10 | 59,87 / 53,70 dtk |
| short Bab 11 | LULUS | 9/10 | 72,03 dtk |

**Temuan WAJIB:** tidak ada.

**Pemeriksaan**
- Teknis: semua 1080p, 30 fps, H.264 + AAC, di bawah 100 MB. Keras −14,0 sampai −14,1 LUFS, puncak −1,5 sampai −1,7 dBFS.
- Isi: jumlah bingkai sama dengan versi lulus (Bab 5 lebih 1 bingkai). Suara selaras 0 md; selisih gambar hanya gerak kecil kamera/tokoh.
  Kecuali musik penutup 16:9 setelah hening 551,9 dtk: bergeser ±0,18 dtk dari pratinjau. Efek dan gambar tetap tepat, jadi bukan temuan.
- Sambungan: 11 sambungan bab dan 3 titik potong per long bersih, tanpa bingkai hitam, dobel, atau kilat. Kandidat kilat (16:9 208,9; Bab 3 7,6 dan 20,3; Bab 6 47,5) = guncangan kamera.
- Hitam: long hanya di akhir (16:9 560,5; 9:16 560,8 dtk); short hanya bingkai terakhir.
- Hening >1,5 dtk: hanya 550,3–551,9 (16:9) dan 550,5–552,1 (9:16), jeda sebelum punchline "KAPAN LIBUR?", sama dengan pratinjau lulus; lalu penutup.
- Piksel tajam: tiap piksel 720p menjadi blok 2x2 bersih. Tidak ada `[draf]` di bingkai per 15 dtk.
- Skor akhir 5 : 5 SERI di kedua long. Bab 12 16:9 530–536 dtk: kaki Andi utuh, label ANDI terbaca, TUTUP TEKO tidak menutupi Andi.
- VO: 79 kalimat di cerita sama persis dengan `lines.json` dan semua ada di `manifest.json`. `vo-lines --changed` tetap melaporkan 79 karena `vo-text.json` belum pernah disimpan (saran 1).
- `publish.md`: 12 timestamp cocok dengan awal bab di 16:9 final (selisih ≤0,5 dtk); nama 10 video ada di disk. Empat perbaikan Kara (c8d9200) benar; lengan Raka tidak lagi menyentuh VS.

**Short Bab 11 (72 dtk):** cocok untuk ketiganya, tidak perlu dipotong. Batas Shorts 3 menit; Reels sampai 3 menit masih direkomendasikan ke bukan pengikut; TikTok menerima video lebih panjang.
Angka ini dari panduan pihak ketiga (Hootsuite, Buffer), bukan halaman resmi. Risikonya hanya retensi: ini short terpanjang, jadi jangan dipakai sebagai unggahan pertama.

**Saran**
1. [SARAN] Jalankan `node tools/vo-lines.js stories/sekolah-libur.js --save` agar revisi berikutnya tidak menganggap semua suara perlu dibuat ulang. Belum diuji.
2. [SARAN] `publish.md` belum menyebut `sekolah-libur_long_9x16.mp4`. Tambahkan satu baris tujuannya; dengan 9:22 menit berkas ini terlalu panjang untuk Shorts.

Dicek: 11 berkas final (probe, keras, hitam, hening, banding dengan versi lulus), lembar bingkai sambungan/titik potong/per 15 dtk/awal-akhir short, potongan piksel, publish.md, 2 thumbnail ilustrasi.
Belum dicek: suara dengan telinga manusia; seluruh bingkai satu per satu; batas durasi di halaman resmi platform; unggahan nyata.
