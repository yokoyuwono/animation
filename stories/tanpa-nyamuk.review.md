# Review — tanpa-nyamuk

## Gerbang A — 2026-12-09 — PERBAIKI
1. [WAJIB] naskah.md:103, 106, 136 (Bab 4 baris 3 & 6, Bab 5 baris 3) — kata waktu relatif "tahun ini" / "tahun lalu" bentrok dengan jam cerita: Bab 2 = Desember, Bab 4 = BULAN 1 (Januari tahun berikutnya), jadi "Januari sampai Oktober tahun ini" mustahil; juga basi bila video/short ditonton setelah 2026. → Ucapkan tahun absolut: "Januari sampai Oktober dua ribu dua puluh enam saja…" (≤60 huruf), "Pada dua ribu dua puluh lima, enam dari sepuluh…", "Pada dua ribu dua puluh lima, ada sekitar tujuh ratus ribu kasus malaria." (pecah bila >60). Perbarui Catatan ucapan baris "2026 (layar saja)".
2. [WAJIB] naskah.md:267–270 (Bab 9, juga sebagai short berdiri sendiri) — "Musuh kita segelintir… satu tikus" + outro "Ternyata nyamuk berbahaya cuma segelintir. Kamu baru tahu?" bisa terbaca meremehkan DBD: segelintir JENIS, tetapi justru yang paling dekat dengan rumah kita. → Tambah 1 baris setelah baris 8, mis. "Sayangnya, a-é-des justru betah di sekitar rumah kita." dan ganti outro, mis. "Jenisnya sedikit, tapi tinggal di rumah kita. Tetap waspada!"
3. [SARAN] naskah.md:90 (Bab 3 short outro) — "tim obat nyamuk bakar" + visual kamar tertutup berasap terkesan menganjurkan asap di kamar anak. → "Kamu tim kelambu, atau tim raket listrik?"
4. [SARAN] naskah.md:186 — "jentik ternyata bukan hama, tapi rezeki" berlawanan dengan pesan PSN 3M. → "Bagi Pak Tarno, jentik di parit ternyata rezeki."
5. [SARAN] naskah.md:183–184 — kata kunci "NYAMUK < 2% MENU KELELAWAR" menggeneralisasi (ucapan sudah "yang diteliti"); "tapi tidak runtuh" terlalu pasti padahal Bab 7 "ilmuwan berdebat". → kata kunci "<2% (KELELAWAR YANG DITELITI)"; "Banyak ahli menduga alam terguncang, tapi tak runtuh."
6. [SARAN] Catatan ucapan — "dengue" diucapkan 4× (Bab 8 b7, Bab 10 b6/8/16) tanpa cara ucap. → tambah ("deng-gi") atau ganti "de be de".
7. [SARAN] Short Bab 3/4/6/10 — Raka, Bidan Yuli, Bu Ningsih, Pak Tarno tidak diperkenalkan (Bab 2 dilewati); "Anak-anak seumur Raka" kehilangan makna. → Vino: label nama+peran saat tokoh pertama muncul di tiap short.
8. [SARAN] naskah.md:241 & 290 — angka lama/uji: tampilkan label kecil "(studi 2015–2017)" dan "(uji 2021)".
9. [SARAN] naskah.md:316 — "dimulai dari bak mandi" tepat untuk DBD, kurang untuk malaria (Anopheles di air alami). → boleh dibiarkan; atau "Untuk de be de, mulai dari bak mandi di rumahmu."
10. [SARAN] Bab 5 & 10 tidak berangkat dari peta pusat (lanjut di puskesmas / kamar) — Vino: sisipkan sekilas peta Kampung Rawa Indah di awal. Bab 1 ±20 dtk (target hook ±10–12) — boleh dipadatkan.
11. [SARAN] F01 (98.946 / 265): cocok dengan NU Online 19 Nov 2026 (judul), rilis Kemenkes belum terbuka → tetap ⚠, cek ulang sebelum VO; F23 belum memuat dasar "jentik menyaring sisa daun" & sumber khusus penyerbuk kakao — lengkapi riset.

Lolos: semua 181 baris ucapan ≤ 60 huruf (maks 60); long ±7,4 mnt sesuai plan; short Bab 3–10 31–53 dtk; *(short)*/*(short outro)* lengkap; judul bab tidak diucapkan; "Andaikan… ayo kita lihat!" ada; jembatan via Andi/tokoh; tanpa merek; Papua netral; pesan akhir "dijinakkan, bukan dimusnahkan"; angka ilustrasi berlabel.
Terverifikasi web: malaria 2025 706.297 (+30%, sebagian penemuan aktif), 95% Tanah Papua (Kemenkes/CNBC/Jakarta Post); WHO WMR 2025: 610.000 kematian 2024; DBD 98.946 s.d. Okt 2026 (NU Online).
Dicek: skrip hitung panjang/durasi (scratchpad len.py), web search 3 angka utama, baca riset/plan/naskah.

## Gerbang A (cek ulang) — 2026-12-09 — LULUS
1. Temuan WAJIB 1 beres: tahun absolut di Bab 4 b3/b6 & Bab 5 b3; Catatan ucapan diperbarui.
2. Temuan WAJIB 2 beres: Bab 9 b9 "a-é-des justru betah di sekitar rumah kita" + outro "Tetap waspada!".
3. Saran 3, 4, 6, 8 diterapkan (raket listrik, "jentik di parit", "deng-gi", label studi/uji).
4. [SARAN] tetap terbuka untuk Vino: label nama tokoh di tiap short, peta pusat di awal Bab 5 & 10; F01 (265 kematian) tetap ⚠, cek sebelum VO.
Dicek: grep perubahan, len.py (182 baris, semua ≤ 60 huruf, long ±7,4 mnt).

## Gerbang B — 2026-12-09 — PERBAIKI
1. [WAJIB] bab-1 (stories/tanpa-nyamuk.js:427) — hook ±28 dtk (pace.js), target 10–12 dtk; urutan judul → peta → puskesmas → rawa → peta tahun 1 → judul lagi terlalu panjang. → Padatkan jadi 3–4 potongan kilas maju (≤12 dtk), buang pengulangan judul di akhir.
2. [WAJIB] bab-10 n10-17 (js:799) & bab-11 n11-6 (js:816) — kartu kutipan `{ quote, dur: 300 }` tidak tampil di cuplikan 2 dtk (h & v); padahal ini kartu untuk screenshot. → Tahan kartu ≥2,5 dtk (dur lebih panjang / langkah sendiri), cek ulang.
3. [WAJIB] bab-5 adegan 3 (16:9) — label sisi "TANPA NYAMUK" terpotong di tepi kanan saat layar terbelah puskesmas; papan skor bertumpuk dengan label sisi. → Geser label ke dalam layar / sembunyikan tag saat skor tampil.
4. [SARAN] bab-5 akhir — adegan kamar gelap (ADA NYAMUK) ±4 dtk hampir hitam. → Terangkan sedikit atau persingkat.
5. [SARAN] Latar puskesmas polos (lantai kotak-kotak saja, bab-4/5) → tambah dinding, jendela, poster 3M, tirai.
6. [SARAN] 9:16 bab-10 — latar tanah/peta bagian bawah terlalu luas, tokoh kecil. → Naikkan zoom atau `vLow` lebih rendah.
7. [SARAN] Skor bab-10 tidak terlihat di cuplikan (skor bab-11 SKOR AKHIR 2:4 tampil, tapi hanya ±1 cuplikan). → Pastikan `skor()` dipanggil di akhir bab-10 dan tahan ≥2 dtk.
Lolos: pace.js semua jeda ≤4,0 dtk (total ±9m35s); clouds.js hanya konversi otomatis ke 'zoom'; tanpa error halaman (bab-11); cast sheet konsisten (5 tokoh, palet & tinggi jelas, wajah 4 ekspresi); Andi sesuai ciri channel.
Dicek: pace.js, clouds.js, lembar kontak renders/tanpa-nyamuk_bab{1,5,10}_contoh.png, renders/cast_tanpa-nyamuk.png, preview-frames bab-11 16:9 (port 8154), grep score/quote.

## Gerbang A (cek ulang: revisi hook Bab 1) — 2026-12-10 — LULUS
Standar hook: kejadian di kalimat 1 (kawanan nyamuk → "Pop! Lenyap") ✔ · taruhan untung (DBD → nol) + ancaman (rantai makanan, Pak Tarno pusing) ✔ · twist = rantai akibat 4 kelompok hewan, dijawab jujur di Bab 6 b9–12 & Bab 7 b8–10 ✔ · angka nyata bersumber (F02) ✔ · open loop "Kabar baik? Tunggu dulu… mereka makan apa?" sebelum "Andaikan… ayo kita lihat!" ✔ · 4 tempat jelas + kolom "yang terlihat" ✔ · 5 baris, ±12,7 dtk (target 10–15) ✔ · semua ≤ 60 huruf (maks 57) ✔ · ejaan ucapan ("de be de", "seratus enam puluh ribu", Pop!, Ngiiing di Catatan ucapan) ✔ · judul `bigHook` sekali di akhir, tanpa merek ✔.
Konsistensi: Bab 4 ("Jan–Okt 2026 saja… hampir 99 ribu") tidak bertentangan dengan hook (160 ribu+ = setahun penuh 2025, tahun berbeda & berlabel); jembatan Bab 2 "Semuanya berawal dari satu kampung di tepi rawa" tersambung sebagai kilas balik; Raka disebut di hook lalu diperkenalkan di Bab 2 b5.
1. [SARAN] naskah.md:31 (Bab 1 b2) — "jadi nol" sedikit berlebihan: tanpa nyamuk penularan lokal putus, tetapi kasus impor (tertular di luar negeri) & yang sudah terinfeksi minggu pertama tetap ada. → "Seratus enam puluh ribu kasus de be de setahun… nyaris nol." (59 huruf), kartu "→ ≈0 (andaian)"; atau tetap "nol" dengan label kecil "andaian: penularan lokal putus".
2. [SARAN] naskah.md:40 (tabel b2) — label "2025 · Kemenkes" di kartu 160 RIBU+ harus cukup besar terbaca (juga 9:16), supaya penonton tidak mengira bertentangan dengan kartu 98.946 (2026) di Bab 4. → Vino: label tahun ukuran teks biasa, bukan catatan kecil.
3. [SARAN] naskah.md:39 & 43 (tabel b1, b5) — jam `MALAM 1` di malam nyamuk lenyap bentrok dengan Bab 3 (`MALAM 1` = malam sesudah kampung terbelah); hook juga berakhir di peta pagi terbelah setelah jam sudah `TAHUN 1`. → Vino: b1 tanpa lencana jam (atau "MALAM INI"), sembunyikan jam di b5; di jembatan Bab 2 beri tanda kilas balik (garis belah ditarik/jam mundur) sebelum peta siang Desember. Tambah label nama kecil "RAKA" di b1.
4. [SARAN] riset.md:24 (F02) — angka kini terverifikasi web: RRI & InfoPublik (±161 ribu kasus, >600 kematian, 2025) dan cuplikan SE Dirjen P2 No. HK.02.02/C/861/2026 (161.752 kasus, IR 50,23/100.000, 673 kematian, Jan–Des 2025). → Rina: tambah link InfoPublik https://infopublik.id/kategori/nasional-sosial-budaya/974516/kemenkes-penanganan-dengue-tak-bisa-sekadar-reaktif, angka bulat "160 ribu+" boleh tanpa ⚠ (Catatan fakta naskah.md:361).
Catatan: `stories/tanpa-nyamuk.js` bab-1 masih memakai hook lama → Vino perlu menyesuaikan (sekaligus temuan WAJIB 1 Gerbang B: hook ±28 dtk).
Terverifikasi web (10 Des 2026): F02 (RRI, InfoPublik, cuplikan jdih.kemkes.go.id SE 861/2026; s.d. 28 Okt 2025 131.393 kasus — CNN Indonesia/detik); F33 (National Geographic: nyamuk segala umur dimakan ikan, kura-kura, capung, burung pengicau migran, kelelawar; tak ada spesies yang sepenuhnya bergantung pada nyamuk tertentu).
Dicek: git show 9731ff7 (diff naskah/plan/riset), skrip panjang & durasi (scratchpad len_bab1.py: Bab 1 203 huruf ±12,7 dtk, long 156 baris ±7,3 mnt, 0 baris > 60), grep jawaban open loop (Bab 6–7), 4 web search.

## Gerbang B (cek ulang: hook Bab 1 baru) — 2026-12-10 — PERBAIKI
**Skor hook: 16:9 = 8/10 · 9:16 = 7/10** (9:16 < 8 → PERBAIKI). **Uji 3 detik: LULUS.** Dari detik 0–3 saja penonton sudah tahu kejadiannya: kamar malam, kawanan nyamuk mengerubungi Raka, ada "NGIIING…" dan wajah PLAK Andi. Nyamuk meletus "Pop!" di ±4 dtk.
Standar hook visual: 1 detik 0 bergerak ✔ · 2 premis ditunjukkan (poof serentak + NGIIING dicoret + Raka tidur Zzz) ✔ · 3 tanpa awan ✔ (lihat saran 2) · 4 jeda visual terlama dg cue 1,2 dtk ✔ · 5 tempat: kamar ✔, RUANG DBD ✔, peta ✔, kolam Pak Tarno kurang jelas · 6 bingkai akhir = judul + wajah Andi ✔ · 7 lembar kontak ✔.
Permintaan Sutradara: kalimat 2 "…nyaris nol." sesuai naskah (speak, caption, kartu 160 RIBU+ → 0 "ANDAIAN") ✔ · label "2025 · KEMENKES" terbaca di 16:9 & 9:16 ✔ · adegan pertama tanpa jam MALAM 1 ✔ · bigHook hanya sekali ✔ · tanpa gestur telunjuk (tidak ada `point`; stiker party/tanya, wajah kaget/curiga/senang/pusing) ✔ · "<< KILAS BALIK" di Bab 2 ada, tapi terlalu singkat (temuan 3).
1. [WAJIB] bab-1 n1-4, dtk ±14–16 (js:533, JW js:454) — di "makan apa?", ikon "?" di atas simpul capung & burung terpotong tepi atas layar, di 16:9 maupun 9:16. Yang terlihat cuma titik bawahnya, padahal ini gambar punchline. → Kecilkan `size` untuk dua simpul atas, atau taruh "?" di samping/bawah simpul, atau turunkan `JW.c[1]`/kamera ±8 px (jangan menambah zoom).
2. [WAJIB] bab-1 n1-3 9:16, dtk ±10–11 (js:521, RR js:438) — stiker `party` di [0.72, 0.36] menutupi wajah Andi tepat saat ia masuk. Andi (x 104) juga bertumpuk dengan Bidan Yuli (x 116) sampai "Tunggu dulu…" hitam-putih. → V: Andi ke x ±88–92 (atau Yuli ke ±126), stiker ke [0.3, 0.36] / dekat kartu angka.
3. [WAJIB] bab-2 n2-j (js:553) — cue `at: 'rawa'` cocok dengan "be**rawa**l" (huruf ke-10), jadi jam NOVEMBER menimpa "<< KILAS BALIK" setelah ±0,7 dtk (cuplikan long: KILAS BALIK hanya 1 frame, 1,5 dtk → NOVEMBER 2,2 dtk). Cue yang sama membuat glow `Asw4` (siluet putih penuh petak sawah) berkedip di kata yang salah dan tampak seperti kotak putih rusak. → `at: 'tepi rawa'` untuk jam (KILAS BALIK tampil ±2,3 dtk). Ganti glow sawah dengan glow rawa/teratai, atau hapus.
4. [SARAN] bab-1 n1-1 9:16 (HK js:416) — zoom 1,6×1,2 memotong Andi separuh di tepi kanan saat PLAK (dtk 2–5). Jendela berbulan (penanda malam) juga tidak masuk bingkai, dan ±45% bawah layar hanya lantai. → Kamera V x ±108–110, zoom akhir ±1,7, jendela digeser ke dalam bingkai V.
5. [SARAN] bab-1 sambungan kamar → ruang rawat (`transition: 'cut'`, js:440), dtk ±5,6 — layar hitam penuh ±0,2 dtk, meredup ±0,4 dtk. Masih di bawah batas 0,4 dtk, tapi naskah minta "tanpa jeda hitam". → Potong keras tanpa fade, atau `swipe` seperti adegan lain.
6. [SARAN] bab-1 n1-4 — tempat "kolam Pak Tarno" kurang dikenali: simpul menutupi langit senja, kolam di 16:9 tertutup caption. Di 9:16 Pak Tarno terpotong separuh di tepi kiri dan mug PAK TARNO (js:534) menutupi atas simpul ikan. → Label kecil "KOLAM PAK TARNO" di detik pertama adegan. V: Pak Tarno x ±92, mug digeser agar tidak menutupi simpul ikan.
7. [SARAN] bab-1 n1-1 dtk ±2–3 (js:501) — emote `sweat` Raka menimpa tag "RAKA" (terbaca "RA✦KA"). n1-2 dtk ±10 (js:518): emote hati Bidan Yuli tertutup kartu angka (16:9). → Geser emote / `untag` lebih awal, emote hati sesudah kartu mengecil.
8. [SARAN] Durasi hook draf ±17–18 dtk (pace.js 17 dtk; rekaman 0,3–18,6 dtk), sedangkan naskah ±14 dtk. → Setelah VO 1,2× masuk, cek ulang ≤ 15 dtk.
Catatan: 3 detik pertama short (Bab 3–10) belum diskor di cek ini. Cuplikan short Bab 6–7 membuka dengan bigHook di atas peta, lalu awan di ±10 dtk. Perlu dinilai di Gerbang B berikutnya. Temuan WAJIB 2–3 Gerbang B 9 Des (kartu kutipan bab-10/11, label bab-5) tidak dicek ulang di sini.
Lolos:
- Mesin `src/engine.js` (swipe, buzz, poof, strike, counter/count, link/unlink, music, until, prefix jam, emote size) tidak mengubah video lama. Paylater (`#paylater--h`, 30 dtk) diputar berdampingan dengan mesin lama 773fccb (port 8124) dan mesin baru: selisih piksel ≤ 0,05 di semua frame (kecuali saat kamera bergerak, karena beda waktu), adegan & label sama dengan render `renders/paylater_long_16x9.mp4`, tanpa error.
- Grep cerita lama: kunci baru tidak dipakai di tingkat langkah. `count` di motor-listrik ada di `traffic` adegan; `prefix` di wapres-kosong ada di `chart`.
- Bab 6–7 (sprite HD kelelawar & capung baru): rapi di 16:9 long & 9:16 short, tanpa error.
- pace.js: bab-1 jeda terlama 1,2 dtk dg cue. clouds.js: tanpa awan di bab-1. Console/halaman: 0 error (rekaman bab-1 h/v, bab-2/6/7).
Dicek: tools/record.js bab-1 h & v → ffmpeg fps=1 (lembar kontak 0–16 dtk) & fps=10 (deteksi layar gelap); preview-frames bab-2, bab-6--long/bab-6 (v), bab-7--long/bab-7 (v); cuplikan 9 dtk bab-2--long h & v; A/B mesin lama vs baru pada paylater; grep kunci langkah di stories/*.js; pace.js; clouds.js; vo-lines --changed (5 kalimat bab-1 = draf, wajar). Lembar kontak Vino `renders/tanpa-nyamuk_bab1_hook_{h,v}.png` cocok dengan rekaman sendiri.

## Gerbang B (cek ulang 2: perbaikan hook Bab 1, commit 0c676e6) — 2026-12-10 — LULUS
**Skor hook: 16:9 = 9/10 · 9:16 = 8/10. Uji 3 detik: LULUS** (kamar malam, kawanan nyamuk mengerubungi Raka, "NGIIING…", wajah PLAK Andi). Lembar kontak 1 frame/detik buatan sendiri (rekaman `tools/record.js`, 0–16 dtk).
Temuan sebelumnya:
- WAJIB 1 ✔ — Semua "?" utuh di kedua format. 16:9: "?" di sisi luar simpul capung & burung. 9:16: "?" di sudut bawah simpul. "?" besar ada di dalam simpul pusat.
- WAJIB 2 ✔ — 9:16: Andi (x 90) tidak lagi bertumpuk dengan Bidan Yuli, dan stiker party ada di antara keduanya tanpa menutupi wajah.
- WAJIB 3 ✔ — Bab 2 "<< KILAS BALIK" tampil ±3 dtk (cuplikan long 1,1–4,2 dtk, h & v), lalu ">> NOVEMBER". Kedip sawah sudah hilang.
- SARAN 4 ✔ — Kamar 9:16: Andi utuh, jendela malam masuk bingkai.
- SARAN 5 ✔ — Transisi 'hard': kamar → ruang rawat tanpa redup/hitam (luminans tiap 0,1 dtk tidak pernah turun di tengah hook).
- SARAN 6 ✔ — Label "KOLAM PAK TARNO" ada, Pak Tarno 9:16 utuh, mug tidak menutupi simpul.
- SARAN 7 ✔ — Emote keringat di samping Raka (tag RAKA bersih), emote hati di samping kepala Yuli.
- SARAN 8 — tetap terbuka sampai VO masuk. Rekaman draf: hook 0,3–17,6 dtk termasuk redup akhir bab.
1. [SARAN] bab-1 n1-1 (hookKamar `endPause: 60`) — hasil "Lenyap" (kamar bersih, Raka tidur Zzz, wajah senang) hanya ±0,5 dtk sebelum potong keras (h 4,7–5,0 dtk, v 5,0–5,3 dtk). → endPause ±300 ms supaya momen premis sempat terbaca.
2. [SARAN] bab-1 n1-4 9:16 — kata kunci "MEREKA MAKAN APA?" menutupi badan Pak Tarno; kepalanya masih terlihat. → Pak Tarno sedikit lebih rendah/ke kanan, atau biarkan (singkat).
3. [SARAN] bab-2 n2-1 (di luar hook) — cue `at: 'rawa'` cocok dengan "Kampung **Rawa** Indah", jadi kamera ke rawa sebelum "sawah" (urutan gambar rawa → sawah, ucapan sawah → rawa). → `at: ', rawa'`.
Mesin tetap aman untuk video lama:
- Transisi 'hard' hanya jalan bila `transition === 'hard'`. Grep: tidak ada di cerita lama.
- Emote `dx/dy` default 0, jadi hitungannya sama persis. Grep: tidak ada emote ber-dx/dy di cerita lama.
- A/B paylater 30 dtk, mesin lama 773fccb (port 8124) vs mesin baru (port 8123): selisih piksel ≤ 0,03 di semua frame kecuali saat muat/gerak kamera (beda waktu). Waktu adegan sama, 0 error.
Dicek: record.js bab-1 h & v → ffmpeg fps=1 (lembar kontak) & fps=10 (luminans, momen poof, masuknya Andi, jaring); cuplikan 6 dtk bab-2--long h & v (tiap 0,3 dtk); A/B paylater; grep `'hard'`/emote dx dy di stories/*.js; pace.js (bab-1 jeda dg cue 1,2 dtk); clouds.js (tanpa awan di bab-1). Server & perekam dimatikan lewat PID sendiri.

## Gerbang C (long 16:9 & 9:16) — 2026-12-24 — PERBAIKI
**Nilai: long 16:9 = 7,8 · long 9:16 = 6,8.** Hook, naskah, dan suara kuat; gaya HD setara video terbaru. Ada beberapa adegan Bab 5–11 yang salah bingkai atau tertutup.
**Penting untuk short:** cacat 1–5 ada di Bab 6, 8, 9, 10, jadi hampir pasti ikut di short yang sedang dirender. Perbaiki dulu, baru render short.

### WAJIB — murah (posisi/teks/urutan di `stories/tanpa-nyamuk.js`, tanpa suara baru)
1. [WAJIB] Bab 10 n10-5 (js:874), dtk ±418–421, kedua format — stempel "BUKAN REKAYASA GENETIK" terpotong. 16:9 terbaca "…KAN REKAYASA GENETI", 9:16 terbaca "REKAYASA GE…", yaitu **kebalikan faktanya**. → stempel pendek "ALAMI" atau dua baris/ukuran kecil.
2. [WAJIB] Bab 9 n9-1 (js:824), dtk ±366–369, kedua format — label ANDI dan BIDAN YULI melayang di ruang kosong, kedua tokoh tidak tampak selama percakapan. → turunkan kamera/zoom sampai keduanya masuk bingkai.
3. [WAJIB] Bab 8 n8-7 s.d. n8-8 (js:790–792), dtk ±343–348, kedua format — struk lama masih menutupi kartu "BEBAN DENGUE NASIONAL". Di 16:9 kartu tertutup sebagian besar, di 9:16 seluruhnya; teks kunci "RATUSAN JUTA DOLAR" juga gelap. → tutup struk sebelum kartu muncul.
4. [WAJIB] Bab 8 struk, dtk ±336–348 — judul "BELANJA ANTI-NYAMUK · SETAHUN" keluar dari kertas, di 9:16 terpotong "· SE". → "ANTI-NYAMUK SETAHUN".
5. [WAJIB] Bab 6, dtk ±239–262, kedua format — kantong pakan dan toples menutupi kepala Pak Tarno selama ±20 dtk. → geser properti ke samping / `hide` setelah n6-8.

### WAJIB — penataan 9:16
6. [WAJIB] Bab 5, 9:16 dtk ±171–195 — selama ±25 dtk layar hampir hanya laut dan potongan pulau; titik kasus tidak tampak sampai Papua muncul (±183), bola dunia terpotong separuh, Bidan Yuli tidak tampak. → kamera V ke wilayah berisi atau perkecil peta, bola dunia di tengah.
7. [WAJIB] Bab 2 & 10, 9:16 dtk ±41–48, ±51, ±442–444 — label "BU NINGSIH · JUMANTIK" dan "PAK TARNO · CUPANG" lebih lebar dari layar, terpotong saat perkenalan tokoh. → di 9:16 cukup namanya (perannya sudah ada di kata kunci).

### SARAN
8. [SARAN] Bab 8, ±328–352 — wajah Bu Ningsih tertutup taplak meja, hanya puncak kerudung terlihat. → naikkan tokoh atau turunkan meja.
9. [SARAN] Bab 3 n3-1, 9:16 ±78–80 — "Dua kamar berdampingan" hanya menampilkan sisi TANPA. → sapuan A → B.
10. [SARAN] 9:16 — 40–50% bawah layar sering hanya lantai/tanah (Bab 3, 4, 6, 7, 9); Bab 4 n4-14 tanpa tokoh dan label rantai tidak tampak.
11. [SARAN] Bab 9 — barisan ikon terpotong tepi; di 9:16 dari 100 ikon hanya ±40 terlihat, jadi perbandingan ±2,5% kurang terbaca.
12. [SARAN] Bab 9 n9-8 — hanya satu nyamuk di kaca pembesar saat Aedes dan Anopheles disebut.
13. [SARAN] Bab 11 — peta tenang ±35 dtk dengan sedikit kejadian; papan skor akhir hanya ±1 dtk → tahan ≥2 dtk.
14. [SARAN] Label kecil di tepi atas tertutup lencana jam/sisi (Bab 4, 5, 7, 9); isinya sudah ada di kata kunci, jadi boleh dihapus.
15. [SARAN] Volume ±-18,5 LUFS → ±-14 (puncak sudah -0,4 dBFS, pakai limiter).

**Angka:** layar = naskah & riset (160 ribu+; 98.946; 265; 6 dari 10; 706.297; ±30%; 95%; ±610.000; <2%; ±3.500; 88 = ±2,5%; −77%/−86%; 5 kota ±7 jt; struk 360+240+150+80+60 = Rp890.000 benar; skor 4:2). F01 (98.946/265) tetap ⚠ sampai ada rilis resmi Kemenkes.
**Ukuran:** master 229 MB dan 173 MB, di atas batas GitHub, tetapi memang di-`.gitignore`; pratinjau 45 & 41 MB aman. Unggah master lewat R2 setelah lulus.
Dicek: ffprobe; vo-lines --changed = 0; 156 kalimat long dicocokkan ke audio kedua format, semua ada dan urut (yang tidak ada hanya kalimat khusus short); hening, layar hitam/beku (beku 2,8 dtk hanya di kartu kutipan), kata terakhir; lembar kontak 16:9 tiap 1,25 dtk dan 9:16 tiap 1,6 dtk; 67 frame besar.
Belum dicek: 8 short (Bab 3–10, belum ada); menonton utuh dengan suara; lafal; berkas pratinjau 720p.

## Gerbang C cek ulang (kode f2ce169, pratinjau 720p d4e918e) — 2026-12-24 — PERBAIKI
**Nilai: long 16:9 = 8,8 · long 9:16 = 8,7** (sebelumnya 7,8 dan 6,8). Ketujuh WAJIB lama selesai. Tersisa **satu WAJIB baru**, murah dan tanpa suara baru, yang baru terlihat setelah struk tidak lagi menutupinya.

**WAJIB lama: 7/7 SELESAI**
1. Stempel Bab 10 "BUKAN REKAYASA / GENETIK" utuh dua baris di kedua format (421,5–423), pas dengan ucapannya.
2. Bab 9: Andi dan Bidan Yuli utuh, label di atas kepala masing-masing.
3–4. Bab 8: struk hilang sebelum kartu muncul; judul "ANTI-NYAMUK SETAHUN" muat di kertas.
5. Bab 6: kantong pakan dan toples di samping, wajah Pak Tarno bersih.
6. Bab 5 9:16: Papua, titik kasus, Bidan Yuli, dan bola dunia terlihat.
7. Bab 2 dan 10 9:16: label nama muat di layar.

**WAJIB baru (kedua format + short Bab 8)**
1. [WAJIB] Bab 8 n8-7 s.d. n8-8, dtk ±344–350 — kartu "BEBAN DENGUE NASIONAL (studi 2015–2017)" menampilkan batang Obat **3**, Rawat inap **5**, Hari kerja hilang **4**: tanpa satuan, dan rinciannya tidak ada di riset (F08 hanya memuat total). Penonton akan membacanya sebagai data studi. Ini sudah ada sejak versi lama dan terlewat di cek saya sebelumnya karena tertutup struk. → ganti dengan kartu tanpa rincian, mis. `counter: 'BEBAN DENGUE SETAHUN'`, `value: 'RATUSAN JUTA US$'`, `src: 'studi 2015–2017'`; obat, rawat inap, dan hari kerja cukup ikon atau label tanpa angka.

**Teks n8-7 "RATUSAN JUTA DOLAR":** cocok dengan ucapan ("ditaksir ratusan juta dolar setahun") dan sumber F08 (US$381 juta dan US$681 juta). Tahun studi terbaca di judul kartu di kedua format; saat kartu diganti, tahunnya **harus tetap ada**.

**SARAN (kerjakan A–B sekalian, sisanya boleh dilewati)**
A. [SARAN] Bab 9 n9-8, dtk 387–390 — cue `'Anopheles'` tidak ditemukan di teks ucapan ("a-no-fe-les"), jadi menyala di detik 0 saat kamera masih bergerak. Akibatnya di 9:16 label ANOPHELES hilang (hanya AEDES berlabel), di 16:9 label muncul ±2 dtk sebelum diucapkan. → `at: 'a-no-fe'` untuk nyamuk dan labelnya. Sebab yang sama: n8-6 `'DBD'` → `'de be de'` dan n10-3 `'Wolbachia'` → `'wol-ba'` (lompatan nyamuk tidak terlihat). n5-1 `'DBD'` biarkan, dialognya memang pas di awal.
B. [SARAN] Bab 9 n9-8 16:9 — nyamuk Aedes dan labelnya bertumpuk dengan kisi ikon. → sembunyikan kisi atau geser kamera ke kanan (di 9:16 sudah bersih).
C. [SARAN] Bab 9 n9-3 s.d. n9-7 16:9 — kata kunci menutupi baris bawah kisi, termasuk satu dari tiga ikon merah; kepala Andi dan Yuli mengintip di tepi bawah. → kisi naik/diperkecil sedikit.
D. [SARAN] Bab 10 n10-5 16:9 — stempel menutupi badan nyamuk Wolbachia ±1,3 dtk. → geser stempel ke kanan atas.
E. [SARAN] 9:16 — sepatu baru (353,7–354,8) terpotong tepi kanan; Bidan Yuli separuh badan di tepi kanan (187–191); titik kota terakhir tertutup kata kunci (438–439).
F. [SARAN] 9:16 — catatan "Simulasi · ilustrasi" bertumpuk dengan lencana TANPA/ADA NYAMUK sepanjang film. → `noteY` ke tepi bawah seperti Baca Pikiran.
G. [SARAN] Short Bab 5 — chip pembuka "BUKAN HARIMAU / NYAMUK!" selebar layar dan mepet terpotong di kiri. → "HARIMAU?" + "NYAMUK!". Short Bab 4 — label rantai masih tertinggal di bawah papan skor dan jam saat penutup. → `clearLabels` di n4-o.

**SARAN lama:** 8, 9, 11, 13, 15 selesai (skor akhir tampil ±2,7 dtk sampai "empat lawan dua"; suara −14,3 LUFS, puncak −1,3 dBFS; 100 ikon utuh di kedua format). 12 sebagian (butir A). 10 dan 14 membaik.

**Lanjut render?** Belum. Setelah WAJIB 1 (sebaiknya bersama A–B) diperbaiki, cukup kirim potongan Bab 8 dan Bab 9 dua format; bila bersih, aman langsung render long 1080p dan 8 short tanpa pratinjau penuh lagi. Master 1080p lama (20 Des) jangan diunggah.

Dicek: 156 kalimat long dicocokkan ke audio kedua pratinjau (semua ada dan urut, jeda terpanjang 2,7 dtk antar-bab); lembar kontak tiap 1,6 dtk seluruh film × 2 format; 35 frame besar; frame rapat Bab 5, 8, 9, 10, 11; semua cue kata dicocokkan ke teks ucapan (4 kalimat tidak cocok, lihat A); layar hitam hanya kedip transisi ≤ 0,27 dtk; `vo-lines --changed` = 0; 8 short 9:16 diputar utuh di pemutar (1 frame/±2 dtk, 0 error).
Belum dicek: berkas MP4 short (belum ada) dan 1080p baru; lafal dan rasa suara (tidak bisa mendengar).

## Gerbang C cek singkat potongan Bab 8 dan 9 (commit 6575153) — 2026-12-24 — PERBAIKI (1 WAJIB kecil di Bab 9)
**Nilai: 16:9 = 9,0 · 9:16 = 8,9.** Bab 8 LULUS. Bab 9 tersisa satu hal yang baru terlihat setelah label dan kisi ikon dibetulkan.

| Diperiksa | Hasil |
|---|---|
| Bab 8 kartu "BEBAN DENGUE NASIONAL / RATUSAN JUTA US$ / studi 2015–2017" | ✔ tanpa angka rincian, utuh dan terbaca di dua format, tampil ±5 dtk, cocok dengan F08 dan ucapan |
| Bab 8 wajah Bu Ningsih pada "de be de" | ✔ muncul bersama katanya |
| Bab 9 label ANOPHELES tepat kata | ✔ waktunya: kata mulai ±26,3 dtk, label 26,5 dtk, sama di dua format · ✘ letaknya, lihat WAJIB |
| Bab 9 ikon bertumpuk | ✔ kisi hilang di 16:9 saat Aedes/Anopheles |
| Bab 9 "88 JENIS (±2,5%)" | ✔ F19: 88 dari 3.578 = 2,46%; tiga ikon merah dari seratus |
| Bab 10 n10-3 (kode) | ✔ `'wol-ba'` ada di teks ucapan "wol-ba-ki-a", `nyW` ada di adegan itu, muncul di "bakteri" lalu melompat |

1. [WAJIB] Bab 9 n9-8, potongan dtk 24,1–27,7 — tulisan ANOPHELES menempel pada **Bidan Yuli**. Di 9:16 label merahnya tepat di atas kepala Yuli ±1,2 dtk, persis cara nama "BIDAN YULI" ditampilkan sebelumnya, jadi ia seperti diberi nama Anopheles. Di 16:9 kata kunci ANOPHELES menutupi mata Yuli ±3 dtk. → Tiga perubahan kecil di `stories/tanpa-nyamuk.js`:
   - label ANOPHELES: `x: v(170, 161), y: v(69, 47)` (di 9:16 pindah ke atas nyamuknya);
   - n9-8, khusus 16:9: `{ move: 'yuli', to: 182, dur: 350 }` sebelum `cam(...)`;
   - n9-9, khusus 16:9: `{ move: 'yuli', to: 160, dur: 900 }` supaya ia kembali.

   Sudah saya coba di pemutar tanpa mengubah berkas: kedua format bersih, 0 error, adegan sesudahnya tidak berubah.

**Aman untuk render 1080p dan 8 short?** Belum dengan commit 6575153. **Aman begitu tiga perubahan di atas masuk persis**; tidak perlu potongan baru atau cek ulang sebelum render. Master lama (20 Des) tetap jangan diunggah.

SARAN (boleh dilewati): 9:16 n9-9 s.d. n9-10 — sisa kolom ikon terpotong di tepi kanan; sembunyikan kisi di n9-8 untuk dua format, bukan hanya 16:9. 16:9 n9-5 — kata kunci menutupi satu dari tiga ikon merah.

Dicek: keempat potongan (lembar kontak tiap 1,5 dtk; rapat 0,2 dtk dan 1/30 dtk di n9-8), waktu suara dicocokkan lewat korelasi audio, `vo-lines --changed` = 0, uji usulan di pemutar dua format.
Belum dicek: Bab 10 dalam gambar; lafal (tidak bisa mendengar); long utuh setelah commit ini.
