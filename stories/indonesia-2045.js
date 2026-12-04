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
      { id: 'Bair', sprite: 'air_banjir', x: R(96), y: 150, depth: 40 },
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

const STORY = {
  title: 'Andaikan Kamu Bangun di Indonesia 2045: Emas atau Cemas?',
  hd: true,                       // sprite versi detail (src/sprites-hd*.js)
  vSwap: true,                    // 9:16: tidak ditumpuk atas–bawah; satu sisi layar penuh, bergantian (sapuan)
  bigTags: true,                  // label sisi besar di tengah atas: 2045 EMAS / 2045 CEMAS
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
            C('e-04', [{ at: 'air', move: 'Bair', toY: 137, dur: 2600, ease: 'Sine.easeOut' }, { at: 'jalan', kw: 'AIR LAUT *MASUK JALAN*' },
              { at: 'jalan', emote: 'q2B', icon: 'exclaim', dur: 900 }])] },
          C('e-05', [{ at: 'antre', kw: 'ANTRE *KERJA*' }, { at: 'antre', glow: 'naylaB', times: 2 },
            { at: 'basah', emote: 'naylaB', icon: 'sweat', dur: 1400 }, { at: 'basah', emote: 'q1B', icon: 'sweat', dur: 1200 }]),
          { together: [{ focus: 'both' }, C('e-06', [{ at: 'Namanya', tag: 'naylaA', text: 'NAYLA', color: EMAS }, { at: 'Namanya', glow: 'naylaA', times: 2 },
            { at: 'Dua-duanya', tag: 'naylaB', text: 'NAYLA', color: CEMAS }, { at: 'Dua-duanya', glow: 'naylaB', times: 2 }, { at: 'Dua-duanya', kw: 'DUA-DUANYA *NAYLA*' }])] },
          C('e-07', [...at('Emas', lab('A', 'INDONESIA EMAS', 100, 34, EMAS, 13)), { at: 'Emas', kw: 'INDONESIA *EMAS*' }, { at: 'Emas', emote: 'naylaA', icon: 'heart', dur: 900 }]),
          C('e-08', [...at('Cemas', lab('B', 'INDONESIA CEMAS', 100, 34, CEMAS, 13)), { at: 'Cemas', kw: 'INDONESIA *CEMAS*' }, { at: 'Cemas', emote: 'naylaB', icon: 'question', dur: 900 }]),
          C('e-09', [{ at: 'nasib', kw: 'BUKAN *NASIB*' }, { at: 'dimulai', clearLabels: true }, { at: 'hari ini', kw: 'DIMULAI *HARI INI*' }]),
          // judul overlay cepat, tanpa layar hitam
          { together: [{ bigHook: 'ANDAIKAN 2045', chips: [['EMAS', EMAS], ['atau'], ['CEMAS?', CEMAS]], dur: 1300 }, C('e-10')] },
        ]),
      ],
    },
  ],
};
