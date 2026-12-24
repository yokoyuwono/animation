# Review: Andaikan Semua Orang Bisa Baca Pikiran

## Cek lembar aset — 2026-12-21 — PERBAIKI
1. [WAJIB] `src/sprites-pikiran.js:120` & `:124` (badan utuh) — ekspresi "sok tenang" dan "curiga" hampir kembar: sama-sama mata setengah tertutup + mulut miring datar. Di lebar HP (390 px) Dimas dan Bu Wati di contoh b tampak berwajah sama, padahal lelucon utama = wajah tenang vs balon panik. → "Sok tenang": senyum lebar dipaksakan, mata terbuka melirik, keringat lebih besar. "Curiga": tanpa rona pipi, satu mata menyipit, alis naik jelas, mulut melengkung ke bawah. Terapkan juga di wajah besar.
2. [WAJIB] Contoh adegan c (`tools/aset-baca-pikiran.html`, `bpFoil` di `sprites-pikiran.js:179`) — Pak RT & Salsa berhelm foil tersenyum manis, jadi "takut berpikir" tidak terbaca. `bpFoil` sudah menerima ekspresi, tapi pemanggilan (baris 489) tidak mengisinya. → Buat varian foil panik/tegang dan pakai di adegan c, misalnya ditambah balon kosong di atas helm.
3. [WAJIB] Pose lari Salsa & Bu Wati (`bpLari`) — rok panjang berubah jadi selutut dan kaki terbuka, padahal pose diam roknya sampai mata kaki dan catatan lembar menulis "rok panjang". Tidak konsisten, dan kurang pas untuk seragam SMA serta tokoh berkerudung. → Panjangkan rok sampai betis/mata kaki, atau tutup kaki dengan celana panjang/kaus kaki panjang.
4. [WAJIB] Dimas — "jambul" (ciri di konsep) hanya ada di wajah besar. Sprite badan/peta berambut bulat berponi, jadi terlihat seperti dua orang berbeda. → Naikkan jambul miring di sprite 29x40 sesuai wajah besar.
5. [WAJIB] Peta — Bu Wati tertutup pohon dari dada ke bawah (hanya kepala terlihat), dan pohon itu menempel ke label WARUNG BU WATI. → Geser pohon di `BP_PETA.benda`, lalu taruh Bu Wati di depan warung.
6. [SARAN] Contoh a — ekor kotak ucapan jatuh di ruang kosong antara siswi dan Dimas, jadi pembicaranya kurang jelas. Contoh b lebih baik, tapi ekornya juga belum sampai. → Geser ekor ke atas kepala Dimas.
7. [SARAN] Contoh a — Dimas sudah panik di wajah, sehingga beda ucapan vs pikiran berkurang. → Mulai dari "sok tenang" (versi baru), lalu ganti panik setelah kelas bereaksi.
8. [SARAN] Ibu Dimas — tidak punya wajah besar dan tidak ada ekspresi haru/lembut, padahal momen 6 ("Ibu kangen ngobrol") adalah momen hangat. → Tambah ekspresi haru untuk Ibu & Dimas, plus wajah besar Ibu.
9. [SARAN] Pak Guru — sprite berponi tebal, wajah besar berambut pendek klimis. → Samakan.
10. [SARAN] Salsa — tetes keringat biru menempel di jepit cyan sehingga menyatu, dan hati di tote bag terbaca seperti gumpalan. → Pindahkan keringat ke sisi lain, rapikan bentuk hati.
11. [SARAN] Balon "bocor" — retakan menyentuh huruf A terakhir RAHASIA. Stiker "ketahuan" kecil dan terpenggal KETA/HUAN. → Beri jarak retakan; stiker satu baris, miring, seukuran stiker lain.
12. [SARAN] Andi — wajah besar (aset lama) berkulit lebih terang dan tanpa syal oranye dibanding sprite. → Samakan warna kulit dan tambah syal khusus di varian `bp_andi_face_*`; aset lama jangan diubah.
13. [SARAN] Judul lembar — huruf B Pixelify Sans terbaca G ("Gaca Pikiran", "Gu Wati"). → Pakai Press Start 2P untuk nama tokoh dan judul lembar.

Lolos:
- Kelengkapan: 6 tokoh konsep + Pak Guru, Ibu, siswa/siswi; diam/jalan/lari/duduk, 4 ekspresi, versi peta, perbandingan tinggi. Balon 3 ukuran teks + 6 ikon + gemetar/bocor/kosong/kresek. Peta dengan semua tempat, 5 latar, prop, 8 stiker.
- Andi memakai sprite tetap `andi` (`makeTokohHD('andi')`); tokoh lain satu sprite untuk peta dan adegan dekat, grid 29x40 setara `sprites-hd.js`.
- Contoh a & b terbaca di 390 px. Awan pikiran ungu-putih jelas beda dari kotak ucapan krem. Ekspresi panik, senang, dan semua wajah Oyen kuat.
- Etika: tanpa merek/logo/meme, tanpa telunjuk ke atas, tanpa isi merendahkan. Tidak ada sprite kosong.
- `src/engine.js`: video lama aman. Mesin sebelum vs sesudah d16eb96 pada bab-1 `tanpa-nyamuk`, `indonesia-2045`, `tanpa-gunung-api`: ±1.745 tekstur per cerita, 0 berbeda, 0 kunci bp_ termuat, 0 error halaman. Awalan bp_ tidak dipakai file lama. Uji `pikiran: true` di mesin asli: 578 tekstur bp_ termuat, 0 kosong, 0 error.
- 404 di `indonesia-2045`: `audio/indonesia-2045/manifest.json` belum ada karena video itu belum punya suara. Sudah terjadi di commit sebelumnya (d16eb96~1), bukan akibat perubahan ini.

Dicek: potongan penuh kedua lembar + perbesaran 1,7–3x, simulasi lebar HP 390 px, playwright bab-1 tiga cerita pada d16eb96~1 vs d16eb96, banding isi tekstur. Yang belum dicek: video lama selain tiga itu, dan putaran penuh sampai akhir.

## Cek ulang lembar aset (commit 59b3e76) — 2026-12-21 — PERBAIKI
Temuan WAJIB lama: kelimanya selesai.
- 1 ✔ "Sok tenang" (cengir + keringat) dan "curiga" (satu mata sipit, mulut turun, tangan bersedekap) langsung beda di 390 px.
- 2 ✔ Helm foil: mata melotot, mulut terbuka, tangan di pipi, keringat, balon kosong. Rasa takut terbaca di 390 px.
- 3 ✔ Rok Salsa & Bu Wati panjang sampai sepatu saat lari. 4 ✔ Jambul Dimas sama di badan, peta, dan wajah besar. 5 ✔ Bu Wati utuh di samping warung.
- SARAN 6–13 ✔ dikerjakan semua: ekor ucapan, wajah Dimas di adegan a, haru + wajah Ibu, rambut Pak Guru, keringat/hati Salsa, retakan & stiker, Andi, font. Sisa kecil di butir 3–5.

Cacat baru:
1. [WAJIB] Bu Wati "curiga" (`src/sprites-pikiran.js`, `bpTangan` pose 'lipat' lalu motif bunga di `bpBadan`) — bunga daster digambar di atas kulit lengan, jadi lengan bersedekap terbaca seperti perut terbuka. Muncul di contoh adegan b dan tidak pantas untuk tokoh berkerudung. → Jangan gambar bunga di area lengan; pakai lengan daster panjang sampai pergelangan, hanya telapak yang berwarna kulit.
2. [WAJIB] Pak RT "panik", "curiga", dan helm foil panik — tangan pemegang map biru tetap digambar, jadi tangannya tiga (dua di pipi/bersedekap + satu di map). Muncul di contoh adegan c. → Hilangkan map dan tangannya pada kedua pose itu, atau kepit map di bawah lengan tanpa tangan tambahan.
3. [SARAN] Mata "sok tenang" & "curiga" di badan utuh — garis tepi hitam menyatu dengan pupil, jadi terlihat seperti mata lebam/kacamata hitam di 390 px (paling terasa di siswi & Bu Wati). → Tipiskan tepi atau perlebar putih mata.
4. [SARAN] Helm foil ber-ekspresi — sisa tetes keringat wajah terpotong di tepi helm (titik biru kecil di atas tetes utama). → Hapus keringat `bpMuka` pada varian foil.
5. [SARAN] Wajah besar Ibu — kilau rambut melayang di atas garis kepala, dan pipi/mata kanan menimpa rambut. → Turunkan kilau ke dalam rambut, potong mata/pipi di batas wajah.

Font: Press Start 2P (judul) + VT323 (keterangan) terbaca jelas pada ukuran penuh, huruf B tidak lagi mirip G. Bila seluruh lembar dilihat di HP, keterangan perlu diperbesar; tidak masalah karena bukan bagian video.
Mesin: `src/engine.js` tidak berubah sejak cek sebelumnya. Banding ulang bab-1 tiga cerita vs mesin lama: 0 tekstur berbeda, 0 error. Uji `pikiran: true`: 628 tekstur bp_, 0 kosong, 0 error.
Dicek: potongan penuh kedua lembar, perbesaran 1,8–3,7x, adegan a–c di 390 px, playwright tiga cerita. Belum dicek: pose dan ekspresi yang tidak tampil di lembar.

## Gerbang A (naskah draf 1, commit ac4f761) — 2026-12-22 — PERBAIKI
**Skor hook: 7/10.** Kejadian memalukan, untung lalu ancaman, dan pertanyaan terbuka sudah ada. Yang kurang: di 3 detik pertama hanya terlihat Dimas menyapa. Balon pikiran, yaitu premisnya, baru muncul di ±6,2 dtk, dan total 21 dtk (standar 10–15).

1. [WAJIB] Bab 1 — hook kepanjangan dan premis terlambat. Pangkas kalimat 1 dan 2, dan balon harus terlihat sebelum 3 dtk. Usul (±17 dtk, tetap kalimat utuh, kelonggaran untuk Leo):
   - (1) Mulut Dimas bilang "biasa aja", tapi balon di kepalanya menulis "jantung tolong diam", dan satu kelas membacanya.
   - (2) Hari itu semua bohong tamat, tapi seminggu kemudian satu kampung memakai helm foil.
   - (3) Andaikan semua orang bisa baca pikiran, bohong atau sayang yang lebih dulu ketahuan? Ayo kita lihat!
   "Karena takut pada isi kepalanya sendiri" cukup ditunjukkan lewat gambar.
2. [WAJIB] Bab 10 pembuka short, baris 1–2 — lubang logika. Ibu tidak pernah memakai helm dan balon sudah ada sejak HARI 1, jadi mengapa Dimas "baru malam ini" (HARI 14) membacanya? → Beri alasan di ucapan, mis. selama dua minggu Dimas selalu menjawab sambil lewat dan tidak pernah menoleh. Ini juga menguatkan pesannya.
3. [WAJIB] Bab 4–6 — ketegangan utama bocor. Dimas dan Salsa sekelas di HARI 1 siang dan sekelompok di HARI 2, semua balon terbaca, dan teman sekelas sudah melihat balon Salsa. Tetapi sampai Bab 11 Dimas tetap tidak tahu. → Beri satu lelucon penutup lubang, mis. di Bab 5 setiap kali Dimas menoleh, balon Salsa buru-buru berubah jadi 2 x 2 = 4, sedangkan teman-temannya terlalu menikmati tontonan untuk memberi tahu.
4. [WAJIB] Short Bab 11 — punchline "penghapusnya kok empat" bergantung pada Bab 2 yang bukan short, dan "balon yang dulu terlewat" bergantung pada Bab 3. Pembuka short juga belum menyebut bahwa pikiran bisa dibaca. → Tanam balon dan penghapus di pembuka short (mis. Dimas tiga bulan meminjam penghapus padahal punya empat).
5. [SARAN] Bab 12 baris 3 — jawabannya bertabrakan dengan Bab 3, karena rasa suka Dimas bocor di hari pertama, bersamaan dengan bohongnya. → Geser jawabannya: bohong ketahuan dalam sehari, tetapi sayang baru sampai setelah diucapkan.
6. [SARAN] Bab yang datar: Bab 9 (baris 2 abstrak, lucunya baru di baris 4), Bab 5 baris 3–4 (kartu riset lalu rangkuman tanpa punchline), Bab 6 baris 4 (rangkuman). Bab terkuat: 3, 4, 7, 10. → Bab 9 baris 2: ganti dengan satu contoh salah paham yang konkret.
7. [SARAN] Pesan "ucapkan saja" dinyatakan tiga kali (Bab 10 baris 5, penutup short Bab 11, Bab 12 baris 4). → Di Bab 10 cukup lewat adegan supaya Bab 12 tetap terasa baru.
8. [SARAN] Pola kalimat mirip: "…, tapi" di 20 dari 84 kalimat, "karena" 16, "cuma" 15. Enam dari 9 penutup short dibuka "Kalau", dan 4 menutup dengan "tulis di komentar/pilihanmu". → Variasikan beberapa, terutama penutup short.
9. [SARAN] Pertanyaan ditulis dengan koma ("…siapa orang pertama yang bakal kamu hindari, tulis di komentar", juga Bab 6, 7, 8, 9, 12), sehingga Leo kemungkinan membacanya datar dan kalimatnya terasa menyambung paksa. → Pakai "?" lalu ajakan pendek.
10. [SARAN] Bab 7 baris 4 — butuh wajah Bu Wati terluka/netral, padahal asetnya hanya tenang, panik, curiga, senang, dan pose diamnya tersenyum. → Tampilkan dari kejauhan sambil pergi, atau minta satu ekspresi `haru` (aset baru, perlu persetujuan pemilik) dan catat di tabel aset.
11. [SARAN] Lelucon "biasa aja kok → jantung tolong diam" diulang persis di Bab 1 dan Bab 3 baris 2. → Pada kali kedua, beri isi balon tambahan yang baru.

Lolos:
- Panjang kalimat (hitung skrip): 84 kalimat, 107–158 huruf, tidak ada di atas 200 atau potongan pendek beruntun. Umumnya nyaman satu napas (±6–9 dtk). Yang paling berbelit: Bab 12 baris 5, Bab 6 penutup short.
- Cue: semua kata pemicu ada di ucapan dan berurutan, 3–4 per kalimat, jeda terpanjang ≤ 4,2 dtk.
- Cerita menanjak: lucu → untung → canggung → kacau → sepi → hangat → jujur. Oyen terbayar (ikan → ikan goreng), Salsa terbayar di Bab 11.
- Kedekatan usia 13–24 kuat: naksir, menyontek, kerja kelompok, utang jajan, "sudah makan belum". Slang wajar.
- Ucapan narator, balon, dan kotak dibedakan jelas; hanya baris narator yang diucapkan. Catatan ucap RT ada. Durasi long ±8 mnt cocok dengan plan.
- Etika: tanpa merek/meme, tanpa ejekan fisik/agama/suku/gender, romansa SMA sopan, menyontek berakhir rugi, angka cerita berlabel ilustrasi.
- Aset lain yang disebut tersedia; tiga aset baru opsional punya pengganti.

Fakta — **tautan sumber TIDAK bisa dibuka** (PubMed, MIT, Harvard, Yale, Essex diblokir jaringan sesi). Hanya dicocokkan dengan ringkasan hasil pencarian atas abstraknya:
- F1 cocok: 77 mahasiswa, 2 bohong per hari, pengakuan sendiri (DePaulo dkk. 1996). Catatan: dua ulangan kecil menemukan lebih rendah (0,59 dan 0,90 per hari). Kalimat naskah aman karena menyebut "77 mahasiswa mengaku".
- F2 cocok: diminta tidak memikirkan beruang putih, tetap terpikir rata-rata lebih dari sekali per menit (Wegner dkk. 1987; APA Monitor 2011).
- F3 cocok: orang meremehkan seberapa besar lawan bicara menyukai mereka (Boothby dkk. 2018). Kata "biasanya" tepat.
- Sebelum suara dibuat, seseorang dengan akses internet biasa tetap perlu membuka ketiga tautan sekali.

Dicek: skrip hitung huruf, posisi cue, dan pola kata atas 84 kalimat; baca penuh naskah, plan, riset; pencocokan kunci aset dengan `src/sprites-pikiran.js`; 6 percobaan buka tautan (gagal), 3 pencarian web.

## Gerbang A cek ulang (naskah draf 2, commit 1850a4a) — 2026-12-22 — LULUS
**Skor hook: 8/10** (sebelumnya 7). Balon pikiran terbaca di ±2,1 dtk dan total 17 dtk. Uji 3 detik lulus di atas kertas: wajah sok tenang + balon JANTUNG TOLONG DIAM. Sedikit di atas standar 15 dtk, wajar untuk kalimat Leo.

WAJIB lama, keempatnya selesai:
- 1 ✔ Hook dipangkas, premis langsung tampak.
- 2 ✔ Bab 10: dua minggu Dimas menjawab tanpa menoleh, lalu menoleh karena malam itu terlalu sepi. Alasannya masuk akal dan momen hangatnya lebih kuat.
- 3 ✔ Bab 5 baris 5: "dua kali dua" Salsa dan teman-teman yang terlalu terhibur. Lubangnya tertutup, lucu, dan dibayar lagi di Bab 9.
- 4 ✔ Short Bab 11 menanam penghapus dan "pikiran bisa dibaca" di pembukanya.
SARAN lama: 5–11 dikerjakan. Jawaban Bab 12 tidak lagi bertabrakan, Bab 9 punya contoh konkret yang lucu, pesan tidak diulang tiga kali, penutup short beragam (yang dibuka "Kalau" tinggal 1 dari 9), "cuma" turun dari 15 ke 5, pertanyaan memakai "?", dan Bu Wati memakai aset yang ada.

Cacat baru, tidak ada yang merusak video:
1. [SARAN] Bab 6 baris 4 vs Bab 10 baris 4 dan Bab 12 baris 1 — buku utang "resmi tamat" di HARI 2, tetapi Dimas masih membahas UTANG KE-9 di HARI 14 dan "mencicil utangnya" di HARI 16. → Bab 6: "akhirnya berhenti bertambah tebal", atau Bab 12: Dimas membayar tunai untuk pertama kali.
2. [SARAN] Bab 9 baris 1 — "Semua bermula" di HARI 8, padahal helm foil sudah dipakai sejak HARI 7 (Bab 8). → "Puncaknya waktu Pak Guru menatap pohon…".
3. [SARAN] Bab 4 baris 1 — kalimat terpanjang (±170 huruf, ±10 dtk) memuat dua gagasan: cara menyontek dulu/sekarang, lalu isi tiga balon. Paling berisiko tersengal. → Pecah jadi dua kalimat di "masalahnya".
4. [SARAN] Bab 3 penutup short — "nanti dia pasti merasa sendiri" bisa terdengar seperti "kesepian". → "nanti dia pasti merasa tersindir".
5. [SARAN] Untuk Vino — jangan tampilkan Ibu Dimas berbalon di Balai RT (Bab 7) atau di antara warga (Bab 2–9), sebab Bab 10 menyebut balonnya dua minggu tidak dilihat siapa-siapa.

Masih terbuka sebelum suara dibuat: ketiga tautan sumber (F1–F3) belum pernah dibuka langsung karena diblokir jaringan sesi. Isinya cocok dengan ringkasan abstrak di hasil pencarian, dan rumusan naskah sudah aman.

Dicek: skrip hitung ulang (84 kalimat, 89–171 huruf, semua cue ada dan berurutan, jeda ≤ 4,2 dtk), baca penuh ucapan 12 bab, diff draf 1 → draf 2 termasuk baris LAYAR, silang HARI dan prop antar-bab.

## Gerbang A cek ulang (naskah draf 3, Gemini Charon, commit 10d2428) — 2026-12-22 — LULUS
**Skor hook: 8/10.** Baris 1 kuat: balon terbaca di ±2 dtk. Baris 3 lebih ringkas dan tetap jelas. Baris 2 melemah (lihat temuan 1); dengan usulan di bawah menjadi ±9/10.

0 WAJIB. SARAN, urut dari yang paling berpengaruh:
1. [SARAN, utama] Bab 1 baris 2 — di layar masih terbaca berkat jam HARI 1 → 7, tetapi bila hanya didengar, waktu dan sebabnya hilang: tidak jelas mengapa "bohong tamat" berujung helm foil, dan ancamannya (takut berpikir) tidak terdengar. "Malah pakai apa?" juga terasa seperti kuis. Selain itu KETAHUAN, TEKS, dan jam bertumpuk di ±1,4 dtk pertama. → **"Bohong tamat, tapi seminggu kemudian satu kampung takut mikir. Sampai pakai helm foil."** (hook jadi ±19 dtk; jam dipindah ke kata "seminggu"). Baris ini memang belum direkam ulang.
2. [SARAN] Bab 5 baris 1 — "yang ikut cuma satu. Namanya." menjebak telinga: terdengar seperti akan menyebut nama orang. → **"Dulu "aku ikut aja" kedengaran setia kawan, sampai malam terakhir, waktu yang muncul cuma namanya. Orangnya tidak."**
3. [SARAN] Bab 4 baris 3 — "Ini caranya gimana?" tanpa pemilik: bisa terdengar sebagai pertanyaan murid. Bab ini juga paling padat patahan (di short, 4 dari 6 baris berakhir punchline pendek, "Kapan istirahat" dua kali). → **"Harapan terakhir tinggal Pak Guru, jadi satu kelas mencari kunci jawaban di atas kepalanya, dan ketemunya cuma "ini caranya gimana"."**
4. [SARAN] Bab 8 baris 3 — "Bakso." milik siapa? Di short Bab 8 tidak ada petunjuk dari Bab 7. → **"Maka tibalah zaman helm foil dan balon berbungkus kresek, tapi isi kepala Pak RT tetap merembes. "Bakso.""**
5. [SARAN] Bab 5 baris 4 — "Dikerjakan karena takut." takut apa? Leluconnya hilang bila hanya didengar. → **"… "Dikerjakan karena takut empat puluh lagi.""**
6. [SARAN] Bab 6 baris 4, LAYAR — buku utang menutup + TEKS LUNAS SATU-SATU bertabrakan dengan UTANG KE-9 (Bab 10) dan "mencicil utangnya" (Bab 12). Ucapannya sendiri aman. → TEKS **DICICIL SATU-SATU**, buku tetap terbuka.
7. [SARAN] Bab 11 baris 5 — puncak cerita terpotong "Lalu,". → **"Dimas akhirnya bisa membaca semuanya, tapi Salsa bilang, "jangan dibaca, biar aku yang ngomong. Aku juga senang.""**
8. [SARAN] Bab 10 jembatan — "ruang makan yang masih menyala" terdengar ganjil. → **"… satu ruang makan yang lampunya masih menyala, …"**
9. [SARAN] Bab 5 penutup short — "lalu lihat dia membalas, atau pura-pura" tersendat. → **"… lalu lihat, dia membalas atau pura-pura belum menonton."**

Jawaban fokus:
- Punchline: 27 dari 65 baris long berakhir pendek, tidak ada 3+ potongan beruntun, dan Bab 9 serta sebagian besar Bab 7 dan 10 mengalir tanpa patahan, jadi tidak seragam secara keseluruhan. Yang paling enak didengar: "Tiga kali tiga? Salsa.", "Sisa satu.", "Pakai sepatu semua.", "Beliau lapar.", "Mulut." "Sisa satu." jelas karena didahului "stok sabar".
- Penilaian ini dari teks. Hanya Bab 1 versi lama yang sudah direkam, jadi jeda punchline satu kata baru bisa dipastikan setelah VO dibuat.
- Kontinuitas: skor pojok utuh 1:0 → 4:4, tiap bab masih punya langkah skor. Penghapus konsisten Bab 2 → 11. Utang: lihat butir 6. "Dua kali dua" Bab 5 → 9 masih terbayar.
- Bab 10 tetap lembut: hanya satu patahan, yaitu "Ibu kangen ngobrol.", dan itu tepat. Pemangkasan "kenyang dua kali" justru membuatnya lebih halus.
- `narasi.md` = `naskah.md`: 83 dari 83 baris ucapan identik dan urut (dibanding skrip).
- Panjang baris 59–158 huruf (batas 180). Semua cue ada di ucapan dan berurutan. Dua jeda cue sedikit di atas 4,2 dtk: Bab 4 pembuka short (4,3) dan Bab 5 baris 3 (4,5).

Bila pemilik ingin ±8 menit, potong 4 baris ini (total ±32 dtk → ±7,9 mnt), urut dari yang paling aman:
1. Bab 5 baris 3 (77 mahasiswa, ±9 dtk): paling datar di babnya.
2. Bab 11 baris 3 (penelitian, ±8 dtk): menyela puncak Dimas dan Salsa.
3. Bab 9 baris 2 (orang sembunyi, ±8 dtk): mengulang isi jembatan.
4. Bab 7 baris 2 (iuran dan pulang, ±7 dtk): lucu, tetapi baris 1 dan 5 sudah cukup.
Beruang putih (Bab 8) dipertahankan sebagai satu-satunya fakta karena menopang lelucon bebek. Butir 2 dan 5 tetap berlaku.

Masih terbuka sebelum VO penuh: tautan F1–F3 belum pernah dibuka langsung (diblokir jaringan sesi). Bila baris 1 dan 2 di atas dipotong, tinggal F2 yang perlu dicek.

Dicek: skrip banding naskah vs narasi, panjang baris, cue, pola akhir baris; baca penuh 12 bab; diff Bab 1 terhadap versi yang direkam (54e461d); durasi berkas VO Bab 1.

## Gerbang B (animasi Bab 1–4, commit bf9ad7c) — 2026-12-22 — PERBAIKI
Skor hook: **Bab 1 6/10** (8/10 setelah butir 1) · **short Bab 3 8/10** · **short Bab 4 7/10**. Detik = dari awal bab.

1. [WAJIB] Balon rusak setelah pemutaran diulang: `src/engine.js:138`. Kunci tekstur balon `bpb_…` tidak dilewati HD otomatis (`skip` hanya mengenal `^bp_`), jadi balon yang sudah pernah dibuat berubah menjadi serpihan hitam-putih saat adegan dimulai ulang. `tools/record.js` selalu memulai ulang, jadi **cacat ini masuk ke MP4**: Bab 1 dtk 0,2–2,2 (kedua format, terbukti pada rekaman) dan Bab 4 long dtk 0,3–1,8 dan 4,0–5,2 (ikon tanda tanya). Tombol "Ulang" merusak semua balon yang sudah tampil. Muat pertama terlihat normal. → ganti `|^bp_/` menjadi `|^bpb?_/` (sudah dicoba tanpa mengubah berkas: balon Bab 1 pulih), lalu periksa dengan `record.js`, bukan hanya muat pertama.
2. [WAJIB] Papan "ULANGAN DADAKAN / 2X + 5 = 15" sudah terbaca di Bab 1 (dtk 6–8) dan Bab 3 (long dtk 15–17 di KEDUA sisi layar, 23–24, 41–43; short 22–23, 41–43). Padahal Bab 4 menyebutnya "masalah baru" sesudah bel. Kejutannya bocor dan rumus itu bersaing dengan "3 x 3". → latar kelas varian tanpa tulisan ulangan (cukup JANGAN DIPIKIRIN) untuk Bab 1–3 dan bab kelas berikutnya; papan ulangan hanya di Bab 4.
3. [WAJIB] Bab 4 long dtk 3,3–6,5: judul "ULANGAN DADAKAN" tidak pernah terbaca utuh. Label sisi menutupinya di 16:9, jam dan skor di 9:16, dan tepat saat diucapkan (5,53 dtk rekaman) kamera sudah di Pak Guru. → tahan kamera di papan sampai kata itu diucapkan, judul di bawah barisan label, lalu geser ke Pak Guru di jeda sesudahnya. Pembuka short Bab 4 punya masalah sama (jam menutupi "U").
4. [WAJIB] Short Bab 4 dtk 0–3 (skor 7): sampai 2,8 dtk hanya empat anak duduk dan TANPA MENOLEH, belum ada kejadian andaian. Lalu stiker panik (dtk 5,3–6,9, `at: [0.5, 0.3]`) menutupi balon X = 7. → balon X = 5 tampil sejak ±0,3 dtk dan Dimas mendongak ke sana, X = 7 dan X = ? menyusul di «jawaban»; stiker pindah ke lantai (mis. y 0,62).
5. [WAJIB] Bab 2 16:9 dtk 20,8–22,7: teks RAHASIA BESAR? menutupi muka Oyen, padahal muka datarnya adalah leluconnya. → turunkan zoom atau naikkan pandangan supaya Oyen di atas teks, atau teks dipindah ke dinding.
6. [SARAN, utama] Salsa memakai muka `tenang` (gigi terkatup, dua keringat) sejak HARI 0. Kartunya bertuliskan KALEM dan ekspresinya kembar dengan Dimas. → pakai `bp_salsa` biasa di Bab 1, Bab 2, dan awal Bab 3; muka `tenang` baru saat balon kosongnya bergetar (Bab 3 baris 4). "KOK DIA SENYUM?!" jadi lebih mengejutkan.
7. [SARAN] Bab 2 dtk 21,8–24,1: hening 2,3 dtk antar-kalimat, termasuk ±1 dtk layar awan putih penuh. → `transition: 'swipe'` atau hapus `napas(350)`; target jeda ≤1,2 dtk.
8. [SARAN] Bab 2 9:16 dtk 19–22 dan 34–38: Pak RT dan siswi terpotong separuh, jadi "dicurigai semua orang" kurang terbaca. → dekatkan mereka ke Oyen (x ±80 dan ±113) khusus 9:16.
9. [SARAN] Short Bab 3 dtk 3,5–4,5: balon ADUH menindih kotak "Hai." → buang kotak "Hai." saat ADUH muncul.
10. [SARAN] 9:16: sekitar 45% bawah layar hanya lantai, dan teks `skorMini`/label ilustrasi hanya ±9 px di lebar 390. → zoom kelas berempat sedikit lebih besar, teks skor dan ilustrasi 16 px.

**Jawaban fokus**
- "JANTUNG…": bukan bocoran. Muncul bersama pertanyaan "tapi balon di kepalanya?", sedangkan leluconnya ("tolong diam") tetap tertahan. Hook memenuhi batas balon terbaca ≤3 dtk. Pertahankan.
- Sinkron: di rekaman MP4 Bab 1, kata "Jantung" mulai ±3,70 dtk dan balon lengkap tampil 3,70–3,75. Selisih cue terhadap akhir jeda suara: SALSA −1…+13 ms, KOK DIA SENYUM +2…+28, KAPAN ISTIRAHAT −11…+57 (penutup short −54), INI CARANYA GIMANA −30…+65, IKAN −57…−16. Semuanya di bawah 0,1 dtk. Cue baris PERTAMA bab tercatat 0,12–0,18 dtk lebih awal di log pemutar, tetapi pada rekaman Bab 1 suara dan gambar tetap pas.
- Terpotong/tertutup di 9:16: yang mengganggu cerita hanya butir 3 dan 8. Tokoh pinggir lain, poster JUJUR ITU HEBAT, dan tembok SUKAJUJUR yang tertutup tidak mengganggu.
- Balon awan dan kotak krem jelas berbeda dan terbaca di 390 px. Tidak saling menutup kecuali butir 9.
- Lucu dan pas untuk 13–24: "3 x 3 = SALSA", X = 7 keliling, OH BENAR TUJUH, KAPAN ISTIRAHAT?, Pak Guru panik. Tempo aman: jeda visual terlama 3,5 dtk. Tokoh peta dan adegan dekat konsisten; tidak ditemukan tokoh di luar aset yang disetujui.
- Tanpa error console di 10 pemutaran. Cerita lama aman: `tanpa-gunung-api` Bab 1 (16:9) dan `indonesia-2045` Bab 3 (9:16) dibandingkan dengan mesin sebelum perubahan; urutan aksi yang dicatat sama dan tampilannya setara (beda kecil dari warga acak dan waktu ambil gambar).

**Standar Bab 5–12:** periksa lewat hasil `record.js`; kejutan bab berikutnya tidak boleh terlihat di latar; benda yang disebut suara harus utuh di layar saat kata itu diucapkan dan bebas dari label/skor/jam; teks kata kunci dan stiker tidak menutupi wajah atau balon; andaian terlihat dalam 1 detik pertama short; muka `tenang` hanya saat tokoh menyembunyikan sesuatu; jeda antar-kalimat ≤1,2 dtk.

Tidak bisa dipastikan (tidak bisa mendengar): intonasi, keras musik terhadap suara, dan letak kata yang tidak didahului jeda (X = 5, X = 7, PASTI DIBENCI, SAYA NYONTEK). Awal ucapan diperkirakan dari jeda, bukan dari mendengar kata.

Dicek: `pace.js`, `clouds.js`; tangkapan tiap ±0,25 dtk untuk Bab 1–2 (16:9, 9:16), Bab 3–4 long (16:9, 9:16), dan short 3–4 (9:16) dengan catatan waktu tiap cue; `silencedetect` 23 kalimat; satu rekaman `record.js` (Bab 1 16:9); perbandingan mesin lama/baru 2 cerita. Bab 2–4 tidak direkam ke MP4.

## Gerbang B cek ulang dari MP4 (Bab 1–4, commit c5babcf) — 2026-12-22 — LULUS (animasi), 1 perbaikan alat render
Kelima WAJIB sebelumnya selesai. Skor hook baru: **Bab 1 8/10 · short Bab 3 8/10 · short Bab 4 8/10**. Detik = waktu di `renders/baca-pikiran_bab1-4_{h,v}.mp4`.

**WAJIB lama**
1. Balon rusak: SELESAI. Balon utuh sejak frame pertama di kedua format, juga di dua short yang dirender ulang.
2. Papan ulangan bocor: SELESAI. Bab 1–3 hanya JANGAN DIPIKIRIN; soal muncul di Bab 4 (±109 dtk).
3. Judul ULANGAN DADAKAN: SELESAI. Muncul utuh tepat saat diucapkan (112,4 dtk) dan bertahan ±1,3 dtk, tidak tertutup label.
4. Hook short Bab 4: SELESAI. X = 5 sudah tampil di frame 0, stiker di lantai tidak menutupi balon.
5. Muka Oyen: SELESAI. RAHASIA BESAR? berada di bawah mukanya (41–42 dtk).

**SARAN lama:** 7, 8, 9 selesai (jeda 2,3 → 0,8 dtk; Pak RT dan siswi terlihat di 9:16; "Hai." dibuang saat ADUH muncul). 6 selesai di adegan, sisa kartu (butir B). 10 sebagian: teks skor/ilustrasi sudah 16 px, lantai kosong masih ±45% layar.

**Temuan baru**
A. [WAJIB sebelum render final/Gerbang C, bukan animasi] `tools/render.sh` fungsi `awal()`: pemangkasan tidak konsisten. Uji `render.sh` di folder scratch: suara baru mulai **0,63 dtk** (short Bab 3) dan **1,06 dtk** (short Bab 4), sebelumnya hening total tanpa musik, sedangkan gambar sudah tampil dari 0. Kata pertama TIDAK terpotong (0,4 dtk pertama cocok dengan rekaman asli, korelasi 0,98 dan 0,99). Sebabnya: patokan "akhir layar hitam + 0,5" tidak mengikuti kapan suara mulai. → patok ke suara: akhir hening pertama (`silencedetect=noise=-45dB:d=0.1`) dikurangi 0,2 dtk. Sudah dicoba pada kedua hasil render: suara mulai 0,19 dtk di keduanya, tanpa layar hitam, kata pertama utuh.
B. [SARAN] Bab 2 dtk 30–31: kartu KALEM kini memakai muka tertawa lebar, berlawanan dengan "anak paling kalem". → hapus kartu (muka Salsa di adegan sudah kalem) atau buat wajah besar netral.
C. [SARAN] Bab 3 16:9 dtk 87,8: stempel KETAHUAN menutupi kata SALSA ±0,1 dtk saat menghantam. → tunda stempel 0,2–0,3 dtk supaya SALSA terbaca dulu.
D. [SARAN] Keras keseluruhan −17 LUFS, puncak −3,2 dBFS. Untuk YouTube/TikTok lazimnya sekitar −14. → `loudnorm=I=-14:TP=-1` di tahap akhir render.

**Waktu balon terhadap awal kata (hasil ukur MP4, 30 fps; ± satu frame = 33 ms)**
- IKAN: 16:9 +13 ms, 9:16 −20 ms (masih kecil, penuh di +13). Pas; jangan digeser lagi.
- Lainnya mulai tampil antara −54 dan +22 ms, dan umumnya baru terbaca di sekitar atau setelah awal kata: JANTUNG (Bab 1 dan 3), JANGAN LIHAT ATAS, SALSA, KOK DIA SENYUM, KAPAN ISTIRAHAT, INI CARANYA GIMANA. Kilat papan ULANGAN DADAKAN mulai −67/−57 ms. Tidak ada punchline yang bocor.

**Jeda antar-bab:** dari akhir ucapan ke ucapan berikutnya 2,77 dtk (1→2), 2,59 (2→3), 3,13 (3→4), termasuk ±1,2 dtk layar awan putih penuh. Terlalu lama untuk tempo video ini. → usul **1,8 dtk** (2,1 bila ada skor): ±0,8 dtk menikmati punchline, awan ±0,8 dtk dengan putih penuh ≤0,4, dan kalimat jembatan mulai saat awan mulai membuka. Hemat ±10 dtk untuk 11 pergantian.

**Musik terhadap suara:** suara ±−19,5 dB RMS. Saat narasi, sisa selain suara (musik + efek) ±−34 dB, jadi ±14 dB di bawah suara. Di jeda antar-bab musik ±−31,5 dB, jadi ±12 dB di bawah suara. Aman, tidak menutupi narasi; tidak perlu diubah.

Tidak bisa dipastikan (tidak bisa mendengar): intonasi, rasa musik, dan apakah efek suara terasa mengganggu. Awal kata diperkirakan dari akhir jeda suara. Cerita lama tidak diuji ulang di putaran ini; dari diff, perubahan mesin dibatasi `STORY.pikiran` atau hanya pengaman tokoh yang sudah dihapus.

Dicek: 1 frame/dtk kedua MP4 penuh (149,8 dtk); 19 kalimat VO dicocokkan posisinya dengan korelasi audio (tanpa pergeseran sampai akhir tiap kalimat); 10 frame berurutan di 9 punchline × 2 format; `render.sh` untuk short Bab 3 dan 4 di folder scratch (`renders/` tidak disentuh); `ebur128`, `silencedetect`, `pace.js`.

## Gerbang B (Bab 5–12 + short Bab 5–11, commit a096834; cek ulang 33ee069) — 2026-12-22 — PERBAIKI (2 wajib)
Detik = waktu di `renders/baca-pikiran_bab5-12_{h,v}.mp4`. Skor hook short: **Bab 5 8 · Bab 6 8 · Bab 7 8 · Bab 8 9 · Bab 9 7 · Bab 10 6 · Bab 11 8**.

**WAJIB**
1. [WAJIB] Bab 10, bingkai awal (16:9 dtk 218,5–240; 9:16 dtk 219–239; short Bab 10 dari dtk ±5). Bukan kamera rusak: sengaja, kamera diturunkan (y 83–92, zoom 2,4–4) supaya balon Ibu tersembunyi, sesuai LAYAR "kamera hanya sampai dagu Ibu". Hasilnya ±21 dtk layar berisi taplak dan lantai: muka Ibu tertutup label jam atau di luar layar, KOTAK "Sudah makan belum?" keluar dari tokoh yang tidak terlihat, ada ±3 dtk (231,5–234,5) tanpa satu muka pun. Di 9:16 KOTAK "Sudah." terpotong tepi kiri (229–231) dan Dimas keluar bingkai. Penonton tidak sempat sayang pada Ibu sebelum balonnya muncul, jadi puncaknya melemah.
   → Sembunyikan **balonnya**, bukan Ibunya. Muka Ibu dan meja utuh; hanya ujung balon mengintip di tepi atas. Sudah diuji di salinan scratch (kedua format, tanpa galat):
   - prop `ujung`: y 74 → **54**
   - jembatan/short, adegan rumah: kamera y 85 → **74**, zoom awal 3,7/3,5 → **2,2 (9:16) / 2,6 (16:9)**; `cam(82, [83.5, 83.5], 3.8, 4, …)` → `cam(80, [74, 74], 2.9, 2.4, …)`
   - p10-1: kamera awal y **82/81**, zoom **1,5/2**; `cam(VERT ? 88 : 86, [81, 82], 2.05, 1.6, 7000)`; akhir `cam(80, [78, 78], 2.3, 2, 1600)`
   - p10-2: kamera awal y **82/81**, zoom **1,5/2**; kamera naik di 5000 ms tetap.
   - Masih perlu dirapikan Vino: 16:9 naikkan ±3 satuan (KOTAK Ibu menyentuh rambut/dahi dan ujung balon belum terlihat); 9:16 Dimas berhenti di x ≥ 66 sampai "Sudah." selesai dibaca, baru keluar. Komentar di baris `RUMAH DIMAS` juga perlu disesuaikan.
2. [WAJIB] Pembuka dua short di bawah 8.
   - **Bab 10 (6/10):** 0–4,9 dtk peta malam hampir gelap, balai kosong dengan "zzz", tanpa muka; lalu langsung taplak (butir 1). → buka langsung di ruang makan: Ibu sendirian, dua piring, ujung balon di tepi atas; peta malam cukup ≤1,5 dtk atau dibuang. TEKS "1 BALON *TAK DILIHAT*" saat "satu balon".
   - **Bab 9 (7/10):** 0–4,7 dtk peta kosong + "0 RAHASIA"/"0 PEMBOHONG"; helm baru terlihat ±1 dtk, balon JANGAN baru 4,7 dtk, jadi andaiannya tidak terbaca. → mulai dekat rumah berhelm dengan balon JANGAN sudah tampil di frame 0, baru kamera menjauh ke jalan kosong saat "lihat jalannya".

**SARAN (urut manfaat)**
3. [SARAN] Buku utang (Bab 6 dtk 66–80, Bab 12 dtk 340): turusnya 4 ikat = 20, padahal balon dan narasi bilang KE-9. → satu ikat 5 + empat garis.
4. [SARAN] Bab 12 dtk 386–389 (16:9): balon IKAN GORENG menutupi sebagian rambut/badan Salsa dan Bu Wati, dan di 9:16 Andi serta Pak RT terpotong separuh di gambar terakhir. → 16:9 naikkan balon ±12 satuan; 9:16 rapatkan tokoh ±8 satuan ke tengah.
5. [SARAN] Bab 9 dan 12: helm di atas warung dan rumah biru melayang dengan celah (177–182, 192–195); hanya di balai yang menempel. Leluconnya "rumah pakai helm" jadi kurang terbaca. → turunkan h1, h2, h4 sampai menyentuh atap.
6. [SARAN] Bab 11 9:16: Dimas terpotong separuh saat "Penghapusnya kok empat?" (314–316) dan Salsa saat HENING (296–301), padahal reaksi keduanya bagian lelucon. → zoom ±1,3 atau geser x ±5.
7. [SARAN] Bab 5 dtk 10,8: teks YANG IKUT: NAMANYA tampil ±0,4 dtk sebelum kata "namanya", dan "Orangnya tidak" (12,1) tidak punya penanda. → geser ke ±5450 ms, lalu ganti "ORANGNYA *TIDAK*" di 6420 ms.
8. [SARAN] Bab 5 dtk 29: KOTAK "Kuota habis." tertimpa "Sudah setengah jadi." → buang KOTAK lama dulu. 9:16 memakai "77 ORANG", 16:9 "77 MAHASISWA": samakan ke MAHASISWA (lebih akurat).
9. [SARAN] Label kecil "riset: pengakuan sendiri" dan "… = ilustrasi" di 9:16 menempel tepi bawah, area yang tertutup teks aplikasi TikTok/Reels. → naikkan ke ±78–80% tinggi layar. Di 390 px masih terbaca, tetapi kecil.
10. [SARAN] Bab 7 dtk 108–109 (16:9): empat balon PULANG melayang di taplak tanpa tokohnya. → buang balon warga saat kamera masuk ke Pak RT.

**Jawaban fokus**
1. Punchline: tidak ada yang mendahului ucapan (frame 10 fps terhadap awal kata di audio, ±0,1 dtk): SISA SATU, KEASINAN, BAKSO, Salsa lewat + hati, IBU KANGEN NGOBROL, PENGHAPUSNYA KOK EMPAT, MULUT, IKAN GORENG pas di kedua format. Pengecualian ringan: butir 7. "Ikan goreng" punya ±5 dtk gambar setelah kata terakhir, jadi tidak terputus.
2. Bab 10: isi dan tempo lembut, tanpa stiker/lelucon keras; Ibu tidak berbalon berisi sebelum "kangen ngobrol". Balon kosongnya sudah terlihat ±4 dtk sebelumnya, dan itu bagus sebagai penantian. Yang merusak hanya bingkai (butir 1). Penggantian LAYAR: tanpa uap/wajah besar **tidak merugikan** (wajah haru Ibu sudah besar); Bab 11 tanpa kilas balik **tidak merugikan** (PENGHAPUS KE-4 ada di Bab 2, PUNYA EMPAT di short); Bab 9 "0 PEMBOHONG" aman di isi, tetapi ikut melemahkan pembuka short (butir 2).
3. Kartu riset Bab 11: tidak merusak. Diam ±3 dtk (302–305), lalu dua batang bergerak, kamera terus mendekat, dan tanda "?" memancing jawaban. Boleh ditambah "?" bergoyang.
4. Label penelitian (AS 1996, Wegner 1987, Boothby 2018) dan ilustrasi ada. Skor 1:2 → 1:3 → 2:3 → 3:3 → 4:3 → 4:4 → SERI benar; jam HARI 2 → 17 berurutan (HARI 8 dan 11–13 kilas balik jelas); penghapus empat konsisten; utang salah di gambar buku (butir 3).
5. Bab 9 terasa sepi (jalan kosong, warna redup). Bab 11 sopan. 9:16: butir 1, 4, 6, 9.
6. Pembuka: lihat skor; lima short lulus, dua di butir 2.

**Cek ulang Bab 1–4 (33ee069): semua SELESAI**
- `render.sh`: suara mulai 0,20 dtk (short Bab 3; dulu 0,63), keras −14,0 sampai −14,1 LUFS, puncak ≤ −1,2 dBFS pada 3 uji + MP4 Bab 5–12.
- Jeda antar-bab kini 1,9–2,3 dtk (dulu 2,6–3,1), diukur di Bab 5–10 yang memakai transisi sama. Bab 10→11 dan 11→12 3,1 dtk: wajar setelah momen haru.
- KALEM dihapus; KETAHUAN ditunda 0,28 dtk; komposisi 9:16 lebih penuh dan stiker/teks turun ke lantai.
- MP4 `renders/baca-pikiran_bab1-4_*` masih versi lama; render ulang sebelum dipakai atau dibagikan.

Tidak bisa dipastikan (tidak bisa mendengar): kelembutan suara Ibu, rasa musik malam, dan apakah hening Bab 9 nyaman. Awal kata diperkirakan dari akhir jeda suara. `vo-lines.js --changed` masih mendaftar 83 kalimat karena `--save` belum dijalankan; urusan Gerbang C.

Dicek: 1 frame/dtk kedua MP4 penuh (390 dtk); 46 kalimat VO dicocokkan posisinya di audio; frame berurutan di 10 titik punchline × 2 format; 7 short di pemutar 9:16 (tanpa galat konsol); usulan kamera Bab 10 dicoba di salinan scratch; `render.sh` short Bab 3, Bab 2 16:9, short Bab 10 di folder scratch; `ebur128`, `silencedetect`, `pace.js`, `clouds.js`.

## Gerbang B cek akhir (cerita penuh Bab 1–12, commit 2583001) — 2026-12-22 — LULUS
Detik = waktu di `renders/baca-pikiran_long_preview_{h,v}.mp4` (8:56). Hook: **Bab 1 8/10 · short Bab 9 8/10 (dulu 7) · short Bab 10 8/10 (dulu 6)**; short lain tetap 8–9.

**WAJIB lama: SELESAI**
1. Bab 10 (365–392): muka Ibu dan meja selalu utuh, ujung balon mengintip di tepi atas, dan "Sudah." terbaca penuh sebelum Dimas keluar, di kedua format. Tidak ada lagi layar taplak/lantai kosong.
2. Short Bab 9: rumah berhelm dan balon JANGAN sudah ada sejak awal, lalu kamera menjauh ke jalan sepi. Short Bab 10: langsung ke Ibu sendirian, balonnya terpotong di atas. Tiga detik pertamanya masih tenang; bila mau lebih kuat, majukan TEKS "1 BALON TAK DILIHAT" ke ±1,5 dtk.

**SARAN lama:** 3–8 dan 10 selesai (turus utang 5 + 4 = 9; helm menempel di atap; Bab 11 9:16 kedua tokoh utuh; "ORANGNYA TIDAK" pas; 77 MAHASISWA; KOTAK Bab 5 tidak bertumpuk; balon PULANG dibuang; gambar terakhir utuh). 9 selesai, tetapi menimbulkan butir A.

**Temuan baru (rapikan sebelum render final, tidak menahan)**
A. [SARAN] Bab 7 9:16, dtk 241–246 dan 254–255: label "lama rapat = ilustrasi" yang dinaikkan kini melintang di muka/dahi Pak Guru dan Dimas (±8 dtk). → khusus adegan balai turunkan label ke ±0,92 tinggi layar, atau tampilkan label hanya saat "7 MENIT".
B. [SARAN] Bab 12 16:9, dtk 531,4–532: stiker tertawa mendarat di muka Bu Wati ±0,4 dtk sebelum kamera mundur. → tunda stiker 500 ms (7300 → 7800).

**Sinkron punchline** (frame 10 fps terhadap awal kata, ±0,1 dtk): SUDAH TUA YA, IKAN, IBU KANGEN NGOBROL, BESOK LAGI YA, PINDAH PLANET, PENGHAPUSNYA KOK EMPAT, AKU JUGA SENANG, MULUT, IKAN GORENG, dan ORANGNYA TIDAK pas di kedua format; tidak ada yang bocor.

**Waktu:** suara versi panjang (tanpa pembuka/penutup short) 451,5 dtk = **7:31**, bukan 7:54, jadi selisih dengan 8:56 adalah ±85 dtk:
- 53 jeda antar-kalimat di dalam bab: ±56 dtk (rata-rata 1,06 dtk, wajar dan berisi reaksi visual)
- 11 pergantian bab: ±24 dtk (rata-rata 2,2 dtk; 1→2 dan 2→3 1,7; 3→4 sampai 9→10 1,9–2,3; 10→11 dan 11→12 3,1)
- awal + akhir: ±4,5 dtk
Tidak ada ruang mati yang merusak. Bila ingin lebih rapat, hanya Bab 12 yang layak:
C. [SARAN] Jeda sebelum p12-1 (2,05), p12-2 (2,08), p12-5 (2,16), p12-6 (1,69) → ±1,2 dtk. Dua yang pertama melewati layar hampir hitam di 482–483 dan 492; ganti transisi `zoom` ke `hard`/`swipe` dan `napas` 1500/950 → 700/500. 11→12 3,1 → 2,4. Hemat ±4 dtk.
Jangan pendekkan Bab 10 dan 10→11: jedanya membuat momen Ibu terasa.

**Alur 1–12:** jam HARI 1 → 17 berurutan, kilas balik jelas; skor 0:0 → 4:4 SERI tanpa lompatan; tiap bab dibuka kalimat jembatan di peta yang sama; tidak ada kebocoran kejutan. Keras −14,0 LUFS, puncak ≤ −1,2 dBFS di kedua format.

Tidak bisa dipastikan (tidak bisa mendengar): kelembutan suara Ibu, rasa musik, dan kenyamanan hening Bab 9 serta Bab 11. Untuk Gerbang C: jalankan `node tools/vo-lines.js stories/baca-pikiran.js --save`; short final belum dirender.

Dicek: 1 frame/dtk kedua MP4 penuh (536 dtk); 65 kalimat VO dicocokkan posisinya di audio; frame berurutan di 11 titik × 2 format; short Bab 9 dan 10 di pemutar (tanpa galat); `ebur128`, `pace.js`.

## Gerbang B cek singkat rekaman (kode e2070ea, MP4 b9741cc) — 2026-12-24 — LULUS
**9:16: LULUS 9,3/10 · 16:9: LULUS 9,3/10** (534,8 dtk, tanpa WAJIB)

1. Bab 7 9:16 (239–262, termasuk zoom 241–246 dan 254–255): label "lama rapat = ilustrasi" kini di tepi bawah, paling jauh menyentuh kaki/lantai, tidak lagi di wajah. SELESAI.
2. Bab 12 stiker tertawa: muncul di 530,2 setelah kamera mundur, tidak menutup wajah di kedua format. SELESAI.
3. Bab 12 transisi: 483,6 dan 492,2 kini sapuan, tidak ada layar gelap. SELESAI.
4. Jeda: sebelum p12-1 2,05 → 1,24; p12-2 2,08 → 1,17; p12-5 2,16 → 1,68; p12-6 1,69 → 1,36; 11→12 3,1 → 2,91 dtk. Target 11→12 (2,4) belum tercapai, tetapi terisi stempel DIUCAPKAN lalu awan; biarkan.

**Sinkron setelah jeda dipendekkan:** bunyi pop dan balon hilang (493,8), kartu MULUT (512,6–512,8), MENGINTIP DIKIT (521,6, sesudah kalimat selesai), dan IKAN GORENG (529,0) pas di kedua format. Tidak ada kata terpotong; kata terakhir selesai 4,1 dtk sebelum film habis.

Catatan Gerbang C: `node tools/vo-lines.js stories/baca-pikiran.js --save` masih belum dijalankan (`--changed` tetap mendaftar 83 kalimat); jalankan agar suara tidak dibuat ulang.

Dicek: 65 kalimat VO dicocokkan posisinya di audio kedua MP4 (semua ada; yang tidak ada hanya pembuka/penutup khusus short); sapuan 1 frame/4,5 dtk seluruh film × 2 format; frame rapat Bab 7 (9:16), 470–534,6 dan 7 titik Bab 11–12 (× 2 format); deteksi layar hitam (hanya kedip transisi ≤ 0,17 dtk); −14,0 LUFS, puncak −1,3 (9:16) dan −1,1 dBFS (16:9).
Belum dicek: titik sinkron Bab 1–10 tidak diulang frame demi frame (kodenya hanya berubah pada label Bab 7); short; rasa suara dan musik (tidak bisa mendengar).
