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
  'j3-s': 'Martabak ini dibeli dari uang judi online, dan di pabriknya dicatat sebagai biaya iklan. Andi melihat bukunya, karena ia terjebak di dalam ha pe Hendra.',
  'j3-j': 'Yang menunggu ternyata panitia penyambutan, lengkap dengan pita dan kamera. Bukan untuk Andi, tapi untuk lima puluh ribu yang baru masuk.',
  'j3-1': 'Selamat datang di Pabrik Judi Onlen! Senyum dulu, ya!',
  'j3-2': 'Di atas sana, lima puluh ribu Hendra kembali jadi seratus lima puluh ribu. Entah kebetulan, entah tidak. Yang jelas, pabrik ini tahu cara memakainya.',
  'j3-2S': 'Sampai akhir cerita ini, Hendra menyetor tujuh juta delapan ratus lima puluh ribu. Yang pernah kembali, enam ratus lima puluh ribu.',
  'j3-3': 'Di rumah, sebagian uang itu jadi martabak, dan sisanya masuk stoples wisata.',
  'j3-4': 'Dari mana, Mas Hendra?',
  'j3-5': 'Ada yang bayar lebih di bengkel, Lan.',
  'j3-6': 'Itu bohongnya yang pertama, kecil saja, dan manis seperti martabak.',
  'j3-7': 'Di pabrik, pemiliknya, Bos Zonk, mencatat martabak yang sama di buku merah berjudul biaya iklan.',
  'j3-8': 'Itu bukan hadiah. Itu ongkos supaya dia kembali.',
  'j3-9': 'Di kolom sebelahnya ada target, dan satu kata ditulis paling besar. Besok.',
  'j3-k': 'Besoknya Hendra memang kembali, karena stoples itu tinggal kurang seratus ribu. Kali ini ia tidak menang, tapi anehnya juga tidak merasa kalah.',
  'j3-o': 'Kalau ada temanmu cerita pernah menang, coba tanya pelan-pelan. Sejak awal, sudah berapa yang ia setor?',
  'j4-s': 'Lampu ini berhenti satu kotak sebelum bintang, dan itu bukan kerusakan. Itu pekerjaannya. Andi menontonnya dari dalam ha pe Hendra, tempat ia terjebak.',
  'j4-j': 'Waktu mencari pintu keluar, Andi menemukan sebabnya di mesin paling sibuk di pabrik itu. Lampunya berjalan cepat, melambat, lalu berhenti satu kotak sebelum bintang.',
  'j4-1': 'Penjaganya bernama Mas Hampir. Kopinya hampir diminum, gajinya hampir naik, dan sudah sembilan tahun ini ia hampir pulang.',
  'j4-2': 'Di pabrik rekaan ini, kertas hasilnya dicetak dulu, baru lampunya jalan. Jadi lampu itu berlari cuma untuk ditonton.',
  'j4-3': 'Andi heran, kenapa tidak dibuat kalah telak saja sekalian?',
  'j4-4': 'Kalau kalah telak, orang tidur, Mas. Kalau hampir menang, orang begadang.',
  'j4-5': 'Di sebuah penelitian, hampir menang lebih menyebalkan daripada kalah biasa, tapi justru membuat orang ingin main lagi.',
  'j4-6': 'Buat Andi baru beberapa jam, tapi di atas sana sudah sebulan, dan Hendra masih begadang. Demi mengejar seratus ribu, sudah empat ratus ribu uang belanja yang masuk.',
  'j4-k': 'Supaya tetap betah, orang yang kalah juga perlu merasa dirayakan, dan dari ruangan sebelah terdengar terompet.',
  'j4-o': 'Kapan terakhir kali kamu bilang sekali lagi saja, padahal sudah lewat tengah malam? Boleh cerita di komentar.',
  'jk-s': 'Dan kalau kamu atau temanmu susah berhenti main judi, ada yang siap mendengarkan. Telepon satu satu sembilan ekstensi delapan. Gratis.',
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
  // Bab 3: diukur dengan menyejajarkan suara jadi ke ucapan pembanding (DTW), ketelitian +-60 ms.
  'j3-s': { martabak: 0, dibeli: 630, uang: 1450, 'judi online': 1670, 'dan di': 2660, pabriknya: 2890, dicatat: 3400, biaya: 4160, iklan: 4460, andi: 5450, melihat: 5730, bukunya: 6080, karena: 6730, terjebak: 7130, 'di dalam': 7510, 'ha pe': 7830, hendra: 8080 },
  'j3-j': { yang: 0, menunggu: 250, ternyata: 740, panitia: 1260, penyambutan: 1660, lengkap: 2650, pita: 3240, kamera: 3720, 'bukan untuk': 4600, andi: 5130, tapi: 5720, 'lima puluh': 6430, ribu: 6990, baru: 7430, masuk: 7630 },
  'j3-1': { selamat: 0, datang: 350, pabrik: 810, 'judi onlen': 1440, onlen: 1750, senyum: 2450, dulu: 2860, ya: 3130 },
  'j3-2': { 'di atas': 0, lima: 910, hendra: 1550, kembali: 1880, jadi: 2240, 'seratus lima puluh': 2470, ribu: 3330, 'entah kebetulan': 4260, kebetulan: 4440, 'entah tidak': 5170, 'yang jelas': 6160, 'pabrik ini': 6970, tahu: 7550, cara: 7960, memakainya: 8240 },
  'j3-2S': { sampai: 0, akhir: 420, hendra: 1590, menyetor: 1950, tujuh: 2300, delapan: 3000, lima: 3670, 'yang pernah': 4650, kembali: 5010, 'enam ratus': 5620, ribu: 6560 },
  'j3-3': { 'di rumah': 0, sebagian: 710, uang: 1080, jadi: 1560, martabak: 1740, 'dan sisanya': 2630, masuk: 3240, stoples: 3550, wisata: 3960 },
  'j3-6': { itu: 0, bohongnya: 230, pertama: 850, kecil: 1690, 'dan manis': 2790, manis: 2950, seperti: 3290, martabak: 3550 },
  'j3-7': { 'di pabrik': 0, pemiliknya: 890, 'bos zonk': 1810, mencatat: 2550, martabak: 2970, sama: 3650, buku: 4020, merah: 4410, berjudul: 4730, 'biaya iklan': 5190, iklan: 5640 },
  'j3-8': { itu: 0, bukan: 580, hadiah: 1390, 'itu ongkos': 2670, ongkos: 2980, supaya: 3540, kembali: 4100 },
  'j3-9': { di: 0, kolom: 110, sebelahnya: 460, target: 1340, 'dan satu': 2320, kata: 2800, ditulis: 3160, 'paling besar': 3620, besok: 4830 },
  'j3-k': { besoknya: 0, hendra: 560, memang: 920, kembali: 1240, karena: 2350, stoples: 2690, tinggal: 3300, kurang: 3590, 'seratus ribu': 3870, 'kali ini': 5060, tidak: 5650, menang: 5920, tapi: 6720, anehnya: 6980, 'tidak merasa': 7460, merasa: 7910, kalah: 8270 },
  'j3-o': { kalau: 0, temanmu: 370, cerita: 760, pernah: 1040, menang: 1310, 'coba tanya': 1960, tanya: 2170, pelan: 2370, 'sejak awal': 3240, 'sudah berapa': 4120, berapa: 4390, setor: 4950 },
  'jk-s': { dan: 0, kalau: 140, kamu: 400, atau: 610, temanmu: 740, susah: 1090, berhenti: 1430, judi: 2080, ada: 2930, siap: 3260, mendengarkan: 3500, telepon: 4460, ekstensi: 5760, delapan: 6330, gratis: 7080 },
  // Bab 4: penggal diukur dari jeda hening, kata di dalam penggal dibagi menurut suku kata (+-80 ms). 'kata 2' = kemunculan kedua di baris itu
  'j4-s': { lampu: 0, ini: 270, berhenti: 540, satu: 950, kotak: 1230, sebelum: 1500, bintang: 1910, dan: 2470, itu: 2620, bukan: 2910, kerusakan: 3210, 'itu 2': 4160, pekerjaannya: 4400, andi: 5560, menontonnya: 5830, dari: 6380, dalam: 6660, ha: 6930, pe: 7070, hendra: 7210, tempat: 7790, ia: 8060, terjebak: 8340 },
  'j4-j': { waktu: 0, mencari: 220, pintu: 550, keluar: 770, andi: 1490, menemukan: 1700, sebabnya: 2130, di: 2510, mesin: 2650, paling: 2930, sibuk: 3210, 'di 2': 3490, pabrik: 3630, itu: 3910, lampunya: 4790, berjalan: 5140, cepat: 5480, melambat: 6170, lalu: 6980, berhenti: 7230, satu: 7600, kotak: 7860, sebelum: 8100, bintang: 8480 },
  'j4-1': { penjaganya: 0, bernama: 690, mas: 1210, hampir: 1380, kopinya: 2250, 'hampir 2': 2640, diminum: 2900, gajinya: 3680, 'hampir 3': 4210, naik: 4560, dan: 5070, sudah: 5190, sembilan: 5430, tahun: 5790, ini: 6030, ia: 6420, 'hampir 4': 6780, pulang: 7150 },
  'j4-2': { di: 0, pabrik: 130, rekaan: 400, ini: 800, kertas: 1440, hasilnya: 1700, dicetak: 2080, dulu: 2470, baru: 3050, lampunya: 3390, jalan: 3890, jadi: 4690, lampu: 4880, itu: 5060, berlari: 5390, cuma: 5870, untuk: 6200, ditonton: 6520 },
  'j4-3': { andi: 0, heran: 370, kenapa: 990, tidak: 1370, dibuat: 1620, kalah: 1990, telak: 2250, saja: 2500, sekalian: 2750 },
  'j4-4': { kalau: 0, kalah: 640, telak: 1290, orang: 2190, tidur: 2780, mas: 3370, 'kalau 2': 3990, hampir: 4280, menang: 4580, 'orang 2': 5230, begadang: 5570 },
  'j4-5': { di: 0, sebuah: 100, penelitian: 380, hampir: 1080, menang: 1330, lebih: 1580, menyebalkan: 1830, daripada: 2330, kalah: 2830, biasa: 3080, tapi: 3760, justru: 4010, membuat: 4250, orang: 4620, ingin: 4870, main: 5110, lagi: 5230 },
  'j4-6': { buat: 0, andi: 300, baru: 600, beberapa: 900, jam: 1500, tapi: 2130, di: 2420, atas: 2560, sana: 2860, sudah: 3140, sebulan: 3440, dan: 4070, hendra: 4250, masih: 4610, begadang: 4970, demi: 6260, mengejar: 6510, seratus: 6890, ribu: 7270, 'sudah 2': 7820, empat: 8050, ratus: 8280, 'ribu 2': 8510, uang: 8740, belanja: 8960, yang: 9310, masuk: 9420 },
  'j4-k': { supaya: 0, tetap: 410, betah: 690, orang: 1250, yang: 1540, kalah: 1690, juga: 1980, perlu: 2270, merasa: 2570, dirayakan: 3000, dan: 4110, dari: 4220, ruangan: 4440, sebelah: 4770, terdengar: 5300, terompet: 5680 },
  'j4-o': { kapan: 0, terakhir: 250, kali: 630, kamu: 880, bilang: 1140, sekali: 1590, lagi: 1990, saja: 2250, padahal: 3000, sudah: 3370, lewat: 3620, tengah: 3870, malam: 4120, boleh: 4920, cerita: 5110, di: 5390, komentar: 5480 },
  // baris tokoh (suara final): penggal diukur dari jeda hening berkas jadi, kata di dalam penggal dibagi menurut suku kata (+-80 ms)
  'j2-3': { biar: 40, uang: 430, betah: 1100, 'di rumah': 1420, bu: 1820 },
  'j2-6': { cuma: 0, lima: 290, puluh: 594, ribu: 930 },
  'j2-8': { lho: 0, andi: 786, pulang: 1029, kok: 1342, nggak: 1470, pamit: 1641 },
  'j3-4': { dari: 0, mana: 230, mas: 480, hendra: 650 },
  'j3-5': { ada: 0, bayar: 390, lebih: 710, 'di bengkel': 1010, lan: 1480 },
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
// layar HP slot: HPJ(keadaan, saldo, o) -> kunci gambar; putarHP = simbol berputar (bayangan bertingkat), '-taruhan' tampil sesaat di awal
const HPJ = (...a) => (typeof jdHP === 'function' ? jdHP(...a) : 'jd_hp_hampir');
const putarHP = (kata, geser, ms, saldo, tampilPotong = 600, o = {}) => Array.from({ length: Math.ceil(ms / 70) }, (_, i) => G('hp', kata, geser + i * 70, { key: HPJ(`putar_${i % 3}`, saldo, { ...o, potong: i * 70 < tampilPotong }), saja: true })).flat();
const TEKAN = (hp, s) => [hp[0] + (22 * s + 36 * 3) / v(960, 540), hp[1] + (24.5 * s + 30 * 3) / v(540, 960)];   // letak jempol (skala 3) supaya ujungnya tepat di tombol putar
const HPB2 = v([0.68, 0.5], [0.5, 0.36]);   // HP di Bab 2 waktu tombol ditekan
const HP2 = v([0.7, 0.5], [0.62, 0.255]);
const KERTAS = v([0.815, 0.56], [0.62, 0.77]), SKK = v(4.1, 4.2);
const getarHP = (kata, geser, n, k = 1) => Array.from({ length: n }, (_, i) => G('hp', kata, geser + i * 90, { sudut: (i % 2 ? 2.4 : -2.4) * k, dur: 80 })).flat();
const kacaH = v({ id: 'kaca', sprite: 'jd_kaca_h_tegang', x: 96, y: 67.2, scale: 0.6, depth: 2 }, { id: 'kaca', sprite: 'jd_kaca_v_tegang', x: vx(90), y: vy(114), scale: FV, depth: 2 });
const UANG = Array.from({ length: 14 }, (_, i) => ({ id: `u${i}`, sprite: 'jd_uang_bunga', x: i % 2 ? v(177, 119.6) : v(15, 72.4), y: -6, scale: v(1.05, 0.58), depth: 46, angle: i % 4 < 2 ? 90 : -90, still: true }));
const alirUang = (kata, geser, jeda, dur) => UANG.flatMap((u, i) => di(kata, geser + Math.floor(i / 2) * jeda + (i % 2) * jeda * 0.45, { gerak: u.id, dy: 136, dur, ease: 'Linear' }));

const LALU = { teks: '2 BULAN\nSEBELUMNYA', at: [0.5, v(0.24, 0.27)], ukuran: v(46, 42), warna: '#ffcd75', bg: '#1a1c2c', masuk: 'pop', diam: true };   // kilas balik: jam pojok mundur 3 -> 1, tulisannya bertahan sampai Bab 2

// ---------- BAB 3 ----------
const lonjakKaca = [{ gerak: 'kaca', dy: -0.8, sx: 0.98, sy: 1.03, dur: 110 }], STX = 79;   // STX = letak stoples di meja makan
const NEON = v([], [{ id: 'neon', sprite: 'jd_neon_tegak', x: 96, y: 36, scale: T, depth: 2, still: true }]);   // 9:16: SELAMAT DATANG dua baris, menutup neon lebar yang terpotong
const KASL = k => ({ id: 'kasl', sprite: k, x: 96, y: 54, scale: 0.75, depth: 3, still: true });              // papan kas di dinding ruang catatan

// ---------- BAB 4 ----------
// mesin lampu: mesinnya benda (jd_mesin_*), lampu = urutan [bingkai, ms]; 9:16 menutup jalur lampu lama di latar tegak
const MESIN = v({ id: 'mesin', sprite: 'jd_mesin_mati', x: 100, y: 84, scale: 1.25, depth: 4, still: true }, { id: 'mesin', sprite: 'jd_mesin_mati', x: 96, y: vy(236), scale: 0.67, depth: 4, still: true });
const kacaM = v({ id: 'kaca', sprite: 'jd_kaca_v_tegang', x: 99.6, y: 35.4, scale: 0.32, depth: 2 }, { ...kacaH });
const lampu = (kata, geser, seq) => { let t = geser; return seq.flatMap(([m, ms]) => { const q = di(kata, t, jadi('mesin', `jd_mesin_${m}`)); t += ms; return q; }); };
const lari = (n, ms, mulai = 0) => Array.from({ length: n }, (_, i) => [(i + mulai) % 5, ms]);
const kedipMerah = (kata, geser, n, m = 'stop') => Array.from({ length: n }, (_, i) => di(kata, geser + i * 150, jadi('mesin', `jd_mesin_${i % 2 ? m : 'stop_b'}`))).flat();
const ruangMesin = (steps, o = {}) => ({ ...tempat('mesin', steps, { note: ILUS, noteY: NY, endPause: 0, ...o, props: [...v([], [tegak('jd_belah_v_pabrik')]), kacaM, MESIN, ...(o.props || [])] }), ...v({}, { bgImage: '-', noExt: true }) });
const PINTU = v(130, 118), pintuP = { id: 'pintu', sprite: 'jd_pintu_pabrik', x: PINTU, y: 78, scale: 1.2, depth: 3, still: true }, YM = v(100, 97), SM = v(T, 1.25);
const UANG8 = UANG.slice(0, 8);   // 8 lembar x 50.000 = 400.000
// aturan tulisan 9:16: jarak minimal 5% lebar layar tiap sisi -> baris terpanjang x ukuran <= +-490 (mis. 15 huruf = 32 px); lebih panjang = dua baris
const TB = v([0.86, 0.6], [0.4, 0.86]), JP = f => [TB[0] + 43 * v(2, 1.7) / v(960, 540) + (f ? 0 : 0.055), TB[1] + 35 * v(2, 1.7) / v(540, 960) + (f ? 0 : 0.045)];
const tekanLagi = (kata, t) => [...G('jp', kata, t, { key: 'jd_jempol_3', ke: JP(1), dur: 90 }), ...G('tb', kata, t + 70, { key: 'jd_tombol_lagi_1', dur: 40 }), ...di(kata, t + 70, { sfx: 'tick' }), ...G('jp', kata, t + 170, { key: 'jd_jempol_0', ke: JP(0), dur: 120 }), ...G('tb', kata, t + 170, { key: 'jd_tombol_lagi_0', dur: 40 })];
const HPB = { key: v('jd_bingkai_hp_h', 'jd_bingkai_hp_v'), at: [0.5, 0.5], skala: 3.6, masuk: 'pudar', dur: 120, depth: 140, diam: true };   // bingkai HP mengelilingi ruangan
const bingkaiHP = (kata, geser) => [...G('bhp', kata, geser, HPB), ...G('bhp', kata, geser + 130, { skala: 3, dur: 420, ease: 'Cubic.easeOut' }), ...di(kata, geser + 60, { sfx: 'pop', vol: 0.5 })];
const MESINV = v([], [{ ...MESIN, id: 'mesinv', depth: 2, sprite: 'jd_mesin_stop' }]);   // Bab 1 & 3: mesin yang sama menutup jalur lampu lama
const BUTIR = Array.from({ length: 34 }, (_, i) => ({ id: `bt${i}`, sprite: `jd_butir_${i % 5}`, x: PINTU - 4, y: 56, scale: v(0.75, 0.65), depth: 14, hidden: true, still: true }));
const jatuhButir = (kata, geser) => BUTIR.flatMap((b, i) => { const a = i * 2.4, x = -v(17, 11) + Math.cos(a) * v(20, 13) * (0.35 + (i % 7) / 9), y = -14 + (i * 7 % 12), t = geser + (i % 17) * 55; return [...di(kata, t, { show: b.id, dur: 10 }), ...di(kata, t, { gerak: b.id, dx: x * 0.8, dy: y, sudut: i * 40, dur: 230, ease: 'Quad.easeOut' }), ...di(kata, t + 235, { gerak: b.id, dx: x, dy: 40 + (i * 5 % 9), sudut: i * 40 + (i % 2 ? 300 : -300), dur: 1500 + (i * 131 % 700), ease: 'Sine.easeIn' })]; });
const JAM4 = typeof location !== 'undefined' && location.hash.split('--')[2] && location.hash.split('--')[3] !== 'long' ? undefined : 'BULAN 1';   // jam hanya di versi long
const mainHP = (kata, geser, dari, n, ms) => Array.from({ length: n }, (_, i) => { const t = geser + i * ms, sisa = dari - (i + 1) * 50000, p = Math.floor(ms * 0.42 / 70); return [...Array.from({ length: p }, (_, k) => G('hp', kata, t + k * 70, { key: HPJ(`putar_${k % 3}`, sisa, { potong: true }), saja: true })).flat(), ...G('hp', kata, t + p * 70, { key: HPJ('hampir', sisa), sudut: i % 2 ? 2 : -2, dur: 70 }), ...di(kata, t, jadi('hendra', 'jd_hendra_duduk_tekan_2')), ...di(kata, t + 130, jadi('hendra', 'jd_hendra_duduk_tekan_0')), ...di(kata, t, { sfx: 'tick', vol: 0.5 })]; }).flat();

const STORY = {
  title: 'Andaikan Kita Tahu yang Terjadi di Balik Layar Judi Online',
  subtitle: '',
  hd: true, judol: true, paylater2: true, kataCue: true, tempo: 59, waktuKata: WAKTU_KATA,
  vSwap: true, bigTags: true, vLow: true, hLow: true, tepiTulisan: 0.05, vGeser: 0, noteDepth: 185, vTeks: 0.835, ukJam: 20, awalanJam: '', awanCepat: true, chapterCards: false, musikIkut: true,
  captionStyle: 'keyword', sfx: true, sfxTambah: ['dengung', 'gunting'], audioDir: 'audio/balik-layar-judol', endPause: 350,

  chapters: [
    // ======================= BAB 1 · HOOK (hanya versi long) =======================
    { id: 'bab-1', title: 'Hook', short: false, scenes: [
      // dapur tengah malam: wajah Hendra + HAMPIR MENANG! terbaca sejak bingkai pertama
      tempat('dapur_2_malam', [
        potong('di balik', 330, L('j1-1',
          G('muka', '', 0, { sudut: -2.5, dur: 160 }), G('muka', '', 170, { sudut: 2, dur: 170 }), G('hp', '', 200, { key: HPJ('hampir', 50000), saja: true }), G('muka', '', 200, { key: 'jd_hendra_face_tegang', saja: true }), di('', 200, { sfx: 'buzz', vol: 0.4 }), getarHP('', 200, 4), di('', 0, cam([128, 60, 1.5], [112, 60, 1.06], 1300)),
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
          G('hp', 'di balik', 10, { ke: [0.5, v(1.27, 0.9)], skala: v(26, 24), dur: 330, ease: 'Cubic.easeIn' }))),
      ], {
        clock: 'BULAN 3', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[128, 60, 1.35], [112, 58, 1]]),
        awal: [{ gambar: 'hp', key: HPJ('putar_0', 50000, { potong: true }), ulang: [0, 1, 2].map(f => HPJ(`putar_${f}`, 50000, { potong: true })), at: HP1, skala: SKHP, sudut: 2.4, masuk: 'langsung', depth: 148 }, { gambar: 'muka', key: 'jd_hendra_face_tunggu', at: MK1, skala: SKMK, masuk: 'langsung', depth: 150 }, jadi('hendra', 'jd_hendra_tekan_0')],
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
          G('kertas', 'kalah', 330, { sudut: 1, dur: 260 }), di('kalah', 300, { gerak: 'andi', sudut: 4, dur: 200 })), napas(320),
      ], {
        clock: 'BULAN 3', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 38, 2.5], [96, 24, 2.1]]),
        actors: [{ id: 'andi', sprite: 'andi', x: v(33, 87), y: v(100, vy(180) + 0.5), scale: v(2.3, 1.55), depth: 12 }],
        awal: [jadi('andi', 'jd_andi_tempel'), { kilat: 220, terang: 0.35 }],
        props: v([kacaH], [tegak('jd_belah_v_pabrik'), kacaH, ...MESINV]),
      }), transition: 'sambung', ...v({}, { bgImage: '-', noExt: true }) },
      // seluruh layar serupa, seluruh kota
      tempat('langit', [
        L('j1-2',
          di('', 0, cam([96, 56, 1.02], [96, 54, 1], 900, 'Cubic.easeOut'), { sfx: 'dengung', vol: 0.4 }),
          ...['p0', 'p1'].map((p, i) => di('rata-rata', i * 60, { gerak: p, dur: 260, ease: 'Back.easeOut' })), di('rata-rata', 0, { tint: 0.5, color: '#12082a', dur: 260 }),
          G('angka', 'delapan puluh lima', -90, { teks: '±Rp85\nJUTA', at: [0.5, v(0.36, 0.36)], ukuran: v(92, 66), warna: '#ffcd75', masuk: 'hantam', depth: 158 }),
          G('angka', 'lima juta', 0, { skala: 1.08, dur: 120 }), G('angka', 'lima juta', 130, { skala: 1, dur: 160 }),
          G('menit', 'rupiah', 0, { teks: 'TIAP MENIT', at: [0.5, v(0.645, 0.515)], ukuran: v(44, 36), masuk: 'pop', depth: 158 }), G('smb', 'rupiah', 60, { teks: 'PPATK, Jan-Jun 2026, rata-rata', at: [0.5, v(0.925, 0.665)], ukuran: 16, warna: '#1a1c2c', bg: '#f4f4f4', masuk: 'pudar', depth: 158, diam: true }), G('setor', 'disetor', 0, { teks: 'DISETOR KE JUDOL', at: [0.5, v(0.79, 0.59)], ukuran: v(40, 30), warna: '#ff8a6b', masuk: 'pop', depth: 158 }), di('rupiah', 0, { sfx: 'pop' }),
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
          di('andaikan', -60, kw('')), di('andaikan', 0, cam([92, 54, 1.02], [96, 54, 1.06], 900, 'Cubic.easeInOut')), di('andaikan', 60, { bigHook: 'ANDAIKAN\nKITA TAHU', size: v(62, 44), y: v(232, 584), dim: 0.42, dur: v(1250, 960) }),
          di('andaikan', 0, { smoke: 'asap1', on: false }, { smoke: 'asap2', on: false }), di('andaikan', 250, { gerak: 'papan', dur: 300, ease: 'Back.easeOut' }), di('andaikan', 200, { gerak: 'baut', dur: 260 }), di('andaikan', 460, { hide: 'baut', dur: 60 }),
          di('kita tahu', 0, jadi('andi', 'jd_andi_ketuk_0')), ...[1, 0, 1, 0, 1, 0].map((f, i) => di('kita tahu', 160 + i * 170, jadi('andi', `jd_andi_ketuk_${f}`))),
          di('di balik layar', 60, cam([105, 82, 1.86], [98, 66, 1.26], 640, 'Cubic.easeInOut')), di('judi', -130, jadi('andi', 'jd_andi_siap_ajak')), di('judi', -60, jadi('andi', 'jd_andi_senang')), lonjak('andi', 'judi', -40, v(2, 0.8)), di('judi', 160, jadi('andi', 'jd_andi_siap_ajak')), ...[0, 1, 0, 1, 0].map((f, i) => di('judi', 230 + i * 170, jadi('andi', `jd_andi_ajak_${f}`))), di('judi', 120, jadi('hendra', 'jd_hendra_tekan_1')))),
      ], {
        clock: 'BULAN 3', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[92, 54, 1], [96, -54, 1]]), langit: v(0, 112),
        actors: [{ id: 'hendra', sprite: 'jd_hendra_tekan', x: v(101, vx(118)), y: v(50, vy(197, -56)), scale: v(0.85, 1.15), depth: 6 }, { id: 'andi', sprite: 'andi', x: v(134, 109), y: v(101.5, vy(268)), scale: v(1, 1.25), depth: 12 }],
        awal: [jadi('hendra', 'jd_hendra_tekan_0')],
        props: [
          ...v([], [tegak('jd_belah_v_rumah_1', -56), tegak('jd_belah_v_pabrik'), kacaH, ...MESINV]),
          { id: 'papan', sprite: v('jd_papan_belah_h', 'jd_papan_belah_v'), x: v(85.5, vx(90)), y: v(83.4, vy(176)), scale: v(0.75, FV / 0.4), depth: 8, still: true },
          { id: 'baut', sprite: 'jd_baut', x: v(60, vx(28)), y: v(78, vy(140)), scale: v(0.3, FV), depth: 9, hidden: true, still: true },
          { id: 'lembar', sprite: 'jd_kertas_kalah', x: v(145.6, 95.2), y: v(98.6, 88.5), scale: v(0.42, 0.5), depth: 11.9, hidden: true, still: true },
          { id: 'asap1', sprite: 'jd_baut', x: v(60, vx(12)), y: v(74, vy(130)), scale: 0.1, alpha: 0, depth: 7, still: true, smoke: { big: true, every: 170, on: false } }, { id: 'asap2', sprite: 'jd_baut', x: v(110, vx(168)), y: v(74, vy(130)), scale: 0.1, alpha: 0, depth: 7, still: true, smoke: { big: true, every: 210, on: false } },
        ],
      }), bgImage: v('jd_belah_h_1_tutup', '-'), noExt: v(true, false) },
      // peta Gang Kenanga, bulan 1
      peta([
        lanjut(
          di('ayo', -90, cam([80, 61, 2], [87, 63, 1.2], 760, 'Cubic.easeOut')), di('ayo', 40, { clock: 'BULAN', from: 3, to: 1, dur: 640 }, { sfx: 'pop' }), G('bln', 'ayo', 0, LALU), ...[1, 0, 1, 0, 1, 0].map((f, i) => di('ayo', 40 + i * 180, jadi('andi', `jd_andi_ajak_${f}`))), di('ayo', -80, { move: 'w1', to: v(108, 97), dur: 1350 }, { move: 'w2', to: v(97, 98), toY: 88, dur: 1350 }), di('ayo', 800, { gerak: 'andi', sy: 0.95, dur: 110 }), di('ayo', 920, { gerak: 'andi', dur: 160 })),
        napas(620),
      ], {
        awal: [jadi('andi', 'jd_andi_ajak_0')], clock: 'BULAN 3', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[86, 58, 1.45], [90, 60, 1.06]]),
        actors: [{ id: 'andi', sprite: 'andi', x: v(72, 73.6), y: 74, depth: 13, scale: 1.25 }, { id: 'w1', sprite: 'warga', x: v(126, 110), y: 62, scale: 0.62, depth: 10 }, { id: 'w2', sprite: 'girl', x: v(96, 99), y: 97, scale: 0.62, depth: 14 }],
        props: [{ sprite: 'jd_bayang', x: v(72, 73.6), y: 74.6, scale: 0.46, depth: 12.5, still: true }],
      }),
    ] },
    // ======================= BAB 2 · AMPLOP BUNGA (hanya versi long) =======================
    { id: 'bab-2', title: 'Amplop bunga', short: false, scenes: [
      // peta yang sama dengan akhir Bab 1 (posisi & kamera sama), kamera lalu menuju bengkel
      { ...peta([
        potong('hendra', -70, L('j2-j',
          di('', 0, jadi('andi', 'andi_0'), { move: 'w1', to: v(118, 108), dur: 1200 }), di('', 60, cam([112, 57, 2.1], [108, 58, 1.42], 960, 'Cubic.easeInOut')))),
      ], {
        transition: 'sambung', awal: [jadi('andi', 'jd_andi_ajak_0'), { gambar: 'bln', ...LALU, masuk: 'langsung' }], clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[80, 61, 2], [87, 63, 1.2]]),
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
          di('anaknya', 0, cam([102, 72, 2], [102, 74, 1.28], 700)), di('anaknya', -60, { tag: 'nisa', text: 'NISA, 8', color: '#2f9a72' }, { sfx: 'pop' }), lonjak('nisa', 'nisa', 0, 3.4), goyang('wulan', 'nisa', 60, 2, 3, 160),
          G('bus', 'anaknya', -330, { hapus: 'kanan' }), G('gajah', 'kebun binatang', 20, { key: 'jd_gambar_gajah', at: [v(0.77, 0.5), v(0.27, 0.27)], skala: v(4, 4.4), sudut: -3, masuk: 'naik', dur: 240 }), di('kebun binatang', 0, { sfx: 'pop' }), gGoyang('gajah', 'binatang', 60, 3, 4, 110),
          di('kebun binatang', -40, { untag: 'nisa' }), G('gajah', 'yang masih', -60, { ke: [v(0.86, 0.5), v(0.22, 0.215)], skala: v(2.9, 3.3), dur: 320 }), di('yang masih', -80, cam([86, 76, 2.5], [88, 80, 1.62], 560, 'Cubic.easeInOut')),
          G('gajah', 'kurang', -200, { hapus: 'naik' }), di('kurang', -20, { gerak: 'stoples', sudut: -7, dur: 100 }), di('kurang', 90, { gerak: 'stoples', sudut: 6, dur: 110 }), di('kurang', 220, { gerak: 'stoples', dur: 160 }), G('krg', 'kurang', -20, { teks: 'KURANG\n200 RIBU', at: [v(0.8, 0.5), v(0.82, 0.84)], ukuran: v(38, 40), warna: '#ff8a6b', masuk: 'pop' }), di('kurang', 0, { sfx: 'buzz', vol: 0.5 }), G('krg', 'dua ratus', 0, { skala: 1.1, dur: 120 }), G('krg', 'ribu', 0, { skala: 1, dur: 160 })),
        napas(260),
        L('j2-2',
          G('krg', '', 0, { hapus: 'pop' }), di('', 0, cam([88, 74, 1.72], [84, 76, 1], 620, 'Cubic.easeInOut'), { move: 'hendra', to: 62, dur: 700 }), lonjak('nisa', '', 200, 2),
          di('tenang', 80, jadi('hendra', 'jd_hendra_lembar')), di('tenang', 100, { sfx: 'pop', vol: 0.5 }), di('saja', 160, { show: 'lbr', dur: 20 }, { lempar: 'lbr', to: 82, toY: 72, tinggi: 9, putar: 90, sudut: 90, dur: 300 }, jadi('hendra', 'jd_hendra_senang')), di('saja', 455, { gerak: 'lbr', dy: 9, sudut: 90, sx: 0.7, sy: 0.7, dur: 130 }), di('saja', 590, { hide: 'lbr', dur: 40 }, { swap: 'stoples', to: 'jd_tabungan_1', dur: 0 }, { sfx: 'tick' }, { gerak: 'stoples', sx: 1.1, sy: 0.9, dur: 80 }), di('saja', 680, { gerak: 'stoples', dur: 160, ease: 'Back.easeOut' }),
          di('sibuk', -80, cam([102, 74, 2.3], [102, 75, 1.36], 620, 'Cubic.easeInOut')), ...[0, 1, 0, 1, 1, 0, 1].map((f, i) => di('sibuk', i * 190, jadi('nisa', `jd_nisa_duduk_tempel_${f}`))), di('menempelkan', 0, { sfx: 'tick', vol: 0.6 }), di('menempelkan', 380, { sfx: 'tick', vol: 0.6 }), goyang('nisa', 'sibuk', 60, 5, 2.4, 170),
          G('amp', 'gambar', -80, { key: 'jd_amplop_polos', at: [0.5, v(0.56, 0.36)], skala: v(5.2, 5.4), masuk: 'naik', dur: 240, depth: 150 }), G('stk', 'bunga', -60, { key: 'jd_stiker_bunga', at: [v(0.74, 0.78), v(0.26, 0.2)], skala: v(4.6, 5), sudut: 24, masuk: 'pop', dur: 200, depth: 152 }), di('bunga', -20, { sfx: 'pop' }), G('stk', 'bunga', 170, { sudut: -10, dur: 200 }),
          G('stk', 'amplop', -130, { ke: v([0.609, 0.70], [0.703, 0.443]), skala: v(3, 3.1), sudut: 0, dur: 150, ease: 'Quad.easeIn' }), G('amp', 'amplop', 20, { key: 'jd_amplop_belanja', sy: 0.92, sx: 1.04, dur: 70 }), G('stk', 'amplop', 40, { hapus: 'pudar', dur: 40 }), di('amplop', 20, { sfx: 'stamp', vol: 0.5 }, { shake: 90, kuat: 0.004 }), G('amp', 'amplop', 110, { sy: 1, sx: 1, dur: 180, ease: 'Back.easeOut' }), gGoyang('amp', 'belanja', 0, 2, 4, 110),
          G('amp', 'ibunya', -60, { hapus: 'turun' }), di('ibunya', -120, jadi('wulan', 'jd_wulan_amplop_senang'), jadi('nisa', 'jd_nisa_duduk_meja_senang'), cam([116, 72, 2.05], [115, 73, 1.24], 460, 'Cubic.easeOut')), di('ibunya', -20, { tag: 'wulan', text: v('WULAN, PENJAHIT', 'WULAN\nPENJAHIT'), color: '#a83a6a' }), lonjak('wulan', 'ibunya', 0, 2.4)),
        napas(680),
        L('j2-3',
          di('', 0, { untag: 'wulan' }, { tint: 0.28, color: '#5a2a10', dur: 160 }), G('muka', '', -30, { key: 'jd_nisa_face_senang', at: v([0.28, 0.66], [0.5, 0.775]), skala: v(8.2, 9.4), masuk: 'naik', dur: 220, depth: 150 }), bicara('muka', 'jd_nisa_face_biasa', 'jd_nisa_face_senang', 170, 10), kotak('NISA', 'Biar uangnya betah\ndi rumah, Bu.', v([0.7, 0.3], [0.5, 0.21]), v(24, 22), '#2f9a72'),
          G('muka', 'uang', -160, { sudut: -4, dur: 200 }), G('ub', 'uang', -40, { key: 'jd_uang_bunga', at: v([0.7, 0.66], [0.5, 0.38]), skala: v(4.4, 4.2), sudut: -8, masuk: 'pop', depth: 152 }), di('uang', -40, { sfx: 'pop' }), G('muka', 'betah', 0, { sudut: 4, dur: 220 }), gGoyang('ub', 'betah', 60, 4, 7, 120), G('muka', 'bu', -60, { sudut: 0, skala: v(8.6, 9.7), dur: 220 })),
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
          G('hp', 'kurang', 0, { skala: v(3.25, 2.95), sudut: 0, dur: 120 }), G('st', 'sedikit', 0, { sudut: -5, dur: 110 }), G('hp', 'lagi', 0, { skala: v(3.4, 3.05), sudut: 3, dur: 130 }), G('st', 'lagi', 0, { sudut: 4, dur: 130 })),
        napas(200),
        L('j2-5',
          G('hp', '', 0, { hapus: 'kiri' }), G('st', '', 0, { hapus: 'kanan' }), di('', 0, { tint: 0, dur: 200 }, cam([110, 72, 2.1], [102, 73, 1.3], 460, 'Cubic.easeOut'), { gerak: 'hendra', dur: 200 }, jadi('hendra', 'jd_hendra_duduk_kursi')), di('', v(60, 480), { tag: 'andi', text: v('ANDI, SI PENJELAJAH', 'ANDI\nSI PENJELAJAH'), ...v({}, { dari: 0.5 }), color: '#6a45b8' }), lonjak('andi', '', 80, 2.6),
          di('yang malam', 0, jadi('andi', 'jd_andi_duduk')), di('yang malam', 260, { gerak: 'andi', sudut: 3, dur: 200 }), di('bertamu', 100, { gerak: 'andi', sudut: -3, dur: 220 }), di('bertamu', 420, { gerak: 'andi', dur: 200 }), goyang('hp', 'bertamu', 0, 5, 5, 80), di('bertamu', 0, { sfx: 'buzz', vol: 0.25 }), di('baru', -60, { hide: 'kopi', dur: 30 }, jadi('andi', 'jd_andi_duduk_pegang'), { untag: 'andi' }), di('baru', 0, cam([110, 73, 2.5], [102, 74, 1.5], 900)), lonjak('andi', 'mau', 0, 1), di('menyeruput', 0, jadi('andi', 'jd_andi_duduk_minum')), di('kopinya', 0, { gerak: 'andi', sudut: -3, dur: 200 }), di('waktu', 0, { gerak: 'andi', dur: 120 }),
          di('waktu', -40, cam([80, 76, 2], [83, 77, 1.04], 460, 'Cubic.easeInOut')), di('hendra', 60, jadi('andi', 'jd_andi_duduk_curiga')), di('menarik', -20, { hide: 'ampl', dur: 60 }, jadi('hendra', 'jd_hendra_duduk_tarik_0'), { sfx: 'pop', vol: 0.5 }), goyang('hendra', 'menarik', 40, 2, 2, 120), di('selembar', 100, jadi('hendra', 'jd_hendra_duduk_tarik_1')),
          G('ub', 'uang', -100, { key: 'jd_uang_bunga', at: v([0.74, 0.62], [0.5, 0.33]), skala: v(4, 4.4), sudut: 90, masuk: 'naik', dur: 220, depth: 149 }), G('amp', 'uang', -100, { key: 'jd_amplop_belanja', at: v([0.74, 0.64], [0.5, 0.35]), skala: v(4.2, 4.6), masuk: 'naik', dur: 220, depth: 150 }), G('ub', 'dari', 0, { ke: v([0.74, 0.24], [0.5, 0.17]), dur: 420, ease: 'Quad.easeOut' }), di('dari', 0, { sfx: 'tick' }), gGoyang('amp', 'dari', 60, 3, 3, 90), G('amp', 'amplop', 60, { key: 'jd_amplop_belanja_tipis', sy: 0.94, dur: 90 }), G('amp', 'amplop', 160, { sy: 1, dur: 140 }), di('amplop', 0, { gerak: 'andi', sudut: -4, dx: -1, dur: 200 }), G('ub', 'berbunga', 0, { sudut: 82, skala: v(4.4, 4.8), dur: 160 })),
        napas(140),
        L('j2-6',
          G('ub', '', 0, { hapus: 'naik' }), G('amp', '', 0, { hapus: 'turun' }), di('', 0, { tint: 0.45, color: '#2a1650', dur: 160 }, jadi('hendra', 'jd_hendra_duduk_tekan_0')),
          G('hp', '', 0, { key: HPJ('diam', 0), at: HPB2, skala: 3.05, masuk: 'naik', dur: 240, depth: 148 }), G('hp', 'puluh', 0, { key: HPJ('diam', 50000), saja: true }), di('puluh', 0, { sfx: 'tick' }), G('jmp', 'ribu', 0, { key: 'jd_jempol_0', at: v([0.96, 1.05], [0.93, 0.72]), skala: 3, masuk: 'naik', dur: 260, depth: 152 }), G('muka', '', -20, { key: 'jd_hendra_face_sendu', at: v([0.24, 0.72], [0.27, 0.835]), skala: v(7.6, 7), masuk: 'naik', dur: 220, depth: 150 }),
          kotak('HENDRA', 'Cuma lima\npuluh ribu.', v([0.27, 0.25], [0.74, 0.92]), v(24, 21), '#3a5a9a'), ...[-1, 1, -1, 1].flatMap((s, i) => G('muka', 0.12 + i * 0.2, 0, { sudut: s * 2, sy: s > 0 ? 1.02 : 1, dur: 150 }))),
        napas(260),
        potong('dan', -420, L('j2-7',
          tutupKotak('', 60), G('jmp', '', 0, { ke: [TEKAN(HPB2, 3.05)[0] + 0.03, TEKAN(HPB2, 3.05)[1] + v(0.06, 0.035)], dur: 260 }), G('jmp', 'ditekan', -90, { key: 'jd_jempol_2', ke: TEKAN(HPB2, 3.05), dur: 85, ease: 'Quad.easeIn' }), G('hp', 'ditekan', 0, { sy: 0.97, sx: 1.02, sudut: -1.5, dur: 70 }), putarHP('ditekan', 20, 3100, 0, 700), di('ditekan', 0, { sfx: 'stamp', vol: 0.7 }, { shake: 160, kuat: 0.008 }, { kilat: 200, terang: 0.3 }), G('hp', 'ditekan', 100, { sy: 1, sx: 1, sudut: 0, dur: 160, ease: 'Back.easeOut' }), G('muka', 'ditekan', 0, { key: 'jd_hendra_face_tegang', sudut: 0, dur: 100 }), G('jmp', 'ditekan', 260, { key: 'jd_jempol_0', ke: v([0.99, 1.12], [0.97, 0.76]), dur: 240 }),
          G('ub', 'ditekan', 160, { key: 'jd_uang_bunga', at: v([0.68, 0.2], [0.5, 0.17]), skala: v(5, 5.2), sudut: -6, masuk: 'turun', dur: 240, depth: 156 }), G('rp', 'ditekan', 220, { teks: '50.000', at: v([0.68, 0.39], [0.5, 0.285]), ukuran: v(34, 34), warna: '#ffffff', bg: '#1a1c2c', masuk: 'pop', depth: 157 }), G('ub', 'uangnya', 240, { sudut: 7, dur: 180 }), G('jmp', 'uangnya', 100, { hapus: 'turun' }), G('muka', 'uangnya', 0, { ke: v([0.25, 0.7], [0.29, 0.83]), sudut: 3, dur: 260 }),
          di('tersedot', -20, { sfx: 'dengung', vol: 0.6 }), G('ub', 'tersedot', -20, { ke: v([0.68, 0.46], [0.5, 0.34]), skala: 0.25, sudut: 400, dur: 460, ease: 'Cubic.easeIn' }), G('rp', 'tersedot', 240, { hapus: 'pudar', dur: 80 }), G('hp', 'tersedot', 0, { sx: 0.94, sy: 1.05, dur: 380 }), G('ub', 'ke dalam', 20, { hapus: 'pop', dur: 50 }), di('ke dalam', 20, { sfx: 'pop' }, { kilat: 160, terang: 0.25 }), G('hp', 'ke dalam', 20, { sx: 1.1, sy: 0.95, dur: 90 }), G('hp', 'ke dalam', 130, { sx: 1, sy: 1, dur: 200, ease: 'Back.easeOut' }),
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
          di('dan', 0, { hide: 'andi', dur: 20 }, { show: 'kursi', dur: 10 }, { show: 'terbang', dur: 10 }, { gerak: 'terbang', dx: -4, dy: -13, sudut: -14, dur: 200, ease: 'Quad.easeOut' }), di('dan', 110, jadi('terbang', 'jd_andi_meluncur_1')), di('andi', -70, { gerak: 'terbang', dx: -14, dy: -12, sudut: 8, sx: 0.86, sy: 0.95, dur: 150 }), di('andi', 90, { gerak: 'terbang', dx: HPX - AX + 3, dy: -14, sudut: -20, sx: 0.5, sy: 0.55, dur: 190, ease: 'Sine.easeIn' }), di('andi', 285, { gerak: 'terbang', dx: HPX - AX, dy: HPY - 86, sudut: -30, sx: 0.07, sy: 0.07, dur: 170, ease: 'Quad.easeIn' }), di('andi', 460, { hide: 'terbang', dur: 10 }, { show: 'kilau', dur: 10 }, { gerak: 'kilau', dy: 1.7, sx: 1.5, sy: 1.5, dur: 110 }, { gerak: 'cahaya', sx: 1.5, sy: 1.5, dur: 110 }, { kilat: 160, terang: 0.18 }),
          di('andi', 100, { show: 'syal', dur: 10 }, { gerak: 'syal', dx: -16, dy: 3, sudut: -30, dur: 220 }), di('andi', 330, { gerak: 'syal', dx: HPX - AX + 10, dy: -6, sudut: 60, sx: 0.8, sy: 0.8, dur: 170, ease: 'Sine.easeIn' }), di('andi', 505, { gerak: 'syal', dx: HPX - AX + 8, dy: HPY - 73, sudut: 200, sx: 0.12, sy: 0.12, dur: 160, ease: 'Quad.easeIn' }), di('andi', 670, { hide: 'syal', dur: 10 }, { sfx: 'pop' }, { gerak: 'kilau', dy: 3.4, sx: 2, sy: 2, dur: 90 }), di('andi', 765, { gerak: 'kilau', dy: -3.2, sx: 0.05, sy: 0.05, dur: 140 }, { gerak: 'cahaya', dur: 200 }), di('andi', 910, { hide: 'kilau', dur: 10 }), goyang('hendra', 'andi', 560, 2, 3, 90), di('andi', 560, { gerak: 'kursi', sudut: 5, dur: 90 }), di('andi', 660, { gerak: 'kursi', sudut: -4, dur: 100 })),
        { gerak: 'kursi', dur: 160 }, { move: 'wulan', to: v(137, 129), dur: 620 }, { camera: cam([112, 74, 1.8], [114, 76, 1.12]).camera, dur: 420, ease: 'Cubic.easeInOut' },
        L('j2-8',
          di('', 120, jadi('wulan', 'jd_wulan_curiga'), { gerak: 'wulan', dy: -2.4, dur: 100 }), di('', 230, { gerak: 'wulan', dur: 150 }), kotak('WULAN', 'Lho, Andi pulang\nkok nggak pamit?', v([0.36, 0.27], [0.5, 0.235]), v(24, 22), '#a83a6a'), di('', 60, jadi('hendra', 'jd_hendra_duduk_tekan_0')),
          di('andi', -340, { gerak: 'wulan', sudut: 3, dx: 1, dur: 180 }, { sfx: 'tick', vol: 0.5 }), di('andi', -60, cam([116, 75, 2.15], [114, 77, 1.24], 900)), di('andi', -20, { gerak: 'wulan', sudut: -4, dx: -1.4, dur: 220 }), di('pulang', 0, { gerak: 'kopi', dy: -1, dur: 120 }), di('pulang', 120, { gerak: 'kopi', dur: 140 }), di('kok', 0, { sfx: 'tick' }), di('nggak', 0, { gerak: 'wulan', sudut: 3, dx: 0, dur: 240 })),
        ...[{ gambar: 'kt', hapus: 'pop', dur: 100 }, { gambar: 'kn', hapus: 'pop', dur: 100 }, { sfx: 'dengung', vol: 0.5 }], { camera: cam([HPX, 82, 2.4], [HPX, 86, 1.6]).camera, dur: 300, ease: 'Sine.easeInOut' }, { camera: cam([HPX, HPY, 9], [HPX, HPY, 5]).camera, dur: 330, ease: 'Cubic.easeIn' },
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[88, 75, 1.7], [83, 77, 1.04]]), awal: [jadi('hendra', 'jd_hendra_duduk_tekan_2'), jadi('andi', 'jd_andi_duduk_panik'), jadi('terbang', 'jd_andi_meluncur_0'), { gerak: 'syal', dur: 0 }],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 61, y: 101, depth: 13 }, { id: 'andi', sprite: 'andi', x: AX, y: 87, depth: 10 }, { id: 'terbang', sprite: 'andi', x: AX, y: 87, depth: 20, hidden: true, flip: true }, { id: 'wulan', sprite: 'jd_wulan', x: v(172, 158), y: 87, depth: 9 }],
        props: [{ sprite: 'jd_meja_malam', x: 112, y: 108, scale: T, depth: 12, still: true }, { id: 'kursi', sprite: 'jd_kursi_depan', x: AX, y: 87, scale: T, depth: 9.5, hidden: true, still: true }, { id: 'stoples', sprite: 'jd_tabungan_1', x: v(90, 87.5), y: 86, scale: 0.6, depth: 12.4, still: true }, { id: 'ampl', sprite: 'jd_amplop_belanja_tipis', x: v(77, 76), y: 87, scale: 0.4, depth: 12.5, still: true }, { id: 'kopi', sprite: 'jd_kopi_andi', x: AX, y: 87.5, scale: 0.72, depth: 12.7, still: true }, { id: 'cahaya', sprite: 'jd_cahaya_hp', x: HPX - 1, y: HPY + 11, scale: 1.35, depth: 12.95, still: true }, { id: 'kilau', sprite: 'jd_kilau', x: HPX + 0.5, y: HPY + 3, scale: 0.9, depth: 21, hidden: true, still: true }, { id: 'syal', sprite: 'jd_syal', x: AX - 8, y: 74, scale: T, depth: 19, hidden: true, still: true }],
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
        props: [...NEON, ...[['uA', v(58, 78)], ['uB', v(120, 114)]].map(([id, x]) => ({ id, sprite: 'jd_uang_bunga', x, y: -14, scale: 0.6, depth: 13, still: true })).concat([['d1', 80], ['d2', 112]].map(([id, x]) => ({ id, sprite: 'jd_baut', x, y: 101, scale: 0.1, alpha: 0, depth: 13, still: true, smoke: { big: true, every: 90, on: false } })))],
      }),
    ] },
    // ======================= BAB 3 · BIAYA IKLAN (long + short 1) =======================
    { id: 'bab-3', title: 'Biaya iklan', scenes: [
      // SHORT: martabak di meja -> uang judi online -> buku BIAYA IKLAN -> Andi terjebak di dalam HP (papan pabrik belum tampil)
      { ...tempat('dapur_1_malam', [
        L('j3-s',
          di('', 0, cam(null, [106, 76, 1.0], 1100, 'Cubic.easeOut')), lonjak('nisa', '', 240, 2.4), lonjak('wulan', '', 420, 1.8), di('martabak', 220, { tag: 'hendra', text: 'HENDRA, 39\nMONTIR', dari: 0.5, color: '#3a5a9a' }), lonjak('hendra', 'dibeli', 0, 2),
          di('uang', 40, { untag: 'hendra' }), G('hp', 'judi online', -40, { key: HPJ('diam', 0), at: [0.77, 0.23], skala: 2.1, sudut: 5, masuk: 'naik', dur: 240, depth: 148 }), di('judi online', 0, { sfx: 'buzz', vol: 0.5 }), G('uj', 'judi online', 60, { teks: 'UANG JUDI\nONLINE', at: [0.31, 0.26], ukuran: 31, warna: '#ff8a6b', masuk: 'pop' }), di('judi online', 120, jadi('hendra', 'jd_hendra_duduk_makan_sendu')), gGoyang('hp', 'judi online', 260, 4, 4, 90),
          G('uj', 'pabriknya', 60, { hapus: 'pop' }), G('hp', 'pabriknya', 60, { hapus: 'kanan' }), di('pabriknya', 0, { tint: 0.5, color: '#2a1650', dur: 240 }), G('buku', 'dicatat', -90, { key: 'jd_buku_iklan', at: [0.5, 0.4], skala: 4.9, sudut: -4, masuk: 'turun', dur: 260, depth: 150 }), di('dicatat', 110, { sfx: 'stamp', vol: 0.6 }, { shake: 160, kuat: 0.007 }),
          G('buku', 'biaya', -20, { skala: 5.7, sudut: 2, dur: 120 }), di('biaya', 0, { sfx: 'stamp' }, { shake: 200, kuat: 0.01 }), G('buku', 'iklan', 0, { skala: 5.4, sudut: -1, dur: 200 }),
          G('buku', 'andi', -120, { ke: [0.38, 0.33], skala: 4.3, sudut: -5, dur: 260 }), G('andi', 'andi', -110, { key: 'jd_andi_curiga', at: [0.73, 0.76], skala: 10.5, sudut: -4, masuk: 'kanan', dur: 260, depth: 151, diam: true }), G('na', 'andi', 40, { teks: 'ANDI', at: [0.3, 0.7], ukuran: 30, warna: '#ffffff', bg: '#6a45b8', masuk: 'pop', depth: 152 }), G('andi', 'melihat', 60, { ke: [0.69, 0.755], sudut: -8, dur: 220 }),
          G('buku', 'karena', -40, { hapus: 'kiri' }), G('na', 'karena', 0, { hapus: 'pop' }), G('andi', 'karena', 0, { key: 'jd_andi_panik', ke: [0.5, 0.55], sudut: 0, dur: 230 }),
          G('hp', 'terjebak', -170, { key: 'jd_hp_kosong', at: [0.5, 0.46], skala: 5.2, masuk: 'pudar', dur: 160, depth: 149, diam: true }), G('andi', 'terjebak', 0, { key: 'jd_andi_tempel_teriak', skala: 10.5, dur: 60 }), di('terjebak', 0, { sfx: 'stamp', vol: 0.7 }, { shake: 160, kuat: 0.008 }), gGoyang('andi', 'terjebak', 110, 4, 5, 90),
          G('hp', 'ha pe', 60, { skala: 5.4, sudut: -2, dur: 120 }), G('hp', 'hendra', 0, { ke: [0.5, 0.5], skala: 12, sudut: 0, dur: 380, ease: 'Cubic.easeIn' }), G('andi', 'hendra', 0, { skala: 14, dur: 380, ease: 'Cubic.easeIn' }), di('hendra', 0, { sfx: 'dengung', vol: 0.5 })),
      ], {
        only: 'short', clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[107, 84, 1.5], [107, 80, 1.1]]), awal: [jadi('hendra', 'jd_hendra_duduk_makan'), jadi('nisa', 'jd_nisa_duduk_makan'), jadi('wulan', 'jd_wulan_duduk_makan')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 91, y: 87, depth: 10 }, { id: 'nisa', sprite: 'jd_nisa', x: 107.5, y: 86, depth: 10 }, { id: 'wulan', sprite: 'jd_wulan', x: 124, y: 87, depth: 10 }],
        props: [{ sprite: 'jd_meja_malam', x: 108, y: 108, scale: T, depth: 12, still: true }, { id: 'mtb', sprite: 'jd_martabak', x: 107.5, y: 91, scale: 0.62, depth: 12.6, still: true }],
      }) },
      // LONG: menyambung dari tiga bayangan di ujung karpet; lampu menyala, ternyata panitia penyambutan
      { ...tempat('sambutan', [
        L('j3-j',
          di('menunggu', 0, { gerak: 'bos', dy: -1.5, dur: 160 }), di('ternyata', 0, { gerak: 'umpan', sudut: 4, dur: 200 }, { gerak: 'hampir', sudut: -4, dur: 200 }), di('ternyata', 220, { gerak: 'umpan', dur: 160 }, { gerak: 'hampir', dur: 160 }, { gerak: 'bos', dur: 160 }),
          di('panitia', -20, { siluet: ['bos', 'umpan', 'hampir'], on: false }, jadi('umpan', 'jd_umpan_senang'), jadi('bos', 'jd_bos_senang'), jadi('hampir', 'jd_hampir_senang'), { kilat: 260, terang: 0.45 }, { sfx: 'bel', vol: 0.5 }, { show: 'sorot', dur: 60 }), lonjak('umpan', 'panitia', 60, 3), lonjak('hampir', 'panitia', 150, 3), lonjak('bos', 'panitia', 240, 3), di('panitia', 120, jadi('andi', 'jd_andi_siap')),
          di('penyambutan', 0, cam([96, 60, 1.18], [96, 56, 1.06], 900)), di('penyambutan', 200, jadi('andi', 'jd_andi_senang')), lonjak('andi', 'penyambutan', 260, 2.4), lonjak('umpan', 'lengkap', 0, 2),
          di('pita', -120, { show: 'pita', dur: 40 }, { gerak: 'pita', dur: 240, ease: 'Back.easeOut' }), di('pita', 0, { sfx: 'pop' }, jadi('bos', 'jd_bos_gunting')), di('kamera', -40, jadi('umpan', 'jd_umpan_foto')), di('kamera', 180, jadi('umpan', 'jd_umpan_foto_kilat'), { kilat: 140, terang: 0.3 }, { sfx: 'tick' }), di('kamera', 380, jadi('umpan', 'jd_umpan_foto')),
          di('bukan untuk', -80, cam([88, 78, 1.8], [92, 76, 1.28], 620, 'Cubic.easeInOut'), jadi('andi', 'jd_andi_siap_ajak')), ...[0, 1, 0, 1, 0, 1].map((f, i) => di('bukan untuk', 60 + i * 170, jadi('andi', `jd_andi_ajak_${f}`))),
          di('tapi', -60, { show: 'uang', dur: 30 }, { gerak: 'sorot', dy: 0, dur: 500 }, cam([96, 80, 1.62], [96, 78, 1.14], 560, 'Cubic.easeInOut')), ...[-15, -20, -25, -30, -34].flatMap((y, i) => [...di('tapi', i * 230, { gerak: 'uang', dy: y - 3, sudut: i % 2 ? 7 : -7, dur: 110 }), ...di('tapi', i * 230 + 112, { gerak: 'uang', dy: y, sudut: i % 2 ? 3 : -3, dur: 100 })]), di('tapi', 280, jadi('andi', 'jd_andi_siap')), di('tapi', 380, jadi('andi', 'jd_andi_curiga')), ...['umpan', 'hampir', 'bos'].map((o, i) => lonjak(o, 'tapi', 200 + i * 90, 2)).flat(),
          G('rp', 'lima puluh', -40, { teks: '50.000', at: v([0.5, 0.88], [0.5, 0.885]), ukuran: v(34, 36), warna: '#ffffff', bg: '#1a1c2c', masuk: 'pop' }), di('lima puluh', 0, jadi('umpan', 'jd_umpan_silakan')),
          di('baru', -40, { swap: 'pita', to: 'jd_pita_1', dur: 0 }, { sfx: 'gunting' }, { gerak: 'bos', dy: -2, dur: 80 }), di('baru', 60, { gerak: 'bos', dur: 140 }), di('masuk', 40, { gerak: 'andi', dx: -2, sudut: -4, dur: 200 })),
        napas(260),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 76, 1.85], [96, 71, 1.28]]),
        awal: [jadi('andi', 'jd_andi_panik'), { siluet: ['bos', 'umpan', 'hampir'] }, { gerak: 'bos', sx: 1.06, sy: 1.06, dur: 0 }, { gerak: 'pita', dy: -70, dur: 0 }, { gerak: 'uang', dur: 0 }, { gerak: 'sorot', dy: 0, dur: 0 }],
        actors: [{ id: 'andi', sprite: 'andi', x: v(74, 83), y: 101, depth: 14 }, { id: 'umpan', sprite: 'jd_umpan', x: 83.5, y: 80, scale: 1, depth: 4 }, { id: 'hampir', sprite: 'jd_hampir', x: 108.5, y: 80, scale: 1, depth: 4 }, { id: 'bos', sprite: 'jd_bos', x: 96, y: 81, scale: 1.18, depth: 5 }],
        props: [...NEON, { id: 'uA', sprite: 'jd_uang_bunga', x: v(58, 78) - 4, y: 104, scale: 0.6, angle: -60, depth: 13, still: true }, { id: 'uB', sprite: 'jd_uang_bunga', x: v(120, 114) + 5, y: 104, scale: 0.6, angle: 60, depth: 13, still: true }, { id: 'pita', sprite: 'jd_pita_0', x: 96, y: 87, scale: v(0.66, 0.6), depth: 7, hidden: true, still: true }, { id: 'uang', sprite: 'jd_uang_bunga', x: 96, y: 122, scale: 1, depth: 13.5, hidden: true, still: true }, { id: 'sorot', sprite: 'jd_sorot', x: 96, y: 102, scale: 0.6, depth: 3, hidden: true, still: true }],
      }), only: 'long', transition: 'sambung' },
      // Mbak Umpan menyambut; pelat pabrik turun; foto pertama dipajang
      tempat('sambutan', [
        L('j3-1',
          di('', 0, cam([92, 72, 1.7], [96, 58, 1.08], 700, 'Cubic.easeOut')), lonjak('umpan', '', 40, 3), kotak('MBAK UMPAN, JURU SAMBUT', 'Selamat datang di\nPabrik Judi Onlen!', v([0.75, 0.875], [0.5, 0.905]), v(23, 23), '#c83a86'), di('datang', 60, { gerak: 'umpan', sudut: 4, dur: 160 }), di('pabrik', 100, { gerak: 'umpan', dur: 160 }),
          di('pabrik', -40, cam([96, 58, 1.3], [96, 57, 1.06], 420, 'Cubic.easeInOut')), di('judi onlen', -240, { gerak: 'papan', dy: 0, dur: 260, ease: 'Quad.easeIn' }), di('judi onlen', 30, { sfx: 'stamp' }, { shake: 260, kuat: 0.012 }, { gerak: 'papan', dy: -3, sudut: 1.6, dur: 100 }), di('judi onlen', 140, { gerak: 'papan', sudut: -1.2, dur: 110 }), di('judi onlen', 260, { gerak: 'papan', dur: 160 }), di('judi onlen', 40, { show: 'baut', dur: 20 }, { gerak: 'baut', dy: 5, sudut: 240, dur: 300, ease: 'Quad.easeIn' }), di('judi onlen', 350, { gerak: 'baut', dy: 5, sudut: 260, dur: 90 }), di('judi onlen', -200, ...v([], [{ swap: 'neon', to: 'jd_neon_tegak_mati', dur: 0 }])), di('judi onlen', 40, jadi('andi', 'jd_andi_panik')), lonjak('andi', 'judi onlen', 60, 2.6),
          tutupKotak('judi onlen', -170), di('senyum', -60, jadi('umpan', 'jd_umpan_foto'), cam([95, 62, 1.24], [96, 60, 1.1], 380, 'Cubic.easeOut')), G('sny', 'senyum', 0, { teks: 'SENYUM DULU, YA!', at: v([0.75, 0.875], [0.5, 0.9]), ukuran: 27, warna: '#3a2416', bg: '#fff3d8', masuk: 'pop' }), lonjak('umpan', 'senyum', 40, 1.6), di('dulu', 60, jadi('umpan', 'jd_umpan_foto_kilat'), { kilat: 240, terang: 0.7 }, { sfx: 'tick' }), di('dulu', 260, jadi('umpan', 'jd_umpan_foto'))),
        napas(180), ...[{ gambar: 'sny', hapus: 'pop', dur: 100 }, { swap: 'umpan', to: 'jd_umpan_senang', dur: 0 }, { show: 'foto', dur: 30 }, { sfx: 'pop' }], { together: [{ gerak: 'foto', sudut: -5, dur: 200, ease: 'Back.easeOut' }, { camera: cam([105, 50, 1.1], [98, 56, 1.14]).camera, dur: 420, ease: 'Cubic.easeOut' }] }, napas(240),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[90, 72, 1.5], [96, 57, 1.08]]), awal: [jadi('umpan', 'jd_umpan_silakan'), jadi('andi', 'jd_andi_curiga'), jadi('bos', 'jd_bos_senang'), jadi('hampir', 'jd_hampir_senang'), { gerak: 'papan', dy: v(-52, -62), dur: 0 }, { gerak: 'foto', sudut: 14, sx: 0.3, sy: 0.3, dur: 0 }],
        actors: [{ id: 'umpan', sprite: 'jd_umpan', x: v(86, 92), y: 97, depth: 12 }, { id: 'andi', sprite: 'andi', x: v(62, 79), y: 101, depth: 14 }, { id: 'hampir', sprite: 'jd_hampir', x: v(112, 113), y: v(84, 88), scale: 1.2, depth: 6 }, { id: 'bos', sprite: 'jd_bos', x: v(98, 104), y: v(83, 84), scale: 1.2, depth: 5 }],
        props: [...NEON, { id: 'papan', sprite: v('jd_papan_hampir_pelat', 'jd_papan_hampir_v_pelat'), x: 96, y: v(41, 53), scale: v(1.2, 1.35), depth: 8, still: true }, { id: 'baut', sprite: 'jd_baut', x: v(146, 116), y: v(98, 100), scale: 0.5, depth: 15, hidden: true, still: true }, { id: 'foto', sprite: 'jd_foto_hendra', x: v(142, 117), y: v(67, 62), scale: v(0.55, 0.42), depth: 9, hidden: true, still: true }],
      }),
      // di atas kaca: 50.000 kembali jadi 150.000. Angkanya kecil, tanpa pesta; pabrik langsung memakainya sebagai CONTOH
      { ...tempat('atap_kaca', [
        L('j3-2',
          di('', 0, cam([96, 44, 1.12], [96, 46, 1.06], 900, 'Cubic.easeOut')), di('lima', 0, lonjakKaca), G('hp', '', 40, { key: HPJ('putar_0', 0), at: v([0.855, 0.47], [0.5, 0.575]), skala: v(2.6, 2.55), masuk: 'naik', dur: 260, depth: 156 }), putarHP('', 110, 700, 0, 0), putarHP('lima', -40, 1500, 0, 700), di('kembali', 0, lonjakKaca, jadi('andi', 'jd_andi_siap')),
          di('seratus lima puluh', -40, { swap: 'kaca', to: v('jd_kaca_h_senang', 'jd_kaca_v_senang'), dur: 0 }, lonjakKaca), G('hp', 'seratus lima puluh', -40, { key: HPJ('dapat', 150000, { dapat: 150000 }), dur: 60 }), di('seratus lima puluh', 0, { sfx: 'tick' }), di('ribu', 0, jadi('andi', 'jd_andi_curiga')),
          di('entah kebetulan', -420, cam([96, 62, 1.22], [96, 56, 1.06], 600, 'Cubic.easeInOut')), G('hp', 'entah kebetulan', -200, { hapus: 'turun' }), di('entah kebetulan', 60, jadi('umpan', 'jd_umpan_bahu')), lonjak('umpan', 'entah kebetulan', 80, 2.4), di('kebetulan', 200, { gerak: 'umpan', sudut: -6, dur: 220 }), di('entah tidak', 0, { gerak: 'umpan', sudut: 6, dur: 240 }), di('entah tidak', 400, { gerak: 'umpan', dur: 200 }), di('entah tidak', 100, { gerak: 'andi', sudut: -5, dur: 200 }),
          di('yang jelas', 0, jadi('umpan', 'jd_umpan_senang'), { gerak: 'andi', dur: 160 }, cam([96, 58, 1.06], [96, 60, 1.06], 700)), G('ft', 'pabrik ini', -200, { key: 'jd_foto_hendra', at: v([0.5, 0.5], [0.5, 0.36]), skala: v(4.6, 4.8), sudut: -7, masuk: 'naik', dur: 260, depth: 150 }), di('pabrik ini', -200, { tint: 0.35, color: '#120828', dur: 200 }, { sfx: 'pop' }), G('ft', 'tahu', 0, { sudut: 4, dur: 220 }),
          G('bk', 'cara', 40, { key: 'jd_bingkai_contoh', at: v([0.5, 0.515], [0.5, 0.37]), skala: v(7, 7.4), masuk: 'pudar', dur: 60, depth: 152 }), G('ft', 'cara', 40, { sudut: 0, dur: 140 }), G('bk', 'cara', 110, { skala: v(4.6, 4.8), dur: 160, ease: 'Quad.easeIn' }), G('ft', 'cara', 275, { key: 'jd_foto_contoh', ke: v([0.5, 0.515], [0.5, 0.37]), sy: 0.93, sx: 1.04, dur: 60 }), G('bk', 'cara', 285, { hapus: 'pudar', dur: 20 }), di('memakainya', -10, { sfx: 'stamp' }, { shake: 220, kuat: 0.011 }, jadi('andi', 'jd_andi_panik')), G('ft', 'memakainya', 80, { sx: 1, sy: 1, dur: 180, ease: 'Back.easeOut' })),
        napas(740),
        // short saja: angka akhirnya dibuka sekarang juga
        { ...L('j3-2S',
          G('ft', '', 0, { key: 'jd_foto_hendra', ke: v([0.5, 0.5], [0.5, 0.73]), skala: 2.5, sudut: -5, dur: 300 }), G('kas', '', 0, { key: 'jd_kas_kosong', at: v([0.5, 0.4], [0.5, 0.36]), skala: v(4, 3.4), masuk: 'turun', dur: 300, depth: 154 }), di('', 260, { sfx: 'stamp' }, { shake: 200, kuat: 0.009 }, { swap: 'kaca', to: v('jd_kaca_h_tegang', 'jd_kaca_v_tegang'), dur: 0 }), G('sa', 'akhir', -60, { teks: 'SAMPAI AKHIR CERITA', at: v([0.5, 0.75], [0.5, 0.545]), ukuran: 24, warna: '#ffcd75', bg: '#120828', masuk: 'pop' }), G('sa', 'hendra', 20, { hapus: 'pop' }), gGoyang('ft', 'hendra', 0, 3, 5, 130),
          G('kas', 'tujuh', -20, { key: 'jd_kas_disetor', skala: v(4.2, 3.55), dur: 90 }), di('tujuh', 0, { sfx: 'stamp' }, { shake: 200, kuat: 0.01 }), G('kas', 'tujuh', 120, { skala: v(4, 3.4), dur: 180 }), G('kas', 'delapan', 0, { sudut: -1.5, dur: 200 }), G('kas', 'lima', 0, { sudut: 1, dur: 200 }), G('ft', 'lima', 0, { sudut: 6, dur: 260 }),
          G('kas', 'yang pernah', 0, { sudut: 0, dur: 160 }), G('kas', 'enam ratus', -60, { key: 'jd_kas_terbuka', skala: v(4.1, 3.5), dur: 100 }), di('enam ratus', -40, { sfx: 'tick' }), G('kas', 'enam ratus', 100, { skala: v(4, 3.4), dur: 180 }), G('ft', 'enam ratus', 0, { sudut: -3, skala: 2.2, dur: 400 })), only: 'short' },
        { wait: 120, only: 'short' },
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 40, 1.5], [96, 38, 1.4]]), awal: [jadi('andi', 'jd_andi_siap'), jadi('umpan', 'jd_umpan_senang')],
        actors: [{ id: 'andi', sprite: 'andi', x: v(74, 84), y: v(100, 101), depth: 12 }, { id: 'umpan', sprite: 'jd_umpan', x: v(116, 107), y: v(100, 101), depth: 12 }],
        props: v([{ ...kacaH }], [tegak('jd_belah_v_pabrik'), kacaH, ...MESINV]),
      }), ...v({}, { bgImage: '-', noExt: true }) },
      // LONG: di rumah, uang itu jadi martabak; bohong pertama Hendra; lalu kamera turun menembus lantai ke pabrik
      { ...tempat('dapur_1_malam', [
        L('j3-3',
          di('', 0, cam([107, 72, 1.6], [104, 66, 1.02], 1300)), lonjak('nisa', '', 260, 2), di('uang', -60, { gerak: 'hendra', sudut: 3, dur: 200 }), di('jadi', 0, { gerak: 'hendra', dur: 160 }), di('martabak', -260, { show: 'mtb', dur: 20 }, { gerak: 'mtb', dy: 0, dur: 260, ease: 'Quad.easeIn' }), di('martabak', 10, { sfx: 'stamp', vol: 0.5 }, { shake: 140, kuat: 0.006 }, { gerak: 'mtb', sx: 1.1, sy: 0.88, dur: 70 }), di('martabak', 90, { gerak: 'mtb', dur: 170, ease: 'Back.easeOut' }),
          ...['nisa', 'wulan', 'hendra'].map((o, i) => lonjak(o, 'martabak', 60 + i * 90, 3)).flat(), di('martabak', 420, jadi('nisa', 'jd_nisa_duduk_makan'), { sfx: 'pop', vol: 0.5 }), di('martabak', 620, jadi('wulan', 'jd_wulan_duduk_makan')),
          di('dan sisanya', 0, cam([88, 78, 2.3], [89, 78, 1.42], 560, 'Cubic.easeInOut')), di('dan sisanya', 60, { show: 'lbr', dur: 20 }, { gerak: 'lbr', dy: -4, sudut: 8, dur: 180 }), di('masuk', -140, { lempar: 'lbr', to: STX, toY: 72, tinggi: 8, putar: 90, sudut: 90, dur: 300 }), di('masuk', 165, { gerak: 'lbr', dy: 9, sudut: 90, sx: 0.7, sy: 0.7, dur: 130 }), di('stoples', -10, { hide: 'lbr', dur: 40 }, { swap: 'stoples', to: 'jd_tabungan_2', dur: 0 }, { sfx: 'tick' }, { gerak: 'stoples', sx: 1.1, sy: 0.9, dur: 80 }), di('stoples', 80, { gerak: 'stoples', dur: 160, ease: 'Back.easeOut' }),
          G('krg', 'stoples', 200, { teks: 'KURANG 100\nRIBU LAGI', at: v([0.17, 0.42], [0.5, 0.86]), ukuran: v(28, 36), warna: '#ffcd75', masuk: 'pop' }), di('stoples', 220, { sfx: 'pop' })),
        napas(420), { gambar: 'krg', hapus: 'pop', dur: 120 }, napas(160),
        L('j3-4',
          di('', 0, { tint: 0.3, color: '#5a2a10', dur: 160 }), G('muka', '', -30, { key: 'jd_wulan_face_senang', at: v([0.28, 0.66], [0.5, 0.775]), skala: v(8.2, 9.4), masuk: 'naik', dur: 200, depth: 150, diam: true }), G('pt', '', 20, { key: 'jd_potong_martabak', at: v([0.44, 0.86], [0.8, 0.86]), skala: v(6, 5.6), sudut: 8, masuk: 'naik', dur: 220, depth: 152 }), kotak('WULAN', 'Dari mana,\nMas Hendra?', v([0.72, 0.34], [0.5, 0.22]), v(28, 26), '#a83a6a'),
          G('muka', 'mas', 0, { key: 'jd_wulan_face_curiga', sudut: -3, dur: 120 }), G('pt', 'mas', 0, { sudut: -4, dur: 160 }), di('mas', 0, { sfx: 'tick' })),
        napas(420),
        L('j3-5',
          tutupKotak('', 0), G('muka', '', 0, { hapus: 'kiri', dur: 220 }), G('pt', '', 0, { hapus: 'turun', dur: 220 }), di('', 0, { tint: 0, dur: 160 }, cam([80, 72, 3], [91, 72, 1.86], 260, 'Cubic.easeOut'), jadi('hendra', 'jd_hendra_duduk_garuk'), jadi('wulan', 'jd_wulan_duduk_makan_curiga')), G('kt', '', 130, { teks: 'Ada yang bayar lebih\ndi bengkel, Lan.', at: v([0.275, 0.31], [0.5, 0.215]), ukuran: v(24, 23), warna: '#3a2416', bg: '#fff3d8', masuk: 'pop', dur: 160, depth: 171, diam: true }), G('kn', '', 180, { teks: 'HENDRA', at: v([0.275, 0.182], [0.5, 0.147]), ukuran: 17, warna: '#ffffff', bg: '#3a5a9a', masuk: 'pop', dur: 140, depth: 172, diam: true }),
          di('bayar', 60, { gerak: 'hendra', sudut: -4, dur: 180 }), di('di bengkel', 0, { gerak: 'hendra', sudut: 3, dur: 200 }), di('lan', -80, { gerak: 'hendra', dur: 160 }), di('lan', 40, jadi('hendra', 'jd_hendra_duduk_makan_sendu'))),
        napas(260),
        L('j3-6',
          tutupKotak('', 0), di('', 0, cam([98, 74, 2.3], [98, 74, 1.4], 700)), G('bhg', 'pertama', -80, { teks: 'BOHONG\nPERTAMA', at: v([0.17, 0.33], [0.5, 0.24]), ukuran: v(38, 42), warna: '#ff8a6b', masuk: 'hantam' }), ...[0, 1, 2].flatMap(i => [...di('', 120 + i * 420, { gerak: 'hendra', sy: 0.97, sx: 1.02, dur: 190 }), ...di('', 320 + i * 420, { gerak: 'hendra', dur: 180 })]), lonjak('nisa', 'pertama', 160, 3), lonjak('nisa', 'kecil', 0, 2.4), goyang('nisa', 'kecil', 300, 3, 4, 130),
          di('kecil', 60, cam([100, 78, 2.7], [100, 77, 1.6], 1000)), G('bhg', 'dan manis', -60, { hapus: 'pop' }), di('dan manis', 60, cam([107.5, 88, 3], [107.5, 88, 1.8], 420, 'Cubic.easeInOut')), di('manis', 100, { gerak: 'mtb', sx: 1.06, sy: 0.94, dur: 110 }), di('manis', 220, { gerak: 'mtb', dur: 160 }), di('seperti', 40, { sfx: 'dengung', vol: 0.5 }), di('seperti', 40, cam([96, 144 + 52, 1.35], [96, 144 + 54, 1.04], 860, 'Cubic.easeInOut'))),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[107, 68, 1.35], [104, 64, 1.0]]), awal: [jadi('hendra', 'jd_hendra_duduk_meja_senang'), jadi('nisa', 'jd_nisa_duduk_meja_senang'), jadi('wulan', 'jd_wulan_duduk_meja_senang'), { gerak: 'mtb', dy: -76, dur: 0 }, jadi('bos', 'jd_bos_buku')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 91, y: 87, depth: 10 }, { id: 'nisa', sprite: 'jd_nisa', x: 107.5, y: 86, depth: 10 }, { id: 'wulan', sprite: 'jd_wulan', x: 124, y: 87, depth: 10 }, { id: 'bos', sprite: 'jd_bos', x: 96, y: 144 + 97, depth: 30 }],
        props: [{ sprite: 'jd_meja_malam', x: 108, y: 108, scale: T, depth: 12, still: true }, { id: 'mtb', sprite: 'jd_martabak', x: 108, y: 91, scale: 0.62, depth: 12.6, hidden: true, still: true }, { id: 'stoples', sprite: 'jd_tabungan_1', x: STX, y: 88, scale: 0.6, depth: 12.7, still: true }, { id: 'lbr', sprite: 'jd_uang', x: 88, y: 83, scale: 0.36, depth: 14, hidden: true, still: true },
          { sprite: 'jd_lapis_lantai', x: 96, y: 144, scale: T, depth: 21, still: true }, { sprite: 'jd_latar_arsip', x: 96, y: 252, scale: 0.6, depth: 20, still: true }, { sprite: 'jd_kas_terpal', x: 96, y: 144 + 54, scale: 0.75, depth: 22, still: true }],
      }), bawah: 110, only: 'long', transition: 'swipe' },
      // LONG: ruang catatan Bos Zonk, martabak yang sama masuk buku merah
      { ...tempat('arsip', [
        L('j3-7',
          di('', 0, cam([96, 62, 1.5], [96, 62, 1.1], 1100)), di('pemiliknya', 0, cam([96, 70, 1.9], [96, 66, 1.16], 900)), di('pemiliknya', 300, { gerak: 'bos', sudut: 3, dur: 200 }), di('bos zonk', -160, { gerak: 'bos', dur: 120 }), di('pemiliknya', 60, { tag: 'bos', text: v('BOS ZONK, PEMILIK PABRIK', 'BOS ZONK\nPEMILIK PABRIK'), ...v({}, { dari: 0.5 }), color: '#8a2460' }, { sfx: 'stamp', vol: 0.5 }), lonjak('bos', 'bos zonk', 0, 3),
          di('mencatat', 0, { untag: 'bos' }, { hide: 'kasl', dur: 200 }, { tint: 0.45, color: '#120828', dur: 200 }), G('buku', 'mencatat', 0, { key: 'jd_buku_iklan_judul', at: v([0.5, 0.52], [0.5, 0.46]), skala: v(4.4, 3.3), masuk: 'naik', dur: 260, depth: 148 }), di('mencatat', 60, { sfx: 'pop' }), G('str', 'martabak', 0, { key: 'jd_struk_martabak', at: v([0.63, 0.52], [0.68, 0.47]), skala: v(6.2, 5), sudut: 14, masuk: 'kanan', dur: 260, depth: 150 }), G('str', 'martabak', 330, { ke: v([0.33, 0.7], [0.27, 0.507]), skala: v(2.45, 1.95), sudut: -5, dur: 170, ease: 'Quad.easeIn' }), di('martabak', 500, { sfx: 'stamp', vol: 0.8 }, { shake: 160, kuat: 0.008 }), G('buku', 'martabak', 500, { sy: 0.95, dur: 70 }), G('buku', 'martabak', 580, { sy: 1, dur: 160, ease: 'Back.easeOut' }),
          G('str', 'buku', 170, { hapus: 'turun', dur: 260 }), G('buku', 'buku', 170, { hapus: 'turun', dur: 260 }), G('tutup', 'merah', -80, { key: 'jd_buku_iklan', at: v([0.5, 0.52], [0.5, 0.45]), skala: v(3.6, 4), sudut: 6, masuk: 'naik', dur: 260, depth: 151 }), G('tutup', 'berjudul', 60, { sudut: -3, dur: 260 }), G('tutup', 'biaya iklan', -110, { skala: v(6.6, 6.9), sudut: 0, dur: 110, ease: 'Quad.easeIn' }), di('biaya iklan', 0, { sfx: 'stamp' }, { shake: 260, kuat: 0.014 }), G('tutup', 'iklan', 0, { skala: v(5.5, 5.8), dur: 240, ease: 'Back.easeOut' })),
        napas(260), { gambar: 'tutup', hapus: 'turun', dur: 240 },
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 52, 1.35], [96, 54, 1.04]]), awal: [jadi('bos', 'jd_bos_buku')],
        actors: [{ id: 'bos', sprite: 'jd_bos', x: 96, y: 97, depth: 12 }], props: [KASL('jd_kas_terpal')],
      }), only: 'long', transition: 'sambung' },
      // Bos Zonk bicara; TARGET: KEMBALI BESOK; coretan Andi
      ...['long', 'short'].map(c => ({ ...tempat('arsip', [
        L('j3-8',
          di('', 0, { tint: 0.4, color: '#120828', dur: 160 }, cam([96, 66, 1.7], [96, 66, 1.2], 900)), G('muka', '', -30, { key: 'jd_bos_face_biasa', at: v([0.29, 0.64], [0.5, 0.775]), skala: v(8.2, 9.2), masuk: 'naik', dur: 220, depth: 150, diam: true }), ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => [G('muka', '', 260 + i * 190, { key: i % 2 ? 'jd_bos_face_biasa' : 'jd_bos_face_senang', dur: 60 })]).flat(), kotak(c === 'long' ? 'BOS ZONK' : 'BOS ZONK, PEMILIK PABRIK', 'Itu bukan hadiah.', v([0.71, 0.33], [0.5, 0.235]), v(26, 27), '#8a2460'),
          G('muka', 'hadiah', 0, { key: 'jd_bos_face_senang', sudut: 3, dur: 160 }), G('muka', 'hadiah', 500, { sudut: 0, dur: 200 }), G('kt', 'itu ongkos', -40, { teks: 'Itu ongkos supaya\ndia kembali.', dur: 60 }), G('kn', 'itu ongkos', -40, { ke: v([0.71, 0.2], [0.5, 0.167]), dur: 60 }), di('itu ongkos', 0, { sfx: 'pop', vol: 0.6 }), ...[0, 1, 2, 3].map(i => G('muka', 'itu ongkos', 60 + i * 200, { key: i % 2 ? 'jd_bos_face_senang' : 'jd_bos_face_biasa', dur: 60 })).flat(),
          G('muka', 'supaya', 260, { ke: v([0.3, 0.62], [0.5, 0.77]), skala: v(8.8, 9.8), sudut: -3, dur: 380 }), G('muka', 'kembali', -40, { key: 'jd_bos_face_licik', skala: v(9.4, 10.3), sudut: -4, dur: 160 }), di('kembali', 0, { tint: 0.62, color: '#120828', dur: 200 }, { sfx: 'dengung', vol: 0.5 })),
        napas(c === 'long' ? 300 : 180),
        L('j3-9',
          tutupKotak('', 0), G('muka', '', 0, { hapus: 'kiri', dur: 260 }), G('buku', '', 20, { key: 'jd_buku_iklan_biaya', at: v([0.46, 0.52], [0.5, 0.42]), skala: v(4.4, 3.4), masuk: 'naik', dur: 260, depth: 148, diam: true }), di('', 60, { sfx: 'pop' }), G('andi', 'sebelahnya', -60, { key: 'jd_andi_curiga', at: v([0.88, 0.78], [0.72, 0.81]), skala: v(9.5, 10), sudut: -6, masuk: 'kanan', dur: 280, depth: 151, diam: true }),
          G('buku', 'target', -100, { key: 'jd_buku_iklan_target', ke: v([0.4, 0.55], [0.36, 0.43]), skala: v(5, 4.1), dur: 320 }), di('target', 0, { sfx: 'tick' }), G('andi', 'dan satu', 0, { sudut: -10, dur: 240 }), G('buku', 'ditulis', 0, { key: 'jd_buku_iklan_main', ke: v([0.36, 0.56], [0.27, 0.43]), skala: v(5.6, 4.8), dur: 700, ease: 'Sine.easeInOut' }), G('andi', 'paling besar', 200, { hapus: 'kanan' }),
          G('buku', 'besok', -260, { ke: v([0.12, 0.545], [-0.02, 0.44]), skala: v(10.4, 7.8), dur: 280, ease: 'Cubic.easeIn' }), G('buku', 'besok', 0, { key: 'jd_buku_iklan_buka', dur: 60 }), di('besok', 20, { sfx: 'stamp' }, { shake: 260, kuat: 0.014 }), G('buku', 'besok', 60, { skala: v(10, 7.4), dur: 160 })),
        napas(c === 'long' ? 860 : 480),
        { gambar: 'buku', ke: v([0.85, 0.56], [0.94, 0.44]), skala: v(6.4, 5.8), dur: 340, ease: 'Cubic.easeInOut' }, napas(c === 'long' ? 360 : 340),
        { gambar: 'crt', key: 'jd_coret_nanti', at: v([0.61, 0.68], [0.52, 0.505]), skala: v(3.1, 2.75), masuk: 'hantam', depth: 149 }, ...(c === 'long' ? [] : [napas(480)]), { gambar: 'andi', key: 'jd_andi_curiga', at: v([0.95, 0.83], [0.72, 0.82]), skala: v(9.5, 10), sudut: -5, masuk: 'kanan', dur: 260, depth: 151, diam: true }, napas(c === 'long' ? 1200 : 640),
        ...(c === 'long' ? [] : [
          L('j3-o',
            G('andi', '', 0, { hapus: 'kanan' }), G('ft', 'kalau', 260, { key: 'jd_foto_contoh', at: [0.5, 0.42], skala: 5, sudut: -5, masuk: 'turun', dur: 280, depth: 150 }), G('crt', 'kalau', 400, { hapus: 'turun', dur: 300 }), G('buku', 'kalau', 400, { hapus: 'turun', dur: 300 }), di('kalau', 360, { sfx: 'pop' }), gGoyang('ft', 'cerita', 0, 4, 4, 150), G('ft', 'menang', 0, { skala: 5.4, sudut: 0, dur: 160 }),
            G('ft', 'sejak awal', -200, { hapus: 'naik', dur: 300 }), di('sejak awal', -40, { hide: 'bos', dur: 200 }, { tint: 0.3, color: '#120828', dur: 260 }), G('ft', 'tanya', 0, { sudut: -4, dur: 260 }), G('ft', 'pelan', 0, { sudut: 3, dur: 300 }),
            G('kas', 'sejak awal', 60, { key: 'jd_kas_tanya', at: [0.5, 0.52], skala: 3.4, masuk: 'pop', dur: 260, depth: 149 }), di('sejak awal', 60, { sfx: 'pop', vol: 0.5 }), G('tny', 'sudah berapa', -80, { teks: 'SUDAH BERAPA\nYANG DISETOR?', at: [0.5, 0.27], ukuran: 37, warna: '#ffcd75', masuk: 'pop' }), di('sudah berapa', -40, { sfx: 'tick' }), G('kas', 'berapa', 0, { skala: 3.7, sudut: -1.5, dur: 130 }), G('kas', 'setor', 0, { skala: 3.5, sudut: 1, dur: 200 })),
          napas(120),
        ]),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 70, 1.9], [96, 66, 1.16]]), awal: [jadi('bos', 'jd_bos_buku')],
        actors: [{ id: 'bos', sprite: 'jd_bos', x: 96, y: 97, depth: 12 }], props: [],
      }), only: c, transition: c === 'long' ? 'sambung' : 'hard' })),
      // LONG: besoknya ia memang kembali
      { ...tempat('dapur_1_malam', [
        L('j3-k',
          G('bsk', '', 0, { teks: 'BESOKNYA', at: [0.5, v(0.2, 0.235)], ukuran: v(46, 42), warna: '#ffcd75', masuk: 'pop' }), di('', 0, { sfx: 'jangkrik', vol: 0.6 }, cam([78, 74, 1.85], [74, 76, 1.24], 1400)), ...[0, 1, 0, 2, 0, 1, 2, 0].map((f, i) => di('hendra', i * 210, jadi('hendra', `jd_hendra_duduk_tekan_${f}`))), di('memang', 0, { gerak: 'hendra', sudut: 3, dur: 220 }), di('kembali', 60, { gerak: 'hendra', dur: 220 }), G('bsk', 'karena', -260, { hapus: 'naik' }),
          di('karena', 0, cam([90, 78, 2.6], [87, 80, 1.7], 560, 'Cubic.easeInOut')), di('stoples', 0, { gerak: 'stoples', sudut: -7, dur: 100 }), di('stoples', 110, { gerak: 'stoples', sudut: 6, dur: 110 }), di('stoples', 230, { gerak: 'stoples', dur: 160 }), di('stoples', 0, { sfx: 'tick' }), G('krg', 'kurang', -40, { teks: 'KURANG\n100 RIBU', at: v([0.77, 0.2], [0.5, 0.25]), ukuran: v(40, 40), warna: '#ff8a6b', masuk: 'pop' }), G('krg', 'seratus ribu', 0, { skala: 1.1, dur: 130 }), G('krg', 'seratus ribu', 200, { skala: 1, dur: 160 }),
          G('krg', 'kali ini', -300, { hapus: 'pop' }), di('kali ini', -260, cam([72, 76, 2.1], [71, 77, 1.36], 520, 'Cubic.easeInOut')), G('hp', 'kali ini', -120, { key: HPJ('diam', 100000), at: v([0.74, 0.5], [0.73, 0.33]), skala: v(3, 2.7), sudut: 3, masuk: 'naik', dur: 240, depth: 148 }), putarHP('kali ini', 200, 500, 50000, 500), di('kali ini', 200, jadi('hendra', 'jd_hendra_duduk_tekan_2')), G('hp', 'menang', -160, { key: HPJ('kalah', 50000), sudut: -3, sy: 0.97, dur: 80 }), di('menang', -140, { sfx: 'buzz', vol: 0.6 }, { shake: 160, kuat: 0.007 }, jadi('hendra', 'jd_hendra_duduk_tekan_0')), G('hp', 'menang', 60, { sy: 1, sudut: 2, dur: 180 }), di('menang', 60, { gerak: 'hendra', sudut: -3, dur: 160 }),
          di('tapi', 0, { gerak: 'hendra', dur: 180 }), putarHP('anehnya', 0, 420, 0, 420), G('hp', 'anehnya', 420, { key: HPJ('hampir', 0), skala: v(3.2, 2.9), sudut: -2, dur: 130 }), di('anehnya', 420, { sfx: 'buzz', vol: 0.4 }), di('anehnya', 120, jadi('hendra', 'jd_hendra_duduk_tekan_1')),
          di('tidak merasa', -40, { gerak: 'hendra', dx: 2, dy: -1.2, dur: 110 }), di('tidak merasa', 80, { gerak: 'hendra', dx: 3, dur: 100 }, { sfx: 'tick' }), di('merasa', 0, { gerak: 'hendra', dx: 5, dy: -1.2, dur: 110 }), di('merasa', 120, { gerak: 'hendra', dx: 6, dur: 100 }, { sfx: 'tick' }), di('merasa', 0, cam([68, 76, 2.7], [67, 77, 1.75], 900)), ...v([], [G('hp', 'tidak merasa', 60, { ke: [0.73, 0.25], dur: 420 })]), ...[2, 0, 2, 0].map((f, i) => di('kalah', i * 160, jadi('hendra', `jd_hendra_duduk_tekan_${f}`)))),
        { gambar: 'hp', hapus: 'kanan', dur: 280 }, napas(700),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[84, 74, 1.5], [80, 76, 1.1]]), awal: [jadi('hendra', 'jd_hendra_duduk_tekan_0')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 61, y: 101, depth: 13 }],
        props: [{ sprite: 'jd_meja_malam', x: 112, y: 108, scale: T, depth: 12, still: true }, { id: 'stoples', sprite: 'jd_tabungan_2', x: v(88, 86), y: 87, scale: 0.6, depth: 12.4, still: true }, { sprite: 'jd_martabak_sisa', x: v(108, 101), y: 88, scale: 0.55, depth: 12.5, still: true }, { sprite: 'jd_kursi_depan', x: 124, y: 87, scale: T, depth: 9.5, still: true }, { sprite: 'jd_kursi_depan', x: 107, y: 87, scale: T, depth: 9.5, still: true }, { id: 'cahaya', sprite: 'jd_cahaya_hp', x: HPX - 1, y: HPY + 11, scale: 1.35, depth: 12.95, still: true }],
      }), only: 'long', transition: 'swipe' },
      // SHORT: papan "?" membalik jadi kartu bantuan di "Dan kalau", lalu diam sampai selesai
      { ...tempat('arsip', [
        L('jk-s',
          G('tny', '', 0, { hapus: 'naik', dur: 260 }), G('kas', '', 0, { sx: 0.02, sudut: 0, dur: 160, ease: 'Sine.easeIn' }), G('kas', '', 200, { key: 'jd_kartu_bantuan_2', ke: [0.5, 0.45], skala: 2.85, dur: 300, ease: 'Sine.easeOut' }), di('', 170, { sfx: 'pop', vol: 0.6 }), di('', 0, { tint: 0.72, color: '#120828', dur: 300 }),
          G('grt', 'gratis', -40, { key: 'jd_label_gratis', at: [0.5, 0.493], skala: 2.85, masuk: 'langsung', depth: 150, diam: true }), G('grt', 'gratis', 0, { skala: 3.5, dur: 150, ease: 'Quad.easeOut' }), G('grt', 'gratis', 190, { skala: 2.85, dur: 260 }), G('grt', 'gratis', 470, { hapus: 'pudar', dur: 60 })),
        napas(200),
      ], {
        endPause: 0, camera: awalKam([[96, 66, 1.7], [96, 66, 1.2]]), awal: [{ tint: 0.3, color: '#120828', dur: 0 }, { gambar: 'kas', key: 'jd_kas_tanya', at: [0.5, 0.52], skala: 3.5, sudut: 1, masuk: 'langsung', depth: 149, diam: true }, { gambar: 'tny', teks: 'SUDAH BERAPA\nYANG DISETOR?', at: [0.5, 0.27], ukuran: 37, warna: '#ffcd75', masuk: 'langsung', diam: true }],
      }), only: 'short', transition: 'sambung' },
    ] },
    // ======================= BAB 4 · MESIN HAMPIR MENANG =======================
    { id: 'bab-4', title: 'Mesin hampir menang', scenes: [
      // SHORT: lampu berlari lalu berhenti sebelum bintang; Mas Hampir; Andi terjebak di bawah kaca
      { ...ruangMesin([
        L('j4-s',
          lampu('', 0, [...lari(6, 75), [1, 105], [2, 150], ['stop', 0]]), di('', 0, { sfx: 'dengung', vol: 0.4 }), ...[0, 150, 300, 450, 555].map(t => di('', t, { sfx: 'tick', vol: 0.5 })), di('', 700, { sfx: 'buzz', vol: 0.6 }, { shake: 180, kuat: 0.006 }, ...lonjakKaca), di('', 815, { gerak: 'kaca', dur: 160 }), kedipMerah('', 850, 8),
          G('u', '', 760, { teks: 'SATU KOTAK LAGI', at: [0.5, 0.425], ukuran: 30, warna: '#ffcd75', masuk: 'pop', diam: true }), di('sebelum', -60, cam(null, [101.5, 64, 1.16], 620, 'Cubic.easeInOut')), G('u', 'sebelum', -60, { ke: [0.5, 0.33], dur: 620 }), di('bintang', 60, { gerak: 'mesin', sudut: 0.8, dur: 90 }), di('bintang', 160, { gerak: 'mesin', dur: 130 }),
          G('u', 'bukan', -40, { hapus: 'pop' }), di('dan', -40, cam(null, [98, 60, 1.03], 560, 'Cubic.easeInOut')), di('dan', 0, { move: 'hampir', to: 108, dur: 620 }), di('kerusakan', 0, jadi('hampir', 'jd_hampir_tegang')), lonjak('hampir', 'kerusakan', 0, 2),
          di('pekerjaannya', -80, jadi('mesin', 'jd_mesin_hampir'), { sfx: 'pop' }, jadi('hampir', 'jd_hampir_letih')), di('pekerjaannya', -60, { gerak: 'mesin', sy: 1.03, dur: 90 }), di('pekerjaannya', 50, { gerak: 'mesin', dur: 160 }), di('pekerjaannya', 500, { gerak: 'hampir', dy: 1.4, sy: 0.96, dur: 200 }), di('pekerjaannya', 720, { gerak: 'hampir', dur: 200 }),
          di('andi', -200, { move: 'andi', to: 82, dur: 560 }), di('andi', -60, cam(null, [96, 50, 1], 700, 'Cubic.easeInOut'), jadi('mesin', 'jd_mesin_stop')), di('dari', -80, jadi('andi', 'jd_andi_panik')), bingkaiHP('menontonnya', 260), G('u', 'dari', -40, { teks: 'TERJEBAK\nDI DALAM HP', at: [0.5, 0.42], ukuran: 34, warna: '#ffcd75', masuk: 'pop', diam: true }), di('hendra', 0, { gerak: 'kaca', sx: 1.03, sy: 1.04, dur: 130 }), di('hendra', 140, { gerak: 'kaca', dur: 160 }), di('tempat', 0, jadi('andi', 'jd_andi_ketuk_0')), ...[1, 0, 1, 0].map((f, i) => di('ia', i * 170, jadi('andi', `jd_andi_ketuk_${f}`))), di('terjebak', 0, { sfx: 'tick' }), goyang('andi', 'terjebak', 0, 2, 4, 110)),
        napas(180),
      ], {
        camera: awalKam([[96, 54, 1], [96, 58, 1.02]]), awal: [jadi('mesin', 'jd_mesin_4')],
        actors: [{ id: 'hampir', sprite: 'jd_hampir', x: 134, y: YM, scale: SM, depth: 12 }, { id: 'andi', sprite: 'andi', x: 58, y: YM, scale: SM, depth: 13 }],
      }), only: 'short' },
      // LONG: Andi mencari pintu keluar, pintunya terkunci
      { ...tempat('lorong', [
        potong('menemukan', 330, L('j4-j',
          di('', 0, { move: 'andi', to: v(112, 105), dur: 760 }, cam([118, 72, 1.5], [108, 68, 1.12], 900)), di('keluar', -60, jadi('andi', 'jd_andi_ketuk_0')), ...[1, 0, 1, 0, 1].map((f, i) => di('keluar', 30 + i * 130, jadi('andi', `jd_andi_ketuk_${f}`))), ...[0, 1, 2].map(i => di('keluar', 30 + i * 260, { sfx: 'tick' }, { gerak: 'pintu', dx: i % 2 ? -0.7 : 0.7, dur: 90 })), di('keluar', 700, { gerak: 'pintu', dur: 90 }),
          di('andi', 60, jadi('andi', 'jd_andi_curiga')), di('menemukan', 0, { gerak: 'andi', dx: -2, sudut: -5, dur: 200 }), di('menemukan', -120, { sfx: 'dengung', vol: 0.5 }, { shake: 260, kuat: 0.004 }))),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[104, 70, 1.34], [98, 68, 1.04]]),
        actors: [{ id: 'andi', sprite: 'andi', x: v(74, 80), y: v(98, 95), scale: SM, depth: 12 }], props: [pintuP],
      }), only: 'long', transition: 'swipe' },
      // LONG: mesin paling sibuk; cepat, melambat, berhenti satu kotak sebelum bintang
      { ...ruangMesin([
        lanjut(
          lampu('menemukan', 330, lari(30, 78)), di('sebabnya', 0, { move: 'andi', to: v(160, 80), dur: 560 }), di('sebabnya', 80, cam([104, 57, 1.12], [96, 56, 1], 900)), di('mesin', 0, { sfx: 'dengung', vol: 0.5 }), ...[0, 1, 2, 3, 4, 5].map(i => di('mesin', i * 190, { sfx: 'tick', vol: 0.35 })), di('paling', 0, jadi('andi', 'jd_andi_panik')), lonjak('mesin', 'sibuk', 0, 1), di('pabrik', 0, jadi('andi', 'jd_andi_curiga')),
          lampu('lampunya', 0, lari(15, 70)), ...[0, 1, 2, 3, 4].map(i => di('lampunya', i * 200, { sfx: 'tick', vol: 0.45 })), di('lampunya', -60, cam([106, 60, 1.28], [96, 60, 1.08], 800, 'Cubic.easeInOut')),
          lampu('cepat', 100, [[0, 130], [1, 150], [2, 170], [3, 190], [4, 220], [0, 260], [1, 300], [2, 330], ['stop', 0]]), ...[0, 280, 640, 1120, 1420].map(t => di('cepat', 100 + t, { sfx: 'tick', vol: 0.6 })),
          di('berhenti', 100, { sfx: 'buzz', vol: 0.7 }, { shake: 200, kuat: 0.008 }, ...lonjakKaca), di('berhenti', 215, { gerak: 'kaca', dur: 160 }), di('berhenti', 120, jadi('andi', 'jd_andi_panik')), kedipMerah('berhenti', 160, 2), di('satu', 0, jadi('mesin', 'jd_mesin_hampir'), { sfx: 'pop' }), di('satu', 20, { gerak: 'mesin', sy: 1.03, dur: 90 }), di('satu', 130, { gerak: 'mesin', dur: 160 }),
          di('sebelum', -80, cam([104, 54, 1.04], [96, 55, 1], 620, 'Cubic.easeInOut')), bingkaiHP('sebelum', -40)),
        { gerak: 'mesin', sudut: 0.7, dur: 110 }, { gerak: 'mesin', dur: 140 }, napas(520),
      ], {
        clock: 'BULAN 1', camera: awalKam([[92, 60, 1.3], [96, 60, 1.1]]), awal: [jadi('andi', 'jd_andi_curiga')],
        actors: [{ id: 'andi', sprite: 'andi', x: v(186, 60), y: v(97, 97), scale: SM, depth: 13 }],
      }), only: 'long' },
      // Mas Hampir: kopi, gaji, pulang, semuanya hampir
      { ...tempat('lorong', [
        L('j4-1',
          di('', 0, cam([88, 80, 1.75], [90, 78, 1.1], 1100)), di('bernama', 100, { tag: 'hampir', text: 'MAS HAMPIR', color: '#7a50d0' }, { sfx: 'pop' }), lonjak('hampir', 'mas', 0, 2.2), di('mas', 260, jadi('hampir', 'jd_hampir_letih')),
          di('kopinya', -80, jadi('hampir', 'jd_hampir_kopi'), cam([94, 84, 2.3], [92, 82, 1.32], 480, 'Cubic.easeInOut')), di('kopinya', 0, { untag: 'hampir' }), ...[1.2, 0, 1.2, 0, 1.2, 0].map((d, i) => di('kopinya', 200 + i * 130, { gerak: 'hampir', dx: d, dur: 110 })), di('diminum', 100, { sfx: 'tick' }),
          di('gajinya', -90, jadi('hampir', 'jd_hampir_senang'), { show: 'gaji', dur: 10 }, cam([92, 74, 1.8], [91, 74, 1.14], 420, 'Cubic.easeInOut')), di('gajinya', -80, { gerak: 'gaji', dy: v(43, 42), dur: 420, ease: 'Cubic.easeOut' }, { sfx: 'pop' }), di('hampir 3', -40, { gerak: 'hampir', dy: -2.2, dur: 160 }), di('naik', 0, { gerak: 'gaji', dy: -14, dur: 260, ease: 'Back.easeIn' }, { sfx: 'scratch', vol: 0.5 }), di('naik', 160, { gerak: 'hampir', dur: 130 }, jadi('hampir', 'jd_hampir_letih')),
          di('dan', 0, cam([104, 74, 1.5], [100, 72, 1.02], 560, 'Cubic.easeInOut')), G('th', 'sembilan', -60, { teks: '9 TAHUN', at: [v(0.24, 0.5), v(0.3, 0.27)], ukuran: v(50, 50), warna: '#ffcd75', masuk: 'pop', diam: true }), di('dan', 60, jadi('hampir', 'jd_hampir_tas')), di('sudah', 40, { move: 'hampir', to: PINTU - v(14, 10), dur: 1500 }), di('ini', 0, jadi('pintu', 'jd_pintu_celah')),
          di('pulang', 0, { sfx: 'bel' }, { show: 'peluit', dur: 10 }, { gerak: 'peluit', sudut: -12, dur: 90 }), ...[12, -12, 12, 0].map((a, i) => di('pulang', 95 + i * 95, { gerak: 'peluit', sudut: a, dur: 85 })), di('pulang', 60, jadi('hampir', 'jd_hampir_tas_letih'), jadi('pintu', 'jd_pintu_pabrik')), di('pulang', 80, { gerak: 'hampir', dy: -2.4, dur: 90 }), di('pulang', 180, { gerak: 'hampir', dur: 130, ease: 'Bounce.easeOut' })),
        { hide: 'peluit', dur: 60 }, { gerak: 'hampir', dx: -8, dur: 320 }, napas(120),
      ], {
        clock: JAM4, note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[84, 78, 1.5], [86, 74, 1]]), awal: [jadi('andi', 'jd_andi_curiga')],
        actors: [{ id: 'hampir', sprite: 'jd_hampir', x: v(90, 88), y: 98, scale: v(T, 1.4), depth: 12 }, { id: 'andi', sprite: 'andi', x: v(62, 70), y: v(97, 92), scale: v(T, 1.4), depth: 11 }],
        props: [pintuP, { id: 'gaji', sprite: 'jd_gaji', x: v(108, 106), y: v(24, 20), scale: v(0.95, 0.8), depth: 10, hidden: true, still: true }, { id: 'peluit', sprite: 'jd_peluit', x: PINTU + v(18, -1), y: v(52, 44), scale: v(1, 0.9), depth: 14, hidden: true, still: true }],
      }), transition: 'swipe' },
      // kertas KALAH dicetak dulu (1), baru lampu berlari (2)
      ruangMesin([
        L('j4-2',
          di('', 0, cam([82, 62, 1.24], [94, 66, 1.06], 900)), di('rekaan', 0, { gerak: 'cetak', sy: 0.95, dur: 110 }), di('rekaan', 120, { gerak: 'cetak', dur: 140 }), di('kertas', -160, jadi('cetak', 'jd_pencetak_1'), cam([62, 66, 1.7], [87, 78, 1.4], 480, 'Cubic.easeInOut')), goyang('cetak', 'kertas', 0, 4, 2, 90), di('kertas', 0, { sfx: 'dengung', vol: 0.5 }),
          di('hasilnya', -40, { show: 'kertas', dur: 10 }), di('hasilnya', -20, { gerak: 'kertas', dy: v(-22, -15), dur: 380, ease: 'Cubic.easeOut' }), di('dicetak', 0, { sfx: 'stamp', vol: 0.7 }, { show: 'n1', dur: 10 }), di('dicetak', 0, { gerak: 'n1', dy: -2, sx: 1.15, sy: 1.15, dur: 100 }), di('dicetak', 110, { gerak: 'n1', dur: 140 }), G('u', 'dicetak', -40, { teks: 'KERTAS DULU', at: [v(0.62, 0.5), v(0.87, 0.3)], ukuran: v(40, 39), warna: '#ffcd75', masuk: 'pop', diam: true }),
          G('u', 'lampunya', -140, { hapus: 'pop', dur: 80 }), di('baru', 0, cam([92, 62, 1.18], [96, 60, 1], 520, 'Cubic.easeInOut')), G('w', 'lampunya', -40, { teks: v('LAMPU BELAKANGAN', 'LAMPU\nBELAKANGAN'), at: [0.5, v(0.9, 0.42)], ukuran: v(40, 36), warna: '#ffcd75', masuk: 'pop', diam: true }), di('lampunya', 0, { show: 'n2', dur: 10 }, { sfx: 'pop' }), di('lampunya', 0, { gerak: 'n2', sx: 1.15, sy: 1.15, dur: 100 }), di('lampunya', 110, { gerak: 'n2', dur: 140 }),
          lampu('lampunya', 0, lari(28, 80)), ...[0, 1, 2, 3, 4, 5, 6].map(i => di('lampunya', i * 230, { sfx: 'tick', vol: 0.4 })), G('w', 'berlari', 0, { hapus: 'pop' }), di('berlari', -60, cam([100, 46, 1.5], [96, 46, 1.02], 700, 'Cubic.easeInOut')),
          ...[-1.6, 1.6, -1.6, 1.6].map((d, i) => di('jadi', i * 340, { gerak: 'kaca', dx: d, dur: 300 })), lampu('berlari', 60, [[1, 130], [2, 150], [3, 180], [4, 210], [0, 230], [1, 250], [2, 270], ['hampir', 0]]), di('berlari', 1480, { sfx: 'buzz', vol: 0.6 }, { gerak: 'kaca', dy: -0.8, sx: 0.98, sy: 1.03, dur: 110 }, { shake: 160, kuat: 0.006 }), di('berlari', 1600, { gerak: 'kaca', dur: 150 })),
        napas(260),
        L('j4-3',
          di('', 0, jadi('mesin', 'jd_mesin_stop')), di('', -60, cam([128, 70, 1.6], [93.5, 66, 1.08], 520, 'Cubic.easeInOut')), ...[0, 1, 0, 1, 0, 1, 0, 1].map((f, i) => di('', 40 + i * 190, jadi('andi', `jd_andi_garuk_${f}`))), G('u', 'kenapa', -60, { teks: 'KENAPA TIDAK\nKALAH SAJA?', at: [v(0.27, 0.5), v(0.8, 0.41)], ukuran: v(38, 34), warna: '#ffcd75', masuk: 'pop', diam: true }), di('kenapa', 0, { gerak: 'andi', sudut: 5, dur: 200 }), di('dibuat', 0, { gerak: 'andi', sudut: -4, dur: 220 }), di('kalah', -40, jadi('andi', 'jd_andi_curiga'), { gerak: 'andi', dur: 160 }),
          G('cap', 'kalah', -80, { key: 'jd_stempel_kalah', at: [v(0.5, 0.5), v(0.3, 0.57)], skala: v(4.4, 4.2), sudut: -8, masuk: 'turun', dur: 200, depth: 150 }), di('kalah', 120, { sfx: 'stamp' }, { shake: 180, kuat: 0.01 }), di('kalah', 130, jadi('andi', 'jd_andi_panik')), G('cap', 'saja', 60, { hapus: 'kanan', dur: 240 }), di('saja', 100, { move: 'hampir', to: v(150, 111), dur: 500 }), di('sekalian', 100, jadi('andi', 'jd_andi_curiga'))),
        napas(140),
      ], {
        clock: JAM4, camera: awalKam([[92, 60, 1.08], [96, 62, 1]]), awal: [jadi('andi', 'jd_andi_curiga')],
        actors: [{ id: 'andi', sprite: 'andi', x: v(166, 108), y: YM, scale: SM, depth: 13 }, { id: 'hampir', sprite: 'jd_hampir', x: v(206, 138), y: YM, scale: SM, depth: 12 }],
        props: [{ id: 'cetak', sprite: 'jd_pencetak_0', x: v(27, 78), y: v(89, 105), scale: v(1.25, 0.8), depth: 14, still: true }, { id: 'kertas', sprite: 'jd_kertas_kalah', x: v(27, 78), y: v(88, 104.5), scale: v(0.8, 0.5), depth: 13.8, hidden: true, still: true },
          { id: 'n1', sprite: 'jd_angka_1', x: v(42, 87.5), y: v(47, 83), scale: v(0.9, 0.7), depth: 15, hidden: true, still: true }, { id: 'n2', sprite: 'jd_angka_2', x: v(50, 70.5), y: v(42, 60), scale: v(0.9, 0.6), depth: 15, hidden: true, still: true }],
      }),
      // jawaban Mas Hampir: kalah telak = tidur, hampir menang = begadang
      tempat('lorong', [
        L('j4-4',
          di('', 0, cam([80, 76, 1.5], [96, 72, 1.26], 900)), kotak('MAS HAMPIR', 'Kalau kalah telak,\norang tidur, Mas.', [v(0.63, 0.5), v(0.84, 0.44)], v(27, 23), '#7a50d0'), di('kalah', 0, { gerak: 'hampir', dy: 1, dur: 200 }), di('telak', 0, { gerak: 'hampir', dur: 200 }),
          G('k1', 'telak', -200, { key: 'jd_kartu_tidur', at: [v(0.32, 0.265), v(0.28, 0.262)], skala: v(2.4, 2.2), masuk: 'kiri', dur: 260, diam: true }), di('telak', -160, { sfx: 'pop' }), di('orang', 0, { gerak: 'hampir', sudut: -3, dur: 260 }), G('k1', 'tidur', 0, { sudut: -2, dur: 300 }), di('mas', 0, { gerak: 'hampir', dur: 200 }),
          G('kt', 'kalau 2', -110, { hapus: 'pop', dur: 60 }), G('kt2', 'kalau 2', -40, { teks: 'Kalau hampir menang,\norang begadang.', at: [v(0.63, 0.5), v(0.84, 0.44)], ukuran: v(27, 23), warna: '#3a2416', bg: '#fff3d8', masuk: 'pop', dur: 160, depth: 171, diam: true }),
          G('k2', 'hampir', -60, { key: 'jd_kartu_begadang', at: [v(0.68, 0.735), v(0.28, 0.262)], skala: v(2.4, 2.2), masuk: 'kanan', dur: 260, diam: true }), di('hampir', -20, { sfx: 'pop' }), G('k1', 'hampir', 0, { skala: v(2.2, 2), sudut: 0, dur: 240 }), G('k2', 'orang 2', 0, { skala: v(2.6, 2.36), dur: 200, ease: 'Back.easeOut' }), gGoyang('k2', 'begadang', 0, 3, 2, 90), di('begadang', -60, jadi('hampir', 'jd_hampir_uap'), { gerak: 'hampir', dy: -1.4, sy: 1.04, dur: 240 }), di('begadang', 340, { gerak: 'hampir', dur: 200 })),
        napas(260),
      ], {
        clock: JAM4, note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[84, 74, 1.36], [94, 71, 1.16]]), awal: [jadi('hampir', 'jd_hampir_letih'), jadi('andi', 'jd_andi_curiga')],
        actors: [{ id: 'hampir', sprite: 'jd_hampir', x: v(51, 104), y: v(102, 99), scale: v(T, 1.4), depth: 12 }, { id: 'andi', sprite: 'andi', x: v(31, 85), y: v(101, 97), scale: v(T, 1.4), depth: 11 }], props: [{ ...pintuP, x: v(150, 122) }],
      }),
      // catatan penelitian
      tempat('lorong', [
        L('j4-5',
          G('ctt', '', 0, { key: 'jd_catatan_teliti', at: [0.5, v(0.42, 0.4)], skala: 2.9, masuk: 'naik', dur: 260, depth: 146, diam: true }), di('', 0, { sfx: 'pop' }),
          ...[['f1', 'datar', -1, 40], ['f2', 'datar', 1, 150]].map(([id, ex, a, t]) => G(id, 'sebuah', t, { key: `jd_hendra_face_${ex}`, at: [0.5 + a * 39.5 * 2.9 / v(960, 540), v(0.42, 0.4) + 1.5 * 2.9 / v(540, 960)], skala: 3.3, masuk: 'pop', dur: 180, depth: 148, diam: true })).flat(),
          G('sb', 'penelitian', 0, { teks: v('Clark dkk., Neuron, 2009 · uji di laboratorium', 'Clark dkk., Neuron, 2009\nuji di laboratorium'), at: [0.5, v(0.93, 0.745)], ukuran: 17, warna: '#1a1c2c', bg: '#f4f4f4', masuk: 'pudar', depth: 158, diam: true }),
          G('f2', 'hampir', 0, { key: 'jd_hendra_face_kesal', skala: 3.3, dur: 160 }), ...[['rd', 'redup', -1, 149], ['sk', 'sorot', 1, 147]].flatMap(([id, k, a, d]) => G(id, 'lebih', 0, { key: `jd_${k}_kolom`, at: [0.5 + a * 39.5 * 2.9 / v(960, 540), v(0.42, 0.4) + 9 * 2.9 / v(540, 960)], skala: 2.9, masuk: 'pudar', dur: 140, depth: d, diam: true })), G('f2', 'lebih', 0, { skala: 3.7, dur: 200, ease: 'Back.easeOut' }), gGoyang('f2', 'menyebalkan', -40, 4, 6, 100), di('menyebalkan', -40, { sfx: 'buzz', vol: 0.5 }), G('u', 'lebih', 60, { teks: v('LEBIH MENYEBALKAN', 'LEBIH\nMENYEBALKAN'), at: [0.5, v(0.82, 0.637)], ukuran: v(40, 34), warna: '#ff8a6b', masuk: 'pop', diam: true }),
          G('u', 'tapi', 40, { hapus: 'pop' }), G('u2', 'membuat', 60, { teks: v('MAKIN INGIN LAGI', 'MAKIN\nINGIN LAGI'), at: [0.5, v(0.82, 0.637)], ukuran: v(40, 36), warna: '#ffcd75', masuk: 'pop', diam: true }), G('f2', 'orang', 0, { key: 'jd_hendra_face_tegang', skala: 3.7, dur: 160 }),
          // jempol menekan tombol main lagi berulang-ulang (naik-turun jelas)
          G('tb', 'membuat', -40, { key: 'jd_tombol_lagi_0', at: TB, skala: 3, masuk: 'pop', dur: 180, depth: 151, diam: true }), G('jp', 'membuat', 60, { key: 'jd_jempol_0', at: JP(0), skala: v(2, 1.7), masuk: 'kanan', dur: 220, depth: 152, diam: true }),
          ...[0, 1, 2, 3].flatMap(i => tekanLagi('orang', 60 + i * 330))),
        ...[1, 0, 1].flatMap(f => [{ gambar: 'jp', key: `jd_jempol_${f ? 3 : 0}`, ke: JP(f), dur: 90 }, { gambar: 'tb', key: `jd_tombol_lagi_${f}`, dur: 60 }, napas(130)]),
      ], {
        clock: JAM4, note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[80, 76, 1.5], [96, 78, 1.26]]), awal: [{ tint: 0.6, color: '#120828', dur: 0 }], props: [{ ...pintuP, x: v(150, 122) }],
      }),
      // LONG: di pabrik baru beberapa jam
      { ...tempat('lorong', [
        potong('tapi', -110, L('j4-6',
          di('', 0, cam([98, 70, 1.34], [97, 62, 1.08], 1500)), G('u', 'baru', -260, { teks: v('BARU BEBERAPA JAM', 'BARU\nBEBERAPA JAM'), at: [0.5, v(0.89, 0.885)], ukuran: v(42, 36), warna: '#ffcd75', masuk: 'pop', diam: true }), ...[1, 2, 3].map(i => di('andi', i * 330, jadi('jam', `jd_jam_pabrik_${i}`), { sfx: 'tick' })), di('andi', 0, { gerak: 'andi', sudut: -4, dur: 200 }), di('baru', 0, { gerak: 'andi', dur: 200 }))),
      ], {
        clock: 'BULAN 1', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[98, 66, 1.2], [97, 60, 1]]), awal: [jadi('andi', 'jd_andi_curiga'), jadi('hampir', 'jd_hampir_jam')],
        actors: [{ id: 'andi', sprite: 'andi', x: v(84, 84), y: 92, scale: SM, depth: 12 }, { id: 'hampir', sprite: 'jd_hampir', x: v(114, 108), y: 92, scale: SM, depth: 12 }], props: [{ id: 'jam', sprite: 'jd_jam_pabrik_0', x: v(99, 96), y: v(58, 60), scale: v(1.35, 1.35), depth: 4, still: true }],
      }), only: 'long' },
      // LONG: di rumah sudah BULAN 2, masih HAMPIR MENANG!, saldo 300.000 turun sampai 0
      { ...tempat('dapur_2_malam', [
        potong('sudah 2', -90, lanjut(
          di('tapi', -110, cam([80, 74, 1.5], [78, 76, 1.12], 1200), { sfx: 'jangkrik', vol: 0.5 }), G('kal', 'di', -160, { key: 'jd_kalender_1', at: v([0.74, 0.46], [0.5, 0.31]), skala: v(4, 3.7), masuk: 'pop', diam: true }), G('kal', 'sudah', 0, { sy: 0.06, dur: 130, ease: 'Quad.easeIn' }), G('kal', 'sudah', 150, { key: 'jd_kalender_2', sy: 1, dur: 190, ease: 'Back.easeOut' }), di('sudah', 130, { sfx: 'stamp', vol: 0.6 }, { clock: 'BULAN 2' }), G('kal', 'sebulan', 0, { skala: v(4.3, 4), dur: 160 }), G('kal', 'dan', 120, { hapus: 'naik', dur: 220 }),
          ...[0, 1, 0, 2, 0, 1].map((f, i) => di('di', i * 260, jadi('hendra', `jd_hendra_duduk_tekan_${f}`))), di('hendra', -60, cam([72, 82, 1.75], [71, 77, 1.36], 620, 'Cubic.easeInOut')), G('hp', 'hendra', 0, { key: HPJ('diam', 300000), at: v([0.74, 0.42], [0.73, 0.32]), skala: v(2.8, 2.7), sudut: 3, masuk: 'naik', dur: 240, depth: 148 }), mainHP('masih', 60, 300000, 6, 500),
          G('u', 'demi', -40, { teks: v('MENGEJAR 100 RIBU', 'MENGEJAR\n100 RIBU'), at: [0.5, v(0.925, 0.86)], ukuran: v(40, 36), warna: '#ffcd75', masuk: 'pop', diam: true }))),
      ], {
        note: ILUS, noteY: NY, clock: 'BULAN 1', endPause: 0, camera: awalKam([[86, 74, 1.36], [80, 76, 1.04]]), awal: [jadi('hendra', 'jd_hendra_duduk_tekan_0')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 61, y: 101, depth: 13 }],
        props: [{ sprite: 'jd_meja_malam', x: 112, y: 108, scale: T, depth: 12, still: true }, { id: 'stoples', sprite: 'jd_tabungan_2', x: v(88, 86), y: 87, scale: 0.6, depth: 12.4, still: true }, { sprite: 'jd_kursi_depan', x: 124, y: 87, scale: T, depth: 9.5, still: true }, { sprite: 'jd_kursi_depan', x: 107, y: 87, scale: T, depth: 9.5, still: true }, { id: 'cahaya', sprite: 'jd_cahaya_hp', x: HPX - 1, y: HPY + 11, scale: 1.35, depth: 12.95, still: true }],
      }), only: 'long' },
      // LONG: uang belanja turun lewat pipa, DISETOR 50.000 jadi 450.000
      { ...tempat('lorong', [
        lanjut(
          ...UANG8.map((u, i) => di('sudah 2', -60 + i * 190, { gerak: u.id, dy: 136, dur: 640, ease: 'Linear' })), di('sudah 2', -60, { sfx: 'dengung', vol: 0.5 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => di('sudah 2', 60 + i * 200, { sfx: 'tick', vol: 0.45 }, { gerak: 'kasl', dy: i % 2 ? 0 : 0.8, dur: 90 })), di('sudah 2', 0, cam([96, 57, 1.06], [96, 56, 1.06], 1600)),
          G('u', 'empat', -60, { teks: 'MASUK 400 RIBU', at: [0.5, v(0.86, 0.775)], ukuran: v(46, 31), warna: '#ff8a6b', masuk: 'pop', diam: true }), di('belanja', 0, jadi('kasl', 'jd_kas_terpal_450'), { sfx: 'stamp', vol: 0.7 }), di('belanja', 0, { gerak: 'kasl', sx: 1.08, sy: 1.08, dur: 110 }), di('belanja', 120, { gerak: 'kasl', dur: 170 })),
        napas(560),
      ], {
        clock: 'BULAN 2', note: ILUS, noteY: NY, endPause: 0, camera: awalKam([[96, 56, 1], [96, 55, 1]]),
        props: [...[0, 1].map(i => ({ id: `p${i}`, sprite: 'jd_pipa_samping', x: i ? v(177, 119.6) : v(15, 72.4), y: 124, scale: 1.25, depth: 45, still: true })), { ...KASL('jd_kas_terpal'), y: v(66, 62), scale: v(1.25, 0.78), depth: 47 }, ...UANG8],
      }), only: 'long' },
      // LONG: Hendra menaruh HP, tetapi HP-nya memanggil lagi
      { ...tempat('dapur_2_malam', [
        potong('dan', -70, L('j4-k',
          di('', 0, cam([76, 76, 2], [74, 77, 1.3], 1100)), di('supaya', 0, jadi('hendra', 'jd_hendra_duduk_kucek')), ...[2, 0, 2, 0].map((a, i) => di('supaya', 80 + i * 170, { gerak: 'hendra', sudut: a, dur: 150 })), di('betah', 0, jadi('hendra', 'jd_hendra_duduk_kursi_letih'), { sfx: 'sepi', vol: 0.4 }),
          di('kalah', 0, { gerak: 'hendra', sudut: 3, dy: 1, dur: 300 }), di('perlu', 0, { sfx: 'notif', vol: 0.8 }, { show: 'cahaya', dur: 100 }, cam([80, 80, 2.7], [72.5, 80, 1.5], 520, 'Cubic.easeInOut')), goyang('hp', 'perlu', 0, 6, 9, 80), di('merasa', 0, { gerak: 'hendra', dur: 160 }, jadi('hendra', 'jd_hendra_duduk_kursi_tegang')), lonjak('hendra', 'merasa', 0, 2), di('dirayakan', 0, { hide: 'hp', dur: 40 }, jadi('hendra', 'jd_hendra_duduk_tekan_0'), { sfx: 'tick' }), di('dirayakan', 60, { gerak: 'cahaya', dx: -10, dy: 1, dur: 160 }), ...[1, 0, 2].map((f, i) => di('dirayakan', 330 + i * 200, jadi('hendra', `jd_hendra_duduk_tekan_${f}`))))),
      ], {
        note: ILUS, noteY: NY, clock: 'BULAN 2', endPause: 0, camera: awalKam([[80, 75, 1.6], [76, 77, 1.1]]), awal: [jadi('hendra', 'jd_hendra_duduk_kursi_letih')],
        actors: [{ id: 'hendra', sprite: 'jd_hendra', x: 61, y: 101, depth: 13 }],
        props: [{ sprite: 'jd_meja_malam', x: 112, y: 108, scale: T, depth: 12, still: true }, { id: 'stoples', sprite: 'jd_tabungan_2', x: v(92, 90), y: 87, scale: 0.6, depth: 12.4, still: true }, { sprite: 'jd_kursi_depan', x: 124, y: 87, scale: T, depth: 9.5, still: true }, { sprite: 'jd_kursi_depan', x: 107, y: 87, scale: T, depth: 9.5, still: true }, { id: 'hp', sprite: 'jd_hp_meja', x: 80, y: 88.5, scale: 0.72, depth: 12.7, still: true }, { id: 'cahaya', sprite: 'jd_cahaya_hp', x: 79, y: 98, scale: 1.2, depth: 12.65, hidden: true, still: true }],
      }), only: 'long' },
      // LONG: terompet dari ruangan sebelah (disambung Bab 5)
      { ...tempat('lorong', [
        lanjut(
          di('dan', 0, cam([116, 66, 1.4], [106, 68, 1.04], 800)), di('dari', 0, jadi('pintu', 'jd_pintu_celah'), { sfx: 'pop', vol: 0.6 }), di('ruangan', 0, jadi('andi', 'jd_andi_panik'), jadi('hampir', 'jd_hampir_letih')), lonjak('andi', 'ruangan', 0, 2),
          di('terdengar', -60, jadi('pintu', 'jd_pintu_terbuka'), { show: 'trp', dur: 10 }, cam([116, 67, 1.42], [106, 66, 1.1], 560, 'Cubic.easeInOut')), di('terdengar', -40, { gerak: 'trp', dx: v(-9, -7), dur: 260, ease: 'Back.easeOut' }), di('terompet', 0, { sfx: 'bel' }, { gerak: 'trp', dx: v(-10, -8), sx: 1.18, sy: 1.12, dur: 110 }), ...[1, 1.16, 1, 1.12, 1].map((k, i) => di('terompet', 120 + i * 110, { gerak: 'trp', dx: v(-9, -7), sx: k, sy: k, dur: 100 })), jatuhButir('terompet', 40)),
        { gerak: 'andi', dx: 2, dur: 160 }, napas(560),
      ], {
        note: ILUS, noteY: NY, clock: 'BULAN 2', endPause: 0, camera: awalKam([[104, 68, 1.2], [100, 68, 1]]), awal: [jadi('andi', 'jd_andi_curiga'), jadi('hampir', 'jd_hampir_jam')],
        actors: [{ id: 'andi', sprite: 'andi', x: v(100, 99), y: v(98, 97), scale: SM, depth: 12 }, { id: 'hampir', sprite: 'jd_hampir', x: v(72, 86), y: v(97, 94), scale: SM, depth: 11 }], props: [pintuP, { id: 'trp', sprite: 'jd_terompet', x: PINTU + 8, y: 62, scale: 0.95, depth: 5, hidden: true, still: true, flip: true }, ...BUTIR],
      }), only: 'long' },
      // SHORT penutup: lampu mulai lagi, lalu kertas KALAH membalik jadi kartu bantuan
      { ...ruangMesin([
        L('j4-o',
          lampu('', 0, lari(9, 80)), di('', 0, { sfx: 'dengung', vol: 0.4 }, cam(null, [96, 60, 1.03], 900)), lampu('kali', 80, [[4, 100], [0, 130], [1, 170], [2, 230], ['stop', 0]]), ...[0, 200, 400, 710, 940].map(t => di('', t, { sfx: 'tick', vol: 0.45 })), di('bilang', 230, { sfx: 'buzz', vol: 0.5 }, ...lonjakKaca), di('bilang', 345, { gerak: 'kaca', dur: 150 }),
          G('u', 'sekali', -60, { teks: '"SEKALI\nLAGI SAJA"', at: [0.5, 0.415], ukuran: 36, warna: '#ffcd75', masuk: 'pop', diam: true }), lampu('sekali', 200, lari(25, 85)), di('sekali', 200, { sfx: 'tick' }), ...[2, 3, 4, 5].map(i => di('sekali', i * 250, { sfx: 'tick', vol: 0.4 })),
          di('padahal', 0, jadi('hampir', 'jd_hampir_jam'), cam(null, [100, 66, 1.2], 620, 'Cubic.easeInOut')), G('u', 'padahal', 60, { hapus: 'pop' }), di('padahal', 60, { show: 'jam', dur: 10 }, { sfx: 'pop' }), ...[1, 2, 3].map(i => di('lewat', i * 190, jadi('jam', `jd_jam_malam_${i}`), { sfx: 'tick' })), di('malam', 0, jadi('hampir', 'jd_hampir_uap'), jadi('mesin', 'jd_mesin_stop')),
          di('boleh', -140, { hide: 'jam', dur: 80 }), di('boleh', -120, { tint: 0.3, color: '#120828', dur: 260 }), G('kas', 'boleh', -100, { key: 'jd_kertas_kalah', at: [0.5, 0.52], skala: 4.2, sudut: 1, masuk: 'naik', dur: 260, depth: 149, diam: true }), di('boleh', -80, { sfx: 'pop' }), G('tny', 'boleh', 0, { teks: 'CERITA DI\nKOMENTAR', at: [0.5, 0.27], ukuran: 37, warna: '#ffcd75', masuk: 'pop', diam: true })),
        napas(420),
      ], {
        camera: awalKam([[96, 60, 1], [96, 56, 1]]), awal: [jadi('mesin', 'jd_mesin_0'), jadi('andi', 'jd_andi_curiga')],
        actors: [{ id: 'andi', sprite: 'andi', x: 82, y: YM, scale: SM, depth: 13 }, { id: 'hampir', sprite: 'jd_hampir', x: 110, y: YM, scale: SM, depth: 12 }], props: [{ id: 'jam', sprite: 'jd_jam_malam_0', x: 96, y: 53.2, scale: 0.7, depth: 11, hidden: true, still: true }],
      }), only: 'short' },
      { ...ruangMesin([
        L('jk-s',
          G('tny', '', 0, { hapus: 'naik', dur: 260 }), G('kas', '', 0, { sx: 0.02, sudut: 0, dur: 160, ease: 'Sine.easeIn' }), G('kas', '', 200, { key: 'jd_kartu_bantuan_2', ke: [0.5, 0.45], skala: 2.85, dur: 300, ease: 'Sine.easeOut' }), di('', 170, { sfx: 'pop', vol: 0.6 }), di('', 0, { tint: 0.72, color: '#120828', dur: 300 }),
          G('grt', 'gratis', -40, { key: 'jd_label_gratis', at: [0.5, 0.493], skala: 2.85, masuk: 'langsung', depth: 150, diam: true }), G('grt', 'gratis', 0, { skala: 3.5, dur: 150, ease: 'Quad.easeOut' }), G('grt', 'gratis', 190, { skala: 2.85, dur: 260 }), G('grt', 'gratis', 470, { hapus: 'pudar', dur: 60 })),
        napas(200),
      ], {
        camera: awalKam([[96, 60, 1], [100, 66, 1.2]]), awal: [jadi('mesin', 'jd_mesin_stop'), jadi('andi', 'jd_andi_curiga'), jadi('hampir', 'jd_hampir_uap'), { tint: 0.3, color: '#120828', dur: 0 }, { gambar: 'kas', key: 'jd_kertas_kalah', at: [0.5, 0.52], skala: 4.2, sudut: 1, masuk: 'langsung', depth: 149, diam: true }, { gambar: 'tny', teks: 'CERITA DI\nKOMENTAR', at: [0.5, 0.27], ukuran: 37, warna: '#ffcd75', masuk: 'langsung', diam: true }],
        actors: [{ id: 'andi', sprite: 'andi', x: 82, y: YM, scale: SM, depth: 13 }, { id: 'hampir', sprite: 'jd_hampir', x: 110, y: YM, scale: SM, depth: 12 }],
      }), only: 'short', transition: 'sambung' },
    ] },
    // @@BAB (Bab 5 dan seterusnya)
  ],
};
