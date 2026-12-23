// ============================================================
//  ANDAIKAN SEKOLAH LIBUR SETAHUN — Kampung Santai Jaya
//  Suara SUDAH final (Gemini Charon): audio/sekolah-libur/*.mp3, teks persis = audio/sekolah-libur/lines.json.
//  Semua cue memakai `ms` = waktu pasti dari awal rekaman (diukur: silencedetect + spektrogram), bukan perkiraan huruf.
//  Satu kalimat boleh melintasi adegan: caption { potong: ms } -> adegan baru -> { lanjut: true, cues: [{ ms }] }.
//  Teks di layar hanya boleh muncul tepat saat diucapkan. Kantin di peta memakai versi TANPA mata (sl_kantin_buka_top) sampai Bab 7.
//  Baru Bab 1-2; bab berikutnya menunggu persetujuan pemilik.
// ============================================================
const SP = {
  'p1-1': 'Satu sekolah sorak "libur setahun!", dan orang tuanya loncat paling tinggi.',
  'p1-2': 'Bulan ketiga, di gerbang yang sama, giliran orang tuanya yang demo. "Ambil anak kami!"',
  'p1-3': 'Andaikan sekolah libur setahun, kenapa si juara rebahan malah memeluk seragamnya? Ayo kita lihat!',
  'p2-j': 'Semuanya berawal dari Minggu malam di Kampung Santai Jaya, waktu Raka si juara rebahan baru ingat satu hal. Pe er.',
  'p2-1': 'Bukannya membuka buku, dia memohon ke langit-langit kamar supaya besok sekolah libur, sehari saja.',
  'p2-2': 'Senin paginya gerbang es em a digembok, dan di atasnya tergantung jawaban yang agak kebanyakan. "Libur satu tahun."',
  'p2-3': 'Ternyata satu Indonesia ikut libur, jadi sekitar empat puluh juta murid tidur lagi, kecuali Naya si ranking satu, yang sudah menyusun jadwal setahun.',
  'p2-4': 'Di balik gerbang, Pak Jaya si penjaga sekolah melirik jam, lalu memukul bel masuk seperti biasa. Tidak ada yang masuk.',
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

// ---------- BAB 2 ----------
// peta yang sama dengan akhir Bab 1, tetapi gedung/pagar sekolah bisa diganti (HARI 0: sekolah masih buka, spanduk belum ada)
const SKL = [44, 61], sekolahPeta = (gedung, pagar, x = {}) => [{ sprite: `sl_sekolah_${gedung}_top`, x: SKL[0], y: SKL[1], depth: 4.13, ...x.g }, { sprite: `sl_pagar_${pagar}_top`, x: SKL[0], y: SKL[1], depth: 4.305, ...x.p }];
const JENDELA = { raka: [[14.5, 90.5, 3.6, 3.2], [32, 90.5, 3.6, 3.2]], naya: [[56.5, 90.5, 3.6, 3.2], [74, 90.5, 3.6, 3.2]] };
const SPANDUK = { sprite: 'sl_spanduk', x: 96, y: 53.4, scale: T, depth: 6 };
const goyang = (id, ms, n, besar, jeda = 120) => Array.from({ length: n }, (_, i) => pada(ms + i * jeda, { gerak: id, sudut: (i % 2 ? -1 : 1) * besar * (1 - i / n), dur: jeda * 0.9 })).flat().concat(pada(ms + n * jeda, { gerak: id, dur: jeda }));
const deringBel = ms => [0, 170, 360, 580, 840, 1150].flatMap((d, i) => pada(ms + d, { swap: 'bel', to: i % 2 ? 'sl_bel' : 'sl_bel_bunyi', dur: 0 }));

const STORY = {
  title: 'Andaikan Sekolah Libur Setahun',
  subtitle: '',
  hd: true, sekolah: true, vSwap: true, bigTags: true, vLow: true, vGeser: 0, vTeks: 0.835, ukJam: 20, awalanJam: '', ukSkor: 20, sfxTambah: ['bel'], awanCepat: true, chapterCards: false,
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
          pada(2960, { move: 'ortu_a', to: v(52, 65.5), dur: 950 }, { move: 'ortu_b', to: v(142, 128), dur: 1000 }, { move: 'lastri', to: v(98, 98.5), dur: 1200 }),
          pada(3560, kw('*ORANG TUANYA*'), { sorak: ['m1', 'm2', 'm3', 'm4', 'raka', 'naya', 'dodo'], henti: true }),
          pada(v(3720, 4060), { tag: 'lastri', text: 'ORANG TUA', color: KORAL, kaki: 6.5 }, { sfx: 'pop' }, { move: 'dodo', to: v(84, 87), dur: 380 }),
          pada(4220, jadi('lastri', 'sl_lastri'), jadi('ortu_a', 'sl_ortu_a'), jadi('ortu_b', 'sl_ortu_b'), jadi('dodo', 'sl_dodo_senang')),
          pada(4560, kw('LONCAT *PALING TINGGI*'), { sorak: 'lastri', sekali: true, tinggi: v(28, 30), lama: 1420, gantung: 4.5 }, { sorak: ['ortu_a', 'ortu_b'], tinggi: 9, lama: 620 }, { sfx: 'success' },
            cam([97, 70.5, 1.5], [97, 58.5, 0.755], 300, 'Cubic.easeOut')),
          pada(4700, { konfeti: 30 }, { dongak: ['m1', 'm2', 'm3', 'm4', 'raka', 'naya', 'dodo'], ke: 'lastri', lama: 950 }),
          pada(5420, cam(...GERBANG, 560)))),
      ], {
        clock: 'HARI 1', langit: 24, endPause: 40, camera: awalKam(GERBANG),
        awal: [{ sorak: ['m1', 'm2', 'm3', 'm4', 'raka', 'naya', 'dodo', ...v(['m5', 'm6'], [])], tinggi: 8, lama: 440 }, { konfeti: 46, tengah: true }],
        actors: [
          // 9:16: dua baris; orang tua & Dodo lebih dekat ke kamera (lebih besar, lebih ke bawah), Raka dan Naya tetap terlihat di antaranya
          { id: 'm1', sprite: 'sl_murid_a', x: v(61, 66), y: v(88, 86), depth: 10 }, { id: 'm2', sprite: 'sl_murid_b', x: v(80, 82.5), y: v(87, 85), depth: 9.9 },
          { id: 'm3', sprite: 'sl_murid_c', x: v(115, 111.5), y: v(87, 85), depth: 9.9 }, { id: 'm4', sprite: 'sl_murid_d', x: v(133, 127.5), y: v(88, 86), depth: 10 },
          v({ id: 'm5', sprite: 'sl_murid_c', x: 41, y: 90, depth: 10 }), v({ id: 'm6', sprite: 'sl_murid_a', x: 152, y: 90, depth: 10 }),
          { id: 'ortu_a', sprite: 'sl_ortu_a_lari', x: -14, y: v(102, 108), depth: 15, hidden: true, scale: v(T, 1.65) }, { id: 'ortu_b', sprite: 'sl_ortu_b_lari', x: 206, y: v(102, 108), depth: 15, hidden: true, face: 'left', scale: v(T, 1.65) },
          { id: 'lastri', sprite: 'sl_lastri_lari', x: 210, y: v(103, 108), depth: 16, hidden: true, face: 'left', scale: v(T, 1.65) },
          { id: 'raka', sprite: 'sl_raka_srg', x: v(71, 78), y: v(98, 101), depth: 13, scale: v(T, 1.6) }, { id: 'naya', sprite: 'sl_naya_srg', x: v(123, 115.5), y: v(98, 101), depth: 13, face: 'left', scale: v(T, 1.6) },
          { id: 'dodo', sprite: 'sl_dodo', x: 97, y: v(101, 108), depth: 14, scale: v(T, 1.65) },
        ].filter(Boolean).map(a => ({ tenang: true, ...a })),
      }),
      // BULAN 3: gerbang & sudut kamera yang sama; murid hilang, orang tua layu, lalu demo. Lalu pertanyaan hook dan Raka
      tempat('gerbang_lama', [
        L('p1-2',
          pada(0, { sfx: 'scratch', vol: 0.8 }, { clock: 'BULAN', from: 1, to: 3, dur: 620 }),
          pada(60, kw('BULAN *KETIGA*')),
          pada(1150, kw('GERBANG YANG *SAMA*'), { sfx: 'jangkrik', vol: 0.9 }, { move: 'jago', to: 205, dur: 1900 }, cam([96, 70, 1.46], [96, 57, 0.74], 1200)),
          pada(1500, { move: 'lastri', to: v(60, 83), dur: 700 }, { move: 'ortu_a', to: v(97, 96.5), dur: 760 }),
          pada(2490, kw('GILIRAN *ORANG TUA*'), jadi('lastri', 'sl_lastri_demo'), { sorak: 'lastri', tinggi: 3, lama: 420 }, { sfx: 'pop' }),
          ...v([], pada(3110, { papanTurun: 'lastri', dari: 56, sudut: -4 }, { sorak: 'lastri', henti: true }, jadi('lastri', 'sl_lastri_teriak'))),
          pada(3300, jadi('ortu_b', 'sl_ortu_b_demo'), { sorak: 'ortu_b', tinggi: 3, lama: 470 }, { sfx: 'pop' }),
          pada(4080, kw('YANG *DEMO*')),
          pada(4480, kw(''), ...v([{ papanTurun: 'lastri', dari: 56, sudut: -4 }], []), { papanTurun: 'ortu_b' }, { sorak: ['lastri', 'ortu_b'], henti: true }, jadi('lastri', 'sl_lastri_teriak'), jadi('ortu_b', 'sl_ortu_b_nangis'), ...v([], [{ move: 'ortu_b', to: 111, dur: 200, kostum: true }])),
          pada(4705, jadi('ortu_a', 'sl_ortu_a_demo'), { sorak: 'ortu_a', tinggi: 1.6, lama: 400 }, { sfx: 'stamp' }, { shake: 200 }, cam([97, 80, 1.88], [97, 60, 0.79], 200, 'Cubic.easeOut'),
            jadi('andi', 'sl_andi_haru'), jadi('ortu_c', 'sl_ortu_c_nangis'))),
        potong(4300, L('p1-3',
          pada(0, { papanTurun: 'ortu_a', pudar: true, dur: 260 }, { sorak: 'ortu_a', henti: true }, jadi('ortu_a', 'sl_ortu_a_nangis'), jadi('lastri', 'sl_lastri_nangis'), { isak: ['andi', 'lastri', 'ortu_a', 'ortu_b', ...v([], ['ortu_c'])], sel: 1.4 }),
          pada(60, ...v([jadi('ortu_c', 'sl_ortu_c_nangis_jalan'), { move: 'ortu_c', to: 106, dur: 1250 }], []), { bigHook: v('ANDAIKAN LIBUR\nSETAHUN', 'ANDAIKAN\nLIBUR\nSETAHUN'), size: v(48, 42), y: v(112, 510), dim: 0.4, dur: 1080 }),
          pada(1300, { show: 'raka', dur: 10 }),
          pada(1540, cam([160, 82, 2.85], [161, 80.5, 1.7], 420, 'Cubic.easeInOut')),
          pada(1880, kw('*KENAPA*')),
          pada(2030, jadi('raka', 'sl_raka_peluk_lirik_ki'), { gerak: 'raka', dx: -0.7, sudut: -3.5, dur: 130 }),                     // melirik kiri, takut ketahuan
          pada(2300, kw('SI *JUARA REBAHAN*'), { tag: 'raka', text: 'RAKA', color: TEAL }, { sfx: 'pop' }),
          pada(2560, jadi('raka', 'sl_raka_peluk_lirik_ka'), { gerak: 'raka', dx: 0.7, sudut: 3, dur: 150 }),                          // melirik kanan
          pada(3100, { untag: 'raka' }, kw('MALAH *MEMELUK*'), jadi('raka', 'sl_raka_peluk_haru'), { gerak: 'raka', sx: 1.05, sy: 1.035, dur: 170 }, cam([160, 84, 3.3], [161, 82.7, 2], 700)),   // tarik napas ...
          pada(3340, { gerak: 'raka', sx: 0.88, sy: 0.95, sudut: 3, dur: 150, ease: 'Back.easeOut' }),                                 // ... lalu mendekap erat tepat di "memeluk"
          pada(3450, { stiker: 'kangen', at: v([0.2, 0.34], [0.77, 0.21]), size: 1, life: 1500 }),
          pada(3640, { isak: 'raka', lama: 560, sel: 0.8 }, { airMata: 'raka', dx: -1.3, dy: -10.4, dur: 400 }, { sfx: 'tetes' }),   // setetes jatuh dan pecah sebelum adegan berganti
          pada(3660, kw('*SERAGAMNYA?*')))),
      ], {
        transition: 'swipe', sapu: 620, clock: 'HARI 1', langit: 24, endPause: 0, camera: awalKam(GERBANG),
        actors: [
          { id: 'andi', sprite: 'andi', x: v(79, 67), y: v(103, 107), depth: 12.5, scale: v(T, 1.6) }, { id: 'ortu_c', sprite: 'sl_ortu_c', x: v(138, 126.5), y: v(100, 108), depth: 11.5, face: 'left', scale: v(T, 1.6) },
          { id: 'ortu_a', sprite: 'sl_ortu_a', x: v(40, 74), y: v(105, 110), depth: 13, scale: v(T, 1.6) }, { id: 'ortu_b', sprite: 'sl_ortu_b', x: v(116, 107.5), y: v(101, 106), depth: 12, scale: v(1.5, 1.4) },
          { id: 'lastri', sprite: 'sl_lastri', x: 96, y: v(104, 108), depth: 14, scale: v(1.4, 1.5) }, { id: 'raka', sprite: 'sl_raka', x: 161, y: 97, depth: 12, hidden: true },
          { id: 'jago', sprite: 'sl_jago_lari', x: 10, y: v(92, 94), depth: 10.5, scale: 1.2 },
        ].map(a => ({ tenang: true, ...a })),
        awal: [jadi('lastri', 'sl_lastri_lelah'), jadi('ortu_b', 'sl_ortu_b_lelah'), jadi('ortu_c', 'sl_ortu_c_bosan'), jadi('ortu_a', 'sl_ortu_a_lelah'), jadi('andi', 'sl_andi_lelah'), jadi('raka', 'sl_raka_peluk_bosan')],
      }),
      // peta: Andi mengajak, tepat di depan gerbang sekolah yang libur
      peta([
        lanjut(
          pada(4300, cam([48, 64, 2.1], [44, 66, 1.5], 700, 'Cubic.easeOut')),
          pada(4640, U('andi', 'Ayo kita lihat!', { lebar: v(15, 9) }), { sorak: 'andi', tinggi: 3.5, lama: 420 }, { sfx: 'success' })),
        napas(450),
      ], {
        buang: [[44, 88]], endPause: 0, camera: awalKam([[70, 58, 1.3], [58, 58, 1.05]]),
        actors: [{ id: 'andi', sprite: 'andi', x: 44, y: 86, depth: 12, scale: 1.25 }, { id: 'jago', sprite: 'sl_jago', x: v(62, 57.5), y: 74, depth: 11, scale: 0.8, tenang: true }, { id: 'dodo', sprite: 'sl_dodo', x: v(26, 31), y: 73, depth: 11 }],
        awal: [jadi('andi', 'sl_andi_senang'), jadi('dodo', 'sl_dodo_senang')],
      }),
    ] },

    // ======================= BAB 2 · SEHARI SAJA (hanya versi long) =======================
    { id: 'bab-2', title: 'Sehari saja', short: false, scenes: [
      // peta: persis bingkai akhir Bab 1, lalu waktu diputar mundur (tokoh berjalan mundur, spanduk hilang, siang jadi malam)
      peta([
        potong(4270, L('p2-j',
          pada(0, { clock: 'BULAN', from: 3, to: 1, dur: 460, prefix: '<< ' }, { sfx: 'scratch', vol: 0.8 }),
          pada(40, { move: 'andi', to: -12, dur: 1050, keepFacing: true }, { move: 'dodo', to: 24, toY: 93, dur: 900, keepFacing: true }, { move: 'jago', to: v(42, 46), toY: 99, dur: 980, keepFacing: true }),
          pada(120, { tint: 0.6, color: '#0d1440', dur: 950 }, { alpha: 'skl_t', to: 0, dur: 420 }, { alpha: 'pgr_t', to: 0, dur: 420 }),
          pada(470, cam([58, 60, 1.45], [46, 56, 1.06], 1150)),
          pada(690, { clock: 'HARI 0' }),
          pada(930, { hide: 'dodo', dur: 120 }, { nyala: [...JENDELA.raka, ...JENDELA.naya], dur: 380 }),
          pada(1060, jadi('jago', 'sl_jago_tidur')),
          pada(1380, kw('MINGGU *MALAM*'), { sfx: 'jangkrik', vol: 0.8 }),
          pada(2240, kw(''), cam([98, 19, 2.7], [95, 45, 1.18], 760), { nyala: [[82.4, 7.6, 2, 1.6], [113.6, 7.6, 2, 1.6]], dur: 500 }),
          pada(3480, cam([24, 88, 4.6], [24, 84, 2.6], 760, 'Cubic.easeInOut')))),
      ], {
        transition: 'hard', clock: 'BULAN 3', buang: [[44, 88], SKL], endPause: 0, camera: awalKam([[48, 64, 2.1], [44, 66, 1.5]]),
        props: [...sekolahPeta('buka', 'buka'), ...sekolahPeta('tutup', 'tutup', { g: { id: 'skl_t', depth: 4.14 }, p: { id: 'pgr_t', depth: 4.315 } })],
        actors: [{ id: 'andi', sprite: 'andi', x: 44, y: 86, depth: 12, scale: 1.25 }, { id: 'jago', sprite: 'sl_jago', x: v(62, 57.5), y: 74, depth: 11, scale: 0.8, tenang: true }, { id: 'dodo', sprite: 'sl_dodo', x: v(26, 31), y: 73, depth: 11 }],
      }),
      // kamar Raka, malam: santai -> ingat -> PR jatuh tepat di "Pe er"
      tempat('kamar_malam', [
        lanjut(
          pada(4330, { tag: 'raka', text: 'RAKA, 16', color: TEAL }, { sfx: 'pop' }),
          pada(4640, { gerak: 'raka', sudut: -1.6, dur: 220 }),
          pada(5060, kw('SI *JUARA REBAHAN*'), { gerak: 'raka', sudut: 1.4, dur: 260 }),
          pada(5560, jadi('raka', 'sl_raka_tidur'), { gerak: 'raka', sx: 1.03, sy: 0.96, dur: 260 }, { untag: 'raka' }),
          pada(6120, kw('BARU *INGAT*'), jadi('raka', 'sl_raka_rebahan_bosan'), { gerak: 'raka', sy: 1.04, dy: -0.6, dur: 110 }, cam([48, 78, 2.15], [39, 70, 1.12], 900, 'Cubic.easeInOut')),
          pada(6620, { gerak: 'raka', sudut: -3, dur: 160 }, { music: false, dur: 500 }),
          pada(7070, kw('SATU *HAL*'), { gerak: 'raka', sudut: 0, dur: 120 }),
          pada(7400, kw('')),
          pada(7666, { move: 'pr', toY: v(101, 104), dur: 95, ease: 'Quad.easeIn' }),
          pada(7774, { sfx: 'stamp' }, { shake: 180 }, jadi('raka', 'sl_raka_rebahan_panik'), { gerak: 'raka', dy: -5, sy: 1.06, dur: 90 }, cam([50, 80, 2.35], [40, 74, 1.22], 160, 'Cubic.easeOut')),
          pada(7815, { gerak: 'pr', sy: 0.84, sx: 1.07, dur: 60 }), pada(7885, { gerak: 'pr', dur: 130, ease: 'Back.easeOut' }, { gerak: 'raka', dur: 130, ease: 'Quad.easeIn' }),
          goyang('raka', 8050, 5, 2, 90)),
      ], {
        clock: 'HARI 0', endPause: 0, camera: awalKam([[62, 52, 1.38], [40, 58, 0.98]]),
        props: [{ id: 'pr', sprite: 'sl_buku_pr', x: v(66, 47), y: 30, scale: 1.8, depth: 13, hidden: true }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 38.4, y: 76.8, depth: 12, tenang: true }], awal: [jadi('raka', 'sl_raka_rebahan')],
      }),
      // PR didorong ke kolong kasur, lalu memohon ke langit-langit
      tempat('kamar_malam', [
        potong(3790, L('p2-1',
          pada(0, { music: true }, { gerak: 'raka', dx: -1, sudut: -3, dur: 160 }),
          pada(300, jadi('raka', 'sl_raka_bosan'), { gerak: 'raka', dx: 1.5, sudut: 2, dur: 180 }),
          pada(870, jadi('raka', 'sl_raka'), { gerak: 'raka', dx: -6, sudut: 9, dur: 110 }, { move: 'pr', to: 46, toY: 89.5, dur: 430, ease: 'Cubic.easeOut', keepFacing: true }, { sfx: 'scratch', vol: 0.6 }),
          pada(1130, jadi('raka', 'sl_raka_senang'), { gerak: 'raka', dy: -1.2, sy: 1.05, dur: 110 }), pada(1250, { gerak: 'raka', dur: 120, ease: 'Quad.easeIn' }), pada(1390, { gerak: 'raka', sudut: 3, dur: 220 }),
          pada(1650, jadi('raka', 'sl_raka_haru'), { gerak: 'raka', dy: 1, sy: 0.95, dur: 220 }, kw('DIA *MEMOHON*'), { face: 'raka', dir: 'right' }),
          pada(1880, { gerak: 'raka', sudut: 4, dy: 0, dur: 230 }), pada(2130, { gerak: 'raka', sudut: -4, dy: 0.6, dur: 380 }),
          pada(2570, kw(''), cam([84, 63, 1.72], [74, 60, 1.12], 1150)),
          pada(3170, { gerak: 'raka', sudut: 3, dur: 300 }))),
      ], {
        clock: 'HARI 0', endPause: 0, camera: awalKam([[72, 82, 2.05], [66, 78, 1.2]]),
        props: [{ sprite: 'sl_kasur_depan', x: 38.4, y: 91.2, scale: 0.6, depth: 9 }, { id: 'pr', sprite: 'sl_buku_pr', x: v(66, 62), y: 102.5, scale: 1.8, depth: 8.5 }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: v(90, 82), y: 101, depth: 12, face: 'left', tenang: true }], awal: [jadi('raka', 'sl_raka_panik'), { gerak: 'pr', sy: 0.44, dur: 1 }],
      }),
      tempat('kamar_malam', [
        lanjut(
          pada(3800, cam([49, 39, 2.3], [36, 54, 1.2], 3300, 'Sine.easeOut')),
          pada(4140, { gerak: 'muka', sudut: -3, dur: 300 }),
          pada(4560, kw('SEKOLAH *LIBUR*'), { gerak: 'muka', sudut: 2, dy: -1, dur: 260 }),
          pada(5400, kw('')),
          pada(5620, U('muka', 'Sehari saja.', { lebar: 14, ...v({ ukuran: 24 }, { ukuran: 26 }) }), { gerak: 'muka', sudut: -5, dy: -1.6, dur: 160, ease: 'Back.easeOut' }, { sfx: 'pop' }),
          pada(5980, { gerak: 'muka', sudut: 4, dy: -0.6, dur: 220 }),
          [0, 1, 2].flatMap(i => pada(6240 + i * 55, { move: `bintang${i}`, to: 26.6 - i, toY: 25 - i * 0.6, dur: 400, ease: 'Sine.easeIn' }).concat(pada(6610 + i * 30, { hide: `bintang${i}`, dur: 90 }))),   // bintang jatuh: permohonannya didengar
          pada(6420, { gerak: 'muka', sudut: 0, dur: 260 })),
      ], {
        clock: 'HARI 0', endPause: 0, camera: awalKam([[50, 38, 2.08], [36, 52, 1.1]]),
        props: [{ id: 'muka', sprite: 'sl_raka_face_haru', x: v(68, 36), y: v(68, 104), scale: 0.6, depth: 12 }, ...[0.7, 0.45, 0.3].map((scale, i) => ({ id: `bintang${i}`, sprite: 'spark', x: 14.5, y: 17.5, scale, center: true, depth: 11 - i * 0.1, hidden: true }))],
      }),
      // HARI 1, pagi: gerbang digembok; spanduk masih digulung sampai "Libur satu tahun"
      tempat('gerbang_gembok', [
        L('p2-2',
          pada(60, kw('SENIN *PAGI*'), { move: 'raka', to: v(84, 86), dur: 1250 }),
          pada(1240, kw('')),
          pada(1370, { pop: 'gembok' }, { sfx: 'tick' }, cam([92, 77, 2.7], [92, 76, 1.75], 260, 'Cubic.easeOut')),
          pada(1560, { gerak: 'raka', dx: 2.6, sudut: 5, dur: 110 }), goyang('gembok', 1640, 5, 9, 95),
          pada(1900, { gerak: 'raka', dur: 160 }, jadi('raka', 'sl_raka_srg_bosan')),
          pada(1950, { move: 'm1', to: v(61, 66), dur: 1500 }, { move: 'm4', to: v(133, 127.5), dur: 1800 }),
          pada(2200, { gerak: 'gembok', sx: 0.55, sy: 0.55, dy: -3, dur: 160 }), pada(2380, { hide: 'gembok', dur: 80 }),
          pada(2330, jadi('raka', 'sl_raka_srg'), { gerak: 'raka', sudut: -8, dur: 220 }),
          pada(2500, { move: 'm2', to: v(80, 80.5), dur: 1700 }, { move: 'm3', to: v(115, 111.5), dur: 1900 }),
          pada(2890, cam([96, 48, 2.3], [96, 44, 1.12], 900)),
          pada(3300, { move: 'lastri', to: v(104, 100), dur: 1700 }, { move: 'dodo', to: v(121, 113), dur: 1400 }),
          pada(3450, kw('ADA *JAWABAN*')), goyang('gulung', 3500, 6, 1.6, 160),
          pada(4290, kw('AGAK *KEBANYAKAN*'), cam([96, 45, 2.6], [96, 43, 1.2], 1100)),
          goyang('gulung', 4600, 4, 1, 140),
          pada(5230, kw('')),
          pada(5550, { hide: 'gulung', dur: 50 }, { alpha: 'spanduk', to: 1, dur: 1 }, { gerak: 'spanduk', dur: 170, ease: 'Quad.easeOut' }, { sfx: 'success' }, { konfeti: 44 }, cam(...GERBANG, 300, 'Back.easeOut'), jadi('raka', 'sl_raka_srg_panik'), { gerak: 'raka', dur: 120 }),
          pada(5740, { gerak: 'spanduk', sy: 0.94, dy: -1.3, dur: 90 }), pada(5840, { gerak: 'spanduk', dur: 120 }),
          pada(5960, { sorak: ['m1', 'm3'], tinggi: 8, lama: 440 }), pada(6080, { sorak: ['dodo', 'm4'], tinggi: 9, lama: 410 }), pada(6240, jadi('raka', 'sl_raka_srg'), { sorak: ['raka', 'm2'], tinggi: 9, lama: 450 }),
          pada(6330, { sorak: 'lastri', sekali: true, tinggi: v(24, 26), lama: 1150, gantung: 3.5 }, { konfeti: 24 })),
      ], {
        transition: 'swipe', sapu: 460, clock: 'HARI 1', langit: 24, endPause: 0, camera: awalKam([[86, 77, 1.8], [84, 68, 1.12]]),
        props: [{ id: 'gembok', sprite: 'sl_gembok', x: 96, y: 74.5, scale: 1, depth: 7, hidden: true }, { id: 'gulung', sprite: 'sl_spanduk_gulung', x: 96, y: 40.8, scale: T, depth: 6 }, { ...SPANDUK, id: 'spanduk', alpha: 0 }],
        awal: [jadi('raka', 'sl_raka_srg_lesu'), { gerak: 'spanduk', sy: 0.2, dy: -18, dur: 1 }],
        actors: [
          { id: 'raka', sprite: 'sl_raka_srg', x: v(50, 62), y: v(98, 101), depth: 13, scale: v(T, 1.6) },
          { id: 'm1', sprite: 'sl_murid_a', x: -8, y: v(88, 86), depth: 10 }, { id: 'm2', sprite: 'sl_murid_b', x: -14, y: v(87, 85), depth: 9.9 }, { id: 'm3', sprite: 'sl_murid_c', x: 204, y: v(87, 85), depth: 9.9, face: 'left' }, { id: 'm4', sprite: 'sl_murid_d', x: 200, y: v(88, 86), depth: 10, face: 'left' },
          { id: 'lastri', sprite: 'sl_lastri', x: 206, y: v(103, 108), depth: 16, face: 'left', scale: v(T, 1.65) }, { id: 'dodo', sprite: 'sl_dodo', x: 214, y: v(101, 106), depth: 14, face: 'left', scale: v(T, 1.6) },
        ].map(a => ({ tenang: true, ...a })),
      }),
      // satu Indonesia ikut libur: murid berbalik pulang, kartu angka, rumah-rumah tidur lagi (kecuali rumah Naya)
      peta([
        potong(5500, L('p2-3',
          pada(560, kw('SE-INDONESIA *LIBUR*'), cam([84, 62, 1.18], [46, 56, 1.02], 1900)),
          pada(420, { move: 'w1', to: -8, dur: 3000 }), pada(900, { move: 'w2', to: 97, dur: 1700 }), pada(2620, { move: 'w2', toY: 118, to: 98, dur: 1900 }), pada(700, { move: 'w3', to: -10, dur: 3900 }),
          pada(620, { move: 'w4', to: v(200, 90), dur: v(4300, 2600) }), pada(1200, { move: 'w5', to: 99, dur: 1500 }), pada(2720, { move: 'w5', toY: 24, to: 98, dur: 2100 }),
          pada(3250, kw(''), { counter: 'MURID TERCATAT DI DAPODIK', value: '±40 JUTA', src: 'KEMENDIKDASMEN · FEB 2026', at: v([0.5, 0.3], [0.5, 0.24]), besar: v(1.6, 1.08) }),
          ...v([], pada(2650, cam([46, 56, 1], [140, 60, 1.02], 1650, 'Sine.easeInOut'))),
          pada(4450, { stiker: 'pulas', at: v([0.14, 0.66], [0.32, 0.7]), size: 0.8, life: 1300 }, { sfx: 'pop' }), pada(4640, { stiker: 'pulas', at: v([0.72, 0.62], [0.72, 0.72]), size: 0.7, life: 1200 }), pada(4830, { stiker: 'pulas', at: v([0.87, 0.7], [0.9, 0.84]), size: 0.75, life: 1000 }, { sfx: 'pop', vol: 0.7 }))),
      ], {
        transition: 'hard', clock: 'HARI 1', buang: [[44, 88], SKL], endPause: 0, camera: awalKam([[46, 62, 2.7], [44, 62, 1.7]]), props: sekolahPeta('buka', 'tutup'),
        actors: [['w1', 'a', 34, 69], ['w2', 'c', 50, 71], ['w3', 'd', 40, 72], ['w4', 'b', 56, 68], ['w5', 'a', 46, 67]].map(([id, k, x, y]) => ({ id, sprite: `sl_murid_${k}`, x, y, depth: 8 + y / 200, scale: 0.85, tenang: true })),
      }),
      // gerbang kosong: Naya dan jadwalnya, lalu menembus gerbang
      tempat('gerbang_libur', [
        lanjut(
          pada(6010, { tag: 'naya', text: 'NAYA, 16', color: TEAL }, { sfx: 'pop' }, cam([96, 84, 2.2], [96, 86, 1.3], 420, 'Cubic.easeOut')),
          pada(6660, kw('SI *RANKING SATU*'), { gerak: 'naya', sudut: -3, dy: -0.8, dur: 180 }),
          pada(7100, { gerak: 'naya', sudut: 3, dur: 200 }),
          pada(7420, kw(''), jadi('naya', 'sl_naya_srg_papan_panik'), { gerak: 'naya', dy: -2.4, sy: 1.05, dur: 110 }, { untag: 'naya' }), pada(7540, { gerak: 'naya', dur: 130, ease: 'Quad.easeIn' }),
          goyang('naya', 7800, 5, 2.5, 100),
          pada(8380, cam([112, 83, 2.25], [96, 78, 1.3], 260, 'Cubic.easeOut')),
          pada(8450, { pop: 'jadwal' }),
          pada(8800, U('naya', 'Terus jadwalku?', { lebar: v(9, 16) }), { gerak: 'naya', sudut: -4, dur: 160 }),
          pada(9250, { gerak: 'naya', sudut: 3, dur: 200 })),
        potong(900, L('p2-4',
          pada(0, buang('naya'), { hide: 'jadwal', dur: 150 }, { gerak: 'naya', sudut: 0, sy: 0.96, dur: 260 }, cam([96, 64, 5], [96, 66, 2.6], 900, 'Cubic.easeIn')))),
      ], {
        clock: 'HARI 1', langit: 24, endPause: 0, camera: awalKam([[96, 70, 1.42], [96, 74, 0.95]]),
        props: [{ id: 'jadwal', sprite: 'sl_papan_jadwal', x: v(130, 96), y: v(104, 81), scale: v(1.08, 0.78), depth: 20, hidden: true }],
        actors: [{ id: 'naya', sprite: 'sl_naya_srg', x: 96, y: v(100, 112), depth: 13, scale: v(T, 1.65), tenang: true }], awal: [jadi('naya', 'sl_naya_srg_papan_senang')],
      }),
      // lapangan: bel masuk dipukul seperti biasa. Lalu sepi: kamera menjauh pelan, tanpa stiker dan tanpa musik
      tempat('lapangan', [
        lanjut(
          pada(1200, { tag: 'jaya', text: 'PAK JAYA', color: TEAL }, { sfx: 'pop' }),
          pada(1900, { gerak: 'jaya', sy: 1.04, dy: -0.4, dur: 200 }), pada(2300, { gerak: 'jaya', dur: 200 }),
          pada(2770, { untag: 'jaya' }, { mug: 'sl_jaya_face_biasa', at: v([0.18, 0.45], [0.24, 0.3]), size: v(230, 150), life: 1050 }, { gerak: 'jaya', sudut: -3, dur: 160 }),
          pada(3150, { clock: 'HARI 1 · 07.00' }, { sfx: 'tick' }),
          pada(3700, jadi('jaya', 'sl_jaya_bel'), { gerak: 'jaya', sudut: 0, dur: 140 }, cam([94, 79, 2.6], [95, 70.5, 1.2], 700)),
          pada(3990, { gerak: 'jaya', dx: -1.8, sudut: -6, dur: 380, ease: 'Sine.easeOut' }),
          pada(4465, { gerak: 'jaya', dx: 0.6, sudut: 3, dur: 75, ease: 'Quad.easeIn' }, { music: false, dur: 200 }),
          pada(4545, { swap: 'jaya', to: 'sl_jaya_bel_1', dur: 0 }, { sfx: 'bel' }, { shake: 140 }, kw('*TENG!*')), deringBel(4545),
          pada(4900, { swap: 'jaya', to: 'sl_jaya_bel_0', dur: 0 }, { gerak: 'jaya', dur: 300 }),
          pada(5560, kw(''), jadi('jaya', 'sl_jaya'), { gerak: 'jaya', dur: 10 }),
          pada(5750, cam([96, 53.5, 1.03], [97, 62, 0.74], 3300)),
          pada(6300, { hadap: 'jaya', ke: 30 }), pada(7120, { hadap: 'jaya', ke: 170 }),
          pada(7500, { gerak: 'jaya', sy: 0.96, dur: 420, ease: 'Sine.easeInOut' })),
        ...v([], [{ clock: 'HARI 1' }]),   // 9:16: beri tempat untuk papan skor
        { skorMini: [0, 1], naik: 1, bunyi: 'tick' },
        napas(1500),
      ], {
        clock: 'HARI 1', langit: 30, endPause: 0, camera: awalKam([[94, 78, 2], [95, 74, 1.1]]),
        props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }],
        actors: [{ id: 'jaya', sprite: 'sl_jaya', x: 83.4, y: 96, depth: 12, tenang: true }],
      }),
    ] },
  ],
};
