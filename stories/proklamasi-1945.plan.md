# Andaikan Terlempar ke Zaman Penjajahan Jepang (1942–1945) — skema visual (draf 2 naskah; tabel di bawah masih draf 1, diperbarui saat animasi)

**Format:** seri "Andaikan", gaya peta + simulasi. Kilas maju singkat, lalu 13 bab dan penutup. Tiap bab bisa jadi short (dual-VO `only: 'long'|'short'`).
Naskah ada di `proklamasi-1945.naskah.md`, fakta di `proklamasi-1945.riset.md`. Nama cerita: `proklamasi-1945`.

**Durasi (perkiraan mesin `holdTime` = 60 ms/huruf + 320 ms):** Draf 2: 205 kalimat long ≈ **12,3 menit narasi**, ditambah transisi/jeda ≈ **±13 menit** (> 10 menit ✅). Bab dimulai pada menit: B1 0:20 · B4 3:10 (puncak sedih) · B5 4:05 (tembakan) · B7 5:50 (Blitar) · B12 9:50 (proklamasi) · penutup 11:35.
14 short (masing-masing ±45–60 dtk). Ada 24 kalimat > 64 huruf. Saat animasi, kalimat ini dipecah jadi 2 langkah teks (durasi tetap) agar teks layar tidak terlalu cepat; cek dengan `tools/readcheck.js` dan `tools/pace.js`.
**Suara (nanti, setelah animasi disetujui):** ±12.000 huruf ≈ ±12.000 kredit. Jauh di atas sisa kredit, jadi VO menunggu kredit 16 Des 2026 atau dibuat bertahap per bab.

**Peta pusat (`sky: 'map'`, satu peta yang sama untuk semua bab, berubah per tahun):** Menteng–Cikini 1942. Isinya:
warung kopi keluarga Karta (pusat, titik awal tiap bab), rel kereta & stasiun, kanal, jalan besar dengan trem, rumah Pegangsaan Timur 56,
rumah Maeda, gedung kantor berita/radio, pos jaga, sawah di tepi peta, dan jalan keluar ke timur (Karawang/Rengasdengklok, di luar peta, ditandai panah).
`walkers`: warga bersarung/berkebaya/berpeci, tentara patroli (siluet seragam generik, tanpa wajah jahat/karikatur), anak-anak, sepeda, delman.
**Perubahan peta per tahun (`swapAll`):** 1942 bendera Belanda → Hinomaru di kantor; papan "BATAVIA" → "DJAKARTA"; 1943 sawah dijaga, antrean beras;
1944 baju warga makin lusuh, pekarangan warung jadi kebun ubi; 1945 Merah Putih di samping Hinomaru → 17 Agt Merah Putih saja; coretan "MERDEKA" di tembok & gerbong.

**Tokoh (sprite pixel, file baru `src/sprites-1945.js`):**
- Andi: hoodie ungu, syal oranye, kacamata selam (B1) → kemeja lusuh + celana kain (B2–B13) → hoodie lagi (penutup). Tetap pakai `andi` di `sprites-map.js` untuk versi 2026.
- Keluarga fiktif: Pak Karta (peci, kemeja lurik), Mak Inah (kebaya, selendang), Sari (kebaya sederhana, rambut dikepang), Ujang (kaos oblong, celana pendek, lalu ikat kepala latihan & tas koran).
- Warga 1940-an, tentara patroli (seragam & topi generik), pemuda (kemeja putih, peci).
- **Tokoh nyata = siluet** (tanpa wajah rinci, tanpa balon dialog): Bung Karno (peci, jas putih), Bung Hatta (kacamata, jas), Fatmawati (kerudung), dua pengibar bendera, Sayuti Melik di mesin ketik, Frans Mendur dengan kamera.
**Benda:** HP mati, arang & angka di dinding (HUD diegetik), kain merah/putih, bendera kecil jahitan tangan, peci Pak Karta, karung beras, ubi/stek, panci rebus air, gelas larutan,
bambu latihan, radio bersegel, koran, mesin ketik, mikrofon jadul, tiang bendera, pamflet tulisan tangan, rol film, lemari kaca (2026).

**HUD:** hitung mundur **MERDEKA: N HARI LAGI** di pojok (pakai `{ meter }` dari cabang romawi-kuno atau `score corner`). Angka: 1.261 (5 Mar 1942) → 983 (8 Des 1942) → 959 (1 Jan 1943) → 684 (3 Okt 1943) → 344 (7 Sep 1944) → 184 (14 Feb 1945) → 77 (1 Jun 1945) → 11 (6 Agt) → 0.
Meteran **STOK BERAS** (B3–B5, ilustrasi) dan **KABAR TERSEBAR** (B13, ilustrasi). Jam simulasi: BULAN/TAHUN.

| Bab | Peta (pembuka) | Adegan dekat (tampak samping) | Momen visual / callback |
|---|---|---|---|
| Pembuka | Halaman Pegangsaan, siluet orang ramai | Andi di belakang, mata basah | `scratch` → "3,5 TAHUN SEBELUMNYA", judul |
| 1 Terlempar (Mar 1942) | Kilat di jalan; pesawat lewat; truk tentara masuk | HP mati; warga bersorak; Sari menarik Andi; warung | Andi menulis **1.261** di dinding → HUD mulai |
| 2 Aturan baru (1942) | `swapAll` bendera & papan nama | bendera diturunkan; jam diputar; Sari menyelipkan kain di bawah tikar | stempel DILARANG ×2; papan BATAVIA→DJAKARTA |
| 3 Padi disetor (1943) | Sawah, karung diangkut truk | antrean; piring nasi → ubi → gaplek; Andi menanam stek | meteran STOK BERAS turun; kebun rahasia |
| 4 Romusha (1943–44) | Truk di jalan kampung | nama dipanggil; peci dititipkan ke Ujang; truk menjauh | hitam-putih, sunyi, tanpa kekerasan |
| 5 Tanpa kain & obat (1944) | Warga berbaju tambalan | Ujang lemas; panci rebus; gelas larutan; antrean tetangga | stiker lega; label "MANTRI KAMPUNG" |
| 6 Pemuda dilatih (1943–44) | Lapangan, barisan pemuda | Ujang berbaris; aba-aba "KIOTSUKE!" | kartu PETA → tentara Indonesia |
| 7 Janji "kelak" (Sep 1944–Feb 1945) | Merah Putih di samping Hinomaru | Sari menjahit dengan tangan; radio bersegel | kabar Blitar sebagai bisikan (peta Jawa kecil); HUD 184 |
| 8 Dasar negara (Mar–Jul 1945) | Gedung sidang (siluet) | Ujang loper koran; Mak Inah bertanya soal nasi | kartu PANCASILA · 1 JUNI |
| 9 Kabar ditutup (6–15 Agt) | Kota sepi, patroli | radio gelap di kamar belakang; Andi menahan diri | peta dunia kecil: Hiroshima/Nagasaki, Dalat; HUD 11 |
| 10 Rengasdengklok (15–16 Agt) | Garis rombongan ke timur (Karawang) | rumah petani (siluet), Jakarta menunggu | kartu "BEDA CARA · SATU TUJUAN" |
| 11 Mesin ketik pinjaman (16–17 Agt malam) | Rumah Maeda malam | siluet ruang makan; mesin ketik; Andi & Ujang mengantar air di luar | coretan "Atas nama bangsa"; "SOEKARNO/HATTA" |
| 12 Pukul sepuluh (17 Agt) | Pegangsaan, orang berdatangan | mikrofon; menunggu Hatta; pembacaan; bendera naik; Sari mengikat bendera kecil | kartu kutipan Proklamasi; callback Indonesia Raya; HUD 0 |
| 13 Dari tangan ke tangan (17–18 Agt) | Coretan MERDEKA menyebar di peta | morse; radio; koran; menyalin pamflet; film dikubur | meteran KABAR TERSEBAR 10→100% |
| Penutup (2026) | Kilat → kampung 2026, lomba balap karung | lemari kaca: bendera pudar + peci; nenek; sirene 10.00; Andi hormat | kartu kutipan; CTA |

**Catatan kepatutan konten:** romusha & patroli ditampilkan tanpa adegan kekerasan (truk menjauh, layar meredup). Tentara Jepang tidak dibuat karikatur rasis; yang dikritik sistem pendudukannya.
Tokoh nyata tanpa dialog karangan. Jam "pukul sepuluh" dibiarkan seperti di sumber (saat itu waktu Tokyo). ❓ Fakta bertanda di riset.md harus dicek sebelum render final.

**Teknis:** sprite di `src/sprites-1945.js` (pola `mapCanvas` dari `src/sprites-romawi.js`), didaftarkan di `index.html` dan `tools/render.sh`.
Ambil `tools/readcheck.js` dan fitur `{ meter }` dari cabang romawi-kuno (cherry-pick). Engine tidak diubah kecuali terpaksa.
**SFX:** pustaka bersama, dan opsional jangkrik (malam), deru truk, ketukan mesin ketik, morse. Musik: tenang/haru (bukan chiptune ceria).
**Thumbnail (nanti):** "TAHUN *1942* / TAHUN *1945*", wajah besar Andi menangis haru, barisan: piring ubi · mesin ketik · bendera jahitan; bawah: "3,5 TAHUN BERTAHAN".
