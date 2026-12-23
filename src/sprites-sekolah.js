// ============================================================
//  SPRITE "ANDAIKAN SEKOLAH LIBUR SETAHUN" (stories/sekolah-libur.js) — awalan kunci sl_
//  Aktif hanya bila STORY.sekolah = true (video lain tidak tersentuh).
//  Dua sisi warna: SEKOLAH biru tua/putih, LIBUR kuning matahari/koral (SL_PAL).
//  Tokoh HD (grid 29x40) dirakit dari kerangka: kepala + badan + lengan/kaki bersendi (slRakit), satu desain untuk peta & adegan dekat.
//    sl_<tokoh> (diam/jalan) · sl_<tokoh>_lari (3 frame) · sl_<tokoh>_duduk[_<ekspresi>] · sl_<tokoh>_<ekspresi>
//    ekspresi: senang · bosan · panik · lelah · haru (utama) + teriak · nangis (sebagian tokoh)
//    pose khas: raka_rebahan|tidur|sorak|peluk · naya_papan · dodo_angkat|sorak · lastri_sendok|demo|daftar · ujang_topang · jaya_bel (2 frame) · jago_kokok
//    seragam sekolah: akhiran _srg (sl_raka_srg, sl_naya_srg). Wajah besar 44x56: sl_<tokoh>_face_<ekspresi>
//  Andi = sprite tetap `andi`; sl_andi_<ekspresi> memakai piksel sprite itu, hanya mimiknya yang diganti.
//  Latar dekat 320x180: sl_latar_* (+ _ext untuk 9:16). Kerapatan: 1 sel latar = 1 sel tokoh. Butuh sprites-pikiran.js (alat bpAlat, bpTulis, bpKayu, …).
// ============================================================
const SL_PAL = { sekolah: ['#1f3a7a', '#ffffff', '#4f7fd0'], libur: ['#ffd23f', '#ff6b57', '#fff3c4'] };
const SL_EKSPRESI = ['senang', 'bosan', 'panik', 'lelah', 'haru'];
const SL_NAVY = '#24407f', SL_ABU = '#737d93', SL_K = HD_INK, SL_AIR = '#55b8f2';
// S kulit · H rambut/kerudung · T baju · B bawahan · umur: dewasa|remaja|gadis|ibu|anak (SL_UKUR)
const SL_LOOK = {
  raka:     { umur: 'remaja', S: '#e8ad80', H: '#33263a', rambut: 'bantal', atas: 'kaos', T: '#ffd23f', bawah: 'pendek', B: '#35549c', alas: 'sandal', ekstra: 'sarung' },
  raka_srg: { umur: 'remaja', S: '#e8ad80', H: '#33263a', rambut: 'bantal', atas: 'seragam', T: '#ffffff', bawah: 'celana', B: SL_ABU, alas: 'sepatu' },
  naya:     { umur: 'gadis', S: '#f0be96', H: '#ff8a6b', rambut: 'kerudung', atas: 'tunik', T: '#8fd0f4', bawah: 'rok', B: '#35549c', alas: 'sepatu', kacamata: true, panjang: true },
  naya_srg: { umur: 'gadis', S: '#f0be96', H: '#f4f6fb', rambut: 'kerudung', atas: 'seragam', T: '#ffffff', bawah: 'rok', B: SL_ABU, alas: 'sepatu', kacamata: true, panjang: true },
  dodo:     { umur: 'anak', S: '#e8ad80', H: '#33263a', rambut: 'topi_balik', C: '#2f9be0', atas: 'garis', T: '#f7f7ef', T2: '#4fb86a', bawah: 'pendek', B: '#8a6a4a', alas: 'sandal', ekstra: 'jubah' },
  lastri:   { umur: 'ibu', S: '#d99a6c', H: '#3a2622', rambut: 'gelung', atas: 'daster', T: '#3f9a7a', bawah: 'rok', B: '#3f9a7a', alas: 'sandal', celemek: '#ffd23f' },
  ujang:    { umur: 'dewasa', S: '#c98a5a', H: '#2b2430', rambut: 'topi', C: '#e8593f', atas: 'kemeja', T: '#7cc0e8', bawah: 'celana', B: '#5a4a42', alas: 'sandal', ekstra: 'handuk', janggut: true },
  jaya:     { umur: 'dewasa', S: '#c98a5a', H: '#6a6f7e', rambut: 'pet', C: '#1f3468', atas: 'satpam', T: '#f2f5fa', bawah: 'celana', B: '#24407f', alas: 'sepatu', kumis: '#4a4d5a' },
  // figuran
  sopir:    { umur: 'dewasa', S: '#b97a4c', H: '#2b2430', rambut: 'datar', C: '#4d7a6c', atas: 'kemeja', T: '#ff9a3c', bawah: 'celana', B: '#3f5a52', alas: 'sandal', kumis: '#5a3a28', kumisTipis: true, ekstra: 'handuk_bahu' },
  murid_a:  { umur: 'remaja', S: '#c98a5a', H: '#241f2e', rambut: 'keriting', atas: 'seragam', T: '#ffffff', bawah: 'celana', B: SL_ABU, alas: 'sepatu' },
  murid_b:  { umur: 'gadis', S: '#f4c29a', H: '#4a2f22', rambut: 'kuncir', atas: 'seragam', T: '#ffffff', bawah: 'rok', B: SL_ABU, alas: 'sepatu', panjang: true },
  murid_c:  { umur: 'remaja', S: '#f0be96', H: '#2b2430', rambut: 'cepak', atas: 'seragam', T: '#ffffff', bawah: 'celana', B: SL_ABU, alas: 'sepatu' },
  murid_d:  { umur: 'gadis', S: '#d99a6c', H: '#f4f6fb', rambut: 'kerudung', atas: 'seragam', T: '#ffffff', bawah: 'rok', B: SL_ABU, alas: 'sepatu', panjang: true },
  murid_a_main: { umur: 'remaja', S: '#c98a5a', H: '#241f2e', rambut: 'keriting', atas: 'kaos', T: '#4fb0d8', bawah: 'celana', B: '#4a4458', alas: 'sandal' },   // baju main: dipakai selama LIBUR
  murid_b_main: { umur: 'gadis', S: '#f4c29a', H: '#4a2f22', rambut: 'kuncir', atas: 'kaos', T: '#b98ae0', bawah: 'celana', B: '#35549c', alas: 'sepatu', panjang: true },
  murid_c_main: { umur: 'remaja', S: '#f0be96', H: '#2b2430', rambut: 'cepak', atas: 'kaos', T: '#8fce5a', bawah: 'celana', B: '#6a4a3a', alas: 'sandal' },
  murid_d_main: { umur: 'gadis', S: '#d99a6c', H: '#ffd23f', rambut: 'kerudung', atas: 'tunik', T: '#3fae8a', bawah: 'rok', B: '#5a4a80', alas: 'sepatu', panjang: true },
  ortu_a:   { umur: 'dewasa', S: '#d99a6c', H: '#3a3a48', rambut: 'klimis', atas: 'kotak', T: '#e8593f', bawah: 'celana', B: '#4a4a5c', alas: 'sepatu', kacamata: true },
  ortu_b:   { umur: 'ibu', S: '#e8ad80', H: '#5fb0a0', rambut: 'kerudung', atas: 'tunik', T: '#f2b84a', bawah: 'rok', B: '#6a4a5a', alas: 'sepatu', panjang: true },
  ortu_c:   { umur: 'ibu', S: '#f0be96', H: '#4a2f22', rambut: 'rol', atas: 'daster', T: '#d86a8a', bawah: 'rok', B: '#d86a8a', alas: 'sandal' },
};
const SL_CAST = {
  raka:   { nama: 'Raka', umur: '16 th · juara rebahan', note: 'Rambut bantal, sarung selempang|Bulan ke-3: diam-diam|pakai seragam di rumah' },
  naya:   { nama: 'Naya', umur: '16 th · ranking 1', note: 'Kerudung, kacamata bulat|Tidak bisa libur:|Jago pun dapat jadwal piket' },
  dodo:   { nama: 'Dodo', umur: '8 th · adik Raka', note: 'Topi terbalik, plester lutut|jubah handuk|Tenaganya tidak pernah habis' },
  lastri: { nama: 'Bu Lastri', umur: 'ibu Raka & Dodo', note: 'Gelung, celemek, sendok sayur|Hari 1: "asyik, dibantu anak"|Bulan 3: demo di gerbang' },
  ujang:  { nama: 'Mang Ujang', umur: 'penjual cilok', note: 'Topi, handuk di leher|Hafal pesanan semua murid|Sekarang cilok menatap balik' },
  sopir:  { nama: 'Sopir Angkot', umur: 'figuran', note: 'Topi pet kain, handuk di bahu|Dulu rebutan penumpang seragam|Sekarang menunggu di angkot kosong' },
  jaya:   { nama: 'Pak Jaya', umur: 'penjaga sekolah', note: 'Kumis, peluit, topi pet|Bel tetap dibunyikan tiap jam|untuk sekolah kosong' },
};
const SL_UKUR = { dewasa: { k: 7, b: 10, h: 6, r: 8.5 }, remaja: { k: 6, b: 10, h: 6, r: 8.5 }, gadis: { k: 7, b: 9, h: 6, r: 8.5 }, ibu: { k: 6, b: 9, h: 6, r: 8.5 }, anak: { k: 7, b: 7, h: 5, r: 8 } };

// ---------- alat sel ----------
function slG(W, H) {
  const G = bpAlat(Array.from({ length: H }, () => Array(W).fill(null))); G.W = W; G.H = H;
  G.poly = (pts, c) => { const ys = pts.map(p => p[1]); for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) { const xs = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; if ((a[1] <= y) !== (b[1] <= y)) xs.push(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }); xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.ceil(xs[i] - 0.3); x <= Math.floor(xs[i + 1] + 0.3); x++) G.px(x, y, typeof c === 'function' ? c(x, y) : c); } };
  G.batang = (x0, y0, x1, y1, w, c) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)), a = Math.floor(w / 2); for (let i = 0; i <= n; i++) { const X = Math.round(x0 + (x1 - x0) * i / n) - a, Y = Math.round(y0 + (y1 - y0) * i / n) - a; for (let q = 0; q < w; q++) for (let p = 0; p < w; p++) if (w < 4 || !((p === 0 || p === w - 1) && (q === 0 || q === w - 1))) G.px(X + p, Y + q, c); } };
  return G;
}
// satu bagian tubuh: digambar terpisah, diberi cahaya/bayang tepi, lalu ditempel dengan garis dalam bila menimpa bagian lain
function slLapis(G, gambar, o = {}) {
  const T = slG(G.W, G.H), t = T.g, g = G.g; gambar(T); const ada = (x, y) => !!(t[y] && t[y][x]);
  const hasil = t.map((r, y) => r.map((v, x) => !v || o.datar || v[0] !== '#' ? v : !ada(x + 1, y) || !ada(x, y + 1) ? hdDark(v, 0.17) : !ada(x - 1, y) ? hdLite(v, 0.14) : v));
  if (o.garis !== false) for (let y = 0; y < G.H; y++) for (let x = 0; x < G.W; x++) if (!t[y][x] && g[y][x]) { const s = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([a, b]) => ada(x + a, y + b)); if (s) { const v = t[y + s[1]][x + s[0]]; g[y][x] = o.tepi || (v[0] === '#' ? hdDark(v, 0.62) : SL_K); } }
  hasil.forEach((r, y) => r.forEach((v, x) => { if (v) g[y][x] = v; }));
}
const slPotong = (G, cx, by, w, h) => { const x0 = cx - Math.floor(w / 2), out = []; for (let y = by - h; y < by; y++) out.push(Array.from({ length: w }, (_, i) => (G.g[y] || [])[x0 + i] || null)); return out; };

// ---------- kepala (dipakai kecil k=1 & wajah besar k=1,85: bentuk rambut/topi sama persis) ----------
function slKepala(G, cx, cy, k, L, hd = 0) {
  const S = L.S, S2 = hdDark(S, 0.2), H = L.H, H2 = hdDark(H, 0.3), HL = hdLite(H, 0.28), R = L.rambut, r = (SL_UKUR[L.umur] || SL_UKUR.dewasa).r;
  const X = v => cx + v * k, Y = v => cy + v * k, pp = pts => pts.map(([x, y]) => [X(x), Y(y)]);
  const E = (T, x, y, rx, ry, c) => T.ell(X(x), Y(y), rx * k, ry * k, c), Q = (T, x0, y0, x1, y1, c) => T.rect(Math.round(X(x0)), Math.round(Y(y0)), Math.round(X(x1) + (k - 1)), Math.round(Y(y1) + (k - 1)), c);
  const tiap = (T, f) => { for (let y = Math.floor(cy - 14 * k); y <= cy + 16 * k; y++) for (let x = Math.floor(cx - 14 * k); x <= cx + 14 * k; x++) { const c = f((x - cx) / k, (y - cy) / k); if (c) T.px(x, y, c); } };
  const dalam = (x, y, rx, ry, oy = 0) => (x / rx) ** 2 + ((y - oy) / ry) ** 2 <= 1.02;
  // di belakang kepala
  if (R === 'kuncir') slLapis(G, T => { T.poly(pp([[-6, -7], [-11, -8], [-13, -3], [-12.5, 4], [-10, 8], [-9, 3], [-8, -1]]), H); Q(T, -8, -7, -7, -4, '#ffd23f'); });
  if (R === 'gelung') slLapis(G, T => { E(T, 2.4, -10.2, 3.6, 2.8, H); T.line(X(0.6), Y(-11.2), X(3), Y(-12), HL, Math.max(1, Math.round(k * 0.7))); T.batang(X(3), Y(-9.4), X(8), Y(-11.6), Math.max(1, Math.round(k * 0.8)), '#ffd23f'); });
  if (R === 'topi_balik') slLapis(G, T => T.poly(pp([[-6, -3], [-12, -1], [-13, 1.4], [-11, 2], [-6, 0]]), hdDark(L.C, 0.2)));
  // telinga + wajah
  if (R !== 'kerudung') { slLapis(G, T => { E(T, -8.2 + hd * 0.4, 0.6, 1.5, 2, S); if (hd < 2) E(T, 8.2 - hd * 0.4, 0.6, 1.5, 2, S2); }); }
  slLapis(G, T => tiap(T, (x, y) => dalam(x, y, r - 0.1, r + 0.1) ? (dalam(x + 1.1, y + 1, r - 0.1, r + 0.1) || x + y < 3 ? S : S2) : null), { datar: true });
  const capa = (poni, samping = 1.5, rx = r + 0.7, ry = r + 0.9) => slLapis(G, T => tiap(T, (x, y) => dalam(x, y, rx, ry, -0.6) && (y <= poni(x - hd * 0.8) || (x < -6.8 + hd * 0.6 || x > 6.9 + hd * 0.6) && y <= samping) ? (x > 5.2 ? H2 : H) : null), { datar: true });
  const kilau = (x = -4, y = -7.2) => { G.line(X(x), Y(y), X(x + 3), Y(y - 0.6), HL, Math.max(1, Math.round(k * 0.7))); };
  const poniBiasa = x => -4.4 + [1, 2, 1, 0, 1, 2, 2, 1, 0][Math.floor(Math.abs(x + 4)) % 9] * 0.9;
  if (R === 'bantal') {                                       // rambut bantal: penyok di kanan, berdiri miring ke kiri
    capa(x => -4.6 + (x < 0 ? 1.4 : 0) + (Math.floor(x + 20) % 3 ? 0.9 : 0), 1);
    slLapis(G, T => { T.poly(pp([[-7.4, 0], [-9.4, -1.5], [-11.8, -4.4], [-9.6, -4.6], [-12.2, -9.4], [-8.4, -7.6], [-8.8, -12], [-4.8, -9.4], [-3.4, -12.2], [-0.8, -9], [2.4, -10.6], [3.4, -8.4], [6, -7.6], [3, -5.6], [-2, -5], [-6, -3.6]]), H); });
    for (const [a, b, c, d] of [[-9.6, -8, -6.6, -5.6], [-7.4, -10, -4.8, -7], [-3, -10.6, -2, -7.4]]) G.line(X(a), Y(b), X(c), Y(d), HL, 1);
    G.line(X(3), Y(-7.4), X(6.4), Y(-5.4), H2, 1);
  }
  if (R === 'cepak' || R === 'klimis') { capa(R === 'klimis' ? x => (x < -2 ? -5.4 + (x + 9) * 0.22 : -5.4) : poniBiasa, 0.6); if (R === 'cepak') slLapis(G, T => { for (const x of [-5, -1.6, 1.8]) T.poly(pp([[x - 1.6, -7.6], [x + 1.4, -11.2], [x + 2.6, -7.6]]), H); }); kilau(-5, -7); if (R === 'klimis') G.line(X(-2.6), Y(-9), X(-2), Y(-5.6), H2, 1); }
  if (R === 'keriting') { capa(x => -4.6, 0); slLapis(G, T => { for (const [x, y, q] of [[-7.6, -3.4, 2.4], [-7, -6.6, 2.6], [-4, -9, 2.7], [0, -9.8, 2.8], [4, -9, 2.7], [7, -6.6, 2.6], [7.8, -3.4, 2.3], [-3.6, -6, 2.3], [0.4, -6.2, 2.3], [4, -6, 2.3]]) E(T, x, y, q, q, x > 5 ? H2 : H); }); for (const [x, y] of [[-7.4, -7.4], [-4.4, -9.8], [-0.6, -10.6], [3.4, -9.8], [-3.8, -6.6], [0.2, -6.8]]) { G.px(X(x), Y(y), HL); G.px(X(x + 1), Y(y - 0.4), HL); } }
  if (R === 'kuncir') { capa(x => -4 + (Math.abs(x) < 2.4 ? 1.2 : 0), 1.6); kilau(-5, -7); }
  if (R === 'gelung') { capa(x => -5.6 + Math.abs(x) * 0.34, 1); kilau(-5.4, -6.6); G.line(X(4), Y(-7.2), X(6.4), Y(-4.6), H2, 1); }
  if (R === 'rol') { capa(x => -5 + Math.abs(x) * 0.22, 1.4); for (const [x, y, c] of [[-6.4, -6.2, '#5ab8e8'], [-2.2, -8.6, '#ffd23f'], [2.4, -8.6, '#ff6b57'], [6.6, -6.2, '#5ab8e8']]) slLapis(G, T => { E(T, x, y, 2.4, 2, c); T.line(X(x - 1.4), Y(y - 0.8), X(x + 1), Y(y - 0.8), hdLite(c, 0.45), 1); T.line(X(x - 1.2), Y(y + 0.8), X(x + 1.2), Y(y + 0.8), hdDark(c, 0.3), 1); }); }
  if (R === 'kerudung') {
    const HJ2 = hdDark(H, 0.16), muka = (x, y) => ((x - hd * 0.7) / 6.6) ** 2 + ((y - 1.3) / 6.9) ** 2 <= 1 && y >= -4.8;
    slLapis(G, T => tiap(T, (x, y) => { const luar = dalam(x, y, 9.5, 9.7), jatuh = y >= 5 && y <= 12.6 && Math.abs(x) <= 7.6 + (y - 5) * 0.32; return (luar || jatuh) && !muka(x, y) ? (x > 5.4 ? HJ2 : H) : null; }), { datar: true });
    tiap(G, (x, y) => muka(x, y) && !muka(x, y - 1.2) ? HJ2 : null);
    G.line(X(-5.4), Y(-7.6), X(-1.6), Y(-8.6), hdLite(H, 0.45), Math.max(1, Math.round(k * 0.7)));
    for (const s of [-1, 1]) G.line(X(s * 5), Y(8), X(s * 7), Y(12), hdDark(H, 0.24), 1);
    G.line(X(-3), Y(8.6), X(2.4), Y(9.4), HJ2, Math.max(1, Math.round(k * 0.6))); G.line(X(2.4), Y(9.4), X(4), Y(12), HJ2, 1);
  }
  const C = L.C, C2 = C && hdDark(C, 0.28), CL = C && hdLite(C, 0.35);
  if (R === 'topi_balik') {                                   // lidah topi di belakang; celah tali pengatur + jambul di dahi
    capa(x => -3.2 + (Math.floor(x + 20) % 3 ? 0.9 : 0), 0.6);
    slLapis(G, T => { tiap(T, (x, y) => dalam(x, y, r + 1.1, r + 1.2, -0.8) && y <= -3.6 ? (x > 5 ? C2 : C) : null); });
    Q(G, -8.4, -4.4, 8.4, -4, C2); slLapis(G, T => E(T, 0.5, -5, 3, 1.8, H), { datar: true }); Q(G, -3, -3.8, 4, -3.4, CL); G.line(X(-5), Y(-7.6), X(-2), Y(-8.8), CL, Math.max(1, Math.round(k * 0.7))); Q(G, 0, -9.6, 1, -9.2, CL);
  }
  if (R === 'topi') {                                         // topi lidah ke depan (kanan)
    capa(x => -3.4, 0.8);
    slLapis(G, T => { tiap(T, (x, y) => dalam(x, y, r + 1, r + 1.2, -0.8) && y <= -4 ? (x > 5 ? C2 : C) : null); });
    slLapis(G, T => T.poly(pp([[-7.6, -4.6], [8.4 + hd, -4.6], [11 + hd, -2.6], [10 + hd, -1.8], [4, -2.6], [-6, -2.8]]), C2)); G.line(X(-5.4), Y(-7.2), X(-2.4), Y(-8.6), CL, Math.max(1, Math.round(k * 0.7))); slLapis(G, T => E(T, 1 + hd, -6.8, 2, 1.6, '#fff3c4'), { datar: true });
  }
  if (R === 'datar') {                                        // topi pet kain sopir angkot: mahkota lembut melebar, jahitan panel, kancing kain, lidah pendek
    capa(x => -3.4, 1);
    slLapis(G, T => T.poly(pp([[-8.6, -4.2], [-9.8, -6.4], [-8, -9], [-3.6, -10.6], [2.6, -10.6], [7.4, -8.8], [9.8, -6], [9.2, -4.2]]), (x, y) => ((x - cx) / k > 5.4 ? C2 : C)));
    for (const [a, b, c, d] of [[-0.6, -10, -4.6, -5.2], [0.6, -10, 4.6, -5.2]]) G.line(X(a), Y(b), X(c), Y(d), hdDark(C, 0.16), 1);
    slLapis(G, T => T.poly(pp([[-6.8, -4.6], [7.4 + hd, -4.6], [8.8 + hd, -3], [7.4 + hd, -2.2], [-5.6, -2.2], [-7.6, -3]]), C2)); G.line(X(-5), Y(-4), X(4), Y(-4), hdLite(C2, 0.16), Math.max(1, Math.round(k * 0.5)));
    G.line(X(-6.4), Y(-7.4), X(-4), Y(-9), CL, Math.max(1, Math.round(k * 0.7))); Q(G, -0.6, -11, 0.6, -10.6, C2);
  }
  if (R === 'pet') {                                          // topi pet penjaga: mahkota lebar, pita, lidah; lencana polos
    capa(x => -4, 1.4);
    slLapis(G, T => T.poly(pp([[-8.2, -5.4], [-10.4, -8.6], [-7.5, -11.2], [7.5, -11.2], [10.4, -8.6], [8.2, -5.4]]), (x, y) => (x - cx) / k > 5 ? C2 : C));
    slLapis(G, T => Q(T, -8.4, -6.2, 8.4, -4.6, '#ffffff')); slLapis(G, T => T.poly(pp([[-7, -4.4], [7.4, -4.4], [8.4, -2.4], [4, -2], [-4, -2], [-8, -2.4]]), '#1a1c2c')); G.line(X(-5), Y(-3.4), X(-1), Y(-3.4), '#5a6690', 1);
    slLapis(G, T => E(T, 0, -8, 1.7, 1.7, '#ffd23f'), { datar: true });
  }
}

// ---------- mimik kecil (relatif ke pusat kepala) ----------
function slMimik(G, cx, cy, L, ex, hd = 0) {
  const K = SL_K, W = '#ffffff', S = L.S, S2 = hdDark(S, 0.28), kc = L.kacamata, A = L.rambut === 'kerudung' ? hdDark(S, 0.62) : hdDark(L.H, L.rambut === 'pet' ? 0.35 : 0.2), M = hdMix(S, '#e8433f', 0.5), RD = '#e43b44';
  const p = (x, y, c) => G.px(cx + x + hd, cy + y, c), r = (a, b, c, d, v) => G.rect(cx + a + hd, cy + b, cx + c + hd, cy + d, v), dua = f => { f(-1); f(1); };
  const m = L.kumis ? 1 : 0, topi = ['pet', 'topi', 'datar'].includes(L.rambut) ? 1 : 0;
  const alis = pts => { if (kc) return; pts.forEach(([x, y]) => dua(s => p(s * x, Math.max(y, topi ? -1 : -3), A))); };
  const tetes = (x, y) => { p(x + 1, y - 1, SL_AIR); r(x, y, x + 2, y + 2, SL_AIR); p(x + 1, y + 3, SL_AIR); p(x, y + 1, '#e0fbff'); };
  if (kc) dua(s => { r(s * 4 - 2, -1, s * 4 + 2, 3, hdMix(S, '#ffffff', 0.55)); });
  if (!ex || ex === 'biasa') {
    dua(s => { const x = s < 0 ? -4 : 3; r(x, 0, x + 1, 2, K); p(x, 0, W); if (!kc) r(s < 0 ? -6 : 5, 3, s < 0 ? -5 : 6, 3, M); });
    alis([[3, -2], [4, -2], [5, -2]]); p(0, 3, S2); r(-1, 5 + m, 1, 5 + m, '#a0405a'); p(-2, 4 + m, '#a0405a'); p(2, 4 + m, '#a0405a');
  } else if (ex === 'senang') {
    dua(s => { p(s * 6, 2, K); p(s * 6, 1, K); p(s * 5, 0, K); p(s * 4, 0, K); p(s * 3, 0, K); p(s * 2, 1, K); p(s * 2, 2, K); p(s * 5, 1, K); p(s * 3, 1, K); r(s < 0 ? -7 : 5, 3, s < 0 ? -5 : 7, 4, M); });
    alis([[3, -3], [4, -3], [5, -2]]); r(-4, 4 + m, 4, 4 + m, K); r(-4, 5 + m, 4, 5 + m, K); r(-3, 5 + m, 3, 5 + m, W); r(-3, 6 + m, 3, 6 + m, K); r(-2, 6 + m, 2, 6 + m, RD); r(-2, 7 + m, 2, 7 + m, K); if (!m) r(-1, 7, 1, 7, '#ff8fa0');
  } else if (ex === 'bosan') {                                // kelopak setengah tertutup, lirikan malas, mulut datar panjang
    dua(s => { const a = s < 0 ? -6 : 2; r(a, -1, a + 4, 0, hdDark(S, 0.14)); r(a, 1, a + 4, 1, K); r(a, 2, a + 4, 3, W); r(a + 2, 2, a + 3, 3, K); r(a + 1, 4, a + 3, 4, S2); });
    alis([[3, -2], [4, -2], [5, -2], [6, -2]]); r(-3, 6 + m, 3, 6 + m, K); p(4, 7 + m, K);
  } else if (ex === 'lirik_ki' || ex === 'lirik_ka') {       // takut ketahuan: mata terbuka, bola mata di sudut, mulut terkatup miring
    const g = ex === 'lirik_ki' ? 0 : 3, t = ex === 'lirik_ki' ? -1 : 1; dua(s => { const a = s < 0 ? -6 : 2; r(a, -1, a + 4, 3, K); r(a, 0, a + 4, 2, W); r(a + g, 0, a + g + 1, 2, K); });
    alis([[2, -3], [3, -4], [4, -4], [5, -3]]); r(-1 + t, 6 + m, 2 + t, 6 + m, K); p(t < 0 ? -2 + t : 3 + t, 5 + m, K);
  } else if (ex === 'sayu') {                                 // sedih yang ditahan: kelopak turun, mata ke bawah, pangkal alis naik, mulut melengkung ke bawah
    dua(s => { const a = s < 0 ? -6 : 2; r(a, 0, a + 4, 1, hdDark(S, 0.16)); r(a, 2, a + 4, 2, K); r(a, 3, a + 4, 3, W); r(a + 1, 3, a + 3, 3, K); r(a + 1, 4, a + 3, 4, S2); [[2, -1], [3, -1], [4, 0], [5, 0], [6, 1]].forEach(([x, y]) => p(s * x, y - 1, A)); });
    r(-2, 6 + m, 2, 6 + m, K); p(-3, 7 + m, K); p(3, 7 + m, K);
  } else if (ex === 'panik') {
    dua(s => { const a = s < 0 ? -6 : 2; r(a, -1, a + 4, 3, kc ? W : K); r(a + (kc ? 0 : 1), kc ? -1 : 0, a + (kc ? 4 : 3), kc ? 3 : 2, W); p(a + 2, 1, K); if (kc) p(a + 2, 2, K); });
    alis([[2, -4], [3, -4], [4, -3], [5, -3], [6, -2]]); r(-3, 5 + m, 3, 8, K); r(-2, 5 + m, 2, 5 + m, W); r(-2, 6 + m, 2, 7, RD); if (L.rambut !== 'kerudung') { tetes(-12 - hd, -7); } tetes(10 - hd, -7);
  } else if (ex === 'lelah') {                                // mata terpejam turun, kantong mata, lidah menjulur
    dua(s => { p(s * 6, 0, K); p(s * 6, 1, K); p(s * 5, 2, K); p(s * 4, 2, K); p(s * 3, 2, K); p(s * 2, 1, K); p(s * 5, 1, K); p(s * 3, 1, K); r(s < 0 ? -5 : 3, 4, s < 0 ? -3 : 5, 4, hdMix(S, '#5a4a9a', 0.45)); });
    alis([[2, -3], [3, -3], [4, -2], [5, -2], [6, -1]]); const q = L.rambut === 'kerudung' ? -1 : 0; r(-3, 6 + q, 3, 7 + m + q, K); r(-1, 7 + q, 2, 9 + q, '#ff8fa0'); p(0, 8 + q, '#d85a70');
    tetes(L.rambut === 'kerudung' ? 9 : 8, -3);
  } else if (ex === 'haru') {                                 // mata besar berkaca-kaca + air mata + senyum kecil
    dua(s => { const a = s < 0 ? -6 : 2; if (kc) { r(a, -1, a + 4, 3, W); r(a + 1, 0, a + 3, 2, K); p(a + 1, 0, W); } else { r(a, -1, a + 4, 3, K); p(a, -1, S); p(a + 4, -1, S); r(a + 1, 0, a + 2, 1, W); p(a + 3, 2, W); } r(a, 3, a + 4, 3, SL_AIR); const t = s < 0 ? a : a + 3; r(t, 4, t + 1, 7, SL_AIR); p(t, 5, '#e0fbff'); });
    alis([[2, -3], [3, -3], [4, -3], [5, -2], [6, -2]]); r(-1, 7, 1, 7, '#8a2f48'); p(-2, 6 + m * 0.5, '#8a2f48'); p(2, 6 + m * 0.5, '#8a2f48');
  } else if (ex === 'teriak') {                               // alis tegas, mulut lebar
    dua(s => { const x = s < 0 ? -5 : 3; r(x, 0, x + 2, 2, K); r(x, 0, x + 1, 0, W); }); if (!kc) [[6, -3], [5, -3], [5, -2], [4, -2], [3, -1], [2, -1]].forEach(([x, y]) => dua(s => p(s * x, y, A)));
    r(-4, 4 + m, 4, 8, K); r(-3, 5 + m, 3, 5 + m, W); r(-3, 6 + m, 3, 7, RD); r(-1, 7, 2, 7, '#ff8fa0'); p(-4, 8, S); p(4, 8, S);
  } else if (ex === 'nangis') {
    dua(s => { r(s < 0 ? -6 : 2, 1, s < 0 ? -2 : 6, 1, K); p(s * 6, 2, K); p(s * 2, 0, K); r(s < 0 ? -6 : 3, 2, s < 0 ? -3 : 6, 8, SL_AIR); r(s < 0 ? -5 : 4, 2, s < 0 ? -5 : 4, 8, '#c8f0ff'); });
    alis([[2, -3], [3, -3], [4, -2], [5, -2], [6, -1]]); r(-2, 5 + m, 2, 8, K); r(-1, 6 + m, 1, 7, RD);
  } else if (ex === 'tidur') {
    dua(s => { r(s < 0 ? -6 : 2, 2, s < 0 ? -2 : 6, 2, K); p(s * 6, 1, K); }); alis([[3, -2], [4, -2], [5, -2]]); r(-1, 5, 2, 7, K); r(0, 6, 1, 6, RD); r(3, 6, 3, 8, SL_AIR); r(-7, 3, -5, 4, M); r(5, 3, 7, 4, M);
  }
  else if (ex === 'tidur_senyum') {                           // terpejam puas, senyum lebar tertutup
    dua(s => { r(s < 0 ? -6 : 2, 1, s < 0 ? -2 : 6, 1, K); p(s * 6, 2, K); p(s * 2, 2, K); r(s < 0 ? -7 : 5, 3, s < 0 ? -5 : 7, 4, M); }); alis([[3, -3], [4, -3], [5, -2]]); r(-3, 6, 3, 6, K); p(-4, 5, K); p(4, 5, K);
  } else if (ex === 'intip') {                                // satu mata terbuka curiga, satu lagi tetap tidur
    r(-6, 2, -2, 2, K); p(-6, 1, K); r(2, -2, 6, 3, K); r(3, -1, 5, 2, W); r(4, -1, 5, 1, K); [[-5, -2], [-4, -2], [-3, -2], [2, -4], [3, -5], [4, -5], [5, -4]].forEach(([x, y]) => p(x, y, A)); r(-2, 6, 3, 6, K); p(3, 5, K);
  }
  if (L.kumisTipis) { r(-3, 4, -1, 4, L.kumis); r(1, 4, 3, 4, L.kumis); p(0, 3, S2); }
  else if (L.kumis) { r(-5, 4, 5, 4, L.kumis); r(-6, 5, -2, 5, L.kumis); r(2, 5, 6, 5, L.kumis); p(-6, 6, L.kumis); p(6, 6, L.kumis); p(0, 3, S2); }
  if (L.janggut) { p(-1, 8, hdDark(S, 0.5)); p(1, 8, hdDark(S, 0.5)); if (ex !== 'lelah') p(0, 8, hdDark(S, 0.5)); }
  if (kc) dua(s => { const a = s * 4, F = '#33416f'; r(a - 1, -2, a + 1, -2, F); r(a - 1, 4, a + 1, 4, F); r(a - 3, 0, a - 3, 2, F); r(a + 3, 0, a + 3, 2, F); for (const q of [-2, 2]) { p(a + q, -1, F); p(a + q, 3, F); } }), p(0, 1, '#33416f');
}

// ---------- pose: sendi lengan relatif ke bahu-tengah (x, y bahu), kaki relatif ke pinggul ----------
// L = lengan kiri layar, R = kanan: [siku, tangan]. atas: lengan digambar di depan kepala. kL/kR: [lutut, pergelangan, telapak 'm' depan | 'd' samping | 'b' tumit naik]
const SL_KAKI = { diam: { kL: [[-3, 3], [-3, 6], 'm'], kR: [[3, 3], [3, 6], 'm'], rok: [-8, 8] } };
const SL_POSE = {
  diam:   { L: [[-8, 5], [-8, 9]], R: [[8, 5], [8, 9]] },
  jalan1: { L: [[-8, 5], [-6, 9]], R: [[8, 5], [10, 8]], kL: [[-4, 3], [-7, 5], 'b'], kR: [[4, 3], [5, 6], 'd'], rok: [-9, 9], hadap: 1 },
  jalan2: { L: [[-8, 5], [-10, 8]], R: [[8, 5], [6, 9]], kL: [[1, 3], [3, 6], 'd'], kR: [[0, 3], [-3, 5], 'b'], rok: [-7, 10], hadap: 1 },
  lari0:  { L: [[-9, 5], [-5, 8]], R: [[8, 5], [9, 1]], kL: [[4, 2], [-1, 5], 'b'], kR: [[1, 3], [2, 6], 'd'], rok: [-8, 8], hadap: 2, lean: 2, lift: 1, belakang: 'R' },
  lari1:  { L: [[-10, 3], [-12, 7]], R: [[9, 5], [12, 1]], kL: [[-5, 3], [-10, 3], 'b'], kR: [[7, 1], [10, 5], 'd'], rok: [-12, 11], hadap: 2, lean: 3, lift: 2, belakang: 'R' },
  lari2:  { L: [[-2, 7], [4, 5]], R: [[-9, 4], [-13, 7]], kL: [[6, 1], [8, 5], 'd'], kR: [[-4, 3], [-9, 4], 'b'], rok: [-11, 9], hadap: 2, lean: 3, lift: 2, belakang: 'R', bR: -5, pendek: { L: [[-1, 5], [7, 1.6]], lenganL: 0.95 } },
  sorak:  { L: [[-10, -2], [-11, -10]], R: [[10, -2], [11, -10]], kL: [[-6, 2], [-8, 5], 'b'], kR: [[7, 1], [6, 5], 'b'], rok: [-11, 11], lift: 7, telapak: true, atas: true },
  senang: { L: [[-10, 4], [-11, -1]], R: [[10, 4], [11, -1]], atas: true },
  bosan:  { L: [[-8, 6], [3, 8]], R: [[8, 7], [6, -1]], atas: true, hx: 1, hy: 1, pendek: { L: [[-10, 4], [-5, 8]], R: [[9, 5], [6, -1]] } },   // lengan pendek: tangan di pinggang, tidak melintang di perut
  panik:  { L: [[-10, 4], [-7, -3]], R: [[10, 4], [7, -3]], atas: true },
  lelah:  { L: [[-7, 6], [-5, 11]], R: [[8, 6], [10, 11]], hx: 1, hy: 2, turun: 1, kL: [[-4, 3], [-3, 5], 'm'], kR: [[4, 3], [3, 5], 'm'] },
  haru:   { L: [[-8, 5], [-1, 6]], R: [[8, 5], [2, 6]], pendek: { L: [[-8, 5], [-8, 9]], R: [[9, 5], [1, 2.6]], atas: true } },                  // lengan pendek: satu tangan di dada, baju terlihat di bawahnya
  teriak: { L: [[-9, 5], [-9, 9]], R: [[10, 2], [11, -5]], atas: true },
  nangis: { L: [[-8, 5], [-8, 9]], R: [[8, 5], [8, 9]], hy: 1 },
  sendok: { L: [[-11, 5], [-7, 8]], R: [[10, 2], [11, -5]], atas: true, benda: 'sendok' },
  demo:   { L: [[-1, 5], [9, 3]], R: [[13, 3], [9, -2]], benda: 'tongkat', atas: true, lenganL: 0.95 },                                       // dua tangan bertumpuk di tongkat (kanan); lengan baju kiri menutup sampai siku
  daftar: { L: [[-11, 5], [-7, 8]], R: [[11, 2], [12, -4]], atas: true, benda: 'daftar' },
  papan:  { L: [[-9, 4], [-12, 8]], R: [[9, 4], [12, 8]], benda: 'papan' },
  topang: { L: [[-12, 6], [-7, -3]], R: [[12, 6], [7, -3]], atas: true, hy: 1 },                            // dua kepalan menopang pipi, siku di meja gerobak
  tunggu: { L: [[-8, 6], [-5, 11]], R: [[11, 6], [7, -2]], atas: true, hx: 1, hy: 1 },                         // duduk: satu kepalan di pipi, tangan lain di lutut
  bel0:   { L: [[-9, 5], [-8, 9]], R: [[11, -1], [13, -8]], atas: true, benda: 'palu0', hadap: 1 },
  bel1:   { L: [[-9, 5], [-10, 8]], R: [[10, 2], [15, -1]], atas: true, benda: 'palu1', hadap: 1, lean: 1 },
  // memanjat pagar: tangan mencengkeram bibir tembok (tinggi bibir dari dasar sprite: SL_PANJAT)
  panjat0: { L: [[-10, -2], [-9, -11]], R: [[10, -2], [9, -11]], kL: [[-3, 3], [-4, 9], 'm'], kR: [[3, 3], [4, 9], 'm'], lift: 4, atas: true, panjat: true },
  panjat1: { L: [[-10, -2], [-9, -11]], R: [[10, -2], [9, -11]], kL: [[-3, 3], [-4, 9], 'm'], kR: [[9, -2], [9, 5], 'm'], lift: 4, atas: true, panjat: true },
  panjat2: { L: [[-10, -2], [-9, -11]], R: [[10, -2], [9, -11]], kL: [[-9, -2], [-9, 5], 'm'], kR: [[3, 3], [4, 9], 'm'], lift: 4, atas: true, panjat: true },
  panjatA: { L: [[-10, 3], [-9, 8]], R: [[8, 5], [7, 8]], kL: [[-3, 3], [-4, 9], 'm'], kR: [[9, -2], [15, -1], 's'], lift: 4, atas: true, panjat: true },
  angkat: { L: [[-8, 5], [-5, 9]], R: [[9, -2], [9, -9]], telapakR: true, atas: true },
  peluk:  { L: [[0, 5], [11, 5.6]], R: [[10, 6], [17, 5]], benda: 'seragam', atas: true, belakang: 'R', lenganL: 1, hx: 2, hy: 1 },            // memeluk seragam: lengan kiri di dada (perut tetap tertutup kaos), tangan kanan dari balik seragam
};
const SL_PANJAT = { gantung: 32, atas: 13 };                    // sel dari dasar sprite ke bibir tembok: sl_*_panjat (gantung) | sl_*_panjat_atas (satu kaki sudah melewati bibir)
const SL_POSE_EX = { senang: 'senang', bosan: 'bosan', panik: 'panik', lelah: 'lelah', haru: 'haru', teriak: 'teriak', nangis: 'nangis' };

function slRakit(key, pose = 'diam', ex, o = {}) {            // -> grid sel (lebar o.w, tinggi o.h; telapak di baris terbawah)
  const L = SL_LOOK[key], u = SL_UKUR[L.umur], P = { ...SL_KAKI.diam, ...SL_POSE[pose], ...(!L.panjang && (SL_POSE[pose] || {}).pendek), ...(o.pose || {}) };
  if (!P.hadap && /^jalan/.test(pose)) P.hadap = 1;
  const G = slG(110, 122), CX = 55, DASAR = 112, by = DASAR - (o.lift ?? P.lift ?? 0), rok = L.bawah === 'rok', duduk = o.duduk;
  const qk = u.k / 6, qb = u.b / 10, hy0 = duduk ? by - (L.umur === 'anak' ? 5 : 9) : by - 2 - u.k + (P.turun || 0), lean = P.lean || 0, sy = hy0 - u.b, sx = CX + lean, S = L.S, hd = P.hadap || 0;
  const hx = sx + Math.round(lean * 0.4) + (P.hx || 0), hcy = sy - (L.umur === 'anak' ? 8 : 9) + (P.hy || 0), h = u.h;
  const J = ([x, y]) => [sx + x * (h / 6), sy + 1 + y * (y > 0 ? qb : 1)], K = ([x, y]) => [CX + x * (h / 6), hy0 + y * qk];
  // jubah handuk Dodo: di belakang badan, berkibar saat lari/lompat
  if (L.ekstra === 'jubah') slLapis(G, T => {
    const f = o.f || 0, lari = /^lari/.test(pose), garis = pts => T.poly(pts, (x, y) => (lari ? Math.floor((x + y * 0.4 + 90) / 4) % 3 : Math.floor((y - sy) / 3) % 3) === 2 ? '#fff3e8' : '#ff6b57');
    if (lari) garis([[sx - 2, sy - 2], [sx + 2, sy + 2], [sx - 5, sy + u.b], [sx - 14, sy + u.b + 1 + (f - 1) * 1.5], [sx - 20, sy + u.b - 2 - f], [sx - 22, sy - 3 + f], [sx - 13, sy - 5 + f * 0.7]]);
    else if (pose === 'sorak') garis([[sx - 5, sy - 1], [sx + 5, sy - 1], [sx + 13, sy + 4], [sx + 14, sy + u.b + 3], [sx, sy + u.b + 1], [sx - 14, sy + u.b + 3], [sx - 13, sy + 4]]);
    else { const yb = duduk ? by - 2 : sy + u.b + 1; const [ki, ka] = { bosan: [7, 7], haru: [duduk ? 7 : 10.6, 7] }[pose] || [10.6, 10.6]; garis([[sx - 5, sy - 1], [sx + 5, sy - 1], [sx + Math.min(9, ka), sy + 3], [sx + ka, yb - 1], [sx + Math.min(8, ka), yb], [sx - Math.min(8, ki), yb], [sx - ki, yb - 1], [sx - Math.min(9, ki), sy + 3]]); }   // siku yang keluar (bosan, haru) menutup sisi jubahnya: tidak ada ujung runcing tersisa                                // berdiri: jubah sampai pinggul supaya kaki terlihat
  });
  const PJ = L.panjang, TP = L.atas === 'garis' ? L.T : L.T, lengan = (sisi, gelap) => {
    const [e, t] = P[sisi], s = sisi === 'L' ? -1 : 1, bh = [sx + (P['b' + sisi] ?? s * (h - 0.5)), sy + 1.6], E = J(e), H = J(t), w = 3, d = c => gelap ? hdDark(c, 0.2) : c;
    slLapis(G, T => {
      T.batang(bh[0], bh[1], E[0], E[1], w, d(PJ ? TP : S)); T.batang(E[0], E[1], H[0], H[1], w, d(PJ ? TP : S));
      if (!PJ) T.batang(bh[0], bh[1], bh[0] + (E[0] - bh[0]) * (P['lengan' + sisi] || 0.62), bh[1] + (E[1] - bh[1]) * (P['lengan' + sisi] || 0.62), w + (L.ekstra === 'sarung' ? 1 : 0), d(L.atas === 'garis' ? L.T2 : TP));
      const a = Math.round(H[0]), b = Math.round(H[1]); T.rect(a - 1, b - 1, a + 1, b + 1, d(S)); if (PJ) { const n = Math.hypot(E[0] - H[0], E[1] - H[1]) || 1; T.batang(H[0] + (E[0] - H[0]) / n * 2.4, H[1] + (E[1] - H[1]) / n * 2.4, H[0] + (E[0] - H[0]) / n * 2.4, H[1] + (E[1] - H[1]) / n * 2.4, w, hdDark(d(TP), 0.14)); }
      if (P.telapak || (P.telapakR && sisi === 'R')) { T.rect(a - 1, b - 3, a - 1, b - 1, d(S)); T.rect(a + 1, b - 3, a + 1, b - 1, d(S)); T.rect(a, b - 2, a, b - 1, d(S)); T.px(a - s * 2, b - 1, d(S)); }   // telapak terbuka
    }, P.pendek || P.benda ? { tepi: SL_K } : {});
  };
  const blk = P.belakang || ''; if (blk.includes('R')) lengan('R', true); if (blk.includes('L')) lengan('L', true);
  // ---- kaki
  const alas = (T, x, y, arah, gelap) => { x = Math.round(x); y = Math.round(y);
    if (L.alas === 'sepatu') { const a = gelap ? '#23222e' : '#2f2e3c'; if (arah === 's') { T.rect(x, y - 4, x + 2, y + 2, a); T.rect(x + 3, y - 4, x + 3, y + 2, '#f4f6fb'); } else if (arah === 'b') { T.rect(x - 3, y - 1, x - 1, y + 2, a); T.rect(x - 4, y - 1, x - 4, y + 2, '#f4f6fb'); } else { const [p, q] = arah === 'd' ? [x - 2, x + 4] : [x - 2, x + 2]; T.rect(p, y, q, y + 1, a); T.rect(p, y + 1, q, y + 1, '#f4f6fb'); T.px(p + 2, y, '#7a7f95'); } }
    else { const c = '#ff6b57'; if (arah === 'b') { T.rect(x - 3, y - 1, x - 1, y + 2, S); T.rect(x - 4, y - 1, x - 4, y + 2, c); } else { const [p, q] = arah === 'd' ? [x - 1, x + 4] : [x - 2, x + 2]; T.rect(p, y, q, y, S); T.rect(p, y + 1, q, y + 1, c); T.px(p + 2, y, c); } } };
  if (duduk && L.umur === 'anak') {                              // anak duduk bersila di lantai
    for (const s of [1, -1]) { slLapis(G, T => { T.batang(CX + s * 9, by - 3, CX - s * 1, by - 2, 3, S); }, { tepi: SL_K }); slLapis(G, T => { T.batang(CX + s * 3, hy0 + 1, CX + s * 9, by - 4, 5, L.B); }); slLapis(G, T => { T.rect(CX - s * 4 - 2, by - 3, CX - s * 4 + 2, by - 2, S); T.rect(CX - s * 4 - 2, by - 1, CX - s * 4 + 2, by - 1, '#ff6b57'); }); }
    if (key === 'dodo') slPlester(G, CX + 9, by - 5);
  } else if (duduk) {
    if (rok) slLapis(G, T => { T.rect(CX - 8, hy0 - 1, CX + 8, by - 4, L.B); T.rect(CX - 7, by - 3, CX + 7, by - 3, L.B); T.rect(CX - 8, hy0 + 2, CX + 8, hy0 + 2, hdDark(L.B, 0.2)); for (const x of [-4, 0, 4]) T.rect(CX + x, hy0 + 3, CX + x, by - 3, hdDark(L.B, 0.16)); });
    else for (const s of [-1, 1]) slLapis(G, T => { const c = L.B, x = CX + s * 4, SH = L.bawah === 'pendek'; T.rect(x - 3, hy0 - 1, x + 3, hy0 + 2, c); T.rect(x - 2, hy0 + 3, x + 2, by - 3, SH ? S : hdDark(c, 0.14)); });
    for (const s of [-1, 1]) slLapis(G, T => alas(T, CX + s * 4, by - 2, 'm')); if (key === 'dodo') slPlester(G, CX + 5, hy0 + 3);
  } else if (rok && P.panjat) {                                 // memanjat: celana panjang gelap di bawah rok; rok ikut lutut dan menutup sampai bawah lutut, kaki tertutup celana
    const CP = '#2b3350', ujung = q => { const N = K(q[0]), F = K(q[1]); return [N, [N[0] + (F[0] - N[0]) * 0.18, N[1] + (F[1] - N[1]) * 0.18], F]; }, A = ujung(P.kL), B = ujung(P.kR);
    for (const [q, U, g, s] of [[P.kL, A, 1, -1], [P.kR, B, 0, 1]]) slLapis(G, T => { const c = g ? hdDark(CP, 0.2) : CP; T.batang(CX + s * 3, hy0, U[0][0], U[0][1], 5, c); T.batang(U[0][0], U[0][1], U[2][0], U[2][1], 4, c); alas(T, U[2][0], U[2][1], q[2], g); });
    slLapis(G, T => { for (const [U, s] of [[A, -1], [B, 1]]) { T.batang(CX + s * 3, hy0 + 1, U[0][0], U[0][1], 7, L.B); T.batang(U[0][0], U[0][1], U[1][0], U[1][1], 7, L.B); } T.poly([[CX - h, hy0 - 2], [CX + h, hy0 - 2], B[0], B[1], [CX, hy0 + 4], A[1], A[0]], L.B); });
    G.line(CX - 1, hy0 + 1, CX - 2, hy0 + 4, hdDark(L.B, 0.2), 1); G.line(CX + 2, hy0, (CX + B[1][0]) / 2, (hy0 + B[1][1]) / 2, hdDark(L.B, 0.2), 1);
  } else if (rok && P.rokDuduk) {                               // duduk menyamping: rok rebah di paha, menekuk di lutut, lalu jatuh ke betis ('b' = ujung bawah rok)
    const yb = by - 4, pts = P.rokDuduk.map(q => q[1] === 'b' ? [CX + q[0], yb] : [CX + q[0], hy0 + q[1]]), my = Math.max(...pts.map(q => q[1]));
    P.rokKaki.forEach((x, i) => slLapis(G, T => { if (my < by - 4) T.rect(CX + x - 1, my - 1, CX + x + 1, by - 3, i ? S : hdDark(S, 0.18)); alas(T, CX + x, by - 2, 'd', !i); }));
    slLapis(G, T => T.poly(pts, (x, y) => (y >= my - 1 ? hdDark(L.B, 0.3) : L.B)));
    G.line(CX + 1, hy0 + 1, CX + 6, hy0 + 1, hdDark(L.B, 0.17), 1); if (my - hy0 > 4) G.line(CX + 7, hy0 + 2, CX + 7, my - 2, hdDark(L.B, 0.17), 1);
  } else if (rok) {
    for (const [q, g] of [[P.kL, 1], [P.kR, 0]]) { const F = K(q[1]); slLapis(G, T => alas(T, F[0], q[2] === 'b' ? F[1] : by - 2, q[2], g)); }   // hanya alas kaki yang terlihat di bawah rok
    const [a, b] = P.rok, yb = by - 3;
    slLapis(G, T => { T.poly([[CX - h - 0.4 + lean * 0.3, hy0 - 2], [CX + h + 0.4 + lean * 0.3, hy0 - 2], [CX + b, yb], [CX + a, yb]], (x, y) => (y >= yb ? hdDark(L.B, 0.3) : L.B)); });
    for (const t of [0.22, 0.5, 0.78]) G.line(CX - h + 2 * h * t, hy0 + 1, CX + a + (b - a) * t, yb - 1, hdDark(L.B, 0.17), 1);
  } else for (const [q, s, g] of P.kDepan === 'L' ? [[P.kR, 1, 1], [P.kL, -1, 0]] : [[P.kL, -1, P.hadap ? 1 : 0], [P.kR, 1, 0]]) {
    const H0 = [CX + s * (P.hadap === 2 ? 1.5 : 3) * (h / 6), hy0], N = K(q[0]), F = K(q[1]), w = L.umur === 'anak' ? 4 : 5, c = g ? hdDark(L.B, 0.2) : L.B, sk = g ? hdDark(S, 0.18) : S;
    slLapis(G, T => { if (L.bawah === 'pendek') { T.batang(H0[0], H0[1], N[0], N[1], w - 1, sk); T.batang(N[0], N[1], F[0], F[1], w - 1, sk); T.batang(H0[0], H0[1], H0[0] + (N[0] - H0[0]) * 0.75, H0[1] + (N[1] - H0[1]) * 0.75, w + 1, c); } else { T.batang(H0[0], H0[1], N[0], N[1], w, c); T.batang(N[0], N[1], F[0], F[1], w, c); } alas(T, F[0], q[2] === 'b' ? F[1] : (P.lift ? F[1] : by - 2), q[2], g); });
    if (key === 'dodo' && s > 0) slPlester(G, N[0], N[1]);
  }
  // ---- badan
  const baris = v => sx + (CX - sx) * v / u.b, tor = (a, v, c) => G.px(Math.round(baris(v)) + a, sy + v, c), tb = (a, b, v0, v1, c) => { for (let v = v0; v <= v1; v++) for (let q = a; q <= b; q++) tor(q, v, typeof c === 'function' ? c(q, v) : c); };
  const longgar = L.ekstra === 'sarung' ? 1 : 0;
  slLapis(G, T => { for (let v = 0; v < u.b + longgar; v++) { const q = v === 0 ? h - 1 : h + (longgar && v > 5 ? 1 : 0); for (let x = -q; x <= q; x++) T.px(Math.round(baris(v)) + x, sy + v, L.atas === 'garis' && v % 4 >= 2 ? L.T2 : L.T); } if (!rok && !longgar) T.rect(CX - h, hy0, CX + h, hy0 + (duduk ? 0 : 1), L.B); if (L.atas === 'tunik') { const yk = hy0 + (duduk ? 1 : 2); T.poly([[CX - h - 0.3, hy0 - 2], [CX + h + 0.3, hy0 - 2], [CX + h + 1.2, yk + 0.6], [CX - h - 1.2, yk + 0.6]], L.T); } });
  slBaju(L, u, tor, tb, { S, h, hy0, by, CX, G, rok, duduk, P, T: L.T });
  if (L.ekstra === 'sarung' && !o.tanpaSarung) slLapis(G, T => {                                                 // sarung kotak-kotak diselempang, simpul di pinggul
    const kotak = (x, y) => (x + y * 2 + 200) % 6 === 0 ? '#fff3c4' : (x - y + 200) % 5 === 0 ? '#9a2f45' : '#f0594a';
    T.poly([[sx - 6, sy], [sx - 1, sy], [CX + 7, hy0 - 2], [CX + 7, hy0 + 3], [CX + 3, hy0 + 2]], kotak); if (!duduk) T.poly([[CX + 3, hy0], [CX + 8, hy0], [CX + 9, hy0 + 4], [CX + 4, hy0 + 5]], kotak);
  });
  if (L.ekstra === 'jubah') { slLapis(G, T => { T.rect(sx - 5, sy, sx + 5, sy + 1, '#ff6b57'); T.rect(sx - 1, sy + 1, sx + 1, sy + 3, '#ff6b57'); }); G.px(sx, sy + 2, '#fff3e8'); }
  // ---- kepala, lalu lengan depan
  const lenganDepan = () => { if (!blk.includes('L')) lengan('L'); if (!blk.includes('R')) lengan('R'); };
  if (!P.atas) lenganDepan();
  if (L.rambut !== 'kerudung') slLapis(G, T => T.rect(sx - 2, sy - 2, sx + 2, sy, hdDark(S, 0.2)), { garis: false });
  slKepala(G, hx, hcy, 1, L, hd); slMimik(G, hx, hcy, L, ex, hd);
  if (L.ekstra === 'handuk') slLapis(G, T => { T.poly([[sx - 7, sy - 1], [sx + 7, sy - 1], [sx + 6, sy + 2], [sx - 6, sy + 2]], '#f7fbff'); T.rect(sx - 7, sy + 1, sx - 4, sy + 7, '#f7fbff'); T.rect(sx + 4, sy + 1, sx + 7, sy + 5, '#f7fbff'); T.rect(sx - 7, sy + 5, sx - 4, sy + 5, '#ff6b57'); T.rect(sx + 4, sy + 3, sx + 7, sy + 3, '#ff6b57'); });
  const benda = P.benda && SL_PEGANG[P.benda], T0 = { sx, sy, CX, hy0, by, S, J, hx, hcy };
  if (benda && benda.blk) benda.blk(G, T0, o);
  if (P.atas) lenganDepan();
  if (L.ekstra === 'handuk_bahu') slLapis(G, T => { T.poly([[sx - 8, sy + 1], [sx - 7, sy - 1], [sx - 5, sy - 2], [sx - 3, sy - 1], [sx - 3, sy + 9], [sx - 7, sy + 9], [sx - 7, sy + 3]], '#f7fbff'); for (const v of [5, 7]) T.rect(sx - 7, sy + v, sx - 3, sy + v, '#4f8fe0'); }, { tepi: '#4a3a4a' });   // handuk kecil tersampir di satu bahu, menjuntai ke dada
  if (benda && benda.dpn) benda.dpn(G, T0, o);
  if (o.tambah) o.tambah(G, T0);
  if (PJ && pose === 'lari2') for (let y = sy; y < hy0; y++) for (let x = sx - 9; x <= sx + 9; x++) if (G.g[y][x] === SL_K && ![-1, 0, 1].some(b => [-1, 0, 1].some(a => (a || b) && (!G.g[y + b][x + a] || G.g[y + b][x + a] === SL_K)))) G.g[y][x] = G.g[y][x - 1];   // garis siku yang terpotong kerudung: buang satu titik yang tersisa
  bpTepi(G.g);
  return slPotong(G, CX, DASAR, o.w || 29, o.h || 40);
}
function slPlester(G, x, y) { x = Math.round(x); y = Math.round(y); G.rect(x - 2, y, x + 1, y + 1, '#fff0d0'); G.rect(x - 1, y, x, y + 1, '#ffb0a0'); }

// ---------- detail baju ----------
function slBaju(L, u, tor, tb, c) {
  const { S, h, G, CX, hy0, by } = c, S2 = hdDark(S, 0.2), kr = L.rambut === 'kerudung', T = L.T, b = u.b, leher = () => { if (kr) return; tb(-2, 2, 0, 0, S2); tb(-1, 1, 1, 1, S2); };
  if (L.atas === 'kaos' || L.atas === 'garis') { leher(); tor(-3, 0, hdDark(T, 0.3)); tor(3, 0, hdDark(T, 0.3)); tor(-2, 1, hdDark(T, 0.3)); tor(2, 1, hdDark(T, 0.3)); tb(-1, 1, 2, 2, hdDark(T, 0.3)); }
  if (L.atas === 'tunik') { const yk = hy0 + (c.duduk ? 1 : 2); G.line(CX - h - 1, yk, CX + h + 1, yk, hdDark(T, 0.42)); G.line(CX - h, yk - 1, CX + h, yk - 1, hdLite(T, 0.45)); for (const q of [-3, 3]) G.line(CX + q, hy0 - 2, CX + q * 1.2, yk - 2, hdDark(T, 0.16)); }   // tunik panjang menutupi atas rok: keliman jelas, tanpa kancing
  if (L.atas === 'seragam') {                                 // kemeja putih, rompi biru tua, dasi biru muda
    for (let v = 2; v < b; v++) for (let q = -h + 1; q <= h - 1; q++) if (Math.abs(q) > 4.4 - v * 0.75) tor(q, v, q > h - 3 ? hdDark(SL_NAVY, 0.2) : SL_NAVY);
    tb(-h + 1, h - 1, b - 1, b - 1, '#4f7fd0'); if (!kr) { leher(); for (const s of [-1, 1]) { tor(s * 3, 0, '#ffffff'); tor(s * 2, 1, '#ffffff'); tor(s * 3, 1, '#d4dbe8'); } }
    tb(0, 0, 2, 7, '#4f7fd0'); tor(0, 2, '#2f5fb0'); tor(-1, 5, '#4f7fd0'); tor(1, 5, '#4f7fd0'); tor(-1, 6, '#4f7fd0'); tor(1, 6, '#2f5fb0'); tor(-4, 5, '#ffd23f'); tor(-4, 4, '#ffd23f');
  }
  if (L.atas === 'kemeja' || L.atas === 'kotak' || L.atas === 'satpam') {
    if (L.atas === 'kotak') tb(-h, h, 0, b - 1, (q, v) => (q + 12) % 4 === 0 && v % 4 === 0 ? '#8f2f3f' : (q + 12) % 4 === 0 || v % 4 === 0 ? '#ffb27a' : T);
    leher(); for (const s of [-1, 1]) { tor(s * 3, 0, hdLite(T, 0.5)); tor(s * 2, 1, hdLite(T, 0.5)); tor(s * 3, 1, hdLite(T, 0.35)); } tb(0, 0, 3, b - 1, hdDark(T, 0.25)); for (let v = 4; v < b; v += 2) tor(0, v, hdDark(T, 0.5));
    if (L.atas === 'satpam') { for (const s of [-1, 1]) { tb(s * 6 - (s > 0 ? 1 : 0), s * 6 + (s < 0 ? 1 : 0), 0, 0, SL_NAVY); tb(s < 0 ? -5 : 3, s < 0 ? -3 : 5, 4, 6, hdDark(T, 0.12)); tb(s < 0 ? -5 : 3, s < 0 ? -3 : 5, 4, 4, SL_NAVY); } for (let v = 1; v < 7; v++) tor(-2 + Math.floor(v / 3), v, '#e8593f'); tb(-1, 1, 7, 8, '#ffd23f'); tor(1, 7, '#c98a1a'); G.rect(CX - h, hy0, CX + h, hy0, '#1a1c2c'); G.rect(CX - 1, hy0, CX + 1, hy0, '#ffd23f'); }
  }
  if (L.atas === 'daster') {
    leher(); tb(-1, 1, 2, 2, hdDark(T, 0.25)); const Y1 = by - 5, bunga = [[-6, 3], [5, 2], [-3, 6], [3, 7], [-6, 9], [6, 8]];
    const kembang = (x, y) => { const q = (G.g[y] || [])[x]; if (q && q !== SL_K) { G.px(x, y, '#fff3c4'); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, d]) => { const w = (G.g[y + d] || [])[x + a]; if (w && [T, L.B].includes(w)) G.px(x + a, y + d, hdLite(T, 0.4)); }); } };
    bunga.forEach(([q, v]) => kembang(CX + q, hy0 - b + v)); [[-7, 3], [7, 2], [-3, 4], [3, 4]].forEach(([q, v]) => kembang(CX + q, hy0 + v));
    if (L.celemek) slLapis(G, A => { A.rect(CX - 4, hy0 - b + 2, CX + 4, hy0 - 2, L.celemek); A.poly([[CX - 5, hy0 - 2], [CX + 5, hy0 - 2], [CX + 6, Y1], [CX - 6, Y1]], L.celemek); });
    if (L.celemek) { const cl = hdDark(L.celemek, 0.25); G.line(CX - 4, hy0 - b + 2, CX - 3, hy0 - b, cl); G.line(CX + 4, hy0 - b + 2, CX + 3, hy0 - b, cl); G.rect(CX - 5, hy0 - 2, CX + 5, hy0 - 2, '#ff6b57'); if (Y1 - hy0 > 1) { G.rect(CX - 2, hy0, CX + 2, Math.min(Y1 - 1, hy0 + 2), '#ff6b57'); G.rect(CX - 2, hy0, CX + 2, hy0, '#fff3c4'); } }
  }
}

// ---------- benda yang dipegang ----------
const SL_JARAK_BEL = 37;                                      // jarak x Pak Jaya ke tengah bel (sel) supaya palu bingkai 1 menyentuh bibir bel; Pak Jaya digambar DI DEPAN bel
const SL_PEGANG = {
  sendok: { blk: (G, a) => { const [x, y] = a.J([11, -5]); slLapis(G, T => { T.batang(x, y + 3, x + 1, y - 8, 2, '#8a94a8'); T.ell(x + 3, y - 10, 4, 3, '#c9d2e0'); T.ell(x + 3, y - 11, 3, 1, '#6a7488'); T.rect(x - 1, y + 1, x, y + 4, '#8b5a2b'); }); } },
  tongkat: { blk: (G, a, o) => { const x = a.sx + 10, y0 = a.sy + 10, t = o.papan, dy = o.dy || 0, W = t.W, y1 = a.hcy - 14 - dy - (o.tinggi || 0); slLapis(G, T => T.rect(x - 1, y1 - 4, x, y0 - dy, '#b07a42')); const px = a.CX - Math.floor(W / 2), py = y1 - t.H; t.g.forEach((r, y) => r.forEach((v, q) => { if (v) G.px(px + q, py + y, v); })); } },
  papan: { dpn: (G, a) => { const x0 = a.sx - 14, y0 = a.sy + 1; slLapis(G, T => { T.rect(x0, y0, x0 + 28, y0 + 13, '#8b5a2b'); T.rect(x0 + 1, y0 + 1, x0 + 27, y0 + 12, '#ffffff'); }); G.rect(x0 + 1, y0 + 1, x0 + 27, y0 + 4, SL_NAVY); G.rect(x0 + 11, y0 - 1, x0 + 17, y0, '#c9ced8'); for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) G.rect(x0 + 3 + i * 5, y0 + 6 + j * 3, x0 + 5 + i * 5, y0 + 7 + j * 3, ['#4f7fd0', '#4f7fd0', '#ff6b57', '#4f7fd0', '#ffd23f'][(i + j * 2) % 5]); for (let i = 0; i < 6; i++) G.rect(x0 + 5 + i * 3, y0 + 2, x0 + 6 + i * 3, y0 + 3, '#ffd23f'); for (const x of [x0 - 1, x0 + 29]) slLapis(G, T => T.rect(x - 1, y0 + 5, x + 1, y0 + 8, a.S)); } },
  palu0: { blk: (G, a) => { const [x, y] = a.J([13, -8]); slLapis(G, T => { T.batang(x, y + 2, x + 1, y - 9, 2, '#e8b070'); T.rect(x - 5, y - 14, x + 6, y - 9, '#c9d2e0'); T.rect(x - 5, y - 14, x + 6, y - 13, '#ffffff'); T.rect(x + 5, y - 14, x + 6, y - 9, '#8a94a8'); }, { tepi: SL_K }); } },
  palu1: { blk: (G, a) => { const [x, y] = a.J([15, -1]); slLapis(G, T => { T.batang(x - 1, y, x + 10, y - 3, 2, '#e8b070'); T.rect(x + 9, y - 9, x + 14, y + 2, '#c9d2e0'); T.rect(x + 9, y - 9, x + 10, y + 2, '#ffffff'); T.rect(x + 9, y + 1, x + 14, y + 2, '#8a94a8'); }, { tepi: SL_K }); } },   // kepala palu baja: melewati depan tiang sampai bibir bel (Pak Jaya di x bel - SL_JARAK_BEL)
  seragam: {                                                   // seragam di gantungan, miring di sisi kanan: kerah menempel pipi, lengan putih menjuntai, kaos kuning tetap terlihat
    blk: (G, a) => { const t = 0.2, X0 = a.sx + 16, Y0 = a.sy - 4, q = (u, v) => [X0 + u * Math.cos(t) - v * Math.sin(t), Y0 + u * Math.sin(t) + v * Math.cos(t)], pp = l => l.map(([u, v]) => q(u, v)), gr = (T, u0, v0, u1, v1, c, w = 1) => T.line(...q(u0, v0), ...q(u1, v1), c, w), K = { tepi: SL_K };
      slLapis(G, T => { gr(T, 0, 0, 0, -4, '#dfe6f0', 2); gr(T, 0, -5, 3, -6, '#dfe6f0', 2); gr(T, 4, -5, 4, -4, '#dfe6f0', 2); }, K);
      slLapis(G, T => T.poly(pp([[4, 0.6], [8, 3], [11, 11], [7, 12.4], [5, 7]]), '#ffffff'), K); slLapis(G, T => T.poly(pp([[-4, 0.6], [-9, 5], [-7, 9], [-5, 7]]), '#ffffff'), K);
      slLapis(G, T => T.poly(pp([[-6, 0.4], [6, 0.4], [6, 18.6], [-6, 18.6]]), '#ffffff'), K); G.poly(pp([[-4.4, 3.4], [-3, 2.4], [0, 9], [3, 2.4], [4.4, 3.4], [4.6, 16], [-4.6, 16]]), SL_NAVY); gr(G, 0, 3, 0, 13, '#4f7fd0', 2); gr(G, -4.4, 15.6, 4.4, 15.6, '#4f7fd0'); gr(G, -2, 1, 0, 3, '#b8c6dc'); gr(G, 2, 1, 0, 3, '#b8c6dc'); },
    dpn: (G, a) => slLapis(G, T => T.rect(a.sx + 18, a.sy + 5, a.sx + 21, a.sy + 7, a.S), { tepi: SL_K }),
  },
  daftar: { dpn: (G, a) => { const [x, y] = a.J([12, -4]), W = 13; slLapis(G, T => { T.rect(x - 4, y - 1, x + W - 4, a.by - 4, '#fffdf2'); T.poly([[x - 4, a.by - 5], [x + W - 4, a.by - 5], [x + W + 14, a.by - 3], [x + W + 14, a.by - 1], [x - 2, a.by - 1]], '#f2ecd2'); T.ell(x + W + 13, a.by - 5, 4, 4, '#fffdf2'); }); G.ell(x + W + 13, a.by - 5, 2, 2, '#c9b98a'); G.ell(x + W + 13, a.by - 5, 1, 1, '#fffdf2'); for (let i = 0; i < 4; i++) G.rect(x + W - 1 + i * 3, a.by - 2, x + W + i * 3, a.by - 2, '#5d667c'); G.rect(x - 2, y + 1, x + W - 6, y + 2, '#ff6b57'); for (let v = y + 5; v < a.by - 6; v += 3) { G.rect(x - 2, v, x - 1, v + 1, '#4f7fd0'); G.rect(x + 1, v, x + 4 + (v * 7) % 5, v, '#5d667c'); } G.rect(x - 2, y - 2, x, y, a.S); } },
};

// ---------- Raka rebahan (menyamping, kepala di kiri; o.tidur = terpejam) : 58x26 ----------
function slRebahan(key, ex, o = {}) {                         // rebahan menyamping menghadap penonton: kepala tetap tegak supaya mimik terbaca
  const L = SL_LOOK[key], G = slG(72, 44), S = L.S, tidur = o.tidur, by = 40, cx = 15, cy = tidur ? 26 : 19, sg = L.srg || /_srg$/.test(key);
  const kain = (x, y) => (x + y * 2 + 200) % 6 === 0 ? '#fff3c4' : (x - y + 200) % 5 === 0 ? '#9a2f45' : '#f0594a';
  const kaki = (pts, c, w) => { slLapis(G, T => { T.batang(pts[0][0], pts[0][1], pts[1][0], pts[1][1], w - 1, S); T.batang(pts[1][0], pts[1][1], pts[2][0], pts[2][1], w - 1, S); T.batang(pts[0][0], pts[0][1], pts[0][0] + (pts[1][0] - pts[0][0]) * 0.75, pts[0][1] + (pts[1][1] - pts[0][1]) * 0.75, w + 1, c); }); };
  const alas = (x, y) => slLapis(G, T => { T.rect(x - 1, y - 4, x + 1, y + 1, S); T.rect(x + 2, y - 5, x + 3, y + 1, '#ff6b57'); });
  kaki([[42, by - 4], [52, by - 4], [62, by - 3]], hdDark(L.B, 0.18), 5); alas(64, by - 3);                         // kaki bawah lurus
  slLapis(G, T => T.poly([[21, by - 12], [28, by - 14], [44, by - 11], [46, by - 6], [45, by], [18, by], [18, by - 6]], L.T));      // badan
  if (!tidur) slLapis(G, T => { T.batang(20, by - 7, 13, by - 2, 4, L.T); T.batang(13, by - 2, 8, by - 8, 3, S); T.batang(8, by - 8, 7, by - 14, 3, S); });   // siku di lantai, telapak menopang pipi
  slLapis(G, T => T.poly([[27, by - 14], [34, by - 13], [38, by], [30, by]], kain));                                       // sarung melintang di badan
  if (tidur && o.rentang) { kaki([[43, by - 8], [53, by - 9], [61, by - 9]], L.B, 5); alas(63, by - 9); } else if (tidur) { kaki([[43, by - 8], [53, by - 12], [58, by - 4]], L.B, 5); alas(60, by - 3); } else { kaki([[43, by - 8], [50, by - 19], [55, by - 5]], L.B, 5); alas(57, by - 3); }   // kaki atas ditekuk
  slKepala(G, cx, cy, 1, L, 0); slMimik(G, cx, cy, L, tidur ? o.mimik || 'tidur' : ex, 0);
  if (tidur && o.rentang) slLapis(G, T => { T.batang(24, by - 10, 34, by - 17, 4, L.T); T.batang(34, by - 17, 44, by - 20, 3, S); });   // lengan terentang ke atas badan (menggeliat)
  else if (tidur) slLapis(G, T => { T.batang(25, by - 9, 27, by - 3, 4, L.T); T.batang(27, by - 3, 20, by - 2, 3, S); });
  else {                                                      // tangan kiri di pipi, tangan kanan memegang HP
    slLapis(G, T => T.rect(cx - 9, cy + 4, cx - 6, cy + 8, S));
    slLapis(G, T => { T.batang(26, by - 10, 32, by - 5, 4, L.T); T.batang(32, by - 5, 29, by - 14, 3, S); }); slLapis(G, T => { T.poly([[25, by - 24], [31, by - 25], [33, by - 14], [27, by - 13]], '#2b3a66'); }); G.line(26, by - 22, 28, by - 15, '#8fe0ff'); slLapis(G, T => T.rect(28, by - 16, 31, by - 14, S));
  }
  bpTepi(G.g); return G.g.slice(0, by + 2);
}

// ---------- wajah besar 44x56: bentuk kepala dari slKepala yang sama, mimik digambar lebih rinci ----------
function slWajah(key, ex, tanpaPeluit) {                     // tanpaPeluit: peluit di dada disembunyikan (peluitnya sedang di bibir, prop sl_peluit)
  const andi = key === 'andi', L = andi ? { S: bpKulit('andi'), H: '#1a1c2c', rambut: 'andi', umur: 'dewasa' } : SL_LOOK[key], G = slG(44, 56), cx = andi ? 21.5 : 22, cy = andi ? 24 : 25, k = 1.8, S = L.S, K = SL_K, W = '#ffffff';
  if (andi) { bpWajah('andi', 'kosong').forEach((r, y) => r.forEach((v, x) => { if (v) G.px(x, y, v); })); const b = L.H, isi = (X, Y) => { const v = (G.g[Y] || [])[X]; return v && v !== b ? v : b; }; G.poly([[9, 11], [10, 7], [14, 4], [18, 3], [26, 3], [30, 4], [33, 7], [34, 11]], isi); for (const [x, t] of [[12, 3], [17, 1], [21, 1], [25, 2], [30, 1]]) G.poly([[x - 3, 7], [x + (x < 20 ? -1 : 2), t], [x + 3, 7]], isi); for (let y = 16; y < 25; y++) { const w = y < 21 ? 3 : y < 23 ? 2 : 1, k = y > 19 ? 7 : 8; G.rect(k, y, k + w - 1, y, b); G.rect(42 - k - w + 1, y, 42 - k, y, b); } }
  else {
    const T0 = L.T, bahu = (T, c) => T.poly([[11, 43], [33, 43], [41, 50], [43, 57], [1, 57], [3, 50]], c);
    if (L.ekstra === 'jubah') slLapis(G, T => T.poly([[8, 43], [36, 43], [43, 52], [43, 57], [1, 57], [1, 52]], '#ff6b57'));
    slLapis(G, T => bahu(T, L.atas === 'kotak' ? (x, y) => (x % 6 === 0 && y % 6 === 0 ? '#8f2f3f' : x % 6 === 0 || y % 6 === 0 ? '#ffb27a' : T0) : L.atas === 'garis' ? (x, y) => (y % 6 > 2 ? L.T2 : T0) : T0));
    if (L.atas === 'seragam') { slLapis(G, T => { T.poly([[9, 45], [15, 44], [22, 55], [29, 44], [35, 45], [36, 57], [8, 57]], SL_NAVY); }); G.rect(20, 46, 23, 49, '#4f7fd0'); G.rect(21, 50, 22, 55, '#4f7fd0'); G.rect(20, 49, 23, 49, '#2f5fb0'); G.rect(11, 51, 13, 53, '#ffd23f'); }
    if (L.atas === 'kemeja' || L.atas === 'satpam') { G.rect(21, 48, 22, 55, hdDark(T0, 0.25)); G.rect(21, 50, 22, 50, hdDark(T0, 0.5)); G.rect(21, 53, 22, 53, hdDark(T0, 0.5)); }
    if (L.atas === 'satpam') { G.rect(4, 49, 10, 50, SL_NAVY); G.rect(34, 49, 40, 50, SL_NAVY); G.line(16, 45, 19, 53, '#e8593f', 2); if (!tanpaPeluit) G.rect(18, 53, 22, 55, '#ffd23f'); G.rect(28, 52, 34, 55, hdDark(T0, 0.14)); G.rect(28, 52, 34, 52, SL_NAVY); }
    if (L.atas === 'daster') { for (const [x, y] of [[7, 51], [37, 50], [5, 54], [39, 54]]) { G.ell(x, y, 1, 1, hdLite(T0, 0.45)); G.px(x, y, '#fff3c4'); } if (L.celemek) { slLapis(G, T => T.rect(13, 51, 30, 56, L.celemek)); G.line(13, 51, 15, 44, hdDark(L.celemek, 0.2), 2); G.line(29, 51, 27, 44, hdDark(L.celemek, 0.2), 2); } }
    if (L.rambut !== 'kerudung') { slLapis(G, T => T.rect(17, 38, 26, 45, hdDark(S, 0.18)), { garis: false }); if (!['seragam'].includes(L.atas)) G.poly([[17, 45], [27, 45], [22, 48]], hdDark(S, 0.18)); for (const s of [-1, 1]) if (['seragam', 'kemeja', 'satpam', 'kotak'].includes(L.atas)) slLapis(G, T => T.poly([[22 + s * 5, 42], [22 + s * 9, 44], [22 + s * 5, 50], [22 + s, 46]], hdLite(T0, 0.4))); }
    if (L.ekstra === 'sarung') slLapis(G, T => T.poly([[6, 45], [16, 43], [38, 57], [24, 57]], (x, y) => (x + y * 2) % 9 < 2 ? '#fff3c4' : (x - y + 200) % 8 < 2 ? '#9a2f45' : '#f0594a'));
    slKepala(G, cx, cy, k, L, 0);
    if (L.ekstra === 'handuk') { slLapis(G, T => { T.poly([[8, 41], [36, 41], [34, 47], [10, 47]], '#f7fbff'); T.rect(8, 45, 15, 56, '#f7fbff'); T.rect(29, 45, 36, 53, '#f7fbff'); T.rect(8, 52, 15, 53, '#ff6b57'); T.rect(29, 50, 36, 51, '#ff6b57'); }); }
    if (L.ekstra === 'handuk_bahu') slLapis(G, T => { T.poly([[4, 46], [9, 43], [14, 44], [14, 57], [3, 57]], '#f7fbff'); T.rect(3, 52, 14, 53, '#4f8fe0'); });
    if (L.ekstra === 'jubah') slLapis(G, T => { T.poly([[8, 43], [36, 43], [34, 47], [10, 47]], '#ff6b57'); T.rect(19, 45, 25, 51, '#ff6b57'); T.rect(21, 47, 23, 49, '#fff3e8'); });
  }
  const X = Math.round(cx), Y = Math.round(cy) + (andi ? 1 : 0), p = (x, y, c) => G.px(X + x, Y + y, c), r = (a, b, c, d, v) => G.rect(X + a, Y + b, X + c, Y + d, v), l = (a, b, c, d, v, t = 1) => G.line(X + a, Y + b, X + c, Y + d, v, t), e = (x, y, a, b, c) => G.ell(X + x, Y + y, a, b, c), dua = f => { f(-1); f(1); };
  const kc = L.kacamata, kr = L.rambut === 'kerudung', A = kr ? hdDark(S, 0.6) : hdDark(L.H, L.rambut === 'pet' ? 0.3 : 0.15), M = hdMix(S, '#ff5a6a', 0.5), RD = '#e43b44', LD = '#ff8fa0', m = L.kumis ? 2 : 0, rendah = ['pet', 'topi', 'datar'].includes(L.rambut), ex0 = kc ? 7 : 7.5;
  const mata = Math.round(ex0), alis = (a, b, c, d) => dua(s => l(s * a - (s < 0 ? 0 : 1), rendah ? Math.max(-5, b + 2) : b, s * c - (s < 0 ? 0 : 1), rendah ? Math.max(-5, d + 2) : d, A, 2));
  const tetes = (x, y, q = 1) => { r(x, y - 2 * q - 1, x, y - q, SL_AIR); r(x - q + 1, y - q, x + q - 1, y - q, SL_AIR); e(x, y + 1, q + 0.4, q + 0.6, SL_AIR); r(x - q + (q > 1 ? 1 : 0), y, x - q + (q > 1 ? 1 : 0), y + 1, '#e0fbff'); };
  if (kc) dua(s => e(s * mata, 1, 5, 5, hdMix(S, W, 0.6)));
  const pipi = (y = 7) => { if (!kc) dua(s => r(s * 11 - 2, y, s * 11 + 1, y + 2, M)); else dua(s => r(s * 9 - 1, 8, s * 9 + 1, 9, M)); };
  if (ex === 'senang') {
    pipi(); dua(s => { for (let i = -4; i <= 4; i++) { const y = Math.round(3 - Math.cos(i / 4 * 1.45) * 4.4); r(s * mata + i, y, s * mata + i, y + 1, K); } }); if (!kc) alis(4, -7, 10, -6);
    for (let y = 0; y <= 8; y++) { const h = Math.round(9.5 * Math.sqrt(Math.max(0, 1 - (y / 8.6) ** 2))); r(-h, 6 + m + y, h, 6 + m + y, K); if (y > 0 && y < 8 && h > 1) r(-h + 1, 6 + m + y, h - 1, 6 + m + y, y < 3 ? W : '#7d2038'); if (y === 5) r(-5, 6 + m + y, 5, 6 + m + y, LD); if (y === 6) r(-5, 6 + m + y, 5, 6 + m + y, LD); }
  } else if (ex === 'bosan') {
    dua(s => { const a = s * mata; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a - 5, -3, a + 5, 0, kc ? hdMix(S, W, 0.35) : hdDark(S, 0.13)); if (!kc) { p(a - 5, -3, S); p(a + 5, -3, S); } r(a - 5, 0, a + 5, 1, K); r(a + 1, 2, a + 3, 4, K); r(a - 3, 6, a + 3, 6, hdDark(S, 0.3)); });
    if (!kc) alis(3, -6, 11, -6); r(-7, 11 + m, 6, 12 + m, K); r(6, 12 + m, 7, 13 + m, K); r(-4, 14 + m, 2, 14 + m, hdDark(S, 0.2));
  } else if (ex === 'panik') {
    dua(s => { const a = s * mata; e(a, 1, kc ? 5 : 6, 6, kc ? W : K); e(a, 1, 5, 5, W); r(a - 1, 0, a, 2, K); if (!kc) { r(s * 12 - 2, 8, s * 12 + 1, 10, M); } }); if (!kc) alis(2, -8, 10, -5);
    for (let y = 0; y <= 7; y++) { const h = y === 0 || y === 7 ? 6 : 7, o = y % 2 ? 0 : 0; r(-h, 8 + m * 0.5 + y, h - 1, 8 + m * 0.5 + y, K); if (y > 0 && y < 7) r(-h + 1, 8 + m * 0.5 + y, h - 2 + o, 8 + m * 0.5 + y, y < 2 ? W : '#7d2038'); if (y === 5 || y === 6) r(-4, 8 + m * 0.5 + y, 3, 8 + m * 0.5 + y, LD); }
    tetes(-19, -12, 2); tetes(18, -14, 2); tetes(19, -2, 1); tetes(-20, 0, 1);
  } else if (ex === 'lelah') {
    dua(s => { for (let i = -4; i <= 4; i++) { const y = Math.round(-1 + Math.cos(i / 4 * 1.4) * 3.6); r(s * mata + i, y, s * mata + i, y + 1, K); } r(s * mata - 3, 6, s * mata + 3, 6, hdMix(S, '#4a3a9a', 0.5)); r(s * mata - 2, 7, s * mata + 2, 7, hdMix(S, '#4a3a9a', 0.3)); }); if (!kc) alis(2, -7, 10, -4);
    e(0, 11, 6, 3, K); r(-4, 9, 3, 9, W); G.poly([[X - 2, Y + 11], [X + 4, Y + 11], [X + 4, Y + 17], [X + 2, Y + 19], [X, Y + 19], [X - 2, Y + 17]], LD); r(1, 12, 1, 16, '#d85a70'); tetes(18, -5, 2); tetes(-19, 4, 1);
  } else if (ex === 'haru') {
    dua(s => { const a = s * mata; if (kc) { e(a, 1, 5, 5, W); e(a, 1, 4, 4, K); r(a - 2, -1, a - 1, 1, W); r(a - 3, 0, a, 0, W); p(a + 2, 3, W); } else { e(a, 1, 5, 6, K); e(a - 1, -1, 2, 2, W); r(a + 1, 2, a + 2, 3, W); } r(a - 3, 5, a + 3, 5, SL_AIR); r(a + s * 2 - 1, 6, a + s * 2 + 1, 12, SL_AIR); r(a + s * 2 - 1, 6, a + s * 2 - 1, 11, '#d8f6ff'); }); if (!kc) alis(3, -9, 10, -7);
    if (!kc) dua(s => r(s * 13 - 1, 7, s * 13, 9, M)); r(-4, 12 + m, 4, 13 + m, '#8a2f48'); r(-6, 11 + m, -4, 12 + m, '#8a2f48'); r(4, 11 + m, 6, 12 + m, '#8a2f48');
  } else if (ex === 'teriak') {
    dua(s => { const a = s * mata; e(a, 1, 4, 4, K); if (!kc) e(a, 1, 3, 3, W); r(a - 1, 0, a + 1, 2, K); p(a - 1, 0, W); }); if (!kc) dua(s => l(s * 2 - (s > 0 ? 1 : 0), -4, s * 11 - (s > 0 ? 1 : 0), -9, A, 3));
    for (let y = 0; y <= 10; y++) { const h = Math.round(9 - Math.abs(y - 3) * 0.6); r(-h, 6 + m + y, h, 6 + m + y, K); if (y > 0 && y < 10) r(-h + 1, 6 + m + y, h - 1, 6 + m + y, y < 3 ? W : '#7d2038'); if (y > 6 && y < 10) r(-4, 6 + m + y, 4, 6 + m + y, LD); }
  } else if (ex === 'nangis') {
    dua(s => { const a = s * mata; r(a - 4, 1, a + 4, 2, K); r(a + s * 4 - 1, 2, a + s * 4, 4, K); r(a - 2, 3, a + 3, 17, SL_AIR); r(a - 1, 3, a, 17, '#c8f0ff'); r(a - 3, 14, a + 4, 17, SL_AIR); }); if (!kc) alis(2, -8, 10, -4);
    for (let y = 0; y <= 7; y++) { const h = y < 2 ? 3 + y : 5; r(-h, 7 + m + y, h - 1, 7 + m + y, K); if (y > 0 && y < 7) r(-h + 1, 7 + m + y, h - 2, 7 + m + y, y > 4 ? LD : '#7d2038'); }
  } else {                                                    // biasa
    pipi(); dua(s => { const a = s * mata; e(a, 1, 2, 4, K); r(a - 1, -1, a, 0, W); }); if (!kc) alis(4, -7, 10, -7); r(-4, 11 + m, 4, 12 + m, '#a0405a'); r(-6, 10 + m, -5, 11 + m, '#a0405a'); r(5, 10 + m, 6, 11 + m, '#a0405a');
  }
  if (!ex || !['panik', 'lelah'].includes(ex)) r(-1, 5, 0, 5, hdDark(S, 0.3));
  if (L.kumisTipis) { const Q = L.kumis, y = { senang: 6, teriak: 6, lelah: 6, panik: 7, nangis: 7 }[ex] ?? 8; r(-5, y, -2, y, Q); r(1, y, 4, y, Q); r(-6, y + 1, -2, y + 1, Q); r(1, y + 1, 5, y + 1, Q); }
  else if (L.kumis) { const Q = L.kumis; r(-9, 7, 8, 8, Q); r(-11, 8, -2, 10, Q); r(1, 8, 10, 10, Q); r(-12, 10, -9, 11, Q); r(8, 10, 11, 11, Q); r(-1, 6, 0, 7, hdDark(S, 0.25)); r(-7, 7, -3, 7, hdLite(Q, 0.25)); }
  if (L.janggut && ex !== 'lelah') { r(-2, 16, 1, 16, hdDark(S, 0.5)); p(-1, 17, hdDark(S, 0.5)); }
  if (kc) { dua(s => { for (let a = 0; a < 60; a++) { const t = a / 60 * 6.283; r(Math.round(s * mata + Math.cos(t) * 6), Math.round(1 + Math.sin(t) * 6), Math.round(s * mata + Math.cos(t) * 6), Math.round(1 + Math.sin(t) * 6), '#33416f'); } }); r(-1, 0, 1, 1, '#33416f'); }
  return bpTepi(G.g);
}

// ---------- JAGO: ayam jago gembul (tidak ikut libur) ----------
function slJago(pose = 'diam', f = 0, ex) {
  const W = pose === 'kokok' ? 44 : 38, H = pose === 'kokok' ? 42 : 34, G = slG(W, H), O = '#c8502e', O2 = '#e8893a', K = SL_K, C = '#ffe0a8', M = '#e43b44', Y = '#ffc23a', E1 = '#1f6a5a', E2 = '#2f9a7a';
  const by = H - 1, bx = pose === 'kokok' ? 18 : 16, lari = pose === 'lari', dy = lari ? [0, -2, -1][f] : 0, tidur = pose === 'tidur', y0 = by - (tidur ? 8 : 12) + dy;
  if (!tidur) { const k = lari ? [[-3, 5], [-8, 9], [6, -7]][f] : [[-3, 4], [-6, 6], [0, 2]][f]; k.forEach((a, i) => slLapis(G, T => { const x = bx + a; T.line(bx + (i ? 3 : -2), y0 + 7, x, by - 2, i ? Y : '#d99a1a', 2); T.rect(x - 1, by - 1, x + 4, by - 1, i ? Y : '#d99a1a'); T.px(x + 1, by - 2, Y); })); }
  slLapis(G, T => { T.poly([[bx - 6, y0 + 2], [bx - 12, y0 - 1], [bx - 15, y0 - 8], [bx - 12, y0 - 13], [bx - 8, y0 - 14], [bx - 9, y0 - 8], [bx - 3, y0 - 3]], E1); T.line(bx - 12, y0 - 10, bx - 8, y0 - 2, E2, 2); T.line(bx - 9, y0 - 12, bx - 6, y0 - 3, '#ff6b57', 2); });      // ekor
  slLapis(G, T => { T.ell(bx, y0, 11, 9, O); T.ell(bx + 3, y0 + 4, 7, 4, O2); });                                                                                                                                      // badan gembul
  const hx = bx + (pose === 'kokok' ? 9 : tidur ? 8 : 9), hy = y0 - (pose === 'kokok' ? 16 : tidur ? 3 : 10);
  slLapis(G, T => T.poly(pose === 'kokok' ? [[bx + 2, y0 - 7], [hx - 4, hy], [hx + 4, hy + 2], [bx + 11, y0 - 1], [bx + 9, y0 + 3]] : [[bx - 1, y0 - 7], [hx - 5, hy], [hx + 5, hy], [bx + 12, y0 + 1], [bx + 5, y0 + 4]], C)); for (let i = 0; i < 4; i++) G.line(bx + 3 + i * 2, y0 - 2 + (i % 2), bx + 3 + i * 2, y0 + 2 + (i % 2), O2);
  slLapis(G, T => { const a = pose === 'panik' || lari ? -5 : 0; T.poly([[bx - 7, y0 - 2], [bx + 2, y0 - 2], [bx + 1, y0 + 4], [bx - 5, y0 + 5 + a], [bx - 10, y0 + 1 + a * 2]], E1); T.line(bx - 6, y0 + 1, bx, y0 + 1, E2); T.line(bx - 5, y0 + 3, bx - 1, y0 + 3, '#ffd23f'); });  // sayap
  if (pose === 'kokok') {                                      // kepala mendongak, paruh terbuka
    slLapis(G, T => { T.ell(hx - 4, hy - 5, 2, 2, M); T.ell(hx - 6, hy - 2, 2, 2, M); T.ell(hx - 1, hy - 6, 2, 2, M); }); slLapis(G, T => T.ell(hx, hy, 5, 5, C));
    slLapis(G, T => { T.poly([[hx + 1, hy - 4], [hx + 5, hy - 10 - f], [hx + 5, hy - 2]], Y); T.poly([[hx + 4, hy - 1], [hx + 10 + f, hy - 5], [hx + 5, hy + 3]], '#e8a020'); }); G.line(hx + 4, hy - 2, hx + 7, hy - 5, M, 2); slLapis(G, T => T.ell(hx + 5, hy + 5, 2, 3, M)); G.line(hx - 2, hy, hx + 1, hy - 1, K); G.line(hx - 3, hy + 1, hx - 2, hy, K);
  } else {
    slLapis(G, T => { T.ell(hx - 4, hy - 6, 2, 2, M); T.ell(hx, hy - 7, 2, 2, M); T.ell(hx + 4, hy - 6, 1, 2, M); }); slLapis(G, T => T.ell(hx, hy, 6, 5, C));
    slLapis(G, T => { T.ell(hx + 5, hy + 5, 1, 3, M); T.ell(hx + 3, hy + 5, 1, 2, M); }); slLapis(G, T => T.poly([[hx + 5, hy - 2], [hx + 11, hy + 1], [hx + 5, hy + 3]], Y)); if (ex !== 'panik') G.line(hx + 6, hy + 1, hx + 9, hy + 1, '#c98a1a');
    if (tidur) { G.line(hx - 1, hy, hx + 2, hy, K); G.px(hx + 3, hy - 1, K); }
    else if (ex === 'kesal') { G.rect(hx, hy - 1, hx + 3, hy + 1, '#ffffff'); G.rect(hx + 2, hy, hx + 3, hy + 1, K); G.line(hx - 2, hy - 4, hx + 4, hy - 1, K, 2); }
    else if (ex === 'panik') { G.rect(hx - 1, hy - 3, hx + 3, hy + 1, K); G.rect(hx, hy - 2, hx + 2, hy, '#ffffff'); G.px(hx + 1, hy - 1, K); G.poly([[hx + 5, hy + 3], [hx + 10, hy + 5], [hx + 4, hy + 5]], '#e8a020'); }
    else { G.rect(hx + 1, hy - 2, hx + 2, hy, K); G.px(hx + 1, hy - 2, '#ffffff'); }
  }
  return bpTepi(G.g);
}
function slJagoWajah(ex = 'kesal') {                           // 56x56
  const G = slG(56, 56), K = SL_K, C = '#ffe0a8', M = '#e43b44', Y = '#ffc23a', x = 25, y = 30;
  slLapis(G, T => T.poly([[10, 44], [40, 44], [48, 57], [2, 57]], '#e8893a')); for (let i = 0; i < 6; i++) G.line(8 + i * 7, 49, 5 + i * 8, 55, '#c8502e', 2);
  slLapis(G, T => { T.ell(13, 11, 6, 6, M); T.ell(24, 7, 6, 6, M); T.ell(35, 11, 5, 6, M); T.rect(12, 11, 36, 18, M); }); slLapis(G, T => T.ell(x, y, 18, 17, C)); G.ell(x - 8, y - 9, 5, 2, '#fff3d0');
  if (ex === 'kokok') { slLapis(G, T => { T.poly([[35, 24], [54, 15], [44, 30]], Y); T.poly([[36, 32], [54, 38], [37, 41]], '#e8a020'); T.poly([[37, 27], [46, 30], [37, 36]], '#8a1f3a'); }); G.ell(40, 33, 3, 1, '#ff8fa0'); for (const a of [16, 29]) { G.line(a - 4, 27, a, 24, K, 2); G.line(a, 24, a + 4, 27, K, 2); } }
  else {
    slLapis(G, T => T.poly([[34, 26], [54, 33], [35, 39]], Y)); G.line(37, 33, 50, 33, '#c98a1a', 1);
    for (const a of [15, 29]) { if (ex === 'panik') { G.ell(a, 26, 6, 6, K); G.ell(a, 26, 5, 5, '#ffffff'); G.rect(a - 1, 25, a, 27, K); } else { G.ell(a, 27, 5, 5, K); G.ell(a, 27, 4, 4, '#ffffff'); G.rect(a, 26, a + 2, 29, K); G.px(a, 26, '#ffffff'); } }
    if (ex === 'kesal') { G.poly([[7, 17], [22, 24], [22, 27], [7, 22]], K); G.poly([[37, 17], [23, 24], [23, 27], [37, 21]], K); }
  }
  slLapis(G, T => { T.ell(36, 45, 4, 6, M); T.ell(29, 46, 3, 5, M); }); return bpTepi(G.g);
}

// ---------- PROP (hdPainter: rect = x, y, lebar, tinggi) ----------
const slTeks = (P, t, x, y, c, k, bayang) => bpTulis(P, t, x, y, c, k, bayang);
function slPapanDemo(baris, o = {}) {                         // papan demo bertulisan tangan; ukuran mengikuti teks
  const k = o.k || 2, W = Math.max(...baris.map(t => bpLebar(t, k))) + 15, H = baris.length * (5 * k + 4) + 10, P = hdPainter(W, H), bg = o.bg || '#fffdf2';
  P.rect(0, 0, W, H, hdDark(bg, 0.2)); P.rect(0, 0, W - 1, H - 1, bg); P.rect(2, 2, W - 5, 1, o.tepi || '#ff6b57'); P.rect(2, H - 4, W - 5, 1, o.tepi || '#ff6b57'); P.rect(2, 2, 1, H - 5, o.tepi || '#ff6b57'); P.rect(W - 4, 2, 1, H - 5, o.tepi || '#ff6b57');
  baris.forEach((t, i) => slTeks(P, t, W / 2 - 0.5, 7 + i * (5 * k + 4), (o.warna || [SL_NAVY, '#c8324a'])[i % 2], k)); P.outline(); return P;
}
function slPiring(P, n) {                                     // nasi goreng telur ceplok: penuh | separuh | habis
  P.ell(14, 15, 14, 4, '#b8c6dc'); P.ell(14, 14, 14, 4, '#ffffff'); P.ell(14, 14, 10, 2, '#dfe8f6'); if (n === 2) { P.rect(8, 14, 1, 1, '#d98a3a'); P.rect(18, 13, 1, 1, '#d98a3a'); P.line(13, 14, 24, 9, '#8a94a8', 2); return; }
  const w = n ? 5 : 10, x = n ? 17 : 14; P.ell(x, 11, w, n ? 4 : 6, '#c8702e'); P.ell(x - 1, 10, w - 1, n ? 3 : 5, '#e8923f'); P.noise(x - w, 5, w * 2, 9, '#e8923f', '#ffc06a', 0.2, 4); if (!n) { P.ell(14, 5, 8, 3, '#ffffff'); P.ell(15, 4, 3, 2, '#ffc23a'); P.px(14, 3, '#fff0a8'); P.rect(6, 11, 3, 1, '#4fa85a'); P.rect(20, 10, 3, 1, '#4fa85a'); }
}
const SL_DEMO = { buka: () => slPapanDemo(['BUKA', 'SEKOLAH!'], { warna: ['#c8324a', SL_NAVY] }), ambil: () => slPapanDemo(['AMBIL', 'ANAK KAMI'], { bg: '#ffe27a', tepi: SL_NAVY, warna: [SL_NAVY, '#c8324a'] }), menyerah: () => slPapanDemo(['KAMI', 'MENYERAH'], { bg: '#ffffff', tepi: '#4f7fd0', warna: [SL_NAVY, '#c8324a'] }) };
const slBola = (P, x, y, m) => { P.ell(x, y, 5, 4, '#b08a6a'); P.ell(x, y, 4, 4, '#d8b894'); P.ell(x - 1, y - 1, 2, 2, '#f0d8b8'); if (m) { for (const s of [-2, 2]) { P.rect(x + s - 1, y - 2, 3, 3, '#ffffff'); P.px(x + s, y - 1 + (m > 1 ? 1 : 0), SL_K); } P.rect(x - 1, y + 2, 3, 1, SL_K); } };
const slJaring = (P, x, y, s, r = 16) => { for (const a of [0.08, 0.5, 0.92]) P.line(x, y, x + s * Math.cos(a * 1.57) * r, y + Math.sin(a * 1.57) * r, '#dfe6f0'); for (const q of [0.4, 0.75]) { let L0 = null; for (const a of [0.08, 0.5, 0.92]) { const n = [x + s * Math.cos(a * 1.57) * r * q, y + Math.sin(a * 1.57) * r * q]; if (L0) P.line(L0[0], L0[1], n[0], n[1], '#dfe6f0'); L0 = n; } } };
const slRumput = (P, x, y, h, w = 9, c = '#4fa85a') => { for (let i = 0; i < w; i++) { const t = h * (0.55 + ((i * 7) % 5) / 9), d = ((i * 5) % 7) - 3; P.line(x + i, y, x + i + d * 0.6, y - t, i % 3 ? c : hdDark(c, 0.2)); P.px(x + i + d * 0.6, y - t, hdLite(c, 0.35)); } };
const slSeragamGantung = P => { P.line(13, 0, 13, 4, '#7a8296'); P.line(12, 0, 15, 1, '#7a8296'); P.line(13, 4, 4, 9, '#8b5a2b', 2); P.line(13, 4, 22, 9, '#8b5a2b', 2); P.rect(5, 9, 17, 24, '#ffffff'); P.rect(1, 9, 5, 11, '#ffffff'); P.rect(21, 9, 5, 11, '#e4eaf4'); P.rect(20, 9, 2, 24, '#dfe6f2'); P.rect(6, 12, 15, 20, SL_NAVY); for (let y = 9; y < 18; y++) { const h = Math.round((18 - y) * 0.42); P.rect(13 - h, y, h * 2 + 1, 1, '#ffffff'); } P.rect(13, 11, 1, 12, '#4f7fd0'); P.rect(12, 18, 3, 4, '#4f7fd0'); P.rect(6, 31, 15, 1, '#4f7fd0'); P.rect(8, 21, 2, 3, '#ffd23f'); };
const SL_TUGAS = ['SAPU RUMAH', 'CUCI PIRING', 'JEMUR BAJU', 'ANGKAT GALON', 'BELI GARAM', 'SIRAM BUNGA', 'JAGA ADIK', 'CUCI PIRING', 'CARI TUTUP TEKO', 'BELI GARAM LAGI', 'LIPAT SARUNG', 'CUCI PIRING...'];
const SL_PROP = {
  bel: [48, 58, (P, f = 0) => {                                // lonceng kuningan di rangka kayu
    bpKayu(P, 3, 8, 5, 50, '#8b5a2b', 2); bpKayu(P, 40, 8, 5, 50, '#8b5a2b', 3); for (let y = 0; y < 8; y++) P.rect(8 - y, y, 32 + y * 2, 1, y % 3 === 2 ? '#1a2c5e' : SL_NAVY); bpKayu(P, 0, 8, 48, 4, '#a0703c', 4); P.rect(0, 55, 12, 3, '#74481f'); P.rect(36, 55, 12, 3, '#74481f');
    const x = 24 + f * 2; P.rect(23, 12, 2, 5, '#7a8296'); for (let y = 0; y < 20; y++) { const h = y < 6 ? 5 + Math.round(Math.sqrt(y) * 1.6) : y < 15 ? 9 + Math.round((y - 6) * 0.18) : 11 + (y - 15); P.rect(x - h, 16 + y, h * 2, 1, y > 16 ? '#c9861e' : '#eeb036'); P.rect(x + h - 4, 16 + y, 4, 1, '#c07c18'); P.rect(x - h + 2, 16 + y, 3, 1, '#ffe9a0'); } P.rect(x - 13, 34, 27, 2, '#8f5a10'); P.ell(x + f * 2, 38, 3, 3, '#6a4210'); if (f) for (const [a, b, c, d] of [[10, 22, 12, 19], [9, 28, 9, 25], [37, 22, 36, 19], [39, 28, 39, 25]]) P.line(a, b, c, d, '#ffd23f');
  }],
  jam_weker: [30, 34, (P, f = 0, polos) => { const y = 19; P.line(7, 29, 4, 33, '#3a4a7a', 2); P.line(21, 29, 24, 33, '#3a4a7a', 2); for (const s of [-1, 1]) { P.ell(15 + s * 8, 7 + (f ? s : 0), 5, 4, '#e0a020'); P.ell(14 + s * 8, 6 + (f ? s : 0), 3, 2, '#ffe27a'); } P.rect(14, 1, 2, 7, '#7a8296'); P.rect(12 + f * 4, 1, 4, 3, '#7a8296'); P.ell(15, y, 13, 12, '#c8432f'); P.ell(15, y, 12, 11, '#ff6b57'); P.ell(15, y, 9, 9, '#ffffff'); for (let k = 0; k < 12; k++) P.px(15 + Math.cos(k * 0.5236) * 8, y + Math.sin(k * 0.5236) * 8, '#4a5266'); if (!polos) { P.line(15, y, 15, y - 6, SL_K, 1); P.line(15, y, 17, y + 5, SL_K, 2); P.px(15, y, '#e43b44'); } if (f) for (const [a, b, c, d] of [[0, 14, 1, 11], [29, 14, 28, 11], [0, 24, 1, 27], [29, 24, 28, 27]]) P.line(a, b, c, d, '#ffd23f'); }],
  jam_weker_rusak: [44, 30, P => { P.ell(20, 22, 14, 7, '#c8432f'); P.ell(20, 21, 13, 6, '#ff6b57'); P.ell(20, 21, 10, 4, '#ffffff'); P.line(12, 20, 28, 23, SL_K); P.line(18, 18, 16, 25, SL_K); P.line(24, 18, 28, 26, '#8a94a8'); [[25, 17], [21, 13], [31, 12], [25, 8], [35, 7], [30, 3], [39, 2]].forEach((q, i, A) => { if (i) P.line(A[i - 1][0], A[i - 1][1], q[0], q[1], i % 2 ? '#aab4c6' : '#e4eaf2', 2); }); P.ell(37, 26, 4, 3, '#e0a020'); P.ell(36, 25, 2, 1, '#ffe27a'); P.ell(5, 27, 4, 2, '#e0a020'); }],
  kalender: [114, 82, P => { P.rect(0, 4, 114, 78, '#c9ced8'); P.rect(0, 4, 113, 77, '#ffffff'); P.rect(0, 4, 113, 19, '#ff6b57'); P.rect(0, 21, 113, 2, '#c8432f'); for (let x = 8; x < 110; x += 12) { P.rect(x, 0, 2, 8, '#7a8296'); P.rect(x, 0, 1, 8, '#dfe6f0'); } slTeks(P, 'LIBUR', 57, 9, '#ffffff', 2, '#a8323a'); for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const X = 3 + i * 36, Y = 25 + j * 14; P.rect(X, Y, 35, 13, (i + j) % 2 ? '#fff0ec' : '#fff8d8'); slTeks(P, 'MINGGU', X + 17.5, Y + 4, '#e43b44'); } P.line(5, 27, 36, 36, 'rgba(36,64,127,0.0)'); }],
  daftar_tugas: [104, 176, P => { const c = 52; for (let y = 6; y < 164; y++) { const d = Math.round(Math.sin(y / 22) * 1.2); P.rect(6 + d, y, 92, 1, '#fffdf2'); P.rect(96 + d, y, 2, 1, '#e0d6b4'); } P.ell(c, 5, 49, 4, '#efe6c8'); P.ell(c, 4, 49, 3, '#fffdf2'); P.ell(5, 5, 2, 3, '#c9b98a'); P.ell(99, 5, 2, 3, '#c9b98a'); P.ell(c, 167, 49, 7, '#efe6c8'); P.ell(c, 165, 49, 6, '#fffdf2'); P.ell(10, 166, 5, 4, '#d9cda6'); P.ell(10, 166, 2, 2, '#fffdf2');
    P.rect(11, 12, 82, 21, '#ff6b57'); slTeks(P, 'TOLONG YA', c, 15, '#ffffff', 1); slTeks(P, 'SAYANG IBU', c, 25, '#fff3c4', 1); SL_TUGAS.forEach((t, i) => { const y = 39 + i * 10; P.rect(11, y, 5, 5, SL_NAVY); P.rect(12, y + 1, 3, 3, '#ffffff'); if (!i) { P.line(12, y + 1, 13, y + 3, '#38b764'); P.line(13, y + 3, 17, y - 2, '#38b764'); } slTeks(P, t, 20 + bpLebar(t) / 2, y, i === 7 || i === 9 || i === 11 ? '#c8324a' : '#33416f'); }); }],
  buku_pr: [44, 34, P => { P.rect(2, 26, 40, 7, '#e8ecf4'); P.rect(2, 28, 40, 1, '#b8c2d2'); P.rect(2, 30, 40, 1, '#b8c2d2'); P.rect(1, 32, 42, 2, '#1a2c5e'); P.rect(1, 1, 42, 26, SL_NAVY); P.rect(1, 1, 5, 26, '#1a2c5e'); P.rect(41, 1, 2, 26, '#1a2c5e'); P.rect(11, 5, 26, 18, '#ffffff'); slTeks(P, 'PR', 24, 9, '#c8324a', 2); P.rect(14, 21, 20, 1, '#b8c2d2'); slJaring(P, 42, 1, -1, 12); }],
  buku_tumpuk: [58, 58, P => { [['#ff6b57', 0, 48], ['#4f7fd0', 4, 46], ['#ffd23f', -2, 46], ['#3f9a7a', 3, 44], [SL_NAVY, 0, 46]].forEach(([c, d, w], i) => { const y = 47 - i * 9, x = 5 + d; P.rect(x, y, w, 10, c); P.rect(x + 2, y + 2, w - 2, 6, '#fff8e4'); P.rect(x + 2, y + 4, w - 2, 1, '#d9cda6'); P.rect(x, y, 4, 10, hdDark(c, 0.2)); }); P.rect(38, 1, 5, 12, '#c8324a'); P.rect(39, 13, 1, 2, '#c8324a'); P.rect(42, 13, 1, 2, '#c8324a'); }],
  cilok: [62, 50, P => slCilok(P, 0)], cilok_menatap: [62, 50, P => slCilok(P, 1)],
  cilok_plastik: [20, 30, P => { P.rect(3, 9, 14, 18, 'rgba(255,255,255,0.6)'); P.rect(2, 9, 15, 19, '#e6f2f8'); for (const [x, y] of [[6, 24], [13, 24], [9, 18], [14, 16], [5, 16]]) slBola(P, x, y); P.rect(3, 12, 14, 2, '#c8432f'); P.rect(6, 5, 7, 5, '#e6f2f8'); P.rect(6, 8, 7, 2, '#ff6b57'); P.line(9, 14, 17, 0, '#b07a42'); }],
  spanduk: [140, 36, P => slSpanduk(P, 2, 2)],
  spanduk_gulung: [140, 14, P => { for (let x = 2; x < 138; x++) { const d = Math.round(Math.sin((x - 2) / 135 * 3.14) * 3); P.rect(x, 1 + d, 1, 9, x % 22 < 11 ? '#ffd23f' : '#ffdd6a'); P.rect(x, 1 + d, 1, 2, '#ff6b57'); P.rect(x, 8 + d, 1, 2, '#d8a020'); } for (const x of [18, 52, 86, 120]) { const d = Math.round(Math.sin((x - 2) / 135 * 3.14) * 3); P.rect(x, d, 3, 11, '#8b5a2b'); P.rect(x, d, 1, 11, '#c08a50'); } }],   // spanduk masih digulung dan diikat
  papan_jadwal: [104, 92, P => { bpKayu(P, 0, 4, 104, 88, '#a0703c', 5); P.rect(4, 8, 96, 80, '#ffffff'); P.rect(4, 8, 96, 17, SL_NAVY); P.rect(38, 0, 28, 8, '#8a94a8'); P.rect(38, 0, 28, 2, '#dfe6f0'); slTeks(P, 'JADWAL NAYA', 52, 14, '#ffd23f', 1); [['05', 'BANGUN'], ['06', 'JAGO PIKET'], ['07', 'BELAJAR'], ['09', 'BELAJAR LAGI'], ['11', 'REHAT 5 MENIT'], ['12', 'PR SENDIRI']].forEach(([a, t], i) => { const y = 29 + i * 10; P.rect(6, y - 2, 14, 9, i % 2 ? '#dbe6f8' : '#ffe9a0'); slTeks(P, a, 13, y, '#c8324a'); P.rect(21, y - 2, 77, 9, i % 2 ? '#f2f6fd' : '#fff8e0'); slTeks(P, t, 24 + bpLebar(t) / 2, y, SL_NAVY); }); }],
  papan_belajar: [104, 92, P => { bpKayu(P, 0, 4, 104, 88, '#a0703c', 5); P.rect(4, 8, 96, 80, '#ffffff'); P.rect(4, 8, 96, 17, SL_NAVY); P.rect(38, 0, 28, 8, '#8a94a8'); P.rect(38, 0, 28, 2, '#dfe6f0'); slTeks(P, 'JADWAL NAYA', 52, 14, '#ffd23f', 1); [['05', 'BELAJAR'], ['07', 'BELAJAR'], ['09', 'BELAJAR LAGI'], ['10', 'BELAJAR'], ['11', 'REHAT 5 MENIT'], ['12', 'BELAJAR']].forEach(([a, t], i) => { const y = 29 + i * 10; P.rect(6, y - 2, 14, 9, i % 2 ? '#dbe6f8' : '#ffe9a0'); slTeks(P, a, 13, y, '#c8324a'); P.rect(21, y - 2, 77, 9, i % 2 ? '#f2f6fd' : '#fff8e0'); slTeks(P, t, 24 + bpLebar(t) / 2, y, SL_NAVY); }); }],   // Bab 6: penuh kata BELAJAR, satu baris rehat
  gembok: [40, 44, P => { for (let i = 0; i < 5; i++) { P.ell(4 + i * 8, 8 + Math.sin(i * 0.8) * 3, 5, 3, '#5a6276'); P.ell(4 + i * 8, 8 + Math.sin(i * 0.8) * 3, 3, 1, '#a8b2c4'); } P.rect(12, 14, 4, 12, '#a8b2c4'); P.rect(24, 14, 4, 12, '#7a8296'); P.ell(20, 14, 8, 6, '#a8b2c4'); P.ell(20, 15, 4, 4, '#3a4258'); for (let y = 15; y < 24; y++) P.rect(16, y, 8, 1, '#3a4258'); P.rect(8, 22, 24, 20, '#eeb036'); P.rect(8, 22, 24, 2, '#ffe9a0'); P.rect(29, 24, 3, 18, '#b87a18'); P.rect(8, 40, 24, 2, '#b87a18'); P.ell(20, 30, 3, 3, SL_K); P.rect(19, 31, 3, 6, SL_K); }],
  angkot: [132, 66, P => slAngkot(P)], angkot_ramai: [132, 66, P => slAngkot(P, true)],   // kosong (LIBUR) | penuh murid (SEKOLAH)
  gerobak: [124, 94, P => slGerobak(P, 0)], gerobak_menatap: [124, 94, P => slGerobak(P, 1)],   // cilok di etalase baru bermata saat LIBUR
  beruang: [26, 28, P => { const B = '#b07a4a', D = '#8a5a34', C = '#ecd0a4'; for (const x of [5, 20]) { P.ell(x, 5, 3, 3, B); P.ell(x, 5, 1, 1, C); P.ell(x, 25, 4, 2, D); P.ell(x, 25, 2, 1, C); } P.ell(4, 18, 2, 4, D); P.ell(21, 18, 2, 4, D); P.ell(12.5, 19, 7, 7, B); P.ell(12.5, 20, 4, 4, C); P.ell(12.5, 9, 8, 7, B); P.ell(12.5, 12, 3, 2, C); P.rect(9, 8, 2, 2, SL_K); P.rect(15, 8, 2, 2, SL_K); P.rect(12, 11, 2, 1, SL_K); P.rect(10, 16, 6, 2, '#ff6b57'); }],
  seragam_gantung: [28, 34, slSeragamGantung],
  papan_tulis: [78, 66, P => { P.line(10, 46, 4, 65, '#8b5a2b', 3); P.line(66, 46, 71, 65, '#8b5a2b', 3); bpKayu(P, 0, 0, 78, 50, '#a0703c', 6); P.rect(4, 4, 70, 42, '#23406e'); P.noise(4, 4, 70, 42, '#23406e', '#2c4c80', 0.1, 4); slTeks(P, 'SEKOLAH NAYA', 39, 9, '#ffd23f'); P.rect(9, 16, 60, 1, '#8fb0e8'); slTeks(P, 'HADIR: 1', 39, 20, '#ffffff'); slTeks(P, 'BONEKA: 1', 39, 28, '#ffffff'); slTeks(P, 'AYAM: 1', 39, 36, '#ffffff'); }],
  meja: [54, 28, P => { bpKayu(P, 0, 0, 54, 6, '#c08a50', 4); bpKayu(P, 4, 6, 46, 9, '#a87440', 5); P.rect(4, 6, 46, 1, '#6a4424'); P.rect(8, 15, 38, 8, '#8f6034'); P.rect(8, 15, 38, 1, '#6a4424'); P.rect(8, 22, 38, 1, '#6a4424'); for (const x of [4, 46]) { P.rect(x, 15, 4, 13, SL_NAVY); P.rect(x, 15, 1, 13, '#5a78b8'); } }],
  meja_belajar: [92, 40, P => { bpKayu(P, 0, 20, 92, 5, '#c08a50', 9); bpKayu(P, 4, 25, 84, 4, '#a87440', 5); for (const x of [6, 80]) { P.rect(x, 29, 5, 11, '#8b5a2b'); P.rect(x, 29, 1, 11, '#b07a42'); } P.rect(26, 4, 42, 16, SL_NAVY); P.rect(27, 3, 19, 15, '#ffffff'); P.rect(48, 3, 19, 15, '#ffffff'); P.rect(46, 3, 2, 16, '#c9d2e0'); slTeks(P, '7X8', 36.5, 5, SL_NAVY); slTeks(P, '=?', 36.5, 12, '#c8324a'); slTeks(P, 'X+Y', 57.5, 5, SL_NAVY); slTeks(P, '=?', 57.5, 12, '#c8324a'); P.ell(79, 17, 5, 3, '#ffffff'); P.line(75, 18, 82, 16, '#c9d2e0'); P.line(70, 19, 74, 18, '#ffd23f', 1); P.ell(13, 17, 5, 3, '#ffffff'); P.line(9, 16, 16, 15, '#c9d2e0'); P.line(10, 18, 15, 18, '#c9d2e0'); }],
  meja_debu: [54, 34, P => { bpKayu(P, 0, 6, 54, 6, '#a8947a', 4); bpKayu(P, 4, 12, 46, 9, '#8f7a60', 5); P.rect(2, 5, 50, 2, '#dcd6c8'); P.rect(8, 4, 14, 1, '#dcd6c8'); P.rect(4, 12, 46, 1, '#5d4a38'); P.rect(8, 21, 38, 8, '#7a674f'); P.rect(8, 21, 38, 1, '#5d4a38'); P.rect(8, 28, 38, 1, '#5d4a38'); for (const x of [4, 46]) { P.rect(x, 21, 4, 13, '#3a4c78'); P.rect(x, 21, 1, 13, '#6a7aa0'); } slJaring(P, 8, 21, 1, 12); slJaring(P, 45, 21, -1, 10); P.rect(34, 2, 9, 3, '#ffffff'); P.rect(34, 4, 9, 1, '#c9ced8'); }],
  kursi: [28, 38, P => { bpKayu(P, 3, 0, 22, 5, '#c08a50', 2); bpKayu(P, 3, 9, 22, 5, '#c08a50', 3); for (const x of [3, 22]) P.rect(x, 0, 3, 38, SL_NAVY); bpKayu(P, 1, 21, 26, 5, '#c08a50', 4); }],
  bangku: [84, 20, P => { bpKayu(P, 0, 0, 84, 5, '#ffd23f', 8); for (const x of [7, 72]) { P.rect(x, 5, 5, 15, '#c8432f'); P.rect(x, 5, 1, 15, '#ff9a8a'); } P.rect(12, 12, 60, 2, '#c8432f'); }],
  // --- Bab 3 ---
  jam_weker_polos: [30, 34, P => SL_PROP.jam_weker[2](P, 0, true)], jarum_panjang: [19, 19, P => { P.rect(9, 1, 2, 9, SL_K); P.rect(8, 8, 3, 3, '#e43b44'); }], jarum_pendek: [19, 19, P => P.rect(8, 4, 3, 6, SL_K)],   // jarum berputar di titik tengah
  pecah_pegas: [12, 9, P => [[0, 7], [2, 1], [4, 7], [6, 1], [8, 7], [11, 2]].forEach((q, i, A) => { if (i) P.line(A[i - 1][0], A[i - 1][1], q[0], q[1], i % 2 ? '#aab4c6' : '#e4eaf2', 2); })], pecah_lonceng: [11, 9, P => { P.ell(5, 5, 5, 4, '#e0a020'); P.ell(4, 3, 3, 2, '#ffe27a'); }], pecah_gigi: [9, 9, P => { P.rect(3, 0, 3, 9, '#aab4c6'); P.rect(0, 3, 9, 3, '#aab4c6'); P.rect(1, 1, 7, 7, '#8a94a8'); P.rect(3, 3, 3, 3, SL_K); }], pecah_tombol: [8, 5, P => { P.rect(0, 0, 8, 3, '#ff6b57'); P.rect(2, 3, 4, 2, '#7a8296'); }],
  selimut: [52, 23, P => { for (let x = 0; x < 52; x++) { const h = Math.round(13 + 5 * Math.sin(x / 51 * 3.14) + 2.2 * Math.sin(x / 5.5)), y0 = 22 - h; P.rect(x, y0, 1, h + (x % 9 < 5 ? 1 : 0), (x + 3) % 13 < 7 ? '#3fae8a' : '#5cc7a2'); P.rect(x, y0, 1, 1, '#a8ecd2'); P.rect(x, 20, 1, 1, '#2f8a6c'); } P.rect(0, 11, 4, 11, '#fff3d8'); P.rect(3, 11, 1, 11, '#e0cfa6'); }],
  piring_penuh: [30, 20, P => slPiring(P, 0)], piring_separuh: [30, 20, P => slPiring(P, 1)], piring_kosong: [30, 20, P => slPiring(P, 2)],
  bantal: [30, 16, P => { P.ell(15, 9, 14, 6, '#c9d6ee'); P.ell(14, 8, 13, 6, '#ffffff'); P.line(6, 8, 20, 6, '#dfe8f6'); P.rect(12, 3, 2, 11, '#4f7fd0'); P.rect(17, 3, 2, 11, '#4f7fd0'); }],
};
// --- Bab 4-6: daftar tugas (sisi lain & baris kosong), gulungan kertas, jam dinding, ponsel, kotak MINGGU, papan SEKOLAH NAYA tanpa hitungan murid ---
function slDaftar(P, judul, tugas) {                          // lembar daftar tugas; tugas: [teks, merah?], null = baris kosong
  const c = 52; for (let y = 6; y < 164; y++) { const d = Math.round(Math.sin(y / 22) * 1.2); P.rect(6 + d, y, 92, 1, '#fffdf2'); P.rect(96 + d, y, 2, 1, '#e0d6b4'); } P.ell(c, 5, 49, 4, '#efe6c8'); P.ell(c, 4, 49, 3, '#fffdf2'); P.ell(5, 5, 2, 3, '#c9b98a'); P.ell(99, 5, 2, 3, '#c9b98a');
  P.ell(c, 167, 49, 7, '#efe6c8'); P.ell(c, 165, 49, 6, '#fffdf2'); P.ell(10, 166, 5, 4, '#d9cda6'); P.ell(10, 166, 2, 2, '#fffdf2'); P.rect(11, 12, 82, 21, '#ff6b57'); judul.forEach((t, i) => slTeks(P, t, c, 15 + i * 10, i ? '#fff3c4' : '#ffffff', 1));
  tugas.forEach((t, i) => { const y = 39 + i * 10; P.rect(11, y, 5, 5, SL_NAVY); P.rect(12, y + 1, 3, 3, '#ffffff'); if (!t) { for (let x = 20; x < 90; x += 4) P.rect(x, y + 5, 2, 1, '#b8ac84'); return; } slTeks(P, t[0], 20 + bpLebar(t[0]) / 2, y, t[1] ? '#c8324a' : '#33416f'); });
}
function slPapanNaya(P, baris, pudar = 0) {                   // papan tulis berkaki; pudar 0..1 = tulisan makin terhapus
  const K = '#23406e', m = c => hdMix(c, K, pudar); P.line(10, 46, 4, 65, '#8b5a2b', 3); P.line(66, 46, 71, 65, '#8b5a2b', 3); bpKayu(P, 0, 0, 78, 50, '#a0703c', 6); P.rect(4, 4, 70, 42, K); P.noise(4, 4, 70, 42, K, '#2c4c80', 0.1, 4);
  slTeks(P, 'SEKOLAH NAYA', 39, 9, '#ffd23f'); P.rect(9, 16, 60, 1, '#8fb0e8'); if (pudar) for (const [x, y] of [[10, 22], [24, 30], [40, 24], [52, 34]]) P.rect(x, y, 14, 4, hdMix('#8fb0e8', K, 0.72));
  if (pudar < 1) baris.forEach(([t, y, k, c]) => slTeks(P, t, 39, y, m(c || '#ffffff'), k || 1));
}
function slHP(P, isi) {                                       // ponsel polos tanpa merek; isi(P) menggambar layar 40x66 di (4, 7)
  P.rect(1, 0, 46, 82, '#2b3040'); P.rect(0, 1, 48, 80, '#2b3040'); P.rect(1, 1, 46, 1, '#5a647c'); P.rect(18, 3, 12, 1, '#11141f'); P.rect(20, 76, 8, 2, '#5a647c'); P.rect(4, 7, 40, 66, '#f4f6fb'); isi(P);
}
const slVideo = (P, y, i) => { const [a, b] = [['#5fcde4', '#38b764'], ['#ff8a6b', '#ffd23f'], ['#b48ae0', '#ff9ac1'], ['#3f9a7a', '#cfe8a0'], ['#4f7fd0', '#dfe6f0'], ['#ffb02e', '#c8432f']][i % 6], R = (x, yy, w, h, c) => { for (let q = 0; q < h; q++) if (yy + q >= 7 && yy + q < 73) P.rect(x, yy + q, w, 1, c); }; R(6, y, 36, 20, a); R(6, y + 13, 36, 7, b); R(12 + (i * 7) % 16, y + 5, 7, 9, '#fff3d8'); R(20, y + 7, 7, 6, '#ffffff'); R(6, y + 22, 24, 2, '#8a94a8'); R(6, y + 25, 15, 1, '#c0c8d6'); };
const slGenteng = (P, x0, y0, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const r = Math.floor(y / 6), q = (x + (r % 2) * 4) % 8; P.px(x0 + x, y0 + y, y % 6 === 5 ? '#8f2f2a' : q === 0 ? '#a83c34' : y % 6 === 0 ? '#ff9a86' : '#e8604c'); } };
Object.assign(SL_PROP, {
  daftar_2: [104, 176, P => slDaftar(P, ['HALAMAN 2', 'DARI 5'], [['CUCI PIRING', 1], ['SAPU LAGI'], ['PEL LANTAI'], ['PEL LAGI'], ['CUCI PIRING', 1], ['JAGA ADIK LAGI', 1], ['GOSOK PANCI'], ['LAP JENDELA'], ['CUCI PIRING', 1], ['CARI SENDOK'], ['ISI GALON'], ['CUCI PIRING', 1]])],
  daftar_kosong: [104, 176, P => slDaftar(P, ['MUMPUNG', 'LIBUR'], [['CUCI PIRING'], ['JAGA ADIK'], ['CARI TUTUP TEKO', 1], null, ['CUCI PIRING'], ['CUCI PIRING', 1]])],
  sorot_baris: [90, 9, P => { P.rect(0, 0, 90, 9, 'rgba(255,190,30,0.38)'); P.rect(0, 0, 90, 1, '#ff9a1e'); P.rect(0, 8, 90, 1, '#ff9a1e'); P.rect(0, 0, 1, 9, '#ff9a1e'); P.rect(89, 0, 1, 9, '#ff9a1e'); }],
  sorot_kotak: [37, 15, P => { for (const i of [0, 1]) { P.rect(i, i, 37 - 2 * i, 1, '#4f9cff'); P.rect(i, 14 - i, 37 - 2 * i, 1, '#4f9cff'); P.rect(i, i, 1, 15 - 2 * i, '#4f9cff'); P.rect(36 - i, i, 1, 15 - 2 * i, '#4f9cff'); } }],
  gulungan: [16, 16, P => { P.ell(8, 8, 7, 7, '#d9cda6'); P.ell(8, 8, 6, 6, '#fffdf2'); P.ell(8, 8, 4, 4, '#d9cda6'); P.ell(8, 8, 3, 3, '#fffdf2'); P.rect(7, 7, 3, 3, '#c9b98a'); P.rect(12, 7, 3, 1, '#c9b98a'); }],
  kertas: [130, 9, P => { P.rect(0, 0, 130, 9, '#fffdf2'); P.rect(0, 7, 130, 2, '#e0d6b4'); for (let x = 5; x < 126; x += 13) { P.rect(x, 2, 2, 3, SL_NAVY); P.rect(x + 3, 3, 4 + (x * 5) % 5, 1, x % 3 ? '#33416f' : '#c8324a'); } }],
  jam_dinding: [24, 24, P => { P.ell(12, 12, 12, 12, SL_NAVY); P.ell(12, 12, 10, 10, '#ffffff'); for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI; P.px(12 + Math.sin(a) * 9, 12 - Math.cos(a) * 9, i % 3 ? '#b8c2d2' : SL_NAVY); } }],
  panah: [13, 15, P => { P.rect(4, 0, 5, 8, '#ffd23f'); for (let i = 0; i < 7; i++) P.rect(i, 8 + i, 13 - i * 2, 1, '#ffd23f'); P.rect(4, 0, 1, 8, '#fff0a8'); }],
  bola: [11, 11, P => { P.ell(5, 5, 5, 5, '#ffffff'); P.ell(5, 5, 1, 1, SL_K); for (const [x, y] of [[1, 3], [9, 3], [2, 9], [8, 9], [5, 0]]) P.rect(x, y, 1, 1, SL_K); P.rect(7, 8, 2, 1, '#b8c2d2'); }],
  minggu: [41, 17, P => { P.rect(0, 0, 41, 17, '#ffffff'); P.rect(0, 0, 41, 4, '#ff6b57'); slTeks(P, 'MINGGU', 20.5, 8, '#e43b44'); }],
  kalender_tanya: [114, 82, P => { SL_PROP.kalender[2](P); P.rect(39, 39, 35, 13, '#dbe6f8'); slTeks(P, '?', 56.5, 41, '#24407f', 2); }],
  hp_0: [48, 82, P => slHP(P, Q => [0, 1, 2, 3].forEach(i => slVideo(Q, 9 + i * 29, i)))], hp_1: [48, 82, P => slHP(P, Q => [0, 1, 2, 3].forEach(i => slVideo(Q, -4 + i * 29, i + 1)))], hp_2: [48, 82, P => slHP(P, Q => [0, 1, 2, 3].forEach(i => slVideo(Q, -18 + i * 29, i + 3)))],
  hp_habis: [48, 82, P => slHP(P, Q => { Q.rect(4, 7, 40, 66, '#24304f'); Q.ell(24, 30, 9, 9, '#5a647c'); Q.ell(24, 30, 7, 7, '#24304f'); Q.rect(20, 28, 2, 2, '#ffffff'); Q.rect(27, 28, 2, 2, '#ffffff'); Q.rect(21, 34, 7, 1, '#ffffff'); slTeks(Q, 'HABIS', 24, 48, '#ffd23f', 1); })],
  hp_genteng: [48, 82, P => slHP(P, Q => { Q.rect(4, 7, 40, 30, '#8fd6f4'); slGenteng(Q, 8, 17, 32, 20); Q.rect(8, 15, 32, 2, '#8f2f2a'); Q.ell(24, 25, 6, 6, '#ffffff'); Q.line(22, 22, 26, 25, '#c8432f', 2); Q.line(22, 28, 26, 25, '#c8432f', 2); Q.rect(4, 37, 40, 2, '#dfe6f0'); Q.rect(4, 37, 29, 2, '#e43b44'); slTeks(Q, 'GENTENG', 24, 43, SL_NAVY); slTeks(Q, 'BAG. 12', 24, 52, '#c8324a'); Q.rect(8, 62, 24, 2, '#c0c8d6'); Q.rect(8, 66, 16, 2, '#c0c8d6'); })],
  papan_naya: [78, 66, P => slPapanNaya(P, [])], papan_hitung: [78, 66, P => slPapanNaya(P, [['7 X 3 =', 25, 2]])], papan_jawab: [78, 66, P => slPapanNaya(P, [['7 X 3 =', 22, 2], ['21 KOKOK', 38, 1, '#ffd23f']])], papan_pudar1: [78, 66, P => slPapanNaya(P, [['7 X 3 =', 22, 2], ['21 KOKOK', 38, 1, '#ffd23f']], 0.5)], papan_pudar2: [78, 66, P => slPapanNaya(P, [['7 X 3 =', 22, 2], ['21 KOKOK', 38, 1, '#ffd23f']], 0.8)],
});
// ---------- Bab 7-9 ----------
const slKartu = (P, w, h, c) => { P.rect(1, 1, w - 1, h - 1, 'rgba(20,24,50,0.35)'); P.rect(0, 0, w - 1, h - 1, SL_NAVY); P.rect(2, 2, w - 5, h - 5, '#fffdf2'); P.rect(2, 2, w - 5, 3, c); };
const slBiaya = (P, f, ket) => {                              // kartu porsi pengeluaran sekolah; f = isi batang 0..1, ket = keterangan di bawah batang
  slKartu(P, 128, 66, '#ff6b57'); slTeks(P, 'PENGELUARAN', 63, 9, SL_NAVY); slTeks(P, 'SEKOLAH ANAK, SD-SMA', 63, 17, SL_NAVY); P.rect(9, 27, 108, 13, SL_NAVY); P.rect(11, 29, 104, 9, '#d6deec');
  const w = Math.round(104 * f); if (w) { P.rect(11, 29, w, 9, '#ffb02e'); P.rect(11, 29, w, 2, '#ffd97a'); P.rect(11, 36, w, 2, '#d98a1e'); } if (ket) slTeks(P, 'UANG SAKU + ONGKOS', 63, 44, '#c8324a'); slTeks(P, 'BPS 2024, DIOLAH KATADATA', 63, 55, '#7a8296');
};
Object.assign(SL_PROP, {
  biaya_0: [128, 66, P => slBiaya(P, 0)], biaya_1: [128, 66, P => slBiaya(P, 0.2)], biaya_2: [128, 66, P => slBiaya(P, 0.4)], biaya_3: [128, 66, P => slBiaya(P, 0.6)], biaya_4: [128, 66, P => slBiaya(P, 0.744)], biaya_5: [128, 66, P => slBiaya(P, 0.744, 1)],
  kartu_bank: [118, 48, P => { slKartu(P, 118, 48, '#4f7fd0'); slTeks(P, 'BANK DUNIA,', 58, 9, SL_NAVY, 2); slTeks(P, '2024', 58, 22, SL_NAVY, 2); slTeks(P, 'TES 2023 DIBANDING 2019', 58, 37, '#7a8296'); }],
  ilustrasi: [48, 9, P => { P.rect(0, 0, 48, 9, 'rgba(26,28,44,0.78)'); slTeks(P, 'ILUSTRASI', 24, 2, '#dfe6f0'); }],
  daun: [9, 6, P => { P.ell(4, 3, 4, 2, '#c8702e'); P.line(1, 3, 8, 3, '#8b4a1e'); P.px(4, 1, '#e8a04a'); P.px(5, 1, '#e8a04a'); }],
  koin: [9, 9, P => { P.ell(4, 4, 4, 4, '#d98a1e'); P.ell(4, 4, 3, 3, '#ffd23f'); P.rect(4, 2, 1, 5, '#d98a1e'); }],
  buku_buka: [66, 38, P => { P.rect(2, 6, 62, 30, SL_NAVY); P.rect(4, 4, 28, 29, '#fffdf2'); P.rect(34, 4, 28, 29, '#fffdf2'); P.rect(32, 4, 2, 30, '#c9b98a'); for (let y = 11; y < 31; y += 4) { P.rect(7, y, 21, 1, '#b8c2d2'); P.rect(38, y, 21, 1, '#b8c2d2'); } slTeks(P, 'PR', 18, 5, '#c8324a'); P.rect(38, 7, 12, 1, '#8b96b0'); slJaring(P, 62, 4, -1, 13); slJaring(P, 4, 33, 1, 9); }],
  meja_soal: [94, 60, P => { P.rect(6, 4, 82, 52, SL_NAVY); P.rect(9, 2, 36, 50, '#fffdf2'); P.rect(49, 2, 36, 50, '#fffdf2'); P.rect(45, 2, 4, 51, '#c9b98a'); slTeks(P, '7X8', 27, 9, SL_NAVY, 2); slTeks(P, '=?', 27, 24, '#c8324a', 2); slTeks(P, 'X+Y', 67, 9, SL_NAVY, 2); slTeks(P, '=?', 67, 24, '#c8324a', 2); for (const x of [13, 53]) { P.rect(x, 40, 28, 1, '#b8c2d2'); P.rect(x, 45, 22, 1, '#b8c2d2'); } }],
});
// ---------- Bab 10-12 ----------
const slUnicef = (P, f) => {                                  // kartu jajak pendapat; f = isi batang 0..0.87
  slKartu(P, 140, 76, '#4f8fe0'); slTeks(P, '87', 57, 9, SL_NAVY, 3); for (const [x, y] of [[75, 9], [86, 19]]) P.rect(x, y, 5, 5, '#c8324a'); P.line(76, 23, 89, 9, '#c8324a', 2); slTeks(P, 'INGIN SEGERA KEMBALI', 69, 29, SL_NAVY);
  P.rect(15, 38, 108, 13, SL_NAVY); P.rect(17, 40, 104, 9, '#d6deec'); const w = Math.round(104 * f); if (w) { P.rect(17, 40, w, 9, '#4f8fe0'); P.rect(17, 40, w, 2, '#9cc4f6'); P.rect(17, 47, w, 2, '#2f62b0'); }
  slTeks(P, 'U-REPORT UNICEF INDONESIA,', 69, 56, '#5a647c'); slTeks(P, 'JUNI 2020', 69, 64, '#5a647c');
};
const slSkor = (P, b) => {                                    // papan skor besar SEKOLAH 5 : b LIBUR
  slKartu(P, 128, b === 5 ? 62 : 48, '#ffd23f'); slTeks(P, 'SEKOLAH', 33, 9, '#2f62b0'); slTeks(P, 'LIBUR', 95, 9, '#c8324a'); slTeks(P, '5', 33, 19, '#2f62b0', 4); slTeks(P, ':', 63, 19, SL_NAVY, 4); slTeks(P, String(b), 95, 19, '#c8324a', 4); if (b === 5) { P.rect(34, 45, 58, 13, SL_NAVY); slTeks(P, 'SERI', 63, 47, '#ffd23f', 2); }
};
Object.assign(SL_PROP, {
  unicef_0: [140, 76, P => slUnicef(P, 0)], unicef_1: [140, 76, P => slUnicef(P, 0.3)], unicef_2: [140, 76, P => slUnicef(P, 0.6)], unicef_3: [140, 76, P => slUnicef(P, 0.87)],
  peluit: [22, 20, P => { P.rect(1, 1, 11, 6, SL_K); P.rect(2, 2, 10, 4, '#ffd23f'); P.rect(2, 2, 10, 1, '#fff0a8'); P.ell(14, 8, 7, 7, SL_K); P.ell(14, 8, 6, 6, '#ffd23f'); P.ell(12, 6, 3, 2, '#fff0a8'); P.rect(9, 2, 5, 3, '#6a4a12'); P.ell(15, 9, 2, 2, '#d98a1e'); P.rect(18, 14, 2, 5, '#e8593f'); }],
  senin: [41, 17, P => { P.rect(0, 0, 41, 17, '#dbeafe'); P.rect(0, 0, 41, 4, '#2f62b0'); slTeks(P, 'SENIN', 20.5, 8, '#2f62b0'); }],
  cilok_satu: [64, 20, P => { P.ell(31, 13, 30, 6, '#8a94a8'); P.ell(31, 11, 29, 5, '#dfe6f0'); P.ell(31, 11, 25, 3, '#b8442f'); slBola(P, 31, 8, 0); }],
  skor_54: [128, 48, P => slSkor(P, 4)], skor_55: [128, 62, P => slSkor(P, 5)],
});
function slCilok(P, m) { P.ell(31, 43, 30, 6, '#8a94a8'); P.ell(31, 41, 29, 5, '#dfe6f0'); P.ell(31, 41, 25, 3, '#b8442f'); [[8, 38], [18, 40], [28, 41], [38, 40], [50, 38], [13, 31], [23, 33], [34, 33], [45, 31], [18, 24], [29, 25], [40, 24], [23, 17], [35, 17], [29, 9]].forEach(([x, y], i) => slBola(P, x, y, m ? (i % 3 === 1 ? 2 : 1) : 0)); P.line(33, 7, 42, 0, '#b07a42', 1); if (!m) { P.ell(29, 5, 3, 1, '#c8432f'); P.rect(31, 6, 1, 3, '#c8432f'); } }
function slSpanduk(P, x, y, lusuh) {                          // spanduk LIBUR 1 TAHUN 136x30 (pojok kiri atas x,y)
  const A = lusuh ? '#e8cf7a' : '#ffd23f', B = lusuh ? '#c8705a' : '#ff6b57';
  for (let i = 0; i < 136; i++) { const d = Math.round(Math.sin(i / 135 * 3.14) * 3); P.rect(x + i, y + d, 1, 27, i % 22 < 11 ? A : hdMix(A, '#ffffff', 0.18)); P.rect(x + i, y + d, 1, 3, B); P.rect(x + i, y + 24 + d, 1, 3, B); }
  slTeks(P, 'LIBUR 1 TAHUN', x + 68, y + 11, lusuh ? '#2f4478' : SL_NAVY, 2); for (const X of [x + 1, x + 133]) for (const Y of [y + 5, y + 21]) P.rect(X, Y, 2, 2, '#7a5a1a');
  if (lusuh) { P.rect(x + 20, y + 26, 5, 5, B); P.rect(x + 96, y + 27, 4, 4, A); slJaring(P, x, y + 1, 1, 14); }
}
function slAngkot(P, ramai) {                                        // angkot kosong tampak samping, pintu terbuka
  const B = '#ffb02e', D = '#d98618', Lk = '#ffe08a'; P.shadow(6, 62, 120, 4, 0.3);
  for (let y = 0; y < 26; y++) { const a = Math.round((26 - y) * 0.16), b = Math.round((26 - y) * 0.75); P.rect(4 + a, 4 + y, 112 - a - b, 1, B); } P.rect(3, 30, 126, 24, B); P.rect(3, 30, 126, 2, Lk); P.rect(3, 42, 126, 5, SL_NAVY); P.rect(3, 50, 126, 4, D); P.rect(8, 2, 88, 3, Lk); P.rect(7, 5, 90, 1, D);
  P.rect(11, 9, 28, 19, '#24304f'); P.rect(12, 10, 26, 17, '#9fdcf0'); P.line(14, 24, 26, 12, '#e8fbff', 2); P.rect(78, 9, 16, 19, '#24304f'); P.rect(79, 10, 14, 17, '#9fdcf0'); for (let y = 0; y < 18; y++) { P.rect(98, 10 + y, Math.round(y * 0.72) + 1, 1, '#9fdcf0'); } P.rect(97, 9, 2, 20, '#24304f'); P.line(102, 26, 107, 20, '#e8fbff', 2);
  P.rect(43, 8, 30, 43, '#3a2c3a'); for (const x of [46, 60]) { P.rect(x, 25, 11, 12, '#c8432f'); P.rect(x, 25, 11, 2, '#ff8a78'); P.rect(x, 37, 11, 6, '#8f2f3f'); } P.line(43, 14, 72, 14, '#8a94a8'); for (const x of [50, 58, 66]) { P.rect(x, 14, 1, 4, '#8a94a8'); P.rect(x - 1, 18, 3, 3, '#ffd23f'); } if (!ramai) slJaring(P, 72, 9, -1, 11);
  const kep = (x, y, S, H, kr) => { P.ell(x, y, 5, 5, kr ? H : S); if (kr) { P.ell(x, y + 5, 6, 4, H); P.ell(x, y + 1, 3, 3, S); } else { P.ell(x, y - 3, 5, 3, H); P.rect(x - 5, y - 3, 2, 4, H); } const m = kr ? 0 : 1; P.rect(x - 2, y + m, 1, 2, SL_K); P.rect(x + 2, y + m, 1, 2, SL_K); P.rect(x - 1, y + 3 + m, 3, 1, '#a0405a'); };
  if (ramai) { kep(18, 21, '#c98a5a', '#241f2e'); kep(31, 21, '#d99a6c', '#f4f6fb', 1); P.rect(12, 27, 26, 1, '#24304f'); kep(58, 23, '#f0be96', '#2b2430'); P.rect(52, 28, 13, 9, '#ffffff'); P.rect(54, 28, 9, 9, SL_NAVY); P.rect(58, 28, 1, 7, '#4f7fd0'); P.rect(52, 35, 1, 2, '#f0be96'); P.rect(64, 35, 1, 2, '#f0be96'); P.rect(54, 37, 9, 10, '#7a8296'); P.rect(58, 39, 1, 8, '#4f566a'); P.rect(53, 47, 5, 3, '#2f2e3c'); P.rect(59, 47, 5, 3, '#2f2e3c'); P.rect(53, 49, 5, 1, '#f4f6fb'); P.rect(59, 49, 5, 1, '#f4f6fb'); }   // murid di pintu berdiri utuh: celana abu-abu dan sepatu
  P.rect(41, 7, 2, 45, D); P.rect(73, 7, 2, 45, D); P.rect(123, 33, 6, 7, '#fff3c4'); P.rect(3, 34, 4, 6, '#e43b44'); P.rect(1, 52, 130, 3, '#3a4258'); slTeks(P, ramai ? 'PENUH' : 'KOSONG', 24, 34, ramai ? SL_NAVY : '#c8324a'); P.rect(100, 31, 18, 9, '#ffffff'); slTeks(P, '07', 109, 33, SL_NAVY);
  for (const x of [26, 104]) { P.ell(x, 55, 10, 10, SL_K); P.ell(x, 55, 5, 5, '#c9ced8'); P.ell(x, 55, 2, 2, '#5a6276'); }
}
function slGerobak(P, m) {                                       // gerobak cilok: atap belang kuning/koral, panci, kotak kaca, papan nama
  for (const x of [8, 113]) { P.rect(x, 14, 3, 44, '#8b5a2b'); P.rect(x, 14, 1, 44, '#c08a50'); }
  for (let x = 0; x < 124; x++) { const s = Math.floor(x / 10) % 2, l = 14 + Math.round(Math.sin((x % 10) / 9 * 3.14) * 3); P.rect(x, 0, 1, l, s ? '#ff6b57' : '#ffd23f'); P.rect(x, 0, 1, 2, s ? '#ff9a8a' : '#ffe98a'); P.px(x, l - 1, s ? '#c8432f' : '#d9a01e'); }
  P.rect(84, 28, 27, 28, '#8a94a8'); P.rect(86, 30, 23, 24, '#dff4fa'); P.rect(86, 41, 23, 2, '#8a94a8'); for (let i = 0; i < 3; i++) { slBola(P, 90 + i * 7.5, 37, m); slBola(P, 90 + i * 7.5, 50, m); } P.line(88, 32, 93, 38, '#ffffff');
  P.rect(13, 45, 21, 11, '#7a8296'); P.rect(13, 45, 21, 2, '#dfe6f0'); P.rect(34, 47, 2, 4, '#5a6276'); for (const [x, y] of [[17, 44], [23, 43], [29, 44]]) slBola(P, x, y); P.rect(72, 47, 5, 9, '#c8432f'); P.rect(73, 44, 3, 3, '#ffd23f'); P.rect(78, 47, 5, 9, '#7a4a2a'); P.rect(79, 44, 3, 3, '#3a2c2a');   // tengah kosong: tempat Mang Ujang menopang dagu
  bpKayu(P, 2, 56, 120, 5, '#c08a50', 3); P.rect(5, 61, 114, 20, '#ffd23f'); P.rect(5, 61, 114, 2, '#c99a1e'); P.rect(5, 79, 114, 2, '#c99a1e'); slTeks(P, 'CILOK', 32, 66, '#c8324a', 2); slTeks(P, 'MANG UJANG', 88, 69, SL_NAVY); P.rect(59, 66, 1, 10, '#c99a1e');
  for (const x of [24, 98]) { P.ell(x, 86, 7, 7, SL_K); P.ell(x, 86, 5, 5, '#c9ced8'); for (let k = 0; k < 4; k++) P.line(x, 86, x + Math.cos(k * 1.57 + 0.6) * 5, 86 + Math.sin(k * 1.57 + 0.6) * 5, '#5a6276'); P.ell(x, 86, 1, 1, '#ff6b57'); }
}

// ---------- STIKER REAKSI (tepi putih, buatan sendiri) ----------
const SL_STIKER_NAMA = ['santai', 'gabut', 'pulas', 'capek', 'menyerah', 'teng', 'kangen', 'kesiangan'];
function slStiker(nama) {
  const P = hdPainter(50, 50), K = '#1f2447', c = 24, bulat = (w, r = 18) => { P.ell(c, c, r + 3, r + 3, '#ffffff'); P.ell(c, c, r, r, hdDark(w, 0.22)); P.ell(c, c - 1, r, r - 1, w); P.ell(c - 6, c - 10, 6, 3, hdLite(w, 0.5)); };
  if (nama === 'santai') { for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; for (const [w, r] of [['#ffffff', 5], ['#ff9a2e', 3]]) P.ell(c + Math.cos(a) * 18, c + Math.sin(a) * 18, r, r, w); } P.ell(c, c, 16, 16, '#ffd23f'); P.ell(c - 5, c - 9, 5, 2, '#fff0a8'); P.rect(9, 18, 31, 3, K); P.rect(11, 20, 11, 7, K); P.rect(27, 20, 11, 7, K); P.line(13, 24, 16, 21, '#8fb0ff'); P.line(29, 24, 32, 21, '#8fb0ff'); for (let x = 17; x <= 32; x++) P.rect(x, 31 + Math.round(Math.sin((x - 17) / 15 * 3.14) * 3), 1, 2, K); }   // matahari berkacamata hitam
  if (nama === 'gabut') { bulat('#ffc84a'); for (const x of [10, 27]) { P.rect(x, 19, 12, 2, K); P.rect(x + 1, 21, 10, 4, '#ffffff'); P.rect(x + 5, 21, 4, 4, K); } P.rect(16, 32, 17, 2, K); for (const [x, h] of [[7, 6], [13, 13], [30, 10], [37, 5]]) { P.rect(x, 34, 5, h - 1, '#ffc84a'); P.rect(x + 1, 33 + h, 3, 1, '#ffc84a'); } }                          // meleleh karena gabut
  if (nama === 'pulas') { for (const [q, w] of [[0, '#ffffff'], [3, '#ffd23f']]) for (let y = 0; y < 50; y++) for (let x = 0; x < 50; x++) if (Math.hypot(x - 22, y - 27) < 20 - q && Math.hypot(x - 32, y - 20) > 14 + q) P.px(x, y, w); for (let x = 11; x < 18; x++) P.rect(x, 30 + Math.round(Math.sin((x - 11) / 6 * 3.14) * 2), 1, 2, K); P.rect(18, 37, 5, 2, K); const z = (X, Y, n) => { P.rect(X - 1, Y - 1, n + 2, n + 2, '#ffffff'); P.rect(X, Y, n, 2, '#4f7fd0'); P.line(X + n - 2, Y + 1, X, Y + n - 2, '#4f7fd0', 2); P.rect(X, Y + n - 2, n, 2, '#4f7fd0'); }; z(25, 18, 9); z(35, 7, 11); }
  if (nama === 'capek') { bulat('#8fd0e8'); for (const x of [13, 31]) { P.line(x - 4, 18, x + 2, 21, K, 2); P.line(x + 2, 21, x - 4, 24, K, 2); if (x > 20) { P.rect(x - 5, 16, 10, 11, '#8fd0e8'); P.line(x + 5, 18, x - 1, 21, K, 2); P.line(x - 1, 21, x + 5, 24, K, 2); } } P.rect(15, 30, 19, 4, K); P.rect(16, 31, 17, 1, '#ffffff'); P.rect(22, 33, 9, 9, '#ff8fa0'); P.rect(26, 33, 1, 7, '#d85a70'); P.rect(23, 42, 7, 1, '#ff8fa0'); P.ell(40, 13, 3, 4, '#ffffff'); P.ell(40, 14, 2, 3, '#2f9be0'); }
  if (nama === 'menyerah') { P.rect(7, 5, 4, 40, '#b07a42'); P.rect(7, 5, 1, 40, '#d8a066'); P.ell(9, 5, 2, 2, '#ffd23f'); for (let x = 0; x < 33; x++) { const d = Math.round(Math.sin(x / 5.2) * 2); P.rect(11 + x, 8 + d, 1, 26, K); P.rect(11 + x, 9 + d, 1, 24, x === 32 ? K : x % 16 < 8 ? '#eef3fc' : '#cfdcf2'); } for (const x of [20, 33]) { P.rect(x - 3, 16, 7, 2, K); P.rect(x - 1, 18, 3, 9, SL_AIR); P.rect(x - 1, 18, 1, 9, '#d8f6ff'); } P.rect(24, 26, 6, 2, K); P.rect(22, 28, 2, 1, K); P.rect(30, 28, 2, 1, K); }                                       // bendera putih menangis
  if (nama === 'teng') { for (let y = 0; y < 30; y++) { const h = y < 8 ? 7 + Math.round(Math.sqrt(y) * 2) : y < 22 ? 13 + Math.round((y - 8) * 0.2) : 16 + Math.min(4, y - 22); P.rect(c - h - 2, 6 + y, h * 2 + 5, 3, '#ffffff'); } P.ell(c, 41, 6, 5, '#ffffff'); P.ell(c, 5, 5, 4, '#ffffff'); P.ell(c, 6, 2, 2, '#b87a18'); for (let y = 0; y < 28; y++) { const h = y < 8 ? 6 + Math.round(Math.sqrt(y) * 2) : y < 20 ? 12 + Math.round((y - 8) * 0.2) : 14 + Math.min(4, y - 20); P.rect(c - h, 8 + y, h * 2 + 1, 1, y > 23 ? '#c9861e' : '#ffc23a'); P.rect(c + h - 5, 8 + y, 5, 1, '#d9961e'); P.rect(c - h + 3, 8 + y, 3, 1, '#fff0b0'); } P.ell(c, 40, 4, 3, '#8f5a10'); slTeks(P, 'TENG!', c, 22, K, 1); }
  if (nama === 'kangen') { const hati = (r, col) => { P.ell(c - 9, 16, r, r, col); P.ell(c + 9, 16, r, r, col); for (let i = 0; i < 26; i++) { const h = Math.round((r + 9) * (1 - i / 26)); P.rect(c - h, 17 + i, h * 2 + 1, 1, col); } }; hati(13, '#ffffff'); hati(10, '#4f7fd0'); P.ell(c - 11, 12, 4, 2, '#b8d0f8'); P.rect(14, 18, 20, 3, '#ffffff'); P.rect(15, 21, 2, 7, '#ffffff'); P.rect(31, 21, 2, 7, '#ffffff'); P.rect(20, 12, 8, 6, '#ffd23f'); P.rect(20, 14, 8, 1, '#c99a1e'); }                                               // hati biru berisi bangku sekolah
  if (nama === 'kesiangan') { P.ell(c, 27, 20, 19, '#ffffff'); P.ell(12, 9, 9, 7, '#ffffff'); P.ell(36, 9, 9, 7, '#ffffff'); P.ell(12, 10, 6, 5, '#ffd23f'); P.ell(36, 10, 6, 5, '#ffd23f'); P.ell(c, 27, 17, 16, '#c8432f'); P.ell(c, 26, 17, 15, '#ff6b57'); P.ell(c, 27, 13, 12, '#ffffff'); for (const x of [18, 30]) { P.ell(x, 23, 4, 5, K); P.ell(x - 1, 21, 1, 1, '#ffffff'); P.rect(x - 4, 16, 9, 1, K); } P.rect(17, 30, 14, 6, K); P.rect(18, 31, 12, 2, '#ffffff'); P.rect(20, 34, 8, 1, '#ff8fa0'); }
  if (['menyerah', 'gabut'].includes(nama)) { const a = P.g.map(r => r.slice()); for (let y = 0; y < 50; y++) for (let x = 0; x < 50; x++) if (!a[y][x]) { let d = false; for (let j = -2; j <= 2 && !d; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) < 4 && a[y + j] && a[y + j][x + i]) { d = true; break; } if (d) P.g[y][x] = '#ffffff'; } }
  P.outline(K); return P;
}

// ---------- LATAR ADEGAN DEKAT 320x180 (telapak kaki y=150–170) ----------
const slJam = (P, x, y, r) => { P.ell(x, y, r, r, SL_NAVY); P.ell(x, y, r - 2, r - 2, '#ffffff'); for (let k = 0; k < 12; k += r > 8 ? 1 : 3) P.px(x + Math.cos(k * 0.5236) * (r - 3), y + Math.sin(k * 0.5236) * (r - 3), '#4a5266'); P.rect(x, y - r + 5, 1, r - 4, SL_K); P.line(x, y, x + r - 6, y + 2, '#e43b44'); };
const slLangit = (P, h, a = '#6cc4ee', b = '#e2f6fc') => { for (let y = 0; y < h; y++) P.rect(0, y, 320, 1, hdMix(a, b, y / h)); };
const slAwan = (P, x, y, s = 1) => { for (const [a, b, r, q] of [[0, 0, 13, 5], [-9, 2, 8, 4], [10, 2, 9, 4], [2, -4, 8, 5]]) P.ell(x + a * s, y + b * s, r * s, q * s, '#ffffff'); P.rect(x - 16 * s, y + 4 * s, 34 * s, 1, '#d4ecf6'); };
const slPohon = (P, x, y, r = 16) => { P.rect(x - 3, y - 22, 6, 22, '#7a4a2a'); P.rect(x - 3, y - 22, 2, 22, '#9a6238'); for (const [a, b, q, c] of [[0, 0, 1, '#2f7f50'], [-0.6, 0.2, 0.7, '#38985a'], [0.6, 0.1, 0.7, '#2f7f50'], [-0.1, -0.5, 0.8, '#4cb06a'], [-0.35, -0.6, 0.35, '#7ad08a']]) P.ell(x + a * r, y - 26 - r * 0.6 + b * r, r * q, r * q * 0.8, c); };
const slBendera = (P, x, y, w = 30, f = 0) => { for (let i = 0; i < w; i++) { const d = Math.round(Math.sin(i / 5 + f) * 1.5 * i / w); P.rect(x + i, y + d, 1, 9, '#e8323c'); P.rect(x + i, y + 9 + d, 1, 9, '#ffffff'); } };
// gedung sekolah dua lantai dari jauh: atap biru tua, dinding putih
function slGedungSekolah(P, x0, x1, y0, yb, o = {}) {
  const w = x1 - x0, at = 26; for (let y = 0; y < at; y++) { const i = Math.round((at - y) * 0.9); for (let x = x0 - 6 + i; x < x1 + 6 - i; x++) P.px(x, y0 + y, y % 4 === 3 ? '#182c5e' : (x + (y >> 2) * 3) % 8 === 0 ? '#1f3870' : y < 2 ? '#4f6fb8' : '#2a4a92'); } P.rect(x0 - 6, y0 + at, w + 12, 2, '#13234c');
  P.rect(x0, y0 + at + 2, w, yb - y0 - at - 2, '#f2f6fc'); P.noise(x0, y0 + at + 2, w, yb - y0 - at - 2, '#f2f6fc', '#e4ebf6', 0.1, 5); P.rect(x0, y0 + at + 2, w, 3, '#c8d4e8');
  const tg = Math.round((yb - y0 - at) / 2); P.rect(x0, y0 + at + tg, w, 3, '#4f7fd0'); for (const Y of [y0 + at + 8, y0 + at + tg + 8]) for (let x = x0 + 7; x < x1 - 14; x += 20) { P.rect(x - 1, Y - 1, 14, tg - 11, '#24407f'); for (let j = 0; j < tg - 13; j++) P.rect(x, Y + j, 12, 1, o.tutup ? hdMix('#5a7898', '#7a98b4', j / tg) : hdMix('#8fd6f4', '#d8f4fc', j / tg)); P.rect(x + 5, Y, 1, tg - 13, '#24407f'); if (o.tutup) { P.rect(x, Y + 2, 12, 1, '#b8c4d0'); P.rect(x, Y + 6, 12, 1, '#b8c4d0'); } else P.line(x + 1, Y + 6, x + 4, Y + 2, '#ffffff'); }
}
const slSemakLebat = (P, y, x0, x1, h, s = 3) => { const r = mapRand(s); for (let x = x0; x < x1; x += 7) slRumput(P, x, y + Math.floor(r() * 4), h * (0.6 + r() * 0.6), 8, r() < 0.5 ? '#4fa85a' : '#3f9450'); };
function slGerbang(P, mode) {                                 // mode: 'buka' | 'libur' (hari 1) | 'gembok' (hari 1, spanduk belum dibuka) | 'lama' (bulan 3+: rumput tinggi, spanduk lusuh)
  const tutup = mode !== 'buka', lama = mode === 'lama';
  slLangit(P, 134); slAwan(P, 40, 20); slAwan(P, 286, 14, 0.8); slGedungSekolah(P, 24, 296, 18, 128, { tutup });
  for (const x of [14, 308]) slPohon(P, x, 118, 20);
  // halaman di balik gerbang
  P.rect(98, 96, 124, 38, '#c9d2de'); P.rect(140, 82, 40, 46, tutup ? '#1c2c54' : '#24407f'); P.rect(143, 85, 34, 43, tutup ? '#33415f' : '#8fb8e0'); if (!tutup) { P.rect(143, 85, 34, 43, '#ffe9b0'); P.rect(159, 85, 2, 43, '#24407f'); } else { P.rect(159, 85, 2, 43, '#1c2c54'); }
  for (let y = 112; y < 134; y++) { const w = 26 + (y - 112) * 2; P.rect(160 - w, y, w * 2, 1, y % 5 === 0 ? '#b0bccc' : '#c9d2de'); }
  if (lama) slSemakLebat(P, 134, 100, 220, 17, 6);
  // tembok pagar + tiang
  for (const [a, w] of [[0, 86], [234, 86]]) { P.rect(a, 88, w, 44, '#ffffff'); P.noise(a, 88, w, 44, '#ffffff', '#e8eef8', 0.12, a + 2); P.rect(a, 84, w, 5, SL_NAVY); P.rect(a, 84, w, 1, '#5a78b8'); P.rect(a, 118, w, 14, '#4f7fd0'); P.rect(a, 118, w, 1, '#8fb0e8'); }
  if (lama) { for (const [x, n] of [[8, 34], [30, 22], [66, 30], [250, 26], [288, 36], [310, 24]]) for (let y = 0; y < n; y++) { const X = x + Math.round(Math.sin(y / 4) * 3); P.rect(X, 86 + y, 2, 1, '#3f9450'); if (y % 5 === 2) { P.ell(X + 3, 86 + y, 2, 1, '#4fa85a'); P.ell(X - 2, 88 + y, 2, 1, '#6cc474'); } } }
  // gerbang besi
  const jeruji = (x0, x1) => { P.rect(x0, 90, x1 - x0, 3, '#1f3468'); P.rect(x0, 126, x1 - x0, 3, '#1f3468'); P.rect(x0, 108, x1 - x0, 2, '#2f4c92'); for (let x = x0; x < x1; x += 6) { P.rect(x, 86, 2, 44, '#24407f'); P.rect(x, 86, 1, 44, '#5a78b8'); P.px(x, 85, '#ffd23f'); P.px(x + 1, 85, '#ffd23f'); } };
  if (tutup) { jeruji(98, 222); P.rect(159, 84, 3, 48, '#1f3468'); for (let i = 0; i < 7; i++) P.ell(148 + i * 4, 104 + Math.round(Math.sin(i / 6 * 3.14) * 4), 2, 1, i % 2 ? '#a8b2c4' : '#7a8296'); P.rect(154, 108, 12, 11, '#eeb036'); P.rect(154, 108, 12, 2, '#ffe9a0'); P.rect(156, 103, 2, 5, '#c9d2e0'); P.rect(162, 103, 2, 5, '#c9d2e0'); P.rect(156, 102, 8, 2, '#c9d2e0'); P.rect(159, 112, 2, 4, SL_K); } else { jeruji(98, 116); jeruji(204, 222); }
  for (const x of [84, 222]) { P.rect(x, 46, 14, 88, '#ffffff'); P.rect(x + 11, 46, 3, 88, '#d4deee'); P.rect(x, 122, 14, 12, '#4f7fd0'); P.rect(x - 1, 60, 16, 2, SL_NAVY); }
  P.rect(76, 20, 168, 30, '#13234c'); P.rect(78, 22, 164, 26, SL_NAVY); P.rect(78, 22, 164, 1, '#5a78b8'); slTeks(P, 'SMA TUNAS', 160, 25, '#ffd23f', 1); slTeks(P, 'BANGUN PAGI', 160, 34, '#ffffff', 2); for (const x of [90, 226]) { P.ell(x, 27, 3, 3, '#ffd23f'); P.rect(x - 3, 28, 7, 3, SL_NAVY); P.rect(x - 4, 28, 9, 1, '#ffffff'); }
  if (tutup && mode !== 'gembok') slSpanduk(P, 92, 54, lama);
  // trotoar + jalan
  P.rect(0, 132, 320, 12, '#d8d2c4'); P.rect(0, 132, 320, 2, '#a8a294'); for (let x = 8; x < 320; x += 20) P.rect(x, 134, 1, 10, '#c0b9a8'); P.rect(0, 143, 320, 3, '#8f897c'); P.rect(0, 146, 320, 34, '#6a7082'); P.noise(0, 146, 320, 34, '#6a7082', '#747b8e', 0.1, 3); for (let x = 10; x < 320; x += 44) P.rect(x, 172, 24, 3, '#ffe9a0');
  if (lama) { slSemakLebat(P, 134, 0, 84, 10, 2); slSemakLebat(P, 134, 236, 320, 10, 4); for (const x of [92, 120, 176, 214]) slRumput(P, x, 134, 9, 7); }
}
function slKelas(P, debu) {
  if (debu) { bpDinding(P, '#d9d5c4', '#8296b4', 98, 128); bpLantai(P, 128, '#c4bcac', '#b2aa9a'); } else { bpDinding(P, '#fbf6e4', '#4f7fd0', 98, 128); bpLantai(P, 128, '#e4dac4', '#d2c6ae'); }
  for (const x of [12, 254]) { bpJendela(P, x, 32, 52, 48); if (debu) { P.rect(x, 32, 52, 48, 'rgba(150,140,110,0.5)'); slJaring(P, x, 32, 1, 26); for (let i = 0; i < 8; i++) P.rect(x + 6 + i * 5, 74 + (i % 3), 3, 2, 'rgba(110,96,70,0.6)'); } }
  bpKayu(P, 82, 18, 156, 74, debu ? '#8f7a5c' : '#a0703c', 3); P.rect(86, 22, 148, 65, debu ? '#4a6078' : '#23406e'); P.noise(86, 22, 148, 65, debu ? '#4a6078' : '#23406e', debu ? '#5a708a' : '#2c4c80', debu ? 0.2 : 0.08, 8);
  if (debu) { slTeks(P, 'SAMPAI JUMPA', 160, 30, '#c8d4de', 2); slTeks(P, 'HARI SENIN', 160, 46, '#c8d4de', 2); P.line(116, 51, 204, 51, '#8a9cb0', 1); slTeks(P, 'TAHUN DEPAN', 160, 64, '#e8d48a', 1); for (let i = 0; i < 7; i++) P.ell(98 + i * 20, 80 + (i % 3), 6, 2, 'rgba(210,214,214,0.45)'); slJaring(P, 86, 22, 1, 13); slJaring(P, 233, 22, -1, 12); }
  else { slTeks(P, 'SELAMAT PAGI', 160, 30, '#ffffff', 2); P.rect(104, 44, 112, 1, '#8fb0e8'); slTeks(P, 'PR DIKUMPULKAN', 160, 52, '#ffd23f', 1); slTeks(P, 'YA, SEMUANYA', 160, 62, '#dfe8fa', 1); slTeks(P, 'IYA, KAMU JUGA', 160, 74, '#ff9a8a', 1); }
  P.rect(92, 88, 136, 3, debu ? '#a8987a' : '#c08a50'); P.rect(180, 86, 7, 2, '#ffffff'); P.rect(194, 85, 12, 3, debu ? '#6a6a78' : '#ff6b57');
  if (debu) { P.line(0, 0, 34, 0, '#dfe6f0'); slJaring(P, 0, 3, 1, 34); slJaring(P, 319, 3, -1, 34); for (let y = 82; y < 180; y++) for (let x = Math.round(20 + (y - 80) * 0.7); x < 66 + (y - 80) * 1.0; x++) P.px(x, y, 'rgba(255,240,180,0.16)'); const r = mapRand(12); for (let i = 0; i < 60; i++) P.px(24 + r() * 130, 60 + r() * 100, '#f8f0cc'); for (let i = 0; i < 26; i++) P.ell(r() * 320, 134 + r() * 44, 2 + r() * 5, 1, '#d6cfc0'); for (const [x, y] of [[76, 160], [206, 170], [272, 150]]) { P.rect(x, y, 9, 6, '#f4f4ec'); P.rect(x + 1, y + 2, 6, 1, '#a8b0bc'); } }
  slJam(P, 73, 20, 7);
}
function slKantin(P, sepi) {
  slLangit(P, 60); P.rect(0, 30, 320, 100, '#fff3d8'); P.noise(0, 30, 320, 100, '#fff3d8', '#f6e6c0', 0.12, 4); P.rect(0, 96, 320, 34, '#ff8a6b'); P.rect(0, 96, 320, 2, '#ffc0a8'); P.rect(0, 122, 320, 8, '#c8604a');
  for (let x = 0; x < 320; x++) { const s = Math.floor(x / 16) % 2, l = 26 + Math.round(Math.sin((x % 16) / 15 * 3.14) * 5); P.rect(x, 0, 1, l, s ? '#ffffff' : SL_NAVY); P.px(x, l - 1, s ? '#c9d2e0' : '#16284f'); P.px(x, l, s ? '#c9d2e0' : '#16284f'); }
  P.rect(14, 38, 84, 22, SL_NAVY); P.rect(14, 38, 84, 2, '#ffd23f'); P.rect(14, 58, 84, 2, '#ffd23f'); slTeks(P, 'KANTIN', 56, 44, '#ffffff', 2);
  P.rect(14, 64, 84, 52, '#8b5a2b'); P.rect(16, 66, 80, 48, '#fffdf2'); slTeks(P, 'MENU', 56, 70, '#c8324a', 1); ['CILOK', 'CILOK PEDAS', 'CILOK KUAH', 'CILOK LAGI'].forEach((t, i) => slTeks(P, t, 56, 79 + i * 9, SL_NAVY));
  bpJendela(P, 250, 46, 52, 40); if (sepi) { slJaring(P, 250, 46, 1, 24); slJaring(P, 319, 32, -1, 30); }
  bpLantai(P, 130, '#d9cfbb', '#c8bca4'); if (sepi) { for (const [x, y] of [[40, 146], [120, 172], [210, 150], [292, 168], [170, 140]]) { P.ell(x, y, 3, 1, '#c98a3a'); P.line(x - 4, y + 1, x + 4, y - 1, '#8f5a1e'); } }
}
function slMalamKan(P, lampu, jendela) {                       // malam: warna digelapkan ke biru, terang bertingkat di sekitar lampu; isi jendela tidak ikut (langit malam digambar sendiri)
  P.g.forEach((r, y) => r.forEach((v, x) => { if (!v || jendela.some(([a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h)) return; const d = Math.min(...lampu.map(([a, b, R]) => Math.hypot(x - a, (y - b) * 1.15) / R)), k = d < 0.45 ? 0.05 : d < 0.75 ? 0.15 : d < 1.05 ? 0.25 : 0.36; r[x] = hdMix(v, '#141c48', k); }));
}
function slKamar(P, dipakai, malam, hari2) {                                   // kamar Raka; malam = Minggu malam di Bab 2 (kalender masih biasa)
  bpDinding(P, '#ffe9b4', '#e8a86a', 104, 130); for (let y = 10; y < 100; y += 16) for (let x = (y % 32 ? 9 : 0) + 6; x < 320; x += 18) { P.rect(x, y, 2, 2, '#ffd98a'); } bpLantai(P, 130, '#c08e66', '#b07e58');
  bpJendela(P, 20, 26, 56, 50); for (const x of [10, 78]) { for (let y = 20; y < 88; y++) for (let i = 0; i < 12; i++) P.px(x + i, y, (i + (y >> 4)) % 4 ? '#ff8a6b' : '#e8705a'); } P.rect(6, 18, 90, 3, '#8b5a2b');
  // poster & kalender mini
  P.rect(100, 24, 46, 30, '#24407f'); P.rect(102, 26, 42, 26, '#ffd23f'); slTeks(P, 'REBAHAN', 123, 32, SL_NAVY); slTeks(P, 'NO. 1', 123, 42, '#c8324a'); P.rect(152, 22, 36, 34, '#c9ced8'); P.rect(153, 22, 34, 33, '#ffffff'); P.rect(153, 22, 34, 8, '#ff6b57');
  if (malam) { P.rect(158, 25, 24, 2, '#ffffff'); for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) P.rect(155 + i * 4 + (i ? 1 : 0), 33 + j * 5, 3, 3, i ? '#a8b4c8' : '#ff8a7a'); P.rect(154, 37, 5, 5, '#e43b44'); P.rect(155, 38, 3, 3, '#ffffff'); }   // kalender biasa: satu kolom Minggu, hari ini dilingkari
  else if (hari2) { P.rect(158, 25, 24, 2, '#ffffff'); for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) P.rect(155 + i * 4 + (i ? 1 : 0), 33 + j * 5, 3, 3, i ? '#a8b4c8' : '#ff8a7a'); P.rect(163, 37, 5, 5, '#e43b44'); P.rect(164, 38, 3, 3, '#ffffff'); }   // Bab 3 (hari ke-2): kalender masih biasa
  else for (let j = 0; j < 3; j++) slTeks(P, 'MINGGU', 170, 33 + j * 7, '#e43b44');
  // lemari + seragam tergantung
  bpKayu(P, 202, 20, 52, 116, '#a0703c', 11); P.rect(227, 22, 2, 110, '#6a4424'); P.rect(222, 78, 2, 6, '#ffd23f'); P.rect(232, 78, 2, 6, '#ffd23f'); P.rect(200, 134, 56, 3, '#5d3a1a');
  const Q = hdPainter(28, 34); if (dipakai) { Q.line(13, 0, 13, 4, '#dfe6f0'); Q.line(12, 0, 15, 1, '#dfe6f0'); Q.line(13, 4, 3, 10, '#e8b070', 2); Q.line(13, 4, 23, 10, '#e8b070', 2); Q.rect(3, 11, 21, 2, '#e8b070'); } else slSeragamGantung(Q); Q.outline(); Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.px(214 + x, 26 + y, v); }));
  // pintu setengah terbuka
  P.rect(270, 26, 46, 110, '#6a4424'); P.rect(273, 29, 40, 107, '#3a2c3a'); for (let x = 0; x < 16; x++) P.rect(297 + x, 29 + Math.round(x * -0.2), 1, 107, x < 2 ? '#e8b070' : '#c98a50'); P.rect(300, 84, 3, 3, '#ffd23f');
  // kasur
  bpKayu(P, 4, 96, 6, 56, '#8b5a2b', 4); bpKayu(P, 118, 118, 5, 34, '#8b5a2b', 5); P.rect(8, 128, 112, 14, '#8b5a2b'); P.rect(8, 118, 112, 14, '#ffffff'); P.rect(8, 128, 112, 4, '#d4deee'); for (let x = 50; x < 120; x++) P.rect(x, 117 + (x > 116 ? 2 : 0), 1, 18, x % 12 < 6 ? '#4f7fd0' : '#6a96dc'); P.rect(50, 116, 69, 2, '#8fb0e8');
  P.ell(26, 113, 15, 6, '#c9d6ee'); P.ell(25, 112, 14, 6, '#ffffff'); P.line(14, 112, 34, 110, '#dfe8f6'); P.rect(12, 142, 4, 8, '#6a4424'); P.rect(112, 142, 4, 8, '#6a4424');
  // meja kecil
  bpKayu(P, 130, 116, 40, 5, '#c08a50', 6); P.rect(133, 121, 4, 30, '#8b5a2b'); P.rect(163, 121, 4, 30, '#8b5a2b'); P.rect(137, 128, 26, 10, '#a87440'); P.rect(148, 132, 4, 2, '#ffd23f');
  if (hari2 === 'subuh') {                                              // langit fajar di jendela (kamar digelapkan lewat `tint`)
    for (let y = 0; y < 50; y++) P.rect(20, 26 + y, 56, 1, y < 26 ? hdMix('#4a5ab0', '#c87aa0', y / 26) : hdMix('#c87aa0', '#ffc27a', (y - 26) / 24)); for (const [x, y] of [[26, 32], [40, 36], [66, 31]]) P.px(x, y, '#ffffff'); for (let i = 0; i < 56; i += 8) P.ell(Math.min(70, 25 + i), 72, 5, 5, i % 16 ? '#2f6a58' : '#275a4c'); P.rect(20, 73, 56, 3, '#214a40'); P.rect(47, 26, 3, 50, '#8b5a2b'); P.rect(20, 50, 56, 2, '#8b5a2b');
  }
  if (malam) {                                                          // lampu belajar menyala, bulan dan bintang di jendela
    P.rect(144, 113, 12, 3, '#24407f'); P.rect(149, 101, 2, 12, '#7a8296'); for (let y = 0; y < 9; y++) P.rect(145 - Math.round(y * 0.5), 93 + y, 10 + Math.round(y * 0.5) * 2, 1, y > 6 ? '#ffe9a0' : '#ff6b57');
    slMalamKan(P, [[150, 104, 138]], [[20, 26, 56, 50], [140, 93, 20, 10]]);
    for (let y = 0; y < 50; y++) P.rect(20, 26 + y, 56, 1, hdMix('#101a4a', '#2c3f8a', y / 50)); P.ell(62, 38, 7, 7, '#fff3c4'); P.ell(65, 36, 6, 6, '#16215a'); for (const [x, y] of [[26, 32], [38, 40], [30, 54], [43, 31], [54, 58], [68, 60], [40, 62]]) P.px(x, y, '#ffffff'); for (let i = 0; i < 56; i += 8) P.ell(Math.min(70, 25 + i), 72, 5, 5, i % 16 ? '#1c4a48' : '#173d40'); P.rect(20, 73, 56, 3, '#14363a'); P.rect(47, 26, 3, 50, '#5a3c2a'); P.rect(20, 50, 56, 2, '#5a3c2a');
  }
}
function slRuangKeluarga(P) {                                  // ruang keluarga + sudut belajar
  bpDinding(P, '#fff0d8', '#5fb0a0', 100, 130); for (let x = 6; x < 320; x += 22) P.rect(x, 3, 2, 97, '#fbe4c0'); bpLantai(P, 130, '#d8b48c', '#c8a278');
  bpJendela(P, 24, 30, 56, 48); for (const x of [12, 84]) for (let y = 24; y < 92; y++) P.rect(x, y, 10, 1, (y >> 3) % 2 ? '#ffd23f' : '#ffc02a'); P.rect(8, 22, 92, 3, '#8b5a2b');
  // foto keluarga, jam, rak
  P.rect(116, 20, 44, 32, '#8b5a2b'); P.rect(119, 23, 38, 26, '#bfe6f0'); [[127, '#ffd23f', '#33263a', 0], [138, '#3f9a7a', '#3a2622', 0], [149, '#ff6b57', '#2f9be0', 3]].forEach(([x, b, h, d]) => { P.ell(x, 40 + d, 4, 4, '#e8ad80'); P.rect(x - 4, 35 + d, 9, 3, h); P.rect(x - 4, 44 + d, 9, 5 - d, b); }); slJam(P, 186, 32, 11);
  bpKayu(P, 214, 24, 92, 4, '#a0703c', 7); bpKayu(P, 214, 52, 92, 4, '#a0703c', 8); const r = mapRand(9), w = ['#ff6b57', '#4f7fd0', '#ffd23f', '#3f9a7a', SL_NAVY, '#ffffff']; for (const y of [24, 52]) for (let x = 218; x < 298;) { const a = 4 + Math.floor(r() * 4), h = 12 + Math.floor(r() * 7), c = w[Math.floor(r() * 6)]; P.rect(x, y - h, a, h, c); P.rect(x, y - h + 3, a, 1, hdDark(c, 0.3)); x += a + (r() < 0.2 ? 6 : 1); }
  // sofa
  P.rect(16, 92, 104, 40, '#c8573f'); P.rect(18, 90, 100, 22, '#ff7a63'); P.rect(18, 90, 100, 2, '#ffb0a0'); P.rect(67, 92, 1, 20, '#c8573f'); P.rect(18, 112, 100, 14, '#ff9a86'); P.rect(18, 112, 100, 2, '#ffc4b6'); for (const x of [10, 116]) { P.rect(x, 100, 12, 34, '#e8654f'); P.rect(x, 100, 12, 3, '#ffb0a0'); } P.rect(14, 134, 5, 5, '#5d3a1a'); P.rect(118, 134, 5, 5, '#5d3a1a'); P.rect(28, 98, 16, 14, '#ffd23f'); P.rect(28, 98, 16, 2, '#ffe98a');
  // karpet
  for (let y = 0; y < 26; y++) { const q = Math.round(y * 0.7); P.rect(118 - q, 146 + y, 122 + q * 2, 1, y < 2 || y > 23 ? '#fff3c4' : y % 8 < 4 ? '#4f7fd0' : '#4474c4'); }
}
function slLapangan(P, liar) {                                 // lapangan upacara: rapi | rumput meninggi
  slLangit(P, 110); slAwan(P, 60, 16); slAwan(P, 250, 22, 0.9); slGedungSekolah(P, 0, 320, 26, 112, { tutup: liar }); P.rect(124, 59, 72, 19, '#13234c'); P.rect(125, 60, 70, 17, SL_NAVY); slTeks(P, 'SMA TUNAS', 160, 63, '#ffd23f'); slTeks(P, 'BANGUN PAGI', 160, 70, '#ffffff');
  P.rect(0, 108, 320, 8, liar ? '#8a9a7a' : '#a8b4c4'); P.rect(0, 114, 320, 66, liar ? '#a8b098' : '#c4ccd8'); P.noise(0, 114, 320, 66, liar ? '#a8b098' : '#c4ccd8', liar ? '#94a084' : '#b4bfce', 0.14, 6);
  for (const x of [-2, -1, 0, 1, 2]) P.line(160 + x * 30, 116, 160 + x * 74, 179, liar ? '#c8d0b8' : '#ffffff', 1); P.rect(0, 134, 320, 1, liar ? '#c8d0b8' : '#ffffff'); P.rect(0, 158, 320, 1, liar ? '#c8d0b8' : '#ffffff');
  // tiang bendera di atas podium
  P.rect(238, 122, 44, 6, '#ffffff'); P.rect(232, 128, 56, 7, '#dfe6f2'); P.rect(238, 122, 44, 1, '#ffffff'); P.rect(232, 134, 56, 2, '#8a98b0'); P.rect(258, 8, 3, 116, '#c9d2e0'); P.rect(258, 8, 1, 116, '#ffffff'); P.ell(259, 6, 2, 2, '#ffd23f'); if (!liar) slBendera(P, 261, 12, 34); else P.line(262, 12, 264, 118, '#a8b0bc');
  if (liar) { slSemakLebat(P, 116, 0, 320, 12, 2); for (const [x, y, h] of [[6, 142, 20], [30, 172, 26], [86, 138, 14], [120, 176, 18], [206, 142, 16], [226, 138, 18], [286, 142, 20], [296, 176, 28], [176, 134, 11], [62, 158, 13]]) { slRumput(P, x, y, h, 11); if (h > 15) { P.line(x + 5, y, x + 6, y - h - 3, '#3f9450'); P.ell(x + 6, y - h - 4, 2, 2, x % 3 ? '#ffd23f' : '#ffffff'); P.px(x + 6, y - h - 4, '#ff9a2e'); } } const r = mapRand(5); for (let i = 0; i < 18; i++) P.rect(r() * 316, 120 + r() * 56, 3, 1, i % 2 ? '#c98a3a' : '#b0702a'); }
}
function slPangkalan(P, sepi) {                                // pangkalan angkot dekat: halte atap kuning, bangku, jalan yang sama dengan depan gerbang
  slLangit(P, 134); slAwan(P, 70, 18); slAwan(P, 236, 26, 0.8);
  for (const [x, w, a, b] of [[4, 62, '#ff6b57', '#fff3d0'], [214, 70, '#2f4c92', '#ffffff']]) { P.rect(x + 5, 92, w - 10, 42, b); P.rect(x + 5, 92, w - 10, 2, hdDark(b, 0.15)); for (let y = 0; y < 26; y++) { const i = Math.round((26 - y) * 0.55); P.rect(x + i, 68 + y, w - i * 2, 1, y % 5 === 4 ? hdDark(a, 0.25) : a); } P.rect(x + 14, 102, 13, 14, SL_NAVY); P.rect(x + 15, 103, 11, 12, '#9fdcf0'); P.rect(x + w - 28, 102, 13, 32, '#8b5a2b'); P.rect(x + w - 27, 103, 11, 31, '#b07a42'); }
  for (const [x, r] of [[76, 14], [200, 17], [300, 18]]) slPohon(P, x, 134, r);
  P.rect(0, 122, 320, 12, '#ffffff'); P.noise(0, 122, 320, 12, '#ffffff', '#e8eef8', 0.12, 5); P.rect(0, 120, 320, 3, SL_NAVY);
  P.rect(0, 132, 320, 12, '#d8d2c4'); P.rect(0, 132, 320, 2, '#a8a294'); for (let x = 8; x < 320; x += 20) P.rect(x, 134, 1, 10, '#c0b9a8'); P.rect(0, 143, 320, 3, '#8f897c'); P.rect(0, 146, 320, 34, '#6a7082'); P.noise(0, 146, 320, 34, '#6a7082', '#747b8e', 0.1, 3); for (let x = 10; x < 320; x += 44) P.rect(x, 172, 24, 3, '#ffe9a0');
  // halte
  for (const x of [22, 124]) { P.rect(x, 62, 6, 80, '#8b5a2b'); P.rect(x, 62, 2, 80, '#b07a42'); } P.rect(28, 84, 96, 46, '#ffe9b4'); P.rect(28, 84, 96, 1, '#d9a01e'); P.rect(28, 129, 96, 1, '#d9a01e');
  for (let y = 0; y < 20; y++) { const i = Math.round((19 - y) * 0.6); for (let x = 8 + i; x < 144 - i; x++) P.px(x, 44 + y, x % 8 === 0 ? '#d9a01e' : y === 0 ? '#fff0a8' : '#ffd23f'); } P.rect(8, 64, 136, 3, '#ff6b57');
  P.rect(30, 66, 92, 15, '#13234c'); P.rect(31, 67, 90, 13, SL_NAVY); slTeks(P, 'PANGKALAN ANGKOT', 76, 71, '#ffd23f'); P.rect(34, 89, 42, 26, '#c9ced8'); P.rect(35, 90, 40, 24, '#ffffff'); slTeks(P, 'TARIF', 55, 93, '#c8324a'); slTeks(P, 'PELAJAR', 55, 100, SL_NAVY); slTeks(P, 'SENYUM', 55, 107, SL_NAVY);
  bpKayu(P, 34, 120, 84, 5, '#c08a50', 8); for (const x of [40, 106]) P.rect(x, 125, 4, 17, '#8b5a2b');
  if (sepi) { slJaring(P, 28, 84, 1, 20); slJaring(P, 123, 84, -1, 18); for (const [x, y] of [[60, 118], [96, 140], [150, 142], [206, 164], [40, 158], [290, 152]]) { P.ell(x, y, 3, 1, '#c98a3a'); P.line(x - 4, y + 1, x + 4, y - 1, '#8f5a1e'); } for (const x of [150, 176, 262, 306]) slRumput(P, x, 134, 9, 7); }
}
const SL_LATAR = {
  pangkalan: P => slPangkalan(P, false), pangkalan_sepi: P => slPangkalan(P, true),
  gerbang_buka: P => slGerbang(P, 'buka'), gerbang_libur: P => slGerbang(P, 'libur'), gerbang_lama: P => slGerbang(P, 'lama'), gerbang_gembok: P => slGerbang(P, 'gembok'),
  kelas: P => slKelas(P, false), kelas_debu: P => slKelas(P, true), kantin: P => slKantin(P, false), kantin_sepi: P => slKantin(P, true),
  kamar: P => slKamar(P, false), kamar_gantungan: P => slKamar(P, true), kamar_malam: P => slKamar(P, false, true), kamar_subuh: P => slKamar(P, false, false, 'subuh'), kamar_siang: P => slKamar(P, false, false, 'siang'), ruang: slRuangKeluarga, lapangan: P => slLapangan(P, false), lapangan_liar: P => slLapangan(P, true),
};

// ---------- PETA KAMPUNG SANTAI JAYA (tempat pusat tiap bab) ----------
const SL_PETA = {
  map: { roads: [[0, 66, 192, 66], [98, 66, 98, 108], [44, 58, 44, 66], [98, 0, 98, 66]], dirt: [] },
  // [kunci, x tengah, y bawah, y untuk urutan kedalaman (prop `depth: 4 + y/200`)]; ganti _tutup_ <-> _buka_ saat sekolah dibuka
  benda: [['sl_sekolah_tutup_top', 44, 61, 26], ['sl_pagar_tutup_top', 44, 61, 61], ['sl_gapura_top', 98, 18], ['sl_lapangan_top', 139, 34], ['sl_kantin_tutup_top', 119, 61], ['sl_warnet_top', 177, 27], ['sl_pangkalan_top', 166, 61], ['sl_rumah_raka_top', 24, 97], ['sl_rumah_naya_top', 66, 97], ['rumah_top_3', 122, 92], ['rumah_top_1', 146, 94], ['rumah_top_3', 172, 90], ['rumah_top_1', 158, 107],
    ['pohon_top', 5, 80], ['pohon_top', 44, 88], ['pohon_top', 88, 86], ['pohon_top', 108, 80], ['pohon_top', 185, 78], ['pohon_top', 184, 106], ['pohon_top', 134, 106], ['pohon_top', 110, 38], ['pohon_top', 170, 42], ['pohon_top', 186, 52]],
  tempat: [['SMA TUNAS BANGUN PAGI', 44, 62], ['KANTIN MANG UJANG', 119, 62], ['LAPANGAN', 139, 35], ['WARNET', 177, 28], ['PANGKALAN ANGKOT', 166, 62], ['RUMAH RAKA', 24, 98], ['RUMAH NAYA', 66, 98]],
};
function slSekolahTop(scene, tutup, depan, istirahat) {                  // kompleks sekolah: gedung, lapangan upacara, pagar, gerbang (180x138); depan = hanya pagar+gerbang, untuk ditaruh di depan orang yang ada di halaman
  const W = 180, P = hdPainter(W, 138), key = `sl_${depan ? 'pagar' : 'sekolah'}_${istirahat ? 'istirahat' : tutup ? 'tutup' : 'buka'}_top_hd`;
  if (!depan) {
  P.shadow(5, 134, 172, 4, 0.3);
  P.rect(5, 56, 170, 72, tutup ? '#b4bca4' : '#ccd4e0'); P.noise(5, 56, 170, 72, tutup ? '#b4bca4' : '#ccd4e0', tutup ? '#9aa88a' : '#bcc6d4', 0.13, 3); for (const y of [80, 104]) P.rect(7, y, 166, 1, '#ffffff'); for (const x of [48, 132]) P.rect(x, 62, 1, 62, '#ffffff');
  P.rect(79, 56, 22, 72, tutup ? '#c0c4ae' : '#dfe5ee');
  // gedung
  P.rect(8, 30, 164, 28, '#f4f7fc'); P.noise(8, 30, 164, 28, '#f4f7fc', '#e4ebf6', 0.1, 4); P.rect(8, 30, 164, 3, '#b8c6dc'); P.rect(8, 54, 164, 4, '#4f7fd0');
  for (let y = 0; y < 31; y++) { const i = Math.round((30 - y) * 0.55); for (let x = 3 + i; x < 177 - i; x++) P.px(x, y, y === 0 ? '#5a78b8' : y % 4 === 3 ? '#182c5e' : (x + (y >> 2) * 3) % 8 === 0 ? '#1f3870' : '#2a4a92'); } P.rect(3, 30, 174, 1, '#13234c');
  for (const x of [14, 32, 50, 116, 134, 152]) hdWindow(P, x, 37, 13, 12, tutup ? { glass: '#6a88a4', frame: SL_NAVY } : { glass: '#8fd6f4', frame: SL_NAVY });
  P.rect(74, 26, 32, 32, '#ffffff'); for (let y = 0; y < 10; y++) P.rect(72 + y * 0.2, 18 + y, 36 - y * 0.4, 1, y % 3 === 2 ? '#c8432f' : '#ff6b57'); P.rect(76, 30, 28, 9, SL_NAVY); slTeks(P, 'SMA', 90, 32, '#ffd23f'); hdDoor(P, 82, 41, 16, 16, tutup ? '#5a4632' : '#c08a50');
  // tiang bendera
  P.rect(134, 88, 14, 4, '#ffffff'); P.rect(134, 91, 14, 2, '#8a98b0'); P.rect(140, 52, 2, 37, '#e8eef6'); P.px(140, 51, '#ffd23f'); if (!tutup) { P.rect(142, 53, 13, 4, '#e8323c'); P.rect(142, 57, 13, 4, '#ffffff'); }
  if (tutup) { const r = mapRand(8); for (let i = 0; i < 26; i++) { const x = 8 + r() * 156, y = 74 + r() * 48; if (x > 128 && x < 150 && y > 80 && y < 98) continue; slRumput(P, Math.round(x), Math.round(y), 5 + r() * 7, 7, r() < 0.5 ? '#4fa85a' : '#3f9450'); } for (let i = 0; i < 12; i++) P.rect(10 + r() * 160, 64 + r() * 56, 3, 1, '#c98a3a'); } else { hdBush(P, 14, 62); hdBush(P, 166, 62); hdBush(P, 66, 61); hdBush(P, 112, 61); }
  }
  // pagar + gerbang
  if (!depan) for (const x of [2, 173]) { P.rect(x, 58, 5, 76, '#ffffff'); P.rect(x, 58, 5, 1, SL_NAVY); P.rect(x + 4, 58, 1, 76, '#c8d4e8'); }
  for (const [a, w] of [[2, 68], [110, 68]]) { P.rect(a, 120, w, 14, '#ffffff'); P.rect(a, 118, w, 3, SL_NAVY); P.rect(a, 129, w, 5, '#4f7fd0'); }
  const jer = (x0, x1) => { P.rect(x0, 118, x1 - x0, 1, '#1f3468'); P.rect(x0, 131, x1 - x0, 1, '#1f3468'); for (let x = x0; x < x1; x += 3) P.rect(x, 116, 1, 17, SL_NAVY); }; if (tutup && !istirahat) { jer(75, 105); P.rect(87, 122, 7, 6, '#eeb036'); P.rect(88, 119, 1, 3, '#dfe6f0'); P.rect(92, 119, 1, 3, '#dfe6f0'); P.rect(90, 124, 1, 2, SL_K); } else { jer(75, 80); jer(101, 106); }
  for (const x of [68, 106]) { P.rect(x, 104, 6, 31, '#ffffff'); P.rect(x + 5, 104, 1, 31, '#c8d4e8'); P.rect(x - 1, 102, 8, 3, SL_NAVY); P.ell(x + 2.5, 100, 2, 2, '#ffd23f'); }
  if (tutup) { for (let x = 0; x < 72; x++) { const d = Math.round(Math.sin(x / 71 * 3.14) * 2); P.rect(54 + x, 103 + d, 1, 12, x % 16 < 8 ? '#ffd23f' : '#ffdd6a'); P.rect(54 + x, 103 + d, 1, 1, '#ff6b57'); P.rect(54 + x, 114 + d, 1, 1, '#ff6b57'); } slTeks(P, 'LIBUR 1 TAHUN', 90, 108, SL_NAVY); }
  P.outline(); P.toTexture(scene, key);
}
function slPetaTekstur(scene) {
  for (const t of [true, false]) { slSekolahTop(scene, t); slSekolahTop(scene, t, true); }
  slSekolahTop(scene, true, false, true); slSekolahTop(scene, true, true, true);   // istirahat: masih libur (spanduk tetap), pagarnya terbuka
  hdGedung(scene, 'sl_rumah_raka_top', 27, 21, '#ff6b57', '#fff3d0', {}, (P, d) => { hdWindow(P, 6, d.rh + 7, 11, 10, { curtain: '#ffd23f' }); hdWindow(P, 50, d.rh + 7, 11, 10, { curtain: '#ffd23f' }); hdDoor(P, 27, d.rh + 6, 12, d.wh - 8, '#e8a020'); P.rect(23, d.rh + 3, 20, 2, '#c8432f'); hdBush(P, 5, d.H - 5); for (let x = 0; x < 8; x++) for (let y = 0; y < 12; y++) P.px(43 + x, d.H - 14 + y, (x + y) % 5 === 0 ? '#fff3c4' : '#f0594a'); });   // sarung dijemur
  hdGedung(scene, 'sl_rumah_naya_top', 27, 21, '#2f4c92', '#ffffff', {}, (P, d) => { hdWindow(P, 6, d.rh + 7, 11, 10, { curtain: '#ff8a6b' }); hdWindow(P, 50, d.rh + 7, 11, 10, { curtain: '#ff8a6b' }); hdDoor(P, 27, d.rh + 6, 12, d.wh - 8, '#4f7fd0'); P.rect(23, d.rh + 3, 20, 2, '#1f3468'); for (let i = 0; i < 4; i++) for (const s of [0, 1]) { const x = (s ? 44 : 5) + i * 5; P.rect(x, d.H - 6, 3, 3, '#c8604a'); P.rect(x + 1, d.H - 9, 1, 3, '#38985a'); P.px(x + 1, d.H - 10, '#ffd23f'); } });   // pot berbaris rapi
  hdGedung(scene, 'sl_warnet_top', 26, 20, '#3f9a7a', '#e2f1ee', { roofStyle: 'seng' }, (P, d) => { P.rect(10, d.rh - 5, 45, 11, '#1f2c54'); P.rect(10, d.rh - 5, 45, 1, '#ffd23f'); P.rect(10, d.rh + 5, 45, 1, '#ffd23f'); slTeks(P, 'WARNET', 32.5, d.rh - 2, '#ffd23f'); hdWindow(P, 5, d.rh + 9, 18, 9, { glass: '#73d8f0' }); hdWindow(P, 43, d.rh + 9, 18, 9, { glass: '#73d8f0' }); hdDoor(P, 27, d.rh + 8, 11, d.wh - 10, '#24407f'); });
  let P; for (const m of [0, 1]) { P = hdPainter(66, 46); P.shadow(4, 42, 60, 3, 0.3); P.rect(5, 18, 56, 24, '#fff3d8'); P.rect(8, 22, 50, 11, '#5a3a2a'); P.rect(6, 33, 54, 3, '#c08a50'); P.rect(6, 36, 54, 6, '#ff8a6b'); for (let i = 0; i < 6; i++) slBola(P, 14 + i * 7, 30, m);                            // kantin: cilok bermata hanya di versi tutup (LIBUR)
  for (let x = 0; x < 66; x++) { const s = Math.floor(x / 6) % 2; for (let y = 0; y < 19 + Math.round(Math.sin((x % 6) / 5 * 3.14) * 2); y++) { const i = Math.max(0, 6 - y); if (x >= i && x < 66 - i) P.px(x, y, s ? (y > 17 ? '#c8432f' : '#ff6b57') : (y > 17 ? '#d9a01e' : '#ffd23f')); } } P.rect(13, 5, 40, 10, SL_NAVY); slTeks(P, 'KANTIN', 33, 8, '#ffffff'); P.outline(); P.toTexture(scene, `sl_kantin_${m ? 'tutup' : 'buka'}_top_hd`); }
  P = hdPainter(54, 30); P.shadow(3, 26, 48, 3, 0.3); P.rect(3, 3, 40, 10, '#ffb02e'); P.rect(2, 12, 50, 12, '#ffb02e'); P.rect(3, 2, 38, 2, '#ffe08a'); P.rect(2, 17, 50, 3, SL_NAVY); for (const x of [5, 15, 25]) P.rect(x, 6, 8, 6, '#9fdcf0'); for (let y = 0; y < 6; y++) P.rect(36, 6 + y, 5 + y, 1, '#9fdcf0'); P.rect(17, 12, 10, 11, '#3a2c3a'); P.rect(19, 15, 6, 5, '#c8432f'); P.rect(49, 14, 3, 3, '#fff3c4'); for (const x of [11, 41]) { P.ell(x, 24, 4, 4, SL_K); P.ell(x, 24, 2, 2, '#c9ced8'); } P.outline(); P.toTexture(scene, 'sl_angkot_top_hd');
  const A = P; P = hdPainter(118, 50); P.shadow(4, 46, 110, 3, 0.3); for (const x of [6, 52]) P.rect(x, 16, 3, 28, '#8b5a2b'); for (let y = 0; y < 17; y++) { const i = Math.round((16 - y) * 0.5); for (let x = 1 + i; x < 60 - i; x++) P.px(x, y, x % 5 === 0 ? '#d9a01e' : y === 0 ? '#fff0a8' : '#ffd23f'); } P.rect(9, 6, 43, 9, '#ffffff'); slTeks(P, 'ANGKOT', 30.5, 8, '#c8324a'); P.rect(9, 32, 42, 4, '#c08a50'); P.rect(12, 36, 3, 7, '#8b5a2b'); P.rect(45, 36, 3, 7, '#8b5a2b'); A.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.px(62 + x, 17 + y, v); })); P.outline(); P.toTexture(scene, 'sl_pangkalan_top_hd');
  P = hdPainter(108, 66); P.shadow(3, 62, 102, 3, 0.22); P.rect(0, 1, 106, 62, '#d9b06a'); P.noise(0, 1, 106, 62, '#d9b06a', '#c99c56', 0.13, 5); P.rect(7, 7, 92, 50, '#5cc06a'); P.noise(7, 7, 92, 50, '#5cc06a', '#4cb05c', 0.16, 6); for (const [x, y, w, h] of [[30, 26, 12, 7], [58, 40, 16, 6], [74, 14, 10, 5]]) P.ell(x, y, w / 2, h / 2, '#d9b06a'); P.rect(7, 7, 92, 1, '#ffffff'); P.rect(7, 56, 92, 1, '#ffffff'); P.rect(7, 7, 1, 50, '#ffffff'); P.rect(98, 7, 1, 50, '#ffffff'); P.rect(52, 7, 1, 50, '#ffffff'); for (let a = 0; a < 60; a++) P.px(52.5 + Math.cos(a / 60 * 6.283) * 9, 32 + Math.sin(a / 60 * 6.283) * 9, '#ffffff');
  for (const x of [1, 100]) { P.rect(x, 22, 5, 20, 'rgba(255,255,255,0.4)'); P.rect(x, 21, 5, 1, '#ffffff'); P.rect(x, 42, 5, 1, '#ffffff'); P.rect(x === 1 ? 1 : 104, 21, 1, 22, '#ffffff'); } P.ell(66, 28, 2, 2, '#ffffff'); P.px(66, 28, SL_K); P.outline(); P.toTexture(scene, 'sl_lapangan_top_hd');
  P = hdPainter(96, 44); P.shadow(3, 40, 14, 3, 0.3); P.shadow(82, 40, 13, 3, 0.3); for (const x of [2, 81]) { P.rect(x, 12, 12, 30, '#fff3d8'); P.rect(x + 9, 12, 3, 30, '#e4cfa0'); P.rect(x, 36, 12, 6, '#ff6b57'); P.rect(x - 1, 9, 14, 3, '#ff6b57'); P.ell(x + 6, 7, 2, 2, '#ffd23f'); } for (let x = 8; x < 88; x++) { const y = 12 - Math.round(Math.sin((x - 8) / 80 * 3.14) * 5); P.rect(x, y - 5, 1, 17, '#ffd23f'); P.rect(x, y - 5, 1, 1, '#ff6b57'); P.rect(x, y + 11, 1, 1, '#ff6b57'); } slTeks(P, 'SANTAI JAYA', 48, 8, SL_NAVY); P.outline(); P.toTexture(scene, 'sl_gapura_top_hd');
}
const SL_PETA_KUNCI = ['sl_sekolah_buka_top', 'sl_sekolah_tutup_top', 'sl_pagar_buka_top', 'sl_pagar_tutup_top', 'sl_sekolah_istirahat_top', 'sl_pagar_istirahat_top', 'sl_rumah_raka_top', 'sl_rumah_naya_top', 'sl_warnet_top', 'sl_kantin_buka_top', 'sl_kantin_tutup_top', 'sl_angkot_top', 'sl_pangkalan_top', 'sl_lapangan_top', 'sl_gapura_top'];

// ---------- Andi: piksel sprite tetap, hanya mimik & lengan pose yang diganti ----------
function slAndi(ex, o = {}) {
  const g = o.duduk ? bpDuduk('andi') : bpBadan('andi', 0, true, { panik: 'pipi', bosan: 'lipat' }[ex]), G = bpAlat(g), S = bpKulit('andi'), dy = o.duduk ? 6 : 0; G.W = 29; G.H = 40;
  G.rect(8, 10 + dy, 20, 16 + dy, S); G.rect(9, 17 + dy, 19, 18 + dy, S); if (ex === 'panik') G.rect(5, 15, 7, 19, S), G.rect(21, 15, 23, 19, hdDark(S, 0.12));
  slMimik(G, 14, 12 + dy, { S, H: '#1a1c2c', rambut: 'andi' }, ex, 0); return bpTepi(g);
}

// ---------- daftar tekstur ----------
function buildSekolahTextures(scene) {
  if (typeof makeTokohHD !== 'function' || typeof bpAlat !== 'function' || scene.textures.exists('sl_raka_senang')) return;
  const ada = k => scene.textures.exists(k);
  const kanvas = g => { const c = document.createElement('canvas'); c.width = g[0].length; c.height = g.length; const x = c.getContext('2d'); g.forEach((r, yy) => r.forEach((v, xx) => { if (v) { x.fillStyle = v; x.fillRect(xx, yy, 1, 1); } })); return c; };
  const add = (k, cv, w = cv.width, h = cv.height) => { if (ada(k)) return; const t = scene.textures.createCanvas(k, w, h), c = t.getContext(); c.imageSmoothingEnabled = false; c.drawImage(cv, 0, 0, w, h); t.refresh(); };
  const kecil = (k, cv) => add(k, cv, Math.max(1, Math.round(cv.width * HD_SCALE)), Math.max(1, Math.round(cv.height * HD_SCALE)));   // versi non-HD; mesin menukarnya dengan `${k}_hd`
  const pasang = (k, g) => { const cv = kanvas(g); add(`${k}_hd`, cv); kecil(k, cv); };
  const jalan = (n, frames) => {                              // 3 frame + animasi _walk; terdaftar di CHARACTERS supaya bisa dipakai sebagai aktor
    if (!CHARACTERS[n]) CHARACTERS[n] = { body: CAT_BODY, legs: CAT_LEGS, colors: {} };
    frames.forEach((g, i) => { const cv = kanvas(g); add(`${n}_hd_${i}`, cv); kecil(`${n}_${i}`, cv); });
    if (!scene.anims.exists(`${n}_walk`)) scene.anims.create({ key: `${n}_walk`, frames: [1, 0, 2, 0].map(i => ({ key: `${n}_${i}` })), frameRate: 8, repeat: -1 });
  };
  const F = [0, 1, 2], P0 = ['diam', 'jalan1', 'jalan2'], DM = {}, dm = k => (DM[k] = DM[k] || SL_DEMO[k]());
  Object.keys(SL_LOOK).forEach(k => {
    const n = `sl_${k}`, murid = /^murid/.test(k), ortu = /^ortu/.test(k), W = 35;
    jalan(n, F.map(f => slRakit(k, P0[f], null, { w: W, h: 41 }))); jalan(`${n}_lari`, F.map(f => slRakit(k, `lari${f}`, null, { w: 47, h: 44, f }))); jalan(`${n}_lari_panik`, F.map(f => slRakit(k, `lari${f}`, 'panik', { w: 47, h: 44, f })));
    if (!ortu) jalan(`${n}_sorak`, F.map(f => slRakit(k, 'sorak', 'senang', { w: 41, h: 54, lift: [4, 9, 6][f] })));
    pasang(`${n}_duduk`, slRakit(k, 'diam', null, { duduk: true, w: W, h: 43 }));
    [...SL_EKSPRESI, 'teriak', 'nangis'].forEach(ex => { pasang(`${n}_${ex}`, slRakit(k, ex, ex, { w: W, h: 41 })); pasang(`${n}_duduk_${ex}`, slRakit(k, ['bosan', 'panik', 'haru', 'senang'].includes(ex) ? ex : 'diam', ex, { duduk: true, w: W, h: 43 })); });
    if (!murid && !ortu) [...SL_EKSPRESI, 'biasa', 'teriak', 'nangis'].forEach(ex => add(`${n}_face_${ex}`, kanvas(slWajah(k, ex))));
  });
  ['raka_srg', 'naya_srg', 'murid_a', 'murid_b', 'murid_c', 'murid_d'].forEach(k => { jalan(`sl_${k}_panjat`, F.map(f => slRakit(k, `panjat${f}`, f ? 'senang' : null, { w: 35, h: 44 }))); [['', 'senang'], ['_panik', 'panik']].forEach(([a, ex]) => pasang(`sl_${k}_panjat_atas${a}`, slRakit(k, 'panjatA', ex, { w: 47, h: 44 }))); });   // semua berseragam
  ['biasa', 'haru'].forEach(ex => add(`sl_jaya_face_${ex}_kosong`, kanvas(slWajah('jaya', ex, true))));               // Bab 11: peluit di bibir
  ['raka_srg', 'naya_srg', 'murid_a', 'murid_b', 'murid_c'].forEach(k => [['', null], ['_panik', 'panik'], ['_senang', 'senang']].forEach(([a, ex]) => pasang(`sl_kepala_${k}${a}`, slRakit(k, ex || 'diam', ex, { w: 35, h: 41 }).slice(0, 27))));   // kepala di jendela kelas
  pasang('sl_sopir_tunggu', slRakit('sopir', 'tunggu', 'bosan', { duduk: true, w: 35, h: 43 }));                    // duduk di pintu angkot, dagu bertopang
  pasang('sl_raka_rebahan', slRebahan('raka', 'senang')); pasang('sl_raka_rebahan_bosan', slRebahan('raka', 'bosan')); pasang('sl_raka_rebahan_panik', slRebahan('raka', 'panik')); pasang('sl_raka_tidur', slRebahan('raka', 'tidur', { tidur: true })); [['senyum', { mimik: 'tidur_senyum' }], ['intip', { mimik: 'intip' }], ['panik', { mimik: 'panik' }], ['geliat', { mimik: 'tidur_senyum', rentang: 1 }]].forEach(([a, o]) => pasang(`sl_raka_tidur_${a}`, slRebahan('raka', 'tidur', { tidur: true, ...o })));   // Bab 3: tidur yang tidak pernah jadi foto
  add('sl_raka_face_tidur', kanvas(slWajah('raka', 'lelah')));
  ['haru', 'bosan'].forEach(ex => pasang(`sl_raka_peluk_${ex}`, slRakit('raka', 'peluk', ex, { tanpaSarung: true, w: 53, h: 41 })));
  [['lirik_ki', 0, 1], ['lirik_ka', 4, 1]].forEach(([ex, hx, hy]) => pasang(`sl_raka_peluk_${ex}`, slRakit('raka', 'peluk', ex, { tanpaSarung: true, w: 53, h: 41, pose: { hx, hy } })));   // melirik kiri/kanan, kepala ikut menoleh
  [['toleh_ki', null, 'diam', { hx: -3, hy: 1, hadap: -2 }], ['toleh_ka', null, 'diam', { hx: 3, hy: 1, hadap: 2 }], ['sayu', 'sayu', 'lelah', { hy: 3 }]].forEach(([a, ex, ps, pose]) => pasang(`sl_jaya_${a}`, slRakit('jaya', ps, ex, { w: 41, h: 41, pose })));   // menunggu murid: menoleh kiri, kanan, lalu bahunya turun
  jalan('sl_raka_srg_lesu', F.map(f => slRakit('raka_srg', P0[f], 'lelah', { w: 35, h: 41 })));                    // Senin pagi: berjalan lemas
  jalan('sl_ortu_c_nangis_jalan', F.map(f => slRakit('ortu_c', P0[f], 'nangis', { w: 35, h: 41 })));                // berjalan sambil menangis
  for (const k of ['naya', 'naya_srg']) [['', null], ['_senang', 'senang'], ['_panik', 'panik'], ['_lelah', 'lelah']].forEach(([a, ex]) => pasang(`sl_${k}_papan${a}`, slRakit(k, 'papan', ex, { w: 41, h: 41 })));
  pasang('sl_dodo_angkat', slRakit('dodo', 'angkat', 'senang', { w: 35, h: 41 })); pasang('sl_dodo_duduk_angkat', slRakit('dodo', 'angkat', 'senang', { duduk: true, w: 35, h: 41 }));
  [['', 'senang'], ['_teriak', 'teriak']].forEach(([a, ex]) => pasang(`sl_lastri_sendok${a}`, slRakit('lastri', 'sendok', ex, { w: 41, h: 44 }))); pasang('sl_lastri_daftar', slRakit('lastri', 'daftar', 'senang', { w: 83, h: 41 }));
  pasang('sl_ujang_topang', slRakit('ujang', 'topang', 'bosan', { w: 35, h: 41 })); [['', null], ['_haru', 'haru']].forEach(([a, ex]) => jalan(`sl_jaya_bel${a}`, ['bel0', 'bel1', 'bel0'].map(p => slRakit('jaya', p, ex, { w: 63, h: 48 }))));   // satu ekspresi di semua bingkai: biasa | haru
  [['lastri', 'buka', 'teriak'], ['ortu_a', 'ambil', 'nangis'], ['ortu_b', 'menyerah', 'lelah'], ['ortu_c', 'ambil', 'teriak']].forEach(([k, t, ex]) => jalan(`sl_${k}_demo`, F.map(f => slRakit(k, 'demo', ex, { w: 101, h: 98, papan: dm(t), dy: [0, 2, 1][f], tinggi: k === 'lastri' ? 14 : 0 }))));
  jalan('sl_jago', F.map(f => slJago('diam', f))); jalan('sl_jago_lari', F.map(f => slJago('lari', f, 'panik'))); jalan('sl_jago_kokok', [0, 1, 0].map(f => slJago('kokok', f))); pasang('sl_jago_tidur', slJago('tidur')); ['kesal', 'panik'].forEach(ex => pasang(`sl_jago_${ex}`, slJago('diam', 0, ex))); ['kesal', 'kokok', 'panik'].forEach(ex => add(`sl_jago_face_${ex}`, kanvas(slJagoWajah(ex))));
  jalan('sl_andi_lari', F.map(f => bpLari('andi', f))); pasang('sl_andi_duduk', bpDuduk('andi')); SL_EKSPRESI.forEach(ex => { pasang(`sl_andi_${ex}`, slAndi(ex)); pasang(`sl_andi_duduk_${ex}`, slAndi(ex, { duduk: true })); add(`sl_andi_face_${ex}`, kanvas(slWajah('andi', ex))); });
  const dariP = (k, P) => { P.toTexture(scene, `${k}_hd`); kecil(k, scene.textures.get(`${k}_hd`).getSourceImage()); };
  const prop = (k, w, h, d) => { const P = hdPainter(w + 2, h + 2), Q = hdPainter(w, h); d(Q); Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.g[y + 1][x + 1] = v; })); P.outline(); dariP(`sl_${k}`, P); };
  Object.entries(SL_PROP).forEach(([k, [w, h, d]]) => prop(k, w, h, d)); for (const k of ['bel', 'jam_weker']) prop(`${k}_bunyi`, SL_PROP[k][0], SL_PROP[k][1], P => SL_PROP[k][2](P, 1));
  if (!ada('sl_kasur_depan')) { const Q = hdPainter(320, 180), P = hdPainter(122, 40); slKamar(Q, false, true); const kaki = x => x < 7 || (x > 8 && x < 13) || (x > 108 && x < 113) || x > 114; for (let y = 0; y < 40; y++) for (let x = 0; x < 122; x++) if (y < 30 || kaki(x)) P.g[y][x] = Q.g[y + 112][x + 3]; P.toTexture(scene, 'sl_kasur_depan'); }   // potongan kasur untuk ditaruh di depan benda yang masuk ke kolong
  if (!ada('sl_gorden')) {                                    // gorden yang bisa ditutup/dibuka (dua lembar) dan bayangan samar di baliknya: hanya gumpalan, tanpa jengger dan ekor
    let P = hdPainter(36, 70); for (let y = 0; y < 70; y++) for (let x = 0; x < 36; x++) { const k = (x + (y >> 4)) % 9; if (y > 66 && x % 9 > 5) continue; P.px(x, y, x === 0 || x === 35 ? '#a8483a' : k < 2 ? '#d8604c' : k < 6 ? '#ff8a6b' : '#f07a5e'); } P.rect(0, 0, 36, 2, '#a8483a'); P.toTexture(scene, 'sl_gorden');
    P = hdPainter(46, 50); const B = 'rgba(38,20,64,0.40)', R = 'rgba(38,20,64,0.20)'; P.ell(23, 34, 20, 17, R); P.ell(23, 17, 13, 13, R); P.ell(23, 36, 18, 15, B); P.ell(23, 18, 11, 11, B); P.toTexture(scene, 'sl_bayang');
  }
  Object.keys(SL_DEMO).forEach(k => { const D = dm(k); prop(`papan_demo_${k}`, D.W, D.H, Q => D.g.forEach((r, y) => r.forEach((v, x) => { if (v) Q.px(x, y, v); }))); }); SL_STIKER_NAMA.forEach(k => dariP(`sl_stiker_${k}`, slStiker(k)));
  prop('tetes_air', 3, 5, P => { P.rect(1, 0, 1, 1, SL_AIR); P.rect(0, 1, 3, 3, SL_AIR); P.rect(1, 4, 1, 1, SL_AIR); P.rect(0, 2, 1, 1, '#e0fbff'); });
  if (typeof buildPetaHDTextures === 'function') buildPetaHDTextures(scene);
  slPetaTekstur(scene); SL_PETA_KUNCI.forEach(k => kecil(k, scene.textures.get(`${k}_hd`).getSourceImage()));
  Object.entries(SL_LATAR).forEach(([k, d]) => { if (ada(`sl_latar_${k}`)) return; const P = hdPainter(320, 180); d(P); P.toTexture(scene, `sl_latar_${k}`); });
  // sambungan lantai/tanah di bawah latar untuk 9:16 (67 sel), petak ubin meneruskan perspektif yang sama
  const EXT = 67, geser = P => ({ ...P, px: (x, y, c) => P.px(x, y - 180, c), rect: (x, y, w, h, c) => { if (y >= 180) P.rect(x, y - 180, w, h, c); } });
  Object.entries({ kelas: [128, '#e4dac4', '#d2c6ae'], kelas_debu: [128, '#c4bcac', '#b2aa9a'], kantin: [130, '#d9cfbb', '#c8bca4'], kantin_sepi: [130, '#d9cfbb', '#c8bca4'], kamar: [130, '#c08e66', '#b07e58'], kamar_gantungan: [130, '#c08e66', '#b07e58'], kamar_subuh: [130, '#c08e66', '#b07e58'], kamar_siang: [130, '#c08e66', '#b07e58'], ruang: [130, '#d8b48c', '#c8a278'] }).forEach(([k, [y0, a, b]]) => { if (ada(`sl_latar_${k}_ext`)) return; const P = hdPainter(320, EXT); bpLantai(geser(P), y0, a, b, 180 + EXT); P.toTexture(scene, `sl_latar_${k}_ext`); });
  if (!ada('sl_latar_kamar_malam_ext')) { const P = hdPainter(320, EXT); bpLantai(geser(P), 130, hdMix('#c08e66', '#141c48', 0.34), hdMix('#b07e58', '#141c48', 0.34), 180 + EXT); P.toTexture(scene, 'sl_latar_kamar_malam_ext'); }
  const polos = (k, a, b, isi) => { if (ada(`sl_latar_${k}_ext`)) return; const P = hdPainter(320, EXT); P.rect(0, 0, 320, EXT, a); P.noise(0, 0, 320, EXT, a, b, 0.12, 3); if (isi) isi(P); P.toTexture(scene, `sl_latar_${k}_ext`); };
  ['gerbang_buka', 'gerbang_libur', 'gerbang_lama', 'gerbang_gembok', 'pangkalan', 'pangkalan_sepi'].forEach(k => polos(k, '#6a7082', '#747b8e')); for (const [k, a, b, c] of [['lapangan', '#c4ccd8', '#b4bfce', '#ffffff'], ['lapangan_liar', '#a8b098', '#94a084', '#c8d0b8']]) polos(k, a, b, P => { for (const x of [-2, -1, 0, 1, 2]) P.line(160 + x * 74, 0, 160 + x * 121, EXT, c); P.rect(0, 12, 320, 1, c); P.rect(0, 46, 320, 1, c); });
}
if (typeof module !== 'undefined') module.exports = { SL_CAST, SL_PAL, SL_PETA, buildSekolahTextures };
