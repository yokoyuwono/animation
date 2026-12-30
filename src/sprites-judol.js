// ============================================================
//  SPRITE "BALIK LAYAR JUDI ONLINE" (id balik-layar-judol) — awalan kunci jd_
//  Aktif hanya bila STORY.judol = true. Muat SESUDAH sprites-paylater.js (kerangka tokoh slRakit, alat plAlat, PL_DUDUK).
//  Dua dunia warna: RUMAH kuning hangat, PABRIK JUDI ONLEN ungu-neon (JD_PAL).
//  DILARANG di berkas ini: gulungan slot, buah, angka tujuh, kartu, dadu, roda, hujan koin, logo, nama situs.
//    jd_<tokoh> (diam/jalan, dipakai di peta & adegan dekat) · jd_<tokoh>_samping · jd_<tokoh>_<ekspresi> · jd_<tokoh>_duduk_kursi[_<ekspresi>]
//    jd_<tokoh>_duduk_meja[_<ekspresi>] (depan, di balik meja) · jd_<tokoh>_face_<ekspresi> (44x56)
//    pose adegan: lihat JD_ADEGAN. Latar 320x180: jd_latar_* (+ _ext). Tempat utama: jd_belah_h (640x360), jd_belah_v_rumah & jd_belah_v_pabrik (180x320).
// ============================================================
const JD_PAL = { rumah: ['#ffd98a', '#e8a04a', '#8b5a2b'], pabrik: ['#2a1650', '#6a35c8', '#ff4fa0', '#3fe0e8'] };
const JD_U = { gelap: '#1a0e38', dinding: '#2e1a5c', panel: '#43267f', ungu: '#6a35c8', muda: '#a878f0', pink: '#ff4fa0', cyan: '#3fe0e8', kuning: '#ffe14a', krem: '#fff3d8' };
const jdBunga = (P, x, y, r = 2, c = '#ff7ab0') => { if (r < 2) { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) P.px(x + a, y + b, c); P.px(x, y, '#ffd23f'); return; } for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; P.ell(Math.round(x + Math.cos(a) * r * 1.15), Math.round(y + Math.sin(a) * r * 1.15), r * 0.72, r * 0.72, i % 2 ? hdLite(c, 0.16) : c); } P.ell(x, y, r * 0.62, r * 0.62, '#ffd23f'); };

// ---------- rambut & topi ----------
Object.assign(PL_RAMBUT, {
  // Hendra: belah samping tebal, jambul kecil menyapu ke kanan, cambang
  jd_hendra: { dpn: A => { const H = A.L.H, d = A.hd * 0.7; A.capa(x => x < -3 ? -3.4 + (x + 9) * -0.1 : -5.6 + (x > 5 ? 1.4 : 0), 2.6); A.poly([[-6.6 + d, -5], [-7.4 + d, -9.4], [-2 + d, -12.4], [5 + d, -12], [9.6 + d, -8.6], [7.4 + d, -6.4], [2 + d, -5.4], [-1.6 + d, -6.4], [-4 + d, -3.6]], H); A.garis(-4 + d, -9.4, 2 + d, -10.8, hdLite(H, 0.34), Math.round(A.k)); A.garis(-1 + d, -7.8, 5.6 + d, -8.4, hdLite(H, 0.2)); if (A.L.kusut) for (const [a, b, e, f] of [[-6, -10, -9, -12.4], [0, -12, -1, -13.4], [4, -11.6, 6.4, -13.2], [8, -9, 11, -9.6]]) A.garis(a + d, b, e + d, f, H, Math.max(1, Math.round(A.k * 0.9))); } },
  // Wulan: belah tengah, kepang satu di bahu; saat menoleh kepangnya pindah ke belakang supaya wajah bersih
  jd_kepang: { blk: A => A.ell(0, -1, 9.8, 9.6, hdDark(A.L.H, 0.2)), dpn: A => { const H = A.L.H, d = A.hd * 0.6; A.capa(x => -6.8 + Math.abs(x) * 0.52, 4); A.garis(0 + d, -9.6, 0 + d, -6.6, hdDark(H, 0.35)); A.garis(-6, -6.4, -2.6, -8.6, hdLite(H, 0.3), Math.round(A.k)); const q = A.hd > 0 ? -1 : 1, z = q < 0 ? 0.8 : A.k < 1.5 ? 1 : 0; for (const [x0, y, r] of [[8.4, 5, 2.5], [9.2, 8.6, 2.5], [8.8, 12, 2.3]]) { const x = q * (x0 + z); A.ell(x, y, r, 2.1, H); A.garis(x - 1.4, y - 0.8, x + 1, y + 0.8, hdLite(H, 0.3)); } A.ell(q * (8.4 + z), 14.2, 2.2, 1, '#ffd23f'); A.poly([[7, 15], [10, 15], [10.4, 18.2], [6.8, 18.2]].map(([a, b]) => [q * (a + z), b]), H); } },
  // Nisa: dua cepol dengan jepit bunga
  jd_cepol: { blk: A => { for (const s of [-1, 1]) A.ell(s * 7.4, -8.4, 3.8, 3.6, A.L.H); }, dpn: A => { const H = A.L.H, d = A.hd * 0.6; A.capa(x => -3.6 + (Math.abs(x) < 1 ? -0.8 : 0), 1.4, 8.8, 9); for (const s of [-1, 1]) A.garis(s * 7.4 - 1.4, -10, s * 7.4 + 0.6, -10.6, hdLite(H, 0.35)); slLapis(A.G, T => jdBunga(T, Math.round(A.X(5.2 + d)), Math.round(A.Y(-5.6)), A.k > 1.5 ? 3 : 1.99 * 0 + 1)); A.garis(-4.6 + d, -7.2, -1.6 + d, -8, hdLite(H, 0.3)); } },
  // Bos Zonk: jambul licin menyapu ke depan, sehelai merah muda, mik kepala
  jd_pompa: { dpn: A => { const H = A.L.H, d = A.hd * 0.6, P = '#ff5fb4', w = Math.max(1, Math.round(A.k)); A.capa(x => x < -5 || x > 5.6 ? -1 : -5.4, 3); const q = A.k > 1.5 ? 0.8 : 1; A.poly([[-8 + d, -4], [-9 + d, -8.4 * q], [-11.4 + d, -10 * q], [-8.4 + d, -11.4 * q], [-9 + d, -13.6 * q], [-5 + d, -13.4 * q], [-2 + d, -15.6 * q], [1 + d, -14 * q], [5 + d, -16 * q], [6.4 + d, -14 * q], [11 + d, -14 * q], [9.6 + d, -11.4 * q], [10.6 + d, -8.8 * q], [8 + d, -6], [0 + d, -5.6]], H); for (const [a, c] of [[-5, hdLite(H, 0.28)], [-1.4, P], [2, P], [5.6, hdLite(H, 0.28)]]) A.garis(a + d, -6.6, a + 2 + d, -12 * q, c, w); A.ell(-8.8, 0.6, 1.7, 2.1, '#1a0e38'); A.garis(-8.4, 2.4, -5.6, 6.6, '#1a0e38', Math.max(1, Math.round(A.k * 0.7))); A.ell(-4.8, 6.8, 1.1, 0.9, JD_U.cyan); } },
  // Mbak Umpan: bob neon rata + bando berlampu menggantung (umpan ikan laut dalam)
  jd_umpan: { blk: A => A.poly([[-9.6, -4], [-10.8, 5], [-9.8, 7.6], [9.8, 7.6], [10.8, 5], [9.6, -4]], hdDark(A.L.H, 0.3)), dpn: A => { const H = A.L.H, d = A.hd * 0.7; A.isi((x, y) => (x / 9.8) ** 2 + ((y + 0.6) / 10) ** 2 <= 1.02 && y <= -2.8 ? (x > 6 ? hdDark(H, 0.2) : H) : null); A.poly([[-9.4, -5], [-10.8, 3], [-9.6, 7.4], [-6.8, 7.2], [-7.4, 0], [-6.8, -4]], H); A.poly([[9.4, -5], [10.8, 3], [9.6, 7.4], [6.8, 7.2], [7.4, 0], [6.8, -4]], hdDark(H, 0.14)); A.garis(-6, -7.2, -1, -8.8, hdLite(H, 0.6), Math.round(A.k)); A.garis(-8.4, -6, 8 + d * 0.4, -7, '#2a1650', Math.max(1, Math.round(A.k * 1.2))); const w = Math.max(1, Math.round(A.k)), t = A.k > 1.5; for (const [a, b, c, e] of t ? [[2, -9, 3, -12.4], [3, -12.4, 8, -12.4], [8, -12.4, 9.6, -10]] : [[0, -9, 1, -14], [1, -14, 5, -16.4], [5, -16.4, 9.6, -15], [9.6, -15, 11.4, -12]]) A.garis(a + d, b, c + d, e, '#a878f0', w); const bx = (t ? 9.4 : 11.6) + d, by = t ? -8.4 : -10.4; A.ell(bx, by, 2.2, 2.2, '#fff07a'); A.kotak(bx - 0.8, by - 1, bx - 0.4, by - 0.6, '#ffffff'); } },
  // Mas Hampir: topi petugas pabrik ungu, pinggir cyan, miring sedikit
  jd_petugas: { dpn: A => { const C = A.L.C, d = A.hd * 0.7; A.capa(x => -3.4, 1.4); A.poly([[-9.8, -4], [-10.4, -8.6], [-6, -12.6], [4, -13], [9.6, -10], [9.6, -4.6]], C); A.poly([[-9.8 + d, -3.8], [9.6 + d, -5], [11.4 + d, -2.8], [-8 + d, -2]], hdDark(C, 0.35)); A.garis(-9.6, -5.4, 9, -6.4, JD_U.cyan, Math.max(1, Math.round(A.k))); A.kotak(-1.6 + d, -10.4, 1.6 + d, -8, JD_U.kuning); } },
  jd_acak: { dpn: A => { const H = A.L.H, d = A.hd * 0.7; A.capa(x => -4 + (Math.floor(x + 20) % 3 ? 1 : 0), 1.6); for (const x of [-6, -2.4, 1.4, 5]) A.poly([[x - 2 + d, -7.4], [x + 0.4 + d, -12.2], [x + 2.6 + d, -7.4]], H); A.garis(-5 + d, -7.4, -2 + d, -8.4, hdLite(H, 0.3)); } },
  // Mas Cicil: klimis belah pinggir, mengilap
  jd_klimis: { dpn: A => { const H = A.L.H, d = A.hd * 0.7; A.capa(x => -6 + (x + 9) * 0.12, 1.6); A.poly([[-7.4 + d, -5], [-8 + d, -9], [-2 + d, -11.4], [6 + d, -10.4], [8.8, -5], [4 + d, -6.6], [-3 + d, -8]], H); A.garis(-4 + d, -9.6, 5 + d, -9, hdLite(H, 0.5), Math.round(A.k)); A.garis(-6 + d, -8.6, -4.6 + d, -5.8, hdDark(H, 0.4)); } },
});

// ---------- baju ----------
Object.assign(PL_BAJU, {
  jd_polo: (c, L, u) => { const { tb, tor, h } = c, T = L.T, b = u.b, g = L.garis; tb(-h, h, 4, 5, (q, v) => v === 4 ? g : hdDark(g, 0.12)); tb(-2, 2, 0, 0, hdDark(L.S, 0.2)); tb(-1, 1, 1, 1, hdDark(L.S, 0.2)); for (const s of [-1, 1]) { tor(s * 3, 0, g); tor(s * 2, 1, g); tor(s * 3, 1, g); } tb(0, 0, 2, 4, hdDark(T, 0.4)); if (L.kusut) { tor(-4, 7, hdDark(T, 0.25)); tb(2, 4, 8, 8, hdDark(T, 0.2)); } },
  jd_montir: (c, L, u) => { const { tb, tor, h, G, CX, hy0 } = c, T = L.T, b = u.b; tb(-2, 2, 0, 0, hdDark(L.S, 0.2)); tb(-1, 1, 1, 1, '#fff3d8'); for (const s of [-1, 1]) { tor(s * 3, 0, '#ff9a3c'); tor(s * 2, 1, '#ff9a3c'); tor(s * 3, 1, '#ff9a3c'); } tb(0, 0, 2, b - 1, '#d8dce4'); tb(-5, -2, 3, 5, hdDark(T, 0.2)); tb(-5, -2, 3, 3, '#ff9a3c'); tb(2, 5, 3, 4, '#fff3d8'); tor(3, 7, '#1c2434'); tb(4, 5, 6, 6, '#1c2434'); tor(-4, 8, '#1c2434'); G.rect(CX - h, hy0, CX + h, hy0, '#2a2430'); G.rect(CX - 1, hy0, CX + 1, hy0, '#ffd23f'); },
  // Wulan: blus + meteran jahit kuning di leher + saku jarum
  jd_jahit: (c, L, u) => { const { tb, tor, h } = c, T = L.T, b = u.b; tb(-2, 2, 0, 0, hdDark(L.S, 0.2)); tb(-1, 1, 1, 1, hdDark(L.S, 0.2)); for (const [q, v] of [[-5, 6], [0, 5], [-2, 7], [2, 3]]) tor(q, v, hdLite(T, 0.5)); for (const s of [-1, 1]) for (let v = 0; v < (s < 0 ? 7 : 5); v++) { tor(s * 3, v, '#ffd23f'); tor(s * 4, v, v % 2 ? '#1a1c2c' : '#ffe98a'); } tb(-h, h, b - 1, b - 1, hdDark(T, 0.25)); },
  jd_bunga: (c, L, u) => { const { tb, tor, h } = c, b = u.b; tb(-2, 2, 0, 0, '#ffffff'); tor(-3, 0, '#ffffff'); tor(3, 0, '#ffffff'); for (const [q, v] of [[-3, 3], [2, 4], [-1, 6], [5, 2]]) { tor(q, v, '#ffffff'); tor(q + 1, v, '#ffd23f'); } },
  // Bos Zonk: setelan magenta, rompi emas, dasi cyan
  jd_bos: (c, L, u) => { const { tb, tor, h } = c, T = L.T, b = u.b; tb(-h, h, 0, b - 1, (q, v) => Math.abs(q) <= 3.6 - v * 0.34 ? (Math.abs(q) <= 1 && v > 0 ? JD_U.cyan : '#ffffff') : q >= h - 1 ? hdDark(T, 0.2) : T); for (let v = 1; v < 8; v++) for (const s of [-1, 1]) tor(s * Math.round(4.4 - v * 0.34), v, JD_U.kuning); tor(0, 1, hdDark(JD_U.cyan, 0.3)); tb(-1, 1, b - 1, b - 1, JD_U.kuning); },
  jd_seragam: (c, L, u) => { const { tb, tor, h, G, CX, hy0 } = c, T = L.T, b = u.b; tb(-2, 2, 0, 0, hdDark(L.S, 0.2)); for (const s of [-1, 1]) { tor(s * 3, 0, JD_U.cyan); tor(s * 2, 1, JD_U.cyan); } tb(-h, h, 5, 5, JD_U.cyan); tb(-h, h, 6, 6, hdDark(JD_U.cyan, 0.3)); tb(0, 0, 1, b - 1, hdDark(T, 0.4)); tb(2, 5, 2, 4, '#ffffff'); tb(3, 4, 3, 3, L.pin || JD_U.pink); if (L.bawah === 'celana') { G.rect(CX - h, hy0, CX + h, hy0, '#1a0e38'); G.rect(CX - 1, hy0, CX + 1, hy0, JD_U.kuning); } },
  jd_rompi: (c, L, u) => { const { tb, tor, h } = c, T = L.T, b = u.b; tb(-h, h, 0, b - 1, (q, v) => Math.abs(q) <= 3.6 - v * 0.5 ? '#ffffff' : L.badan); tb(-1, 1, 0, 0, hdDark(L.S, 0.2)); for (const s of [-1, 1]) tor(s * 2, 1, '#dfe6f0'); for (const s of [-1, 1]) { tor(s * 2, 1, '#8a4fd0'); tor(s, 2, '#a868e8'); tor(s * 2, 2, '#a868e8'); tor(s * 2, 3, '#8a4fd0'); } tor(0, 2, '#5a2c98'); for (const v of [6, 8]) tor(0, v, '#ffd23f'); tb(3, 4, 4, 4, '#ff9ac1'); tor(3, 3, '#ff9ac1'); },
  jd_medis: (c, L, u) => { const { tb, tor, h } = c, T = L.T, b = u.b; for (let v = 0; v < 6; v++) { tor(-3, v, '#33416f'); tor(3, v, '#33416f'); } tb(-2, 2, 6, 6, '#33416f'); tb(-1, 1, 7, 8, '#c9d2e0'); tb(3, 5, 7, 8, hdDark(T, 0.16)); tb(-5, -4, 4, 5, '#ffffff'); },
});
const jdKerah = (G, c) => { for (const s of [-1, 1]) slLapis(G, T => T.poly([[22 + s * 5, 42], [22 + s * 10, 44], [22 + s * 6, 51], [22 + s, 47]], c)); };
Object.assign(PL_DADA, {
  jd_polo: (G, L) => { slLapis(G, T => T.poly([[4, 52], [40, 52], [43, 57], [1, 57]], L.garis), { garis: false }); G.poly([[17, 43], [27, 43], [22, 48]], hdDark(L.S, 0.18)); jdKerah(G, L.garis); },
  jd_montir: (G, L) => { G.poly([[16, 43], [28, 43], [22, 50]], '#fff3d8'); jdKerah(G, '#ff9a3c'); G.rect(21, 50, 22, 56, '#d8dce4'); G.rect(6, 51, 13, 52, '#ff9a3c'); G.rect(31, 51, 37, 54, '#fff3d8'); },
  jd_jahit: (G, L) => { G.poly([[16, 43], [28, 43], [22, 49]], hdDark(L.S, 0.18)); for (const s of [-1, 1]) slLapis(G, T => T.poly([[22 + s * 7, 42], [22 + s * 11, 43], [22 + s * 10, 57], [22 + s * 6, 57]], '#ffd23f')); for (let y = 45; y < 57; y += 3) { G.rect(12, y, 14, y, '#1a1c2c'); G.rect(30, y, 32, y, '#1a1c2c'); } for (const [x, y] of [[6, 52], [38, 51], [22, 54]]) G.ell(x, y, 1, 1, hdLite(L.T, 0.5)); },
  jd_bunga: (G, L) => { G.poly([[17, 43], [27, 43], [22, 48]], hdDark(L.S, 0.18)); jdKerah(G, '#ffffff'); for (const [x, y] of [[7, 52], [37, 52], [22, 54]]) { G.ell(x, y, 2, 2, '#ffffff'); G.px(x, y, '#ffd23f'); } },
  jd_bos: (G, L) => { slLapis(G, T => T.poly([[14, 43], [30, 43], [24, 57], [20, 57]], '#ffffff')); slLapis(G, T => T.poly([[20, 46], [24, 46], [25, 57], [19, 57]], JD_U.cyan)); for (const s of [-1, 1]) slLapis(G, T => T.poly([[22 + s * 7, 41], [22 + s * 14, 43], [22 + s * 9, 52], [22 + s * 3, 57], [22 + s * 4, 50]], JD_U.kuning)); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) slLapis(G, T => T.poly([[22 + s * (11 + i * 4), 43 + i * 2], [22 + s * (15 + i * 4), 40 + i * 3], [22 + s * (19 + i * 3), 57], [22 + s * (12 + i * 3), 57]], i % 2 ? '#fff3d8' : '#ffffff')); G.rect(3, 50, 6, 50, '#e43b44'); G.rect(37, 50, 40, 50, '#e43b44'); },
  jd_seragam: (G, L) => { G.poly([[17, 43], [27, 43], [22, 48]], hdDark(L.S, 0.18)); jdKerah(G, JD_U.cyan); G.rect(3, 54, 41, 55, JD_U.cyan); G.rect(30, 49, 36, 52, '#ffffff'); G.rect(31, 50, 35, 50, L.pin || JD_U.pink); },
  jd_rompi: (G, L) => { slLapis(G, T => T.poly([[14, 43], [30, 43], [24, 57], [20, 57]], '#ffffff')); for (const s of [-1, 1]) slLapis(G, T => T.poly([[22 + s * 7, 43], [22 + s * 15, 46], [22 + s * 17, 57], [22 + s * 2, 57]], L.badan)); slLapis(G, T => { for (const s of [-1, 1]) T.poly([[22 + s, 49], [22 + s * 7, 46], [22 + s * 7, 53], [22 + s, 51]], '#a868e8'); }); slLapis(G, T => T.rect(21, 48, 23, 51, '#6a38b0')); slLapis(G, T => jdBunga(T, 33, 51, 2, '#ff9ac1')); },
  jd_medis: (G, L) => { for (const s of [-1, 1]) G.line(22 + s * 9, 44, 22 + s * 7, 56, '#33416f', 2); },
});

// ---------- tokoh ----------
const JD_LOOK = {
  hendra: { umur: 'dewasa', S: '#c98f62', H: '#2a2228', rambut: 'jd_hendra', atas: 'jd_polo', T: '#3f7fc0', garis: '#ffe7b0', bawah: 'celana', B: '#6a5444', alas: 'sandal', kumis2: true },
  hendra_lelah: { umur: 'dewasa', S: '#bd8a62', H: '#2a2228', rambut: 'jd_hendra', kusut: true, atas: 'jd_polo', T: '#60809c', garis: '#d8ccb0', bawah: 'celana', B: '#5c5048', alas: 'sandal', kumis2: true, brewok: true, kantong: true },
  hendra_montir: { umur: 'dewasa', S: '#c98f62', H: '#2a2228', rambut: 'jd_hendra', atas: 'jd_montir', T: '#46608c', bawah: 'celana', B: '#46608c', alas: 'sepatu', kumis2: true, oli: true },
  wulan: { umur: 'ibu', S: '#e0a878', H: '#3a2420', rambut: 'jd_kepang', atas: 'jd_jahit', T: '#d8557a', bawah: 'rok', B: '#5c3f78', alas: 'sandal' },
  nisa: { umur: 'anak', S: '#dba074', H: '#33202a', rambut: 'jd_cepol', atas: 'jd_bunga', T: '#4fc49a', bawah: 'rok', B: '#4fc49a', alas: 'sandal' },
  bos: { umur: 'dewasa', S: '#e2b48c', H: '#4a2a86', rambut: 'jd_pompa', atas: 'jd_bos', T: '#c02a78', bawah: 'celana', B: '#3a1c50', alas: 'sepatu', panjang: true },
  umpan: { umur: 'gadis', S: '#f2c49c', H: '#ff5fa8', rambut: 'jd_umpan', atas: 'jd_seragam', T: '#5a35b0', bawah: 'rok', B: '#3a2280', alas: 'sepatu', panjang: true, pin: '#ffe14a' },
  hampir: { umur: 'dewasa', S: '#d8a272', H: '#3a2c30', rambut: 'jd_petugas', C: '#5a35b0', atas: 'jd_seragam', T: '#7a50d0', bawah: 'celana', B: '#3a2280', alas: 'sepatu', panjang: true },
  hampir_biasa: { umur: 'dewasa', S: '#d8a272', H: '#3a2c30', rambut: 'jd_acak', atas: 'jd_polo', T: '#e89a4a', garis: '#fff3d8', bawah: 'celana', B: '#4a6a8c', alas: 'sandal' },
  cicil: { umur: 'dewasa', S: '#ecc09a', H: '#241c2c', rambut: 'jd_klimis', atas: 'jd_rompi', T: '#ffffff', badan: '#f0a03c', bawah: 'celana', B: '#3a4458', alas: 'sepatu', panjang: true },
  petugas: { umur: 'ibu', S: '#d99a6c', H: '#f4f6fb', rambut: 'kerudung', atas: 'jd_medis', T: '#5ab8a8', bawah: 'celana', B: '#5ab8a8', alas: 'sepatu', panjang: true },
};
Object.entries(JD_LOOK).forEach(([k, L]) => { L.pl = true; L.jd = true; Object.defineProperty(SL_LOOK, `jd_${k}`, { value: L, enumerable: false }); });

// ---------- mimik sendiri: serius, tidak konyol. ex berawalan jd_ ----------
const jdMimik0 = slMimik;
slMimik = function (G, cx, cy, L, ex, hd = 0) {
  if (!L.jd) return jdMimik0(G, cx, cy, L, ex, hd);
  if (!/^jd_/.test(ex || '')) { jdMimik0(G, cx, cy, hd > 1 && L.oli ? { ...L, oli: false } : L, ex, hd); if (L.kumis2 && !['panik', 'teriak', 'senang'].includes(ex)) { G.rect(cx - 2 + hd, cy + 4, cx + 2 + hd, cy + 4, hdDark(L.H, 0.1)); G.px(cx + hd, cy + 4, L.S); } return; }
  const K = PL_K, W = '#ffffff', S = L.S, S2 = hdDark(S, 0.26), A = L.rambut === 'kerudung' ? hdDark(S, 0.62) : L.H === '#4a2a86' ? '#3a206a' : hdDark(L.H, 0.2);
  const p = (x, y, c) => { if (hd < 2 || x < 0 || c === SL_AIR || (G.g[cy + y] || [])[cx + x + hd]) G.px(cx + x + hd, cy + y, c); }, r = (a, b, c, d, v) => { for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) p(x, y, v); }, dua = f => { f(-1); f(1); }, alis = l => l.forEach(([x, y]) => dua(s => p(s * x, y, A)));
  const sedih = [[2, -3], [3, -3], [4, -2], [5, -2], [6, -1]];
  if (ex === 'jd_letih') { dua(s => { const a = s < 0 ? -6 : 2; r(a, 1, a + 4, 1, S2); r(a, 2, a + 4, 2, K); r(a, 4, a + 4, 4, hdMix(S, '#5a4a9a', 0.5)); p(a + 2, 5, hdMix(S, '#5a4a9a', 0.35)); }); alis([[2, -1], [3, -1], [4, -1], [5, 0]]); r(-1, 6, 2, 7, K); r(0, 7, 1, 7, '#a0405a'); }
  else if (ex === 'jd_sendu') { dua(s => { const a = s < 0 ? -5 : hd > 1 ? 1 : 3; r(a, 1, a + 2, 3, K); p(a, 1, W); p(a + 2, 3, '#6a7298'); }); alis([[2, -2], [3, -2], [4, -1], [5, -1], [6, 0]]); r(-1, 6, 1, 6, K); p(-2, 7, K); p(2, 7, K); }
  else if (ex === 'jd_nangis') { dua(s => { const a = s < 0 ? -6 : 2; r(a, 1, a + 4, 1, S2); r(a, 2, a + 4, 2, K); p(s * 6, 1, K); r(s * 5 - (s < 0 ? 0 : 1), 3, s * 5 + (s < 0 ? 1 : 0), 7, SL_AIR); p(s * 5, 5, '#e0fbff'); }); alis(sedih); r(-1, 6, 1, 6, K); p(-2, 7, K); p(2, 7, K); p(0, 7, S2); }
  else if (ex === 'jd_tegang') { dua(s => { const a = s < 0 ? -6 : 2; r(a, -1, a + 4, 3, K); r(a + 1, 0, a + 3, 2, W); r(a + 2, 1, a + 2, 2, K); }); alis([[2, -4], [3, -4], [4, -3], [5, -3]]); r(-2, 6, 2, 7, K); r(-1, 6, 1, 6, W); r(9 - hd, -6, 9 - hd, -5, SL_AIR); r(8 - hd, -4, 10 - hd, -2, SL_AIR); p(8 - hd, -3, '#e0fbff'); }
  else if (ex === 'jd_marah') { dua(s => { const a = s < 0 ? -6 : 2; r(a, 1, a + 4, 3, W); r(s < 0 ? -4 : 3, 1, s < 0 ? -3 : 4, 3, K); r(a, 4, a + 4, 4, S2); }); alis([[1, 0], [2, 0], [2, -1], [3, -1], [4, -1], [4, -2], [5, -2], [6, -3], [5, -3]]); r(-3, 6, 3, 6, K); r(-2, 7, 2, 7, W); p(-3, 7, K); p(3, 7, K); r(-2, 8, 2, 8, K); }
  else if (ex === 'jd_curiga') { dua(s => { const a = s < 0 ? -6 : 2; r(a, 0, a + 4, 0, K); r(a, 1, a + 4, 2, W); r(a + 3, 1, a + 4, 2, K); r(a, 3, a + 4, 3, S2); }); [[-6, -1], [-5, -1], [-4, -1], [-3, -1], [-2, -1], [2, -4], [3, -5], [4, -5], [5, -4], [6, -3]].forEach(([x, y]) => p(x, y, A)); r(0, 6, 3, 6, K); p(4, 5, K); }
  else if (ex === 'jd_licik') { dua(s => { const a = s < 0 ? -6 : 2; r(a, 0, a + 4, 0, S2); r(a, 1, a + 4, 1, K); r(a + 1, 2, a + 3, 3, K); p(a + 1, 2, W); }); [[-6, -2], [-5, -2], [-4, -1], [-3, -1], [2, -3], [3, -4], [4, -4], [5, -3]].forEach(([x, y]) => p(x, y, A)); r(-3, 6, 3, 6, K); r(-2, 7, 3, 7, W); p(1, 7, JD_U.kuning); r(-1, 8, 2, 8, K); p(4, 5, K); }
};

// ---------- pose ----------
const jdAmplopKecil = (T, x, y, w = 13, h = 9) => { T.rect(x, y, x + w - 1, y + h - 1, '#fff0c4'); };
const jdHiasAmplop = (G, x, y, w = 13) => { G.line(x + 1, y + 1, x + (w >> 1), y + 4, '#c9a060'); G.line(x + (w >> 1), y + 4, x + w - 2, y + 1, '#c9a060'); jdBunga(G, x + w - 4, y + 6, 1, '#ff5f9a'); };
const jdHPdatar = lampu => ({ dpn: (G, a) => { const [x, y] = a.J([9, 5]).map(Math.round); slLapis(G, T => T.poly([[x - 3, y - 1], [x + 6, y - 4], [x + 7, y - 2], [x - 2, y + 2]], '#2b2f4a')); G.line(x - 2, y - 2, x + 5, y - 4, lampu); } });
Object.assign(SL_PEGANG, {
  jd_hp0: jdHPdatar('#8fe0ff'), jd_hp1: jdHPdatar('#ffe98a'), jd_hp2: jdHPdatar('#ff9ac8'),
  jd_amplop: { blk: (G, a) => { const [x, y] = a.J([12, -4]).map(Math.round); slLapis(G, T => jdAmplopKecil(T, x - 4, y - 10, 15, 11), { tepi: PL_K }); jdHiasAmplop(G, x - 4, y - 10, 15); } },
  // Bab 2: Nisa menempel bunga (0 stiker masih di tangan, 1 ditekan ke amplop), Hendra menarik selembar (0 setengah, 1 keluar), selembar uang di tangan
  ...Object.fromEntries([0, 1].map(f => [`jd_tempel${f}`, { dpn: (G, a) => { const x = Math.round(a.sx) - 7, y = Math.round(a.sy) + 5; slLapis(G, T => jdAmplopKecil(T, x, y, 14, 10), { tepi: PL_K }); G.line(x + 1, y + 1, x + 6, y + 5, '#c9a060'); G.line(x + 7, y + 5, x + 12, y + 1, '#c9a060'); slLapis(G, T => T.rect(x - 1, y + 5, x + 1, y + 7, a.S), { tepi: PL_K });
    const [u, v] = f ? [x + 10, y + 6] : a.J([12, -3]).map(Math.round); slLapis(G, T => T.ell(u, v - (f ? 0 : 3), 3, 3, '#ffffff'), { tepi: PL_K }); jdBunga(G, u, v - (f ? 0 : 3), 1, '#ff5f9a'); slLapis(G, T => T.rect(u + (f ? 3 : 0), v + (f ? -1 : 1), u + (f ? 5 : 2), v + (f ? 1 : 3), a.S), { tepi: PL_K }); } }])),
  ...Object.fromEntries([0, 1].map(f => [`jd_tarik${f}`, { dpn: (G, a) => { const x = Math.round(a.sx) + 2, y = Math.round(a.sy) + 7, n = f ? 9 : 3; slLapis(G, T => T.rect(x + 3 + f * 5, y - 3 - n, x + 9 + f * 5, y + 1 - (f ? 4 : 0), '#7ac08a'), { tepi: PL_K }); jdBunga(G, x + 6 + f * 5, y - n, 1, '#ff5f9a'); slLapis(G, T => jdAmplopKecil(T, x, y, 14, 9), { tepi: PL_K }); jdHiasAmplop(G, x, y, 14); slLapis(G, T => T.rect(x - 1, y + 4, x + 1, y + 6, a.S), { tepi: PL_K }); slLapis(G, T => T.rect(x + 8 + f * 5, y - 5 - n, x + 10 + f * 5, y - 3 - n, a.S), { tepi: PL_K }); } }])),
  jd_lembar: { blk: (G, a) => { const [x, y] = a.J([14, 3]).map(Math.round); slLapis(G, T => T.rect(x - 1, y - 6, x + 9, y, '#7ac08a'), { tepi: PL_K }); G.rect(x + 3, y - 4, x + 5, y - 2, '#d8f4d8'); } },
  jd_masuk: { blk: (G, a) => { const x = Math.round(a.sx) - 6, y = Math.round(a.sy) + 6; slLapis(G, T => T.rect(x + 5, y - 6, x + 11, y + 2, '#7ac08a')); G.rect(x + 7, y - 4, x + 9, y - 3, '#d8f4d8'); slLapis(G, T => jdAmplopKecil(T, x, y - 1, 13, 9), { tepi: PL_K }); G.line(x + 1, y, x + 11, y, '#c9a060'); jdBunga(G, x + 4, y + 4, 1, '#ff5f9a'); } },
  // teko di tangan kanan miring ke kiri, kopi mengucur ke cangkir di depan dada
  jd_teko: { dpn: (G, a) => { const x = Math.round(a.sx) + 10, y = Math.round(a.sy) + 5, u = Math.round(a.sx) - 2, v = Math.round(a.sy) + 14; slLapis(G, T => { T.rect(u - 4, v - 5, u + 3, v, '#ffffff'); T.rect(u - 6, v - 4, u - 5, v - 1, '#ffffff'); }, { tepi: PL_K }); G.rect(u - 3, v - 5, u + 2, v - 5, '#5a3420');
    slLapis(G, T => { T.poly([[x - 6, y - 4], [x + 2, y - 7], [x + 5, y + 1], [x - 3, y + 4]], '#c9d2e0'); T.line(x - 6, y - 1, x - 12, y - 2, '#c9d2e0', 2); T.ell(x - 3, y - 7, 1, 1, '#ffe14a'); }, { tepi: PL_K }); G.line(x - 4, y - 3, x + 1, y - 5, '#ffffff'); G.rect(x - 13, y, x - 12, v - 6, '#8a5230'); slLapis(G, T => T.rect(x + 4, y - 2, x + 6, y, a.S), { tepi: PL_K }); slLapis(G, T => T.rect(u + 4, v - 2, u + 6, v, a.S), { tepi: PL_K }); } },
  jd_cangkir: { blk: (G, a) => { const [u, v] = a.J([13, 4]).map(Math.round); slLapis(G, T => { T.rect(u - 3, v - 5, u + 3, v, '#ffffff'); T.rect(u + 4, v - 4, u + 5, v - 1, '#ffffff'); }); G.rect(u - 2, v - 5, u + 2, v - 5, '#5a3420'); for (const [q, w] of [[-1, -8], [1, -10]]) G.px(u + q, v + w, '#e8dcff'); } },
  jd_gunting: { blk: (G, a) => { const [x, y] = a.J([12, -4]).map(Math.round); slLapis(G, T => { T.batang(x + 6, y - 5, x + 12, y - 15, 2, '#dfe6f0'); T.batang(x + 6, y - 5, x + 15, y - 8, 2, '#dfe6f0'); }); slLapis(G, T => { for (const [a, b] of [[x + 1, y - 7], [x + 6, y + 1]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = i * i + j * j; if (d <= 11 && d >= 4) T.rect(a + i, b + j, a + i, b + j, JD_U.kuning); } }); G.px(x + 6, y - 5, '#6a7298'); } },
  jd_kamera: { dpn: (G, a, o) => { const x = Math.round(a.hx), y = Math.round(a.hcy) + 2; slLapis(G, T => { T.rect(x - 7, y - 3, x + 7, y + 6, '#2a2440'); T.rect(x - 3, y - 6, x + 3, y - 4, '#2a2440'); T.ell(x, y + 1, 4, 4, '#dfe6f0'); }, { tepi: PL_K }); G.ell(x, y + 1, 2, 2, '#3a5a9a'); G.px(x - 1, y, '#ffffff'); G.rect(x + 4, y - 2, x + 6, y - 1, JD_U.pink); if (o.kilat) { G.rect(x - 2, y - 6, x + 2, y - 5, '#ffffff'); for (const [p, q, s, t] of [[-6, -9, -9, -13], [0, -9, 0, -14], [6, -9, 9, -13]]) G.line(x + p, y + q, x + s, y + t, '#fff07a', 2); } for (const s of [-1, 1]) slLapis(G, T => T.rect(x + s * 7 - 1, y + 2, x + s * 7 + 1, y + 5, a.S), { tepi: PL_K }); } },
  // cangkir di meja kecil; ujung jari berhenti beberapa titik sebelum gagangnya
  jd_hampir: { blk: (G, a) => { const x = Math.round(a.sx) + 27, y = Math.round(a.sy) + 6; for (const w of [-6, -2, 2]) G.rect(x - 9, y + w, x - 9, y + w + 2, JD_U.cyan); slLapis(G, T => { T.rect(x - 5, y + 1, x + 6, y + 3, '#a878f0'); T.rect(x, y + 4, x + 1, a.by - 2, '#6a35c8'); T.rect(x - 3, a.by - 2, x + 4, a.by - 1, '#6a35c8'); }); slLapis(G, T => { T.rect(x - 2, y - 5, x + 4, y, '#ffffff'); T.rect(x - 4, y - 4, x - 3, y - 1, '#ffffff'); }); G.rect(x - 1, y - 5, x + 3, y - 5, '#5a3420'); for (const [q, w] of [[0, -8], [2, -10], [1, -12]]) G.px(x + q, y + w, '#e8dcff'); } },
  jd_buket: { dpn: (G, a) => { const [x, y] = a.J([10, 2]).map(Math.round); slLapis(G, T => T.poly([[x - 1, y + 5], [x + 2, y + 5], [x + 7, y - 5], [x - 6, y - 5]], '#fff3d8'), { tepi: PL_K }); slLapis(G, T => { for (const [q, w, c] of [[-4, -7, '#ff9ac1'], [1, -9, '#c8a0f0'], [6, -7, '#ff9ac1'], [1, -5, '#ffd0e0']]) T.ell(x + q, y + w, 3, 3, c); }); for (const [q, w] of [[-4, -7], [1, -9], [6, -7], [1, -5]]) G.px(x + q, y + w, '#ffd23f'); G.rect(x - 1, y + 2, x + 2, y + 3, '#f0a03c'); slLapis(G, T => T.rect(x - 1, y - 1, x + 2, y + 1, a.S), { tepi: PL_K }); } },
  jd_uang: { blk: (G, a) => { const [x, y] = a.J([14, 3]).map(Math.round); slLapis(G, T => { T.rect(x - 2, y - 6, x + 8, y - 1, '#6fc08a'); T.rect(x - 2, y - 1, x + 8, y + 1, '#4f9a6a'); }); G.rect(x, y - 5, x + 2, y - 4, '#d8f4d8'); G.rect(x + 5, y - 5, x + 7, y - 4, '#a8e0b4'); G.rect(x - 2, y - 2, x + 8, y - 2, '#fff3d8'); } },
  jd_kunci: { blk: (G, a) => { const [x, y] = a.J([13, -3]).map(Math.round); slLapis(G, T => { T.ell(x, y + 1, 4, 4, '#ffd23f'); T.rect(x - 1, y - 14, x + 1, y - 3, '#ffd23f'); T.rect(x + 2, y - 14, x + 5, y - 12, '#ffd23f'); T.rect(x + 2, y - 9, x + 4, y - 8, '#ffd23f'); }, { tepi: PL_K }); G.rect(x - 1, y - 14, x - 1, y - 4, '#fff0a0'); } },
  jd_ransel: { blk: (G, a) => slLapis(G, T => T.rect(a.sx - 11, a.sy + 1, a.sx - 5, a.sy + 10, '#8a4a3a')) },
  jd_kertas: { dpn: (G, a) => { const x = Math.round(a.sx) - 5, y = Math.round(a.sy) + 5; slLapis(G, T => T.poly([[x, y], [x + 11, y - 1], [x + 12, y + 8], [x + 1, y + 9]], '#ffffff'), { tepi: PL_K }); jdBunga(G, x + 6, y + 4, 1, '#ff5f9a'); slLapis(G, T => T.batang(x + 10, y - 3, x + 8, y + 2, 2, '#4f7fd0')); } },
  jd_hp_simpan: { dpn: (G, a) => { const [x, y] = a.J([13, 4]).map(Math.round); slLapis(G, T => T.rect(x, y - 8, x + 6, y + 2, '#2b2f4a'), { tepi: PL_K }); G.rect(x + 1, y - 7, x + 5, y, '#141830'); slLapis(G, T => T.rect(x - 1, y - 1, x + 2, y + 1, a.S), { tepi: PL_K }); } },
});
const JD_KURSI = PL_DUDUK.kursi;
// Bab 3: sepotong martabak di tangan (0 di depan dada, 1 dekat mulut)
const jdPotong = (T, x, y) => { T.rect(x - 3, y - 4, x + 3, y + 2, '#e0a04a'); T.rect(x - 3, y - 4, x + 3, y - 3, '#c07a30'); T.rect(x - 2, y - 1, x + 2, y, '#5a3020'); T.rect(x - 2, y + 1, x + 2, y + 1, '#f8e0a0'); };
Object.assign(SL_PEGANG, { jd_potong: { dpn: (G, a, o) => { const [x, y] = a.J([7, 7]).map(Math.round); slLapis(G, T => jdPotong(T, x, y - 3), { tepi: PL_K }); slLapis(G, T => T.rect(x - 1, y, x + 2, y + 2, a.S), { tepi: PL_K }); } } });
Object.assign(SL_POSE, {
  jd_bahu: { L: [[-10, 3], [-14, 0]], R: [[10, 3], [14, 0]], telapak: true, atas: true, hy: 1 }, jd_silakan: { L: [[-9, 5], [-6, 9]], R: [[10, 5], [15, 2]], telapakR: true, atas: true, hadap: 1 },
  jd_makan: { L: [[-8, 5], [-4, 9]], R: [[10, 5], [7, 7]], benda: 'jd_potong', atas: true }, jd_garuk: { L: [[-8, 5], [-4, 9]], R: [[11, 3], [8, -2]], atas: true, hy: 1, hx: -1 },
  // jempol di atas HP: 0 terangkat, 1 bergetar, 2 menekan
  jd_tekan0: { L: [[1, 7], [7, 7]], R: [[8, 3], [11, 0]], benda: 'jd_hp0', atas: true, hadap: 3, hy: 2, hx: 1 },
  jd_tekan1: { L: [[1, 7], [7, 7]], R: [[8, 3], [12, 1]], benda: 'jd_hp1', atas: true, hadap: 3, hy: 2, hx: 1 },
  jd_tekan2: { L: [[1, 7], [7, 7]], R: [[8, 4], [11, 2.4]], benda: 'jd_hp2', atas: true, hadap: 3, hy: 2, hx: 1 },
  jd_mengaku: { L: [[-7, 5], [2, 8]], R: [[8, 5], [4, 8]], atas: true, hadap: 2, hy: 2, hx: 1 },
  jd_tutup_muka: { L: [[-9, 4], [-4, -4]], R: [[9, 4], [4, -4]], atas: true, hy: 2 },
  jd_amplop: { L: [[-8, 5], [-1, 6]], R: [[10, 3], [12, -4]], benda: 'jd_amplop', atas: true, hadap: 1, hx: 0 },
  jd_tutup: { L: [[-7, 5], [-6, 9]], R: [[8, 4], [14, 6]], telapakR: false, atas: true, hadap: 2, lean: 3, hx: 1 },
  jd_rangkul: { L: [[-7, 5], [-3, 8]], R: [[9, 2], [15, 2]], atas: true, hadap: 2, hx: 1 },
  jd_tempel0: { L: [[-9, 5], [-7, 9]], R: [[10, 4], [12, -2]], benda: 'jd_tempel0', atas: true, hy: 1 }, jd_tempel1: { L: [[-9, 5], [-7, 9]], R: [[10, 6], [6, 9]], benda: 'jd_tempel1', atas: true, hy: 2 },
  jd_tarik0: { L: [[-1, 8], [3, 10]], R: [[9, 5], [11, 0]], benda: 'jd_tarik0', atas: true, hadap: 3, hy: 2, hx: 1 }, jd_tarik1: { L: [[-1, 8], [3, 10]], R: [[12, 2], [15, -5]], benda: 'jd_tarik1', atas: true, hadap: 3, hy: 1, hx: 1 },
  jd_lembar: { L: [[-9, 5], [-8, 9]], R: [[10, 5], [14, 3]], benda: 'jd_lembar', atas: true, hadap: 1 },
  jd_masuk: { L: [[-9, 5], [-6, 8]], R: [[11, 3], [7, 0]], benda: 'jd_masuk', atas: true, hy: 0 },
  jd_kertas: { L: [[-9, 5], [-5, 9]], R: [[10, 5], [6, 6]], benda: 'jd_kertas', atas: true, hy: 1 },
  jd_teko: { L: [[-9, 6], [-3, 11]], R: [[11, 6], [15, 5]], benda: 'jd_teko', atas: true, hx: -1 },
  jd_gunting: { L: [[-10, 4], [-9, 9]], R: [[11, 3], [12, -4]], benda: 'jd_gunting', atas: true },
  jd_kamera: { L: [[-10, 4], [-8, -4]], R: [[10, 4], [8, -4]], benda: 'jd_kamera', atas: true },
  jd_hampir: { L: [[-8, 5], [-7, 9]], R: [[8, 4], [15, 4]], benda: 'jd_hampir', atas: true, hadap: 2, lean: 1 },
  jd_cangkir: { L: [[-8, 5], [-8, 9]], R: [[11, 6], [13, 4]], benda: 'jd_cangkir', atas: true },
  jd_buket: { L: [[-8, 6], [-6, 9]], R: [[11, 5], [10, 2]], benda: 'jd_buket', atas: true },
  jd_uang: { L: [[-8, 6], [-4, 8]], R: [[10, 5], [14, 3]], benda: 'jd_uang', atas: true, lean: 1 },
  jd_kunci: { L: [[-6, 5], [-6, 9]], R: [[11, 4], [13, -2]], benda: 'jd_kunci', atas: true, hadap: 2 },
  jd_simpan: { L: [[-7, 6], [-5, 9]], R: [[9, 5], [13, 4]], benda: 'jd_hp_simpan', atas: true, hadap: 2 },
  jd_ransel: { L: [[-8, 5], [-4, 4]], R: [[10, 2], [11, -5]], telapakR: true, benda: 'jd_ransel', atas: true },
});
const JD_EKS = { senang: 'senang', panik: 'panik', jd_letih: 'lelah', jd_sendu: 'diam', jd_nangis: 'diam', jd_tegang: 'diam', jd_marah: 'diam', jd_curiga: 'diam', jd_licik: 'diam', haru: 'haru' };
// [tokoh, nama, pose, mimik, pilihan]
const JD_ADEGAN = [
  ...[0, 1, 2].flatMap(f => [['hendra', `tekan_${f}`, `jd_tekan${f}`, 'jd_tegang'], ['hendra_lelah', `tekan_${f}`, `jd_tekan${f}`, f === 2 ? 'jd_nangis' : 'jd_nangis']]),
  ...[0, 1, 2].flatMap(f => [['hendra', `duduk_tekan_${f}`, `jd_tekan${f}`, 'jd_tegang', 1], ['hendra_lelah', `duduk_tekan_${f}`, `jd_tekan${f}`, 'jd_nangis', 1]]),
  ['hendra_lelah', 'mengaku', 'jd_mengaku', 'jd_sendu', 1], ['hendra_lelah', 'mengaku_nangis', 'jd_mengaku', 'jd_nangis', 1], ['hendra_lelah', 'tutup_muka', 'jd_tutup_muka', 'jd_nangis', 1],
  ['hendra', 'kunci', 'jd_kunci', 'jd_tegang'], ['hendra', 'titip_hp', 'jd_simpan', 'jd_sendu'], ['hendra_montir', 'pas', 'pl_pas', 'senang'], ['hendra_montir', 'pas_letih', 'pl_pas', 'jd_letih'], ['hendra_montir', 'hp', 'jd_tekan0', 'jd_letih'],
  ['wulan', 'amplop', 'jd_amplop', 'jd_curiga'], ['wulan', 'amplop_sendu', 'jd_amplop', 'jd_sendu'], ['wulan', 'duduk_amplop', 'jd_amplop', 'jd_sendu', 1], ['wulan', 'amplop_marah', 'jd_amplop', 'jd_marah'], ['wulan', 'tutup_layar', 'jd_tutup', 'jd_sendu'], ['wulan', 'rangkul', 'jd_rangkul', 'jd_nangis', 1], ['wulan', 'duduk_tutup', 'jd_tutup', 'jd_sendu', 1],
  ...[0, 1].flatMap(f => [['nisa', `duduk_tempel_${f}`, `jd_tempel${f}`, 'senang', 0, { duduk: true }], ['hendra', `duduk_tarik_${f}`, `jd_tarik${f}`, f ? 'jd_tegang' : 'jd_sendu', 1]]), ['hendra', 'lembar', 'jd_lembar', 'senang'], ['wulan', 'amplop_senang', 'jd_amplop', 'senang'],
  ['nisa', 'tas', 'jd_ransel', 'senang'], ['nisa', 'masuk_uang', 'jd_masuk', 'senang'], ['nisa', 'gambar', 'jd_kertas', 'senang'],
  ['bos', 'kopi', 'jd_teko', 'jd_licik'], ['bos', 'gunting', 'jd_gunting', 'senang'], ['bos', 'cangkir', 'jd_cangkir', 'jd_licik'], ['bos', 'buku', 'pl_buku', 'jd_licik'],
  ['umpan', 'foto', 'jd_kamera', null], ['umpan', 'foto_kilat', 'jd_kamera', null, 0, { kilat: true }],
  ['hampir', 'kopi', 'jd_hampir', 'jd_tegang', 0, { w: 79 }], ['hampir_biasa', 'kopi_minum', 'jd_cangkir', 'senang'], ['hampir_biasa', 'pulang', 'jd_ransel', 'senang'],
  ['umpan', 'bahu', 'jd_bahu', null], ['umpan', 'silakan', 'jd_silakan', 'senang'],
  ['wulan', 'duduk_makan', 'jd_makan', 'senang', 0, { duduk: true }], ['wulan', 'duduk_makan_curiga', 'jd_makan', 'jd_curiga', 0, { duduk: true }], ['nisa', 'duduk_makan', 'jd_makan', 'senang', 0, { duduk: true }], ['hendra', 'duduk_makan', 'jd_makan', 'senang', 0, { duduk: true }], ['hendra', 'duduk_makan_sendu', 'jd_makan', 'jd_sendu', 0, { duduk: true }], ['hendra', 'duduk_garuk', 'jd_garuk', 'jd_sendu', 0, { duduk: true }],
  ['cicil', 'bunga', 'jd_buket', 'senang'], ['cicil', 'uang', 'jd_uang', 'senang'], ['petugas', 'catat', 'pl_berkas', 'senang'], ['petugas', 'dengar', 'pl_berkas', null, 1],
];
// jubah struk Bos Zonk: lembar struk orang lain, digambar di belakang badan
function jdJubah(W, H, f = 0) {
  const G = slG(W, H), cx = (W - 1) / 2, y0 = H - 21, y1 = H - 3;
  for (let i = -5; i <= 5; i++) { const a = i / 5, x0 = cx + a * 7, x1 = cx + a * 17 + (f ? (f === 1 ? -2 : 2) : 0) * Math.abs(a), yb = y1 - Math.abs(i) % 2 * 2 - (Math.abs(i) === 5 ? 2 : 0), c = i % 2 ? '#fff3d8' : '#ffffff'; slLapis(G, T => T.poly([[x0 - 1.6, y0], [x0 + 1.6, y0], [x1 + 2.2, yb], [x1 - 2.2, yb]], c), { tepi: '#a894b8' });
    for (let k = 0; k < 5; k++) { const t = 0.25 + k * 0.15, x = x0 + (x1 - x0) * t, y = y0 + (yb - y0) * t; G.rect(x - 1, y, x + 1, y, k === 4 ? '#e43b44' : '#a8a0b8'); } }
  for (const s of [-1, 1]) slLapis(G, T => T.poly([[cx + s * 4, y0 + 1], [cx + s * 9, y0 - 7], [cx + s * 13, y0 - 5], [cx + s * 9, y0 + 3]], s < 0 ? '#ffffff' : '#fff3d8'), { tepi: '#a894b8' });
  return bpTepi(G.g);
}
const jdTumpuk = (bawah, atas) => { const dx = Math.floor((bawah[0].length - atas[0].length) / 2), dy = bawah.length - atas.length; atas.forEach((r, y) => r.forEach((v, x) => { if (v && bawah[y + dy]) bawah[y + dy][x + dx] = v; })); return bawah; };
// kursi selalu ikut pose duduk: tinggi dudukan dicari dari bawah paha tokohnya, kaki kursi sampai lantai (baris terbawah)
const JD_KAYU = ['#8b5a2b', '#c07a40', '#f0b070'], JD_BIRU = ['#3a5a86', '#4f8fc0', '#a8d0ee'];
function jdKursiSamping(g, W3) {
  const H = g.length, c = (g[0].length - 1) >> 1, G = slG(g[0].length, H); let hb = H - 9; for (let y = H - 1; y > H - 20; y--) if (g[y][c - 4]) { hb = y; break; }
  const x0 = c - 12, x1 = c + 6, y0 = H - 28; slLapis(G, T => { T.rect(x0, y0, x0 + 2, H - 2, W3[0]); T.rect(x1 - 2, hb + 2, x1, H - 2, W3[0]); T.rect(x0 + 5, hb + 2, x0 + 6, H - 2, hdDark(W3[0], 0.3)); }, { datar: true }); G.rect(x0, y0, x0, H - 2, W3[1]);
  slLapis(G, T => { T.rect(x0, y0 + 1, x0 + 5, y0 + 11, W3[1]); }); slLapis(G, T => T.rect(x0, hb, x1 + 1, hb + 2, W3[1])); G.rect(x0 + 1, hb, x1, hb, W3[2]); return bpTepi(G.g);
}
function jdKursiDepan(w, H, W3) { const c = (w - 1) >> 1, G = slG(w, H); slLapis(G, T => { for (const s of [-1, 1]) T.rect(c + s * 11 - 1, H - 24, c + s * 11 + 1, H - 2, W3[0]); T.rect(c - 12, H - 25, c + 12, H - 20, W3[1]); T.rect(c - 10, H - 15, c + 10, H - 12, W3[1]); }); G.rect(c - 11, H - 25, c + 11, H - 25, W3[2]); return bpTepi(G.g); }
// singgasana Bos Zonk: sandaran lebar & tinggi supaya tetap terlihat di balik jubah struk
function jdSinggasana(w, H, depan) {
  const c = (w - 1) >> 1, G = slG(w, H), U = '#6a35c8', m = JD_U.kuning; slLapis(G, T => { T.poly([[c - 21, H - 14], [c - 21, H - 36], [c - 17, H - 41], [c + 17, H - 41], [c + 21, H - 36], [c + 21, H - 14]], U); });
  slLapis(G, T => { for (const s of [-1, 1]) { T.rect(c + s * 20 - 2, H - 16, c + s * 20 + 2, H - 2, '#4a2496'); T.rect(c + s * 21 - 3, H - 20, c + s * 21 + 3, H - 16, m); T.ell(c + s * 18, H - 41, 2, 2, m); } if (!depan) T.rect(c - 18, H - 12, c + 18, H - 7, '#8a5cf0'); });
  G.rect(c - 19, H - 35, c - 19, H - 22, '#a878f0'); return bpTepi(G.g);
}
function jdRakit(k, pose, ex, o = {}) {
  let g = slRakit(`jd_${k}`, pose, ex, { w: 57, h: 52, ...o }); const W3 = o.biru || k === 'petugas' ? JD_BIRU : JD_KAYU;
  if (k === 'bos') g = jdTumpuk(jdJubah(g[0].length, g.length, /1$/.test(pose) ? 1 : /2$/.test(pose) ? 2 : 0), g);
  if (k === 'bos' && (o.duduk || (o.pose && o.pose.kL === JD_KURSI.kL))) return jdTumpuk(jdSinggasana(g[0].length, g.length, o.duduk), g);
  if (o.duduk) return jdTumpuk(jdKursiDepan(g[0].length, g.length, W3), g);
  return o.pose && o.pose.kL === JD_KURSI.kL ? jdTumpuk(jdKursiSamping(g, W3), g) : g;
}

// ---------- wajah besar 44x56 ----------
function jdWajah(key, ex) {
  const L = SL_LOOK[key]; if (!/^jd_/.test(ex)) { const g = slWajah(key, ex === 'biasa' ? undefined : ex); if (L.kumis2 && ex !== 'panik') { const c = hdDark(L.H, 0.05), y = ex === 'senang' ? 30 : 32; for (let i = -5; i <= 4; i++) if (Math.abs(i + 0.5) > 1) { g[y][22 + i] = c; g[y + 1][22 + i + (i < 0 ? -1 : 1)] = c; } } return g; }
  const G = slG(44, 56), cx = 22, cy = 25, S = L.S, K = PL_K, W = '#ffffff';
  slLapis(G, T => T.poly([[11, 43], [33, 43], [41, 50], [43, 57], [1, 57], [3, 50]], L.T)); if (L.rambut !== 'kerudung') slLapis(G, T => T.rect(17, 38, 26, 45, hdDark(S, 0.18)), { garis: false });
  slKepala(G, cx, cy, 1.8, L, 0);
  const r = (a, b, c, d, v) => G.rect(cx + a, cy + b, cx + c, cy + d, v), l = (a, b, c, d, v, t = 1) => G.line(cx + a, cy + b, cx + c, cy + d, v, t), e = (x, y, a, b, c) => G.ell(cx + x, cy + y, a, b, c), dua = f => { f(-1); f(1); };
  const A = L.rambut === 'kerudung' ? hdDark(S, 0.6) : L.H === '#4a2a86' ? '#3a206a' : hdDark(L.H, 0.1), S2 = hdDark(S, 0.16), M = hdMix(S, '#e8506a', 0.4), X = 7, alis = (a, b, c, d) => dua(s => l(s * a - (s < 0 ? 0 : 1), b, s * c - (s < 0 ? 0 : 1), d, A, 2)), hidung = () => { r(-1, 5, 0, 6, hdDark(S, 0.28)); };
  const air = (a, y0, y1) => { r(a, y0, a + 2, y1, SL_AIR); r(a, y0, a, y1 - 1, '#d8f6ff'); e(a + 1, y1, 1.5, 2, SL_AIR); };
  const mulutTurun = (w, y, c = '#8a2f48') => { r(-w, y, w - 1, y + 1, c); r(-w - 1, y + 1, -w - 1, y + 2, c); r(w, y + 1, w, y + 2, c); };
  // kelopak setengah turun, bola mata melihat ke bawah, bulu mata melengkung di ujung luar
  const mataTurun = basah => dua(s => { const a = s * X; e(a, 2, 4, 3, K); e(a, 2, 3.2, 2.2, W); r(a - 1, 2, a + 1, 4, K); if (basah) r(a - 3, 4, a + 3, 4, '#bfeaff'); r(a - 4, -2, a + 4, 0, hdDark(S, 0.1)); r(a - 4, 1, a + 4, 1, K); r(a + s * 4 - (s > 0 ? 0 : 1), 2, a + s * 4 + (s > 0 ? 1 : 0), 2, K); r(a - 3, 7, a + 2, 7, hdMix(S, '#5a4a9a', 0.3)); });
  if (ex === 'jd_letih') { dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a - 5, -4, a + 5, 0, S2); r(a - 5, 0, a + 5, 1, K); r(a - 1, 2, a + 1, 4, K); r(a - 4, 6, a + 3, 6, hdMix(S, '#5a4a9a', 0.5)); r(a - 3, 7, a + 2, 7, hdMix(S, '#5a4a9a', 0.3)); }); alis(3, -7, 11, -5); hidung(); mulutTurun(4, 12); }
  else if (ex === 'jd_sendu') { mataTurun(); alis(3, -8, 11, -5); hidung(); mulutTurun(3, 12); }
  else if (ex === 'jd_nangis') { mataTurun(true); dua(s => { const a = s * X; air(a + (s < 0 ? -3 : 1), 5, s < 0 ? 15 : 11); }); alis(3, -9, 11, -5); hidung(); mulutTurun(4, 12); r(-2, 15, 1, 15, hdDark(S, 0.2)); }
  else if (ex === 'jd_tegang') { dua(s => { const a = s * X; e(a, 1, 5, 6, K); e(a, 1, 4, 5, W); e(a, 1, 1.6, 2, K); r(a - 1, 0, a - 1, 0, W); }); alis(2, -9, 10, -7); hidung(); r(-5, 11, 4, 15, K); r(-4, 12, 3, 13, W); r(-2, 12, -2, 13, '#c9d2e0'); r(1, 12, 1, 13, '#c9d2e0'); r(15, -11, 15, -10, SL_AIR); r(14, -9, 16, -8, SL_AIR); r(13, -7, 17, -4, SL_AIR); r(14, -3, 16, -3, SL_AIR); r(14, -7, 14, -5, W); }
  else if (ex === 'jd_tunggu') { dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a + 1, -1, a + 3, 2, K); r(a + 1, -1, a + 1, -1, W); r(a - 5, -4, a + 5, -3, S2); }); l(-12, -7, -3, -4, A, 2); l(2, -4, 11, -7, A, 2); r(-1, -3, -1, -2, S2); hidung(); r(-4, 13, 4, 13, K); r(-3, 14, 3, 14, M); }   // menunggu hasil: alis mengerut, mata ke layar HP, bibir rapat
  else if (ex === 'jd_datar') { dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a - 1, 0, a + 1, 3, K); r(a - 5, -3, a + 5, -2, S2); }); alis(3, -7, 11, -7); hidung(); r(-4, 13, 3, 13, K); }   // datar: biasa saja, tidak senang dan tidak kesal
  else if (ex === 'jd_kesal') { dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a - 1, 0, a + 1, 3, K); r(a - 5, -4, a + 5, -2, S2); r(a - 4, 6, a + 3, 7, hdMix(S, '#e8344e', 0.5)); }); alis(2, -2, 11, -8); r(-1, -4, -1, -2, S2); r(1, -4, 1, -2, S2); hidung(); r(-7, 11, 6, 16, K); r(-6, 12, 5, 15, W); for (const x of [-4, -1, 2]) r(x, 12, x, 15, '#8a94a8'); r(-6, 14, 5, 14, '#8a94a8'); }   // kesal: alis menukik, gigi gemeretak
  else if (ex === 'jd_marah') { dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); e(a, 1, 1.6, 2, K); r(a - 5, -4, a + 5, -2, S2); r(a - 4, 5, a + 3, 5, SL_AIR); }); r(9, 6, 10, 8, SL_AIR); alis(2, -3, 11, -7); hidung(); mulutTurun(5, 12); }
  else if (ex === 'jd_curiga') { dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a + 1, 0, a + 3, 3, K); r(a + 1, 0, a + 1, 0, W); r(a - 5, -4, a + 5, s < 0 ? -1 : -3, S2); }); l(-12, -5, -3, -4, A, 2); l(2, -8, 11, -8, A, 2); hidung(); r(-3, 12, 5, 13, K); r(5, 11, 6, 12, K); }
  else if (ex === 'jd_licik') { dua(s => { const a = s * X; e(a, 1, 5, 4, K); e(a, 1, 4, 3, W); r(a, 0, a + 2, 3, K); r(a, 1, a, 1, W); r(a - 5, -4, a + 5, 0, S2); r(a - 5, 0, a + 5, 0, K); }); l(-12, -5, -3, -3, A, 2); l(2, -8, 11, -9, A, 2); hidung(); for (let y = 0; y <= 5; y++) { const h = [9, 9, 8, 6, 4, 2][y]; r(-h + 1, 9 + y, h, 9 + y, K); if (y && y < 4) r(-h + 2, 9 + y, h - 1, 9 + y, W); } r(3, 10, 5, 12, JD_U.kuning); r(10, 7, 11, 9, K); r(0, 17, 1, 18, A); r(-1, 16, 2, 16, A); }
  if (L.kumis2) { const y = ex === 'jd_tegang' ? 9 : 9; r(-6, y, -2, y, A); r(1, y, 5, y, A); r(-7, y + 1, -3, y + 1, A); r(2, y + 1, 6, y + 1, A); }
  if (L.oli) r(11, 8, 14, 9, '#3a3038');
  return bpTepi(G.g);
}
const JD_WAJAH = { hendra: ['biasa', 'senang', 'jd_tegang', 'jd_tunggu', 'jd_letih', 'jd_sendu', 'jd_nangis'], hendra_lelah: ['jd_tegang', 'jd_letih', 'jd_sendu', 'jd_nangis'], hendra_montir: ['biasa', 'senang', 'jd_letih'], wulan: ['biasa', 'senang', 'jd_letih', 'jd_curiga', 'jd_marah', 'jd_sendu', 'jd_nangis'], nisa: ['jd_nangis', 'biasa', 'senang', 'jd_curiga', 'jd_sendu', 'haru'], bos: ['jd_tegang', 'biasa', 'senang', 'jd_licik', 'jd_curiga', 'panik'], umpan: ['biasa', 'senang'], hampir: ['biasa', 'jd_tegang', 'jd_letih'], hampir_biasa: ['senang'], cicil: ['biasa', 'senang', 'jd_licik'], petugas: ['biasa', 'senang'] };
const jdNama = ex => ex.replace(/^jd_/, '');

// ---------- Andi: kepala sprite tetap, badan & lengan digambar per pose ----------
const JD_ANDI_L = { S: '#e0a87a', H: '#1a1c2c', rambut: 'andi', jd: true };
const jdAndiMuka = ex => { const g = bpBadan('andi', 0, true), G = bpAlat(g), S = bpKulit('andi'); G.W = 29; G.H = 40; G.rect(8, 10, 20, 16, S); G.rect(9, 17, 19, 18, S); slMimik(G, 14, 12, JD_ANDI_L, ex, 0); return bpTepi(g); };
// Badan = sprite Andi berdiri (makeTokohHD) apa adanya: kepala, badan, kaki, dan sepatu sama di semua pose; yang digambar ulang hanya lengan (tebal 3) dan, bila melangkah, kaki (tebal 5, sepatu 6x2).
// Telapak kaki di baris 51, sumbu badan di kolom 28 = titik pijak sprite `andi`, jadi ganti pose tidak menggeser badan.
function jdAndi(pose, ex, f = 0) {
  const G = slG(57, 52), S = '#e0a87a', U = '#8a5cc9', B = '#3b5dc9', B2 = hdDark(B, 0.12), O = '#ef7d57', SP = '#2b2a36', K = PL_K;
  const badan = ({ dx = 14, dy = 12, lean = 0, kaki = true, ekor = true, lepas = 'LR' } = {}) => {      // lean: badan condong ke kiri (sel di puncak bahu), pinggul diam
    const g = makeTokohHD('andi', 0).map(r => r.map(c => c === '.' ? null : c)), H = bpAlat(g); H.W = 29; H.H = 40;
    for (let y = 22; y <= 31; y++) for (const [s, a, b] of [['L', 3, 7], ['R', 21, 25]]) if (lepas.includes(s)) H.rect(a, y, b, y, null);
    if (!ekor) for (let y = 23; y <= 30; y++) H.rect(9, y, 12, y, g[y][13] && y > 22 ? (y >= 27 && y <= 29 ? hdDark(U, 0.28) : U) : U);
    H.rect(8, 10, 20, 16, S); H.rect(9, 17, 19, 18, S); const kc = g.slice(0, 9).map(r => r.slice()); slMimik(H, 14, 12, JD_ANDI_L, ex, 0); if (pose === 'duduk') kc.forEach((r, y) => r.forEach((c, x) => { g[y][x] = c; }));   // alis tidak menimpa kacamata
    g.forEach((r, y) => { if (y > 31 && !kaki) return; const q = y > 31 ? 0 : -Math.round(lean * Math.min(1, (31 - y) / 10)); r.forEach((c, x) => { if (c) G.px(x + dx + q, y + dy, c); }); });
  };
  const kaki = (a, b, c, sepatu) => { slLapis(G, T => T.batang(...a, ...b, 5, c)); slLapis(G, T => T.rect(...sepatu, SP)); };
  const lengan = (a, b, c) => slLapis(G, T => { T.batang(...a, ...b, 3, U); T.batang(...b, ...c, 3, U); }, { tepi: K });
  const tangan = (x, y) => slLapis(G, T => T.rect(x - 1, y - 1, x + 1, y + 1, S));
  const telapak = (x, y, jempol) => { slLapis(G, T => { T.rect(x - 1, y - 2, x + 1, y + 1, S); T.px(x + 2 * jempol, y, S); }); G.px(x, y - 2, hdDark(S, 0.3)); };   // telapak terbuka: 3 lebar + jempol 1 sel
  if (pose === 'meluncur') {                                    // di dalam pipa: kaki dulu, tangan terangkat, syal terbang ke atas
    const g = f ? 2 : 0; slLapis(G, T => T.poly([[27, 30], [31, 18], [33, 8 + g], [38, 10 + g], [36, 19], [31, 32]], O)); for (const y of [13, 18, 23]) G.rect(31, y + g, 37, y + g, G.get(34, y + g) === O ? '#b13e53' : null);
    kaki([29, 40], [37, 39 - g / 2], B2, [41, 34 - g, 42, 39 - g]); badan({ dx: 12, dy: 9, lean: 4, kaki: false, ekor: false }); kaki([26, 41], [34, 44], B, [38, 40, 39, 45]);
    lengan([17, 32], [12, 32 - g / 2], [9, 28 + g]); tangan(8, 25 + g); lengan([29, 32], [35, 32 + g / 2], [39, 28 - g]); tangan(40, 25 - g);
    for (const [x, y] of [[3, 36], [12, 46], [50, 26]]) G.rect(x, y - g, x + 1, y + 3 - g, '#ffffff');
  } else if (pose === 'tempel' || pose === 'ketuk') {           // menempel di kaca dari sisi pabrik (telapak setinggi dagu) atau mengetuk
    const g = f ? 3 : 0; badan(); lengan([21, 35], [16, 37], [14, 32]); telapak(14, 29, 1); lengan([35, 35], [40, 37 - g], [42, 32 - g]);   // mengetuk: siku ikut naik, panjang lengan tetap
    if (pose === 'tempel') telapak(42, 29, -1); else { tangan(42, 29 - g); if (f) for (const [x, y] of [[46, 22], [48, 26], [42, 19]]) G.rect(x, y, x + 1, y + 1, '#ffffff'); }
  } else if (pose === 'panik') {                                // dua tangan memegang pipi
    badan(); lengan([21, 35], [16, 36], [16, 31]); tangan(17, 29); lengan([35, 35], [40, 36], [40, 31]); tangan(39, 29);
  } else if (pose === 'duduk') {                                // di kursi (sandaran di belakang): f 0 tangan di pangkuan, 1 memegang cangkir, 2 menyeruput, 3 kaget
    for (const [s, c] of [[-1, B2], [1, B]]) { const x = s < 0 ? 20 : 29; slLapis(G, T => { T.rect(x + (s > 0 ? 1 : 0), 43, x + 6, 49, c); }); slLapis(G, T => T.rect(x, 50, x + 6, 51, SP)); G.rect(x + 1, 45, x + 6, 45, hdLite(c, 0.14)); } badan({ dy: 13, kaki: false });
    if (f === 3) { lengan([21, 36], [16, 37], [16, 32]); tangan(17, 30); lengan([35, 36], [40, 37], [40, 32]); tangan(39, 30); }
    else { const y = f === 2 ? 31 : 39; if (f) { slLapis(G, T => { T.rect(25, y, 31, y + 5, '#ffffff'); T.rect(32, y + 1, 33, y + 4, '#ffffff'); }, { tepi: K }); if (f === 1) G.rect(26, y, 30, y, '#5a3420'); G.rect(32, y + 2, 32, y + 3, '#c9d2e0'); }
      const q = f ? y + 3 : 43; lengan([21, 36], [17, 41 - (f === 2 ? 1 : 0)], [f ? 21 : 22, q + (f ? 1 : 0)]); tangan(f ? 23 : 25, q); lengan([35, 36], [39, 41 - (f === 2 ? 1 : 0)], [f ? 36 : 34, q + (f ? 1 : 0)]); tangan(f ? 34 : 31, q); }
    return jdTumpuk(jdKursiDepan(57, 52, JD_KAYU), bpTepi(G.g));
  } else if (pose === 'jatuh') {                                // terduduk di karpet: f 0 baru mendarat, 1 mengusap kepala
    badan({ dy: 18, kaki: false }); lengan([21, 41], [17, 44], [16, 47]); tangan(16, 49); if (f) { lengan([35, 41], [40, 42], [40, 37]); tangan(39, 35); } else { lengan([35, 41], [39, 44], [40, 47]); tangan(40, 49); }
    G.rect(25, 46, 31, 50, B2);                                 // pinggul; lutut ditekuk ke arah penonton, telapak sepatu di depan badan
    for (const [x, c] of [[19, B2], [31, B]]) { slLapis(G, T => { T.rect(x + 1, 42, x + 5, 42, c); T.rect(x, 43, x + 6, 48, c); }); G.rect(x + 1, 43, x + 5, 43, hdLite(c, 0.18)); slLapis(G, T => T.rect(x, 47, x + 6, 51, SP)); G.rect(x + 1, 48, x + 5, 48, '#5a586c'); G.rect(x + 1, 50, x + 5, 50, '#5a586c'); }
  } else if (pose === 'siap') {                                 // gambar antara: lengan setengah terangkat (f 0 dua tangan, 1 tangan kanan saja)
    badan({ lepas: f ? 'R' : 'LR' }); lengan([35, 35], [39, 38], [42, 37]); tangan(44, 35); if (!f) { lengan([21, 35], [17, 38], [14, 37]); tangan(12, 35); }
  } else if (pose === 'ajak') {                                 // satu tangan melambai, satu santai
    badan({ lepas: 'R' }); lengan([35, 35], [40, 36], f ? [43, 32] : [41, 31]); telapak(f ? 45 : 42, f ? 29 : 28, -1);
  } else if (pose === 'garuk') {                                // menggaruk kepala (Bab 4)
    const g = f ? 1 : 0; badan({ lepas: 'R' }); lengan([35, 35], [40 + g, 29 + g], [39 + g, 25 + g]); tangan(38 + g, 23 + g);   // bahu-siku 7,8 + siku-telapak 6,3 = 14,1 sel di kedua bingkai; siku ikut bergerak
  } else if (pose === 'sapu') {                                 // menyapu konfeti: f 0 sapu ditarik, 1 disorong; kaki tetap
    const g = f ? 5 : 0, q = f ? 2 : 0; kaki([20, 45], [18, 48], B2, [14, 50, 19, 51]); kaki([28, 45], [30, 48], B, [29, 50, 34, 51]); badan({ dx: 10, dy: 13, kaki: false });
    slLapis(G, T => T.batang(26, 36, 42 + g, 45, 2, '#c08a50')); slLapis(G, T => T.poly([[38 + g, 42], [44 + g, 41], [49 + g, 51], [38 + g, 51]], '#e8b84a')); for (let i = 0; i < 4; i++) G.line(40 + i * 2 + g, 45, 40 + i * 3 + g, 51, '#a87820'); G.rect(39 + g, 43, 44 + g, 43, '#e8593f');
    lengan([31, 36], [34, 38], [35 + q, 40]); tangan(36 + q, 42); lengan([17, 36], [20, 41], [25, 39]); tangan(28, 38);
    [[1, 49], [4, 46], [7, 50], [51, 46], [54, 49], [48, 48]].forEach(([x, y], i) => G.rect(Math.min(55, x + (i > 2 ? (f ? 2 : 0) : 0)), y - (f && i > 2 ? 2 : 0), Math.min(56, x + 1 + (i > 2 && f ? 2 : 0)), y - (f && i > 2 ? 2 : 0), [JD_U.pink, JD_U.cyan, JD_U.kuning, '#7af0b0', JD_U.pink, JD_U.cyan][i]));
  } else if (f < 2) {                                           // cabut f 0/1: menarik kabel, badan condong ke belakang; telapak kaki tidak bergeser
    const g = f; kaki([21, 45], [17, 48], B2, [13, 50, 18, 51]); kaki([27, 45], [32, 48], B, [32, 50, 37, 51]); badan({ dx: 10, dy: 13, lean: 3 + g * 2, kaki: false });
    for (let x = 24; x < 57; x++) { const y = 37 - Math.round((x - 24) * 0.1); G.rect(x, y, x, y + 2, '#1c2434'); G.px(x, y, '#6a7298'); }
    lengan([28 - 2 * g, 36], [31 - 2 * g, 37], [33 - 2 * g, 37]); tangan(35 - 2 * g, 37); lengan([15 - 2 * g, 36], [19 - 2 * g, 41], [24 - 2 * g, 39]); tangan(27 - 2 * g, 38);
    G.rect(35, 17, 36, 19, SL_AIR); G.rect(38, 22, 39, 24, SL_AIR);
  } else {                                                      // f 2: colokan lepas, diangkat
    for (const [a, b, c, d] of [[45, 26, 50, 32], [50, 32, 47, 39], [47, 39, 52, 45], [52, 45, 51, 51]]) { G.line(a, b, c, d, '#1c2434', 3); G.line(a + 1, b, c + 1, d, '#6a7298', 1); }
    badan(); lengan([21, 35], [16, 38], [19, 41]); tangan(21, 41); lengan([35, 35], [40, 35], [42, 31]);
    slLapis(G, T => T.rect(40, 18, 48, 26, '#3a4058'), { tepi: K }); G.rect(41, 19, 47, 19, '#6a7298'); G.rect(42, 14, 43, 17, '#dfe6f0'); G.rect(45, 14, 46, 17, '#dfe6f0'); tangan(43, 28); for (const [x, y] of [[39, 11], [49, 12], [52, 19]]) G.rect(x, y, x + 1, y + 1, '#ffe14a');
  }
  return bpTepi(G.g);
}
const JD_ANDI = [['panik', 'panik', 'panik', 0], ['siap', 'siap', 'jd_sendu', 0], ['siap_ajak', 'siap', 'senang', 1], ['meluncur_0', 'meluncur', 'teriak', 0], ['meluncur_1', 'meluncur', 'teriak', 1], ['meluncur_senang', 'meluncur', 'senang', 0], ['tempel', 'tempel', 'jd_sendu', 0], ['tempel_teriak', 'tempel', 'teriak', 0], ['ajak_0', 'ajak', 'senang', 0], ['ajak_1', 'ajak', 'senang', 1], ['ketuk_0', 'ketuk', 'teriak', 0], ['ketuk_1', 'ketuk', 'teriak', 1], ['sapu_0', 'sapu', 'jd_letih', 0], ['sapu_1', 'sapu', 'jd_letih', 1], ['cabut_0', 'cabut', 'jd_marah', 0], ['cabut_1', 'cabut', 'jd_marah', 1], ['cabut_lepas', 'cabut', 'senang', 2], ['duduk', 'duduk', 'senang', 0], ['duduk_pegang', 'duduk', 'senang', 1], ['duduk_minum', 'duduk', 'senang', 2], ['duduk_curiga', 'duduk', 'jd_curiga', 1], ['duduk_panik', 'duduk', 'panik', 3], ['jatuh_0', 'jatuh', 'panik', 0], ['jatuh_1', 'jatuh', 'jd_sendu', 1]];

function buildJudolTokoh(scene, { pasang, jalan, add, kanvas }) {
  const F = [0, 1, 2], P0 = ['diam', 'jalan1', 'jalan2'];
  Object.keys(JD_LOOK).forEach(k => {
    const n = `jd_${k}`, o = k === 'bos' ? {} : { w: 41, h: 50 };
    const ex0 = k === 'hendra_lelah' ? 'jd_letih' : null; jalan(n, F.map(f => jdRakit(k, P0[f], ex0, o))); jalan(`${n}_samping`, F.map(f => jdRakit(k, ['pl_samping', 'jalan1', 'jalan2'][f], ex0, { ...o, ...(f ? { pose: { hadap: 3 } } : {}) })));
    const eks = [...new Set([...(JD_WAJAH[k] || []), 'senang'])].filter(e => e !== 'biasa'); eks.forEach(ex => pasang(`${n}_${jdNama(ex)}`, jdRakit(k, JD_EKS[ex] || 'diam', ex, o)));
    [null, ...eks].forEach(ex => { const a = ex ? `_${jdNama(ex)}` : ''; pasang(`${n}_duduk_kursi${a}`, jdRakit(k, ex ? JD_EKS[ex] || 'diam' : 'pl_samping', ex, { ...o, pose: { ...JD_KURSI } })); pasang(`${n}_duduk_meja${a}`, jdRakit(k, ex ? JD_EKS[ex] || 'diam' : 'diam', ex, { ...o, duduk: true })); if (['hendra_lelah', 'wulan', 'nisa'].includes(k)) pasang(`${n}_duduk_biru${a}`, jdRakit(k, ex ? JD_EKS[ex] || 'diam' : 'pl_samping', ex, { ...o, biru: true, pose: { ...JD_KURSI } })); });
    (JD_WAJAH[k] || []).forEach(ex => add(`${n}_face_${jdNama(ex)}`, kanvas(jdWajah(n, ex))));
  });
  JD_ADEGAN.forEach(([k, nama, pose, ex, kursi, o]) => pasang(`jd_${k}_${nama}`, jdRakit(k, pose, ex, { ...(kursi ? { pose: JD_KURSI } : {}), ...(o || {}) })));
  ['jd_datar', 'jd_kesal'].forEach(ex => add(`jd_hendra_face_${jdNama(ex)}`, kanvas(jdWajah('jd_hendra', ex))));
  JD_ANDI.forEach(([n, pose, ex, f]) => pasang(`jd_andi_${n}`, jdAndi(pose, ex, f))); ['teriak', 'senang'].forEach(ex => pasang(`jd_andi_${ex}`, slAndi(ex))); ['jd_sendu', 'jd_marah', 'jd_curiga'].forEach(ex => pasang(`jd_andi_${jdNama(ex)}`, jdAndiMuka(ex)));
  jalan('jd_hampir_tas', F.map(f => jdRakit('hampir', P0[f], 'senang', { pose: { benda: 'jd_ransel' } })));
  jalan('jd_hampir_biasa_pulang_jalan', F.map(f => jdRakit('hampir_biasa', P0[f], 'senang', { pose: { benda: 'jd_ransel' } })));
}

// ============================================================
//  ALAT GAMBAR TEMPAT
// ============================================================
const jdTeks = (P, t, x, y, c, k = 1, b) => slTeks(P, t, x, y, c, k, b);
const jdNeon = (P, t, x, y, c, k = 1) => { const w = bpLebar(t, k); for (let r = 3; r > 0; r--) P.rect(Math.round(x - w / 2) - r * 2, y - r * 2, w + r * 4, 5 * k + r * 4, `rgba(${hdHex(c).join(',')},0.10)`); jdTeks(P, t, x, y, hdLite(c, 0.55), k, hdDark(c, 0.35)); };
const jdGeser = (P, dx, dy, x1 = 1e4, y1 = 1e4) => { const Q = hdPainter(1, 1), px = (x, y, c) => { if (x < x1 && y < y1) P.px(x + dx, y + dy, c); }; const R = { ...P, px }; R.rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, c); }; R.ell = (cx, cy, rx, ry, c) => { for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) if ((x * x) / (rx * rx + 0.4) + (y * y) / (ry * ry + 0.4) <= 1) px(cx + x, cy + y, c); }; R.line = (a, b, c, d, e, t = 1) => { const n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b))); for (let i = 0; i <= n; i++) R.rect(Math.round(a + (c - a) * i / n), Math.round(b + (d - b) * i / n), t, t, e); }; return R; };
const jdBintang = (P, x, y, r, c = JD_U.kuning) => { const t = []; for (let i = 0; i < 10; i++) { const a = -1.571 + i * 0.6283, q = i % 2 ? r * 0.46 : r; t.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } for (let Y = Math.floor(y - r); Y <= y + r; Y++) for (let X = Math.floor(x - r); X <= x + r; X++) { let d = false; for (let i = 0, j = 9; i < 10; j = i++) if ((t[i][1] > Y) !== (t[j][1] > Y) && X < (t[j][0] - t[i][0]) * (Y - t[i][1]) / (t[j][1] - t[i][1]) + t[i][0]) d = !d; if (d) P.px(X, Y, X + Y > x + y + r * 0.5 ? hdDark(c, 0.16) : c); } };
const jdPipa = (P, x0, y0, x1, y1, w = 14, c = '#b79af0') => { const v = x0 === x1, a = Math.min(v ? y0 : x0, v ? y1 : x1), n = Math.abs(v ? y1 - y0 : x1 - x0); for (let q = 0; q < w; q++) { const t = q / (w - 1), col = t < 0.08 || t > 0.92 ? '#4a2f86' : t < 0.28 ? '#efe4ff' : t > 0.72 ? hdDark(c, 0.3) : c; if (v) P.rect(x0 - (w >> 1) + q, a, 1, n, col); else P.rect(a, y0 - (w >> 1) + q, n, 1, col); } for (let k = 14; k < n; k += 34) { if (v) { P.rect(x0 - (w >> 1) - 2, a + k, w + 4, 4, '#6a45b8'); P.rect(x0 - (w >> 1) - 2, a + k, w + 4, 1, '#a88ae8'); } else { P.rect(a + k, y0 - (w >> 1) - 2, 4, w + 4, '#6a45b8'); P.rect(a + k, y0 - (w >> 1) - 2, 1, w + 4, '#a88ae8'); } } };
const jdUang = (P, x, y, s = 1) => { P.rect(x, y, 16 * s, 9 * s, '#4f9a6a'); P.rect(x + 1, y + 1, 16 * s - 2, 9 * s - 2, '#8fd0a0'); jdBunga(P, x + 11 * s, y + 4 * s, s > 1 ? 3 : 1, '#ff5f9a'); P.rect(x + 3 * s, y + 3 * s, 3 * s, 3 * s, '#4f9a6a'); };
const jdAmplop = (P, x, y, w, h, tebal = 0, kosong, polos) => { if (tebal) for (let i = 0; i < tebal; i++) { P.rect(x + 5 + i % 3, y - 3 - i * 3, w - 12, 6, '#4f9a6a'); P.rect(x + 6 + i % 3, y - 2 - i * 3, w - 14, 4, i % 2 ? '#8fd0a0' : '#ffb0a0'); } const C = '#fff0c4'; P.rect(x, y, w, h, C); P.rect(x, y + h - 2, w, 2, '#dcb878'); P.rect(x + w - 2, y, 2, h, '#ecd49a'); const m = x + (w >> 1), t = Math.round(h * 0.52); if (kosong) { P.rect(x + 3, y, w - 6, 4, '#8a6a3a'); P.line(x, y, m, y - t * 0.7, '#dcb878'); P.line(m, y - t * 0.7, x + w - 1, y, '#dcb878'); for (let j = 0; j < t * 0.7; j++) P.rect(Math.round(m - (w / 2) * (j / (t * 0.7))), Math.round(y - t * 0.7 + j), Math.round(w * (j / (t * 0.7))), 1, '#f4dca4'); } else { P.line(x, y + 1, m, y + t, '#c9a060'); P.line(m, y + t, x + w - 1, y + 1, '#c9a060'); } if (!polos) jdBunga(P, Math.round(x + w * 0.76), Math.round(y + h * 0.72), Math.max(2, Math.round(h * 0.13)), '#ff5f9a'); };
const jdLampuGantung = (P, x, y, nyala = 1) => { P.rect(x, 0, 1, y, '#5a3c2a'); for (let j = 0; j < 9; j++) P.rect(x - 4 - j, y + j, 9 + j * 2, 1, j < 2 ? '#ffb27a' : '#e8593f'); P.rect(x - 12, y + 9, 25, 2, '#b83a2a'); if (nyala) { P.ell(x, y + 12, 5, 3, '#fff6c8'); for (let j = 0; j < 40; j++) for (let i = -10 - j; i <= 10 + j; i++) if ((i + j) % 2 === 0) P.px(x + i, y + 14 + j, `rgba(255,240,170,${(0.2 * (1 - j / 40)).toFixed(2)})`); } };
const jdSorotLantai = (P, x, y, rx, c, a = 0.2) => { for (let j = -8; j <= 8; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / 8) ** 2 <= 1) P.px(x + i, y + j, `rgba(${hdHex(c).join(',')},${a})`); };

// ---------- RUMAH: ruang makan & dapur, tiga tahap (1 penuh, 2 berkurang, 3 kosong) ----------
// malam di rumah: ruangan meredup ke biru tua, kolam cahaya lampu yang hangat di atas meja (cx, cy); jendela dikecualikan
// tahap 1-3: makin redup dan makin dingin tiap bulan, kolam cahaya mengecil
const JD_MALAM = [[0.2, 0.46, 118, 0.2], [0.27, 0.47, 106, 0.15], [0.35, 0.45, 94, 0.09]];
function jdMalamHangat(P, cx, cy, [a, b, w, h] = [0, 0, 0, 0], tahap = 1) {
  const [dasar, tepi, R, hangat] = JD_MALAM[tahap - 1];
  const D = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; P.g.forEach((r, y) => r.forEach((v, x) => { if (!v || v[0] !== '#' || (x >= a && x < a + w && y >= b && y < b + h)) return; const t = Math.max(0, Math.min(1, (Math.hypot(x - cx, (y - cy) * 1.05) - 14) / R)) * 12, q = Math.min(12, Math.floor(t + (D[(y & 3) * 4 + (x & 3)] + 0.5) / 16)) / 12; r[x] = hdMix(hdMix(v, '#ff9a3c', hangat * (1 - q)), '#1a1646', dasar + tepi * q); }));
}
function jdDapur(P, tahap = 1, malam) {
  bpDinding(P, '#ffdf9a', '#d8904a', 98, 130); for (let x = 12; x < 320; x += 24) for (let y = 12; y < 96; y += 20) jdBunga(P, x + (y / 20 & 1) * 12, y, 1, '#ffc470'); bpLantai(P, 130, '#e0a868', '#d09658');
  // jendela + gorden kotak
  bpJendela(P, 214, 28, 46, 40); for (const x of [204, 258]) for (let y = 22; y < 78; y++) for (let i = 0; i < 12; i++) P.px(x + i, y, (i >> 2) + (y >> 2) & 1 ? '#ffffff' : '#ff8a6b'); P.rect(200, 19, 74, 3, '#8b5a2b');
  // pintu belakang
  P.rect(276, 30, 40, 106, '#7a4a2a'); P.rect(279, 33, 34, 103, '#c8703a'); for (const y of [38, 86]) { P.rect(284, y, 24, 40, '#a85a2c'); P.rect(284, y + 39, 24, 1, '#e08a50'); } P.rect(282, 84, 4, 4, '#ffd23f');
  // rak dinding + isi
  for (const y of [38, 62]) { bpKayu(P, 14, y, 84, 4, '#a8683a', y); P.rect(20, y + 4, 3, 5, '#7a4a2a'); P.rect(88, y + 4, 3, 5, '#7a4a2a'); }
  const toples = (x, y, c, isi) => { P.rect(x, y - 15, 10, 15, '#dff0f6'); P.rect(x + 1, y - 1 - isi, 8, isi, c); P.rect(x, y - 17, 10, 3, '#e8593f'); P.rect(x + 1, y - 13, 1, 10, '#ffffff'); };
  const T = [[18, 38, '#ffffff', 11], [31, 38, '#8a5230', 10], [44, 38, '#e8c25a', 9], [57, 38, '#c8503a', 11], [70, 38, '#6fae5a', 8], [18, 62, '#f0d8a0', 11], [31, 62, '#a86a3a', 9]]; T.forEach(([x, y, c, i], k) => { if (tahap === 1) toples(x, y, c, i); else if (tahap === 2) { if (k % 2 === 0) toples(x, y, c, 4); } else if (k === 0 || k === 5) toples(x, y, c, 1); });
  if (tahap < 3) { P.rect(48, 48, 20, 14, '#ffd23f'); P.rect(48, 48, 20, 3, '#ffe98a'); jdTeks(P, 'TEH', 58, 53, '#a83a2a'); } if (tahap === 1) { P.rect(71, 50, 16, 12, '#4f9a5a'); jdTeks(P, 'MIE', 79, 54, '#ffffff'); }
  // meja dapur + kompor + tabung
  P.rect(8, 96, 96, 6, '#f4ece0'); P.rect(8, 96, 96, 1, '#ffffff'); P.rect(10, 102, 92, 36, '#b86a3a'); for (const x of [12, 42, 72]) { P.rect(x, 105, 28, 30, '#d08a50'); P.rect(x + 1, 106, 26, 1, '#eab080'); P.rect(x + 22, 118, 3, 4, '#ffd23f'); }
  P.rect(16, 88, 38, 8, '#c9d2e0'); P.rect(16, 88, 38, 1, '#ffffff'); P.rect(20, 92, 4, 3, '#2b2f4a'); P.rect(46, 92, 4, 3, '#2b2f4a'); P.rect(20, 86, 12, 2, '#3a4058'); P.rect(38, 86, 12, 2, '#3a4058');
  if (tahap < 3) { P.rect(18, 76, 16, 10, '#8a94a8'); P.rect(18, 76, 16, 2, '#c9d2e0'); P.rect(14, 78, 4, 2, '#5a6478'); P.rect(34, 78, 4, 2, '#5a6478'); if (tahap === 1) for (const [a, b] of [[22, 70], [26, 66], [24, 61], [29, 71]]) P.ell(a, b, 2, 2, 'rgba(255,255,255,0.55)'); }
  P.ell(72, 86, 11, 10, '#ffffff'); P.rect(62, 87, 21, 9, '#ffffff'); P.rect(61, 85, 23, 1, '#e8593f'); P.rect(68, 75, 8, 2, '#e8593f'); P.rect(69, 90, 6, 3, '#ffd23f');
  // kulkas kecil dengan gambar bunga Nisa
  P.rect(110, 66, 34, 72, '#e8f0f0'); P.rect(110, 66, 34, 2, '#ffffff'); P.rect(141, 66, 3, 72, '#b8c8cc'); P.rect(110, 90, 34, 1, '#9ab0b6'); P.rect(114, 78, 2, 8, '#8a9aa2'); P.rect(114, 94, 2, 12, '#8a9aa2'); P.rect(120, 70, 16, 14, '#ffffff'); jdBunga(P, 128, 76, 3, '#ff7ab0'); P.rect(127, 80, 1, 3, '#4c9a5a'); P.rect(122, 97, 13, 16, '#fff6d8'); jdBunga(P, 128, 103, 2, '#7a9af0'); P.rect(126, 96, 5, 2, '#e8593f');
  // kalender + foto keluarga
  P.rect(150, 34, 39, 34, '#ffffff'); P.rect(150, 34, 39, 9, '#e8593f'); for (const x of [157, 181]) P.rect(x, 32, 2, 5, '#8a94a8'); jdBunga(P, 169, 38, 2, '#ffd0a0'); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) P.rect(153 + i * 7, 47 + j * 6, 5, 4, '#d8d0c0');
  P.rect(154, 76, 24, 18, '#8b5a2b'); P.rect(156, 78, 20, 14, '#bfe6f0'); for (const [x, c, h] of [[160, '#3f7fc0', 9], [166, '#4fc49a', 6], [172, '#d8557a', 8]]) { P.rect(x - 2, 92 - h, 5, h, c); P.ell(x, 91 - h, 2, 2, '#c98f62'); }
  // mesin jahit Wulan di sudut kanan
  bpKayu(P, 196, 106, 58, 5, '#a8683a', 5); P.rect(200, 111, 4, 33, '#7a4a2a'); P.rect(246, 111, 4, 33, '#7a4a2a'); P.rect(206, 100, 38, 6, '#2b3a66'); P.rect(236, 84, 8, 17, '#2b3a66'); P.rect(208, 82, 36, 8, '#2b3a66'); P.rect(208, 90, 6, 7, '#2b3a66'); P.rect(210, 97, 2, 4, '#c9d2e0'); P.rect(208, 82, 36, 1, '#6a80b8'); P.rect(219, 85, 12, 2, '#ffd23f'); if (tahap < 3) { P.rect(196, 102, 20, 4, '#ff9ac1'); P.rect(194, 105, 14, 18, '#ff9ac1'); P.rect(194, 121, 14, 2, '#ffffff'); }
  jdLampuGantung(P, 160, 14, 1);
  if (tahap === 3) { P.line(120, 6, 126, 20, '#e0b870'); P.line(126, 20, 122, 30, '#e0b870'); }
  if (malam) { jdMalamHangat(P, 160, 96, [214, 28, 46, 40], tahap); plMalamJendela(P, 214, 28, 46, 40); P.ell(160, 26, 5, 3, '#fff6c8'); }
}
// meja makan di depan tokoh: 1 penuh, 2 berkurang, 3 kosong
function jdMeja(P, tahap) {
  bpKayu(P, 4, 26, 132, 6, '#c07a40', 3); P.rect(4, 26, 132, 1, '#f0b070'); P.rect(6, 32, 128, 5, '#8b5a2b'); for (const x of [12, 122]) { P.rect(x, 37, 6, 27, '#8b5a2b'); P.rect(x, 37, 2, 27, '#b07a42'); }
  // taplak menyatu di sprite meja: menutup kolong sampai dekat lantai, jadi kaki tokoh & kursi di belakangnya tidak pernah terlihat terpotong
  const KR = ['#fff6e0', '#f6ecd6', '#e8dec8'][Math.max(0, tahap - 1)], MR = ['#ff8a6b', '#f29a80', '#d8a898'][Math.max(0, tahap - 1)];
  for (let x = 5; x < 135; x++) { const lp = Math.sin(x / 5.2), h = 59 + (lp > 0.55 ? 1 : 0) - (Math.abs(x - 70) > 61 ? 1 : 0); for (let y = 30; y <= h; y++) { const kotak = y > 45 && ((x - 5) >> 2) + ((y - 46) >> 2) & 1, c = y === 30 || y === 44 || y === 45 || y >= h - 1 ? MR : kotak ? MR : KR; P.px(x, y, lp > 0.6 ? hdLite(c, 0.18) : lp < -0.6 ? hdDark(c, 0.1) : c); } }
  for (let x = 18; x < 128; x += 26) jdBunga(P, x, 37, 2, MR); P.rect(5, 31, 130, 1, 'rgba(90,50,20,0.28)');
  if (tahap === 3) { P.rect(88, 47, 13, 10, '#b8c4d8'); for (let i = 0; i < 13; i += 3) { P.px(88 + i, 46, '#6a5a50'); P.px(88 + i, 57, '#6a5a50'); } for (let i = 0; i < 10; i += 3) { P.px(87, 47 + i, '#6a5a50'); P.px(101, 47 + i, '#6a5a50'); } }
  const piring = (x, isi) => { P.ell(x, 23, 11, 3, '#ffffff'); P.ell(x, 23, 8, 2, '#dfe6ee'); if (isi === 'telur') { P.ell(x, 21, 7, 2, '#ffffff'); P.ell(x, 20, 3, 2, '#ffb52e'); } if (isi === 'nasi') { P.ell(x - 1, 19, 7, 4, '#ffffff'); P.rect(x - 7, 21, 13, 1, '#dfe6ee'); } if (isi === 'potong') { P.rect(x - 2, 20, 5, 3, '#ffffff'); P.rect(x - 1, 20, 3, 2, '#ffb52e'); } }, gelas = (x, c) => { P.rect(x, 14, 7, 11, '#dff4fa'); P.rect(x + 1, 17, 5, 8, c); };
  if (tahap === 0) { if (P.siang) { piring(93, 'telur'); P.ell(114, 21, 8, 3, '#8a5a34'); for (const [a, b] of [[110, 18], [115, 17], [118, 19]]) P.ell(a, b, 3, 2, '#5cb04a'); gelas(127, '#c87a3a'); for (const [x, c] of [[72, '#e8593f'], [77, '#4f7fd0'], [46, '#ffd23f']]) P.rect(x, 24, 4, 2, c); } }
  else if (tahap === 1) { piring(26, 'telur'); piring(114, 'telur'); P.ell(91, 22, 12, 4, '#e8593f'); P.ell(91, 19, 10, 5, '#ffffff'); for (const [a, b] of [[85, 18], [91, 16], [97, 18]]) P.px(a, b, '#dfe6ee'); P.ell(47, 21, 8, 3, '#8a5a34'); for (const [a, b] of [[43, 18], [48, 17], [51, 19]]) P.ell(a, b, 3, 2, '#5cb04a'); P.ell(69, 23, 9, 2, '#c08a50'); for (const [a, b] of [[65, 22], [73, 22], [69, 21]]) { P.ell(a, b, 4, 2, '#ffd890'); P.ell(a, b, 2, 1, '#e0a850'); } gelas(8, '#c87a3a'); gelas(126, '#c87a3a'); }
  else if (tahap === 2) { piring(30, 'nasi'); piring(110, 'nasi'); piring(70, 'telur'); gelas(48, '#c8e8f4'); gelas(90, '#c8e8f4'); }
  else { piring(70, 'potong'); piring(30); piring(110); gelas(88, '#c8e8f4'); }
}
// gambar krayon Nisa: gajah + KEBUN BINATANG
function jdGajah(P) {
  P.rect(0, 0, 82, 66, '#ffffff'); P.rect(0, 64, 82, 2, '#e0dccf'); P.rect(33, 0, 16, 4, '#ffd23f'); const A = '#8fa8d8', D = '#6a84b8';
  P.rect(6, 45, 70, 2, '#7ac06a'); for (const x of [10, 22, 58, 70]) P.rect(x, 42, 1, 3, '#7ac06a'); P.ell(69, 13, 6, 6, '#ffb52e'); for (const [x, y] of [[69, 4], [60, 13], [63, 21]]) P.rect(x, y, 2, 2, '#ffb52e');
  P.ell(43, 28, 14, 10, A); for (const x of [32, 40, 49]) P.rect(x, 34, 6, 11, A); P.ell(26, 22, 9, 8, A); P.ell(31, 21, 5, 7, D); P.ell(31, 21, 3, 5, '#ffb0c8'); P.line(18, 24, 15, 34, A, 4); P.line(15, 34, 9, 31, A, 3); P.rect(21, 19, 2, 3, '#1a1c2c'); P.rect(19, 27, 4, 1, '#c8405a'); P.line(56, 25, 61, 31, D, 1);
  jdBunga(P, 12, 12, 3, '#ff5f9a'); jdBunga(P, 50, 12, 2, '#ff9a3c'); jdTeks(P, 'KEBUN BINATANG', 41, 52, '#c8405a'); P.rect(12, 59, 58, 1, '#ffcd75');
}
// bagian dalam pipa panjang, 320x640: pipa tepat di tengah (lebar 96), tanah + pipa rumah lain di sampingnya; digeser ke atas = meluncur
function jdLorong(P) {
  const r = mapRand(41), H = 640; for (let y = 0; y < H; y++) { const c = hdMix('#6a4426', '#3a1f5c', Math.min(1, y / 420)); P.rect(0, y, 320, 1, c); } for (let i = 0; i < 260; i++) { const x = r() * 316 | 0, y = r() * H | 0; P.rect(x, y, 2 + (r() * 5 | 0), 2 + (r() * 2 | 0), hdMix(r() < 0.5 ? '#8a6040' : '#4a2e1c', '#6a3a90', Math.min(1, y / 420))); }
  for (const x of [34, 286]) jdPipa(P, x, 0, x, H, 16); for (const [x, y] of [[34, 60], [286, 130], [34, 240], [286, 330], [34, 420], [286, 520]]) jdUang(P, x - 8, y);
  P.rect(108, 0, 104, H, '#4a2f86'); P.rect(110, 0, 4, H, '#efe4ff'); P.rect(114, 0, 4, H, '#b79af0'); P.rect(202, 0, 4, H, '#b79af0'); P.rect(206, 0, 4, H, '#7a5ac0'); for (let y = 0; y < H; y++) { const c = hdMix('#5a3a9a', '#a02a90', y / H); for (let x = 0; x < 84; x++) { const t = Math.abs(x - 41.5) / 42; P.px(118 + x, y, t > 0.86 ? hdDark(c, 0.42) : t > 0.66 ? hdDark(c, 0.26) : t > 0.4 ? hdDark(c, 0.12) : x > 26 && x < 34 ? hdLite(c, 0.12) : c); } }
  for (let i = 0; i < 90; i++) { const x = 122 + (r() * 76 | 0), y = r() * (H - 40) | 0; P.rect(x, y, 1, 14 + (r() * 26 | 0), `rgba(255,225,255,${(0.16 + r() * 0.3).toFixed(2)})`); }   // garis laju
  for (let y = 30; y < H; y += 80) for (const x of [121, 196]) { P.rect(x - 1, y - 1, 6, 10, '#2a1450'); P.rect(x, y, 4, 8, y % 160 < 80 ? '#ffe14a' : '#7ae8f0'); P.rect(x, y, 4, 2, '#ffffff'); }
  for (let y = 0; y < H; y += 40) { for (let x = 0; x < 84; x++) { const q = Math.round(7 * Math.sin(x / 83 * Math.PI)); P.rect(118 + x, y + q, 1, 3, 'rgba(20,8,50,0.42)'); P.rect(118 + x, y + 3 + q, 1, 1, 'rgba(230,200,255,0.35)'); } P.rect(106, y, 12, 6, '#6a45b8'); P.rect(202, y, 12, 6, '#6a45b8'); P.rect(106, y, 12, 1, '#c8a8ff'); P.rect(202, y, 12, 1, '#c8a8ff'); }
  for (let y = 22, i = 0; y < H; y += 80, i++) for (let j = 0; j < 7; j++) for (const s of [-1, 1]) P.rect(160 + s * (18 - j * 3) - 2, y + j * 2, 4, 3, i % 2 ? JD_U.pink : JD_U.cyan);
}
function jdBengkel(P, malam) {
  plBengkel(P); P.rect(82, 14, 156, 22, '#26304a'); P.rect(82, 14, 156, 2, '#ffd23f'); P.rect(82, 34, 156, 2, '#ffd23f'); P.rect(98, 47, 124, 16, '#fff3d8'); jdTeks(P, 'TAMBAL BAN, GANTI OLI', 160, 53, '#7a2f1f'); jdTeks(P, 'BENGKEL HENDRA', 160, 20, '#ffe98a', 2);
  if (malam) { plGelap(P, [[160, 66, 130]], []); jdLampuGantung(P, 160, 38, 1); }
}
function jdPuskesmas(P) {
  bpDinding(P, '#dff4ea', '#7cc8b4', 98, 130); bpLantai(P, 130, '#e8efe8', '#d4e2da'); P.rect(94, 10, 132, 20, '#2f9a8a'); P.rect(94, 10, 132, 2, '#8fe0d0'); jdTeks(P, 'PUSKESMAS', 160, 15, '#ffffff', 2);
  bpJendela(P, 14, 38, 54, 40); P.rect(236, 34, 34, 46, '#ffffff'); P.rect(238, 36, 30, 42, '#ffe98a'); jdTeks(P, 'CERITA', 253.5, 41, '#c8503a'); jdTeks(P, 'DULU', 253.5, 49, '#c8503a'); P.ell(248, 66, 5, 5, '#c98f62'); P.ell(259, 66, 5, 5, '#e0a878'); P.rect(243, 71, 10, 6, '#3f7fc0'); P.rect(254, 71, 10, 6, '#5ab8a8');
  P.rect(78, 44, 64, 34, '#ffffff'); P.rect(80, 46, 60, 30, '#bfe6dc'); jdTeks(P, 'BUTUH WAKTU', 110, 52, '#1f6a60'); jdTeks(P, 'TIDAK APA', 110, 62, '#1f6a60');
  // tirai periksa
  P.rect(276, 30, 44, 3, '#8a9aa2'); for (let x = 280; x < 320; x++) for (let y = 33; y < 130; y++) P.px(x, y, (x >> 2) % 3 ? '#a8dcf0' : '#7cc0dc'); P.rect(280, 128, 40, 3, '#5aa0c0');
  // meja petugas
  bpKayu(P, 128, 108, 68, 5, '#c89a62', 4); P.rect(132, 113, 60, 28, '#a87a48'); P.rect(136, 117, 24, 20, '#c89a62'); P.rect(164, 117, 24, 20, '#c89a62'); P.rect(134, 100, 16, 8, '#ffffff'); P.rect(136, 102, 10, 1, '#8a94a8'); P.rect(136, 104, 7, 1, '#8a94a8'); P.rect(178, 98, 8, 10, '#5a9ad0'); jdBunga(P, 182, 93, 3, '#ffffff'); P.rect(158, 99, 10, 9, '#2f9a8a'); P.rect(160, 101, 6, 3, '#bfe6dc');
  plTanaman(P, 32, 140, 26);
}
// ---------- PABRIK JUDI ONLEN ----------
function jdPabrik(P, o = {}) {                                  // kerangka ruang pabrik: panel ungu, lis neon, pipa di langit-langit
  const W = P.W; for (let y = 0; y < 130; y++) P.rect(0, y, W, 1, hdMix('#1c0f3c', '#3d2378', y / 130)); for (let x = 0; x < W; x += 40) { P.rect(x, 0, 1, 130, '#1a0e38'); P.rect(x + 1, 0, 1, 130, '#4f3090'); for (const y of [22, 60, 98]) { P.px(x + 4, y, '#7a55c8'); P.px(x + 36, y, '#7a55c8'); } } P.rect(0, 58, W, 1, '#1a0e38'); P.rect(0, 59, W, 1, '#4f3090');
  P.rect(0, 112, W, 18, '#24124a'); P.rect(0, 112, W, 2, JD_U.pink); P.rect(0, 114, W, 1, 'rgba(255,79,160,0.4)'); for (let x = 0; x < W; x += 16) for (let i = 0; i < 8; i++) P.rect(x + i, 122 + 0, 1, 6, i % 8 < 4 ? '#ffe14a' : '#24124a');
  bpLantai(P, 130, '#3a2470', '#331d64'); if (!o.tanpaPipa) { jdPipa(P, 0, 8, W, 8, 12); }
}
function jdArsip(P) {                                           // ruang catatan Bos Zonk: rak penuh buku merah, karpet, lampu; tengah kosong untuk tokoh
  jdPabrik(P); const r = mapRand(31);
  for (const x0 of [8, 228]) { P.rect(x0, 24, 84, 108, '#160a30'); P.rect(x0, 22, 84, 3, '#a878f0'); P.rect(x0, 24, 3, 108, '#6a45b8'); P.rect(x0 + 81, 24, 3, 108, '#6a45b8');
    for (let k = 0; k < 4; k++) { const y = 48 + k * 26; for (let x = x0 + 5; x < x0 + 74;) { const w = 5 + Math.floor(r() * 4), h = 15 + Math.floor(r() * 6), c = ['#7a1e58', '#9a2a4a', '#7a1e58', '#5a35b0', '#b8344a'][Math.floor(r() * 5)]; if (r() < 0.9) { P.rect(x, y - h, w, h, c); P.rect(x, y - h, 1, h, hdLite(c, 0.25)); P.rect(x + 1, y - h + 4, w - 2, 2, '#ffe14a'); P.rect(x + 1, y - 5, w - 2, 1, hdLite(c, 0.4)); } x += w + 1; } P.rect(x0, y, 84, 4, '#8a5cf0'); P.rect(x0, y, 84, 1, '#c4a8ff'); P.rect(x0, y + 4, 84, 2, '#120828'); } }
  P.ell(160, 156, 74, 15, '#7a1e58'); P.ell(160, 156, 68, 12, '#9a2a68'); P.ell(160, 156, 60, 9, '#8a2460');
  for (const x of [118, 202]) { P.rect(x, 14, 1, 14, '#120828'); for (let j = 0; j < 8; j++) P.rect(x - 3 - j, 28 + j, 7 + j * 2, 1, j < 2 ? '#ffe98a' : '#ffb52e'); P.ell(x, 37, 5, 2, '#fff6c8'); }
}
function jdLapisLantai(P) {                                     // potongan lantai antara rumah dan pabrik: ubin, tanah, kabel, atap pabrik
  P.rect(0, 0, 320, 4, '#7a4a2a'); P.rect(0, 0, 320, 1, '#e08a50'); for (let y = 4; y < 27; y++) P.rect(0, y, 320, 1, hdMix('#5a3424', '#2a1838', (y - 4) / 23)); const r = mapRand(12); for (let i = 0; i < 90; i++) P.rect(r() * 316, 6 + r() * 18, 3 + r() * 4, 2, r() < 0.5 ? 'rgba(255,190,130,0.16)' : 'rgba(20,8,30,0.3)');
  for (const [y, c] of [[12, JD_U.pink], [18, JD_U.cyan]]) for (let x = 0; x < 320; x++) P.rect(x, y + Math.round(Math.sin(x / 14 + y) * 2), 1, 2, hdDark(c, 0.25)); P.rect(0, 27, 320, 13, '#23273f'); P.rect(0, 27, 320, 2, '#5a6288'); P.rect(0, 38, 320, 2, '#12142a'); for (let x = 6; x < 320; x += 22) P.ell(x, 33, 2, 2, '#6a7298');
}
function jdSambutan(P) {
  jdPabrik(P); for (let x = 0; x < 320; x += 20) { const c = [JD_U.pink, JD_U.cyan, JD_U.kuning][x / 20 % 3]; for (let j = 0; j < 10; j++) P.rect(x + j, 16 + j, 20 - j * 2, 1, c); }
  P.rect(88, 32, 144, 24, '#1a0e38'); P.rect(88, 32, 144, 1, JD_U.pink); P.rect(88, 55, 144, 1, JD_U.pink); jdNeon(P, 'SELAMAT DATANG', 160, 39, JD_U.pink, 2);
  // gerbang & karpet
  P.rect(122, 64, 76, 66, '#120828'); P.rect(126, 68, 68, 62, '#5a35b0'); for (let j = 0; j < 62; j++) P.rect(126 + j / 4, 68 + j, 68 - j / 2, 1, hdMix('#8a5cf0', '#ffd0f0', j / 62)); for (const x of [118, 196]) { P.rect(x, 62, 6, 72, '#a878f0'); P.rect(x, 62, 2, 72, '#dcc4ff'); P.ell(x + 3, 60, 5, 5, JD_U.kuning); } for (let y = 130; y < 180; y++) { const w = 30 + (y - 130) * 0.9; P.rect(160 - w, y, w * 2, 1, '#c02a78'); P.rect(160 - w, y, 3, 1, JD_U.kuning); P.rect(160 + w - 3, y, 3, 1, JD_U.kuning); }
  // dinding foto pemenang
  for (let i = 0; i < 4; i++) for (const s of [0, 1]) { const x = s ? 214 + (i % 2) * 44 + 8 : 14 + (i % 2) * 44, y = 64 + (i >> 1) * 24; P.rect(x, y, 32, 20, JD_U.kuning); P.rect(x + 2, y + 2, 28, 16, ['#3fe0e8', '#ff9ac8', '#a878f0', '#7af0b0'][(i + s) % 4]); P.ell(x + 16, y + 9, 4, 4, ['#c98f62', '#e8b48c', '#8a5a3a'][(i + s) % 3]); P.rect(x + 11, y + 13, 11, 5, ['#e8593f', '#3f7fc0', '#ffffff'][(i * 2 + s) % 3]); P.rect(x + 14, y + 10, 4, 1, '#ffffff'); }
}
const JD_KOTAK = 8;
function jdJalur(P, n = -1, bintang) {                          // strip lampu 252x40: kotak 1..8, terakhir bintang. n = kotak yang menyala (0..7), bintang = menang
  P.rect(0, 0, 252, 40, '#120828'); P.rect(0, 0, 252, 2, '#a878f0'); P.rect(0, 38, 252, 2, '#6a35c8'); for (let i = 0; i < JD_KOTAK; i++) { const x = 6 + i * 30, akhir = i === 7, on = i === n, lewat = i < n; P.rect(x, 6, 28, 28, '#2e1a5c'); P.rect(x + 1, 7, 26, 26, on ? (akhir ? '#fff6c0' : '#ff7ac0') : lewat ? '#6a35a8' : '#3a2270'); if (on) { P.rect(x + 1, 7, 26, 2, '#ffffff'); P.rect(x + 4, 10, 20, 20, akhir ? JD_U.kuning : '#ffd0ea'); } if (akhir) jdBintang(P, x + 14, 20.5, 11, on ? '#ffffff' : JD_U.kuning); else { P.ell(x + 14, 20, on ? 7 : 5, on ? 7 : 5, on ? '#ffffff' : lewat ? '#a86ad8' : '#54348c'); } }
}
function jdHampirMenang(P) {
  jdPabrik(P); 
  const Q = hdPainter(252, 40); jdJalurMesin(Q); plTempel(P, Q.g, 34, 62);
  // pencetak kertas hasil (kiri) & corong uang (kanan)
  P.rect(2, 76, 32, 54, '#5a35b0'); P.rect(2, 76, 32, 2, '#a878f0'); P.rect(6, 82, 24, 8, '#120828'); P.rect(9, 84, 4, 4, '#7af0b0'); P.rect(3, 95, 30, 3, '#120828'); P.rect(5, 97, 26, 21, '#ffffff'); P.rect(8, 101, 20, 1, '#a8a0b8'); jdTeks(P, 'KALAH', 18, 108, '#e43b44'); P.rect(290, 76, 24, 54, '#5a35b0'); P.rect(290, 76, 24, 2, '#a878f0'); for (let j = 0; j < 14; j++) P.rect(288 + j / 2, 62 + j, 28 - j, 1, '#a878f0'); P.rect(295, 88, 14, 14, '#120828'); P.rect(297, 90, 10, 10, JD_U.cyan); P.rect(294, 108, 16, 4, JD_U.kuning);
  P.rect(34, 102, 252, 5, '#6a35c8'); for (const x of [60, 156, 254]) P.rect(x, 107, 6, 23, '#4a2a86');
}
// ---------- papan nama pabrik: LAPISAN TERPISAH, latarnya polos. Tidak ditaruh = tersembunyi ----------
// Tekstur: jd_papan_<tempat> (gaya bawaan) · jd_papan_<tempat>_neon · jd_papan_<tempat>_pelat. Ganti gaya semua adegan: JD_PAPAN_GAYA.
// tempat -> [lebar, tinggi, x tengah, y bawah] di latarnya: hampir = jd_latar_hampir, belah_h = jd_belah_h_*, belah_v = jd_belah_v_pabrik,
// hampir_v = jd_latar_hampir bila dipotong tegak untuk 9:16 (papan sempit, kamera di tengah ruang)
// Aturan: papan TIDAK tampil di cover dan di detik 0-3 tiap short (baru muncul sesudahnya); selalu lapisan sendiri, jangan digambar ke latar.
const JD_PAPAN_GAYA = 'pelat';                                  // pilihan pemilik
const JD_PAPAN = { hampir: [212, 48, 160, 60], belah_h: [184, 32, 285, 278], belah_v: [132, 48, 90, 176], hampir_v: [88, 56, 160, 60] };
function jdPapanNeon(P, k) {
  const kotak = (x, y, w, h, t) => { P.rect(x, y, w, h, '#120828'); P.rect(x, y, w, t, JD_U.cyan); P.rect(x, y + h - t, w, t, JD_U.cyan); };
  if (k === 'hampir_v') { kotak(4, 10, 80, 40, 1); jdNeon(P, 'JUDI', 44, 13, JD_U.pink, 3); jdNeon(P, 'ONLEN', 44, 32, JD_U.pink, 2); }
  else if (k === 'hampir') { kotak(4, 10, 204, 30, 2); jdNeon(P, 'JUDI ONLEN', 106, 15, JD_U.pink, 4); for (let i = 0; i < 17; i++) { const c = i % 2 ? '#ffe14a' : '#fff6c8'; P.rect(6 + i * 12.4, 7, 3, 3, c); P.rect(6 + i * 12.4, 41, 3, 3, c); } }
  else if (k === 'belah_h') { kotak(4, 4, 176, 24, 1); jdNeon(P, 'PABRIK JUDI ONLEN', 92, 11, JD_U.pink, 2); }
  else { kotak(4, 4, 124, 40, 1); jdNeon(P, 'JUDI', 66, 7, JD_U.pink, 3); jdNeon(P, 'ONLEN', 66, 26, JD_U.pink, 3); for (const x of [10, 119]) for (let i = 0; i < 4; i++) P.rect(x, 9 + i * 9, 3, 3, i % 2 ? '#fff3d8' : JD_U.kuning); }
}
function jdPapanPelat(P, k) {                                   // pelat logam digantung rantai: baut, karat, tulisan timbul; tidak menyala
  const [W, H] = JD_PAPAN[k], x0 = 3, y0 = k === 'belah_h' ? 4 : 6, w = W - 6, h = H - y0 - 2, r = mapRand(W + H);
  for (const x of [22, W - 24]) for (let y = 0; y < y0; y++) P.rect(x + (y & 1), y, 2, 1, y & 1 ? '#5a6074' : '#a8b0c0');
  for (let y = 0; y < h; y++) P.rect(x0, y0 + y, w, 1, hdMix('#a4acba', '#727a8c', y / h)); for (let i = 0; i < w * h / 26; i++) P.rect(x0 + 2 + r() * (w - 12), y0 + 2 + r() * (h - 4), 3 + r() * 6, 1, r() < 0.5 ? 'rgba(255,255,255,0.13)' : 'rgba(30,34,50,0.13)');
  for (const [cx, cy] of [[0, h - 1], [w - 1, h - 1], [w - 1, 0], [w * 0.62, h - 1]]) for (let i = 0; i < 90; i++) { const a = x0 + cx + (r() - 0.5) * 34 * r(), b = y0 + cy + (r() - 0.5) * 16 * r(); if (a >= x0 && a < x0 + w - 2 && b >= y0 && b < y0 + h - 1) P.rect(Math.floor(a), Math.floor(b), 1 + (r() < 0.4), 1, r() < 0.5 ? '#9a5a38' : '#b87848'); }   // karat di sudut
  P.rect(x0, y0, w, 1, '#dfe4ec'); P.rect(x0, y0, 1, h, '#c4cad6'); P.rect(x0, y0 + h - 1, w, 1, '#454c60'); P.rect(x0 + w - 1, y0, 1, h, '#525a6e');
  for (const bx of [x0 + 5, x0 + w - 6]) for (const by of [y0 + 5, y0 + h - 6]) { for (let j = 3; j < 9; j++) if (by + j < y0 + h - 1 && r() < 0.8) P.px(bx + 1, by + j, '#9a5a38'); P.ell(bx, by, 2, 2, '#4a5166'); P.rect(bx - 1, by - 1, 2, 2, '#e4e8f0'); P.px(bx, by, '#8a92a4'); }
  const cap = (t, y, s) => jdTeks(P, t, W / 2, y, '#2c3146', s, '#cdd3de');
  if (k === 'belah_h') cap('PABRIK JUDI ONLEN', y0 + 8, 2); else if (k === 'hampir_v') ['PABRIK', 'JUDI', 'ONLEN'].forEach((t, i) => cap(t, y0 + 4 + i * 14, 2)); else { const s = k === 'hampir' ? 3 : 2, t = 5 * s, g = k === 'hampir' ? 4 : 6, y = y0 + Math.round((h - t * 2 - g) / 2); cap('PABRIK', y, s); cap('JUDI ONLEN', y + t + g, s); }
}
function jdGudang(P) {
  jdPabrik(P); P.rect(98, 24, 124, 18, '#1a0e38'); jdNeon(P, 'GUDANG PESTA', 160, 28, JD_U.kuning, 2); for (const s of [0, 1]) { const X = s ? 214 : 6; for (const y of [58, 88, 118]) { P.rect(X, y, 100, 4, '#8a5cf0'); P.rect(X, y + 4, 100, 1, '#1a0e38'); } P.rect(X, 44, 4, 90, '#6a45b8'); P.rect(X + 96, 44, 4, 90, '#6a45b8');
    for (let k = 0; k < 8; k++) { const x = X + 8 + (k % 4) * 23, y = k < 4 ? 58 : 88, c = [JD_U.pink, JD_U.cyan, JD_U.kuning, '#7af0b0'][(k + s) % 4]; P.rect(x, y - 15, 17, 15, hdLite(c, 0.55)); P.rect(x, y - 15, 17, 3, c); P.rect(x + 6, y - 18, 5, 3, c); for (let i = 0; i < 9; i++) P.px(x + 2 + (i * 5) % 13, y - 11 + (i * 3) % 9, [JD_U.pink, '#5a35b0', '#2f9a8a'][i % 3]); } for (let k = 0; k < 4; k++) { const Q = jdGeser(P, X + 8 + k * 23, 100); jdTerompet(Q, [JD_U.kuning, JD_U.pink][k % 2]); } }
  const r = mapRand(4); for (let i = 0; i < 420; i++) { const a = r() * 6.28, q = Math.sqrt(r()), x = 160 + Math.cos(a) * q * 74, y = 138 - Math.abs(Math.sin(a)) * q * 22 + r() * 6; P.rect(x, y, 3, 2, [JD_U.pink, JD_U.cyan, JD_U.kuning, '#7af0b0', '#ffffff', '#ff9a3c'][i % 6]); }
}
function jdTerompet(P, c = JD_U.kuning) { P.rect(0, 9, 10, 3, c); P.rect(0, 9, 10, 1, hdLite(c, 0.5)); for (let j = 0; j < 7; j++) P.rect(10 + j, 9 - j * 0.8, 1, 3 + j * 1.6, hdDark(c, 0.08 * j / 3)); P.rect(-1, 8, 2, 5, '#ffffff'); }
function jdRuangPipa(P) {
  jdPabrik(P, { tanpaPipa: true }); jdPipa(P, 160, 0, 160, 52, 22); P.ell(160, 60, 26, 16, '#6a45b8'); P.ell(160, 58, 24, 14, '#b79af0'); P.ell(154, 53, 10, 4, '#efe4ff');
  jdPipa(P, 36, 62, 136, 62, 16); jdPipa(P, 184, 62, 284, 62, 16); for (const x of [40, 118, 202, 280]) { jdPipa(P, x, 62, x, 92, 16); }
  const isi = [['TOKO KOSONG', '#ff9a3c'], ['NAMA ORANG', '#7af0b0'], ['LAUT', '#3f9fe8'], ['ANGKA', JD_U.pink]]; [40, 118, 202, 280].forEach((x, i) => { P.rect(x - 34, 92, 68, 40, '#120828'); P.rect(x - 34, 92, 68, 2, isi[i][1]); P.rect(x - 32, 96, 64, 34, '#1f1246'); jdTeks(P, isi[i][0], x, 122, '#ffffff'); });
  P.rect(18, 104, 44, 14, '#5a3a5c'); for (let x = 18; x < 62; x += 6) P.rect(x, 98, 6, 6, x / 6 % 2 ? '#ffffff' : '#ff9a3c'); P.rect(34, 107, 10, 11, '#2a1a30'); P.rect(48, 107, 10, 6, '#3a2a44');                                                                               // toko tanpa barang
  P.rect(96, 100, 44, 18, '#fff3d8'); P.ell(107, 107, 4, 4, '#8a7a9a'); P.rect(101, 111, 12, 6, '#8a7a9a'); jdTeks(P, '?', 107.5, 105, '#ffffff'); for (const y of [104, 108, 112]) P.rect(118, y, 18 - (y % 5), 2, '#c9a878');
  P.rect(172, 98, 60, 22, '#2a6ac0'); for (let i = 0; i < 60; i++) P.rect(172 + i, 104 + Math.round(Math.sin(i / 4) * 2), 1, 16 - Math.round(Math.sin(i / 4) * 2), '#3f9fe8'); P.rect(196, 103, 16, 9, '#8fd0a0'); jdBunga(P, 206, 107, 1, '#ff5f9a');
  for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) P.ell(259 + i * 6, 101 + j * 7, 1, 1, [JD_U.pink, '#ff9ac8', '#a878f0'][j]);
}
function jdLoket(P) {                                           // gedung sebelah: persik, merah muda, emas. Hijau-teal HANYA untuk pertolongan (puskesmas, kartu bantuan)
  bpDinding(P, '#ffe2d0', '#f0a07c', 98, 130); bpLantai(P, 130, '#f8dcc4', '#ecc8ac'); for (let y = 0; y < 180; y += 8) for (let x = -8; x < 40; x += 16) { const X = x + (y / 8 & 1) * 8; if (X < 34) { P.rect(X, y, Math.min(15, 36 - X), 7, '#7a4a9a'); P.rect(X, y, Math.min(15, 36 - X), 1, '#9a6aba'); } } P.rect(36, 0, 3, 180, '#3a2050'); P.rect(0, 40, 36, 60, '#120828'); for (const [x, y, w, h] of [[30, 30, 12, 8], [34, 46, 9, 7], [32, 98, 12, 8]]) P.rect(x, y, w, h, '#7a4a9a');                                                             // tembok pabrik yang terbuka
  P.rect(80, 12, 186, 22, '#d8486e'); P.rect(80, 12, 186, 2, '#ffd98a'); P.rect(80, 32, 186, 2, '#ffd98a'); jdTeks(P, 'CEPAT DAN MUDAH', 173, 18, '#ffffff', 2); P.rect(76, 44, 194, 92, '#f0b04a'); P.rect(80, 48, 186, 50, '#fffaf0'); P.rect(80, 48, 186, 2, '#c8862a'); for (let i = 0; i < 5; i++) P.line(100 + i * 34, 96, 116 + i * 34, 52, '#ffeeda', 2);
  P.rect(70, 98, 206, 8, '#ffffff'); P.rect(70, 98, 206, 1, '#fff6e0'); P.rect(70, 105, 206, 2, '#e8a888'); P.rect(80, 112, 186, 20, '#f08aa4'); P.rect(80, 112, 186, 1, '#ffc4d0'); for (const x of [90, 256]) jdBunga(P, x, 122, 3, '#fff0f4');     // papan kosong; tulisan "KAMI INGAT IBU KAKAK" = benda loket_ingat, muncul sesudah diucapkan
  for (const x of [86, 254]) { P.rect(x, 86, 9, 12, '#f0b04a'); P.rect(x, 86, 9, 1, '#ffe0a0'); jdBunga(P, x + 2, 80, 3, '#c8a0f0'); jdBunga(P, x + 8, 82, 3, '#ffe0a0'); P.rect(x + 4, 83, 1, 4, '#a8783a'); }
  for (const [x, y, c] of [[293, 96, '#ff9ac1'], [307, 92, '#ffd23f'], [300, 82, '#c8a0f0']]) { P.line(x, y + 8, 300, 128, '#c8a890', 1); P.ell(x, y, 7, 8, c); P.rect(x - 3, y - 4, 2, 3, '#ffffff'); } P.rect(294, 128, 13, 14, '#f0b04a'); P.rect(294, 128, 13, 2, '#ffe0a0');
  P.rect(283, 36, 31, 30, '#ffffff'); jdTeks(P, 'ANTRE', 298, 41, '#d8486e'); jdTeks(P, '1', 298, 51, '#e8593f', 2);
}
function jdRuangKata(P, mati) {                                 // Mesin Pemanis Kata: kata jujur masuk dari kiri, kata manis keluar di kanan
  jdPabrik(P); const N = mati ? c => hdMix(c, '#3a3050', 0.62) : c => c; P.rect(84, 24, 152, 16, '#1a0e38'); if (mati) jdTeks(P, 'MESIN PEMANIS KATA', 160, 29, '#7a6a9a', 1); else jdNeon(P, 'MESIN PEMANIS KATA', 160, 29, JD_U.pink, 1);
  P.rect(104, 52, 112, 82, N('#e83f90')); P.rect(104, 52, 112, 3, N('#ff9ac8')); P.rect(212, 52, 4, 82, N('#a82068')); P.rect(108, 60, 104, 34, '#120828'); for (let j = 0; j < 14; j++) P.rect(112 + j * 1.5, 40 + j, 34 - j * 3, 1, N('#c8a0f0'));
  if (mati) { jdTeks(P, '.....', 160, 74, '#5a4a7a', 2); } else { for (let i = 0; i < 12; i++) P.ell(116 + i * 8, 70 + Math.round(Math.sin(i) * 6), 3, 3, ['#ff9ac8', '#ffe14a', '#7af0f0'][i % 3]); jdTeks(P, 'GULA KATA', 160, 82, '#ffffff'); }
  for (let i = 0; i < 4; i++) { P.ell(118 + i * 14, 106, 4, 4, N([JD_U.kuning, JD_U.cyan, '#7af0b0', '#ffffff'][i])); } P.rect(178, 100, 28, 14, '#120828'); P.rect(180, 102, mati ? 3 : 22, 10, N('#7af0b0')); P.rect(104, 120, 112, 14, N('#b02a70'));
  P.rect(20, 84, 84, 5, '#a878f0'); P.rect(216, 84, 84, 5, '#a878f0'); for (let x = 22; x < 300; x += 12) if (x < 100 || x > 216) P.ell(x + 4, 92, 3, 3, '#4a2a86'); for (const x of [28, 92, 226, 290]) P.rect(x, 95, 4, 35, '#4a2a86');
  const papan = (x, t, bg, fg) => { P.rect(x, 68, 40, 15, bg); P.rect(x, 68, 40, 1, hdLite(bg, 0.5)); jdTeks(P, t, x + 20, 73, fg); }; papan(40, 'KALAH', '#ffffff', '#c82a3a'); if (!mati) papan(244, 'HAMPIR!', '#ffe14a', '#a81e70'); else papan(244, 'KALAH', '#ffffff', '#c82a3a');
  // kabel ke stopkontak
  P.rect(250, 104, 18, 16, '#dfe6f0'); P.rect(255, 108, 2, 5, '#1a1c2c'); P.rect(261, 108, 2, 5, '#1a1c2c'); if (!mati) { P.rect(253, 106, 12, 9, '#2b2f4a'); P.line(216, 126, 236, 132, '#2b2f4a', 3); P.line(236, 132, 252, 124, '#2b2f4a', 3); P.line(252, 124, 258, 114, '#2b2f4a', 3); }                         // mati: kabelnya = lapisan jd_kabel_lepas, ditaruh bersama Andi yang memegang ujungnya
}
function jdPintu(P, buka) {                                     // pintu keluar tanpa gagang di dalam; empat dudukan kunci. buka = cahaya kuning rumah masuk
  jdPabrik(P); for (let y = 0; y < 130; y++) for (let x = 0; x < 320; x++) P.px(x, y, 'rgba(10,4,30,0.35)'); P.rect(104, 20, 112, 114, '#120828'); P.rect(108, 24, 104, 110, buka ? '#ffe9a0' : '#5a4a80');
  if (buka) { for (let y = 24; y < 134; y++) P.rect(108, y, 104, 1, hdMix('#fff6d0', '#ffc860', (y - 24) / 110)); P.rect(196, 14, 26, 126, '#4a3a70'); P.rect(196, 14, 3, 126, '#7a6aa8'); for (let y = 130; y < 180; y++) { const w = 52 + (y - 130) * 1.4; for (let i = -w; i <= w; i++) P.px(160 + i, y, 'rgba(255,220,120,0.45)'); } }
  else { P.rect(108, 24, 104, 3, '#8a7ab8'); for (const [x, y] of [[112, 30], [204, 30], [112, 126], [204, 126]]) P.ell(x, y, 2, 2, '#a89ad0'); for (let i = 0; i < 4; i++) P.rect(118, 36 + i * 24, 84, 18, '#463868'); for (let x = 112; x < 208; x++) P.rect(x, 132, 1, 2, '#ffd86b'); jdSorotLantai(P, 160, 136, 60, '#ffd86b', 0.28); }
  P.rect(118, 6, 84, 12, '#1a0e38'); jdNeon(P, 'KELUAR', 160, 9, buka ? '#7af0b0' : '#8a5cf0', 1);
}
const jdGembok = (P, buka, t) => { P.rect(0, 2, 98, 18, buka ? '#2f7a5a' : '#463868'); P.rect(0, 2, 98, 1, buka ? '#7af0b0' : '#6a5a98'); const c = buka ? '#7af0b0' : '#ffd23f'; P.rect(5, 9, 11, 9, c); P.rect(7, 4 - (buka ? 2 : 0), 1, 5, '#dfe6f0'); P.rect(8, 3 - (buka ? 2 : 0), 5, 1, '#dfe6f0'); if (!buka) P.rect(13, 4, 1, 5, '#dfe6f0'); P.rect(10, 12, 1, 3, '#1a1c2c'); jdTeks(P, t, 57, 6, '#ffffff', 2); };
// layar-layar dilihat dari dalam pabrik: tiap layar satu orang
function jdLangit(P, o = {}) {
  const W = P.W, H = P.H; for (let y = 0; y < H; y++) P.rect(0, y, W, 1, hdMix('#120828', '#2e1a5c', y / H)); let n = 0; const K = [['#3f7fc0', '#c98f62', '#2a2228'], ['#d8557a', '#e8b48c', '#3a2420'], ['#4fc49a', '#8a5a3a', '#1a1c2c'], ['#ffb52e', '#e0a878', '#5a3a2a'], ['#8a94a8', '#c98a5a', '#8a8a96']];
  for (let r = 0; r * 38 + 6 < H; r++) for (let q = 0; q < Math.ceil(W / 27); q++) { const x = 5 + q * 27 + (r % 2) * 8 - 4, y = 6 + r * 38, mati = o.mati && r === 1 && q === Math.floor(W / 54), k = K[(q * 3 + r * 2) % 5]; n++; P.rect(x, y, 19, 32, '#0c0520'); P.rect(x + 1, y + 1, 17, 30, mati ? '#1c1430' : (q + r) % 3 ? '#6a45d0' : '#d0408a'); if (mati) continue; P.rect(x + 1, y + 1, 17, 1, '#e8d8ff'); P.ell(x + 9, y + 13, 6, 6, k[1]); P.rect(x + 3, y + 6, 13, 4, k[2]); P.rect(x + 6, y + 13, 2, 2, '#1a1c2c'); P.rect(x + 11, y + 13, 2, 2, '#1a1c2c'); P.rect(x + 7, y + 17, 5, 1, '#5a2a30'); P.rect(x + 2, y + 20, 15, 7, k[0]); P.rect(x + 5, y + 27, 9, 3, '#ffe14a'); }
}
// ---------- luar ----------
const jdJendelaRumah = (P, x, y, nyala, w = 18, h = 15) => { P.rect(x - 2, y - 2, w + 4, h + 4, '#8b5a2b'); P.rect(x, y, w, h, nyala ? '#ffd86b' : '#33406e'); P.rect(x, y, w, 2, nyala ? '#fff3b8' : '#46548a'); P.rect(x + (w >> 1), y, 1, h, '#8b5a2b'); P.rect(x, y + (h >> 1), w, 1, '#8b5a2b'); };
function jdGang(P, saat) {                                      // Gang Kenanga tampak depan; jendela padam di malam hari, dinyalakan lewat prop jd_jendela_nyala
  const M = saat === 'malam', PG = saat === 'pagi', f = c => M ? hdMix(c, '#141c48', 0.5) : PG ? hdMix(c, '#ffb070', 0.1) : c, L = M ? ['#101a4a', '#33408c'] : PG ? ['#ffb98a', '#ffe9c0'] : ['#6cc4ee', '#dff4fc']; for (let y = 0; y < 134; y++) P.rect(0, y, 320, 1, hdMix(L[0], L[1], y / 134));
  if (M) { P.ell(276, 22, 10, 10, '#fff3c4'); P.ell(272, 19, 8, 8, '#1c2a62'); const r = mapRand(5); for (let i = 0; i < 40; i++) P.px(r() * 320, r() * 56, '#ffffff'); } else { P.ell(PG ? 48 : 276, PG ? 40 : 20, 11, 11, '#fff0a0'); slAwan(P, 110, 20, 0.8); slAwan(P, 220, 32, 0.6); }
  const rumah = (x, w, y, at, dd, pt) => { P.rect(x, y, w, 134 - y, f(dd)); P.rect(x, 124, w, 10, f(hdDark(dd, 0.25))); for (let j = 0; j < 22; j++) { const i = Math.round((22 - j) * 0.7); P.rect(x - 7 + i, y - 22 + j, w + 14 - i * 2, 1, j % 5 === 4 ? f(hdDark(at, 0.25)) : f(at)); } P.rect(x - 7, y, w + 14, 3, f(hdDark(at, 0.35))); P.rect(x + w - 26, y + 22, 18, 134 - y - 22, f('#6a4424')); P.rect(x + w - 24, y + 24, 14, 134 - y - 24, f(pt)); P.rect(x + w - 22, 108, 2, 3, f('#ffd23f')); };
  rumah(8, 74, 74, '#5a7ab0', '#e8eef4', '#4f8fc0'); jdJendelaRumah(P, 22, 90, false); rumah(112, 96, 64, '#d8593f', '#ffe2a0', '#c8703a'); jdJendelaRumah(P, 126, 84, false, 26, 18); rumah(238, 74, 74, '#5a9a6a', '#fff0dc', '#9a6ac0'); jdJendelaRumah(P, 252, 90, false);
  P.rect(142, 70, 34, 9, f('#8b5a2b')); jdTeks(P, 'NO. 12', 159, 72, M ? '#ffe98a' : '#fff3d8'); P.rect(116, 112, 40, 4, f('#a8683a')); for (const x of [120, 132, 144]) { P.rect(x, 104, 8, 8, f('#e8593f')); P.ell(x + 4, 101, 5, 4, f('#5cb04a')); if (!M) jdBunga(P, x + 4, 99, 1, '#ff7ab0'); }
  P.rect(92, 40, 4, 94, f('#5a6478')); P.rect(88, 36, 12, 5, f('#3a4258')); P.rect(90, 41, 8, 3, M ? '#fff0a8' : '#dfe6f0'); if (M) for (let j = 0; j < 90; j++) for (let i = -4 - j * 0.35; i <= 4 + j * 0.35; i++) if ((Math.round(i) + j) % 2 === 0) P.px(94 + i, 44 + j, 'rgba(255,230,140,0.16)');
  P.rect(0, 132, 320, 6, f('#b8c0c8')); P.rect(0, 132, 320, 1, f('#dfe6ec')); P.rect(0, 138, 320, 42, f('#7a808e')); P.noise(0, 138, 320, 42, f('#7a808e'), f('#6c7280'), 0.12, 3); for (let x = 10; x < 320; x += 44) P.rect(x, 160, 22, 3, f('#d8dce4'));
}
function jdKota(P) {                                            // kota malam, tiap layar HP berisi tulisan (panel kata dipasang terpisah)
  for (let y = 0; y < 180; y++) P.rect(0, y, 320, 1, hdMix('#0c1240', '#3a3a8c', y / 180)); const r = mapRand(8); for (let i = 0; i < 60; i++) P.px(r() * 320, r() * 70, '#ffffff'); P.ell(40, 26, 11, 11, '#fff3c4'); P.ell(35, 23, 9, 9, '#141a50');
  for (const [lap, c, y0] of [[0, '#232a64', 60], [1, '#1a1f50', 92], [2, '#12153c', 122]]) for (let x = -6; x < 320;) { const w = 24 + Math.floor(r() * 22), h = Math.floor(r() * 30); P.rect(x, y0 - h + 20, w, 180, c); P.rect(x, y0 - h + 20, w, 1, hdLite(c, 0.2)); if (lap === 2) for (let j = 0; j < 9; j++) P.rect(x - 3 + (9 - j), y0 - h + 11 + j, w + 6 - (9 - j) * 2, 1, '#241a48'); for (let b = y0 - h + 27; b < 178; b += 9) for (let a = x + 4; a < x + w - 5; a += 8) { const q = r(); if (q < 0.34) P.rect(a, b, 4, 5, q < 0.2 ? '#ffd86b' : '#ff7ac0'); } x += w + 2; }
}

// ============================================================
//  TEMPAT UTAMA: potongan melintang (rumah di atas, pabrik di bawah, layar HP jadi atap kaca)
// ============================================================
const jdTanah = (P, x, y, w, h) => { P.rect(x, y, w, h, '#7a4e30'); P.noise(x, y, w, h, '#7a4e30', '#6a4028', 0.18, 6); P.noise(x, y, w, h, '#7a4e30', '#946240', 0.08, 9); P.rect(x, y, w, 3, '#58a850'); P.rect(x, y, w, 1, '#8ad070'); for (let i = 5; i < w; i += 9) P.rect(x + i, y + 3, 2, 1 + i % 3, '#58a850'); const r = mapRand(12); for (let i = 0; i < w * h / 700; i++) { const a = x + 4 + r() * (w - 12), b = y + 10 + r() * (h - 14); P.ell(Math.round(a), Math.round(b), 3, 2, '#a89a8c'); P.px(a - 1, b - 1, '#d0c4b4'); } };
function jdRumahPotong(P, x, y, w, h, tahap = 1) {              // rumah terbelah: atap, dinding tebal, ruang makan (dan kamar bila lebar). y = bubungan, lantai di y + h
  const at = 40, yl = y + h, dl = y + at; for (let j = 0; j < at; j++) { const i = Math.round((at - j) * 0.9); P.rect(x - 12 + i, y + j, w + 24 - i * 2, 1, j % 6 === 5 ? '#a83e2a' : '#d8593f'); } for (let j = 14; j < at; j++) { const i = Math.round((at - j) * 1.15) + 12; P.rect(x - 12 + i, y + j, w + 24 - i * 2, 1, '#6a3f28'); } P.rect(x + 18, dl - 9, w - 36, 3, '#a8683a'); P.rect(x - 14, dl, w + 28, 5, '#8b5a2b');
  P.rect(x, dl + 5, w, yl - dl - 5, '#ffdf9a'); P.rect(x, dl + 5, 7, yl - dl - 5, '#e8b060'); P.rect(x + w - 7, dl + 5, 7, yl - dl - 5, '#c88a48'); P.rect(x + 7, yl - 26, w - 14, 26, '#d8904a'); P.rect(x + 7, yl - 26, w - 14, 1, '#ffc27a'); for (let a = x + 16; a < x + w - 12; a += 20) for (let b = dl + 14; b < yl - 30; b += 16) jdBunga(P, a, b, 1, '#ffc470'); P.rect(x - 4, yl - 6, w + 8, 6, '#a8683a'); P.rect(x - 4, yl - 6, w + 8, 1, '#e0a060');
  const D = jdGeser(P, x + 7, yl - 138, w - 14, 200), Z = hdPainter(320, 180); jdDapur(Z, tahap); plMalamJendela(Z, 214, 28, 46, 40);                             // benda dapur diambil dari ruang yang sama supaya senada
  const salin = (sx, sy, sw, sh, tx) => { for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) { const c = Z.g[sy + j][sx + i]; if (c && !['#ffdf9a', '#ffc470', '#d8904a', hdDark('#ffdf9a', 0.04), '#e0a868', '#d09658', hdDark('#d09658', 0.12), hdDark('#d09658', 0.4), hdLite('#d8904a', 0.35), hdDark('#d8904a', 0.3)].includes(c) && !(sy + j > 97 && c === hdDark('#d8904a', 0.35))) D.px(tx + i, sy + j - 6, c); } };
  salin(8, 45, 96, 93, 4); salin(110, 66, 34, 72, 104); if (w > 250) { salin(200, 25, 76, 54, w - 14 - 100); P.rect(x + w - 109, dl + 7, 80, 3, '#8b5a2b'); salin(194, 80, 62, 64, w - 14 - 92); }
  return { lantai: yl - 6, tengah: x + w / 2 };
}
const jdHiasLampu = (P, x, y, h = 22) => { P.rect(x, y, 1, h, '#5a3c2a'); const Q = jdGeser(P, x, y + h - 9); for (let j = 0; j < 9; j++) Q.rect(-4 - j, j, 9 + j * 2, 1, '#e8593f'); Q.ell(0, 11, 5, 3, '#fff6c8'); for (let j = 0; j < 52; j++) for (let i = -10 - j; i <= 10 + j; i++) if ((i + j) % 2 === 0) Q.px(i, 13 + j, `rgba(255,246,190,${(0.3 * (1 - j / 52)).toFixed(2)})`); };
function jdKaca(P, x, y, w, h) {                                // HP rebah sebagai atap kaca: bingkai gelap, kaca cyan, tombol daya
  P.rect(x + 3, y, w - 6, h, '#23273f'); P.rect(x, y + 3, w, h - 6, '#23273f'); P.rect(x + 3, y, w - 6, 2, '#5a6288'); P.rect(x + 14, y + 4, w - 28, h - 8, '#58c8e0'); for (let i = x + 20; i < x + w - 24; i += 38) for (let j = 0; j < h - 8; j++) P.rect(i - j, y + 4 + j, 10, 1, '#b8f0fa'); P.rect(x + 14, y + h - 5, w - 28, 1, '#ffffff'); P.ell(x + 7, y + (h >> 1), 2, 2, '#5a6288'); P.rect(x + w - 10, y + 6, 3, h - 12, '#5a6288'); P.rect(x + w * 0.3, y - 2, 18, 2, '#3a4060');
}
function jdBelahH(P, tahap = 1, malam, tutup) {                 // 640x360 untuk 16:9; tutup = loket sebelah masih tertutup tanah & bata (sebelum Bab 7)
  for (let y = 0; y < 176; y++) P.rect(0, y, 640, 1, hdMix('#141c58', '#5a5ab0', y / 176)); const r = mapRand(3); for (let i = 0; i < 90; i++) P.px(r() * 640, r() * 110, '#ffffff'); P.ell(70, 40, 15, 15, '#fff3c4'); P.ell(64, 36, 12, 12, '#212868');
  for (const [x, w, y, c] of [[-20, 90, 120, '#2a2f6c'], [84, 58, 132, '#242860'], [516, 70, 124, '#2a2f6c'], [598, 60, 134, '#242860']]) { P.rect(x, y, w, 60, c); for (let j = 0; j < 20; j++) P.rect(x - 6 + (20 - j), y - 20 + j, w + 12 - (20 - j) * 2, 1, hdLite(c, 0.12)); P.rect(x + 14, y + 14, 14, 12, '#ffd86b'); P.rect(x + 20, y + 14, 1, 12, c); }
  jdTanah(P, 0, 168, 640, 192); jdRumahPotong(P, 160, 6, 320, 162, tahap); jdHiasLampu(P, 322, 51);
  // pabrik di bawah tanah
  const X = 50, Y = 208, W = 470, H = 146, Q = jdGeser(P, X, Y, W, H); P.rect(X - 6, Y - 2, W + 12, H + 8, '#120828'); for (let y = 0; y < H; y++) Q.rect(0, y, W, 1, hdMix('#24124c', '#4a2c90', y / H)); for (let x = 0; x < W; x += 47) { Q.rect(x, 0, 1, H, '#1a0e38'); Q.rect(x + 1, 0, 1, H, '#5f3ca8'); }
  Q.rect(0, H - 22, W, 22, '#331d64'); Q.rect(0, H - 22, W, 2, JD_U.pink); for (let x = 0; x < W; x += 16) Q.rect(x, H - 12, 8, 3, '#ffe14a');
  jdPipa(P, 322, 172, 322, 236, 18); jdPipa(P, 60, 240, 512, 240, 12); jdPipa(P, 76, 240, 76, 300, 12); jdPipa(P, 500, 240, 500, 300, 12); P.ell(322, 240, 15, 11, '#6a45b8'); P.ell(322, 239, 13, 9, '#b79af0'); jdKaca(P, 34, 186, 502, 20); P.rect(313, 184, 19, 24, '#6a45b8'); P.rect(316, 184, 4, 24, '#efe4ff');
  const J = hdPainter(252, 40); jdJalurMesin(J); plTempel(P, J.g, X + 109, Y + 70); P.rect(X + 109, Y + 110, 252, 3, '#6a35c8');
  Q.rect(8, 92, 40, 32, '#5a35b0'); Q.rect(8, 92, 40, 2, '#a878f0'); Q.rect(13, 98, 30, 10, '#120828'); jdTeks(P, 'KALAH', X + 28, Y + 101, '#ff7a8a'); Q.rect(16, 112, 24, 9, '#ffffff'); Q.rect(430, 92, 36, 32, '#5a35b0'); Q.rect(434, 97, 28, 12, '#120828'); jdTeks(P, 'IKLAN', X + 448, Y + 101, JD_U.kuning); Q.rect(436, 112, 24, 9, JD_U.cyan);
  if (tutup) { for (let y = 200; y < 354; y += 7) for (let k = -1; k < 8; k++) { const x = 527 + k * 16 + ((y / 7 | 0) % 2) * 8, x0 = Math.max(526, x), w = Math.min(640, x + 15) - x0; if (w > 0) { P.rect(x0, y, w, 6, k % 3 ? '#8a4f42' : '#7d4539'); P.rect(x0, y, w, 1, '#a86a58'); } } return; }
  // gedung sebelah: loket, terpisah tembok
  P.rect(540, 214, 100, 140, '#a85a3a'); P.rect(544, 218, 96, 136, '#ffe2d0'); P.rect(544, 326, 96, 28, '#f0c4a4'); for (let y = 214; y < 354; y += 7) { P.rect(526, y, 14, 6, '#9a5a4a'); P.rect(526, y, 14, 1, '#c07a64'); } P.rect(554, 232, 80, 14, '#d8486e'); P.rect(554, 232, 80, 1, '#ffd98a'); jdTeks(P, 'LOKET SEBELAH', 594, 236, '#ffffff'); P.rect(552, 254, 84, 44, '#fffaf0'); P.rect(548, 298, 92, 6, '#ffffff'); P.rect(552, 304, 86, 24, '#f08aa4'); for (const x of [562, 622]) { P.rect(x, 290, 7, 8, '#f0b04a'); jdBunga(P, x + 3, 286, 3, '#c8a0f0'); }
}
function jdBelahVRumah(P, tahap = 1) {                          // 180x320 untuk 9:16: hanya rumah; pipa turun ke tanah, cahaya pabrik mengintip di dasar
  for (let y = 0; y < 214; y++) P.rect(0, y, 180, 1, hdMix('#141c58', '#5a5ab0', y / 214)); const r = mapRand(3); for (let i = 0; i < 40; i++) P.px(r() * 180, r() * 56, '#ffffff'); P.ell(150, 24, 10, 10, '#fff3c4'); P.ell(146, 21, 8, 8, '#1c2460');
  jdTanah(P, 0, 206, 180, 114); jdRumahPotong(P, 14, 40, 152, 166, tahap); jdHiasLampu(jdGeser(P, 0, 0, 159), 128, 85, 20); jdPipa(P, 90, 209, 90, 320, 22); for (const y of [232, 262, 292]) jdUang(P, 82, y); for (let y = 270; y < 320; y++) for (let x = 0; x < 180; x++) if (Math.abs(x - 90) > 11) P.px(x, y, `rgba(154,60,232,${((y - 270) / 50 * 0.62).toFixed(2)})`);
}
const jdKacaPantul = (P, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P.px(x + i, y + j, `rgba(88,200,224,${(i + j) % 62 < 14 ? 0.42 : 0.16})`); };
// lapisan wajah Hendra di balik kaca: satu panel penuh (kaca + wajah + pantulan), ditaruh tepat di atas kaca kosong. ex null = kaca kosong
// 9:16: jd_kaca_v_<ex> 152x104 di (14,10) pada jd_belah_v_pabrik. 16:9: jd_kaca_h_<ex> 264x104 di (28,8) pada jd_latar_atap_kaca.
const JD_KACA = { senang: ['jd_hendra', 'senang'], tegang: ['jd_hendra', 'jd_tegang'], letih: ['jd_hendra_lelah', 'jd_letih'], sendu: ['jd_hendra_lelah', 'jd_sendu'], nangis: ['jd_hendra_lelah', 'jd_nangis'] };
function jdPanelKaca(P, w, h, ex) {
  P.rect(0, 0, w, h, '#ffcf7a'); for (let i = 0; i < 40; i++) P.rect(0, i, w, 1, hdMix('#ffe2a0', '#ffcf7a', i / 40)); if (w > 200) { P.rect(34, 0, 18, 22, '#e8593f'); P.ell(43, 24, 14, 5, '#fff6c8'); } else if (!ex) { P.rect(67, 0, 18, 16, '#e8593f'); P.ell(76, 18, 14, 5, '#fff6c8'); }
  if (ex) { const k = 3, W = jdWajah(...JD_KACA[ex]), gx = (w - 44 * k) >> 1, gy = h - 48 * k + 14; W.forEach((r, j) => r.forEach((v, i) => { if (v) P.rect(gx + i * k, gy + j * k, k, k, v); })); }
  jdKacaPantul(P, 0, 0, w, h);
}
const jdPanelTempel = (P, x, y, w, h, ex) => { const Q = hdPainter(w, h); jdPanelKaca(Q, w, h, ex); plTempel(P, Q.g, x, y); };
function jdAtapKaca(P) {                                        // 16:9: dari lantai pabrik memandang ke atas, atap kaca kosong selebar layar HP
  jdPabrik(P); P.rect(18, 0, 284, 120, '#23273f'); P.rect(18, 0, 284, 2, '#5a6288'); P.rect(18, 118, 284, 2, '#12142a'); jdPanelTempel(P, 28, 8, 264, 104); P.rect(28, 112, 264, 1, '#ffffff'); for (const x of [8, 312]) jdPipa(P, x, 0, x, 132, 12);
}
function jdBelahVPabrik(P) {                                    // 180x320 untuk 9:16: hanya pabrik; atap kaca kosong, wajah = lapisan jd_kaca_v_*
  P.rect(0, 0, 180, 320, '#120828'); P.rect(6, 4, 168, 118, '#23273f'); P.rect(6, 4, 168, 2, '#5a6288'); jdPanelTempel(P, 14, 10, 152, 104); P.rect(14, 113, 152, 1, '#ffffff');
  const Q = jdGeser(P, 0, 124, 180, 196); for (let y = 0; y < 196; y++) Q.rect(0, y, 180, 1, hdMix('#24124c', '#4a2c90', y / 196)); for (let x = 0; x < 180; x += 45) { Q.rect(x, 0, 1, 160, '#1a0e38'); Q.rect(x + 1, 0, 1, 160, '#5f3ca8'); }
  jdPipa(P, 164, 116, 164, 262, 14); jdPipa(P, 16, 116, 16, 262, 14); 
  const J = hdPainter(252, 40); jdJalurMesin(J); for (let j = 0; j < 40; j++) for (let i = 0; i < 126; i++) P.px(28 + i, 178 + j, J.g[j][126 + i]); P.rect(28, 178, 1, 40, '#a878f0'); P.rect(28, 218, 126, 4, '#6a35c8'); for (const x of [36, 142]) P.rect(x, 222, 5, 40, '#4a2a86');
  P.rect(0, 262, 180, 58, '#331d64'); P.rect(0, 262, 180, 2, JD_U.pink); for (let y = 272; y < 320; y += 14) P.rect(0, y, 180, 1, '#2a1656'); for (let x = 0; x < 180; x += 16) P.rect(x, 266, 8, 3, '#ffe14a');
}

// ============================================================
//  BENDA
// ============================================================
// judul: bilah nama aplikasi JUDI ONLEN di atas layar (huruf tegak 5x10, warna redup); isi layar turun 8 sel
const jdLayarHP = (P, isi, judul) => { P.rect(4, 0, 82, 160, '#23273f'); P.rect(0, 4, 90, 152, '#23273f'); P.rect(2, 1, 86, 158, '#23273f'); P.rect(2, 4, 1, 150, '#6a7298'); P.rect(6, 1, 76, 1, '#6a7298'); P.rect(6, 10, 78, 138, '#1c1240'); P.rect(38, 4, 14, 2, '#0c0e1c'); P.rect(36, 152, 18, 2, '#5a6288'); if (!judul) return isi(jdGeser(P, 6, 10, 78, 138)); isi(jdGeser(P, 6, 18, 78, 130)); P.rect(6, 10, 78, 15, '#1c1240'); P.rect(6, 24, 78, 1, '#5a4a90'); const T = { ...P, rect: (x, y, w, h, c) => P.rect(x, 12 + (y - 12) * 2, w, h * 2, c), px: (x, y, c) => P.rect(x, 12 + (y - 12) * 2, 1, 2, c) }; jdTeks(T, 'JUDI ONLEN', 45, 12, '#d8ccf4'); };
const jdTombol = (Q, t, y, c, h = 22) => { Q.rect(5, y + 2, 68, h, hdDark(c, 0.4)); Q.rect(4, y, 70, h, c); Q.rect(4, y, 70, 2, hdLite(c, 0.5)); const b = t.split('\n'); b.forEach((v, i) => jdTeks(Q, v, 39, y + Math.round((h - b.length * 7) / 2) + 1 + i * 7, '#ffffff', 1, hdDark(c, 0.5))); };
const jdGradasi = (Q, a, b) => { for (let y = 0; y < 138; y++) Q.rect(0, y, 78, 1, hdMix(a, b, y / 138)); };
const jdLayar = {
  polos: Q => { jdGradasi(Q, '#4a2a9a', '#8a3aa8'); Q.rect(8, 12, 62, 50, '#2a1660'); Q.rect(8, 12, 62, 1, JD_U.cyan); jdBintang(Q, 39, 37, 17); jdTombol(Q, 'MAIN', 84, '#ff4fa0', 28); },
  iklan: Q => { jdGradasi(Q, '#ff7ab0', '#ffb85a'); jdTeks(Q, 'HALO,', 39, 14, '#ffffff', 2, '#a81e60'); jdTeks(Q, 'HENDRA!', 39, 28, '#ffffff', 2, '#a81e60'); Q.rect(8, 46, 62, 40, '#fff3d8'); jdTeks(Q, 'KURANG', 39, 52, '#7a2a50'); jdTeks(Q, 'SEDIKIT', 39, 60, '#7a2a50'); jdTeks(Q, 'LAGI?', 39, 70, '#e43b7a', 2); jdTombol(Q, 'COBA DULU', 100, '#7a3ad0', 24); },
  hampir: Q => { jdGradasi(Q, '#5a2ac0', '#e83f90'); for (let i = 0; i < 26; i++) Q.rect((i * 29) % 76, (i * 47) % 130, 3, 2, [JD_U.kuning, JD_U.cyan, '#ffffff'][i % 3]); Q.rect(2, 26, 74, 44, '#1a0e38'); jdTeks(Q, 'HAMPIR', 39, 32, JD_U.kuning, 2); jdTeks(Q, 'MENANG!', 39, 50, '#ffffff', 2, '#e83f90'); jdTombol(Q, 'MAIN LAGI', 92, '#ff4fa0', 26); },
  kalah: Q => { jdGradasi(Q, '#e8e4ee', '#c8c0d4'); Q.rect(6, 30, 66, 36, '#ffffff'); Q.rect(6, 30, 66, 2, '#e43b44'); jdTeks(Q, 'KALAH', 39, 42, '#e43b44', 2); jdTombol(Q, 'SETOR LAGI', 92, '#6a6480', 26); },
  bonus: Q => { jdGradasi(Q, '#ffb52e', '#ff6b57'); jdTeks(Q, 'BONUS', 39, 24, '#ffffff', 2, '#a8341e'); Q.rect(16, 46, 46, 30, '#e43b7a'); Q.rect(36, 46, 6, 30, '#ffe14a'); Q.rect(13, 42, 52, 8, '#ff5f9a'); Q.rect(36, 42, 6, 8, '#ffe14a'); jdTombol(Q, 'AMBIL', 92, '#2f9a5a', 26); },
  uangmu: Q => { jdGradasi(Q, '#e8e4ee', '#c8c0d4'); Q.rect(4, 20, 70, 40, '#ffffff'); jdTeks(Q, 'UANGMU', 39, 26, '#e43b44', 2); jdTeks(Q, 'SENDIRI', 39, 42, '#e43b44', 2); jdUang(Q, 23, 68, 2); jdTombol(Q, 'SETOR LAGI', 100, '#6a6480', 24); },
  setor: Q => { jdGradasi(Q, '#d8d2e2', '#b8b0c8'); jdTeks(Q, 'KALAH', 39, 26, '#e43b44', 2); jdTombol(Q, 'SETOR\nLAGI', 64, '#c82a50', 46); },
  saldo0: Q => { jdGradasi(Q, '#2a2450', '#1a1638'); jdTeks(Q, 'SALDO', 39, 30, '#a89ad0', 2); { const h = (b, x, y, k) => b.forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') Q.rect(x + i * k, y + j * k, k, k, '#ffffff'); })); h(['###.', '#..#', '###.', '#.#.', '#..#'], 9, 56, 3); h(['###.', '#..#', '###.', '#...', '#...'], 24, 62, 2); h(['.###.', '#...#', '#...#', '#.#.#', '#...#', '#...#', '.###.'], 44, 45, 4); } jdTombol(Q, 'SETOR DULU', 92, '#ff4fa0', 26); },
  mati: Q => { jdGradasi(Q, '#10122a', '#0a0c1c'); for (let i = 0; i < 40; i++) Q.rect(8 + i, 60 - i, 6, 1, '#1c2040'); },
};
// jempol raksasa masuk miring 40 derajat dari sudut kanan bawah, kepalan menggenggam tepi HP; ujungnya menuju tombol di kiri atas.
// f 0 diam, 1/2 bergetar (garis getar hanya di satu sisi), 3 menekan
const jdJempol = (P, f = 0) => {
  const S = '#c98f62', S2 = hdDark(S, 0.18), S3 = hdDark(S, 0.42), L = hdLite(S, 0.18), d = [0, -2, 2, 0][f], m = f === 3 ? -7 : 0, W = 150, H = 122;
  for (let y = 70; y < H; y++) for (let x = 60; x < W; x++) { const q = (x - 120) ** 2 / 40 ** 2 + (y - 112) ** 2 / 34 ** 2; if (q <= 1) P.px(x, y, q > 0.8 && x > 120 ? S2 : S); }   // telapak
  for (let i = 0; i < 3; i++) { const x0 = 50 + i * 3, y0 = 84 + i * 14; for (let y = 0; y < 13; y++) { const w = y === 0 || y === 12 ? 3 : y === 1 || y === 11 ? 1 : 0; P.rect(x0 + w, y0 + y, 50 - w, 1, y > 9 ? S2 : y < 2 ? L : S); } P.rect(x0 + 3, y0 + 12, 46, 1, S3); P.rect(x0 + 2, y0 + 3, 7, 7, '#f4c8a8'); P.rect(x0 + 2, y0 + 3, 2, 7, '#ffffff'); }   // jari terlipat
  const ax = 114, ay = 96, bx = 32 + d + m, by = 26 - d + m, n = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / n, uy = (by - ay) / n;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const t = (x - ax) * ux + (y - ay) * uy, v = (x - ax) * uy - (y - ay) * ux, k = t / n, r = k < 0.45 ? 21 - k * 8 : k < 0.62 ? 17.4 : 18.4, ex = t > n - 18 ? (t - n + 18) / 19 : 0; if (t < -16 || ex > 1) continue; const w = ex ? r * Math.sqrt(1 - ex * ex) : t < 0 ? r * (1 + t / 60) : r; if (Math.abs(v) > w) continue;
    P.px(x, y, v < -w + 1.6 ? S3 : v < -w * 0.55 ? S2 : v > w * 0.72 ? L : S);
    const kt = t - n + 21, kv = v - 1; if (kt > -9 && kt < 17 && Math.abs(kv) < 10.5 * Math.min(1, Math.sqrt(Math.max(0, (17.5 - kt) / 7)))) P.px(x, y, kt > 13.5 - Math.abs(kv) * 0.3 ? '#ffffff' : kv > 4 && kv < 7 && kt > -5 ? '#ffe4d0' : '#f4c8a8');
    if ((Math.abs(t - n * 0.56) < 0.7 && Math.abs(v) < 11) || (Math.abs(t - n * 0.49) < 0.7 && Math.abs(v) < 8)) P.px(x, y, S3); }
  if (f === 1 || f === 2) for (const [x, y] of [[58, 4], [72, 14], [86, 26]]) P.line(x, y + 7, x + 6, y, '#ffffff', 3);
  if (f === 3) for (const [x0, y0, x1, y1] of [[2, 32, 8, 30], [30, 1, 28, 6], [4, 6, 10, 12]]) P.line(x0, y0, x1, y1, '#ffffff', 3);
};
const jdKertasHasil = (P, cap) => { P.rect(0, 0, 72, 74, '#fffdf6'); for (let x = 0; x < 72; x += 4) P.rect(x, 74, 2, 2, '#fffdf6'); jdTeks(P, 'HASIL', 36, 5, '#5a4a7a', 2); jdTeks(P, 'JUDOL', 36, 18, '#5a4a7a', 2); for (const y of [32, 38]) P.rect(10, y, 52 - y % 9, 2, '#c8c0d4'); if (cap) { P.rect(4, 44, 64, 21, '#e43b44'); P.rect(6, 46, 60, 17, '#fffdf6'); jdTeks(P, 'KALAH', 36, 50, '#e43b44', 2); } };
const jdPapanKas = (P, mode, angka = '50.000') => { P.rect(0, 0, 150, 78, '#5a35b0'); P.rect(0, 0, 150, 2, '#a878f0'); P.rect(4, 5, 142, 68, '#120828'); jdTeks(P, 'DISETOR', 40, 12, '#ff9ac8', 1); jdTeks(P, 'DITERIMA', 40, 42, '#7af0b0', 1); if (mode === 'kosong') { P.rect(4, 38, 142, 35, 'rgba(18,8,40,0.6)'); } else if (mode === 'tanya') { jdTeks(P, '?', 75, 22, '#ffffff', 3); jdTeks(P, '?', 75, 52, '#7af0b0', 3); } else if (mode === 'disetor') { jdTeks(P, '7.850.000', 75, 22, '#ffffff', 3); P.rect(4, 38, 142, 35, 'rgba(18,8,40,0.6)'); } else if (mode === 'terbuka') { jdTeks(P, '7.850.000', 75, 22, '#ffffff', 3); jdTeks(P, '650.000', 75, 52, '#7af0b0', 3); } else { jdTeks(P, angka, 75, 22, '#ffffff', 3); } if (mode === 'terpal') { for (let x = -2; x < 152; x++) { const h = 26 + Math.round(Math.sin(x / 9) * 3); for (let y = 0; y < h; y++) P.px(x, 50 + y, (x + 3) % 14 < 3 ? '#2f6a8a' : (x + 3) % 14 > 10 ? '#4f9ab8' : '#3f86a6'); } P.rect(0, 50, 150, 2, '#a8d8e8'); for (const x of [10, 74, 138]) P.ell(x, 54, 2, 2, '#ffe14a'); } P.rect(6, 70, 138, 1, '#2e1a5c'); };
const jdKata = [['HAMPIR MENANG', 'KALAH'], ['BONUS', 'UANGMU SENDIRI'], ['MAIN LAGI', 'SETOR LAGI']];
function jdPapanKata(P, i, f) {                                 // f 0 kata manis · 1 luntur · 2 kata jujur muncul · 3 jujur
  const [a, b] = jdKata[i], manis = [JD_U.pink, '#ff9a3c', '#8a5cf0'][i]; const A = hdPainter(152, 34), B = hdPainter(152, 34); A.rect(0, 0, 152, 34, manis); A.rect(0, 0, 152, 2, hdLite(manis, 0.5)); A.rect(3, 4, 146, 27, '#1a0e38'); jdTeks(A, a, 76, 12, '#ffe98a', 2, manis); B.rect(0, 0, 152, 34, '#8a8498'); B.rect(3, 3, 146, 28, '#fffdf6'); jdTeks(B, b, 76, 12, '#d8283c', 2);
  // cat manis meleleh dari atas ke bawah; tepi catnya bergelombang
  const muka = [-9, 11, 22, 99][f]; for (let x = 0; x < 152; x++) { const k = f === 1 || f === 2 ? Math.round(Math.sin(x / 5.3) * 3 + Math.sin(x / 11 + 1) * 3) : 0; for (let y = 0; y < 34; y++) { const d = y - muka - k; P.px(x, y, d < 0 ? B.g[y][x] : d < 2 && f && f < 3 ? hdLite(manis, 0.35) : A.g[y][x]); } } if (f === 1 || f === 2) for (let k = 0; k < 9; k++) { const x = 12 + k * 16; P.rect(x, 34, 3, (f + 1) * 2 + (k * 5) % 6, manis); }
}
const jdSulur = (P, W, H) => { let y = H - 8; for (let x = 0; x < W; x++) { const v = H * 0.55 + Math.sin(x / 11) * H * 0.2; P.rect(x, v, 2, 3, x % 9 < 5 ? '#4c9a5a' : '#38804a'); if (x % 17 === 6) { P.ell(x, v - 6, 4, 2, '#6cc070'); P.ell(x + 7, v + 8, 4, 2, '#4c9a5a'); } if (x % 34 === 12) { P.line(x, v, x, v - 9, '#4c9a5a', 1); jdBunga(P, x, Math.round(v - 12), 3, x % 68 < 34 ? '#ff9ac1' : '#c8a0f0'); P.rect(x + 5, v - 10, 8, 6, '#ffffff'); P.rect(x + 6, v - 8, 6, 1, '#e43b44'); } } };
const jdSandal = (P, x, c, putus) => {                          // dilihat dari atas: tapak lonjong + tali huruf V
  for (let y = 0; y < 38; y++) { const t = y / 37, w = Math.round((y < 5 ? 5 + y : y > 32 ? 37 - y + 4 : 10 - 2.2 * Math.sin((t - 0.12) * 3.6))); P.rect(x + 11 - w, y, w * 2, 1, hdDark(c, 0.35)); if (w > 3 && y > 0 && y < 36) P.rect(x + 13 - w, y, w * 2 - 4, 1, y % 4 === 0 ? '#ecd8b0' : '#fff3d8'); }
  if (putus) { P.line(x + 10, 9, x + 4, 18, c, 3); P.line(x + 17, 17, x + 21, 8, c, 3); P.rect(x + 11, 6, 2, 2, '#5a4030'); } else { P.line(x + 10, 7, x + 3, 19, c, 3); P.line(x + 10, 7, x + 17, 19, c, 3); P.rect(x + 9, 5, 4, 4, hdLite(c, 0.3)); }
};
const jdTelur = (P, n) => { P.ell(26, 20, 26, 8, '#dfe6ee'); P.ell(26, 18, 26, 8, '#ffffff'); P.ell(26, 18, 19, 5, '#eef2f6'); const satu = (x, y) => { P.ell(x, y, 8, 4, '#ffffff'); P.ell(x, y + 1, 8, 3, '#e8e4da'); P.ell(x, y, 7, 3, '#ffffff'); P.ell(x, y - 1, 3, 2, '#ffb52e'); P.px(x - 1, y - 2, '#ffe9a0'); }; if (n === 3) { satu(15, 17); satu(37, 17); satu(26, 13); } else if (n === 2) { satu(17, 16); satu(35, 17); } else if (n === 1) satu(26, 16); else for (const [a, c] of [[-1.57, 0], [0.52, 1], [2.62, 2]]) { const x = 26 + Math.cos(a) * 10, y = 17 + Math.sin(a) * 4; for (let j = 0; j < 5; j++) P.rect(x - 4 + j * 0.6, y - 3 + j, 9 - j * 1.2, 1, j ? '#ffffff' : '#f0ece0'); P.rect(x - 1, y - 2, 3, 2, '#ffb52e'); } };
const jdBuku = P => { P.rect(0, 0, 82, 88, '#7a1e58'); P.rect(0, 0, 8, 88, '#5a1440'); P.rect(78, 3, 4, 82, '#fff3d8'); P.rect(12, 12, 62, 34, '#ffe14a'); P.rect(14, 14, 58, 30, '#7a1e58'); jdTeks(P, 'BIAYA', 43, 17, '#ffe98a', 2); jdTeks(P, 'IKLAN', 43, 31, '#ffe98a', 2); jdBunga(P, 43, 66, 5, '#ff5f9a'); };
// isi: 'judul' hanya kepala kiri · 'biaya' halaman kiri terisi · 'target' + kepala kanan · 'main' + HENDRA MAIN LAGI · tanpa isi = lengkap (BESOK)
const jdBukuBuka = (P, isi = 'besok') => { const n = ['judul', 'biaya', 'target', 'main', 'besok'].indexOf(isi); P.rect(0, 2, 150, 88, '#7a1e58'); P.rect(4, 0, 70, 86, '#fffaf0'); P.rect(76, 0, 70, 86, '#fffaf0'); P.rect(73, 0, 4, 86, '#dcd0c0'); jdTeks(P, 'BIAYA IKLAN', 39, 7, '#7a1e58'); for (const x of [8, 80]) for (let y = 18; y < 82; y += 10) P.rect(x, y + 7, 62, 1, '#d8cce0'); if (n > 0) { jdTeks(P, 'HENDRA', 23, 19, '#4a3a5a'); jdTeks(P, '150.000', 55, 29, '#c82a3a'); } if (n > 1) jdTeks(P, 'TARGET', 111, 7, '#7a1e58'); if (n > 2) { jdTeks(P, 'HENDRA', 111, 19, '#4a3a5a', 1); jdTeks(P, 'MAIN LAGI', 111, 29, '#4a3a5a', 1); } if (n > 3) jdTeks(P, 'BESOK', 111, 41, '#c82a3a', 2); };
const jdKartuBantuan = P => { P.rect(0, 0, 200, 142, '#1f6a60'); P.rect(3, 3, 194, 136, '#f4fff8'); P.rect(3, 3, 194, 42, '#2f9a8a'); jdTeks(P, 'SUSAH BERHENTI', 100, 9, '#ffffff', 2); jdTeks(P, 'JUDI?', 100, 25, '#ffffff', 2); jdTeks(P, '119', 40, 59, '#c8323c', 4); jdTeks(P, 'EKSTENSI', 112, 64, '#1f4a50', 2); jdTeks(P, '8', 172, 59, '#c8323c', 4); P.rect(156, 39, 36, 11, '#2f9a5a'); P.rect(156, 39, 36, 1, '#8fe0a8'); jdTeks(P, 'GRATIS', 174, 42, '#ffffff', 1); jdTeks(P, 'ATAU KE PUSKESMAS', 100, 91, '#1f4a50', 2); P.rect(12, 107, 176, 1, '#a8d0c4'); jdTeks(P, 'BELUM TERSAMBUNG?', 100, 115, '#1f4a50'); jdTeks(P, 'HUBUNGI ORANG TERDEKAT.', 100, 125, '#1f4a50'); };
// pita peresmian Bab 3: 0 utuh, 1 tergunting (dua ujung jatuh)
const jdPita = (P, f) => { for (const x of [2, 162]) { P.rect(x, 4, 6, 62, JD_U.kuning); P.rect(x + 4, 4, 2, 62, '#c8942a'); P.ell(x + 3, 4, 4, 4, '#fff07a'); P.rect(x - 2, 64, 10, 4, '#6a35c8'); } const C = '#ff4f7a', k = (x, y) => { P.rect(x, y, 1, 9, C); P.rect(x, y, 1, 1, '#ffb0c4'); P.rect(x, y + 7, 1, 2, '#b82a54'); };
  if (!f) { for (let x = 8; x < 162; x++) k(x, 20 + Math.round(Math.sin((x - 8) / 154 * 3.14) * 7)); for (const s of [-1, 1]) { P.ell(85 + s * 13, 26, 12, 8, C); P.ell(85 + s * 14, 27, 6, 3, '#b82a54'); for (let j = 0; j < 20; j++) P.rect(85 + s * (4 + j * 0.5) - 3, 34 + j, 7, 1, C); } P.ell(85, 28, 6, 6, '#ff8aa8'); }
  else for (const s of [-1, 1]) for (let i = 0; i < 58; i++) { const x = s < 0 ? 8 + i : 161 - i, y = 20 + Math.round((i / 57) ** 2 * 34 + Math.sin(i / 6) * 2); if (i < 54 || y % 4 < 2) k(x, y); } };
// tabungan wisata Nisa: stoples bening berlabel; isi 0..2
const jdTabungan = (P, n) => { P.rect(4, 8, 40, 44, '#dff0f6'); P.rect(6, 6, 36, 4, '#a8c8d8'); P.rect(2, 0, 44, 7, '#ff7ab0'); P.rect(18, 2, 12, 2, '#7a2a50'); for (let i = 0; i < [2, 6, 11, 0][n]; i++) P.rect(8 + (i % 3) * 2, 46 - i * 3, 28, 4, i % 2 ? '#8fd0a0' : '#ffb0a0'); P.rect(7, 26, 34, 13, '#fff6d8'); jdTeks(P, 'WISATA', 24, 30, '#7a2a50'); P.rect(6, 10, 2, 38, '#ffffff'); };
const jdMartabak = P => { P.rect(2, 16, 66, 14, '#f4ece0'); P.rect(0, 12, 70, 6, '#ffffff'); P.rect(2, 28, 66, 2, '#c8b8a0'); for (let i = 0; i < 5; i++) { const x = 6 + i * 12; P.rect(x, 4, 11, 11, '#e0a04a'); P.rect(x, 4, 11, 3, '#c07a30'); P.rect(x + 1, 8, 9, 3, '#5a3020'); P.rect(x + 1, 11, 9, 2, '#f8e0a0'); P.px(x + 3, 9, '#ffe9a0'); P.px(x + 7, 9, '#ffe9a0'); } jdTeks(P, 'MARTABAK', 35, 20, '#e8593f'); };
// ---------- benda tambahan dari naskah ----------
// kartu bantuan versi short: hanya dua pesan besar (nomor dan puskesmas); kalimat darurat diucapkan, tidak ditulis
const jdKartuBantuan2 = P => { P.rect(0, 0, 176, 146, '#1f6a60'); P.rect(3, 3, 170, 140, '#f4fff8'); P.rect(3, 3, 170, 42, '#2f9a8a'); jdTeks(P, 'SUSAH BERHENTI', 88, 9, '#ffffff', 2); jdTeks(P, 'JUDI?', 88, 25, '#ffffff', 2); jdTeks(P, '119', 34, 53, '#c8323c', 4); jdTeks(P, 'EKSTENSI', 105, 58, '#1f4a50', 2); jdTeks(P, '8', 160, 53, '#c8323c', 4); P.rect(58, 80, 60, 15, '#2f9a5a'); P.rect(58, 80, 60, 1, '#8fe0a8'); jdTeks(P, 'GRATIS', 88, 85, '#ffffff', 1); P.rect(12, 101, 152, 1, '#a8d0c4'); jdTeks(P, 'ATAU KE', 88, 107, '#1f4a50', 2); jdTeks(P, 'PUSKESMAS', 88, 122, '#1f8a7a', 3); };
// coretan spidol Andi: naik miring ke kanan, garis bawah goyang. coret = dicoret habis
function jdCoretan(P, t, c, coret) {
  const W = P.W, naik = x => Math.round((W - x) / 13), B = t.split('\n'), dy = (B.length - 1) * 14;
  B.forEach((b, i) => { let X = Math.round((W - bpLebar(b, 2)) / 2); for (const h of b) { const w = bpLebar(h, 2); if (h !== ' ') jdTeks(P, h, X + w / 2, 3 + i * 14 + naik(X), c, 2); X += h === ' ' ? 6 : w + 2; } });
  if (coret) for (let i = 0; i < B.length; i++) P.line(2, 9 + i * 14 + naik(2), W - 4, 8 + i * 14, '#e43b44', 2); else for (let x = 8; x < W - 8; x++) P.rect(x, 17 + dy + naik(x), 1, 2, c);
}
// bingkai foto: tengahnya tembus pandang (48x58), wajah 44x56 ditaruh di belakangnya, alas wajah = alas bingkai - 21
const jdBingkai = P => { const c = '#ffd23f'; P.rect(0, 0, 62, 4, c); P.rect(0, 0, 4, 84, c); P.rect(58, 0, 4, 84, c); P.rect(0, 64, 62, 20, c); P.rect(0, 0, 62, 1, '#fff3b0'); P.rect(0, 0, 1, 84, '#fff3b0'); P.rect(0, 83, 62, 1, '#b8842a'); P.rect(61, 0, 1, 84, '#b8842a'); P.rect(4, 4, 54, 1, '#b8842a'); P.rect(4, 4, 1, 60, '#b8842a'); P.rect(4, 67, 54, 14, '#7a1e58'); jdTeks(P, 'CONTOH', 31, 68, '#ffe98a', 1); jdTeks(P, 'PEMENANG', 31, 75, '#ffe98a', 1); };
// Bab 3: foto Hendra (54x60) dan foto yang sama di bingkai CONTOH (62x84), struk martabak, potongan
const jdFoto = (P, x0, y0) => { const Q = jdGeser(P, x0, y0, 54, 60); for (let y = 0; y < 60; y++) Q.rect(0, y, 54, 1, hdMix('#7ad8e8', '#ffe2a0', y / 60)); jdWajah('jd_hendra', 'senang').forEach((r, j) => r.forEach((c, i) => { if (c) Q.px(i + 5, j + 12, c); })); };
const jdStruk = P => { P.rect(0, 0, 74, 74, '#fffdf6'); for (let x = 0; x < 74; x += 6) { P.rect(x, 0, 3, 2, '#d8d0e0'); P.rect(x + 3, 72, 3, 2, '#d8d0e0'); } P.rect(72, 0, 2, 74, '#e4dce8'); jdTeks(P, 'STRUK', 37, 7, '#4a3a5a', 2); P.rect(6, 21, 62, 1, '#c8c0d0'); jdTeks(P, 'MARTABAK', 37, 27, '#e8593f', 1); P.rect(6, 37, 62, 1, '#c8c0d0'); jdTeks(P, 'DARI', 37, 43, '#8a7a9a', 1); jdTeks(P, 'HENDRA', 37, 53, '#4a3a5a', 2); };
// daftar utang di kulkas: baris polos tanpa angka; n = jumlah baris yang sudah dicoret
const jdUtang = (P, n) => { P.rect(0, 5, 62, 70, '#fffaf0'); P.rect(0, 74, 62, 1, '#d8c8b0'); P.rect(24, 0, 14, 9, '#e8593f'); P.rect(24, 0, 14, 1, '#ffb0a0'); jdTeks(P, 'UTANG', 31, 12, '#c82a3a', 2); P.rect(6, 24, 50, 1, '#d8c8b0'); for (let i = 0; i < 6; i++) { const y = 29 + i * 7, w = [30, 24, 33, 27, 31, 22][i], beres = i < n; P.rect(8, y, 4, 4, beres ? '#5cb04a' : '#c8b8a0'); if (!beres) P.rect(9, y + 1, 2, 2, '#fffaf0'); P.rect(18, y + 1, w, 2, beres ? '#c8c0b4' : '#5a4a6a'); if (beres) P.line(16, y + 3, 20 + w, y, '#e43b44', 1); } };
// bus wisata sekolah: kuning cerah, anak-anak melambai di jendela, satu kursi kosong (tempat Nisa). Dua bingkai: roda berputar, tangan melambai
const jdBus = (P, f) => {
  const K = '#ffc93c', T = '#ff7a4a', W = '#fff6e0'; P.rect(3, 0, 104, 36, K); P.rect(0, 3, 112, 31, K); P.rect(108, 16, 6, 18, K); P.rect(3, 0, 104, 3, W); P.rect(0, 22, 112, 2, W); P.rect(0, 24, 113, 6, T); P.rect(0, 34, 112, 2, '#c8862a');
  const anak = [['#e8b48c', '#3a2420', '#4fc49a'], ['#c98f62', '#1a1c2c', '#ff7ab0'], ['#e0a878', '#2a2228', '#4f8fd0'], null, ['#c98a5a', '#3a2420', '#a868e8'], ['#ecc09a', '#1a1c2c', '#ff7a4a']];
  anak.forEach((a, i) => { const x = 6 + i * 15; P.rect(x - 1, 5, 14, 14, W); P.rect(x, 6, 12, 12, '#a8e0f4'); P.rect(x, 6, 12, 1, '#dff6fc'); if (!a) { P.rect(x + 3, 11, 6, 7, '#e8593f'); P.rect(x + 3, 11, 6, 1, '#ff9a80'); return; }
    const [k, r, b] = a, n = (i + f) % 2; P.rect(x + 2, 15, 7, 3, b); P.rect(x + 2, 8, 7, 7, k); P.rect(x + 2, 7, 7, 2, r); P.rect(x + 2, 9, 1, 2, r); if (i % 2) P.rect(x + 1, 9, 1, 4, r); P.px(x + 4, 11, '#1a1c2c'); P.px(x + 7, 11, '#1a1c2c'); P.rect(x + 4, 13, 3, 1, '#c8323c'); P.rect(x + 10, n ? 8 : 10, 2, 3, k); P.rect(x + 10, n ? 11 : 13, 1, n ? 5 : 3, k); });
  P.rect(96, 5, 14, 18, W); P.rect(97, 6, 13, 16, '#a8e0f4'); P.rect(100, 10, 6, 6, '#c98f62'); P.rect(99, 8, 8, 2, '#3f7fc0'); P.px(104, 12, '#1a1c2c'); P.rect(99, 16, 8, 6, '#3f7fc0');
  jdTeks(P, 'WISATA', 54, 25, '#ffffff', 1); for (const x of [22, 86]) { P.ell(x, 36, 8, 8, '#2b2f4a'); P.ell(x, 36, 4, 4, '#dfe6ee'); if (f) P.rect(x - 3, 36, 7, 1, '#8a94a8'); else P.rect(x, 33, 1, 7, '#8a94a8'); } P.rect(111, 25, 3, 4, '#fff6b0'); P.rect(0, 25, 2, 4, '#e43b44');
};
const JD_PROP = {
  kartu_bantuan_2: [176, 146, jdKartuBantuan2], label_gratis: [60, 15, P => { P.rect(0, 0, 60, 15, '#2f9a5a'); P.rect(0, 0, 60, 1, '#8fe0a8'); jdTeks(P, 'GRATIS', 30, 5, '#ffffff', 1); }], ...Object.fromEntries([['450', '450.000'], ['900', '900.000'], ['4350', '4.350.000'], ['7850', '7.850.000']].map(([k, a]) => [`kas_terpal_${k}`, [150, 80, P => jdPapanKas(P, 'terpal', a)]])),
  coret_nanti: [140, 50, P => jdCoretan(P, 'NANTI DIAMBIL\nLAGI', '#ff7a2c')], coret_nanti_habis: [140, 50, P => jdCoretan(P, 'NANTI DIAMBIL\nLAGI', '#c89a80', true)], coret_sudah: [140, 36, P => jdCoretan(P, 'SUDAH DIAMBIL', '#e43b44')], coret_sisa: [104, 32, P => jdCoretan(P, 'SISA 50.000', '#ff7a2c')],
  bingkai_contoh: [62, 84, jdBingkai], utang_0: [62, 75, P => jdUtang(P, 0)], utang_3: [62, 75, P => jdUtang(P, 3)], tabungan_kosong: [48, 52, P => jdTabungan(P, 3)], bus_wisata_0: [115, 45, P => jdBus(P, 0)], bus_wisata_1: [115, 45, P => jdBus(P, 1)],
  amplop_tebal: [70, 70, P => jdAmplop(P, 3, 24, 64, 42, 6)], ...Object.fromEntries([['polos', true], ['belanja', false], ['belanja_tipis', false]].map(([k, polos]) => [`amplop_${k}`, [70, 70, P => { jdAmplop(P, 3, 24, 64, 42, k === 'belanja_tipis' ? 1 : 6, false, polos); jdTeks(P, 'UANG', 24, 50, '#7a4a8a'); jdTeks(P, 'BELANJA', 24, 57, '#7a4a8a'); }]])), amplop_tipis: [70, 54, P => jdAmplop(P, 3, 9, 64, 42, 1)], amplop_kosong: [70, 66, P => jdAmplop(P, 3, 21, 64, 42, 0, true)], stiker_bunga: [28, 28, P => { P.ell(14, 14, 13, 13, '#ffffff'); jdBunga(P, 14, 14, 6, '#ff5f9a'); }], uang_bunga: [48, 28, P => jdUang(P, 0, 0, 3)],
  ...Object.fromEntries(Object.entries(jdLayar).map(([k, f]) => [`hp_${k}`, [90, 160, P => jdLayarHP(P, f, k !== 'mati')]])), ...Object.fromEntries([0, 1, 2, 3].map(f => [`jempol_${f}`, [150, 122, P => jdJempol(P, f)]])),
  kertas: [72, 76, P => jdKertasHasil(P)], kertas_kalah: [72, 76, P => jdKertasHasil(P, true)], stempel_kalah: [96, 40, P => { P.rect(0, 0, 96, 40, '#e43b44'); P.rect(3, 3, 90, 34, '#fffaf4'); P.rect(5, 5, 86, 30, '#e43b44'); P.rect(7, 7, 82, 26, '#fffaf4'); jdTeks(P, 'KALAH', 48, 13, '#e43b44', 3); }],
  terompet: [46, 34, P => { const Q = hdPainter(20, 18); jdTerompet(jdGeser(Q, 1, 0)); plTempel(P, Q.g, 0, 0, 2); }], konfeti: [70, 40, P => { const r = mapRand(9); for (let i = 0; i < 150; i++) { const x = r() * 66; P.rect(x, 38 - r() * 26 * Math.sin((x + 2) / 70 * 3.14), 4, 2, [JD_U.pink, JD_U.cyan, JD_U.kuning, '#7af0b0', '#ffffff'][i % 5]); } }], rugi: [84, 24, P => { P.rect(0, 0, 84, 24, '#2b2f4a'); P.rect(2, 2, 80, 20, '#fffdf6'); jdTeks(P, '-6.000', 42, 5, '#e43b44', 3); }],
  pita_0: [170, 68, P => jdPita(P, 0)], pita_1: [170, 68, P => jdPita(P, 1)], loket_ingat: [150, 20, P => { P.rect(0, 0, 150, 20, '#fffaf0'); P.rect(0, 0, 150, 2, '#f0b04a'); P.rect(0, 18, 150, 2, '#f0b04a'); jdTeks(P, 'KAMI INGAT IBU KAKAK', 75, 8, '#b8305a'); }], ...Object.fromEntries([0, 1, 2].map(n => [`tabungan_${n}`, [48, 52, P => jdTabungan(P, n)]])),
  martabak: [70, 30, jdMartabak], potong_martabak: [30, 28, P => { const T = { rect: (a, b, c, d, e) => P.rect(a, b, c - a + 1, d - b + 1, e) }; T.rect(2, 2, 27, 25, '#e0a04a'); T.rect(2, 2, 27, 8, '#c07a30'); for (const [x, y] of [[6, 4], [13, 5], [20, 4], [24, 6]]) P.rect(x, y, 2, 1, '#8a5020'); T.rect(3, 13, 26, 18, '#5a3020'); T.rect(3, 19, 26, 22, '#f8e0a0'); for (const x of [6, 12, 18, 23]) P.rect(x, 15, 2, 2, '#ffe9a0'); }],
  neon_tegak_mati: [150, 33, P => { P.rect(0, 0, 150, 33, '#1a0e38'); P.rect(0, 0, 150, 1, '#3a2460'); P.rect(0, 32, 150, 1, '#3a2460'); jdTeks(P, 'SELAMAT', 75, 5, '#33205a', 2); jdTeks(P, 'DATANG', 75, 19, '#33205a', 2); }], neon_tegak: [150, 33, P => { P.rect(0, 0, 150, 33, '#1a0e38'); P.rect(0, 0, 150, 1, JD_U.pink); P.rect(0, 32, 150, 1, JD_U.pink); jdNeon(P, 'SELAMAT', 75, 5, JD_U.pink, 2); jdNeon(P, 'DATANG', 75, 19, JD_U.pink, 2); }],
  martabak_sisa: [70, 30, P => { jdMartabak(P); for (const i of [1, 2, 4]) for (let y = 0; y < 12; y++) for (let x = 5 + i * 12; x < 18 + i * 12; x++) P.g[y][x] = null; P.rect(4, 10, 62, 2, '#e4dcd0'); for (const i of [0, 3]) { const x = 6 + i * 12; P.rect(x, 4, 11, 11, '#e0a04a'); P.rect(x, 4, 11, 3, '#c07a30'); P.rect(x + 1, 8, 9, 3, '#5a3020'); } }], hp_kosong: [90, 160, P => jdLayarHP(P, Q => { jdGradasi(Q, '#3a2480', '#7a3aa8'); for (const x of [8, 30, 52]) for (let y = 0; y < 138; y++) for (let i = 0; i < 6; i++) Q.px((x + i + (138 - y) * 0.4) % 78 | 0, y, 'rgba(255,255,255,0.10)'); })], sorot: [150, 120, P => { for (let y = 0; y < 120; y++) { const w = 6 + y * 0.5; for (let x = -w; x <= w; x++) P.px(75 + Math.round(x), y, `rgba(255,240,190,${(0.10 + y / 120 * 0.12).toFixed(2)})`); } P.ell(75, 112, 64, 7, 'rgba(255,240,190,0.18)'); }],
  foto_hendra: [58, 70, P => { P.rect(0, 0, 58, 70, '#ffffff'); P.rect(0, 69, 58, 1, '#c8c0d8'); jdFoto(P, 2, 2); }], foto_contoh: [62, 84, P => { jdFoto(P, 4, 4); jdBingkai(P); }], struk_martabak: [74, 74, jdStruk], lapis_lantai: [320, 40, jdLapisLantai], telur_3: [53, 29, P => jdTelur(P, 3)], telur_2: [53, 29, P => jdTelur(P, 2)], telur_1: [53, 29, P => jdTelur(P, 1)], telur_potong: [53, 29, P => jdTelur(P, 0)], sandal_putus: [50, 38, P => { jdSandal(P, 0, '#8a7a6a', true); jdSandal(P, 27, '#8a7a6a'); }], sandal_baru: [50, 38, P => { jdSandal(P, 0, '#3f86d8'); jdSandal(P, 27, '#3f86d8'); }],
  kas_tanya: [150, 78, P => jdPapanKas(P, 'tanya')], kas_kosong: [150, 78, P => jdPapanKas(P, 'kosong')], kas_disetor: [150, 78, P => jdPapanKas(P, 'disetor')], kas_terpal: [150, 80, P => jdPapanKas(P, 'terpal')], kas_terbuka: [150, 78, P => jdPapanKas(P, 'terbuka')], buku_iklan: [82, 88, jdBuku], buku_iklan_buka: [150, 90, P => jdBukuBuka(P)], ...Object.fromEntries(['judul', 'biaya', 'target', 'main'].map(m => [`buku_iklan_${m}`, [150, 90, P => jdBukuBuka(P, m)]])), sulur: [140, 44, P => jdSulur(P, 140, 44)], buket: [44, 54, P => { for (let j = 0; j < 30; j++) P.rect(8 + j * 0.45, 24 + j, 28 - j * 0.9, 1, '#fff3d8'); for (const [x, y, c] of [[12, 16, '#ff9ac1'], [22, 10, '#c8a0f0'], [32, 16, '#ff9ac1'], [22, 21, '#ffd0e0']]) jdBunga(P, x, y, 5, c); P.rect(14, 40, 16, 4, '#f0a03c'); }],
  // kabel dari mesin ke colokan di tangan Andi: jd_kabel_lepas di (240, 172), jd_andi_cabut_lepas di (240, 172) pada jd_latar_ruang_kata_mati
  kabel_lepas: [52, 44, P => { for (const [a, b, c, d] of [[1, 1, 5, 6], [5, 6, 3, 22], [3, 22, 6, 34], [6, 34, 13, 41], [13, 41, 49, 41]]) { P.line(a, b, c, d, '#2b2f4a', 3); P.line(a + 1, b, c + 1, d, '#6a7298', 1); } }],
  colokan: [40, 20, P => { P.rect(0, 8, 14, 4, '#2b2f4a'); P.rect(12, 2, 18, 16, '#3a4058'); P.rect(12, 2, 18, 2, '#6a7298'); P.rect(30, 5, 9, 3, '#c9d2e0'); P.rect(30, 12, 9, 3, '#c9d2e0'); }], kartu_bantuan: [200, 142, jdKartuBantuan],
  ...Object.fromEntries(['CERITA', 'TITIP', 'TELEPON', 'OBATI'].flatMap(t => [[`kunci_${t.toLowerCase()}`, [98, 20, P => jdGembok(P, false, t)]], [`kunci_${t.toLowerCase()}_buka`, [98, 20, P => jdGembok(P, true, t)]]])), ...Object.fromEntries([['cerita', '#ff9a3c'], ['titip', '#5ab8f0'], ['telepon', '#7ad08a'], ['obati', '#ff7ab0']].map(([k, c], i) => [`anak_kunci_${k}`, [52, 22, P => { P.ell(10, 11, 10, 10, c); P.ell(10, 11, 4, 4, '#1a1c2c'); P.rect(20, 9, 31, 5, c); P.rect(20, 9, 31, 1, hdLite(c, 0.5)); for (const x of [[34, 44], [38, 47], [32, 40, 48], [36, 40, 44]][i]) P.rect(x, 14, 3, 6, c); }]])),
  jendela_nyala: [26, 18, P => { P.rect(0, 0, 26, 18, '#ffd86b'); P.rect(0, 0, 26, 2, '#fff3b8'); P.rect(13, 0, 1, 18, '#8b5a2b'); P.rect(0, 9, 26, 1, '#8b5a2b'); P.ell(7, 13, 3, 3, '#8a5a3a'); P.rect(4, 16, 7, 2, '#3f7fc0'); P.ell(19, 14, 2, 2, '#8a5a3a'); }], jendela_nyala_kecil: [18, 15, P => { P.rect(0, 0, 18, 15, '#ffd86b'); P.rect(0, 0, 18, 2, '#fff3b8'); P.rect(9, 0, 1, 15, '#8b5a2b'); P.rect(0, 7, 18, 1, '#8b5a2b'); P.ell(5, 11, 2, 2, '#8a5a3a'); }],
  meja_siang: [140, 64, P => { P.siang = true; jdMeja(P, 0); }], meja_kosong: [140, 64, P => jdMeja(P, 0)], meja_malam: [140, 64, P => { jdMeja(P, 0); jdMalamHangat(P, 62, 0); }], kursi_depan: [57, 52, P => jdKursiDepan(57, 52, JD_KAYU).forEach((r, y) => r.forEach((c, x) => { if (c && c !== PL_K) P.px(x, y, c); }))], syal: [26, 14, P => { [[0, 6], [6, 3], [12, 5], [18, 2], [24, 4]].forEach(([x, y], i, A) => { if (i < 4) P.line(x, y, A[i + 1][0], A[i + 1][1], i % 2 ? '#ef7d57' : '#d8603f', 6); }); for (const x of [6, 13, 20]) P.rect(x, 3, 1, 6, '#b13e53'); }],
  mur: [10, 9, P => { for (const [y, a, b] of [[0, 2, 7], [1, 1, 8], [2, 0, 9], [3, 0, 9], [4, 0, 9], [5, 0, 9], [6, 0, 9], [7, 1, 8], [8, 2, 7]]) P.rect(a, y, b - a + 1, 1, y < 2 ? '#e8eef6' : y > 6 ? '#8a94a8' : '#b8c2d2'); P.ell(5, 4, 2, 2, '#3a4058'); }],
  gambar_gajah: [82, 66, P => jdGajah(P)], uang: [48, 28, P => { P.rect(0, 0, 48, 27, '#4f9a6a'); P.rect(2, 2, 44, 23, '#8fd0a0'); P.ell(24, 13, 7, 7, '#d8f4d8'); P.rect(6, 6, 5, 4, '#4f9a6a'); P.rect(37, 17, 5, 4, '#4f9a6a'); }],
  meja_1: [140, 64, P => jdMeja(P, 1)], meja_2: [140, 64, P => jdMeja(P, 2)], meja_3: [140, 64, P => jdMeja(P, 3)], kursi: [30, 46, P => { P.rect(2, 0, 4, 46, '#8b5a2b'); P.rect(2, 0, 1, 46, '#c08a50'); P.rect(2, 4, 5, 14, '#c07a40'); P.rect(2, 26, 26, 5, '#c07a40'); P.rect(2, 26, 26, 1, '#f0b070'); P.rect(24, 31, 4, 15, '#8b5a2b'); }], kopi_andi: [24, 26, P => { P.rect(2, 12, 15, 12, '#ffffff'); P.rect(17, 15, 4, 2, '#ffffff'); P.rect(19, 15, 2, 6, '#ffffff'); P.rect(17, 20, 4, 2, '#ffffff'); P.rect(3, 12, 13, 2, '#5a3420'); P.rect(0, 24, 22, 2, '#dfe6ee'); for (const [x, y] of [[6, 8], [7, 5], [6, 2], [12, 9], [13, 6], [12, 3]]) P.rect(x, y, 2, 2, '#f4ecff'); }],
  ...Object.fromEntries(jdKata.flatMap((_, i) => [0, 1, 2, 3].map(f => [`kata_${i}_${f}`, [152, f === 1 || f === 2 ? 45 : 34, P => jdPapanKata(P, i, f)]]))), ...Object.fromEntries([-1, 0, 1, 2, 3, 4, 5, 6].map(n => [`jalur_${n < 0 ? 'mati' : n}`, [252, 40, P => jdJalur(P, n)]])),
};
const JD_LATAR = {
  dapur_1: P => jdDapur(P, 1), dapur_2: P => jdDapur(P, 2), dapur_3: P => jdDapur(P, 3), dapur_1_malam: P => jdDapur(P, 1, true), dapur_2_malam: P => jdDapur(P, 2, true), dapur_3_malam: P => jdDapur(P, 3, true), bengkel: P => jdBengkel(P), bengkel_malam: P => jdBengkel(P, true), puskesmas: jdPuskesmas,
  gang: P => jdGang(P, 'siang'), gang_malam: P => jdGang(P, 'malam'), gang_pagi: P => jdGang(P, 'pagi'), kota_malam: jdKota, sambutan: jdSambutan, arsip: jdArsip, hampir: jdHampirMenang, atap_kaca: jdAtapKaca, gudang: jdGudang, pipa: jdRuangPipa, loket: jdLoket, ruang_kata: P => jdRuangKata(P), ruang_kata_mati: P => jdRuangKata(P, true), pintu: P => jdPintu(P), pintu_buka: P => jdPintu(P, true), langit: P => jdLangit(P), langit_mati: P => jdLangit(P, { mati: true }),
};
// ---------- peta Gang Kenanga (tampak atas, dipakai mesin peta) ----------
const JD_PETA = {
  map: { roads: [[0, 58, 192, 58], [96, 58, 96, 108]], dirt: [[52, 44, 34, 10, '#d8bd8c']] },
  benda: [['rumah', 68, 50], ['bengkel', 122, 52], ['puskesmas', 162, 98], ['warung', 26, 52], ['sekolah', 40, 98], ['rumah_a', 170, 50], ['rumah_b', 118, 98], ['gapura', 97, 80], ['pohon', 6, 54], ['pohon', 47, 50], ['pohon', 94, 48], ['pohon', 146, 50], ['pohon', 78, 96], ['pohon', 6, 100], ['pohon', 188, 96], ['pohon', 140, 96], ['tiang', 88, 56], ['tiang', 146, 72], ['tiang', 14, 72]],
};
function jdPetaTekstur(scene) {
  const teks = (P, t, x, y, w, bg, fg) => { P.rect(x - w / 2, y, w, 11, bg); P.rect(x - w / 2, y, w, 1, hdLite(bg, 0.4)); jdTeks(P, t, x, y + 3, fg); }, jd = (P, x, y, w, h, c) => hdWindow(P, x, y, w, h, { glass: PL_KACA, curtain: c });
  hdGedung(scene, 'jd_rumah_top', 34, 24, '#d8593f', '#ffe2a0', {}, (P, d) => { jd(P, 7, d.rh + 8, 20, 13, '#ff8a6b'); hdDoor(P, 36, d.rh + 7, 14, d.wh - 9, '#c8703a'); jd(P, 58, d.rh + 8, 18, 13, '#ff8a6b'); P.rect(34, d.rh + 2, 19, 3, '#8b5a2b'); for (const x of [6, 14, 60, 68]) { P.rect(x, d.H - 7, 6, 5, '#e8593f'); jdBunga(P, x + 3, d.H - 9, 1, '#ff7ab0'); } jdBunga(P, Math.round(d.W / 2), Math.round(d.rh * 0.55), 3, '#ffd0a0'); });
  hdGedung(scene, 'jd_bengkel_top', 29, 22, '#46608c', '#dfe6ee', { roofStyle: 'seng' }, (P, d) => { teks(P, 'BENGKEL', d.W / 2, d.rh - 8, 48, '#ffd23f', '#26304a'); P.rect(6, d.rh + 6, 40, d.wh - 6, '#39404e'); for (let y = 0; y < 5; y++) P.rect(6, d.rh + 6 + y, 40, 1, y % 2 ? '#8a94a8' : '#a8b2c4'); P.rect(11, d.H - 13, 14, 4, '#3f7fc0'); P.ell(12, d.H - 7, 3, 3, '#1a1c2c'); P.ell(25, d.H - 7, 3, 3, '#1a1c2c'); P.rect(32, d.rh + 13, 11, 2, '#c9d2e0'); jd(P, 51, d.rh + 8, 13, 10); });
  hdGedung(scene, 'jd_puskesmas_top', 38, 24, '#2f9a8a', '#f4fff8', {}, (P, d) => { teks(P, 'PUSKESMAS', d.W / 2, d.rh - 10, 58, '#f4fff8', '#1f6a60'); for (const x of [8, 26, 58, 76]) if (x < d.W - 16) jd(P, x, d.rh + 8, 13, 11, '#a8dcf0'); hdDoor(P, Math.round(d.W / 2) - 7, d.rh + 6, 15, d.wh - 8, '#5ab8a8'); });
  hdGedung(scene, 'jd_sekolah_top', 40, 23, '#c8503a', '#fff4dc', {}, (P, d) => { teks(P, 'SEKOLAH', d.W / 2, d.rh - 10, 48, '#24407f', '#ffffff'); for (const x of [6, 24, 62, 80]) if (x < d.W - 15) jd(P, x, d.rh + 7, 14, 11); hdDoor(P, Math.round(d.W / 2) - 7, d.rh + 6, 15, d.wh - 8, '#4f7fd0'); });
  let P = hdPainter(66, 38); for (const x of [2, 54]) { P.shadow(x, 34, 11, 3, 0.3); P.rect(x, 8, 10, 28, '#ffe2a0'); P.rect(x + 7, 8, 3, 28, '#dcb878'); P.rect(x, 32, 10, 4, '#c8503a'); } P.rect(2, 0, 62, 13, '#c8503a'); P.rect(2, 0, 62, 1, '#ff9a7a'); jdTeks(P, 'GG. KENANGA', 33, 4, '#fff3d8'); P.outline(); P.toTexture(scene, 'jd_gapura_top_hd');
  for (const k of ['warung', 'rumah_a', 'rumah_b', 'pohon', 'tiang']) if (scene.textures.exists(`pl_${k}_top_hd`) && !scene.textures.exists(`jd_${k}_top_hd`)) { const s = scene.textures.get(`pl_${k}_top_hd`).getSourceImage(), t = scene.textures.createCanvas(`jd_${k}_top_hd`, s.width, s.height); t.getContext().drawImage(s, 0, 0); t.refresh(); }
  JD_PETA_KUNCI.forEach(k => plMalamTop(scene, `jd_${k}_top`));
}
const JD_PETA_KUNCI = ['rumah', 'bengkel', 'puskesmas', 'sekolah', 'gapura', 'warung', 'rumah_a', 'rumah_b', 'pohon', 'tiang'];

// ============================================================
//  PENDAFTARAN TEKSTUR
// ============================================================
function buildJudolTextures(scene) {
  if (typeof makeTokohHD !== 'function' || typeof bpAlat !== 'function' || scene.textures.exists('jd_hendra_senang')) return;
  const ada = k => scene.textures.exists(k);
  const kanvas = g => { const c = document.createElement('canvas'); c.width = g[0].length; c.height = g.length; const x = c.getContext('2d'); g.forEach((r, yy) => r.forEach((v, xx) => { if (v) { x.fillStyle = v; x.fillRect(xx, yy, 1, 1); } })); return c; };
  const add = (k, cv, w = cv.width, h = cv.height) => { if (ada(k)) return; const t = scene.textures.createCanvas(k, w, h), c = t.getContext(); c.imageSmoothingEnabled = false; c.drawImage(cv, 0, 0, w, h); t.refresh(); };
  const kecil = (k, cv) => add(k, cv, Math.max(1, Math.round(cv.width * HD_SCALE)), Math.max(1, Math.round(cv.height * HD_SCALE)));
  const pasang = (k, g) => { const cv = kanvas(g); add(`${k}_hd`, cv); kecil(k, cv); };
  const jalan = (n, frames) => { if (!CHARACTERS[n]) CHARACTERS[n] = { body: CAT_BODY, legs: CAT_LEGS, colors: {} }; frames.forEach((g, i) => { const cv = kanvas(g); add(`${n}_hd_${i}`, cv); kecil(`${n}_${i}`, cv); }); if (!scene.anims.exists(`${n}_walk`)) scene.anims.create({ key: `${n}_walk`, frames: [1, 0, 2, 0].map(i => ({ key: `${n}_${i}` })), frameRate: 8, repeat: -1 }); };
  const dariP = (k, P) => { P.toTexture(scene, `${k}_hd`); kecil(k, scene.textures.get(`${k}_hd`).getSourceImage()); };
  buildJudolTokoh(scene, { pasang, jalan, add, kanvas });
  Object.entries(JD_PROP).forEach(([k, [w, h, d]]) => { const Q = hdPainter(w, h), P = hdPainter(w + 2, h + 2); d(Q); Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.g[y + 1][x + 1] = v; })); if (k !== 'sorot') P.outline(); dariP(`jd_${k}`, P); });
  if (typeof buildPetaHDTextures === 'function') buildPetaHDTextures(scene); plPetaTekstur(scene); jdPetaTekstur(scene); JD_PETA_KUNCI.forEach(k => ['top', 'malam_top'].forEach(s => { const n = `jd_${k}_${s}`; if (ada(`${n}_hd`)) kecil(n, scene.textures.get(`${n}_hd`).getSourceImage()); }));
  Object.entries(JD_PAPAN).forEach(([k, [w, h]]) => ['neon', 'pelat'].forEach(gy => { const P = hdPainter(w, h); (gy === 'neon' ? jdPapanNeon : jdPapanPelat)(P, k); dariP(`jd_papan_${k}_${gy}`, P); if (gy === JD_PAPAN_GAYA) dariP(`jd_papan_${k}`, P); }));
  Object.entries(JD_LATAR).forEach(([k, d]) => { if (ada(`jd_latar_${k}`)) return; const P = hdPainter(320, 180); d(P); P.toTexture(scene, `jd_latar_${k}`); });
  Object.keys(JD_KACA).forEach(ex => [['v', 152], ['h', 264]].forEach(([n, w]) => { const P = hdPainter(w, 104); jdPanelKaca(P, w, 104, ex); P.toTexture(scene, `jd_kaca_${n}_${ex}`); }));
  // sambungan ke bawah untuk 9:16 (67 sel)
  const EXT = 67, geser = P => ({ ...P, px: (x, y, c) => P.px(x, y - 180, c), rect: (x, y, w, h, c) => { if (y >= 180) P.rect(x, y - 180, w, h, c); } }), gl = c => hdMix(c, '#141c48', 0.46), pb = ['#3a2470', '#331d64'];
  const lantai = { dapur_1: ['#e0a868', '#d09658'], dapur_2: ['#e0a868', '#d09658'], dapur_3: ['#e0a868', '#d09658'], bengkel: ['#a8a49c', '#9a968e'], bengkel_malam: [gl('#a8a49c'), gl('#9a968e')], puskesmas: ['#e8efe8', '#d4e2da'], sambutan: pb, arsip: pb, hampir: pb, atap_kaca: pb, gudang: pb, pipa: pb, loket: ['#f8dcc4', '#ecc8ac'], ruang_kata: pb, ruang_kata_mati: pb, pintu: pb, pintu_buka: pb, mesin: pb, lorong: pb }; for (const n of [1, 2, 3]) lantai[`dapur_${n}_malam`] = ['#e0a868', '#d09658'].map(c => hdMix(c, '#1a1646', JD_MALAM[n - 1][0] + JD_MALAM[n - 1][1] - 0.02));
  Object.entries(lantai).forEach(([k, [a, b]]) => { if (ada(`jd_latar_${k}_ext`)) return; const P = hdPainter(320, EXT); bpLantai(geser(P), 130, a, b, 180 + EXT); if (k === 'sambutan') for (let y = 0; y < EXT; y++) { const w = 30 + (y + 50) * 0.9; P.rect(160 - w, y, w * 2, 1, '#c02a78'); P.rect(160 - w, y, 3, 1, JD_U.kuning); P.rect(160 + w - 3, y, 3, 1, JD_U.kuning); } P.toTexture(scene, `jd_latar_${k}_ext`); });
  for (const s of ['', '_malam', '_pagi']) { const k = `jd_latar_gang${s}_ext`; if (ada(k)) continue; const f = c => s === '_malam' ? hdMix(c, '#141c48', 0.5) : s ? hdMix(c, '#ffb070', 0.1) : c, P = hdPainter(320, EXT); P.rect(0, 0, 320, EXT, f('#7a808e')); P.noise(0, 0, 320, EXT, f('#7a808e'), f('#6c7280'), 0.12, 4); P.rect(0, 38, 320, 4, f('#b8c0c8')); P.rect(0, 42, 320, 25, f('#5cb060')); P.toTexture(scene, k); }
  for (const s of ['', '_mati']) if (!ada(`jd_latar_langit${s}_ext`)) { const P = hdPainter(320, 250), Q = hdPainter(320, EXT); jdLangit(P); for (let y = 0; y < EXT; y++) for (let x = 0; x < 320; x++) Q.px(x, y, P.g[180 + y][x]); Q.toTexture(scene, `jd_latar_langit${s}_ext`); }
  if (!ada('jd_latar_kota_malam_ext')) { const P = hdPainter(320, EXT); P.rect(0, 0, 320, EXT, '#12153c'); const r = mapRand(6); for (let y = 3; y < EXT; y += 9) for (let x = 4; x < 320; x += 8) if (r() < 0.3) P.rect(x, y, 4, 5, r() < 0.6 ? '#ffd86b' : '#ff7ac0'); P.toTexture(scene, 'jd_latar_kota_malam_ext'); }
  // cahaya layar HP (lembut, tanpa garis tepi) dan kilau kecil
  { const P = hdPainter(61, 61); for (let y = 0; y < 61; y++) for (let x = 0; x < 61; x++) { const d = Math.hypot(x - 30, y - 30) / 30, k = Math.floor((1 - d) * 6); if (k > 0) P.px(x, y, `rgba(255,170,225,${(k * 0.065).toFixed(3)})`); } dariP('jd_cahaya_hp', P); }
  { const P = hdPainter(17, 17); for (let i = -8; i <= 8; i++) { const w = Math.max(0, Math.floor((8 - Math.abs(i)) / 3)); P.rect(8 + i, 8 - w, 1, w * 2 + 1, '#c8f4ff'); P.rect(8 - w, 8 + i, w * 2 + 1, 1, '#c8f4ff'); } P.rect(5, 7, 7, 3, '#ffffff'); P.rect(7, 5, 3, 7, '#ffffff'); dariP('jd_kilau', P); }
  if (!ada('jd_lorong')) { const P = hdPainter(320, 640); jdLorong(P); P.toTexture(scene, 'jd_lorong'); }
  // tempat utama
  for (const n of [1, 2, 3]) { const P = hdPainter(640, 360), Q = hdPainter(180, 320); jdBelahH(P, n); jdBelahVRumah(Q, n); P.toTexture(scene, `jd_belah_h_${n}`); { const T = hdPainter(640, 360); jdBelahH(T, n, false, true); T.toTexture(scene, `jd_belah_h_${n}_tutup`); } Q.toTexture(scene, `jd_belah_v_rumah_${n}`); } { const Q = hdPainter(180, 320); jdBelahVPabrik(Q); Q.toTexture(scene, 'jd_belah_v_pabrik'); }
  if (!ada('jd_bayang')) { const t = scene.textures.createCanvas('jd_bayang', 26, 7), c = t.getContext(); c.fillStyle = 'rgba(16,20,48,0.34)'; [[6, 14], [3, 20], [1, 24], [0, 26], [1, 24], [3, 20], [6, 14]].forEach(([x, w], y) => c.fillRect(x, y, w, 1)); t.refresh(); }
  // potongan dari aset yang sama (bukan gambar baru): pipa samping dari jd_latar_atap_kaca, baut dari pojok pelat
  for (const [k, dari, x, y, w, h] of [['pipa_samping', 'jd_latar_atap_kaca', 0, 0, 16, 108], ['baut', 'jd_papan_belah_h_hd', 5, 9, 8, 8]]) if (!ada(`jd_${k}`)) { const t = scene.textures.createCanvas(`jd_${k}`, w, h); t.getContext().drawImage(scene.textures.get(dari).getSourceImage(), x, y, w, h, 0, 0, w, h); t.refresh(); }
  if (typeof buildJudolHP === 'function') buildJudolHP(scene);   // layar HP bentuk slot (src/sprites-judol-hp.js)
}
if (typeof module !== 'undefined') module.exports = { JD_PAL, JD_PAPAN, JD_PETA, JD_PROP, JD_LATAR, buildJudolTextures };
