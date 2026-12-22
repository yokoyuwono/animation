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
