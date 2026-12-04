// ============================================================
//  "ANDAIKAN KAMU BANGUN DI INDONESIA 2045: EMAS ATAU CEMAS?" — seri Andaikan
//  Naskah: stories/indonesia-2045.naskah.md (draf 4 dari pemilik).
//  Layar terbelah: kiri/atas 2045 EMAS, kanan/bawah 2045 CEMAS (9:16 otomatis atas–bawah).
//  Tokoh tetap Andi; keluarga Kampung Muara (fiktif): Nayla, Pak Darman, Bu Yanti, Raya.
//  Bab 1, 2, 12, 14: khusus video panjang (short: false). Angka 2045 = ilustrasi.
// ============================================================
// id → [teks layar, teks ucapan VO]
const SP = {
  // bab 1 — dua masa depan (khusus long)
  "e-01": ["Andaikan kamu bangun di Indonesia tahun 2045.", "Andaikan kamu bangun di Indonesia tahun dua ribu empat puluh lima."],
  "e-02": ["Di satu sisi, gedung tinggi dan kereta cepat.", "Di satu sisi, gedung tinggi dan kereta cepat."],
  "e-03": ["Seorang dokter muda menyapa pasien pertamanya.", "Seorang dokter muda menyapa pasien pertamanya."],
  "e-04": ["Di sisi lain, air laut masuk ke jalan.", "Di sisi lain, air laut masuk ke jalan."],
  "e-05": ["Perempuan yang sama antre lowongan kerja, basah kuyup.", "Perempuan yang sama antre lowongan kerja, basah kuyup."],
  "e-06": ["Namanya Nayla. Dua-duanya Nayla.", "Namanya Nayla. Dua-duanya Nayla."],
  "e-07": ["Yang satu hidup di Indonesia Emas.", "Yang satu hidup di Indonesia Emas."],
  "e-08": ["Yang satu lagi di Indonesia Cemas.", "Yang satu lagi di Indonesia Cemas."],
  "e-09": ["Bedanya bukan nasib. Bedanya dimulai hari ini.", "Bedanya bukan nasib. Bedanya dimulai hari ini."],
  "e-10": ["Andaikan… ayo kita lihat!", "Andaikan... ayo kita lihat!"],
  // bab 2 — Kampung Muara 2026 (khusus long)
  "e-11": ["Untuk melihatnya, kita mundur dulu ke tahun 2026.", "Untuk melihatnya, kita mundur dulu ke tahun dua ribu dua puluh enam."],
  "e-12": ["Ini Kampung Muara. Rumah rapat, gang sempit, laut di depan.", "Ini Kampung Muara. Rumah rapat, gang sempit, laut di depan."],
  "e-13": ["Nayla, delapan tahun, sedang menggambar stetoskop.", "Nayla, delapan tahun, sedang menggambar stetoskop."],
  "e-14": ["\"Nanti aku jadi dokter,\" katanya.", "Nanti aku jadi dokter, katanya."],
  "e-15": ["Ayahnya, Pak Darman, buruh angkut di pelabuhan.", "Ayahnya, Pak Darman, buruh angkut di pelabuhan."],
  "e-16": ["Ibunya, Bu Yanti, buka warung nasi di depan rumah.", "Ibunya, Bu Yanti, buka warung nasi di depan rumah."],
  "e-17": ["Gaji Pak Darman habis sebelum akhir bulan.", "Gaji Pak Darman habis sebelum akhir bulan."],
  "e-18": ["Uang warung dipakai untuk menutup kontrakan.", "Uang warung dipakai untuk menutup kontrakan."],
  "e-19": ["Tiap bulan, air laut pasang masuk ke teras.", "Tiap bulan, air laut pasang masuk ke teras."],
  "e-20": ["Kasur diangkat ke atas meja.", "Kasur diangkat ke atas meja."],
  "e-21": ["Buku Nayla dijemur di atap.", "Buku Nayla dijemur di atap."],
  "e-22": ["Tapi Nayla tetap belajar di bawah lampu redup.", "Tapi Nayla tetap belajar di bawah lampu redup."],
  "e-23": ["Dari ujung gang, Andi—penjelajah waktu kita—memperhatikan mereka.", "Dari ujung gang, Andi, penjelajah waktu kita, memperhatikan mereka."],
  "e-24": ["\"Nayla nanti jadi apa, ya, sembilan belas tahun lagi?\"", "Nayla nanti jadi apa, ya, sembilan belas tahun lagi?"],
};
const C = (id, cues = [], extra = {}) => ({ caption: SP[id][0], vo: id, speak: SP[id][1], cues, ...extra });

const VERT = typeof location !== 'undefined' && location.hash.split('--')[1] === 'v';
const R = x => x + 192;
const EMAS = '#2a8a8f', CEMAS = '#b13e53', NAVY = '#29366f', MENDUNG = '#2a3550';
const TAGS = { tags: ['2045 EMAS', '2045 CEMAS'], tagColors: [EMAS, CEMAS] };
const lab = (side, text, x, y, bg = NAVY, size = 12) => [...side].map(k => ({ label: text, x: x + (k === 'B' ? 192 : 0), y, bg, size, dur: 0 }));
const at = (w, arr) => arr.map(st => ({ at: w, ...st }));

// ---------- PETA KAMPUNG MUARA 2045 (tampak atas): EMAS vs CEMAS ----------
// EMAS: tanggul laut, rusun, puskesmas, stasiun + kereta. CEMAS: laut naik ke daratan, rumah lama kebanjiran.
// Jalan dipotong di rel kereta (y 56–64): warga tidak pernah berjalan di atas rel / menembus kereta.
// Perlintasan digambar sebagai tanah (dirt) di bawah rel, jadi jalan tetap tampak menyambung.
const MUARA_EMAS = {
  roads: [[0, 44, 192, 44], [96, 22, 96, 53], [96, 72, 96, 78], [40, 44, 40, 52], [150, 44, 150, 52]],
  dirt: [[94, 53, 5, 19, '#d6c79a'], [0, 60, 192, 4, '#6d7686'], [0, 78, 192, 5, '#e4d3a8'], [0, 83, 192, 25, '#2f6fbf']],
};
const MUARA_CEMAS = {
  roads: [[0, 44, 192, 44], [96, 22, 96, 53], [40, 44, 40, 52], [150, 44, 150, 52]],
  dirt: [[94, 53, 5, 11, '#d6c79a'], [0, 60, 192, 4, '#7a6a5a'], [0, 64, 192, 44, '#4a7fb0']],
};
const pohon = pts => pts.map(([x, y]) => ({ sprite: 'pohon_top', x, y }));
const petaEmas = (dx = 0, s = 'A') => [
  ...[32, 96, 160].map(x => ({ sprite: 'tanggul_top', x: x + dx, y: 84, depth: 3 })),
  ...[[22, 40], [58, 40], [176, 40]].map(([x, y], i) => ({ id: `${s}rusun${i}`, sprite: 'rusun_top', x: x + dx, y })),
  { id: s + 'puskesmas', sprite: 'puskesmas_top', x: 128 + dx, y: 40 },
  { id: s + 'stasiun', sprite: 'stasiun_top', x: 172 + dx, y: 60 },
  { id: s + 'kereta', sprite: 'kereta_top', x: -30 + dx, y: 64, depth: 6 },
  ...[[18, 76], [60, 76], [118, 76]].map(([x, y], i) => ({ sprite: `rumah_top_${i % 4}`, x: x + dx, y })),
  ...pohon([[80, 30], [112, 30], [148, 30], [8, 56], [184, 76], [138, 76], [80, 74]]).map(p => ({ ...p, x: p.x + dx })),
];
const petaCemas = (dx = 192, s = 'B') => [
  ...[[20, 40], [44, 40], [68, 40], [170, 40], [150, 30]].map(([x, y], i) => ({ sprite: `rumah_top_${(i + 1) % 4}`, x: x + dx, y })),
  { id: s + 'puskesmas', sprite: 'puskesmas_top', x: 128 + dx, y: 40 },
  ...[[16, 80], [56, 86], [108, 78], [150, 88], [182, 76]].map(([x, y], i) => ({ id: `${s}banjir${i}`, sprite: 'rumah_banjir_top', x: x + dx, y })),
  ...pohon([[84, 30], [112, 28], [8, 56]]).map(p => ({ ...p, x: p.x + dx })),
];
const WARGA = ['warga', 'warga2', 'girl', 'boy', 'kid', 'pelamar_a'];
const camPeta = { x: 96, y: 54, zoom: 1.15 };

// ---------- ADEGAN DEKAT 2045: EMAS (puskesmas) vs CEMAS (antre lowongan, banjir) ----------
function dekat2045(steps, { c = { x: 100, y: 76, zoom: VERT ? 1.2 : 1.45 }, clock = 'TAHUN 2045' } = {}) {
  return { transition: 'clouds', sky: 'day', split: true, focus: 'both', ...TAGS, clock, note: 'Simulasi · 2045 ilustrasi',
    camera: { ...c, x: VERT ? 104 : c.x }, cameraB: { ...c, x: R(VERT ? 72 : c.x) },   // 9:16: kamera ke tokoh utama tiap sisi
    props: [
      // EMAS
      { sprite: 'rusun', x: 24, y: 100, depth: 2 }, { sprite: 'puskesmas', x: 100, y: 100, depth: 3 },
      { sprite: 'tree', x: 168 }, { sprite: 'bush', x: 150, depth: 4 }, { sprite: 'flower', x: 58, depth: 4 }, { sprite: 'flower2', x: 142, depth: 4 },
      // CEMAS
      { sprite: 'building4', x: R(26), y: 100, scale: 1.4, depth: 2 }, { sprite: 'kantor_lowongan', x: R(108), y: 100, depth: 3 },
      { sprite: 'building3', x: R(172), y: 100, scale: 1.3, depth: 2 },
      { id: 'Bair', sprite: 'air_rob', x: R(96), y: 205, depth: 40 },
    ],
    actors: [
      { id: 'naylaA', sprite: 'nayla_dr', x: 114, y: 101, face: 'left', tag: 'DOKTER MUDA', tagColor: EMAS },
      { id: 'pasienA', sprite: 'grandpa', x: 90, y: 101 },
      { id: 'q1B', sprite: 'pelamar_b', x: R(44), y: 101 }, { id: 'q2B', sprite: 'pelamar_a', x: R(58), y: 101 },
      { id: 'naylaB', sprite: 'nayla_kerja', x: R(74), y: 101, tag: 'PELAMAR', tagColor: CEMAS },
      { id: 'q3B', sprite: 'warga', x: R(88), y: 101 },
    ],
    steps };
}

// ---------- PETA KAMPUNG MUARA 2026 (tempat pusat; sebelum dua masa depan) ----------
// Rumah rapat dua baris, gang sempit di antaranya (y 61), gang utama x 96 ke pantai, laut di bawah,
// pelabuhan kecil di kanan bawah (dermaga + gudang + kapal). Air rob menggenang di dekat pantai.
const MUARA_2026 = {
  roads: [[0, 44, 192, 44], [96, 22, 96, 80]],
  paths: [[0, 62, 192, 62], [40, 44, 40, 78], [150, 44, 150, 62]],
  dirt: [[39, 45, 2, 33, '#c9b98a'], [149, 45, 2, 17, '#c9b98a'], [0, 61, 192, 2, '#c9b98a'],
    [0, 79, 192, 5, '#e4d3a8'], [0, 84, 192, 24, '#2f6fbf'], [0, 84, 192, 1, '#9fd4ff'],
    [48, 77, 26, 3, '#4a7fb0'], [104, 78, 30, 2, '#4a7fb0'], [8, 78, 18, 2, '#4a7fb0'],
    [160, 79, 6, 19, '#8a7a5a'], [160, 79, 6, 1, '#b8a888']],
};
const SKIP_GANG = x => [40, 96, 150].some(g => Math.abs(x - g) < 8);
const peta2026 = () => [
  // baris atas (di atas jalan raya)
  ...[10, 23, 52, 65, 78, 160, 173, 186].map((x, i) => ({ sprite: `rumah_top_${i % 4}`, x, y: 28 })),
  ...[10, 23, 52, 65, 78, 108, 160, 173, 186].map((x, i) => ({ sprite: `rumah_top_${(i + 2) % 4}`, x, y: 41 })),
  { id: 'puskesmas', sprite: 'puskesmas_top', x: 128, y: 40 },
  // dua baris rapat di bawah jalan raya
  ...[8, 21, 33, 47, 59, 72, 84, 108, 121, 134, 163, 176, 188].filter(x => !SKIP_GANG(x)).map((x, i) => ({ id: 'ra' + i, sprite: `rumah_top_${(i + 1) % 4}`, x, y: 58 })),
  ...[8, 21, 33, 47, 59, 72, 84, 121, 134].filter(x => !SKIP_GANG(x)).map((x, i) => ({ id: 'rb' + i, sprite: `rumah_top_${(i + 3) % 4}`, x, y: 76 })),
  { id: 'rumahNayla', sprite: 'rumah_top_0', x: 108, y: 76 },
  { id: 'warungTop', sprite: 'warung_top', x: 108, y: 81, scale: 0.5, depth: 5 },
  // pelabuhan
  { id: 'gudang', sprite: 'gudang_top', x: 176, y: 78, scale: 0.75 },
  { id: 'kapal', sprite: 'kapal_top', x: 178, y: 99 },
  { sprite: 'perahu_top', x: 40, y: 96 }, { sprite: 'perahu_top', x: 118, y: 102 },
  ...pohon([[118, 22], [140, 20], [4, 50], [188, 66]]),
];

// ---------- ADEGAN DEKAT 2026: rumah Nayla (teras + kamar terbuka), warung Bu Yanti, ujung gang ke pelabuhan ----------
// Lantai rumah: y 97 (tokoh di dalam rumah berdiri di y 98). Air rob: Rair naik (toY 156 = permukaan setinggi lantai teras).
const RUMAH_X = 104;                             // tengah rumah_muara (lebar 100: 54–154; teras 54–92, kamar 94–152)
const rumahNayla = (steps) => ({
  transition: 'clouds', sky: 'beach', clock: 'TAHUN 2026', note: 'Simulasi · ilustrasi',
  camera: { x: 96, y: 80, zoom: VERT ? 1.25 : 1.5 },
  props: [
    { sprite: 'kapal_jauh', x: 172, y: 86, depth: 1 },
    { sprite: 'house', x: 6, y: 101, scale: 1.4, depth: 1 },
    { id: 'rumah', sprite: 'rumah_muara', x: RUMAH_X, y: 101, depth: 2 },
    { id: 'warung', sprite: 'warung', x: 30, y: 102, depth: 8 },
    { id: 'nasi0', sprite: 'nasi_bungkus', x: 24, y: 86, depth: 9, hidden: true }, { id: 'nasi1', sprite: 'nasi_bungkus', x: 33, y: 86, depth: 9, hidden: true },
    { id: 'kalender', sprite: 'kalender', x: 112, y: 80, scale: 0.45, depth: 3 },
    { id: 'kasur', sprite: 'kasur', x: 112, y: 98.5, depth: 6 },
    { id: 'meja', sprite: 'meja_kayu', x: 138, y: 98.5, depth: 5 },
    { id: 'mejaLipat', sprite: 'meja_lipat', x: 74, y: 98.5, depth: 12 },
    { id: 'gambar', sprite: 'gambar_stetoskop', x: 83, y: 90, scale: 0.55, depth: 50, hidden: true },
    { id: 'bukuMeja', sprite: 'buku', x: 74, y: 92, scale: 0.7, depth: 13, hidden: true },
    { id: 'bohlam', sprite: 'bohlam', x: 74, y: 77, depth: 46 },
    { id: 'cahaya', sprite: 'cahaya_lampu', x: 74, y: 104, scale: 0.55, depth: 45, hidden: true },
    ...[0, 1, 2].map(i => ({ id: 'bukuAtap' + i, sprite: 'buku_basah', x: 68 + i * 14, y: 63.5, scale: 0.6, depth: 3, hidden: true })),
    ...[0, 1, 2].map(i => ({ id: 'karung' + i, sprite: 'karung_beras', x: [177, 184, 170][i], y: 102, scale: 0.8, depth: 6, hidden: i === 2 })),
    { id: 'Rair', sprite: 'air_rob', x: 96, y: 205, depth: 35 },
  ],
  actors: [
    { id: 'nayla', sprite: 'nayla_kecil', x: 72, y: 98, scale: 0.8 },
    { id: 'yanti', sprite: 'yanti', x: 51, y: 101, face: 'left' },
    { id: 'darman', sprite: 'darman_pikul', x: 215, y: 101, face: 'left' },
    { id: 'andi', sprite: 'andi', x: 161, y: 101, face: 'left', hidden: true },
  ],
  steps,
});

const STORY = {
  title: 'Andaikan Kamu Bangun di Indonesia 2045: Emas atau Cemas?',
  hd: true,                       // sprite versi detail (src/sprites-hd*.js)
  vSwap: true,                    // 9:16: tidak ditumpuk atas–bawah; satu sisi layar penuh, bergantian (sapuan)
  bigTags: true,                  // label sisi besar di tengah atas: 2045 EMAS / 2045 CEMAS
  vLow: true,                     // 9:16: kamera boleh turun di bawah tanah -> tokoh tidak tertutup teks bawah
  audioDir: 'audio/indonesia-2045',
  sfx: true,
  captionStyle: 'keyword',
  chapters: [
    // ================= BAB 1 — DUA MASA DEPAN (khusus long) =================
    {
      id: 'bab-1', title: 'Dua masa depan', short: false,
      scenes: [
        // peta Kampung Muara 2045, langsung terbelah: EMAS vs CEMAS
        {
          sky: 'map', map: MUARA_EMAS, mapB: MUARA_CEMAS, split: true, focus: 'both', ...TAGS, clock: 'TAHUN 2045',
          camera: camPeta, cameraB: { ...camPeta, x: R(camPeta.x) },
          props: [...petaEmas(), ...petaCemas()], actors: [],
          walkers: { n: [16, 9], sprites: WARGA, scale: 0.5 },
          steps: [
            // hook besar di detik pertama
            { together: [{ bigHook: 'ANDAIKAN 2045', chips: [['EMAS', EMAS], ['atau'], ['CEMAS?', CEMAS]], dur: 2600 },
              C('e-01', [{ at: 0, move: 'Akereta', to: 60, dur: 2600 }])] },
            { together: [{ focus: 'left' }, { camera: { x: 92, y: 46, zoom: VERT ? 1.6 : 1.9 }, dur: 1400, ease: 'Sine.easeInOut' },
              C('e-02', [{ at: 'gedung', glow: 'Arusun1', times: 2 }, { at: 'gedung', kw: 'GEDUNG *TINGGI*' },
                { at: 'kereta', move: 'Akereta', to: 230, dur: 2400 }, { at: 'kereta', kw: 'KERETA *CEPAT*' }])] },
          ],
        },
        // adegan dekat: dokter muda (EMAS) vs antre kerja di jalan banjir (CEMAS)
        dekat2045([
          { together: [{ focus: 'left' }, C('e-03', [{ at: 'dokter', kw: 'DOKTER *MUDA*' }, { at: 'dokter', glow: 'naylaA', times: 2 },
            { at: 'menyapa', emote: 'pasienA', icon: 'heart', dur: 1100 }, { at: 'pertamanya', emote: 'naylaA', icon: 'note', dur: 900 }])] },
          { together: [{ focus: 'right' }, { rain: true, side: 'right' }, { tint: 0.32, color: MENDUNG, side: 'right', dur: 900 },
            C('e-04', [{ at: 'air', move: 'Bair', toY: 161, dur: 2600, ease: 'Sine.easeOut' }, { at: 'jalan', kw: 'AIR LAUT *MASUK JALAN*' },
              { at: 'jalan', emote: 'q2B', icon: 'exclaim', dur: 900 }])] },
          C('e-05', [{ at: 'antre', kw: 'ANTRE *KERJA*' }, { at: 'antre', glow: 'naylaB', times: 2 },
            { at: 'basah', emote: 'naylaB', icon: 'sweat', dur: 1400 }, { at: 'basah', emote: 'q1B', icon: 'sweat', dur: 1200 }]),
          { together: [{ focus: 'both' }, C('e-06', [{ at: 'Namanya', tag: 'naylaA', text: 'NAYLA', color: EMAS }, { at: 'Namanya', glow: 'naylaA', times: 2 },
            { at: 'Dua-duanya', tag: 'naylaB', text: 'NAYLA', color: CEMAS }, { at: 'Dua-duanya', glow: 'naylaB', times: 2 }, { at: 'Dua-duanya', kw: 'DUA-DUANYA *NAYLA*' }])] },
          C('e-07', [...at('Emas', lab('A', 'INDONESIA EMAS', 100, VERT ? 52 : 34, EMAS, 13)), { at: 'Emas', kw: 'INDONESIA *EMAS*' }, { at: 'Emas', emote: 'naylaA', icon: 'heart', dur: 900 }]),
          C('e-08', [...at('Cemas', lab('B', 'INDONESIA CEMAS', 100, VERT ? 52 : 34, CEMAS, 13)), { at: 'Cemas', kw: 'INDONESIA *CEMAS*' }, { at: 'Cemas', emote: 'naylaB', icon: 'question', dur: 900 }]),
          C('e-09', [{ at: 'nasib', kw: 'BUKAN *NASIB*' }, { at: 'dimulai', clearLabels: true }, { at: 'hari ini', kw: 'DIMULAI *HARI INI*' }]),
          // judul overlay cepat, tanpa layar hitam
          { together: [{ bigHook: 'ANDAIKAN 2045', chips: [['EMAS', EMAS], ['atau'], ['CEMAS?', CEMAS]], dur: 1300 }, C('e-10')] },
        ]),
      ],
    },
    // ================= BAB 2 — KAMPUNG MUARA 2026 (khusus long) =================
    {
      id: 'bab-2', title: 'Kampung Muara, 2026', short: false,
      scenes: [
        // peta kampung hari ini: jam mundur 2045 -> 2026
        {
          transition: 'clouds', sky: 'map', map: MUARA_2026, noClouds: true, clock: 'TAHUN 2045', note: 'Simulasi · ilustrasi',
          camera: { x: 96, y: 56, zoom: VERT ? 1.15 : 1.1 },
          props: peta2026(), actors: [],
          walkers: { n: 14, sprites: ['warga', 'warga2', 'girl', 'boy', 'kid', 'grandpa'], scale: 0.5,
            jobs: [[{ n: 3, from: [163, 96], to: [163, 80], carry: 'karung_beras', carryScale: 0.6 }]] },
          steps: [
            { together: [{ clock: 'TAHUN', from: 2045, to: 2026, dur: 2600 }, { mono: true, dur: 0 },
              C('e-11', [{ at: 'mundur', kw: 'MUNDUR KE *2026*' }, { at: 'dua ribu', camera: { x: 96, y: 60, zoom: VERT ? 1.3 : 1.35 }, dur: 1800, ease: 'Sine.easeInOut' }])] },
            { together: [{ restoreColor: true, dur: 0 },
              C('e-12', [{ at: 0, kw: 'KAMPUNG *MUARA*' },
                { at: 'rapat', camera: { x: 66, y: 64, zoom: VERT ? 1.9 : 2.3 }, dur: 900 }, ...['ra2', 'ra3', 'rb2', 'rb3'].map(id => ({ at: 'rapat', glow: id, times: 1 })),
                { at: 'gang', camera: { x: 96, y: 66, zoom: VERT ? 2.2 : 2.6 }, dur: 800 }, { at: 'gang', label: 'GANG SEMPIT', x: 96, y: 52, bg: '#8b5a2b', size: 10, dur: 0 },
                { at: 'laut', camera: { x: 108, y: 80, zoom: VERT ? 2 : 2.4 }, dur: 900 }, { at: 'depan', glow: 'rumahNayla', times: 2 }, { at: 'depan', sfx: 'ombak', vol: 0.4 }])] },
          ],
        },
        rumahNayla([
          // Nayla menggambar stetoskop di teras
          { together: [{ camera: { x: 78, y: 86, zoom: VERT ? 1.9 : 2.6 }, dur: 0 },
            C('e-13', [{ at: 0, tag: 'nayla', text: 'NAYLA · 8 TAHUN', color: '#b13e53' }, { at: 0, kw: 'NAYLA · *8 TAHUN*' },
              { at: 'menggambar', pop: 'gambar' }, { at: 'stetoskop', glow: 'gambar', times: 2 }])] },
          C('e-14', [{ at: 0, dialog: 'nayla', text: 'Nanti aku jadi dokter!', dur: 300 }, { at: 'dokter', kw: 'CITA-CITA: *DOKTER*' },
            { at: 'katanya', emote: 'nayla', icon: 'heart', dur: 1000 }]),
          // Pak Darman: buruh angkut di pelabuhan
          { together: [{ clearLabels: true }, { hide: 'gambar', dur: 200 }, { camera: { x: VERT ? 168 : 156, y: 84, zoom: VERT ? 1.7 : 2 }, dur: 900, ease: 'Sine.easeInOut' },
            C('e-15', [{ at: 0, untag: 'nayla' }, { at: 0, move: 'darman', to: 163, dur: 1700 }, { at: 'Darman', tag: 'darman', text: 'PAK DARMAN', color: '#3b5dc9' },
              { at: 'buruh', kw: 'BURUH *ANGKUT*' }, { at: 'buruh', swap: 'darman', to: 'darman' }, { at: 'buruh', pop: 'karung2' },
              { at: 'pelabuhan', label: 'PELABUHAN', x: 172, y: 60, bg: NAVY, size: 12, dur: 0 }])] },
          // Bu Yanti: warung nasi di depan rumah
          { together: [{ clearLabels: true }, { camera: { x: VERT ? 34 : 44, y: 84, zoom: VERT ? 1.8 : 2.2 }, dur: 900, ease: 'Sine.easeInOut' },
            C('e-16', [{ at: 0, untag: 'darman' }, { at: 'Yanti', tag: 'yanti', text: 'BU YANTI', color: '#7a2a3a' }, { at: 'warung', glow: 'warung', times: 2 },
              { at: 'warung', kw: 'WARUNG *NASI*' }, { at: 'nasi', pop: 'nasi0' }, { at: 'depan', pop: 'nasi1' }])] },
          // uang selalu kurang
          { together: [{ camera: { x: 104, y: 80, zoom: VERT ? 1.25 : 1.45 }, dur: 900, ease: 'Sine.easeInOut' },
            C('e-17', [{ at: 0, untag: 'yanti' }, { at: 0, move: 'darman', to: 128, dur: 1800 }, { at: 'habis', kw: 'GAJI *HABIS*' }, { at: 'habis', emote: 'darman', icon: 'sweat', dur: 1200 },
              { at: 'akhir', glow: 'kalender', times: 3 }])] },
          { together: [{ receipt: 'SEBULAN · KELUARGA PAK DARMAN', stagger: 220,
              lines: [['Upah angkut', 'Rp3.000.000'], ['Makan & listrik', '-Rp2.600.000'], ['Sekolah & ongkos', '-Rp400.000'],
                ['Untung warung', 'Rp1.200.000'], ['Kontrakan', '-Rp1.200.000']],
              total: ['SISA', 'Rp0'], note: 'ilustrasi · bukan data', dur: 400 },
            C('e-18', [{ at: 'kontrakan', kw: 'UANG WARUNG → *KONTRAKAN*' }])] },
          // rob tiap bulan: air laut masuk teras
          { together: [{ clearLabels: true }, { camera: { x: 100, y: 84, zoom: VERT ? 1.3 : 1.6 }, dur: 700 },
            C('e-19', [{ at: 0, sfx: 'ombak', vol: 0.6 }, { at: 'air', move: 'Rair', toY: 156, dur: 2200, ease: 'Sine.easeOut' },
              { at: 'pasang', kw: 'ROB *TIAP BULAN*' }, { at: 'teras', emote: 'nayla', icon: 'exclaim', dur: 900 }, { at: 'teras', emote: 'yanti', icon: 'sweat', dur: 900 }])] },
          C('e-20', [{ at: 0, emote: 'darman', icon: 'exclaim', dur: 700 }, { at: 'diangkat', move: 'kasur', toY: 80, dur: 500, ease: 'Quad.easeOut' },
            { at: 'atas', move: 'kasur', to: 138, dur: 600 }, { at: 'meja', move: 'kasur', toY: 87.5, dur: 300, ease: 'Quad.easeIn' }, { at: 'meja', kw: 'KASUR *DI ATAS MEJA*' }]),
          // buku dijemur di atap
          { together: [{ camera: { x: 88, y: 70, zoom: VERT ? 1.7 : 2.3 }, dur: 800, ease: 'Sine.easeInOut' },
            C('e-21', [{ at: 'Buku', pop: 'bukuAtap0' }, { at: 'dijemur', pop: 'bukuAtap1' }, { at: 'atap', pop: 'bukuAtap2' }, { at: 'dijemur', kw: 'BUKU *DIJEMUR*' }])] },
          // malam: belajar di bawah lampu redup
          { together: [{ tint: 0.62, color: '#0b0f2a', dur: 1200 }, { move: 'Rair', toY: 205, dur: 1600 }, { camera: { x: 76, y: 84, zoom: VERT ? 1.9 : 2.5 }, dur: 1000 },
            C('e-22', [{ at: 0, clock: 'MALAM' }, { at: 'belajar', show: 'cahaya', dur: 600 }, { at: 'belajar', pop: 'bukuMeja' },
              { at: 'lampu', glow: 'bohlam', times: 3 }, { at: 'redup', kw: 'BELAJAR DI *LAMPU REDUP*' }])] },
          // Andi memperhatikan dari ujung gang
          { together: [{ camera: { x: VERT ? 150 : 128, y: 84, zoom: VERT ? 1.5 : 1.9 }, dur: 900, ease: 'Sine.easeInOut' },
            C('e-23', [{ at: 'ujung', show: 'andi', dur: 500 }, { at: 'Andi', tag: 'andi', text: 'ANDI', color: '#7a3b8f' }, { at: 'Andi', glow: 'andi', times: 2 },
              { at: 'penjelajah', kw: 'ANDI · *PENJELAJAH WAKTU*' }, { at: 'memperhatikan', emote: 'andi', icon: 'question', dur: 1000 }])] },
          C('e-24', [{ at: 0, dialog: 'andi', text: 'Nayla nanti jadi apa, ya, 19 tahun lagi?', dur: 300 }, { at: 'sembilan', kw: '*19 TAHUN* LAGI?' }]),
        ]),
      ],
    },
  ],
};
