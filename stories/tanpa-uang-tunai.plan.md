# Andaikan Uang Tunai Dihapus Besok Pagi — skema (draf 1)

**Format:** seri "Andaikan", gaya peta + adegan dekat, sprite HD (`hd: true`), `vSwap: true` + `bigTags` (9:16 satu sisi penuh, pindah dengan sapuan),
`vLow: true`, `chapterCards: false`, **±7,6 menit, 11 bab**, **8 short** (Bab 3–10). Naskah: `tanpa-uang-tunai.naskah.md` · riset: `tanpa-uang-tunai.riset.md`.
**Tokoh tetap:** **Andi** (penjelajah Andaikan) — datang ke Pasar Kemuning, menurunkan kacamata selam lalu "menyelam" ke versi tanpa tunai, naik lagi di akhir.
**Tokoh lokal (fiktif):** **Mbah Sumi** (68, penjual pecel, HP jadul), **Dimas** (11, cucu Mbah Sumi, celengan ayam),
**Mbak Lilis** (±35, warung kelontong serba pindai), **Pak Jaja** (±55, tukang parkir, rompi oranye & peluit),
**Pak Rahmat** (±60, bendahara masjid, peci), **Bu Narti** (penjual sayur dari Dusun Atas, caping & keranjang).
**Tempat pusat (peta yang sama tiap bab):** **Pasar Kemuning** (fiktif) tampak atas — lapak pecel Mbah Sumi, warung Mbak Lilis, parkiran & pos Pak Jaja,
gang & rumah Dimas, masjid kecil di ujung pasar (kotak amal), ATM di sudut, pangkalan angkot, jalan menanjak ke **Dusun Atas** (bukit, menara sinyal jauh) di tepi peta.
**Layar terbelah:** kiri **ADA TUNAI** (oranye/kuning koin, hari ini) · kanan **TANPA TUNAI** (teal, andaian: stiker kode bayar di mana-mana, ATM dibungkus terpal).
**Label tetap di pojok (long & semua short):** `ANDAIAN · RUPIAH TUNAI TETAP SAH` (anti-hoaks).
**Jam simulasi:** HARI 1 → MINGGU 1 → MINGGU 2 → MINGGU 3 → BULAN 1 → BULAN 3 → BULAN 6.
**Skor:** **pakai papan skor berjalan UNTUNG vs REPOT** — tiap bab +1 di kedua kolom dengan ikon kelompok (bukan angka besar), berakhir **7 : 7 seri**;
twist Bab 10 = kolom REPOT berisi kelompok paling rentan. Di short: `{ score, corner: true }` hanya untuk bab itu.
**Alur:** tiap bab dibuka kalimat jembatan lewat Andi/tokoh lokal dan berangkat dari peta pusat → zoom/awan ke adegan dekat → kembali ke peta untuk skor.
Bab 1 kilas maju (sisi TANPA TUNAI), Bab 2 pasar hari ini (utuh, belum terbelah), Bab 3–9 terbelah, Bab 10 garis belah memudar, Bab 11 pasar utuh lagi.
**Semua angka cerita = ilustrasi**; angka nyata dari sumber resmi (lihat riset). Logo QRIS & merek dompet digital/bank **tidak** digambar.

| Bab | Isi (perbandingan) | Peta / adegan dekat | Momen visual | ±Durasi |
|---|---|---|---|---|
| 1 Hook *(bukan short)* | Kilas maju Senin pagi tanpa tunai: pembeli mengangkat HP, Mbah Sumi mengangkat bahu; koin celengan Dimas tak laku; warung Lilis antre. "Tenang, ini andaian." → "Andaikan… ayo kita lihat!" | Peta sisi TANPA TUNAI → 3 potong adegan dekat cepat | `bigHook: 'ANDAIKAN TANPA TUNAI'`, chips UNTUNG · atau · REPOT?; stempel ANDAIAN | 23 dtk |
| 2 Pasar Kemuning hari ini *(bukan short)* | Perkenalan tokoh; skala: pengguna QRIS 71,9 juta, transaksi +71% setahun, **tapi uang tunai beredar juga +11,5%** → dua-duanya tumbuh; Andi menyelam ke versi tanpa tunai | Peta utuh (`walkers`), zoom tiap tokoh 2–3 dtk; awan → peta terbelah | kartu BI (Okt 2026); Andi menurunkan kacamata selam (`transition: 'clouds'`); papan skor 0 : 0 | 48 dtk |
| 3 Pecel Mbah Sumi | ADA: dibayar lembaran, beres. TANPA: tak punya kode bayar → pembeli pindah ke Lilis (tanpa kembalian, catatan otomatis); hari 3 Mbah "numpang" kode Lilis. Lansia ±1 dari 8, baru ±⅓ online. **UNTUNG pedagang siap pindai · REPOT lansia** | Lapak pecel & warung Lilis tampak samping | antrean `crowd goto` pindah lapak; notifikasi "ting" beruntun; Mbah memegang kertas kode milik Lilis | 46 dtk |
| 4 Seribu, dua ribu | ADA: dua ribuan lecek. TANPA: Pak Jaja tempel kode di rompi; biaya pindai ≤Rp100 rb sudah Rp0, tapi butuh HP, akun, kuota, baterai; pindai gagal, motor pergi; pengamen & tukang sapu bingung. Pembeli senang: kembalian tak lagi permen, bayar pas. **UNTUNG pembeli · REPOT pekerja receh** | Parkiran → kasir warung | ikon HP·akun·kuota·baterai muncul satu-satu; silang merah; toples permen dicoret; struk "PAS" *(ilustrasi)* | 42 dtk |
| 5 Celengan ayam Dimas | ADA: koin berbunyi di celengan. TANPA: celengan "tak berlaku", harus disetor ke rekening orang dewasa; uang saku jadi angka di HP ibu (ibu bisa memantau); Dimas tak bisa "melihat" uangnya habis; literasi keuangan usia 15–17 terendah (56%); *(long)* salam tempel Lebaran hilang. **UNTUNG orang tua · REPOT anak** | Rumah Dimas di gang | celengan berlabel TAK BERLAKU; notifikasi "Dimas jajan" di HP ibu; kartu SNLIK 2026; celengan ayam bertopi pensiun | 43 dtk |
| 6 Kotak amal & amplop kondangan | ADA: lembaran dilipat, tanpa nama. TANPA: kotak amal berkode; Pak Rahmat tak lagi menghitung koin, laporan infak terbuka; stiker harus dijaga (pernah ada stiker palsu, 2023); memberi diam-diam jadi sulit karena nama tercatat; amplop kondangan jadi kode di undangan. **UNTUNG bendahara · REPOT pemberi diam-diam** | Masjid di ujung pasar (serambi/luar, hormat) → meja kondangan | grafik laporan di papan pengumuman; kaca pembesar pada stiker tempelan; daftar nama bergulir; Andi bingung "kasih berapa?" | 44 dtk |
| 7 Belanja jadi lebih boros? | ADA: dompet tipis → Andi berhenti jajan. TANPA: dompet tak terasa tipis, pindai-pindai-pindai; meta-analisis 71 studi/17 negara: efek kecil tapi nyata; tapi riwayat tercatat → yang rajin cek bisa lebih hemat. **UNTUNG yang rajin mencatat · REPOT yang mudah tergoda** | Deretan jajanan pasar | potong cepat 3× (1 dtk); struk menjuntai ke lantai *(ilustrasi)*; kartu jurnal; stempel ES TEH ×14 *(ilustrasi)* | 43 dtk |
| 8 Copet menganggur, penipu pindah | TANPA: copet nganggur, dompet isinya KTP, uang palsu hilang (padahal nyatanya sudah jarang: 4 per sejuta, 2025); penjahat pindah ke HP: pesan/tautan/kode palsu; pusat aduan OJK >700 ribu laporan; HP Mbah Sumi "Anda dapat hadiah!", Dimas merebut HP. **UNTUNG warga pasar · REPOT yang belum waspada** | Lorong pasar → teras rumah Mbah Sumi | siluet copet (tanpa wajah) bengong lalu "masuk" ke layar HP; gelembung palsu berjatuhan; stiker JANGAN DIKLIK! | 45 dtk |
| 9 Dusun tanpa sinyal | Bu Narti: sinyal 1 garis; ±2.000 desa belum dapat 4G. TANPA: sayur laku di pasar, tapi warung dusun tak bisa menerima pindai — saldo ada, beras tak terbeli. ADA (nyata): BI + TNI AL mengantar uang tunai dengan kapal perang ke puluhan pulau (Ekspedisi Rupiah 2026). Ongkos cetak/kirim uang hemat, tapi kampung terjauh kehilangan alat bayar yang pasti jalan. **UNTUNG ongkos cetak uang · REPOT kampung tanpa sinyal** | Peta diperluas ke Dusun Atas → warung dusun; adegan laut & pulau kecil | ikon sinyal berkedip → silang; kapal abu-abu generik membawa peti uang; kartu "Ekspedisi Rupiah" | 47 dtk |
| 10 Twist: skornya seri | Skor 7 : 7 — tapi kolom REPOT = lansia, anak, pekerja receh, kampung jauh (paling rentan); yang untung sudah siap sejak awal. **Fakta:** ini andaian; rupiah kertas & logam tetap sah; UU melarang menolak rupiah (kurungan ≤1 th, denda ≤Rp200 jt); BI: tunai tidak dilarang, pedagang tak boleh menolak tunai; rupiah digital = pelengkap | Peta pusat; garis belah memudar | kolom REPOT disorot; kartu kutipan Pasal 23 UU 7/2011 (layar penuh, untuk tangkapan layar); stempel TETAP SAH; `{ quote }` "Tunai dan pindai saling menambal." | 49 dtk |
| 11 Penutup *(bukan short)* | Andi naik dari "selaman"; Mbah Sumi tetap menerima tunai, Dimas menempel kode bayar → lapak menerima dua-duanya. "Masa depan makin digital, tapi jangan tinggalkan siapa pun." CTA: tim tunai / pindai / dua-duanya? | Peta utuh, pagi → lapak pecel | awan balik; pembeli 1 bayar lembaran, pembeli 2 memindai; Andi melambai | 26 dtk |
| | | | **Total** | **±7,6 menit** |

**Durasi:** 133 kalimat long (≤±63 huruf `speak`); short 42–51 dtk. Dicek ulang dengan `tools/pace.js` setelah animasi.
**Short (8):** Bab 3–10, masing-masing dibuka "Andaikan…" (contoh Bab 4: "Andaikan uang tunai hilang. Bayar parkir dua ribu pakai apa?") dan ditutup pertanyaan komentar.
Bab 10 short memakai 3 baris `short only` sebagai ringkasan untung–repot, lalu fakta hukum — paling layak dibagikan sebagai "cek fakta".

**Sprite baru (HD):** Mbah Sumi (kebaya, HP jadul), Dimas, Mbak Lilis, Pak Jaja (rompi oranye, peluit), Pak Rahmat (peci), Bu Narti (caping, keranjang sayur),
lapak pecel (tampak atas & samping), warung kelontong dengan stiker kode bayar generik, celengan ayam (utuh/pecah/bertopi pensiun), kotak amal kayu, undangan berkode,
ATM berbungkus terpal (tampak atas), rompi berkode, toples permen, struk panjang, HP jadul & HP pintar (layar notifikasi / pesan "hadiah"), siluet copet (tanpa wajah),
masjid kecil (tampak atas & serambi), Dusun Atas di bukit + menara sinyal jauh, kapal abu-abu generik tanpa nomor lambung + peti uang, pulau kecil,
papan skor UNTUNG/REPOT dengan ikon kelompok, kartu kutipan UU. Andi: pose menurunkan/menaikkan kacamata selam.
**Pakai ulang:** peta pasar/kampung `src/sprites-map.js`, `crowd`, `walkers`, `swapAll` (stiker kode bermunculan di sisi kanan), `emote`, `stamp`, `card`, `quote`, SFX notif/kaching/coin/stamp/buzz.

**Fakta (cek ulang ke sumber resmi sebelum suara — rincian & link di riset):**
- QRIS Okt 2026: 71,91 juta pengguna, 51,31 juta merchant, transaksi +70,95% yoy (RDG BI 17–18 Nov 2026).
- Uang kartal yang diedarkan +11,5% yoy (Okt 2026, BI).
- Lansia 11,97% (SUPAS 2025); ±34% lansia mengakses internet (BPS 2025) ⚠.
- MDR QRIS 0% untuk transaksi ≤ Rp100 ribu di semua merchant (berlaku 1 Okt 2026).
- SNLIK 2026: literasi 69,57%, inklusi 93,61%; usia 15–17 th 56,04% (terendah).
- Stiker QRIS palsu di 38 titik kotak amal (April 2023).
- Meta-analisis efek tanpa tunai (Schomburgk dkk., *Journal of Retailing* 2024): 71 makalah, 17 negara, efek kecil tapi signifikan.
- Uang palsu 4 ppm (2025, BI). IASC OJK: 702.342 laporan (Nov 2024 – Sep 2026).
- ±2.000 desa belum terjangkau 4G (BAKTI, Agt 2026) ⚠ angka beda antar sumber.
- Ekspedisi Rupiah Berdaulat 2026: BI + TNI AL, kapal perang, puluhan pulau 3T.
- UU 7/2011 Pasal 23 (1) & Pasal 33 (2) ⚠ cek konsolidasi pasca-UU P2SK/KUHP; BI (Sep 2026): tunai tidak dilarang, merchant wajib menerima tunai; Rupiah Digital = komplemen.

**Pembeda dari `internet-mati` Bab 3:** di sana internet padam → tunai jadi raja (antre ATM, buku utang). Di sini tunai dihapus dan internet normal → fokus siapa yang tertinggal vs diuntungkan,
plus sudut baru (UU rupiah, kapal pengantar uang, efek tanpa tunai, amal & salam tempel). Tidak memakai lagi antre ATM / buku utang.
**Etika:** label ANDAIAN tetap di layar; tanpa merek/logo asli (QRIS hanya disebut lisan sebagai standar BI); masjid disajikan hormat tanpa lelucon ibadah;
tanpa nama pejabat, masjid, atau pelaku nyata; copet = siluet tanpa wajah.
**Thumbnail (saran untuk Kara):** "TIM *TUNAI* / TIM *PINDAI*", wajah Mbah Sumi bingung vs Mbak Lilis senang, barisan koin & HP, bawah "SIAPA YANG REPOT?" + label kecil ANDAIAN.
