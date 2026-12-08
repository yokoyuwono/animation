# Andaikan Borobudur Dibangun Hari Ini: Lebih Cepat atau Lebih Lama? — skema (draf 1)

**Format:** seri "Andaikan", gaya peta + adegan dekat, sprite HD (`hd: true`), layar terbelah 9:16 `vSwap: true` + `bigTags`, `vLow`, `chapterCards: false`.
**±7 menit, 11 bab** · **8 short** (Bab 3–10, ±40–50 dtk). Bab 1, 2, 11 khusus video panjang (`short: false`).
**Tokoh tetap:** **Andi** (penjelajah Andaikan): memejamkan mata di pelataran, lalu melihat bukit yang sama di dua zaman. Selalu berdiri di tanah/pelataran, **tidak pernah memanjat stupa**.
**Tokoh lokal (fiktif):**
- Sisi **800-AN**: **Ki Wira** (kepala tukang batu, ±50 th, ikat kepala, kain cokelat) · **Sekar** (12 th, anak magang pemahat; di Bab 1 & 11 tampil tua beruban).
- Sisi **2026**: **Bu Ratna** (insinyur sipil, kepala proyek, helm putih, rompi oranye) · **Gilang** (12 th, anak pemahat batu dari Muntilan; di Bab 11 dewasa, rompi pelestari).
- Pasangan cermin: Ki Wira ⇄ Bu Ratna (pemimpin), Sekar ⇄ Gilang (anak yang belajar memahat).
**Tempat pusat (peta yang sama tiap bab):** **Bukit di Lembah Kedu, Magelang** — bukit di tengah, Sungai Progo (kiri) & Elo (kanan),
Merapi–Merbabu (kanan atas), Sindoro–Sumbing (kiri atas), Perbukitan Menoreh (bawah), sawah.
- Versi **800-AN**: hutan, desa kayu beratap ijuk, sawah, dapur umum, lumbung, tumpukan batu di tepi sungai, bengkel pahat beratap daun, jalan setapak.
- Versi **2026**: jalan aspal, pagar seng proyek, kantor proyek (kontainer), crane, truk tronton, gergaji batu, warung nasi, papan "PROYEK CANDI — ANDAIAN".
- Candi tumbuh bertahap di tengah peta (`swapAll`): bukit kosong → teras bawah → dinding berelief → teras lingkaran → stupa induk.
**Layar terbelah:** kiri **800-AN** (cokelat/oranye hangat, obor, langit senja) · kanan **2026** (teal/biru, lampu proyek). Jam: kiri **TAHUN 780 → 833**, kanan **2026 → 2036**.
**Skor:** papan skor mini di pojok (`{ score, corner: true }`) **800-AN vs 2026**, 1 poin per bab untuk pemenang tantangan bab itu:
Bab 3 angkut → 2026 · Bab 4 sambungan → 800 · Bab 5 biaya → seri · Bab 6 relief → 800 · Bab 7 air → 2026 · Bab 8 gempa & abu → 800 · Bab 9 waktu → 2026 → **4–4**.
Bab 10 twist: papan skor menyatu jadi **"800 + 2026 = SATU TIM"** (yang menang = yang merawat).
**Alur:** tiap bab dibuka kalimat jembatan lewat Andi dari bukit yang sama; tiap bab = hook → perbandingan 800 vs 2026 → punchline + skor.
**Semua angka 2026 (biaya, truk, jadwal, jumlah pekerja) = ilustrasi**; angka sejarah = perkiraan ahli (lihat `borobudur-hari-ini.riset.md`).
**Etika:** Borobudur tempat suci umat Buddha. Tanpa memanjat stupa, tanpa lelucon pada arca/relief/ibadah. Humor hanya di urusan proyek. Tanpa polemik chattra, tanpa teori konspirasi, tanpa nama pejabat.

| Bab | Isi | Peta / adegan dekat | Momen visual | ±Durasi |
|---|---|---|---|---|
| 1 Hook *(long)* | Kilas maju: Sekar beruban memasang batu terakhir (830-an) vs Bu Ratna menatap jadwal molor (203X). "Lebih cepat atau lebih lama?" → "Andaikan… ayo kita lihat!" | Peta terbelah (candi jadi), lalu 2 adegan dekat singkat | `bigHook: 'ANDAIKAN BOROBUDUR'`, chips **800-AN** vs **2026**, jam berputar | 35 dtk |
| 2 Satu bukit, dua zaman *(long)* | Lembah Kedu, Progo–Elo, gunung api; Borobudur tempat suci yang masih dipakai (Waisak, Mendut→Borobudur). Andi memejamkan mata → bukit kosong terbelah; perkenalan Ki Wira, Sekar, Bu Ratna, Gilang; rancangan sama: 123 m, 42 m | Peta pusat hari ini → peta terbelah bukit kosong | lampion Waisak (jauh, hormat), garis belah turun dari langit, kartu nama tokoh, papan skor 0–0 | 50 dtk |
| 3 Dua juta balok | 55.000 m³ (=22 kolam olimpiade), 1,6–2 juta balok andesit dari sungai & lahar. 800: tenaga otot, ±100 balok/hari *(ilustrasi)*. 2026: truk 20 ton, ±7.000 rit, ±4 bulan *(ilustrasi)* | Peta: jalur sungai → bukit; adegan dekat tepi sungai vs jalan proyek | Andi gagal angkat satu balok; barisan pemikul vs konvoi truk; penghitung rit. **Skor 0–1** | 45 dtk |
| 4 Tanpa semen | Mitos putih telur dibantah; 4 sambungan kunci (ekor burung, takikan, purus-lubang, alur-lidah). 2026: rencana rangka beton → Gilang: "bisa dibongkar?" → batu bernomor saat pemugaran → Bu Ratna pakai kunci kuno + gergaji mesin | Adegan dekat bengkel pahat (800) vs lapangan potong batu (2026) | telur dicoret (stempel MITOS), animasi balok masuk seperti puzzle, nomor muncul di batu. **Skor 1–1** | 45 dtk |
| 5 Struk proyek | 800: tanpa slip gaji, beras Lembah Kedu, dapur umum, jumlah pekerja tak tercatat. 2026: UMK Kab. Magelang Rp2,6 jt; struk: batu Rp4,7 M · upah Rp480 M · makan Rp37,5 M · alat & lain ±Rp400 M = hampir Rp1 T *(ilustrasi)*; batu < 1% | Dapur umum & lumbung (800) vs kantor proyek (2026) | struk tagihan memanjang (kaching), baris "BATU" disorot kecil. **Skor 2–2 (seri)** | 45 dtk |
| 6 2.672 panel relief | 1.460 bercerita, >3 km, 504 arca. 800: Sekar latihan daun & ombak bertahun-tahun; relief = ajaran & potret zaman (kapal bercadik, tumbuhan). 2026: pindai 3D, mesin pahat komputer, detail tetap tangan pemahat Muntilan | Bengkel pahat (800) vs bengkel ayah Gilang (2026) | panel relief kosong terisi garis demi garis; pemindai 3D berkedip (wireframe). **Skor 3–2** | 45 dtk |
| 7 Musim hujan | Air = musuh batu. 800: jaladwara (mulut makhluk mitologi) membuang air hujan. 2026: pipa tersembunyi. Fakta: pemugaran 1973–1983 memasang pelat beton, lapisan kedap air & drainase di dalam candi | Peta: hujan (`rain`) di dua sisi; adegan dekat teras candi (tampak samping, dari bawah) | air memancur dari jaladwara; potongan dinding memperlihatkan pipa & beton di dalam. **Skor 3–3** | 45 dtk |
| 8 Gempa & abu | Gempa Mei 2006: Prambanan rusak, Borobudur selamat tanpa kerusakan berarti. Merapi Nov 2010: abu menutup candi, ditutup, dibersihkan berbulan-bulan. 800: tanpa peringatan, batu disusun ulang. 2026: peringatan dini, tapi beton retak sulit disusun ulang | Peta: guncangan (kamera goyang) & abu turun; adegan dekat pelataran tertutup abu | sapu & kuas membersihkan abu, batu bergeser lalu ditata ulang. **Skor 4–3** | 45 dtk |
| 9 Jadi, berapa lama? | 800: tanpa catatan; mulai ±780, 5 tahap, prasasti 824 diduga terkait; >50 tahun; Ki Wira mungkin tak melihatnya selesai. 2026: 2 tahun kajian & izin, hujan, truk telat, pemahat terbatas → ±10 tahun *(ilustrasi)*; pembanding: pemugaran II 10 tahun, ±600 pekerja → ±5× lebih cepat | Peta: jam dua sisi berputar, candi tumbuh (`swapAll`) | jam 780→833 vs 2026→2036; bagan jadwal molor; Ki Wira menyerahkan pahat ke Sekar. **Skor 4–4** | 50 dtk |
| 10 Twist: 1.200 tahun | Gedung modern dirancang ±50 tahun; Borobudur ±1.200 tahun. Rahasianya perawatan: prasasti 842 (tanah bebas pajak untuk merawat), ditinggalkan & tertimbun, ditemukan 1814, dipugar 1907–1911 & 1973–1983, Warisan Dunia 1991, yasti dipugar 2026 (batu bernomor). Awet karena dirawat | Peta pusat: garis waktu di langit; candi tertimbun semak → bersih | lini masa 842→1814→1907→1973→1991→2026; papan skor menyatu "800 + 2026 = SATU TIM" | 50 dtk |
| 11 Penutup *(long)* | Andi membuka mata; Sekar tua & Gilang dewasa (pelestari) — satu pekerjaan: menjaga. Hormati aturan tempat suci. CTA: bangunan hari ini mana yang bertahan 1.000 tahun? | Peta pusat hari ini, sore; Andi melambai dari pelataran | kartu kutipan untuk tangkapan layar, CTA komentar | 35 dtk |
| | | | **Total** | **±7,7 menit** |

**Durasi:** ±145 kalimat pendek (≤60 huruf). Perkiraan dari naskah (60 ms/huruf + jeda) ada di `borobudur-hari-ini.naskah.md`; dicek lagi dengan `tools/pace.js` setelah animasi.
**Short (8):** Bab 3–10, tiap bab punya pembuka khusus short (contoh Bab 4: "Batu Borobudur direkatkan putih telur? Ternyata bukan.") dan penutup + skor bab itu.
Di short, papan skor hanya menampilkan pemenang bab itu (bukan skor berjalan).

**Sprite baru (HD):**
- Tokoh: Ki Wira, Sekar (anak & tua beruban), Bu Ratna (helm + rompi), Gilang (anak & dewasa rompi pelestari), Andi memikul/gagal angkat batu, Andi memejamkan mata.
- Peta: bukit kosong + 5 tahap candi (tumbuh), Sungai Progo/Elo, gunung api (Merapi berasap), desa kayu, sawah, lumbung, dapur umum, tumpukan batu,
  pagar seng proyek, kantor kontainer, crane, truk tronton, gergaji batu, warung, papan proyek "ANDAIAN".
- Adegan dekat: tepi sungai (balok andesit), bengkel pahat abad ke-9, lapangan potong batu 2026, kantor proyek (map izin, layar jadwal),
  dapur umum, teras candi dengan **jaladwara** (tampak samping), potongan dinding (beton + pipa di dalam), pelataran tertutup abu.
- Benda: balok batu dengan 4 jenis sambungan (animasi mengunci), pahat & palu kayu, panel relief kosong→terisi, pemindai 3D, mesin pahat komputer, struk proyek, telur (MITOS), batu bernomor, lini masa.
- Tidak perlu: arca besar close-up, orang di atas stupa, logo/merek apa pun.

**Fakta (cek ulang sebelum suara):** ringkasan di `borobudur-hari-ini.riset.md` bagian E
(volume 55.000 vs 60.000 m³, jumlah balok 1,6–2 juta, relief ">3 km", status selesai pemugaran yasti 2026, harga andesit 2026).
