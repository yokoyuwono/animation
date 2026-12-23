# Pixel Movie (Phaser 3)

Animasi pixel art yang berjalan seperti video, dari judul sampai **TAMAT**.
Semua gambar dibuat dari teks (tanpa file gambar), dan ceritanya ditulis sebagai naskah di `src/story.js`.

## Cara menjalankan

Browser tidak mengizinkan file dibuka langsung dari disk, jadi jalankan server kecil:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Pilih cerita, format, dan bab dari menu di bawah video, atau lewat URL `#cerita--format--bab`:
- `http://localhost:8000` → Motor Listrik, 16:9, semua bab (long form)
- `http://localhost:8000/#motor-listrik--v--bab-2` → 9:16, hanya Bab 2 (short)
- `http://localhost:8000/#layang-layang` → cerita layang-layang

**Long form → short:** setiap bab berdiri sendiri (hook → perbandingan → punchline).
Pilih format 9:16 + satu bab, lalu tekan **Rekam** untuk mengekspor satu short.
Gambar dirender ulang untuk 9:16 (bukan di-crop): layar terbelah kiri|kanan otomatis menjadi atas/bawah.

Kontrol:
- **↺ Ulang** / tombol `R` — putar dari awal
- **❚❚ Jeda** / `Spasi` — jeda / lanjut
- **⛶ Penuh** / `F`: layar penuh (di HP juga mencoba mengunci posisi landscape; ketuk video untuk keluar)
- **● Rekam Video** — memutar dari awal dan otomatis mengunduh file `.webm` saat TAMAT
  (bisa diubah ke MP4 dengan `ffmpeg -i film.webm film.mp4`)

## Struktur

| File | Isi |
|---|---|
| `stories/*.js` | **Naskah film**: adegan, tokoh, dan aksi. Ini yang paling sering diubah. |
| `src/sprites.js` | Gambar pixel art (karakter, pohon, rumah, ikon emosi) dalam bentuk teks |
| `src/sprites-city.js` | Motor bensin/listrik, gedung, PLTU, menara listrik, baterai, tambang, panel surya, turbin, bumi |
| `src/engine.js` | Mesin pemutar (tidak perlu diubah) |
| `lib/phaser.min.js` | Phaser 3.90 |

## Format naskah

Layar = **192 × 108 piksel dunia**. Kiri = `x: 0`, kanan = `x: 192`. Tanah di `y: 90`.

```js
{
  sky: 'day',               // 'day' | 'dawn' | 'sunset' | 'night'
  sunX: 150,                // posisi matahari/bulan
  birds: 2,                 // burung terbang (opsional)
  props: [                  // benda latar
    { sprite: 'tree', x: 30 },
    { sprite: 'house', x: 40, scale: 2 },
    { sprite: 'kite', x: 140, y: 28, float: true },
  ],
  actors: [                 // tokoh
    { id: 'budi', name: 'Budi', sprite: 'boy', x: 60 },
    { id: 'meong', name: 'Meong', sprite: 'cat', x: 210, hidden: true },
  ],
  steps: [ /* aksi, dijalankan berurutan */ ],
}
```

Naskah berbentuk bab:

```js
const STORY = {
  intro: [ /* adegan, hanya diputar di long form */ ],
  chapters: [
    { id: 'bab-1', title: 'Judul pendek', scenes: [ /* adegan */ ] },
  ],
};
```

Opsi adegan lainnya:

| Opsi | Arti |
|---|---|
| `width: 400` | Adegan lebih lebar dari layar, lalu kamera bisa digeser |
| `camera: { x, y, zoom }` | Posisi kamera awal |
| `transition: 'zoom'` | Transisi masuk: zoom ke dalam, lalu adegan baru mulai dari dekat dan zoom keluar. `'cut'` = potong cepat |
| `road: true` | Tanah diganti jalan aspal (lajur di y 100 dan 107) |
| `traffic: { kind: 'gas', count: 10, speed: 40 }` | Lalu lintas motor (`gas` berasap, `ev` listrik) |
| `haze: 0.4` | Kabut polusi awal (0–1) |
| `wires: [[x,y], ...]` | Kabel listrik melengkung antar titik |
| `captionTop: true` | Narasi tampil di atas, supaya jalan tidak tertutup |
| `sky: 'space'` | Luar angkasa tanpa tanah |
| `split: true` | Layar terbelah: sisi kiri x 0..192 (kamera A), sisi kanan x 192..384 (kamera B) |
| `focus: 'left'` | Adegan terbelah dimulai dengan satu sisi penuh (`'left'`, `'right'`, `'both'`) |
| `tags: ['BENSIN', 'LISTRIK']` | Label tiap sisi (warna lewat `tagColors`) |
| `cameraB: { x, y, zoom }` | Posisi awal kamera sisi kanan |

Antar adegan otomatis ada transisi fade hitam.

### Daftar aksi

| Aksi | Contoh |
|---|---|
| Bicara (balon kata) | `{ say: 'budi', text: 'Halo!' }` — tambah `shout: true` untuk layar bergetar |
| Narasi | `{ caption: 'Suatu pagi...' }` — `top: true` untuk di atas |
| Judul besar | `{ title: 'Judul', sub: 'subjudul', dur: 2500 }` — `keep: true` agar tetap tampil, `dark: false` agar latar transparan |
| Jalan | `{ move: 'budi', to: 120 }` — `speed` (default 30) atau `dur` (ms) |
| Masuk layar | `{ enter: 'budi', from: 'left', to: 80 }` |
| Keluar layar | `{ exit: 'budi', to: 'right' }` |
| Muncul / hilang | `{ show: 'budi' }` / `{ hide: 'budi' }` |
| Lompat | `{ jump: 'sari', times: 2, height: 10 }` |
| Emosi | `{ emote: 'sari', icon: 'heart' }` — `heart`, `exclaim`, `question`, `note`, `sweat`, `zzz` |
| Hadap | `{ face: 'budi', dir: 'left' }` |
| Tunggu | `{ wait: 1000 }` |
| Layar bergetar | `{ shake: 400 }` |
| Burung lewat | `{ birds: 3 }` |
| **Hook** (pembuka bab) | `{ hook: 'Apa yang keluar dari knalpotmu?' }`: teks besar di atas |
| Narasi | `{ caption: '...' }`: tampil langsung, lamanya mengikuti tempo voice over (±16 huruf/detik). `punch: true` = kalimat penutup kuning |
| **Fokus sisi** | `{ focus: 'left' }` / `'right'` / `'both'`: satu sisi melebar penuh atau kembali terbelah |
| **Kartu keterangan** | `{ card: 'Gas buang', items: ['CO2: ...', 'CO: ...'], x, y, place: 'left' }`: satu topik satu kartu, dengan garis penunjuk |
| Badge perbandingan | `{ badge: 'Asap: nol', side: 'right' }` |
| Hapus kartu/badge/label | `{ clear: true }` |
| Transparansi prop | `{ alpha: 'id', to: 0.8, dur: 2000 }` |
| **Kamera zoom/geser** | `{ camera: { x: 88, y: 94, zoom: 4 }, dur: 2000 }`, tambah `side: 'right'` untuk kamera B, atau `{ camera: 'reset' }`. Kamera selalu "bernapas" pelan supaya layar tidak pernah diam |
| Label penunjuk | `{ label: 'CO2', x: 74, y: 86, bg: '#566c86' }`, ikut membesar/mengecil bersama zoom |
| Hapus label | `{ clearLabels: true }` |
| Kabut polusi | `{ haze: 0, dur: 4000 }` |
| Ubah semua motor | `{ convert: 'ev' }` (kilat putih, asap berhenti) |
| Lalu lintas berhenti/jalan | `{ traffic: 'stop' }` / `{ traffic: 'go' }` |
| Sorot kedip | `{ glow: 'motor' }`, untuk prop/aktor yang punya `id` |
| **Bersamaan** | `{ together: [ {...}, {...} ] }` — semua aksi di dalamnya berjalan serentak |
| Transisi sapuan (hook) | adegan `transition: 'swipe'`: bingkai lama tergeser ke kiri, tanpa layar kosong |
| Kawanan berdengung | prop dengan `buzz: [rx, ry]`: terbang zig-zag di sekitar posisinya |
| Lenyap "poof" | `{ poof: ['nyA', 'ny*'] }`: prop/aktor meletus serentak (asap + pop); `*` = semua id berawalan itu |
| Coret label | `{ strike: true }`: garis merah di label terakhir |
| Kartu angka + hitung | `{ counter: 'KASUS SETAHUN', value: 160, unit: ' RIBU+', src: '2025 · SUMBER' }` lalu `{ count: 0, dur, final: '0', src: 'ANDAIAN', srcColor, color }` |
| Jaring/garis antar-tokoh | `{ link: ['a', 'b'], color }` (garis tumbuh) / `{ unlink: true }` (semua garis putus, sfx scratch) |
| Musik latar | `{ music: false }` / `{ music: true }`: hentikan/lanjutkan musik |
| Kotak ucapan jatuh | `{ ucap: ['a', 'b'], hapus: true, jatuh: true }`: kotak ucapan rontok ke lantai |
| Jendela menyala | `{ nyala: [[x, y, w, h], ...], dur }`: kotak kuning + pendar di atas `tint` malam (satuan dunia) |
| Dua batang tanpa angka | `{ batang: [['KATAMU', 0.34, '#d9662b', '?'], ['SEBENARNYA', 0.9, '#2a8a8f']], judul, sumber, jeda: [ms, ms], at }`; hapus dengan `{ clear: true }` |
| Jalan memakai kostum | `{ move: 'dimas', to: 100, kostum: true }`: gambar kostum hasil `swap` dipertahankan (mis. helm foil), badan bergoyang |
| Cue sampai kata | cue `{ at: 'kata1', until: 'kata2', ... }`: `dur` = jarak kedua kata |
| Jam berawalan | `{ clock: 'KILAS BALIK', prefix: '<< ' }` |
| Emosi besar | `{ emote: 'id', icon: 'question', size: 2 }` |

### Balon pikiran & waktu audio asli (`STORY.pikiran = true`, contoh `stories/baca-pikiran.js`)
- `{ pikir: 'dimas', text | ikon, gaya: 'normal'|'getar'|'bocor'|'kosong'|'kresek', ukuran: 2|3|4, dari: 'salsa', kejut, life }` — balon awan di atas kepala, ikut tokoh, tidak keluar layar. `{ pikir: [ids], hapus: true }`.
- `{ ucap: 'dimas', text, lebar, life }` — kotak ucapan krem bersudut (selalu beda dari awan). `{ ucap: [ids], hapus: true }`.
- `{ stiker: 'ngakak', at: [fx, fy], size, life, cap }`, `{ dongak: [ids], ke, lama }`, `{ hadap: ids, ke }`, `{ siluet: ids, on }`, `{ kilat: ms }`, `{ hujanKertas: n, key }`, `{ sisi: 'A'|'B' }`, `{ skorMini: [a, b], naik }`.
- Opsi cerita (bawaan: seperti semula): `awanCepat: true` (awan antar-bab ±0,8 dtk, suara jembatan mulai saat awan membuka), `vGeser` (9:16 `vLow`: geser pandangan, bawaan 0.17; makin kecil makin rendah tokohnya), `vTeks` (tinggi teks kata kunci 9:16, bawaan 0.66).
- `OUT=/folder tools/render.sh …` menulis hasil uji ke folder lain. Render baru otomatis ±-14 LUFS, puncak <= -1 dBTP.
- Cue `{ ms: 2150, ... }` = waktu persis dari awal suara (ganti `at` yang proporsional huruf).
- Kalimat menyeberang adegan: `{ caption, vo, potong: 2560, cues }` → adegan baru → `{ lanjut: true, cues }` (`ms` tetap dari awal suara).
- `{ latar: kunci }` = ganti gambar latar di tengah adegan (tulisan muncul di papan).
- Adegan `awal: [langkah]` = kostum/siluet terpasang sejak bingkai pertama. `node tools/pace.js` memakai durasi `manifest.json` untuk cerita ini.

### Kerumunan & hook (`STORY.sekolah = true`, contoh `stories/sekolah-libur.js`)
- `{ sorak: ids, tinggi, lama }` lompat-lompat terus (pose `_senang`/`_sorak`/`_demo` otomatis) · `{ sorak: id, sekali: true, tinggi: 28, lama, gantung }` satu lompatan besar · `{ sorak: ids, henti: true }`.
- `{ konfeti: 40, tengah: true }` (tengah = sudah memenuhi layar sejak bingkai pertama) · stiker `sl_stiker_*` lewat `{ stiker: 'kangen', ... }`.
- Adegan: `transition: 'swipe', sapu: 620` (sapuan pelan tanpa gerak kamera: dua waktu di sudut yang sama terbanding), `langit: 24` (9:16: langit diperpanjang ke atas). Adegan pembuka `transition: 'hard'` langsung terang.
- Bahasa tubuh: `{ gerak: id, dx, dy, sx, sy, sudut, dur }` (dari sikap awal; dekap erat, melirik, tarik napas) · `{ isak: ids, sel }` sesenggukan · `{ airMata: id, dx, dy }` setetes jatuh · `{ papanTurun: id, dari: 42 }` papan demo turun ke balik badan, `pudar: true` meredup (panggil sebelum kostum diganti).
- Benda dilempar: `{ lempar: id, to, toY, tinggi, putar, sudut, dur }` (lengkung parabola sambil berputar, mendarat miring `sudut`). `gerak` dengan `dur: 0` = langsung. `{ shake: ms, kuat: 0.004 }` guncangan lebih halus (bawaan 0.01). `counter` + `ukNilai` = ukuran huruf nilai. SFX tambahan lewat `STORY.sfxTambah`: `kokok`, `weker` (sintesis `tools/sfx-kokok.py`, tanpa kredit), `dengung` (sepi: angin + sisa bel, `tools/sfx-dengung.py`). `kw` + `y: 0.6` (tinggi layar) dan `besar: 2.2`. `STORY.musikIkut = true`: `{ music: true }` di tengah narasi tetap kecil sampai kalimat selesai.
- `STORY.ukJam` (besar huruf jam), `STORY.awalanJam: ''` (tanpa `>>`), `STORY.ukSkor` (besar huruf papan skor pojok), `STORY.sfxTambah: ['bel']` (muat efek tambahan dari `audio/_shared/sfx/`).
- `{ skorMini: [a, b], naik: 1, bunyi: false | 'tick' }` (bunyi kenaikan skor), `{ counter, …, besar: 1.6 }` (kartu angka lebih besar), `{ mug, size: 230 }` (bingkai wajah lebih besar).
- `bel.mp3` = bel sekolah buatan kode (`python3 tools/sfx-bel.py`), denting ±2 dtk: `{ sfx: 'bel' }`.
- Aktor `tenang: true` = hanya bernapas. `{ tag: id, text, kaki: 6 }` = label menempel di badan, bukan di atas kepala.
- Rekam 30 fps penuh tanpa gambar macet di awal: `PEREKAM=tools/record-frames.js tools/render.sh <cerita> <bab> h|v` (bingkai demi bingkai; suara disusun ulang dari catatan bunyi mesin).

### Sprite yang tersedia

- Tokoh: `boy`, `girl`, `grandpa`, `kid`, `cat`
- Benda: `tree`, `house`, `bush`, `fence`, `flower`, `flower2`, `kite`, `cloud`
- Kota & energi: `building1`–`building4`, `lamp`, `trafficlight`, `charger`, `plant` (PLTU), `pylon`, `solar`, `turbine` (baling-baling berputar), `battery`, `excavator`, `rocks`, `stump`, `earth`, `earth_smog`
- Motor sebagai prop: `motor_gas_0..2`, `motor_ev_0..2`. Tambahkan `smoke: { dx, dy }` agar mengeluarkan asap

Prop bisa diberi `id` agar bisa dipakai oleh `glow`, `hide`, `show`, atau `move`.

Tokoh baru cukup ditambah di `CHARACTERS` pada `src/sprites.js` (pilih bentuk + warna rambut/baju/celana).

## Template prompt

Kalau ingin minta Claude membuat cerita baru, contoh prompt:

> Buat cerita baru di `stories/nama-cerita.js` berjudul **"..."**, sekitar **5 adegan**, durasi ±1–2 menit.
> Tokoh: **Andi** (anak laki-laki, baju biru), **Nenek** (rambut putih), **kucing oranye**.
> Alur:
> 1. Pagi hari di depan rumah, Andi bangun dan pamit ke Nenek.
> 2. Andi berjalan ke taman dan menemukan kucing yang tersesat.
> 3. ...
> 5. Malam hari, semua pulang. Tutup dengan TAMAT.
> Kalau butuh sprite baru (misalnya sepeda, sungai, pohon kelapa), buatkan juga di `sprites.js`.

## Voice over (ElevenLabs)

1. Di naskah, beri setiap narasi/hook sebuah id suara dan (bila perlu) teks ucapan:
   ```js
   { caption: 'April 2026: US$117 per barel...', vo: 'b4-03',
     speak: 'April dua ribu dua puluh enam, harga minyak kita tembus seratus tujuh belas dolar...' }
   ```
   `caption` = teks di layar, `speak` = cara membacanya (angka & singkatan ditulis seperti diucapkan).
2. Suara dibuat per kalimat lewat ElevenLabs (suara: Fikri), file mentah disimpan di `audio/<cerita>/raw/<id>.mp3`.
3. `tools/process-vo.sh audio/<cerita> 1.2` memotong hening, mempercepat 1,2× (nada tetap), menyamakan volume,
   dan menulis `manifest.json` berisi durasi tiap kalimat.
4. Mesin membaca `STORY.audioDir`: lama setiap langkah mengikuti durasi suaranya, dan suara ikut terekam saat **Rekam**.
   Cerita bersuara menampilkan tombol **▶ Putar dengan suara** dulu (browser melarang suara otomatis).

Hasil render ada di `renders/`.

## Gaya "simulasi" (contoh: `stories/paylater.js`)

Satu dunia tampak atas yang terus berubah, jam simulasi, dan teks kata kunci yang muncul pada kata yang diucapkan.

| Fitur | Contoh |
|---|---|
| Narasi kata kunci | `STORY.captionStyle = 'keyword'` → kalimat tidak ditampilkan; hanya kata kunci dari `cues` |
| Cue pada kata | `{ caption: '...', vo: 'p-05', cues: [{ at: 'dimas', kw: '*DIMAS*' }, { at: 'raka', camera: {...} }] }` — `at` = kata dalam teks ucapan (atau angka 0–1), sisanya = langkah apa pun |
| Kata kunci | `kw: 'GAJI *5 JUTA*'` (`*...*` = sorotan kuning) |
| Jam simulasi | `{ clock: 'BULAN', from: 2, to: 6, dur: 1500 }` atau `{ clock: 'TAHUN 5' }`; awal adegan: `clock: 'BULAN 1'` |
| Label di atas kepala | aktor `tag: 'UTANG Rp0'`, lalu `{ tag: 'dimas', text: 'UTANG Rp4,8 JT', color: '#b13e53' }` |
| Stiker reaksi | `{ sticker: 'cool', at: [0.3, 0.3] }` — `smirk, cool, sus, dizzy, sweat, party, shock, money` (di dalam cue pakai `at_` untuk posisi) |
| Muncul "pop" | prop `hidden: true`, lalu `{ pop: 'id' }` |
| Stempel | `{ stamp: 'DITOLAK' }`, `{ stamp: 'DISETUJUI', color: '#38b764' }` |
| Struk tagihan | `{ receipt: 'STRUK TAGIHAN', lines: [['HP', 'Rp4.000.000'], ...], total: ['TOTAL', 'Rp7.600.000'], note: '...' }` |
| Hitam-putih | `{ mono: true }` / `{ mono: false }` |
| Asap prop on/off | `{ smoke: 'motorD' }` / `{ smoke: 'motorD', on: false }` |
