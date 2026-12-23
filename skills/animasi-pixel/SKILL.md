---
name: animasi-pixel
description: Membuat video animasi pixel art bernarasi (16:9 dan 9:16, video panjang dan short) dari ide sampai siap unggah - naskah dengan hook, aset tokoh, animasi yang sinkron dengan suara, pemeriksaan mutu, render MP4, thumbnail, dan caption. Pakai saat pengguna minta dibuatkan animasi pixel, video explainer, cerita "andaikan", atau short animasi, dengan model AI apa pun.
---

# Animasi Pixel Bernarasi

Panduan ini berdiri sendiri dan tidak bergantung pada satu merek AI. Yang membacanya bisa model apa pun.
Folder `kit/` berisi mesin animasi kecil tanpa pustaka luar, satu contoh cerita, dan alat periksa/rekam.

## 0. Sebelum mulai: sesuaikan dengan kemampuanmu

| Kemampuanmu | Cara kerja |
|---|---|
| Bisa menulis file dan menjalankan perintah | Kerjakan semua tahap sendiri, termasuk `cek`, `lembar`, dan `video` (bagian 7). |
| Bisa menulis file, tidak bisa menjalankan perintah | Tulis filenya, beri pengguna perintah yang tinggal disalin, minta hasilnya ditempel kembali. |
| Hanya bisa mengobrol, tidak punya folder `kit/` | Tulis naskah dan daftar adegan. Untuk animasi, minta isi `kit/mesin.js` dan `kit/cerita.js`; jika tidak ada, buat satu file HTML Canvas yang mengikuti bagian 5 dan 6. |
| Tidak bisa melihat gambar | Andalkan `cek`, lalu minta pengguna menilai lembar cuplikan. Katakan bahwa kamu belum melihatnya. |

Aturan jujur: jangan mengaku sudah merekam, melihat, atau mendengar sesuatu yang tidak kamu lakukan.
Tanyakan hanya yang belum jelas, sekali saja: topik, penonton, bahasa, durasi, format (16:9 / 9:16), dan suara yang dipakai.
Jika proyek pengguna sudah punya mesin animasi sendiri, pakai mesin itu. Bagian 1-5 dan 8-10 tetap berlaku.

## 1. Alur kerja

Kerjakan berurutan. Pada tanda ✋ berhenti, tunjukkan hasilnya, dan tunggu persetujuan pengguna.

1. **Ide:** 3 pilihan, masing-masing judul, hook satu kalimat, tokoh, dan alasan orang akan menonton. ✋
2. **Aset:** semua tokoh, tempat, dan benda kunci dalam satu lembar gambar. ✋
3. **Naskah:** riset fakta, skema bab, narasi, dan apa yang terlihat per kalimat. ✋
4. **Suara:** boleh dibuat sebelum animasi. Durasi asli membuat gerak lebih mudah disinkronkan. Tanpa suara, mesin memakai perkiraan 60 ms per huruf. Suara berbayar hanya dibuat setelah naskah disetujui. ✋
5. **Animasi:** satu bab dulu, satu format dulu. Setelah disetujui, baru bab berikutnya. ✋
6. **Periksa** (bagian 8), perbaiki, lalu render.
7. **Unggahan:** thumbnail, judul, caption (bagian 9).

Jangan membuat semua bab sekaligus sebelum gaya bab pertama disetujui. Satu bab yang salah gaya jauh lebih murah daripada dua belas.

## 2. Hook: 3 detik pertama

- **Kalimat pertama adalah kejadian yang terlihat**, bukan salam, judul, atau pengantar.
- **Detik 0 sudah bergerak**, dan tempatnya dikenali dalam 1 detik.
- **Premis ditunjukkan**, bukan hanya diucapkan.
- Ada untung **dan** ancaman. Twist harus lebih besar daripada premisnya.
- Tutup dengan pertanyaan yang belum dijawab.
- Dalam 6 detik pertama ada perubahan visual paling lama tiap 2 detik. Tanpa layar kosong, hitam, atau awan.
- Uji: tutup suaranya, lihat detik 0-3 saja. Apakah orang tahu ada kejadian apa?

Lemah: "Halo teman-teman, hari ini kita membahas sekolah libur."
Kuat: "Hari ke-90 tanpa sekolah, dan yang demo di depan gerbang justru orang tua murid."

## 3. Naskah

**Struktur**
- Video panjang: Bab 1 hook kilas maju ±10-20 detik, lalu bab ±40 detik, ditutup pesan dan ajakan komentar.
- Tiap bab: hook → perbandingan → punchline, supaya bisa berdiri sendiri sebagai short.
- Tiap bab punya **satu** ide lucu atau haru yang jelas, dan suasana yang berbeda dari bab sebelumnya.
- Bab di video panjang dibuka kalimat jembatan lewat tokoh utama. Short punya pembuka dan penutup sendiri (`only: 'long'` / `only: 'short'`).
- Tanam lalu bayar: benda atau kalimat di awal kembali dengan arti baru di akhir.
- Sesudah beberapa bab lucu, beri satu bab sepi. Kontras itu yang membuat penonton bertahan.

**Kalimat untuk suara AI**
- Cerita = kalimat mengalir, ±90-180 huruf. Punchline = kalimat pendek yang berdiri sendiri.
- Paling banyak 1-2 patahan pendek per baris. Tiga atau lebih berturut-turut terdengar putus-putus.
- Jeda dibuat dengan titik atau tanda tanya. Titik-titik (…) sering diabaikan.
- Tulis `speak` seperti diucapkan: "HP" → "ha pe", "2045" → "dua ribu empat puluh lima". `text` tetap ejaan biasa.
- Jangan membuka baris dengan perintah seperti "Jawab" atau "Kirim". Sebagian model suara menurutinya, bukan membacanya.
- Judul bab tidak diucapkan dan tidak ditampilkan.

**Fakta**
- Setiap angka nyata punya sumber, tahun, dan tautan. Ambil dari sumber resmi atau jurnal, bukan ingatanmu.
- Sumber yang belum kamu buka ditandai "belum dicek", lalu beri tahu pengguna sebelum terbit.
- Angka karangan diberi label "ilustrasi" di layar.

**Format naskah**, satu baris ucapan diikuti yang terlihat pada kata tertentu:
```
2. Beni senang sekali, karena belnya tidak akan pernah berbunyi.
   LAYAR: «senang» Beni sorak, kamera mendekat | «tidak» papan TIDAK ADA BEL (pop)
```

## 4. Aset

- Buat lembar aset sebelum animasi: tiap tokoh dengan 3-4 ekspresi, pose diam/jalan/sorak/panik/lemas, dan perbandingan tinggi.
- Di kit, lembar aset cukup berupa satu adegan sementara berisi semua tokoh dan benda berjajar, lalu jalankan `lembar`.
- Tokoh dibedakan lewat **siluet** (rambut, topi, bentuk badan), bukan hanya warna baju.
- Satu palet ±16 warna, garis tepi gelap, cahaya dari satu arah. Semua aset memakai aturan yang sama.
- Perkecil gambar ke lebar 390 px. Tokoh dan benda harus tetap dikenali.
- Periksa salah tafsir: benda mirip simbol agama, stereotip suku, gestur kasar, atau baju yang salah budaya.
- Jangan memakai merek, logo, tokoh nyata, atau karakter milik orang lain. Tiru tekniknya, bukan tampilannya.

## 5. Resep gerak hidup

Inilah yang membedakan "gambar bergeser" dari animasi.

1. **Irama sendiri-sendiri.** Dalam keramaian, tinggi, kecepatan, dan jeda gerak tiap tokoh berbeda.
2. **Tokoh kunci tidak pernah jadi foto.** Bila tampil lebih dari 1 detik, beri 2-3 gerak kecil berurutan: melirik, menunduk, bahu turun.
3. **Emosi berubah di layar.** Mulai dari satu ekspresi, ganti tepat di kata punchline.
4. **Figuran tetap hidup,** juga di belakang judul dan kartu.
5. **Pindah berarti melangkah.** Benda masuk dan keluar dengan gerak atau pudar ±150 ms, tidak lenyap dalam satu bingkai.
6. **Efek menguatkan, bukan menutupi.** Getaran, stiker, dan bunyi hanya di puncak adegan. Adegan haru: gerak pelan, tanpa stiker lucu.
7. **Sudut kamera yang sama** saat membandingkan dua waktu atau dua dunia.
8. **Sinkron diukur, bukan dikira.** Gambar punchline muncul paling lambat 0,05 detik setelah katanya, dan tidak mendahului.
9. **Jangan membocorkan lelucon.** Benda kejutan belum terlihat sebelum katanya, termasuk di latar.
10. **Beri ruang hening** 0,5-1 detik setelah punchline atau kalimat haru.
11. **Lelucon ada di gambar juga.** Tiap kalimat punya satu detail yang tidak diucapkan narator.

**Tata layar**
- Teks tidak menutupi muka. Kata kunci 1-3 kata, satu kata berwarna.
- Wajah besar dipotong oleh tepi bawah layar, tidak putus melayang di tengah ruangan.
- 9:16 bukan 16:9 yang dipotong: atur kamera sendiri, tokoh besar, dan hindari 15% terbawah karena tertutup caption aplikasi.
- Perbandingan A lawan B di 9:16: satu sisi layar penuh lalu pindah. Jangan ditumpuk atas-bawah.
- Ada perubahan visual tiap 2-4 detik: kamera, gerak, ekspresi, benda, atau teks.

## 6. Memakai kit

```
kit/
  index.html      buka di browser: putar, geser waktu, ganti format
  cerita.js       naskah + tokoh + latar  <- file yang kamu ubah
  mesin.js        mesin; ubah hanya bila perlu fitur baru
  audio/          <id baris>.mp3, musik.mp3 (opsional), kata.json (opsional)
  alat/           audio.cjs, rekam.cjs
```

Untuk video baru, salin `kit/` ke folder kerja, lalu ganti isi `cerita.js`. Pelajari contoh di dalamnya dulu.

**Koordinat:** titik `y` membesar ke bawah. Layar dasar 320×180 (16:9) atau 180×320 (9:16). `cam: [x, y, zoom]` adalah titik tengah pandangan, dan lebar yang terlihat = 320 ÷ zoom (atau 180 ÷ zoom).
Nilai apa pun boleh dibedakan per format: `{ h: …, v: … }`.

**Adegan**
```js
{ id: 'hook', warna: '#73c2fb', latar: (c, t) => {…}, cam: { h: [160,90,1.4], v: [160,88,1.4] },
  isi: { beni: { gambar: beni, x: 76, y: 146, face: 'panik' } },   // y = telapak kaki; urutan = urutan tumpuk
  awal: [ aksi sejak detik 0 ],
  baris: [ { id: 'a1', text: 'subtitle', speak: 'ejaan ucapan', jeda: .15, aksi: [ … ] } ],
  jeda: .5, only: 'long' }
```
`id` baris harus unik karena dipakai sebagai nama file suara.

**Aksi:** `at` berisi kata di ucapan (`'berhenti'`) atau detik sejak baris mulai (`0.4`). Bila sebuah kata muncul dua kali, yang dipakai kemunculan pertama; tulis frasa yang lebih panjang untuk memilih yang lain.

| Aksi | Contoh |
|---|---|
| Gerak, ukuran, pudar | `{ at:'lari', who:'beni', x:142, dur:1.8 }`, juga `y`, `scale`, `alpha`, `rot` |
| Pose dan ekspresi | `{ who:'beni', pose:'sorak', face:'senang' }` |
| Nilai khusus benda | `{ who:'jam', menit:59, dur:2 }`, semua angka di `isi` bisa dianimasikan |
| Kamera, getaran | `{ cam:[158,112,2.5], dur:.5 }`, `{ shake:2.5, dur:.35 }` |
| Teks kunci | `{ text:['JAM','BERHENTI'], ty:.56, dur:.9 }`, kata terakhir berwarna |
| Balon ucapan | `{ who:'beni', bubble:'Hah?', dur:1.4 }` |
| Efek suara | `{ sfx:'pop', vol:.5 }`: `pop`, `tick`, `stamp`, `success`, `sapu` |

Tokoh yang berubah `x` otomatis melangkah (tambahkan `diam: true` bila tidak boleh). Napas dan kedip berjalan sendiri dengan irama berbeda.

**Tokoh:** `buatTokoh({ kulit, rambut, baju, kerah, celana, sepatu, gaya })`
- `gaya`: `jabrik`, `panjang`, `jilbab`, `topi`
- `pose`: `diam`, `sorak`, `panik`, `lemas` (`jalan` otomatis)
- `face`: `datar`, `senang`, `panik`, `kaget`, `sedih`, `kesal`

**Benda** adalah fungsi `(c, s) => {…}` yang menggambar di sekitar titik 0,0. Isi `benda.badan = [x, y, lebar, tinggi]` dan `penting: true` supaya alat periksa memperingatkan bila bendanya terpotong layar.

**Jaga sifat deterministik:** gambar hanya bergantung pada `t`. Jangan memakai `Math.random()`, `Date`, atau `setTimeout` di `latar` dan benda, karena rekamannya akan berkedip.

## 7. Perintah

Butuh Node.js, ffmpeg, dan Playwright (`npm i playwright && npx playwright install chromium`). Jalankan dari folder `kit/`:

```
node alat/audio.cjs            # buat efek suara gratis + baca durasi semua mp3
node alat/rekam.cjs cek        # periksa 16:9 dan 9:16
node alat/rekam.cjs lembar v 1 # cuplikan tiap 1 detik -> hasil/lembar_v.jpg, lalu LIHAT
node alat/rekam.cjs video v    # hasil/video_v.mp4   (tambah "short" untuk versi short)
```
Tanpa alat itu, buka `index.html` di browser untuk menonton; pengguna bisa merekam layarnya.

**Suara:** pakai layanan text-to-speech apa pun yang pengguna punya. Simpan sebagai `audio/<id baris>.mp3`, lalu jalankan `audio.cjs`.
- Uji satu baris dengan 2-3 suara sebelum membuat semuanya, dan sebutkan perkiraan biayanya.
- Kunci API tidak ditulis di kode atau chat. Pakai variabel lingkungan atau penyimpanan rahasia.
- Periksa ms per huruf tiap baris. Yang jauh lebih cepat dari yang lain biasanya terpotong; buat ulang.
- Mempercepat suara 1,1-1,2× membuat narasi lebih hidup. Kalimat haru biarkan 1,0×, dan beri hening ±1 detik di akhir video.
- Tanpa data waktu kata, posisi kata diperkirakan dari letak hurufnya. Untuk punchline, ukur waktunya dari audio dan tulis di `audio/kata.json`: `{"a1":{"berhenti":4.5}}`. Kuncinya sama persis dengan isi `at`.

**Volume:** narasi ±-14 LUFS. Musik dan efek 12-15 dB di bawah narasi. Bunyi keras jatuh di sela kata, bukan di atasnya.

## 8. Pemeriksaan mutu

Periksa seolah-olah karya orang lain. Bila bisa, pakai sesi atau model lain sebagai pemeriksa, dan jangan beri tahu bagian mana yang kamu anggap bagus.

1. `cek` bersih dari **WAJIB**: kata tidak cocok, teks menutupi muka, muka terpotong, teks keluar layar, hook diam.
2. **Lihat** lembar cuplikan tiap 1 detik di kedua format, lalu tiap 0,2 detik di sekitar punchline. Alat tidak bisa menilai apakah gambarnya lucu, jelas, atau aneh.
3. Cocokkan dengan naskah: semua baris ada, lelucon tidak bocor, angka dan sumber sama persis.
4. Baca di lebar 390 px.
5. Setelah render: ada gambar dan suara, durasi wajar, tidak ada layar hitam di tengah, kata terakhir tidak terpotong.
6. Setelah memperbaiki satu hal, periksa lagi sekelilingnya. Perbaikan posisi sering memunculkan cacat baru.

Nilai tiap bab 1-10 untuk **hook, gerak, sinkron, kejelasan, emosi**. Di bawah 8 = perbaiki. Tulis temuan dengan detik dan usulan:
```
[WAJIB] 9:16, dtk 32,2-33,0: teks menutupi mata Raka -> pindahkan ke dinding, ty 0.13
[SARAN] dtk 14: angka hitung mundur kecil -> besarkan 2x
```
WAJIB = merusak pemahaman atau terlihat rusak. SARAN = selera atau polesan. Paling banyak dua putaran perbaikan per bab, lalu tunjukkan ke pengguna.

## 9. Unggahan

- **Thumbnail:** satu wajah ekspresif besar, 2-4 kata, satu benda kunci, kontras kuat. Harus terbaca di lebar 320 px. Beri 2 varian.
- **Judul:** 3 pilihan, paling panjang ±70 huruf, kata kunci di depan, jujur sesuai isi.
- **Deskripsi:** 2 kalimat hook, daftar bab dengan waktu yang dicek ke videonya, sumber data, label "ilustrasi", ajakan komentar.
- **Tiap short:** judul, caption 1-2 kalimat, satu pertanyaan yang mudah dijawab, 3-5 hashtag.
- Jangan mengunggah atau menerbitkan apa pun tanpa izin pengguna.

## 10. Kesalahan yang paling sering terjadi

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Terasa seperti slide | Tokoh diam, hanya kamera bergerak | Bagian 5 nomor 1-3 |
| Punchline terasa datar | Gambar muncul sebelum kata, atau efek menutupi ucapan | Ukur waktu kata, geser efek ke jeda |
| 9:16 kosong di bawah | Kamera menyalin 16:9 | Atur `cam` untuk `v` sendiri |
| Badan terputus di ruangan | Wajah besar dinaikkan demi teks | Kembalikan ke tepi bawah, pindahkan teksnya |
| Semua lucu tapi melelahkan | Tidak ada adegan sepi | Sisipkan satu bab haru atau hening |
| Awal rekaman macet | Merekam layar secara langsung | Rekam per bingkai dengan `rekam.cjs` |
| Hasil lama tidak jadi | Semua bab dan format dikerjakan sekaligus | Satu bab, satu format, setujui, baru lanjut |

## 11. Prompt pembuka yang bisa ditempel ke AI mana pun

```
Baca SKILL.md ini sampai selesai dan ikuti alurnya. Pakai folder kit/ sebagai mesin animasinya.
Topik: <topik>. Penonton: <siapa>. Bahasa: Indonesia. Format: 9:16 dulu. Durasi: <menit>.
Sebutkan dulu mana dari bagian 0 yang bisa dan tidak bisa kamu lakukan, lalu mulai dari tahap Ide.
Berhenti di setiap tanda ✋ dan tunggu persetujuanku.
```
