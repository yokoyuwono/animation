// ============================================================
//  SPRITE "PAYLATER VS MENABUNG", VERSI BARU (id paylater-2) — awalan kunci pl_
//  Aktif hanya bila STORY.paylater2 = true. Video `paylater` lama tidak memakai berkas ini.
//  Dua sisi warna: NABUNG teal, BAYAR NANTI koral/merah muda (PL_PAL).
//  Kerangka tokoh (slRakit, slKepala, slMimik, slWajah) dari sprites-sekolah.js; tokoh di sini memasang rambut, baju, dan mimik sendiri
//  lewat bendera `pl` di tampilannya, jadi tokoh cerita lain tidak berubah. Muat SESUDAH sprites-sekolah.js.
//    pl_<tokoh> (diam/jalan) · pl_<tokoh>_samping (3 frame) · pl_<tokoh>_<ekspresi> · pl_<tokoh>_duduk[_<ekspresi>] · pl_<tokoh>_face_<ekspresi>
//    TAHUN 5: pl_reza5, pl_arif5 (pose sama)
//  Latar dekat 320x180: pl_latar_* (+ _ext untuk 9:16).
// ============================================================
const PL_PAL = { nabung: ['#1f8a80', '#e4faf4', '#4fc9b8'], nanti: ['#ff5f73', '#ffe3dc', '#ffb0a0'] };
const PL_EKS = ['senang', 'tergoda', 'panik', 'malu', 'lega', 'nangis'];
const PL_K = HD_INK;

// ---------- alat kepala: koordinat relatif terhadap pusat kepala (jari-jari 8,5) ----------
function plAlat(G, cx, cy, k, L, hd) {
  const X = v => cx + v * k, Y = v => cy + v * k, r = 8.5;
  const A = { G, k, hd, L, X, Y, t: Math.max(1, Math.round(k * 0.7)),
    poly: (pts, c) => slLapis(G, T => T.poly(pts.map(([x, y]) => [X(x), Y(y)]), c)),
    ell: (x, y, rx, ry, c, o) => slLapis(G, T => T.ell(X(x), Y(y), rx * k, ry * k, c), o),
    garis: (a, b, c, d, w, t) => G.line(X(a), Y(b), X(c), Y(d), w, t || A.t),
    kotak: (x0, y0, x1, y1, c, o) => slLapis(G, T => T.rect(Math.round(X(x0)), Math.round(Y(y0)), Math.round(X(x1) + k - 1), Math.round(Y(y1) + k - 1), c), o),
    isi: (f, o = { datar: true }) => slLapis(G, T => { for (let y = Math.floor(cy - 14 * k); y <= cy + 16 * k; y++) for (let x = Math.floor(cx - 14 * k); x <= cx + 14 * k; x++) { const c = f((x - cx) / k, (y - cy) / k); if (c) T.px(x, y, c); } }, o),
    capa: (poni, samping = 1, rx = r + 0.7, ry = r + 0.9, H = L.H) => A.isi((x, y) => (x / rx) ** 2 + ((y + 0.6) / ry) ** 2 <= 1.02 && (y <= poni(x - hd * 0.8) || (x < -6.8 + hd * 0.6 || x > 6.9 + hd * 0.6) && y <= samping) ? (x > 5.2 ? hdDark(H, 0.3) : H) : null) };
  return A;
}
const plCermin = pts => pts.map(([x, y]) => [-x, y]);

// ---------- rambut khas ----------
const PL_RAMBUT = {
  // belah tengah bergelombang: dua tirai rambut jatuh ke pipi, ujungnya melengkung keluar, satu helai diwarnai
  belah: { blk: A => A.poly([[-9, -5], [-9.8, 1], [-8.6, 4], [8.6, 4], [9.8, 1], [9, -5]], hdDark(A.L.H, 0.3)),
    dpn: A => { const { L, hd } = A, H = L.H, d = hd * 0.9, kiri = [[0.6, -7.8], [-0.8, -11.6], [-4.6, -12.8], [-8.6, -10.4], [-11, -6.4], [-10, -4], [-11.8, -1.6], [-9.4, 1.4], [-7.4, 0.6], [-7.6, -1.6], [-5.6, -3], [-6, -4.8], [-3.2, -6], [-1.2, -6.2]].map(([x, y]) => [x + d * (x > -7 ? 1 : 0.3), y]), kanan = plCermin([[0.6, -7.8], [-0.8, -11.6], [-4.6, -12.8], [-8.6, -10.4], [-11, -6.4], [-10, -4], [-11.8, -1.6], [-9.4, 1.4], [-7.4, 0.6], [-7.6, -1.6], [-5.6, -3], [-6, -4.8], [-3.2, -6], [-1.2, -6.2]]).map(([x, y]) => [x + d * (x < 7 ? 1 : 0.2), y]);
      A.poly(kanan, hdDark(H, 0.12)); A.poly(kiri, H);
      const c = L.helai || hdLite(H, 0.3); A.garis(-2 + d, -8, -6.6 + d * 0.6, -5.6, c, Math.round(A.k * 1.3)); A.garis(-6.6 + d * 0.6, -5.6, -9, -1.8, c, Math.round(A.k * 1.3)); A.garis(3 + d, -8.4, 7.2 + d * 0.4, -5.8, hdLite(H, 0.2));  A.garis(-3, -10.2, -5.6, -9.8, hdLite(H, 0.4));
      if (L.kusut) for (const [a, b, e, f] of [[-3, -11, -5.4, -13.4], [2.6, -11, 3.6, -13.2], [9.6, -6, 12, -7]]) A.garis(a, b, e, f, H); } },
  // cepak tipis menempel di kepala: garis dahi rapi, tekstur bintik, telinga besar
  plontos: { dpn: A => { const { L, G, hd } = A, H = L.H; A.capa(x => -4.6 + (Math.abs(x) > 5 ? 1 : 0) - (Math.abs(x) < 1.6 ? -0.5 : 0), -1.4, 8.9, 9.3); for (let i = 0; i < 16; i++) { const a = -2.7 + i * 0.15, q = i % 2 ? 6.6 : 8; G.px(A.X(Math.cos(a) * q + hd * 0.4), A.Y(Math.sin(a) * q - 0.6), hdLite(H, 0.26)); } for (const s of [-1, 1]) if (s < 0 || hd < 2) { A.ell(s * 8.7 - hd * 0.4 * s, 0.9, 1.6, 2.1, L.S); A.ell(s * 8.9 - hd * 0.4 * s, 1, 0.5, 0.9, hdDark(L.S, 0.24), { garis: false, datar: true }); } } },
  // sanggul tinggi beruban + dua rol di dahi
  sanggul: { blk: A => { const t = A.k > 1.5 ? 1.5 : 0; A.ell(0.6, -11.6 + t, 5, 3.8 - t * 0.4, A.L.H); A.garis(-2.4, -12.6 + t, 2.4, -13.8 + t, hdLite(A.L.H, 0.4)); if (!t) A.garis(-3.4, -10.6, 3.6, -10.8, hdDark(A.L.H, 0.3)); slLapis(A.G, T => T.batang(A.X(4), A.Y(-11.4 + t), A.X(9.6), A.Y(-14 + t), Math.max(1, Math.round(A.k * 0.9)), '#3fb0c8')); },
    dpn: A => { A.capa(x => -5.2 + Math.abs(x) * 0.26, 2); for (const [x, c] of [[-3.8, '#ff7a90'], [3.2, '#5ac8b8']]) { A.ell(x + A.hd, -6.4, 3.2, 2.3, c); for (const v of [-1, 1]) A.garis(x + A.hd - 1.8, -6.4 + v, x + A.hd + 1.8, -6.4 + v, v < 0 ? hdLite(c, 0.45) : hdDark(c, 0.25), 1); } } },
  // bob rapi sebahu berponi samping
  bob: { blk: A => A.poly([[-9.4, -4], [-10.8, 4], [-10.4, 9], [-6, 9.6], [6, 9.6], [10.4, 9], [10.8, 4], [9.4, -4]], hdDark(A.L.H, 0.25)),
    dpn: A => { const H = A.L.H, d = A.hd * 0.7; A.isi((x, y) => (x / 9.8) ** 2 + ((y + 0.6) / 10) ** 2 <= 1.02 && y <= -4.6 + (x - d + 8) * (x - d < 3 ? -0.06 : 0) + (x - d < 3 ? 1.6 : -0.4) ? (x > 6 ? hdDark(H, 0.2) : H) : null); A.poly([[-9.2, -5], [-10.6, 2], [-10.6, 8.6], [-8, 9.4], [-6.6, 7], [-7.4, 1], [-6.6, -4]], H); A.poly([[9.2, -5], [10.6, 2], [10.6, 8.6], [8, 9.4], [6.8, 7], [7.4, 1], [6.8, -4]], hdDark(H, 0.12)); A.garis(-6, -7.6, -1, -9, hdLite(H, 0.45)); A.garis(-9.4, 0, -9.4, 5, hdLite(H, 0.28)); A.kotak(5.4 + d, -5, 8, -4.2, '#ffd23f'); } },
  // ikat kepala montir + simpul di samping
  ikat: { blk: A => { A.poly([[-7, -3], [-13.4, -5.6], [-12.4, -2], [-13, 1.4], [-7, -1]], hdDark(A.L.C, 0.18)); },
    dpn: A => { const C = A.L.C; A.capa(x => -3.4 + (Math.floor(x + 20) % 3 ? 0.8 : 0), 2.2); A.isi((x, y) => (x / 9.6) ** 2 + ((y + 0.6) / 10) ** 2 <= 1.02 && y <= -4 ? (x > 5.4 ? hdDark(C, 0.24) : C) : null, {}); for (const [x, y] of [[-5.4, -6.6], [-1.6, -8.6], [2.6, -6.4], [5.6, -7.6], [-2, -5.4]]) A.garis(x + A.hd * 0.5, y, x + 0.8 + A.hd * 0.5, y, '#fff3d8', Math.max(1, Math.round(A.k * 0.9))); A.ell(-8.8, -4.2, 1.7, 1.7, C); } },
};

// ---------- baju khas: t(a, b, v0, v1, warna) = kolom a..b baris v0..v1 di badan ----------
const plNoda = (G, x, y, c) => { G.rect(x, y, x + 1, y, c); G.px(x, y + 1, c); };
const PL_BAJU = {
  // jaket varsity rekaan: badan koral, lengan krem, kaos putih di tengah, tepi rajut bergaris
  jaket: (c, L, u) => { const { tb, tor, h, G, CX, hy0 } = c, B = L.badan, b = u.b; tb(-h, h, 0, b - 1, (q, v) => Math.abs(q) <= 1 + (v < 3 ? 1 : 0) ? '#ffffff' : q >= h - 1 ? hdDark(B, 0.18) : q <= -h + 1 ? hdLite(B, 0.2) : B); tb(-2, 2, 0, 0, hdDark(L.S, 0.2)); tb(-1, 1, 1, 1, hdDark(L.S, 0.2)); for (const s of [-1, 1]) { tor(s * 3, 0, L.rajut); tor(s * 3, 1, L.rajut); for (let v = 2; v < b; v++) tor(s * 2, v, hdDark(B, 0.45)); } for (let v = 3; v < b - 2; v += 2) tor(3, v, '#fff3d8'); tb(-h, -2, b - 2, b - 1, L.rajut); tb(2, h, b - 2, b - 1, L.rajut); tb(-h, -2, b - 2, b - 2, '#fff3d8'); tb(2, h, b - 2, b - 2, '#fff3d8'); tb(-5, -4, 3, 5, '#fff3d8'); tor(-5, 4, B); if (L.tambal) { tb(4, 5, 5, 6, '#7fa8c8'); tor(4, 4, '#fff3d8'); tor(6, 5, '#fff3d8'); } },
  // kaos polos pudar + tas pinggang
  polos: (c, L, u) => { const { tb, tor, h } = c, T = L.T, b = u.b; tb(-2, 2, 0, 0, hdDark(L.S, 0.2)); tb(-1, 1, 1, 1, hdDark(L.S, 0.2)); tor(-3, 0, hdDark(T, 0.3)); tor(3, 0, hdDark(T, 0.3)); tb(-2, -2, 1, 1, hdDark(T, 0.3)); tb(2, 2, 1, 1, hdDark(T, 0.3)); tb(-1, 1, 2, 2, hdDark(T, 0.3)); for (const [q, v] of [[-4, 4], [3, 3], [5, 5], [-2, 5]]) tb(q, q + 1, v, v, hdLite(T, 0.3)); plTas(c, L, u); },
  kemeja: (c, L, u) => { const { tb, tor, h } = c, T = L.T, b = u.b; tb(-h, h, 0, b - 1, (q, v) => (q + 14) % 3 === 0 ? hdDark(T, 0.13) : q >= h - 1 ? hdDark(T, 0.17) : T); tb(-2, 2, 0, 0, hdDark(L.S, 0.2)); tb(-1, 1, 1, 1, hdDark(L.S, 0.2)); for (const s of [-1, 1]) { tor(s * 3, 0, '#ffffff'); tor(s * 2, 1, '#ffffff'); tor(s * 3, 1, hdLite(T, 0.6)); } tb(0, 0, 3, b - 1, hdDark(T, 0.35)); for (const v of [4, 6]) tor(0, v, '#fff3d8'); tb(-5, -3, 3, 5, hdDark(T, 0.12)); tb(-5, -3, 3, 3, hdLite(T, 0.4)); plTas(c, L, u); },
  // blazer petugas bank + blus krem + pita
  blazer: (c, L, u) => { const { tb, tor, h } = c, T = L.T, b = u.b; tb(-h, h, 0, b - 1, (q, v) => Math.abs(q) <= 3.4 - v * 0.5 ? '#fff6e4' : q >= h - 1 ? hdDark(T, 0.2) : T); tb(-1, 1, 0, 0, hdDark(L.S, 0.2)); for (let v = 1; v < 7; v++) for (const s of [-1, 1]) tor(s * Math.round(4 - v * 0.5), v, hdDark(T, 0.4)); tb(-1, 1, 1, 2, '#ffd23f'); tor(-2, 3, '#ffd23f'); tor(2, 3, '#ffd23f'); tor(0, 1, '#c98a1a'); tor(0, 7, '#ffd23f'); tb(3, 5, 4, 5, '#ffffff'); tor(3, 4, '#4fc9b8'); },
  // baju kerja montir: terusan abu kehijauan, saku, ritsleting, noda oli
  montir: (c, L, u) => { const { tb, tor, h, G, CX, hy0 } = c, T = L.T, b = u.b; tb(-2, 2, 0, 0, '#fff3d8'); tb(-1, 1, 1, 1, '#fff3d8'); for (const s of [-1, 1]) { tor(s * 3, 0, hdLite(T, 0.35)); tor(s * 2, 1, hdLite(T, 0.35)); tor(s * 3, 1, hdLite(T, 0.35)); } tb(0, 0, 2, b - 1, '#d8dce4'); tb(-5, -2, 3, 5, hdDark(T, 0.14)); tb(-5, -2, 3, 3, hdLite(T, 0.3)); tb(2, 5, 3, 4, '#fff3d8'); tb(2, 5, 4, 4, '#ff9a3c'); tor(4, 6, '#26303a'); tb(3, 5, 7, 7, '#26303a'); tb(-4, -3, 7, 7, '#26303a'); G.rect(CX - h, hy0, CX + h, hy0, '#5a3a28'); G.rect(CX - 1, hy0, CX + 1, hy0, '#ffd23f'); },
};
function plTas(c, L, u) { const { tb, tor, h } = c, b = u.b, C = '#7a4a2a'; tb(-h, h, b - 3, b - 3, hdDark(C, 0.35)); tb(-3, 4, b - 4, b - 1, C); tb(-3, 4, b - 4, b - 4, hdLite(C, 0.3)); tb(-2, 3, b - 3, b - 3, '#ffd23f'); tb(-3, -3, b - 4, b - 1, hdDark(C, 0.3)); tb(4, 4, b - 4, b - 1, hdDark(C, 0.35)); tb(-3, 4, b, b, hdDark(C, 0.5)); }

// ---------- dada untuk wajah besar 44x56 (dipanggil sebelum kepala digambar) ----------
const PL_DADA = {
  jaket: (G, L) => { slLapis(G, T => { T.poly([[13, 43], [31, 43], [36, 46], [38, 57], [6, 57], [8, 46]], L.badan); }); slLapis(G, T => T.poly([[17, 44], [27, 44], [25, 57], [19, 57]], '#ffffff')); G.poly([[17, 43], [27, 43], [22, 48]], hdDark(L.S, 0.18)); for (const s of [-1, 1]) slLapis(G, T => T.poly([[22 + s * 6, 42], [22 + s * 9, 43], [22 + s * 6, 50], [22 + s * 4, 47]], L.rajut)); for (const y of [51, 54]) G.rect(29, y, 30, y + 1, '#fff3d8'); G.rect(10, 50, 14, 55, '#fff3d8'); G.rect(11, 52, 13, 53, L.badan); if (L.tambal) { G.rect(32, 50, 36, 54, '#7fa8c8'); for (const [x, y] of [[31, 50], [37, 52], [33, 55], [35, 49]]) G.px(x, y, '#fff3d8'); } },
  polos: (G, L) => { G.poly([[16, 43], [28, 43], [22, 49]], hdDark(L.S, 0.18)); G.line(15, 44, 22, 50, hdDark(L.T, 0.3), 2); G.line(29, 44, 22, 50, hdDark(L.T, 0.3), 2); for (const [x, y] of [[8, 52], [33, 50], [36, 54], [13, 54]]) G.rect(x, y, x + 2, y, hdLite(L.T, 0.3)); },
  kemeja: (G, L) => { for (let x = 3; x < 42; x += 5) for (let y = 45; y < 57; y++) if (G.g[Math.min(55, y)] && G.g[Math.min(55, y)][x] === L.T) G.px(x, y, hdDark(L.T, 0.13)); G.poly([[17, 43], [27, 43], [22, 48]], hdDark(L.S, 0.18)); for (const s of [-1, 1]) slLapis(G, T => T.poly([[22 + s * 5, 42], [22 + s * 9, 44], [22 + s * 5, 50], [22 + s, 46]], hdLite(L.T, 0.7))); G.rect(21, 48, 22, 56, hdDark(L.T, 0.3)); G.rect(21, 52, 22, 52, '#fff3d8'); G.rect(8, 51, 14, 56, hdDark(L.T, 0.12)); G.rect(8, 51, 14, 51, hdLite(L.T, 0.45)); },
  blazer: (G, L) => { slLapis(G, T => T.poly([[15, 43], [29, 43], [23, 57], [21, 57]], '#fff6e4')); for (const s of [-1, 1]) slLapis(G, T => T.poly([[22 + s * 6, 42], [22 + s * 11, 45], [22 + s * 8, 52], [22 + s * 2, 57], [22 + s * 3, 50]], hdLite(L.T, 0.12))); slLapis(G, T => { T.poly([[17, 43], [27, 43], [26, 47], [18, 47]], '#ffd23f'); T.poly([[21, 46], [15, 52], [19, 53], [22, 48]], '#ffd23f'); T.poly([[23, 46], [29, 52], [25, 53], [22, 48]], '#ffd23f'); }); G.rect(33, 51, 38, 53, '#ffffff'); G.rect(33, 51, 34, 53, '#4fc9b8'); },
  montir: (G, L) => { G.poly([[16, 43], [28, 43], [22, 50]], '#fff3d8'); for (const s of [-1, 1]) slLapis(G, T => T.poly([[22 + s * 5, 42], [22 + s * 10, 44], [22 + s * 6, 51], [22 + s, 47]], hdLite(L.T, 0.3))); G.rect(21, 49, 22, 56, '#d8dce4'); G.rect(7, 50, 14, 56, hdDark(L.T, 0.14)); G.rect(29, 50, 37, 54, '#fff3d8'); G.rect(29, 53, 37, 54, '#ff9a3c'); G.ell(33, 47, 2, 1, '#26303a'); },
};

// ---------- tokoh ----------
const PL_LOOK = {
  reza:  { umur: 'dewasa', S: '#efb98c', H: '#3c2620', helai: '#d08a4a', rambut: 'belah', atas: 'jaket', T: '#ffeccd', badan: '#ff5f73', rajut: '#7a2f6a', bawah: 'celana', B: '#5f8fc8', alas: 'sepatu', sepatu: '#c8f03a', panjang: true },
  reza5: { umur: 'dewasa', S: '#e4ac82', H: '#3c2620', rambut: 'belah', kusut: true, atas: 'jaket', T: '#dccbb4', badan: '#c9707a', rajut: '#6a4a6a', tambal: true, bawah: 'celana', B: '#6a7f9c', alas: 'sepatu', sepatu: '#a8b070', panjang: true, brewok: true, kantong: true },
  arif:   { umur: 'dewasa', S: '#cb8f60', H: '#231f2c', rambut: 'plontos', atas: 'polos', T: '#7cc4b8', bawah: 'pendek', B: '#a08a62', alas: 'sandal' },
  arif5:  { umur: 'dewasa', S: '#cb8f60', H: '#231f2c', rambut: 'plontos', atas: 'kemeja', T: '#3fa596', bawah: 'celana', B: '#4a4a5e', alas: 'sepatu', sepatu: '#7a4a2a' },
  ibu:    { umur: 'ibu', S: '#efb98c', H: '#f5b83c', rambut: 'kerudung', atas: 'daster', T: '#9a6ac0', bawah: 'rok', B: '#9a6ac0', alas: 'sandal', panjang: true },
  bukos:  { umur: 'bukos', S: '#d9a074', H: '#8d8798', rambut: 'sanggul', atas: 'daster', T: '#e88a3a', bawah: 'rok', B: '#e88a3a', alas: 'sandal', kacamata: true },
  bank:   { umur: 'gadis', S: '#f4c8a0', H: '#4a2a38', rambut: 'bob', atas: 'blazer', T: '#7a4a86', bawah: 'rok', B: '#4a3358', alas: 'sepatu', panjang: true },
  montir: { umur: 'dewasa', S: '#a86c44', H: '#2a2430', rambut: 'ikat', C: '#ff8a3c', atas: 'montir', T: '#6f8a8c', bawah: 'celana', B: '#6f8a8c', alas: 'sepatu', sepatu: '#4a3a34', kumis: '#2a2430', oli: true },
};
const PL_CAST = {
  reza: { nama: 'Reza', umur: '23 th, tim BAYAR NANTI', note: 'Belah tengah bergelombang, jaket koral, sepatu hijau stabilo|Lucu dan murah hati. Semuanya "cuma"' },
  arif: { nama: 'Arif', umur: '23 th, tim NABUNG', note: 'Rambut cepak, kaos pudar, tas pinggang, sandal jepit|Pelit lucu, tapi juga sering iri' },
  ibu: { nama: 'Ibu Reza', umur: 'tempat Reza pulang', note: 'Kerudung instan, daster ungu' },
  bukos: { nama: 'Bu Kos', umur: 'pemilik kos', note: 'Sanggul tinggi, dua rol, buku tagihan' },
  bank: { nama: 'Petugas Bank', umur: 'pengurus KPR', note: 'Rambut bob, blazer, stempel. Ramah' },
  montir: { nama: 'Montir', umur: 'bengkel gang', note: 'Ikat kepala, kumis, kunci pas' },
};
Object.entries(PL_LOOK).forEach(([k, L]) => { L.pl = true; Object.defineProperty(SL_LOOK, `pl_${k}`, { value: L, enumerable: false }); });   // tidak ikut dirender cerita Sekolah Libur
SL_UKUR.bukos = { k: 6, b: 10, h: 7, r: 8.5 };

// ---------- kait ke kerangka: hanya tokoh berbendera pl ----------
const plKepala0 = slKepala, plMimik0 = slMimik, plBaju0 = slBaju, plRakit0 = slRakit;
let plBalik = false;                                           // true selama merakit pose tampak belakang
slKepala = function (G, cx, cy, k, L, hd = 0) {
  if (!L.pl) return plKepala0(G, cx, cy, k, L, hd);
  if (plBalik) return plKepalaBelakang(plAlat(G, cx, cy, k, L, 0));
  if (k > 1.5 && PL_DADA[L.atas]) PL_DADA[L.atas](G, L);
  const R = PL_RAMBUT[L.rambut], A = plAlat(G, cx, cy, k, L, hd); if (R && R.blk) R.blk(A);
  plKepala0(G, cx, cy, k, L, hd); if (L.kantong && k > 1.5) for (const s of [-1, 1]) G.line(cx + s * 12 - (s < 0 ? 0 : 6), cy + 12, cx + s * 12 - (s < 0 ? -6 : 0), cy + 12, hdMix(L.S, '#5a4a9a', 0.35));
  if (L.brewok) { const f = (x, y) => Math.hypot(x, y) < 8.4 && y > 5.2 && y > 9.4 - Math.abs(x) * 0.62; for (let y = 0; y <= 9 * k; y++) for (let x = -9 * k; x <= 9 * k; x++) if (f(x / k, y / k) && (Math.round(x) + Math.round(y)) % 2 === 0) G.px(cx + x, cy + y, hdMix(L.S, '#3c2620', 0.4)); }
  if (R) R.dpn(A);
};
slBaju = function (L, u, tor, tb, c) { if (L.pl && plBalik) return plBajuBelakang(L, u, tor, tb, c); return L.pl && PL_BAJU[L.atas] ? PL_BAJU[L.atas]({ ...c, tor, tb }, L, u) : plBaju0(L, u, tor, tb, c); };
slMimik = function (G, cx, cy, L, ex, hd = 0) {
  if (!L.pl) return plMimik0(G, cx, cy, L, ex, hd);
  if (plBalik) return;
  const kosong = hd > 1 ? G.g.map(r => r.map(v => !v)) : null;
  if (!['tergoda', 'malu', 'lega', 'pasrah', 'iri'].includes(ex)) plMimik0(G, cx, cy, L, ex, hd); else { plMimik(G, cx, cy, L, ex, hd); if (L.kacamata) plKacamata(G, cx + hd, cy); }
  if (kosong) G.g.forEach((r, y) => r.forEach((v, x) => { if (v && kosong[y][x] && x > cx && !['#ffffff', '#e8f6ff', '#e0fbff', SL_AIR, PL_K].includes(v) && y > cy + 1 && y < cy + 7) r[x] = null; }));   // pipi merah tidak boleh keluar dari muka yang menoleh
  if (L.oli) { G.rect(cx + 6 + hd, cy + 4, cx + 7 + hd, cy + 4, '#3a3038'); G.px(cx + 6 + hd, cy + 5, '#3a3038'); }
};
const plKacamata = (G, x, y) => { const F = '#33416f'; for (const s of [-1, 1]) { const a = x + s * 4; for (const q of [-2, 4]) G.rect(a - 1, y + q, a + 1, y + q, F); for (const q of [-3, 3]) G.rect(a + q, y, a + q, y + 2, F); for (const q of [-2, 2]) { G.px(a + q, y - 1, F); G.px(a + q, y + 3, F); } } G.px(x, y + 1, F); };   // bingkai sama dengan slMimik
function plKepalaBelakang(A) {                                 // tengkuk, telinga, dan rambut penuh tanpa wajah
  const { L, G } = A, H = L.H;
  A.ell(0, 0.4, 8.6, 8.8, L.S); for (const q of [-1, 1]) { A.ell(q * 8.7, 0.9, 1.6, 2.1, L.S); A.ell(q * 8.9, 1, 0.5, 0.9, hdDark(L.S, 0.24), { garis: false, datar: true }); }
  if (L.rambut === 'plontos') { A.isi((x, y) => (x / 8.9) ** 2 + ((y + 0.6) / 9.3) ** 2 <= 1.02 && y <= 4.4 - Math.abs(x) * 0.12 ? (x > 5.2 ? hdDark(H, 0.3) : H) : null, {}); for (let i = 0; i < 26; i++) { const a = i * 2.4, q = 1.6 + (i % 5) * 1.35; G.px(A.X(Math.cos(a) * q), A.Y(Math.sin(a) * q - 1.6), hdLite(H, 0.26)); } return; }
  A.poly([[0, -11.4], [-1.4, -12.4], [-5, -12.6], [-9, -10], [-11, -6], [-10.2, -3], [-11.8, 0], [-9.8, 3.6], [-7, 3.4], [-5.4, 6.6], [-2.6, 5.4], [0, 7.4], [2.6, 5.4], [5.4, 6.6], [7, 3.4], [9.8, 3.6], [11.8, 0], [10.2, -3], [11, -6], [9, -10], [5, -12.6], [1.4, -12.4]], H);
  A.garis(0, -10.6, 0.6, -5, hdDark(H, 0.35)); for (const [a, b, c, d] of [[-4, -8, -6.4, -2], [-3, -2, -4, 3], [3.6, -2, 4.4, 3], [4.4, -8, 6.6, -3]]) A.garis(a, b, c, d, hdDark(H, 0.25)); A.garis(-7, -8.4, -4.6, -10.2, hdLite(H, 0.35)); if (L.helai) A.garis(-8.8, -6, -9.4, -1, L.helai);
}
function plBajuBelakang(L, u, tor, tb, c) {
  const { h } = c, b = u.b, B = L.badan || L.T; tb(-h, h, 0, b - 1, (q, v) => L.atas === 'kemeja' && (q + 14) % 3 === 0 ? hdDark(B, 0.13) : q >= h - 1 ? hdDark(B, 0.18) : q <= -h + 1 ? hdLite(B, 0.18) : B);
  if (L.badan) { tb(-3, 3, 0, 0, L.rajut); tb(-h, h, b - 2, b - 1, L.rajut); tb(-h, h, b - 2, b - 2, '#fff3d8'); tb(-2, 2, 3, 6, '#fff3d8'); tb(-1, 1, 4, 5, B); if (L.tambal) { tb(3, 4, 4, 5, '#7fa8c8'); tor(5, 5, '#fff3d8'); } }   // lambang kotak di punggung
  else { tb(-3, 3, 0, 0, L.atas === 'kemeja' ? hdLite(B, 0.6) : hdDark(B, 0.3)); tb(-h, h, b - 3, b - 2, '#4a2c1c'); tb(-1, 1, b - 3, b - 2, '#c9ced8'); }      // tali tas pinggang bergesper
}
function plMimik(G, cx, cy, L, ex, hd) {
  const K = PL_K, W = '#ffffff', S = L.S, S2 = hdDark(S, 0.28), A = L.rambut === 'kerudung' ? hdDark(S, 0.62) : hdDark(L.H, 0.2), M = hdMix(S, '#ff4a5a', 0.55), RD = '#e43b44', m = L.kumis ? 1 : 0;
  const p = (x, y, c) => G.px(cx + x + hd, cy + y, c), r = (a, b, c, d, v) => G.rect(cx + a + hd, cy + b, cx + c + hd, cy + d, v), dua = f => { f(-1); f(1); }, alis = l => l.forEach(([x, y]) => dua(s => p(s * x, y, A)));
  if (ex === 'tergoda') {                                     // mata berbintang, pipi panas, mulut menganga sampai menetes
    dua(s => { const a = s * 4; r(a - 2, -1, a + 2, 3, K); r(a - 1, -2, a + 1, -2, K); r(a, -1, a, 3, '#ffe14a'); r(a - 2, 1, a + 2, 1, '#ffe14a'); r(a - 1, 0, a + 1, 2, '#ffe14a'); p(a, 1, W); r(s < 0 ? -8 : 6, 4, s < 0 ? -6 : 8, 4, M); });
    alis([[3, -4], [4, -4], [5, -4]]); r(-3, 5 + m, 3, 5 + m, K); r(-3, 6 + m, 3, 7, K); r(-2, 6 + m, 2, 6 + m, RD); r(-2, 7, 2, 7, '#ff8fa0'); r(-2, 8, 2, 8, K); r(3, 7, 4, 9, SL_AIR); p(3, 7, '#e0fbff');
  } else if (ex === 'malu') {                                 // melirik ke bawah samping, pipi merah lebar, mulut bergelombang
    dua(s => { const a = s < 0 ? -6 : 2; r(a, 0, a + 4, 0, K); r(a, 1, a + 4, 2, W); r(a + 3, 1, a + 4, 2, K); r(s < 0 ? -8 : 4, 4, s < 0 ? -4 : 8, 5, M); p(s < 0 ? -7 : 5, 4, hdLite(M, 0.4)); p(s < 0 ? -5 : 7, 4, hdLite(M, 0.4)); });
    alis([[2, -4], [3, -4], [4, -3], [5, -3]]); [[-1, 8], [0, 8], [1, 7], [2, 7]].forEach(([x, y]) => p(x, y - 1 + m, K)); r(-10 - hd, -4, -9 - hd, -2, SL_AIR); p(-9 - hd, -5, SL_AIR);
  } else if (ex === 'lega') {                                 // mata terpejam lembut, embusan napas dari mulut kecil
    dua(s => { p(s * 6, 1, K); p(s * 5, 2, K); p(s * 4, 2, K); p(s * 3, 2, K); p(s * 2, 1, K); r(s < 0 ? -7 : 5, 4, s < 0 ? -5 : 7, 4, M); });
    alis([[2, -3], [3, -3], [4, -2], [5, -2]]); r(-2, 5 + m, 2, 5 + m, K); r(-1, 6 + m, 1, 6 + m, RD); r(-1, 7 + m, 1, 7 + m, K); r(9 - hd, 5, 12 - hd, 6, '#e8f6ff'); r(11 - hd, 4, 13 - hd, 7, '#e8f6ff'); p(8 - hd, 7, '#e8f6ff');
  } else if (ex === 'pasrah') {                               // mata kosong, senyum tipis
    dua(s => { const a = s < 0 ? -5 : 3; r(a - 1, -1, a + 3, 3, W); r(a, 1, a + 1, 2, K); r(a - 1, 4, a + 3, 4, hdMix(S, '#5a4a9a', 0.4)); }); alis([[3, -3], [4, -3], [5, -3]]); r(-3, 6 + m, 3, 6 + m, K); p(4, 5 + m, K); p(-4, 7 + m, K);
  } else if (ex === 'iri') {                                  // mata menyipit melirik, bibir manyun
    dua(s => { const a = s < 0 ? -6 : 2; r(a, 0, a + 4, 0, K); r(a, 1, a + 4, 2, W); r(a + 3, 1, a + 4, 2, K); }); [[6, -3], [5, -3], [4, -2], [3, -1], [2, -1]].forEach(([x, y]) => dua(s => p(s * x, y, A))); r(-2, 6 + m, 1, 6 + m, K); r(-1, 7 + m, 2, 7 + m, '#a0405a'); p(2, 6 + m, K); r(-8, 3, -7, 4, M);
  }
}
slRakit = function (key, pose, ex, o) {
  const L = SL_LOOK[key]; plBalik = !!(o && o.balik); let g; try { g = plRakit0(key, pose, ex, o); } finally { plBalik = false; } if (!L.pl || !L.sepatu) return g;
  const peta = {}; for (const [a, b] of [['#2f2e3c', L.sepatu], ['#23222e', hdDark(L.sepatu, 0.2)]]) for (const f of [v => v, v => hdDark(v, 0.17), v => hdLite(v, 0.14)]) peta[f(a)] = f(b);
  const n = g.length; g.forEach((r, y) => { if (y > n - 16) r.forEach((v, x) => { if (peta[v]) r[x] = peta[v]; }); }); return g;   // sepatu berwarna
};

// ---------- pose & benda di tangan ----------
Object.assign(SL_POSE, {
  pl_samping: { L: [[-6, 5], [-5, 9]], R: [[4, 5], [5, 9]], kL: [[-1, 3], [-1, 6], 'd'], kR: [[2, 3], [2, 6], 'd'], rok: [-7, 8], hadap: 3 },
  pl_tergoda: { L: [[-9, 5], [-2, 4]], R: [[9, 5], [2, 4]], atas: true, hy: 1, lean: 1 },
  pl_malu:    { L: [[-8, 6], [-4, 9]], R: [[13, 1], [9, -6]], atas: true, hx: -1, hy: 1 },
  pl_lega:    { L: [[-8, 5], [-8, 9]], R: [[9, 5], [2, 4]], atas: true },
  pl_nangis:  { L: [[-10, 5], [-7, 0]], R: [[10, 5], [7, 0]], hy: 1 },
  pl_hp:      { L: [[-8, 6], [-1, 6]], R: [[9, 6], [4, 6]], benda: 'pl_hp', atas: true, hy: 1 },
  pl_pamer:   { L: [[-8, 6], [-6, 9]], R: [[11, 1], [12, -6]], benda: 'pl_hp_atas', atas: true },
  pl_belanja: { L: [[-10, 5], [-12, 8]], R: [[10, 5], [12, 8]], benda: 'pl_kantong' },
  pl_celengan:{ L: [[-10, 6], [-8, 11]], R: [[11, 6], [10, 11]], hx: -1, benda: 'pl_celengan', atas: true },
  pl_kunci:   { L: [[-8, 6], [-8, 9]], R: [[11, 0], [12, -8]], benda: 'pl_kunci', atas: true },
  pl_minta:   { L: [[-10, 5], [-10, 1]], R: [[10, 5], [14, 4]], telapakR: true, atas: true, hx: 1, lean: 1 },
  pl_dompet:  { L: [[-10, 5], [-4, 6]], R: [[10, 5], [5, 6]], benda: 'pl_dompet', atas: true, hy: 1 },
  pl_buku:    { L: [[-9, 6], [-2, 5]], R: [[11, 2], [12, -3]], benda: 'pl_buku', atas: true },
  pl_amplop:  { L: [[-8, 6], [-4, 7]], R: [[10, 5], [13, 4]], benda: 'pl_amplop', atas: true },
  pl_telepon: { L: [[-8, 6], [-5, 8]], R: [[12, 3], [9, -4]], benda: 'pl_telepon', atas: true, hx: 1 },
  pl_stempel: { L: [[-8, 6], [-4, 9]], R: [[11, 4], [15, 1]], benda: 'pl_stempel', atas: true },
  pl_berkas:  { L: [[-9, 6], [-3, 6]], R: [[9, 6], [5, 6]], benda: 'pl_berkas', atas: true },
  pl_pas:     { L: [[-10, 5], [-7, 9]], R: [[11, 1], [12, -5]], benda: 'pl_pas', atas: true },
  pl_gali0:   { L: [[-3, 6], [4, 6]], R: [[10, 5], [9, 10]], benda: 'pl_sekop0', atas: true, hadap: 3, lean: 3, hy: 1, kL: [[-4, 3], [-5, 6], 'd'], kR: [[5, 3], [5, 6], 'd'] },
  pl_gali1:   { L: [[-3, 7], [2, 9]], R: [[10, 5], [11, 5]], benda: 'pl_sekop1', atas: true, hadap: 3, kL: [[-4, 3], [-5, 6], 'd'], kR: [[5, 3], [5, 6], 'd'] },
  pl_gali2:   { L: [[-3, 4], [4, 4]], R: [[11, 1], [12, -3]], benda: 'pl_sekop2', atas: true, hadap: 3, lean: -1, kL: [[-4, 3], [-5, 6], 'd'], kR: [[5, 3], [5, 6], 'd'] },
  pl_peluk:   { L: [[-9, 6], [-5, 9]], R: [[9, 6], [5, 9]], benda: 'pl_hp_peluk', atas: true, hy: 1 },
  pl_putih:   { L: [[-9, 6], [-6, 9]], R: [[9, 6], [6, 9]], benda: 'pl_amplop_putih', atas: true, hy: 1 },
  pl_dorong0: { L: [[3, 5], [11, 3]], R: [[8, 5], [14, 4]], atas: true, hadap: 3, lean: 4, hx: 1, kL: [[-6, 3], [-9, 5], 'b'], kR: [[4, 2], [4, 6], 'd'] },
  pl_dorong1: { L: [[3, 5], [11, 3]], R: [[8, 5], [14, 4]], atas: true, hadap: 3, lean: 4, hx: 1, kL: [[2, 3], [1, 6], 'd'], kR: [[-1, 3], [-6, 5], 'b'] },
  pl_tarik:   { L: [[2, 6], [10, 7]], R: [[8, 7], [13, 8]], atas: true, hadap: 3, lean: -3, hx: 1, kL: [[-5, 3], [-7, 6], 'd'], kR: [[4, 2], [6, 6], 'd'] },
  pl_ditarik: { L: [[-9, 5], [-10, 0]], R: [[9, 3], [14, -2]], telapakR: true, atas: true, hadap: 3, lean: 2 },
  pl_lap:     { L: [[-8, 6], [-1, 6]], R: [[9, 6], [3, 6]], benda: 'pl_lap', atas: true, hx: -1, hy: 1 },
});
const PL_HP = '#ffd23f', PL_HP_ARIF = '#9aa4b8';                 // HP baru Reza berbingkai kuning, HP lama Arif abu-abu
const plHPkecil = (T, x, y, isi = '#8fe0ff') => { T.rect(x, y, x + 6, y + 10, PL_HP); T.rect(x + 1, y + 1, x + 5, y + 8, isi); T.rect(x + 2, y + 2, x + 4, y + 3, '#ffffff'); T.rect(x + 2, y + 5, x + 4, y + 6, '#ff5f73'); };
// sekop: garis gagang dari (a) ke (b) relatif bahu, daun sekop di ujung b; tanah = ada gundukan di daunnya
const plSekopPegang = (a, b, tanah) => ({ blk: (G, t) => { const [x0, y0] = t.J(a), [x1, y1] = t.J(b), n = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / n, uy = (y1 - y0) / n; slLapis(G, T => T.batang(x0, y0, x1, y1, 2, '#c08a50')); slLapis(G, T => T.batang(x0 - uy * 2, y0 + ux * 2, x0 + uy * 2, y0 - ux * 2, 2, '#8b5a2b'));
  slLapis(G, T => T.poly([[x1 - uy * 4, y1 + ux * 4], [x1 + uy * 4, y1 - ux * 4], [x1 + ux * 7 + uy * 3.4, y1 + uy * 7 - ux * 3.4], [x1 + ux * 10, y1 + uy * 10], [x1 + ux * 7 - uy * 3.4, y1 + uy * 7 + ux * 3.4]], '#b8c2d4')); if (tanah) { slLapis(G, T => T.ell(x1 + ux * 5, y1 + uy * 5 - 4, 6, 4, '#8a5a34')); G.rect(x1 + ux * 5 - 3, y1 + uy * 5 - 6, x1 + ux * 5 - 1, y1 + uy * 5 - 6, '#b07a4a'); } } });
Object.assign(SL_PEGANG, {
  pl_hp_peluk: { dpn: (G, a) => { const x = a.sx - 4, y = a.sy; slLapis(G, T => T.rect(x, y, x + 9, y + 13, '#d8ac34')); G.rect(x + 1, y + 2, x + 8, y + 11, '#7a78b0'); for (const l of [[3, 2, 5, 5], [5, 5, 2, 8], [5, 5, 8, 7], [2, 8, 4, 11], [5, 5, 7, 2]]) G.line(x + l[0], y + l[1], x + l[2], y + l[3], '#ffffff'); for (const x of [-6, 5]) { slLapis(G, T => T.rect(a.sx + x, a.sy + 6, a.sx + x + 2, a.sy + 8, a.S), { tepi: PL_K }); } } },
  pl_amplop_putih: { dpn: (G, a) => {                            // amplop krem kecil, miring, bersegel merah: baju tetap terlihat di atasnya
    const x = a.sx - 5, y = a.sy + 6, m = i => y - Math.floor(i / 4) + 1, C = '#fff0c4';
    slLapis(G, T => { for (let i = 0; i <= 10; i++) T.rect(x + i, m(i), x + i, m(i) + 5, C); }, { tepi: PL_K });
    for (let i = 0; i <= 10; i++) { G.px(x + i, m(i) + 5, '#dcb878'); G.px(x + i, m(i) + Math.round((5 - Math.abs(i - 5)) * 0.6), '#a8783a'); }
    G.rect(x + 4, m(5) + 2, x + 6, m(5) + 3, '#e43b44'); G.px(x + 5, m(5) + 4, '#e43b44');
    for (const [q, i] of [[-3, 0], [11, 10]]) slLapis(G, T => T.rect(x + q, m(i) + 1, x + q + 2, m(i) + 4, a.S), { tepi: PL_K });
  } },
  pl_sekop_bahu: { blk: (G, a) => { const x0 = a.sx + 5, y0 = a.sy + 9, x1 = a.sx - 12, y1 = a.sy - 9; slLapis(G, T => T.batang(x0, y0, x1, y1, 2, '#c08a50')); slLapis(G, T => T.poly([[x1 + 2, y1 - 3], [x1 + 3, y1 + 2], [x1 - 3, y1 + 4], [x1 - 9, y1 - 1], [x1 - 9, y1 - 7], [x1 - 3, y1 - 7]], '#b8c2d4')); } },
  pl_sekop0: plSekopPegang([-5, 3], [13, 13]), pl_sekop1: plSekopPegang([-9, 12], [16, 4], true), pl_sekop2: plSekopPegang([-5, 11], [15, -7], true),
  pl_hp: { blk: (G, a) => slLapis(G, T => { T.poly([[a.sx - 2, a.sy + 1], [a.sx + 5, a.sy + 1], [a.sx + 6, a.sy + 9], [a.sx - 2, a.sy + 9]], '#2b2f4a'); }), dpn: (G, a, o) => { slLapis(G, T => T.rect(a.sx - 2, a.sy + 2, a.sx + 5, a.sy + 9, o.hp || PL_HP)); G.rect(a.sx - 1, a.sy + 2, a.sx + 4, a.sy + 2, '#c8f4ff'); G.rect(a.sx, a.sy + 4, a.sx + 1, a.sy + 5, PL_K); } },
  pl_hp_atas: { blk: (G, a) => { const [x, y] = a.J([12, -6]); slLapis(G, T => plHPkecil(T, Math.round(x) - 3, Math.round(y) - 11), { datar: true }); } },
  pl_kantong: { dpn: (G, a) => { for (const [s, c] of [[-1, '#ff9ab0'], [1, '#ffd23f']]) { const [x, y] = a.J([s * 12, 8]), X = Math.round(x); slLapis(G, T => { T.rect(X - 4, y + 2, X + 4, y + 11, c); T.rect(X - 4, y + 2, X + 4, y + 3, hdLite(c, 0.4)); }); G.rect(X - 2, y, X - 2, y + 2, PL_K); G.rect(X + 2, y, X + 2, y + 2, PL_K); G.rect(X - 1, y + 6, X + 1, y + 7, '#ffffff'); } } },
  pl_celengan: { dpn: (G, a, o) => { const c = plCelengan({ isi: 1, muka: 'biasa', mini: true, ekor: o && o.ekor }), W = c[0].length, x0 = a.sx - Math.floor(W / 2) + 2, y0 = a.sy + 20 - c.length; c.forEach((r, y) => r.forEach((v, x) => { if (v) G.px(x0 + x, y0 + y, v); }));   // ayam utuh di depan dada, jari menahan dari dua sisi
    for (const [x, y] of [[-8, 11], [10, 11]]) { slLapis(G, T => T.rect(a.sx + x - 1, a.sy + y - 1, a.sx + x + 2, a.sy + y + 2, a.S), { tepi: PL_K }); G.rect(a.sx + x, a.sy + y + 1, a.sx + x + 1, a.sy + y + 1, hdDark(a.S, 0.25)); } } },
  pl_kunci: { blk: (G, a) => { const [x, y] = a.J([12, -8]).map(Math.round); slLapis(G, T => { T.ell(x, y - 4, 3, 3, '#ffd23f'); T.rect(x + 3, y - 5, x + 12, y - 3, '#ffd23f'); T.rect(x + 8, y - 2, x + 9, y - 1, '#ffd23f'); T.rect(x + 11, y - 2, x + 12, y, '#ffd23f'); }); G.rect(x - 1, y - 5, x, y - 4, '#9a6a10'); slLapis(G, T => { T.poly([[x + 1, y - 13], [x + 6, y - 18], [x + 11, y - 13]], '#ff7a6b'); T.rect(x + 2, y - 13, x + 10, y - 8, '#fff3d8'); }); G.rect(x + 5, y - 11, x + 7, y - 8, '#1f8a80'); G.line(x + 2, y - 7, x + 1, y - 6, '#8a94a8'); } },
  pl_dompet: { blk: (G, a) => { slLapis(G, T => T.poly([[a.sx - 6, a.sy + 2], [a.sx, a.sy + 4], [a.sx + 6, a.sy + 2], [a.sx + 6, a.sy + 9], [a.sx, a.sy + 11], [a.sx - 6, a.sy + 9]], '#a8683a')); G.rect(a.sx - 4, a.sy + 2, a.sx + 4, a.sy + 3, '#fff3d8'); G.line(a.sx, a.sy + 4, a.sx, a.sy + 10, '#5a3a20'); G.line(a.sx - 5, a.sy + 4, a.sx - 1, a.sy + 5, '#3a2a20'); G.line(a.sx + 1, a.sy + 5, a.sx + 5, a.sy + 4, '#3a2a20'); } },
  pl_buku: { blk: (G, a) => { slLapis(G, T => { T.poly([[a.sx - 8, a.sy + 1], [a.sx + 1, a.sy + 2], [a.sx + 1, a.sy + 13], [a.sx - 8, a.sy + 12]], '#c8324a'); T.rect(a.sx - 7, a.sy + 2, a.sx, a.sy + 4, '#fff8e8'); }); for (let i = 0; i < 3; i++) G.rect(a.sx - 6, a.sy + 6 + i * 2, a.sx - 2 + i % 2, a.sy + 6 + i * 2, '#ffd23f'); const [x, y] = a.J([12, -3]); slLapis(G, T => T.batang(x, y, x - 3, y - 8, 2, '#4f7fd0')); G.px(x - 3, y - 9, PL_K); } },
  pl_amplop: { blk: (G, a) => { const [x, y] = a.J([13, 4]).map(Math.round); slLapis(G, T => T.rect(x - 3, y - 6, x + 9, y + 2, '#fff3d8')); G.line(x - 2, y - 5, x + 3, y - 2, '#c9a878'); G.line(x + 3, y - 2, x + 8, y - 5, '#c9a878'); slLapis(G, T => T.rect(x, y - 9, x + 6, y - 6, '#6fc08a')); } },
  pl_telepon: { blk: (G, a) => { const [x, y] = a.J([9, -4]).map(Math.round); slLapis(G, T => T.poly([[x - 1, y - 6], [x + 3, y - 5], [x + 2, y + 6], [x - 2, y + 5]], '#2b2f4a')); } },
pl_stempel: { blk: (G, a) => { const [x, y] = a.J([15, 1]).map(Math.round); slLapis(G, T => { T.ell(x, y - 2, 2, 2, '#c8604a'); T.rect(x - 1, y, x + 1, y + 6, '#c8604a'); T.rect(x - 5, y + 5, x + 5, y + 8, '#c8604a'); T.rect(x - 5, y + 8, x + 5, y + 9, '#38b764'); }); } },
  pl_berkas: { blk: (G, a) => { slLapis(G, T => { T.rect(a.sx - 7, a.sy, a.sx + 7, a.sy + 11, '#c08a50'); T.rect(a.sx - 6, a.sy + 1, a.sx + 6, a.sy + 10, '#ffffff'); }); G.rect(a.sx - 2, a.sy - 1, a.sx + 2, a.sy, '#c9ced8'); for (let i = 0; i < 3; i++) G.rect(a.sx - 4, a.sy + 3 + i * 2, a.sx + 3 - i, a.sy + 3 + i * 2, '#8a94a8'); } },
  pl_pas: { blk: (G, a) => { const [x, y] = a.J([12, -5]).map(Math.round); slLapis(G, T => { T.batang(x, y + 3, x + 2, y - 8, 3, '#c9d2e0'); T.ell(x + 3, y - 11, 4, 3, '#c9d2e0'); T.ell(x - 1, y + 5, 2, 2, '#c9d2e0'); }); G.g[y - 14] && G.rect(x + 2, y - 15, x + 4, y - 11, null); G.rect(x + 2, y - 11, x + 4, y - 11, '#5a6478'); } },
  pl_lap: { blk: (G, a) => slLapis(G, T => T.poly([[a.sx - 4, a.sy + 5], [a.sx + 6, a.sy + 4], [a.sx + 8, a.sy + 12], [a.sx + 3, a.sy + 14], [a.sx - 3, a.sy + 13]], '#ffb27a')) },
});

// ---------- rebahan main HP: bertumpu siku (plRebahan) dan telentang (plTelentang) ----------
// Tengkorak & rambut diputar; mata, alis, pipi, dan mulut digambar khusus untuk sudutnya (plMukaRebah), bukan hasil putaran.
// mode 'siku' = miring +-14 derajat ke kiri (pipi di telapak); 'tidur' = puncak kepala ke kiri, dagu sedikit menekuk ke dada, muka menoleh ke HP di atas
function plKepalaMiring(G, key, ex, cx, cy, mode) {
  const L = SL_LOOK[key], N = 48, c0 = 24, A = slG(N, N); slKepala(A, c0, c0, 1, L, 2); bpTepi(A.g);
  const tidur = mode === 'tidur', t = 0.24, W = slG(N, N), taruh = (x, y, c) => W.px(c0 + x, c0 + y, c);
  for (let y = -c0; y < c0; y++) for (let x = -c0; x < c0; x++) {   // putaran tiga geser (tanpa lubang)
    const q = tidur ? -1 : 1; let a = x, b = y; a -= Math.round(b * q * t / 2); b += Math.round(a * q * t); a -= Math.round(b * q * t / 2);
    const [u, v] = tidur ? [-b, a] : [a, b], c = (A.g[v + c0] || [])[u + c0]; if (c) taruh(x, y, c);
  }
  const dagu = hdDark(L.S, 0.62), kulit = (x, y) => { const v = (W.g[y] || [])[x]; return v && v !== PL_K; };                    // garis dagu selalu tegas, terpisah dari leher
  for (let k = 0; k < N; k++) { if (tidur) { if (Math.abs(k - c0) > 7) continue; let x = N - 1; while (x > c0 && !kulit(x, k)) x--; W.px(x + 1, k, dagu); } else { if (Math.abs(k - c0 - 2) > 7) continue; let y = N - 1; while (y > c0 && !kulit(k, y)) y--; W.px(k, y + 1, dagu); } }
  plMukaRebah((x, y, c) => (tidur ? taruh(y, -x, c) : taruh(x, y, c)), ex, L, tidur ? { ki: [-3, 1], ka: [4, 2], mu: [0, 5] } : { ki: [-2, 1], ka: [5, -1], mu: [2, 4] });
  W.g.forEach((r, y) => r.forEach((c, x) => { if (c) G.px(cx + x - c0, cy + y - c0, c); }));
}
function plMukaRebah(px, ex, L, { ki, ka, mu }) {              // ki/ka = pusat mata, mu = pusat mulut (koordinat muka tegak)
  const K = PL_K, W = '#ffffff', S = L.S, M = hdMix(S, '#ff4a5a', 0.5), A = hdDark(L.H, 0.2), RD = '#e43b44', PK = '#ff8fa0', p = (o, x, y, c) => px(o[0] + x, o[1] + y, c), r = (o, a, b, c, d, v) => { for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) p(o, x, y, v); }, dua = f => { f(ki, -1); f(ka, 1); };
  const alis = (q, y = -4) => dua((o, s) => { for (let i = -1; i <= 1; i++) p(o, i, y + (i * s * q > 0 ? 1 : 0), A); }), pipi = () => { r(ki, -2, 3, 0, 3, M); r(ka, 0, 4, 1, 4, M); }, tetes = (x, y) => { px(x, y, SL_AIR); for (let i = -1; i <= 1; i++) { px(x + i, y + 1, SL_AIR); px(x + i, y + 2, SL_AIR); } px(x - 1, y + 1, '#e0fbff'); };
  const lirik = () => dua(o => { r(o, -2, -1, 2, -1, K); r(o, -2, 0, 2, 1, W); r(o, 1, 0, 2, 1, K); });
  if (ex === 'senang') { dua(o => { r(o, -1, -1, 1, -1, K); p(o, -2, 0, K); p(o, 2, 0, K); }); alis(-1); pipi(); r(mu, -3, -1, 3, -1, K); r(mu, -2, 0, 2, 0, W); p(mu, -3, 0, K); p(mu, 3, 0, K); r(mu, -1, 1, 1, 1, RD); p(mu, -2, 1, K); p(mu, 2, 1, K); r(mu, -1, 2, 1, 2, K); }
  else if (ex === 'tergoda') { dua(o => { r(o, -2, -1, 2, 1, K); r(o, -1, -2, 1, 2, K); r(o, -2, 0, 2, 0, '#ffe14a'); r(o, 0, -2, 0, 2, '#ffe14a'); r(o, -1, -1, 1, 1, '#ffe14a'); p(o, 0, 0, W); }); alis(-1); r(mu, -2, -1, 2, -1, K); r(mu, -2, 0, 2, 1, RD); r(mu, -1, 1, 1, 1, PK); p(mu, -3, 0, K); p(mu, 3, 0, K); r(mu, -2, 2, 1, 2, K); r(mu, 2, 1, 2, 3, SL_AIR); p(mu, 2, 1, '#e0fbff'); }
  else if (ex === 'panik') { dua(o => { r(o, -1, -2, 1, -2, K); r(o, -2, -1, 2, 1, W); p(o, 0, 0, K); r(o, -1, 2, 1, 2, hdDark(S, 0.3)); }); alis(1, -5); r(mu, -1, 0, 1, 2, K); r(mu, 0, 1, 0, 1, RD); }
  else if (ex === 'malu') { lirik(); alis(1, -3); r(ki, -2, 3, 1, 3, M); p(ki, -1, 3, hdLite(M, 0.45)); r(ka, 0, 3, 1, 4, M); r(mu, -1, 1, 0, 1, K); r(mu, 1, 0, 2, 0, K); }
  else if (ex === 'lega') { dua(o => { p(o, -2, 0, K); p(o, 2, 0, K); r(o, -1, 1, 1, 1, K); }); alis(1, -3); pipi(); r(mu, -1, -1, 1, -1, K); r(mu, -1, 0, 1, 0, RD); r(mu, -1, 1, 1, 1, K); }
  else if (ex === 'tidur') { dua(o => { p(o, -2, 0, K); p(o, 2, 0, K); r(o, -1, 1, 1, 1, K); }); alis(1, -3); r(mu, -1, 0, 1, 0, K); }
  else if (ex === 'nangis') { dua(o => { r(o, -1, -1, 1, -1, K); p(o, -2, 0, K); p(o, 2, 0, K); }); r(ki, -2, 1, -1, 5, SL_AIR); r(ki, -2, 1, -2, 5, '#c8f0ff'); r(ka, 0, 1, 1, 5, SL_AIR); r(ka, 0, 1, 0, 5, '#c8f0ff'); alis(1, -3); r(mu, -1, -1, 2, 2, K); r(mu, 0, 0, 1, 1, RD); }
  else if (ex === 'iri') { lirik(); alis(-1, -3); r(ki, -2, 3, -1, 3, M); r(mu, -1, 0, 2, 0, K); r(mu, 0, 1, 2, 1, '#a0405a'); }
  else { dua(o => { r(o, -2, 0, 2, 0, K); r(o, -1, 2, 1, 2, hdMix(S, '#5a4a9a', 0.4)); }); alis(1, -3); r(mu, -1, 0, 2, 0, K); r(mu, 0, 1, 1, 2, PK); tetes(10, -8); }
}
const plKakiRebah = (G, L) => {
  const SH = L.bawah === 'pendek', S = L.S;
  return (pts, gelap, arah) => {
    const c = gelap ? hdDark(L.B, 0.2) : L.B, sk = gelap ? hdDark(S, 0.16) : S, [a, b, d] = pts, m = 0.55;
    if (SH) { slLapis(G, T => { T.batang(...a, ...b, 5, sk); T.batang(...b, ...d, 4, sk); }); slLapis(G, T => T.batang(...a, a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m, 7, c)); }
    else slLapis(G, T => { T.batang(...a, ...b, 6, c); T.batang(...b, ...d, 5, c); });
    const [x, y] = d.map(Math.round), k = L.alas === 'sepatu' ? (gelap ? '#d4dae6' : '#f4f6fb') : sk;   // di kasur: kaus kaki atau kaki telanjang
    slLapis(G, T => { if (arah === 'atas') { T.rect(x, y - 2, x + 3, y + 2, k); T.rect(x + 2, y - 6, x + 4, y + 2, k); } else { T.rect(x - 1, y - 1, x + 6, y + 2, k); T.rect(x - 1, y - 3, x + 2, y + 2, k); } }); if (L.alas === 'sepatu') G.rect(x, y - 1, x, y + 1, '#ff9ab0');
  };
};
function plBadanRebah(G, L, pts, by, xp) {                      // badan utuh satu bidang; semua hiasan hanya mewarnai di dalam badan, xp = letak pinggang
  const kj = L.badan || L.T, W = G.g[0].length; const pra = G.g.map(r => r.slice()); slLapis(G, T => T.poly(pts, kj)); const di = (x, y, c) => { const v = (G.g[y] || [])[x]; if (v && v !== PL_K && v !== HD_INK && v !== pra[y][x]) G.px(x, y, c); }; di.badan = (x, y) => G.g[y][x] !== pra[y][x];
  const [x0, x1] = [Math.min(...pts.map(q => q[0])), xp], yt = by - 26;
  for (let y = yt; y <= by; y++) { for (let x = Math.round(x0); x < W; x++) { const cel = L.badan ? 0 : 0; if (y > by - 4 && x < xp - 3) di(x, y, hdDark(kj, 0.16 + cel)); } }
  return di;
}
function plRebahan(key, ex, o = {}) {                           // miring bertumpu siku: pipi di telapak kiri, dada naik ke dagu, HP di tangan kanan
  const L = SL_LOOK[key], G = slG(96, 62), S = L.S, by = 56, PJ = L.panjang, hx = 22, hy = by - 31, kaki = plKakiRebah(G, L);
  kaki([[56, by - 3], [68, by - 2], [79, by - 2]], true, 'atas');
  slLapis(G, T => { T.ell(56, by - 6, 7, 6, L.B); });
  // badan: dari pinggang (kanan bawah) naik ke bahu tepat di bawah dagu
  const pts = [[17, by - 18], [20, by - 22], [29, by - 23], [36, by - 20], [45, by - 14], [55, by - 12], [57, by - 6], [55, by], [27, by], [21, by - 5], [17, by - 12]], di = plBadanRebah(G, L, pts, by, 53);
  if (L.badan) { for (let t = 0; t <= 60; t++) { const k = t / 60, x = Math.round(26 + k * 25), y = Math.round(by - 21 + k * 15 + Math.sin(k * 3.14) * 1); for (let q = -2 + Math.round(k); q <= 1; q++) di(x, y + q, '#ffffff'); di(x, y - 3 + Math.round(k), hdDark(L.badan, 0.4)); di(x, y + 2, hdDark(L.badan, 0.4)); } for (let y = by - 14; y <= by; y++) { di(52, y, L.rajut); di(53, y, '#fff3d8'); di(54, y, L.rajut); di(55, y, L.rajut); } if (L.tambal) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) di(43 + x, by - 5 + y, '#7fa8c8'); }
  else { for (let y = by - 15; y <= by; y++) { di(49, y, '#4a2c1c'); di(50, y, '#4a2c1c'); } slLapis(G, T => T.rect(46, by - 8, 51, by - 3, '#7a4a2a'), { tepi: '#4a2c1c' }); G.rect(47, by - 6, 50, by - 6, '#ffd23f'); if (L.atas === 'kemeja') for (let x = 24; x < 48; x += 3) for (let y = by - 22; y <= by; y++) if ((G.g[y] || [])[x] === L.T) G.px(x, y, hdDark(L.T, 0.13)); }
  // leher menyatu dengan dada, lalu kepala miring ke telapak
  slLapis(G, T => T.poly([[19, by - 25], [29, by - 26], [32, by - 20], [27, by - 16], [21, by - 18]], hdDark(S, 0.16)));
  kaki([[56, by - 7], [66, by - 18], [73, by - 3]], false, 'datar');
  // lengan penopang: bahu -> siku menapak -> telapak di bawah pipi
  slLapis(G, T => { T.batang(24, by - 14, 16, by - 3, 6, L.T); T.batang(16, by - 3, 13, by - 16, 5, PJ ? L.T : S); T.batang(13, by - 14, 13, by - 20, 4, S); });
  plKepalaMiring(G, key, ex, hx, hy, 'siku');
  slLapis(G, T => { T.rect(11, by - 24, 17, by - 20, S); T.rect(10, by - 28, 12, by - 22, S); T.rect(13, by - 26, 14, by - 23, S); T.rect(16, by - 23, 20, by - 21, S); }); G.rect(13, by - 23, 15, by - 23, hdDark(S, 0.2));
  // lengan depan memegang HP di depan muka
  slLapis(G, T => { T.batang(33, by - 17, 41, by - 8, 5, hdDark(L.T, 0.05)); T.batang(41, by - 8, 41, by - 16, 4, PJ ? hdDark(L.T, 0.05) : S); });
  plHPrebah(G, key, o, [[38, by - 33], [45, by - 32], [44, by - 18], [37, by - 19]], [39, by - 31, 38, by - 21]);
  slLapis(G, T => T.rect(39, by - 21, 44, by - 17, S)); G.rect(41, by - 19, 44, by - 19, hdDark(S, 0.2));
  return plTepiRebah(G.g, by);
}
function plTepiRebah(g, by) {                                   // garis tepi rapi: tidak ada bagian menembus kasur, tidak ada tonjolan satu piksel
  for (let y = by + 1; y < g.length; y++) g[y].fill(null);
  bpTepi(g); const v = (x, y) => (g[y] || [])[x] || null;
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {   // (a,b) = arah ke badan
    if (!v(x, y) || v(x - a, y - b) || v(x + b, y + a) || v(x - b, y - a)) continue; const m = [x + a, y + b];
    if ([1, -1].every(q => v(m[0] + b * q, m[1] + a * q) && !v(m[0] + b * q - a, m[1] + a * q - b))) { g[m[1]][m[0]] = PL_K; g[y][x] = null; }
  }
  return g.slice(0, by + 2);
}
function plHPrebah(G, key, o, pts, layar) { slLapis(G, T => T.poly(pts, o.hp || (/arif/.test(key) ? PL_HP_ARIF : PL_HP))); G.line(...layar, '#c8f4ff', 1); if (o.retak) { const [a, b] = pts[1]; G.line(a - 2, b + 1, a - 4, b + 4, PL_K); G.line(a - 4, b + 4, a - 2, b + 7, PL_K); } }
function plTelentang(key, ex, o = {}) {                         // telentang: kepala di bantal (kiri), bahu membulat, HP dipegang dua tangan tepat di atas muka
  const L = SL_LOOK[key], G = slG(98, 60), S = L.S, by = 54, PJ = L.panjang, hx = 19, hy = by - 15, kaki = plKakiRebah(G, L), kj = L.badan || L.T;
  if (o.bantal !== false) slLapis(G, T => T.poly([[2, by - 7], [6, by - 10], [26, by - 9], [36, by - 6], [42, by - 2], [41, by], [5, by], [2, by - 3]], o.malam ? '#a4abc8' : '#f7fbff'), { tepi: o.malam ? '#4a5280' : '#8a94b8' });
  if (o.ringkuk) {                                              // di lantai: kepala bertumpu di gulungan selimut, bukan melayang
    slLapis(G, T => T.poly([[4, by - 9], [8, by - 11], [30, by - 10], [36, by - 7], [37, by - 1], [34, by], [5, by], [2, by - 3], [2, by - 7]], '#8a6ac0')); G.rect(9, by - 8, 34, by - 7, '#a88ad8'); G.rect(9, by - 1, 34, by - 1, '#6a4a9a'); for (const x of [13, 21, 29]) G.line(x, by - 9, x + 1, by - 1, '#6a4a9a');
    slLapis(G, T => T.ell(5, by - 5, 4, 5, '#a88ad8')); G.ell(5, by - 5, 2, 3, '#6a4a9a'); G.ell(5, by - 5, 1, 1, '#c8b0f0');
  }
  if (!o.ringkuk) kaki([[62, by - 4], [73, by - 3], [84, by - 3]], true, 'atas');
  slLapis(G, T => T.ell(61, by - 5, 6, 5, L.B));
  const lengan = (d, x) => { const f = c => d ? hdDark(c, 0.2) : c; slLapis(G, T => { if (!d) T.ell(35, by - 9, 4.6, 4.6, f(L.T)); T.batang(35 + x, by - 10, 38 + x, by - 22, 5, f(L.T)); T.batang(38 + x, by - 22, 31 + x, by - 34, 4, f(PJ ? L.T : S)); }); }; if (!o.tidur) lengan(true, 4);
  slLapis(G, T => T.poly(o.ringkuk ? [[20, by - 13], [26, by - 19], [31, by - 17], [36, by - 14], [36, by - 3], [25, by - 4]] : [[22, by - 11], [27, by - 15], [33, by - 13], [33, by - 5], [26, by - 4]], hdDark(S, o.ringkuk ? 0.1 : 0.18)));                 // leher pendek, menekuk dari bantal ke bahu
  const di = plBadanRebah(G, L, [[29, by - 7], [30, by - 11], [33, by - 14], [38, by - 15], [48, by - 14], [60, by - 11], [62, by - 5], [60, by], [41, by], [36, by - 1], [32, by - 3], [30, by - 5]], by, 58);
  for (let y = by - 9; y <= by; y++) for (let x = 27; x < 44; x++) if ([kj, hdDark(kj, 0.16)].includes(G.g[y][x]) || di.badan(x, y)) { if (G.g[y][x] !== PL_K) G.px(x, y, hdDark(kj, 0.5)); break; }                // tepi bahu membulat di atas bantal
  if (L.badan) { for (let x = 30; x < 58; x++) { for (const y of [by - 14, by - 13, by - 12, by - 11]) di(x, y, '#ffffff'); di(x, by - 10, hdDark(L.badan, 0.4)); } for (let y = by - 13; y <= by; y++) { di(56, y, L.rajut); di(57, y, '#fff3d8'); di(58, y, L.rajut); di(59, y, L.rajut); } for (let y = by - 11; y <= by - 3; y++) { di(30, y, L.rajut); di(31, y, L.rajut); } if (L.tambal) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) di(47 + x, by - 7 + y, '#7fa8c8'); }
  else { for (let y = by - 14; y <= by; y++) { di(55, y, '#4a2c1c'); di(56, y, '#4a2c1c'); } slLapis(G, T => T.rect(51, by - 15, 57, by - 10, '#7a4a2a'), { tepi: '#4a2c1c' }); G.rect(52, by - 13, 56, by - 13, '#ffd23f'); if (L.atas === 'kemeja') for (let x = 33; x < 55; x += 3) for (let y = by - 14; y <= by; y++) if ((G.g[y] || [])[x] === L.T) G.px(x, y, hdDark(L.T, 0.13)); }
  plKepalaMiring(G, key, ex, hx, hy, 'tidur');
  if (o.tidur) {                                                // tanpa HP: tangan di perut; ringkuk = lutut ditarik ke perut, kedua lengan memeluk badan
    if (o.ringkuk) { kaki([[61, by - 5], [46, by - 15], [66, by - 4]], true, 'datar'); kaki([[61, by - 5], [43, by - 9], [64, by - 2]], false, 'datar'); }
    else kaki([[62, by - 5], [73, by - 4], [83, by - 3]], false, 'atas');
    const T1 = f => hdDark(L.T, f), A = o.ringkuk ? [35, by - 8, 40, by - 3, 33, by - 5] : [35, by - 9, 43, by - 5, 50, by - 13];
    slLapis(G, T => { T.ell(35, by - 9, 4.6, 4.6, T1(0)); T.batang(A[0], A[1], A[2], A[3], 5, T1(0)); T.batang(A[2], A[3], A[4], A[5], 4, PJ ? T1(0) : S); }); slLapis(G, T => T.rect(A[4] - 2, A[5] - 2, A[4] + 2, A[5] + 1, S));
    return plTepiRebah(G.g, by);
  }
  kaki([[62, by - 6], [71, by - 18], [79, by - 3]], false, 'datar');
  lengan(false, 0);
  plHPrebah(G, key, o, [[13, by - 40], [30, by - 38], [29, by - 33], [12, by - 35]], [13, by - 35, 28, by - 33]);
  slLapis(G, T => T.rect(27, by - 37, 32, by - 32, S)); G.rect(28, by - 35, 31, by - 35, hdDark(S, 0.2));
  return plTepiRebah(G.g, by);
}

// ---------- wajah besar ----------
function plWajah(key, ex) {
  if (!['tergoda', 'malu', 'lega', 'iri', 'nangis_lucu', 'pasrah'].includes(ex)) return slWajah(key, ex);
  const L = SL_LOOK[key], G = slG(44, 56), cx = 22, cy = 25, k = 1.8, S = L.S, K = PL_K, W = '#ffffff';
  slLapis(G, T => T.poly([[11, 43], [33, 43], [41, 50], [43, 57], [1, 57], [3, 50]], L.T)); if (L.rambut !== 'kerudung') slLapis(G, T => T.rect(17, 38, 26, 45, hdDark(S, 0.18)), { garis: false });
  slKepala(G, cx, cy, k, L, 0);
  const p = (x, y, c) => G.px(cx + x, cy + y, c), r = (a, b, c, d, v) => G.rect(cx + a, cy + b, cx + c, cy + d, v), l = (a, b, c, d, v, t = 1) => G.line(cx + a, cy + b, cx + c, cy + d, v, t), e = (x, y, a, b, c) => G.ell(cx + x, cy + y, a, b, c), dua = f => { f(-1); f(1); };
  const A = L.rambut === 'kerudung' ? hdDark(S, 0.6) : hdDark(L.H, 0.15), M = hdMix(S, '#ff4a5a', 0.55), LD = '#ff8fa0', kc = L.kacamata, X = kc ? 7 : 8, alis = (a, b, c, d) => !kc && dua(s => l(s * a - (s < 0 ? 0 : 1), b, s * c - (s < 0 ? 0 : 1), d, A, 2));
  if (ex === 'tergoda') {
    dua(s => { const a = s * X; e(a, 1, 5, 6, K); for (let i = -4; i <= 4; i++) { const w = i === 0 ? 4 : Math.abs(i) === 1 ? 2 : Math.abs(i) < 4 ? 1 : 0; r(a - w, 1 + i, a + w, 1 + i, '#ffe14a'); } r(a - 1, 0, a, 1, W); r(a + 2, -3, a + 3, -2, W); r(s * 13 - 2, 8, s * 13 + 1, 10, M); }); alis(4, -9, 11, -8);
    for (let y = 0; y <= 8; y++) { const h = Math.round(6.4 * Math.sqrt(Math.max(0, 1 - ((y - 3) / 6) ** 2))); r(-h, 9 + y, h, 9 + y, K); if (y > 0 && y < 8) r(-h + 1, 9 + y, h - 1, 9 + y, y < 3 ? W : y > 5 ? LD : '#7d2038'); }
    r(5, 13, 7, 18, SL_AIR); r(5, 13, 5, 17, '#e0fbff'); e(6, 20, 2, 2, SL_AIR); r(-1, 5, 0, 5, hdDark(S, 0.3));
  } else if (ex === 'malu') {
    dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a + 1, 1, a + 3, 4, K); p(a + 1, 1, W); r(a - 5, -4, a + 5, -2, hdDark(S, 0.1)); r(a - 5, -2, a + 5, -1, K); e(s * 11, 9, 4, 2, M); for (const q of [-2, 0, 2]) l(s * 11 + q, 10, s * 11 + q + 1, 8, hdLite(M, 0.45)); }); alis(3, -8, 11, -6);
    for (let i = 0; i < 7; i++) r(-2 + i, 13 - (i >> 1), -2 + i, 14 - (i >> 1), K); r(-1, 6, 0, 6, hdDark(S, 0.3)); r(-19, -9, -17, -4, SL_AIR); r(-18, -11, -18, -9, SL_AIR); p(-19, -6, '#e0fbff');
  } else if (ex === 'lega') {
    dua(s => { for (let i = -4; i <= 4; i++) { const y = Math.round(-1 + Math.cos(i / 4 * 1.4) * 3.6); r(s * X + i, y, s * X + i, y + 1, K); } r(s * 12 - 2, 7, s * 12 + 1, 9, M); }); alis(3, -7, 10, -5);
    for (let y = 0; y <= 5; y++) { const h = [4, 5, 5, 4, 3, 2][y]; r(-h, 10 + y, h - 1, 10 + y, K); if (y && y < 5) r(-h + 1, 10 + y, h - 2, 10 + y, y > 2 ? LD : '#7d2038'); } r(-1, 5, 0, 5, hdDark(S, 0.3));
    for (const [x, y, a] of [[12, 15, 3], [16, 13, 4], [19, 16, 3]]) e(x, y, a, a - 1, '#dff2ff'); e(15, 12, 2, 1, W); r(16, -13, 18, -9, SL_AIR); r(17, -15, 17, -13, SL_AIR);
  } else if (ex === 'iri') {
    dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a + 1, 0, a + 3, 3, K); p(a + 1, 0, W); r(a - 5, -4, a + 5, -1, hdDark(S, 0.1)); r(a - 5, -1, a + 5, 0, K); }); dua(s => l(s * 3 - (s > 0 ? 1 : 0), -3, s * 12 - (s > 0 ? 1 : 0), -8, A, 2)); r(-5, 12, 2, 13, K); r(-4, 14, 3, 15, '#a0405a'); r(3, 12, 4, 14, K); r(-13, 7, -10, 8, M); r(-1, 5, 0, 5, hdDark(S, 0.3));
  } else if (ex === 'pasrah') {
    dua(s => { const a = s * X; e(a, 1, 5, 5, K); e(a, 1, 4, 4, W); r(a - 1, 1, a, 2, K); r(a - 4, 7, a + 3, 7, hdMix(S, '#5a4a9a', 0.5)); }); alis(4, -7, 11, -7); r(-6, 12, 5, 13, K); r(6, 11, 7, 12, K); r(-1, 5, 0, 5, hdDark(S, 0.3));
  } else {                                                    // menangis lucu: air mata muncrat melengkung ke dua sisi, mulut bergelombang lebar, ingus
    dua(s => { const a = s * X; for (let i = -4; i <= 4; i++) { const y = Math.round(3 - Math.cos(i / 4 * 1.45) * 4); r(a + i, y, a + i, y + 1, K); } for (let i = 0; i < 26; i++) { const t = i / 25, x = a + s * (3 + t * 11), y = 2 - Math.sin(t * 2.5) * 7 + t * t * 22; r(x - 1, y, x + 1, y + 2, SL_AIR); p(x, y, '#d8f6ff'); } r(a - 2, 4, a + 2, 7, SL_AIR); r(a - 1, 4, a, 7, '#d8f6ff'); }); alis(3, -9, 10, -5);
    for (let y = 0; y <= 9; y++) { const h = [5, 8, 9, 9, 9, 9, 8, 8, 7, 5][y]; r(-h, 8 + y, h - 1, 8 + y, K); if (y > 0 && y < 9) r(-h + 1, 8 + y, h - 2, 8 + y, y < 3 ? W : y > 6 ? LD : '#7d2038'); } r(-1, 5, 0, 5, hdDark(S, 0.3)); r(1, 6, 2, 8, '#b8f0c0');
  }
  if (kc) { dua(s => { for (let a = 0; a < 60; a++) { const t = a / 60 * 6.283, u = Math.round(s * X + Math.cos(t) * 6), v = Math.round(1 + Math.sin(t) * 6); r(u, v, u, v, '#33416f'); } }); r(-1, 0, 1, 1, '#33416f'); }
  if (L.oli) { G.rect(cx + 11, cy + 8, cx + 14, cy + 9, '#3a3038'); G.rect(cx + 12, cy + 10, cx + 13, cy + 10, '#3a3038'); }
  return bpTepi(G.g);
}

// ============================================================
//  TOMBOL BAYAR NANTI: tombol arkade bulat bermuka, bertangan sarung krem. Empat ukuran, makin besar makin merah tua.
//  pl_tombol_<imut|sedang|lemari|raksasa>_<ramah|merayu|menagih|kempis|pencet>
// ============================================================
const PL_TOMBOL = { imut: { W: 40, H: 36, rx: 13, c: '#ff8494' }, sedang: { W: 74, H: 64, rx: 24, c: '#ff6b7f' }, lemari: { W: 140, H: 142, rx: 48, c: '#f5506a', badan: 40 }, raksasa: { W: 316, H: 176, rx: 134, ry: 100, c: '#e23a5c' }, tegak: { W: 316, H: 200, rx: 134, ry: 100, c: '#e23a5c', tegak: true } };   // tegak = raksasa untuk 9:16: tulisan dua baris di tengah, selalu utuh
const PL_MOOD = ['ramah', 'merayu', 'menagih', 'kempis', 'pencet'], PL_MOOD2 = ['tidur', 'menoleh', 'menunduk'];   // PL_MOOD2: tidur pulas | pura-pura melihat ke arah lain | menunduk sambil menyembunyikan struk
const plHati = (P, x, y, r, c) => { P.ell(x - r * 0.55, y, Math.round(r * 0.6), Math.round(r * 0.6), c); P.ell(x + r * 0.55, y, Math.round(r * 0.6), Math.round(r * 0.6), c); for (let i = 0; i <= r * 1.3; i++) { const h = Math.round(r * 1.12 * (1 - i / (r * 1.35))); P.rect(Math.round(x - h), Math.round(y + i), h * 2 + 1, 1, c); } P.rect(Math.round(x - r * 0.7), Math.round(y - r * 0.3), Math.max(1, Math.round(r * 0.35)), Math.max(1, Math.round(r * 0.35)), '#ffffff'); };
function plTombol(uk, mood) {
  const O = PL_TOMBOL[uk], P = hdPainter(O.W, O.H), K = PL_K, cx = Math.floor(O.W / 2), s = O.rx / 24, S = v => Math.max(1, Math.round(v * s)), rk = uk === 'raksasa' || uk === 'tegak', im = uk === 'imut', f = rk ? 4.3 : s, u2 = rk ? 2.6 : s, U = v => Math.max(1, Math.round(v * u2));       // f = skala muka
  const F = v => Math.max(1, Math.round(v * f)), kem = mood === 'kempis', pen = mood === 'pencet', C = kem ? hdMix(O.c, '#b8a0a8', 0.45) : mood === 'menagih' ? hdMix(O.c, '#c01838', 0.42) : O.c;
  const dasarH = O.tegak ? 58 : rk ? 34 : S(13), badan = O.badan || 0, yd = O.H - 2 - dasarH - badan - (badan ? 8 : 0), rx = O.rx, ryN = O.ry || Math.round(rx * 0.9), ry = Math.round(ryN * (kem ? 0.62 : pen ? 0.66 : 1)), cy = yd + S(1) - Math.round(ry * (kem ? 0.28 : 0.32)) + (pen ? S(3) : 0);
  // kaki & badan lemari
  if (badan) { for (const q of [-1, 1]) { P.rect(cx + q * 24 - 9, O.H - 12, 18, 10, '#5a2448'); P.rect(cx + q * 24 - 9, O.H - 12, 18, 2, '#8a4a70'); } P.rect(cx - rx + 2, yd + dasarH - 4, rx * 2 - 4, badan + 6, '#6a2c54'); P.rect(cx - rx + 2, yd + dasarH - 4, 4, badan + 6, '#8f4a78'); P.rect(cx + rx - 8, yd + dasarH - 4, 6, badan + 6, '#4a1c3c'); P.rect(cx - 38, yd + dasarH + 2, 76, badan - 6, '#fff3d8'); P.rect(cx - 38, yd + dasarH + 2, 76, 2, '#ffffff'); P.rect(cx - 38, yd + dasarH + badan - 6, 76, 2, '#d8bf94'); bpTulis(P, 'BAYAR', cx, yd + dasarH + 6, '#c81e44', 2); bpTulis(P, 'NANTI', cx, yd + dasarH + 20, '#c81e44', 2); }
  if (mood === 'menunduk') { const X = cx + rx - S(9), Y = cy - S(7); P.rect(X, Y, S(17), S(24), '#fffdf2'); P.rect(X + S(9), Y + S(2), S(7), S(2), '#e43b44'); for (let i = 0; i < 4; i++) P.rect(X + S(9), Y + S(6) + i * S(4), S(6) - (i % 2) * S(2), S(1), '#8a94a8'); }   // struk disembunyikan di belakang badan
  // alas tombol: cincin plum + pelat krem
  const lb = rx + S(3), al = (y0, h, lebar, c) => { for (let y = 0; y < h; y++) { const g = Math.min(S(3), Math.min(y, h - 1 - y)) - S(3); P.rect(cx - lebar - g * 0 - (g < 0 ? g : 0) * -1 * 0 + (g < 0 ? -g : 0), y0 + y, lebar * 2 - (g < 0 ? -g : 0) * 2 + 1, 1, y < S(1.5) ? hdLite(c, 0.25) : y > h - S(3) ? hdDark(c, 0.3) : c); } };
  al(yd, dasarH, Math.min(lb, cx - 2), '#6a2c54');
  // kubah: sisi tebal di bawah, lalu muka
  const tebal = pen ? S(1) : kem ? S(2) : S(5), lekuk = x => kem ? Math.round(Math.sin(x / rx * 9) * S(1.6) + Math.exp(-((x / rx) ** 2) * 14) * S(4)) : 0;
  for (let x = -rx; x <= rx; x++) { const h = Math.sqrt(Math.max(0, 1 - (x / rx) ** 2)), y0 = Math.round(cy - ry * h + lekuk(x) * h), y1 = Math.round(Math.min(yd + S(4) + S(3) * h, cy + ry * h + tebal)); for (let y = y0; y <= y1; y++) { const t = (y - y0) / Math.max(1, y1 - y0), q = x / rx + t * 0.9; P.px(cx + x, y, y > y1 - tebal ? hdDark(C, 0.34) : q > 1.25 ? hdDark(C, 0.2) : q > 1.0 ? hdDark(C, 0.1) : q < -0.42 ? hdLite(C, 0.16) : C); } }
  if (!kem) { P.ell(cx - Math.round(rx * 0.52), cy - Math.round(ry * 0.62), S(5), S(2), hdLite(C, 0.62)); P.ell(cx - Math.round(rx * 0.78), cy - Math.round(ry * 0.3), S(1.6), S(1.6), hdLite(C, 0.62)); }
  else { for (const [a, b, c, d] of [[-0.7, -0.2, -0.45, -0.35], [0.5, -0.4, 0.72, -0.2], [-0.2, -0.62, 0.15, -0.56]]) P.line(cx + a * rx, cy + b * ry, cx + c * rx, cy + d * ry, hdDark(C, 0.28), S(1)); { const X = Math.round(cx + rx * 0.62), Y = Math.round(cy - ry * 0.34); P.rect(X - U(4), Y - U(1), U(9), U(3), '#fff3d8'); P.rect(X - U(1), Y - U(4), U(3), U(9), '#fff3d8'); } }   // plester
  if (!badan) { const pt = rk ? [['BAYAR NANTI', 4]] : im ? [] : [['BAYAR NANTI', 1]]; if (pt.length) { const [t, k] = pt[0], y = yd + (rk ? 10 : S(5)); if (!rk) { P.rect(cx - 24, y - 1, 49, 7, '#fff3d8'); } if (O.tegak) { bpTulis(P, 'BAYAR', cx, y + 4, '#fff3d8', 4, '#3a1430'); bpTulis(P, 'NANTI', cx, y + 27, '#fff3d8', 4, '#3a1430'); } else if (rk) bpTulis(P, t, cx, y, '#fff3d8', k, '#3a1430'); else bpTulis(P, 'NANTI', cx, y, '#c81e44', 1); } }
  // muka
  const my = cy - Math.round(ry * (rk ? (pen || kem ? 0.3 : 0.22) : 0.08)), d = F(9), e = (x, y, a, b, c) => P.ell(Math.round(cx + x), Math.round(my + y), a, b, c), r = (x, y, w, h, c) => P.rect(Math.round(cx + x), Math.round(my + y), w, h, c), l = (a, b, c, dd, w, t) => P.line(cx + a, my + b, cx + c, my + dd, w, t), dua = g => { g(-1); g(1); };
  const kilap = (x, y, R) => { e(x, y, R, Math.round(R * 1.25), K); e(x - R * 0.35, y - R * 0.5, Math.max(1, Math.round(R * 0.45)), Math.max(1, Math.round(R * 0.45)), '#ffffff'); if (R > 3) e(x + R * 0.4, y + R * 0.55, Math.max(1, Math.round(R * 0.2)), Math.max(1, Math.round(R * 0.2)), '#ffffff'); }, pipi = () => dua(q => e(q * F(14), F(4), F(2.6), F(1.6), hdMix(C, '#ffd0c0', 0.5)));
  const senyum = (w, h, y0) => { for (let y = 0; y <= h; y++) { const a = Math.round(w * Math.sqrt(Math.max(0, 1 - (y / (h + 0.5)) ** 2))); r(-a, y0 + y, a * 2 + 1, 1, y < 1 || y === h ? K : K); if (y >= F(0.7) && y < h - F(0.6) && a > F(1)) r(-a + F(0.8), y0 + y, a * 2 + 1 - F(0.8) * 2, 1, y < h * 0.36 ? '#ffffff' : y > h * 0.62 ? '#ff9aa8' : '#7d2038'); } };
  if (mood === 'ramah') { dua(q => kilap(q * d, -F(2), F(im ? 3.6 : 3))); pipi(); senyum(F(5), F(5), F(3)); }
  if (mood === 'merayu') { kilap(-d, -F(2), F(3.4)); for (let i = -F(4); i <= F(4); i++) r(d + i, -F(2) - Math.round(Math.cos(i / F(4) * 1.4) * F(2.4)), 1, F(1.2), K); l(-F(13), -F(8), -F(6), -F(9), K, F(1.2)); l(F(6), -F(6), F(13), -F(8), K, F(1.2)); pipi(); for (let i = 0; i <= F(10); i++) r(-F(4) + i, F(4) + Math.round(Math.sin(i / F(10) * 2.4) * F(3)), 1, F(1.5), K); }
  if (mood === 'menagih') { dua(q => { e(q * d, -F(1), F(4), F(3.4), K); e(q * d, -F(1), F(3.1), F(2.5), '#ffffff'); e(q * (d - F(1)), -F(0.4), F(1.3), F(1.5), K); for (let i = 0; i <= F(10); i++) { const x = q * (F(4) + i); r(x, -F(5) - Math.round(i * 0.5) + (rk ? 0 : 0), 1, F(3), hdMix(C, '#8a1030', 0.25)); r(x, -F(4) - Math.round(i * 0.5) + F(1), 1, F(1.8), K); } }); r(-F(7), F(5), F(14), F(6), K); r(-F(6), F(6), F(12), F(4), '#ffffff'); for (const x of [-3, 0, 3]) r(F(Math.abs(x)) * Math.sign(x), F(6), Math.max(1, F(0.5)), F(4), K); r(-F(6), F(7.6), F(12), Math.max(1, F(0.5)), K); }
  if (kem) { dua(q => { e(q * d, 0, F(3.4), F(2.6), K); e(q * d, F(0.4), F(2.5), F(1.7), '#ffffff'); r(q * d - F(3.4), -F(3), F(6.8), F(2.6), hdDark(C, 0.12)); r(q * d - F(1), F(0.2), F(1.6), F(1.4), K); l(q * F(5), -F(5), q * F(12), -F(3), K, F(1)); }); for (let i = 0; i <= F(8); i++) r(-F(4) + i, F(6) - Math.round(Math.sin(i / F(8) * 3.14) * F(1.6)), 1, F(1.1), K); e(F(13), F(2), F(1), F(1.6), SL_AIR); }
  if (pen) { dua(q => { l(q * F(12), -F(4), q * F(6), -F(1), K, F(1.2)); l(q * F(6), -F(1), q * F(12), F(1.6), K, F(1.2)); }); senyum(F(4), F(3.4), F(2)); pipi(); }
  if (mood === 'tidur') { dua(q => { for (let i = -F(4); i <= F(4); i++) r(q * d + i, Math.round(Math.cos(i / F(4) * 1.4) * F(2.4)), 1, F(1.2), K); }); pipi(); e(0, F(6), F(2), F(1.6), K); e(0, F(6.4), F(1), F(0.7), '#ff9aa8'); }
  if (mood === 'menoleh') { const x0 = F(8); for (const [x, w] of [[x0 - F(6), 3.2], [x0 + F(7), 2.6]]) { e(x, -F(2), F(w), F(3.6), K); e(x, -F(2), F(w - 0.9), F(2.7), '#ffffff'); e(x + F(1), -F(2.6), F(1.1), F(1.6), K); r(x - F(3), -F(9), F(6), F(1.2), K); } e(x0 + F(3), F(5), F(1.8), F(1.8), K); e(x0 + F(3), F(5), F(0.8), F(0.8), '#7d2038'); e(x0 - F(9), F(4), F(2.6), F(1.6), hdMix(C, '#ffd0c0', 0.5)); }
  if (mood === 'menunduk') { dua(q => { r(q * d - F(3.4), 0, F(6.8), F(1.3), K); e(q * d, F(2), F(2.6), F(1.6), '#ffffff'); e(q * d, F(2.8), F(1.3), F(1.2), K); r(q * d - F(3.4), -F(0.6), F(6.8), F(1.6), K); l(q * F(5), -F(6), q * F(12), -F(4), K, F(1.2)); }); r(-F(3), F(7), F(6), F(1.1), K); r(F(2.4), F(6.2), F(1.4), F(1.1), K); pipi(); }
  // tangan
  const lengan = (q, x, y, telunjuk) => { const X0 = cx + q * Math.min(rx - S(3), cx - S(8)), Y0 = yd - S(2), X = Math.round(cx + x), Y = Math.round(y), R = rk ? 16 : S(im ? 4.4 : 4.6); P.line(X0, Y0, X, Y, '#5a2448', rk ? 7 : S(2)); P.ell(X, Y, R, R, hdDark('#fff3d8', 0.22)); P.ell(X, Y - 1, R, R - 1, '#fff3d8'); if (!im) for (const u of [-0.5, 0.1]) P.line(X + R * u, Y - R * 0.7, X + R * u, Y - R * 0.1, '#c9a878', Math.max(1, Math.round(s * 0.7))); };
  const ux = cx - (rk ? 18 : S(6));
  if (mood === 'ramah') { lengan(-1, -ux, yd - S(2)); lengan(1, ux, rk ? 22 : cy - ry * 0.55); }
  if (mood === 'merayu') { lengan(-1, -ux, yd); lengan(1, ux, rk ? 46 : cy - ry * 0.1); if (!im) for (const [x, y, z] of rk ? [[-126, 20, 12], [118, 12, 10], [-104, 44, 7]] : [[-rx + S(1), S(8), S(4)], [rx - S(1), S(5), S(3.4)], [-rx - S(3), S(17), S(2.4)]]) plHati(P, cx + x, y, z, '#ffd23f'); else { plHati(P, 6, 6, 4, '#ffd23f'); } }
  if (mood === 'menagih') { lengan(-1, -ux, yd + S(1)); const X = cx + ux - (rk ? 8 : im ? 2 : S(4)), w = rk ? 40 : im ? 9 : S(11), h = rk ? 58 : im ? 14 : S(20), y = rk ? 4 : Math.max(2, Math.round(cy - ry * 0.9)); const q0 = Math.round(X - w / 2); P.rect(q0, y, w, h, '#fffdf2'); for (let i = 0; i < w; i += U(2)) P.rect(q0 + i, y + h, Math.max(1, U(1)), U(1), '#fffdf2'); P.rect(q0 + U(1.5), y + U(2), w - U(3), U(2), '#e43b44'); for (let i = 0; i < 4; i++) P.rect(q0 + U(1.5), y + U(6) + i * U(im ? 2.6 : 3), Math.round((w - U(3)) * [1, 0.7, 0.9, 0.5][i]), Math.max(1, U(0.8)), '#8a94a8'); lengan(1, ux - (rk ? 2 : 0), y + h + (rk ? 8 : -S(2))); }
  if (kem || mood === 'tidur' || mood === 'menoleh') { lengan(-1, -ux + S(1), yd + dasarH - S(3)); lengan(1, ux - S(1), yd + dasarH - S(3)); }
  if (mood === 'menunduk') { lengan(-1, -ux + S(1), yd + dasarH - S(3)); lengan(1, Math.min(rx + S(3), cx - S(6)), cy + S(9)); }
  if (pen) { lengan(-1, -ux, yd - S(5)); lengan(1, ux, yd - S(5)); const t = cy - ry; for (const [a, b] of [[-0.6, -0.5], [0, -0.62], [0.6, -0.5]]) if (t > S(6)) P.line(cx + a * rx, t - U(3) + Math.abs(a) * S(9), cx + a * rx * 1.2, t - U(8) + Math.abs(a) * S(9), '#ffd23f', U(1.4)); }
  P.outline(K); return P;
}

// ============================================================
//  CELENGAN AYAM tanah liat. isi 0..3 (kosong..penuh); muka: biasa | curiga | bangga | kaget
// ============================================================
function plCelengan(o = {}) {
  const isi = o.isi || 0, mini = o.mini, z = mini ? 0.62 : 1, W = mini ? 32 : 52, H = mini ? 32 : 54, G = slG(W, H), C = '#cf7344', K = PL_K, w = [15, 16.5, 18, 20][isi] * z, h = [12, 13, 14.5, 16][isi] * z, cx = Math.floor(W / 2) - (mini ? 0 : 1), by = H - Math.round(5 * z) - 1, cy = by - h + 1, V = v => v * z;
  const E = (x, y, a, b, c, oo) => slLapis(G, T => T.ell(Math.round(x), Math.round(y), a, b, c), oo), po = (pts, c) => slLapis(G, T => T.poly(pts, c));
  for (const s of [-1, 1]) slLapis(G, T => { T.rect(Math.round(cx + s * V(6)) - 1, by - 1, Math.round(cx + s * V(6)) + (mini ? 0 : 1), by + V(3), '#e8a83a'); T.rect(Math.round(cx + s * V(6)) - (mini ? 1 : 3), Math.round(by + V(3)), Math.round(cx + s * V(6)) + (mini ? 1 : 3), Math.round(by + V(4)), '#e8a83a'); });
  po([[cx - w + V(5), cy - V(1)], [cx - w - V(2), cy - h * 0.8], [cx - w - V(6), cy - h * 1.05], [cx - w - V(5), cy - V(2)], [cx - w - V(2), cy + V(6)]], o.ekor || '#1f8a80');                 // ekor dicat teal
  if (isi && !mini) for (let i = 0; i < isi + 1; i++) { const x = cx - V(5) + i * V(3.4) - (isi > 2 ? 2 : 0), y = cy - h - [1, 3, 2, 4][i % 4] + 1; slLapis(G, T => T.ell(Math.round(x), Math.round(y), 3, 4, '#ffd23f')); G.rect(Math.round(x), Math.round(y) - 1, Math.round(x), Math.round(y) + 1, '#b8801a'); }
  slLapis(G, T => T.ell(cx, Math.round(cy), w, h, C)); const isi1 = (x, y) => (G.g[Math.round(y)] || [])[Math.round(x)];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (G.g[y][x] === C) { const a = (x - cx) / w, b = (y - cy) / h; if (a + b > 0.85) G.g[y][x] = hdDark(C, 0.16); else if (a + b < -0.72) G.g[y][x] = hdLite(C, 0.2); }
  G.rect(Math.round(cx - V(7)), Math.round(cy - h + 1), Math.round(cx + V(3)), Math.round(cy - h + (mini ? 1 : 2)), '#4a2418');                      // lubang koin
  // kepala menempel di kanan atas, menghadap penonton
  const hx = Math.round(cx + w * 0.62), hy = Math.round(cy - h * 0.62), R = V(8.5);
  slLapis(G, T => { for (const [a, b, q] of [[-4.6, -9.4, 2], [0, -11.4, 2.4], [4.6, -9.4, 2]]) T.ell(hx + V(a), hy + V(b), Math.max(1, V(q)), Math.max(1, V(q)), '#e43b52'); }); E(hx, hy, R, R, hdLite(C, 0.1));
  if (o.muka !== 'belakang') slLapis(G, T => { T.poly([[hx - V(3), hy + V(1)], [hx + V(3), hy + V(1)], [hx, hy + V(5)]], '#ffc23a'); }); if (o.muka !== 'belakang') slLapis(G, T => T.ell(hx, Math.round(hy + V(6.4)), Math.max(1, V(1.6)), Math.max(1, V(2)), '#e43b52'), { garis: false });
  // sayap + bunga cat
  const sx = Math.round(cx - w * 0.34), sy = Math.round(cy + h * 0.12); slLapis(G, T => T.poly([[sx - V(8), sy - V(3)], [sx, sy - V(6)], [sx + V(7), sy - V(2)], [sx + V(4), sy + V(5)], [sx - V(3), sy + V(6.4)], [sx - V(8), sy + V(3)]], '#b85c34'));
  if (!mini) { for (const q of [-4, 0, 4]) G.line(sx + q - 1, sy + 2, sx + q, sy + 4, '#fff3d8', 1); G.line(sx - 6, sy - 3, sx - 2, sy - 1, K); G.line(sx - 2, sy - 1, sx - 4, sy + 1, K); G.line(sx - 4, sy + 1, sx + 1, sy + 3, K); const fx = Math.round(cx + w * 0.42), fy = Math.round(cy + h * 0.56); for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) G.rect(fx + a, fy + b, fx + a + 1, fy + b + 1, '#fff3d8'); G.rect(fx, fy, fx + 1, fy + 1, '#ffd23f'); }
  else G.line(sx - 3, sy - 2, sx, sy + 1, K);
  if (o.muka === 'belakang') { for (const x of [-3, 1]) { G.line(hx + x, hy - 2, hx + x + 1, hy + 1, hdDark(C, 0.2)); G.px(hx + x + 2, hy, hdDark(C, 0.2)); } return bpTepi(G.g); }
  const m = o.muka || 'biasa', p = (x, y, c) => G.px(hx + x, hy + y, c), r = (a, b, c, d, v) => G.rect(hx + a, hy + b, hx + c, hy + d, v);
  if (mini) { for (const s of [-1, 1]) { r(s * 3 - (s > 0 ? 1 : 0), -2, s * 3 + (s > 0 ? 0 : 1), 0, K); } return bpTepi(G.g); }
  if (m === 'curiga') { for (const s of [-1, 1]) { const a = s * 4; r(a - 2, -4, a + 2, -3, hdDark(C, 0.14)); r(a - 2, -2, a + 2, -2, K); r(a - 2, -1, a + 2, 1, '#ffffff'); r(a - 2, -1, a - 1, 1, K); } G.line(hx - 6, hy - 6, hx - 2, hy - 5, K, 1); G.line(hx + 2, hy - 7, hx + 6, hy - 8, K, 1); }
  else if (m === 'bangga') { for (const s of [-1, 1]) { r(s * 4 - 2, -1, s * 4 + 2, -1, K); p(s * 4 - 2, 0, K); p(s * 4 + 2, 0, K); r(s * 6 - 1, 2, s * 6 + 1, 3, '#ff8a80'); } G.line(hx - 6, hy - 4, hx - 3, hy - 5, K); G.line(hx + 3, hy - 5, hx + 6, hy - 4, K); }
  else if (m === 'kaget') { for (const s of [-1, 1]) { r(s * 4 - 2, -4, s * 4 + 2, 1, K); r(s * 4 - 1, -3, s * 4 + 1, 0, '#ffffff'); p(s * 4, -2, K); } }
  else for (const s of [-1, 1]) { r(s * 4 - 1, -2, s * 4 + 1, 1, K); p(s * 4 - 1, -2, '#ffffff'); }
  return bpTepi(G.g);
}
function plCelenganPecah() {                                    // pecahan, koin tumpah, kepala masih utuh dan syok
  const G = slG(76, 48), C = '#cf7344', K = PL_K, b = 44; const po = (pts, c) => slLapis(G, T => T.poly(pts, c), { tepi: K });
  slLapis(G, T => T.poly([[8, b], [22, 32], [38, 26], [54, 33], [70, b]], '#ffd23f')); for (let i = 0; i < 34; i++) { const x = 12 + (i * 17) % 54, y = b - 1 - Math.round(((i * 7) % 15) * (1 - Math.abs(x - 38) / 34)); slLapis(G, T => T.ell(x, y, 3, 2, i % 3 ? '#ffd23f' : '#ffe98a'), { tepi: '#a8701a' }); G.px(x, y, '#b8801a'); }
  for (const [x, y] of [[20, 36], [56, 37]]) { slLapis(G, T => T.rect(x - 6, y - 3, x + 6, y + 3, '#6fc08a')); G.rect(x - 1, y - 1, x + 1, y + 1, '#e4faf4'); }
  po([[4, b], [2, 30], [8, 24], [12, 31], [17, 28], [18, b]], C); G.line(6, 30, 7, 40, hdLite(C, 0.3), 2); po([[60, b], [58, 34], [64, 36], [68, 28], [74, 34], [73, b]], hdDark(C, 0.12)); po([[30, b + 1], [28, 38], [34, 35], [40, 40], [46, 37], [48, b + 1]], C); G.rect(35, 40, 37, 42, '#fff3d8'); po([[1, 20], [6, 16], [8, 21]], C); po([[68, 18], [74, 20], [70, 24]], C);
  const hx = 39, hy = 19; slLapis(G, T => { for (const [a, d, q] of [[-4.6, -9.4, 2], [0, -11.4, 2.4], [4.6, -9.4, 2]]) T.ell(hx + a, hy + d, q, q, '#e43b52'); }); slLapis(G, T => { T.ell(hx, hy, 9, 9, hdLite(C, 0.1)); T.poly([[hx - 8, hy + 5], [hx - 6, hy + 11], [hx - 2, hy + 8], [hx + 2, hy + 12], [hx + 6, hy + 8], [hx + 8, hy + 5]], hdLite(C, 0.1)); });
  for (const s of [-1, 1]) { G.rect(hx + s * 4 - 2, hy - 4, hx + s * 4 + 2, hy + 1, K); G.rect(hx + s * 4 - 1, hy - 3, hx + s * 4 + 1, hy, '#ffffff'); G.px(hx + s * 4, hy - 2, K); } slLapis(G, T => T.poly([[hx - 3, hy + 2], [hx + 3, hy + 2], [hx, hy + 6]], '#ffc23a')); G.line(hx + 5, hy - 8, hx + 2, hy - 5, K); return bpTepi(G.g);
}

// ============================================================
//  PROP
// ============================================================
const plBayang = (P, x, y, w) => P.shadow(x, y, w, 2, 0.28);
const plRetak = (P, c = '#e8f0fa') => { for (const l of [[18, 6, 24, 20], [24, 20, 14, 32], [24, 20, 38, 28], [38, 28, 43, 24], [14, 32, 6, 34], [14, 32, 20, 48], [20, 48, 12, 60], [38, 28, 32, 46], [20, 48, 32, 46], [32, 46, 42, 58], [20, 48, 26, 72]]) P.line(...l, c); };
function plHP(P, mode) {                                        // ponsel rekaan: bingkai kuning tebal, sudut membulat, tanpa logo; baru | retak | mati
  const rusak = mode !== 'baru' && mode !== 'bayar', B = rusak ? '#d8ac34' : PL_HP; P.rect(2, 0, 44, 82, B); P.rect(0, 2, 48, 78, B); P.rect(1, 1, 46, 80, B); P.rect(0, 3, 2, 76, hdLite(B, 0.45)); P.rect(46, 3, 2, 76, hdDark(B, 0.22)); P.rect(48, 20, 1, 10, hdDark(B, 0.4)); P.rect(3, 4, 42, 74, '#1f2440');
  if (mode === 'mati') { P.rect(4, 5, 40, 72, '#14172a'); P.line(8, 40, 20, 8, '#2a3052', 3); P.line(16, 40, 26, 14, '#2a3052'); P.rect(16, 34, 15, 9, '#4a5070'); P.rect(17, 35, 13, 7, '#14172a'); P.rect(31, 37, 2, 3, '#4a5070'); P.rect(18, 36, 2, 5, '#ff5f73'); plRetak(P, '#5a6288'); P.rect(38, 62, 9, 4, '#e8d8b0'); P.rect(38, 62, 9, 1, '#fff6dc'); return; }
  if (mode === 'bayar') { for (let y = 0; y < 72; y++) P.rect(4, 5 + y, 40, 1, hdMix('#e8455c', '#a82848', y / 72)); P.ell(24, 8, 2, 1, '#1f2440'); P.ell(24, 25, 11, 11, '#fff3d8'); P.rect(22, 17, 5, 11, '#e43b44'); P.rect(22, 30, 5, 4, '#e43b44'); P.rect(6, 41, 37, 15, '#ffffff'); slTeks(P, 'BAYAR', 24.5, 44, '#c81e44'); P.rect(12, 51, 24, 2, '#8a94a8'); P.rect(8, 61, 33, 11, '#ffd23f'); P.rect(8, 71, 33, 1, '#b8801a'); slTeks(P, 'NANTI', 24.5, 64, '#7a2f1f'); return; }
  for (let y = 0; y < 72; y++) P.rect(4, 5 + y, 40, 1, hdMix(rusak ? '#5a6a9a' : '#6fd0f0', rusak ? '#a87a9a' : '#ffc8d8', y / 72)); P.ell(24, 8, 2, 1, '#1f2440');
  if (!rusak) { for (let i = 0; i < 6; i++) { const x = 8 + (i % 3) * 12, y = 18 + Math.floor(i / 3) * 13; P.rect(x, y, 9, 9, ['#ffd23f', '#9a6ac0', '#4fc9b8', '#ffffff', '#ff8a6b', '#5f8fc8'][i]); P.rect(x + 3, y + 3, 3, 3, '#ffffff'); } P.ell(24, 58, 12, 10, '#ffffff'); P.ell(24, 58, 10, 8, '#ff5f73'); P.rect(20, 54, 2, 4, PL_K); P.rect(27, 54, 2, 4, PL_K); P.rect(20, 60, 1, 1, PL_K); P.rect(28, 60, 1, 1, PL_K); P.rect(21, 61, 7, 1, PL_K); P.rect(22, 62, 5, 1, PL_K); P.line(8, 14, 5, 18, '#ffffff'); for (const [x, y] of [[6, 48], [40, 50], [38, 12]]) { P.rect(x - 1, y, 3, 1, '#ffffff'); P.rect(x, y - 1, 1, 3, '#ffffff'); } }
  else { P.rect(7, 14, 34, 16, '#fffdf2'); slTeks(P, 'BAYAR', 24, 16, '#c81e44'); P.rect(10, 24, 26, 2, '#8a94a8'); P.rect(7, 33, 34, 12, '#fffdf2'); P.rect(10, 36, 20, 2, '#c81e44'); P.rect(10, 40, 26, 2, '#8a94a8'); P.rect(7, 48, 34, 12, '#fffdf2'); P.rect(10, 51, 16, 2, '#c81e44'); plRetak(P); P.rect(12, 15, 25, 7, '#fffdf2'); slTeks(P, 'BAYAR', 24, 16, '#c81e44'); }
}
function plHPgetar(P, f) {                                      // layar BAYAR bergetar: f 0 miring kiri, 1 miring kanan; garis getar + lonceng
  const Q = hdPainter(49, 82); plHP(Q, 'bayar'); const kanan = f ? 1 : -1;
  Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.px(18 + x + (y < 8 ? 3 : y < 15 ? 2 : y < 38 ? 1 : y < 58 ? 0 : y < 73 ? -1 : -2) * kanan, 6 + y - f * 2, v); }));   // miring per potongan supaya huruf tetap utuh
  for (const q of [-1, 1]) for (const [d, h] of [[0, 9], [6, 15]]) { const x = 42 + q * (32 + d); for (let y = -h; y <= h; y++) { const X = Math.round(x - q * (y * y) / (h * 5)); P.rect(X, 47 + y + f * 2, 2, 1, d ? '#ff9a3c' : '#ffd23f'); } }
}
const plPapan = (P, x, y, t, c = '#c81e44', w = 48) => { P.rect(x - 2, y + 8, 4, 26, '#8b5a2b'); P.rect(x - 2, y + 8, 1, 26, '#b07a42'); P.rect(x - w / 2, y, w, 15, '#8b5a2b'); P.rect(x - w / 2 + 1, y + 1, w - 2, 13, '#fff3d8'); P.rect(x - w / 2 + 1, y + 1, w - 2, 1, '#ffffff'); slTeks(P, t, x + 0.5, y + 5, c); };
function plGalian(P, W, H, papan, dalam) {                      // lubang di tanah: bibir tanah galian, dinding berlapis, papan nama di belakang
  const cx = W / 2, rx = W / 2 - 6, ry = Math.round(rx * 0.3), cy = H - ry - 7; papan(P);
  P.ell(cx, cy, rx + 4, ry + 3, '#9a6a40'); P.ell(cx, cy - 1, rx + 3, ry + 2, '#b88454'); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; P.ell(cx + Math.cos(a) * (rx + 2), cy + Math.sin(a) * (ry + 1), 3 + i % 3, 2 + i % 2, i % 2 ? '#a87448' : '#c49464'); }
  for (let y = -ry; y <= ry; y++) { const h = Math.round(rx * Math.sqrt(1 - (y / ry) ** 2)), k = (y + ry) / (2 * ry); P.rect(cx - h, cy + y, h * 2, 1, k < 0.2 ? '#6e4628' : k < 0.38 ? '#523220' : k < 0.55 ? '#3a2220' : '#20141e'); }
  for (let i = 0; i < 5; i++) P.rect(cx - rx * 0.7 + i * rx * 0.34, cy - ry * 0.72 + (i % 2) * 2, 3, 2, '#9a8a80'); if (dalam) dalam(P, cx, cy, rx, ry);
}
const plTanah = (P, cx, y0, w, h) => { for (let y = 0; y < h; y++) { const q = Math.round(w / 2 * Math.sqrt(1 - ((h - y - 1) / h) ** 1.6)); P.rect(cx - q, y0 + y, q * 2, 1, y < h * 0.3 ? '#c49464' : y > h * 0.75 ? '#8a5a34' : '#a87448'); } for (let i = 0; i < 9; i++) P.rect(cx - w * 0.3 + (i * 17) % (w * 0.6), y0 + h * 0.4 + (i * 5) % (h * 0.5), 2, 1, i % 2 ? '#7a4a2a' : '#d8ac7c'); };
function plMotor(P, warna, mogok) {                             // motor bebek rekaan 92x60, menghadap kanan
  const C = warna, C2 = hdDark(C, 0.24), CL = hdLite(C, 0.3), roda = (x, kempes) => { P.ell(x, 47, 11, kempes ? 10 : 11, '#26283a'); P.ell(x, 47, 7, 7, '#c9d2e0'); P.ell(x, 47, 5, 5, '#6a7488'); for (const [a, b] of [[0, 6], [6, 0], [4, 4], [4, -4]]) P.line(x - a, 47 - b, x + a, 47 + b, '#c9d2e0'); P.ell(x, 47, 2, 2, '#26283a'); if (kempes) P.rect(x - 12, 55, 25, 3, '#26283a'); };
  plBayang(P, 6, 58, 80); roda(18, false); roda(74, mogok); P.line(66, 14, 74, 46, '#8a94a8', 3); P.line(18, 46, 38, 42, '#8a94a8', 3);
  P.rect(30, 34, 20, 12, '#5a6478'); for (let i = 0; i < 4; i++) P.rect(31, 36 + i * 2, 12, 1, '#8a94a8'); P.line(6, 47, 40, 45, '#aab4c6', 3); P.rect(2, 45, 14, 5, '#aab4c6'); P.rect(2, 45, 14, 1, '#e8eef8');                                                   // mesin + knalpot
  for (let x = 0; x < 34; x++) { const h = 7 + Math.round(Math.sin(x / 33 * 3.14) * 5); P.rect(6 + x, 32 - Math.round(x * 0.05) - (x < 8 ? 2 : 0), 1, h, x < 3 ? CL : C); } P.rect(4, 29, 5, 5, '#ff5a4a');                                                    // bodi belakang + lampu
  for (let i = 0; i < 26; i++) P.rect(36 + i, 33 + Math.round(i < 12 ? i * 0.35 : 4 - (i - 12) * 0.4), 1, 8, C2);                                       // dek tengah
  for (let y = 0; y < 30; y++) P.rect(57 + Math.round(y * -0.12) + Math.round(Math.max(0, 8 - y) * 0.4), 14 + y, 9, 1, y < 2 ? CL : y > 24 ? C2 : C); P.line(58, 17, 56, 40, CL, 2);                             // tameng
  for (let a = 0; a <= 20; a++) { const t = Math.PI * (1.08 + a / 20 * 0.8); P.rect(74 + Math.cos(t) * 13 - 1, 47 + Math.sin(t) * 13 - 1, 3, 3, C2); }           // spakbor depan
  P.rect(8, 24, 32, 6, '#33364c'); P.rect(6, 26, 36, 4, '#33364c'); P.rect(10, 24, 26, 1, '#5a6080'); P.line(30, 24, 30, 29, '#4a4f6a');                                          // jok
  P.rect(61, 6, 9, 9, C); P.rect(61, 6, 9, 2, CL); P.ell(70, 11, 3, 3, '#fff3b0'); P.line(63, 6, 56, 3, '#5a6478', 2); P.rect(51, 2, 7, 3, '#26283a'); P.line(66, 6, 68, 0, '#5a6478'); P.ell(69, 0, 2, 2, '#26283a'); P.rect(40, 43, 10, 2, '#26283a'); P.line(34, 45, 30, 57, '#5a6478', 2);
  if (mogok) { for (const [x, y, r] of [[38, 24, 6], [46, 17, 7], [36, 12, 8], [48, 6, 6]]) { P.ell(x, y, r, r - 1, '#5a5f74'); P.ell(x - 1, y - 1, r - 2, r - 3, '#7a8096'); } P.ell(40, 57, 9, 1, '#26283a'); for (const y of [49, 53]) P.rect(38, y, 2, 2, '#26283a'); P.line(16, 33, 22, 36, '#26283a'); P.line(22, 36, 19, 38, '#26283a'); }
}
const plSurat = (P, x, y, merah, i = 0) => { P.rect(x, y, 40, 26, '#b89a70'); P.rect(x + 1, y + 1, 38, 24, i % 2 ? '#ffe9c4' : '#fffdf2'); P.line(x, y, x + 20, y + 13, '#d8c4a0'); P.line(x + 39, y, x + 20, y + 13, '#d8c4a0'); if (merah) { P.rect(x + 14, y + 9, 13, 9, '#e43b44'); P.rect(x + 20, y + 11, 2, 3, '#ffffff'); P.rect(x + 20, y + 15, 2, 1, '#ffffff'); } };
const plIkon = (P, a, b) => { P.rect(4, 0, 44, 52, a); P.rect(0, 4, 52, 44, a); P.rect(2, 1, 48, 50, a); P.rect(1, 2, 50, 48, a); P.rect(4, 0, 44, 2, hdLite(a, 0.35)); P.rect(4, 50, 44, 2, hdDark(a, 0.28)); P.ell(26, 27, 19, 18, b); };
const plStempel = (P, t, c, k = 2) => { const W = P.W, H = P.H; P.rect(0, 0, W, H, c); P.rect(3, 3, W - 6, H - 6, '#fff8ea'); P.rect(5, 5, W - 10, H - 10, c); P.rect(6, 6, W - 12, H - 12, '#fff8ea'); slTeks(P, t, W / 2, Math.round((H - 5 * k) / 2), c, k); for (let i = 0; i < 40; i++) { const x = (i * 37) % W, y = (i * 23) % H; if (P.get(x, y) === c) P.px(x, y, '#fff8ea'); } };
const PL_PROP = {
  hp_bayar: [49, 82, P => plHP(P, 'bayar')], hp_bayar_getar0: [86, 94, P => plHPgetar(P, 0)], hp_bayar_getar1: [86, 94, P => plHPgetar(P, 1)],
  lubang_tagihan: [92, 62, P => plGalian(P, 92, 62, Q => plPapan(Q, 46, 0, 'TAGIHAN'), (Q, x, y) => { Q.rect(x - 14, y + 1, 12, 8, '#fffdf2'); Q.rect(x - 14, y + 1, 12, 2, '#e43b44'); Q.rect(x + 3, y - 2, 11, 8, '#e8dcc4'); Q.rect(x + 5, y + 1, 7, 1, '#e43b44'); })],
  lubang_besar: [170, 96, P => plGalian(P, 170, 96, Q => { plPapan(Q, 85, 4, 'TAGIHAN BARU', '#c81e44', 82); Q.rect(80, 38, 9, 12, '#8b5a2b'); }, (Q, x, y, rx) => { for (const [a, b] of [[-44, 0], [-20, 7], [6, 1], [32, 6], [-4, 14]]) { Q.rect(x + a, y + b, 15, 10, '#fffdf2'); Q.rect(x + a, y + b, 15, 2, '#e43b44'); Q.rect(x + a + 2, y + b + 5, 9, 1, '#8a94a8'); } })],
  lubang_ditutup: [92, 62, P => { plPapan(P, 46, 0, 'LUNAS?', '#1f7a4a'); P.ell(46, 48, 42, 11, '#9a6a40'); plTanah(P, 46, 32, 76, 22); P.rect(26, 42, 9, 1, '#6e4628'); P.rect(54, 46, 12, 1, '#6e4628'); }],
  gundukan: [54, 24, P => plTanah(P, 27, 0, 52, 24)],
  sekop: [22, 74, P => { P.rect(10, 6, 3, 42, '#c08a50'); P.rect(10, 6, 1, 42, '#e0b078'); P.rect(5, 0, 13, 4, '#8b5a2b'); P.rect(5, 0, 13, 1, '#b07a42'); P.rect(6, 4, 2, 4, '#8b5a2b'); P.rect(15, 4, 2, 4, '#8b5a2b'); P.rect(8, 7, 7, 2, '#8b5a2b'); for (let y = 0; y < 26; y++) { const h = y < 16 ? 9 : Math.round(9 * (1 - (y - 16) / 11)); P.rect(11 - h, 47 + y, h * 2 + 1, 1, '#aab4c6'); P.rect(11 - h, 47 + y, 3, 1, '#dfe6f0'); P.rect(11 + h - 2, 47 + y, 3, 1, '#7a859c'); } P.rect(9, 44, 5, 14, '#7a859c'); P.rect(4, 66, 7, 3, '#8a5a34'); }],
  bangku: [26, 12, P => { P.rect(1, 0, 24, 3, '#4fc9b8'); P.rect(1, 0, 24, 1, '#a8ece0'); for (const x of [3, 20]) { P.rect(x, 3, 3, 9, '#2f9a8c'); P.rect(x, 3, 1, 9, '#4fc9b8'); } P.rect(5, 6, 16, 1, '#2f9a8c'); }],
  hp_baru: [49, 82, P => plHP(P, 'baru')], hp_retak: [49, 82, P => plHP(P, 'retak')], hp_mati: [49, 82, P => plHP(P, 'mati')],
  sepatu: [64, 38, P => { const satu = (x, y, d) => { const C = d ? '#a8cc28' : '#c8f03a'; P.rect(x + 2, y, 14, 18, C); P.rect(x + 2, y, 14, 3, '#ff5f73'); for (let i = 0; i < 24; i++) P.rect(x + 14 + i, y + 6 + Math.round(i * 0.35), 1, 14 - Math.round(i * 0.35), C); P.ell(x + 36, y + 17, 7, 5, C); P.rect(x, y + 20, 44, 6, '#ffffff'); P.rect(x, y + 24, 44, 3, '#ff8a3c'); P.rect(x + 1, y + 8, 6, 12, hdDark(C, 0.18)); for (let i = 0; i < 4; i++) { P.line(x + 14 + i * 4, y + 7 + i, x + 18 + i * 4, y + 4 + i * 1.6, '#ffffff', 2); } P.line(x + 9, y + 17, x + 20, y + 13, '#7a2f6a', 3); P.line(x + 20, y + 13, x + 27, y + 17, '#7a2f6a', 2); }; satu(18, 0, true); satu(0, 10, false); }],
  tiket_konser: [76, 38, P => { P.rect(0, 0, 76, 38, '#7a3fa0'); for (let x = 0; x < 76; x++) for (let y = 0; y < 38; y++) if ((x + y) % 14 < 5) P.px(x, y, '#8f50b8'); P.rect(54, 0, 1, 38, '#fff3d8'); for (let y = 1; y < 38; y += 4) P.rect(54, y, 1, 2, '#7a3fa0'); P.rect(4, 4, 46, 12, '#ffd23f'); P.rect(4, 4, 46, 15, '#ffd23f'); slTeks(P, 'KONSER', 27, 6, '#4a1f6a'); slTeks(P, 'GALAU', 27, 12, '#c81e44'); P.rect(12, 27, 3, 8, '#fff3d8'); P.ell(13, 24, 4, 4, '#fff3d8'); P.line(20, 34, 24, 22, '#ff9ab0', 2); P.line(30, 34, 27, 22, '#ff9ab0', 2); P.line(38, 34, 40, 21, '#ff9ab0', 2); P.ell(35, 27, 2, 2, '#ffd23f'); P.rect(37, 19, 2, 8, '#ffd23f'); slTeks(P, 'VIP', 65, 9, '#ffd23f'); for (let i = 0; i < 14; i++) if (i % 3 !== 1) P.rect(59 + i, 20, 1, 13, '#fff3d8'); }],
  makanan: [82, 50, P => {                                     // ayam geprek, es kopi susu, kentang
    P.ell(28, 40, 27, 8, '#c9d2e0'); P.ell(28, 38, 27, 8, '#ffffff'); P.ell(28, 38, 21, 5, '#e8eef8'); P.ell(17, 31, 11, 9, '#fffdf2'); for (const [x, y] of [[12, 27], [18, 25], [15, 32], [22, 30]]) P.rect(x, y, 2, 1, '#d8dce8'); P.ell(37, 30, 13, 8, '#c8802e'); P.ell(35, 28, 10, 5, '#e0a04a'); for (const [x, y] of [[30, 26], [36, 25], [42, 30], [38, 33], [32, 32]]) P.rect(x, y, 2, 2, '#f4cc7a'); for (const [x, y] of [[33, 27], [39, 27], [43, 27], [36, 30]]) P.ell(x, y, 2, 1, '#e43b44'); P.ell(12, 37, 4, 2, '#5cc06a'); P.ell(19, 40, 4, 2, '#5cc06a');
    for (let y = 0; y < 34; y++) { const w = 9 - Math.round(y * 0.09); P.rect(66 - w, 12 + y, w * 2 + 1, 1, y < 4 ? '#eaf8ff' : y < 14 ? '#f4dcb8' : '#b87a48'); } P.rect(55, 9, 23, 4, '#ff5f73'); P.rect(55, 9, 23, 1, '#ffb0a0'); P.line(68, 9, 73, 0, '#4fc9b8', 2); for (const [x, y] of [[60, 18], [68, 17], [64, 23]]) P.rect(x, y, 5, 4, '#ffffff'); P.rect(58, 14, 2, 28, '#ffffff'); P.rect(62, 32, 8, 6, '#fff3d8'); P.rect(65, 34, 2, 2, '#ff5f73'); }],
  motor_reza: [92, 61, P => plMotor(P, '#ff5f73', false)], motor_reza_mogok: [92, 61, P => plMotor(P, '#e0566a', true)], motor_arif: [92, 61, P => plMotor(P, '#4faea2', false)], motor_arif_mogok: [92, 61, P => plMotor(P, '#4a9c92', true)],
  kunci_rumah: [58, 62, P => { P.ell(15, 14, 13, 13, '#ffd23f'); P.ell(12, 10, 6, 5, '#ffe98a'); P.rect(11, 9, 9, 11, '#9a6a10'); P.ell(15, 14, 4, 4, '#fff3d8'); P.rect(26, 11, 31, 6, '#ffd23f'); P.rect(26, 11, 31, 2, '#ffe98a'); P.rect(41, 17, 5, 6, '#ffd23f'); P.rect(50, 17, 6, 9, '#ffd23f'); P.rect(41, 22, 5, 1, '#c98a1a'); P.rect(50, 25, 6, 1, '#c98a1a'); P.line(15, 26, 19, 34, '#8a94a8', 2); for (let i = 0; i < 13; i++) P.rect(23 - i, 33 + i, i * 2 + 1, 1, i < 2 ? '#ff9a8a' : '#ff7a6b'); P.rect(13, 45, 21, 16, '#fff3d8'); P.rect(13, 45, 21, 1, '#c8a878'); P.rect(20, 50, 7, 11, '#1f8a80'); P.rect(25, 55, 1, 2, '#ffd23f'); P.rect(15, 49, 4, 4, '#8fdcf0'); P.rect(28, 49, 4, 4, '#8fdcf0'); }],
  surat_tagihan: [54, 66, P => { P.rect(0, 0, 54, 66, '#fffdf2'); P.rect(53, 0, 1, 66, '#d8cdb0'); P.rect(0, 0, 54, 14, '#e43b44'); slTeks(P, 'TAGIHAN', 27, 4, '#ffffff'); for (let i = 0; i < 4; i++) { P.rect(5, 20 + i * 7, 22 - (i % 2) * 5, 2, '#8a94a8'); P.rect(38, 20 + i * 7, 11, 2, '#4a5266'); } P.rect(5, 48, 44, 1, '#4a5266'); slTeks(P, 'CUMA?', 27, 53, '#e43b44', 1); P.rect(5, 61, 44, 1, '#e43b44'); }],
  tagihan_tumpuk: [64, 80, P => { plBayang(P, 4, 78, 56); for (let i = 0; i < 9; i++) plSurat(P, 12 + [0, -7, 5, -4, 8, -9, 3, -5, 1][i], 53 - i * 6, i === 8 || i % 3 === 1, i); }],
  struk: [40, 80, P => { P.rect(0, 2, 40, 74, '#ffffff'); for (let x = 0; x < 40; x += 4) { P.rect(x, 0, 2, 2, '#ffffff'); P.rect(x, 76, 2, 3, '#ffffff'); } P.rect(39, 2, 1, 74, '#d4dbe8'); slTeks(P, 'STRUK', 20, 6, PL_K); for (let x = 4; x < 36; x += 3) P.rect(x, 14, 2, 1, '#8a94a8'); for (let i = 0; i < 5; i++) { P.rect(4, 19 + i * 6, 14 + (i * 5) % 7, 2, '#8a94a8'); P.rect(28, 19 + i * 6, 8, 2, '#4a5266'); } for (let x = 4; x < 36; x += 3) P.rect(x, 50, 2, 1, '#8a94a8'); P.rect(3, 54, 34, 11, '#ffe3dc'); slTeks(P, 'NANTI', 20, 57, '#c81e44'); for (let i = 0; i < 28; i++) if (i % 3 !== 1 && i % 7) P.rect(6 + i, 68, 1, 6, PL_K); }],
  app_cumi: [52, 52, P => { plIkon(P, '#7a4ab8', '#e6d8ff'); P.ell(26, 22, 10, 11, '#ff9ac8'); for (let i = 0; i < 8; i++) P.rect(26 - i, 8 + i, i * 2 + 1, 1, '#ff9ac8'); for (const x of [16, 21, 26, 31]) { P.rect(x, 31, 4, 8, '#ff9ac8'); P.ell(x + 1 + (x % 2), 39, 2, 2, '#f07ab0'); } for (const x of [21, 31]) { P.ell(x, 23, 3, 3, '#ffffff'); P.ell(x, 24, 1, 2, PL_K); } P.rect(24, 28, 5, 2, PL_K); P.rect(17, 27, 2, 1, '#ff5f8a'); P.rect(34, 27, 2, 1, '#ff5f8a'); }],
  app_nanti: [52, 52, P => { plIkon(P, '#2a3a78', '#4a62b0'); for (let y = 8; y < 46; y++) for (let x = 8; x < 46; x++) if (Math.hypot(x - 25, y - 27) < 15 && Math.hypot(x - 33, y - 21) > 12) P.px(x, y, '#ffe07a'); P.rect(15, 28, 5, 2, PL_K); P.rect(24, 34, 5, 2, PL_K); P.rect(15, 35, 4, 2, '#ff9a7a'); slTeks(P, 'Z', 34, 14, '#ffffff', 2); slTeks(P, 'Z', 43, 9, '#ffffff'); }],
  app_sikat: [52, 52, P => { plIkon(P, '#48c0a0', '#e0fff4'); P.line(12, 40, 34, 18, '#ff7a90', 5); P.line(12, 40, 34, 18, '#ffb0bc', 2); P.line(32, 20, 42, 10, '#ff7a90', 5); for (let i = 0; i < 5; i++) P.line(31 + i * 2.4, 17 - i * 2.4, 25 + i * 2.4, 11 - i * 2.4, i % 2 ? '#ffffff' : '#8fd0f4', 2); P.ell(24, 10, 3, 3, '#ffffff'); P.ell(17, 15, 2, 2, '#ffffff'); P.rect(18, 32, 2, 2, PL_K); P.rect(23, 27, 2, 2, PL_K); P.line(22, 33, 26, 30, PL_K); }],
  stempel_ditolak: [92, 26, P => plStempel(P, 'DITOLAK', '#d8283c')], stempel_disetujui: [112, 26, P => plStempel(P, 'DISETUJUI', '#1f9a5a')],
  kalender: [62, 72, P => { P.rect(0, 5, 62, 66, '#ffffff'); P.rect(61, 5, 1, 66, '#d4dbe8'); P.rect(0, 5, 62, 20, '#ff5f73'); slTeks(P, 'TANGGAL', 31, 11, '#ffffff'); slTeks(P, 'TUA', 31, 18, '#ffe98a'); for (const x of [12, 30, 48]) { P.rect(x, 0, 3, 9, '#8a94a8'); P.rect(x, 0, 1, 9, '#d8dce4'); } for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) { const n = j * 7 + i; if (n > 30) continue; const x = 4 + i * 8, y = 29 + j * 8; P.rect(x, y, 6, 6, n < 24 ? '#e4e9f2' : '#ffd9c8'); if (n < 24) { P.line(x + 1, y + 1, x + 4, y + 4, '#a8b4c8'); P.line(x + 4, y + 1, x + 1, y + 4, '#a8b4c8'); } } for (let a = 0; a < 40; a++) P.rect(39 + Math.cos(a / 40 * 6.283) * 6, 56 + Math.sin(a / 40 * 6.283) * 6, 2, 2, '#e43b44'); }],
  mi_instan: [48, 58, P => { for (let x = 0; x < 48; x++) { const g = x % 4 < 2 ? 0 : 2; P.rect(x, g, 1, 58 - g * 2, '#ffb52e'); } P.rect(0, 4, 48, 1, '#d98a1a'); P.rect(0, 53, 48, 1, '#d98a1a'); P.rect(3, 7, 42, 15, '#7a2f1f'); slTeks(P, 'MI AKHIR', 24, 9, '#ffe98a'); slTeks(P, 'BULAN', 24, 15, '#ffffff'); P.ell(24, 40, 18, 7, '#c8324a'); P.ell(24, 36, 18, 6, '#fff3d8'); for (let i = 0; i < 6; i++) for (let x = 0; x < 28; x++) P.px(10 + x, 33 + i + Math.sin(x / 2 + i * 2) * 1.2, i % 2 ? '#ffd23f' : '#f0b030'); P.ell(29, 33, 5, 3, '#ffffff'); P.ell(29, 32, 2, 2, '#ff9a2e'); P.rect(15, 32, 3, 2, '#5cc06a'); P.line(33, 32, 44, 23, '#a86a34', 1); P.line(35, 33, 46, 25, '#a86a34', 1); }],
  amplop_gaji: [50, 34, P => { P.rect(8, 0, 34, 14, '#7fc8a0'); P.rect(12, 2, 26, 8, '#a8e0c0'); P.ell(25, 6, 3, 3, '#4f9a72'); P.rect(0, 8, 50, 26, '#f4d8a0'); P.line(0, 8, 25, 22, '#c8a060'); P.line(49, 8, 25, 22, '#c8a060'); P.rect(14, 21, 23, 9, '#fff8ea'); slTeks(P, 'GAJI', 25, 23, '#1f8a80'); }],
  dompet_kosong: [56, 40, P => { P.rect(1, 8, 26, 31, '#a8683a'); P.rect(29, 8, 26, 31, '#a8683a'); P.rect(27, 10, 2, 28, '#6a3c20'); P.rect(3, 10, 23, 27, '#7a4626'); P.rect(31, 10, 22, 27, '#7a4626'); P.rect(1, 8, 26, 2, '#d09058'); P.rect(29, 8, 26, 2, '#d09058'); P.rect(33, 16, 18, 9, '#4fc9b8'); P.rect(35, 18, 6, 5, '#fff3d8'); P.rect(3, 26, 23, 1, '#a8683a'); P.ell(12, 5, 3, 2, '#e8e0f4'); P.ell(18, 4, 3, 2, '#e8e0f4'); P.rect(15, 4, 1, 5, '#6a5a7a'); P.px(13, 2, '#6a5a7a'); P.px(17, 1, '#6a5a7a'); for (const [x, y] of [[8, 12], [12, 16]]) P.px(x, y, '#e8e0f4'); }],
};

// ============================================================
//  STIKER REAKSI 50x50
// ============================================================
const PL_STIKER_NAMA = ['cuma', 'kalap', 'boncos', 'ditagih', 'hemat', 'lunas', 'iri', 'nyesel'];
function plStiker(nama) {
  const P = hdPainter(50, 50), K = '#1f2447', c = 24, bulat = (w, r = 18) => { P.ell(c, c, r + 3, r + 3, '#ffffff'); P.ell(c, c, r, r, hdDark(w, 0.22)); P.ell(c, c - 1, r, r - 1, w); P.ell(c - 6, c - 11, 6, 2, hdLite(w, 0.5)); };
  if (nama === 'cuma') { P.rect(4, 6, 42, 30, '#ffffff'); P.rect(2, 8, 46, 26, '#ffffff'); P.rect(6, 9, 38, 24, '#ff5f73'); P.rect(5, 11, 40, 20, '#ff5f73'); P.rect(6, 9, 38, 2, '#ffa0ac'); for (let i = 0; i < 10; i++) { P.rect(12, 33 + i, 13 - i, 1, '#ffffff'); if (i < 7) P.rect(14, 32 + i, 8 - i, 1, '#ff5f73'); } ['### # # #   # ###', '#   # # ## ## # #', '#   # # # # # ###', '#   # # #   # # #', '### ### #   # # #'].forEach((b, j) => [...b].forEach((v, i) => { if (v === '#') { P.rect(8 + i * 2, 13 + j * 2, 2, 2, '#ffffff'); if ((['### # # #   # ###', '#   # # ## ## # #', '#   # # # # # ###', '#   # # #   # # #', '### ### #   # # #'][j + 1] || '')[i] !== '#') P.rect(8 + i * 2, 15 + j * 2, 2, 1, '#8a1a38'); } })); P.rect(9, 27, 32, 2, '#ffe14a'); }
  if (nama === 'kalap') { bulat('#ffc84a'); for (const x of [16, 32]) plHati(P, x, 19, 5, '#ff3f5f'); P.rect(15, 28, 19, 2, K); for (let y = 0; y < 8; y++) { const h = Math.round(9 * Math.sqrt(1 - (y / 8.4) ** 2)); P.rect(c - h, 29 + y, h * 2 + 1, 1, y < 2 ? '#ffffff' : '#7d2038'); } P.rect(21, 34, 8, 3, '#ff8fa0'); P.rect(33, 32, 13, 14, '#ffffff'); P.rect(35, 34, 9, 10, '#4fc9b8'); P.rect(37, 31, 1, 4, K); P.rect(41, 31, 1, 4, K); P.rect(38, 38, 3, 3, '#ffffff'); }                 // mata hati + kantong belanja
  if (nama === 'boncos') { P.rect(4, 12, 42, 32, '#ffffff'); P.rect(6, 14, 38, 28, '#a8683a'); P.rect(6, 14, 38, 3, '#d09058'); P.rect(6, 22, 38, 1, '#7a4626'); P.rect(35, 24, 11, 9, '#ffffff'); P.rect(36, 25, 8, 7, '#ffd23f'); P.rect(39, 27, 2, 3, K); for (const x of [13, 26]) { P.rect(x, 26, 5, 2, K); P.rect(x + 1, 28, 3, 9, SL_AIR); P.rect(x + 1, 28, 1, 9, '#d8f6ff'); } P.rect(18, 34, 7, 2, K); P.rect(17, 36, 1, 2, K); P.rect(25, 36, 1, 2, K); P.ell(20, 6, 5, 4, '#ffffff'); P.ell(28, 5, 5, 4, '#ffffff'); P.ell(20, 6, 3, 2, '#b8a8d8'); P.ell(28, 5, 3, 2, '#b8a8d8'); P.rect(23, 4, 2, 6, K); }           // dompet menangis, ngengat keluar
  if (nama === 'ditagih') { bulat('#ff8a5a'); for (const x of [17, 31]) { P.ell(x, 21, 5, 6, '#ffffff'); P.rect(x - 1, 21, 2, 2, K); P.rect(x - 4, 11, 9, 2, K); } P.rect(15, 32, 19, 5, K); for (let x = 16; x < 33; x += 3) P.rect(x, 33, 2, 3, '#ffffff'); P.ell(41, 9, 8, 8, '#ffffff'); P.ell(41, 9, 6, 6, '#e43b44'); P.rect(40, 5, 3, 5, '#ffffff'); P.rect(40, 11, 3, 2, '#ffffff'); P.ell(6, 14, 2, 3, SL_AIR); P.ell(44, 26, 2, 3, SL_AIR); }
  if (nama === 'hemat') { P.ell(c, 28, 19, 17, '#ffffff'); P.ell(40, 20, 9, 9, '#ffffff'); P.ell(c, 28, 16, 14, '#cf7344'); P.ell(c - 5, 21, 7, 4, '#e8a078'); P.ell(38, 20, 7, 7, '#dc8a5c'); P.rect(33, 11, 3, 4, '#e43b52'); P.rect(37, 9, 3, 6, '#e43b52'); P.rect(41, 11, 3, 4, '#e43b52'); P.rect(31, 18, 15, 2, K); P.rect(32, 20, 6, 4, K); P.rect(40, 20, 6, 4, K); P.line(33, 22, 35, 20, '#8fb0ff'); P.line(41, 22, 43, 20, '#8fb0ff'); P.rect(37, 24, 4, 3, '#ffc23a'); P.line(9, 24, 5, 14, '#1f8a80', 4); P.line(12, 28, 24, 32, '#a8542e', 4); P.ell(19, 9, 8, 8, '#ffffff'); P.ell(19, 9, 6, 6, '#ffd23f'); P.rect(18, 6, 2, 7, '#b8801a'); for (const x of [18, 28]) P.rect(x, 41, 5, 4, '#e8a83a'); }          // ayam berkacamata hitam
  if (nama === 'lunas') { for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283; for (const [w, r] of [['#ffffff', 6], ['#2fb070', 4]]) P.ell(c + Math.cos(a) * 16, c + Math.sin(a) * 16, r, r, w); } P.ell(c, c, 17, 17, '#2fb070'); P.ell(c, c, 14, 14, '#e4faf0'); P.line(16, 14, 21, 19, '#1f9a5a', 3); P.line(21, 19, 32, 8, '#1f9a5a', 3); P.rect(c - 23, 26, 47, 13, '#ffffff'); P.rect(c - 21, 28, 43, 9, '#1f7a4a'); slTeks(P, 'LUNAS', c + 0.5, 30, '#ffffff'); }
  if (nama === 'iri') { bulat('#8fce6a'); for (const x of [12, 27]) { P.rect(x, 20, 11, 2, K); P.rect(x, 22, 11, 4, '#ffffff'); P.rect(x + 7, 22, 4, 4, K); } P.line(11, 14, 20, 18, K, 2); P.line(38, 14, 29, 18, K, 2); P.rect(18, 33, 12, 2, K); P.rect(30, 31, 3, 2, K); P.rect(16, 35, 2, 2, K); P.ell(12, 30, 3, 2, '#6aa84a'); P.ell(37, 30, 3, 2, '#6aa84a'); }
  if (nama === 'nyesel') { bulat('#ffc84a'); P.rect(12, 21, 8, 2, K); P.line(10, 16, 18, 14, K, 2); P.rect(17, 34, 14, 2, K); P.rect(15, 36, 2, 2, K); P.rect(31, 36, 2, 2, K); for (const [q, c] of [[2, '#ffffff'], [0, '#e89a5c']]) { for (let i = 0; i < 4; i++) P.rect(18 + i * 5 - q, [13, 10, 11, 14][i] - q, 4 + q * 2, 12 + q * 2, c); P.rect(18 - q, 21 - q, 19 + q * 2, 9 + q * 2, c); P.rect(31 - q, 26, 9 + q * 2, 19 + q, c); } for (let i = 0; i < 3; i++) P.rect(22 + i * 5, 14, 1, 11, '#b8703a'); P.rect(13, 25, 3, 7, SL_AIR); }                   // tepok jidat
  P.outline(K); return P;
}

// ============================================================
//  PETA GANG TANGGAL TUA (bangunan tampak ¾). Versi _malam: dinding menggelap, jendela dan papan menyala.
// ============================================================
const PL_KACA = '#7fd4ee';
const PL_PETA = {
  map: { roads: [[0, 25, 192, 25], [0, 62, 192, 62], [96, 25, 96, 108], [150, 62, 150, 108]], dirt: [[48, 47, 46, 13, '#cdbb8a']] },
  benda: [['kos', 71, 56], ['warung', 24, 57], ['konter', 119, 57], ['bengkel', 165, 57], ['bank', 48, 101], ['gapura', 151, 79], ['rumah_baru', 120, 101], ['rumah_a', 178, 86], ['rumah_b', 178, 105], ['rumah_b', 24, 21], ['rumah_a', 62, 21], ['rumah_b', 124, 21], ['rumah_a', 172, 21], ['pohon', 5, 60], ['pohon', 42, 53], ['pohon', 187, 57], ['pohon', 142, 54], ['pohon', 10, 98], ['pohon', 84, 82], ['pohon', 88, 104], ['pohon', 141, 104], ['pohon', 110, 80], ['pohon', 20, 82], ['pohon', 6, 18], ['pohon', 43, 17], ['pohon', 84, 19], ['pohon', 104, 17], ['pohon', 148, 18], ['pohon', 6, 40], ['pohon', 128, 36], ['pohon', 183, 37], ['tiang', 101, 57], ['tiang', 37, 73], ['tiang', 136, 73]],
  tempat: [['KOS BU KOS', 75, 57], ['WARUNG', 24, 58], ['KONTER HP', 119, 58], ['BENGKEL', 163, 58], ['BANK', 48, 102], ['PERUMAHAN', 150, 104]],
};
function plPetaTekstur(scene) {
  const teks = (P, t, x, y, w, bg, fg) => { P.rect(x - w / 2, y, w, 11, bg); P.rect(x - w / 2, y, w, 1, hdLite(bg, 0.4)); P.rect(x - w / 2, y + 10, w, 1, hdDark(bg, 0.35)); slTeks(P, t, x, y + 3, fg); }, jd = (P, x, y, w, h, c) => hdWindow(P, x, y, w, h, { glass: PL_KACA, curtain: c });
  // kos: satu atap panjang, dua kamar bersebelahan (kiri teal Arif, kanan koral Reza), papan nama di tengah
  hdGedung(scene, 'pl_kos_top', 46, 24, '#b8644a', '#fff0d4', {}, (P, d) => { const m = d.W / 2, y = d.rh; P.rect(2, y, m - 3, d.wh, '#d4f0e6'); P.rect(m + 1, y, m - 3, d.wh, '#ffd9d2'); P.rect(2, y, d.ww, 3, '#a8906a'); P.rect(m - 1, y - 2, 3, d.wh + 2, '#8b5a2b'); hdDoor(P, 32, y + 8, 14, d.wh - 9, '#1f8a80'); hdDoor(P, d.W - 46, y + 8, 14, d.wh - 9, '#ff5f73'); jd(P, 9, y + 9, 16, 12, '#4fc9b8'); jd(P, d.W - 25, y + 9, 16, 12, '#ff9ab0'); teks(P, 'KOS', m, y - 13, 32, '#5a2c54', '#ffe98a'); for (const x of [12, 17]) { P.rect(x, d.H - 7, 4, 4, '#c8604a'); P.rect(x + 1, d.H - 10, 2, 3, '#38985a'); } P.rect(d.W - 22, d.H - 6, 7, 3, '#c8f03a'); P.rect(d.W - 13, d.H - 6, 7, 3, '#9a6ac0'); P.rect(48, d.H - 5, 5, 2, '#ff6b57'); });
  hdGedung(scene, 'pl_konter_top', 25, 21, '#4a3a8a', '#eee8ff', { roofStyle: 'seng' }, (P, d) => { teks(P, 'KONTER HP', d.W / 2, d.rh - 8, 54, '#ffd23f', '#4a2a7a'); P.rect(6, d.rh + 8, 32, 10, '#4a3f5c'); P.rect(7, d.rh + 9, 30, 8, PL_KACA); for (let i = 0; i < 6; i++) P.rect(9 + i * 5, d.rh + 11, 3, 5, ['#ffd23f', '#ff5f73', '#4fc9b8', '#9a6ac0', '#ffffff', '#ff8a3c'][i]); P.rect(6, d.rh + 18, 32, 6, '#7a5ac0'); hdDoor(P, 43, d.rh + 8, 13, d.wh - 9, '#7a5ac0'); });
  hdGedung(scene, 'pl_bengkel_top', 29, 22, '#5a7080', '#d8e2e6', { roofStyle: 'seng' }, (P, d) => { teks(P, 'BENGKEL', d.W / 2, d.rh - 8, 48, '#ff8a3c', '#2a2430'); P.rect(6, d.rh + 6, 40, d.wh - 6, '#39404e'); for (let y = 0; y < 5; y++) P.rect(6, d.rh + 6 + y, 40, 1, y % 2 ? '#8a94a8' : '#a8b2c4'); P.rect(11, d.H - 13, 14, 4, '#ff5f73'); P.ell(12, d.H - 7, 3, 3, '#1a1c2c'); P.ell(25, d.H - 7, 3, 3, '#1a1c2c'); P.rect(32, d.rh + 13, 11, 2, '#c9d2e0'); P.rect(34, d.rh + 15, 1, 5, '#c9d2e0'); P.rect(39, d.rh + 15, 1, 4, '#ff8a3c'); jd(P, 51, d.rh + 8, 13, 10); for (const y of [4, 8, 12]) { P.ell(58, d.H - y, 6, 2, '#1a1c2c'); P.ell(58, d.H - y - 1, 3, 1, '#4a5266'); } });
  hdGedung(scene, 'pl_rumah_baru_top', 27, 22, '#ff7a6b', '#fff8e8', {}, (P, d) => { jd(P, 6, d.rh + 8, 15, 11, '#4fc9b8'); hdDoor(P, 28, d.rh + 7, 13, d.wh - 9, '#1f8a80'); jd(P, 47, d.rh + 8, 14, 11, '#4fc9b8'); P.rect(24, d.rh + 3, 21, 3, '#c8503f'); hdBush(P, 9, d.H - 5); hdBush(P, 58, d.H - 5); P.rect(30, d.rh - 10, 9, 7, '#ffd23f'); slTeks(P, '7', 34.5, d.rh - 9, '#7a2f1f'); });
  for (const [k, a, b, q] of [['a', '#8a9ab0', '#eef2f6', '#5f8fc8'], ['b', '#c89a5a', '#fff4dc', '#9a6ac0']]) hdGedung(scene, `pl_rumah_${k}_top`, 24, 19, a, b, {}, (P, d) => { jd(P, 6, d.rh + 6, 13, 10, q); hdDoor(P, 25, d.rh + 6, 11, d.wh - 8, q); jd(P, 42, d.rh + 6, 12, 10, q); hdBush(P, 50, d.H - 4); });
  // warung: atap terpal belang, etalase gorengan
  let P = hdPainter(66, 50); P.shadow(4, 46, 58, 3, 0.3); P.rect(5, 16, 56, 30, '#ffe4b0'); P.rect(9, 20, 48, 13, '#5a3a2a'); for (let i = 0; i < 6; i++) P.rect(12 + i * 7, 22, 5, 7, ['#ffb52e', '#e43b44', '#4fc9b8', '#ffd23f', '#ff9ab0', '#8fce5a'][i]); P.rect(11, 29, 44, 1, '#c08a50'); P.rect(6, 34, 54, 3, '#c08a50'); P.rect(6, 37, 54, 8, '#4f9a6a'); for (let x = 8; x < 58; x += 6) P.rect(x, 38, 1, 7, '#3a7a52'); for (let x = 0; x < 66; x++) { const s = Math.floor(x / 6) % 2; for (let y = 0; y < 18 + Math.round(Math.sin((x % 6) / 5 * 3.14) * 2); y++) { const i = Math.max(0, 6 - y); if (x >= i && x < 66 - i) P.px(x, y, s ? (y > 16 ? '#3a7a52' : '#4f9a6a') : (y > 16 ? '#d8c8a0' : '#fff6e0')); } } teks(P, 'WARUNG', 33, 4, 40, '#7a2f1f', '#ffe98a'); P.outline(); P.toTexture(scene, 'pl_warung_top_hd');
  // bank: tangga, pilar, papan
  P = hdPainter(86, 62); P.shadow(3, 58, 80, 3, 0.3); P.rect(3, 18, 80, 38, '#f2ecf6'); P.rect(0, 12, 86, 7, '#7a4a86'); P.rect(0, 12, 86, 2, '#a87ab4'); for (let i = 0; i < 12; i++) P.rect(43 - i * 3.5, i, i * 7, 1, i < 2 ? '#a87ab4' : '#8a5a96'); P.ell(43, 7, 3, 3, '#ffd23f'); teks(P, 'BANK', 43, 20, 36, '#4a2a58', '#ffd23f'); for (const x of [8, 22, 58, 72]) { P.rect(x, 19, 6, 35, '#ffffff'); P.rect(x + 4, 19, 2, 35, '#cfc4d8'); P.rect(x - 1, 19, 8, 2, '#cfc4d8'); P.rect(x - 1, 52, 8, 2, '#cfc4d8'); } P.rect(33, 34, 20, 20, '#4a3f5c'); P.rect(34, 35, 9, 19, PL_KACA); P.rect(44, 35, 8, 19, PL_KACA); P.line(36, 50, 41, 40, '#d4f4fc'); P.rect(41, 44, 1, 4, '#ffd23f'); P.rect(45, 44, 1, 4, '#ffd23f'); for (const x of [15, 65]) { P.rect(x, 32, 6, 14, '#4a3f5c'); P.rect(x + 1, 33, 4, 12, PL_KACA); } P.rect(0, 54, 86, 3, '#d8d0e0'); P.rect(3, 57, 80, 3, '#bfb4ca'); P.outline(); P.toTexture(scene, 'pl_bank_top_hd');
  // gapura perumahan
  P = hdPainter(66, 38); for (const x of [2, 54]) { P.shadow(x, 34, 11, 3, 0.3); P.rect(x, 8, 10, 28, '#fff3d8'); P.rect(x + 7, 8, 3, 28, '#dcc89a'); P.rect(x - 1, 5, 12, 4, '#1f8a80'); P.rect(x, 32, 10, 4, '#1f8a80'); } P.rect(4, 0, 58, 13, '#1f8a80'); P.rect(4, 0, 58, 1, '#6fd8cc'); slTeks(P, 'PERUMAHAN', 33, 4, '#ffffff'); P.outline(); P.toTexture(scene, 'pl_gapura_top_hd');
  // tiang lampu jalan
  P = hdPainter(14, 44); P.shadow(3, 41, 8, 2, 0.3); P.rect(5, 6, 3, 36, '#5a6478'); P.rect(5, 6, 1, 36, '#8a94a8'); P.rect(2, 2, 9, 5, '#3a4258'); P.rect(3, 7, 7, 3, '#ffe9a0'); P.rect(3, 39, 7, 3, '#3a4258'); P.outline(); P.toTexture(scene, 'pl_tiang_top_hd');
  if (scene.textures.exists('pohon_top_hd') && !scene.textures.exists('pl_pohon_top_hd')) { const s = scene.textures.get('pohon_top_hd').getSourceImage(), t = scene.textures.createCanvas('pl_pohon_top_hd', s.width, s.height); t.getContext().drawImage(s, 0, 0); t.refresh(); }
  PL_PETA_KUNCI.forEach(k => plMalamTop(scene, `pl_${k}_top`));
}
const PL_PETA_KUNCI = ['kos', 'warung', 'konter', 'bengkel', 'bank', 'gapura', 'rumah_baru', 'rumah_a', 'rumah_b', 'pohon', 'tiang'];
function plMalamTop(scene, key) {                               // salin tekstur, gelapkan ke biru; kaca jendela dan huruf papan menyala
  if (scene.textures.exists(`${key.replace('_top', '_malam_top')}_hd`) || !scene.textures.exists(`${key}_hd`)) return; const s = scene.textures.get(`${key}_hd`).getSourceImage(), t = scene.textures.createCanvas(`${key.replace('_top', '_malam_top')}_hd`, s.width, s.height), c = t.getContext(); c.drawImage(s, 0, 0);
  const d = c.getImageData(0, 0, s.width, s.height), p = d.data, nyala = { [PL_KACA]: '#ffd86b', '#ffe98a': '#ffe98a', '#ffe9a0': '#fff6c8', [hdLite(PL_KACA, 0.45)]: '#ffeeb0', [hdLite(PL_KACA, 0.55)]: '#ffeeb0', '#d4f4fc': '#ffeeb0', '#5a3a2a': '#ffc860', '#39404e': '#d89a4a' };
  for (let i = 0; i < p.length; i += 4) if (p[i + 3] > 200) { const h = '#' + [p[i], p[i + 1], p[i + 2]].map(v => v.toString(16).padStart(2, '0')).join(''), q = hdHex(nyala[h] || hdMix(h, '#141c48', 0.52)); p[i] = q[0]; p[i + 1] = q[1]; p[i + 2] = q[2]; } c.putImageData(d, 0, 0); t.refresh();
}

// ============================================================
//  LATAR DEKAT 320x180 (lantai mulai y 130, telapak kaki y 150..172)
// ============================================================
const plLubang = (P, x, y, w, h, c) => { P.rect(x, y, w, h, c); P.rect(x, y, w, 1, hdDark(c, 0.12)); P.rect(x + 3, y + 2, 1, 1, '#6a5a50'); };
const plKardus = (P, x, y, w, h, t) => { P.rect(x, y, w, h, '#d0a066'); P.rect(x, y, w, 3, '#e4bc86'); P.rect(x + w - 3, y, 3, h, '#a87a44'); P.rect(x + Math.floor(w / 2) - 2, y, 5, h, '#f0d8a8'); P.rect(x, y + h - 1, w, 1, '#8a6034'); if (t) { P.rect(x + 3, y + Math.floor(h / 2) - 3, w - 7, 8, '#fff3d8'); slTeks(P, t, x + (w - 1) / 2, y + Math.floor(h / 2) - 1, '#7a4626'); } };
const plSepatuKecil = (P, x, y, c) => { P.rect(x, y, 6, 5, c); P.rect(x + 6, y + 2, 5, 3, c); P.rect(x, y + 5, 12, 2, '#ffffff'); };
const plTanaman = (P, x, y, h = 18) => { P.rect(x - 6, y - 9, 13, 9, '#c8604a'); P.rect(x - 7, y - 11, 15, 3, '#e07a60'); for (const [a, b] of [[-8, -h], [-4, -h - 6], [1, -h - 9], [6, -h - 4], [9, -h + 3]]) { P.line(x, y - 11, x + a, y + b, '#2f8a55', 2); P.ell(x + a, y + b, 4, 3, '#4cb06a'); P.ell(x + a - 1, y + b - 1, 2, 1, '#8fdc9a'); } };
const plMalamJendela = (P, x, y, w, h) => { for (let j = 0; j < h; j++) P.rect(x, y + j, w, 1, hdMix('#101a4a', '#2c3f8a', j / h)); P.ell(x + w - 13, y + 11, 6, 6, '#fff3c4'); for (const [a, b] of [[5, 6], [14, 14], [22, 5], [9, 24], [30, 22]]) if (a < w && b < h) P.px(x + a, y + b, '#ffffff'); P.rect(x, y + h - 6, w, 6, '#16304a'); P.rect(x + Math.floor(w / 2) - 1, y, 3, h, '#5a3c2a'); P.rect(x, y + Math.floor(h / 2), w, 2, '#5a3c2a'); };
function plGelap(P, lampu, jendela) {                          // malam: gelap bertahap halus (12 tingkat, tepi berbintik) supaya tidak terlihat cincin
  const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; P.g.forEach((r, y) => r.forEach((v, x) => { if (!v || jendela.some(([a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h)) return; const d = Math.min(...lampu.map(([a, b, R]) => Math.hypot(x - a, (y - b) * 1.15) / R)), t = Math.max(0, Math.min(1, (d - 0.1) / 0.95)) * 12, q = Math.floor(t + (B[(y & 3) * 4 + (x & 3)] + 0.5) / 16); r[x] = hdMix(v, '#141c48', 0.04 + q / 12 * 0.46); }));
}
function plKamar(P, siapa, masa, malam) {                       // kamar kos: kerangka sama, isinya menceritakan pilihan masing-masing. masa: 1 | 6 | 't5'
  const D = siapa === 'd', t5 = masa === 't5', b6 = masa === 6;
  if (D) bpDinding(P, t5 ? '#ecc9c0' : '#ffd9ce', t5 ? '#c08a88' : '#e8909a', 100, 130); else bpDinding(P, t5 ? '#eefaf4' : '#d9f0e6', t5 ? '#6fc0b0' : '#8cc8ba', 100, 130);
  bpLantai(P, 130, D ? '#c99a78' : '#cbb28a', D ? '#ba8a68' : '#bca37a');
  // jendela + gorden
  bpJendela(P, 16, 30, 50, 42); const gd = D ? '#ff7a8c' : '#4fc9b8'; for (const x of [6, 66]) for (let y = 24; y < 82; y++) for (let i = 0; i < 11; i++) P.px(x + i, y, (i + (y >> 4)) % 4 ? (t5 && D ? hdMix(gd, '#a89090', 0.35) : gd) : hdDark(gd, 0.16)); P.rect(2, 21, 80, 3, '#8b5a2b');
  // pintu
  P.rect(268, 26, 46, 110, '#6a4424'); const pt = D ? '#d8707c' : '#3a9a8c'; P.rect(271, 29, 40, 107, pt); for (const y of [34, 84]) { P.rect(276, y, 30, 42, hdDark(pt, 0.16)); P.rect(276, y, 30, 1, hdDark(pt, 0.4)); P.rect(276, y + 41, 30, 1, hdLite(pt, 0.2)); } P.rect(274, 80, 4, 4, '#ffd23f'); P.rect(271, 29, 1, 107, hdLite(pt, 0.3));
  if (D) {
    // ---- REZA
    if (masa === 1) { P.rect(92, 28, 40, 30, '#7a3fa0'); P.rect(94, 30, 36, 26, '#ffe14a'); slTeks(P, 'HIDUP', 112, 34, '#7a2f6a'); slTeks(P, 'CUMA', 112, 41, '#c81e44'); slTeks(P, 'SEKALI', 112, 48, '#7a2f6a'); }
    // rak pakaian
    P.rect(196, 44, 58, 3, '#8a94a8'); P.rect(198, 44, 3, 92, '#8a94a8'); P.rect(249, 44, 3, 92, '#8a94a8'); P.rect(194, 134, 10, 3, '#5a6478'); P.rect(246, 134, 10, 3, '#5a6478');
    const baju = masa === 1 ? ['#ff5f73', '#5f8fc8'] : b6 ? ['#ff5f73', '#ffd23f', '#9a6ac0', '#4fc9b8', '#ff9ab0', '#5f8fc8', '#c8f03a'] : ['#c9707a']; baju.forEach((c, i) => { const n = baju.length, x = n > 4 ? 203 + i * 6.4 : 204 + i * 25, w = n > 4 ? 9 : 16; P.line(x + w / 2, 46, x + w / 2, 50, '#dfe6f0'); P.rect(x, 51, w, 38, c); P.rect(x, 51, 2, 38, hdLite(c, 0.3)); P.rect(x + w - 1, 51, 1, 38, hdDark(c, 0.35)); P.rect(x + 1, 50, w - 2, 1, hdDark(c, 0.2)); if (n <= 4) { P.rect(x - 3, 52, 4, 20, hdDark(c, 0.16)); P.rect(x - 3, 70, 4, 2, '#fff3d8'); P.rect(x + w - 1, 52, 4, 20, hdDark(c, 0.26)); P.rect(x + w - 1, 70, 4, 2, '#fff3d8'); P.rect(x + w / 2 - 3, 50, 6, 3, hdDark(c, 0.45)); P.rect(x + w / 2, 53, 1, 36, hdDark(c, 0.3)); } if (n > 4 && i % 2) P.rect(x + 3, 62, 4, 5, '#ffffff'); if (i % 2 === 0) { P.rect(x + w - 4, 80, 5, 6, '#fff3d8'); } });
    // meja
    bpKayu(P, 134, 112, 48, 5, '#b07a52', 6); P.rect(137, 117, 4, 34, '#8b5a3b'); P.rect(175, 117, 4, 34, '#8b5a3b'); P.rect(141, 122, 34, 11, '#9a6a48'); P.rect(156, 126, 4, 2, '#ffd23f');
    if (masa === 1) { P.rect(142, 98, 13, 14, '#ffffff'); P.rect(144, 100, 9, 10, '#8fdcf0'); P.rect(162, 103, 10, 9, '#4fc9b8'); P.rect(172, 105, 2, 4, '#4fc9b8'); plSepatuKecil(P, 206, 138, '#5f8fc8'); plSepatuKecil(P, 220, 140, '#5f8fc8'); }
    if (b6) {                                                 // BULAN 6: barang baru di mana-mana, kardus belum dibuka
      for (let x = 86; x < 264; x += 5) P.rect(x, 8 + (x % 2), 3, 3, ['#ff5fa8', '#ffb0d8'][x % 2]); P.rect(84, 7, 182, 1, '#c84a88');                                                  // lampu strip
      P.rect(136, 78, 44, 30, '#2a2e48'); P.rect(138, 80, 40, 25, '#8a5ae0'); for (let i = 0; i < 40; i++) P.rect(138 + i, 95 + Math.round(Math.sin(i / 4) * 3), 1, 10 - Math.round(Math.sin(i / 4) * 3), '#ff7ab8'); P.ell(150, 87, 4, 4, '#ffe14a'); P.rect(155, 108, 6, 4, '#2a2e48');                               // monitor
      P.rect(88, 24, 44, 3, '#a8683a'); P.rect(88, 48, 44, 3, '#a8683a'); plSepatuKecil(P, 90, 17, '#c8f03a'); plSepatuKecil(P, 105, 17, '#9a6ac0'); plSepatuKecil(P, 119, 17, '#ff8a3c'); plSepatuKecil(P, 90, 41, '#4fc9b8'); plSepatuKecil(P, 105, 41, '#ff5f73'); plSepatuKecil(P, 119, 41, '#ffd23f');                // rak sepatu
      P.rect(88, 58, 42, 24, '#2a3a78'); P.rect(90, 60, 38, 20, '#ff9ab0'); slTeks(P, 'KONSER', 109, 63, '#2a3a78'); slTeks(P, 'VIP', 109, 71, '#c81e44');
      plKardus(P, 206, 116, 34, 24, 'BARU'); plKardus(P, 212, 97, 25, 19); plKardus(P, 238, 122, 26, 24, 'CUMA'); plKardus(P, 186, 126, 22, 20);
      P.ell(152, 70, 1, 1, '#ffffff'); P.rect(168, 100, 8, 12, '#fff3d8'); P.rect(168, 98, 8, 2, '#ff5f73'); }
    if (t5) {                                                 // TAHUN 5: barang sudah dijual, yang tinggal bekasnya dan tumpukan surat
      for (const [x, y, w, h] of [[88, 18, 46, 32], [88, 58, 42, 24], [138, 74, 42, 30]]) plLubang(P, x, y, w, h, '#f6dcd4'); P.line(158, 20, 166, 34, '#b08a84'); P.line(166, 34, 160, 46, '#b08a84'); P.line(166, 34, 176, 40, '#b08a84');
      P.ell(224, 8, 26, 8, '#d8a88c'); P.ell(224, 6, 18, 5, '#c8947a'); for (const y of [30, 58, 84]) { P.rect(226, y, 2, 3, SL_AIR); P.px(226, y - 1, SL_AIR); }                                          // atap bocor
      P.rect(216, 128, 22, 18, '#5f8fc8'); P.rect(214, 126, 26, 3, '#8fb8e0'); P.ell(227, 127, 10, 1, '#c8ecff'); P.rect(216, 144, 22, 2, '#3f6a9c');
      for (let i = 0; i < 6; i++) { P.rect(142 + [0, 3, -2, 4, 1, -1][i], 108 - i * 4, 28, 4, i % 2 ? '#fff3dc' : '#fffdf2'); P.rect(142 + [0, 3, -2, 4, 1, -1][i], 111 - i * 4, 28, 1, '#d8c4a0'); if (i % 2) P.rect(160, 109 - i * 4, 6, 2, '#e43b44'); } for (const [x, r] of [[190, 0], [252, 1]]) { P.rect(x, 146, 22, 13, '#fffdf2'); P.rect(x + 2, 149, 14, 1, '#e43b44'); P.rect(x + 2, 152, 18, 1, '#8a94a8'); }
      for (const [x, y] of [[126, 142], [138, 146]]) { P.rect(x, y, 9, 10, '#ffb52e'); P.rect(x - 1, y - 1, 11, 2, '#fff3d8'); P.rect(x + 1, y + 4, 7, 2, '#c8324a'); } }
    // kasur dipan
    const sp = t5 ? '#c08088' : '#ff7a8c'; bpKayu(P, 4, 98, 6, 54, '#8b5a3b', 4); bpKayu(P, 118, 118, 5, 34, '#8b5a3b', 5); P.rect(8, 128, 112, 14, '#8b5a3b'); P.rect(8, 118, 112, 14, '#ffffff'); P.rect(8, 128, 112, 4, '#d8d0de'); for (let x = 50; x < 120; x++) P.rect(x, 117, 1, 18, x % 12 < 6 ? sp : hdLite(sp, 0.18)); P.rect(50, 116, 69, 2, hdLite(sp, 0.45)); P.ell(26, 113, 15, 6, '#d8d0de'); P.ell(25, 112, 14, 6, '#ffffff'); P.rect(12, 142, 4, 8, '#5a3a24'); P.rect(112, 142, 4, 8, '#5a3a24'); if (t5) { P.rect(80, 122, 10, 9, '#7fa8c8'); for (const [x, y] of [[79, 122], [90, 126], [84, 131]]) P.px(x, y, '#ffffff'); }
    if (b6) { P.ell(100, 111, 9, 6, '#ffd8a0'); P.ell(96, 105, 4, 4, '#ffd8a0'); P.ell(104, 105, 4, 4, '#ffd8a0'); P.px(98, 110, PL_K); P.px(102, 110, PL_K); P.rect(99, 113, 3, 1, PL_K); }
  } else {
    // ---- ARIF
    if (!t5) { P.line(106, 12, 112, 24, '#a8c4b8'); P.line(112, 24, 107, 34, '#a8c4b8'); P.line(112, 24, 120, 28, '#a8c4b8'); }
    // kalender coret / grafik tabungan / foto rumah
    if (masa === 1) { P.rect(94, 40, 32, 36, '#ffffff'); P.rect(94, 40, 32, 8, '#1f8a80'); slTeks(P, 'HEMAT', 110, 42, '#ffffff'); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { P.rect(97 + i * 5, 51 + j * 6, 3, 4, '#c8d8d4'); if (j * 6 + i < 4) P.line(97 + i * 5, 51 + j * 6, 99 + i * 5, 54 + j * 6, '#e43b44'); } }
    if (b6) { P.rect(88, 32, 48, 48, '#8b5a2b'); P.rect(90, 34, 44, 44, '#fffdf2'); slTeks(P, 'TARGET', 112, 37, '#1f8a80'); P.rect(94, 73, 36, 1, '#4a5266'); for (let i = 0; i < 6; i++) P.rect(95 + i * 6, 72 - (4 + i * 4), 4, 5 + i * 4, i > 4 ? '#ffd23f' : '#4fc9b8'); }
    if (t5) { P.rect(88, 30, 48, 40, '#c08a50'); P.rect(91, 33, 42, 34, '#8fdcf0'); P.rect(91, 57, 42, 10, '#5cc06a'); for (let i = 0; i < 9; i++) P.rect(112 - i * 1.6, 41 + i, i * 3.2 + 1, 1, '#ff7a6b'); P.rect(101, 49, 22, 12, '#fff8e8'); P.rect(109, 53, 6, 8, '#1f8a80'); P.rect(103, 51, 4, 4, '#ffd86b'); P.rect(117, 51, 4, 4, '#ffd86b'); slTeks(P, 'BLOK C-7', 112, 73, '#1f8a80'); }
    // gantungan kaos
    if (!t5) { bpKayu(P, 198, 48, 52, 4, '#a8784a', 7); [['#7cc4b8', 202], ['#7cc4b8', 218], ['#a8b8a0', 234]].forEach(([c, x]) => { P.rect(x + 5, 46, 2, 7, '#8a94a8'); P.rect(x, 54, 13, 26, c); P.rect(x - 2, 55, 3, 9, c); P.rect(x + 12, 55, 3, 9, c); P.rect(x + 4, 53, 5, 2, hdDark(c, 0.35)); P.rect(x + 11, 56, 2, 24, hdDark(c, 0.16)); }); P.rect(203, 68, 5, 4, '#a8dcd2'); }
    else { bpKayu(P, 198, 48, 52, 4, '#a8784a', 7); P.rect(210, 46, 2, 7, '#8a94a8'); P.rect(203, 54, 16, 30, '#3fa596'); P.rect(209, 54, 4, 4, '#ffffff'); P.rect(201, 55, 3, 11, '#3fa596'); P.rect(218, 55, 3, 11, '#3fa596'); P.ell(238, 58, 4, 4, '#ffd23f'); P.ell(238, 58, 2, 2, '#eefaf4'); P.rect(237, 62, 2, 10, '#ffd23f'); P.rect(239, 68, 3, 2, '#ffd23f'); }
    // rak celengan (tempat celengan ayam: x 158, y 112)
    bpKayu(P, 134, 112, 48, 5, '#a8784a', 6); P.rect(137, 117, 4, 34, '#7a5230'); P.rect(175, 117, 4, 34, '#7a5230'); bpKayu(P, 137, 134, 42, 3, '#a8784a', 8);
    P.rect(142, 124, 11, 10, '#c9d2e0'); P.rect(142, 124, 11, 2, '#e8eef8'); P.rect(158, 126, 14, 8, b6 || t5 ? '#ffd23f' : '#e8d8b0'); if (b6) { P.rect(160, 121, 10, 5, '#ff8a6b'); }
    if (masa === 1) { P.ell(214, 128, 14, 14, '#8a94a8'); P.ell(214, 128, 12, 12, '#d8e4ec'); for (const [a, b] of [[0, -8], [7, 4], [-7, 4]]) P.ell(214 + a * 0.7, 128 + b * 0.7, 4, 4, '#6fb0d0'); P.ell(214, 128, 3, 3, '#3a4a5c'); P.rect(212, 142, 5, 4, '#5a6478'); P.rect(205, 146, 19, 3, '#5a6478'); P.rect(222, 124, 6, 4, '#fff3d8'); }                                              // kipas diplester
    if (b6) { plTanaman(P, 244, 146, 20); P.rect(200, 124, 28, 22, '#fff3d8'); P.rect(200, 124, 28, 4, '#ff8a6b'); P.rect(210, 119, 8, 5, '#ff8a6b'); P.rect(209, 133, 10, 6, '#4a5266'); P.rect(212, 135, 3, 2, '#5cff9a'); P.ell(214, 113, 3, 2, '#ffffff'); P.ell(219, 109, 3, 2, '#ffffff'); }   // penanak nasi: masak sendiri
    if (t5) { plKardus(P, 196, 118, 34, 28, 'PINDAH'); plKardus(P, 202, 98, 24, 20); plKardus(P, 230, 124, 30, 22, 'BUKU'); plTanaman(P, 246, 124, 16); }
    // kasur lantai (tipis) -> TAHUN 5 digulung? tetap digelar, seprai rapi
    P.rect(4, 142, 116, 8, '#c8b078'); for (let x = 4; x < 120; x += 6) P.rect(x, 142, 3, 8, '#b89c62'); P.rect(6, 130, 112, 13, '#ffffff'); P.rect(6, 139, 112, 4, '#ccd8d4'); const sa = '#58b8a8'; for (let x = 48; x < 118; x++) P.rect(x, 129, 1, 14, (x + 4) % 16 < 3 ? '#ffffff' : sa); P.rect(48, 128, 70, 2, hdLite(sa, 0.4)); P.ell(26, 127, 15, 5, '#ccd8d4'); P.ell(25, 126, 14, 5, '#ffffff'); if (masa === 1) { P.rect(92, 132, 9, 7, '#ffd23f'); P.px(91, 132, '#ffffff'); P.px(101, 138, '#ffffff'); }
  }
  if (malam) { plGelap(P, [[160, 74, 170], ...(b6 && D ? [[158, 92, 120]] : [])], [[16, 30, 50, 42], ...(b6 && D ? [[138, 80, 40, 25]] : [])]); plMalamJendela(P, 16, 30, 50, 42); }
}
function plKonter(P) {                                          // konter HP: etalase, dinding ponsel, promo cicilan
  bpDinding(P, '#5a48a0', '#3f3178', 100, 130); P.rect(0, 0, 320, 14, '#ffd23f'); for (let x = 0; x < 320; x += 20) for (let x = 0; x < 340; x += 16) for (let y = 0; y < 14; y++) P.rect(x - y, y, 7, 1, '#ff5f73'); bpLantai(P, 130, '#d8d0ec', '#c4b8de');
  P.rect(76, 20, 168, 22, '#2a1f58'); P.rect(76, 20, 168, 2, '#ffd23f'); P.rect(76, 40, 168, 2, '#ffd23f'); slTeks(P, 'KONTER HP KECE', 160, 26, '#ffffff', 2, '#ff5f73');
  for (let j = 0; j < 2; j++) { P.rect(76, 72 + j * 26, 168, 3, '#8f7ad0'); P.rect(76, 75 + j * 26, 168, 1, '#2a1f58'); for (let i = 0; i < 9; i++) { const x = 81 + i * 18, y = 52 + j * 26, c = ['#ffd23f', '#ff5f73', '#4fc9b8', '#ffffff', '#9a8ae0', '#ff8a3c', '#8fdcf0', '#ffd23f', '#ff9ab0'][(i + j * 4) % 9]; P.rect(x, y, 11, 20, c); P.rect(x + 1, y + 2, 9, 16, i === 4 && !j ? '#ffe98a' : '#26305a'); P.line(x + 2, y + 10, x + 7, y + 4, '#5a70b0'); P.rect(x + 1, y + 21 - 1, 9, 1, hdDark(c, 0.4)); } }
  // poster promo
  P.rect(8, 28, 58, 66, '#ffffff'); P.rect(10, 30, 54, 62, '#ff5f73'); slTeks(P, 'CUMA', 37, 36, '#ffe98a', 2, '#a81e3c'); slTeks(P, '400', 37, 51, '#ffffff', 3, '#a81e3c'); slTeks(P, 'RIBUAN', 37, 71, '#ffffff'); slTeks(P, 'PER BULAN', 37, 79, '#ffffff'); P.rect(15, 87, 44, 2, '#ffb0a0');
  P.rect(256, 28, 56, 44, '#ffffff'); P.rect(258, 30, 52, 40, '#4fc9b8'); slTeks(P, 'BAYAR', 284, 35, '#ffffff', 1, '#1f6a60'); slTeks(P, 'NANTI', 284, 43, '#ffffff', 1, '#1f6a60'); slTeks(P, 'AJA!', 284, 54, '#ffe98a', 2, '#1f6a60');
  // etalase depan (x 70..250), penjaga berdiri di belakangnya (telapak y ~132)
  P.rect(66, 108, 188, 5, '#e8e0fa'); P.rect(66, 108, 188, 1, '#ffffff'); P.rect(68, 113, 184, 24, '#a8d8f4'); for (let i = 0; i < 10; i++) { const c = ['#ffd23f', '#4fc9b8', '#ff5f73', '#ffffff', '#9a6ac0'][i % 5]; P.rect(74 + i * 18, 119, 9, 15, c); P.rect(75 + i * 18, 121, 7, 11, '#26305a'); } for (let i = 0; i < 6; i++) P.line(84 + i * 32, 135, 98 + i * 32, 114, '#d8f2fc'); P.rect(68, 137, 184, 17, '#7a62c0'); P.rect(68, 137, 184, 2, '#a892e0'); P.rect(68, 152, 184, 3, '#2a1f58'); for (const x of [66, 252]) P.rect(x, 108, 3, 47, '#c8bce8');
  plTanaman(P, 288, 136, 22); P.rect(14, 122, 26, 4, '#ff8a3c'); P.rect(18, 126, 3, 20, '#8a94a8'); P.rect(33, 126, 3, 20, '#8a94a8');
}
function plBengkel(P) {                                         // bengkel gang: papan alat, ban, rak oli
  P.rect(0, 0, 320, 130, '#a8b8bc'); for (let x = 0; x < 320; x += 6) { P.rect(x, 0, 2, 104, '#98a8ae'); P.rect(x + 2, 0, 1, 104, '#c0ced0'); } P.rect(0, 104, 320, 26, '#5f7478'); P.rect(0, 104, 320, 2, '#8aa0a4'); bpLantai(P, 130, '#a8a49c', '#9a968e'); P.rect(0, 0, 320, 8, '#5a4030');
  P.rect(92, 14, 136, 22, '#2a2430'); P.rect(92, 14, 136, 2, '#ff8a3c'); P.rect(92, 34, 136, 2, '#ff8a3c'); slTeks(P, 'BENGKEL SEHAT', 160, 20, '#ffe98a', 2);
  bpKayu(P, 10, 26, 72, 56, '#b88a58', 3); P.rect(10, 26, 72, 2, '#d8ac78'); for (let i = 0; i < 5; i++) { const x = 18 + i * 12; P.rect(x, 32, 3, 20 + i * 2, '#e0e6f0'); P.rect(x - 2, 30, 7, 4, '#e0e6f0'); P.rect(x, 30, 3, 2, '#b88a58'); P.rect(x + 2, 34, 1, 18 + i * 2, '#8a94a8'); } P.rect(16, 66, 24, 3, '#8a94a8'); P.rect(16, 62, 6, 9, '#ff5f73'); P.rect(48, 62, 4, 14, '#ffd23f'); P.rect(47, 58, 6, 5, '#8a94a8'); P.rect(60, 62, 14, 4, '#c9d2e0'); P.rect(65, 66, 4, 12, '#7a4a2a');
  P.rect(238, 40, 70, 3, '#7a4a2a'); P.rect(238, 68, 70, 3, '#7a4a2a'); for (let i = 0; i < 6; i++) { const c = ['#ff8a3c', '#4fc9b8', '#ffd23f'][i % 3]; P.rect(242 + i * 11, 26, 8, 14, c); P.rect(244 + i * 11, 23, 4, 3, '#2a2430'); P.rect(243 + i * 11, 31, 6, 5, '#fff3d8'); } for (let i = 0; i < 3; i++) { P.rect(242 + i * 22, 54, 18, 14, '#d0a066'); P.rect(249 + i * 22, 54, 4, 14, '#f0d8a8'); }
  for (let i = 0; i < 4; i++) { const y = 142 - i * 9; P.ell(286, y, 23, 7, '#1f2230'); P.ell(286, y - 1, 21, 5, '#343848'); P.ell(286, y - 2, 11, 2, i === 3 ? '#8a94a8' : '#1f2230'); for (let k = -20; k <= 20; k += 5) P.rect(286 + k, y + 3, 2, 2, '#4a5064'); }
  P.rect(24, 94, 48, 46, '#e0483c'); for (let i = 0; i < 4; i++) { P.rect(27, 98 + i * 10, 42, 8, '#c83a30'); P.rect(27, 98 + i * 10, 42, 1, '#ff8a78'); P.rect(42, 101 + i * 10, 12, 2, '#e8eef8'); } P.rect(24, 94, 48, 2, '#ff8a78'); P.rect(26, 140, 6, 4, '#2a2430'); P.rect(64, 140, 6, 4, '#2a2430');
  P.rect(98, 48, 124, 16, '#fff3d8'); P.rect(98, 48, 124, 1, '#ffffff'); slTeks(P, 'SERVIS DULU, NANGIS NANTI', 160, 54, '#7a2f1f'); for (const x of [104, 214]) P.rect(x, 44, 2, 4, '#5a4030');
  for (const [x, y, a] of [[150, 160, 22], [186, 172, 12], [118, 170, 9]]) { P.ell(x, y, a, 3, '#5a5c66'); P.ell(x - 3, y - 1, Math.round(a * 0.5), 1, '#7a70a0'); }
}
function plBank(P) {                                            // meja layanan kredit rumah: meja lebar di tengah, petugas di belakangnya (telapak y ~134)
  bpDinding(P, '#f4eef8', '#b89ac4', 102, 130); bpLantai(P, 130, '#efe8dc', '#e2d8c8'); for (const x of [6, 302]) { P.rect(x, 0, 12, 130, '#ffffff'); P.rect(x + 8, 0, 4, 130, '#d8cce0'); P.rect(x - 2, 122, 16, 8, '#d8cce0'); }
  P.rect(94, 16, 132, 26, '#7a4a86'); P.rect(94, 16, 132, 2, '#a87ab4'); P.rect(94, 40, 132, 2, '#4a2a58'); slTeks(P, 'KREDIT RUMAH', 160, 23, '#ffe98a', 2, '#4a2a58'); for (const x of [102, 212]) P.rect(x, 0, 2, 16, '#8a94a8');
  P.rect(28, 28, 54, 34, '#2a2e48'); P.rect(30, 30, 50, 30, '#1f6a60'); slTeks(P, 'ANTREAN', 55, 34, '#e4faf4'); slTeks(P, 'A-07', 55, 44, '#ffe14a', 2);
  P.rect(238, 24, 52, 54, '#c08a50'); P.rect(240, 26, 48, 50, '#dff4fa'); for (let i = 0; i < 12; i++) P.rect(264 - i * 1.5, 34 + i, i * 3 + 1, 1, '#ff7a6b'); P.rect(249, 46, 30, 15, '#fff8e8'); P.rect(260, 50, 8, 11, '#1f8a80'); P.rect(252, 49, 5, 5, '#ffd86b'); P.rect(271, 49, 5, 5, '#ffd86b'); slTeks(P, 'RUMAH', 264, 64, '#1f8a80'); slTeks(P, 'PERTAMA', 264, 70, '#1f8a80');
  P.rect(118, 56, 84, 40, '#e4dcec'); P.rect(120, 58, 80, 36, '#cfe8f4'); for (let i = 0; i < 4; i++) P.line(126 + i * 20, 92, 142 + i * 20, 60, '#e8f6fc', 3); P.rect(159, 58, 2, 36, '#e4dcec');
  bpKayu(P, 78, 116, 164, 6, '#c89058', 5); P.rect(82, 122, 156, 34, '#a86f42'); P.rect(82, 122, 156, 2, '#7a4a2a'); for (const x of [90, 142, 194]) { P.rect(x, 128, 36, 22, '#b87e4e'); P.rect(x, 128, 36, 1, '#8a5a34'); P.rect(x, 149, 36, 1, '#d8a06c'); } P.rect(82, 154, 156, 3, '#5a3a24');
  P.rect(94, 100, 28, 16, '#3a4058'); P.rect(96, 102, 24, 12, '#8fdcf0'); P.rect(104, 114, 8, 2, '#3a4058'); P.rect(196, 111, 26, 5, '#ffffff'); P.rect(194, 113, 28, 3, '#f0e8d8'); P.rect(226, 106, 7, 10, '#4a5266'); P.rect(227, 100, 1, 6, '#ff5f73'); P.rect(230, 99, 1, 7, '#4fc9b8');
  for (const x of [28, 266]) plTanaman(P, x + 8, 136, 24); for (const [x, y] of [[50, 150], [262, 152]]) { P.rect(x, y, 3, 16, '#8a94a8'); P.ell(x + 1, y - 1, 2, 2, '#ffd23f'); } for (let i = 0; i < 20; i++) { P.rect(20 + i * 1.6, 153 + Math.sin(i / 19 * 3.14) * 5, 2, 2, '#c8324a'); P.rect(264 + i * 1.8, 155 + Math.sin(i / 19 * 3.14) * 5, 2, 2, '#c8324a'); }
}
function plRumahBaru(P, malam) {                                // depan rumah pertama Arif: kecil, jelas, ada halaman
  slLangit(P, 100, '#74cbee', '#e8f8f4'); slAwan(P, 46, 22); slAwan(P, 268, 16, 1); slAwan(P, 190, 9, 1); for (let x = 0; x < 320; x++) P.rect(x, 92 - Math.round(Math.sin(x / 38) * 6 + Math.sin(x / 17) * 2), 1, 45, '#8fd0a8');
  if (malam) { for (let y = 0; y < 104; y++) P.rect(0, y, 320, 1, hdMix('#101a4a', '#4a5aa4', y / 104)); for (const [x, y] of [[20, 10], [58, 18], [92, 7], [130, 14], [204, 10], [240, 24], [302, 34], [150, 6], [70, 40], [36, 50], [252, 50]]) P.px(x, y, '#ffffff'); P.ell(276, 20, 9, 9, '#fff3c4'); P.ell(280, 17, 8, 8, '#1d2858'); for (let x = 0; x < 320; x++) P.rect(x, 92 - Math.round(Math.sin(x / 38) * 6 + Math.sin(x / 17) * 2), 1, 45, '#4f8f8c'); }
  // tetangga kiri-kanan (setengah terlihat)
  for (const [x, w, q] of [[-26, 76, '#d8c4a4'], [270, 80, '#c4d0dc']]) { P.rect(x, 70, w, 58, q); P.rect(x, 124, w, 4, hdDark(q, 0.2)); for (let i = 0; i < 24; i++) P.rect(x + w / 2 - (i + 1) * (w / 2 + 6) / 24, 46 + i, (i + 1) * (w + 12) / 24, 1, i % 4 === 3 ? '#8a8494' : '#a49eae'); P.rect(x + (x < 0 ? 40 : 14), 84, 20, 18, '#6a5a7a'); P.rect(x + (x < 0 ? 42 : 16), 86, 16, 14, '#8fdcf0'); }
  // rumah utama x 84..236
  P.rect(88, 66, 144, 62, '#fff6e2'); P.noise(88, 66, 144, 62, '#fff6e2', '#f8ecd0', 0.1, 4); P.rect(88, 118, 144, 10, '#4fb8a8'); P.rect(88, 118, 144, 1, '#8fdcd0'); P.rect(88, 66, 144, 5, '#d8c8a8');
  for (let y = 0; y < 38; y++) { const h = 24 + Math.round(y * 1.52); for (let x = -h; x <= h; x++) { const r = Math.floor(y / 5), k = (x + 400 + (r % 2) * 5) % 10; P.px(160 + x, 30 + y, y % 5 === 4 ? '#d05a4c' : k === 0 ? '#e06a5a' : x < -h + 3 ? '#ffa898' : '#ff7a6b'); } } P.rect(78, 67, 164, 3, '#fff3d8'); P.rect(78, 70, 164, 1, '#c8503f'); P.rect(134, 28, 52, 3, '#c8503f');
  // jendela, pintu, teras
  for (const x of [98, 192]) { P.rect(x - 2, 78, 32, 28, '#ffffff'); P.rect(x, 80, 28, 24, '#8fdcf0'); P.line(x + 4, 100, x + 16, 82, '#d8f6fc', 2); P.rect(x + 13, 80, 2, 24, '#ffffff'); P.rect(x, 91, 28, 2, '#ffffff'); P.rect(x, 80, 5, 24, '#4fc9b8'); P.rect(x + 23, 80, 5, 24, '#4fc9b8'); P.rect(x - 4, 106, 36, 5, '#c08a50'); for (let i = 0; i < 6; i++) { P.ell(x + 1 + i * 5, 104, 3, 2, '#38985a'); P.rect(x + i * 5, 102, 2, 2, ['#ff7a90', '#ffd23f'][i % 2]); } }
  P.rect(142, 74, 36, 54, '#ffffff'); P.rect(145, 77, 30, 51, '#1f8a80'); P.rect(149, 81, 22, 18, '#186e66'); P.rect(149, 103, 22, 20, '#186e66'); P.rect(152, 83, 16, 8, '#8fdcf0'); P.rect(169, 99, 3, 4, '#ffd23f'); P.rect(154, 93, 13, 9, '#ffd23f'); slTeks(P, 'C-7', 160.5, 95, '#7a2f1f'); P.rect(181, 82, 5, 7, '#3a4258'); P.rect(182, 84, 3, 4, '#ffe9a0');
  // halaman, jalan setapak, pagar putih
  P.rect(0, 128, 320, 52, '#5cc070'); P.noise(0, 128, 320, 52, '#5cc070', '#4cb060', 0.16, 5); P.noise(0, 128, 320, 52, '#5cc070', '#7ad48a', 0.05, 9); for (let y = 0; y < 52; y++) { const h = 17 + Math.round(y * 0.62); P.rect(160 - h, 128 + y, h * 2, 1, y % 9 === 8 ? '#c8b48c' : '#e4d4ac'); P.rect(160 - h, 128 + y, 2, 1, '#c8b48c'); P.rect(160 + h - 2, 128 + y, 2, 1, '#c8b48c'); } P.rect(138, 126, 44, 4, '#d8d0c0');
  for (const [a, b] of [[0, 118], [204, 320]]) { for (let x = a; x < b; x += 9) { P.rect(x, 124, 5, 18, '#ffffff'); P.rect(x + 1, 122, 3, 2, '#ffffff'); P.rect(x + 4, 124, 1, 18, '#c8d4dc'); } P.rect(a, 128, b - a, 2, '#e4ecf0'); P.rect(a, 136, b - a, 2, '#e4ecf0'); }
  slPohon(P, 36, 132, 17); P.rect(262, 132, 2, 26, '#8b5a2b'); P.rect(246, 128, 36, 14, '#fff3d8'); P.rect(246, 128, 36, 2, '#c08a50'); slTeks(P, 'TERJUAL', 264, 133, '#c81e44'); plTanaman(P, 128, 132, 13); plTanaman(P, 192, 132, 13);
  for (const [x, y] of [[20, 160], [70, 170], [96, 156], [232, 168], [292, 162], [54, 152]]) { slRumput(P, x, y, 5, 5); P.rect(x + 2, y - 6, 2, 2, '#ffd23f'); }
  if (malam) { plGelap(P, [[112, 96, 70], [206, 96, 70], [184, 88, 90], [160, 138, 90]], [[98, 80, 28, 24], [192, 80, 28, 24], [0, 0, 320, 29]]); for (const x of [98, 192]) { P.rect(x + 5, 80, 18, 24, '#ffe08a'); P.rect(x, 80, 5, 24, '#4fc9b8'); P.rect(x + 23, 80, 5, 24, '#4fc9b8'); P.rect(x + 13, 80, 2, 24, '#fff6e2'); P.rect(x, 91, 28, 2, '#fff6e2'); } P.rect(182, 84, 3, 4, '#fffbe0'); }
}
function plRumahIbu(P, malam) {                                 // teras rumah Ibu Reza di kampung: dinding kuning pudar, bale bambu, jemuran, pot kaleng
  if (malam) for (let y = 0; y < 100; y++) P.rect(0, y, 320, 1, hdMix('#0c1440', '#4456a8', y / 100)); else { slLangit(P, 100, '#8ad4ee', '#f4f8e8'); slAwan(P, 28, 34, 1); } for (let x = 0; x < 320; x++) P.rect(x, 84 - Math.round(Math.sin(x / 30) * 5), 1, 50, '#7cc890'); slPohon(P, 20, 122, 18);
  P.rect(0, 112, 58, 18, '#5cb870'); P.noise(0, 112, 58, 18, '#5cb870', '#4aa860', 0.2, 5);
  // jemuran di halaman samping
  P.rect(3, 72, 2, 54, '#8b5a2b'); P.rect(50, 72, 2, 54, '#8b5a2b'); P.line(4, 75, 51, 75, '#fff3d8'); for (const [x, w, h, c] of [[9, 14, 20, '#9a6ac0'], [26, 9, 15, '#f5b83c'], [38, 10, 18, '#ff7a8c']]) { P.rect(x, 76, w, h, c); P.rect(x, 76, w, 1, hdDark(c, 0.25)); P.rect(x + 2, 74, 1, 4, '#fff3d8'); P.rect(x + w - 3, 74, 1, 4, '#fff3d8'); }
  // dinding + atap teras
  P.rect(58, 26, 262, 104, '#ffe9b0'); P.noise(58, 26, 262, 104, '#ffe9b0', '#f8dc98', 0.1, 4); P.rect(58, 104, 262, 26, '#7ab88a'); P.rect(58, 104, 262, 1, '#b8e0b8'); P.rect(58, 28, 262, 5, '#d8bc80');
  for (let y = 0; y < 28; y++) for (let x = 30; x < 320; x++) { const r = Math.floor(y / 7), k = (x + (r % 2) * 6) % 12; P.px(x, y, y % 7 === 6 ? '#a84a30' : k === 0 ? '#b85a3c' : y % 7 < 2 ? '#e08a62' : '#d0704a'); } P.rect(28, 27, 292, 3, '#7a4a2a'); P.rect(28, 27, 292, 1, '#a8703c');
  for (const x of [60, 250]) { P.rect(x, 30, 7, 102, '#ffffff'); P.rect(x, 30, 2, 102, '#e4ecf0'); P.rect(x - 2, 126, 11, 6, '#c9d2d8'); }
  // pintu kayu terbuka separuh + tirai manik, jendela berteralis, foto keluarga
  P.rect(138, 46, 46, 84, '#7a4a2a'); P.rect(141, 49, 40, 81, '#4a3040'); for (let i = 0; i < 9; i++) for (let y = 0; y < 34; y++) if ((y + i) % 3) P.rect(142 + i * 3, 49 + y, 1, 1, ['#ffd23f', '#ff9ab0', '#8fdcf0'][(i + (y >> 2)) % 3]); P.rect(168, 49, 13, 81, '#b07a42'); P.rect(170, 53, 9, 32, '#94622f'); P.rect(170, 91, 9, 34, '#94622f'); P.rect(169, 87, 2, 4, '#ffd23f');
  P.rect(78, 54, 46, 40, '#ffffff'); P.rect(81, 57, 40, 34, '#8fdcf0'); P.line(86, 86, 100, 60, '#d8f6fc', 2); for (let i = 1; i < 6; i++) P.rect(81 + i * 6.7, 57, 1, 34, '#5a6a7a'); P.rect(81, 73, 40, 1, '#5a6a7a'); for (const x of [81, 114]) P.rect(x, 57, 7, 34, '#ff9ab0'); P.rect(75, 94, 52, 4, '#c08a50');
  P.rect(196, 52, 38, 28, '#a8703c'); P.rect(198, 54, 34, 24, '#fff8e8'); P.rect(198, 70, 34, 8, '#a8d8c0'); for (const [x, c, S0, r] of [[208, '#f5b83c', '#efb98c', 5], [222, '#3c2620', '#efb98c', 4]]) { P.ell(x, 65, r, r, c); P.ell(x, 66, r - 2, r - 2, S0); P.rect(x - r, 71, r * 2, 7, x < 215 ? '#9a6ac0' : '#ff5f73'); }
  // lampu gantung, sangkar burung
  P.rect(110, 30, 1, 8, '#5a4a42'); P.poly && 0; P.rect(104, 38, 13, 4, '#1f8a80'); P.rect(107, 42, 7, 4, '#fff3b0'); P.rect(277, 30, 1, 10, '#5a4a42'); P.ell(277, 50, 11, 11, '#c08a50'); P.ell(277, 50, 9, 9, '#ffe9b0'); for (let i = -2; i <= 2; i++) P.rect(277 + i * 4, 41, 1, 20, '#c08a50'); P.rect(266, 60, 23, 3, '#8b5a2b'); P.ell(278, 53, 3, 3, '#ffd23f'); P.rect(281, 52, 2, 2, '#ff8a3c');
  bpLantai(P, 130, '#e8c8a8', '#dcb48c');
  // bale bambu + tikar + teko
  P.rect(196, 112, 52, 5, '#d8b46a'); for (let x = 196; x < 248; x += 6) P.rect(x, 112, 1, 5, '#a88040'); P.rect(196, 117, 52, 2, '#a88040'); for (const x of [199, 241]) P.rect(x, 119, 4, 22, '#c09a50'); P.rect(203, 130, 38, 2, '#a88040'); P.rect(202, 109, 40, 3, '#c8506a'); for (let x = 204; x < 240; x += 6) P.rect(x, 109, 3, 3, '#ffd23f'); P.rect(224, 100, 9, 9, '#5f8fc8'); P.rect(226, 98, 5, 2, '#3f6fa8'); P.rect(233, 102, 3, 2, '#5f8fc8'); P.rect(214, 104, 5, 5, '#ffffff');
  // pot kaleng, keset, sandal
  for (const [x, c] of [[78, '#ff7a8c'], [98, '#4fc9b8'], [118, '#ffd23f'], [270, '#5f8fc8'], [294, '#ff8a3c']]) { plTanaman(P, x, 133, 11); P.rect(x - 7, 125, 14, 12, c); P.rect(x - 7, 125, 14, 2, hdLite(c, 0.4)); P.rect(x + 5, 127, 2, 10, hdDark(c, 0.2)); }
  P.rect(142, 134, 38, 7, '#8a5a8a'); P.rect(144, 136, 34, 3, '#b07ab0'); P.rect(186, 146, 9, 3, '#ff6b57'); P.rect(184, 151, 9, 3, '#ff6b57');
  if (malam) { plGelap(P, [[110, 62, 80], [160, 92, 74], [150, 140, 100]], []); for (let y = 30; y < 74; y++) for (let x = 0; x < 58; x++) if (x < 50 && y < 66 && (x * 7 + y * 13) % 211 === 0) P.px(x, y, '#ffffff'); P.rect(107, 42, 7, 4, '#fffbe0'); P.rect(88, 57, 26, 34, '#ffe08a'); for (let i = 1; i < 5; i++) P.rect(81 + i * 6.7, 57, 1, 34, '#8a6a4a'); P.rect(88, 73, 26, 1, '#8a6a4a'); }
}
function plTanahKosong(P) {                                     // tanah kosong di ujung gang: langit, pohon, dinding tetangga, tanah berumput
  slLangit(P, 118, '#74cbee', '#e8f8f4'); slAwan(P, 60, 24); slAwan(P, 210, 14, 1); slAwan(P, 286, 34);
  for (const [x, w, h, q] of [[-12, 70, 34, '#d8c4a4'], [250, 90, 40, '#c4d0dc'], [150, 56, 24, '#e4c8b8']]) { P.rect(x, 116 - h, w, h, q); for (let i = 0; i < 16; i++) P.rect(x + w / 2 - (i + 1) * (w / 2 + 5) / 16, 100 - h + i, (i + 1) * (w + 10) / 16, 1, i % 4 === 3 ? '#8a8494' : '#a49eae'); P.rect(x + w / 2 - 7, 122 - h, 14, 12, '#6a5a7a'); P.rect(x + w / 2 - 5, 124 - h, 10, 8, '#8fdcf0'); }
  for (let x = 0; x < 320; x++) P.rect(x, 104 - Math.round(Math.sin(x / 9) * 3 + Math.sin(x / 23) * 4), 1, 26, '#4aa868'); for (let x = 0; x < 320; x++) P.rect(x, 110 - Math.round(Math.sin(x / 7 + 2) * 3), 1, 18, '#38985a');
  slPohon(P, 24, 118, 17); slPohon(P, 226, 116, 20); slPohon(P, 306, 122, 15);
  P.rect(0, 118, 320, 62, '#c89a62'); P.noise(0, 118, 320, 62, '#c89a62', '#b88a54', 0.16, 5); P.noise(0, 118, 320, 62, '#c89a62', '#dcb27c', 0.06, 9); P.rect(0, 118, 320, 2, '#38985a');
  for (const [x, y] of [[12, 128], [70, 124], [118, 126], [196, 126], [250, 130], [300, 126], [20, 164], [286, 168]]) { P.ell(x, y, 11, 3, '#5cc070'); for (let i = -8; i <= 8; i += 4) P.rect(x + i, y - 6 + Math.abs(i) / 3, 2, 6, '#7ad48a'); }
}
function plDasarLubang(P) {                                     // irisan tanah: langit & rumput di atas, lubang di tengah x 104..216, lantai lubang di sambungan bawah (y ~201 sel)
  slLangit(P, 60, '#74cbee', '#e8f8f4'); slAwan(P, 96, 22); slAwan(P, 214, 34, 1); for (let x = 0; x < 320; x++) P.rect(x, 48 - Math.round(Math.sin(x / 11) * 4), 1, 14, '#4aa868');
  P.rect(0, 58, 320, 122, '#a8743f'); P.noise(0, 58, 320, 122, '#a8743f', '#98662f', 0.18, 5); P.noise(0, 58, 320, 122, '#a8743f', '#bc8850', 0.07, 9); P.rect(0, 58, 320, 5, '#5cc070'); for (let x = 0; x < 320; x += 5) P.rect(x, 63, 3, 2 + (x * 7) % 3, '#38985a');
  for (const [a, b, c] of [[82, 98, '#98662f'], [118, 132, '#8a5a2a'], [150, 180, '#7a4e26']]) for (let y = a; y < b; y++) for (let x = (y % 2); x < 320; x += 2) P.px(x, y, c);
  for (let y = 58; y < 180; y++) { const g = Math.round(Math.sin(y / 9) * 2 + Math.sin(y / 4)); P.rect(103 + g, y, 114 - g, 1, '#5a3820'); P.rect(107 + g, y, 105 - g, 1, hdMix('#6a4428', '#3a2214', (y - 58) / 122)); }
  for (let y = 60; y < 130; y++) { const w = Math.round(34 - (y - 60) * 0.2); for (let x = 160 - w; x < 160 + w; x++) if ((x + y) % 2 === 0) P.px(x, y, hdMix('#a8b8a8', '#4a2e1c', (y - 60) / 70)); }
  for (const [x, y, a] of [[84, 84, 6], [92, 128, 5], [230, 96, 7], [238, 150, 6], [78, 160, 7], [126, 96, 3], [196, 118, 4], [130, 150, 4], [188, 168, 3]]) { P.ell(x, y, a, a * 0.6, '#7a6a5a'); P.ell(x - 1, y - 1, a * 0.6, a * 0.3, '#a49484'); }
  for (const [x, y, n] of [[116, 64, 16], [204, 64, 13], [112, 110, 10]]) for (let i = 0; i < n; i++) P.rect(x + Math.sin(i / 2) * 3, y + i, 2, 1, '#c89a62');
  P.rect(224, 40, 3, 20, '#8b5a2b'); P.rect(210, 28, 32, 14, '#8b5a2b'); P.rect(211, 29, 30, 12, '#fff3d8'); slTeks(P, 'TAGIHAN', 226, 33, '#c81e44');
}
const PL_LATAR = { tanah_kosong: plTanahKosong, dasar_lubang: plDasarLubang, rumah_ibu: P => plRumahIbu(P), rumah_ibu_malam: P => plRumahIbu(P, true), konter: plKonter, bengkel: plBengkel, bank: plBank, rumah_baru: P => plRumahBaru(P), rumah_baru_malam: P => plRumahBaru(P, true) };
for (const [n, s] of [['reza', 'd'], ['arif', 'a']]) for (const [m, v] of [['b1', 1], ['b6', 6], ['t5', 't5']]) { PL_LATAR[`kamar_${n}_${m}`] = P => plKamar(P, s, v); PL_LATAR[`kamar_${n}_${m}_malam`] = P => plKamar(P, s, v, true); }

// ============================================================
//  ASET TAMBAHAN NASKAH (layar HP besar, selimut, struk panjang, berkas bank, panggung konser)
// ============================================================
const plTulis = (P, t, x, y, c, k = 1, b) => { BP_HURUF['%'] = ['#..#', '...#', '.##.', '#...', '#..#']; try { slTeks(P, t, x, y, c, k, b); } finally { delete BP_HURUF['%']; } };
const plTempel = (P, g, x0, y0, k = 1, klip) => g.forEach((r, y) => r.forEach((v, x) => { if (v) for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { const X = x0 + x * k + i, Y = y0 + y * k + j; if (!klip || (X >= klip[0] && X < klip[2] && Y >= klip[1] && Y < klip[3])) P.px(X, Y, v); } }));
const plLubangi = (P, f) => P.g.forEach((r, y) => r.forEach((v, x) => { r[x] = f(v, x, y); }));
Object.defineProperty(SL_LOOK, 'pl_penyanyi', { enumerable: false, value: { pl: true, umur: 'dewasa', S: '#f0b890', H: '#3a5ac8', rambut: 'belah', helai: '#8ab0ff', atas: 'kaos', T: '#ffffff', bawah: 'celana', B: '#2a2a40', alas: 'sepatu', panjang: true } });   // penyanyi rekaan di foto konser
const plSorot = (P, x0, y0, W, H, l) => { for (const [x, m, c] of l) for (let y = 0; y < H; y++) { const w = 2 + y * 0.2, X = x + y * m; for (let i = -w; i <= w; i++) { const a = Math.round(X + i); if (a >= 0 && a < W) P.px(x0 + a, y0 + y, hdMix(P.get(x0 + a, y0 + y) || '#241a50', c, 0.34 * (1 - y / H * 0.6))); } } };
const plMik = (P, x, y, k = 1) => { P.line(x, y, x + 9 * k, y + 16 * k, '#2b2f4a', 4 * k); P.ell(x, y, 5 * k, 5 * k, '#aab4c6'); P.ell(x - k, y - k, 2 * k, 2 * k, '#ffffff'); P.line(x - 3 * k, y + 2 * k, x + 4 * k, y - 2 * k, '#5a6478', k); };
// layar HP besar 100x170; bingkai: kuning (HP Reza) | abu (HP lama Arif) | biru (HP bekas Arif). Ruang isi 88x144 di (6, 12)
const PL_BINGKAI = { kuning: PL_HP, abu: PL_HP_ARIF, biru: '#5f86a8' }, PL_ISI = [6, 12, 94, 156];
function plLayar(P, bingkai, isi, retak) {
  const B = PL_BINGKAI[bingkai]; P.rect(3, 0, 94, 170, B); P.rect(0, 3, 100, 164, B); P.rect(1, 1, 98, 168, B); P.rect(0, 5, 2, 160, hdLite(B, 0.45)); P.rect(98, 5, 2, 160, hdDark(B, 0.25)); P.rect(4, 6, 92, 156, '#171a30');
  isi(P); P.ell(50, 9, 2, 1, '#4a5070'); P.rect(40, 159, 20, 1, '#8a94b0');
  if (retak) for (const l of [[94, 22, 80, 34], [80, 34, 84, 50], [80, 34, 64, 30], [84, 50, 94, 58], [84, 50, 74, 60], [6, 140, 18, 132], [18, 132, 24, 142], [18, 132, 14, 120]].slice(0, retak > 1 ? 8 : 3)) P.line(...l, retak > 1 || P.get(12, 140) === '#f4f1fa' ? '#5a6080' : '#e8f0fa');
}
const plStatus = (P, t, c = '#ffffff') => { P.rect(6, 12, 88, 13, 'rgba(10,12,40,0.45)'); plTulis(P, t, 50, 16, c); };
function plFotoBening(P) {                                      // foto Reza: penyanyi sangat dekat dan tajam sampai keringatnya terlihat
  for (let y = 12; y < 156; y++) P.rect(6, y, 88, 1, hdMix('#2a1a68', '#c03a8a', (y - 12) / 144)); plSorot(P, 6, 12, 88, 144, [[14, 0.25, '#ffe07a'], [74, -0.3, '#6fe0ff']]);
  for (const [x, y] of [[14, 32], [84, 38], [22, 52], [78, 60], [88, 78], [12, 74]]) { P.rect(x - 2, y, 5, 1, '#ffffff'); P.rect(x, y - 2, 1, 5, '#ffffff'); }
  plTempel(P, slWajah('pl_penyanyi', 'senang'), 6, 34, 2, PL_ISI); plMik(P, 38, 122, 2);
  for (const [x, y] of [[24, 72], [72, 66], [78, 88], [20, 94]]) { P.rect(x, y - 3, 2, 3, SL_AIR); P.ell(x + 1, y + 1, 2, 2, SL_AIR); P.rect(x, y, 1, 2, '#ffffff'); }
  P.rect(6, 143, 88, 13, '#ffffff'); plHati(P, 15, 148, 4, '#ff4f6f'); plTulis(P, 'KONSER!', 56, 147, '#4a1f6a');
}
function plFotoJemuran(P) {                                     // foto Arif: buram kotak-kotak, penyanyinya seperti baju di tali jemuran
  const Q = hdPainter(44, 72); for (let y = 0; y < 72; y++) Q.rect(0, y, 44, 1, hdMix('#3a2a5a', '#7a4a78', y / 72)); plSorot(Q, 0, 0, 44, 72, [[8, 0.25, '#ffe07a'], [36, -0.3, '#6fe0ff']]);
  for (let x = 0; x < 44; x++) Q.rect(x, 18 + Math.round(Math.sin(x / 43 * 3.14) * 4), 1, 1, '#e8dcc8');
  const baju = (x, y, c, w) => { Q.rect(x - w, y, w * 2 + 1, 17, c); Q.rect(x - w - 3, y + 1, 3, 7, c); Q.rect(x + w + 1, y + 1, 3, 7, c); Q.rect(x + w - 1, y, 2, 17, hdDark(c, 0.18)); Q.rect(x - 1, y, 3, 2, hdDark(c, 0.35)); for (const q of [-w, w]) Q.rect(x + q, y - 2, 1, 3, '#ffd23f'); };
  baju(9, 21, '#7cc4b8', 3); baju(35, 21, '#d8b070', 3); baju(22, 23, '#f4f0ff', 5); Q.rect(18, 41, 3, 9, '#4a4a70'); Q.rect(24, 41, 3, 9, '#4a4a70'); Q.rect(30, 30, 1, 25, '#2b2f4a'); Q.ell(30, 29, 1, 1, '#c8d0e0');
  for (let x = 0; x < 44; x += 5) { Q.ell(x + 1, 62 + (x % 3), 2, 3, '#1f1838'); Q.rect(x, 64, 5, 8, '#1f1838'); }
  for (let y = 0; y < 72; y += 2) for (let x = 0; x < 44; x += 2) { const c = hdMix(Q.g[y][x], Q.g[Math.min(71, y + 1)][Math.min(43, x + 1)], 0.5), d = hdMix(c, '#8a7a98', 0.16 + ((x * 7 + y * 5) % 9) / 90); P.rect(6 + x * 2, 12 + y * 2, 4, 4, d); }
  P.rect(6, 143, 88, 13, '#e4e0ec'); plTulis(P, 'KONSER?', 50, 147, '#5a5470');
}
function plKontak(P, tahap) {                                   // daftar kontak: 0 semua, 1 yang lain memudar, 2 tinggal IBU
  P.rect(6, 12, 88, 144, '#f4f1fa'); P.rect(6, 12, 88, 17, '#4a4a78'); plTulis(P, 'KONTAK', 50, 18, '#ffffff');
  if (tahap === 2) { P.ell(50, 74, 21, 21, '#ffe3a8'); P.ell(50, 74, 18, 18, '#f5b83c'); P.ell(50, 76, 11, 11, '#efb98c'); P.rect(44, 74, 3, 3, PL_K); P.rect(54, 74, 3, 3, PL_K); P.rect(47, 81, 7, 1, PL_K); P.px(46, 80, PL_K); P.px(54, 80, PL_K); P.ell(43, 79, 2, 1, '#f08a7a'); P.ell(58, 79, 2, 1, '#f08a7a'); plTulis(P, 'IBU', 50.5, 103, '#5a2c54', 3); P.ell(50, 137, 9, 9, '#2fb070'); P.line(46, 133, 53, 140, '#ffffff', 2); P.rect(45, 132, 4, 3, '#ffffff'); P.rect(52, 139, 4, 3, '#ffffff'); return; }
  [['BOS', '#5f8fc8'], ['BU KOS', '#e88a3a'], ['GRUP KONSER', '#9a6ac0'], ['MANTAN', '#ff9ab0'], ['IBU', '#f5b83c']].forEach(([t, c], i) => { const y = 33 + i * 24, pudar = tahap === 1 && t !== 'IBU', w = (a, k) => pudar ? hdMix(a, '#f4f1fa', k) : a; if (t === 'IBU' && tahap) P.rect(6, y - 2, 88, 24, '#fff3c8'); P.ell(18, y + 9, 7, 7, w(c, 0.72)); P.ell(18, y + 7, 3, 3, w('#fff3e0', 0.5)); P.rect(14, y + 11, 9, 3, w('#fff3e0', 0.5)); bpTulisKiri(P, t, 30, y + 7, w('#3a3458', 0.7)); P.rect(28, y + 21, 62, 1, '#dcd6ea'); if (pudar) P.line(10, y + 16, 25, y + 2, '#e07a88', 1); });
}
const bpTulisKiri = (P, t, x, y, c, k = 1) => plTulis(P, t, x + Math.floor(bpLebar(t, k) / 2) + 0.5, y, c, k);
const PL_SELIMUT = ['#ff9ab0', '#ffc4d0', '#e0708a'];            // sama dengan selimut kasur Reza
function plSelimut(P, o = {}) {                                 // gundukan: Reza bersembunyi, dua sepatu hijau keluar. intip = sepasang mata di celah; f = getaran
  const f = o.f || 0, by = 45; if (!o.tanpaKaki) for (const [x, y] of [[99, by - 9], [106, by - 1]]) { P.rect(x - 14, y - 5, 16, 6, '#5f8fc8'); P.rect(x - 14, y - 5, 16, 1, '#8fb4e4'); P.rect(x, y - 12, 7, 13, '#c8f03a'); P.rect(x + 1, y - 13, 5, 1, '#c8f03a'); P.rect(x + 7, y - 13, 2, 14, '#ffffff'); P.rect(x + 1, y - 7, 5, 2, '#ff5f73'); }
  const kubah = (x, c, r, h) => Math.abs(x - c) < r ? h * (1 - Math.abs((x - c) / r) ** 2.4) : 0, atas = x => by - Math.max(kubah(x, 28, 24, 37), kubah(x, 60, 32, 27), kubah(x, 82, 12, 15), 3) + (Math.floor(x / 5) + f) % 2;
  for (let x = 4; x < 93; x++) { const y0 = Math.round(atas(x)), g = Math.floor((x + Math.sin(x / 9) * 3) / 9) % 2; for (let y = y0; y <= by; y++) { const t = (y - y0) / Math.max(1, by - y0); P.px(x, y, y - y0 < 2 ? '#ffe4ea' : t > 0.82 ? PL_SELIMUT[2] : g ? PL_SELIMUT[1] : PL_SELIMUT[0]); } }
  for (const [a, b, c, d] of [[46, 22, 49, 40], [72, 26, 70, 40], [14, 26, 11, 40]]) P.line(a, b, c, d, PL_SELIMUT[2]);
  if (o.intip) { P.ell(28, 27, 12, 6, PL_K); for (const x of [23, 33]) { P.ell(x, 27, 3, 3, '#ffffff'); P.rect(x, 27, 2, 2, PL_K); } }
}
function plTombolKasur(f) {                                      // Tombol memenuhi kasur: bertopi tidur, berselimut, dua tangan memegang tepi selimut
  const P = hdPainter(140, 122), T = plTombol('lemari', 'tidur'), n = f ? 1 : 0; P.rect(6, 58, 128, 34, '#dfe6f4'); P.rect(3, 62, 134, 26, '#dfe6f4'); P.rect(6, 58, 128, 5, '#ffffff');
  T.g.forEach((r, y) => { if (y > 74) return; r.forEach((v, x) => { if (v && x > 18 && x < 122) P.px(x, y + 14 - n, v); }); });
  P.line(82, 23 - n, 112, 12, '#6a4a9a', 9); P.line(106, 14, 122, 30, '#6a4a9a', 7); P.line(88, 20 - n, 110, 11, '#8a6ac0', 3); P.ell(125, 37, 6, 6, '#fff3d8'); for (let i = 0; i < 40; i++) P.rect(54 + i, 24 - Math.round(Math.sin(i / 39 * 3.14) * 9) - n + Math.round(i * 0.06), 1, 7, '#fff3d8'); for (let i = 4; i < 38; i++) { const y = 24 - Math.round(Math.sin(i / 39 * 3.14) * 9) - n, h = Math.round(Math.sin(i / 39 * 3.14) * 9) + 2; P.rect(54 + i, y - h, 1, h, i < 10 ? '#8a6ac0' : '#6a4a9a'); }
  for (let x = 2; x < 138; x++) { const y0 = 86 - n + Math.round(Math.sin(x / 11) * 1.6 + Math.abs(x - 70) * 0.05), g = Math.floor(x / 12) % 2; for (let y = y0; y < 121; y++) P.px(x, y, y - y0 < 5 ? '#ffffff' : y - y0 === 5 ? '#d8c0cc' : y > 116 ? PL_SELIMUT[2] : g ? PL_SELIMUT[1] : PL_SELIMUT[0]); } for (const x of [30, 62, 98, 118]) P.line(x, 96, x + (x < 70 ? -4 : 4), 116, PL_SELIMUT[2]);
  for (const x of [34, 106]) { P.ell(x, 87 - n, 8, 7, '#d8c8a8'); P.ell(x, 86 - n, 8, 6, '#fff3d8'); for (const q of [-3, 1]) P.rect(x + q, 86 - n, 1, 5, '#c9a878'); }
  plTulis(P, 'Z', 128, 4 + n, '#ffffff', 2); P.outline(PL_K); return P;
}
function plStrukLantai(P, W, f) {                               // struk tergelar di lantai, gulungannya terus berjalan ke kanan
  const xr = W - 17; for (let x = 0; x < xr; x++) { const g = Math.round(Math.sin(x / 13) * 1.2); P.rect(x, 17 + g, 1, 12, '#ffffff'); P.rect(x, 28 + g, 1, 1, '#c8d0e0'); if (x > 5) { if (x % 8 < 2) P.rect(x, 19 + g, 1, 4 + (x * 7) % 4, '#8a94a8'); if (x % 8 === 4) P.rect(x, 20 + g, 1, 7, x % 5 ? '#4a5266' : '#e43b44'); } }
  for (let y = 0; y < 12; y += 3) P.rect(0, 17 + y, 2, 2, null); P.ell(xr, 17, 14, 13, '#ffffff'); P.ell(xr + 3, 17, 11, 12, '#e8edf6'); P.ell(xr, 17, 10, 9, '#ffffff'); for (const r of [10, 6]) for (let a = 0; a < 60; a++) P.px(xr + Math.cos(a / 60 * 6.283) * r, 17 + Math.sin(a / 60 * 6.283) * (r - 1), '#a8b2c8'); P.ell(xr + (f ? 2 : -1), 17 + (f ? 1 : -1), 2, 2, '#c81e44');
}
function plKalenderBesar(P, telat, rapi, judul = 'TANGGAL BAYAR') {
  P.rect(0, 6, 104, 100, '#ffffff'); P.rect(103, 6, 1, 100, '#d4dbe8'); P.rect(0, 6, 104, 18, '#7a4a86'); plTulis(P, judul, 52, 13, '#ffffff'); for (const x of [18, 50, 82]) { P.rect(x, 0, 4, 11, '#8a94a8'); P.rect(x, 0, 1, 11, '#d8dce4'); }
  const U = [2, 9, 4, 16, 11, 20, 6, 18, 23, 13, 0, 25, 8, 15, 21]; for (let n = 0; n < 35; n++) { const x = 4 + (n % 7) * 14, y = 28 + Math.floor(n / 7) * 15, t = U.indexOf(n), T = t >= 0 && t < telat, H = rapi && n > 26; P.rect(x, y, 12, 12, H ? '#d8f4e0' : T ? '#ffe0dc' : '#e8ecf5'); if (T) { for (let a = 0; a < 40; a++) P.rect(x + 5 + Math.cos(a / 40 * 6.283) * 5, y + 5 + Math.sin(a / 40 * 6.283) * 5, 2, 2, '#e43b44'); } else if (H) { P.line(x + 2, y + 6, x + 5, y + 8, '#1f9a5a', 2); P.line(x + 5, y + 8, x + 9, y + 3, '#1f9a5a', 2); } else P.rect(x + 4, y + 5, 4, 2, '#c0c8d8'); }
}
const plCentang = (P, x, y, c = '#1f9a5a') => { P.line(x, y + 4, x + 3, y + 7, c, 2); P.line(x + 3, y + 7, x + 9, y, c, 2); }, plSilang = (P, x, y, c = '#e43b44') => { P.line(x, y, x + 7, y + 7, c, 2); P.line(x + 7, y, x, y + 7, c, 2); };
const plBerkas = (P, baris) => { P.rect(0, 4, 80, 84, '#a86a3a'); P.rect(0, 4, 80, 2, '#d09058'); P.rect(4, 9, 72, 75, '#fffdf6'); P.rect(28, 0, 24, 9, '#aab4c6'); P.rect(28, 0, 24, 2, '#e8eef8'); baris.forEach(([t, ok], i) => { const y = 18 + i * 22; bpTulisKiri(P, t, 9, y + 3, '#3a3458'); P.rect(9, y + 12, 40, 1, '#d8d2c4'); (ok ? plCentang : plSilang)(P, 61, y + 1); }); };
const plNama = (P, W, t, c = '#5a2c54') => { P.rect(4, 19, 7, 6, '#6a4424'); P.rect(W - 11, 19, 7, 6, '#6a4424'); P.rect(0, 2, W, 18, '#8b5a2b'); P.rect(0, 2, W, 2, '#c08a50'); P.rect(3, 5, W - 6, 12, '#ffe9a8'); if (t) plTulis(P, t, W / 2, 9, c); for (const x of [5, W - 6]) P.px(x, 7, '#b8801a'); };
const plKoinTumpuk = (P, x, y, n) => { for (let i = 0; i < n; i++) { const Y = y - i * 4, X = x + [0, 1, 0, -1][i % 4]; P.ell(X, Y, 11, 3, '#b8801a'); P.rect(X - 11, Y - 2, 23, 2, '#dc9f24'); P.ell(X, Y - 2, 11, 3, '#ffd23f'); if (i === n - 1) { P.ell(X, Y - 2, 7, 1, '#ffe98a'); } else P.rect(X - 8, Y, 3, 1, '#ffe98a'); } };
const plBalok = (P, W, t, c) => { P.rect(0, 0, W, 44, c); P.rect(0, 0, W, 3, hdLite(c, 0.4)); P.rect(0, 41, W, 3, hdDark(c, 0.3)); P.rect(W - 3, 0, 3, 44, hdDark(c, 0.2)); plTulis(P, t, W / 2, 17, '#ffffff', 2, hdDark(c, 0.5)); };
const plStrukBesar = (P, W, H, isi) => { P.rect(0, 2, W, H - 5, '#ffffff'); for (let x = 0; x < W; x += 4) { P.rect(x, 0, 2, 2, '#ffffff'); P.rect(x, H - 3, 2, 3, '#ffffff'); } P.rect(W - 1, 2, 1, H - 5, '#d4dbe8'); if (isi) isi(P); };
const plTitik = (P, x0, x1, y) => { for (let x = x0; x < x1; x += 3) P.rect(x, y, 2, 1, '#8a94a8'); };
const plHPwarna = (P, mode, C, tambah) => { const Q = hdPainter(49, 82); plHP(Q, mode); const B = [PL_HP, '#d8ac34'].flatMap(b => [[b, C], [hdLite(b, 0.45), hdLite(C, 0.45)], [hdDark(b, 0.22), hdDark(C, 0.22)], [hdDark(b, 0.4), hdDark(C, 0.4)]]), m = Object.fromEntries(B); Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.px(x, y, (x < 3 || x > 44 || y < 4 || y > 77) && m[v] || v); })); if (tambah) tambah(P); };
const plJamHP = (P, jam, bg = '#3a5a78') => { P.rect(4, 5, 40, 72, bg); for (let y = 0; y < 72; y++) P.rect(4, 5 + y, 40, 1, hdMix('#4a7a98', '#a8c8c0', y / 72)); P.ell(24, 8, 2, 1, '#1f2440'); plTulis(P, jam, 24.5, 20, '#ffffff'); for (let i = 0; i < 4; i++) P.rect(10 + (i % 2) * 17, 42 + (i >> 1) * 15, 11, 10, ['#fff3d8', '#4fc9b8', '#e0a04a', '#c9d2e0'][i]); };
Object.assign(PL_PROP, {
  // --- HP besar
  layar_foto_bening: [100, 170, P => plLayar(P, 'kuning', plFotoBening)], layar_foto_bening_arif: [100, 170, P => plLayar(P, 'abu', plFotoBening)], layar_foto_jemuran: [100, 170, P => plLayar(P, 'abu', plFotoJemuran)],
  layar_kontak_0: [100, 170, P => plLayar(P, 'kuning', Q => plKontak(Q, 0), 1)], layar_kontak_1: [100, 170, P => plLayar(P, 'kuning', Q => plKontak(Q, 1), 1)], layar_kontak_ibu: [100, 170, P => plLayar(P, 'kuning', Q => plKontak(Q, 2), 1)],
  layar_goda: [100, 170, P => plLayar(P, 'abu', Q => { for (let y = 12; y < 156; y++) Q.rect(6, y, 88, 1, hdMix('#fff3d8', '#ffc8c0', (y - 12) / 144)); plStatus(Q, '02.00'); Q.rect(17, 33, 66, 30, '#ffffff'); plTulis(Q, 'HP BARU', 50, 38, '#4a1f6a'); plTulis(Q, 'CUMA...', 50, 50, '#c81e44'); plTempel(Q, plTombol('sedang', 'merayu').g, 13, 72, 1, PL_ISI); Q.rect(16, 139, 68, 12, '#1f9a5a'); plTulis(Q, 'PENCET AKU', 50, 143, '#ffffff'); })],
  layar_cicilan_akhir: [100, 170, P => plLayar(P, 'kuning', Q => { Q.rect(6, 12, 88, 144, '#fffaf0'); plTulis(Q, 'CICILAN', 50, 34, '#5a2c54', 2); plTulis(Q, 'TERAKHIR', 50, 50, '#5a2c54', 2); plTulis(Q, '400', 50, 72, '#c81e44', 4); plTulis(Q, 'RIBU', 50, 97, '#c81e44', 2); Q.rect(18, 118, 64, 20, '#1f9a5a'); Q.rect(18, 136, 64, 2, '#14703f'); plTulis(Q, 'BAYAR', 50.5, 123, '#ffffff', 2); }, 2)],
  // --- HP kecil
  hp_retak1: [49, 82, P => { plHP(P, 'baru'); for (const l of [[44, 14, 34, 22], [34, 22, 38, 34], [34, 22, 24, 20], [38, 34, 44, 38]]) P.line(...l, '#ffffff'); }],
  hp_telungkup: [82, 14, P => { P.rect(2, 3, 78, 9, PL_HP); P.rect(0, 5, 82, 5, PL_HP); P.rect(2, 3, 78, 2, hdLite(PL_HP, 0.45)); P.rect(2, 10, 78, 2, '#1f2440'); P.rect(8, 0, 18, 3, '#b8801a'); P.ell(13, 1, 2, 1, '#2b2f4a'); P.ell(21, 1, 2, 1, '#2b2f4a'); }],
  hp_arif: [49, 82, P => plHPwarna(P, 'baru', PL_HP_ARIF, Q => { plJamHP(Q, '02.00'); Q.line(38, 60, 43, 72, '#e8f0fa'); })], hp_bekas: [49, 82, P => plHPwarna(P, 'baru', '#5f86a8', Q => { plJamHP(Q, '18.00'); Q.rect(3, 1, 11, 4, '#e8d8b0'); Q.rect(36, 77, 10, 4, '#e8d8b0'); })], hp_bekas_mati: [49, 82, P => plHPwarna(P, 'baru', '#5f86a8', Q => { Q.rect(4, 5, 40, 72, '#14172a'); Q.line(8, 40, 20, 8, '#2a3052', 3); Q.rect(16, 34, 15, 9, '#4a5070'); Q.rect(17, 35, 13, 7, '#14172a'); Q.rect(31, 37, 2, 3, '#4a5070'); Q.rect(18, 36, 2, 5, '#ff5f73'); Q.rect(3, 1, 11, 4, '#e8d8b0'); Q.rect(36, 77, 10, 4, '#e8d8b0'); })],
  // --- selimut
  selimut_0: [118, 48, P => plSelimut(P, { f: 0 })], selimut_1: [118, 48, P => plSelimut(P, { f: 1 })], selimut_intip: [118, 48, P => plSelimut(P, { intip: true })],
  // --- uang & kertas
  amplop_putih: [56, 36, P => { P.rect(0, 0, 56, 36, '#fffdf6'); P.rect(0, 34, 56, 2, '#ddd2bc'); P.line(0, 0, 28, 19, '#cfc0a2', 2); P.line(55, 0, 28, 19, '#cfc0a2', 2); P.line(0, 35, 21, 17, '#e6dcc6'); P.line(55, 35, 34, 17, '#e6dcc6'); }],
  amplop_putih_isi: [56, 50, P => { for (const [x, y, c] of [[9, 4, '#e87a7a'], [6, 8, '#d85f68']]) { P.rect(x, y, 44, 24, c); P.rect(x + 3, y + 3, 38, 1, '#ffd0c8'); P.ell(x + 22, y + 9, 5, 5, '#ffd0c8'); } P.rect(0, 16, 56, 34, '#fffdf6'); P.rect(0, 48, 56, 2, '#ddd2bc'); for (let i = 0; i < 28; i++) P.rect(i, 14 + Math.round(i * 0.5), 1, 2, '#e6dcc6'); for (let i = 0; i < 28; i++) P.rect(55 - i, 14 + Math.round(i * 0.5), 1, 2, '#e6dcc6'); P.line(0, 49, 22, 31, '#e6dcc6'); P.line(55, 49, 33, 31, '#e6dcc6'); }],
  nota_3juta: [106, 106, P => { plStrukBesar(P, 106, 106, Q => { Q.rect(0, 2, 105, 17, '#3a3f56'); plTulis(Q, 'BENGKEL SEHAT', 53, 8, '#ffe98a'); [['MESIN'], ['OLI'], ['NASIB']].forEach(([t], i) => { bpTulisKiri(Q, t, 8, 27 + i * 11, '#4a5266'); Q.rect(76, 28 + i * 11, 21, 2, '#8a94a8'); }); plTitik(Q, 6, 100, 61); plTulis(Q, '3 JUTA', 53, 70, '#c81e44', 3); }); P.ell(92, 93, 5, 4, '#6a6478'); P.ell(84, 97, 2, 2, '#6a6478'); P.rect(8, 93, 36, 2, '#8a94a8'); }],
  struk_parkir: [40, 32, P => plStrukBesar(P, 40, 32, Q => { plTulis(Q, 'PARKIR', 20, 7, '#4a5266'); plTulis(Q, '2 RIBU', 20, 18, '#c81e44'); })],
  struk_andi: [82, 62, P => plStrukBesar(P, 82, 62, Q => { bpTulisKiri(Q, 'BAN 200 RIBU', 6, 8, '#3a3458'); plTitik(Q, 5, 77, 17); ['BUTUH', 'MUAT', 'PAS GAJIAN'].forEach((t, i) => { bpTulisKiri(Q, t, 6, 23 + i * 11, '#4a5266'); plCentang(Q, 65, 21 + i * 11); }); })],
  struk_mini: [16, 14, P => { P.rect(0, 0, 16, 14, '#ffffff'); P.rect(3, 3, 9, 2, '#8a94a8'); P.rect(3, 8, 6, 2, '#1f9a5a'); }],
  struk_rincian: [112, 150, P => plStrukBesar(P, 112, 150, Q => { plTulis(Q, 'LIMA TAHUN', 56, 8, '#5a2c54', 2); plTitik(Q, 6, 106, 23); [['BARANG AWAL', '9,7'], ['BELANJA LAGI', '26,3'], ['JAJAN', '2,7']].forEach(([t, n], i) => { bpTulisKiri(Q, t, 7, 30 + i * 12, '#4a5266'); bpTulisKiri(Q, n, 104 - bpLebar(n), 30 + i * 12, '#3a3458'); }); Q.rect(4, 67, 104, 40, '#ffe3dc'); ['BUNGA', 'BIAYA', 'DENDA'].forEach((t, i) => bpTulisKiri(Q, t, 7, 72 + i * 12, '#c81e44')); plTulis(Q, '21,3', 83, 80, '#c81e44', 3); plTitik(Q, 6, 106, 112); plTulis(Q, '60 JUTA', 56, 119, '#3a3458', 3); })],
  struk_kosong: [92, 150, P => plStrukBesar(P, 92, 150, Q => { plTulis(Q, 'STRUK', 46, 8, '#8a94a8', 2); plTitik(Q, 6, 86, 24); for (let i = 0; i < 7; i++) { Q.rect(8, 33 + i * 14, 30 + (i * 11) % 18, 3, '#dfe4ee'); Q.rect(68, 33 + i * 14, 16, 3, '#dfe4ee'); } plTulis(Q, '?', 46, 130, '#c81e44', 2); })],
  struk_lantai_1: [74, 32, P => plStrukLantai(P, 74, 0)], struk_lantai_2: [130, 32, P => plStrukLantai(P, 130, 1)], struk_lantai_3: [190, 32, P => plStrukLantai(P, 190, 0)], struk_lantai_4: [250, 32, P => plStrukLantai(P, 250, 1)],
  stempel_belum_lunas: [128, 26, P => plStempel(P, 'BELUM LUNAS', '#d8283c')], stempel_belum: [72, 26, P => plStempel(P, 'BELUM', '#d88a1a')],
  koin_tumpuk_1: [26, 16, P => plKoinTumpuk(P, 13, 12, 2)], koin_tumpuk_2: [26, 32, P => plKoinTumpuk(P, 13, 28, 6)], koin_tumpuk_3: [26, 64, P => plKoinTumpuk(P, 13, 60, 14)],
  // --- hitungan
  kotak_sisa: [104, 48, P => { P.rect(0, 0, 104, 48, '#1f8a80'); P.rect(0, 0, 104, 3, '#4fc9b8'); P.rect(0, 45, 104, 3, '#14605a'); P.rect(5, 7, 94, 34, '#e4faf4'); plTulis(P, 'SISA GAJI', 52, 11, '#1f8a80'); plTulis(P, '1 JUTA', 52, 22, '#14605a', 3); }],
  balok_12juta: [120, 44, P => plBalok(P, 120, '1,2 JUTA', '#e0405a')], balok_977: [96, 44, P => plBalok(P, 96, '977 RIBU', '#2f9a6a')],
  batang_gaji: [200, 40, P => { P.rect(0, 14, 200, 26, '#4a5a8a'); P.rect(2, 16, 196, 22, '#8fb0e0'); P.rect(2, 16, 196, 3, '#c8dcf8'); P.rect(2, 16, 47, 22, '#e0405a'); P.rect(2, 16, 47, 3, '#ff9aa8'); plTulis(P, '24%', 25.5, 23, '#ffffff', 2); for (let y = 8; y < 40; y += 4) P.rect(60, y, 2, 3, '#fff3d8'); P.rect(50, 0, 24, 9, '#fff3d8'); plTulis(P, '30%', 62, 2, '#5a2c54'); plTulis(P, 'GAJI 5 JUTA', 132, 23, '#24346a', 2); }],
  batang_gaji_potong: [200, 40, P => { P.rect(0, 14, 158, 26, '#5a5f74'); P.rect(2, 16, 154, 22, '#a8aec0'); plTulis(P, 'KOS + MAKAN 4 JUTA', 79, 24, '#3a3f56', 1); P.rect(162, 14, 38, 26, '#1f8a80'); P.rect(164, 16, 34, 22, '#4fc9b8'); plTulis(P, 'SISA', 181, 19, '#0f4a44'); plTulis(P, '1 JUTA', 181, 28, '#0f4a44'); }],
  sama_dengan: [30, 20, P => { for (const y of [0, 12]) { P.rect(0, y, 30, 8, '#ffd23f'); P.rect(0, y, 30, 2, '#ffe98a'); P.rect(0, y + 6, 30, 2, '#b8801a'); } }],
  chip_kunci: [70, 15, P => { P.rect(0, 0, 70, 15, '#1f8a80'); P.rect(0, 0, 70, 1, '#4fc9b8'); P.rect(0, 14, 70, 1, '#14605a'); plTulis(P, 'KUNCI RUMAH', 35, 5, '#ffffff'); }], chip_cicil: [78, 15, P => { P.rect(0, 0, 78, 15, '#e0405a'); P.rect(0, 0, 78, 1, '#ff9aa8'); P.rect(0, 14, 78, 1, '#a02840'); plTulis(P, 'MASIH DICICIL', 39, 5, '#ffffff'); }],
  silang: [30, 30, P => { P.line(2, 2, 23, 23, '#e43b44', 5); P.line(23, 2, 2, 23, '#e43b44', 5); }], centang: [34, 28, P => { P.line(1, 13, 10, 21, '#2fb070', 5); P.line(10, 21, 27, 2, '#2fb070', 5); }],
  // --- bank
  kalender_kosong: [104, 106, P => plKalenderBesar(P, 0)], kalender_telat_1: [104, 106, P => plKalenderBesar(P, 4)], kalender_telat_2: [104, 106, P => plKalenderBesar(P, 9)], kalender_telat_3: [104, 106, P => plKalenderBesar(P, 15)], kalender_rapi: [104, 106, P => plKalenderBesar(P, 15, true)],
  berkas_arif: [80, 88, P => plBerkas(P, [['GAJI', 1], ['CATATAN', 1], ['UANG MUKA', 1]])], berkas_reza: [80, 88, P => plBerkas(P, [['GAJI', 1], ['CATATAN', 0], ['UANG MUKA', 0]])],
  // --- papan nama
  papan_bendahara: [70, 25, P => plNama(P, 70, 'BENDAHARA')], papan_cuma: [48, 25, P => plNama(P, 48, 'CUMA', '#c81e44')], papan_tutup: [48, 27, P => { plNama(P, 48, ''); for (let x = 0; x < 48; x++) P.rect(x, 0, 1, 19 + Math.round(Math.sin(x / 3.2) * 2), x % 12 < 6 ? '#9a6ac0' : '#8a5ab0'); P.rect(0, 0, 48, 2, '#c8a0e8'); }],
  // --- benda
  ban: [46, 46, P => { P.ell(22, 23, 21, 21, '#26283a'); P.ell(22, 23, 17, 17, '#3a3f56'); P.ell(22, 23, 11, 11, '#c9d2e0'); P.ell(22, 23, 8, 8, '#6a7488'); for (let i = 0; i < 6; i++) P.line(22, 23, 22 + Math.cos(i * 1.047) * 9, 23 + Math.sin(i * 1.047) * 9, '#c9d2e0'); P.ell(22, 23, 2, 2, '#26283a'); P.line(36, 8, 43, 2, '#aab4c6', 2); P.rect(41, 0, 5, 3, '#dfe6f0'); P.line(31, 11, 36, 16, '#ff8a5a'); }],
  kardus_baru: [56, 44, P => { P.rect(0, 0, 56, 44, '#d0a066'); P.rect(0, 0, 56, 7, '#e4bc86'); P.rect(51, 7, 5, 37, '#a87a44'); P.rect(24, 0, 8, 44, '#f0d8a8'); P.rect(11, 18, 34, 13, '#fffdf2'); plTulis(P, 'BARU', 28.5, 22, '#c81e44'); }], kardus_cuma: [48, 36, P => { P.rect(0, 0, 48, 36, '#c8945a'); P.rect(0, 0, 48, 6, '#e0b078'); P.rect(43, 6, 5, 30, '#9a6c3a'); P.rect(20, 0, 8, 36, '#f0d8a8'); P.rect(8, 14, 32, 12, '#fffdf2'); plTulis(P, 'CUMA', 24.5, 18, '#c81e44'); }],
  monitor: [84, 66, P => { P.rect(0, 0, 84, 52, '#26283a'); P.rect(0, 0, 84, 2, '#5a6080'); for (let y = 0; y < 44; y++) P.rect(4, 4 + y, 76, 1, hdMix('#5a4ad8', '#c86ae8', y / 44)); P.ell(26, 20, 8, 8, '#ffd23f'); for (let x = 0; x < 76; x++) { const h = Math.round(12 + Math.sin(x / 11) * 6); P.rect(4 + x, 48 - h, 1, h, '#ff7ab8'); } P.rect(34, 52, 16, 9, '#3a3f56'); P.rect(24, 61, 36, 4, '#26283a'); }],
  lampu_meja: [44, 58, P => { P.ell(18, 54, 14, 3, '#3a3f56'); P.line(18, 53, 8, 30, '#ff8a3c', 3); P.line(8, 30, 26, 12, '#ff8a3c', 3); for (let i = 0; i < 12; i++) P.line(24 + i, 4 + i * 0.4, 20 + i * 1.8, 18 + i * 0.7, '#ff5f73', 2); P.ell(33, 23, 7, 3, '#fff3b0'); }],
  piring_kosong: [40, 14, P => { P.ell(20, 8, 19, 5, '#c9d2e0'); P.ell(20, 6, 19, 5, '#ffffff'); P.ell(20, 6, 13, 3, '#e4eaf4'); P.rect(16, 6, 2, 1, '#c89a5a'); P.rect(22, 7, 2, 1, '#e07a5a'); P.line(27, 8, 36, 1, '#aab4c6', 1); }],
  motor_terpal: [96, 62, P => { const M = hdPainter(92, 61), at = []; plMotor(M, '#ff5f73', false); for (let x = 0; x < 92; x++) { let y = 0; while (y < 60 && !M.g[y][x]) y++; at.push(y); } M.g.forEach((r, y) => r.forEach((v, x) => { if (v && y > 46) P.px(x + 2, y, v); })); for (let x = 0; x < 92; x++) { let a = 0, n = 0; for (let i = -11; i <= 11; i++) if (at[x + i] !== undefined && at[x + i] < 58) { a += at[x + i]; n++; } if (!n) continue; const y0 = Math.round(a / n) - 1, y1 = 50 + Math.round(Math.sin(x / 4) * 1.6); for (let y = y0; y < y1; y++) P.px(x + 2, y, y - y0 < 2 ? '#a8b8d8' : y > y1 - 3 ? '#4f608a' : (x + Math.floor(y / 5)) % 17 < 2 ? '#5a6c98' : '#7688b0'); } }],
});
function plKonser(P) {                                          // panggung konser (kenangan Bab 4 dan 11): sorot lampu, penyanyi kecil di tengah, tangan penonton
  for (let y = 0; y < 180; y++) P.rect(0, y, 320, 1, hdMix('#1a1448', '#6a2a7a', Math.min(1, y / 130))); plSorot(P, 0, 20, 320, 94, [[40, 0.7, '#ffe07a'], [100, 0.35, '#ff7ab8'], [220, -0.35, '#6fe0ff'], [282, -0.7, '#ffe07a']]);
  P.rect(0, 8, 320, 5, '#2b2f4a'); for (let x = 0; x < 320; x += 10) P.line(x, 8, x + 5, 12, '#5a6080'); for (const x of [40, 100, 160, 220, 282]) { P.rect(x - 7, 11, 14, 8, '#14172a'); P.ell(x, 20, 5, 2, '#fff8d8'); }
  P.rect(96, 26, 128, 60, '#14172a'); P.rect(99, 29, 122, 54, '#3a2a8a'); for (let i = 0; i < 12; i++) { const h = 8 + (i * 17) % 32; P.rect(104 + i * 10, 82 - h, 6, h, ['#ff5f93', '#ffd23f', '#4fc9f8'][i % 3]); } plTulis(P, 'KONSER GALAU', 160, 34, '#ffffff', 2, '#14172a');
  for (const x of [18, 262]) { P.rect(x, 52, 40, 62, '#14172a'); for (const y of [66, 94]) { P.ell(x + 20, y, 13, 12, '#3a3f56'); P.ell(x + 20, y, 6, 6, '#1f2440'); } }
  P.rect(0, 112, 320, 5, '#c86ae8'); P.rect(0, 114, 320, 16, '#2a1c56'); for (let x = 6; x < 320; x += 22) P.rect(x, 120, 12, 2, '#ffd23f');
  const s = slRakit('pl_penyanyi', 'pl_pamer', 'senang', { pose: { benda: null }, w: 41, h: 48 }); plTempel(P, s, 140, 64, 1); P.line(172, 82, 173, 90, '#2b2f4a', 2); P.ell(172, 79, 3, 3, '#c9d2e0'); P.px(171, 78, '#ffffff');
  bpLantai(P, 130, '#3a2a68', '#33245e'); for (let i = 0; i < 26; i++) { const x = 4 + i * 12.6, y = 126 + (i * 7) % 6; P.ell(x, y, 5, 5, '#120e30'); P.rect(x - 6, y + 5, 13, 9, '#120e30'); if (i % 3 !== 1) { P.rect(x + 5, y - 13, 2, 15, '#120e30'); P.ell(x + 6, y - 14, 2, 2, '#120e30'); } if (i % 5 === 2) { P.rect(x + 4, y - 19, 5, 7, '#8fe0ff'); } }
}
PL_LATAR.konser = plKonser;
const plLumpur = g => { g.forEach((r, y) => r.forEach((v, x) => { if (!v || v === PL_K || y < 6 || (y > g.length * 0.24 && y < g.length * 0.56 && Math.abs(x - g[0].length / 2) < 9)) return; const n = Math.sin(x * 0.9 + y * 0.35) + Math.sin(y * 0.8 - x * 0.45); if (n > (y > g.length * 0.55 ? 0.75 : 1.3)) r[x] = (x + y) % 5 ? '#8a5a34' : '#b07a4a'; })); return g; };
function plTambahan({ pasang, jalan, dariP, R, F }) {
  [...Object.keys(PL_TOMBOL)].forEach(u => PL_MOOD2.forEach(m => dariP(`pl_tombol_${u}_${m}`, plTombol(u, m)))); [0, 1].forEach(f => dariP(`pl_tombol_kasur_${f}`, plTombolKasur(f)));
  { const P = plTombol('imut', 'ramah'); const A = P.g.map(r => r.slice()), luar = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !(A[y + b] || [])[x + a]); plLubangi(P, (v, x, y) => v && (v === PL_K ? (luar(x, y) ? '#1c0a20' : '#4a1638') : ['#fff3d8', hdDark('#fff3d8', 0.22)].includes(v) ? (y > 14 && x > 10 && x < 30 ? '#4a1638' : '#a8485a') : '#4a1638')); dariP('pl_tombol_imut_siluet', P); }
  [0, 1, 2, 3].forEach(i => pasang(`pl_celengan_${i}_belakang`, plCelengan({ isi: i, muka: 'belakang' }))); ['biasa', 'bangga', 'kaget'].forEach(m => pasang(`pl_celengan_cuma_${m}`, plCelengan({ isi: 0, muka: m, ekor: '#ff5f73' })));
  { const g = plCelengan({ isi: 2, muka: 'curiga' }); const b = g.findIndex(r => r.filter(v => v === '#ffffff').length > 4); pasang('pl_celengan_mata', g.map((r, y) => r.map((v, x) => (y >= b && y <= b + 2 && (v === '#ffffff' || (v === PL_K && (r[x + 1] === '#ffffff' || r[x + 2] === '#ffffff' || r[x - 1] === '#ffffff'))) ? v : null)))); }
  for (const k of ['reza', 'reza5', 'arif', 'arif5']) {
    const n = `pl_${k}`; for (const ex of ['tidur', 'lega', 'senang']) pasang(`${n}_tidur${ex === 'tidur' ? '' : `_${ex}`}`, plTelentang(n, ex, { tidur: true })); for (const ex of ['tidur', 'lega', 'senang']) pasang(`${n}_tidur_malam${ex === 'tidur' ? '' : `_${ex}`}`, plTelentang(n, ex, { tidur: true, malam: true })); pasang(`${n}_meringkuk`, plTelentang(n, 'tidur', { tidur: true, ringkuk: true, bantal: false }));
    jalan(`${n}_belakang_jalan`, F.map(f => R(k, ['diam', 'jalan1', 'jalan2'][f], null, { balik: true }))); jalan(`${n}_dorong`, [0, 0, 1].map((f, i) => R(k, `pl_dorong${f}`, 'lega', { w: 57 })));
  }
  for (const k of ['reza', 'reza5']) { pasang(`pl_${k}_amplop`, R(k, 'pl_putih', 'malu')); pasang(`pl_${k}_amplop_lega`, R(k, 'pl_putih', 'lega')); }
  for (const ex of ['malu', 'panik', 'senang', 'pasrah']) pasang(`pl_reza5_peluk_hp${ex === 'malu' ? '' : `_${ex}`}`, R('reza5', 'pl_peluk', ex));
  jalan('pl_reza_bawa_sekop', F.map(f => R('reza', ['diam', 'jalan1', 'jalan2'][f], 'senang', { w: 57, h: 52, pose: { benda: 'pl_sekop_bahu', R: [[9, 6], [5, 8]], atas: true } })));
  pasang('pl_reza_lumpur', plLumpur(R('reza', 'pl_malu', 'malu', { h: 50 }))); pasang('pl_reza_lumpur_ditarik', plLumpur(R('reza', 'pl_ditarik', 'panik', { w: 57 }))); pasang('pl_arif_tarik', R('arif', 'pl_tarik', 'panik', { w: 57 }));
  pasang('pl_reza5_celengan', R('reza5', 'pl_celengan', 'senang', { w: 57, h: 52, ekor: '#ff5f73' })); pasang('pl_arif5_celengan', R('arif5', 'pl_celengan', 'senang', { w: 57, h: 52 }));
}

// ============================================================
//  PENDAFTARAN TEKSTUR
// ============================================================
const PL_DUDUK = {
  lantai: { turun: 3, hadap: 3, kL: [[6.5, 0.5], [7, 3], 'd'], kR: [[8, 0.8], [8.5, 3], 'd'], rokDuduk: [[-6.6, -2], [6, -2], [9.4, -1], [11.4, 1.4], [12, 'b'], [-7, 'b']], rokKaki: [9, 11] },
  kasur:  { turun: -4, hadap: 3, kL: [[5.6, 0.4], [4.6, 8], 'd'], kR: [[7.4, 0.8], [8.4, 7], 'd'], rokDuduk: [[-6.6, -2], [6, -2], [9.4, -1.4], [11, 0.6], [11.4, 6.6], [4.4, 6.6], [3.6, 3.4], [-6.6, 3]], rokKaki: [5.4, 8.4] },
  kursi:  { turun: -3, hadap: 3, kL: [[5.6, 0.2], [5.6, 7], 'd'], kR: [[7, 0.6], [7, 8], 'd'], rokDuduk: [[-6.6, -2], [6, -2], [8.6, -1.4], [10.2, 0.6], [10.6, 'b'], [3.6, 'b'], [3, 3.4], [-6.6, 3]], rokKaki: [4.6, 7.6] },
};
const PL_POSE_EKS = { senang: 'senang', tergoda: 'pl_tergoda', panik: 'panik', malu: 'pl_malu', lega: 'pl_lega', nangis: 'pl_nangis', iri: 'diam', pasrah: 'lelah', lelah: 'lelah' };
function buildPaylaterTextures(scene) {
  if (typeof makeTokohHD !== 'function' || typeof bpAlat !== 'function' || scene.textures.exists('pl_reza_senang')) return;
  const ada = k => scene.textures.exists(k);
  const kanvas = g => { const c = document.createElement('canvas'); c.width = g[0].length; c.height = g.length; const x = c.getContext('2d'); g.forEach((r, yy) => r.forEach((v, xx) => { if (v) { x.fillStyle = v; x.fillRect(xx, yy, 1, 1); } })); return c; };
  const add = (k, cv, w = cv.width, h = cv.height) => { if (ada(k)) return; const t = scene.textures.createCanvas(k, w, h), c = t.getContext(); c.imageSmoothingEnabled = false; c.drawImage(cv, 0, 0, w, h); t.refresh(); };
  const kecil = (k, cv) => add(k, cv, Math.max(1, Math.round(cv.width * HD_SCALE)), Math.max(1, Math.round(cv.height * HD_SCALE)));
  const pasang = (k, g) => { const cv = kanvas(g); add(`${k}_hd`, cv); kecil(k, cv); };
  const jalan = (n, frames) => { if (!CHARACTERS[n]) CHARACTERS[n] = { body: CAT_BODY, legs: CAT_LEGS, colors: {} }; frames.forEach((g, i) => { const cv = kanvas(g); add(`${n}_hd_${i}`, cv); kecil(`${n}_${i}`, cv); }); if (!scene.anims.exists(`${n}_walk`)) scene.anims.create({ key: `${n}_walk`, frames: [1, 0, 2, 0].map(i => ({ key: `${n}_${i}` })), frameRate: 8, repeat: -1 }); };
  const F = [0, 1, 2], P0 = ['diam', 'jalan1', 'jalan2'], R = (k, p, ex, o) => slRakit(`pl_${k}`, p, ex, { w: 41, h: 48, ...o });
  Object.keys(PL_LOOK).forEach(k => {
    const n = `pl_${k}`, utama = /^(reza|arif)/.test(k);
    jalan(n, F.map(f => R(k, P0[f], null))); 
    if (!utama) { [null, 'senang', 'panik', 'lega', 'pasrah'].forEach(ex => { const a = ex ? `_${ex}` : '', p = ex ? PL_POSE_EKS[ex] : 'pl_samping', L0 = { L: [[-6, 5], [-3, 8]], R: [[7, 5], [9, 7]], hy: 1 };
      Object.entries(PL_DUDUK).forEach(([t, kaki]) => pasang(`${n}_duduk${t === 'lantai' ? '' : `_${t}`}${a}`, R(k, p, ex, { h: 50, pose: { ...kaki, ...(ex === 'pasrah' ? L0 : {}) } }))); pasang(`${n}_duduk_meja${a}`, R(k, ex ? p : 'diam', ex, { duduk: true })); }); }
    (utama ? [...PL_EKS, 'iri', 'pasrah', 'lelah'] : ['senang', 'panik', 'lega', 'pasrah']).forEach(ex => { pasang(`${n}_${ex}`, R(k, PL_POSE_EKS[ex], ex));  });
    (utama ? [...PL_EKS, 'iri', 'pasrah', 'biasa'] : ['biasa', 'senang', 'panik', 'lega']).forEach(ex => add(`${n}_face_${ex}`, kanvas(plWajah(n, ex === 'nangis' ? 'nangis_lucu' : ex))));
    if (!utama) return;
    jalan(`${n}_samping`, F.map(f => R(k, ['pl_samping', 'jalan1', 'jalan2'][f], null, f ? { pose: { hadap: 3 } } : {}))); jalan(`${n}_sorak`, F.map(f => R(k, 'sorak', 'senang', { h: 58, lift: [4, 9, 6][f] })));
    const hp = /arif/.test(k) ? PL_HP_ARIF : PL_HP; [['', null], ['_senang', 'senang'], ['_tergoda', 'tergoda'], ['_panik', 'panik']].forEach(([a, ex]) => { pasang(`${n}_hp${a}`, R(k, 'pl_hp', ex, { hp }));  });
    // duduk menyamping: lantai (telapak rata), kasur (kaki menggantung), kursi (lutut siku). _duduk_meja = tampak depan, hanya di balik meja
    Object.entries(PL_DUDUK).forEach(([t, kaki]) => { const a = t === 'lantai' ? '_duduk' : `_duduk_${t}`, L0 = t === 'lantai' ? [[-7, 5], [-8, 9]] : [[-7, 4], [-8, 8]];
      const ps = [['', 'pl_samping', null, {}], ['_senang', 'senang', 'senang', {}], ['_tergoda', 'pl_tergoda', 'tergoda', {}], ['_panik', 'panik', 'panik', {}], ['_malu', 'pl_malu', 'malu', {}], ['_lega', 'pl_lega', 'lega', {}], ['_nangis', 'pl_nangis', 'nangis', {}], ['_iri', 'pl_samping', 'iri', {}], ['_pasrah', 'pl_samping', 'pasrah', { L: L0, R: [[7, 5], [10, 8]], hy: 1 }], ['_lelah', 'pl_samping', 'lelah', { L: L0, R: [[7, 5], [10, 8]], hy: 2, hx: 1 }], ['_hp', 'pl_hp', null, {}], ['_hp_senang', 'pl_hp', 'senang', {}], ['_hp_tergoda', 'pl_hp', 'tergoda', {}], ['_hp_panik', 'pl_hp', 'panik', {}]];
      ps.forEach(([e, p, ex, q]) => pasang(`${n}${a}${e}`, R(k, p, ex, { hp, h: 50, pose: { ...kaki, ...q } }))); });
    [null, 'senang', 'malu', 'panik', 'lega'].forEach(ex => pasang(`${n}_duduk_meja${ex ? `_${ex}` : ''}`, R(k, ex ? PL_POSE_EKS[ex] : 'diam', ex, { duduk: true })));
    [['', 'diam'], ['_garuk', 'pl_malu'], ['_senang', 'senang'], ['_panik', 'panik']].forEach(([a, p]) => pasang(`${n}_belakang${a}`, R(k, p, null, { balik: true, ...(p === 'diam' ? {} : { pose: { atas: false, hx: 0 } }) })));
    ['senang', 'tergoda', 'panik', 'malu', 'lega', 'nangis', 'iri', 'lelah'].forEach(ex => { const q = { retak: k === 'reza5' }; pasang(`${n}_rebahan_${ex}`, plRebahan(n, ex, q)); pasang(`${n}_telentang_${ex}`, plTelentang(n, ex, q)); pasang(`${n}_telentang_malam_${ex}`, plTelentang(n, ex, { ...q, malam: true })); });   // _malam = bantal redup untuk kamar gelap
    [['', 'panik'], ['_lega', 'lega']].forEach(([a, ex]) => pasang(`${n}_dompet${a}`, R(k, 'pl_dompet', ex)));
  });
  jalan('pl_reza_gali', F.map(f => R('reza', `pl_gali${f}`, 'panik', { w: 65, h: 56 }))); jalan('pl_reza5_gali', F.map(f => R('reza5', `pl_gali${f}`, 'lelah', { w: 65, h: 56 })));
  [['reza', 'pamer', 'senang'], ['reza', 'belanja', 'senang'], ['reza', 'minta', 'malu'], ['reza5', 'minta', 'malu'], ['arif', 'celengan', 'senang'], ['arif5', 'kunci', 'senang'], ['ibu', 'amplop', 'senang'], ['ibu', 'telepon', null], ['ibu', 'telepon', 'panik', 1], ['bukos', 'buku', null], ['bukos', 'buku', 'teriak', 1], ['bukos', 'buku', 'senang', 1], ['bank', 'stempel', 'senang'], ['bank', 'berkas', null], ['montir', 'pas', 'senang'], ['montir', 'lap', 'pasrah']].forEach(([k, p, ex, a]) => pasang(`pl_${k}_${p}${a ? `_${ex}` : ''}`, R(k, `pl_${p}`, ex, { w: 57, h: 52 })));
  const dariP = (k, P) => { P.toTexture(scene, `${k}_hd`); kecil(k, scene.textures.get(`${k}_hd`).getSourceImage()); };
  Object.keys(PL_TOMBOL).forEach(u => PL_MOOD.forEach(m => dariP(`pl_tombol_${u}_${m}`, plTombol(u, m))));
  [0, 1, 2, 3].forEach(i => ['biasa', 'curiga', 'bangga', 'kaget'].forEach(m => pasang(`pl_celengan_${i}_${m}`, plCelengan({ isi: i, muka: m })))); pasang('pl_celengan_pecah', plCelenganPecah());
  Object.entries(PL_PROP).forEach(([k, [w, h, d]]) => { const Q = hdPainter(w, h), P = hdPainter(w + 2, h + 2); d(Q); Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.g[y + 1][x + 1] = v; })); P.outline(); dariP(`pl_${k}`, P); }); PL_STIKER_NAMA.forEach(k => dariP(`pl_stiker_${k}`, plStiker(k)));
  plTambahan({ pasang, jalan, dariP, R, F });
  if (typeof buildPetaHDTextures === 'function') buildPetaHDTextures(scene);
  plPetaTekstur(scene); PL_PETA_KUNCI.forEach(k => ['top', 'malam_top'].forEach(s => { const n = `pl_${k}_${s}`; if (ada(`${n}_hd`)) kecil(n, scene.textures.get(`${n}_hd`).getSourceImage()); }));
  Object.entries(PL_LATAR).forEach(([k, d]) => { if (ada(`pl_latar_${k}`)) return; const P = hdPainter(320, 180); d(P); P.toTexture(scene, `pl_latar_${k}`); if (k === 'rumah_baru') { const Q = hdPainter(60, 24); for (let y = 0; y < 24; y++) for (let x = 0; x < 60; x++) { const c = P.g[120 + y][190 + x], h = hdHex(c || '#000000'); if (x + 190 > 203 && Math.min(...h) > 195 && h[2] >= h[0]) Q.px(x, y, c); } dariP('pl_pagar_depan', Q); } });
  // sambungan ke bawah untuk 9:16 (67 sel)
  const EXT = 67, geser = P => ({ ...P, px: (x, y, c) => P.px(x, y - 180, c), rect: (x, y, w, h, c) => { if (y >= 180) P.rect(x, y - 180, w, h, c); } }), gl = c => hdMix(c, '#141c48', 0.44);
  const lantai = { konser: ['#3a2a68', '#33245e'], konter: ['#d8d0ec', '#c4b8de'], bengkel: ['#a8a49c', '#9a968e'], bank: ['#efe8dc', '#e2d8c8'], rumah_ibu: ['#e8c8a8', '#dcb48c'], rumah_ibu_malam: [gl('#e8c8a8'), gl('#dcb48c')] }; for (const m of ['b1', 'b6', 't5']) for (const s of ['', '_malam']) { const f = s ? gl : c => c; lantai[`kamar_reza_${m}${s}`] = [f('#c99a78'), f('#ba8a68')]; lantai[`kamar_arif_${m}${s}`] = [f('#cbb28a'), f('#bca37a')]; }
  Object.entries(lantai).forEach(([k, [a, b]]) => { if (ada(`pl_latar_${k}_ext`)) return; const P = hdPainter(320, EXT); bpLantai(geser(P), 130, a, b, 180 + EXT); P.toTexture(scene, `pl_latar_${k}_ext`); });
  for (const [k, a, b, c] of [['tanah_kosong', '#c89a62', '#b88a54', '#dcb27c'], ['dasar_lubang', '#8a5c30', '#7a4e26', '#9a6a3a']]) { if (ada(`pl_latar_${k}_ext`)) continue; const P = hdPainter(320, EXT); P.rect(0, 0, 320, EXT, a); P.noise(0, 0, 320, EXT, a, b, 0.16, 5); P.noise(0, 0, 320, EXT, a, c, 0.06, 9); if (k === 'dasar_lubang') { for (let y = 0; y < 22; y++) P.rect(105, y, 109, 1, y < 16 ? '#3a2214' : '#54341c'); P.rect(105, 16, 109, 1, '#6e4628'); for (const [x, y] of [[112, 17], [190, 18], [150, 19]]) { P.rect(x, y, 14, 6, '#fff8e8'); P.rect(x, y, 14, 2, '#e0405a'); } } P.toTexture(scene, `pl_latar_${k}_ext`); }
  if (!ada('pl_meja_bank')) { const P = hdPainter(320, 180), Q = hdPainter(168, 42); plBank(P); for (let y = 0; y < 42; y++) for (let x = 0; x < 168; x++) { const c = P.g[115 + y][76 + x]; if (c) Q.px(x, y, c); } dariP('pl_meja_bank', Q); }   // meja di depan petugas
  for (const s of ['', '_malam']) { const f = s ? gl : c => c, k = `pl_latar_rumah_baru${s}_ext`; if (ada(k)) continue; const P = hdPainter(320, EXT), h = f('#5cc070'); P.rect(0, 0, 320, EXT, h); P.noise(0, 0, 320, EXT, h, f('#4cb060'), 0.16, 5); for (let y = 0; y < EXT; y++) { const w = 17 + Math.round((y + 52) * 0.62); P.rect(160 - w, y, w * 2, 1, f((y + 52) % 9 === 8 ? '#c8b48c' : '#e4d4ac')); } P.toTexture(scene, k); }
}
if (typeof module !== 'undefined') module.exports = { PL_CAST, PL_PAL, PL_PETA, PL_PROP, PL_STIKER_NAMA, buildPaylaterTextures };
