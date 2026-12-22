// ============================================================
//  ANDAIKAN SEMUA ORANG BISA BACA PIKIRAN — Kampung Sukajujur
//  Suara SUDAH final (Gemini Charon): audio/baca-pikiran/*.mp3, teks persis = audio/baca-pikiran/lines.json.
//  Semua cue memakai `ms` = waktu pasti dari awal rekaman (diukur dari jeda, silencedetect), bukan perkiraan huruf.
//  Satu kalimat boleh melintasi adegan: caption { potong: ms } -> adegan baru -> { lanjut: true, cues: [{ ms }] }.
//  Awan ungu-putih = pikiran (`pikir`), kotak krem = ucapan (`ucap`). Ibu Dimas tidak tampil berbalon sebelum Bab 10.
// ============================================================
const SP = {
  'p1-1': 'Mulut Dimas bilang "biasa aja", tapi balon di kepalanya? "Jantung, tolong diam." Dan satu kelas membacanya.',
  'p1-2': 'Bohong tamat. Seminggu kemudian, satu kampung malah pakai helm foil.',
  'p1-3': 'Andaikan semua orang bisa baca pikiran, bohong atau sayang yang bocor duluan? Ayo kita lihat!',
  'p2-j': 'Sebelumnya Kampung Sukajujur aman-aman saja, karena semua orang menyimpan isi kepalanya di balik senyum sopan.',
  'p2-1': 'Dimas sudah tiga bulan naksir Salsa, anak paling kalem di kelas, dan baru berani sebatas pinjam penghapus. Padahal dia punya empat.',
  'p2-2': 'Ada juga Oyen, kucing gembul bermuka datar yang dicurigai semua orang menyimpan rahasia besar.',
  'p2-3': 'Suatu pagi, waktu Andi baru sampai di gapura, terdengar bunyi pop, dan di atas setiap kepala muncul balon pikiran.',
  'p2-4': 'Andi berlagak tenang padahal balonnya panik duluan, sedangkan rahasia besar Oyen akhirnya terbongkar. Ikan.',
  'p3-s': 'Cowok ini cuma mau menyapa teman yang dia taksir, tapi hari ini isi kepala semua orang bisa dibaca. Dan satu kelas siap menonton.',
  'p3-j': 'Korban pertamanya Dimas, yang berangkat sekolah sambil melatih satu kata paling sulit di dunia. Hai.',
  'p3-1': 'Kemarin dia masih bisa bilang "hai" dengan muka datar, dan konser besar di dadanya tidak kedengaran siapa-siapa.',
  'p3-2': 'Hari ini mulutnya tetap santai, tapi balonnya? "Jantung, tolong diam." Disusul "jangan lihat ke atas", dan otomatis satu kelas dongak semua.',
  'p3-3': 'Supaya aman, dia buru-buru menghitung perkalian di dalam kepala. Tiga kali tiga? Salsa.',
  'p3-4': 'Satu kelas ribut, Salsa menjawab "hai" dengan suara kalem, padahal di atas kuncirnya ada tulisan gemetar. "Kok dia senyum?"',
  'p3-5': 'Sayangnya Dimas sudah kabur, jadi yang tidak membaca balon itu justru satu-satunya orang yang perlu membacanya.',
  'p3-o': 'Siapa orang pertama yang bakal kamu hindari kalau besok balonmu muncul? Tulis inisialnya saja, nanti dia pasti merasa tersindir.',
  'p4-s': 'Di kelas ini menyontek tidak perlu menoleh, karena jawaban semua orang melayang di atas kepala. Dan justru di situ bencananya.',
  'p4-j': 'Dimas baru berani balik ke kelas setelah bel, dan di papan tulis sudah menunggu masalah baru. Ulangan dadakan.',
  'p4-1': 'Dulu menyontek butuh kode batuk, sekarang tinggal dongak. Tapi balon depan bilang lima, balon samping tujuh, dan yang mukanya paling yakin? "Kapan istirahat."',
  'p4-2': 'Karena semua menyontek semua, jawaban yang salah keliling kelas, pulang ke pemiliknya, lalu dipercaya karena banyak yang pakai.',
  'p4-3': 'Harapan terakhir tinggal Pak Guru, jadi satu kelas menatap ke atas kepalanya, mencari kunci jawaban, dan ketemunya cuma "ini caranya gimana".',
  'p4-4': 'Nilainya kompak empat puluh semua, dan tidak ada yang bisa protes, karena balonnya sudah mengaku duluan.',
  'p4-o': 'Kirim ke teman sebangkumu yang selalu kelihatan yakin waktu ulangan, karena sekarang kita tahu isi kepalanya. "Kapan istirahat."',
};

const VERT = typeof location !== 'undefined' && location.hash.split('--')[1] === 'v';
const R = x => x + 192;
const ORANYE = '#d9662b', UNGU = '#6a3fc0', CYAN = '#1f8f9f';
const SISI = [['PIKIRAN RAHASIA', ORANYE], ['PIKIRAN TERBUKA', UNGU]];
const TAGS = { tags: SISI.map(s => s[0]), tagColors: SISI.map(s => s[1]) };
const SIANG = VERT ? 'SIANG' : 'HARI 1 · SIANG';
const T = 1.5;                                                  // tokoh HD di adegan dekat: 1 sel tokoh = 1 sel latar

// ---------- pembantu langkah ----------
const cam = (x, y, z, zV = z, dur = 700, side) => ({ camera: { x, y: VERT && Array.isArray(y) ? y[1] : [].concat(y)[0], zoom: VERT ? zV : z }, dur, ease: 'Sine.easeInOut', ...(side ? { side } : {}) });
const pada = (ms, ...aksi) => aksi.map(a => { const { at, ...x } = a; return { ms, ...x, ...(at ? { at_: at } : {}) }; });   // satu waktu, beberapa aksi
const L = (id, ...cues) => ({ caption: SP[id], vo: id, speak: SP[id], cues: cues.flat() });
const potong = (ms, st) => ({ ...st, potong: ms });
const lanjut = (...cues) => ({ lanjut: true, cues: cues.flat() });
const B = (id, text, x = {}) => ({ pikir: id, text, ...x });
const U = (id, text, x = {}) => ({ ucap: id, text, ...x });
const buang = (p = [], u = []) => [...(p.length ? [{ pikir: p, hapus: true }] : []), ...(u.length ? [{ ucap: u, hapus: true }] : [])];
const jadi = (id, ex) => ({ swap: id, to: ex, dur: 0 });
const kecil = { ukuran: 2 };
const napas = ms => ({ wait: ms });                              // jeda baca balon punchline (bukan ruang hening: musik & gerak jalan terus)

// ---------- PETA KAMPUNG SUKAJUJUR (tempat pusat) ----------
const PETA = typeof BP_PETA !== 'undefined' ? BP_PETA : { map: {}, benda: [] };   // alat node (pace, vo-lines) tidak memuat sprite video ini
const tokohPeta = (k, x, y, o = {}) => ({ id: k, sprite: k === 'andi' ? 'andi' : `bp_${k}`, x, y, scale: 0.55, ...o });
const peta = (steps, o = {}) => ({
  transition: 'clouds', sky: 'map', map: PETA.map, noClouds: true, camera: o.camera || { x: 96, y: 56, zoom: 1.1 },
  props: PETA.benda.map(([sprite, x, y]) => ({ sprite, x, y })), actors: o.actors || [],
  steps, ...o, walkers: { n: o.walkers ?? 6, sprites: ['bp_siswa', 'bp_siswi', 'warga', 'warga2'], scale: 0.5 },
});

// ---------- RUANG KELAS ----------
// siswi 65 · Dimas 84 · Salsa 103 · siswa 122 · Pak Guru 162 (jarak 19 supaya keempat murid muat di 9:16). Meja menutupi kaki tokoh yang "duduk".
const kelasIsi = (dx = 0, s = '', o = {}) => ({
  props: [
    ...(o.tanpaSiswi ? [] : [{ sprite: 'bp_meja_siswa', x: 65 + dx, y: 101, scale: T, depth: 12 }]),
    ...[[103, 1], [122, 1], ...(o.mejaDimas ? [[84, 1]] : [])].map(([x]) => ({ sprite: 'bp_meja_siswa', x: x + dx, y: 101, scale: T, depth: 12 })),
    { sprite: 'bp_meja_guru', x: 164 + dx, y: 92, scale: T, depth: 9 },
  ],
  actors: [
    { id: 'siswi' + s, sprite: 'bp_siswi', x: 65 + dx, y: 92 },
    { id: 'salsa' + s, sprite: 'bp_salsa', x: 103 + dx, y: 92, face: 'left' },
    { id: 'siswa' + s, sprite: 'bp_siswa', x: 122 + dx, y: 92, face: 'left' },
    { id: 'guru' + s, sprite: 'bp_guru', x: 162 + dx, y: 78, face: 'left', depth: 8 },
    { id: 'dimas' + s, sprite: 'bp_dimas', x: 84 + dx, y: o.mejaDimas ? 92 : 94, depth: o.mejaDimas ? 11 : 13 },
  ].map(a => ({ scale: T, ...a })),
});
const kelas = (steps, o = {}) => { const k = kelasIsi(0, '', o); return { transition: 'hard', sky: 'image', bgImage: `bp_latar_${o.papan || 'kelas'}`, noClouds: true, props: k.props, actors: k.actors, steps, ...o }; };
const kelasBelah = (steps, o = {}) => {
  const a = kelasIsi(0, 'A', o), b = kelasIsi(192, 'B', o);
  return { transition: 'hard', sky: 'image', bgImage: `bp_latar_${o.papan || 'kelas'}`, bgImageB: `bp_latar_${o.papan || 'kelas'}`, split: true, focus: 'left', ...TAGS, noClouds: true,
    props: [...a.props, ...b.props], actors: [...a.actors, ...b.actors], steps, ...o };
};
const tempat = (latar, steps, o = {}) => ({ transition: 'hard', sky: 'image', bgImage: `bp_latar_${latar}`, noClouds: true, steps, ...o, actors: (o.actors || []).map(a => ({ scale: T, y: 97, ...a })) });
const muka = (id, ...ex) => ex.map(([a, e]) => jadi(a + id, `bp_${a}_${e}`));
const seisi = (s = '') => ['siswi', 'salsa', 'siswa', 'guru'].map(k => k + s);

const STORY = {
  title: 'Andaikan Semua Orang Bisa Baca Pikiran',
  hd: true, pikiran: true, vSwap: true, bigTags: true, vLow: true, vGeser: 0.06, vTeks: 0.76, awanCepat: true, chapterCards: false,
  captionStyle: 'keyword', sfx: true, audioDir: 'audio/baca-pikiran', endPause: 350, sisi: SISI,
  chapters: [
    // ================= BAB 1 — HOOK =================
    {
      id: 'bab-1', title: 'Hook', short: false,
      scenes: [
        kelas([
          { together: [
            L('p1-1',
              pada(0, cam(84, [66, 72], 2, 1.6, 2100)),
              pada(970, { jump: 'dimas', height: 2 }),
              pada(2150, B('dimas', 'JANTUNG...', { gaya: 'getar' })),
              pada(3430, B('dimas', 'JANTUNG TOLONG DIAM', { gaya: 'getar', kejut: true }), { jump: 'dimas', times: 3, height: 1.5 }),
              pada(4390, { shake: 260 }),
              pada(5500, cam(94, [62, 66], 1.3, 0.7, 500)),
              pada(5750, ...buang([], ['dimas']), { dongak: seisi(), ke: 'dimas', lama: 2600 }, { sfx: 'notif', vol: 0.5 }),
              pada(6450, jadi('dimas', 'bp_dimas_panik'), { stiker: 'malu', at: VERT ? [0.8, 0.74] : [0.2, 0.3], life: 1400 })),
          ] },
          potong(2560, L('p1-2',
            pada(0, ...(VERT ? buang(['dimas']) : []), { stiker: 'ketahuan', at: [0.5, VERT ? 0.19 : 0.17], size: VERT ? 2.1 : 2.2, life: 2600, cap: true }, cam(82, [64, 74], 1.7, 1.2, 1300), jadi('dimas', 'bp_dimas_panik')),
            pada(910, { kw: '*BOHONG* TAMAT' }),
            pada(1610, { clock: 'HARI', from: 1, to: 7, dur: 700 }))),
        ], { camera: { x: 84, y: VERT ? 72 : 66, zoom: VERT ? 1.5 : 1.8 }, clock: 'HARI 1', endPause: 0,
          awal: [...muka('', ['dimas', 'tenang']), { pikir: 'dimas', gaya: 'getar', diam: true }, U('dimas', 'Hai, biasa aja kok.')] }),
        tempat('gang', [
          lanjut(
            pada(2600, cam(104, [66, 62], 1.35, 0.6, 900)),
            pada(3560, { siluet: ['gito', 'salsa', 'wati'], on: false }, { kilat: 160 }, { sfx: 'stamp', vol: 0.6 },
              ...['gito', 'salsa', 'wati'].map((k, i) => ({ pikir: k, gaya: 'kosong', ukuran: 2, diam: i > 0 })), ...['gito', 'salsa', 'wati'].map(k => ({ jump: k, height: 3 }))),
            pada(4250, B('oyen', 'IKAN', { ukuran: 3 }))),
          napas(650),
        ], { camera: { x: 96, y: VERT ? 72 : 62, zoom: VERT ? 0.8 : 1.6 }, clock: 'HARI 7', endPause: 0, awal: [...['gito', 'salsa', 'wati'].map(k => jadi(k, `bp_${k}_foil_panik`)), { siluet: ['gito', 'salsa', 'wati'] }],
          actors: [{ id: 'gito', sprite: 'bp_gito', x: 76 }, { id: 'salsa', sprite: 'bp_salsa', x: 95 }, { id: 'wati', sprite: 'bp_wati', x: 114, face: 'left' }]
            , props: [{ id: 'oyen', sprite: 'bp_oyen_duduk', x: 132, y: 101, scale: 1.15, depth: 12 }] }),
        peta([
          L('p1-3',
            pada(0, { bigHook: 'ANDAIKAN BISA BACA PIKIRAN', chips: [['BOHONG', ORANYE], ['atau'], ['SAYANG?', CYAN]], chipsAt: [2080, 2300, 2450], dim: 0.35, size: VERT ? 44 : 48, dur: 2950 }, cam(112, 48, 1.5, 1.2, 3300)),
            pada(3460, cam(132, [42, 40], 3, 2, 420)),
            pada(3850, U('andi', 'Ayo kita lihat!'), { jump: 'andi', times: 2, height: 4 }),
            pada(4420, B('andi', 'AKU DEG-DEGAN', { gaya: 'getar' }))),
          napas(560),
        ], { transition: 'swipe', walkers: 0, camera: { x: 80, y: 60, zoom: 1.05 }, clock: 'HARI 7', actors: [tokohPeta('andi', 132, 48, { scale: 0.7 }), tokohPeta('dimas', 112, 60), tokohPeta('salsa', 80, 60), tokohPeta('gito', 60, 62)] }),
      ],
    },
    // ================= BAB 2 — KAMPUNG SUKAJUJUR =================
    {
      id: 'bab-2', title: 'Kampung Sukajujur', short: false,
      scenes: [
        peta([
          potong(3950, L('p2-j',
            pada(0, { clock: 'HARI', from: 7, to: 0, dur: 650 }),
            pada(500, cam(132, [24, 24], 2.3, 1.7, 700)),
            pada(1500, { move: 'salsa', to: 86, dur: 1500 }, { move: 'dimas', to: 108, dur: 1500 }),
            pada(1750, cam(97, [58, 56], 2.4, 1.8, 900)),
            pada(2920, { sisi: 'A' }, { jump: 'dimas', height: 3 }, { jump: 'salsa', height: 3 }),
            pada(3300, { hadap: ['dimas'], ke: 'salsa' }))),
        ], { camera: { x: 96, y: 54, zoom: 1 }, clock: 'HARI 7', endPause: 0, walkers: 8, actors: [tokohPeta('salsa', 64, 60), tokohPeta('dimas', 130, 60, { face: 'left' })] }),
        tempat('warung', [
          { together: [U('wati', 'Santai saja, Nak.'), lanjut(
            pada(4100, { move: 'gito', to: 78, dur: 750 }, { tag: 'gito', text: 'PAK RT GITO', color: '#2f6bb0' }, cam(94, [66, 74], 1.55, 1.25, 1500)),
            pada(5050, ...buang([], ['wati']), U('gito', 'Mari kita bersatu!'), { jump: 'gito', height: 3 }))] },
          napas(900),
        ], { sisi: 'A', clock: 'HARI 0', camera: { x: 100, y: VERT ? 74 : 66, zoom: VERT ? 1 : 1.75 },
          actors: [{ id: 'wati', sprite: 'bp_wati', x: 108, tag: 'BU WATI', tagColor: '#a04a78', face: 'left' }, { id: 'gito', sprite: 'bp_gito', x: 52 }],
          props: [{ sprite: 'bp_konter', x: 142, y: 104, scale: 1.1, depth: 9 }, { sprite: 'bp_etalase', x: 164, y: 84, scale: 1.1, depth: 9 }] }),
        kelas([
          { together: [...muka('', ['dimas', 'senang']), { tag: 'dimas', text: 'DIMAS, 17', color: '#2f6bb0' },
            L('p2-1',
              pada(250, { pikir: 'dimas', hapus: true }, cam(84, [66, 74], 1.9, 1.5, 1400)),
              pada(1650, cam(102, [66, 74], 2, 1.6, 500), { tag: 'salsa', text: 'SALSA, 17', color: '#1f8f9f' }),
              pada(2350, { hadap: 'salsa', ke: 'dimas' }, { jump: 'salsa', height: 2 }),
              pada(3620, cam(92, [66, 74], 1.8, 1.4, 500), jadi('dimas', 'bp_dimas_tenang'), { untag: ['dimas', 'salsa'] }),
              pada(4650, U('dimas', 'Pinjam penghapus, ya?')),
              pada(5400, { jump: 'salsa', height: 2 }),
              pada(5900, ...buang([], ['dimas']), cam(84, [66, 74], 2.1, 1.7, 500)),
              ...[6150, 6400, 6650, 6910].map((ms, i) => pada(ms, { kw: `PENGHAPUS *KE-${i + 1}*` }, { sfx: 'pop', vol: 0.8 }, ...(i === 3 ? [jadi('dimas', 'bp_dimas_senang'), { jump: 'dimas', height: 3 }] : []))))] },
          { kw: 'PENGHAPUS *KE-4*' }, napas(550), { kw: '' },
        ], { transition: 'swipe', sisi: 'A', clock: 'HARI 0', camera: { x: 78, y: VERT ? 74 : 66, zoom: VERT ? 1.3 : 1.6 } }),
        tempat('gang', [
          { together: [L('p2-2',
            pada(0, { move: 'oyen', to: 96, dur: 1050 }),
            pada(1300, jadi('oyen', 'bp_oyen_duduk'), cam(97, [74, 80], 2.1, 1.5, 700)),
            pada(1800, { mug: 'bp_oyen_face_datar', at: VERT ? [0.5, 0.8] : [0.8, 0.36], name: 'DATAR', color: '#f7c58a', life: 1700 }),
            pada(2550, { hadap: ['gito', 'siswi'], ke: 'oyen' }, jadi('gito', 'bp_gito_curiga'), jadi('siswi', 'bp_siswi_curiga'), cam(96, [68, 76], 1.6, 1, 700)),
            pada(3650, { music: false }, { sfx: 'buzz', vol: 0.35 }, cam(96, [83, 82], 2.2, 1.25, 1300)),
            pada(4120, { kw: 'RAHASIA *BESAR?*' }))] },
          { music: true },
        ], { sisi: 'A', clock: 'HARI 0', camera: { x: 88, y: VERT ? 76 : 70, zoom: VERT ? 1.1 : 1.7 },
          actors: [{ id: 'gito', sprite: 'bp_gito', x: VERT ? 78 : 66 }, { id: 'siswi', sprite: 'bp_siswi', x: VERT ? 115 : 126, face: 'left' }, { id: 'oyen', sprite: 'bp_oyen', x: 40, y: 101, scale: 1.15, depth: 12, tag: 'OYEN', tagColor: '#d9662b' }] }),
        peta([
          { kw: '' }, L('p2-3',
            pada(100, cam(132, [32, 32], 2.4, 1.7, 1000)),
            pada(800, { move: 'andi', to: 132, toY: 40, dur: 1600 }),
            pada(2500, cam(110, [46, 48], 1.9, 1.35, 700)),
            pada(3360, { kilat: 320 }, { sfx: 'pop', vol: 1 }, { shake: 160 }),
            ...[['salsa', 'tidur', 3480], ['dimas', 'hati', 3850], ['gito', 'uang', 4150], ['wati', 'nasi', 4450], ['andi', 'tanya', 4750]].map(([k, ikon, ms]) => pada(ms, { pikir: k, ikon, ukuran: 2, dx: k === 'salsa' ? -16 : 0 }, { jump: k, height: 3 })),
            pada(5120, { sisi: 'B' }, cam(108, [48, 50], 1.7, 1.1, 900))),
          napas(450),
        ], { transition: 'swipe', sisi: 'A', clock: 'HARI 1', camera: { x: 100, y: 50, zoom: 1.2 }, walkers: 0,
          actors: [tokohPeta('andi', 132, 6), tokohPeta('dimas', 118, 62), tokohPeta('salsa', 86, 61), tokohPeta('gito', 132, 71, { face: 'left' }), tokohPeta('wati', 102, 50)] }),
        peta([
          { together: [U('andi', 'Wah, menarik ya.'), potong(2600, L('p2-4',
            pada(0, cam(132, [38, 40], 3.2, 2.2, 700)),
            pada(400, { mug: 'bp_andi_face_tenang', at: VERT ? [0.8, 0.62] : [0.82, 0.5], name: 'SOK TENANG', color: '#9fe3ea', life: 1300 }),
            pada(1750, B('andi', 'MAU PULANG', { gaya: 'getar' }), { jump: 'andi', times: 2, height: 2 })))] },
        ], { transition: 'hard', sisi: 'B', clock: 'HARI 1', camera: { x: 130, y: 42, zoom: VERT ? 1.8 : 2.6 }, walkers: 0, endPause: 0, actors: [tokohPeta('andi', 132, 48, { scale: 0.7 })] }),
        tempat('gang', [
          { pikir: 'oyen', gaya: 'kosong', ukuran: 2 },
          lanjut(
            pada(2700, cam(97, [74, 80], 2.2, 1.2, 1500)),
            pada(3500, { dongak: ['gito', 'siswi'], ke: 'oyen', lama: 1500 }),
            pada(4300, { mug: 'bp_oyen_face_datar', at: VERT ? [0.5, 0.8] : [0.8, 0.34], name: 'OYEN', color: '#f7c58a', life: 700 }),
            pada(4700, { music: false }),
            pada(5210, B('oyen', 'IKAN', { ukuran: 4 }), { music: true }),
            pada(5600, { stiker: 'ngakak', at: VERT ? [0.8, 0.76] : [0.82, 0.32], life: 1500 })),
          napas(560),
        ], { sisi: 'B', clock: 'HARI 1', camera: { x: 97, y: VERT ? 76 : 70, zoom: VERT ? 1 : 1.6 }, props: [{ id: 'oyen', sprite: 'bp_oyen_duduk', x: 97, y: 101, scale: 1.15, depth: 12 }],
          actors: [{ id: 'gito', sprite: 'bp_gito', x: VERT ? 78 : 66 }, { id: 'siswi', sprite: 'bp_siswi', x: VERT ? 115 : 126, face: 'left' }] }),
      ],
    },
    // ================= BAB 3 — SATU KATA: HAI =================
    {
      id: 'bab-3', title: 'Satu kata: hai',
      scenes: [
        { only: 'long', ...peta([
          L('p3-j',
            pada(150, { move: 'dimas', to: 172, toY: 60, dur: 500 }),
            pada(700, { move: 'dimas', to: 74, toY: 60, dur: 4600, follow: 4 }),
            pada(1930, { pikir: 'dimas', ikon: 'hati', ukuran: 2 }),
            pada(4020, { untag: 'dimas' }, B('dimas', 'AYO BISA')),
            pada(5400, cam(74, [52, 52], 3.4, 2.4, 650)),
            pada(6130, ...buang(['dimas']), U('dimas', 'Hai. Hai? Haaai.', { lebar: 16 }), { jump: 'dimas', times: 2, height: 3 })),
          napas(750),
        ], { sisi: 'B', clock: 'HARI 1', camera: { x: 168, y: 52, zoom: VERT ? 1.8 : 2.4 }, actors: [tokohPeta('dimas', 172, 52, { scale: 0.65, tag: 'DIMAS', tagColor: '#2f6bb0' }), tokohPeta('oyen', 116, 62, { scale: 0.5 })] }) },
        { only: 'short', ...kelas([
          { together: [...muka('', ['dimas', 'tenang']), L('p3-s',
            pada(0, { kw: 'CUMA MAU *MENYAPA*' }, { move: 'dimas', to: 88, dur: 600 }),
            pada(760, jadi('dimas', 'bp_dimas_tenang'), U('dimas', 'Hai.')),
            pada(2310, { kw: '' }, { pikir: 'dimas', gaya: 'kosong' }, { sfx: 'notif', vol: 0.5 }),
            pada(3600, ...buang([], ['dimas']), B('dimas', 'ADUH ADUH ADUH', { gaya: 'getar' }), { jump: 'dimas', times: 3, height: 1.5 }),
            pada(5350, cam(94, [62, 66], 1.3, 0.7, 500)),
            pada(5650, { dongak: seisi(), ke: 'dimas', lama: 2200 }),
            pada(6560, jadi('dimas', 'bp_dimas_panik'), { stiker: 'panik', at: VERT ? [0.8, 0.74] : [0.2, 0.32], life: 1200 }))] },
        ], { sisi: 'B', clock: 'HARI 1', camera: { x: 84, y: VERT ? 72 : 66, zoom: VERT ? 1.5 : 1.9 } }) },
        kelasBelah([
          ...muka('A', ['dimas', 'tenang']), ...muka('B', ['dimas', 'tenang']),
          L('p3-1',
            pada(100, cam(88, [66, 74], 1.9, 1.5, 900)),
            pada(1370, U('dimasA', 'Hai, biasa aja kok.')),
            pada(1930, { mug: 'bp_dimas_face_tenang', at: VERT ? [0.8, 0.8] : [0.16, 0.36], name: 'MUKA DATAR', color: '#9fd0ff', life: 1200 }),
            pada(3190, ...buang([], ['dimasA']), cam(84, [76, 82], 3.1, 2.4, 350), { kw: '*DUG* DUG *DUG*' }, { sfx: 'stamp', vol: 0.35 }, { shake: 120 }),
            ...[3600, 4000, 4400].map((ms, i) => pada(ms, { camera: { x: 84, y: VERT ? 82 : 76, zoom: (VERT ? 2.4 : 3.1) * (i % 2 ? 1 : 1.1) }, dur: 150 }, { sfx: 'stamp', vol: 0.35 }, { shake: 100 })),
            pada(4620, { kw: '' }, cam(94, [64, 74], 1.3, 0.85, 600)),
            pada(5000, { jump: 'siswiA', height: 2 })),
          { together: [{ clock: 'HARI 1' }, { focus: VERT ? 'right' : 'both', dur: 450 }, cam(R(84), [66, 74], 1, 1.4, 0, 'right'), cam(84, [66, 74], 1, 1, 0),
            L('p3-2',
              pada(560, U('dimasB', 'Hai, biasa aja kok.'), ...(VERT ? [] : [U('dimasA', 'Hai, biasa aja kok.')])),
              pada(1980, { focus: 'right', dur: 380 }, cam(R(84), [66, 68], 1.9, 1.35, 500, 'right'), { pikir: 'dimasB', gaya: 'getar' }),
              pada(3240, B('dimasB', 'JANTUNG TOLONG DIAM', { gaya: 'getar', kejut: true }), { jump: 'dimasB', times: 2, height: 2 }),
              pada(4700, ...buang([], ['dimasB'])),
              pada(5490, B('dimasB', 'JANGAN LIHAT ATAS', { gaya: 'getar', kejut: true }), { shake: 160 }),
              pada(7100, cam(R(94), [62, 66], 1.3, 0.7, 500, 'right')),
              pada(7700, { dongak: seisi('B'), ke: 'dimasB', lama: 2300, jeda: 60 }, { sfx: 'notif', vol: 0.5 }),
              pada(8250, jadi('dimasB', 'bp_dimas_panik'), { stiker: 'malu', at: VERT ? [0.8, 0.74] : [0.2, 0.32], life: 1300 }))] },
          napas(350),
          L('p3-3',
            pada(0, { pikir: 'dimasB', gaya: 'kosong' }, cam(R(84), [66, 74], 1.7, 1.3, 700, 'right')),
            pada(1750, B('dimasB', '2 x 2 = 4')),
            pada(2500, B('dimasB', '2 x 2 = 4', { gaya: 'bocor', diam: true }), { sfx: 'tetes', vol: 0.7 }),
            pada(3360, B('dimasB', '3 x 3 = ?', { gaya: 'bocor' }), cam(R(84), [66, 74], 2.1, 1.8, 1900, 'right')),
            pada(4450, { music: false }),
            pada(5370, B('dimasB', '3 x 3 = SALSA', { gaya: 'getar', kejut: true, lebar: 7 }), { music: true }, { jump: 'salsaB', height: 4 }),
            pada(5650, { stiker: 'ketahuan', at: VERT ? [0.5, 0.78] : [0.8, 0.3], size: 1.7, life: 1500, cap: true })),
          napas(900),
          { together: [...buang(['dimasB']), ...muka('B', ['siswa', 'senang'], ['siswi', 'senang']), cam(R(VERT ? 138 : 110), [62, 70], 1.3, 0.75, 500, 'right'),
            L('p3-4',
              pada(80, ...['siswaB', 'siswiB'].map(k => ({ jump: k, times: 3, height: 4 })), { sfx: 'notif', vol: 0.4 }),
              pada(300, B('guruB', 'LANJUTANNYA MANA?')),
              pada(2100, cam(R(100), [66, 68], 1.9, 1.35, 450, 'right'), ...buang(['guruB'])),
              pada(2370, U('salsaB', 'Hai.')),
              pada(4100, cam(R(104), [66, 66], 2.3, 1.6, 700, 'right')),
              pada(4900, { pikir: 'salsaB', gaya: 'getar' }, jadi('salsaB', 'bp_salsa_tenang')),
              pada(6000, { shake: 120 }),
              pada(7080, ...buang([], ['salsaB']), B('salsaB', 'KOK DIA SENYUM?!', { gaya: 'getar', kejut: true }), jadi('salsaB', 'bp_salsa_panik')))] },
          napas(700),
          potong(4450, L('p3-5',
            pada(0, cam(R(94), [62, 66], 1.3, 0.75, 700, 'right'), { jump: 'dimasB', height: 4 }),
            pada(900, jadi('dimasB', 'bp_dimas_lari'), { move: 'dimasB', to: R(14), dur: 1100 }),
            pada(2100, { hide: 'dimasB', dur: 60 }),
            pada(2450, { hadap: ['guruB', 'siswaB', 'siswiB'], ke: 'salsaB' }, { dongak: ['guruB', 'siswaB', 'siswiB'], ke: 'salsaB', lama: 800 }),
            pada(3650, { hadap: ['guruB', 'salsaB', 'siswaB', 'siswiB'], ke: R(10) }, { sfx: 'jangkrik', vol: 0.5 }, cam(R(76), [66, 68], 1.4, 0.8, 700, 'right')))),
        ], { clock: 'HARI 0', camera: { x: 84, y: VERT ? 74 : 66, zoom: VERT ? 1.3 : 1.6 }, cameraB: { x: R(84), y: VERT ? 74 : 66, zoom: VERT ? 1.3 : 1 }, endPause: 0 }),
        tempat('gang', [
          lanjut(
            pada(4650, B('dimas', 'PASTI DIBENCI', { gaya: 'getar' }), { jump: 'dimas', times: 2, height: 2 })),
          { skorMini: [1, 0], naik: 0 }, napas(800),
        ], { sisi: 'B', clock: 'HARI 1', skorMini: [0, 0], awal: [jadi('dimas', 'bp_dimas_panik')], camera: { x: 100, y: VERT ? 74 : 66, zoom: VERT ? 1.5 : 1.9 }, actors: [{ id: 'dimas', sprite: 'bp_dimas', x: 100 }], props: [{ sprite: 'bp_oyen_duduk', x: VERT ? 117 : 128, y: 101, scale: 1.15, depth: 12, flip: true }] }),
        { only: 'short', ...tempat('gang', [
          { together: [jadi('andi', 'bp_andi_tenang'), L('p3-o',
            pada(0, { jump: 'andi', height: 4 }, cam(96, [76, 74], 2, 1.6, 2200)),
            pada(1000, U('andi', 'Siapa, ya?')),
            pada(2250, { pikir: 'andi', gaya: 'kosong' }),
            pada(2900, B('andi', 'BANYAK SEKALI', { gaya: 'getar' }), ...buang([], ['andi']), jadi('andi', 'bp_andi_panik')),
            pada(3500, { kw: 'TULIS *INISIALNYA*' }),
            pada(4600, { stiker: 'curiga', at: VERT ? [0.82, 0.84] : [0.8, 0.5], life: 1500 }))] },
          napas(500),
        ], { sisi: 'B', clock: 'HARI 1', camera: { x: 96, y: VERT ? 74 : 66, zoom: VERT ? 1.3 : 1.6 }, actors: [{ id: 'andi', sprite: 'andi', x: 96 }], props: [{ sprite: 'bp_oyen_duduk', x: 118, y: 101, scale: 1.15, depth: 12, flip: true }] }) },
      ],
    },
    // ================= BAB 4 — ULANGAN DADAKAN =================
    {
      id: 'bab-4', title: 'Ulangan dadakan',
      scenes: [
        { only: 'long', ...peta([
          potong(1800, L('p4-j',
            pada(0, { move: 'dimas', to: 36, toY: 46, dur: 1700 }, { pikir: 'dimas', ikon: 'tanya' }, cam(44, [46, 46], 2.8, 2, 1500)))),
        ], { sisi: 'B', clock: SIANG, skorMini: [1, 0], camera: { x: 58, y: 52, zoom: VERT ? 1.7 : 2.2 }, endPause: 0, actors: [tokohPeta('dimas', 64, 60, { scale: 0.65 })] }) },
        { only: 'long', ...kelas([
          { together: [...muka('', ['guru', 'senang']), { sfx: 'notif' }, lanjut(
            pada(1900, { move: 'dimas', to: 84, dur: 1200 }),
            pada(2600, cam(98, [50, 54], 1.35, 0.8, 800)),
            pada(3750, jadi('dimas', 'bp_dimas_panik'), { pikir: 'dimas', ikon: 'tanya', ukuran: 2 }),
            pada(4900, ...buang(['dimas']), cam(98, [47, 48], 1.45, 1, 500)),
            pada(5530, { latar: 'bp_latar_kelas_ulangan' }, { kilat: 120 }, { shake: 220 }, { sfx: 'stamp', vol: 0.7 })) ] },
          { together: [cam(VERT ? 148 : 132, [60, 70], 1.6, 0.9, 450), U('guru', 'Simpan bukunya.')] },
          { stiker: 'panik', at: VERT ? [0.2, 0.76] : [0.2, 0.34], life: 700 }, napas(350),
        ], { endPause: 100, sisi: 'B', clock: SIANG, skorMini: [1, 0], mejaDimas: true, papan: 'kelas_soal', camera: { x: 74, y: VERT ? 74 : 64, zoom: VERT ? 0.9 : 1.5 } }) },
        { only: 'short', ...kelas([
          { together: [...muka('', ['dimas', 'tenang']), L('p4-s',
            pada(0, { kw: '*TANPA* MENOLEH' }, cam(94, [54, 57], 1.3, 0.66, 1800), { dongak: 'dimas', ke: 'siswi', lama: 1900 }),
            pada(2600, { kw: '' }),
            pada(2950, B('salsa', 'X = 7', { ...kecil, dx: -22 }), { dongak: 'dimas', ke: 'salsa', lama: 1500 }), pada(3700, B('siswa', 'X = ?', { ...kecil, dx: 14 })),
            pada(5220, { stiker: 'panik', at: VERT ? [0.5, 0.82] : [0.12, 0.42], size: 1.3, life: 1700 }, jadi('dimas', 'bp_dimas_panik')),
            pada(6000, { hujanKertas: 4, key: 'bp_kertas_ulangan' }))] },
          napas(300),
        ], { awal: [jadi('dimas', 'bp_dimas_tenang'), B('siswi', 'X = 5', { ...kecil, diam: true })], sisi: 'B', clock: SIANG, mejaDimas: true, papan: 'kelas_ulangan', note: 'nilai & angka = ilustrasi', camera: { x: 94, y: VERT ? 57 : 55, zoom: VERT ? 0.66 : 1.2 } }) },
        kelasBelah([
          ...['A', 'B'].flatMap(s => muka(s, ['dimas', 'tenang'])),
          L('p4-1',
            pada(0, { hadap: 'dimasA', ke: 'siswaA' }, cam(VERT ? 103 : 104, [66, 74], 1.6, 1.1, 1000)),
            pada(550, U('siswaA', 'Uhuk. Uhuk uhuk.'), { jump: 'siswaA', times: 3, height: 2 }),
            pada(1850, { focus: 'right', dur: 380 }, cam(R(VERT ? 75 : 86), [66, 74], 1.6, 1.6, 400, 'right')),
            pada(2300, { dongak: 'dimasB', ke: 'siswiB', lama: 2200 }),
            pada(3490, cam(R(VERT ? 75 : 84), [66, 74], 1.5, 1.7, 500, 'right')),
            pada(4500, B('siswiB', 'X = 5', kecil)),
            pada(5300, { dongak: 'dimasB', ke: 'salsaB', lama: 1200 }, ...(VERT ? [cam(R(84), 72, 1.1, 1.1, 420, 'right')] : [])),
            pada(5830, B('salsaB', 'X = 7', kecil)),
            pada(6560, cam(R(122), [66, 74], 2, 1.6, 600, 'right'), jadi('siswaB', 'bp_siswa_senang')),
            pada(7100, ...buang(['siswiB', 'salsaB']), { jump: 'siswaB', times: 2, height: 2 }, { pikir: 'siswaB', gaya: 'kosong' }),
            pada(8120, B('siswaB', 'KAPAN ISTIRAHAT?', { kejut: true }))),
          napas(750),
          { together: [...buang(['siswaB', 'siswiB', 'salsaB']), cam(R(94), [64, 60], 1.3, 0.62, 600, 'right'),
            L('p4-2',
              pada(100, { hadap: 'siswiB', ke: 'dimasB' }, { dongak: 'dimasB', ke: 'siswaB', lama: 700 }),
              pada(700, { dongak: ['siswaB', 'salsaB'], ke: 'siswiB', lama: 700, jeda: 200 }),
              ...(VERT ? [[1650, 112, 1.6], [2980, 75, 1.6], [3680, 99, 1.6], [5250, 94, 0.62, 60]].map(([ms, x, z, y = 74]) => pada(ms, cam(R(x), y, z, z, 380, 'right'))) : []).flat(),   // 9:16: dekati 2 murid bergantian
              pada(1930, B('salsaB', 'X = 7', kecil)),
              pada(2700, B('siswaB', 'X = 7', { ...kecil, dari: 'salsaB' }), ...buang(['salsaB'])),
              pada(3050, B('dimasB', 'X = 7', { ...kecil, dari: 'siswaB' }), ...buang(['siswaB'])),
              pada(3400, B('siswiB', 'X = 7', { ...kecil, dari: 'dimasB' }), ...buang(['dimasB'])),
              pada(3750, B('salsaB', 'X = 7', { ...kecil, dari: 'siswiB' }), ...buang(['siswiB'])),
              pada(4350, B('salsaB', 'OH BENAR, TUJUH'), jadi('salsaB', 'bp_salsa_senang')),
              pada(5500, B('salsaB', 'X = 7', kecil), ...['siswiB', 'dimasB', 'siswaB'].map(k => B(k, 'X = 7', kecil)), ...['siswiB', 'dimasB', 'siswaB'].map(k => ({ jump: k, height: 3 }))))] },
          { together: [...buang(['siswiB', 'dimasB', 'siswaB', 'salsaB']), cam(R(VERT ? 150 : 140), [58, 64], 1.5, 0.8, 700, 'right'),
            L('p4-3',
              pada(1000, U('guruB', 'Waktu tinggal sedikit.', { lebar: 13 }), jadi('guruB', 'bp_guru_tenang')),
              pada(2550, { dongak: ['siswaB', 'salsaB', 'dimasB', 'siswiB'], ke: 'guruB', lama: 6500, jeda: 120 }),
              pada(3750, cam(R(152), [58, 56], 1.9, 1.1, 900, 'right')),
              pada(4960, ...buang([], ['guruB']), { pikir: 'guruB', gaya: 'kosong' }),
              pada(6700, cam(R(158), [58, 54], 2.2, 1.4, 900, 'right')),
              pada(7780, B('guruB', 'INI CARANYA GIMANA?', { kejut: true }), jadi('guruB', 'bp_guru_panik')),
              pada(8500, { stiker: 'ngakak', at: VERT ? [0.2, 0.76] : [0.26, 0.5], life: 1500 }))] },
          napas(700),
          { together: [...buang(['guruB']), ...muka('B', ['siswi', 'panik'], ['dimas', 'panik'], ['salsa', 'panik'], ['siswa', 'panik'], ['guru', 'tenang']), cam(R(94), [64, 60], 1.3, 0.62, 500, 'right'), { hujanKertas: 10, key: 'bp_kertas_ulangan' },
            L('p4-4',
              pada(1300, { kw: 'NILAI *40* SEMUA' }, { sfx: 'stamp', vol: 0.8 }, { shake: 200 }),
              pada(2700, { kw: '' }, cam(R(120), [66, 66], 1.9, 1.35, 600, 'right')),
              pada(3550, U('siswaB', 'Pak, saya-')),
              pada(4750, B('siswaB', 'SAYA NYONTEK', { gaya: 'getar', kejut: true })),
              pada(5150, { stiker: 'ketahuan', at: VERT ? [0.5, 0.78] : [0.15, 0.3], size: VERT ? 1.7 : 1.4, life: 1900, cap: true }))] },
          { skorMini: [1, 1], naik: 1 }, napas(800),
        ], { clock: SIANG, skorMini: [1, 0], mejaDimas: true, papan: 'kelas_ulangan', note: 'nilai & angka = ilustrasi', camera: { x: 96, y: VERT ? 74 : 64, zoom: VERT ? 0.8 : 1.4 }, cameraB: { x: R(90), y: VERT ? 74 : 64, zoom: VERT ? 0.8 : 1.4 } }),
        { only: 'short', ...kelas([
          { together: [...muka('', ['siswa', 'senang'], ['dimas', 'tenang']), L('p4-o',
            pada(0, { kw: 'KIRIM KE *DIA*' }, cam(122, [66, 74], 2, 1.6, 1800)),
            pada(1950, { jump: 'siswa', times: 2, height: 2 }),
            pada(3300, { kw: '' }, { stiker: 'curiga', at: VERT ? [0.82, 0.76] : [0.2, 0.34], life: 1500 }),
            pada(4240, { pikir: 'siswa', gaya: 'kosong' }),
            pada(6110, B('siswa', 'KAPAN ISTIRAHAT?', { kejut: true })))] },
          napas(700),
        ], { sisi: 'B', clock: SIANG, mejaDimas: true, papan: 'kelas_ulangan', camera: { x: 118, y: VERT ? 74 : 66, zoom: VERT ? 1.2 : 1.5 } }) },
      ],
    },
  ],
};
