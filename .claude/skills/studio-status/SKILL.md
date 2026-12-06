---
name: studio-status
description: Cara memperbarui status kerja agen dan tahap video di Pixel Office (tools/studio.js + sinkron ke database halaman). Pakai setiap kali agen studio mulai, ada kemajuan, selesai, menunggu, atau terhambat, dan saat Sutradara memindahkan tahap video.
---

# Status studio di Pixel Office

Pixel Office (https://claude.ai/artifact/XTsaidoJGVg3zpDDS4AUph) menampilkan kerja tiap agen. Data utamanya ada di `studio/status.json`,
yang diubah lewat `tools/studio.js`. Halaman membaca salinan data di database artifact, jadi setelah mengubah status, sinkronkan.

## Id agen
`riset-naskah` (Rina) · `checker-reviewer` (Cakra) · `visual-animasi` (Vino) · `cover-copywriting` (Kara) · `sutradara` (hanya untuk `log`)

## Status agen
| Status | Kapan dipakai | Tampilan di kantor |
|---|---|---|
| `working` | mulai atau sedang mengerjakan tugas | mengetik, layar beraktivitas |
| `waiting` | menunggu keputusan pemilik atau hasil agen lain | tanda tanya, jam pasir, lampu pintu menyala |
| `done` | tugas selesai dan sudah dilaporkan | tangan terangkat, centang |
| `blocked` | terhambat (error, kredit habis, temuan WAJIB) | tanda seru merah |
| `idle` | tidak ada tugas | zzz |

## Tahap video
`ide → naskah → gerbang-a → ok-naskah → animasi → gerbang-b → ok-animasi → suara → render → gerbang-c → cover → gerbang-d → siap-unggah → terbit`
(`ok-*` = menunggu persetujuan pemilik.)

## Perintah
```
node tools/studio.js agent <id> <status> "<tugas singkat>" [--video <nama>] [--progress 0..1]
node tools/studio.js video <nama> <tahap> "<catatan>" [--title "Judul video"]
node tools/studio.js log <id|sutradara> "<pesan>"
node tools/studio.js show     # ringkasan
node tools/studio.js json     # isi untuk disinkronkan
```

## Kapan memperbarui
- **Mulai tugas:** `agent <id> working "<tugas>" --video <nama>`.
- **Ada kemajuan berarti** (per bab, per batch suara, sebelum/sesudah render): ulangi dengan `--progress`.
- **Selesai:** `done "<hasil>"`. **Butuh keputusan pemilik:** `waiting "<apa yang ditunggu>"`. **Terhambat:** `blocked "<alasan>"`.
- **Tahap video:** agen yang memulai tahap boleh memindahkannya. Sutradara memindahkan tahap setelah gerbang LULUS atau pemilik setuju.
- Teks tugas singkat (±60 huruf) dan dalam bahasa Indonesia. Jangan menulis rahasia/kunci di status.

## Sinkron ke halaman (agar berubah langsung)
Bila tool database artifact tersedia:
1. `node tools/studio.js json` → salin keluarannya.
2. `db_get` artifact `f6b2ab70-1915-4445-b14a-1fca313abed2`, path `studio/status` → ambil `version`.
3. `db_write` op `set`, path `studio/status`, `data` = JSON tadi, `ifVersion` = version tadi (tanpa `ifVersion` bila dokumen belum ada).
4. Bila ditolak karena versi berubah, ulangi dari langkah 2.

Bila tool database tidak tersedia, cukup perbarui file. Sutradara akan menyinkronkan di serah-terima berikutnya.
`studio/status.json` ikut di-commit bersama hasil kerja.
