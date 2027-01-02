// Layar HP judi online berbentuk permainan slot umum (disetujui pemilik 25 Des 2026). Dipakai lewat jdHP(keadaan, saldo, o): saldo ditentukan tiap adegan.
// Bingkai & ukuran sama dengan jd_hp_* (90x160 sel), tetapi digambar 2x lebih rapat (180x320) agar simbol terbaca. Simbol digambar sendiri.
// Etika: saldo selalu tampak turun; tanpa hujan koin, kilau besar, angka pengali, bonus, atau ajakan main.
const JDS_K = '#1a1030';
const jdsPoly = (P, pts, c) => { const ys = pts.map(p => p[1]); for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) { const s = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], Y = y + 0.5; if ((a[1] <= Y) !== (b[1] <= Y)) s.push(a[0] + (Y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])); }); s.sort((m, n) => m - n); for (let i = 0; i + 1 < s.length; i += 2) for (let x = Math.ceil(s[i] - 0.5); x + 0.5 <= s[i + 1]; x++) P.px(x, y, c); } };
const JDS_SIMBOL = {
  merah: P => { const c = '#e8344e'; jdsPoly(P, [[6, 4], [20, 4], [25, 11], [13, 24], [1, 11]], c); jdsPoly(P, [[6, 4], [20, 4], [17, 11], [9, 11]], hdLite(c, 0.5)); jdsPoly(P, [[1, 11], [6, 4], [9, 11]], hdLite(c, 0.22)); jdsPoly(P, [[25, 11], [20, 4], [17, 11]], hdDark(c, 0.15)); jdsPoly(P, [[9, 11], [17, 11], [13, 24]], hdLite(c, 0.12)); jdsPoly(P, [[17, 11], [25, 11], [13, 24]], hdDark(c, 0.36)); P.rect(9, 6, 5, 1, '#ffffff'); },
  hijau: P => { const c = '#2fb86a'; jdsPoly(P, [[7, 2], [19, 2], [23, 6], [23, 20], [19, 24], [7, 24], [3, 20], [3, 6]], hdDark(c, 0.25)); jdsPoly(P, [[7, 2], [19, 2], [23, 6], [3, 20], [3, 6]], hdLite(c, 0.2)); P.rect(7, 6, 12, 14, c); P.rect(8, 7, 10, 6, hdLite(c, 0.4)); P.rect(8, 7, 2, 11, hdLite(c, 0.55)); P.rect(9, 8, 4, 1, '#ffffff'); },
  biru: P => { const c = '#2f8fe8'; jdsPoly(P, [[13, 1], [21, 13], [21, 18], [17, 23], [9, 23], [5, 18], [5, 13]], c); jdsPoly(P, [[13, 1], [13, 23], [9, 23], [5, 18], [5, 13]], hdLite(c, 0.25)); jdsPoly(P, [[13, 9], [17, 15], [13, 20], [9, 15]], hdLite(c, 0.55)); jdsPoly(P, [[21, 14], [21, 18], [17, 23], [13, 23]], hdDark(c, 0.35)); P.rect(11, 7, 1, 5, '#ffffff'); },
  ungu: P => { const c = '#a04ae0'; jdsPoly(P, [[13, 1], [24, 13], [13, 25], [2, 13]], c); jdsPoly(P, [[13, 1], [13, 13], [2, 13]], hdLite(c, 0.45)); jdsPoly(P, [[13, 1], [24, 13], [13, 13]], hdLite(c, 0.15)); jdsPoly(P, [[13, 25], [24, 13], [13, 13]], hdDark(c, 0.38)); jdsPoly(P, [[13, 7], [19, 13], [13, 19], [7, 13]], hdLite(c, 0.28)); P.rect(11, 10, 3, 1, '#ffffff'); },
  tujuh: P => { const p = d => [[3 - d, 3 - d], [23 + d, 3 - d], [23 + d, 9 + d * 0.4], [15 + d, 24 + d], [7 - d, 24 + d], [15 - d * 1.2, 10 + d], [3 - d, 10 + d]]; jdsPoly(P, p(1), '#fff0c0'); jdsPoly(P, p(0), '#e82a3c'); jdsPoly(P, [[23, 6], [23, 9], [15, 24], [12, 24]], '#a81830'); P.rect(4, 4, 18, 2, '#ff8a90'); },
  ceri: P => { P.line(8, 15, 14, 4, '#5a8a2a', 2); P.line(18, 16, 14, 4, '#4a7a24', 2); jdsPoly(P, [[14, 4], [19, 1], [24, 4], [19, 7]], '#4fb04a'); P.line(15, 4, 22, 4, '#8ad070'); for (const [x, y] of [[7, 18], [18, 19]]) { P.ell(x, y, 6, 5, '#a81838'); P.ell(x - 1, y - 1, 5, 4, '#e0304a'); P.rect(x - 4, y - 3, 2, 2, '#ffc0c8'); } },
  lonceng: P => { const c = '#f0b030'; P.ell(13, 22, 3, 2, '#a86a1a'); P.rect(12, 1, 3, 4, '#c8861e'); jdsPoly(P, [[10, 4], [17, 4], [20, 9], [21, 16], [24, 20], [2, 20], [5, 16], [6, 9]], c); jdsPoly(P, [[17, 4], [20, 9], [21, 16], [24, 20], [17, 20], [17, 10]], hdMix(c, '#8a4a10', 0.45)); jdsPoly(P, [[10, 4], [12, 4], [9, 10], [8, 17], [6, 17], [7, 9]], '#fff0a8'); P.rect(3, 18, 20, 1, '#fff0a8'); },
  bintang: P => { const b = r => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.46 : r; return [13 + Math.cos(a) * q, 14 + Math.sin(a) * q]; }); jdsPoly(P, b(13), '#f08a2a'); jdsPoly(P, b(10.5), '#ffd23f'); jdsPoly(P, [[13, 5], [13, 14], [10, 11]], '#fff6c0'); jdsPoly(P, [[13, 14], [4, 11], [10, 11]], '#fff0a0'); },
  mahkota: P => { const c = '#f0b030'; jdsPoly(P, [[2, 6], [8, 13], [13, 3], [18, 13], [24, 6], [22, 23], [4, 23]], c); jdsPoly(P, [[24, 6], [22, 23], [16, 23], [18, 13]], hdMix(c, '#8a4a10', 0.35)); P.rect(4, 19, 18, 1, '#fff0a8'); P.rect(4, 22, 18, 1, '#a86a1a'); for (const [x, y, k] of [[2, 6, '#e8344e'], [13, 3, '#2f8fe8'], [23, 6, '#e8344e']]) P.ell(x, y, 2, 2, k); P.rect(12, 15, 3, 3, '#e8344e'); P.rect(7, 16, 2, 2, '#2fb86a'); P.rect(18, 16, 2, 2, '#2fb86a'); },
};
const jdsIkon = (() => { const C = {}; return k => C[k] || (C[k] = (() => { const P = hdPainter(28, 28); JDS_SIMBOL[k]({ ...P, px: (x, y, c) => P.px(x + 1, y + 1, c), rect: (x, y, w, h, c) => P.rect(x + 1, y + 1, w, h, c), ell: (x, y, a, b, c) => P.ell(x + 1, y + 1, a, b, c), line: (a, b, c, d, e, t) => P.line(a + 1, b + 1, c + 1, d + 1, e, t) }); P.outline(JDS_K); return P.g; })()); })();
const JDS_A = [['merah', 'lonceng', 'hijau', 'ceri', 'mahkota'], ['bintang', 'biru', 'ceri', 'ungu', 'merah'], ['ceri', 'mahkota', 'biru', 'lonceng', 'hijau'], ['ungu', 'hijau', 'bintang', 'merah', 'biru']];
const JDS_7 = [['merah', 'lonceng', 'hijau', 'ceri', 'mahkota'], ['bintang', 'biru', 'ceri', 'ungu', 'merah'], ['tujuh', 'tujuh', 'tujuh', 'tujuh', 'lonceng'], ['ceri', 'mahkota', 'biru', 'merah', 'tujuh']];
const JDS_K1 = [['bintang', 'ungu', 'ceri', 'hijau', 'lonceng'], ['merah', 'biru', 'mahkota', 'tujuh', 'ceri'], ['hijau', 'lonceng', 'bintang', 'ceri', 'mahkota'], ['biru', 'merah', 'ungu', 'lonceng', 'bintang']];
const JDS_C = [['ungu', 'lonceng', 'merah', 'biru', 'mahkota'], ['bintang', 'hijau', 'mahkota', 'ungu', 'merah'], ['ceri', 'ceri', 'ceri', 'biru', 'hijau'], ['merah', 'mahkota', 'biru', 'lonceng', 'bintang']];
// o: isi (4x5 simbol), putar 0-2, garis (baris menyala), redup, pesan, saldo, turun, taruhan, tombol 'putar'|'mati'|'setor'
function jdsLayar(P, o) {
  const G2 = { ...P, px: (x, y, c) => P.rect(x * 2, y * 2, 2, 2, c), rect: (x, y, w, h, c) => P.rect(x * 2, y * 2, w * 2, h * 2, c) }, X0 = 12, W = 156, RY = 54;
  if (o.padam) { jdLayarHP(G2, jdLayar.mati, false); return; }   // layar dimatikan
  jdLayarHP(G2, () => {}, true);
  for (let y = 50; y < 296; y++) P.rect(X0, y, W, 1, hdMix(o.redup ? '#2a2640' : '#43207f', o.redup ? '#1c1a2c' : '#241050', (y - 50) / 246));
  // bingkai & petak simbol
  const em = o.redup ? '#77708a' : '#d8a030', latar = o.redup ? '#2c2a3a' : '#f4ecff', latar2 = o.redup ? '#262433' : '#e2d4f8';
  P.rect(14, RY, 152, 120, em); P.rect(14, RY, 152, 1, hdLite(em, 0.5)); P.rect(14, RY + 119, 152, 1, hdDark(em, 0.5)); P.rect(17, RY + 3, 146, 114, JDS_K);
  const sel = hdPainter(140, 112);
  for (let c = 0; c < 5; c++) sel.rect(c * 28, 0, 28, 112, c % 2 ? latar2 : latar);
  for (let c = 0; c < 5; c++) for (let r = 0; r < 4; r++) { const k = o.isi[(r + (o.putar != null ? c * 2 + o.putar : 0)) % 4][(c + (o.putar || 0)) % 5]; jdsIkon(k).forEach((b, y) => b.forEach((v, x) => { if (!v) return; const Y = r * 28 + y + (o.putar != null ? (o.putar * 9 + c * 5) % 28 : 0); sel.px(c * 28 + x, Y % 112, o.redup ? hdMix(v, '#34313f', 0.62) : v); })); }
  if (o.putar != null) {   // buram bertingkat: tiga bayangan kasar ke bawah, bukan buram halus
    const s = sel.g.map(r => r.slice()), dasar = x => (Math.floor(x / 28) % 2 ? latar2 : latar), kasar = h => '#' + hdHex(h).map(v => Math.min(255, Math.round(v / 24) * 24).toString(16).padStart(2, '0')).join('');
    for (let y = 0; y < 112; y++) for (let x = 0; x < 140; x++) { const Y = Math.floor(y / 4) * 4, X = Math.floor(x / 2) * 2, amb = d => s[(Y - d + 114) % 112][X]; let c = dasar(x); for (const [d, k] of [[18, 0.3], [9, 0.55], [0, 0.6]]) { const w = amb(d); if (w !== dasar(x)) c = hdMix(c, w, k); } sel.g[y][x] = c === dasar(x) ? c : kasar(c); }
  }
  sel.g.forEach((b, y) => b.forEach((v, x) => P.px(18 + x + Math.floor(x / 28), RY + 4 + y, v)));
  for (let c = 1; c < 5; c++) P.rect(17 + c * 29, RY + 3, 1, 114, hdDark(em, 0.3));
  if (o.garis != null) { const y = RY + 4 + o.garis * 28; P.rect(17, y, 146, 1, '#e8344e'); P.rect(17, y + 27, 146, 1, '#e8344e'); if (o.kurang) { const x = 18 + 4 * 29; for (const [a, b, w, h] of [[0, 0, 28, 2], [0, 26, 28, 2], [0, 0, 2, 28], [26, 0, 2, 28]]) P.rect(x + a, y + b, w, h, '#e8344e'); } }
  // tulisan utama menutup dua baris teratas
  if (o.pesan) { const [bg, tepi, baris] = o.pesan; P.rect(12, RY + 1, 156, 60, bg); P.rect(12, RY + 1, 156, 2, tepi); P.rect(12, RY + 59, 156, 2, tepi); const T = baris.reduce((a, b) => a + 5 * b[2] + 6, -6); let y = RY + 1 + Math.round((60 - T) / 2); baris.forEach(([t, w, k, b]) => { if (b) jdTeks(P, t, 91, y + 1, b, k); jdTeks(P, t, 90, y, w, k); y += 5 * k + 6; }); }
  // baris tombol
  if (o.tombol === 'setor') { P.rect(18, 182, 144, 56, '#5a1030'); P.rect(18, 180, 144, 54, '#c82a50'); P.rect(18, 180, 144, 2, '#e87a94'); jdTeks(P, 'SETOR', 90, 186, '#ffffff', 4); jdTeks(P, 'LAGI', 90, 210, '#ffffff', 4); }
  else {
    const rd = o.tombol === 'redup', mt = o.tombol === 'mati' || rd, c = rd ? '#3d5c58' : mt ? '#5a566c' : '#2fa060', cx = 134, cy = 209;
    P.ell(cx, cy + 2, 29, 29, '#140a28'); P.ell(cx, cy, 29, 29, mt ? '#8a869a' : '#f0d080'); P.ell(cx, cy, 26, 26, hdDark(c, 0.35)); P.ell(cx, cy - 1, 25, 24, c);
    for (let a = 0; a < 300; a += 3) { const q = (a - 60) * Math.PI / 180; P.rect(Math.round(cx + Math.cos(q) * 13) - 1, Math.round(cy + Math.sin(q) * 13) - 1, 4, 4, mt ? '#b8b4c4' : '#ffffff'); }
    jdsPoly(P, [[cx + 1, cy - 21], [cx + 1, cy - 4], [cx + 12, cy - 12]], mt ? '#b8b4c4' : '#ffffff');
    P.rect(14, 183, 88, 22, '#140a28'); P.rect(15, 183, 86, 20, mt ? '#45425a' : '#6a4ab8'); P.rect(15, 183, 86, 1, mt ? '#6a667c' : '#a088e0'); jdTeks(P, 'OTOMATIS', 58, 188, mt ? '#a8a4b8' : '#ffffff', 2);
    for (const [x, t] of [[15, '-'], [71, '+']]) { P.rect(x, 212, 30, 20, '#140a28'); P.rect(x, 212, 30, 18, mt ? '#45425a' : '#54389c'); P.rect(x + 9, 220, 12, 3, mt ? '#a8a4b8' : '#ffffff'); if (t === '+') P.rect(x + 13, 215, 3, 12, mt ? '#a8a4b8' : '#ffffff'); }
  }
  // taruhan & saldo
  P.rect(12, 243, 156, 53, '#120a26'); P.rect(12, 243, 156, 1, '#4a3a78'); P.rect(12, 263, 156, 1, '#2e2250');
  const kiri = (t, x, y, w, k) => jdTeks(P, t, x + bpLebar(t, k) / 2, y, w, k), kanan = (t, x, y, w, k) => jdTeks(P, t, x - bpLebar(t, k) / 2, y, w, k);
  kiri('TARUHAN', 17, 248, '#a89ad0', 2); kanan((o.potong ? '-' : '') + o.taruhan, 163, 248, o.potong ? '#ff6a78' : '#d8ccf4', 2);
  kiri('SALDO', 17, 275, '#a89ad0', 2); kanan(o.saldo, 164, 272, o.saldo === '0' ? '#ff6a78' : o.turun ? '#ffb4b0' : '#ffffff', 3);
}
// keadaan tanpa angka; angka saldo, taruhan, dan hasil selalu diberikan adegannya (tabel saldo: stories/balik-layar-judol.plan.md)
const JDS_KEADAAN = {
  diam: { isi: JDS_A }, ...Object.fromEntries([0, 1, 2].map(f => [`putar_${f}`, { isi: JDS_A, putar: f, tombol: 'mati', turun: true }])),
  hampir: { isi: JDS_7, garis: 2, kurang: true, tombol: 'redup', turun: true, pesan: () => ['#1a0e38', '#ff4fa0', [['HAMPIR', JD_U.kuning, 4], ['MENANG!', '#ffffff', 4, '#e83f90']]] },
  kalah: { isi: JDS_K1, redup: true, tombol: 'mati', turun: true, pesan: () => ['#ffffff', '#e43b44', [['KALAH', '#d8283a', 6]]] },
  dapat: { isi: JDS_C, tombol: 'mati', pesan: o => ['#e8e4ee', '#8a869a', [['DAPAT', '#4a4660', 3], [o.dapat, '#2a2640', 4]]] },
  padam: { padam: true },
  habis: { isi: JDS_7, redup: true, tombol: 'setor', pesan: () => ['#1a1638', '#5a566c', [['SALDO', '#a89ad0', 3], ['0', '#ffffff', 6]]] },
};
const jdsGambar = o => { const Q = hdPainter(180, 320), P = hdPainter(184, 324); jdsLayar(Q, o); Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.g[y + 2][x + 2] = v; })); P.outline(); return P; };
// jdHP('hampir', 50000, { taruhan: 50000, potong: true, dapat: 150000 }) -> kunci gambar; dipanggil saat cerita dimuat, dibuat sekali di buildJudolHP. potong: '-50.000' di baris taruhan
const JDS_PAKAI = {}, jdsRp = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
function jdHP(keadaan, saldo, { taruhan = 50000, potong = false, dapat = 0 } = {}) {
  const K = JDS_KEADAAN[keadaan]; if (!K) throw new Error('keadaan layar HP tidak dikenal: ' + keadaan);
  const k = `jd_hp_slot_${keadaan}_${saldo}_${taruhan}${potong ? '_potong' : ''}${dapat ? `_${dapat}` : ''}`, o = { ...K, saldo: jdsRp(saldo), taruhan: jdsRp(taruhan), potong, dapat: jdsRp(dapat) };
  JDS_PAKAI[k] = { ...o, pesan: K.pesan && K.pesan(o) }; return k;
}
function buildJudolHP(scene) {
  Object.entries(JDS_PAKAI).forEach(([k, o]) => { if (scene.textures.exists(`${k}_hd`)) return; jdsGambar(o).toTexture(scene, `${k}_hd`); const t = scene.textures.get(`${k}_hd`), f = t.get(); if (f && f.setSize) { f.setSize(92, 162, 0, 0); f.u0 = 0; f.v0 = 0; f.u1 = 1; f.v1 = 1; }   // 2x lebih rapat, dilaporkan seukuran jd_hp_* lama
    const kc = scene.textures.createCanvas(k, 37, 65); kc.getContext().drawImage(t.getSourceImage(), 0, 0, 37, 65); kc.refresh(); });
}
if (typeof module !== 'undefined') module.exports = { JDS_KEADAAN, JDS_SIMBOL, jdHP, buildJudolHP };
