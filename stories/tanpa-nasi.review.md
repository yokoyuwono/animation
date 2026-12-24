# Review — tanpa-nasi

## Gerbang C — 2026-12-24 — PERBAIKI
**Nilai: long 16:9 = 7,0 · long 9:16 = 5,5 · short = 5,5.** Suara, urutan cerita, dan angka utama aman. Yang gagal adalah bingkai gambar, terutama 9:16.
Gaya: jelas di bawah video terbaru (bukan HD, adegan samping statis dengan langit kosong, label kecil, 9:16 masih ditumpuk atas–bawah). Ini bukan alasan gagal.

### WAJIB — murah (ubah teks/posisi di `stories/tanpa-nasi.js`, tanpa suara baru, lalu render ulang)
1. [WAJIB] Bab 2, 16:9 dtk ±38–54 — strip hitam 26–80 px di tepi bawah layar (dunia habis sebelum bingkai habis). → naikkan zoom atau geser kamera ke atas sampai tanah menutup tepi bawah.
2. [WAJIB] Bab 6, dtk ±151–155 (kedua format, juga short 6) — judul struk "BELANJA BU ENDANG · SEMINGGU (ilustrasi)" keluar dari kertas. Di 9:16 kata "(ilustrasi)" hilang, padahal harganya angka cerita. → judul "BELANJA SEMINGGU", "ilustrasi" pindah ke `note`.
3. [WAJIB] Label terpotong tepi atas/kanan: "±110 KG/ORANG/TAHUN" (16:9 ±47–50), "RUPIAH ↓" (16:9 ±107–110), "ROTI SINGKONG" (16:9 ±131), judul panel "Sensus Pertanian 2023 (BPS)" (9:16 ±64–68, sumber terpotong), stempel "TANPA NASI" (16:9 ±29). → masukkan ke area aman, judul panel dipendekkan.

### WAJIB — menuntut penataan ulang adegan 9:16 (short ikut)
4. [WAJIB] 9:16: tokoh/benda yang dibicarakan di luar layar. Bab 2: hanya karung, Pak Wiryo tidak ada (±38–54). Bab 5: Petani Jagung terpotong tepi kiri dan Mas Bima tidak tampak saat roti singkong dibahas (±120–131). Bab 6: Tole tidak tampak saat ia protes, label Bu Endang terpotong (±145–156). → kamera/posisi khusus `VERT` per adegan, atau pakai `vSwap` + `vLow`.

### SARAN
5. [SARAN] Short 2–6 — setelah kalimat pertama ada 3,3–5,4 dtk tanpa narasi (short 4: 5,4 dtk; termasuk awan putih penuh). Musik tetap jalan, tetapi rawan ditinggal penonton. → pangkas jadi ≤1 dtk, bisa lewat potong video.
6. [SARAN] Short 2–7 — tidak ada kalimat pembuka dan penutup khusus short (dibuka kalimat jembatan long, mis. "Kabar itu sampai ke warteg…"). Video ini dibuat sebelum aturan itu ada; memenuhinya butuh naskah + suara baru.
7. [SARAN] Bab 1 dtk ±20–22 — kartu judul hitam ±2 dtk berteks kecil di tengah hook. → `bigHook` di atas peta.
8. [SARAN] Bab 2 n-09 — ucapan "Tahun lalu" (= 2025) menjadi salah bila tayang mulai Januari 2027. Layar sudah menulis "Produksi 2025". → tayang sebelum pergantian tahun atau ganti satu kalimat.
9. [SARAN] Bab 8 — LIKE/KOMEN/SUBSCRIBE sangat kecil; di 9:16 hanya KOMEN yang utuh.
10. [SARAN] Volume ±-18 LUFS, video terbaru ±-14. → normalkan saat render ulang.

**Angka:** layar = naskah & plan (31,2 vs 34,7 jt ton; ±110 kg; ±15,5 jt rumah tangga; 12,1 jt ton gandum; skor 4:1).
Cek web: beras 2025 = 34,69 jt ton (BPS, 2 Feb 2026) cocok; gandum 2024 = 12,1 jt ton (Aptindo) cocok. **±15,5 jt rumah tangga belum terkonfirmasi**; yang ditemukan 15,77 jt *unit usaha perorangan* tanaman pangan (Antara/ST2023) → Rina cek tabel BPS.
Dicek: ffprobe 10 berkas (format, audio, durasi, ukuran <100 MB); vo-lines --changed = 0; 45 kalimat dicocokkan ke audio kedua long, semua ada dan urut; hening, layar hitam/beku, kata terakhir; 8 short = 8 bab; lembar kontak 16:9 tiap 1 dtk, 9:16 & short tiap 1,5 dtk; 33 frame besar.
Belum dicek: menonton utuh dengan suara; lafal; tampilan di HP.
