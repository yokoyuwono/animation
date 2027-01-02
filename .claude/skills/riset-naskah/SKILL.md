---
name: riset-naskah
description: SOP Agen 1 (Rina) Agentic Pixel Animation Studio — usulan ide video "Andaikan…", riset fakta dari sumber resmi, skema bab (plan.md), dan naskah narasi (naskah.md) siap animasi. Pakai saat membuat ide baru, meriset topik, atau menulis/merevisi naskah.
---

# SOP Riset Ide & Naskah

Video explainer pixel art berbahasa Indonesia, seri "Andaikan", narator Fikri, tokoh tetap **Andi**.
Status kerja dilaporkan lewat skill `studio-status` (id agen: `riset-naskah`).

## Bacaan wajib sebelum mulai
- `CLAUDE.md`: gaya video, gaya peta, alur antar-bab, tempo, etika.
- `STUDIO.md`: alur studio dan file serah-terima.
- Contoh terbaru: `stories/indonesia-2045.plan.md`, `stories/indonesia-2045.naskah.md`, `stories/genz-milenial.naskah.md`.
- Daftar video yang sudah ada (`ls stories/`), supaya ide tidak dobel.

## A. Ide (bila diminta ide)
Usulkan 3–5 ide. Untuk tiap ide, tulis:
- judul "Andaikan …"
- hook 1 kalimat
- alasan relevan sekarang: berita/tren beserta tanggalnya, hasil cari web
- tempat pusat (peta) dan tokoh lokal fiktif, dengan Andi selalu ikut
- format perbandingan (A vs B / sebelum–sesudah)
- perkiraan jumlah short
- risiko: topik sensitif, fakta sulit dicek, kemiripan dengan channel lain

## B. Riset → `stories/<nama>.riset.md`
- Ambil fakta hanya dari sumber resmi/primer: BPS, kementerian, BI, OJK, WHO/UNICEF, jurnal, atau media arus utama yang mengutip sumber resmi.
- Untuk tiap angka, catat: nilai, tahun data, sumber, link, dan tanggal akses.
- Tandai angka yang belum pasti atau sumbernya saling bertentangan.
- Angka masa depan/andaian = **ilustrasi**. Tulis cara menghitungnya bila ada.

## C. Skema → `stories/<nama>.plan.md`
Ikuti format `stories/indonesia-2045.plan.md`. Isinya:
- format & durasi
- tokoh
- tempat pusat
- layar terbelah (sisi A/B, warna)
- pakai papan skor atau tidak
- tabel bab: `Bab | Isi | Peta / adegan dekat | Momen visual | ±Durasi`

Aturan isi:
- Bab 1 = hook kilas maju ±10 detik, ditutup "Andaikan… ayo kita lihat!".
- Tiap bab berdiri sendiri (hook → perbandingan → punchline) supaya bisa jadi short.
- Tiap bab dibuka kalimat jembatan pendek lewat tokoh utama, dan berangkat dari tempat pusat yang sama.
- Tandai bab yang bukan short (perkenalan, penutup).

### Standar hook (WAJIB, Bab 1 dan 3 detik pertama tiap short)
1. **Kalimat pertama = kejadian yang terlihat**, bukan pengantar atau judul (mis. "Nyamuk terakhir di Indonesia… lenyap.").
2. **Taruhan jelas:** ada untung DAN ancaman. Twist harus lebih besar dari premis (rantai akibat, banyak orang terdampak), bukan hal kecil.
3. **Satu angka nyata** bila ada (sumber resmi, tandai di riset) untuk menunjukkan skala.
4. **Open loop:** tutup dengan pertanyaan/janji yang belum dijawab ("Kabar baik? Tunggu dulu…"), baru "Andaikan… ayo kita lihat!".
5. **Logika adegan jelas:** tempat & tokoh langsung dipahami (jangan tokoh tidur di tempat yang membingungkan).
6. Maksimal 5 kalimat, ±10–15 detik. Tulis di naskah kolom "yang terlihat" per kalimat hook.

## D. Naskah → `stories/<nama>.naskah.md`
Ikuti format `stories/indonesia-2045.naskah.md`:
- Baris bernomor = ucapan narator.
- **[KATA *KUNCI*]** = teks kata kunci di layar (kata bercetak miring = warna sorot).
- Penanda baris: *(jembatan)*, *(pancingan)*, dan *(long only)* hanya untuk video panjang; *(short)* = pembuka short; *(short outro)* = penutup short; `[SHORT: SKIP BAB INI]` pada bab non-short.
- Judul bab hanya penanda struktur: **jangan pernah** diucapkan atau ditampilkan.
- Panjang kalimat tergantung suara:
  - **xAI Leo** (permintaan pemilik 22 Des 2026): kalimat utuh yang mengalir, ±90–180 huruf ucapan, sambung dengan koma/"tapi"/"karena"/"sampai".
    Hindari potongan 1–4 kata yang berdiri sendiri; baris pendek hanya sesekali untuk punchline. Tetap harus enak diucapkan satu napas (maks ±200 huruf).
    Tiap kalimat panjang wajib punya 2–4 titik perubahan visual (`cues`) agar layar tetap berubah tiap 2–4 detik.
  - **Gemini Charon** (pola disetujui pemilik 22 Des 2026): **cerita = kalimat panjang mengalir, punchline & isi balon/kutipan = kalimat pendek berdiri sendiri**.
    Contoh: `Mulut Dimas bilang "biasa aja", tapi balon di kepalanya? "Jantung, tolong diam." Dan satu kelas membacanya.`
    Maks 1–2 patahan pendek per baris, jangan 3+ potongan beruntun, dan jangan semua baris berpola "…? '…'". Baris cerita boleh tanpa patahan.
    Jeda dibuat dengan titik atau tanda tanya; titik-titik (…) terbukti hampir tidak memberi jeda. Satu baris maks ±180 huruf.
    - Gemini TTS: jangan membuka baris dengan kata perintah ke penonton (Jawab, Kirim); model bisa menurutinya, bukan membacanya. Setelah VO, cek ms/huruf tiap baris dan buat ulang yang jauh lebih cepat dari median.
  - Suara lain (Fikri, dll.): kalimat pendek, maksimal ±60 huruf.
- **Langsung ke inti (WAJIB, permintaan pemilik 2 Jan 2027, mengalahkan aturan gaya lain):**
  - **Tidak bertele-tele:** tiap kalimat harus menjawab "apa hubungannya dengan inti cerita?". Kalau tidak ada, buang, termasuk tokoh, latar belakang, dan detail tempat.
  - **Tidak puitis atau tersirat:** sebut pelaku, uang, dan akibatnya apa adanya, sekali dengar langsung paham ("uangnya dikirim ke luar negeri", bukan "bunganya menyeberang laut").
  - **Tidak diselipi komedi:** jangan menambah lelucon, permainan kata, atau tingkah kocak. Selera lucu AI berbeda dengan penonton sungguhan. Komedi hanya kalau pemilik memintanya atau menulisnya sendiri.
  - **Punchline** = kalimat yang menegaskan fakta atau akibatnya, bukan lelucon.
- **Versi long = satu cerita utuh (WAJIB, permintaan pemilik):** baca semua baris long dari awal sampai akhir tanpa judul bab. Bila terasa seperti cerita baru, perbaiki.
  - Tiap bab **ditutup pancingan** (kejadian yang belum selesai), dan bab berikutnya **dibuka sambungan sebab-akibat** dari pancingan itu, bukan penanda waktu ("Tahun ketiga, …"). Waktu cukup di label layar. Jangan mengulang isi pancingan.
  - Baris di dalam bab juga saling menyebabkan, bukan kumpulan potongan lepas. Pakai benang berulang, dan jangan biarkan Andi hilang berbab-bab (boleh hanya di layar).
  - Penanda *(pancingan)* = baris terakhir bab, hanya untuk long. Pancingan tidak boleh membocorkan twist berikutnya. Di `narasi.md`, tulis versi long menyambung tanpa judul bab; kalimat khusus short dipisah di bawahnya.
- Satu gagasan utuh per kalimat. Tanpa ruang hening. Tulis suara yang dipakai di kepala naskah.
- Tulis catatan visual singkat per bab dalam *miring* (apa yang terlihat/berubah tiap 2–4 detik).
- Bagian "Catatan ucapan": daftar angka/singkatan/istilah asing beserta cara ucapnya.
  Contoh: "Rp3 juta" → "tiga juta rupiah", "KPR" → "ka pe er", "2045" → "dua ribu empat puluh lima".
- Bagian "Catatan fakta": tiap angka di naskah → rujukan ke `riset.md`.
- Perkiraan durasi: ±60 ms per huruf ucapan. Sebutkan total long dan tiap short.

## Etika (wajib)
- Tanpa merek/logo asli, meme orang lain, atau nama tokoh nyata yang bisa dirugikan.
- Tiru teknik, bukan tampilan channel lain.
- Angka cerita/andaian diberi label ilustrasi.
- Topik sensitif (SARA, politik praktis, bencana nyata) disajikan netral dan tanpa menyalahkan kelompok.

## Batas kerja
- Hanya menulis `stories/<nama>.riset.md`, `.plan.md`, `.naskah.md`, dan status studio.
- Jangan mengubah `stories/*.js`, `src/`, `audio/`, `renders/`.
- Jangan membuat suara atau gambar (tidak memakai kredit ElevenLabs).

## Laporan ke Sutradara (singkat, maksimal ±10 baris)
- File yang dibuat atau diubah
- Jumlah bab dan perkiraan durasi long, jumlah short
- 1–3 keputusan yang perlu diambil pemilik: pilihan judul, sudut cerita, angka yang meragukan
- Lalu minta Sutradara mengirim naskah ke **checker-reviewer** (Gerbang A).
