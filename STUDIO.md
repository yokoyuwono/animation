# Agentic Pixel Animation Studio

Studio pembuat video "Andaikan" dengan 4 agen. Sesi utama Claude berperan sebagai **Sutradara**: membagi tugas ke agen,
menjaga urutan gerbang, dan melapor singkat ke pemilik.

## Susunan file (agen ⇄ skill terpisah)
```
.claude/agents/<agen>.md          identitas + izin alat saja (jarang diubah)
.claude/skills/<agen>/SKILL.md    SOP lengkap agen itu (ubah di sini bila aturan berubah)
.claude/skills/studio-status/     aturan status Pixel Office (dipakai semua agen)
```
- Mengubah aturan satu agen = edit satu `SKILL.md` saja. Agen dan skill lain tidak tersentuh.
- Sutradara juga bisa memakai skill yang sama langsung (tool `Skill`) tanpa memanggil agen.
- Lampiran tambahan untuk satu skill (contoh, templat, daftar cek) disimpan di folder skill itu sendiri.

| Agen & skill | Nama | Tugas | Menulis |
|---|---|---|---|
| `riset-naskah` | Rina | ide, riset fakta, skema bab, naskah | `stories/<nama>.riset.md`, `.plan.md`, `.naskah.md` |
| `checker-reviewer` | Cakra | cek mutu di Gerbang A–D, LULUS/PERBAIKI | `stories/<nama>.review.md` |
| `visual-animasi` | Vino | animasi per bab, sprite, suara ElevenLabs, render MP4 | `stories/<nama>.js`, `src/`, `audio/<nama>/`, `renders/` |
| `cover-copywriting` | Kara | thumbnail, judul, deskripsi, caption, hashtag, paket ZIP | `tools/thumbnail-<nama>*.html`, `stories/<nama>.publish.md`, `renders/` |

## Alur & gerbang

```
Rina: ide                           → PEMILIK setuju ide
  → Vino: SEMUA aset art (lembar aset) → Cakra cek → PEMILIK setuju aset / revisi
  → Rina: riset → skema → naskah
  → Cakra: Gerbang A (naskah)        → PEMILIK setuju naskah
  → Vino: animasi per bab (tanpa suara, hanya pakai aset yang sudah disetujui)
  → Cakra: Gerbang B (animasi)       → PEMILIK review animasi
  → Vino: suara (model Gemini lewat fal.ai `tools/tts-fal.py gemini Charon`; ElevenLabs bila kredit ada) → render long + short
  → Cakra: Gerbang C (render)
  → Kara: thumbnail + teks unggahan + paket
  → Cakra: Gerbang D (cover & copy)  → PEMILIK pilih & unggah
```
- Hasil PERBAIKI dikembalikan ke agen pembuatnya, lalu dicek ulang di gerbang yang sama.
- **Tiap tahap selesai → minta persetujuan pemilik dulu** (revisi atau lanjut). Tidak lanjut ke tahap berikutnya tanpa jawaban pemilik.
- Kredit ElevenLabs (suara/gambar) hanya dipakai setelah pemilik setuju.
- Agen tidak bicara langsung dengan pemilik. Sutradara meringkas dalam gaya jawab singkat (lihat `CLAUDE.md`).

## Tahap video (dipakai papan status)
`ide → naskah → gerbang-a → ok-naskah → animasi → gerbang-b → ok-animasi → suara → render → gerbang-c → cover → gerbang-d → siap-unggah → terbit`

## Pixel Office: tampilan proses tiap agen

Halaman: **https://claude.ai/artifact/XTsaidoJGVg3zpDDS4AUph** (artifact "Pixel Office", slug `f6b2ab70-1915-4445-b14a-1fca313abed2`).
Kode halaman di `studio/pixel-office.html`; data di `studio/status.json`.

Halaman dirancang untuk HP dulu: bilah bawah berisi **Kantor · Produksi · Perintah · Aktivitas · Animasi** (di laptop jadi bilah atas).

- **Kantor** (`#studio`): kantor HD (`studio/kantor-hd.js`), kotak **Perlu keputusanmu**, dan kartu 4 agen.
  - Sentuh tokoh = lembar detail agen; pintu = keputusan; papan LED = daftar video per tahap; rak piala = siap unggah; jendela, lampu, kucing, robot = mainan.
  - Pose mengikuti status: bekerja, menunggu, selesai, terhambat, santai. Papan nama di pintu menyala bila ada yang menunggu pemilik.
- **Produksi** (`#produksi`): semua video dengan saringan tahap; sentuh video = catatan, bab yang bisa ditonton, perintah, dan langkah berikutnya.
- **Perintah**: lembar kirim perintah; aksi terisi otomatis sesuai tahap video, ada catatan cepat, draf tersimpan.
- **Aktivitas** (`#aktivitas`): antrian perintah + balasan Sutradara, dan catatan kerja.
- **Animasi** (`#animasi`): galeri & pemutar bab, dengan tombol "Minta revisi bab ini".

Memperbarui status (setiap agen wajib, dari Bash):
```
node tools/studio.js agent <agen> <idle|working|waiting|done|blocked> "<tugas>" [--video <nama>] [--progress 0.5]
node tools/studio.js video <nama> <tahap> "<catatan>" [--title "Judul"]
node tools/studio.js log <agen|sutradara> "<pesan>"
node tools/studio.js show        # ringkasan di terminal
```

Sinkron ke halaman (agar berubah langsung tanpa terbit ulang):
1. `node tools/studio.js json` → salin isinya.
2. `db_get` artifact `f6b2ab70-1915-4445-b14a-1fca313abed2`, path `studio/status` → ambil `version`.
3. `db_write` op `set`, path `studio/status`, `data` = JSON tadi, `ifVersion` = version tadi.

Keputusan pemilik muncul dari tahap `ok-naskah`/`ok-animasi`, dari agen yang menunggu, atau dari `node tools/studio.js pilih <nama> <file.json>` (mis. thumbnail & judul).
**Cari ide baru** (di Produksi) memakai Claude di halaman untuk menulis ide, judul & hook, atau caption, lalu hasilnya bisa dikirim sebagai perintah.
Isi galeri dibuat `node tools/galeri.js` (klip ringan di `studio/lib/`, tidak di-commit kecuali `library.json`), lalu file `lib/...`, `index.html` (dari `studio/pixel-office.html`), dan `kantor-hd.js` diunggah ke artifact Pixel Office.

Perintah membangunkan sesi Claude yang aktif lewat komentar. Bila tidak ada sesi aktif, perintah menunggu di antrian
sampai pemilik menulis "cek antrian". Cara memprosesnya ada di skill `studio-status`.

Sutradara menyinkronkan paling tidak di tiap serah-terima antar agen. Agen yang punya tool database boleh menyinkronkan sendiri saat kerja panjang.
Status juga ikut di-commit (`studio/status.json`) supaya tersimpan di repo.
