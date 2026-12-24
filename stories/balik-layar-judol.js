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
};
const TAMPIL = {};
const WAKTU_KATA = {   // { kata: ms } awal kata di audio jadi
  'j1-1': { hendra: 0, sampai: 340, berdiri: 640, karena: 1440, layarnya: 1700, bilang: 2050, hampir: 2310, menang: 2760, 'di balik': 3690, 'layar itu': 3980, kertas: 4880, hasilnya: 5200, sudah: 5470, dicap: 5720, cap: 5890, kalah: 6085 },
  'j1-2': { 'tiap menit': 0, 'rata-rata': 700, 'delapan puluh lima': 1110, 'lima juta': 1700, juta: 1840, rupiah: 2000, disetor: 2400, 'ke layar': 2790, 'seperti ini': 3170 },
  'j1-3': { kalau: 0, semua: 200, orang: 420, bisa: 610, melihat: 830, 'kertas itu': 1070, apa: 2090, pabrik: 2400, 'di baliknya': 2640, tutup: 2980, andaikan: 3820, 'kita tahu': 4240, tahu: 4430, terjadi: 4800, 'di balik layar': 5080, judi: 5700, online: 5960, ayo: 6660, 'kita lihat': 6830, lihat: 6960 },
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
  vSwap: true, bigTags: true, vLow: true, hLow: true, vGeser: 0, vTeks: 0.835, ukJam: 20, awalanJam: '', awanCepat: true, chapterCards: false, musikIkut: true,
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
          di('andaikan', -60, kw('')), di('andaikan', 0, { clock: 'BULAN', from: 3, to: 1, dur: 720 }, cam([92, 54, 1.02], [96, 54, 1.06], 900, 'Cubic.easeInOut')), di('andaikan', 60, { bigHook: 'ANDAIKAN\nKITA TAHU', size: v(62, 50), y: v(312, 578), dim: 0.34, dur: 1250 }),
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
          { id: 'lembar', sprite: 'jd_kertas_kalah', x: v(145.6, 94.2), y: v(98.6, 88.5), scale: v(0.42, 0.5), depth: 11.9, hidden: true, still: true },
          { id: 'asap1', sprite: 'jd_baut', x: v(60, vx(12)), y: v(74, vy(130)), scale: 0.1, alpha: 0, depth: 7, still: true, smoke: { big: true, every: 170, on: false } }, { id: 'asap2', sprite: 'jd_baut', x: v(110, vx(168)), y: v(74, vy(130)), scale: 0.1, alpha: 0, depth: 7, still: true, smoke: { big: true, every: 210, on: false } },
        ],
      }), bgImage: v('jd_belah_h_1_tutup', '-'), noExt: v(true, false) },
      // peta Gang Kenanga, bulan 1
      peta([
        lanjut(
          di('ayo', -90, cam([80, 61, 2], [87, 63, 1.2], 760, 'Cubic.easeOut')), di('ayo', 0, { ucap: 'andi', text: 'Ayo kita lihat!', lebar: v(15, 9), kepala: KEP }, { sfx: 'pop' }), ...[1, 0, 1, 0, 1, 0].map((f, i) => di('ayo', 40 + i * 180, jadi('andi', `jd_andi_ajak_${f}`))), di('ayo', -80, { move: 'w1', to: v(108, 97), dur: 1900 }, { move: 'w2', to: v(97, 98), toY: 88, dur: 1900 }), di('ayo', 800, { gerak: 'andi', sy: 0.95, dur: 110 }), di('ayo', 920, { gerak: 'andi', dur: 160 })),
        napas(620),
      ], {
        awal: [jadi('andi', 'jd_andi_ajak_0')], clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[86, 58, 1.45], [90, 60, 1.06]]),
        actors: [{ id: 'andi', sprite: 'andi', x: v(72, 73.6), y: 74, depth: 13, scale: 1.25 }, { id: 'w1', sprite: 'warga', x: v(126, 110), y: 62, scale: 0.62, depth: 10 }, { id: 'w2', sprite: 'girl', x: v(96, 99), y: 97, scale: 0.62, depth: 14 }],
        props: [{ sprite: 'jd_bayang', x: v(72, 73.6), y: 74.6, scale: 0.46, depth: 12.5, still: true }],
      }),
    ] },
    // @@BAB (Bab 2 dan seterusnya)
  ],
};
