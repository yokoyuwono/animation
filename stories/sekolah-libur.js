// ============================================================
//  ANDAIKAN SEKOLAH LIBUR SETAHUN — Kampung Santai Jaya
//  Suara SUDAH final (Gemini Charon): audio/sekolah-libur/*.mp3, teks persis = audio/sekolah-libur/lines.json.
//  Semua cue memakai `ms` = waktu pasti dari awal rekaman (diukur: silencedetect + spektrogram), bukan perkiraan huruf.
//  Satu kalimat boleh melintasi adegan: caption { potong: ms } -> adegan baru -> { lanjut: true, cues: [{ ms }] }.
//  Teks di layar hanya boleh muncul tepat saat diucapkan. Kantin di peta memakai versi TANPA mata (sl_kantin_buka_top) sampai Bab 7.
//  Baru Bab 1; bab berikutnya menunggu persetujuan pemilik.
// ============================================================
const SP = {
  'p1-1': 'Satu sekolah sorak "libur setahun!", dan orang tuanya loncat paling tinggi.',
  'p1-2': 'Bulan ketiga, di gerbang yang sama, giliran orang tuanya yang demo. "Ambil anak kami!"',
  'p1-3': 'Andaikan sekolah libur setahun, kenapa si juara rebahan malah memeluk seragamnya? Ayo kita lihat!',
};
const VERT = typeof location !== 'undefined' && location.hash.split('--')[1] === 'v';
const BIRU = '#24407f', KORAL = '#e8543f', KUNING = '#ffcd75', TEAL = '#2a8a8f', INK_ = '#1a1c2c';
const SISI = [['SEKOLAH', BIRU], ['LIBUR', KORAL]];
const T = 1.5;   // ukuran tokoh di adegan dekat (1 sel tokoh = 1 sel latar)

// ---------- penyusun langkah ----------
const v = (h, tegak) => (VERT ? tegak : h);
const zV = z => 1 + (z - 1) / 0.55;                                                  // mesin memperhalus zoom 9:16; zV(z) = zoom yang benar-benar tampak
const cam = (h, tegak, dur = 700, ease = 'Sine.easeInOut') => { const [x, y, z] = VERT ? tegak : h; return { camera: { x, y, zoom: VERT ? zV(z) : z }, dur, ease }; };   // [x, y, zoom] 16:9, [x, y, zoom] 9:16
const awalKam = k => cam(...k).camera;
const pada = (ms, ...aksi) => aksi.map(a => { const { at, ...x } = a; return { ms, ...x, ...(at ? { at_: at } : {}) }; });   // aksi pada waktu suara (at = posisi layar stiker)
const L = (id, ...cues) => ({ caption: SP[id], vo: id, speak: SP[id], cues: cues.flat() });
const potong = (ms, st) => ({ ...st, potong: ms });
const lanjut = (...cues) => ({ lanjut: true, cues: cues.flat() });
const kw = t => ({ kw: t });
const U = (id, text, x = {}) => ({ ucap: id, text, ...x });
const buang = (...ids) => ({ ucap: ids, hapus: true });
const jadi = (id, ex) => ({ swap: id, to: ex, dur: 0 });
const napas = ms => ({ wait: ms });

// ---------- tempat pusat: Peta Kampung Santai Jaya ----------
const PETA = typeof SL_PETA !== 'undefined' ? SL_PETA : { map: {}, benda: [] };      // alat node (pace.js) tidak memuat sprite
const petaBenda = () => PETA.benda.map(([k, x, y, d]) => ({ sprite: k.replace('sl_kantin_tutup_top', 'sl_kantin_buka_top'), x, y, ...(d !== undefined ? { depth: 4 + d / 200 } : {}) }));
const peta = (steps, o = {}) => ({ transition: 'swipe', sky: 'map', map: PETA.map, noClouds: true, steps, ...o, props: [...petaBenda().filter(b => !(o.buang || []).some(([x, y]) => b.x === x && b.y === y)), ...(o.props || [])] });
const tempat = (latar, steps, o = {}) => ({ transition: 'hard', sky: 'image', bgImage: `sl_latar_${latar}`, noClouds: true, steps, ...o, actors: (o.actors || []).filter(Boolean).map(a => ({ scale: T, y: 97, ...a })) });

// ---------- BAB 1 ----------
// sudut kamera gerbang: PERSIS sama di HARI 1 dan BULAN 3 (spanduk utuh, papan nama sekolah tidak terpotong)
const GERBANG = [[96, 70, 1.4], [96, 57, 0.72]];

const STORY = {
  title: 'Andaikan Sekolah Libur Setahun',
  subtitle: '',
  hd: true, sekolah: true, vSwap: true, bigTags: true, vLow: true, vGeser: 0, vTeks: 0.8, awanCepat: true, chapterCards: false,
  captionStyle: 'keyword', sfx: true, audioDir: 'audio/sekolah-libur', endPause: 350, sisi: SISI,

  chapters: [
    // ======================= BAB 1 · HOOK (hanya versi long) =======================
    { id: 'bab-1', title: 'Hook', short: false, scenes: [
      // HARI 1: satu sekolah sorak sejak bingkai pertama, lalu para orang tua menyerbu dan Bu Lastri melompat paling tinggi
      tempat('gerbang_libur', [
        potong(6060, L('p1-1',
          pada(0, kw('SATU SEKOLAH *SORAK*'), cam([96, 70, 1.46], [96, 57, 0.745], 1400)),
          pada(1560, kw(''), { sorak: 'dodo', tinggi: 5, lama: 420 }, U('dodo', 'LIBUR SETAHUN!', { lebar: 9 }), { sfx: 'success', vol: 0.7 }, { konfeti: 34 }, cam([97, 70.5, 1.5], [97, 58, 0.755], 340, 'Back.easeOut')),
          pada(3080, buang('dodo'), cam([97, 70, 1.42], [97, 58, 0.73], 700)),
          pada(2960, { move: 'ortu_a', to: v(52, 66), dur: 950 }, { move: 'ortu_b', to: v(142, 128), dur: 1000 }, { move: 'lastri', to: 98, dur: 1200 }),
          pada(3560, kw('*ORANG TUANYA*'), { sorak: ['m1', 'm2', 'm3', 'm4', 'raka', 'naya', 'dodo'], henti: true }),
          pada(v(3720, 4060), { tag: 'lastri', text: 'ORANG TUA', color: KORAL, kaki: 6.5 }, { sfx: 'pop' }, { move: 'dodo', to: 84, dur: 380 }),
          pada(4220, jadi('lastri', 'sl_lastri'), jadi('ortu_a', 'sl_ortu_a'), jadi('ortu_b', 'sl_ortu_b'), jadi('dodo', 'sl_dodo_senang')),
          pada(4560, kw('LONCAT *PALING TINGGI*'), { sorak: 'lastri', sekali: true, tinggi: 28, lama: 1420, gantung: 4.5 }, { sorak: ['ortu_a', 'ortu_b'], tinggi: 9, lama: 620 }, { sfx: 'success' },
            cam([97, 70.5, 1.5], [97, 58.5, 0.755], 300, 'Cubic.easeOut')),
          pada(4700, { konfeti: 30 }, { dongak: ['m1', 'm2', 'm3', 'm4', 'raka', 'naya', 'dodo'], ke: 'lastri', lama: 950 }),
          pada(5420, cam(...GERBANG, 560)))),
      ], {
        clock: 'HARI 1', langit: 24, endPause: 40, camera: awalKam(GERBANG),
        awal: [{ sorak: ['m1', 'm2', 'm3', 'm4', 'raka', 'naya', 'dodo', ...v(['m5', 'm6'], [])], tinggi: 8, lama: 440 }, { konfeti: 46, tengah: true }],
        actors: [
          { id: 'm1', sprite: 'sl_murid_a', x: v(61, 67), y: 88, depth: 10 }, { id: 'm2', sprite: 'sl_murid_b', x: v(80, 82), y: 87, depth: 9.9 },
          { id: 'm3', sprite: 'sl_murid_c', x: v(115, 112), y: 87, depth: 9.9 }, { id: 'm4', sprite: 'sl_murid_d', x: v(133, 126), y: 88, depth: 10 },
          v({ id: 'm5', sprite: 'sl_murid_c', x: 41, y: 90, depth: 10 }), v({ id: 'm6', sprite: 'sl_murid_a', x: 152, y: 90, depth: 10 }),
          { id: 'ortu_a', sprite: 'sl_ortu_a_lari', x: -14, y: 102, depth: 15, hidden: true }, { id: 'ortu_b', sprite: 'sl_ortu_b_lari', x: 206, y: 102, depth: 15, hidden: true, face: 'left' },
          { id: 'lastri', sprite: 'sl_lastri_lari', x: 210, y: 103, depth: 16, hidden: true, face: 'left' },
          { id: 'raka', sprite: 'sl_raka_srg', x: v(71, 74), y: 98, depth: 13 }, { id: 'naya', sprite: 'sl_naya_srg', x: v(123, 119), y: 98, depth: 13, face: 'left' },
          { id: 'dodo', sprite: 'sl_dodo', x: 97, y: 101, depth: 14 },
        ].filter(Boolean).map(a => ({ tenang: true, ...a })),
      }),
      // BULAN 3: gerbang & sudut kamera yang sama; murid hilang, orang tua layu, lalu demo. Lalu pertanyaan hook dan Raka
      tempat('gerbang_lama', [
        L('p1-2',
          pada(0, { sfx: 'scratch', vol: 0.8 }, { clock: 'BULAN', from: 1, to: 3, dur: 620 }),
          pada(60, kw('BULAN *KETIGA*')),
          pada(1150, kw('GERBANG YANG *SAMA*'), { sfx: 'jangkrik', vol: 0.9 }, { move: 'jago', to: 205, dur: 1900 }, cam([96, 70, 1.46], [96, 57, 0.74], 1200)),
          pada(1500, { move: 'lastri', to: v(60, 81), dur: 700 }, { move: 'ortu_a', to: v(97, 95.5), dur: 760 }),
          pada(2490, kw('GILIRAN *ORANG TUA*'), jadi('lastri', 'sl_lastri_demo'), { sorak: 'lastri', tinggi: 3, lama: 420 }, { sfx: 'pop' }),
          pada(3300, ...v([], [{ sorak: 'lastri', henti: true }, jadi('lastri', 'sl_lastri_teriak')]), jadi('ortu_b', 'sl_ortu_b_demo'), { sorak: 'ortu_b', tinggi: 3, lama: 470 }, { sfx: 'pop' }),
          pada(4080, kw('YANG *DEMO*')),
          pada(4480, kw(''), { sorak: ['lastri', 'ortu_b'], henti: true }, jadi('lastri', 'sl_lastri_teriak'), jadi('ortu_b', 'sl_ortu_b_nangis')),
          pada(4705, jadi('ortu_a', 'sl_ortu_a_demo'), { sorak: 'ortu_a', tinggi: 1.6, lama: 400 }, { sfx: 'stamp' }, { shake: 200 }, cam([97, 80, 1.88], [97, 60, 0.79], 200, 'Cubic.easeOut'),
            jadi('andi', 'sl_andi_haru'), jadi('ortu_c', 'sl_ortu_c_nangis'))),
        potong(4300, L('p1-3',
          pada(0, { sorak: 'ortu_a', henti: true }, jadi('ortu_a', 'sl_ortu_a_nangis'), jadi('lastri', 'sl_lastri_nangis')),
          pada(60, ...v([{ move: 'ortu_c', to: 106, dur: 1200, kostum: true }], []), { bigHook: 'ANDAIKAN LIBUR SETAHUN', size: v(48, 42), y: v(112, 850), dim: 0.4, dur: 1080 }),
          pada(1300, { show: 'raka', dur: 10 }),
          pada(1540, cam([160, 82, 2.85], [161, 78, 1.35], 420, 'Cubic.easeInOut')),
          pada(1880, kw('*KENAPA*')),
          pada(2300, kw('SI *JUARA REBAHAN*'), { tag: 'raka', text: 'RAKA', color: TEAL }, { sfx: 'pop' }),
          pada(3100, { untag: 'raka' }, kw('MALAH *MEMELUK*'), jadi('raka', 'sl_raka_peluk_haru'), { sfx: 'tetes' }, cam([160, 84, 3.3], [161, 80, 1.55], 700)),
          pada(3450, { stiker: 'kangen', at: v([0.2, 0.34], [0.74, 0.27]), size: 1, life: 1500 }),
          pada(3660, kw('*SERAGAMNYA?*')))),
      ], {
        transition: 'swipe', sapu: 620, clock: 'HARI 1', langit: 24, endPause: 0, camera: awalKam(GERBANG),
        actors: [
          { id: 'andi', sprite: 'andi', x: v(79, 67), y: 103, depth: 12.5 }, { id: 'ortu_c', sprite: 'sl_ortu_c', x: v(138, 127), y: v(100, 102), depth: 11.5, face: 'left' },
          { id: 'ortu_a', sprite: 'sl_ortu_a', x: v(40, 74), y: 105, depth: 13 }, { id: 'ortu_b', sprite: 'sl_ortu_b', x: v(116, 108.5), y: 101, depth: 12, scale: v(1.5, 1.35) },
          { id: 'lastri', sprite: 'sl_lastri', x: 96, y: 104, depth: 14, scale: 1.4 }, { id: 'raka', sprite: 'sl_raka', x: 161, y: 97, depth: 12, hidden: true },
          { id: 'jago', sprite: 'sl_jago_lari', x: 10, y: 92, depth: 10.5, scale: 1.2 },
        ].map(a => ({ tenang: true, ...a })),
        awal: [jadi('lastri', 'sl_lastri_lelah'), jadi('ortu_b', 'sl_ortu_b_lelah'), jadi('ortu_c', 'sl_ortu_c_bosan'), jadi('ortu_a', 'sl_ortu_a_lelah'), jadi('andi', 'sl_andi_lelah'), jadi('raka', 'sl_raka_peluk_bosan')],
      }),
      // peta: Andi mengajak, tepat di depan gerbang sekolah yang libur
      peta([
        lanjut(
          pada(4300, cam([48, 64, 2.1], [44, 64, 1.35], 700, 'Cubic.easeOut')),
          pada(4640, U('andi', 'Ayo kita lihat!', { lebar: v(15, 9) }), { sorak: 'andi', tinggi: 3.5, lama: 420 }, { sfx: 'success' })),
        napas(450),
      ], {
        buang: [[44, 88]], endPause: 0, camera: awalKam([[70, 58, 1.3], [58, 58, 1.05]]),
        actors: [{ id: 'andi', sprite: 'andi', x: 44, y: 86, depth: 12, scale: 1.25 }, { id: 'jago', sprite: 'sl_jago', x: v(62, 60), y: 74, depth: 11, scale: 0.8, tenang: true }, { id: 'dodo', sprite: 'sl_dodo', x: v(26, 27.5), y: 73, depth: 11 }],
        awal: [jadi('andi', 'sl_andi_senang'), jadi('dodo', 'sl_dodo_senang')],
      }),
    ] },
  ],
};
