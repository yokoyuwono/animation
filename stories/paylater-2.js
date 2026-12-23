// ============================================================
//  PAYLATER VS MENABUNG (versi baru) — Gang Tanggal Tua
//  Naskah: stories/paylater-2.naskah.md (draf 2). Suara BELUM dibuat: tempo perkiraan Gemini Charon (59 ms/huruf).
//  Semua gerak dijangkar ke KATA (di('kunci', 0, ...)), bukan ke detik: begitu audio/paylater-2/<id>.mp3 + manifest.json ada,
//  adegan ikut panjang suara asli. Bila satu kata meleset, isi hasil ukurnya di WAKTU_KATA (ms dari awal rekaman).
// ============================================================
const SP = {
  'p1-1': 'Lima tahun kerja, Arif pulang membawa kunci rumah. Reza pulang membawa ha pe retak.',
  'p1-2': 'Itu pun cicilannya belum lunas.',
  'p1-3': 'Padahal gaji mereka sama persis. Andaikan waktu diputar balik, siapa yang mengambil uang Reza? Ayo kita lihat!',
};
const TAMPIL = { 'ha pe': 'HP' };   // subtitle memakai ejaan biasa
const WAKTU_KATA = {};
const VERT = typeof location !== 'undefined' && location.hash.split('--')[1] === 'v';
const TEAL = '#1f8a80', KORAL = '#e0405a', INK_ = '#1a1c2c';
const T = 1.5;   // 1 sel tokoh = 1 sel latar

// ---------- penyusun langkah ----------
const v = (h, tegak) => (VERT ? tegak : h);
const zV = z => 1 + (z - 1) / 0.55;
const cam = (h, tegak, dur = 700, ease = 'Sine.easeInOut') => { const [x, y, z] = VERT ? tegak : h; return { camera: { x, y, zoom: VERT ? zV(z) : z }, dur, ease }; };
const awalKam = k => cam(...k).camera;
const di = (kata, geser, ...aksi) => aksi.flat().map(a => { const { at, ...x } = a; return { at: kata, geser, ...x, ...(at ? { at_: at } : {}) }; });   // aksi pada kata (geser = ms sesudahnya; at aksi = posisi layar)
const L = (id, ...cues) => ({ caption: Object.entries(TAMPIL).reduce((t, [a, b]) => t.replaceAll(a, b), SP[id]), vo: id, speak: SP[id], cues: cues.flat() });
const potong = (kata, geser, st) => ({ ...st, potong: [kata, geser] });
const lanjut = (...cues) => ({ lanjut: true, cues: cues.flat() });
const kw = t => ({ kw: t });
const U = (id, text, x = {}) => ({ ucap: id, text, ...x });
const jadi = (id, ex) => ({ swap: id, to: ex, dur: 0 });
const napas = ms => ({ wait: ms });
const muncul = (id, kata, geser, besar = 0.2, dur = 240) => [...di(kata, geser, { gerak: id, sx: besar, sy: besar, dur: 0 }, { show: id, dur: 60 }), ...di(kata, geser + 10, { gerak: id, dur, ease: 'Back.easeOut' })];
const pergi = (id, kata, geser, dy, sudut = 0, dur = 260) => [...di(kata, geser, { gerak: id, dy, sudut, dur, ease: 'Quad.easeIn' }), ...di(kata, geser + dur - 120, { hide: id, dur: 130 })];
const loncat = (id, kata, geser, n, t, T0 = 300) => Array.from({ length: n }, (_, i) => [...di(kata, geser + i * T0, { gerak: id, dy: -t, sx: 0.97, sy: 1.04, sudut: i % 2 ? 2 : -2, dur: T0 * 0.45, ease: 'Quad.easeOut' }), ...di(kata, geser + (i + 0.47) * T0, { gerak: id, sx: 1.03, sy: 0.96, dur: T0 * 0.45, ease: 'Quad.easeIn' })]).flat();   // melompat sambil tetap memegang bendanya
const hantam = (id, kata, geser, sudut) => [...di(kata, geser, { gerak: id, sx: 2.3, sy: 2.3, sudut: sudut - 8, dur: 0 }, { show: id, dur: 50 }), ...di(kata, geser + 10, { gerak: id, sudut, dur: 120, ease: 'Quad.easeIn' }), ...di(kata, geser + 130, { sfx: 'stamp' }, { shake: 220, kuat: 0.012 })];

// ---------- tempat pusat: peta Gang Tanggal Tua ----------
const PETA = typeof PL_PETA !== 'undefined' ? PL_PETA : { map: {}, benda: [] };
const petaBenda = () => PETA.benda.map(([k, x, y]) => ({ sprite: `pl_${k}_top`, x, y }));
const peta = (steps, o = {}) => ({ transition: 'swipe', sky: 'map', map: PETA.map, noClouds: true, steps, ...o, props: [...petaBenda(), ...(o.props || [])] });
const tempat = (latar, steps, o = {}) => ({ transition: 'hard', sky: 'image', bgImage: `pl_latar_${latar}`, noClouds: true, steps, ...o, actors: (o.actors || []).filter(Boolean).map(a => ({ scale: T, y: 97, tenang: true, ...a })) });

// ---------- BAB 1 ----------
const HOOK = [[96, 78, 1.6], [96.5, 73, 0.93]];                         // kiri Arif + kunci, kanan Reza + HP retak
const AX = v(77, 80.5), RX = v(115, 113.5), FY = v(97, 105), B = v(1.9, 2.15);

const STORY = {
  title: 'Paylater vs Menabung',
  subtitle: '',
  hd: true, paylater2: true, kataCue: true, tempo: 59, waktuKata: WAKTU_KATA,
  vSwap: true, bigTags: true, vLow: true, vGeser: 0, vTeks: 0.835, ukJam: 20, awalanJam: '', ukSkor: 20, awanCepat: true, chapterCards: false, musikIkut: true,
  captionStyle: 'keyword', sfx: true, audioDir: 'audio/paylater-2', endPause: 350, sisi: [['NABUNG', TEAL], ['BAYAR NANTI', KORAL]],

  chapters: [
    // ======================= BAB 1 · HOOK (hanya versi long) =======================
    { id: 'bab-1', title: 'Hook', short: false, scenes: [
      tempat('rumah_baru', [
        // kunci rumah lawan HP retak: selesai bercerita sejak bingkai pertama
        L('p1-1',
          loncat('arif', '', 0, 3, 3.2, 330), di('', 0, cam([96, 78, 1.64], [96.5, 73.5, 0.98], 1500)),
          di('', 420, { gerak: 'reza', dx: -0.8, sudut: -3, dur: 260 }),                                       // melirik kunci tetangganya
          di('', 900, { gerak: 'reza', sy: 0.965, sudut: 1.5, dur: 420, ease: 'Sine.easeInOut' }),            // bahunya turun
          di('arif', 0, { sfx: 'pop' }, { gerak: 'reza', dy: 0, sudut: -4, dur: 200 }),
          loncat('arif', 'arif', 0, 1, 9, 520), loncat('arif', 'kunci rumah', 0, 3, 3.6, 300),
          di('membawa', 0, { gerak: 'chipA', sx: 1.12, sy: 1.12, dur: 160 }), di('membawa', 180, { gerak: 'chipA', dur: 160 }),
          muncul('kunci', 'kunci rumah', 0, 0.2, 260), di('kunci rumah', 0, { sfx: 'success' }, { konfeti: 34 }, jadi('arif', 'pl_arif5_senang'), { gerak: 'reza', dx: -0.6, sudut: -6, dur: 200 }, cam([96, 77, 1.68], [96.5, 73, 0.97], 320, 'Back.easeOut')),
          di('kunci rumah', 330, { gerak: 'kunci', sudut: -9, dur: 300, ease: 'Sine.easeInOut' }), di('kunci rumah', 660, { gerak: 'kunci', sudut: 5, dur: 260, ease: 'Sine.easeInOut' }),
          pergi('kunci', 'reza', -170, -14, 0, 220),
          di('reza', -80, { konfeti: 0 }, jadi('arif', 'pl_arif5_kunci')), di('kunci rumah', 460, { gerak: 'reza', dx: 0, sudut: 0, sy: 0.96, dur: 300 }),
          di('reza', 0, cam([113, 81, 2.1], [112, 82, 1.22], 520, 'Cubic.easeInOut'), { hide: 'chipA', dur: 160 }, { gerak: 'arif', dur: 120 }),
          di('reza', 180, { gerak: 'reza', sx: 1.04, sy: 1.03, dur: 180 }), di('reza', 420, { gerak: 'reza', sx: 0.94, sy: 0.96, sudut: 3, dur: 200, ease: 'Back.easeOut' }),   // tarik napas lalu mendekap HP-nya
          di('reza', 760, jadi('reza', 'pl_reza5_peluk_hp_pasrah'), { gerak: 'reza', dx: 0.7, sudut: -2, dur: 260 }),
          di('ha pe', 0, { gerak: 'reza', dx: -0.7, sudut: 3, dur: 180 }), di('ha pe', 200, { gerak: 'reza', sy: 0.96, dur: 160 }),
          di('retak', -20, { gerak: 'hp', sx: 0.25, sy: 0.25, sudut: -26, dur: 0 }, { show: 'hp', dur: 40 }), di('retak', 0, { gerak: 'hp', sudut: -5, dur: 230, ease: 'Back.easeOut' }, { sfx: 'scratch' }, { hide: 'chipB', dur: 120 }, kw('*HP RETAK*')),
          di('retak', 230, { shake: 180, kuat: 0.008 }, { gerak: 'hp', sudut: 3, sx: 1.03, sy: 1.03, dur: 420, ease: 'Sine.easeInOut' })),
        // wajah besar, lalu stempel menghantam keningnya
        L('p1-2',
          di('', 0, kw(''), { hide: 'reza', dur: 160 }, { hide: 'arif', dur: 160 }, { gerak: 'hp', dy: 95, sudut: 24, dur: 300, ease: 'Quad.easeIn' }, { tint: 0.55, color: '#3a1238', dur: 200 }, { sfx: 'buzz', vol: 0.7 }),
          di('', 60, { gerak: 'muka', dy: 60, dur: 0 }, { show: 'muka', dur: 60 }), di('', 90, { gerak: 'muka', dur: 280, ease: 'Back.easeOut' }),
          di('cicilannya', 0, { gerak: 'muka', dx: -1.6, sudut: -3, dur: 130 }), di('cicilannya', 150, { gerak: 'muka', dx: 1.6, sudut: 3, dur: 150 }), di('cicilannya', 320, { gerak: 'muka', dx: -1, sudut: -2, dur: 140 }),
          hantam('cap', 'belum lunas', -120, -7),
          di('belum lunas', 20, { gerak: 'muka', sy: 0.86, sx: 1.06, dy: 1, dur: 90, ease: 'Quad.easeOut' }), di('belum lunas', 130, { gerak: 'muka', dur: 300, ease: 'Back.easeOut' }), di('belum lunas', 200, { sfx: 'buzz' }),
          di('belum lunas', 480, { gerak: 'muka', dx: 0.8, sudut: 2, dur: 260, ease: 'Sine.easeInOut' })),
        potong('ayo', -170, L('p1-3',
          di('', 0, { gerak: 'muka', dy: 80, dur: 280, ease: 'Quad.easeIn' }, { gerak: 'cap', dy: -30, sudut: -16, dur: 220, ease: 'Quad.easeIn' }, { hide: 'cap', dur: 200 }, { tint: 0, color: '#3a1238', dur: 260 }, cam(...HOOK, 360, 'Cubic.easeOut'), jadi('reza', 'pl_reza5_malu'), jadi('arif', 'pl_arif5'), { gerak: 'reza', dur: 0 }, { gerak: 'arif', dur: 0 }, { show: 'reza', dur: 160 }, { show: 'arif', dur: 160 }),
          di('', 300, { hide: 'muka', dur: 60 }, { hide: 'hp', dur: 10 }),
          muncul('gajiA', 'gaji', 0), muncul('gajiR', 'gaji', 90), di('gaji', 0, { sfx: 'coin' }, kw('*GAJI SAMA*'), jadi('arif', 'pl_arif5_lega'), { gerak: 'arif', sudut: 3, dur: 200 }),
          di('mereka', 0, { gerak: 'gajiA', dy: -3, sudut: -6, dur: 180 }, { gerak: 'reza', dx: -0.8, sudut: -4, dur: 180 }), di('mereka', 190, { gerak: 'gajiA', dur: 180 }, { gerak: 'gajiR', dy: -3, sudut: 6, dur: 180 }), di('mereka', 380, { gerak: 'gajiR', dur: 180 }),
          muncul('sama', 'sama persis', 0, 0.2, 220), di('sama persis', 0, { sfx: 'pop' }), di('sama persis', 300, jadi('reza', 'pl_reza5_pasrah'), { gerak: 'reza', sy: 0.96, dur: 260 }, { gerak: 'arif', sudut: -3, dur: 260 }),
          // waktu mundur di depan mata: dua orang yang sama kembali muda
          di('andaikan', -40, kw('')), di('andaikan', 150, { bigHook: 'PAYLATER\nVS\nMENABUNG', size: v(46, 48), y: v(130, 250), dim: 0.22, dur: 1000 }), di('andaikan', 0, { clock: 'TAHUN', from: 5, to: 1, dur: 900 }, { sfx: 'tick' }),
          ...['gajiA', 'gajiR', 'sama'].map((id, i) => pergi(id, 'andaikan', -60 + i * 30, -20, i ? 12 : -12, 240)),
          di('waktu', 0, { gerak: 'arif', sx: 0.75, sy: 1.08, dur: 170 }, { gerak: 'reza', sx: 0.75, sy: 1.08, dur: 200 }),
          di('diputar', 0, { kilat: 200 }, { sfx: 'scratch', vol: 0.7 }, jadi('arif', 'pl_arif'), jadi('reza', 'pl_reza_senang'), { gerak: 'arif', dur: 260, ease: 'Back.easeOut' }, { gerak: 'reza', dur: 300, ease: 'Back.easeOut' }), di('balik', 0, { clock: 'BULAN 1' }, { gerak: 'reza', dy: -4, dur: 140 }), di('balik', 150, { gerak: 'reza', dur: 140, ease: 'Quad.easeIn' }),
          // pelakunya mengintip dari balik pagar, satu koin melayang ke sana
          di('siapa', 0, cam([122, 79, 1.95], [118, 80, 1.08], 420, 'Cubic.easeInOut'), jadi('arif', 'pl_arif_0')),
          di('siapa', 170, { show: 'tombol', dur: 40 }, { gerak: 'tombol', dur: 260, ease: 'Back.easeOut' }, { sfx: 'pop' }), di('siapa', 60, { gerak: 'reza', sudut: 2, dur: 200 }),
          di('mengambil', 0, { gerak: 'tombol', dx: -2, sudut: -5, dur: 180 }, jadi('reza', 'pl_reza_dompet_lega')),
          di('mengambil', 260, { gerak: 'reza', sudut: -2, dy: -0.6, dur: 160 }), di('mengambil', 430, { gerak: 'reza', dur: 140 }), di('mengambil', 330, { gerak: 'tombol', dx: -3, sudut: -2, dur: 160 }),
          ...[1, 2, 3].map(i => di('uang', (i - 1) * 90, { show: `koin${i}`, dur: 30 }, { lempar: `koin${i}`, to: 134, toY: 78, tinggi: 17 + i * 3, putar: 720, dur: 330 }, { sfx: 'coin', vol: 0.8 })), ...[1, 2, 3].map(i => di('uang', (i - 1) * 90 + 335, { hide: `koin${i}`, dur: 50 })), di('uang', 0, kw('*UANG REZA?*')),
          di('uang', 340, { gerak: 'tombol', sy: 1.1, sx: 0.95, dur: 80 }), di('uang', 530, { gerak: 'tombol', sy: 0.3, sx: 1.08, dur: 130, ease: 'Quad.easeIn' }, { sfx: 'kaching', vol: 0.6 }),
          di('uang', 440, jadi('reza', 'pl_reza_dompet'), { gerak: 'reza', dy: -2.5, sudut: 0, dur: 100 }), di('uang', 550, { gerak: 'reza', dur: 120 }))),
      ], {
        clock: 'TAHUN 5', langit: 24, endPause: 0, camera: awalKam(HOOK), birds: 2,
        awal: [jadi('arif', 'pl_arif5_kunci'), jadi('reza', 'pl_reza5_peluk_hp'), { konfeti: 26, tengah: true }, { gerak: 'tombol', sy: 0.3, sx: 1.08, dur: 0 }, { gerak: 'reza', sudut: 0, dur: 0 }],
        actors: [{ id: 'arif', sprite: 'pl_arif5', x: AX, y: FY, depth: 12, scale: B }, { id: 'reza', sprite: 'pl_reza5', x: RX, y: FY, depth: 12.5, scale: B }],
        props: [
          { id: 'chipA', sprite: 'pl_chip_kunci', x: v(76, 80.5), y: v(FY + 7.8, FY + 10.5), scale: v(1, 0.95), depth: 14 }, { id: 'chipB', sprite: 'pl_chip_cicil', x: v(115, 111.4), y: v(FY + 7.8, FY + 10.5), scale: v(1, 0.92), depth: 14 },
          { id: 'kunci', sprite: 'pl_kunci_rumah', x: v(93, 95), y: v(78, 70), scale: v(1.1, 1.75), depth: 20, hidden: true },
          { id: 'hp', sprite: 'pl_hp_retak', x: v(113, 112), y: v(106, 118), scale: v(1.45, 2.1), depth: 30, hidden: true },
          { id: 'muka', sprite: 'pl_reza5_face_panik', x: v(113, 112), y: v(108, 126.5), scale: v(0.74, 1), depth: 45, hidden: true }, { id: 'cap', sprite: 'pl_stempel_belum_lunas', x: v(113, 112), y: v(71, 72), scale: v(0.8, 0.88), depth: 46, hidden: true },
          { id: 'gajiA', sprite: 'pl_amplop_gaji', x: v(76, 80), y: v(60, 60), scale: v(0.7, 0.95), depth: 20, hidden: true }, { id: 'gajiR', sprite: 'pl_amplop_gaji', x: v(116, 113), y: v(60, 60), scale: v(0.7, 0.95), depth: 20, hidden: true }, { id: 'sama', sprite: 'pl_sama_dengan', x: v(96, 96.5), y: v(56, 54.5), scale: v(0.75, 0.85), depth: 21, hidden: true },
          { id: 'tombol', sprite: 'pl_tombol_imut_menoleh', x: v(135, 133), y: v(79, 78.5), scale: 1.75, depth: 6, hidden: true, flip: true }, { sprite: 'pl_pagar_depan', x: 132.3, y: 86.4, scale: 1.5, depth: 7 },
          ...[1, 2, 3].map(i => ({ id: `koin${i}`, sprite: 'coin', x: RX, y: FY - 8, scale: 2.2, depth: 22, hidden: true })),
        ],
      }),
      // peta Gang Tanggal Tua: Andi mengajak, gang sudah hidup di belakangnya
      peta([
        lanjut(
          di('ayo', -100, cam([75, 62, 2.2], [75, 66, 1.32], 700, 'Cubic.easeOut')),
          di('ayo', 0, U('andi', 'Ayo kita lihat!', { lebar: v(15, 9) }), { sorak: 'andi', tinggi: 3.5, lama: 420 }, { sfx: 'success' }),
          di('kita', 0, { gerak: 'reza', dy: -2.5, dur: 130 }), di('kita', 140, { gerak: 'reza', dur: 130 }), di('lihat', 0, { gerak: 'arif', dy: -2, dur: 130 }), di('lihat', 140, { gerak: 'arif', dur: 130 }), di('kita', 60, { gerak: 'bukos', sudut: 4, dur: 220 }), di('lihat', 60, jadi('bukos', 'pl_bukos_buku_senang'), { gerak: 'bukos', dur: 200 })),
        napas(550),
      ], {
        clock: 'BULAN 1', endPause: 0, camera: awalKam([[84, 58, 1.5], [78, 60, 1.1]]),
        actors: [{ id: 'andi', sprite: 'andi', x: 75, y: 79, depth: 12, scale: 1.25 }, { id: 'arif', sprite: 'pl_arif', x: v(55, 61), y: 63, depth: 11, scale: 0.8, tenang: true }, { id: 'reza', sprite: 'pl_reza', x: v(95, 87), y: 64, depth: 11, scale: 0.8, tenang: true }, { id: 'bukos', sprite: 'pl_bukos', x: v(56, 62), y: 77, depth: 11.8, scale: 0.85, tenang: true }],
        awal: [jadi('arif', 'pl_arif_senang'), jadi('reza', 'pl_reza_senang'), jadi('bukos', 'pl_bukos_buku')],
      }),
    ] },
  ],
};
