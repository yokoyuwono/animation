// ============================================================
//  ANDAIKAN KITA TAHU YANG TERJADI DI BALIK LAYAR JUDI ONLINE
//  Naskah: stories/balik-layar-judol.naskah.md (terkunci) · suara: audio/balik-layar-judol (Gemini, banyak penutur).
//  Semua gerak dijangkar ke KATA (di('berdiri', 0, ...)); letak kata di WAKTU_KATA (ms, diukur dari spektrogram audio jadi).
//  DILARANG: bunyi mesin judi / koin / kaching. Papan pabrik = pelat (jd_papan_*), tidak tampil di detik 0-3.
// ============================================================
const SP = {
  'j1-1': 'Hendra sampai berdiri, karena layarnya bilang hampir menang. Di balik layar itu, kertas hasilnya sudah dicap kalah.',
  'j1-2': 'Tiap menit, rata-rata delapan puluh lima juta rupiah disetor ke layar seperti ini.',
  'j1-3': 'Kalau semua orang bisa melihat kertas itu, apa pabrik di baliknya tutup? Andaikan kita tahu yang terjadi di balik layar judi online, ayo kita lihat!',
  'j2-j': 'Dua bulan sebelumnya, Hendra belum tahu ada pabrik itu. Yang ia pikirkan cuma wisata sekolah anaknya, Nisa, ke kebun binatang, yang masih kurang dua ratus ribu.',
  'j2-2': 'Nisa malah tenang saja, sibuk menempelkan gambar bunga di amplop belanja ibunya.',
  'j2-3': 'Biar uangnya betah di rumah, Bu.',
  'j2-4': 'Malamnya, ha pe Hendra menyapa duluan. Layar itu hafal namanya, dan seolah tahu ia sedang kurang sedikit lagi.',
  'j2-5': 'Andi, yang malam itu bertamu, baru mau menyeruput kopinya waktu Hendra menarik selembar uang dari amplop berbunga.',
  'j2-6': 'Cuma lima puluh ribu.',
  'j2-7': 'Tombolnya ditekan, uangnya tersedot ke dalam layar, dan Andi ikut.',
  'j2-8': 'Lho, Andi pulang kok nggak pamit?',
  'j2-k': 'Andi meluncur lewat pipa yang panjang sekali, lalu mendarat di karpet merah. Di ujungnya, ada yang sudah menunggu.',
};
const TAMPIL = {};
const WAKTU_KATA = {   // { kata: ms } awal kata di audio jadi
  'j1-1': { hendra: 0, sampai: 340, berdiri: 640, karena: 1440, layarnya: 1700, bilang: 2050, hampir: 2310, menang: 2760, 'di balik': 3690, 'layar itu': 3980, kertas: 4880, hasilnya: 5200, sudah: 5470, dicap: 5720, cap: 5890, kalah: 6085 },
  'j1-2': { 'tiap menit': 0, 'rata-rata': 700, 'delapan puluh lima': 1110, 'lima juta': 1700, juta: 1840, rupiah: 2000, disetor: 2400, 'ke layar': 2790, 'seperti ini': 3170 },
  'j1-3': { kalau: 0, semua: 200, orang: 420, bisa: 610, melihat: 830, 'kertas itu': 1070, apa: 2090, pabrik: 2400, 'di baliknya': 2640, tutup: 2980, andaikan: 3820, 'kita tahu': 4240, tahu: 4430, terjadi: 4800, 'di balik layar': 5080, judi: 5700, online: 5960, ayo: 6660, 'kita lihat': 6830, lihat: 6960 },
  'j2-j': { dua: 0, sebelumnya: 370, hendra: 1080, belum: 1400, tahu: 1600, pabrik: 1900, 'yang ia': 2890, pikirkan: 3230, cuma: 3800, wisata: 3990, sekolah: 4390, anaknya: 4710, nisa: 5345, 'kebun binatang': 5890, binatang: 6100, 'yang masih': 6875, kurang: 7290, 'dua ratus': 7620, ribu: 8150 },
  'j2-2': { nisa: 0, malah: 370, tenang: 640, saja: 860, sibuk: 1920, menempelkan: 2290, gambar: 2930, bunga: 3220, amplop: 3690, belanja: 4000, ibunya: 4310 },
  'j2-4': { malamnya: 0, 'ha pe': 840, hendra: 1110, menyapa: 1440, duluan: 1830, 'layar itu': 2890, hafal: 3390, namanya: 3690, 'dan seolah': 4410, tahu: 4830, 'ia sedang': 5300, sedang: 5430, kurang: 5815, sedikit: 6040, lagi: 6310 },
  'j2-5': { andi: 0, 'yang malam': 650, bertamu: 1130, baru: 2000, mau: 2280, menyeruput: 2490, kopinya: 3030, waktu: 3655, hendra: 3990, menarik: 4290, selembar: 4690, uang: 5090, dari: 5370, amplop: 5580, berbunga: 5990 },
  'j2-7': { tombolnya: 0, ditekan: 400, uangnya: 1115, tersedot: 1600, 'ke dalam': 2060, layar: 2330, dan: 2950, andi: 3225, ikut: 3430 },
  'j2-k': { andi: 0, meluncur: 290, lewat: 690, pipa: 910, panjang: 1455, sekali: 1780, lalu: 2575, mendarat: 2750, karpet: 3300, merah: 3590, ujungnya: 4420, 'ada yang': 5105, sudah: 5330, menunggu: 5540 },
  // j2-3, j2-6, j2-8 = suara tokoh sementara: pemicunya hanya awal baris ('') atau pecahan panjang baris (0..1), jadi ikut menyesuaikan bila suaranya diganti
};
const VERT = typeof location !== 'undefined' && location.hash.split('--')[1] === 'v';
const T = 1.5;   // 1 sel tokoh = 1 sel latar

// ---------- penyusun langkah (pola paylater-2) ----------
const v = (h, tegak) => (VERT ? tegak : h);
const zV = z => 1 + (z - 1) / 0.55;
const cam = (h, tegak, dur = 700, ease = 'Sine.easeInOut') => { const [x, y, z] = (VERT ? tegak : h) || [96, 54, 1]; return { camera: { x, y, zoom: VERT ? zV(z) : z }, dur, ease }; };
const awalKam = k => cam(...k).camera;
const di = (kata, geser, ...aksi) => aksi.flat().map(a => { const { at, ...x } = a; return { at: kata, geser, ...x, ...(at ? { at_: at } : {}) }; });
const L = (id, ...cues) => ({ caption: Object.entries(TAMPIL).reduce((t, [a, b]) => t.replaceAll(a, b), SP[id]), vo: id, speak: SP[id], cues: cues.flat() });
const potong = (kata, geser, st) => ({ ...st, potong: [kata, geser] });
const lanjut = (...cues) => ({ lanjut: true, cues: cues.flat() });
const kw = t => ({ kw: t });
const jadi = (id, ex) => ({ swap: id, to: ex, dur: 0 });
const napas = ms => ({ wait: ms });
const G = (id, kata, geser, o) => di(kata, geser, { gambar: id, ...o });
const lonjak = (id, kata, geser = 0, t = 2.6) => [...di(kata, geser, { gerak: id, dy: -t, sx: 0.96, sy: 1.05, dur: 110 }), ...di(kata, geser + 115, { gerak: id, dur: 150, ease: 'Bounce.easeOut' })];
const goyang = (id, kata, geser = 0, n = 3, s = 6, T0 = 130) => [...Array.from({ length: n }, (_, i) => di(kata, geser + i * T0, { gerak: id, sudut: i % 2 ? s : -s, dur: T0 * 0.9 })).flat(), ...di(kata, geser + n * T0, { gerak: id, dur: 150 })];
const gGoyang = (id, kata, geser, n = 3, s = 3, T0 = 80) => [...Array.from({ length: n }, (_, i) => G(id, kata, geser + i * T0, { sudut: i % 2 ? s : -s, dur: T0 * 0.9 })).flat(), ...G(id, kata, geser + n * T0, { sudut: 0, dur: 120 })];
// kotak ucapan bernama (tokoh bicara): kn = nama, kt = isi; hapus bersama
const kotak = (nama, teks, at, uk = 24, warna = '#e8593f') => [...G('kt', '', 0, { teks, at, ukuran: uk, warna: '#3a2416', bg: '#fff3d8', masuk: 'pop', dur: 180, depth: 171, diam: true }), ...G('kn', '', 60, { teks: nama, at: [at[0], at[1] - v(0.098, 0.052) * (teks.includes('\n') ? 1.3 : 1)], ukuran: 17, warna: '#ffffff', bg: warna, masuk: 'pop', dur: 160, depth: 172, diam: true }), ...di('', 0, { sfx: 'pop', vol: 0.6 })];
const tutupKotak = (kata, geser = 0) => [...G('kt', kata, geser, { hapus: 'pop', dur: 120 }), ...G('kn', kata, geser, { hapus: 'pop', dur: 100 })];
const bicara = (id, a, b, ms, n) => Array.from({ length: n }, (_, i) => G(id, '', 60 + i * ms, { key: i % 2 ? b : a, dur: 60 })).flat();
const AX = VERT ? 102 : 110;   // tempat duduk Andi di meja makan (9:16 lebih dekat ke Hendra)
const HPX = 67, HPY = 91;      // layar HP di tangan Hendra (pose menekan)
const ILUS = 'ilustrasi', NY = 0.0925, KEP = 0.79;   // 9:16: label tepat di bawah jam (tidak tertutup wajah)

// ---------- tempat ----------
const PETA = typeof JD_PETA !== 'undefined' ? JD_PETA : { map: {}, benda: [] };
const petaBenda = () => PETA.benda.map(([k, x, y]) => ({ sprite: `jd_${k}_top`, x, y }));
const peta = (steps, o = {}) => ({ transition: 'swipe', sky: 'map', map: PETA.map, noClouds: true, steps, ...o, props: [...petaBenda(), ...(o.props || [])] });
const tempat = (latar, steps, o = {}) => ({ transition: 'hard', sky: 'image', bgImage: `jd_latar_${latar}`, noClouds: true, steps, ...o, actors: (o.actors || []).filter(Boolean).map(a => ({ scale: T, y: 97, tenang: true, ...a })) });
// 9:16: latar tegak 180x320 dipasang sebagai benda (lebar layar 60,75 satuan); titik (px, py) latar -> koordinat dunia; y0 = pusat gambar
const FV = 0.348, vx = px => 96 + (px - 90) * FV, vy = (py, y0 = 54) => y0 + (py - 160) * FV;
const tegak = (sprite, y0 = 54) => ({ sprite, x: 96, y: vy(320, y0), scale: FV, depth: 1, still: true });

// ---------- BAB 1 ----------
const HP1 = v([0.71, 0.5], [0.56, 0.275]), MK1 = v([0.29, 0.7], [0.47, 0.815]), SKHP = v(3.05, 2.95), SKMK = v(8.6, 9.6);   // bingkai pertama: wajah + HP
const HP2 = v([0.7, 0.5], [0.62, 0.255]);
const KERTAS = v([0.815, 0.56], [0.62, 0.77]), SKK = v(4.1, 4.2);
const getarHP = (kata, geser, n, k = 1) => Array.from({ length: n }, (_, i) => G('hp', kata, geser + i * 90, { sudut: (i % 2 ? 2.4 : -2.4) * k, dur: 80 })).flat();
const kacaH = v({ id: 'kaca', sprite: 'jd_kaca_h_tegang', x: 96, y: 67.2, scale: 0.6, depth: 2 }, { id: 'kaca', sprite: 'jd_kaca_v_tegang', x: vx(90), y: vy(114), scale: FV, depth: 2 });
const UANG = Array.from({ length: 14 }, (_, i) => ({ id: `u${i}`, sprite: 'jd_uang_bunga', x: i % 2 ? v(177, 119.6) : v(15, 72.4), y: -6, scale: v(1.05, 0.58), depth: 46, angle: i % 4 < 2 ? 90 : -90, still: true }));
const alirUang = (kata, geser, jeda, dur) => UANG.flatMap((u, i) => di(kata, geser + Math.floor(i / 2) * jeda + (i % 2) * jeda * 0.45, { gerak: u.id, dy: 136, dur, ease: 'Linear' }));

const STORY = {
  title: 'Andaikan Kita Tahu yang Terjadi di Balik Layar Judi Online',
  subtitle: '',
  hd: true, judol: true, paylater2: true, kataCue: true, tempo: 59, waktuKata: WAKTU_KATA,
  vSwap: true, bigTags: true, vLow: true, hLow: true, vGeser: 0, noteDepth: 185, vTeks: 0.835, ukJam: 20, awalanJam: '', awanCepat: true, chapterCards: false, musikIkut: true,
  captionStyle: 'keyword', sfx: true, sfxTambah: ['dengung'], audioDir: 'audio/balik-layar-judol', endPause: 350,

  chapters: [
    // ======================= BAB 1 · HOOK (hanya versi long) =======================
    { id: 'bab-1', title: 'Hook', short: false, scenes: [
      // dapur tengah malam: wajah Hendra + HAMPIR MENANG! terbaca sejak bingkai pertama
      tempat('dapur_2_malam', [
        potong('di balik', 330, L('j1-1',
          G('muka', '', 0, { sudut: -2.5, dur: 160 }), G('muka', '', 170, { sudut: 2, dur: 170 }), getarHP('', 0, 6), di('', 0, { sfx: 'buzz', vol: 0.4 }, cam([128, 60, 1.5], [112, 60, 1.06], 1300)),
          G('muka', 'berdiri', -110, { sy: 0.9, sx: 1.05, dur: 100 }),                                                         // menekuk, lalu terlonjak berdiri
          G('muka', 'berdiri', 0, { ke: [MK1[0], MK1[1] - v(0.08, 0.04)], sy: 1.07, sx: 0.96, dur: 170, ease: 'Back.easeOut' }), G('muka', 'berdiri', 190, { sy: 1, sx: 1, dur: 160 }), di('berdiri', 0, { sfx: 'pop' }, { shake: 130, kuat: 0.006 }),
          G('hp', 'berdiri', 0, { ke: [HP1[0], HP1[1] - 0.03], sudut: 4, dur: 170, ease: 'Back.easeOut' }), G('hp', 'berdiri', 220, { ke: HP1, sudut: 0, dur: 220 }),
          // badannya: berdiri di tengah dapur, jempolnya menekan
          G('muka', 'karena', -120, { hapus: 'turun', dur: 260 }), di('karena', -100, { show: 'hendra', dur: 60 }, cam([66, 72, 1.75], [90, 80, 1.18], 420, 'Cubic.easeOut')), lonjak('hendra', 'karena', 60, 3),
          G('hp', 'karena', -60, { ke: HP2, skala: SKHP * v(1.06, 0.92), dur: 300, ease: 'Back.easeOut' }),
          ...[1, 2, 1, 0].map((f, i) => di('layarnya', i * 110, jadi('hendra', `jd_hendra_tekan_${f}`))), getarHP('bilang', 0, 2),
          // HAMPIR MENANG: wajahnya membesar, teksnya menghantam
          di('hampir', -40, { hide: 'hendra', dur: 80 }, { tint: 0.4, color: '#2a1650', dur: 160 }), G('muka', 'hampir', -40, { key: 'jd_hendra_face_tegang', at: [MK1[0] - v(0.01, 0), MK1[1] - v(0.12, 0.06)], skala: SKMK * 1.12, masuk: 'naik', dur: 200, depth: 150 }),
          G('hp', 'hampir', 0, { skala: SKHP * 1.12, sudut: -3, dur: 110 }), di('hampir', 20, { sfx: 'stamp' }, { shake: 160, kuat: 0.008 }),
          G('hp', 'menang', 0, { skala: SKHP * v(1.16, 1.24), sudut: 3, dur: 110 }), di('menang', 0, { sfx: 'stamp' }, { shake: 200, kuat: 0.011 }), G('hp', 'menang', 150, { sudut: 0, dur: 200, ease: 'Back.easeOut' }),
          G('muka', 'menang', 20, { sy: 1.06, dur: 110 }), G('muka', 'menang', 150, { sy: 1, dur: 170 }), G('muka', 'menang', 480, { sudut: -3, ke: [MK1[0] + v(0.012, 0.03), MK1[1] - v(0.115, 0.065)], dur: 260 }),   // mendekat ke layar
          // kamera menembus layar
          G('muka', 'di balik', -330, { hapus: 'turun', dur: 260 }), G('hp', 'di balik', -170, { ke: [0.5, 0.5], skala: SKHP * 1.35, sudut: 0, dur: 180 }), di('di balik', -10, { sfx: 'dengung', vol: 0.5 }),
          G('hp', 'di balik', 10, { ke: [0.5, v(-0.02, 0.26)], skala: v(26, 24), dur: 330, ease: 'Cubic.easeIn' }))),
      ], {
        clock: 'BULAN 3', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[128, 60, 1.35], [112, 58, 1]]),
        awal: [{ gambar: 'hp', key: 'jd_hp_hampir', at: HP1, skala: SKHP, sudut: 2.4, masuk: 'langsung', depth: 148 }, { gambar: 'muka', key: 'jd_hendra_face_tegang', at: MK1, skala: SKMK, masuk: 'langsung', depth: 150 }, jadi('hendra', 'jd_hendra_tekan_0')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra_tekan', x: v(52, 82), y: v(97, 116), scale: v(2.3, 2.6), depth: 12, hidden: true }],
      }),
      // di balik kaca: wajah yang sama dilihat dari pabrik, kertasnya dicap
      { ...tempat('atap_kaca', [
        lanjut(
          di('di balik', 330, cam([96, 54, 1], [96, 46, 1.22], 620, 'Cubic.easeOut')),
          di('layar itu', 200, jadi('andi', 'jd_andi_tempel_teriak')), goyang('andi', 'layar itu', 120, 3, 5, 120), lonjak('kaca', 'layar itu', 260, 0.8),
          G('kertas', 'kertas', -60, { key: 'jd_kertas', at: KERTAS, skala: SKK, masuk: 'naik', dur: 260, depth: 150 }), di('kertas', -40, { sfx: 'pop' }), lonjak('andi', 'kertas', 60, 2),
          G('kertas', 'hasilnya', 60, { sudut: -4, dur: 160 }), G('kertas', 'hasilnya', 260, { sudut: 2, dur: 180 }),
          G('cap', 'dicap', -90, { key: 'jd_stempel_kalah', at: [KERTAS[0], KERTAS[1] - v(0.42, 0.24)], skala: SKK * 0.95, masuk: 'turun', dur: 170, depth: 152 }),
          G('cap', 'cap', -80, { ke: [KERTAS[0], KERTAS[1] + v(0.115, 0.075)], skala: SKK * 0.68, dur: 85, ease: 'Quad.easeIn' }),
          di('cap', 5, { sfx: 'stamp' }, { shake: 240, kuat: 0.014 }, { tint: 0.2, color: '#3a0a18', dur: 90 }), G('kertas', 'cap', 38, { key: 'jd_kertas_kalah', sy: 0.88, sx: 1.05, dur: 60 }), di('cap', 5, jadi('andi', 'jd_andi_panik'), { gerak: 'andi', dy: -2, sudut: -5, dur: 100 }),
          G('cap', 'cap', 100, { hapus: 'naik', dur: 260 }), G('kertas', 'kalah', 0, { sx: 1, sy: 1, skala: SKK * 1.14, sudut: -3, dur: 170, ease: 'Back.easeOut' }), di('kalah', 60, { gerak: 'andi', dur: 160 }),
          G('kertas', 'kalah', 330, { sudut: 1, dur: 260 }), di('kalah', 300, { gerak: 'andi', sudut: 4, dur: 200 })),
      ], {
        clock: 'BULAN 3', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 38, 2.5], [96, 24, 2.1]]),
        actors: [{ id: 'andi', sprite: 'andi', x: v(33, 87), y: v(100, vy(180) + 0.5), scale: v(2.3, 1.55), depth: 12 }],
        awal: [jadi('andi', 'jd_andi_tempel'), { kilat: 220, terang: 0.35 }],
        props: v([kacaH], [tegak('jd_belah_v_pabrik'), kacaH]),
      }), transition: 'sambung', ...v({}, { bgImage: '-', noExt: true }) },
      // seluruh layar serupa, seluruh kota
      tempat('langit', [
        L('j1-2',
          di('', 0, cam([96, 56, 1.02], [96, 54, 1], 900, 'Cubic.easeOut'), { sfx: 'dengung', vol: 0.4 }),
          ...['p0', 'p1'].map((p, i) => di('rata-rata', i * 60, { gerak: p, dur: 260, ease: 'Back.easeOut' })), di('rata-rata', 0, { tint: 0.5, color: '#12082a', dur: 260 }),
          G('angka', 'delapan puluh lima', -90, { teks: '±Rp85\nJUTA', at: [0.5, v(0.42, 0.4)], ukuran: v(92, 66), warna: '#ffcd75', masuk: 'hantam', depth: 158 }),
          G('angka', 'lima juta', 0, { skala: 1.08, dur: 120 }), G('angka', 'lima juta', 130, { skala: 1, dur: 160 }),
          G('menit', 'rupiah', 0, { teks: 'TIAP MENIT', at: [0.5, v(0.72, 0.56)], sub: 'PPATK, Jan-Jun 2026, rata-rata', ukSub: 16, ukuran: v(44, 34), masuk: 'pop', depth: 158 }), di('rupiah', 0, { sfx: 'pop' }),
          alirUang('disetor', -60, 165, 760), di('disetor', 0, { sfx: 'dengung', vol: 0.5 }), ...[0, 1, 2, 3].map(i => di('disetor', i * 210, { sfx: 'tick', vol: 0.5 })),
          di('ke layar', 0, cam([96, 56, 1.16], [96, 54, 1.12], 900)), G('angka', 'ke layar', 0, { skala: 1.06, sudut: -1.5, dur: 300 }), G('angka', 'seperti ini', 0, { skala: 1, sudut: 1, dur: 300 })),
      ], {
        endPause: 0, camera: awalKam([[96, 47, 3.6], [96, 48, 2.6]]),
        awal: ['p0', 'p1'].map((p, i) => ({ gerak: p, dx: i ? v(30, 16) : -v(30, 16), dur: 0 })),
        props: [0, 1].map(i => ({ id: `p${i}`, sprite: 'jd_pipa_samping', x: i ? v(177, 119.6) : v(15, 72.4), y: 124, scale: v(1.25, 1.25), depth: 45, still: true })).concat(UANG),
      }),
      // rumah di atas, pabrik di bawah
      { ...tempat('-', [
        potong('ayo', -90, L('j1-3',
          lonjak('hendra', 'kalau', 60, 1), ...[1, 2, 1, 0].map((f, i) => di('semua', i * 130, jadi('hendra', `jd_hendra_tekan_${f}`))),
          v([...di('kalau', 0, cam([92, 54, 1.08], null, 1500)), ...di('melihat', -60, { show: 'lembar', dur: 60 }), ...di('melihat', 0, { sfx: 'pop' }, { gerak: 'lembar', dy: -7, sudut: -8, dur: 240, ease: 'Back.easeOut' }), ...di('melihat', -130, jadi('andi', 'jd_andi_siap')), ...di('melihat', -60, jadi('andi', 'jd_andi_tempel')), ...lonjak('andi', 'melihat', 0, 3)], di('kalau', 0, cam(null, [96, -58, 1.12], 1200))),
          goyang('hendra', 'kertas itu', 0, 2, 4),
          // turun lewat pipa ke pabrik; pelatnya terbaca
          di('kertas itu', v(620, 420), cam([99.5, 74, 1.7], [96, 54, 1], 620, 'Cubic.easeInOut'), { sfx: 'dengung', vol: 0.5 }), di('apa', -40, { kw: 'APA PABRIKNYA *TUTUP?*', y: v(undefined, 0.905), x: v(0.385, 0.5) }), lonjak('andi', 'apa', 40, 2.4),
          v([], [...di('apa', -270, jadi('andi', 'jd_andi_siap')), ...di('apa', -200, jadi('andi', 'jd_andi_tempel'), { show: 'lembar', dur: 60 }), ...di('apa', -140, { gerak: 'lembar', dy: -4, sudut: -8, dur: 240, ease: 'Back.easeOut' })]), goyang('lembar', 'pabrik', 0, 3, 7),
          // pelat bergetar, satu baut kendur, asap mengepul
          di('tutup', 0, { sfx: 'buzz' }, { shake: 260, kuat: 0.008 }, { smoke: 'asap1' }, { smoke: 'asap2' }), ...[-1.6, 1.8, -1.4, 1.2].map((s, i) => di('tutup', i * 70, { gerak: 'papan', sudut: s, dur: 65 })), di('tutup', 290, { gerak: 'papan', sudut: 2.2, dy: 0.6, dur: 220, ease: 'Bounce.easeOut' }),
          di('tutup', 40, { show: 'baut', dur: 30 }, { gerak: 'baut', sudut: 70, dy: 2.2, dur: 420, ease: 'Bounce.easeOut' }), di('tutup', 60, jadi('andi', 'jd_andi_panik'), { hide: 'lembar', dur: 120 }), goyang('andi', 'tutup', 80, 3, 6, 120),
          // waktu mundur di atas gambar yang sama
          di('andaikan', -60, kw('')), di('andaikan', 0, { clock: 'BULAN', from: 3, to: 1, dur: 720 }, cam([92, 54, 1.02], [96, 54, 1.06], 900, 'Cubic.easeInOut')), di('andaikan', 60, { bigHook: 'ANDAIKAN\nKITA TAHU', size: v(62, 50), y: v(312, 578), dim: 0.34, dur: 900 }),
          di('andaikan', 0, { smoke: 'asap1', on: false }, { smoke: 'asap2', on: false }), di('andaikan', 250, { gerak: 'papan', dur: 300, ease: 'Back.easeOut' }), di('andaikan', 200, { gerak: 'baut', dur: 260 }), di('andaikan', 460, { hide: 'baut', dur: 60 }),
          di('kita tahu', 0, jadi('andi', 'jd_andi_ketuk_0')), ...[1, 0, 1, 0, 1, 0].map((f, i) => di('kita tahu', 160 + i * 170, jadi('andi', `jd_andi_ketuk_${f}`))),
          di('di balik layar', 60, cam([105, 82, 1.86], [98, 66, 1.26], 640, 'Cubic.easeInOut')), di('judi', -130, jadi('andi', 'jd_andi_siap_ajak')), di('judi', -60, jadi('andi', 'jd_andi_senang')), lonjak('andi', 'judi', -40, v(2, 0.8)), di('judi', 160, jadi('andi', 'jd_andi_siap_ajak')), ...[0, 1, 0, 1, 0].map((f, i) => di('judi', 230 + i * 170, jadi('andi', `jd_andi_ajak_${f}`))), di('judi', 120, jadi('hendra', 'jd_hendra_tekan_1')))),
      ], {
        clock: 'BULAN 3', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[92, 54, 1], [96, -54, 1]]), langit: v(0, 112),
        actors: [{ id: 'hendra', sprite: 'jd_hendra_tekan', x: v(101, vx(118)), y: v(50, vy(197, -56)), scale: v(0.85, 1.15), depth: 6 }, { id: 'andi', sprite: 'andi', x: v(134, 109), y: v(101.5, vy(268)), scale: v(1, 1.25), depth: 12 }],
        awal: [jadi('hendra', 'jd_hendra_tekan_0')],
        props: [
          ...v([], [tegak('jd_belah_v_rumah_1', -56), tegak('jd_belah_v_pabrik'), kacaH]),
          { id: 'papan', sprite: v('jd_papan_belah_h', 'jd_papan_belah_v'), x: v(85.5, vx(90)), y: v(83.4, vy(176)), scale: v(0.75, FV / 0.4), depth: 8, still: true },
          { id: 'baut', sprite: 'jd_baut', x: v(60, vx(28)), y: v(78, vy(140)), scale: v(0.3, FV), depth: 9, hidden: true, still: true },
          { id: 'lembar', sprite: 'jd_kertas_kalah', x: v(145.6, 95.2), y: v(98.6, 88.5), scale: v(0.42, 0.5), depth: 11.9, hidden: true, still: true },
          { id: 'asap1', sprite: 'jd_baut', x: v(60, vx(12)), y: v(74, vy(130)), scale: 0.1, alpha: 0, depth: 7, still: true, smoke: { big: true, every: 170, on: false } }, { id: 'asap2', sprite: 'jd_baut', x: v(110, vx(168)), y: v(74, vy(130)), scale: 0.1, alpha: 0, depth: 7, still: true, smoke: { big: true, every: 210, on: false } },
        ],
      }), bgImage: v('jd_belah_h_1_tutup', '-'), noExt: v(true, false) },
      // peta Gang Kenanga, bulan 1
      peta([
        lanjut(
          di('ayo', -90, cam([80, 61, 2], [87, 63, 1.2], 760, 'Cubic.easeOut')), di('ayo', 0, { ucap: 'andi', text: 'Ayo kita lihat!', lebar: v(15, 9), kepala: KEP }, { sfx: 'pop' }), ...[1, 0, 1, 0, 1, 0].map((f, i) => di('ayo', 40 + i * 180, jadi('andi', `jd_andi_ajak_${f}`))), di('ayo', -80, { move: 'w1', to: v(108, 97), dur: 1350 }, { move: 'w2', to: v(97, 98), toY: 88, dur: 1350 }), di('ayo', 800, { gerak: 'andi', sy: 0.95, dur: 110 }), di('ayo', 920, { gerak: 'andi', dur: 160 })),
        napas(440), { ucap: 'andi', hapus: true }, napas(180),
      ], {
        awal: [jadi('andi', 'jd_andi_ajak_0')], clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[86, 58, 1.45], [90, 60, 1.06]]),
        actors: [{ id: 'andi', sprite: 'andi', x: v(72, 73.6), y: 74, depth: 13, scale: 1.25 }, { id: 'w1', sprite: 'warga', x: v(126, 110), y: 62, scale: 0.62, depth: 10 }, { id: 'w2', sprite: 'girl', x: v(96, 99), y: 97, scale: 0.62, depth: 14 }],
        props: [{ sprite: 'jd_bayang', x: v(72, 73.6), y: 74.6, scale: 0.46, depth: 12.5, still: true }],
      }),
    ] },
    // ======================= BAB 2 · AMPLOP BUNGA (hanya versi long) =======================
    { id: 'bab-2', title: 'Amplop bunga', short: false, scenes: [
      // peta yang sama dengan akhir Bab 1 (posisi & kamera sama), kamera lalu menuju bengkel
      { ...peta([
        potong('hendra', -70, L('j2-j',
          G('bln', '', 0, { teks: 'BULAN 1', at: [0.5, v(0.24, 0.26)], ukuran: v(46, 40), warna: '#ffcd75', masuk: 'pop' }), di('', 0, { sfx: 'tick' }, jadi('andi', 'andi_0'), { move: 'w1', to: v(118, 108), dur: 1200 }), di('', 60, cam([112, 57, 2.1], [108, 58, 1.42], 960, 'Cubic.easeInOut')))),
      ], {
        transition: 'sambung', awal: [jadi('andi', 'jd_andi_ajak_0')], clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[80, 61, 2], [87, 63, 1.2]]),
        actors: [{ id: 'andi', sprite: 'andi', x: v(72, 73.6), y: 74, depth: 13, scale: 1.25 }, { id: 'w1', sprite: 'warga', x: v(108, 97), y: 62, scale: 0.62, depth: 10 }, { id: 'w2', sprite: 'girl', x: v(97, 98), y: 88, scale: 0.62, depth: 14 }],
        props: [{ sprite: 'jd_bayang', x: v(72, 73.6), y: 74.6, scale: 0.46, depth: 12.5, still: true }],
      }) },
      // bengkel: Hendra bekerja, tidak sadar ada yang bergetar di bawah lantainya
      tempat('bengkel', [
        potong('cuma', -60, lanjut(
          di('hendra', -70, { tag: 'hendra', text: 'HENDRA, 39, MONTIR', color: '#3a5a9a' }, cam([90, 74, 1.72], [97, 74, 1.12], 900)), lonjak('hendra', 'hendra', 40, 2), di('belum', 0, jadi('hendra', 'jd_hendra_montir_0')), di('tahu', 60, jadi('hendra', 'jd_hendra_montir_pas')), di('tahu', 200, { sfx: 'tick' }), goyang('motor', 'tahu', 60, 3, 2, 90),
          di('pabrik', 0, { sfx: 'dengung', vol: 0.5 }, { shake: 420, kuat: 0.004 }), ...[0, 1, 2, 3].flatMap(i => [['b1', 5], ['b2', 3.4], ['b3', 4.2]].flatMap(([b, t], j) => [...di('pabrik', i * 150 + j * 30, { gerak: b, dy: -t * (1 - i * 0.18), sudut: 40 * (i + 1), dur: 70 }), ...di('pabrik', i * 150 + j * 30 + 75, { gerak: b, sudut: 40 * (i + 1), dur: 70, ease: 'Quad.easeIn' })])),
          di('pabrik', 380, jadi('hendra', 'jd_hendra_montir_0')), di('pabrik', 560, { gerak: 'hendra', sudut: -3, dur: 160 }), di('pabrik', 760, { gerak: 'hendra', dur: 160 }),
          di('yang ia', 0, cam([88, 68, 1.95], [92, 72, 1.24], 800), jadi('hendra', 'jd_hendra_montir_senang'), { untag: 'hendra' }), lonjak('hendra', 'yang ia', 60, 1.6), G('pk', 'yang ia', 80, { key: 'jd_nisa_face_senang', at: [v(0.74, 0.74), v(0.36, 0.27)], skala: v(4, 3.7), masuk: 'pop' }), di('yang ia', 80, { sfx: 'pop' }), gGoyang('pk', 'pikirkan', 0, 3, 5, 120))),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[94, 72, 1.5], [97, 74, 1.02]]), awal: [jadi('hendra', 'jd_hendra_montir_pas')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra_montir', x: v(98, 96), y: 98, depth: 12 }],
        props: [{ id: 'motor', sprite: 'pl_motor_reza', x: v(66, 73), y: 97, scale: v(1.2, 1.1), depth: 10, still: true }, ...[[108, 101, 1], [116, 97, 2], [84, 103, 3]].map(([x, y, i]) => ({ id: `b${i}`, sprite: 'jd_mur', x, y, scale: 0.9, depth: 13, still: true }))],
      }),
      // ruang makan siang: wisata kebun binatang, stoples, amplop, bunga
      tempat('dapur_1', [
        lanjut(
          di('cuma', -60, cam([100, 72, 1.62], [101, 74, 1.12], 1200)), G('bus', 'wisata', -60, { key: 'jd_bus_wisata_0', at: [v(0.76, 0.5), v(0.27, 0.27)], skala: v(3.1, 3.3), masuk: 'kiri', dur: 420 }), di('wisata', 0, { sfx: 'bel', vol: 0.4 }), ...[1, 0, 1, 0, 1, 0, 1, 0].map((f, i) => G('bus', 'wisata', 360 + i * 130, { key: `jd_bus_wisata_${f}`, dur: 60 })).flat(), lonjak('nisa', 'wisata', 40), lonjak('nisa', 'sekolah', 60),
          di('anaknya', 0, cam([102, 72, 2], [102, 74, 1.28], 700)), di('nisa', -30, { tag: 'nisa', text: 'NISA, 8', color: '#2f9a72' }, { sfx: 'pop' }), lonjak('nisa', 'nisa', 0, 3.4), goyang('wulan', 'nisa', 60, 2, 3, 160),
          G('bus', 'nisa', -260, { hapus: 'kanan' }), G('gajah', 'kebun binatang', -40, { key: 'jd_gambar_gajah', at: [v(0.77, 0.5), v(0.27, 0.27)], skala: v(4, 4.4), sudut: -3, masuk: 'naik', dur: 240 }), di('kebun binatang', 0, { sfx: 'pop' }), gGoyang('gajah', 'binatang', 60, 3, 4, 110),
          di('kebun binatang', -200, { untag: 'nisa' }), G('gajah', 'yang masih', -60, { ke: [v(0.86, 0.5), v(0.22, 0.215)], skala: v(2.9, 3.3), dur: 320 }), di('yang masih', -80, cam([86, 76, 2.5], [88, 80, 1.62], 560, 'Cubic.easeInOut')),
          di('kurang', -20, { gerak: 'stoples', sudut: -7, dur: 100 }), di('kurang', 90, { gerak: 'stoples', sudut: 6, dur: 110 }), di('kurang', 220, { gerak: 'stoples', dur: 160 }), G('krg', 'kurang', -20, { teks: 'KURANG\n200 RIBU', at: [v(0.8, 0.5), v(0.82, 0.84)], ukuran: v(38, 40), warna: '#ff8a6b', masuk: 'pop' }), di('kurang', 0, { sfx: 'buzz', vol: 0.5 }), G('krg', 'dua ratus', 0, { skala: 1.1, dur: 120 }), G('krg', 'ribu', 0, { skala: 1, dur: 160 })),
        napas(260),
        L('j2-2',
          G('gajah', '', 0, { hapus: 'naik' }), G('krg', '', 0, { hapus: 'pop' }), di('', 0, cam([88, 74, 1.72], [84, 76, 1], 620, 'Cubic.easeInOut'), { move: 'hendra', to: 62, dur: 700 }), lonjak('nisa', '', 200, 2),
          di('tenang', 80, jadi('hendra', 'jd_hendra_lembar')), di('tenang', 100, { sfx: 'pop', vol: 0.5 }), di('saja', 160, { show: 'lbr', dur: 20 }, { lempar: 'lbr', to: 82, toY: 72, tinggi: 9, putar: 90, sudut: 90, dur: 300 }, jadi('hendra', 'jd_hendra_senang')), di('saja', 455, { gerak: 'lbr', dy: 9, sudut: 90, sx: 0.7, sy: 0.7, dur: 130 }), di('saja', 590, { hide: 'lbr', dur: 40 }, { swap: 'stoples', to: 'jd_tabungan_1', dur: 0 }, { sfx: 'tick' }, { gerak: 'stoples', sx: 1.1, sy: 0.9, dur: 80 }), di('saja', 680, { gerak: 'stoples', dur: 160, ease: 'Back.easeOut' }),
          di('sibuk', -80, cam([102, 74, 2.3], [102, 75, 1.36], 620, 'Cubic.easeInOut')), ...[0, 1, 0, 1, 1, 0, 1].map((f, i) => di('sibuk', i * 190, jadi('nisa', `jd_nisa_duduk_tempel_${f}`))), di('menempelkan', 0, { sfx: 'tick', vol: 0.6 }), di('menempelkan', 380, { sfx: 'tick', vol: 0.6 }), goyang('nisa', 'sibuk', 60, 5, 2.4, 170),
          G('amp', 'gambar', -80, { key: 'jd_amplop_polos', at: [0.5, v(0.56, 0.36)], skala: v(5.2, 5.4), masuk: 'naik', dur: 240, depth: 150 }), G('stk', 'bunga', -60, { key: 'jd_stiker_bunga', at: [v(0.74, 0.78), v(0.26, 0.2)], skala: v(4.6, 5), sudut: 24, masuk: 'pop', dur: 200, depth: 152 }), di('bunga', -20, { sfx: 'pop' }), G('stk', 'bunga', 170, { sudut: -10, dur: 200 }),
          G('stk', 'amplop', -130, { ke: v([0.609, 0.70], [0.703, 0.443]), skala: v(3, 3.1), sudut: 0, dur: 150, ease: 'Quad.easeIn' }), G('amp', 'amplop', 20, { key: 'jd_amplop_belanja', sy: 0.92, sx: 1.04, dur: 70 }), G('stk', 'amplop', 40, { hapus: 'pudar', dur: 40 }), di('amplop', 20, { sfx: 'stamp', vol: 0.5 }, { shake: 90, kuat: 0.004 }), G('amp', 'amplop', 110, { sy: 1, sx: 1, dur: 180, ease: 'Back.easeOut' }), gGoyang('amp', 'belanja', 0, 2, 4, 110),
          G('amp', 'ibunya', -60, { hapus: 'turun' }), di('ibunya', -120, jadi('wulan', 'jd_wulan_amplop_senang'), jadi('nisa', 'jd_nisa_duduk_meja_senang'), cam([116, 72, 2.05], [115, 73, 1.24], 460, 'Cubic.easeOut')), di('ibunya', -20, { tag: 'wulan', text: 'WULAN, PENJAHIT', color: '#a83a6a' }), lonjak('wulan', 'ibunya', 0, 2.4)),
        napas(240),
        L('j2-3',
          di('', 0, { untag: 'wulan' }, { tint: 0.28, color: '#5a2a10', dur: 160 }), G('muka', '', -30, { key: 'jd_nisa_face_senang', at: v([0.28, 0.66], [0.5, 0.775]), skala: v(8.2, 9.4), masuk: 'naik', dur: 220, depth: 150 }), bicara('muka', 'jd_nisa_face_biasa', 'jd_nisa_face_senang', 170, 10), kotak('NISA', 'Biar uangnya betah\ndi rumah, Bu.', v([0.7, 0.3], [0.5, 0.21]), v(24, 22), '#2f9a72'),
          G('muka', 0.2, 0, { sudut: -4, dur: 200 }), G('ub', 0.36, 0, { key: 'jd_uang_bunga', at: v([0.7, 0.66], [0.5, 0.38]), skala: v(4.4, 4.2), sudut: -8, masuk: 'pop', depth: 152 }), di(0.36, 0, { sfx: 'pop' }), G('muka', 0.5, 0, { sudut: 4, dur: 220 }), gGoyang('ub', 0.55, 0, 4, 7, 120), G('muka', 0.8, 0, { sudut: 0, skala: v(8.6, 9.7), dur: 220 })),
        napas(260),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[106, 70, 1.5], [102, 72, 1.02]]), awal: [jadi('nisa', 'jd_nisa_duduk_meja_senang'), jadi('wulan', 'jd_wulan_senang')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 26, y: 100, depth: 13 }, { id: 'nisa', sprite: 'jd_nisa', x: 102, y: 84.5, depth: 10 }, { id: 'wulan', sprite: 'jd_wulan', x: 126, y: 85, depth: 9 }],
        props: [{ sprite: 'jd_meja_siang', x: 108, y: 108, scale: T, depth: 12, still: true }, { id: 'stoples', sprite: 'jd_tabungan_0', x: 82, y: 86, scale: 0.72, depth: 12.5, still: true }, { id: 'lbr', sprite: 'jd_uang', x: 73, y: 84, scale: 0.36, depth: 14, hidden: true, still: true }],
      }),
      // malam: HP menyapa, Andi bertamu, amplop ditarik, tombol ditekan, Andi tersedot
      { ...tempat('dapur_1_malam', [
        L('j2-4',
          di('', 0, cam([82, 76, 1.8], [79, 77, 1.22], 1300), { sfx: 'jangkrik', vol: 0.6 }), di('', 300, { gerak: 'hendra', sudut: 2, dur: 260 }), di('', 620, { gerak: 'hendra', dur: 260 }),
          di('menyapa', -40, { swap: 'hp', to: 'jd_hp_iklan', dur: 0 }, { sfx: 'notif' }, { gerak: 'hp', dy: -4, sudut: -8, dur: 100 }, cam([75, 78, 2.7], [75, 79, 1.6], 480, 'Cubic.easeOut')), di('menyapa', 70, { gerak: 'hp', sudut: 8, dur: 100 }), di('menyapa', 180, { gerak: 'hp', dur: 160, ease: 'Bounce.easeOut' }), di('menyapa', 0, { show: 'cahaya', dur: 120 }), di('menyapa', 60, jadi('hendra', 'jd_hendra_duduk_kursi_tegang')), lonjak('hendra', 'menyapa', 60, 2), di('duluan', 100, { gerak: 'hp', sudut: 5, dur: 90 }), di('duluan', 200, { gerak: 'hp', sudut: -5, dur: 90 }), di('duluan', 300, { gerak: 'hp', dur: 120 }), di('duluan', 420, { gerak: 'hendra', sudut: 5, dx: 1, dur: 260 }),
          G('hp', 'layar itu', -60, { key: 'jd_hp_iklan', at: v([0.5, 0.5], [0.5, 0.42]), skala: v(3.05, 3.4), masuk: 'naik', dur: 260, depth: 148 }), di('layar itu', -40, { tint: 0.42, color: '#2a1650', dur: 220 }), G('hp', 'hafal', -40, { ke: v([0.5, 1.0], [0.5, 0.64]), skala: v(6.2, 5.4), dur: 320, ease: 'Cubic.easeOut' }), di('hafal', 0, { sfx: 'dengung', vol: 0.35 }), G('hp', 'namanya', 0, { skala: v(6.6, 5.7), sudut: -2, dur: 160 }), G('hp', 'namanya', 200, { sudut: 1.5, dur: 240 }),
          G('hp', 'dan seolah', -60, { ke: v([0.36, 0.5], [0.285, 0.42]), skala: v(3.05, 2.85), sudut: 0, dur: 360, ease: 'Cubic.easeInOut' }), G('hp', 'tahu', 0, { sudut: 5, dur: 260 }), G('st', 'ia sedang', -60, { key: 'jd_tabungan_1', at: v([0.66, 0.54], [0.78, 0.45]), skala: v(5.2, 4), masuk: 'naik', dur: 260, depth: 149 }), di('ia sedang', 0, { sfx: 'pop' }),
          G('hp', 'kurang', 0, { skala: v(3.25, 2.95), sudut: 0, dur: 120 }), G('mn', 'kurang', 0, { teks: '-200 RIBU', at: v([0.66, 0.87], [0.795, 0.6]), ukuran: v(26, 18), warna: '#ff8a6b', masuk: 'pop', depth: 158 }), G('st', 'sedikit', 0, { sudut: -5, dur: 110 }), G('hp', 'lagi', 0, { skala: v(3.4, 3.05), sudut: 3, dur: 130 }), G('st', 'lagi', 0, { sudut: 4, dur: 130 })),
        napas(200),
        L('j2-5',
          G('hp', '', 0, { hapus: 'kiri' }), G('st', '', 0, { hapus: 'kanan' }), G('mn', '', 0, { hapus: 'pop' }), di('', 0, { tint: 0, dur: 200 }, cam([110, 72, 2.1], [102, 73, 1.3], 460, 'Cubic.easeOut'), { gerak: 'hendra', dur: 200 }, jadi('hendra', 'jd_hendra_duduk_kursi')), di('', v(60, 480), { tag: 'andi', text: v('ANDI, SI PENJELAJAH', 'ANDI,\nSI PENJELAJAH'), ...v({}, { dari: 0.5 }), color: '#6a45b8' }), lonjak('andi', '', 80, 2.6),
          di('yang malam', 0, jadi('andi', 'jd_andi_duduk')), di('yang malam', 260, { gerak: 'andi', sudut: 3, dur: 200 }), di('bertamu', 100, { gerak: 'andi', sudut: -3, dur: 220 }), di('bertamu', 420, { gerak: 'andi', dur: 200 }), goyang('hp', 'bertamu', 0, 5, 5, 80), di('bertamu', 0, { sfx: 'buzz', vol: 0.25 }), di('baru', -60, { hide: 'kopi', dur: 30 }, jadi('andi', 'jd_andi_duduk_pegang'), { untag: 'andi' }), di('baru', 0, cam([110, 73, 2.5], [102, 74, 1.5], 900)), lonjak('andi', 'mau', 0, 1), di('menyeruput', 0, jadi('andi', 'jd_andi_duduk_minum')), di('kopinya', 0, { gerak: 'andi', sudut: -3, dur: 200 }), di('waktu', 0, { gerak: 'andi', dur: 120 }),
          di('waktu', -40, cam([80, 76, 2], [83, 77, 1.04], 460, 'Cubic.easeInOut')), di('hendra', 60, jadi('andi', 'jd_andi_duduk_curiga')), di('menarik', -20, { hide: 'ampl', dur: 60 }, jadi('hendra', 'jd_hendra_duduk_tarik_0'), { sfx: 'pop', vol: 0.5 }), goyang('hendra', 'menarik', 40, 2, 2, 120), di('selembar', 100, jadi('hendra', 'jd_hendra_duduk_tarik_1')),
          G('ub', 'uang', -100, { key: 'jd_uang_bunga', at: v([0.74, 0.62], [0.5, 0.33]), skala: v(4, 4.4), sudut: 90, masuk: 'naik', dur: 220, depth: 149 }), G('amp', 'uang', -100, { key: 'jd_amplop_belanja', at: v([0.74, 0.64], [0.5, 0.35]), skala: v(4.2, 4.6), masuk: 'naik', dur: 220, depth: 150 }), G('ub', 'dari', 0, { ke: v([0.74, 0.24], [0.5, 0.17]), dur: 420, ease: 'Quad.easeOut' }), di('dari', 0, { sfx: 'tick' }), gGoyang('amp', 'dari', 60, 3, 3, 90), G('amp', 'amplop', 60, { key: 'jd_amplop_belanja_tipis', sy: 0.94, dur: 90 }), G('amp', 'amplop', 160, { sy: 1, dur: 140 }), di('amplop', 0, { gerak: 'andi', sudut: -4, dx: -1, dur: 200 }), G('ub', 'berbunga', 0, { sudut: 82, skala: v(4.4, 4.8), dur: 160 })),
        napas(140),
        L('j2-6',
          G('ub', '', 0, { hapus: 'naik' }), G('amp', '', 0, { hapus: 'turun' }), di('', 0, { tint: 0.45, color: '#2a1650', dur: 160 }, jadi('hendra', 'jd_hendra_duduk_tekan_0')),
          G('hp', '', 0, { key: 'jd_hp_iklan', at: v([0.68, 0.5], [0.5, 0.36]), skala: v(3.05, 3.05), masuk: 'naik', dur: 240, depth: 148 }), G('jmp', '', 60, { key: 'jd_jempol_0', at: v([0.885, 0.99], [0.83, 0.625]), skala: 3, masuk: 'naik', dur: 260, depth: 152 }), G('muka', '', -20, { key: 'jd_hendra_face_sendu', at: v([0.24, 0.72], [0.27, 0.835]), skala: v(7.6, 7), masuk: 'naik', dur: 220, depth: 150 }),
          kotak('HENDRA', 'Cuma lima\npuluh ribu.', v([0.27, 0.25], [0.74, 0.92]), v(24, 21), '#3a5a9a'), ...[-1, 1, -1, 1].flatMap((s, i) => G('muka', 0.12 + i * 0.2, 0, { sudut: s * 2, sy: s > 0 ? 1.02 : 1, dur: 150 })), G('jmp', 0.3, 0, { key: 'jd_jempol_1', dur: 80 }), G('jmp', 0.75, 0, { key: 'jd_jempol_0', dur: 80 })),
        napas(120),
        potong('dan', -420, L('j2-7',
          tutupKotak('', 60), G('jmp', '', 0, { ke: v([0.875, 0.96], [0.82, 0.61]), dur: 260 }), G('jmp', 'ditekan', -90, { key: 'jd_jempol_2', ke: v([0.85, 0.935], [0.808, 0.597]), dur: 85, ease: 'Quad.easeIn' }), G('hp', 'ditekan', 0, { sy: 0.97, sx: 1.02, sudut: -1.5, dur: 70 }), di('ditekan', 0, { sfx: 'stamp', vol: 0.7 }, { shake: 160, kuat: 0.008 }, { kilat: 200, terang: 0.3 }), G('hp', 'ditekan', 100, { sy: 1, sx: 1, sudut: 0, dur: 160, ease: 'Back.easeOut' }), G('muka', 'ditekan', 0, { key: 'jd_hendra_face_tegang', sudut: 0, dur: 100 }), G('jmp', 'ditekan', 260, { key: 'jd_jempol_0', ke: v([0.93, 1.06], [0.9, 0.67]), dur: 240 }),
          G('ub', 'uangnya', -80, { key: 'jd_uang_bunga', at: v([0.68, 0.2], [0.5, 0.17]), skala: v(5, 5.2), sudut: -6, masuk: 'turun', dur: 240, depth: 156 }), G('rp', 'uangnya', -20, { teks: '50.000', at: v([0.68, 0.39], [0.5, 0.285]), ukuran: v(34, 34), warna: '#ffffff', bg: '#1a1c2c', masuk: 'pop', depth: 157 }), G('ub', 'uangnya', 240, { sudut: 7, dur: 180 }), G('jmp', 'uangnya', 100, { hapus: 'turun' }), G('muka', 'uangnya', 0, { ke: v([0.25, 0.7], [0.29, 0.83]), sudut: 3, dur: 260 }),
          di('tersedot', -20, { sfx: 'dengung', vol: 0.6 }), G('ub', 'tersedot', -20, { ke: v([0.68, 0.46], [0.5, 0.34]), skala: 0.25, sudut: 400, dur: 460, ease: 'Cubic.easeIn' }), G('rp', 'tersedot', -60, { hapus: 'pudar', dur: 80 }), G('hp', 'tersedot', 0, { sx: 0.94, sy: 1.05, dur: 380 }), G('ub', 'ke dalam', 20, { hapus: 'pop', dur: 50 }), di('ke dalam', 20, { sfx: 'pop' }, { kilat: 160, terang: 0.25 }), G('hp', 'ke dalam', 20, { sx: 1.1, sy: 0.95, dur: 90 }), G('hp', 'ke dalam', 130, { sx: 1, sy: 1, dur: 200, ease: 'Back.easeOut' }),
          G('hp', 'layar', 0, { skala: v(3.3, 3.3), sudut: 3, dur: 110 }), G('hp', 'layar', 120, { sudut: -3, dur: 100 }))),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[86, 74, 1.55], [80, 76, 1.12]]), awal: [jadi('hendra', 'jd_hendra_duduk_kursi'), jadi('andi', 'jd_andi_duduk')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 61, y: 101, depth: 13 }, { id: 'andi', sprite: 'andi', x: AX, y: 87, depth: 10 }],
        props: [{ sprite: 'jd_meja_malam', x: 112, y: 108, scale: T, depth: 12, still: true }, { id: 'hp', sprite: 'jd_hp_mati', x: v(78, 76.5), y: 87, scale: 0.19, depth: 12.6, still: true }, { id: 'stoples', sprite: 'jd_tabungan_1', x: v(90, 87.5), y: 86, scale: 0.6, depth: 12.4, still: true }, { id: 'ampl', sprite: 'jd_amplop_belanja', x: v(127, 119), y: 87, scale: 0.4, depth: 12.5, still: true }, { id: 'kopi', sprite: 'jd_kopi_andi', x: AX, y: 87.5, scale: 0.72, depth: 12.7, still: true }, { id: 'cahaya', sprite: 'jd_cahaya_hp', x: v(77.5, 76), y: 96, scale: 1.5, depth: 12.55, hidden: true, still: true }],
      }), transition: 'swipe' },
      // ruangan yang sama: Andi terseret ke layar, kursinya kosong, Wulan masuk
      tempat('dapur_1_malam', [
        lanjut(
          di('dan', -420, cam([84, 76, 1.9], [84, 77, 1.02], 500)), ...[-3, 3, -4, 4].map((s, i) => di('dan', -360 + i * 85, { gerak: 'andi', sudut: s, dx: -i * 0.6, dur: 80 })), di('dan', -380, { sfx: 'dengung', vol: 0.7 }, { shake: 500, kuat: 0.004 }), ...[1, 2, 1, 2, 1, 2].map((f, i) => di('dan', -400 + i * 170, jadi('hendra', `jd_hendra_duduk_tekan_${f}`))),
          di('dan', 0, { hide: 'andi', dur: 20 }, { show: 'kursi', dur: 10 }, { show: 'terbang', dur: 10 }, { gerak: 'terbang', dx: -4, dy: -13, sudut: -14, dur: 200, ease: 'Quad.easeOut' }), di('dan', 110, jadi('terbang', 'jd_andi_meluncur_1')), di('andi', -70, { gerak: 'terbang', dx: -14, dy: -12, sudut: 8, sx: 0.86, sy: 0.95, dur: 150 }), di('andi', 90, { gerak: 'terbang', dx: HPX - AX + 3, dy: -14, sudut: -20, sx: 0.5, sy: 0.55, dur: 190, ease: 'Sine.easeIn' }), di('andi', 285, { gerak: 'terbang', dx: HPX - AX, dy: HPY - 86, sudut: -30, sx: 0.07, sy: 0.07, dur: 170, ease: 'Quad.easeIn' }), di('andi', 460, { hide: 'terbang', dur: 10 }, { show: 'kilau', dur: 10 }, { gerak: 'kilau', sx: 1.5, sy: 1.5, sudut: 40, dur: 110 }, { gerak: 'cahaya', sx: 1.5, sy: 1.5, dur: 110 }, { kilat: 160, terang: 0.18 }),
          di('andi', 100, { show: 'syal', dur: 10 }, { gerak: 'syal', dx: -16, dy: 3, sudut: -30, dur: 220 }), di('andi', 330, { gerak: 'syal', dx: HPX - AX + 10, dy: -6, sudut: 60, sx: 0.8, sy: 0.8, dur: 170, ease: 'Sine.easeIn' }), di('andi', 505, { gerak: 'syal', dx: HPX - AX + 8, dy: HPY - 73, sudut: 200, sx: 0.12, sy: 0.12, dur: 160, ease: 'Quad.easeIn' }), di('andi', 670, { hide: 'syal', dur: 10 }, { sfx: 'pop' }, { gerak: 'kilau', sx: 2, sy: 2, sudut: 90, dur: 90 }), di('andi', 765, { gerak: 'kilau', sx: 0.05, sy: 0.05, sudut: 160, dur: 140 }, { gerak: 'cahaya', dur: 200 }), di('andi', 910, { hide: 'kilau', dur: 10 }), goyang('hendra', 'andi', 560, 2, 3, 90), di('andi', 560, { gerak: 'kursi', sudut: 5, dur: 90 }), di('andi', 660, { gerak: 'kursi', sudut: -4, dur: 100 })),
        { gerak: 'kursi', dur: 160 }, { move: 'wulan', to: v(137, 129), dur: 620 }, { camera: cam([112, 74, 1.8], [114, 76, 1.12]).camera, dur: 420, ease: 'Cubic.easeInOut' },
        L('j2-8',
          di('', 120, jadi('wulan', 'jd_wulan_curiga'), { gerak: 'wulan', dy: -2.4, dur: 100 }), di('', 230, { gerak: 'wulan', dur: 150 }), kotak('WULAN', 'Lho, Andi pulang\nkok nggak pamit?', v([0.36, 0.27], [0.5, 0.235]), v(24, 22), '#a83a6a'), di('', 60, jadi('hendra', 'jd_hendra_duduk_tekan_0')),
          di(0.32, 0, cam([116, 75, 2.15], [114, 77, 1.24], 900)), di(0.34, 0, { gerak: 'wulan', sudut: -4, dx: -1.4, dur: 220 }), di(0.45, 0, { gerak: 'kopi', dy: -1, dur: 120 }), di(0.5, 0, { gerak: 'kopi', dur: 140 }), G('tny', 0.6, 0, { teks: '?', at: v([0.89, 0.27], [0.26, 0.4]), ukuran: 58, warna: '#ffcd75', masuk: 'pop' }), di(0.6, 0, { sfx: 'tick' }), di(0.68, 0, { gerak: 'wulan', sudut: 3, dx: 0, dur: 240 }), gGoyang('tny', 0.7, 0, 3, 10, 110)),
        ...[{ gambar: 'kt', hapus: 'pop', dur: 100 }, { gambar: 'kn', hapus: 'pop', dur: 100 }, { gambar: 'tny', hapus: 'pop', dur: 100 }, { sfx: 'dengung', vol: 0.5 }], { camera: cam([HPX, 82, 2.4], [HPX, 86, 1.6]).camera, dur: 300, ease: 'Sine.easeInOut' }, { camera: cam([HPX, HPY, 9], [HPX, HPY, 5]).camera, dur: 330, ease: 'Cubic.easeIn' },
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[88, 75, 1.7], [83, 77, 1.04]]), awal: [jadi('hendra', 'jd_hendra_duduk_tekan_2'), jadi('andi', 'jd_andi_duduk_panik'), jadi('terbang', 'jd_andi_meluncur_0'), { gerak: 'syal', dur: 0 }],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 61, y: 101, depth: 13 }, { id: 'andi', sprite: 'andi', x: AX, y: 87, depth: 10 }, { id: 'terbang', sprite: 'andi', x: AX, y: 87, depth: 20, hidden: true, flip: true }, { id: 'wulan', sprite: 'jd_wulan', x: v(172, 158), y: 87, depth: 9 }],
        props: [{ sprite: 'jd_meja_malam', x: 112, y: 108, scale: T, depth: 12, still: true }, { id: 'kursi', sprite: 'jd_kursi_depan', x: AX, y: 87, scale: T, depth: 9.5, hidden: true, still: true }, { id: 'stoples', sprite: 'jd_tabungan_1', x: v(90, 87.5), y: 86, scale: 0.6, depth: 12.4, still: true }, { id: 'ampl', sprite: 'jd_amplop_belanja_tipis', x: v(77, 76), y: 87, scale: 0.4, depth: 12.5, still: true }, { id: 'kopi', sprite: 'jd_kopi_andi', x: AX, y: 87.5, scale: 0.72, depth: 12.7, still: true }, { id: 'cahaya', sprite: 'jd_cahaya_hp', x: HPX - 1, y: HPY + 11, scale: 1.35, depth: 12.95, still: true }, { id: 'kilau', sprite: 'jd_kilau', x: HPX - 1.5, y: HPY + 1.5, scale: 0.9, depth: 21, hidden: true, still: true }, { id: 'syal', sprite: 'jd_syal', x: AX - 8, y: 74, scale: T, depth: 19, hidden: true, still: true }],
      }),
      // meluncur di dalam pipa yang panjang sekali
      { ...tempat('-', [
        potong('lalu', -60, L('j2-k',
          di('', 0, { gerak: 'lorong', dy: v(-274, -240), dur: 2560, ease: 'Linear' }, cam([96, 56, 1.3], [96, 54, 1.04], 900, 'Cubic.easeOut')), ...Array.from({ length: 13 }, (_, i) => di('', i * 150, jadi('andi', `jd_andi_meluncur_${i % 2}`))), di('sekali', 180, jadi('andi', 'jd_andi_meluncur_senang')),
          ...[[-9, -14], [8, 12], [-7, -10], [9, 14], [-5, -8], [6, 10], [0, 0]].map(([dx, a], i) => di('', i * 370, { gerak: 'andi', dx, dy: i % 2 ? 4 : -3, sudut: a, dur: 360, ease: 'Sine.easeInOut' })),
          ...[0, 1, 2, 3].flatMap(i => [0, 1, 2].map(k => di('', k * 800 + i * 60, { gerak: `u${i}`, dx: (k % 2 ? 1 : -1) * (6 + i * 2), dy: [-14, 10, -8][k] * (i % 2 ? 1 : -1), sudut: (k % 2 ? 60 : -50) * (i % 2 ? 1 : -1), dur: 780, ease: 'Sine.easeInOut' }))),
          di('meluncur', 0, { sfx: 'dengung', vol: 0.6 }), ...[0, 1, 2, 3, 4].map(i => di('pipa', i * 260, { sfx: 'tick', vol: 0.4 })), di('panjang', 0, cam([96, 56, 1.05], [96, 56, 1.0], 800)))),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 60, 1.75], [96, 56, 1.3]]), awal: [jadi('andi', 'jd_andi_meluncur_0'), { kilat: 260, terang: 0.4 }],
        actors: [{ id: 'andi', sprite: 'andi', x: 95, y: v(76, 72), scale: v(1.8, 1.7), depth: 12 }],
        props: [{ id: 'lorong', sprite: 'jd_lorong', x: 96, y: v(384, 353), scale: v(T, T * 0.92), depth: 1, still: true }, ...[[80, 34], [113, 48], [82, 92], [111, 100]].map(([x, y], i) => ({ id: `u${i}`, sprite: 'jd_uang_bunga', x, y, scale: 0.62, depth: i % 2 ? 13 : 11, angle: i * 40, still: true }))],
      }), bgImage: '-', noExt: true },
      // mendarat di karpet merah; tiga orang menunggu di ujungnya
      tempat('sambutan', [
        lanjut(
          di('lalu', -40, cam([96, 78, 1.5], [96, 79, 1.1], 700)), di('lalu', -50, { gerak: 'andi', dy: 3.6, sudut: 0, dur: 250, ease: 'Quad.easeIn' }), di('mendarat', 150, jadi('andi', 'jd_andi_jatuh_0'), { gerak: 'andi', sx: 1.14, sy: 0.84, dur: 60 }, { sfx: 'stamp' }, { shake: 260, kuat: 0.012 }, { smoke: 'd1' }, { smoke: 'd2' }), di('mendarat', 225, { gerak: 'andi', dur: 200, ease: 'Back.easeOut' }), di('mendarat', 285, { smoke: 'd1', on: false }, { smoke: 'd2', on: false }),
          ...[['uA', -60], ['uB', 60]].map(([u, a], i) => di('mendarat', 60 + i * 160, { gerak: u, dy: 118, dx: i ? 5 : -4, sudut: a, dur: 900, ease: 'Sine.easeInOut' })),
          di('karpet', 160, jadi('andi', 'jd_andi_jatuh_1')), goyang('andi', 'karpet', 200, 5, 4, 170), di('merah', 100, cam([96, 80, 1.85], [96, 80, 1.3], 800)),
          di('ujungnya', -330, jadi('andi', 'jd_andi_siap')), di('ujungnya', -250, jadi('andi', 'andi_0')), lonjak('andi', 'ujungnya', -330, 3), di('ujungnya', -60, cam([96, 66, 1.62], [96, 78, 1.14], 900, 'Cubic.easeInOut')), di('ujungnya', 160, { gerak: 'andi', dx: v(-22, -13), dur: 420, ease: 'Sine.easeInOut' }), di('ujungnya', 160, jadi('andi', 'andi_1')), di('ujungnya', 300, jadi('andi', 'andi_2')), di('ujungnya', 440, jadi('andi', 'andi_1')), di('ujungnya', 590, jadi('andi', 'jd_andi_curiga')),
          ...['umpan', 'bos', 'hampir'].flatMap((o, i) => [di('ada yang', i * 170 - 60, { show: o, dur: 90 }), di('ada yang', i * 170 - 60, { gerak: o, dy: 0, dur: 260, ease: 'Back.easeOut' }), di('ada yang', i * 170, { sfx: 'tick' })]).flat(), di('ada yang', 0, { sfx: 'dengung', vol: 0.5 }),
          di('menunggu', -40, cam([96, 76, 1.85], [96, 71, 1.28], 1500, 'Sine.easeInOut'), jadi('andi', 'jd_andi_panik')), di('menunggu', 0, { gerak: 'andi', dx: v(-22, -13), dy: -3, dur: 110 }), di('menunggu', 115, { gerak: 'andi', dx: v(-22, -13), dur: 150, ease: 'Bounce.easeOut' }), di('menunggu', 120, { gerak: 'bos', sx: 1.06, sy: 1.06, dur: 260 })),
        { together: [{ gerak: 'umpan', sudut: 4, dur: 260 }, { gerak: 'hampir', sudut: -4, dur: 260 }] }, napas(280), { together: [{ gerak: 'umpan', sudut: -3, dur: 280 }, { gerak: 'hampir', sudut: 3, dur: 280 }, { gerak: 'bos', dy: -1.5, dur: 160 }] }, napas(420),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 72, 1.25], [96, 88, 1]]),
        awal: [jadi('andi', 'jd_andi_meluncur_1'), { gerak: 'andi', dy: v(-46, -52), sudut: 14, dur: 0 }, { siluet: ['bos', 'umpan', 'hampir'] }, ...['umpan', 'bos', 'hampir'].map(o => ({ gerak: o, dy: 14, dur: 0 })), { gerak: 'uA', dur: 0 }],
        actors: [{ id: 'andi', sprite: 'andi', x: 96, y: 101, depth: 14 }, { id: 'umpan', sprite: 'jd_umpan', x: 83.5, y: 80, scale: 1, depth: 4, hidden: true }, { id: 'hampir', sprite: 'jd_hampir', x: 108.5, y: 80, scale: 1, depth: 4, hidden: true }, { id: 'bos', sprite: 'jd_bos', x: 96, y: 81, scale: 1.18, depth: 5, hidden: true }],
        props: [['uA', v(58, 78)], ['uB', v(120, 114)]].map(([id, x]) => ({ id, sprite: 'jd_uang_bunga', x, y: -14, scale: 0.6, depth: 13, still: true })).concat([['d1', 80], ['d2', 112]].map(([id, x]) => ({ id, sprite: 'jd_baut', x, y: 101, scale: 0.1, alpha: 0, depth: 13, still: true, smoke: { big: true, every: 90, on: false } }))),
      }),
    ] },
    // @@BAB (Bab 3 dan seterusnya)
  ],
};
