# PRD — Video "Andaikan Kamu Terlempar ke Zaman Penjajahan Jepang (1942–1945)"

**Nama cerita:** `proklamasi-1945` · **Cabang:** `andaikan-proklamasi-1945` · **Status:** naskah draf 2 menunggu persetujuan · **Versi PRD:** 1 (1 Des 2026)
Dokumen terkait: `proklamasi-1945.naskah.md` (narasi), `.plan.md` (skema visual), `.riset.md` (fakta & sumber).

## 1. Tujuan
- Video explainer pixel art seri "Andaikan" yang memberi gambaran nyata hidup di masa pendudukan Jepang sampai Proklamasi 17 Agustus 1945.
- Penonton bertahan sampai akhir lewat hook kuat, cerita bersambung tanpa lompatan, dan dinamika emosi (tegang, marah, sedih, haru).
- Satu naskah menghasilkan 1 video panjang dan 14 short.

## 2. Target penonton & platform
- Umum 13+ dan keluarga Indonesia, pelajar, penyuka sejarah.
- YouTube (long 16:9 + Shorts), TikTok, Reels (9:16). Harus aman iklan dan ramah keluarga.

## 3. Hasil akhir (deliverables)
| # | Hasil | Spesifikasi |
|---|---|---|
| 1 | Video panjang 16:9 | ≥ 10 menit (target ±13 menit), MP4, `renders/proklamasi-1945_long_16x9.mp4` |
| 2 | Video panjang 9:16 | sama, `..._long_9x16.mp4` |
| 3 | 14 short 9:16 | tiap bab dan penutup, ±45–75 dtk, pembuka khusus short (`only: 'short'`) |
| 4 | Thumbnail | Nano Banana (prompt di `tools/thumbnail-prompts.md`) + cadangan HTML `tools/thumbnail-proklamasi-1945.html` |
| 5 | Paket unggah | `stories/proklamasi-1945.publish.md` (judul, deskripsi + chapter, tag, caption per short, hashtag) → `renders/proklamasi-1945_paket.zip` |
| 6 | Link unduhan | `DOWNLOADS.md` (via `tools/links.sh`) |

## 4. Kebutuhan cerita (wajib)
- **Hook ±15 dtk:** 1942 → "kamu tahu Indonesia akan merdeka" → 1.261 hari → bendera pudar misterius.
- **Alur:** hook, 13 bab, penutup, berurutan Maret 1942 → 18 Agustus 1945. Tiap bab punya pembuka short, punchline, dan cliffhanger (khusus long) ke bab berikutnya.
- **Benang merah:** angka di dinding (HUD hitung mundur), kain merah-putih Sari, Indonesia Raya, peci Pak Karta, Ujang. Semua dibayar di penutup.
- **Emosi:** tegang (B1), marah (B2–B3), sedih memuncak menit ±3–4 (B4), tegang dengan tembakan (B5), perang (B7, Blitar), haru (B12), twist (penutup).
- **Tokoh:** Andi (tokoh tetap channel) + keluarga fiktif Pak Karta, Mak Inah, Sari, Ujang.

## 5. Batasan konten (tidak bisa ditawar)
- Andi tidak mengubah sejarah. Dia hanya menyaksikan, bertahan, dan membantu dengan cara kecil.
- Kekerasan tersirat: bunyi, kilatan, siluet, layar bergetar/memutih. Tanpa darah dan tanpa korban yang terlihat.
- Tokoh nyata ditampilkan sebagai siluet atau pixel sederhana dengan hormat, tanpa dialog karangan. Kutipan hanya kalimat Proklamasi.
- Tidak rasis: yang dikritik sistem pendudukan, bukan bangsa. Tentara digambar generik, tidak dibuat karikatur.
- Semua fakta bertanda ❓ di `riset.md` harus dicek atau diganti sebelum render final. Angka cerita diberi label ilustrasi.
- Tanpa merek/logo asli dan tanpa meniru gaya channel lain.

## 6. Kebutuhan visual & teknis
- **Mesin:** `src/engine.js` (Phaser 3), gaya peta + simulasi. Engine tidak diubah. Kalau terpaksa, perubahannya kecil dan dijelaskan di commit.
- **Ambil dari cabang `romawi-kuno` (cherry-pick):** fitur `{ meter }` (commit `dec5d5f`/`385131a`, bagian engine saja) dan `tools/readcheck.js` (`b12848c`).
- **Sprite baru:** `src/sprites-1945.js` (pola `mapCanvas` dari `src/sprites-romawi.js`), didaftarkan di `index.html` dan `tools/render.sh`.
  - Peta pusat Menteng–Cikini 1942 yang berubah per tahun (`swapAll`): warung kopi Karta, rel/stasiun, kanal, trem, Pegangsaan Timur 56, rumah Maeda, gedung kantor berita/radio, pos jaga, sawah.
  - Tokoh: Andi (hoodie → baju 1942 → hoodie), Pak Karta, Mak Inah, Sari, Ujang (3 kostum), warga 1940-an, tentara patroli generik, pemuda, siluet tokoh nyata.
  - Benda: HP mati/menyala, angka arang, kain & bendera kecil, peci, karung beras, ubi, panci, radio bersegel, koran, mesin ketik, mikrofon jadul, tiang bendera, pamflet, rol film, lemari kaca.
  - Wajah besar (`dialog` & thumbnail): Andi marah, menangis haru; Ujang menangis; Sari tegas.
- **HUD:** hitung mundur "MERDEKA: N HARI LAGI", jam BULAN/TAHUN, meteran STOK BERAS (B3–B5) dan KABAR TERSEBAR (B13).
- **Teks layar:** `captionStyle: 'keyword'` + `cues`. Kalimat > 64 huruf dipecah jadi 2 langkah.
- **Tempo:** perubahan visual tiap 2–4 dtk, tanpa ruang hening, `endPause` 500 ms.
- **Audio:** VO Fikri (`uzkxbhFCx9Ni2LANf1zB`, `eleven_v4`, `generations_count: 1`, dipercepat 1,2×). Musik tenang/haru. SFX bersama ditambah sirene, tembakan jauh, truk, mesin ketik, morse, jangkrik.

## 7. Tahapan & gerbang persetujuan
| Tahap | Pekerjaan | Hasil | Gerbang |
|---|---|---|---|
| 0 | Riset & naskah | riset.md, naskah draf 2, plan.md | ✅ selesai, **menunggu setuju naskah** |
| 1 | Verifikasi fakta ❓ | riset.md diperbarui, naskah disesuaikan | — |
| 2 | Sprite & peta | `src/sprites-1945.js`, cek di `tools/lihat-sprite.html` | pemilik cek tampilan sprite |
| 3 | Animasi draf tanpa suara (per 3–4 bab) | `stories/proklamasi-1945.js`, teks `[draf]` | **pemilik review animasi** (via preview frames/render draf) |
| 4 | Kunci naskah final | `node tools/vo-lines.js stories/proklamasi-1945.js --changed` | pemilik setuju |
| 5 | Suara VO | `audio/proklamasi-1945/raw/` → `tools/process-vo.sh audio/proklamasi-1945 1.2` → `vo-lines --save` | kredit cukup (lihat §8) |
| 6 | QA (lihat §9) | semua cek lulus | — |
| 7 | Render | `tools/produce.sh proklamasi-1945` (long 16:9 + 9:16, 14 short, thumbnail, paket) | pemilik cek video final |
| 8 | Thumbnail & paket | Nano Banana + publish.md + zip + DOWNLOADS.md | pemilik setuju → unggah |

## 8. Anggaran kredit ElevenLabs
- VO ±12.000 huruf ≈ ±12.000 kredit (long + pembuka short). Musik baru ±900 kredit (opsional, bisa memakai musik bersama).
- Kredit hampir habis sampai **16 Des 2026**. VO tidak dibuat sebelum animasi disetujui, kemungkinan setelah 16 Des. Opsi: VO bertahap per bab.
- Thumbnail via connector (±200 kredit) hanya bila diminta.

## 9. Kriteria lulus (QA)
- [ ] Durasi long ≥ 10 menit (cek `tools/pace.js`).
- [ ] Tidak ada teks layar yang tampil terlalu cepat (`tools/readcheck.js`).
- [ ] Jeda visual ≤ 4 dtk (`tools/pace.js`). Awan berdekatan jadi 'zoom' (`tools/clouds.js`).
- [ ] Frame kunci diperiksa (`node tools/preview-frames.js`): hook, puncak tiap bab, adegan tembak (tanpa korban terlihat), penutup.
- [ ] Semua fakta ❓ terverifikasi atau dihapus. Tidak ada dialog karangan untuk tokoh nyata.
- [ ] Ucapan angka/singkatan benar di `speak` (BPUPKI "be pe u pe ka i", PPKI "pe pe ka i", tahun dieja).
- [ ] Tiap short berdiri sendiri: pembuka → isi → punchline, tanpa merujuk "bab sebelumnya".
- [ ] Kata terakhir tiap adegan tidak terpotong. Musik mengecil saat narasi.

## 10. Risiko & mitigasi
| Risiko | Mitigasi |
|---|---|
| Kredit VO kurang | Animasi selesai dulu; VO bertahap setelah 16 Des; pangkas kalimat yang tidak penting |
| Fakta keliru/diperdebatkan | Tandai ⚠️, pilih kalimat netral ("menurut sebagian sumber"), cek ke buku/ANRI |
| Kena pembatasan platform (kekerasan/sejarah perang) | Kekerasan tersirat, tanpa simbol ekstrem; tinjau frame tembak sebelum unggah |
| Penonton pergi di tengah video | Cliffhanger tiap bab, puncak emosi di menit 3–6, pertanyaan ke penonton di tengah |
| Batas file halaman HP (artifact) | Tidak dipublikasikan ulang tanpa izin pemilik |
| Render lama/berat (±13 mnt × 2 format) | Render per bagian dengan `tools/render.sh proklamasi-1945 long|shorts|<bab>` |

## 11. Di luar cakupan
- Video lanjutan "mempertahankan kemerdekaan" (hanya diberi umpan di penutup).
- Publikasi ulang artifact "Pixel Movie".
