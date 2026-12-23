// ============================================================
//  ANDAIKAN SEKOLAH LIBUR SETAHUN — Kampung Santai Jaya
//  Suara SUDAH final (Gemini Charon): audio/sekolah-libur/*.mp3, teks persis = audio/sekolah-libur/lines.json.
//  Semua cue memakai `ms` = waktu pasti dari awal rekaman (diukur: silencedetect + spektrogram), bukan perkiraan huruf.
//  Satu kalimat boleh melintasi adegan: caption { potong: ms } -> adegan baru -> { lanjut: true, cues: [{ ms }] }.
//  Teks di layar hanya boleh muncul tepat saat diucapkan. Kantin di peta memakai versi TANPA mata (sl_kantin_buka_top) sampai Bab 7.
//  Bab 3 dan seterusnya punya versi long (jembatan p3-j) dan short (pembuka p3-s, penutup p3-o).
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
  'p3-s': 'Pagi pertama libur setahun, baru jam lima sudah ada yang demo di depan jendela kamar ini. Sendirian, dan pakai paruh.',
  'p3-j': 'Besoknya pagi pertama tanpa sekolah datang, dan cita-cita Raka cuma satu, bangun jam dua belas siang.',
  'p3-1': 'Raka membanting weker yang tiap pagi bunyi lima kali, lalu menikmati kamarnya yang tenang. Selama tiga detik.',
  'p3-2': 'Soalnya ada suara yang tidak punya tombol mati, milik seekor ayam bernama Jago, yang menolak ikut libur.',
  'p3-3': 'Menutup gorden pun percuma, karena menurut penelitian di Jepang, ayam jago berkokok mengikuti jam di tubuhnya sendiri.',
  'p3-4': 'Untung Raka punya bantal, jadi dia tetap bangun jam dua belas, makan, lalu tidur siang. Capek habis bangun.',
  'p3-o': 'Kalau besok libur, kamu bangun jam berapa? Tulis jujur, biar Jago tahu jendela mana yang harus didatangi.',
  'p4-s': 'Kalimat paling berbahaya waktu liburan cuma dua kata, dan biasanya diucapkan sambil tersenyum. "Mumpung libur."',
  'p4-j': 'Minggu kedua, Bu Lastri sadar anaknya di rumah terus dan punya dua tangan yang menganggur. "Mumpung libur."',
  'p4-1': 'Daftar tugas dari Bu Lastri, ibunya Raka, menggelinding sampai ke lantai, dan cuci piring saja muncul tiga kali.',
  'p4-2': 'Nomor tujuh paling berat, menjaga Dodo, adiknya yang delapan tahun, yang tenaganya tidak habis-habis sampai Raka tumbang duluan.',
  'p4-3': 'Nomor sembilan malah untuk Andi, yang datang ke kampung ini buat liburan, dan kelihatannya gampang. Cari tutup teko.',
  'p4-4': 'Raka protes, sebab pe er saja ada nomor terakhirnya, dan Bu Lastri menjawab dengan tenang. Dia membalik kertasnya.',
  'p4-o': 'Tugas "mumpung libur" paling aneh yang pernah kamu dapat apa? Andi sampai sekarang belum menemukan tutup tekonya.',
  'p5-s': 'Kalender di kamar ini isinya hari Minggu semua. Kedengarannya seperti surga, sampai kamu tinggal di dalamnya sebulan penuh.',
  'p5-j': 'Genap sebulan libur, main sudah bosan, tidur sudah bosan, dan kalender di kamar Raka ikut-ikutan rusak.',
  'p5-1': 'Dulu Senin rasanya berat dan Sabtu malam rasanya enak, sekarang Raka bertanya ini hari apa, dan temannya menatap langit sebelum menjawab. "Siang."',
  'p5-2': 'Skrol ha pe pun sudah mentok, sampai Raka hafal cara pasang genteng, padahal atap rumahnya tidak bocor.',
  'p5-3': 'Di lapangan semua permainan sudah habis, jadi mereka lomba diam, dan lombanya masih berjalan sejak Selasa. Atau Kamis.',
  'p5-4': 'Malamnya Raka menatap kalender yang isinya Minggu semua, dan untuk pertama kali dalam hidupnya, dia mencari hari Senin.',
  'p5-o': 'Hayo, tanpa melihat ha pe, sekarang tanggal berapa? Yang mengintip dulu, selamat datang di kampung ini.',
  'p6-s': 'Sekolahnya libur setahun, jadi anak ini membuka sekolah sendiri di rumah. Muridnya tiga, dan yang manusia cuma satu.',
  'p6-j': 'Bulan kedua, waktu orang-orang lupa hari, tinggal rumah Naya yang jadwalnya masih jalan sampai ke menitnya.',
  'p6-1': 'Jam istirahatnya cuma lima menit, itu pun sambil merasa bersalah.',
  'p6-2': 'Waktu diabsen, Dodo teriak "hadir", Jago menjawab paling keras, dan boneka beruang diam saja. Murid teladan.',
  'p6-3': 'Dodo belajar berhitung pakai kokok Jago, jadi waktu ditanya tujuh kali tiga, jawabannya mantap. "Dua puluh satu kokok."',
  'p6-4': 'Malamnya Naya menghapus papan tulis sendirian, dan baru terasa, jadi ranking satu itu sepi kalau tidak ada ranking dua.',
  'p6-o': 'Punya teman yang waktu liburan pun tetap bikin jadwal? Kirim ini jam lima pagi, dia pasti sudah bangun.',
  'p7-s': 'Orang tua di kampung ini demo di depan sekolah, dan yang mereka tuntut bukan uang. "Ambil anak kami!"',
  'p7-j': 'Bulan ketiga, Bu Lastri tidak mau kalah dari Naya, jadi dia ikut mengajar di rumah, rencananya sebentar saja.',
  'p7-1': 'Awalnya Bu Lastri cuma menemani anaknya belajar matematika, lalu satu er te ikut mencari nilai eks sampai magrib. Tidak ketemu.',
  'p7-2': 'Di tengah itu Dodo bertanya kenapa langit biru, dan Bu Lastri baru sadar, guru di sekolah menghadapi tiga puluh Dodo sekaligus setiap hari.',
  'p7-3': 'Besoknya gerbang sekolah penuh papan, dari yang sopan, "buka sekolah", sampai yang paling jujur. "Ambil anak kami."',
  'p7-4': 'Pak Jaya si penjaga sekolah menunjuk spanduknya, setahun ya setahun, dan di barisan belakang Raka memeluk seragamnya, katanya kedinginan.',
  'p7-o': 'Bantu Bu Lastri di komentar, eks tambah tujuh sama dengan dua belas. Eksnya berapa? Jelaskan pelan-pelan saja.',
  'p8-s': 'Penjual cilok ini hafal pesanan satu sekolah, tapi sudah lima bulan tidak ada yang memesan. Sekarang ciloknya yang menatap dia.',
  'p8-j': 'Demo itu gagal, sekolah tetap digembok, dan di seberangnya ada Mang Ujang, yang tidak pernah minta libur.',
  'p8-1': 'Mang Ujang hafal semua pesanan, Raka pedas, Naya tanpa saus, Bimo kuahnya dobel, jadi tiap pagi dia tetap merebus cilok. Siapa tahu.',
  'p8-2': 'Menurut data be pe es, hampir tiga perempat pengeluaran sekolah anak itu uang saku dan ongkos, jadi waktu sekolah libur, penumpang angkot tinggal seekor ayam. Tidak bayar.',
  'p8-3': 'Ciloknya terus menumpuk dan mulai menatap balik, sampai Andi memborong sepuluh bungkus karena tidak tahan ditatap.',
  'p8-o': 'Siapa nama penjual jajanan paling legendaris di sekolahmu? Sebut di sini, siapa tahu dia masih hafal pesananmu.',
  'p9-s': 'Anak paling susah bangun sekampung ketahuan memakai seragam lengkap. Padahal sekolahnya masih libur lima bulan lagi.',
  'p9-j': 'Bulan ketujuh, rebahan sudah tidak ada rasanya, dan Raka membuka lemari yang tidak dia sentuh sejak hari demo itu.',
  'p9-1': 'Raka memakai seragamnya pelan-pelan, sampai adiknya muncul di pintu dan bertanya kenapa. "Cuma nyoba."',
  'p9-2': 'Sekalian dia membuka buku pe er, dan soal yang dulu gampang sekarang terasa seperti bahasa planet lain.',
  'p9-3': 'Ini pernah terjadi sungguhan. Setelah sekolah ditutup saat pandemi, Bank Dunia mencatat murid kelas empat es de tertinggal pelajaran sekitar sebelas bulan.',
  'p9-4': 'Yang bikin Raka kangen ternyata Bimo, teman sebangkunya, yang sekarang jaga warnet demi membantu ibunya. Kata Bimo pelan, "kayaknya aku tidak balik sekolah lagi."',
  'p9-o': 'Kirim satu kata malam ini ke teman sebangku pertamamu, apalagi kalau sudah lama tidak mengobrol. "Oi."',
  'p10-s': 'Sekolah ini libur setahun dan gerbangnya digembok, tapi murid-muridnya diam-diam memanjat pagar. Mereka mau masuk.',
  'p10-j': 'Bulan kesembilan, Raka nekat ke sekolah lengkap dengan seragam, dan ternyata pagarnya sudah ada yang memanjat.',
  'p10-1': 'Dulu pagar itu dipanjat untuk bolos, sekarang yang di atasnya Naya, si ranking satu, dan dia bilang cuma lewat.',
  'p10-2': 'Dua teman lagi muncul, sama-sama berseragam, sama-sama cuma lewat, lalu mereka mengobrol di bangku masing-masing sampai serak.',
  'p10-3': 'Waktu sekolah ditutup saat pandemi, hampir sembilan dari sepuluh murid dalam jajak pendapat Unisef ingin segera masuk lagi. Bukan karena kangen ulangan.',
  'p10-4': 'Tinggal satu bangku yang kosong, punya Bimo, yang sekarang jaga warnet. Lalu terdengar orang jatuh dari pagar. "Aku cuma lewat."',
  'p10-o': 'Kalau boleh balik ke satu kelas sehari saja, kamu pilih kelas berapa, dan siapa yang duduk di sebelahmu?',
  'p11-s': 'Teng. Bel sekolah ini bunyi tiap jam, padahal sekolahnya sudah kosong sembilan bulan. Hari ini ada yang berani bertanya kenapa.',
  'p11-j': 'Baru saja Bimo duduk, dari lapangan terdengar bunyi yang membuat seisi kelas berhenti bernapas. Teng.',
  'p11-1': 'Di lapangan yang penuh rumput, Pak Jaya si penjaga sekolah memukul bel untuk sekolah yang kosong, tiap jam, sejak hari pertama.',
  'p11-2': 'Waktu menoleh, dia melihat lima kepala di jendela kelas, dan untuk pemanjat pagar tugasnya sudah jelas. Tiup peluit.',
  'p11-3': 'Peluit itu sudah di bibirnya, lalu pelan-pelan dia turunkan, dan yang dia bunyikan malah bel istirahat.',
  'p11-4': 'Gerbang dibuka lima belas menit, lima murid lari ke kantin, dan Mang Ujang menyebut pesanan mereka sebelum ditanya.',
  'p11-5': 'Raka bertanya kenapa belnya tidak pernah berhenti, dan Pak Jaya menjawab pelan. "Kalau berhenti, saya takut kalian tidak kembali."',
  'p11-o': 'Besok kalau lewat pos penjaga sekolahmu, sapa dulu orangnya. Mungkin dia hafal langkahmu.',
  'p12-j': 'Sejak itu sekolahnya tetap libur, tapi istirahatnya buka tiap hari, sebab kata Pak Jaya, spanduknya tidak melarang.',
  'p12-1': 'Senin pertama pun tiba, semua menunggu kokok jam lima, dan Jago memilih libur. Naya terlambat untuk pertama kalinya.',
  'p12-2': 'Yang paling dulu sampai di gerbang malah Raka, lalu Bimo, yang sekarang jaga warnetnya sore saja, gantian sama Raka.',
  'p12-3': 'Cilok Mang Ujang habis sebelum sempat menatap siapa-siapa, dan di rumah, Bu Lastri akhirnya dapat ketenangan. Sepuluh menit kemudian dia kangen.',
  'p12-4': 'Jadi kenapa si juara rebahan memeluk seragamnya? Karena di seragam itu ada hari Senin, ada bel istirahat, dan ada Bimo. Libur cuma enak kalau ada tempat untuk kembali.',
  'p12-5': 'Andi pulang paling lelah, sebab tutup teko yang dia cari setahun ternyata ada di atas tekonya.',
  'p12-6': 'Kalau kamu, kuat libur berapa lama sebelum kangen sekolah? Tulis angkanya di komentar.',
  'p12-7': 'Raka sendiri, baru dua jam pelajaran, sudah mengangkat tangan dengan wajah serius. "Kapan libur?"',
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

// ---------- BAB 3 ----------
// kamar Raka jam lima (fajar, digelapkan lewat tint); gorden dua lembar bisa ditutup/dibuka; weker di meja, selalu jam lima
const WX = v(124, 76), WY = v(95, 90);   // tempat weker rusak tergeletak
const MALAM = '#101a4a', gelap = k => ({ haze: k }), warnaGelap = k => ({ tint: k, color: MALAM, dur: 1 });
const GORDEN = [{ id: 'gL', sprite: 'sl_gorden', x: 18.6, y: 53, scale: 0.6, depth: 5 }, { id: 'gR', sprite: 'sl_gorden', x: 39, y: 53, scale: 0.6, depth: 5 }];
const gorden = (buka, dur = 0, ease) => [{ gerak: 'gL', ...(buka ? { dx: -7.4, sx: 0.33 } : {}), dur, ease }, { gerak: 'gR', ...(buka ? { dx: 7.4, sx: 0.33 } : {}), dur, ease }];
const SELIMUT = (x, o = {}) => ({ id: 'selimut', sprite: 'sl_selimut', x: x + 7.6, y: 77.4, scale: T, depth: 12.5, ...o });
const bernapas = (dari, sampai, jeda = 720) => { const o = []; for (let t = dari, i = 0; t < sampai; t += jeda, i++) o.push(...pada(t, { gerak: 'raka', sy: i % 2 ? 0.985 : 1.045, sudut: i % 2 ? 0 : -0.8, dur: jeda * 0.92, ease: 'Sine.easeInOut' }, { gerak: 'selimut', sy: i % 2 ? 0.97 : 1.1, dur: jeda * 0.92, ease: 'Sine.easeInOut' })); return o; };
const berkokok = (id, ms, lama) => { const o = pada(ms, jadi(id, 'sl_jago_kokok')); for (let t = ms, i = 0; t < ms + lama; t += 105, i++) o.push(...pada(t, { swap: id, to: `sl_jago_kokok_${i % 2 ? 0 : 1}`, dur: 0 }, { gerak: id, sy: i % 2 ? 1 : 1.06, dy: i % 2 ? 0 : -0.5, sudut: i % 2 ? 0 : -3, dur: 95 })); return o.concat(pada(ms + lama, { gerak: id, dur: 120 })); };
const dering = (id, ms, n) => Array.from({ length: n }, (_, i) => pada(ms + i * 70, { swap: id, to: i % 2 ? 'sl_jam_weker' : 'sl_jam_weker_bunyi', dur: 0 }, { gerak: id, sudut: i % 2 ? -7 : 7, dy: i % 2 ? 0 : -1.4, dur: 60 })).flat();

// ---------- BAB 4-6 ----------
// lembar daftar tugas besar (tegak, y = tepi bawah, q = ukuran) dan sorotan satu barisnya; jam dinding dengan jarum yang bisa diputar
const daftar = (sprite, x, y, q, o = {}) => [{ id: 'dft', sprite, x, y, scale: q, depth: 14, ...o }];
const sorot = (id, baris, x, y, q) => ({ id, sprite: 'sl_sorot_baris', x: x + 0.2 * q, y: y - 71.2 * q + 0.4 * q * (48.6 + 10 * baris), scale: q, depth: 14.5, hidden: true });
const jamDinding = (sudutJam, x = 112, y = 19.4) => [{ id: 'jam', sprite: 'sl_jam_dinding', x, y, center: true, scale: 1.5, depth: 5 }, { id: 'jJ', sprite: 'sl_jarum_pendek', x, y, center: true, scale: 1.5, depth: 5.1, angle: sudutJam }, { id: 'jM', sprite: 'sl_jarum_panjang', x, y, center: true, scale: 1.5, depth: 5.2 }];
// Dodo berlari bolak-balik: lewat depan (dF), lalu lewat belakang (dB); pergantian selalu di luar bingkai
const jalurDodo = (dari, sampai) => { const o = [], [ki, ka] = v([30, 172], [54, 146]), T = v(620, 470), D = T + 130; for (let t = dari, i = 0; t < sampai; t += T, i++) { const id = i % 2 ? 'dB' : 'dF', [a, b] = i % 2 ? [ka, ki] : [ki, ka]; o.push(...pada(t, { move: id, to: b, dur: D }), ...pada(t + D + 60, { move: id, to: a, dur: 1 })); } return o; };
// kotak ke-(i, j) di kalender besar (x = tengah, y = tepi bawah, q = ukuran) dan kotak-kotak MINGGU yang mengepung kasur
const selKal = (i, j, x, y, q) => ({ to: x + 0.4 * q * (22 + i * 36 - 58), toY: y - 0.4 * q * (84 - 40 - j * 14) });
const KEPUNG = [[18, 40, 0.8], [58, 36, 0.8], [38, 24, 0.85], [62, 56, 0.75], [14, 58, 0.75], [40, 44, 0.85], [22, 92, 0.85], [58, 90, 0.85], [40, 100, 0.9], [18, 26, 0.75], [62, 74, 0.7], [60, 20, 0.75], [38, 88, 0.8], [18, 104, 0.8], [60, 105, 0.8], [30, 34, 0.75], [50, 48, 0.75], [38, 14, 0.8]];
const kepung = (dari, lama) => KEPUNG.flatMap((_, i) => pada(dari + lama * (1 - (1 - i / KEPUNG.length) ** 1.5), { pop: `mg${i}` }));
// ruang di rumah Naya: papan sekolah / jadwal menutup foto dinding; barisJ(i) = baris ke-i di papan jadwal
const papan = (sprite, y = 53) => ({ id: 'pn', sprite, x: 83, y, scale: 1.55, depth: 4 });
const jadwal = () => ({ id: 'pj', sprite: 'sl_papan_belajar', x: 83, y: 61, scale: 1.25, depth: 4 });
const barisJ = i => ({ to: 83, toY: 61 - 47 + 0.5 * (39 + 10 * i) });

// ---------- BAB 7-9 ----------
const lompat = (id, ms, t = 5) => [...pada(ms, { gerak: id, dy: -t, sy: 1.07, dur: 120, ease: 'Quad.easeOut' }), ...pada(ms + 130, { gerak: id, sy: 0.92, dur: 110, ease: 'Quad.easeIn' }), ...pada(ms + 250, { gerak: id, dur: 110 })];
const tegun = (id, ms, sudut = 3, dur = 420) => pada(ms, { gerak: id, sudut, dur, ease: 'Sine.easeInOut' });   // gerak kecil dan pelan
const DODO = [[96, 100, 1.75, 'duduk_teriak'], [84, 98, 1.5, 'angkat'], [109, 98, 1.5, 'senang'], [72, 101, 1.6, 'teriak'], [121, 101, 1.6, 'angkat'], [90, 88, 1.35, 'senang'], [103, 88, 1.35, 'angkat'], [77, 87, 1.3, 'teriak'], [116, 87, 1.3, 'senang'], [129, 90, 1.35, 'teriak'], [64, 90, 1.35, 'angkat'], [96, 114, 1.9, 'senang'], [80, 114, 1.9, 'duduk_angkat'], [113, 114, 1.9, 'duduk_senang'], [65, 115, 1.9, 'teriak'], [128, 115, 1.9, 'angkat'], [84, 78, 1.1, 'angkat'], [109, 78, 1.1, 'teriak'], [96, 77, 1.1, 'senang'], [72, 78, 1.1, 'senang'], [121, 78, 1.1, 'angkat'], [88, 128, 2, 'teriak'], [105, 128, 2, 'angkat'], [71, 129, 2, 'senang'], [122, 129, 2, 'duduk_teriak'], [133, 79, 1.1, 'senang'], [61, 79, 1.1, 'teriak'], [138, 103, 1.6, 'senang'], [54, 103, 1.6, 'angkat'], [96, 141, 2.1, 'duduk_angkat']];
const demo = (id, k, x, y, s, o = {}) => ({ id, sprite: `sl_${k}`, x, y, depth: 8 + y / 20, scale: s, tenang: true, ...o });
const uap = (n, x, y, d = 13) => Array.from({ length: n }, (_, i) => ({ id: `uap${i}`, sprite: 'puff', x: x + i * 5 - 5, y, scale: 0.5, depth: d, alpha: 0.55, hidden: true }));
const kepul = (n, ms, naik = 13) => Array.from({ length: n }, (_, i) => [0, 1, 2].flatMap(k => pada(ms + i * 260 + k * 900, { show: `uap${i}`, dur: 60 }, { gerak: `uap${i}`, dur: 0 }).concat(pada(ms + i * 260 + k * 900 + 70, { gerak: `uap${i}`, dy: -naik, sx: 1.5, sy: 1.5, dur: 620, ease: 'Sine.easeOut' }), pada(ms + i * 260 + k * 900 + 480, { hide: `uap${i}`, dur: 200 })))).flat();
const TUMPUK = [[84, 103, 1.6], [116, 103, 1.6], [100, 106, 1.8], [90, 88, 1.45], [111, 88, 1.45], [101, 75, 1.35]];   // tumpukan panci cilok: x, y, skala
const cilokTumpuk = (nampak = 6) => TUMPUK.map(([x, y, s], i) => ({ id: `c${i}`, sprite: 'sl_cilok', x, y, scale: s, depth: 14 + y / 20, hidden: i >= nampak }));

// ---------- BAB 10-12 ----------
const naikPagar = (id, k, ms, naik, n = 4, jeda = 220) => Array.from({ length: n }, (_, i) => pada(ms + i * jeda, { swap: id, to: `sl_${k}_panjat_${i % 2 ? 2 : 1}`, dur: 0 }, { gerak: id, dy: -naik * (i + 1) / n, sudut: i % 2 ? 3 : -3, dur: jeda * 0.85, ease: 'Quad.easeOut' })).flat();
// kelas lima bangku: tiga di belakang, dua di depan; bangku kelima (depan kanan) milik Bimo. [kunci, sprite, x, y meja, skala]
const BANGKU5 = [['naya', 'naya_srg', 74, 100, 1.02], ['ma', 'murid_a', 97, 98, 1.02], ['mb', 'murid_b', 120, 100, 1.02], ['raka', 'raka_srg', 82, 124, 1.34], ['bimo', 'murid_c', 115, 124, 1.34]];
const mejaKelas = (meja = 'meja', x = {}) => BANGKU5.flatMap(([id, , X, y, s]) => [{ id: `kr_${id}`, sprite: 'sl_kursi', x: X, y: y - 8 * s, scale: 1.5 * s, depth: 6 + y / 10 }, { id: `mj_${id}`, sprite: `sl_${x[id] || meja}`, x: X, y, scale: s, depth: 6.4 + y / 10 }]);
const muridKelas = (ada = ['naya', 'ma', 'mb', 'raka', 'bimo']) => BANGKU5.filter(b => ada.includes(b[0])).map(([id, k, x, y, s]) => ({ id, sprite: `sl_${k}`, x, y: y - 13 * s, depth: 6.2 + y / 10, scale: 1.42 * s, tenang: true }));
const mimik = (ex, ada = ['naya', 'ma', 'mb', 'raka', 'bimo']) => BANGKU5.filter(b => ada.includes(b[0])).map(([id, k]) => jadi(id, `sl_${k}_${ex}`));
const EMPAT = ['naya', 'ma', 'mb', 'raka'], LIMA = [...EMPAT, 'bimo'];
const SORE = { tint: 0.17, color: '#ff9a4a', dur: 0 };

const STORY = {
  title: 'Andaikan Sekolah Libur Setahun',
  subtitle: '',
  hd: true, sekolah: true, vSwap: true, bigTags: true, vLow: true, vGeser: 0, vTeks: 0.835, ukJam: 20, awalanJam: '', ukSkor: 20, sfxTambah: ['bel', 'kokok', 'weker', 'dengung', 'sepi'], musikIkut: true, awanCepat: true, chapterCards: false,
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
          pada(v(3720, 4060), { tag: 'lastri', text: 'ORANG TUA', color: KORAL, kaki: v(4, 6.5) }, { sfx: 'pop' }, { move: 'dodo', to: v(84, 87), dur: 380 }),
          pada(4220, jadi('lastri', 'sl_lastri'), jadi('ortu_a', 'sl_ortu_a'), jadi('ortu_b', 'sl_ortu_b'), jadi('dodo', 'sl_dodo_senang')),
          pada(4560, kw('LONCAT *PALING TINGGI*'), { sorak: 'lastri', sekali: true, tinggi: v(25.5, 30), lama: 1420, gantung: 4.5 }, { sorak: ['ortu_a', 'ortu_b'], tinggi: 9, lama: 620 }, { sfx: 'success' },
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
          { id: 'lastri', sprite: 'sl_lastri_lari', x: 210, y: v(99.5, 108), depth: 16, hidden: true, face: 'left', scale: v(T, 1.65) },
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
          pada(4705, jadi('ortu_a', 'sl_ortu_a_demo'), { sorak: 'ortu_a', tinggi: 1.6, lama: 400 }, { sfx: 'stamp' }, { shake: 200 }, cam([97, 77.5, 1.88], [97, 60, 0.79], 200, 'Cubic.easeOut'),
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
          { id: 'lastri', sprite: 'sl_lastri', x: 96, y: v(102, 108), depth: 14, scale: v(1.4, 1.5) }, { id: 'raka', sprite: 'sl_raka', x: 161, y: 97, depth: 12, hidden: true },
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
          pada(40, { move: 'andi', to: -12, dur: 1050, keepFacing: true }, { move: 'dodo', to: -12, dur: 900, keepFacing: true }, { move: 'jago', to: v(42, 46), toY: 99, dur: 980, keepFacing: true }),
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
          pada(7774, { sfx: 'stamp' }, { shake: 180 }, jadi('raka', 'sl_raka_rebahan_panik'), { gerak: 'raka', dy: -5, sy: 1.06, dur: 90 }, cam([52, 74.5, 1.98], [40, 74, 1.22], 160, 'Cubic.easeOut')),
          pada(7815, { gerak: 'pr', sy: 0.84, sx: 1.07, dur: 60 }), pada(7885, { gerak: 'pr', dur: 130, ease: 'Back.easeOut' }, { gerak: 'raka', dur: 130, ease: 'Quad.easeIn' }),
          goyang('raka', 8050, 5, 2, 90)),
      ], {
        clock: 'HARI 0', endPause: 0, camera: awalKam([[56, 55, 1.6], [40, 58, 0.98]]),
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
          pada(2570, kw(''), cam([88, 75, 1.95], [74, 60, 1.12], 1150)),
          pada(3170, { gerak: 'raka', sudut: 3, dur: 300 }))),
      ], {
        clock: 'HARI 0', endPause: 0, camera: awalKam([[72, 82, 2.05], [66, 78, 1.2]]),
        props: [{ sprite: 'sl_kasur_depan', x: 38.4, y: 91.2, scale: 0.6, depth: 9 }, { id: 'pr', sprite: 'sl_buku_pr', x: v(66, 62), y: 102.5, scale: 1.8, depth: 8.5 }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: v(90, 82), y: 101, depth: 12, face: 'left', tenang: true }], awal: [jadi('raka', 'sl_raka_panik'), { gerak: 'pr', sy: 0.44, dur: 0 }],
      }),
      tempat('kamar_malam', [
        lanjut(
          pada(3800, cam([49, 39, 2.3], [36, 54, 1.2], 3300, 'Sine.easeOut')),
          pada(4140, { gerak: 'muka', sudut: -3, dur: 300 }),
          pada(4560, { ...kw('SEKOLAH *LIBUR*'), ...v({ x: 0.29 }, { y: 0.6 }) }, { gerak: 'muka', sudut: 2, dy: -1, dur: 260 }),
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
          pada(60, { ...kw('SENIN *PAGI*'), ...v({}, { y: 0.915 }) }, { move: 'raka', to: v(84, 86), dur: 1250 }),
          pada(1240, kw('')),
          pada(1370, { pop: 'gembok' }, { sfx: 'tick' }, cam([92, 77, 2.7], [92, 76, 1.75], 260, 'Cubic.easeOut')),
          pada(1560, { gerak: 'raka', dx: 2.6, sudut: 5, dur: 110 }), goyang('gembok', 1640, 5, 9, 95),
          pada(1900, { gerak: 'raka', dur: 160 }, jadi('raka', 'sl_raka_srg_bosan')),
          pada(1950, { move: 'm1', to: v(61, 66), dur: 1500 }, { move: 'm4', to: v(133, 127.5), dur: 1800 }),
          pada(2200, { gerak: 'gembok', sx: 0.55, sy: 0.55, dy: -3, dur: 160 }), pada(2380, { hide: 'gembok', dur: 80 }),
          pada(2330, jadi('raka', 'sl_raka_srg'), { gerak: 'raka', sudut: -8, dur: 220 }),
          pada(2500, { move: 'm2', to: v(80, 80.5), dur: 1700 }, { move: 'm3', to: v(115, 111.5), dur: 1900 }),
          pada(2890, cam([96, 61, 1.7], [96, 44, 1.12], 900)),
          pada(3300, { move: 'lastri', to: v(104, 100), dur: 1700 }, { move: 'dodo', to: v(121, 113), dur: 1400 }),
          pada(3450, { ...kw('ADA *JAWABAN*'), ...v({ y: 0.41 }, { y: 0.6 }) }), goyang('gulung', 3500, 6, 1.6, 160),
          pada(4290, { ...kw('AGAK *KEBANYAKAN*'), ...v({ y: 0.41 }, { y: 0.6 }) }, cam([96, 62, 1.75], [96, 43, 1.2], 1100)),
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
          pada(420, { move: 'w1', to: -8, dur: 3000 }), pada(900, { move: 'w2', to: 97, dur: 1700 }), pada(2620, { move: 'w2', toY: 130, to: 98, dur: 2300 }), pada(700, { move: 'w3', to: -10, dur: 3900 }),
          pada(620, { move: 'w4', to: v(200, 90), dur: v(4300, 2600) }), pada(1200, { move: 'w5', to: 99, dur: 1500 }), pada(2720, { move: 'w5', toY: v(-9, 8), to: 98, dur: 2500 }),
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
          pada(6010, { tag: 'naya', text: 'NAYA, 16', color: TEAL }, { sfx: 'pop' }, cam([96, 85, 2.5], [96, 86, 1.3], 420, 'Cubic.easeOut')),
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
        clock: 'HARI 1', langit: 24, endPause: 0, camera: awalKam([[96, 76, 1.7], [96, 74, 0.95]]),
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
          pada(5750, cam([96, 53.5, 1.03], [97, 62, 0.74], 3900, 'Cubic.easeInOut'), { sfx: 'dengung', vol: 0.1 }),
          pada(6290, jadi('jaya', 'sl_jaya_toleh_ki'), { gerak: 'jaya', dx: -0.8, sudut: -2, dur: 260 }),
          pada(6720, jadi('jaya', 'sl_jaya_toleh_ka'), { gerak: 'jaya', dx: 0.8, sudut: 2, dur: 260 }),
          pada(7090, jadi('jaya', 'sl_jaya_sayu'), { gerak: 'jaya', dx: 0, dy: 0.4, sudut: 0, sy: 0.95, dur: 520, ease: 'Sine.easeInOut' })),
        ...v([], [{ clock: 'HARI 1' }]),   // 9:16: beri tempat untuk papan skor
        { skorMini: [0, 1], naik: 1, bunyi: 'tick' },
        napas(1500),
      ], {
        clock: 'HARI 1', langit: 30, endPause: 0, camera: awalKam([[94, 78, 2], [95, 74, 1.1]]),
        props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }],
        actors: [{ id: 'jaya', sprite: 'sl_jaya', x: 83.4, y: 96, depth: 12, tenang: true }],
      }),
    ] },

    // ======================= BAB 3 · JAGO TIDAK IKUT LIBUR (long + short) =======================
    { id: 'bab-3', title: 'Jago tidak ikut libur', scenes: [
      // SHORT, pembuka: siapa yang demo di balik gorden? Hanya gumpalan samar; Jago baru terlihat tepat di "paruh"
      tempat('kamar_subuh', [
        L('p3-s',
          Array.from({ length: 12 }, (_, i) => pada(i * 300, { gerak: 'bayang', dx: i % 2 ? -3 : 3, dy: -5.5, sy: 1.1, sudut: i % 2 ? -10 : 10, dur: 140, ease: 'Quad.easeOut' }).concat(pada(i * 300 + 145, { gerak: 'bayang', dx: i % 2 ? -3 : 3, sy: 0.9, sx: 1.06, dur: 130, ease: 'Quad.easeIn' }))).flat(),
          Array.from({ length: 6 }, (_, i) => pada(i * 300 + 20, { gerak: i % 2 ? 'gL' : 'gR', sx: 1.09, dx: i % 2 ? -0.7 : 0.7, dur: 100 })).flat(), Array.from({ length: 6 }, (_, i) => pada(i * 300 + 150, { gerak: i % 2 ? 'gL' : 'gR', dur: 140, ease: 'Back.easeOut' })).flat(),
          bernapas(0, 5600),
          pada(30, kw('PAGI PERTAMA *LIBUR*')), pada(1700, kw('')),
          pada(1960, cam([80, 62, 3], [83, 62, 2.2], 260, 'Cubic.easeInOut')),
          pada(2400, kw('JAM *LIMA*'), { sfx: 'tick' }), dering('weker', 2420, 9),
          pada(3140, kw(''), { gerak: 'weker', dur: 100 }, cam([29, 38, 2.3], [29, 38, 1.6], 300, 'Cubic.easeInOut')),
          pada(3780, { stamp: ' TIDAK\nSETUJU!', at: v([0.72, 0.4], [0.5, 0.71]), life: 1250 }),
          [0, 1, 2, 3, 4, 5, 6].flatMap(i => pada(3780 + i * 230, { gerak: 'bayang', dy: -6, sy: 1.08, sudut: i % 2 ? 7 : -7, dur: 105, ease: 'Quad.easeOut' }).concat(pada(3890 + i * 230, { gerak: 'bayang', sy: 0.94, dur: 105, ease: 'Quad.easeIn' }), pada(3890 + i * 230, { gerak: i % 2 ? 'gL' : 'gR', sx: 0.93, dur: 80 }), pada(3990 + i * 230, { gerak: i % 2 ? 'gL' : 'gR', dur: 90 }))),
          pada(5560, cam([38, 66, 2.3], [35, 66, 1.42], 300, 'Cubic.easeInOut')),
          pada(5890, { tag: 'raka', text: 'RAKA, 16', color: TEAL, kaki: 15.5 }, { sfx: 'pop' }, { gerak: 'raka', sudut: 1.4, dur: 180 }),
          pada(6190, jadi('raka', 'sl_raka_tidur_intip'), { gerak: 'raka', sudut: -2, dy: -0.8, dur: 110 }), pada(6480, { gerak: 'raka', sudut: 1.2, dur: 160 }),
          pada(6560, { music: false, dur: 250 }), pada(6700, { untag: 'raka' }),
          pada(6820, cam([29, 35, 2.5], [30, 38, 1.58], 360, 'Cubic.easeInOut'), { gerak: 'bayang', dx: 0, dy: 2, sy: 0.92, dur: 330 }),
          pada(7262, { hide: 'bayang', dur: 30 }, ...gorden(true, 85, 'Quad.easeOut'), { alpha: 'muka', to: 1, dur: 1 }, { gerak: 'muka', sx: 1.12, sy: 1.12, dur: 130, ease: 'Back.easeOut' }, { shake: 260, kuat: 0.004 }, { sfx: 'stamp', vol: 0.6 }),
          pada(7420, { gerak: 'muka', sudut: -4, sx: 1.05, sy: 1.05, dur: 110 }),
          pada(7600, { sfx: 'kokok' }, { shake: 900, kuat: 0.004 }, { ...kw('*KUKURUYUUUK!*'), y: v(0.93, 0.64) }, cam([31, 36, 2.2], [30.6, 42.2, 1.3], 260)),
          Array.from({ length: 10 }, (_, i) => pada(7600 + i * 125, { gerak: 'muka', sudut: i % 2 ? 4 : -4, sx: i % 2 ? 1.02 : 1.12, sy: i % 2 ? 1 : 1.14, dur: 115 })).flat(),
          pada(7820, jadi('raka', 'sl_raka_tidur_panik'), { gerak: 'raka', dy: -4.4, sudut: -5, sy: 1.08, dur: 110, ease: 'Quad.easeOut' }, { gerak: 'selimut', dy: -7, sudut: 8, dur: 120, ease: 'Quad.easeOut' }),
          pada(7940, { gerak: 'raka', dy: -2.4, dur: 140, ease: 'Quad.easeIn' }, { gerak: 'selimut', dx: 4, dy: -1.2, dur: 220, ease: 'Quad.easeIn' }),
          Array.from({ length: 13 }, (_, i) => pada(8100 + i * 100, { gerak: 'raka', dy: -2.4, sudut: (i % 2 ? -1 : 1) * 4 * (1 - i / 16), dur: 90 })).flat()),
        napas(1150),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', endPause: 0, ...gelap(0.36), camera: awalKam([[36, 54, 1.75], [31, 49, 1.16]]),
        props: [...GORDEN, { id: 'bayang', sprite: 'sl_bayang', x: 28.8, y: 47, scale: 0.6, depth: 5.5 }, { id: 'muka', sprite: 'sl_jago_face_kokok', x: 28.8, y: 47, scale: 0.6, depth: 42, alpha: 0 }, { id: 'weker', sprite: 'sl_jam_weker', x: 84, y: 69.8, scale: 1.2, depth: 9 }, SELIMUT(37)],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 37, y: 76.8, depth: 12, tenang: true }],
        awal: [warnaGelap(0.36), jadi('raka', 'sl_raka_tidur_senyum'), { gerak: 'muka', sx: 0.75, sy: 0.75, dur: 0 }],
      }),
      // LONG, jembatan: pagi HARI 2 di peta (Andi baru datang berlibur), lalu masuk ke kamar Raka
      { ...peta([
        potong(3880, L('p3-j',
          pada(0, { clock: 'HARI', from: 1, to: 2, dur: 420 }, { move: 'andi', to: v(71, 64.5), dur: 2400 }, { tint: 0.3, color: '#4b3f8c', dur: 2600 }),
          pada(60, cam([50, 62, 1.95], [46, 61, 1.3], 2300)),
          pada(720, kw('PAGI *PERTAMA*')),
          pada(1430, kw('TANPA *SEKOLAH*'), { hadap: 'jaya', ke: 20 }), pada(1900, { gerak: 'jaya', sy: 0.94, dur: 300 }), pada(2300, { gerak: 'jaya', dur: 300 }),
          pada(2500, kw(''), jadi('andi', 'sl_andi_senang'), { sorak: 'andi', tinggi: 3, lama: 420 }),
          pada(2780, cam([24, 88, 4.6], [24, 86, 2.6], 1050, 'Cubic.easeInOut')),
          pada(3480, { stiker: 'pulas', at: v([0.68, 0.24], [0.7, 0.3]), size: 1, life: 900 }, { sfx: 'pop' }))),
      ], {
        transition: 'hard', clock: 'HARI 1', buang: [[44, 88], SKL], endPause: 0, haze: 0.42, camera: awalKam([[60, 60, 1.5], [52, 58, 1.08]]), props: sekolahPeta('buka', 'tutup'), awal: [{ tint: 0.42, color: '#0d1440', dur: 1 }],
        actors: [{ id: 'andi', sprite: 'andi', x: v(104, 86), y: 72, depth: 12, scale: 1.15 }, { id: 'jaya', sprite: 'sl_jaya', x: v(56, 53), y: 66, depth: 8.4, scale: 0.9, tenang: true }],
      }), only: 'long' },
      { ...tempat('kamar_subuh', [
        lanjut(
          bernapas(3890, 6400),
          pada(3890, cam([42, 62, 2.05], [36, 60, 1.2], 2500)),
          pada(4580, { gerak: 'raka', sudut: -2, dur: 200 }),
          pada(5150, kw('TARGET: *JAM 12*'), { sfx: 'pop' }, jadi('raka', 'sl_raka_tidur_geliat')),
          pada(5900, jadi('raka', 'sl_raka_tidur_senyum'))),
      ], {
        clock: 'HARI 2', endPause: 0, ...gelap(0.36), camera: awalKam([[48, 58, 1.75], [34, 56, 1.06]]),
        props: [...GORDEN, SELIMUT(37), { id: 'weker', sprite: 'sl_jam_weker', x: 84, y: 69.8, scale: 1.2, depth: 9 }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 37, y: 76.8, depth: 12, tenang: true }], awal: [warnaGelap(0.36), ...gorden(true), jadi('raka', 'sl_raka_tidur_senyum')],
      }), only: 'long' },
      // weker dibanting, tiga detik yang betul-betul tenang, lalu pecah oleh kokok
      tempat('kamar_subuh', [
        L('p3-1',
          pada(0, { music: true }, { sfx: 'weker', vol: 0.75 }, jadi('raka', 'sl_raka_tidur_panik'), { gerak: 'raka', dy: -4, sy: 1.07, dur: 90 }), dering('weker', 0, 9), pada(100, { gerak: 'raka', dur: 110, ease: 'Quad.easeIn' }),
          pada(230, { hide: 'selimut', dur: 120 }, jadi('raka', 'sl_raka_panik'), { gerak: 'raka', dx: -3, sudut: -10, dur: 200 }),
          pada(500, jadi('raka', 'sl_raka_teriak'), { gerak: 'raka', dx: 21, dy: -2, sudut: 16, dur: 130, ease: 'Quad.easeIn' }),
          pada(630, jadi('weker', 'sl_jam_weker_bunyi'), { lempar: 'weker', to: WX, toY: WY, tinggi: v(24, 30), putar: 1080, dur: 630 }, { sfx: 'scratch', vol: 0.5 }, cam([91, 70.5, 1.75], [58, 64, 0.98], 420)),
          pada(780, { gerak: 'raka', dx: 14, sudut: 6, dur: 200 }),
          pada(1275, jadi('weker', 'sl_jam_weker_rusak'), { sfx: 'stamp' }, { shake: 260 }, ...[['p1', -20, 15], ['p2', 17, 20], ['p3', -9, 26], ['p4', 10, 12]].map(([lempar, dx, tinggi]) => ({ lempar, to: WX + dx * v(1, 0.7), toY: WY + 2.5, tinggi, putar: 620, sudut: 30, dur: 520 }))),
          pada(1300, { gerak: 'weker', sy: 0.7, sx: 1.2, dur: 60 }), pada(1370, { gerak: 'weker', dur: 150, ease: 'Back.easeOut' }),
          pada(1480, jadi('raka', 'sl_raka_senang'), { gerak: 'raka', dx: 8, dy: -2, dur: 150 }), pada(1640, { gerak: 'raka', dx: 8, dur: 120, ease: 'Quad.easeIn' }),
          pada(2000, { ...kw('*5x* TIAP PAGI'), ...v({ x: 0.3 }, {}) }, jadi('raka', 'sl_raka_bosan'), { gerak: 'raka', dx: 8, sudut: 4, dur: 200 }),
          [0, 1, 2, 3, 4].flatMap(i => pada(2720 + i * 200, { pop: `w${i}` }, { gerak: 'raka', dx: 8 - i * 1.4, sudut: i % 2 ? 5 : -5, dy: i % 2 ? 0 : -1.4, dur: 110 }).concat(dering(`w${i}`, 2990 + i * 200, 7 - i))),
          pada(2720, jadi('raka', 'sl_raka_panik')),
          pada(3960, kw(''), { poof: ['w0', 'w1', 'w2', 'w3', 'w4'], stagger: 25 }, jadi('raka', 'sl_raka_senang'), { gerak: 'raka', dx: 3, dur: 200 }),
          pada(4180, { gerak: 'raka', sudut: -50, dur: 130, ease: 'Quad.easeIn' }),
          pada(4310, jadi('raka', 'sl_raka_tidur_geliat'), { gerak: 'raka', dur: 0, sy: 0.82, sx: 1.06 }), pada(4330, { gerak: 'raka', dur: 220, ease: 'Back.easeOut' }),
          ...v([pada(4110, cam([47, 65, 2.05], [47, 64, 1.12], 800))], []), pada(4430, ...v([], [cam([47, 65, 2.05], [47, 64, 1.12], 2600)]), { alpha: 'selimut', to: 1, dur: 120 }, { gerak: 'selimut', dx: 0, dur: 420, ease: 'Cubic.easeOut' }),
          pada(5120, jadi('raka', 'sl_raka_tidur_senyum')), pada(7700, jadi('raka', 'sl_raka_tidur_geliat')), pada(8900, jadi('raka', 'sl_raka_tidur_senyum')), bernapas(4860, 10100, 860),
          pada(5700, { music: false, dur: 500 }),
          pada(6080, kw('*TENANG*'), { stiker: 'pulas', at: v([0.6, 0.3], [0.74, 0.36]), size: 0.8, life: 900 }, { sfx: 'jangkrik', vol: 0.3 }),
          pada(6900, kw('')),
          pada(7240, { ...kw('*3*'), besar: 2.2 }, { sfx: 'tick', vol: 0.35 }), pada(8240, { ...kw('*2*'), besar: 2.2 }, { sfx: 'tick', vol: 0.35 }), pada(9240, { ...kw('*1*'), besar: 2.2 }, { sfx: 'tick', vol: 0.35 }),
          pada(10240, kw('*KUKURUYUUUK!*'), { sfx: 'kokok' }, { shake: 1000 }, jadi('raka', 'sl_raka_tidur_panik'), { gerak: 'raka', dy: -9, sudut: -6, sy: 1.08, dur: 110, ease: 'Quad.easeOut' }, { gerak: 'selimut', dy: -13, sudut: 12, dur: 130, ease: 'Quad.easeOut' }, { gerak: 'weker', dy: -4, sudut: -14, dur: 110 }, cam([48, 66, 2.3], [45, 66, 1.25], 160, 'Cubic.easeOut')),
          pada(10370, { gerak: 'raka', dur: 150, ease: 'Quad.easeIn' }, { gerak: 'selimut', dx: 5, dur: 260, ease: 'Quad.easeIn' }, { gerak: 'weker', dur: 130 }), goyang('raka', 10540, 9, 3.4, 100)),
        napas(2800),
        potong(3420, L('p3-2',
          pada(0, kw(''), { gerak: 'raka', dur: 150 }), pada(260, { gerak: 'raka', sudut: -3, dur: 200 }),
          pada(520, jadi('raka', 'sl_raka_tidur_intip'), { gerak: 'raka', sudut: 2, dy: -0.6, dur: 180 }), pada(860, { gerak: 'raka', sudut: -2, dur: 200 }),
          pada(880, { hide: 'selimut', dur: 120 }), pada(1060, kw('ADA *SUARA*'), jadi('raka', 'sl_raka_panik'), { gerak: 'raka', dy: -3, dur: 110 }, { music: true }),
          pada(1330, { lempar: 'raka', to: v(107, 57), toY: v(96, 96), tinggi: 14, putar: 0, dur: 330 }, cam([112, 82, 2.35], [67, 79, 1.42], 480, 'Cubic.easeInOut')),
          pada(1690, { sfx: 'tick', vol: 0.25 }, { shake: 90 }, { gerak: 'raka', sy: 0.88, sx: 1.08, dur: 80 }), pada(1780, { gerak: 'raka', dur: 120 }, kw('')),
          [2110, 2330, 2560, 2760, 2960].flatMap((t, i) => pada(t - 70, { gerak: 'raka', dx: 5, sudut: 19, dur: 65 }).concat(pada(t, { gerak: 'weker', sy: 0.72, sx: 1.14, dur: 50 }, { sfx: 'tick', vol: 0.22 }), pada(t + 60, { gerak: 'weker', dur: 70 }, { gerak: 'raka', dx: 1, sudut: i % 2 ? -4 : 3, dur: 75 }))),
          pada(2100, jadi('raka', 'sl_raka_teriak')),
          pada(2560, kw('TOMBOL *MATI?*'), { lempar: 'p5', to: v(143, 88), toY: v(95, 98), tinggi: 30, putar: 900, dur: 700 }),
          pada(3050, jadi('raka', 'sl_raka_haru'), { gerak: 'raka', sy: 0.95, dur: 200 }))),
      ], {
        transition: 'hard', clock: 'HARI 2', endPause: 0, ...gelap(0.32), camera: awalKam([[62, 64, 1.85], [57, 64, 0.98]]),
        props: [...GORDEN, SELIMUT(47), { id: 'weker', sprite: 'sl_jam_weker', x: v(84, 80.5), y: 69.8, scale: 1.2, depth: 13 },
          ...['pecah_pegas', 'pecah_lonceng', 'pecah_gigi', 'pecah_lonceng'].map((k, i) => ({ id: `p${i + 1}`, sprite: `sl_${k}`, x: WX, y: WY, scale: 1.1, depth: 13.1, hidden: true })), { id: 'p5', sprite: 'sl_pecah_tombol', x: WX, y: WY - 4, scale: 1.2, depth: 13.2, hidden: true },
          ...[0, 1, 2, 3, 4].map(i => ({ id: `w${i}`, sprite: 'sl_jam_weker', x: v(80 + i * 15, 38 + i * 10.2), y: v([62, 56, 53, 56, 62][i], [40, 33, 30, 33, 40][i]), scale: v(0.95, 0.8), depth: 14, hidden: true }))],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 47, y: 76.8, depth: 12, tenang: true }], awal: [warnaGelap(0.32), ...gorden(true), jadi('raka', 'sl_raka_tidur_senyum')],
      }),
      // pemilik suara itu masuk lewat pintu. Cuti: ditolak
      tempat('kamar_subuh', [
        lanjut(
          pada(3440, kw(''), cam([140, 73, 2], [163, 72, 1.3], 1300)),
          pada(3700, { sfx: 'tick', vol: 0.2 }), pada(3950, { sfx: 'tick', vol: 0.25 }), pada(4180, { sfx: 'tick', vol: 0.3 }),
          pada(3860, { move: 'jago', to: v(148, 162), dur: 1150 }),
          pada(5045, { tag: 'jago', text: 'JAGO', color: KORAL }, { sfx: 'pop' }, jadi('jago', 'sl_jago_kesal'), { gerak: 'jago', dy: -3, sy: 1.08, dur: 110 }, { mug: 'sl_jago_face_kokok', at: v([0.2, 0.42], [0.24, 0.22]), size: v(230, 190), life: 780, color: '#ffd23f' }),
          pada(5170, { gerak: 'jago', dur: 120, ease: 'Quad.easeIn' }), pada(5400, { gerak: 'jago', sudut: 5, dur: 160 }),
          pada(5900, { stamp: 'CUTI:\nDITOLAK', at: v([0.235, 0.29], [0.5, 0.3]), life: v(820, 1080) }, { untag: 'jago' }, { gerak: 'jago', sy: 0.86, sx: 1.08, dur: 70 }), pada(5990, { gerak: 'jago', dur: 130, ease: 'Back.easeOut' }),
          pada(6030, { move: 'andi', to: v(178, 176), dur: 850, kostum: true }), pada(6500, { gerak: 'jago', sudut: -4, dur: 200 }), pada(6800, { gerak: 'jago', sudut: 3, dur: 200 }),
          pada(7230, { sfx: 'kokok', vol: 0.9 }, { shake: 850 }, kw('*KUKURUYUUUK!*'), jadi('andi', 'sl_andi_panik'), { gerak: 'andi', dx: v(5, 2), dy: -5, sudut: 9, dur: 120 }, cam([144, 76, 2.2], [163.5, 74, 1.38], 160, 'Cubic.easeOut')), pada(7360, { gerak: 'andi', dx: v(5, 2), dur: 130, ease: 'Quad.easeIn' }), goyang('andi', 7520, 7, 4, 110),
          berkokok('jago', 7230, 1150)),
        napas(1150),
      ], {
        clock: 'HARI 2', endPause: 0, ...gelap(0.24), camera: awalKam([[132, 68, 1.6], [160, 68, 1.12]]),
        actors: [{ id: 'jago', sprite: 'sl_jago', x: 205, y: v(94, 97), depth: 13, scale: 2.1, face: 'left', tenang: true }, { id: 'andi', sprite: 'andi', x: 206, y: v(90, 98), depth: v(11, 14), scale: T, face: 'left', tenang: true }],
        awal: [warnaGelap(0.24), jadi('andi', 'sl_andi_lelah')],
      }),
      // gorden ditutup, percuma
      tempat('kamar_subuh', [
        potong(2480, L('p3-3',
          pada(0, { move: 'jago', to: v(88, 55), dur: 900 }, { gerak: 'raka', sudut: -5, dy: -1.5, dur: 160 }), pada(200, { gerak: 'raka', sudut: 5, dur: 180 }),
          pada(440, ...gorden(false, 230, 'Quad.easeOut'), { sfx: 'scratch', vol: 0.5 }, { gerak: 'raka', dy: -3, sy: 1.08, dur: 120 }, { tint: 0.56, color: MALAM, dur: 380 }), pada(580, { gerak: 'raka', dur: 130, ease: 'Quad.easeIn' }),
          pada(760, jadi('raka', 'sl_raka_senang'), { gerak: 'raka', sudut: -3, dur: 160 }),
          pada(1060, kw('*PERCUMA*'), jadi('raka', 'sl_raka_panik'), { gerak: 'raka', dy: -3, dur: 100 }), berkokok('jago', 1060, 1400), pada(1170, { gerak: 'raka', dur: 110, ease: 'Quad.easeIn' }),
          pada(1420, { gerak: 'raka', sudut: 40, dur: 120 }), pada(1540, jadi('raka', 'sl_raka_tidur_panik'), { gerak: 'raka', dx: 8, dy: 2, dur: 0, sy: 0.85 }), pada(1560, { gerak: 'raka', dx: 8, dy: 2, dur: 160 }),
          pada(1680, { alpha: 'selimut', to: 1, dur: 60 }, { gerak: 'selimut', dx: -11, dy: 0.4, sy: 1.25, dur: 260, ease: 'Cubic.easeOut' }), goyang('selimut', 2000, 4, 3, 110))),
      ], {
        clock: 'HARI 2', endPause: 0, ...gelap(0.3), camera: awalKam([[56, 66, 1.8], [40, 61, 1.1]]),
        props: [...GORDEN, SELIMUT(37, { alpha: 0 })],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 29, y: 75, depth: 12, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: v(118, 82), y: v(93, 92.5), depth: 13, scale: 1.7, face: 'left', tenang: true }],
        awal: [warnaGelap(0.3), ...gorden(true), jadi('raka', 'sl_raka_panik'), { gerak: 'selimut', dx: 14, dur: 0 }],
      }),
      // kartu penelitian, lalu jam kecil berdenyut di dada Jago
      tempat('kamar_subuh', [
        lanjut(
          pada(2500, cam([108, 72.5, 1.78], [108, 70, 1.36], 2800)),
          pada(2560, { counter: 'PENELITIAN DI JEPANG', value: 'JAM DI DALAM\nTUBUH AYAM', ukNilai: v(40, 36), src: 'SHIMMURA & YOSHIMURA, 2013', at: v([0.5, 0.2], [0.5, 0.25]), besar: v(0.95, 1) }),
          pada(2900, { gerak: 'jago', sudut: -5, dur: 220 }), pada(3300, { gerak: 'jago', sudut: 4, dur: 260 }), pada(3800, { gerak: 'jago', sy: 0.92, dur: 260 }), pada(4300, { gerak: 'jago', sy: 1.05, dur: 230 }),
          berkokok('jago', 4590, 840),
          pada(5470, { clear: true }),
          pada(5560, cam([110, 85, 2.4], [109.5, 82, 1.72], 330, 'Cubic.easeInOut')),
          pada(5700, { pop: 'jam' }), pada(5960, kw('JAM *DI TUBUHNYA*')),
          [5950, 6210, 6470, 6730, 6990].flatMap((t, i) => pada(t, { gerak: 'jam', sx: 1.2, sy: 1.2, sudut: i % 2 ? 7 : -7, dur: 80 }, { swap: 'jam', to: 'sl_jam_weker_bunyi', dur: 0 }, { sfx: 'tick', vol: 0.45 }, { gerak: 'jago', sy: 1.025, dur: 80 }).concat(pada(t + 120, { gerak: 'jam', dur: 110 }, { swap: 'jam', to: 'sl_jam_weker', dur: 0 }, { gerak: 'jago', dur: 110 })))),
      ], {
        clock: 'HARI 2', endPause: 200, ...gelap(0.6), camera: awalKam([[108, 73, 1.7], [108, 69.5, 1.2]]),
        props: [{ id: 'jam', sprite: 'sl_jam_weker', x: v(103.6, 103.2), y: v(93.6, 92.4), scale: v(0.95, 1.1), depth: 43, hidden: true }],
        actors: [{ id: 'jago', sprite: 'sl_jago', x: 108, y: v(100, 99), depth: 42, scale: v(2.1, 2.5), tenang: true }], awal: [warnaGelap(0.6)],
      }),
      // bantal, jam dua belas, makan, lalu ambruk tidur lagi tepat di "Capek"
      tempat('kamar_subuh', [
        L('p3-4',
          berkokok('jago', 0, 1300),
          goyang('selimut', 0, 5, 4, 130),
          pada(480, jadi('raka', 'sl_raka_tidur_panik'), { gerak: 'raka', dy: -1.5, sudut: -3, dur: 120 }),
          pada(700, { lempar: 'bantal', to: 25.5, toY: 74.2, tinggi: 16, putar: 360, dur: 255 }),
          pada(960, { sfx: 'pop' }, kw('PUNYA *BANTAL*'), { gerak: 'bantal', sy: 0.7, sx: 1.15, dur: 70 }, { gerak: 'raka', sy: 0.9, dur: 70 }), pada(1040, { gerak: 'bantal', dur: 150, ease: 'Back.easeOut' }, { gerak: 'raka', dur: 150 }, jadi('raka', 'sl_raka_tidur_senyum')),
          pada(1420, jadi('jago', 'sl_jago_kesal'), { gerak: 'jago', sudut: 5, dur: 140 }), pada(1700, kw(''), { gerak: 'jago', sudut: -4, dur: 160 }),
          pada(1900, jadi('jago', 'sl_jago'), { move: 'jago', to: v(170, 100), dur: v(1500, 1100) }), bernapas(1300, 2700, 600), pada(2200, { gerak: 'bantal', sudut: 5, dur: 200 }), pada(2500, { gerak: 'bantal', dur: 200 }),
          pada(2790, { clock: 'HARI 2 · 12.00' }, { sfx: 'tick' }, { latar: 'sl_latar_kamar_siang' }, { tint: 0, color: MALAM, dur: 260 }, ...gorden(true, 220, 'Quad.easeOut'), kw('JAM *12*'), { lempar: 'bantal', to: 60, toY: 76.6, tinggi: 14, putar: 380, dur: 380 }, jadi('raka', 'sl_raka_tidur_geliat'), { gerak: 'raka', sy: 1.1, dy: -1, dur: 160 }, cam([51, 63, 1.95], [38, 62, 1.12], 600)),
          pada(3050, { gerak: 'raka', sudut: -3, dur: 160 }, { hide: 'selimut', dur: 150 }), pada(3230, jadi('raka', 'sl_raka_rebahan'), { gerak: 'raka', dur: 140 }),
          pada(3600, kw(''), jadi('raka', 'sl_raka_duduk_senang'), { gerak: 'raka', sy: 1.06, dur: 90 }, { pop: 'piring' }), pada(3700, { gerak: 'raka', dur: 80 }),
          [3820, 3980, 4140].flatMap((t, i) => pada(t, { gerak: 'raka', sy: 0.94, sudut: i % 2 ? 3 : -3, dur: 60 }).concat(pada(t + 70, { gerak: 'raka', dur: 70 }, ...(i === 0 ? [jadi('piring', 'sl_piring_separuh')] : i === 2 ? [jadi('piring', 'sl_piring_kosong')] : [])))),
          pada(4310, { lempar: 'piring', to: v(88, 82), toY: v(71.3, 70), tinggi: 14, putar: 360, dur: 330 }, jadi('raka', 'sl_raka_duduk_senang')),
          pada(4560, jadi('raka', 'sl_raka_duduk_lelah'), { gerak: 'raka', sudut: 6, dur: 200 }), pada(4660, { stiker: 'santai', at: v([0.74, 0.3], [0.78, 0.27]), size: 0.85, life: 760 }, { sfx: 'pop' }),
          pada(4800, kw('TIDUR *SIANG*'), { gerak: 'raka', sudut: -7, dur: 260 }), pada(5100, { gerak: 'raka', sudut: 5, sy: 0.96, dur: 240 }), pada(5330, kw('')),
          pada(5440, { gerak: 'raka', sudut: -58, dur: 105, ease: 'Quad.easeIn' }),
          pada(5548, jadi('raka', 'sl_raka_tidur'), { gerak: 'raka', dur: 0, sy: 0.72, sx: 1.08 }, { sfx: 'stamp', vol: 0.8 }, { shake: 170, ...v({ kuat: 0.004 }, {}) }, kw('*CAPEK*'), { lempar: 'bantal', to: 62, toY: 76.6, tinggi: 7, putar: 20, dur: 260 }, cam([50, 66, 2.1], [37, 66, 1.28], 150, 'Cubic.easeOut')),
          pada(5590, { gerak: 'raka', sy: 1.09, dur: 110 }), pada(5710, { gerak: 'raka', dur: 130 }),
          pada(6060, kw('HABIS *BANGUN*'), { alpha: 'selimut', to: 1, dur: 80 }, { gerak: 'selimut', dx: 12, dur: 0 }), pada(6080, { gerak: 'selimut', dur: 380, ease: 'Cubic.easeOut' }),
          bernapas(6480, 8400, 640),
          pada(6420, { stiker: 'pulas', at: v([0.68, 0.36], [0.76, 0.33]), size: 1, life: 2200 }, { sfx: 'pop' }),
          pada(7050, kw(''), ...v([], [{ clock: 'HARI 2' }]), { skorMini: [0, 2], naik: 1, bunyi: 'tick' }, cam([52, 62, 1.85], [38, 62, 1.1], 1500)),
          pada(7760, jadi('raka', 'sl_raka_tidur_senyum'))),
        napas(1500),
      ], {
        clock: 'HARI 2 · 05.00', endPause: 0, ...gelap(0.52), camera: awalKam([[56, 65, 1.75], [40, 63, 1.08]]),
        props: [...GORDEN, SELIMUT(37), { id: 'bantal', sprite: 'sl_bantal', x: 60, y: 76.6, scale: 1.7, depth: 14 }, { id: 'piring', sprite: 'sl_piring_penuh', x: 38, y: 75.5, scale: 1.15, depth: 13, hidden: true }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 37, y: 76.8, depth: 12, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: v(88, 55), y: v(93, 92.5), depth: 15, scale: 1.7, face: 'left', tenang: true }],
        awal: [warnaGelap(0.52), jadi('raka', 'sl_raka_tidur_panik'), jadi('jago', 'sl_jago_kokok')],
      }),
      // SHORT, penutup: giliran jendela penonton. Gorden menutup lagi = bingkai pembuka (bisa berulang)
      tempat('kamar_siang', [
        L('p3-o',
          pada(0, { pop: 'weker' }, { show: 'jarumJ', dur: 200 }, { show: 'jarumM', dur: 200 }), pada(280, kw('BESOK *LIBUR?*')),
          [0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => pada(300 + i * 400, { gerak: 'weker', sudut: i % 2 ? 3 : -3, dur: 190 }, ...(i % 2 ? [{ sfx: 'tick', vol: 0.35 }] : []))),
          pada(1350, kw('')), pada(1930, kw('BANGUN *JAM BERAPA?*'), cam([29, 40, 2.4], [29.8, 38, 1.55], 900)),
          pada(3000, kw('')), pada(3270, kw('*TULIS JUJUR*'), { sfx: 'stamp', vol: 0.7 }, { shake: 120 }, { gerak: 'weker', sx: 1.08, sy: 1.08, dur: 90 }), pada(3400, { gerak: 'weker', dur: 120 }),
          pada(3900, { hide: 'jarumJ', dur: 90 }, { hide: 'jarumM', dur: 90 }, { gerak: 'weker', sx: 0.02, sy: 0.02, dy: -12, dur: 230, ease: 'Back.easeIn' }, kw('')), pada(4140, { hide: 'weker', dur: 10 }),
          pada(4320, ...gorden(true, 100, 'Quad.easeOut'), { alpha: 'muka', to: 1, dur: 1 }, { gerak: 'muka', sx: 1, sy: 1, dur: 150, ease: 'Back.easeOut' }, { sfx: 'pop' }, { shake: 120 }),
          pada(4640, { gerak: 'muka', sudut: -6, dx: -2, dur: 260 }), pada(5030, kw('JENDELA *MANA?*'), { gerak: 'muka', sudut: 6, dx: 2, dur: 300 }), pada(5480, { gerak: 'muka', sudut: -4, dx: -1.5, dur: 280 }),
          pada(5880, { gerak: 'muka', sx: 1.22, sy: 1.22, dy: 3, dur: 420, ease: 'Back.easeOut' }, cam([29, 36, 2.8], [30.2, 38, 1.5], 500)), pada(6400, { gerak: 'muka', sx: 1.22, sy: 1.15, dy: 3, sudut: 3, dur: 200 }), pada(6640, { gerak: 'muka', sx: 1.22, sy: 1.22, dy: 3, sudut: -3, dur: 200 }),
          pada(6950, kw(''), { gerak: 'muka', sx: 0.75, sy: 0.75, dur: 160 }), pada(7060, ...gorden(false, 170, 'Quad.easeIn'), { sfx: 'scratch', vol: 0.4 }), pada(7110, { hide: 'muka', dur: 60 }), pada(7200, { alpha: 'bayang', to: 1, dur: 160 }), pada(7240, { gerak: 'bayang', dx: 2.4, dy: -1.6, sudut: 6, dur: 250 })),
        napas(550),
      ], {
        only: 'short', transition: 'swipe', clock: 'LIBUR 1 TAHUN', endPause: 0, ...gelap(0.18), camera: awalKam([[29, 40, 2.1], [29, 42, 1.5]]),
        props: [...GORDEN, { id: 'bayang', sprite: 'sl_bayang', x: 28.8, y: 47, scale: 0.6, depth: 5.5, alpha: 0 }, { id: 'muka', sprite: 'sl_jago_face_kesal', x: 28.8, y: 47, scale: 0.6, depth: 42, alpha: 0 },
          { id: 'weker', sprite: 'sl_jam_weker_polos', x: 28.8, y: 57, scale: 2.4, depth: 43, hidden: true }, { id: 'jarumJ', sprite: 'sl_jarum_pendek', x: 28.8, y: 41.6, scale: 2.4, center: true, depth: 44, hidden: true, spin: 6000 }, { id: 'jarumM', sprite: 'sl_jarum_panjang', x: 28.8, y: 41.6, scale: 2.4, center: true, depth: 44.1, hidden: true, spin: 900 }],
        awal: [warnaGelap(0.18), { gerak: 'muka', sx: 0.75, sy: 0.75, dur: 0 }],
      }),
    ] },
    // ======================= BAB 4 · MUMPUNG LIBUR (long + short) =======================
    { id: 'bab-4', title: 'Mumpung libur', scenes: [
      // SHORT, pembuka: bayangan ibu dengan sendok tumbuh di dinding di belakang Raka yang sedang santai
      tempat('kamar_siang', [
        potong(2530, L('p4-s',
          pada(0, { gerak: 'byg', sx: 1.5, sy: 1.5, dx: -8, dur: 1650, ease: 'Sine.easeInOut' }, cam([40, 60, 1.75], [38, 56, 1.12], 2400)),
          pada(60, kw('KALIMAT *BERBAHAYA*')), pada(0, { gerak: 'raka', sudut: -1.6, dur: 200 }), pada(220, { gerak: 'raka', sudut: 1.4, dur: 260 }), pada(520, { gerak: 'raka', sudut: -1.4, dur: 260 }), pada(820, { gerak: 'raka', sudut: 1.2, dur: 260 }),
          pada(350, { tag: 'raka', text: 'RAKA, 16', color: TEAL }, { sfx: 'pop' }),
          pada(1180, jadi('raka', 'sl_raka_rebahan_bosan'), { gerak: 'raka', sudut: 0, sy: 1.05, dur: 120 }, { untag: 'raka' }),
          pada(1670, kw('CUMA *DUA KATA*'), { sfx: 'tick', vol: 0.45 }, jadi('raka', 'sl_raka_rebahan_panik'), { gerak: 'raka', dy: -5, sy: 1.08, dur: 100 }), pada(1780, { gerak: 'raka', dur: 130, ease: 'Quad.easeIn' }), goyang('raka', 1920, 6, 2.4, 95),
          pada(1700, { gerak: 'byg', sx: 1.62, sy: 1.62, dx: -9, sudut: -7, dur: 160 }), pada(1900, { gerak: 'byg', sx: 1.62, sy: 1.62, dx: -9, sudut: 6, dur: 180 }), pada(2120, { gerak: 'byg', sx: 1.66, sy: 1.66, dx: -9, sudut: -5, dur: 200 }))),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[44, 58, 1.6], [38, 55, 1.02]]),
        props: [{ id: 'byg', sprite: 'sl_lastri_sendok', x: v(66, 54), y: 80, scale: 2.4, alpha: 0.42, depth: 6, flip: true }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 38.4, y: 76.8, depth: 12, tenang: true }], awal: [jadi('raka', 'sl_raka_rebahan'), { siluet: 'byg' }],
      }),
      { ...tempat('kamar_siang', [
        potong(4280, lanjut(
          pada(2540, { gerak: 'muka', dy: -2, sy: 1.05, dur: 110 }, cam([40, 58, 2.1], [38, 56, 1.24], 1700)), pada(2660, { gerak: 'muka', dur: 130 }),
          pada(2900, { gerak: 'muka', sudut: -4, dx: -1.5, dur: 220 }, { gerak: 'byg', sudut: -6, dur: 260 }), pada(3300, { gerak: 'muka', sudut: 3, dx: 1, dur: 240 }, { gerak: 'byg', sudut: 6, sx: 1.08, sy: 1.08, dur: 280 }),
          pada(3610, { ...kw('SAMBIL *TERSENYUM*'), ...v({}, { y: 0.52 }) }), goyang('muka', 3700, 5, 3, 100), pada(3750, { gerak: 'byg', sudut: -4, sx: 1.15, sy: 1.15, dur: 300 }))),
      ], {
        clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[40, 58, 1.9], [38, 55, 1.12]]),
        props: [{ id: 'byg', sprite: 'sl_lastri_sendok', x: v(58, 50), y: 90, scale: 3.6, alpha: 0.42, depth: 6, flip: true }, { id: 'muka', sprite: 'sl_raka_face_panik', x: v(40, 36), y: v(94, 112), scale: v(0.75, 0.9), depth: 14 }], awal: [{ siluet: 'byg' }],
      }), only: 'short' },
      { ...tempat('kamar_siang', [
        lanjut(
          pada(4290, { gerak: 'muka', dur: 260, ease: 'Back.easeOut' }, { sfx: 'pop' }, cam([172, 58, 2], [170, 56, 1.18], 1200)),
          pada(4710, { swap: 'muka', to: 'sl_lastri_face_senang', dur: 0 }, { gerak: 'muka', sudut: -3, dy: -1, dur: 160 }), pada(5000, { gerak: 'muka', sudut: 3, dur: 220 }), pada(5330, { gerak: 'muka', sudut: 0, sy: 0.97, dur: 200 }),
          pada(5670, U('muka', 'Mumpung libur…', { lebar: 16, ukuran: 24 }), { sfx: 'notif' }, { gerak: 'muka', sx: 1.12, sy: 1.12, dy: 3, sudut: -3, dur: 170, ease: 'Back.easeOut' }, cam([172, 58, 2.15], [170, 56, 1.24], 300)),
          pada(6260, { gerak: 'muka', sx: 1.2, sy: 1.2, dy: 5, sudut: 4, dur: 200, ease: 'Back.easeOut' }), pada(6650, { gerak: 'muka', sx: 1.2, sy: 1.2, dy: 5, sudut: -2, dur: 260 }), pada(7050, { gerak: 'muka', sx: 1.2, sy: 1.17, dy: 5, sudut: 3, dur: 260 })),
        napas(250),
      ], {
        clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[172, 60, 1.8], [170, 58, 1.08]]),
        props: [{ id: 'muka', sprite: 'sl_lastri_face_biasa', x: v(172, 170), y: v(94, 112), scale: v(0.75, 0.88), depth: 14 }], awal: [{ gerak: 'muka', dy: 40, dur: 0 }],
      }), only: 'short' },
      // LONG, jembatan: peta siang, Bu Lastri berhenti di depan rumahnya sendiri dan mendengar suara santai
      { ...peta([
        potong(3310, L('p4-j',
          pada(0, { clock: 'HARI', from: 2, to: 8, dur: 300 }, { move: 'lastri', to: v(33, 31), dur: 1000 }, cam([25, 88, 3.6], [25, 84, 1.95], 1500)),
          pada(760, { clock: 'MINGGU 2' }), pada(60, kw('MINGGU *KEDUA*')),
          pada(1000, kw(''), { tag: 'lastri', text: 'BU LASTRI', color: TEAL }, { sfx: 'pop' }),
          pada(1300, { face: 'lastri', dir: 'left' }, { gerak: 'lastri', dy: -2, sy: 1.05, dur: 110 }), pada(1420, { gerak: 'lastri', dur: 120 }),
          pada(1820, { stiker: 'santai', at: v([0.36, 0.36], [0.36, 0.3]), size: 0.9, life: 1300 }, { sfx: 'pop' }),
          pada(2280, kw('DI RUMAH *TERUS*'), jadi('lastri', 'sl_lastri_bosan'), { gerak: 'lastri', sudut: -5, dur: 200 }), pada(2700, { gerak: 'lastri', sudut: 4, dur: 240 }))),
      ], {
        transition: 'hard', clock: 'HARI 2', endPause: 0, camera: awalKam([[40, 78, 2.2], [32, 78, 1.5]]),
        actors: [{ id: 'lastri', sprite: 'sl_lastri', x: v(78, 62), y: 99, depth: 12, scale: 1.2, tenang: true }],
      }), only: 'long' },
      { ...tempat('kamar_siang', [
        lanjut(
          pada(3320, cam([42, 64, 2.1], [38, 60, 1.16], 1500)), pada(3500, { gerak: 'raka', sudut: -1.5, dur: 240 }),
          pada(3810, kw('DUA *TANGAN*'), { pop: 'panah1' }, { pop: 'panah2' }),
          [4120, 4420, 4720].flatMap(t => pada(t, { gerak: 'panah1', dy: 2.4, dur: 130 }, { gerak: 'panah2', dy: 2.4, dur: 130 }).concat(pada(t + 150, { gerak: 'panah1', dur: 130 }, { gerak: 'panah2', dur: 130 }))),
          pada(4670, { ...kw('*MENGANGGUR*') }, { gerak: 'raka', sudut: 1.6, dur: 260 }),
          pada(5180, kw(''), { hide: 'panah1', dur: 90 }, { hide: 'panah2', dur: 90 }, cam([150, 72, 2.3], [168, 60, 1.14], 420, 'Cubic.easeInOut')),
          pada(5400, { move: 'lastri', to: 170, dur: 230, kostum: true }),
          pada(5670, U('lastri', 'Mumpung libur…', { lebar: 16, ukuran: 24 }), { sfx: 'notif' }, { gerak: 'lastri', dy: -3, sy: 1.07, dur: 110 }), pada(5790, { gerak: 'lastri', dur: 130, ease: 'Back.easeOut' }),
          pada(5950, { gerak: 'lastri', sudut: -6, dur: 170 }), pada(6260, { gerak: 'lastri', sudut: 6, dur: 200 }), pada(6600, { gerak: 'lastri', sudut: -4, dur: 200 }), pada(6900, { gerak: 'lastri', sudut: 0, dur: 200 })),
        napas(450),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[44, 62, 1.8], [38, 58, 1.06]]),
        props: [{ id: 'panah1', sprite: 'sl_panah', x: 24, y: 57, scale: 1.5, depth: 14, hidden: true }, { id: 'panah2', sprite: 'sl_panah', x: 40, y: 58, scale: 1.5, depth: 14, hidden: true }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 38.4, y: 76.8, depth: 12, tenang: true }, { id: 'lastri', sprite: 'sl_lastri', x: 186, y: v(92, 94), depth: 12, scale: v(1.8, 2.1), face: 'left', tenang: true }], awal: [jadi('raka', 'sl_raka_rebahan_bosan'), jadi('lastri', 'sl_lastri_sendok')],
      }), only: 'long' },
      // daftar tugas menggelinding sampai mentok, Raka harus melompatinya
      tempat('ruang', [
        potong(4870, L('p4-1',
          pada(0, { music: true }, { gerak: 'lastri', dy: -2.5, sy: 1.05, dur: 110 }, cam([94, 78, 2.15], [84, 70, 1.12], 2400)), pada(120, { gerak: 'lastri', dur: 130 }), pada(60, kw('DAFTAR *TUGAS*'), { sfx: 'pop' }),
          pada(600, { gerak: 'lastri', sudut: 2.5, dur: 220 }), pada(1000, { gerak: 'lastri', sudut: -2, dur: 260 }),
          pada(1140, kw(''), { tag: 'lastri', text: 'BU LASTRI', color: KORAL }, { sfx: 'pop' }), pada(1700, { gerak: 'lastri', sudut: 1.5, dur: 260 }), pada(2100, { gerak: 'lastri', sudut: -1.5, dur: 260 }), pada(2600, { untag: 'lastri' }, { gerak: 'lastri', sudut: 0, dur: 200 }),
          pada(2420, { gerak: 'raka', sudut: 5, dur: 200 }),
          pada(3070, { show: 'gul', dur: 1 }, { alpha: 'kertas', to: 1, dur: 1 }, { sfx: 'scratch', vol: 0.5 }, { gerak: 'gul', dx: 76, sudut: 1080, dur: 1150, ease: 'Linear' }, { gerak: 'kertas', dx: 38, sx: 1, dur: 1150, ease: 'Linear' }, cam([134, 75, 1.75], [150, 72, 1.12], 1180, 'Sine.easeInOut'), kw('*MENGGELINDING*')),
          pada(3330, jadi('raka', 'sl_raka_panik'), { gerak: 'raka', dy: -13, sudut: -8, dur: 210, ease: 'Quad.easeOut' }), pada(3560, { gerak: 'raka', dur: 190, ease: 'Quad.easeIn' }), pada(3760, { gerak: 'raka', sy: 0.88, sx: 1.08, dur: 70 }), pada(3840, { gerak: 'raka', sudut: 6, dur: 140 }),
          pada(4220, { sfx: 'stamp', vol: 0.7 }, { shake: 150, ...v({ kuat: 0.004 }, {}) }, { gerak: 'gul', dx: 73, dy: -4, sudut: 1000, dur: 120 }), pada(4350, { gerak: 'gul', dx: 74, sudut: 1040, dur: 130, ease: 'Quad.easeIn' }),
          pada(4120, kw('SAMPAI *KE LANTAI*')), pada(4500, { gerak: 'raka', sudut: -5, dur: 200 }))),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[88, 76, 1.9], [82, 68, 1.04]]),
        props: [{ id: 'kertas', sprite: 'sl_kertas', x: 100, y: 93.5, scale: 1.44, depth: 11, alpha: 0 }, { id: 'gul', sprite: 'sl_gulungan', x: 100, y: 89, center: true, scale: 1.5, depth: 13, hidden: true }],
        actors: [{ id: 'lastri', sprite: 'sl_lastri', x: 88, y: 94, depth: 12, tenang: true, scale: 1.7 }, { id: 'raka', sprite: 'sl_raka', x: 148, y: 91.5, depth: 12, face: 'left', tenang: true, scale: 1.7 }],
        awal: [jadi('lastri', 'sl_lastri_daftar'), jadi('raka', 'sl_raka'), { gerak: 'kertas', sx: 0.02, dur: 0 }],
      }),
      // tiga baris CUCI PIRING menyala satu per satu
      tempat('ruang', [
        lanjut(
          pada(4880, { gerak: 'dft', sudut: -1.5, dur: 160 }), pada(5060, { gerak: 'dft', dur: 200 }), pada(5290, { ...kw('CUCI *PIRING*'), ...v({}, { y: 0.895 }) }, { show: 'b1', dur: 60 }, { sfx: 'tick', vol: 0.45 }, { gerak: 'b1', sx: 1.05, sy: 1.25, dur: 80 }), pada(5390, { gerak: 'b1', dur: 120 }),
          pada(5500, cam([100, 78, 2.3], [100, 63, 1.31], 1300)),
          pada(6380, { show: 'b2', dur: 60 }, { sfx: 'tick', vol: 0.45 }, { gerak: 'b2', sx: 1.05, sy: 1.25, dur: 80 }), pada(6480, { gerak: 'b2', dur: 120 }),
          pada(6960, { ...kw('*3x* CUCI PIRING'), ...v({}, { y: 0.895 }) }, { show: 'b3', dur: 60 }, { sfx: 'tick', vol: 0.45 }, { shake: 120 }, { gerak: 'b3', sx: 1.05, sy: 1.25, dur: 80 }), pada(7060, { gerak: 'b3', dur: 120 }),
          pada(7060, jadi('raka', 'sl_raka_lelah'), { gerak: 'raka', sy: 0.94, dur: 160 })),
        napas(300),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[100, 63.5, 1.58], [100, 61, 1.2]]),
        props: [...daftar('sl_daftar_tugas', 100, 93, 0.92), ...[1, 7, 11].map((r, i) => sorot(`b${i + 1}`, r, 100, 93, 0.92))],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: v(128, 121), y: v(82, 80), depth: 13.5, scale: 1.6, face: 'left', tenang: true }], awal: [jadi('raka', 'sl_raka_panik')],
      }),
      // nomor tujuh: jaga adik
      tempat('ruang', [
        potong(1770, L('p4-2',
          pada(0, { show: 'b1', dur: 60 }, { sfx: 'tick', vol: 0.45 }, cam([100, 77, 2.6], [100, 63, 1.32], 1600)), pada(40, { gerak: 'b1', sx: 1.05, sy: 1.25, dur: 90 }), pada(140, { gerak: 'b1', dur: 120 }), pada(60, { ...kw('NOMOR *TUJUH*'), ...v({}, { y: 0.895 }) }),
          pada(790, { ...kw('PALING *BERAT*'), ...v({}, { y: 0.895 }) }, { gerak: 'dft', sudut: 1.4, dur: 160 }), pada(980, { gerak: 'dft', sudut: -1.2, dur: 160 }), pada(1180, { gerak: 'dft', dur: 160 }), pada(1250, { gerak: 'b1', sx: 1.05, sy: 1.3, dur: 100 }), pada(1370, { gerak: 'b1', dur: 120 }))),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[100, 73, 2.2], [100, 61, 1.22]]),
        props: [...daftar('sl_daftar_tugas', 100, 93, 0.92), sorot('b1', 6, 100, 93, 0.92)], ...v({ actors: [{ id: 'raka', sprite: 'sl_raka', x: 131, y: 84, depth: 13.5, scale: 1.6, face: 'left', tenang: true }], awal: [jadi('raka', 'sl_raka_bosan')] }, {}),
      }),
      // Dodo berputar mengelilingi Raka (depan-belakang) sampai yang tumbang malah penjaganya
      tempat('ruang', [
        lanjut(
          pada(1780, { move: 'dF', to: v(118, 116), dur: 420 }, cam([101, 77.5, 2.1], [100, 64, 1.02], 1500)),
          pada(2200, jadi('dF', 'sl_dodo_senang'), { tag: 'dF', text: 'DODO, 8', color: TEAL }, { sfx: 'pop' }, { gerak: 'dF', dy: -4, dur: 120 }), pada(2330, { gerak: 'dF', dur: 120 }), pada(2470, { gerak: 'dF', dy: -4, dur: 120 }), pada(2600, { gerak: 'dF', dur: 120 }),
          pada(2990, { untag: 'dF' }, { sfx: 'tick', vol: 0.4 }), pada(2740, jadi('dF', 'sl_dodo_lari')), jalurDodo(2760, 7400), pada(7740, { move: 'dB', to: v(30, 54), dur: v(700, 580) }), pada(8500, { move: 'dB', to: v(172, 146), dur: 1 }), pada(8560, { move: 'dB', to: v(30, 54), dur: v(750, 600) }),
          pada(2300, { gerak: 'raka', sudut: 4, dur: 200 }), pada(2950, jadi('raka', 'sl_raka_panik'), { face: 'raka', dir: 'left' }, { gerak: 'raka', dy: -2, dur: 100 }), pada(3070, { gerak: 'raka', dur: 110 }), pada(3400, { face: 'raka', dir: 'right' }), pada(3850, { face: 'raka', dir: 'left' }), pada(4250, { face: 'raka', dir: 'right' }),
          pada(3560, kw('UMUR *8 TAHUN*')), pada(4630, kw('')),
          pada(4640, { gerak: 'jM', sudut: 1080, dur: 3200, ease: 'Linear' }, { gerak: 'jJ', sudut: -90, dur: 3200, ease: 'Linear' }), [4640, 5040, 5440, 5840, 6240, 6640, 7040].flatMap(t => pada(t, { sfx: 'tick', vol: 0.3 })),
          pada(4790, jadi('raka', 'sl_raka_bosan'), { gerak: 'raka', sudut: 5, sy: 0.98, dur: 260 }), pada(5410, kw('TENAGA *TIDAK HABIS*'), { face: 'raka', dir: 'left' }, { gerak: 'raka', sudut: -6, sy: 0.96, dur: 300 }),
          pada(5950, jadi('raka', 'sl_raka_lelah'), { gerak: 'raka', sudut: 7, sy: 0.94, dur: 320 }), pada(6400, { gerak: 'raka', sudut: -9, sy: 0.92, dur: 330 }), pada(6700, kw('')), pada(6800, { gerak: 'raka', sudut: 11, sy: 0.9, dur: 330 }), pada(7160, { gerak: 'raka', sudut: 26, dur: 220, ease: 'Quad.easeIn' }),
          pada(7390, jadi('raka', 'sl_raka_tidur'), { gerak: 'raka', sy: 0.7, sx: 1.15, dur: 0 }, { sfx: 'stamp' }, { shake: 200 }, { gerak: 'debu1', dx: -10, dy: -2, sx: 1.6, sy: 1.6, dur: 420 }, { gerak: 'debu2', dx: 10, dy: -2, sx: 1.6, sy: 1.6, dur: 420 }, { alpha: 'debu1', to: 0.8, dur: 60 }, { alpha: 'debu2', to: 0.8, dur: 60 }), pada(7400, { gerak: 'raka', dur: 220, ease: 'Back.easeOut' }), pada(7620, { hide: 'debu1', dur: 220 }, { hide: 'debu2', dur: 220 }),
          pada(7440, cam([101, 79, 2.35], [100, 65, 1.1], 300, 'Cubic.easeOut')),
          pada(7910, kw('BARU *JAM 9 PAGI*'), { stiker: 'capek', at: v([0.87, 0.25], [0.76, 0.42]), size: 0.95, life: 1700 }, { sfx: 'pop' }), pada(8100, { gerak: 'raka', sudut: -5, sy: 0.96, dur: 300 }), pada(8500, { gerak: 'raka', sudut: 4, dur: 300 }), pada(8900, { gerak: 'raka', sudut: -4, sy: 0.96, dur: 300 })),
        napas(750),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[101, 75, 1.85], [100, 62, 1]]),
        props: [...jamDinding(210), ...['debu1', 'debu2'].map((id, i) => ({ id, sprite: 'puff', x: 100 + (i ? 8 : -8), y: 95, scale: 1.4, depth: 12.5, alpha: 0 }))],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 100, y: 94, depth: 12, scale: 1.75, tenang: true }, { id: 'dF', sprite: 'sl_dodo_lari', x: v(38, 58), y: 100, depth: 14, scale: 1.65, tenang: true }, { id: 'dB', sprite: 'sl_dodo_lari', x: v(166, 142), y: 85, depth: 10, scale: 1.45, face: 'left', tenang: true }],
      }),
      // nomor sembilan: tugas untuk tamu yang sedang liburan
      tempat('ruang', [
        potong(1290, L('p4-3',
          pada(0, { show: 'b1', dur: 60 }, { sfx: 'tick', vol: 0.45 }, cam([100, 82, 2.6], [100, 63, 1.32], 1300)), pada(40, { gerak: 'b1', sx: 1.05, sy: 1.25, dur: 90 }), pada(140, { gerak: 'b1', dur: 120 }), pada(60, { ...kw('NOMOR *SEMBILAN*'), ...v({}, { y: 0.895 }) }),
          pada(500, { gerak: 'dft', sudut: 1.2, dur: 160 }), pada(700, { gerak: 'dft', dur: 160 }), pada(900, { gerak: 'b1', sx: 1.05, sy: 1.3, dur: 100 }), pada(1020, { gerak: 'b1', dur: 120 }))),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[100, 78, 2.2], [100, 61, 1.22]]),
        props: [...daftar('sl_daftar_tugas', 100, 93, 0.92), sorot('b1', 8, 100, 93, 0.92)], ...v({ actors: [{ id: 'andi', sprite: 'andi', x: 131, y: 88, depth: 13.5, scale: 1.6, face: 'left', tenang: true }] }, {}),
      }),
      tempat('ruang', [
        lanjut(
          pada(1300, { move: 'andi', to: v(110, 106), dur: 620 }, cam([107, 76, 2.05], [104, 66, 1.06], 1500)), pada(1420, { tag: 'andi', text: 'ANDI', color: '#6a3fa0' }, { sfx: 'pop' }),
          pada(1950, jadi('andi', 'sl_andi_senang'), { gerak: 'andi', dy: -5, sy: 1.06, dur: 130 }), pada(2090, { gerak: 'andi', dur: 130, ease: 'Quad.easeIn' }), pada(2300, { gerak: 'andi', dy: -4, sudut: 5, dur: 130 }), pada(2440, { gerak: 'andi', dur: 130, ease: 'Quad.easeIn' }),
          pada(2700, { gerak: 'andi', sudut: -5, dur: 220 }), pada(3120, kw('DATANG BUAT *LIBURAN*'), { untag: 'andi' }, { gerak: 'andi', sudut: 5, dur: 240 }), pada(3310, { stiker: 'santai', at: v([0.3, 0.3], [0.22, 0.33]), size: 0.9, life: 900 }, { sfx: 'pop', vol: 0.6 }), pada(3700, { gerak: 'andi', sudut: 0, dur: 200 }),
          pada(4190, kw(''), { gerak: 'andi', sudut: -4, dur: 200 }),
          pada(4710, U('andi', 'Gampang!', { ukuran: 26 }), { sfx: 'success', vol: 0.5 }, { gerak: 'andi', dy: -5, sy: 1.07, dur: 120 }), pada(4840, { gerak: 'andi', dur: 130, ease: 'Quad.easeIn' }),
          pada(5380, buang('andi')),
          pada(5540, kw('DICARI: *TUTUP TEKO*'), { sfx: 'scratch', vol: 0.3 }, jadi('andi', 'sl_andi_panik'), { gerak: 'andi', sx: 1.04, sy: 0.95, dur: 80 }, { gerak: 'jM', sudut: 2160, dur: 4200, ease: 'Linear' }, { gerak: 'jJ', sudut: 60, dur: 4200, ease: 'Linear' }),
          pada(5720, { move: 'andi', to: v(76, 84), dur: 320, kostum: true }), pada(6060, jadi('andi', 'sl_andi_panik'), { gerak: 'andi', sudut: -28, dy: 1, dur: 140 }), pada(6300, { gerak: 'andi', sudut: -20, dur: 100 }), pada(6420, { gerak: 'andi', sudut: -30, dur: 100 }), pada(6540, { gerak: 'andi', dur: 100 }),
          pada(6660, { move: 'andi', to: v(140, 124), toY: 97, dur: 480, kostum: true }), pada(7160, jadi('andi', 'sl_andi_lelah'), { gerak: 'andi', dx: 0, sudut: 30, dy: 2, dur: 150 }), pada(7400, { gerak: 'andi', sudut: 22, dur: 100 }), pada(7520, { gerak: 'andi', sudut: 30, dur: 100 }), pada(7680, { gerak: 'andi', sudut: 0, sy: 0.94, dur: 220 }),
          [6360, 6720, 7080, 7440, 7800].flatMap(t => pada(t, { sfx: 'tick', vol: 0.3 }))),
        { ...kw('DICARI: *TUTUP TEKO*'), dur: 0 }, napas(900),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[110, 74, 1.9], [106, 64, 1]]),
        props: jamDinding(-60),
        actors: [{ id: 'andi', sprite: 'andi', x: v(131, 144), y: 95, depth: 12, scale: 1.8, face: 'left', tenang: true }],
      }),
      // protes: PR saja ada akhirnya
      tempat('ruang', [
        potong(3690, L('p4-4',
          pada(0, { gerak: 'raka', dy: -4, sy: 1.08, dur: 110 }, { sfx: 'pop' }, cam([98, 74, 1.9], [98, 70, 1.12], 2600)), pada(130, { gerak: 'raka', dur: 120, ease: 'Quad.easeIn' }), pada(420, jadi('raka', 'sl_raka_teriak'), { gerak: 'raka', sudut: 6, dur: 150 }), pada(700, { gerak: 'raka', sudut: -5, dur: 180 }),
          pada(1140, U('raka', 'PR saja ada akhirnya!', { lebar: 12, ukuran: 24 }), { gerak: 'raka', dy: -3, sudut: 4, dur: 120 }), pada(1270, { gerak: 'raka', sudut: 4, dur: 120 }), pada(1700, { gerak: 'raka', sudut: -6, dur: 160 }), pada(2050, { gerak: 'raka', sudut: 6, dur: 180 }),
          pada(2570, { gerak: 'pr', dy: -5, sudut: -10, dur: 130 }, { sfx: 'tick', vol: 0.45 }), pada(2710, { gerak: 'pr', dur: 140, ease: 'Bounce.easeOut' }), pada(2800, { gerak: 'raka', sudut: 12, dx: 1, dur: 180 }), pada(3200, { gerak: 'raka', sudut: 4, dur: 200 }))),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[100, 70, 1.7], [98, 67, 1.04]]),
        props: [...daftar('sl_daftar_tugas', v(128, 108), 100, 0.98), { id: 'pr', sprite: 'sl_buku_pr', x: v(98, 100), y: v(101, 107), scale: 0.62, depth: 16 }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: v(80, 83), y: 104, depth: 14, scale: 1.75, tenang: true }], awal: [jadi('raka', 'sl_raka_panik')],
      }),
      // jawaban paling tenang sedunia: kertasnya dibalik
      tempat('ruang', [
        lanjut(
          pada(3700, cam([100, 63, 2.25], [100, 60, 1.24], 1900)), pada(3960, { gerak: 'muka', sudut: -2.5, dur: 260 }), pada(4410, { gerak: 'muka', sudut: 2.5, dur: 300 }), pada(4920, { gerak: 'muka', sudut: 0, dur: 240 }),
          pada(5190, { swap: 'muka', to: 'sl_lastri_face_senang', dur: 0 }, { gerak: 'muka', sy: 1.04, dy: -1, dur: 140 }), pada(5350, { gerak: 'muka', dur: 200 }),
          pada(5640, { gerak: 'muka', dx: v(-34, 0), dy: v(0, -50), sx: 0.8, sy: 0.8, dur: 260, ease: 'Cubic.easeInOut' }, { gerak: 'dft', dur: 260, ease: 'Back.easeOut' }, { sfx: 'pop' }, cam([100, 66, 1.75], [100, 64, 1.1], 300)),
          pada(6170, { sfx: 'scratch', vol: 0.45 }, { gerak: 'dft', sx: 0.03, dy: -3, dur: 170, ease: 'Quad.easeIn' }),
          pada(6345, { swap: 'dft', to: 'sl_daftar_2', dur: 0 }, { gerak: 'dft', dy: -3, sx: 0.03, dur: 0 }), pada(6355, { gerak: 'dft', dur: 190, ease: 'Back.easeOut' }, { gerak: 'muka', dx: v(-34, 0), dy: v(0, -50), sx: 0.8, sy: 0.8, sudut: -4, dur: 160 }),
          pada(6540, { stamp: 'HALAMAN 2\nDARI 5', vol: 0.5, at: v([0.625, 0.6], [0.42, 0.66]), life: 1500 }, { gerak: 'dft', sudut: 1.4, dur: 90 }, jadi('raka', 'sl_raka_haru'), { gerak: 'raka', dy: -1, dur: 150 }), pada(6780, { gerak: 'dft', dur: 120 }),
          pada(6950, { gerak: 'muka', dx: v(-34, 0), dy: v(0, -50), sx: 0.8, sy: 0.8, sudut: 4, dur: 240 }, { gerak: 'raka', sudut: -8, dy: 1, sy: 0.95, dur: 260 }),
          pada(7250, { stiker: 'menyerah', at: v([0.87, 0.34], [0.84, 0.58]), size: 0.95, life: 2400 }, { sfx: 'pop' }), pada(7450, { gerak: 'raka', sudut: 6, dy: 1, sy: 0.93, dur: 300 })),
        { skorMini: [1, 2], ...v({}, { y: 100 }), naik: 0, bunyi: 'tick' },
        { gerak: 'muka', dx: v(-34, 0), dy: v(0, -50), sx: 0.8, sy: 0.8, sudut: -3, dur: 260 }, napas(500), { gerak: 'raka', sudut: -6, dy: 1, sy: 0.93, dur: 300 }, { gerak: 'muka', dx: v(-34, 0), dy: v(0, -50), sx: 0.8, sy: 0.8, sudut: 3, dur: 260 }, napas(900),
      ], {
        clock: 'MINGGU 2', endPause: 0, camera: awalKam([[100, 62, 2.05], [100, 60, 1.14]]),
        props: [{ id: 'muka', sprite: 'sl_lastri_face_biasa', x: 100, y: v(94, 112), scale: v(0.75, 0.88), depth: 12 }, { id: 'dft', sprite: 'sl_daftar_tugas', x: v(112, 100), y: v(104, 122), scale: v(0.95, 1.02), depth: 16 }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: v(146, 119), y: v(100, 108), depth: 18, scale: 1.5, face: 'left', tenang: true }],
        awal: [{ gerak: 'dft', dy: 95, dur: 0 }, { gerak: 'raka', dy: 40, dur: 0 }],
      }),
      // SHORT, penutup: baris kosong untuk penonton; Andi masih mencari
      tempat('ruang', [
        potong(4360, L('p4-o',
          pada(0, { gerak: 'dft', sudut: 1.5, dur: 160 }, { sfx: 'pop' }, cam([100, 62, 2], [100, 62, 1.3], 3600)), pada(180, { gerak: 'dft', dur: 180 }), pada(450, { ...kw('MUMPUNG *LIBUR*'), ...v({}, { y: 0.895 }) }),
          [300, 1100, 1900, 2700, 3500].flatMap(t => pada(t, { show: 'b1', dur: 90 }, { sfx: 'tick', vol: 0.4 }).concat(pada(t + 420, { hide: 'b1', dur: 90 }))),
          pada(1390, { ...kw('PALING *ANEH*'), ...v({}, { y: 0.895 }) }, { gerak: 'dft', sudut: -1.5, dur: 160 }), pada(1580, { gerak: 'dft', dur: 180 }), pada(2350, { ...kw('TUGASMU *APA?*'), ...v({}, { y: 0.895 }) }, { sfx: 'stamp', vol: 0.6 }, { gerak: 'dft', sx: 1.03, sy: 1.03, dur: 100 }), pada(2470, { gerak: 'dft', dur: 140 }), pada(3330, { gerak: 'dft', sudut: 1.4, dur: 140 }), pada(3500, { gerak: 'dft', dur: 160 }))),
      ], {
        only: 'short', transition: 'swipe', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[100, 60, 1.8], [100, 61, 1.2]]),
        props: [...daftar('sl_daftar_kosong', 100, 93, 0.92), sorot('b1', 3, 100, 93, 0.92)],
      }),
      { ...tempat('ruang', [
        lanjut(
          pada(4370, cam([104, 66, 1.95], [103, 65, 1.12], 2600), { gerak: 'jM', sudut: 3600, dur: 5200, ease: 'Linear' }, { gerak: 'jJ', sudut: 175, dur: 5200, ease: 'Linear' }), pada(4370, { tag: 'andi', text: 'ANDI', color: '#6a3fa0' }, { sfx: 'pop' }),
          [4500, 4900, 5300, 5700, 6100, 6500, 6900].flatMap(t => pada(t, { sfx: 'tick', vol: 0.28 })),
          pada(4700, { gerak: 'andi', sudut: -5, dur: 280 }), pada(5060, { gerak: 'andi', sudut: 5, sy: 0.96, dur: 300 }), pada(5570, kw('BELUM *KETEMU*'), jadi('andi', 'sl_andi_duduk_haru'), { gerak: 'andi', sy: 0.94, dur: 200 }), pada(5900, { gerak: 'andi', sudut: -5, dur: 260 }),
          pada(6310, jadi('andi', 'sl_andi_duduk_panik'), { gerak: 'andi', dy: -2, sy: 1.05, dur: 110 }), pada(6430, { gerak: 'andi', dur: 130 }), pada(6700, jadi('andi', 'sl_andi_duduk_lelah'), { stiker: 'capek', at: v([0.72, 0.4], [0.77, 0.46]), size: 0.9, life: 1300 }, { sfx: 'pop' }, { gerak: 'andi', sudut: 5, sy: 0.94, dur: 300 }), pada(7150, { gerak: 'andi', sudut: -4, sy: 0.95, dur: 300 })),
        napas(550),
      ], {
        clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[104, 64, 1.75], [103, 63, 1.04]]),
        props: jamDinding(-60),
        actors: [{ id: 'andi', sprite: 'andi', x: 103, y: 94, depth: 12, scale: 1.9, tenang: true }], awal: [jadi('andi', 'sl_andi_duduk_lelah')],
      }), only: 'short' },
    ] },


    // ======================= BAB 5 · HARI APA SEKARANG (long + short) =======================
    { id: 'bab-5', title: 'Hari apa sekarang', scenes: [
      // SHORT, pembuka: kalender yang isinya MINGGU semua, lalu kotak-kotaknya mengepung Raka
      tempat('kamar', [
        L('p5-s',
          pada(0, { gerak: 'kal', sudut: 4, dur: 170 }, cam([102, 30, 2.4], [102, 31, 1.3], 2100)), pada(190, { gerak: 'kal', sudut: -3, dur: 240 }), pada(450, { gerak: 'kal', sudut: 2, dur: 240 }), pada(720, { gerak: 'kal', dur: 240 }),
          pada(60, { ...kw('KALENDER *KAMAR INI*'), ...v({}, { y: 0.74 }) }),
          [0, 1, 2, 3].flatMap(j => [0, 1, 2].flatMap(i => pada(1150 + (j * 3 + i) * 95, { move: 'kotak', ...selKal(i, j, 102, 47, 1.0), dur: 30, ease: 'Linear', keepFacing: true }, ...(i === 1 ? [{ sfx: 'tick', vol: 0.3 }] : [])))),
          pada(1120, { show: 'kotak', dur: 40 }), pada(2160, { ...kw('*MINGGU* SEMUA'), ...v({}, { y: 0.74 }) }, { sfx: 'stamp', vol: 0.6 }, { gerak: 'kal', sx: 1.06, sy: 1.06, dur: 90 }, { hide: 'kotak', dur: 80 }), pada(2270, { gerak: 'kal', dur: 150 }), goyang('kal', 2450, 4, 2, 120),
          pada(3040, kw(''), { hide: 'kal', dur: 260 }, cam([42, 62, 1.95], [40, 60, 1.16], 700, 'Cubic.easeInOut')),
          pada(3300, { gerak: 'raka', sudut: -1.5, dur: 240 }), pada(3640, { gerak: 'raka', sudut: 1.5, dur: 260 }), pada(3780, { tag: 'raka', text: 'RAKA, 16', color: TEAL }, { sfx: 'pop' }),
          pada(4500, kw('SEPERTI *SURGA*'), { stiker: 'santai', at: v([0.74, 0.3], [0.76, 0.42]), size: 1, life: 820 }, { sfx: 'pop' }, { gerak: 'raka', sy: 1.06, dy: -1, dur: 140 }), pada(4660, { gerak: 'raka', sudut: -1.5, dur: 220 }), pada(5000, { untag: 'raka' }),
          pada(5300, kw(''), jadi('raka', 'sl_raka_rebahan_bosan'), { gerak: 'raka', sudut: 0, sy: 0.97, dur: 180 }),
          kepung(5330, 1600),
          pada(5900, { gerak: 'raka', sudut: 2, dur: 180 }), pada(6200, { gerak: 'raka', sudut: -2, dur: 180 }), pada(6500, jadi('raka', 'sl_raka_rebahan_panik'), { gerak: 'raka', dy: -2, sy: 1.05, dur: 110 }), pada(6620, { gerak: 'raka', dur: 130 }), goyang('raka', 6760, 5, 1.6, 90),
          pada(7050, kw('*SEBULAN* PENUH'), jadi('raka', 'sl_raka_rebahan_bosan'), { sfx: 'buzz', vol: 0.5 }, { gerak: 'raka', sy: 0.95, dur: 160 }, cam([42, 62, 1.85], [40, 60, 1.1], 1400)), pada(7450, { gerak: 'raka', sudut: 1.4, dur: 260 }), pada(7850, { gerak: 'raka', sudut: -1.2, sy: 0.96, dur: 300 })),
        napas(350),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[102, 28, 2.1], [102, 37, 1.75]]),
        props: [{ id: 'kal', sprite: 'sl_kalender', x: 102, y: 47, scale: 1, depth: 14 }, { id: 'kotak', sprite: 'sl_sorot_kotak', ...(({ to, toY }) => ({ x: to, y: toY }))(selKal(0, 0, 102, 47, 1.0)), scale: 1, depth: 15, hidden: true }, ...KEPUNG.map(([x, y, s], i) => ({ id: `mg${i}`, sprite: 'sl_minggu', x, y, scale: s, depth: 20 + i * 0.1, angle: ((i * 37) % 17) - 8, hidden: true }))],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 38.4, y: 76.8, depth: 12, tenang: true }], awal: [jadi('raka', 'sl_raka_rebahan')],
      }),
      // LONG, jembatan: sebulan lewat di peta, warga berjalan makin lambat
      { ...peta([
        potong(1640, L('p5-j',
          pada(0, { clock: 'MINGGU', from: 2, to: 4, dur: 260 }, cam([40, 78, 2], [38, 80, 1.42], 1650), { tint: 0.4, color: '#0d1440', dur: 260 }), pada(300, { tint: 0, color: '#0d1440', dur: 260 }), pada(600, { tint: 0.4, color: '#0d1440', dur: 240 }), pada(860, { tint: 0, color: '#0d1440', dur: 260 }),
          pada(820, { clock: 'BULAN 1' }), pada(350, { ...kw('GENAP *SEBULAN*'), ...v({}, { y: 0.92 }) }),
          pada(0, { move: 'w1', to: v(40, 40), dur: 1900 }, { move: 'w2', to: v(52, 46), dur: 2200 }, { move: 'andi', to: v(18, 26), dur: 2400 }, { move: 'jago', to: 60, dur: 2600 }))),
      ], {
        transition: 'hard', clock: 'MINGGU 2', endPause: 0, camera: awalKam([[48, 72, 1.6], [44, 74, 1.12]]),
        actors: [{ id: 'w1', sprite: 'sl_murid_b_main', x: 24, y: 72, depth: 9, scale: 1, tenang: true }, { id: 'w2', sprite: 'sl_murid_c_main', x: 66, y: 74, depth: 9.1, scale: 1, face: 'left', tenang: true }, { id: 'andi', sprite: 'andi', x: 48, y: 104, depth: 12, scale: 1.1, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: 40, y: 103, depth: 11, scale: 0.9, tenang: true }],
      }), only: 'long' },
      { ...tempat('kamar_siang', [
        lanjut(
          pada(1650, cam([44, 64, 2], [39, 61, 1.14], 2600)), pada(1980, { gerak: 'raka', sudut: -2, dur: 200 }),
          pada(2250, kw('MAIN: *BOSAN*'), { gerak: 'raka', sy: 0.93, dur: 160 }, { sfx: 'tick', vol: 0.4 }), pada(2500, { gerak: 'raka', sudut: 2, dur: 220 }), pada(2850, { gerak: 'raka', dy: -3, dur: 110 }), pada(2970, jadi('raka', 'sl_raka_tidur_panik'), { gerak: 'raka', sy: 0.9, dur: 110 }), pada(3090, { gerak: 'raka', dur: 160 }),
          pada(3480, jadi('raka', 'sl_raka_tidur_intip'), { gerak: 'raka', sudut: -1.5, dur: 200 }), pada(3760, kw('TIDUR: *BOSAN*'), { sfx: 'tick', vol: 0.4 }, { gerak: 'raka', sy: 0.93, dur: 160 }), pada(4050, { gerak: 'raka', sudut: 1.5, dur: 200 }),
          pada(4420, kw(''), cam([102, 28, 2.5], [101, 33, 1.5], 900, 'Cubic.easeInOut')),
          pada(5250, cam([102, 26, 3.4], [101.5, 29, 1.95], 1300)),
          pada(6060, { shake: 260, kuat: 0.003 }), pada(6100, { latar: 'sl_latar_kamar_siang' }),
          pada(6640, { latar: 'sl_latar_kamar' }, { sfx: 'scratch', vol: 0.35 }, { shake: 260 }, { ...kw('*RUSAK*'), ...v({}, { y: 0.74 }) }, { pop: 'mgA' }), pada(6760, { pop: 'mgB' }), pada(6880, { pop: 'mgC' })),
        napas(500),
      ], {
        clock: 'BULAN 1', endPause: 0, camera: awalKam([[44, 62, 1.75], [39, 59, 1.05]]),
        props: [['mgA', 84, 45, -12], ['mgB', 110, 49, 9], ['mgC', 97, 57, -4]].map(([id, x, y, angle]) => ({ id, sprite: 'sl_minggu', x, y, angle, scale: 0.72, depth: 14, hidden: true })),
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 38.4, y: 76.8, depth: 12, tenang: true }], awal: [jadi('raka', 'sl_raka_rebahan_bosan')],
      }), only: 'long' },
      // dulu tiap hari punya rasa: Senin berat ...
      tempat('gerbang_buka', [
        potong(1900, L('p5-1',
          pada(0, { music: true }, { sisi: 'A' }, { move: 'raka', to: v(100, 98), dur: 1850 }, { move: 'm1', to: v(116, 104), dur: 1500 }, { move: 'm2', to: v(70, 84), dur: 1700 }, cam([96, 74, 1.75], [96, 74, 1.06], 1900)),
          pada(460, { ...kw('SENIN: *BERAT*'), ...v({ y: 0.33 }, {}) }))),
      ], {
        clock: 'DULU', langit: 24, endPause: 0, camera: awalKam([[92, 72, 1.6], [92, 72, 1]]),
        actors: [{ id: 'raka', sprite: 'sl_raka_srg_lesu', x: v(70, 76), y: 104, depth: 13, scale: 1.8, tenang: true }, { id: 'm1', sprite: 'sl_murid_a', x: v(130, 128), y: 90, depth: 10, face: 'left', scale: 1.4, tenang: true }, { id: 'm2', sprite: 'sl_murid_d', x: v(40, 60), y: 90, depth: 10, scale: 1.4, tenang: true }],
      }),
      // ... Sabtu malam enak
      tempat('kamar_malam', [
        potong(3830, lanjut(
          pada(1910, { sisi: 'A', diam: true }, cam([44, 64, 2], [39, 61, 1.14], 1900)), pada(2030, kw('BESOK *MINGGU!*'), { sfx: 'success', vol: 0.5 }),
          [2050, 2500, 2950, 3400].flatMap((t, i) => pada(t, { gerak: 'raka', dy: -4, sy: 1.06, sudut: i % 2 ? 2 : -2, dur: 130 }).concat(pada(t + 140, { gerak: 'raka', sy: 0.95, dur: 120, ease: 'Quad.easeIn' }), pada(t + 270, { gerak: 'raka', dur: 100 }))))),
      ], {
        clock: 'DULU', endPause: 0, camera: awalKam([[44, 62, 1.75], [39, 59, 1.05]]),
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 38.4, y: 76.8, depth: 12, tenang: true }], awal: [jadi('raka', 'sl_raka_rebahan')],
      }),
      // ... sekarang jawabannya cuma "Siang."
      peta([
        lanjut(
          pada(3860, { sisi: 'B' }, cam([26, 90, 3.4], [25, 85, 1.95], 1700)), pada(4100, { gerak: 'raka', sudut: 5, dur: 260 }), pada(4300, { gerak: 'tmn', sy: 0.96, dur: 300 }), pada(4560, { gerak: 'raka', sudut: -4, dur: 260 }), pada(4850, { gerak: 'tmn', dur: 260 }),
          pada(5300, { face: 'raka', dir: 'right' }, { gerak: 'raka', sudut: 4, dur: 180 }),
          pada(5600, U('raka', 'Ini hari apa?', { lebar: 14, ukuran: 24 }), { gerak: 'raka', sudut: 6, dy: -1.5, dur: 130 }), pada(5760, { gerak: 'raka', sudut: 6, dur: 130 }),
          pada(6000, { move: 'awan', to: v(62, 50), dur: 6500, ease: 'Linear' }), pada(6900, buang('raka'), { gerak: 'raka', sudut: 0, dur: 200 }, { gerak: 'tmn', dy: -1, dur: 160 }),
          pada(7580, { gerak: 'tmn', sudut: 14, dx: -1, dur: 420, ease: 'Sine.easeInOut' }, kw('MENATAP *LANGIT*')), pada(7980, cam([26, 82, 3.2], [25, 79, 1.88], 900)),
          pada(8000, { gerak: 'raka', sudut: -11, dur: 500, ease: 'Sine.easeInOut' }), pada(8600, kw('')), pada(8700, { music: false, dur: 400 }),
          pada(9150, { gerak: 'tmn', sudut: 0, dur: 260 }), pada(9300, { gerak: 'raka', sudut: 4, dur: 240 }),
          pada(9580, U('tmn', 'Siang.', { ukuran: 30 }), { sfx: 'notif', vol: 0.6 }, { gerak: 'tmn', dy: -2, sy: 1.05, dur: 110 }, cam([26, 90, 3.6], [25, 84.5, 2.05], 220, 'Cubic.easeOut')), pada(9700, { gerak: 'tmn', dur: 130 }), pada(9950, jadi('raka', 'sl_raka_duduk_haru'), { gerak: 'raka', sy: 0.94, dur: 220 })),
        { gerak: 'raka', sudut: -8, dur: 260 }, napas(320), jadi('tmn', 'sl_murid_a_main_duduk_senang'), { gerak: 'tmn', sudut: -4, dur: 220 }, napas(420),
      ], {
        transition: 'swipe', sapu: 380, clock: 'BULAN 1', endPause: 0, camera: awalKam([[26, 88, 3], [26, 84, 1.7]]),
        props: [{ id: 'awan', sprite: 'cloud', x: v(-6, 2), y: 62, scale: 0.8, depth: 38, alpha: 0.95 }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: v(18, 17), y: 99, depth: 12, scale: 1.1, tenang: true }, { id: 'tmn', sprite: 'sl_murid_a_main', x: v(34, 33), y: 99, depth: 12, scale: 1.1, face: 'left', tenang: true }], awal: [jadi('raka', 'sl_raka_duduk_bosan'), jadi('tmn', 'sl_murid_a_main_duduk_bosan')],
      }),
      // skrol sampai mentok
      tempat('kamar', [
        potong(4370, L('p5-2',
          pada(0, { music: true }), Array.from({ length: 13 }, (_, i) => pada(i * 105, { swap: 'hp', to: `sl_hp_${[0, 1, 2][i % 3]}`, dur: 0 }, { gerak: 'hp', sudut: i % 2 ? 3.5 : 1.5, dy: i % 2 ? -0.8 : 0, dur: 90 }, ...(i % 2 ? [] : [{ sfx: 'tick', vol: 0.35 }]))).flat(),
          pada(60, kw('*SKROL...*'), { gerak: 'raka', sudut: -2, dur: 240 }, cam([60, 62, 1.7], [46, 60, 1.12], 1500)), pada(700, { gerak: 'raka', sudut: 1.5, dur: 260 }),
          pada(1480, { swap: 'hp', to: 'sl_hp_habis', dur: 0 }, kw('VIDEO SUDAH *HABIS*'), { sfx: 'buzz', vol: 0.45 }, { shake: 180 }, { gerak: 'hp', sudut: -5, sx: 1.08, sy: 1.08, dur: 90 }, jadi('raka', 'sl_raka_rebahan_panik'), { gerak: 'raka', dy: -3, dur: 110 }), pada(1600, { gerak: 'hp', dur: 160 }, { gerak: 'raka', dur: 130 }), goyang('hp', 1800, 4, 3, 110),
          pada(2520, kw(''), jadi('raka', 'sl_raka_rebahan_bosan'), { gerak: 'raka', sudut: -1.5, dur: 220 }), pada(2890, { gerak: 'raka', sudut: 1.5, dur: 220 }),
          pada(3330, { swap: 'hp', to: 'sl_hp_genteng', dur: 0 }, { sfx: 'pop' }, { gerak: 'hp', sudut: 3, sx: 1.1, sy: 1.1, dur: 110 }), pada(3450, { gerak: 'hp', sudut: 2, dur: 150 }), pada(3540, kw('CARA PASANG *GENTENG*')), pada(3900, { gerak: 'hp', sudut: -2, dur: 220 }), pada(3950, { gerak: 'raka', sy: 1.04, dur: 160 }))),
      ], {
        clock: 'BULAN 1', endPause: 0, camera: awalKam([[58, 62, 1.6], [45, 58, 1.04]]),
        props: [{ id: 'hp', sprite: 'sl_hp_0', x: v(92, 55), y: v(82, 53), scale: v(1.5, 1.28), depth: 14 }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 38.4, y: 76.8, depth: 12, tenang: true }], awal: [jadi('raka', 'sl_raka_rebahan_bosan')],
      }),
      // padahal atapnya utuh
      peta([
        lanjut(
          pada(4490, cam([24, 78, 4.2], [24, 80, 2.25], 1500)), pada(4600, { stiker: 'gabut', at: v([0.75, 0.3], [0.78, 0.22]), size: 0.9, life: 2100 }, { sfx: 'pop' }),
          pada(4820, { move: 'raka', toY: 81, dur: 230, ease: 'Back.easeOut' }, { sfx: 'pop', vol: 0.5 }), pada(5170, { gerak: 'raka', sudut: -9, dur: 220 }), pada(5500, { gerak: 'raka', sudut: 9, dur: 240 }),
          pada(5620, kw('TIDAK *BOCOR*'), { sfx: 'success', vol: 0.4 }), pada(5870, { gerak: 'raka', sy: 0.94, dur: 180 }), pada(6200, { gerak: 'raka', sudut: -4, sy: 0.95, dur: 260 })),
        napas(250),
      ], {
        clock: 'BULAN 1', endPause: 0, camera: awalKam([[24, 80, 3.5], [24, 80, 1.9]]),
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 24, y: 96, depth: 4.2, scale: 0.95, tenang: true }], awal: [jadi('raka', 'sl_raka_bosan')],
      }),
      // lomba diam: siang-malam berganti, tidak ada yang bergerak
      peta([
        L('p5-3',
          pada(0, cam([139, 25, 3.15], [139, 22, 1.72], 2600)), pada(820, kw('PERMAINAN *HABIS*')), pada(3300, kw('')), pada(200, { gerak: 'a1', sudut: -4, dur: 300 }), pada(500, { gerak: 'a3', sudut: 5, dur: 300 }), pada(900, { gerak: 'a2', sy: 0.95, dur: 300 }), pada(1300, { gerak: 'a4', sudut: -5, dur: 300 }), pada(1950, { gerak: 'bola', dx: 3, sudut: 200, dur: 500 }), pada(2300, { gerak: 'a1', dur: 200 }, { gerak: 'a2', dur: 200 }, { gerak: 'a3', dur: 200 }, { gerak: 'a4', dur: 200 }),
          pada(3480, { stamp: 'LOMBA DIAM', vol: 0.6, at: v([0.5, 0.87], [0.5, 0.605]), life: 1100, angle: -5, color: '#2a8a8f' }),
          pada(4750, { move: 'jago', to: v(180, 168), dur: 3900, ease: 'Linear' }),
          pada(4700, { clock: 'SENIN?' }), pada(5150, { clock: 'RABU?' }), pada(5600, { clock: 'JUMAT?' }), pada(6050, { clock: 'ENTAH' }),
          [4700, 5450, 6200].flatMap(t => pada(t, { tint: 0.5, color: '#0d1440', dur: 330 }, { sfx: 'tick', vol: 0.4 }).concat(pada(t + 370, { tint: 0, color: '#0d1440', dur: 330 }, { sfx: 'tick', vol: 0.4 }))),
          pada(6440, kw('SEJAK *SELASA?*')), pada(6900, jadi('a4', 'sl_murid_c_main_duduk_lelah'), { gerak: 'a4', sudut: 14, dur: 420, ease: 'Sine.easeIn' }), pada(7350, { gerak: 'a4', sudut: 0, dy: -2, dur: 90 }, jadi('a4', 'sl_murid_c_main_duduk_panik'), { sfx: 'pop', vol: 0.5 }), pada(7450, { gerak: 'a4', dur: 110 }),
          pada(7880, kw('ATAU *KAMIS?*'), { stiker: 'gabut', at: v([0.88, 0.24], [0.5, 0.17]), size: 0.95, life: 1500 }, { sfx: 'notif', vol: 0.5 }, jadi('a4', 'sl_murid_c_main_duduk_bosan')), pada(8250, { gerak: 'a1', sudut: 5, dur: 260 })),
        napas(550),
      ], {
        clock: 'BULAN 1', endPause: 0, camera: awalKam([[139, 26, 2.6], [139, 24, 1.42]]),
        props: [{ id: 'bola', sprite: 'sl_bola', x: 138, y: 27, scale: 1.1, depth: 11 }],
        actors: [['a1', 'raka', 126, 25], ['a2', 'murid_a_main', 150, 24], ['a3', 'murid_b_main', 129, 37], ['a4', 'murid_c_main', 150, 37.5]].map(([id, k, x, y]) => ({ id, sprite: `sl_${k}`, x, y, depth: 10 + y / 20, scale: 0.95, face: x > 138 ? 'left' : 'right', tenang: true })).concat({ id: 'jago', sprite: 'sl_jago', x: v(98, 108), y: 32, depth: 11.7, scale: 0.9, tenang: true }),
        awal: [jadi('a1', 'sl_raka_duduk_bosan'), jadi('a2', 'sl_murid_a_main_duduk_bosan'), jadi('a3', 'sl_murid_b_main_duduk_bosan'), jadi('a4', 'sl_murid_c_main_duduk_bosan')],
      }),
      // malam: mencari hari Senin
      tempat('kamar', [
        potong(3600, L('p5-4',
          pada(0, cam([84, 50, 1.8], [94, 58, 1.08], 2200)), pada(560, { gerak: 'raka', sudut: -6, dur: 400, ease: 'Sine.easeInOut' }), pada(890, { ...kw('MENATAP *KALENDER*'), ...v({ x: 0.63 }, {}) }), pada(1300, { gerak: 'raka', sudut: -9, dy: -0.8, dur: 400, ease: 'Sine.easeInOut' }),
          pada(2200, kw(''), cam([102, 28, 3], [101.5, 30, 1.85], 700, 'Cubic.easeInOut')), pada(2390, { ...kw('*MINGGU* SEMUA'), ...v({}, { y: 0.74 }) }))),
      ], {
        clock: 'BULAN 1', endPause: 0, ...gelap(0.42), camera: awalKam([[82, 52, 1.62], [92, 61, 1]]),
        actors: [{ id: 'raka', sprite: 'sl_raka', x: v(58, 82), y: v(78, 95), depth: 12, scale: 1.75, tenang: true }], awal: [warnaGelap(0.42), jadi('raka', 'sl_raka_duduk_bosan')],
      }),
      tempat('kamar', [
        potong(5740, lanjut(
          pada(3610, cam([98, 58, 2.1], [100, 56, 1.24], 2100)), pada(3900, { gerak: 'muka', sudut: -3, dur: 260 }), pada(4130, kw('')),
          pada(4400, { gerak: 'muka', sy: 1.03, dur: 240 }), pada(4860, { swap: 'muka', to: 'sl_raka_face_haru', dur: 0 }, { gerak: 'muka', sudut: 2, dy: -1.4, dur: 200, ease: 'Back.easeOut' }), pada(4130, { ...kw('PERTAMA *KALI*'), ...v({ y: 0.25 }, { y: 0.5 }) }), pada(5300, { gerak: 'muka', sudut: -2, dur: 300 }))),
      ], {
        clock: 'BULAN 1', endPause: 0, ...gelap(0.34), camera: awalKam([[98, 58, 1.9], [100, 55, 1.14]]),
        props: [{ id: 'muka', sprite: 'sl_raka_face_bosan', x: v(98, 98), y: v(94, 112), scale: v(0.75, 0.88), depth: 14 }], awal: [warnaGelap(0.34)],
      }),
      tempat('kamar', [
        lanjut(
          pada(5760, cam([100, 52, 2], [100, 52, 1.24], 1600)), Array.from({ length: 11 }, (_, i) => pada(5800 + i * 88, { move: 'kotak', ...selKal((i + 1) % 3, Math.floor((i + 1) / 3), 100, 68, 1.02), dur: 40, ease: 'Linear', keepFacing: true }, ...(i % 2 ? [] : [{ sfx: 'tick', vol: 0.35 }]))).flat(),
          pada(6760, { ...kw('*SENIN?*'), besar: 1.5, warna: '#7fc4ff', ...v({}, { y: 0.725 }) }, { sfx: 'notif', vol: 0.5 }, { gerak: 'kal', sudut: 1.5, dur: 120 }), pada(6900, { gerak: 'kal', dur: 160 }),
          pada(6950, { move: 'kotak', ...selKal(1, 1, 100, 68, 1.02), dur: 260, keepFacing: true }), pada(7250, { move: 'kotak', ...selKal(0, 3, 100, 68, 1.02), dur: 260, keepFacing: true }),
          pada(7050, { gerak: 'raka', sudut: -7, dur: 260 })),
        { ...kw('*SENIN?*'), besar: 1.5, warna: '#7fc4ff', ...v({}, { y: 0.725 }) },
        { move: 'kotak', ...selKal(2, 0, 100, 68, 1.02), dur: 300, keepFacing: true }, { skorMini: [2, 2], ...v({}, { y: 100 }), naik: 0, bunyi: 'tick' },
        { gerak: 'raka', sudut: 5, sy: 0.95, dur: 300 }, { move: 'kotak', ...selKal(1, 2, 100, 68, 1.02), dur: 300, keepFacing: true }, napas(300), { gerak: 'raka', sudut: -4, sy: 0.95, dur: 300 }, { move: 'kotak', ...selKal(0, 1, 100, 68, 1.02), dur: 300, keepFacing: true }, napas(600),
      ], {
        clock: 'BULAN 1', endPause: 0, ...gelap(0.3), camera: awalKam([[100, 54, 1.8], [100, 54, 1.12]]),
        props: [{ id: 'kal', sprite: 'sl_kalender', x: 100, y: 68, scale: 1.02, depth: 14 }, { id: 'kotak', sprite: 'sl_sorot_kotak', ...(({ to, toY }) => ({ x: to, y: toY }))(selKal(0, 0, 100, 68, 1.02)), scale: 1.02, depth: 43 }],
        actors: [{ id: 'raka', sprite: 'sl_raka', x: v(65, 100), y: v(79, 93), depth: 15, scale: 1.4, tenang: true }], awal: [warnaGelap(0.3), jadi('raka', 'sl_raka_haru')],
      }),
      // SHORT, penutup: giliran penonton; yang mengintip HP disambut di kampung ini
      tempat('kamar', [
        potong(4560, L('p5-o',
          pada(0, { pop: 'kal' }, cam([100, 50, 2], [100, 50, 1.24], 2600)), pada(300, { gerak: 'kal', sudut: 2.5, dur: 160 }), pada(560, { gerak: 'kal', sudut: -2, dur: 180 }), pada(800, { gerak: 'kal', dur: 180 }), pada(840, { ...kw('JANGAN *LIHAT HP!*'), ...v({}, { y: 0.74 }) }, { sfx: 'buzz', vol: 0.4 }),
          pada(1700, { show: 'kotak', dur: 60 }), [2000, 2400].flatMap(t => pada(t, { gerak: 'kotak', sx: 1.12, sy: 1.2, dur: 120 }).concat(pada(t + 140, { gerak: 'kotak', dur: 160 }))),
          pada(2180, { ...kw('TANGGAL *BERAPA?*'), ...v({}, { y: 0.74 }) }, { sfx: 'pop' }),
          pada(3340, { ...kw('*3*'), besar: 2.6, ...v({}, { y: 0.74 }) }, { sfx: 'tick', vol: 0.45 }, { gerak: 'kal', sx: 1.04, sy: 1.04, dur: 80 }), pada(3440, { gerak: 'kal', dur: 140 }), pada(3740, { ...kw('*2*'), besar: 2.6, ...v({}, { y: 0.74 }) }, { sfx: 'tick', vol: 0.45 }, { gerak: 'kal', sx: 1.04, sy: 1.04, dur: 80 }), pada(3840, { gerak: 'kal', dur: 140 }), pada(4140, { ...kw('*1*'), besar: 2.6, ...v({}, { y: 0.74 }) }, { sfx: 'tick', vol: 0.45 }, { gerak: 'kal', sx: 1.04, sy: 1.04, dur: 80 }), pada(4240, { gerak: 'kal', dur: 140 }))),
      ], {
        only: 'short', transition: 'swipe', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[100, 52, 1.8], [100, 52, 1.14]]),
        props: [{ id: 'kal', sprite: 'sl_kalender_tanya', x: 100, y: 68, scale: 1.02, depth: 14 }, { id: 'kotak', sprite: 'sl_sorot_kotak', ...(({ to, toY }) => ({ x: to, y: toY }))(selKal(1, 1, 100, 68, 1.02)), scale: 1.02, depth: 15, hidden: true }],
      }),
      { ...peta([
        lanjut(
          pada(4570, cam([98, 22, 3.4], [98, 16, 1.8], 1200, 'Cubic.easeOut')), pada(4820, kw('SELAMAT *DATANG!*'), { sfx: 'success' }, { konfeti: 26 }),
          pada(4820, { sorak: 'raka', tinggi: 3.4, lama: 440 }), pada(4960, { sorak: 'andi', tinggi: 3, lama: 500 }), pada(5080, { sorak: 'dodo', tinggi: 4.2, lama: 390 }), pada(5200, { move: 'jago', to: 88, dur: 1400 })),
        napas(700),
      ], {
        buang: [[110, 38]], endPause: 0, camera: awalKam([[98, 26, 2.6], [98, 20, 1.4]]),
        actors: [{ id: 'raka', sprite: 'sl_raka', x: 98, y: 33, depth: 12, scale: 1.05, tenang: true }, { id: 'andi', sprite: 'andi', x: 108.5, y: 34, depth: 12, scale: 1.05, tenang: true, face: 'left' }, { id: 'dodo', sprite: 'sl_dodo', x: 87.5, y: 34, depth: 12, scale: 1.05, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: 120, y: 37, depth: 13, scale: 0.8, face: 'left', tenang: true }],
        awal: [jadi('raka', 'sl_raka_senang'), jadi('andi', 'sl_andi_senang'), jadi('dodo', 'sl_dodo_senang')],
      }), only: 'short' },
    ] },


    // ======================= BAB 6 · SEKOLAH NAYA (long + short) =======================
    { id: 'bab-6', title: 'Sekolah Naya', scenes: [
      // SHORT, pembuka: papan sekolah jatuh dari langit-langit; muridnya baru ketahuan di "manusia"
      tempat('ruang', [
        L('p6-s',
          pada(0, { gerak: 'pn', dy: 0, dur: 190, ease: 'Quad.easeIn' }, cam([84, 56, 1.8], [83, 55, 1.08], 900)), pada(200, { sfx: 'stamp' }, { shake: 260 }, { gerak: 'pn', dy: 0, sudut: 5, sy: 0.94, dur: 80 }, { gerak: 'naya', dy: -5, dur: 110 }), pada(320, { gerak: 'pn', sudut: -4, dur: 170 }, { gerak: 'naya', sy: 0.88, dur: 110 }), pada(500, { gerak: 'pn', sudut: 2.5, dur: 170 }, { gerak: 'naya', dur: 130 }), pada(680, { gerak: 'pn', dur: 170 }),
          pada(560, kw('SEKOLAHNYA *LIBUR*')), pada(1500, { gerak: 'naya', sudut: -4, dur: 200 }),
          pada(1760, kw(''), jadi('naya', 'sl_naya_papan_senang'), { gerak: 'naya', dy: -4, sy: 1.06, dur: 130 }), pada(1900, { gerak: 'naya', sy: 0.93, dur: 110 }), pada(2010, { gerak: 'naya', dur: 130 }),
          pada(2500, { tag: 'naya', text: 'NAYA, 16', color: TEAL }, { sfx: 'pop' }), pada(2720, kw('BUKA SEKOLAH *SENDIRI*'), { gerak: 'naya', sudut: 5, dur: 180 }), pada(3130, { gerak: 'naya', sudut: -5, dur: 180 }), pada(3500, { gerak: 'naya', dur: 180 }), pada(4100, { untag: 'naya' }, kw('')), pada(4300, { gerak: 'naya', sudut: 4, dur: 200 }),
          pada(5080, { ...kw('MURID: *3*'), besar: 1.3 }, { sfx: 'success', vol: 0.5 }, { gerak: 'naya', dy: -5, sudut: 0, dur: 120 }), pada(5210, { gerak: 'naya', sy: 0.93, dur: 110 }), pada(5330, { gerak: 'naya', dur: 120 }),
          pada(5640, cam([154, 66, 2.1], [164, 66, 1.3], 960, 'Sine.easeInOut'), kw('')), pada(5800, jadi('jago', 'sl_jago_panik'), { gerak: 'jago', dy: -3, dur: 110 }), pada(5920, { gerak: 'jago', dur: 120 }), pada(6060, { gerak: 'beruang', sudut: 4, dur: 200 }),
          pada(6620, kw('MANUSIA: *1*'), { sfx: 'pop' }, jadi('dodo', 'sl_dodo_duduk_angkat'), { gerak: 'dodo', dy: -4, sy: 1.07, dur: 110 }), pada(6740, { gerak: 'dodo', sy: 0.92, dur: 110 }), pada(6860, { gerak: 'dodo', dur: 110 }), goyang('dodo', 7000, 5, 4, 110)),
        napas(300),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[84, 52, 1.7], [83, 53, 1]]),
        props: [{ id: 'pj0', sprite: 'sl_papan_belajar', x: 83, y: 36, scale: 0.75, depth: 3.9 }, papan('sl_papan_naya'), { id: 'beruang', sprite: 'sl_beruang', x: 145, y: 99, scale: 1.7, depth: 12 }],
        actors: [{ id: 'naya', sprite: 'sl_naya', x: 83, y: 99, depth: 12, scale: 1.8, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: 127, y: 99, depth: 12, scale: 1.5, tenang: true }, { id: 'dodo', sprite: 'sl_dodo', x: 165, y: 99, depth: 12, scale: 1.8, face: 'left', tenang: true }],
        awal: [{ gerak: 'pn', dy: -30, sudut: -9, dur: 0 }, jadi('naya', 'sl_naya_papan'), jadi('dodo', 'sl_dodo_duduk')],
      }),
      // LONG, jembatan: orang-orang linglung di peta, tinggal satu rumah yang tertib
      { ...peta([
        potong(3780, L('p6-j',
          pada(0, { clock: 'BULAN 1' }, cam([72, 77, 1.75], [70, 76, 1.22], 2600)), pada(340, { clock: 'BULAN 2' }, { sfx: 'tick', vol: 0.4 }, { ...kw('BULAN *KEDUA*'), ...v({}, { y: 0.4 }) }),
          pada(0, { move: 'w1', to: 78, dur: 1100 }, { move: 'w2', to: 50, dur: 1300 }, { move: 'andi', to: 62, dur: 1200 }, { move: 'w3', to: 88, dur: 1200 }), pada(1200, { move: 'w1', to: 58, dur: 1300 }), pada(1350, { move: 'w2', to: 76, dur: 1300 }), pada(1300, { move: 'andi', to: 96, dur: 1400 }), pada(1300, { move: 'w3', to: 104, dur: 1300 }),
          pada(1500, { stiker: 'gabut', at: v([0.3, 0.3], [0.3, 0.3]), size: 0.8, life: 1000 }), pada(1780, { ...kw('SEMUA *LUPA HARI*'), ...v({}, { y: 0.4 }) }),
          pada(2690, cam([66, 88, 4.6], [66, 86, 2.5], 1000, 'Cubic.easeIn')), pada(3060, kw('RUMAH *NAYA*'), { sfx: 'pop', vol: 0.5 }))),
      ], {
        transition: 'hard', clock: 'BULAN 1', endPause: 0, camera: awalKam([[72, 72, 1.5], [72, 72, 1.04]]),
        actors: [{ id: 'w1', sprite: 'sl_murid_b_main', x: 52, y: 70, depth: 9, scale: 1, tenang: true }, { id: 'w2', sprite: 'sl_murid_c_main', x: 84, y: 76, depth: 9.2, scale: 1, tenang: true }, { id: 'w3', sprite: 'sl_murid_a_main', x: 60, y: v(107, 113), depth: 12.4, scale: 1.1, tenang: true }, { id: 'andi', sprite: 'andi', x: 84, y: 106, depth: 12, scale: 1.1, tenang: true }],
      }), only: 'long' },
      { ...tempat('ruang', [
        lanjut(
          pada(3780, cam([83, 42, 2.2], [83, 46, 1.32], 1500)), pada(3940, { gerak: 'pj', sx: 1.05, sy: 1.05, dur: 110 }, { sfx: 'stamp', vol: 0.5 }), pada(4060, { gerak: 'pj', dur: 150 }), pada(3960, { ...kw('JADWAL *MASIH JALAN*'), ...v({}, { y: 0.8 }) }),
          pada(5230, kw(''), cam([112, 22, 5], [112, 22, 3.1], 560, 'Cubic.easeInOut')),
          [5400, 5820, 6120].flatMap((t, i) => pada(t, { gerak: 'jM', sudut: 6 * (i + 1), dur: 70 }, { gerak: 'jam', sx: 1.04, sy: 1.04, dur: 60 }, { sfx: 'tick', vol: 0.4 }).concat(pada(t + 80, { gerak: 'jam', dur: 120 }))), pada(5820, kw('SAMPAI KE *MENITNYA*'))),
        napas(350),
      ], {
        clock: 'BULAN 2', endPause: 0, camera: awalKam([[83, 50, 2], [83, 50, 1.12]]),
        props: [jadwal(), ...jamDinding(150)],
      }), only: 'long' },
      // jadwal Naya penuh kata BELAJAR; sorotan langsung ke satu-satunya baris rehat, yang dinikmati satu detik saja
      tempat('ruang', [
        L('p6-1',
          pada(0, { music: true }, cam([97, 55, 1.56], [83, 58, 1.12], 1700, 'Sine.easeOut'), { gerak: 'naya', sudut: -4, dur: 200 }),
          pada(320, { show: 'sr', dur: 50 }, { gerak: 'pj', sx: 1.05, sy: 1.05, dur: 90 }, { sfx: 'stamp', vol: 0.4 }), pada(420, { gerak: 'pj', dur: 140 }), pada(340, { ...kw('REHAT CUMA *5 MENIT*'), ...v({ x: 0.4 }, {}) }), pada(620, { gerak: 'naya', sudut: 3, dur: 220 }),
          pada(1180, jadi('naya', 'sl_naya_duduk_senang'), { sfx: 'success', vol: 0.3 }, { gerak: 'naya', sudut: 0, sy: 0.88, dur: 110 }), pada(1300, { gerak: 'naya', dur: 160, ease: 'Back.easeOut' }), pada(1530, { gerak: 'naya', sudut: -4, dur: 220 }), pada(1790, { gerak: 'naya', sudut: 3, dur: 220 }),
          pada(2090, kw(''), jadi('naya', 'sl_naya_duduk_panik'), { gerak: 'naya', sudut: 0, sy: 1.06, dur: 90 }, cam([124, 72, 2.4], [83, 70, 1.6], 420, 'Cubic.easeInOut')), pada(2200, { gerak: 'naya', dur: 120 }), goyang('naya', 2350, 5, 2.5, 80),
          pada(3020, kw('MERASA *BERSALAH*'), jadi('naya', 'sl_naya_panik'), { sfx: 'buzz', vol: 0.5 }, { gerak: 'naya', dy: -5, sy: 1.08, dur: 100 }), pada(3130, { gerak: 'naya', dur: 110 }), goyang('naya', 3260, 5, 3, 70)),
        napas(250),
      ], {
        clock: 'BULAN 2', endPause: 0, camera: awalKam([[96, 54, 1.5], [83, 55, 1.03]]),
        props: [jadwal(), { id: 'sr', sprite: 'sl_sorot_baris', x: barisJ(4).to, y: barisJ(4).toY, scale: 1.25, depth: 4.5, hidden: true }, ...jamDinding(150)],
        actors: [{ id: 'naya', sprite: 'sl_naya', x: v(130, 83), y: v(93, 99), depth: 12, scale: v(1.9, 1.65), tenang: true }], awal: [jadi('naya', 'sl_naya_papan')],
      }),
      // absen: satu berteriak, satu berkokok, satu diam
      tempat('ruang', [
        potong(5000, L('p6-2',
          pada(0, cam([74, 74, 2.1], [68, 60, 1.16], 1000)), pada(420, U('naya', 'Absen dulu.', { lebar: 12, ukuran: 28 }), { gerak: 'naya', dy: -2, sudut: 3, dur: 140 }), pada(600, { gerak: 'naya', dur: 180 }),
          pada(1120, buang('naya'), cam([116, 74, 2.3], [106, 70, 1.4], 620, 'Cubic.easeInOut')), pada(1300, { gerak: 'dodo', sy: 0.88, dur: 260 }),
          pada(1640, jadi('dodo', 'sl_dodo_duduk_teriak'), { gerak: 'dodo', sy: 1.04, dur: 120 }), pada(2130, jadi('dodo', 'sl_dodo_duduk_angkat'), U('dodo', 'HADIR!', { ukuran: 36 }), { gerak: 'dodo', dy: -7, sy: 1.1, dur: 110 }, { shake: 160 }, { sfx: 'pop' }), pada(2250, { gerak: 'dodo', sy: 0.86, dur: 110 }), pada(2370, { gerak: 'dodo', dur: 130 }),
          pada(2760, buang('dodo'), cam([128, 74, 2.5], [130, 72, 1.5], 380, 'Cubic.easeInOut')),
          berkokok('jago', 2920, 1800), pada(2920, { sfx: 'kokok', vol: 0.5 }), pada(3200, { gerak: 'jago', sx: 1.1, sy: 1.1, dur: 200 }), [3000, 3500, 4000].flatMap(t => pada(t, { shake: 420, kuat: 0.004 })),
          pada(3530, { ...kw('KUKURUYUK!'), besar: 1.2 }), pada(4100, { gerak: 'pn', sudut: 5, dur: 120 }), pada(4300, { gerak: 'pn', sudut: 0, dur: 160 }))),
      ], {
        clock: 'BULAN 2', endPause: 0, camera: awalKam([[76, 72, 1.95], [70, 58, 1.06]]),
        props: [papan('sl_papan_naya')],
        actors: [{ id: 'naya', sprite: 'sl_naya', x: v(62, 66), y: 99, depth: 12, scale: 1.8, tenang: true }, { id: 'dodo', sprite: 'sl_dodo', x: v(100, 106), y: 99, depth: 12, scale: 1.8, face: 'left', tenang: true }, { id: 'jago', sprite: 'sl_jago', x: v(128, 133), y: 99, depth: 12, scale: 1.7, face: 'left', tenang: true }],
        awal: [jadi('naya', 'sl_naya_papan'), jadi('dodo', 'sl_dodo_duduk')],
      }),
      tempat('ruang', [
        lanjut(
          pada(5000, { music: false, dur: 150 }, cam([150, 80, 3.4], [150, 78, 2], 2100)), pada(5250, { sfx: 'jangkrik', vol: 0.35 }), pada(5300, { gerak: 'daun', dx: v(56, 46), sudut: 300, dur: 1900, ease: 'Linear' }),
          pada(7330, kw('MURID *TELADAN*'), { sfx: 'success', vol: 0.55 }, { konfeti: 16 }, { gerak: 'beruang', dy: -4, sy: 1.08, dur: 110 }, cam([150, 82, 3.9], [150, 79, 2.25], 260, 'Cubic.easeOut')), pada(7450, { gerak: 'beruang', sy: 0.92, dur: 110 }), pada(7570, { gerak: 'beruang', dur: 120 }), goyang('beruang', 7750, 4, 3, 130)),
        napas(450),
      ], {
        clock: 'BULAN 2', endPause: 0, camera: awalKam([[150, 78, 2.8], [150, 76, 1.6]]),
        props: [{ id: 'beruang', sprite: 'sl_beruang', x: 150, y: 99, scale: 2, depth: 12 }, { id: 'daun', sprite: 'sl_gulungan', x: v(120, 128), y: 94, center: true, scale: 0.8, depth: 13 }],
      }),
      // berhitung pakai kokok
      tempat('ruang', [
        potong(3560, L('p6-3',
          pada(0, { music: true }, cam([92, 77, 2.15], [92, 66, 1.18], 3400)), pada(500, kw('BELAJAR *BERHITUNG*')), pada(300, { gerak: 'dodo', sudut: 4, dur: 200 }), pada(800, { gerak: 'dodo', dur: 200 }),
          [[1710, '7'], [2140, '14'], [2570, '21']].flatMap(([t, n]) => pada(t, { ...kw(`*${n}*`), besar: 2.4, ...v({}, { y: 0.4 }) }, jadi('jago', 'sl_jago_kokok'), { gerak: 'jago', sy: 1.14, dy: -3, sudut: -5, dur: 90 }, { gerak: 'dodo', dy: -9, sy: 1.08, dur: 140, ease: 'Quad.easeOut' }, jadi('dodo', 'sl_dodo_angkat'), { sfx: 'tick', vol: 0.4 }).concat(pada(t + 150, { gerak: 'dodo', sy: 0.9, dur: 130, ease: 'Quad.easeIn' }, { gerak: 'jago', sy: 0.96, dur: 110 }), pada(t + 290, { gerak: 'dodo', dur: 90 }, { gerak: 'jago', dur: 90 }, { swap: 'jago', to: 'sl_jago', dur: 0 }))),
          pada(3200, jadi('dodo', 'sl_dodo_senang'), kw('')))),
      ], {
        endPause: 0, camera: awalKam([[92, 75, 1.95], [92, 63, 1.08]]),
        props: [papan('sl_papan_naya')],
        actors: [{ id: 'dodo', sprite: 'sl_dodo', x: 80, y: 99, depth: 12, scale: 1.8, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: 104, y: 99, depth: 12, scale: 1.7, face: 'left', tenang: true }],
      }),
      tempat('ruang', [
        potong(5480, lanjut(
          pada(3560, cam([82, 62, 1.88], [80, 58, 1.2], 1900)), pada(3640, { gerak: 'naya', sudut: 4, dur: 160 }), pada(3900, { gerak: 'naya', dur: 160 }),
          pada(4290, U('naya', '7 x 3?', { ukuran: 34 }), { sfx: 'pop' }, { swap: 'pn', to: 'sl_papan_hitung', dur: 0 }, { gerak: 'naya', dy: -2, sudut: -3, dur: 130 }, { gerak: 'pn', sx: 1.04, sy: 1.04, dur: 90 }), pada(4400, { gerak: 'pn', dur: 130 }), pada(4500, { gerak: 'naya', dur: 180 }), pada(4900, { gerak: 'naya', sudut: 3, dur: 220 }))),
      ], {
        clock: 'BULAN 2', endPause: 0, camera: awalKam([[82, 60, 1.7], [80, 55, 1.1]]),
        props: [papan('sl_papan_naya', 62)],
        actors: [{ id: 'naya', sprite: 'sl_naya', x: v(112, 66), y: v(94, 99), depth: 12, scale: v(2, 1.8), ...v({ face: 'left' }, {}), tenang: true }], awal: [jadi('naya', 'sl_naya_papan')],
      }),
      tempat('ruang', [
        potong(7300, lanjut(
          pada(5480, cam([100, 58, 2.1], [100, 56, 1.24], 1800)), pada(5580, { gerak: 'muka', sudut: -4, dur: 200 }), pada(5900, { gerak: 'muka', sudut: 4, dur: 220 }), pada(6200, { gerak: 'muka', sudut: 0, dur: 120 }),
          pada(6300, { swap: 'muka', to: 'sl_dodo_face_senang', dur: 0 }, { gerak: 'muka', dy: -4, sy: 1.05, dur: 130 }, { sfx: 'pop' }, { stiker: 'santai', at: v([0.78, 0.3], [0.78, 0.36]), size: 0.95, life: 950 }), pada(6440, { gerak: 'muka', dur: 150 }), pada(6800, { gerak: 'muka', sudut: 3, dur: 220 }))),
      ], {
        clock: 'BULAN 2', endPause: 0, camera: awalKam([[100, 58, 1.9], [100, 54, 1.12]]),
        props: [papan('sl_papan_hitung', 62), { id: 'muka', sprite: 'sl_dodo_face_biasa', x: 100, y: v(94, 112), scale: v(0.75, 0.88), depth: 14 }],
      }),
      tempat('ruang', [
        lanjut(
          pada(7300, cam([92, 74, 2.2], [92, 66, 1.24], 1900)),
          pada(7440, U('dodo', '21 kokok!', { ukuran: 32 }), jadi('dodo', 'sl_dodo_angkat'), { sfx: 'success', vol: 0.55 }, { gerak: 'dodo', dy: -8, sy: 1.08, dur: 130 }, { swap: 'pn', to: 'sl_papan_jawab', dur: 0 }), pada(7580, { gerak: 'dodo', sy: 0.9, dur: 120, ease: 'Quad.easeIn' }), pada(7710, { gerak: 'dodo', dur: 110 }), pada(7940, { gerak: 'dodo', dy: -6, dur: 120 }), pada(8070, { gerak: 'dodo', sy: 0.92, dur: 110 }), pada(8190, { gerak: 'dodo', dur: 100 }),
          pada(8250, { face: 'jago', dir: 'right' }, jadi('jago', 'sl_jago_kesal'), { gerak: 'jago', dy: -3, dur: 110 }), pada(8370, { gerak: 'jago', dur: 110 }), pada(8800, { gerak: 'jago', sudut: 6, dur: 160 }, { sfx: 'buzz', vol: 0.35 }), pada(9100, { gerak: 'jago', sudut: -3, dur: 180 })),
        { gerak: 'jago', sudut: 4, dur: 180 }, napas(550),
      ], {
        clock: 'BULAN 2', endPause: 0, camera: awalKam([[92, 72, 2], [92, 64, 1.14]]),
        props: [papan('sl_papan_hitung', 62)],
        actors: [{ id: 'dodo', sprite: 'sl_dodo', x: 80, y: 99, depth: 12, scale: 1.8, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: 104, y: 99, depth: 12, scale: 1.7, face: 'left', tenang: true }], awal: [jadi('dodo', 'sl_dodo_senang')],
      }),
      // malam: papan dihapus, sekolahnya sepi
      tempat('ruang', [
        potong(3400, L('p6-4',
          pada(0, cam([86, 65, 1.85], [83, 60, 1.14], 3300)), pada(60, { move: 'dodo', to: v(200, 150), dur: 1900 }, { move: 'jago', to: v(214, 164), dur: 1900 }), pada(100, { gerak: 'naya', sudut: 3, dur: 260 }), pada(600, { gerak: 'naya', sudut: 0, dur: 300 }),
          pada(900, { face: 'naya', dir: 'right' }), [1040, 1500, 1960, 2420].flatMap((t, i) => pada(t, { gerak: 'naya', dx: 6, dy: -2, sudut: 5, dur: 210, ease: 'Sine.easeInOut' }, { gerak: 'lap', dx: 26, dy: i * 4.5, dur: 210, ease: 'Sine.easeInOut' }, ...(i < 3 ? [{ swap: 'pn', to: ['sl_papan_pudar1', 'sl_papan_pudar2', 'sl_papan_naya'][i], dur: 0 }] : [])).concat(pada(t + 230, { gerak: 'naya', dx: 0, sudut: -2, dur: 210, ease: 'Sine.easeInOut' }, { gerak: 'lap', dx: 0, dy: i * 4.5 + 2, dur: 210, ease: 'Sine.easeInOut' }))),
          pada(1000, { show: 'lap', dur: 80 }), pada(1200, { sfx: 'scratch', vol: 0.16 }), pada(2120, kw('*SENDIRIAN*')), pada(2900, { hide: 'lap', dur: 200 }, jadi('naya', 'sl_naya_bosan'), { gerak: 'naya', sudut: 0, sy: 0.95, dur: 300 }))),
      ], {
        clock: 'BULAN 2', endPause: 0, ...gelap(0.42), camera: awalKam([[88, 63, 1.72], [84, 57, 1.05]]),
        props: [papan('sl_papan_jawab', 62), { id: 'lap', sprite: 'sl_gulungan', x: 70, y: 37, center: true, scale: 0.9, depth: 5, hidden: true }],
        actors: [{ id: 'naya', sprite: 'sl_naya', x: v(66, 74), y: 99, depth: 12, scale: 1.8, tenang: true }, { id: 'dodo', sprite: 'sl_dodo', x: 98, y: 100, depth: 13, scale: 1.7, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: 112, y: 101, depth: 13.1, scale: 1.4, tenang: true }], awal: [warnaGelap(0.42)],
      }),
      tempat('ruang', [
        potong(6060, lanjut(
          pada(3400, cam([100, 58, 2], [100, 56, 1.22], 2600)), pada(3600, { gerak: 'muka', sudut: -2.5, dur: 420, ease: 'Sine.easeInOut' }), pada(4200, { gerak: 'muka', sudut: 1.5, dur: 420, ease: 'Sine.easeInOut' }),
          pada(4700, { ...kw('RANKING 1 *DARI 1*'), ...v({ x: 0.68, y: 0.22 }, { y: 0.53 }) }, { sfx: 'notif', vol: 0.35 }, { gerak: 'muka', sy: 0.97, sudut: 0, dur: 220 }), pada(5300, { gerak: 'muka', dy: 1.5, sudut: -2, dur: 380, ease: 'Sine.easeInOut' }), pada(5560, { swap: 'muka', to: 'sl_naya_face_haru', dur: 0 }))),
      ], {
        clock: 'BULAN 2', endPause: 0, ...gelap(0.34), camera: awalKam([[100, 58, 1.85], [100, 54, 1.12]]),
        props: [papan('sl_papan_naya', 62), { id: 'muka', sprite: 'sl_naya_face_bosan', x: 100, y: v(94, 112), scale: v(0.75, 0.88), depth: 14 }], awal: [warnaGelap(0.34)],
      }),
      tempat('ruang', [
        lanjut(
          pada(6060, cam([84, 74, 2.1], [84, 64, 1.12], 3200)), pada(6200, { gerak: 'naya', sudut: 4, dur: 420, ease: 'Sine.easeInOut' }), pada(6780, { face: 'naya', dir: 'right' }, kw('RANKING 2: *KOSONG*'), { gerak: 'naya', sudut: 7, dy: 0.8, dur: 420, ease: 'Sine.easeInOut' }), pada(7250, { gerak: 'kursi2', sudut: 2, dur: 200 }), pada(7480, { gerak: 'kursi2', dur: 220 })),
        { skorMini: [2, 3], ...v({}, { y: 100 }), naik: 1, bunyi: 'tick' }, { gerak: 'naya', sudut: 2, sy: 0.95, dur: 500, ease: 'Sine.easeInOut' }, napas(1000),
      ], {
        clock: 'BULAN 2', endPause: 0, ...gelap(0.38), camera: awalKam([[84, 78, 2.5], [84, 70, 1.4]]),
        props: [papan('sl_papan_naya', 62), { id: 'kursi1', sprite: 'sl_kursi', x: 70, y: 98, scale: 1.7, depth: 11 }, { id: 'kursi2', sprite: 'sl_kursi', x: 98, y: 98, scale: 1.7, depth: 11 }],
        actors: [{ id: 'naya', sprite: 'sl_naya', x: 70, y: 98, depth: 12, scale: 1.6, tenang: true }], awal: [warnaGelap(0.38), jadi('naya', 'sl_naya_duduk_bosan')],
      }),
      // SHORT, penutup: kirim ke teman yang tetap bikin jadwal
      tempat('ruang', [
        L('p6-o',
          pada(0, { music: true }, cam([92, 66, 2], [86, 62, 1.2], 3200)), pada(250, { gerak: 'naya', dy: -4, sy: 1.05, dur: 130 }), pada(390, { gerak: 'naya', sy: 0.94, dur: 110 }), pada(510, { gerak: 'naya', dur: 130 }), pada(300, kw('TEMANMU *YANG INI?*')), pada(1200, { gerak: 'naya', sudut: -4, dur: 200 }),
          pada(2060, kw('LIBUR TETAP *BIKIN JADWAL*'), { gerak: 'naya', sudut: 4, dur: 150 }, { gerak: 'pj', sudut: 2, dur: 110 }, { sfx: 'tick', vol: 0.4 }), pada(2200, { gerak: 'pj', dur: 180 }), pada(2500, { gerak: 'naya', sudut: 0, dur: 180 }),
          pada(3130, { ...kw('KIRIM *KE DIA*'), besar: 1.15 }, { sfx: 'notif', vol: 0.5 }, { gerak: 'naya', dy: -5, dur: 130 }), pada(3270, { gerak: 'naya', sy: 0.94, dur: 110 }), pada(3390, { gerak: 'naya', dur: 120 }),
          pada(3870, { pop: 'weker' }, { sfx: 'tick', vol: 0.4 }), pada(4060, { gerak: 'weker', sudut: 6, dur: 100 }), goyang('weker', 4180, 6, 6, 70),
          pada(4600, { move: 'jago', to: v(118, 105), dur: 650, run: true }), berkokok('jago', 5400, 900), pada(5400, { sfx: 'kokok', vol: 0.5 }, { shake: 420, kuat: 0.004 }, kw('PASTI *SUDAH BANGUN*')), pada(5450, { gerak: 'weker', dy: -3, sudut: 8, dur: 90 }), goyang('weker', 5560, 6, 6, 70), pada(5430, { gerak: 'naya', dy: -5, dur: 120 }), pada(5560, { gerak: 'naya', dur: 130 })),
        napas(550),
      ], {
        only: 'short', transition: 'swipe', endPause: 0, camera: awalKam([[90, 64, 1.8], [86, 58, 1.1]]),
        props: [jadwal(), { id: 'weker', sprite: 'sl_jam_weker', x: v(56, 71), y: 73, scale: 1.3, depth: 14, hidden: true }],
        actors: [{ id: 'naya', sprite: 'sl_naya', x: 84, y: 99, depth: 12, scale: 1.8, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: 150, y: 101, depth: 13, scale: 1.5, face: 'left', tenang: true }], awal: [jadi('naya', 'sl_naya_papan_senang')],
      }),
    ] },


    // ======================= BAB 7 · AMBIL ANAK KAMI (long + short) =======================
    { id: 'bab-7', title: 'Ambil anak kami', scenes: [
      // SHORT, pembuka: kamera menyusuri papan demo, papan terakhir maju sendiri
      tempat('gerbang_lama', [
        L('p7-s',
          pada(0, { sorak: 'lastri', tinggi: 5, lama: 430 }, { sorak: 'ortu_b', tinggi: 4, lama: 480 }, { sorak: 'ortu_c', tinggi: 2, lama: 520 }, cam([70, 62, 1.7], [66, 58, 0.94], 1200)), pada(250, kw('*ORANG TUANYA* DEMO')),
          pada(1300, { sfx: 'pop', vol: 0.4 }, { gerak: 'raka', dy: -3, dur: 130 }, { gerak: 'dodo', dy: -4, dur: 130 }), pada(1450, { gerak: 'raka', dur: 130 }, { gerak: 'dodo', dur: 130 }), pada(1700, cam([84, 62, 1.6], [92, 58, 0.94], 1000)),
          pada(2700, cam([124, 62, 1.7], [128, 58, 0.94], 1100)), pada(3390, kw('MEREKA *MENUNTUT...*')), pada(4130, kw('*BUKAN* UANG')),
          pada(4560, kw(''), cam([98, 64, 1.5], [97, 58.5, 0.9], 340, 'Cubic.easeInOut'), { sorak: ['lastri', 'ortu_b', 'ortu_c'], henti: true }), pada(4620, { show: 'ortu_a', dur: 60 }, { gerak: 'ortu_a', dy: 22, sy: 0.8, dur: 0 }),
          pada(4760, { gerak: 'ortu_a', dy: -4, sy: 1.04, dur: 150, ease: 'Cubic.easeOut' }, { sfx: 'stamp', vol: 0.7 }), pada(4920, { gerak: 'ortu_a', dur: 90, ease: 'Quad.easeIn' }, { shake: 260 }),
          pada(5050, { sorak: 'ortu_a', tinggi: 4, lama: 420 }, jadi('raka', 'sl_raka_panik'), jadi('dodo', 'sl_dodo_senang'))),
        napas(450),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', langit: 24, endPause: 0, camera: awalKam([[60, 60, 1.6], [58, 58, 0.9]]),
        actors: [demo('lastri', 'lastri_demo', 62, 106, 1.5), demo('ortu_b', 'ortu_b_demo', 130, 106, 1.5), demo('ortu_c', 'ortu_c', 146, 92, 1.4, { face: 'left' }), demo('raka', 'raka', 101, 90, 1.4, { face: 'left' }), demo('dodo', 'dodo', 91, 92, 1.4), demo('ortu_a', 'ortu_a_demo', 97, 112, 1.62, { hidden: true })],
        awal: [jadi('raka', 'sl_raka_bosan'), jadi('ortu_c', 'sl_ortu_c_teriak')],
      }),
      // LONG, jembatan: dari rumah Naya ke rumah Raka; Bu Lastri ikut-ikutan
      { ...peta([
        potong(1640, L('p7-j',
          pada(0, { clock: 'BULAN', from: 2, to: 3, dur: 300 }, cam([26, 84, 2.6], [25, 83, 1.75], 1560, 'Cubic.easeInOut'), { move: 'naya', to: 72, dur: 1200 }), pada(370, kw('BULAN *KETIGA*')), pada(1126, kw('TIDAK MAU *KALAH*')), lompat('lastri', 1180, 4))),
      ], {
        transition: 'hard', clock: 'BULAN 2', endPause: 0, camera: awalKam([[66, 82, 2.6], [64, 82, 1.75]]),
        actors: [{ id: 'naya', sprite: 'sl_naya', x: 62, y: 101, depth: 12, scale: 1.1, tenang: true }, { id: 'lastri', sprite: 'sl_lastri', x: 28, y: 101, depth: 12, scale: 1.1, tenang: true }], awal: [jadi('naya', 'sl_naya_papan_senang'), jadi('lastri', 'sl_lastri_bosan')],
      }), only: 'long' },
      { ...tempat('ruang', [
        lanjut(
          pada(1640, cam([100, 80, 2], [100, 66, 1.12], 2600)), pada(1700, { gerak: 'lastri', sudut: -4, dur: 220 }), pada(2100, { gerak: 'lastri', sudut: 4, dur: 220 }), pada(2600, { gerak: 'lastri', dur: 200 }),
          pada(3250, { pop: 'tumpuk' }, { gerak: 'lastri', dy: -3, dur: 120 }), pada(3400, { gerak: 'lastri', dur: 140 }), pada(3500, { gerak: 'tumpuk', sudut: 4, dur: 120 }), pada(3640, { gerak: 'tumpuk', dur: 160 }), pada(4290, kw('*MENGAJAR* DI RUMAH')), pada(4400, { gerak: 'lastri', sudut: 4, dur: 200 }), pada(4900, { gerak: 'lastri', sudut: -3, dur: 220 }),
          pada(5870, kw('10 MENIT *SAJA*'), { pop: 'ilu' }, jadi('lastri', 'sl_lastri_senang')), lompat('lastri', 5870, 4)),
        napas(350),
      ], {
        clock: 'BULAN 3', endPause: 0, camera: awalKam([[100, 77, 1.8], [100, 62, 1.02]]),
        props: [{ id: 'meja', sprite: 'sl_meja_belajar', x: 100, y: 107, scale: 1.5, depth: 14 }, { id: 'tumpuk', sprite: 'sl_buku_tumpuk', x: 118, y: 91, scale: 0.72, depth: 13.5, hidden: true }, { id: 'ilu', sprite: 'sl_ilustrasi', x: 116.5, y: 62, scale: 0.62, depth: 16, hidden: true }],
        actors: [{ id: 'lastri', sprite: 'sl_lastri', x: 96, y: 92, depth: 12, scale: 1.9, tenang: true }], awal: [jadi('lastri', 'sl_lastri_senang')],
      }), only: 'long' },
      // mencari nilai X: satu RT ikut, sampai magrib
      tempat('ruang', [
        L('p7-1',
          pada(0, { music: true }, cam([100, 80, 2], [100, 66, 1.14], 2300)), pada(600, { gerak: 'lastri', sudut: 4, dur: 240 }), pada(1000, { gerak: 'raka', sudut: -4, dur: 240 }), pada(1420, kw('CUMA *MENEMANI*'), { gerak: 'lastri', dy: -2, dur: 150 }), pada(1600, { gerak: 'lastri', dur: 160 }), pada(1900, { gerak: 'raka', sudut: 3, dur: 260 }),
          pada(2560, kw(''), { pop: 'soal' }, cam([100, 78, 2.4], [100, 70, 1.36], 520)), pada(2800, { gerak: 'soal', sudut: 2.5, dur: 200 }), pada(3100, { gerak: 'soal', sudut: -2, dur: 220 }), pada(3480, { gerak: 'soal', dy: 26, sx: 0.4, sy: 0.4, dur: 260 }, { hide: 'soal', dur: 260 }, cam([100, 76, 1.75], [100, 64, 0.97], 700)),
          [['ortu_a', 4190], ['ortu_b', 4560], ['ortu_c', 4880]].flatMap(([id, t]) => pada(t - 60, { show: id, dur: 60 }, { sfx: 'pop', vol: 0.35 }).concat(lompat(id, t, 6))), pada(4190, kw('*SATU RT* IKUT')), pada(5200, jadi('raka', 'sl_raka_lelah'), jadi('lastri', 'sl_lastri_lelah')),
          pada(5650, { ...kw('X = *?*'), besar: v(1.15, 1.9), ...v({ x: 0.88, y: 0.2 }, { y: 0.26 }) }), pada(5700, { gerak: 'ortu_a', sudut: 6, dur: 260 }, { gerak: 'ortu_b', sudut: -6, dur: 260 }), pada(6050, { gerak: 'ortu_c', sudut: 7, dur: 260 }, { gerak: 'raka', sudut: -6, dur: 260 }),
          pada(6300, { tint: 0.34, color: '#e8541e', dur: 700 }, { gerak: 'jM', sudut: 180, dur: 420, ease: 'Linear' }, { gerak: 'jJ', sudut: 26, dur: 850 }), pada(6720, { gerak: 'jM', sudut: 355, dur: 420, ease: 'Linear' }), pada(6750, { clock: 'MAGRIB' }),
          pada(7230, { sfx: 'buzz', vol: 0.5 }), pada(7470, { ...kw('TIDAK *KETEMU*') }, ...['ortu_a', 'ortu_b', 'ortu_c', 'raka', 'lastri'].map(id => jadi(id, `sl_${id}_nangis`)), { isak: ['ortu_a', 'ortu_b', 'ortu_c', 'raka', 'lastri'], sel: 1.3 }, { shake: 160, ...v({ kuat: 0.004 }, {}) }), pada(8200, { stiker: 'menyerah', at: v([0.86, 0.28], [0.76, 0.42]), size: 1, life: 1100 })),
        napas(600),
      ], {
        clock: 'BULAN 3', endPause: 0, camera: awalKam([[100, 78, 1.85], [100, 63, 1.03]]),
        props: [{ id: 'meja', sprite: 'sl_meja_belajar', x: 100, y: 107, scale: 1.5, depth: 14 }, { id: 'soal', sprite: 'sl_meja_soal', x: 100, y: 86, scale: 1.02, depth: 15, hidden: true }, ...jamDinding(170)],
        actors: [{ id: 'lastri', sprite: 'sl_lastri', x: 109, y: 91, depth: 12, scale: 1.7, face: 'left', tenang: true }, { id: 'raka', sprite: 'sl_raka', x: 88, y: 91, depth: 12.1, scale: 1.7, tenang: true }, { id: 'ortu_a', sprite: 'sl_ortu_a', x: 78, y: 82, depth: 10, scale: 1.6, hidden: true, tenang: true }, { id: 'ortu_b', sprite: 'sl_ortu_b', x: 99, y: 78, depth: 9.9, scale: 1.6, hidden: true, tenang: true }, { id: 'ortu_c', sprite: 'sl_ortu_c', x: 121, y: 82, depth: 10, scale: 1.6, hidden: true, face: 'left', tenang: true }], awal: [jadi('raka', 'sl_raka_bosan')],
      }),
      // Dodo bertanya dari sofa
      tempat('ruang', [
        potong(3300, L('p7-2',
          pada(0, cam([44, 60, 2.2], [40, 62, 1.42], 1500)), pada(420, { gerak: 'dodo', sudut: -5, dur: 200 }), lompat('dodo', 840, 5), pada(1210, kw('DODO *BERTANYA*')), pada(1500, { gerak: 'dodo', sudut: 4, dur: 200 }),
          pada(1880, kw(''), U('dodo', 'Bu, kenapa langit biru?', { lebar: 14, ukuran: 26 }), jadi('dodo', 'sl_dodo_duduk_angkat'), { gerak: 'dodo', dy: -3, dur: 130 }), pada(2030, { gerak: 'dodo', dur: 160 }), pada(2290, cam([42, 60, 2.4], [38, 57, 1.42], 700)), pada(2540, { gerak: 'dodo', sudut: -5, dur: 200 }), pada(2900, { gerak: 'dodo', sudut: 3, dur: 220 }))),
      ], {
        clock: 'BULAN 3', endPause: 0, camera: awalKam([[46, 62, 2], [42, 63, 1.28]]),
        actors: [{ id: 'dodo', sprite: 'sl_dodo', x: 40, y: 78, depth: 12, scale: 1.7, tenang: true }], awal: [jadi('dodo', 'sl_dodo_duduk')],
      }),
      tempat('ruang', [
        potong(5130, lanjut(
          pada(3300, cam([100, 66, 1.65], [100, 56, 1.24], 1800)), pada(3400, { gerak: 'muka', sudut: -3, dur: 300 }), pada(3880, { gerak: 'muka', sudut: 3, sy: 0.97, dur: 300 }),
          pada(4400, { swap: 'muka', to: 'sl_lastri_face_haru', dur: 0 }, { gerak: 'muka', dy: -2.5, sy: 1.04, dur: 160 }, { sfx: 'notif', vol: 0.3 }, { ...kw('BARU *SADAR*'), ...v({ y: 0.95 }, { y: 0.36 }) }), pada(4600, { gerak: 'muka', sudut: -2, dur: 260 }))),
      ], {
        clock: 'BULAN 3', endPause: 0, camera: awalKam([[100, 66, 1.55], [100, 54, 1.12]]),
        props: [{ id: 'muka', sprite: 'sl_lastri_face_lelah', x: 100, y: v(94, 112), scale: v(0.75, 0.88), depth: 14 }],
      }),
      tempat('ruang', [
        lanjut(
          pada(5140, cam([97, 73, 1.52], [96, 78, 0.9], 2300)), pada(5270, { ...kw('*GURU* DI SEKOLAH'), ...v({ y: 0.12 }, {}) }), DODO.flatMap((_, i) => pada(5180 + 2300 * (1 - (1 - i / 30) ** 1.35), { show: `d${i}`, dur: 30 }, { gerak: `d${i}`, sy: 1.12, dy: -2, dur: 70 }, ...(i % 6 ? [] : [{ sfx: 'pop', vol: 0.22 }]))),
          pada(6780, { ...kw('*30* DODO'), besar: 1.5, ...v({ y: 0.12 }, { y: 0.2 }) }, { pop: 'ilu' }), DODO.flatMap((_, i) => pada(7600 + (i % 5) * 40, { gerak: `d${i}`, dy: -4 - (i % 3), sudut: i % 2 ? 5 : -5, dur: 150 }).concat(pada(7790 + (i % 5) * 40, { gerak: `d${i}`, sy: 0.93, dur: 130 }), pada(8060 + (i % 4) * 50, { gerak: `d${i}`, dy: -5, sudut: i % 2 ? -5 : 5, dur: 150 }), pada(8230 + (i % 4) * 50, { gerak: `d${i}`, dur: 140 }), pada(8700 + (i % 5) * 45, { gerak: `d${i}`, dy: -4, sudut: i % 2 ? 4 : -4, dur: 150 }))),
          pada(8350, { ...kw('SETIAP *HARI*'), besar: 1.3, ...v({ y: 0.12 }, { y: 0.2 }) }), pada(9050, { sfx: 'buzz', vol: 0.5 })),
        ...DODO.map((_, i) => ({ gerak: `d${i}`, sy: 0.95, dur: 160 })), napas(550),
      ], {
        clock: 'BULAN 3', endPause: 0, camera: awalKam([[96, 72, 1.8], [96, 74, 1.15]]),
        props: [{ id: 'ilu', sprite: 'sl_ilustrasi', x: v(140, 96), y: v(60, 54), scale: 0.72, depth: 30, hidden: true }],
        actors: DODO.map(([x, y, s, k], i) => ({ id: `d${i}`, sprite: 'sl_dodo', x, y, scale: s, depth: 6 + y / 10, face: i % 2 ? 'left' : 'right', hidden: true, tenang: true })), awal: DODO.map(([, , , k], i) => jadi(`d${i}`, `sl_dodo_${k}`)),
      }),
      // besoknya: papan naik satu per satu, dari yang sopan sampai yang jujur
      tempat('gerbang_lama', [
        L('p7-3',
          pada(0, { music: true }, { move: 'lastri', to: v(40, 66), dur: 1300 }, { move: 'ortu_b', to: v(154, 126), dur: 1300 }, { move: 'andi', to: v(125, 112), dur: 1900 }, cam([97, 60, 1.15], [96, 60, 0.74], 1800)), pada(930, kw('GERBANG *PENUH*')), pada(1340, jadi('lastri', 'sl_lastri_bosan'), jadi('ortu_b', 'sl_ortu_b_bosan')),
          pada(1950, jadi('lastri', 'sl_lastri_demo'), { gerak: 'lastri', sy: 0.8, dur: 0 }, { sfx: 'pop', vol: 0.35 }), pada(1970, { gerak: 'lastri', sy: 1.05, dur: 150 }), pada(2130, { gerak: 'lastri', dur: 120 }), pada(2010, kw('PENUH *PAPAN*'), jadi('andi', 'sl_andi_lelah')),
          pada(2550, cam([51, 70, 1.9], [66, 58, 0.95], 800)), pada(3220, kw('YANG *SOPAN*')), pada(3880, { sorak: 'lastri', tinggi: 4, lama: 460 }), pada(3700, kw('')),
          pada(4820, { sorak: 'lastri', henti: true }, cam([141, 70, 1.9], [126, 58, 0.95], 780)), pada(5640, { face: 'ortu_b', dir: 'right' }, jadi('ortu_b', 'sl_ortu_b_demo'), { gerak: 'ortu_b', sy: 0.8, dur: 0 }, { sfx: 'pop', vol: 0.35 }), pada(5660, { gerak: 'ortu_b', sy: 1.05, dur: 150 }), pada(5820, { gerak: 'ortu_b', dur: 120 }), pada(5700, kw('YANG *JUJUR*')),
          pada(6380, kw(''), cam([98.5, 60, 1.1], [97, 58, 0.82], 380, 'Cubic.easeInOut')), pada(6500, { show: 'ortu_a', dur: 60 }, { gerak: 'ortu_a', dy: 26, sy: 0.8, dur: 0 }),
          pada(6660, { gerak: 'ortu_a', dy: -5, sy: 1.05, dur: 160, ease: 'Cubic.easeOut' }, { sfx: 'stamp', vol: 0.6 }), pada(6840, { gerak: 'ortu_a', dur: 90, ease: 'Quad.easeIn' }, { shake: 260, ...v({ kuat: 0.004 }, {}) }), pada(7000, { sorak: 'ortu_a', tinggi: 4, lama: 440 }, { sorak: ['lastri', 'ortu_b'], tinggi: 3, lama: 520 }), pada(7330, { gerak: 'andi', sudut: 7, sy: 0.94, dur: 300 })),
        napas(550),
      ], {
        transition: 'swipe', clock: 'BULAN 3', langit: 24, endPause: 0, camera: awalKam([[97, 60, 1.13], [96, 58, 0.72]]),
        actors: [demo('lastri', 'lastri', v(10, 40), v(98, 106), v(1.36, 1.5)), demo('ortu_b', 'ortu_b', v(184, 152), v(98, 106), v(1.36, 1.5), { face: 'left' }), demo('ortu_a', 'ortu_a_demo', 97, v(101, 112), v(1.42, 1.75), { hidden: true }), { ...demo('andi', 'andi', v(200, 150), v(104, 103), v(1.4, 1.4), { face: 'left' }), sprite: 'andi' }],
      }),
      // Pak Jaya dan spanduknya, lalu seseorang di barisan belakang
      tempat('gerbang_lama', [
        L('p7-4',
          pada(0, cam([96, 80, 2], [96, 88, 1.55], 1300)), pada(170, { tag: 'jaya', text: 'PAK JAYA', color: BIRU }, { sfx: 'pop', vol: 0.35 }), pada(560, { gerak: 'jaya', sudut: 3, dur: 200 }), pada(1300, { untag: 'jaya' }), pada(1450, jadi('jaya', 'sl_jaya_teriak'), { gerak: 'jaya', dy: -3, dur: 140 }, cam([96, 62, 1.6], [96, 57, 0.76], 420)), pada(1620, { gerak: 'jaya', dur: 160 }), pada(1900, { gerak: 'jaya', sudut: 4, dy: -2, dur: 150 }, { sfx: 'tick', vol: 0.3 }), pada(2150, { gerak: 'jaya', dur: 200 }),
          pada(2740, U('jaya', 'Setahun ya setahun.', { lebar: 11, ukuran: 26 }), { gerak: 'jaya', sudut: -3, sy: 1.04, dur: 130 }, cam([96, 72, 2], [96, 87.5, 1.5], 320, 'Cubic.easeOut')), pada(2900, { gerak: 'jaya', dur: 160 }), pada(3350, { gerak: 'jaya', dy: -2.5, dur: 120 }), pada(3480, { gerak: 'jaya', dur: 130 }),
          pada(3980, buang('jaya'), cam([115, 84, 2.6], [131, 92, 1.4], 900, 'Sine.easeInOut')), pada(4560, kw('BARISAN *BELAKANG*')), pada(4300, { gerak: 'ortu_c', sudut: 4, dur: 240 }), pada(4650, { gerak: 'ortu_b', sudut: -4, dur: 240 }),
          pada(5080, kw(''), cam([161, 82, 3], [161, 80.5, 1.75], 620, 'Cubic.easeInOut')), pada(5340, jadi('raka', 'sl_raka_peluk_lirik_ki'), { gerak: 'raka', dx: -0.7, sudut: -3, dur: 130 }), pada(5640, jadi('raka', 'sl_raka_peluk_lirik_ka'), { gerak: 'raka', dx: 0.7, sudut: 3, dur: 140 }),
          pada(5930, kw('*MEMELUK* SERAGAM'), jadi('raka', 'sl_raka_peluk_haru'), { gerak: 'raka', sx: 0.9, sy: 0.96, sudut: 2, dur: 160, ease: 'Back.easeOut' }), pada(6500, { gerak: 'raka', sudut: -2, dur: 300 }), pada(6500, { tint: 0.16, color: '#ffb02e', dur: 600 }),
          pada(7130, kw('')), pada(7560, U('raka', 'Dingin.', { ukuran: 30 }), jadi('raka', 'sl_raka_peluk_lirik_ki')), goyang('raka', 7560, 8, 2.6, 70)),
        { stiker: 'kangen', at: v([0.24, 0.32], [0.24, 0.44]), size: 1, life: 1500 }, { skorMini: [3, 3], ...v({}, { y: 100 }), naik: 0, bunyi: 'tick' }, { gerak: 'raka', sudut: -2, sx: 0.95, dur: 300 }, napas(900),
      ], {
        clock: 'BULAN 3', langit: 24, endPause: 0, camera: awalKam([[96, 72, 1.7], [96, 88, 1.35]]), 
        actors: [demo('jaya', 'jaya', 96, 97, 1.6), demo('ortu_c', 'ortu_c', 126, 100, 1.5, { face: 'left' }), demo('ortu_b', 'ortu_b', 142, 98, 1.5, { face: 'left' }), demo('raka', 'raka', 161, 97, 1.5)], awal: [jadi('raka', 'sl_raka_peluk_bosan'), jadi('ortu_c', 'sl_ortu_c_lelah'), jadi('ortu_b', 'sl_ortu_b_bosan')],
      }),
      // SHORT, penutup: tolong Bu Lastri
      tempat('ruang', [
        L('p7-o',
          pada(0, { music: true }, cam([100, 66, 2], [100, 66, 1.16], 3000)), pada(100, kw('BANTU *BU LASTRI*')), pada(300, { gerak: 'lastri', sudut: 5, dur: 260 }), pada(900, { gerak: 'lastri', sudut: -4, dur: 260 }), pada(1500, { gerak: 'lastri', dur: 220 }), pada(1300, { gerak: 'tumpuk', sudut: 5, dur: 200 }), pada(1600, { gerak: 'tumpuk', dur: 200 }),
          pada(2260, { ...kw('*X*'), besar: 1.5, ...v({}, { y: 0.24 }) }, { sfx: 'tick', vol: 0.3 }), pada(2610, { ...kw('*X* + 7'), besar: 1.5, ...v({}, { y: 0.24 }) }), pada(3680, { ...kw('*X* + 7 = 12'), besar: 1.35, ...v({}, { y: 0.24 }) }, { gerak: 'lastri', sudut: 5, dur: 260 }), pada(4500, { gerak: 'lastri', sudut: -4, sy: 0.96, dur: 260 }),
          pada(5000, { sfx: 'notif', vol: 0.5 }), pada(5380, { ...kw('X = *?*'), besar: 1.9, ...v({}, { y: 0.24 }) }, jadi('lastri', 'sl_lastri_panik')), lompat('lastri', 5380, 4), pada(5900, cam([100, 68, 2.3], [100, 66, 1.3], 900)),
          pada(6660, { ...kw('JELASKAN *PELAN-PELAN*'), ...v({}, { y: 0.9 }) }, jadi('lastri', 'sl_lastri_sendok'), { gerak: 'lastri', dy: -4, dur: 130 }), pada(6800, { gerak: 'lastri', dur: 140 }), pada(7220, { gerak: 'lastri', sudut: 5, dur: 190 }), pada(7490, { gerak: 'lastri', sudut: -5, dur: 190 }), pada(7760, { gerak: 'lastri', dur: 190 })),
        { gerak: 'lastri', dur: 200 }, napas(450),
      ], {
        only: 'short', transition: 'swipe', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[100, 64, 1.8], [100, 63, 1.05]]),
        props: [{ id: 'meja', sprite: 'sl_meja_belajar', x: 100, y: 107, scale: 1.5, depth: 14 }, { id: 'tumpuk', sprite: 'sl_buku_tumpuk', x: 119, y: 91, scale: 0.72, depth: 13.5 }],
        actors: [{ id: 'lastri', sprite: 'sl_lastri', x: 98, y: 92, depth: 12, scale: 1.9, tenang: true }], awal: [jadi('lastri', 'sl_lastri_lelah')],
      }),
    ] },


    // ======================= BAB 8 · CILOK YANG MENATAP BALIK (long + short) =======================
    { id: 'bab-8', title: 'Cilok yang menatap balik', scenes: [
      // SHORT, pembuka: Mang Ujang sendirian, lalu ciloknya membuka mata
      tempat('kantin_sepi', [
        potong(5900, L('p8-s',
          pada(0, cam([110, 76, 1.7], [109, 76, 1.12], 2600), { gerak: 'ujang', sudut: -4, dur: 500 }, { gerak: 'daun1', dx: -90, dy: 8, sudut: 300, dur: 2300, ease: 'Sine.easeInOut' }), pada(420, kw('*HAFAL* PESANAN')), pada(620, { gerak: 'ujang', sudut: 3, dur: 500 }), pada(1580, kw('PESANAN *SATU SEKOLAH*')), pada(1500, { gerak: 'ujang', dy: -1.5, dur: 260 }), pada(1850, { gerak: 'ujang', dur: 300 }),
          pada(2760, kw(''), { gerak: 'daun2', dx: -100, dy: 14, sudut: -320, dur: 2600, ease: 'Sine.easeInOut' }, { sfx: 'jangkrik', vol: 0.3 }), pada(2900, cam([110, 80, 2.1], [109, 80, 1.3], 2800)), pada(3000, jadi('ujang', 'sl_ujang_bosan')), pada(3740, { clock: 'BULAN 5' }, kw('*LIMA BULAN* SEPI')), pada(4130, { gerak: 'ujang', sudut: -4, dur: 400 }), pada(4900, { gerak: 'ujang', sudut: 3, dur: 420 }), pada(5300, { gerak: 'ujang', dy: 2, sy: 0.95, dur: 400 }))),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', langit: 24, endPause: 0, camera: awalKam([[110, 74, 1.5], [109, 74, 1]]),
        props: [{ id: 'gb', sprite: 'sl_gerobak', x: 110, y: 106, scale: 1.12, depth: 14 }, { id: 'daun1', sprite: 'sl_daun', x: 146, y: 108, scale: 1.5, depth: 18 }, { id: 'daun2', sprite: 'sl_daun', x: 152, y: 104, scale: 1.7, depth: 18 }],
        actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 109, y: 98, depth: 13, scale: 1.5, tenang: true }], awal: [jadi('ujang', 'sl_ujang_topang')],
      }),
      tempat('kantin_sepi', [
        lanjut(
          pada(5900, cam([100, 72, 1.9], [100, 74, 1.12], 1500)), pada(6000, { gerak: 'ujang', sudut: -4, dur: 260 }), pada(6500, { gerak: 'ujang', sudut: 3, dur: 300 }), pada(6840, kw('*CILOKNYA* SEKARANG...')), pada(7200, { gerak: 'ujang', dur: 200 }),
          pada(7450, { sfx: 'scratch', vol: 0.3 }), pada(7560, kw(''), ...TUMPUK.map((_, i) => ({ swap: `c${i}`, to: 'sl_cilok_menatap', dur: 0 })), cam([100, 80, 2.4], [100, 72, 1.27], 260, 'Cubic.easeOut')), pada(7620, ...TUMPUK.map((_, i) => ({ gerak: `c${i}`, sy: 1.08, dy: -1, dur: 120 }))), pada(7760, ...TUMPUK.map((_, i) => ({ gerak: `c${i}`, dur: 120 })), jadi('ujang', 'sl_ujang_panik'), { gerak: 'ujang', dy: -5, sy: 1.06, dur: 120 }), pada(7900, { gerak: 'ujang', dur: 140 }), goyang('ujang', 8080, 8, 2.5, 60)),
        napas(500),
      ], {
        only: 'short', clock: 'BULAN 5', langit: 24, endPause: 0, camera: awalKam([[100, 70, 1.7], [100, 71, 1.02]]),
        props: cilokTumpuk(), actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 101, y: 64, depth: 12, scale: 1.6, tenang: true }], awal: [jadi('ujang', 'sl_ujang_bosan')],
      }),
      // LONG, jembatan: dari gerbang tergembok ke kantin di seberangnya
      { ...peta([
        L('p8-j',
          pada(0, { clock: 'BULAN', from: 3, to: 5, dur: 500 }, cam([48, 66, 3], [45, 64, 1.9], 1700)), pada(90, { ...kw('DEMO ITU *GAGAL*'), ...v({ x: 0.72, y: 0.4 }, {}) }, { gerak: 'd1', sudut: 72, dur: 340, ease: 'Bounce.easeOut' }), pada(560, { gerak: 'd2', sudut: -66, dur: 340, ease: 'Bounce.easeOut' }, { sfx: 'buzz', vol: 0.35 }),
          pada(1460, kw('')), pada(1850, cam([44, 57, 4.4], [44, 59, 2.9], 520, 'Cubic.easeInOut')), pada(2290, kw('TETAP *DIGEMBOK*'), { shake: 120 }), pada(2350, { sfx: 'stamp', vol: 0.35 }),
          pada(2850, kw(''), cam([114, 63, 2.8], [113, 70, 1.8], 1400, 'Cubic.easeInOut')), pada(3340, kw('DI *SEBERANGNYA*')), pada(4040, kw('')), pada(4300, { tag: 'ujang', text: 'MANG UJANG', color: BIRU }, { sfx: 'pop', vol: 0.4 }, { gerak: 'ujang', dy: -3, dur: 130 }), pada(4430, { gerak: 'ujang', dur: 150 }), pada(4500, cam([114, 64, 3], [115, 72, 2.2], 2100)), pada(5080, { untag: 'ujang' }), pada(5100, { gerak: 'ujang', sudut: -4, dur: 300 }), pada(5860, kw('*TIDAK PERNAH* LIBUR'), { gerak: 'ujang', sudut: 4, dur: 300 }), pada(6300, { gerak: 'ujang', dur: 250 })),
        napas(350),
      ], {
        transition: 'hard', clock: 'BULAN 3', endPause: 0, camera: awalKam([[46, 70, 2.6], [45, 67, 1.6]]),
        props: [{ id: 'd1', sprite: 'sl_papan_demo_buka', x: 39, y: 78, scale: 0.4, depth: 9 }, { id: 'd2', sprite: 'sl_papan_demo_menyerah', x: 51, y: 79, scale: 0.4, depth: 9 }],
        actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 116, y: 80, depth: 12, scale: 0.95, tenang: true }], awal: [jadi('ujang', 'sl_ujang_bosan')],
      }), only: 'long' },
      // SEKOLAH: tiga pelanggan, tiga pesanan; lalu LIBUR: merebus untuk tidak ada siapa-siapa
      tempat('kantin', [
        potong(6780, L('p8-1',
          pada(0, { music: true }, { sisi: 'A' }, cam([108, 69, 1.46], [108, 78, 1.06], 1900), { move: 'raka', to: 88, dur: 700 }, { move: 'naya', to: 109, dur: 800 }, { move: 'bimo', to: 129, dur: 900 }), kepul(2, 100), pada(790, U('ujang', 'Yang biasa, ya?', { lebar: v(20, 12), ukuran: 26, ...v({ dy: -60 }, {}) }), { gerak: 'ujang', dy: -3, dur: 130 }), pada(930, { gerak: 'ujang', dur: 150 }), pada(1540, { gerak: 'ujang', sudut: 5, dur: 200 }), pada(1850, { gerak: 'ujang', dur: 200 }),
          pada(2350, { sisi: null }, buang('ujang'), cam([90, 86, 2.5], [89, 88, 1.5], 420)), pada(2360, { show: 'p1', dur: 60 }, { lempar: 'p1', to: 97, toY: 97, tinggi: 14, putar: 0, dur: 420 }), pada(2760, { sfx: 'coin', vol: 0.35 }), pada(2920, kw('RAKA: *PEDAS*'), jadi('raka', 'sl_raka_srg_panik'), { gerak: 'raka', dy: -4, dur: 120 }), pada(3050, { gerak: 'raka', dur: 140 }), goyang('raka', 3200, 4, 3, 60),
          pada(3560, kw(''), cam([109, 86, 2.5], [109, 88, 1.5], 380)), pada(3640, { show: 'p2', dur: 60 }, { lempar: 'p2', to: 118, toY: 97, tinggi: 14, putar: 0, dur: 420 }), pada(4040, { sfx: 'coin', vol: 0.3 }), pada(4150, kw('NAYA: *TANPA SAUS*'), jadi('naya', 'sl_naya_srg_senang'), { gerak: 'naya', sudut: 4, dur: 180 }), pada(4400, { gerak: 'naya', dur: 200 }), pada(4750, { gerak: 'naya', sudut: -3, dur: 200 }),
          pada(5060, kw(''), cam([129, 86, 2.5], [128, 88, 1.5], 380)), pada(5060, { show: 'p3', dur: 60 }, { lempar: 'p3', to: 137, toY: 97, tinggi: 14, putar: 0, dur: 400 }), pada(5260, { tag: 'bimo', text: 'BIMO', color: BIRU }, { sfx: 'pop', vol: 0.35 }), pada(5710, kw('*KUAH DOBEL*')), pada(6120, { show: 'p4', dur: 60 }, { lempar: 'p4', to: 122, toY: 95, tinggi: 14, putar: 0, dur: 360 }), pada(6170, jadi('bimo', 'sl_murid_c_senang'), { gerak: 'bimo', dy: -4, dur: 130 }), pada(6310, { gerak: 'bimo', dur: 150 }))),
      ], {
        clock: 'BULAN 5', langit: 24, endPause: 0, camera: awalKam([[108, 68, 1.4], [108, 76, 0.98]]),
        props: [{ id: 'gb', sprite: 'sl_gerobak', x: 110, y: 84, scale: 1.15, depth: 8 }, ...uap(2, 126, 46, 7), ...[1, 2, 3, 4].map(i => ({ id: `p${i}`, sprite: 'sl_cilok_plastik', x: [0, 97, 109, 125, 116][i], y: 74, scale: 0.9, depth: 16, hidden: true }))],
        actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 108, y: 77, depth: 7, scale: 1.45, tenang: true }, { id: 'raka', sprite: 'sl_raka_srg', x: 74, y: 106, depth: 12, scale: 1.5, tenang: true }, { id: 'naya', sprite: 'sl_naya_srg', x: 92, y: 107, depth: 12.1, scale: 1.5, tenang: true }, { id: 'bimo', sprite: 'sl_murid_c', x: 114, y: 106, depth: 12.2, scale: 1.5, tenang: true }], awal: [jadi('ujang', 'sl_ujang_senang')],
      }),
      tempat('kantin_sepi', [
        lanjut(
          pada(6780, { sisi: 'B', diam: true }, cam([112, 80, 2], [112, 79, 1.2], 2700)), kepul(3, 6900), pada(7100, { gerak: 'ujang', sudut: 5, dur: 260 }), pada(7430, { ...kw('TIAP *PAGI*'), ...v({ y: 0.95 }, {}) }, { gerak: 'ujang', sudut: -4, dur: 260 }), pada(7900, { gerak: 'ujang', sudut: 5, dur: 260 }), pada(8300, { gerak: 'ujang', dy: 2, dur: 200 }), pada(8900, { ...kw('TETAP *MEREBUS*'), ...v({ y: 0.95 }, {}) }, { gerak: 'ujang', sudut: -4, dur: 240 }), pada(9250, { gerak: 'ujang', dur: 200 }),
          pada(9560, kw(''), { sfx: 'jangkrik', vol: 0.3 }), pada(9800, { swap: 'ujang', to: 'sl_ujang_haru', dur: 0 }, { face: 'ujang', dir: 'right' }, { gerak: 'ujang', dx: 5, sudut: 6, dur: 220, ease: 'Back.easeOut' }), pada(9880, { ...kw('*SIAPA* TAHU'), ...v({ y: 0.95 }, {}) }, cam([126, 79, 1.9], [122, 76, 1.16], 800)), pada(10400, { gerak: 'daun1', dx: -60, dy: 6, sudut: 260, dur: 1500, ease: 'Sine.easeInOut' }), pada(10700, { gerak: 'ujang', dx: 2, dy: 1.5, sudut: 0, dur: 420 })),
        napas(650),
      ], {
        clock: 'BULAN 5', langit: 24, endPause: 0, camera: awalKam([[112, 76, 1.8], [112, 78, 1.08]]),
        props: [{ id: 'gb', sprite: 'sl_gerobak', x: 110, y: 104, scale: 1.15, depth: 14 }, ...uap(3, 126, 65, 13), { id: 'daun1', sprite: 'sl_daun', x: 156, y: 110, scale: 1.6, depth: 18 }], actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 108, y: 97, depth: 13, scale: 1.5, tenang: true }], awal: [jadi('ujang', 'sl_ujang_bosan')],
      }),
      // data BPS di pangkalan yang ramai, lalu pangkalan yang kosong
      tempat('pangkalan', [
        potong(6480, L('p8-2',
          pada(0, { sisi: 'A', diam: true }, { gerak: 'angkot', dx: -74, dur: 1000, ease: 'Cubic.easeOut' }, cam([114, 67, 1.42], [106, 70, 0.94], 1100)), pada(1000, { gerak: 'angkot', dx: -74, sy: 0.95, dur: 140 }), pada(1150, { gerak: 'angkot', dx: -74, dur: 160 }), pada(780, { pop: 'kartu' }, { sfx: 'pop', vol: 0.35 }),
          ...[1, 2, 3, 4].map((n, i) => pada(1840 + i * 145, { swap: 'kartu', to: `sl_biaya_${n}`, dur: 0 })), pada(2280, { gerak: 'kartu', sx: 1.05, sy: 1.05, dur: 130 }, { ...kw('HAMPIR *3/4*'), besar: v(1.05, 1.25), ...v({ x: 0.79, y: 0.9 }, {}) }), pada(2420, { gerak: 'kartu', dur: 160 }), pada(2650, { sfx: 'kaching', vol: 0.3 }), pada(3300, { gerak: 'angkot', dx: -74, dy: -2, dur: 140 }), pada(3440, { gerak: 'angkot', dx: -74, dur: 160 }), pada(4100, { gerak: 'angkot', dx: -74, dy: -2, dur: 140 }), pada(4240, { gerak: 'angkot', dx: -74, dur: 160 }), pada(4600, kw('')),
          pada(4700, { swap: 'kartu', to: 'sl_biaya_5', dur: 0 }, { pop: 'grb' }), ...[0, 1, 2, 3, 4, 5].map(i => pada(4840 + i * 190, { show: `k${i}`, dur: 30 }, { lempar: `k${i}`, to: i < 3 ? v(148, 88) + i * 3 : 102 + i * 5, toY: i < 3 ? 104 : 88, tinggi: 6, putar: 360, dur: 480 }).concat(pada(5300 + i * 190, { hide: `k${i}`, dur: 60 }))), pada(5300, { sfx: 'coin', vol: 0.28 }), pada(5770, { gerak: 'angkot', dx: -74, sy: 1.04, dur: 140 }, { sfx: 'coin', vol: 0.28 }), pada(5920, { gerak: 'angkot', dx: -74, dur: 160 }))),
      ], {
        clock: 'BULAN 5', langit: 24, endPause: 0, camera: awalKam([[114, 66, 1.36], [106, 70, 0.9]]),
        props: [{ id: 'angkot', sprite: 'sl_angkot_ramai', x: 182, y: 106, scale: 1.15, depth: 12 }, { id: 'grb', sprite: 'sl_gerobak', x: v(155, 94), y: v(107, 116), scale: v(0.85, 0.72), depth: 14, hidden: true }, { id: 'kartu', sprite: 'sl_biaya_0', x: 106, y: 66, scale: 1.13, depth: 15, hidden: true }, ...[0, 1, 2, 3, 4, 5].map(i => ({ id: `k${i}`, sprite: 'sl_koin', x: 84 + i * 9, y: 71, scale: 1.1, depth: 16, hidden: true }))],
      }),
      tempat('pangkalan_sepi', [
        lanjut(
          pada(6480, { sisi: 'B', diam: true }, cam([114, 74, 1.7], [105, 76, 0.98], 1700)), pada(6700, { gerak: 'sopir', sudut: -3, dur: 260 }), pada(7261, { ...kw('SEKOLAH *LIBUR*'), ...v({ x: 0.68, y: 0.95 }, {}) }), pada(7500, { gerak: 'sopir', sudut: 3, dur: 300 }), pada(8300, { gerak: 'sopir', dy: 1.5, sy: 0.97, dur: 260 }), pada(8660, { ...kw('PENUMPANG *ANGKOT*'), ...v({ x: 0.68, y: 0.95 }, {}) }), pada(9500, kw(''), { sisi: null }, cam([50, 65, 2.85], [48, 70, 1.42], 640, 'Cubic.easeInOut')),
          pada(10190, kw('*SEEKOR* AYAM'), { gerak: 'jago', sy: 1.12, dur: 180 }, { sfx: 'pop', vol: 0.35 }), pada(10380, { gerak: 'jago', dur: 220 }), pada(10800, { gerak: 'jago', sy: 1.08, dur: 280 }), pada(11080, { gerak: 'jago', dur: 200 }),
          pada(11080, kw(''), cam([68, 80, 1.9], [64, 74, 1.12], 300, 'Cubic.easeOut')), pada(11230, { face: 'sopir', dir: 'left' }, jadi('sopir', 'sl_sopir_bosan'), { gerak: 'sopir', sudut: -5, dur: 160 }), pada(11430, { ...kw('*TIDAK BAYAR*'), besar: 1.2, ...v({ x: 0.33 }, {}) }, { sfx: 'buzz', vol: 0.4 }), pada(11900, { stiker: 'gabut', at: v([0.72, 0.3], [0.78, 0.4]), size: 0.95, life: 1500 }, { gerak: 'jago', sy: 1.1, dur: 260 }), pada(12200, { gerak: 'jago', dur: 260 }, { gerak: 'sopir', dy: 1.5, dur: 240 })),
        napas(650),
      ], {
        clock: 'BULAN 5', langit: 24, endPause: 0, camera: awalKam([[116, 74, 1.6], [104, 76, 0.93]]),
        props: [{ id: 'angkot', sprite: 'sl_angkot', x: 124, y: 100, scale: 1.12, depth: 9 }],
        actors: [{ id: 'sopir', sprite: 'sl_sopir', x: 83, y: 105, depth: 13, scale: 1.55, tenang: true }, { id: 'jago', sprite: 'sl_jago', x: 45, y: 75.5, depth: 8, scale: 1.35, tenang: true }], awal: [jadi('sopir', 'sl_sopir_tunggu'), jadi('jago', 'sl_jago_tidur')],
      }),
      // tumpukan yang menatap balik, dan Andi yang tidak tahan
      tempat('kantin_sepi', [
        L('p8-3',
          pada(0, { music: true }, cam([100, 72, 1.52], [100, 72, 1], 1300)), ...[3, 4, 5].map((n, i) => pada(120 + i * 340, { pop: `c${n}` })), pada(300, { gerak: 'ujang', dy: 10, sudut: -4, dur: 200 }), pada(690, kw('*MENUMPUK*')), pada(700, { gerak: 'ujang', dy: 5, sudut: 4, dur: 200 }), pada(1200, kw(''), { gerak: 'ujang', dur: 160 }),
          pada(1530, { music: false }), pada(1650, ...TUMPUK.map((_, i) => ({ swap: `c${i}`, to: 'sl_cilok_menatap', dur: 0 })), cam([100, 82, 2.6], [100, 78, 1.36], 240, 'Cubic.easeOut')), pada(1700, ...TUMPUK.map((_, i) => ({ gerak: `c${i}`, sy: 1.08, dur: 110 }))), pada(1830, ...TUMPUK.map((_, i) => ({ gerak: `c${i}`, dur: 110 })), jadi('ujang', 'sl_ujang_panik')),
          pada(2560, { music: true }, cam([116, 71, 1.46], [109, 80, 0.98], 420), { move: 'andi', to: v(154, 124), dur: 480 }), pada(3050, { face: 'andi', dir: 'left' }, jadi('andi', 'sl_andi_panik')), pada(3150, { gerak: 'andi', dy: -4, dur: 120 }), pada(3280, { gerak: 'andi', dur: 130 }), pada(3750, U('andi', 'Sepuluh, Mang.', { lebar: 14, ukuran: 26 })), pada(3860, jadi('ujang', 'sl_ujang_haru')),
          ...Array.from({ length: 10 }, (_, i) => pada(4250 + i * 75, { show: `p${i}`, dur: 30 }, { gerak: `p${i}`, dy: -4, dur: 70 }).concat(pada(4330 + i * 75, { gerak: `p${i}`, dur: 90 }))), pada(4300, { sfx: 'pop', vol: 0.35 }, { pop: 'ilu' }), pada(4700, { sfx: 'pop', vol: 0.3 }), goyang('andi', 5000, 6, 2.5, 70), pada(5250, buang('andi'), { ...kw('TIDAK TAHAN *DITATAP*'), ...v({ y: 0.955 }, { y: 0.92 }) }), pada(5600, jadi('ujang', 'sl_ujang_senang'), { gerak: 'ujang', dy: -5, dur: 140 }), pada(5750, { gerak: 'ujang', dur: 160 })),
        { skorMini: [4, 3], ...v({}, { y: 100 }), naik: 0, bunyi: 'tick' }, { gerak: 'ujang', sudut: 5, dur: 200 }, { gerak: 'c5', sudut: 4, dur: 200 }, { wait: 300 }, { gerak: 'ujang', sudut: -4, dur: 200 }, { gerak: 'andi', dx: 3, sudut: 5, dur: 240 }, napas(900),
      ], {
        clock: 'BULAN 5', langit: 24, endPause: 0, camera: awalKam([[100, 72, 1.45], [100, 74, 0.96]]),
        props: [...cilokTumpuk(3), ...Array.from({ length: 10 }, (_, i) => ({ id: `p${i}`, sprite: 'sl_cilok_plastik', x: v(163, 86) + (i % 5) * v(3.4, 6), y: v(98, 113) + (i > 4 ? 6 : 0), scale: 0.85, depth: 25 + i / 10, hidden: true })), { id: 'ilu', sprite: 'sl_ilustrasi', x: v(152, 121), y: v(56, 49), scale: 0.6, depth: 22, hidden: true }],
        actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 100, y: 62, depth: 12, scale: 1.5, tenang: true }, { id: 'andi', sprite: 'andi', x: v(200, 156), y: v(104, 112), depth: 24, scale: 1.65, tenang: true }], awal: [{ gerak: 'ujang', dy: 15, dur: 0 }, jadi('ujang', 'sl_ujang_bosan')],
      }),
      // SHORT, penutup: siapa legenda sekolahmu
      tempat('kantin', [
        L('p8-o',
          pada(0, cam([110, 78, 1.9], [109, 79, 1.16], 1900), { gerak: 'ujang', sudut: 5, dur: 260 }), pada(60, kw('SIAPA *NAMANYA?*')), kepul(3, 100), pada(500, { gerak: 'ujang', sudut: -5, dur: 260 }), pada(1000, { gerak: 'ujang', dur: 200 }), pada(1970, kw('*LEGENDA* SEKOLAHMU')), lompat('ujang', 1970, 5), pada(2600, { gerak: 'ujang', sudut: 4, dur: 240 }),
          pada(3150, { sfx: 'notif', vol: 0.4 }), pada(3430, kw('SEBUT *DI SINI*'), { gerak: 'ujang', dur: 160 }), pada(4120, kw(''), { hide: 'gb', dur: 1 }, { hide: 'ujang', dur: 1 }, ...[0, 1, 2].map(i => ({ hide: `uap${i}`, dur: 1 }))), pada(4130, { show: 'muka', dur: 1 }, cam([100, 56, 2.1], [100, 56, 1.24], 1), { sfx: 'pop', vol: 0.35 }), pada(4160, { gerak: 'muka', dy: -3, dur: 120 }), pada(4290, { gerak: 'muka', dur: 140 }), pada(4700, { gerak: 'muka', sudut: -3, dur: 260 }), pada(5060, { gerak: 'muka', sudut: 3, dur: 260 }),
          pada(5480, { swap: 'muka', to: 'sl_ujang_face_senang', dur: 0 }, { gerak: 'muka', dy: -3, sy: 1.05, dur: 140 }, { ...kw('MASIH *HAFAL!*'), ...v({}, { y: 0.34 }) }), pada(5640, { gerak: 'muka', dur: 160 }), pada(5950, { gerak: 'muka', sudut: -3, dur: 220 }), pada(6250, { gerak: 'muka', sudut: 2, dur: 220 })),
        { gerak: 'muka', dy: -2, dur: 200 }, napas(550),
      ], {
        only: 'short', transition: 'swipe', clock: 'LIBUR 1 TAHUN', langit: 24, endPause: 0, camera: awalKam([[110, 76, 1.7], [109, 77, 1.04]]),
        props: [{ id: 'gb', sprite: 'sl_gerobak', x: 110, y: 104, scale: 1.12, depth: 14 }, ...uap(3, 126, 66, 13), { id: 'muka', sprite: 'sl_ujang_face_haru', x: 100, y: v(94, 112), scale: v(0.75, 0.88), depth: 20, hidden: true }],
        actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 109, y: 96, depth: 13, scale: 1.5, tenang: true }], awal: [jadi('ujang', 'sl_ujang_senang')],
      }),
    ] },


    // ======================= BAB 9 · CUMA NYOBA (long + short) =======================
    // Bab paling sepi: musik tipis (opsi `tipis`), gerak kecil dan pelan, tanpa stiker kecuali penutup short.
    { id: 'bab-9', title: 'Cuma nyoba', scenes: [
      // SHORT, pembuka: si paling susah bangun ketahuan berseragam
      tempat('kamar_gantungan', [
        potong(1640, L('p9-s',
          pada(0, { music: true, tipis: 0.55 }, { tag: 'raka', text: 'RAKA, 16', color: BIRU }, cam([42, 70, 2.1], [40, 70, 1.36], 1600), { gerak: 'raka', sy: 1.06, dur: 420 }), pada(440, { gerak: 'raka', dur: 420 }), pada(660, kw('SUSAH *BANGUN*')), pada(900, { gerak: 'raka', sudut: -2, sy: 1.05, dur: 380 }), pada(1290, { gerak: 'raka', dur: 300 }))),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[42, 72, 1.8], [40, 72, 1.18]]),
        props: [SELIMUT(37)], actors: [{ id: 'raka', sprite: 'sl_raka', x: 37, y: 76.8, depth: 12, tenang: true }], awal: [jadi('raka', 'sl_raka_tidur')],
      }),
      tempat('kamar_gantungan', [
        lanjut(
          pada(1640, cam([136, 34, 2.4], [137, 36, 1.62], 900)), pada(1750, kw('')), pada(2400, kw('*KETAHUAN...*')), pada(2560, { gerak: 'raka', dur: 0 }), pada(3080, kw(''), cam([150, 74, 1.9], [150, 76, 1.02], 240, 'Cubic.easeInOut')),
          pada(3120, { sfx: 'stamp', vol: 0.5 }), pada(3250, kw('SERAGAM *LENGKAP*'), jadi('raka', 'sl_raka_srg_panik'), jadi('dodo', 'sl_dodo_panik'), { gerak: 'raka', dy: -5, sy: 1.06, dur: 120 }, { gerak: 'dodo', dy: -4, dur: 130 }), pada(3390, { gerak: 'raka', dur: 140 }, { gerak: 'dodo', dur: 140 }), pada(3800, { gerak: 'dodo', dx: -2, sudut: -5, dur: 260 }), pada(4150, kw('')),
          pada(4500, { face: 'raka', dir: 'left' }, { gerak: 'raka', sudut: -4, dur: 240 }), pada(5240, kw('PADAHAL *MASIH LIBUR*'), jadi('dodo', 'sl_dodo')), pada(5400, { gerak: 'dodo', dx: 0, sudut: 5, dur: 260 }), pada(6040, { clock: 'BULAN 7' }, { face: 'raka', dir: 'right' }), pada(6300, { sfx: 'notif', vol: 0.3 }), pada(6490, { ...kw('MASIH *5 BULAN*'), besar: 1.15 }, { gerak: 'raka', sudut: 4, sy: 0.96, dur: 240 }), pada(6900, { gerak: 'dodo', dx: 0, sudut: -4, dur: 220 })),
        { gerak: 'raka', sudut: -3, dur: 260 }, napas(320),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[136, 30, 2.2], [137, 33, 1.5]]),
        actors: [{ id: 'raka', sprite: 'sl_raka_srg', x: 138, y: 98, depth: 12, scale: 1.75, tenang: true }, { id: 'dodo', sprite: 'sl_dodo', x: 168, y: 98, depth: 12.1, scale: 1.65, face: 'left', tenang: true }],
      }),
      // LONG, jembatan: peta redup, kamar, lemari, kilas hari demo
      { ...peta([
        potong(1060, L('p9-j',
          pada(0, { music: true, tipis: 0.5 }, { clock: 'BULAN', from: 5, to: 7, dur: 420 }, { sfx: 'jangkrik', vol: 0.4 }, cam([28, 82, 2.8], [28, 82, 1.7], 1060, 'Sine.easeInOut')), pada(390, kw('BULAN *KETUJUH*')))),
      ], { transition: 'hard', clock: 'BULAN 5', endPause: 0, camera: awalKam([[48, 78, 2.2], [48, 78, 1.35]]), awal: [{ tint: 0.42, color: '#1f2a55', dur: 0 }] }), only: 'long' },
      { ...tempat('kamar', [
        potong(5440, lanjut(
          pada(1060, cam([42, 70, 2.1], [40, 70, 1.38], 2000)), pada(1170, kw('REBAHAN *TERUS*')), pada(1500, { gerak: 'raka', sudut: -2.5, dur: 420 }), pada(2100, { gerak: 'raka', sy: 0.93, dur: 420 }), pada(2440, kw('SUDAH *HAMBAR*')), pada(2650, { gerak: 'raka', dur: 300 }), pada(3120, kw(''), cam([134, 40, 2.4], [136, 38, 1.5], 1050, 'Cubic.easeInOut')), pada(4150, kw('*LEMARI* ITU')), pada(4500, cam([136, 30, 2.8], [136, 31, 1.75], 1000)))),
      ], {
        clock: 'BULAN 7', endPause: 0, camera: awalKam([[42, 72, 1.8], [40, 72, 1.2]]), actors: [{ id: 'raka', sprite: 'sl_raka', x: 38.4, y: 76.8, depth: 12, tenang: true }], awal: [jadi('raka', 'sl_raka_rebahan_bosan')],
      }), only: 'long' },
      { ...tempat('gerbang_lama', [
        lanjut(pada(5440, cam([161, 82, 2.8], [161, 80.5, 1.8], 1500)), pada(5930, kw('HARI *DEMO*')), pada(5700, { gerak: 'raka', sx: 0.95, sudut: -2, dur: 400 }), pada(6350, { gerak: 'raka', dur: 400 })),
        napas(250),
      ], {
        clock: 'BULAN 3', langit: 24, endPause: 0, camera: awalKam([[161, 82, 2.4], [161, 80.5, 1.6]]), actors: [demo('raka', 'raka', 161, 97, 1.5)], awal: [jadi('raka', 'sl_raka_peluk_haru'), { tint: 0.3, color: '#c98a3a', dur: 0 }],
      }), only: 'long' },
      // pelan-pelan, lalu ketahuan
      tempat('kamar_gantungan', [
        L('p9-1',
          pada(0, { music: true, tipis: 0.45 }, cam([138, 81, 2.05], [136, 76, 1.36], 2200)), pada(440, { gerak: 'raka', sy: 1.03, sudut: 2, dur: 500 }), pada(810, kw('*SERAGAMNYA*')), pada(1050, { gerak: 'raka', sudut: -2, dur: 500 }), pada(1420, kw('PELAN-*PELAN*')), pada(1700, { gerak: 'raka', dur: 400 }),
          pada(2300, kw(''), cam([143, 79.5, 1.95], [152, 76, 1.04], 750)), pada(2650, { move: 'dodo', to: 169, dur: 520 }), pada(3150, { sfx: 'pop', vol: 0.3 }, { gerak: 'raka', sudut: 2, dur: 200 }), pada(3650, { face: 'raka', dir: 'right' }), pada(4150, U('dodo', 'Kak? Kok pakai seragam?', { lebar: 12, ukuran: 25 }), { gerak: 'dodo', dy: -2, dur: 150 }), pada(4300, { gerak: 'dodo', dur: 160 }), pada(4920, { gerak: 'dodo', sudut: -5, dur: 260 }),
          pada(5430, buang('dodo')), pada(5820, U('raka', 'Cuma nyoba.', { ukuran: 28 }), jadi('raka', 'sl_raka_srg_panik'), { gerak: 'raka', dy: -3, dur: 120 }), pada(5960, { gerak: 'raka', dur: 150 }), pada(6350, { gerak: 'raka', dx: -1.5, sudut: -3, dur: 260 })),
        { gerak: 'dodo', sudut: 4, dur: 300 }, napas(700),
      ], {
        clock: 'BULAN 7', endPause: 0, camera: awalKam([[138, 77, 1.85], [136, 68, 1.2]]),
        actors: [{ id: 'raka', sprite: 'sl_raka_srg', x: 137, y: 98, depth: 12, scale: 1.75, face: 'left', tenang: true }, { id: 'dodo', sprite: 'sl_dodo', x: 198, y: 98, depth: 12.1, scale: 1.65, face: 'left', tenang: true }],
      }),
      // buku PR dari planet lain
      tempat('kamar_gantungan', [
        L('p9-2',
          pada(0, cam([99, 78, 2], [99, 78, 1.22], 2200), { gerak: 'buku', dy: -7, dur: 260, ease: 'Quad.easeOut' }), pada(280, { gerak: 'buku', dur: 240, ease: 'Quad.easeIn' }), pada(540, ...[0, 1, 2].map(i => ({ show: `debu${i}`, dur: 60 })), ...[0, 1, 2].map(i => ({ gerak: `debu${i}`, dx: (i - 1) * 12, dy: -7, sx: 1.5, sy: 1.5, dur: 900, ease: 'Quad.easeOut' }))), pada(560, { sfx: 'pop', vol: 0.25 }), pada(950, ...[0, 1, 2].map(i => ({ hide: `debu${i}`, dur: 450 }))), pada(1230, kw('BUKU *PR*')), pada(1500, { gerak: 'raka', sudut: 3, dur: 300 }), pada(2000, { gerak: 'raka', dur: 300 }), pada(2150, kw('')),
          pada(2400, { ...kw('7 X 8 = *?*'), besar: v(0.88, 1.35), ...v({ x: 0.805, y: 0.24 }, { y: 0.24 }) }), pada(3310, { gerak: 'raka', sudut: -3, dur: 260 }), pada(3500, cam([99, 76, 2.3], [99, 77, 1.36], 2600)),
          pada(4000, { sfx: 'scratch', vol: 0.18 }), pada(4490, { ...kw('X 7 ? 8 *=*'), besar: v(0.88, 1.35), ...v({ x: 0.805, y: 0.24 }, { y: 0.24 }) }, jadi('raka', 'sl_raka_srg_lelah')), pada(4900, { ...kw('Y / 8 : *X* 7'), besar: v(0.88, 1.35), ...v({ x: 0.805, y: 0.24 }, { y: 0.24 }) }, { gerak: 'raka', sudut: 4, dur: 260 }), pada(5290, { ...kw('? Q : 7 *Z* /'), besar: v(0.88, 1.35), ...v({ x: 0.805, y: 0.24 }, { y: 0.24 }) }), pada(5630, { ...kw('/ ? X *?* : ='), besar: v(0.88, 1.35), ...v({ x: 0.805, y: 0.24 }, { y: 0.24 }) }, { gerak: 'raka', sudut: -3, dy: 1, dur: 300 }), pada(6000, kw('BAHASA *PLANET LAIN*'))),
        { gerak: 'raka', dy: 2, sy: 0.96, dur: 320 }, napas(550),
      ], {
        clock: 'BULAN 7', endPause: 0, camera: awalKam([[99, 74, 1.7], [99, 74, 1.06]]),
        props: [{ id: 'meja', sprite: 'sl_meja', x: 99, y: 120, scale: 2.3, depth: 13 }, { id: 'buku', sprite: 'sl_buku_buka', x: 99, y: 100, scale: 1.45, depth: 14 }, ...[0, 1, 2].map(i => ({ id: `debu${i}`, sprite: 'puff', x: 99 + (i - 1) * 9, y: 98, scale: 0.7, depth: 15, alpha: 0.7, hidden: true }))],
        actors: [{ id: 'raka', sprite: 'sl_raka_srg', x: 99, y: 86, depth: 12, scale: 1.85, tenang: true }], awal: [jadi('raka', 'sl_raka_srg_bosan')],
      }),
      // pernah terjadi sungguhan: kelas kosong setinggi meja; papan tulis TIDAK masuk bingkai
      tempat('kelas_debu', [
        L('p9-3',
          pada(0, { music: true, tipis: 0.16 }, cam([84, 96, 2.2], [102, 96, 1.36], 3900, 'Linear')), pada(1040, kw('PERNAH *TERJADI*')), pada(2000, kw('')), pada(3360, kw('SAAT *PANDEMI*')), pada(3920, kw(''), cam([118, 96, 2.2], [106, 96, 1.36], 5200, 'Sine.easeOut')),
          pada(4080, { show: 'kartu', dur: 320 }), pada(5740, kw('MURID KELAS 4 *SD*')), pada(6750, kw('*TERTINGGAL*')), pada(8180, { ...kw('TERTINGGAL *±11 BULAN*') })),
        napas(900),
      ], {
        endPause: 0, camera: awalKam([[60, 96, 2.2], [62, 96, 1.36]]),
        props: [[44, 92], [78, 92], [112, 92], [146, 92], [28, 122], [66, 122], [104, 122], [142, 122], [178, 122]].map(([x, y], i) => ({ sprite: 'sl_meja_debu', x, y, scale: i < 4 ? 1.25 : 1.6, depth: 6 + y / 10 })).concat([{ id: 'kartu', sprite: 'sl_kartu_bank', x: v(118, 104), y: v(80, 88), scale: 0.86, depth: 30, hidden: true }]),
      }),
      // Raka dan Bimo di depan warnet
      peta([
        L('p9-4',
          pada(0, { music: true, tipis: 0.45 }, cam([146, 34, 3], [146, 46, 1.75], 1500), { move: 'raka', to: 160, dur: 3000 }), pada(620, { ...kw('RAKA *KANGEN*'), ...v({ y: 0.68 }, {}) }), pada(1650, kw(''), cam([166, 30, 3.2], [168, 42, 1.85], 700)), pada(2160, { tag: 'bimo', text: 'BIMO', color: BIRU }), pada(3170, { ...kw('*TEMAN* SEBANGKU'), ...v({ x: 0.77, besar: 0.82 }, {}) }), pada(3300, { gerak: 'bimo', sudut: 2, dur: 400 }), pada(4000, { gerak: 'bimo', dur: 400 }), pada(4350, kw(''), { untag: 'bimo' }),
          pada(5500, { face: 'bimo', dir: 'right' }, { gerak: 'bimo', dx: 1, sudut: 3, dur: 420 }), pada(5840, { ...kw('JAGA *WARNET*'), ...v({ x: 0.77, besar: 0.82 }, {}) }), pada(6670, { ...kw('*MEMBANTU* IBUNYA'), ...v({ x: 0.77, besar: 0.8 }, {}) }, { gerak: 'bimo', dx: 0, dur: 420 }), pada(7200, { face: 'bimo', dir: 'left' }), pada(7750, kw('')),
          pada(7900, { music: false, tipis: 1 }, cam([166, 29, 3.6], [169.5, 38, 2.08], 2200, 'Sine.easeInOut')), pada(8690, jadi('bimo', 'sl_murid_c_main_haru')), pada(9060, { gerak: 'bimo', sy: 0.975, dur: 600 }), pada(10030, U('bimo', 'Kayaknya aku tidak balik sekolah lagi.', { lebar: v(20, 14), ukuran: 25 })), pada(10930, { gerak: 'bimo', sudut: -2, dur: 500 }), pada(11830, jadi('raka', 'sl_raka_srg_haru'))),
        { sfx: 'sepi', vol: 0.1 }, napas(450), buang('bimo'), { ...cam([158, 32, 2.7], [166, 40, 1.42], 1800, 'Sine.easeInOut') }, { gerak: 'raka', dx: -2, sy: 0.975, dur: 700, ease: 'Sine.easeInOut' }, { gerak: 'bimo', sudut: 0, dur: 500 }, { skorMini: [5, 3], ...v({}, { y: 100 }), naik: 0, bunyi: false }, napas(1500),
      ], {
        clock: 'BULAN 7', endPause: 0, camera: awalKam([[128, 38, 2.8], [128, 50, 1.6]]), awal: [{ tint: 0.2, color: '#c86a3a', dur: 0 }, jadi('bimo', 'sl_murid_c_main')],
        actors: [{ id: 'raka', sprite: 'sl_raka_srg', x: 122, y: 38, depth: 12, scale: 0.85, tenang: true }, { id: 'bimo', sprite: 'sl_murid_c_main', x: 179, y: 38, depth: 12.1, scale: 0.85, face: 'left', tenang: true }],
      }),
      // SHORT, penutup: dua meja, satu kosong
      tempat('kelas_debu', [
        L('p9-o',
          pada(0, { music: true, tipis: 0.5 }, cam([96, 94, 2.2], [96, 96, 1.34], 3600)), pada(200, { gerak: 'raka', sudut: 2, dur: 400 }), pada(1170, kw('KIRIM *SATU KATA*')), pada(1500, { gerak: 'raka', sudut: -2, dur: 500 }), pada(2100, { gerak: 'raka', dur: 400 }), pada(2620, kw('TEMAN SEBANGKU *PERTAMAMU*')), pada(4060, kw('')),
          pada(4500, { face: 'raka', dir: 'right' }, { gerak: 'raka', dx: 1.5, sudut: 3, dur: 420 }), pada(4880, jadi('raka', 'sl_raka_srg_duduk_haru')), pada(5000, kw('SUDAH *LAMA*')), pada(5750, kw('')), pada(6060, U('raka', 'Oi.', { ukuran: 32 }), { gerak: 'raka', dx: 1.5, dy: -2, dur: 160 }), pada(6230, { gerak: 'raka', dx: 1.5, dur: 200 })),
        { stiker: 'kangen', at: v([0.66, 0.36], [0.72, 0.4]), size: 1, life: 1000 }, napas(620),
      ], {
        only: 'short', transition: 'swipe', clock: 'LIBUR 1 TAHUN', endPause: 0, camera: awalKam([[96, 94, 2], [96, 96, 1.24]]),
        props: [{ id: 'k1', sprite: 'sl_kursi', x: 84, y: 107, scale: 1.7, depth: 11 }, { id: 'k2', sprite: 'sl_kursi', x: 109, y: 107, scale: 1.7, depth: 11 }, { id: 'm1', sprite: 'sl_meja', x: 84, y: 116, scale: 1.12, depth: 14 }, { id: 'm2', sprite: 'sl_meja_debu', x: 109, y: 116, scale: 1.12, depth: 14 }],
        actors: [{ id: 'raka', sprite: 'sl_raka_srg', x: 84, y: 102, depth: 12, scale: 1.6, tenang: true }], awal: [jadi('raka', 'sl_raka_srg_duduk')],
      }),
    ] },


    // ======================= BAB 10 · CUMA LEWAT (long + short) =======================
    { id: 'bab-10', title: 'Cuma lewat', scenes: [
      // SHORT, pembuka: gerbang digembok, tetapi ada yang memanjat ke DALAM
      tempat('gerbang_lama', [
        potong(5700, L('p10-s',
          pada(0, { music: true, tipis: 1 }, cam([96, 62, 1.5], [96, 58, 0.86], 2300), kw('SEKOLAH INI *LIBUR*'), { gerak: 'daun1', dx: -84, dy: 6, sudut: 320, dur: 2100, ease: 'Sine.easeInOut' }), pada(1040, { gerak: 'daun2', dx: 80, dy: 9, sudut: -300, dur: 2000, ease: 'Sine.easeInOut' }), pada(1700, kw('')),
          pada(2060, cam([96, 66, 4], [96, 67, 2.3], 420, 'Cubic.easeInOut')), pada(2430, { shake: 130 }, { sfx: 'stamp', vol: 0.4 }, kw('*DIGEMBOK*')),
          pada(3200, kw(''), cam([96, 66, 1.5], [96, 64, 0.8], 560, 'Cubic.easeInOut')), pada(3480, { show: 'ma', dur: 60 }, { show: 'mb', dur: 60 }), naikPagar('ma', 'murid_a', 3520, 13, 8, 260), naikPagar('mb', 'murid_b', 3650, 13, 8, 260), pada(4180, kw('DIAM-*DIAM*')), pada(4700, kw('*MEMANJAT* PAGAR')))),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', langit: 24, endPause: 0, camera: awalKam([[96, 56, 1.3], [96, 54, 0.76]]),
        props: [{ id: 'daun1', sprite: 'sl_daun', x: 142, y: 84, scale: 1.7, depth: 18 }, { id: 'daun2', sprite: 'sl_daun', x: 50, y: 90, scale: 1.8, depth: 18 }],
        actors: [demo('ma', 'murid_a', 71, 88, 1.45, { hidden: true }), demo('mb', 'murid_b', 121, 88, 1.45, { hidden: true, face: 'left' })], awal: [SORE, jadi('ma', 'sl_murid_a_panjat_0'), jadi('mb', 'sl_murid_b_panjat_0')],
      }),
      tempat('gerbang_lama', [
        lanjut(
          pada(5700, cam([34, 52, 2.4], [34, 54, 1.42], 900, 'Cubic.easeOut')), pada(5740, { gerak: 'mb', dy: -2.5, sudut: -4, dur: 160 }), pada(5920, { gerak: 'mb', sudut: 4, dur: 200 }), pada(6130, { ...kw('MEREKA MAU *MASUK*'), besar: 1.1 }, { sfx: 'pop', vol: 0.3 }, { gerak: 'mb', dy: -3, sudut: 7, sy: 1.05, dur: 170, ease: 'Back.easeOut' }), pada(6420, { gerak: 'mb', sudut: 3, dur: 200 })),
        { gerak: 'mb', sudut: -3, dy: -1, dur: 260 }, napas(480),
      ], {
        only: 'short', clock: 'LIBUR 1 TAHUN', langit: 24, endPause: 0, camera: awalKam([[34, 54, 2], [34, 57, 1.16]]),
        actors: [demo('mb', 'murid_b', 34, 65, 1.5)], awal: [SORE, jadi('mb', 'sl_murid_b_panjat_atas')],
      }),
      // LONG, jembatan: Raka mengendap dari rumah, dan pagarnya sudah ditempati
      { ...peta([
        potong(3760, L('p10-j',
          pada(0, { music: true, tipis: 1 }, { clock: 'BULAN', from: 7, to: 9, dur: 520 }, { sfx: 'tick', vol: 0.3 }, cam([32, 88, 3], [32, 92, 1.72], 1100)), pada(60, kw('BULAN *KESEMBILAN*')), pada(1130, { tag: 'raka', text: 'RAKA', color: BIRU }, kw('')), pada(1250, { move: 'raka', to: 45, toY: 101, dur: 640 }), pada(1900, { face: 'raka', dir: 'left' }, { gerak: 'raka', sy: 0.9, dur: 130 }), pada(2080, { face: 'raka', dir: 'right' }, { gerak: 'raka', dur: 130 }, { untag: 'raka' }), pada(2250, { move: 'raka', to: 45, toY: 78, dur: 950 }, cam([42, 70, 3.2], [43, 70, 1.8], 1300)), pada(2560, kw('LENGKAP *SERAGAM*')), pada(3300, { gerak: 'raka', sy: 0.88, dur: 160 }))),
      ], { transition: 'hard', clock: 'BULAN 7', endPause: 0, camera: awalKam([[28, 88, 2.6], [28, 88, 1.5]]), actors: [{ id: 'raka', sprite: 'sl_raka_srg', x: 25, y: 100, depth: 12, scale: 0.85, tenang: true }], awal: [SORE] }), only: 'long' },
      { ...tempat('gerbang_lama', [
        lanjut(
          pada(3760, cam([26, 90.4, 3.1], [21.5, 86.5, 2], 700)), naikPagar('raka', 'raka_srg', 3860, v(8, 12), 6, 250), pada(4550, kw('*PAGARNYA*')), pada(5080, kw('SUDAH *ADA YANG...*')), pada(5620, cam([46, 62, 2.1], [34, 58, 1.3], 300, 'Cubic.easeInOut')),
          pada(5800, { sfx: 'notif', vol: 0.35 }, kw(''), jadi('raka', 'sl_raka_srg_panik'), { gerak: 'raka', dy: v(-17, -11), sudut: -5, dur: 120 }, { gerak: 'naya', dy: -4, sy: 1.06, dur: 120 }), pada(5930, { gerak: 'naya', dur: 150 }), pada(6100, { gerak: 'raka', dy: v(-17, -11), sudut: 3, dur: 200 })),
        { gerak: 'naya', sudut: -4, dur: 200 }, napas(450),
      ], {
        clock: 'BULAN 9', langit: 24, endPause: 0, camera: awalKam([[26, 90.4, 3.1], [21.5, 88, 1.9]]),
        actors: [demo('raka', 'raka_srg', 21, v(106, 98), 1.45), demo('naya', 'naya_srg', 42, 65, 1.45, { face: 'left' })], awal: [SORE, jadi('raka', 'sl_raka_srg_panjat_0'), jadi('naya', 'sl_naya_srg_panjat_atas_panik')],
      }), only: 'long' },
      // dulu: dipanjat untuk bolos, menghadap ke luar. Sekarang: si ranking satu, menghadap ke dalam
      tempat('gerbang_gembok', [
        potong(2620, L('p10-1',
          pada(0, { sisi: 'A' }, { music: true }, cam([34, 58, 2.1], [34, 60, 1.26], 1700), { gerak: 'ma', sudut: -5, dur: 260 }), pada(420, { gerak: 'ma', sudut: 5, dur: 260 }), pada(500, kw('PAGAR *DIPANJAT*')), pada(1250, { gerak: 'ma', sudut: -8, dy: -2, dur: 200 }), pada(1700, kw('UNTUK *BOLOS*'), jadi('ma', 'sl_murid_a_lari'), { move: 'ma', to: 16, toY: 92, dur: 420 }, { sfx: 'pop', vol: 0.3 }), pada(2130, jadi('ma', 'sl_murid_a_lari'), { move: 'ma', to: -12, dur: 480 }))),
      ], {
        clock: 'DULU', langit: 24, endPause: 0, camera: awalKam([[34, 56, 1.9], [34, 59, 1.12]]),
        actors: [demo('ma', 'murid_a', 34, 65, 1.5, { face: 'left' })], awal: [jadi('ma', 'sl_murid_a_panjat_atas')],
      }),
      tempat('gerbang_lama', [
        lanjut(
          pada(2620, { sisi: 'B', diam: true }, cam([40, 51, 2.45], [36, 55, 1.6], 1500), { gerak: 'naya', sudut: -3, dur: 240 }), pada(3200, kw('YANG DI *ATASNYA*')), pada(3880, kw(''), { tag: 'naya', text: 'NAYA', color: TEAL }, { sfx: 'pop', vol: 0.35 }, { gerak: 'naya', sudut: 4, dur: 200 }), pada(4660, { untag: 'naya' }, kw('SI *RANKING SATU*'), { gerak: 'naya', dy: -2, dur: 160 }), pada(4900, { gerak: 'naya', dur: 200 }), pada(5500, kw(''), { sisi: null }), pada(5700, { face: 'naya', dir: 'left' }, { gerak: 'naya', sudut: -4, dur: 180 }), pada(6050, { face: 'naya', dir: 'right' }, { gerak: 'naya', dur: 180 }), pada(6330, U('naya', 'Cuma lewat.', { lebar: 12, ukuran: 28 }), { gerak: 'naya', dy: -2.5, dur: 130 }), pada(6480, { gerak: 'naya', dur: 160 })),
        { gerak: 'naya', sudut: 4, dur: 240 }, napas(620),
      ], {
        clock: 'BULAN 9', langit: 24, endPause: 0, camera: awalKam([[42, 53, 2.2], [36, 57, 1.3]]),
        actors: [demo('naya', 'naya_srg', 36, 65, 1.5)], awal: [SORE, jadi('naya', 'sl_naya_srg_panjat_atas_panik')],
      }),
      // dua lagi muncul, lalu dijaga Andi dan Jago, lalu mengobrol
      tempat('gerbang_lama', [
        potong(4040, L('p10-2',
          pada(0, cam([34, 58, 2], [34, 60, 1.16], 1300), { show: 'ma', dur: 40 }, { sfx: 'pop', vol: 0.35 }), naikPagar('ma', 'murid_a', 20, 26, 5, 170), pada(420, { show: 'mb', dur: 40 }, { sfx: 'pop', vol: 0.35 }), naikPagar('mb', 'murid_b', 440, 26, 5, 170), pada(480, kw('*DUA* LAGI')), pada(700, { gerak: 'naya', sudut: -5, dur: 160 }), pada(960, jadi('naya', 'sl_naya_srg_panjat_atas'), { gerak: 'naya', sudut: 3, dur: 200 }), pada(1370, kw('SAMA-SAMA *BERSERAGAM*'), { gerak: 'ma', dy: -26, sudut: 4, dur: 200 }, { gerak: 'mb', dy: -26, sudut: -4, dur: 200 }),
          pada(2560, kw('')), pada(2700, jadi('mb', 'sl_murid_b_panjat_atas'), { face: 'mb', dir: 'left' }, U('mb', 'Cuma lewat juga.', { lebar: 11, ukuran: 26 }), { gerak: 'mb', dy: -28, dur: 140 }), pada(2850, { gerak: 'mb', dy: -26, sudut: -3, dur: 160 }), pada(3290, jadi('ma', 'sl_murid_a_panjat_atas'), { gerak: 'ma', dy: -28, sudut: 4, dur: 160 }), pada(3500, { gerak: 'ma', dy: -26, dur: 180 }))),
      ], {
        clock: 'BULAN 9', langit: 24, endPause: 0, camera: awalKam([[34, 60, 2.1], [34, 60, 1.28]]),
        actors: [demo('naya', 'naya_srg', 35, 65, 1.45), demo('ma', 'murid_a', 18, 94, 1.45, { hidden: true }), demo('mb', 'murid_b', 51, 94, 1.45, { hidden: true })], awal: [SORE, jadi('naya', 'sl_naya_srg_panjat_atas_panik'), jadi('ma', 'sl_murid_a_panjat_0'), jadi('mb', 'sl_murid_b_panjat_0')],
      }),
      tempat('gerbang_lama', [
        potong(5200, lanjut(
          pada(4040, cam([96, 76, 2.4], [96, 74, 1.36], 1160)), pada(4090, { gerak: 'andi', sudut: 3, dur: 180 }), pada(4250, { face: 'andi', dir: 'left' }), pada(4400, kw('*AMAN*')), pada(4560, { face: 'andi', dir: 'right' }, { gerak: 'andi', sudut: -3, dur: 180 }, { gerak: 'jago', sy: 1.1, dur: 140 }), pada(4760, { gerak: 'jago', dur: 160 }, { face: 'jago', dir: 'left' }), pada(5000, { gerak: 'andi', dur: 160 }))),
      ], {
        clock: 'BULAN 9', langit: 24, endPause: 0, camera: awalKam([[96, 78, 2.2], [96, 74, 1.2]]),
        actors: [demo('andi', 'raka', 89, 94, 1.5), demo('jago', 'jago', 109, 95, 1.3)], awal: [SORE, jadi('andi', 'andi')],
      }),
      tempat('kelas_debu', [
        lanjut(
          pada(5200, cam([97, 72, 1.52], [97, 92, 0.98], 2200)), pada(5280, { ...kw('BANGKU *MASING-MASING*'), ...v({ y: 0.955 }, {}) }), ...EMPAT.flatMap((id, i) => [pada(5300 + i * 170, { gerak: id, dy: -2.5, sudut: i % 2 ? 4 : -4, dur: 150 }), pada(5480 + i * 170, { gerak: id, sudut: i % 2 ? -3 : 3, dur: 220 })]).flat(), pada(5500, { gerak: 'jM', sudut: 720, dur: 1900, ease: 'Linear' }, { gerak: 'jJ', sudut: 60, dur: 1900, ease: 'Linear' }, { sfx: 'tick', vol: 0.3 }), pada(6200, { sfx: 'tick', vol: 0.3 }), pada(6300, kw('')), pada(6750, { ...kw('SAMPAI *SERAK*'), ...v({ y: 0.955 }, {}) }, ...mimik('teriak', EMPAT)), ...EMPAT.flatMap((id, i) => goyang(id, 6500 + i * 60, 5, 5, 110))),
        ...mimik('senang', EMPAT), ...EMPAT.flatMap((id, i) => [{ gerak: id, dy: -2, dur: 180 }, { wait: 60 }, { gerak: id, dur: 180 }]), napas(320),
      ], {
        endPause: 0, camera: awalKam([[97, 71, 1.46], [97, 88, 0.92]]), props: [...jamDinding(120, 122, 45), ...mejaKelas()], actors: muridKelas(EMPAT), awal: [SORE, ...mimik('senang', EMPAT)],
      }),
      // data UNICEF: kelas kosong setinggi meja (papan tulis tidak masuk bingkai), lalu empat murid di bangkunya
      tempat('kelas_debu', [
        potong(6260, L('p10-3',
          pada(0, { music: true, tipis: 0.45 }, cam([92, 100, 2], [92, 102, 1.3], 2200, 'Linear')), ...[0, 1, 2, 3, 4].map(i => pada(i * 420, { gerak: `db${i}`, dy: -16, dx: i % 2 ? 9 : -8, dur: 3600, ease: 'Sine.easeOut' })).flat(), pada(730, kw('SEKOLAH *DITUTUP*')), pada(1400, kw('SAAT *PANDEMI*')), pada(2220, kw(''), cam([101, 79, 1.88], [97, 102, 1.16], 3800, 'Sine.easeOut')),
          pada(2480, { show: 'kartu', dur: 200 }, { sfx: 'pop', vol: 0.3 }), pada(2560, kw('HAMPIR *9 DARI 10* MURID')), pada(4300, kw('JAJAK *PENDAPAT*')), pada(5080, { swap: 'kartu', to: 'sl_unicef_1', dur: 0 }, { sfx: 'tick', vol: 0.3 }), pada(5240, { swap: 'kartu', to: 'sl_unicef_2', dur: 0 }, { sfx: 'tick', vol: 0.3 }), pada(5400, { swap: 'kartu', to: 'sl_unicef_3', dur: 0 }, { sfx: 'tick', vol: 0.3 }, { gerak: 'kartu', sx: 1.05, sy: 1.05, dur: 130 }), pada(5540, { gerak: 'kartu', dur: 160 }), pada(5690, kw('INGIN *SEGERA* MASUK')))),
      ], {
        endPause: 0, camera: awalKam([[70, 100, 2.1], [76, 102, 1.36]]),
        props: [...mejaKelas('meja_debu'), ...[0, 1, 2, 3, 4].map(i => ({ id: `db${i}`, sprite: 'puff', x: 74 + i * 11, y: 112 - (i % 3) * 9, scale: 0.35, depth: 25, alpha: 0.4 })), { id: 'kartu', sprite: 'sl_unicef_0', x: 97, y: v(80, 92), scale: 0.8, depth: 30, hidden: true }],
      }),
      tempat('kelas_debu', [
        lanjut(
          pada(6260, { music: true, tipis: 0.8 }, cam([90, 96, 1.9], [92, 98, 1.12], 2600)), pada(6300, kw('MASUK *LAGI*'), { gerak: 'raka', dy: -3, dur: 150 }, { gerak: 'naya', sudut: 4, dur: 200 }), pada(6460, { gerak: 'raka', dur: 160 }), pada(6700, { gerak: 'ma', sudut: -4, dur: 200 }, { gerak: 'naya', sudut: -2, dur: 200 }), pada(7050, kw('')), pada(7390, { ...kw('BUKAN *ULANGAN*'), besar: 1.15 }, ...mimik('panik', EMPAT)), pada(7500, ...EMPAT.map((id, i) => ({ gerak: id, sudut: i % 2 ? 5 : -5, dur: 200 }))), pada(7850, ...EMPAT.map((id, i) => ({ gerak: id, sudut: i % 2 ? -4 : 4, dur: 200 }))), pada(8350, ...mimik('senang', EMPAT), ...EMPAT.map(id => ({ gerak: id, dy: -2, dur: 160 }))), pada(8530, ...EMPAT.map(id => ({ gerak: id, dur: 180 })))),
        { gerak: 'raka', sudut: 3, dur: 220 }, napas(520),
      ], { endPause: 0, camera: awalKam([[90, 100, 2.1], [92, 101, 1.26]]), props: mejaKelas(), actors: muridKelas(EMPAT), awal: [SORE, ...mimik('senang', EMPAT)] }),
      // bangku kelima
      tempat('kelas_debu', [
        L('p10-4',
          pada(0, { music: true, tipis: 1 }, cam([100, 106, 2.12], [100, 106, 1.27], 900, 'Cubic.easeInOut')), pada(600, kw('SATU BANGKU *KOSONG*')), pada(900, { face: 'raka', dir: 'right' }, { gerak: 'raka', dx: 1.5, sudut: 3, dur: 300 }), pada(1700, kw('')), pada(1880, { tag: 'mj_bimo', text: 'BIMO', color: BIRU }, { sfx: 'pop', vol: 0.3 }), pada(2720, kw('JAGA *WARNET*'), jadi('raka', 'sl_raka_srg_haru')), pada(3300, { gerak: 'raka', dx: 1.5, dy: 1.5, dur: 400 }), pada(3900, kw(''), { untag: 'mj_bimo' }, cam([97, 76.5, 1.8], [97, 95, 1.05], 700)),
          pada(4300, ...mimik('bosan', EMPAT)), pada(5180, { sfx: 'stamp', vol: 0.45 }, { shake: 260, ...v({ kuat: 0.004 }, {}) }, { ...kw('*GEDEBUK!*'), besar: 1.15 }), pada(5230, ...mimik('panik', EMPAT), ...EMPAT.flatMap(id => [{ face: id, dir: 'right' }, { gerak: id, dy: -4, dur: 110 }])), pada(5360, ...EMPAT.map(id => ({ gerak: id, sudut: 3, dur: 140 }))),
          pada(5900, kw(''), { move: 'bimo', to: 115, dur: 700, kostum: false }), pada(6640, jadi('bimo', 'sl_murid_c_lelah'), U('bimo', 'Aku cuma lewat.', { lebar: 16, ukuran: 26, }), { gerak: 'mb', dy: 13, dur: 160 }, cam([110, 88, 2.4], [111, 92, 1.8], 380, 'Cubic.easeOut'), { gerak: 'bimo', sy: 0.93, dur: 180 }), pada(6850, { gerak: 'bimo', sy: 1.03, dur: 200 }), pada(7080, { gerak: 'bimo', sy: 0.95, dur: 200 }), pada(7300, { gerak: 'bimo', dur: 160 })),
        napas(250), buang('bimo'), { gerak: 'mb', dur: 200 }, cam([97, 96, 1.8], [97, 95, 1.05], 320), ...mimik('senang', EMPAT), ...EMPAT.map(id => ({ sorak: id, tinggi: 5, lama: 380 })), { sfx: 'success', vol: 0.45 }, { wait: 420 }, jadi('bimo', 'sl_murid_c_senang'), { gerak: 'bimo', dy: -4, dur: 140 }, { wait: 150 }, { gerak: 'bimo', dur: 150 }, { skorMini: [5, 4], ...v({}, { y: 100 }), naik: 1, bunyi: 'tick' }, napas(1150),
      ], {
        clock: 'BULAN 9', endPause: 0, camera: awalKam([[84, 104, 2.2], [88, 104, 1.3]]), props: mejaKelas('meja', { bimo: 'meja_debu' }), actors: [...muridKelas(EMPAT), { id: 'bimo', sprite: 'sl_murid_c', x: 160, y: 107, depth: 18.6, scale: 1.9, face: 'left', tenang: true }], awal: [SORE, ...mimik('senang', EMPAT)],
      }),
      // SHORT, penutup: kelas terang, satu bangku kosong di sebelah Raka
      tempat('kelas', [
        L('p10-o',
          pada(0, cam([97, 88, 1.7], [97, 92, 0.98], 2300)), ...EMPAT.flatMap((id, i) => [pada(80 + i * 130, { gerak: id, dy: -3, dur: 140 }), pada(230 + i * 130, { gerak: id, dur: 160 })]).flat(), pada(940, kw('SATU KELAS, *SEHARI SAJA*')), pada(1700, { gerak: 'raka', sudut: 4, dur: 200 }), pada(2050, { gerak: 'raka', dur: 200 }), pada(2620, kw('')), pada(3150, { ...kw('*KELAS BERAPA?*'), besar: 1.25 }, { sfx: 'notif', vol: 0.35 }), pada(3180, ...EMPAT.map((id, i) => ({ gerak: id, sudut: i % 2 ? 5 : -5, dur: 200 }))), pada(3450, ...EMPAT.map(id => ({ gerak: id, dur: 220 }))),
          pada(4050, kw(''), cam([99, 104, 2.3], [98.5, 104, 1.14], 560, 'Cubic.easeInOut')), pada(4300, { face: 'raka', dir: 'right' }, { gerak: 'raka', dx: 1.5, sudut: 4, dur: 260 }), pada(4500, { pop: 'pan' }, { sfx: 'pop', vol: 0.35 }), ...[0, 1, 2, 3].flatMap(i => [pada(4760 + i * 380, { gerak: 'pan', dy: -4, dur: 170, ease: 'Quad.easeOut' }), pada(4940 + i * 380, { gerak: 'pan', dur: 170, ease: 'Quad.easeIn' })]).flat(), pada(5150, kw('SIAPA DI *SEBELAHMU?*'))),
        { gerak: 'pan', dy: -4, dur: 170 }, { wait: 180 }, { gerak: 'pan', dur: 170 }, { gerak: 'raka', dx: 1.5, dy: -2, sudut: 0, dur: 200 }, napas(800),
      ], {
        only: 'short', transition: 'swipe', endPause: 0, camera: awalKam([[97, 82, 1.5], [97, 84, 0.86]]), props: [...mejaKelas(), { id: 'pan', sprite: 'sl_panah', x: 115, y: 98, scale: 1.4, depth: 26, hidden: true }], actors: muridKelas(EMPAT), awal: mimik('senang', EMPAT),
      }),
    ] },


    // ======================= BAB 11 · BEL PAK JAYA (long + short) =======================
    // Cermin Bab 2: lapangan, tempat bel, dan sudut kamera yang sama ([95, 74, 1.1] -> [95, 70.5, 1.2] -> [97, 62, 0.74]). Haru: gerak pelan, tanpa stiker, tanpa skor.
    { id: 'bab-11', title: 'Bel Pak Jaya', scenes: [
      // SHORT, pembuka: bel memenuhi layar
      tempat('lapangan_liar', [
        potong(1400, L('p11-s',
          pada(0, { music: false, tipis: 0.5 }, { sfx: 'bel', vol: 0.55 }, { ...kw('*TENG*'), besar: 1.3 }, cam([106, 80, 4.4], [106, 81, 2.5], 1300, 'Sine.easeOut')), deringBel(0), pada(20, { shake: 260 }), pada(30, { gerak: 'bel', sudut: 1.6, dur: 120 }), pada(160, { gerak: 'bel', sudut: -1, dur: 160 }), pada(330, { gerak: 'bel', dur: 200 }), pada(700, kw('')))),
      ], { only: 'short', clock: 'LIBUR 1 TAHUN', langit: 30, endPause: 0, camera: awalKam([[106, 82, 5], [106, 83, 2.9]]), props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }], awal: [SORE] }),
      tempat('lapangan_liar', [
        lanjut(
          pada(1400, { music: true, tipis: 0.5 }, cam([96, 66, 1.4], [96, 66, 0.84], 3300, 'Sine.easeInOut'), kw('TIAP *JAM*'), { gerak: 'daun1', dx: -90, dy: 8, sudut: 300, dur: 3000, ease: 'Sine.easeInOut' }), pada(2200, kw('')), pada(3550, kw('SUDAH *KOSONG*')), pada(4000, { clock: 'BULAN 9' }, { sfx: 'tick', vol: 0.3 }, kw('KOSONG *9 BULAN*')), pada(4850, kw(''), { gerak: 'daun2', dx: -90, dy: 10, sudut: -300, dur: 2600, ease: 'Sine.easeInOut' }),
          pada(5200, cam([100, 78, 2], [96, 74, 1.12], 1400, 'Cubic.easeInOut'), { move: 'raka', to: 82, dur: 1400 }), pada(6050, { tag: 'raka', text: 'RAKA, 16', color: BIRU }), pada(6750, { ...kw('*KENAPA?*'), besar: 1.15 }, { untag: 'raka' }, { gerak: 'raka', dx: 1, sudut: 3, dur: 320 })),
        napas(550),
      ], { only: 'short', clock: 'LIBUR 1 TAHUN', langit: 30, endPause: 0, camera: awalKam([[100, 78, 2], [101, 79, 1.2]]),
        props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }, { id: 'daun1', sprite: 'sl_daun', x: 142, y: 104, scale: 1.5, depth: 18 }, { id: 'daun2', sprite: 'sl_daun', x: 146, y: 112, scale: 1.7, depth: 18 }], actors: [demo('raka', 'raka_srg', 42, 98, 1.5)], awal: [SORE] }),
      // LONG, jembatan: seisi kelas berhenti bernapas
      { ...tempat('kelas_debu', [
        L('p11-j',
          pada(0, { music: true, tipis: 0.7 }, cam([97, 100, 1.9], [97, 101, 1.1], 3300)), pada(200, { gerak: 'bimo', sy: 0.94, dur: 180 }), pada(400, { gerak: 'bimo', dur: 240 }), pada(700, kw('BIMO *DUDUK*'), jadi('bimo', 'sl_murid_c_senang')), pada(900, { gerak: 'raka', sudut: 4, dur: 260 }), pada(1300, { gerak: 'raka', dur: 260 }, { gerak: 'mb', sudut: -4, dur: 260 }), pada(1650, kw(''), { gerak: 'mb', dur: 260 }), pada(2300, { gerak: 'naya', sudut: 3, dur: 300 }),
          pada(2670, { music: false, dur: 500 }, ...LIMA.map(id => ({ gerak: id, dur: 200 })), kw('ADA *BUNYI*')), pada(3200, ...LIMA.map((id, i) => jadi(id, `sl_${BANGKU5[i][1]}`))), pada(4400, kw('*BERHENTI* BERNAPAS'), cam([97, 100, 2.1], [97, 101, 1.2], 1500, 'Sine.easeInOut')), pada(5500, kw('')),
          pada(6090, { sfx: 'bel', vol: 0.55 }, { ...kw('*TENG*'), besar: 1.3 }, ...mimik('panik', LIMA)), pada(6110, ...LIMA.map(id => ({ gerak: id, dy: -3, dur: 110 }))), pada(6240, ...LIMA.map(id => ({ gerak: id, dur: 200 })))),
        napas(900),
      ], { clock: 'BULAN 9', endPause: 0, camera: awalKam([[97, 98, 1.8], [97, 99, 1.03]]), props: mejaKelas('meja', { bimo: 'meja_debu' }), actors: muridKelas(LIMA), awal: [SORE, ...mimik('senang', EMPAT), jadi('bimo', 'sl_murid_c_lelah')] }), only: 'long' },
      // yang memukul bel, tiap jam, sejak hari pertama: sudut kamera Bab 2
      tempat('lapangan_liar', [
        L('p11-1',
          pada(0, { music: true, tipis: 0.4 }, cam([94, 74, 1.7], [95, 73, 1.0], 2500, 'Sine.easeInOut')), pada(860, kw('PENUH *RUMPUT*')), pada(1900, kw('')), pada(2260, { tag: 'jaya', text: 'PAK JAYA', color: TEAL }, cam([94, 79, 2.6], [95, 72.5, 1.2], 1200)), pada(3400, kw('*PENJAGA* SEKOLAH')), pada(4300, { untag: 'jaya' }, kw('')),
          pada(4450, jadi('jaya', 'sl_jaya_bel'), { gerak: 'jaya', dx: -1.8, sudut: -6, dur: 520, ease: 'Sine.easeOut' }), pada(5110, { gerak: 'jaya', dx: 0.6, sudut: 3, dur: 75, ease: 'Quad.easeIn' }), pada(5190, { swap: 'jaya', to: 'sl_jaya_bel_1', dur: 0 }, { sfx: 'bel', vol: 0.3 }), deringBel(5190), pada(5600, { swap: 'jaya', to: 'sl_jaya_bel_0', dur: 0 }, { gerak: 'jaya', dur: 400 }),
          pada(5900, cam([96, 53.5, 1.03], [97, 62, 0.74], 1900, 'Cubic.easeInOut')), pada(6700, { ...kw('YANG *KOSONG*'), ...v({ x: 0.77 }, {}) }), pada(7500, { ...kw('TIAP *JAM*'), ...v({ x: 0.77 }, {}) }),
          pada(8450, { clock: 'BULAN', from: 9, to: 1, dur: 850 }, kw('')), ...[0, 1, 2, 3].flatMap(i => [pada(8480 + i * 260, { swap: 'jaya', to: 'sl_jaya_bel_1', dur: 0 }, { swap: 'bel', to: 'sl_bel_bunyi', dur: 0 }, { sfx: 'tick', vol: 0.3 }), pada(8610 + i * 260, { swap: 'jaya', to: 'sl_jaya_bel_0', dur: 0 }, { swap: 'bel', to: 'sl_bel', dur: 0 })]).flat(), pada(9360, { clock: 'HARI 1' }, { ...kw('SEJAK *HARI PERTAMA*'), ...v({ x: 0.57, y: 0.09 }, {}) })),
        { wait: 250 }, { clock: 'BULAN 9' }, kw(''), jadi('jaya', 'sl_jaya'), { gerak: 'jaya', dur: 200 }, napas(450),
      ], { clock: 'BULAN 9', langit: 30, endPause: 0, camera: awalKam([[94, 78, 2], [95, 74, 1.1]]),
        props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }], actors: [{ id: 'jaya', sprite: 'sl_jaya', x: 83.4, y: 96, depth: 12, tenang: true }], awal: [SORE] }),
      // lima kepala di jendela
      tempat('lapangan_liar', [
        potong(4680, L('p11-2',
          pada(0, { music: true, tipis: 0.4 }, { gerak: 'jaya', dy: 0.4, dur: 250 }), pada(330, jadi('jaya', 'sl_jaya_toleh_ki'), { gerak: 'jaya', dx: -1, sudut: -3, dur: 300 }), pada(360, kw('DIA *MENOLEH*')), pada(1000, kw(''), cam([50, 57, 3.8], [49, 56, 1.3], 520, 'Cubic.easeInOut')),
          ...LIMA.map((id, i) => pada(1520 + i * 110, { show: `h_${id}`, dur: 40 }, { gerak: `h_${id}`, dur: 200, ease: 'Back.easeOut' })).flat(), pada(1600, { sfx: 'pop', vol: 0.3 }), pada(1700, kw('*LIMA* KEPALA')), pada(2700, ...LIMA.map((id, i) => ({ swap: `h_${id}`, to: `sl_kepala_${BANGKU5[i][1]}_panik`, dur: 0 })), ...LIMA.map(id => ({ gerak: `h_${id}`, dy: -0.8, dur: 100 }))), pada(2820, ...LIMA.map(id => ({ gerak: `h_${id}`, dur: 140 }))), pada(3300, kw('')), pada(3780, kw('PEMANJAT *PAGAR*')), pada(3900, ...LIMA.map((id, i) => ({ gerak: `h_${id}`, dy: 1.6, dur: 300 }))))),
      ], { clock: 'BULAN 9', langit: 30, endPause: 0, camera: awalKam([[86, 76, 2.4], [84, 76, 1.5]]),
        props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }, ...LIMA.map((id, i) => ({ id: `h_${id}`, sprite: `sl_kepala_${BANGKU5[i][1]}`, x: [32.1, 40.5, 48.9, 57.3, 65.7][i], y: 64.6, scale: 0.62, depth: 4, hidden: true }))],
        actors: [{ id: 'jaya', sprite: 'sl_jaya', x: 83.4, y: 96, depth: 12, tenang: true }], awal: [SORE, ...LIMA.map(id => ({ gerak: `h_${id}`, dy: 3, sy: 0.6, dur: 0 }))] }),
      tempat('lapangan_liar', [
        lanjut(
          pada(4680, cam([100, 66, 1.62], [100, 61, 1.34], 2400)), pada(4760, { ...kw('TUGASNYA *JELAS*'), ...v({ y: 0.955 }, { y: 0.395 }) }), pada(5000, { gerak: 'muka', sy: 0.985, dur: 400 }), pada(5500, { gerak: 'muka', dur: 400 }), pada(5880, { music: false, dur: 250 }, kw('')), pada(6130, { ...kw('*TIUP PELUIT*'), besar: 1.15, ...v({ y: 0.955 }, { y: 0.405 }) }), pada(6200, { gerak: 'muka', dy: -1.5, sy: 1.02, dur: 420, ease: 'Sine.easeOut' })),
        napas(600),
      ], { clock: 'BULAN 9', langit: 30, endPause: 0, camera: awalKam([[100, 66, 1.55], [100, 61, 1.28]]), props: [{ id: 'muka', sprite: 'sl_jaya_face_biasa', x: 100, y: v(94, 105), scale: v(0.75, 0.88), depth: 20 }], awal: [SORE] }),
      // titik balik: peluit sudah di bibir, lalu diturunkan
      tempat('lapangan_liar', [
        potong(4180, L('p11-3',
          pada(0, cam([100, 67, 1.68], [100, 67, 1.52], 2100, 'Sine.easeInOut')), pada(300, { gerak: 'muka', dy: -1.2, sy: 1.02, dur: 700, ease: 'Sine.easeInOut' }, { gerak: 'pl', dy: -1.6, dur: 700, ease: 'Sine.easeInOut' }), pada(1250, { ...kw('DI *BIBIRNYA*'), ...v({ x: 0.79, y: 0.62, besar: 0.9 }, { y: 0.34 }) }), pada(1900, kw('')),
          pada(2300, cam([100, 69, 1.5], [100, 63, 1.36], 1800, 'Sine.easeInOut')), pada(2560, { swap: 'muka', to: 'sl_jaya_face_haru_kosong', dur: 0 }), pada(2640, { gerak: 'muka', dy: 0.8, sy: 0.985, dur: 1100, ease: 'Sine.easeInOut' }, { gerak: 'pl', dx: -3.2, dy: 13, sudut: 28, dur: 1250, ease: 'Sine.easeInOut' }), pada(2700, { ...kw('*PELAN-PELAN*'), ...v({ x: 0.79, y: 0.62, besar: 0.9 }, { y: 0.34 }) }), pada(3900, kw('')))),
      ], { clock: 'BULAN 9', langit: 30, endPause: 0, camera: awalKam([[100, 66, 1.6], [100, 63, 1.36]]), props: [{ id: 'muka', sprite: 'sl_jaya_face_biasa_kosong', x: 100, y: v(94, 105), scale: v(0.75, 0.88), depth: 20 }, { id: 'pl', sprite: 'sl_peluit', x: v(106, 107), y: v(91, 101.6), scale: v(1.6, 1.9), depth: 21 }], awal: [SORE] }),
      tempat('lapangan_liar', [
        lanjut(
          pada(4180, cam([94, 79, 2.6], [95, 70.5, 1.2], 1800, 'Sine.easeInOut')), pada(4700, { gerak: 'jaya', dx: -1.8, sudut: -6, dur: 700, ease: 'Sine.easeInOut' }), pada(5900, kw('*BEL ISTIRAHAT*')), pada(6080, { gerak: 'jaya', dx: 0.6, sudut: 3, dur: 90, ease: 'Quad.easeIn' }), pada(6170, { swap: 'jaya', to: 'sl_jaya_bel_haru_1', dur: 0 }, { sfx: 'bel', vol: 0.28 }), deringBel(6170), pada(6500, { swap: 'jaya', to: 'sl_jaya_bel_haru_0', dur: 0 }, { gerak: 'jaya', dx: -1.6, sudut: -5, dur: 450 })),
        ...[0, 1].flatMap(() => [{ gerak: 'jaya', dx: 0.6, sudut: 3, dur: 90 }, { wait: 80 }, { swap: 'jaya', to: 'sl_jaya_bel_haru_1', dur: 0 }, { sfx: 'bel', vol: 0.6 }, { swap: 'bel', to: 'sl_bel_bunyi', dur: 0 }, { wait: 260 }, { swap: 'bel', to: 'sl_bel', dur: 0 }, { swap: 'jaya', to: 'sl_jaya_bel_haru_0', dur: 0 }, { gerak: 'jaya', dx: -1.6, sudut: -5, dur: 380 }, { wait: 400 }]), { gerak: 'jaya', dur: 400 }, napas(450),
      ], { clock: 'BULAN 9', langit: 30, endPause: 0, camera: awalKam([[94, 78, 2], [95, 74, 1.1]]), props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }], actors: [{ id: 'jaya', sprite: 'sl_jaya', x: 83.4, y: 96, depth: 12, tenang: true }], awal: [SORE, jadi('jaya', 'sl_jaya_bel_haru')] }),
      // lima belas menit: pagar terbuka, spanduknya tetap terpasang
      peta([
        potong(3960, L('p11-4',
          pada(0, { music: true, tipis: 0.7 }, { swap: 'pagar', to: 'sl_pagar_istirahat_top', dur: 0 }, { swap: 'gedung', to: 'sl_sekolah_istirahat_top', dur: 0 }, { sfx: 'pop', vol: 0.35 }, cam([46, 67, 2.6], [46, 74, 1.62], 1700)), pada(80, kw('GERBANG *DIBUKA*')), pada(900, { ...kw('*15 MENIT*'), besar: 1.2 }, { sfx: 'tick', vol: 0.3 }),
          pada(2000, kw('')), ...[0, 1, 2, 3, 4].flatMap(i => [pada(1750 + i * 190, { show: `l${i}`, dur: 100 }, { move: `l${i}`, to: 44 + i, toY: 78, dur: 420 }), pada(2180 + i * 190, { move: `l${i}`, to: 124 - i * 9, toY: 74 + (i % 3) * 2.5, dur: 1650 })]).flat(), pada(2150, cam([84, 74, 2.3], [106, 72, 1.3], 1750, 'Cubic.easeInOut')), pada(2700, kw('*LARI* KE KANTIN')))),
      ], { transition: 'hard', clock: 'BULAN 9', endPause: 0, buang: [[44, 88], SKL], camera: awalKam([[45, 66, 3], [45, 67, 1.85]]),
        props: [...sekolahPeta('tutup', 'tutup', { g: { id: 'gedung' }, p: { id: 'pagar' } })], actors: LIMA.map((_, i) => ({ id: `l${i}`, sprite: `sl_${BANGKU5[i][1]}_lari`, x: 44, y: 73, depth: 9 + i / 10, scale: 0.8, tenang: true, hidden: true })), awal: [SORE] }),
      tempat('kantin', [
        lanjut(
          pada(3960, cam([108, 69, 1.46], [107, 79, 1.1], 2600)), kepul(2, 4000), pada(4060, { gerak: 'ujang', dy: -3, dur: 160 }), pada(4230, { gerak: 'ujang', dur: 200 }), pada(4620, U('ujang', 'Pedas. Tanpa saus. Kuah dobel.', { lebar: v(18, 11), ukuran: 24, ...v({ dy: -60 }, { dy: -8 }) })), pada(4900, { gerak: 'ujang', sudut: -4, dur: 240 }), pada(5250, { gerak: 'ujang', sudut: 4, dur: 240 }), pada(5600, { gerak: 'ujang', dur: 240 }), pada(5850, jadi('ujang', 'sl_ujang_haru'), ...['raka', 'naya', 'bimo'].map((id, i) => jadi(id, `sl_${['raka_srg', 'naya_srg', 'murid_c'][i]}_senang`))), pada(5950, { gerak: 'raka', dy: -3, dur: 160 }, { gerak: 'bimo', dy: -3, dur: 180 }), pada(6130, { gerak: 'raka', dur: 200 }, { gerak: 'bimo', dur: 200 }), pada(6350, { ...kw('SEBELUM *DITANYA*'), ...v({ y: 0.96 }, {}) })),
        { gerak: 'ujang', dy: 0.8, sy: 0.98, dur: 400 }, napas(1000),
      ], { clock: 'BULAN 9', langit: 24, endPause: 0, camera: awalKam([[108, 68, 1.4], [107, 77, 1.0]]),
        props: [{ id: 'gb', sprite: 'sl_gerobak', x: 110, y: 84, scale: 1.15, depth: 8 }, ...uap(2, 126, 46, 7)],
        actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 108, y: 77, depth: 7, scale: 1.45, tenang: true }, { id: 'raka', sprite: 'sl_raka_srg', x: 88, y: 106, depth: 12, scale: 1.5, tenang: true }, { id: 'naya', sprite: 'sl_naya_srg', x: 107, y: 107, depth: 12.1, scale: 1.5, tenang: true }, { id: 'bimo', sprite: 'sl_murid_c', x: 126, y: 106, depth: 12.2, scale: 1.5, tenang: true }], awal: [SORE, jadi('ujang', 'sl_ujang_senang')] }),
      // jawaban Pak Jaya: kamera yang sama, sekarang tidak sendirian
      tempat('lapangan_liar', [
        L('p11-5',
          pada(0, { music: true, tipis: 0.4 }, cam([94, 76, 2.1], [91, 73, 1.12], 3600, 'Sine.easeInOut')), pada(500, kw('RAKA *BERTANYA*'), { gerak: 'raka', sudut: 4, dur: 320 }), pada(1300, { gerak: 'raka', dur: 320 }), pada(1700, kw('KENAPA *TIDAK BERHENTI?*')), pada(3200, kw('')), pada(3850, { music: true, tipis: 0.22 }, jadi('jaya', 'sl_jaya_sayu'), { gerak: 'jaya', dx: -0.6, dy: 0.4, dur: 700, ease: 'Sine.easeInOut' }), pada(4100, cam([88, 80, 2.8], [84, 77, 1.46], 2200, 'Sine.easeInOut')), pada(4900, jadi('jaya', 'sl_jaya_haru')),
          pada(6300, U('jaya', 'Kalau berhenti, saya takut kalian tidak kembali.', { lebar: 16, ukuran: 25 })), pada(7200, { gerak: 'jaya', sy: 0.985, dur: 700, ease: 'Sine.easeInOut' }), pada(8200, { gerak: 'jaya', dur: 800, ease: 'Sine.easeInOut' }), pada(9400, jadi('raka', 'sl_raka_srg_haru'), { gerak: 'raka', dx: 1.2, dur: 700, ease: 'Sine.easeInOut' })),
        { sfx: 'dengung', vol: 0.4 }, { gerak: 'bel', sudut: 1.5, dur: 600, ease: 'Sine.easeInOut' }, { wait: 620 }, { gerak: 'bel', sudut: -1, dur: 600, ease: 'Sine.easeInOut' }, napas(650), buang('jaya'), cam([96, 53.5, 1.03], [97, 62, 0.74], 2600, 'Sine.easeInOut'), { gerak: 'raka', dx: 3, dur: 1200, ease: 'Sine.easeInOut' }, napas(2300),
      ], { clock: 'BULAN 9', langit: 30, endPause: 0, camera: awalKam([[94, 78, 2], [92, 74, 1.04]]), props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }],
        actors: [{ id: 'jaya', sprite: 'sl_jaya', x: 86, y: 96, depth: 12, tenang: true }, demo('raka', 'raka_srg', 71, 98, 1.4)], awal: [{ tint: 0.26, color: '#ff8a4a', dur: 0 }] }),
      // SHORT, penutup: sapa penjaga sekolahmu
      tempat('gerbang_buka', [
        L('p11-o',
          pada(0, { music: true, tipis: 0.6 }, cam([96, 74, 1.9], [94, 65, 1.08], 2300)), pada(100, { gerak: 'jaya', dy: -1, dur: 300 }), pada(420, { gerak: 'jaya', dur: 300 }), pada(1050, kw('*POS PENJAGA* SEKOLAHMU')), pada(1200, { move: 'mb', to: 83, dur: 1150 }), pada(2350, kw('')), pada(2500, { ...kw('*SAPA* DULU'), besar: 1.15 }, jadi('mb', 'sl_murid_b_senang'), { gerak: 'mb', dy: -2, dur: 180 }), pada(2700, { gerak: 'mb', sudut: 5, dur: 200 }), pada(2800, jadi('jaya', 'sl_jaya_senang')), pada(2950, { gerak: 'mb', sudut: -4, dur: 220 }, { gerak: 'jaya', sudut: -3, dur: 260 }), pada(3250, { gerak: 'mb', dur: 220 }, { gerak: 'jaya', dur: 260 }),
          pada(3900, kw(''), { hide: 'jaya', dur: 1 }, { hide: 'mb', dur: 1 }), pada(3910, { show: 'muka', dur: 1 }, cam([100, 56, 2.1], [100, 61, 1.28], 1)), pada(4000, cam([100, 56, 2.2], [100, 62, 1.38], 2600)), pada(4690, { ...kw('HAFAL *LANGKAHMU*'), ...v({}, { y: 0.34 }) }), pada(5000, { swap: 'muka', to: 'sl_jaya_face_senang', dur: 0 }, { gerak: 'muka', dy: -1.5, sy: 1.02, dur: 260, ease: 'Sine.easeOut' }), pada(5320, { gerak: 'muka', dur: 320 })),
        { gerak: 'muka', sudut: 2, dur: 400 }, napas(850),
      ], { only: 'short', transition: 'swipe', langit: 24, endPause: 0, camera: awalKam([[96, 72, 1.7], [94, 63, 0.96]]), props: [{ id: 'muka', sprite: 'sl_jaya_face_biasa', x: 100, y: v(94, 105), scale: v(0.75, 0.88), depth: 20, hidden: true }],
        actors: [demo('jaya', 'jaya', 106, 87, 1.5), demo('mb', 'murid_b', 50, 90, 1.5)] }),
    ] },


    // ======================= BAB 12 · SENIN PERTAMA (hanya versi long) =======================
    { id: 'bab-12', title: 'Senin pertama', short: false, scenes: [
      // BULAN 9 -> 12: tiap hari pagar terbuka sebentar, spanduknya tetap terpasang
      peta([
        potong(4920, L('p12-j',
          pada(0, { music: true, tipis: 1 }, cam([50, 70, 2.4], [50, 70, 1.36], 4600)), pada(700, kw('SEKOLAH *TETAP LIBUR*')), pada(900, { clock: 'BULAN', from: 9, to: 12, dur: 3400 }), pada(2380, kw('')), pada(2810, kw('*ISTIRAHATNYA* BUKA')), pada(4580, kw('')),
          ...[0, 1, 2].flatMap(k => { const t = 250 + k * 1500; return [pada(t, { swap: 'pagar', to: 'sl_pagar_istirahat_top', dur: 0 }, { swap: 'gedung', to: 'sl_sekolah_istirahat_top', dur: 0 }, { sfx: 'pop', vol: 0.3 }), ...[0, 1, 2, 3].flatMap(i => [pada(t + 60 + i * 80, { show: `l${i}`, dur: 40 }, { move: `l${i}`, to: 74 - i * 7, toY: 74 + (i % 2) * 3, dur: 480 }), pada(t + 700 + i * 60, { move: `l${i}`, to: 44, toY: 70, dur: 420 }), pada(t + 1150 + i * 50, { hide: `l${i}`, dur: 40 })]), pada(t + 1350, { swap: 'pagar', to: 'sl_pagar_tutup_top', dur: 0 }, { swap: 'gedung', to: 'sl_sekolah_tutup_top', dur: 0 })]; }).flat())),
      ], { transition: 'hard', clock: 'BULAN 9', endPause: 0, buang: [[44, 88], SKL], camera: awalKam([[48, 68, 2.7], [48, 68, 1.6]]), props: sekolahPeta('tutup', 'tutup', { g: { id: 'gedung' }, p: { id: 'pagar' } }),
        actors: [0, 1, 2, 3].map(i => ({ id: `l${i}`, sprite: `sl_${BANGKU5[[3, 4, 0, 2][i]][1]}_lari`, x: 44, y: 70, depth: 9 + i / 10, scale: 0.8, tenang: true, hidden: true })) }),
      tempat('gerbang_buka', [
        lanjut(
          pada(4920, cam([96, 66, 1.6], [96, 63, 0.86], 900)), pada(5150, { gerak: 'jaya', dy: -2, dur: 140 }), pada(5300, { gerak: 'jaya', dur: 160 }), pada(5460, U('jaya', 'Yang libur sekolahnya.', { lebar: 12, ukuran: 26 })), pada(5900, { gerak: 'jaya', sudut: 4, dur: 200 }), pada(6500, buang('jaya'), { gerak: 'jaya', sudut: -3, dur: 220 }), pada(6700, cam([96, 41, 2.2], [96, 58, 0.92], 420, 'Cubic.easeInOut')), ...v([pada(7070, { hide: 'jaya', dur: 30 }, kw('TIDAK *MELARANG*'))], []), pada(6860, { gerak: 'spd', sx: 1.04, sy: 1.08, dur: 140 }, { sfx: 'stamp', vol: 0.35 }, ...v([], [kw('TIDAK *MELARANG*')])), pada(7010, { gerak: 'spd', dur: 200 })),
        { gerak: 'jaya', sudut: 0, dy: -1.5, dur: 200 }, napas(550),
      ], { clock: 'BULAN 12', langit: 24, endPause: 0, camera: awalKam([[96, 64, 1.5], [96, 61, 0.8]]), props: [{ id: 'spd', ...SPANDUK }], actors: [demo('jaya', 'jaya', 96, 92, 1.6)], awal: [jadi('jaya', 'sl_jaya_senang')] }),
      // Senin subuh: spanduk turun, semua jendela gelap, tidak ada kokok
      peta([
        potong(3620, L('p12-1',
          pada(0, { music: true, tipis: 0.6 }, cam([46, 64, 3], [45, 64, 1.7], 1300)), pada(60, { ...kw('*SENIN*'), besar: 1.3 }), pada(420, { gerak: 'spd', sudut: 9, dur: 160 }), pada(600, { gerak: 'spd', dy: 13, sudut: -5, dur: 520, ease: 'Bounce.easeOut' }, { sfx: 'pop', vol: 0.3 }), pada(1150, { hide: 'spd', dur: 260 }),
          pada(1450, { music: false, dur: 300 }, kw(''), cam([46, 92, 2.4], [45, 92, 1.05], 800, 'Cubic.easeInOut')), pada(1700, { sfx: 'jangkrik', vol: 0.3 }, kw('MENUNGGU *KOKOK*')), pada(2850, { clock: 'SENIN · 05.00' }, kw('JAM *LIMA...*'), { sfx: 'tick', vol: 0.3 }), pada(3100, cam([46, 92, 2.6], [45, 93, 1.12], 520)))),
      ], { transition: 'swipe', clock: 'SENIN', endPause: 0, buang: [SKL], camera: awalKam([[44, 62, 2.8], [44, 62, 1.9]]), props: [...sekolahPeta('buka', 'buka'), { id: 'spd', sprite: 'sl_spanduk', x: 44, y: 60, scale: 0.5, depth: 4.4 }], awal: [{ tint: 0.45, color: '#16205a', dur: 0 }] }),
      tempat('pangkalan_sepi', [
        lanjut(
          pada(3620, cam([48, 74, 2.8], [45, 72, 1.7], 1500)), pada(3700, { gerak: 'jago', sy: 1.1, dur: 420 }), pada(3860, kw('*JAGO*')), pada(4150, { gerak: 'jago', dur: 420 }), pada(4330, kw('MEMILIH *LIBUR*'), { stiker: 'pulas', at: v([0.62, 0.3], [0.74, 0.34]), size: 1, life: 1300 }, { sfx: 'pop', vol: 0.3 }), pada(4600, { gerak: 'jago', sy: 1.1, dur: 420 }), pada(5050, { gerak: 'jago', dur: 300 }),
          pada(5300, kw(''), cam([68, 80, 1.9], [64, 78, 1.12], 420, 'Cubic.easeInOut'), { music: true, tipis: 1 }), pada(5350, { move: 'naya', to: 66, dur: 900 }), pada(5700, { tag: 'naya', text: 'NAYA', color: TEAL }), pada(6100, { ...kw('*TERLAMBAT!*'), besar: 1.2, ...v({ x: 0.75, y: 0.24 }, {}) }, { sfx: 'notif', vol: 0.35 }), pada(6260, { move: 'naya', to: 78, dur: 700 }), pada(6300, { stiker: 'kesiangan', at: v([0.3, 0.3], [0.24, 0.32]), size: 1, life: 1500 }), pada(6700, { ...kw('PERTAMA *KALINYA*'), ...v({ x: 0.72, y: 0.24 }, {}) }), pada(7000, { untag: 'naya' }, { move: 'naya', to: 150, dur: 900 })),
        { gerak: 'jago', sy: 1.1, dur: 260 }, napas(260),
      ], { langit: 24, endPause: 0, camera: awalKam([[48, 74, 2.4], [46, 73, 1.4]]), actors: [{ id: 'jago', sprite: 'sl_jago', x: 45, y: 75.5, depth: 8, scale: 1.35, tenang: true }, demo('naya', 'naya_srg_lari_panik', v(-8, 8), 107, 1.6)], awal: [{ tint: 0.3, color: '#2a3478', dur: 0 }, jadi('jago', 'sl_jago_tidur')] }),
      // yang paling dulu malah Raka, lalu Bimo
      tempat('gerbang_buka', [
        potong(3400, L('p12-2',
          pada(0, cam([92, 79, 2.05], [95, 68, 0.98], 1500)), pada(300, { gerak: 'jaya', sudut: 3, dur: 220 }), pada(700, { ...kw('YANG *PALING DULU*'), ...v({ y: 0.95 }, {}) }, { gerak: 'jaya', dur: 220 }), pada(1500, kw('')), pada(1760, { tag: 'raka', text: 'RAKA', color: BIRU }, { sfx: 'success', vol: 0.35 }), lompat('raka', 1760, 5), pada(2200, jadi('jaya', 'sl_jaya_senang'), { gerak: 'jaya', dy: -2, dur: 150 }), pada(2350, { untag: 'raka' }, { gerak: 'jaya', dur: 170 }), pada(2260, { move: 'bimo', to: 78, dur: 800 }), pada(2720, { tag: 'bimo', text: 'BIMO', color: TEAL }, { sfx: 'pop', vol: 0.3 }), pada(2950, { face: 'raka', dir: 'left' }, jadi('raka', 'sl_raka_srg_senang')))),
      ], { langit: 24, endPause: 0, camera: awalKam([[94, 78, 1.9], [95, 71, 1.1]]), actors: [demo('raka', 'raka_srg', 96, 92, 1.55), demo('jaya', 'jaya', 114, 88, 1.5, { face: 'left' }), demo('bimo', 'murid_c', v(32, 50), 93, 1.55)] }),
      tempat('kelas', [
        potong(4640, lanjut(
          pada(3400, cam([99, 104, 2.4], [98.5, 105, 1.2], 1200)), pada(3440, kw('MULAI *DARI AWAL,*'), { gerak: 'bimo', dy: 0, dur: 180 }), pada(3650, { gerak: 'raka', sudut: 4, dur: 200 }), pada(3900, { gerak: 'raka', dur: 200 }, { gerak: 'bimo', sudut: -4, dur: 200 }), pada(4060, kw('*PELAN-PELAN*')), pada(4250, { gerak: 'bimo', dur: 200 }))),
      ], { clock: 'SENIN', endPause: 0, camera: awalKam([[99, 102, 2.2], [98.5, 103, 1.1]]), props: mejaKelas(), actors: muridKelas(LIMA), awal: [...mimik('senang', LIMA), { gerak: 'bimo', dy: -5, dur: 0 }] }),
      peta([
        lanjut(
          pada(4640, cam([165, 29, 3.5], [171, 36, 2.1], 1700)), pada(4700, { ...kw('PAGI *SEKOLAH,*'), ...v({ x: 0.76, besar: 0.88 }, {}) }), pada(5080, { ...kw('SORE *WARNET*'), ...v({ x: 0.76, besar: 0.88 }, {}) }), pada(5560, { sfx: 'pop', vol: 0.3 }, { move: 'raka', to: 180, toY: 40, dur: 620 }, { move: 'bimo', to: 163, toY: 37, dur: 620 }, { ...kw('*GANTIAN*'), ...v({ x: 0.72 }, {}) }), pada(6230, { face: 'raka', dir: 'left' }, { face: 'bimo', dir: 'right' }, jadi('raka', 'sl_raka_senang'), jadi('bimo', 'sl_murid_c_main_senang')), lompat('raka', 6260, 2.5), lompat('bimo', 6340, 2.5)),
        { gerak: 'raka', dy: -2, dur: 140 }, { wait: 150 }, { gerak: 'raka', dur: 150 }, napas(700),
      ], { transition: 'hard', clock: 'SORE', endPause: 0, camera: awalKam([[162, 33, 3.2], [171, 38, 1.8]]), awal: [{ tint: 0.24, color: '#ff8a3a', dur: 0 }], actors: [{ id: 'raka', sprite: 'sl_raka', x: 163, y: 38, depth: 12, scale: 0.85, tenang: true }, { id: 'bimo', sprite: 'sl_murid_c_main', x: 180, y: 38, depth: 12.1, scale: 0.85, face: 'left', tenang: true }] }),
      // cilok habis sebelum sempat menatap; rumah tenang, sepuluh menit saja
      tempat('kantin', [
        potong(3440, L('p12-3',
          pada(0, cam([104, 72, 1.5], [100, 76, 1.08], 1700)), ...v([pada(200, { gerak: 'ujang', dy: 13, dur: 160 }), pada(620, { gerak: 'ujang', dy: 31, dur: 200 })], []), ...[5, 4, 3, 2, 1, 0].flatMap((n, i) => [pada(80 + i * 210, { gerak: `c${n}`, dy: -4, dur: 90 }), pada(190 + i * 210, { hide: `c${n}`, dur: 70 })]).flat(), ...['raka', 'naya', 'mb'].map((id, i) => lompat(id, 150 + i * 260, 4)).flat(), ...['raka', 'naya', 'mb'].map((id, i) => lompat(id, 900 + i * 200, 3)).flat(), pada(860, { ...kw('*HABIS!*'), besar: 1.25, ...v({}, { y: 0.125 }) }, { sfx: 'kaching', vol: 0.35 }, jadi('ujang', 'sl_ujang_panik')), pada(1400, ...['raka', 'naya', 'mb'].map(id => ({ hide: id, dur: 200 })), { show: 'satu', dur: 60 }, { hide: 'ujang', dur: 100 }), pada(1500, kw(''), cam([100, 96, 3.2], [100, 92, 1.7], 480, 'Cubic.easeInOut')), pada(2020, kw('TIDAK SEMPAT *MENATAP*'), { gerak: 'satu', sudut: -2, dur: 160 }), pada(2250, { gerak: 'satu', sudut: 2, dur: 160 }), pada(2500, { gerak: 'satu', dur: 160 }))),
      ], { clock: 'SENIN', langit: 24, endPause: 0, camera: awalKam([[104, 72, 1.44], [100, 73, 0.98]]), props: [...cilokTumpuk(), { id: 'satu', sprite: 'sl_cilok_satu', x: 100, y: 104, scale: 1.8, depth: 21, hidden: true }],
        actors: [{ id: 'ujang', sprite: 'sl_ujang', x: 100, y: 64, depth: 12, scale: 1.55, tenang: true }, demo('raka', 'raka_srg', v(54, 80), v(103, 124), 1.45, { depth: 30 }), demo('naya', 'naya_srg', v(142, 101), v(103, 125), 1.45, { depth: 30.1, ...v({ face: 'left' }, {}) }), demo('mb', 'murid_b', v(157, 121), v(102, 124), 1.45, { depth: 30, ...v({ face: 'left' }, {}) })], awal: [jadi('ujang', 'sl_ujang_senang'), jadi('raka', 'sl_raka_srg_senang'), jadi('naya', 'sl_naya_srg_senang'), jadi('mb', 'sl_murid_b_senang')] }),
      tempat('ruang', [
        potong(7950, lanjut(
          pada(3440, { music: true, tipis: 0.5 }, cam([46, 66, 2.6], [44, 68, 1.5], 2000)), pada(4260, { tag: 'lastri', text: 'BU LASTRI', color: KORAL }, { sfx: 'pop', vol: 0.3 }), pada(5100, { gerak: 'lastri', sy: 0.95, dur: 420 }), pada(5500, { untag: 'lastri' }, { gerak: 'lastri', dur: 420 }), pada(5700, kw('*KETENANGAN*'), { stiker: 'santai', at: v([0.3, 0.3], [0.76, 0.32]), size: 1, life: 1200 }), pada(6300, kw(''), cam([108, 35, 1.6], [104, 48, 1.12], 420, 'Cubic.easeInOut')),
          pada(6560, { ...kw('*10 MENIT* KEMUDIAN') }, { gerak: 'jM', sudut: 60, dur: 700, ease: 'Linear' }), ...[0, 1, 2].map(i => pada(6620 + i * 240, { sfx: 'tick', vol: 0.3 })).flat(), pada(7300, cam([46, 66, 2.2], [46, 68, 1.4], 500, 'Cubic.easeInOut'), kw('')), pada(7500, jadi('lastri', 'sl_lastri_duduk_bosan'), { gerak: 'lastri', sudut: -4, dur: 180 }))),
      ], { clock: 'SENIN', endPause: 0, camera: awalKam([[46, 66, 2.3], [44, 67, 1.35]]), props: jamDinding(240, 112, 19.4), actors: [{ id: 'lastri', sprite: 'sl_lastri', x: 42, y: 80, depth: 12, scale: 1.5, tenang: true }], awal: [jadi('lastri', 'sl_lastri_duduk_senang')] }),
      tempat('ruang', [
        lanjut(pada(7950, cam([100, 66, 1.68], [100, 62, 1.36], 1500)), pada(8250, { ucap: 'bay', text: 'Kok sepi, ya.', ukuran: 28 }, { gerak: 'muka', dy: 1, sy: 0.985, dur: 500, ease: 'Sine.easeInOut' })),
        { gerak: 'muka', sudut: -2, dur: 420, ease: 'Sine.easeInOut' }, napas(950),
      ], { clock: 'SENIN', endPause: 0, camera: awalKam([[100, 66, 1.6], [100, 61, 1.28]]), props: [{ id: 'muka', sprite: 'sl_lastri_face_haru', x: 100, y: v(94, 105), scale: v(0.75, 0.88), depth: 20 }], actors: [{ id: 'bay', sprite: 'sl_lastri', x: 100, y: v(88, 90), depth: 10, scale: v(2, 2.1), tenang: true }] }),
      // jawaban hook
      tempat('gerbang_lama', [
        potong(4640, L('p12-4',
          pada(0, { music: true, tipis: 0.45 }, cam([160, 84, 2.9], [160, 81, 1.7], 3000, 'Sine.easeInOut')), pada(220, { ...kw('*KENAPA*'), besar: 1.2 }), pada(750, kw('SI *JUARA REBAHAN*'), jadi('raka', 'sl_raka_peluk_lirik_ka')), pada(1700, kw('MEMELUK *SERAGAMNYA?*'), jadi('raka', 'sl_raka_peluk_haru'), { gerak: 'raka', sx: 0.94, sudut: 3, dur: 260 }), pada(2300, { gerak: 'raka', dur: 400 }), pada(3050, kw('')), pada(3380, cam([163, 88, 4.6], [164, 86, 2.5], 1100, 'Cubic.easeInOut')), pada(3700, { gerak: 'raka', sx: 0.96, dur: 400 }))),
      ], { clock: 'BULAN 3', langit: 24, endPause: 0, camera: awalKam([[160, 82, 2.4], [160, 80, 1.45]]), actors: [demo('raka', 'raka', 161, 97, 1.5)], awal: [jadi('raka', 'sl_raka_peluk_bosan'), { tint: 0.25, color: '#c98a3a', dur: 0 }] }),
      tempat('kamar', [
        potong(5860, lanjut(
          pada(4640, cam([97, 70, 2], [97, 70, 1.2], 1200)), pada(4700, { gerak: 'kal', sudut: 1, dur: 200 }), pada(5130, { pop: 'sen' }, { sfx: 'success', vol: 0.4 }, { ...kw('HARI *SENIN*'), besar: 1.15, warna: '#8fc0ff' }))),
      ], { endPause: 0, camera: awalKam([[97, 68, 1.8], [97, 68, 1.12]]), props: [{ id: 'kal', sprite: 'sl_kalender', x: 97, y: 88, scale: 1.02, depth: 14 }, { id: 'sen', sprite: 'sl_senin', x: selKal(1, 1, 97, 88, 1.02).to, y: selKal(1, 1, 97, 88, 1.02).toY - 0.3, scale: 0.88, depth: 15, hidden: true }] }),
      tempat('lapangan_liar', [
        potong(7120, lanjut(
          pada(5860, cam([94, 79, 2.6], [95, 72.5, 1.24], 1200)), pada(6020, { gerak: 'jaya', dx: 0.6, sudut: 3, dur: 80 }), pada(6120, { swap: 'jaya', to: 'sl_jaya_bel_1', dur: 0 }, { sfx: 'bel', vol: 0.28 }, kw('BEL *ISTIRAHAT*')), deringBel(6120).slice(0, 5), pada(6450, { swap: 'jaya', to: 'sl_jaya_bel_0', dur: 0 }, { gerak: 'jaya', dur: 300 }))),
      ], { endPause: 0, camera: awalKam([[94, 78, 2.2], [95, 73, 1.14]]), props: [{ id: 'bel', sprite: 'sl_bel', x: 105.6, y: 94.8, scale: T, depth: 10 }], actors: [{ id: 'jaya', sprite: 'sl_jaya', x: 83.4, y: 96, depth: 12, tenang: true }], awal: [SORE, jadi('jaya', 'sl_jaya_bel'), { gerak: 'jaya', dx: -1.8, sudut: -6, dur: 0 }] }),
      tempat('kelas', [
        potong(8420, lanjut(
          pada(7120, cam([99, 104, 2.5], [98.5, 104, 1.28], 1300)), pada(7300, { face: 'bimo', dir: 'left' }, { gerak: 'raka', sudut: 4, dur: 240 }), pada(7680, kw('ADA *BIMO*'), { gerak: 'bimo', dy: -3, dur: 150 }), pada(7840, { gerak: 'bimo', dur: 170 }, { gerak: 'raka', dur: 240 }))),
      ], { endPause: 0, camera: awalKam([[99, 102, 2.2], [98.5, 103, 1.14]]), props: mejaKelas(), actors: muridKelas(LIMA), awal: mimik('senang', LIMA) }),
      peta([
        potong(10160, lanjut(
          pada(8420, { music: true, tipis: 0.7 }, cam([46, 66, 2.4], [45, 66, 1.42], 1700)), pada(8560, { pop: 'skor' }, { sfx: 'pop', vol: 0.35 }), pada(9000, kw('LIBUR *CUMA ENAK...*')), pada(9320, { gerak: 'skor', sx: 1.04, sy: 1.04, dur: 160 }), pada(9500, { gerak: 'skor', dur: 200 }))),
      ], { transition: 'hard', endPause: 0, buang: [SKL], camera: awalKam([[46, 66, 2.1], [45, 66, 1.28]]), props: [...sekolahPeta('buka', 'buka'), { id: 'skor', sprite: 'sl_skor_54', x: 45, y: 74, scale: 0.72, depth: 30, hidden: true }] }),
      tempat('kelas', [
        lanjut(pada(10160, { quote: 'LIBUR ENAK KALAU ADA TEMPAT KEMBALI', ukuran: v(34, 36), dur: 2200 })), napas(1250),
      ], { endPause: 0, camera: awalKam([[99, 102, 2.2], [98.5, 103, 1.14]]), props: mejaKelas(), actors: muridKelas(LIMA), awal: mimik('senang', LIMA) }),
      // Andi pulang
      peta([
        L('p12-5',
          pada(0, { music: true, tipis: 1 }, { move: 'andi', to: 98, toY: 38, dur: 3900 }, cam([98, 27, 3.2], [98, 33, 1.42], 3900, 'Sine.easeInOut')), ...Array.from({ length: 13 }, (_, i) => pada(i * 300, { gerak: 'ck', dy: -1 - i * 1.7, dur: 290, ease: 'Linear' })).flat(), pada(v(620, 380), { tag: 'andi', text: 'ANDI', color: TEAL }), pada(760, kw('PULANG *PALING LELAH*')), pada(1500, { untag: 'andi' }, kw('')), pada(2200, { ...kw('DICARI *SETAHUN:*'), ...v({ x: 0.3 }, {}) }), pada(3080, { ...kw('*TUTUP TEKO*'), besar: 1.15, ...v({ x: 0.3 }, {}) }), pada(4150, kw(''), jadi('andi', 'sl_andi_lelah')), pada(4990, { ...kw('ADA *DI ATAS TEKO*'), besar: 1.1 }, { sfx: 'success', vol: 0.4 }, jadi('andi', 'sl_andi_duduk_lelah'), { gerak: 'andi', dy: 1, sy: 0.92, dur: 160 }, cam([98, 30, 4.4], [98, 33, 1.8], 420, 'Cubic.easeOut')), pada(5170, { gerak: 'andi', dur: 180 }), pada(5400, { stiker: 'capek', at: v([0.66, 0.36], [0.76, 0.42]), size: 1, life: 1900 })),
        { gerak: 'andi', dy: 0.8, sy: 0.95, dur: 420 }, { wait: 430 }, { gerak: 'andi', dur: 420 }, napas(500),
      ], { transition: 'swipe', endPause: 0, camera: awalKam([[98, 53, 3.2], [98, 50, 1.42]]), actors: [{ id: 'andi', sprite: 'andi', x: 98, y: 62, depth: 12, scale: 1, tenang: true }], props: [{ id: 'ck', sprite: 'sl_cilok_plastik', x: 103.5, y: 60, scale: 0.6, depth: 12.5 }] }),
      // giliran penonton
      tempat('kelas', [
        L('p12-6',
          pada(0, cam([97, 75, 1.64], [97, 95, 1.0], 3000)), pada(60, kw('KALAU *KAMU?*'), ...LIMA.map(id => ({ gerak: id, dy: -2, dur: 150 }))), pada(220, ...LIMA.map(id => ({ gerak: id, dur: 170 }))), pada(1000, kw('')), pada(1050, { bigHook: ' ', size: 20, y: v(16, 112), dim: 0, chips: [['1 MINGGU', BIRU], ['1 BULAN', TEAL], ['1 TAHUN', KORAL]], chipSize: v(34, 19), chipsAt: [100, 450, 800], dur: 3900 }), ...[0, 1, 2].map(i => pada(1200 + i * 350, { gerak: LIMA[i], dy: -3, dur: 130 }).concat(pada(1340 + i * 350, { gerak: LIMA[i], dur: 150 }))).flat(), pada(2460, { gerak: 'raka', sudut: 4, dur: 220 }), pada(2800, { gerak: 'raka', dur: 220 }), pada(3440, { ...kw('TULIS *ANGKANYA*'), besar: 1.15 }, { sfx: 'notif', vol: 0.35 }), pada(3700, { gerak: 'bimo', sudut: -4, dur: 220 }), pada(4100, { gerak: 'bimo', dur: 220 })),
        { gerak: 'naya', dy: -2, dur: 160 }, { wait: 170 }, { gerak: 'naya', dur: 180 }, napas(550),
      ], { endPause: 0, camera: awalKam([[97, 74, 1.56], [97, 94, 0.94]]), props: mejaKelas(), actors: muridKelas(LIMA), awal: mimik('senang', LIMA) }),
      // penutup: dua jam pelajaran saja
      tempat('kelas', [
        potong(3980, L('p12-7',
          pada(0, { music: true, tipis: 0.6 }, cam([88, 104, 2.3], [90, 103, 1.2], 1100)), pada(200, { gerak: 'raka', dy: -1.5, dur: 200 }), pada(450, { gerak: 'raka', dur: 220 }), pada(1000, cam([104, 69, 1.55], [98, 84, 1.0], 380, 'Cubic.easeInOut')), pada(1150, { gerak: 'jJ', sudut: 60, dur: 1150, ease: 'Linear' }, { gerak: 'jM', sudut: 720, dur: 1150, ease: 'Linear' }, kw('BARU *DUA JAM*')), ...[0, 1, 2].map(i => pada(1200 + i * 330, { sfx: 'tick', vol: 0.3 })).flat(), pada(2500, kw(''), cam([88, 102, 2.2], [92, 101, 1.14], 420, 'Cubic.easeInOut')),
          pada(3000, jadi('raka', 'sl_raka_srg_teriak'), { gerak: 'raka', dy: -5, dur: 160, ease: 'Back.easeOut' }, { sfx: 'pop', vol: 0.35 }, kw('*ANGKAT TANGAN*')), pada(3350, { face: 'bimo', dir: 'left' }, { face: 'mb', dir: 'left' }, { face: 'ma', dir: 'left' }, ...['bimo', 'ma', 'mb', 'naya'].map(id => ({ gerak: id, sudut: -4, dur: 200 }))))),
      ], { endPause: 0, camera: awalKam([[88, 102, 2.1], [90, 101, 1.12]]), props: [...jamDinding(210, 122, 45), ...mejaKelas()], actors: muridKelas(LIMA) }),
      tempat('kelas', [
        lanjut(
          pada(3980, { music: false, dur: 400 }, cam([100, 66, 1.66], [100, 62, 1.38], 2600)), pada(4450, { ...kw('*SERIUS*'), ...v({ y: 0.955 }, { y: 0.405 }) }), pada(5000, kw('')), pada(5310, { ucap: 'bay', text: 'KAPAN LIBUR?', ukuran: 32, ...v({ dy: 34 }, {}) }, { gerak: 'muka', dy: -1.5, sy: 1.02, dur: 140 }), pada(5470, { gerak: 'muka', dur: 180 })),
        // hening: muka datar dibiarkan, lalu seisi kelas meledak
        napas(120),
      ], { endPause: 0, camera: awalKam([[100, 66, 1.58], [100, 61, 1.28]]), props: [{ id: 'muka', sprite: 'sl_raka_srg_face_bosan', x: 100, y: v(94, 105), scale: v(0.75, 0.88), depth: 20 }], actors: [{ id: 'bay', sprite: 'sl_raka_srg', x: 100, y: v(88, 90), depth: 10, scale: v(2, 2.1), tenang: true }] }),
      tempat('kelas', [
        { music: true, tipis: 1 }, { sfx: 'bel', vol: 0.8 }, { konfeti: 40 }, ...LIMA.filter(id => id !== 'ma').map(id => ({ sorak: id, tinggi: 6, lama: 420 })), cam([97, 72, 1.52], [97, 91, 0.97], 420, v('Cubic.easeOut', 'Back.easeOut')), { wait: 520 }, { pop: 'skor' }, { sfx: 'stamp', vol: 0.6 }, { shake: 160, ...v({ kuat: 0.004 }, {}) }, { wait: 700 }, { konfeti: 30 }, { sfx: 'success', vol: 0.6 }, ...[4, -4, 4, -4, 0].flatMap(a => [{ gerak: 'ma', sudut: a, dur: 260 }, { wait: 300 }]), cam([97, 72, 1.56], [97, 91.5, 1.0], 2600), napas(900),
        { music: false, dur: 700 }, { tint: 1, color: '#000000', dur: 1000 }, napas(1000),
      ], { endPause: 0, camera: awalKam([[97, 72, 1.42], [97, 94, 0.94]]), props: [...mejaKelas(), { id: 'skor', sprite: 'sl_skor_55', x: 97, y: v(62, 60), scale: v(0.8, 0.8), depth: 15, hidden: true }], actors: muridKelas(LIMA), awal: mimik('senang', LIMA) }),
    ] },
  ],
};
