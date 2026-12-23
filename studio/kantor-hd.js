// ============================================================
//  KANTOR HD — aset pixel untuk halaman Pixel Office, 2,5x lebih rapat dari versi awal (320x168 -> 800x420).
//  Mandiri (tanpa Phaser). Semua gambar dibuat dari kode, disimpan di KANTOR.spr(kunci).
//  KANTOR.adegan(ctx, status, f) menggambar satu bingkai utuh. f = hitungan 100 ms.
//  status = { agen: {id: {state, progress}}, kolom: [[warna..]x4], tanya, jam: 0-24, lampu, pintu: 0-1, sorot: zona, kucing, robot, sutradara, hati }
//  state: working | waiting | done | blocked | idle | sapa (melambai saat disentuh)
//  Lembar aset: tools/aset-pixel-office.html
// ============================================================
const KANTOR = (() => {
  const INK = '#1a1430', W = 800, H = 420;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const dk = (c, t = .28) => mix(c, '#1a1040', t), lt = (c, t = .28) => mix(c, '#fff6e8', t);

  // ---------- kanvas pixel ----------
  class K {
    constructor(w, h) { this.w = w; this.h = h; this.g = new Array(w * h).fill(null); this.m = null; }
    at(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? null : this.g[y * this.w + x]; }
    s(x, y, c) { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return this; if (this.m && !this.m.includes(this.g[y * this.w + x])) return this; this.g[y * this.w + x] = c; return this; }
    r(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.s(x + i, y + j, c); return this; }
    e(cx, cy, rx, ry, c, n = 2, y0 = -1e9, y1 = 1e9) { for (let y = Math.max(y0, Math.floor(cy - ry)); y <= Math.min(y1, Math.ceil(cy + ry)); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (Math.abs((x - cx) / rx) ** n + Math.abs((y - cy) / ry) ** n <= 1) this.s(x, y, c); return this; }
    p(pts, c) { const ys = pts.map(q => q[1]); for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) { const xs = []; pts.forEach(([ax, ay], i) => { const [bx, by] = pts[(i + 1) % pts.length], yy = y + .5; if ((ay <= yy && by > yy) || (by <= yy && ay > yy)) xs.push(ax + (yy - ay) / (by - ay) * (bx - ax)); }); xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.s(x, y, c); } return this; }
    l(x0, y0, x1, y1, c, t = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (t === 1) this.s(x, y, c); else this.r(Math.round(x - t / 2 + .01), Math.round(y - t / 2 + .01), t, t, c); } return this; }
    on(cols, fn) { const o = this.m; this.m = [].concat(cols); fn(this); this.m = o; return this; }
    o(c = INK) { const a = []; for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!this.at(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => { const q = this.at(x + i, y + j); return q && q !== c; })) a.push(y * this.w + x); a.forEach(i => { this.g[i] = c; }); return this; }
    tx(t, x, y, c, s = 1) { for (const ch of t) { const b = F[ch]; if (b) for (let i = 0; i < 15; i++) if (b[i] === '1') this.r(x + (i % 3) * s, y + Math.floor(i / 3) * s, s, s, c); x += 4 * s; } return this; }
    img() { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; const x = c.getContext('2d'); this.g.forEach((v, i) => { if (v) { x.fillStyle = v; x.fillRect(i % this.w, Math.floor(i / this.w), 1, 1); } }); return c; }
  }
  const F = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', Y: '101101010010010', '0': '111101101101111', '1': '010110010010111', '2': '110001010100111', '4': '101101111001001', '9': '111101111001110', '3': '110001010001110', '5': '111100110001110', '6': '011100111101111', '7': '111001010010010', '8': '111101111101111', X: '101101010101101', F: '111100110100100', Z: '111001010100111', '/': '001001010100100', '!': '010010010000010', '?': '110001010000010' };

  // ---------- tokoh ----------
  const AG = {
    'riset-naskah':      { x: 130, acc: '#2ec4b6', skin: '#eab58a', hair: '#2ec4b6', baju: '#ef6f9c', gaya: 'hijab' },
    'checker-reviewer':  { x: 310, acc: '#f25f5c', skin: '#cf935f', hair: '#26243a', baju: '#eef0f6', gaya: 'rapi' },
    'visual-animasi':    { x: 490, acc: '#ff8a3d', skin: '#e0a878', hair: '#5a3524', baju: '#7b5cd6', gaya: 'kupluk' },
    'cover-copywriting': { x: 670, acc: '#ffd166', skin: '#f0c09a', hair: '#6b3f2a', baju: '#3fa7d6', gaya: 'cepol' },
  };
  const C = 36;                                                    // garis tengah tokoh duduk (kanvas 72x100)
  function wajah(k, L, st, f) {
    const kerja = st === 'working', dx = kerja ? 2 : 0, s = L.skin, kd = f % 32 === 0 || f % 32 === 1, y = 30;
    k.on(s, q => { q.e(C, 45, 13, 5, dk(s, .14)); });               // bayang dagu
    k.on([s, dk(s, .14)], q => { q.r(24 + dx, 35, 5, 2, '#f08f86'); q.r(44 + dx, 35, 5, 2, '#f08f86'); });
    const E = '#241c38', kiri = 29 + dx, kanan = 41 + dx, alis = L.gaya === 'hijab' ? '#6b4430' : L.gaya === 'rapi' ? '#26243a' : dk(L.hair, .2);
    if (st === 'done') for (const x of [kiri - 1, kanan - 1]) { k.l(x, y + 2, x + 2, y, E).l(x + 3, y, x + 5, y + 2, E); k.s(x, y + 3, E); k.s(x + 5, y + 3, E); }
    else if (st === 'idle' || kd) for (const x of [kiri - 1, kanan - 1]) { k.s(x, y + 1, E); k.r(x + 1, y + 2, 4, 1, E); k.s(x + 5, y + 1, E); }
    else if (st === 'blocked') for (const x of [kiri - 1, kanan - 1]) { k.r(x, y - 2, 6, 7, '#ffffff'); k.r(x + 1, y - 3, 4, 1, '#ffffff'); k.r(x + 2, y, 2, 3, E); }
    else { const up = st === 'waiting' ? -1 : 0, sx = st === 'waiting' ? 1 : kerja ? 1 : 0; for (const x of [kiri, kanan]) { k.r(x, y - 1 + up, 4, 5, E); k.r(x + 1 + sx, y - 1 + up, 1, 2, '#ffffff'); k.s(x + 1 + sx + 1, y + up, '#ffffff'); } }
    if (st === 'blocked') { k.l(kiri - 1, y - 7, kiri + 4, y - 5, alis); k.l(kanan - 1, y - 5, kanan + 4, y - 7, alis); }
    else { const n = st === 'waiting' ? -1 : 0; k.r(kiri, y - 5 + n, 4, 1, alis); k.r(kanan, y - 5 + n * 2, 4, 1, alis); }
    k.r(35 + dx, 34, 2, 1, dk(s, .22));
    const m = 35 + dx, M = '#8a3b4a';
    if (st === 'done' || st === 'sapa') { k.r(m - 2, 37, 6, 1, M); k.r(m - 1, 38, 4, 2, M); k.r(m - 1, 37, 4, 1, '#ffffff'); k.r(m, 39, 2, 1, '#ff8f8f'); }
    else if (st === 'blocked') { k.r(m - 2, 38, 1, 2, M); k.r(m - 1, 37, 4, 1, M); k.r(m - 1, 38, 4, 2, '#5a1f33'); k.r(m + 3, 38, 1, 2, M); }
    else if (st === 'waiting') k.r(m - 1, 38, 3, 1, M);
    else { k.s(m - 1, 37, M); k.r(m, 38, 2, 1, M); k.s(m + 2, 37, M); }
    if (L.gaya === 'rapi') { const g = '#e8485a'; for (const x of [kiri - 2, kanan - 2]) { k.r(x, y - 3, 8, 1, g); k.r(x, y + 5, 8, 1, g); k.r(x - 1, y - 2, 1, 7, g); k.r(x + 8, y - 2, 1, 7, g); if (st !== 'blocked') k.s(x + 6, y - 1, '#ffffff'); } k.r(kiri + 7, y, 3, 1, g); }
    if (st === 'blocked') { k.r(53, 21, 2, 1, '#7ec8f0'); k.r(52, 22, 4, 3, '#7ec8f0'); k.r(53, 25, 2, 1, '#7ec8f0'); k.s(53, 23, '#ffffff'); }
  }
  function badan(id, st, f) {
    const L = AG[id], k = new K(72, 100), s = L.skin, b = L.baju, bd = dk(b, .22), bl = lt(b, .35), h = L.hair, hd = dk(h, .3), hl = lt(h, .3);
    k.e(C, 72, 20.5, 26, b, 3.2);
    k.on(b, q => { q.e(C + 26, 76, 13, 32, bd); q.r(16, 86, 42, 14, bd); q.e(24, 51, 5, 2, bl); });
    k.r(31, 41, 10, 8, dk(s, .16));
    if (L.gaya === 'rapi') { k.p([[28, 46], [36, 54], [30, 58], [24, 49]], '#ffffff'); k.p([[45, 46], [37, 54], [43, 58], [49, 49]], '#ffffff'); k.on(['#ffffff'], q => { q.l(25, 50, 30, 57, '#c3c8da'); q.l(48, 50, 43, 57, '#c3c8da'); }); k.p([[33, 52], [40, 52], [38, 57], [35, 57]], '#d13f4a'); k.p([[35, 57], [38, 57], [41, 78], [36, 84], [32, 78]], '#f25f5c'); k.on('#f25f5c', q => { q.r(38, 57, 4, 28, '#d13f4a'); q.l(34, 66, 40, 63, '#ffb3a8'); q.l(33, 73, 41, 70, '#ffb3a8'); }); k.r(23, 66, 7, 8, '#dfe3ee'); k.r(23, 66, 7, 1, '#c3c8da'); k.r(25, 62, 1, 6, '#2ec4b6'); k.r(27, 63, 1, 5, '#ff8a3d'); }
    if (L.gaya === 'kupluk') { k.e(C, 50, 14, 6, bd, 2.4); k.e(C, 47, 9, 5, dk(s, .16)); k.p([[27, 50], [36, 58], [45, 50], [45, 54], [36, 62], [27, 54]], bl); for (const x of [31, 41]) { k.r(x, 58, 1, 11, '#f5f0e1'); k.r(x, 69, 1, 2, '#ffd166'); } k.r(28, 76, 17, 1, dk(b, .35)); k.l(28, 76, 25, 86, dk(b, .35)); k.l(44, 76, 47, 86, dk(b, .35)); k.e(23, 50, 3.5, 5, '#26304a'); k.e(49, 50, 3.5, 5, '#26304a'); k.r(22, 48, 2, 4, '#2ec4b6'); k.r(49, 48, 2, 4, '#2ec4b6'); }
    if (L.gaya === 'cepol') { k.p([[28, 46], [36, 52], [31, 57], [24, 50]], '#ffffff'); k.p([[45, 46], [37, 52], [42, 57], [49, 50]], '#ffffff'); k.r(35, 53, 3, 3, '#ffd166'); k.r(36, 57, 1, 30, bd); [62, 70, 78].forEach(y => k.r(36, y, 2, 2, '#fff3d8')); k.on(b, q => { for (let i = 0; i < 14; i++) q.s(20 + (i * 11) % 32, 60 + (i * 7) % 26, bl); }); }
    if (L.gaya === 'hijab') { k.r(33, 50, 8, 38, '#fff3e6'); k.r(32, 50, 1, 38, bd); k.r(41, 50, 1, 38, bd); }
    // kepala
    if (L.gaya === 'hijab') {
      k.e(C, 27, 16.5, 17, h, 2.4); k.p([[21, 34], [52, 34], [57, 55], [48, 64], [36, 70], [25, 64], [16, 55]], h);
      k.on(h, q => { q.p([[49, 20], [54, 34], [58, 56], [48, 66], [42, 60], [50, 44]], hd); q.l(22, 40, 34, 60, hd); q.l(20, 48, 31, 65, hd); q.l(48, 42, 38, 58, hd); q.e(27, 15, 5, 3, hl); q.l(20, 30, 21, 40, hl); });
      k.e(C + (st === 'working' ? 1 : 0), 31, 11.8, 11.5, hd, 2.3); k.e(C + (st === 'working' ? 1 : 0), 31.5, 11, 10.8, s, 2.3); k.on(s, q => q.r(24, 20, 26, 3, '#1f8f86')); k.r(36, 60, 3, 3, '#ffd166'); k.s(36, 60, '#fff6d8');
    } else {
      k.e(C, 26, 16, 16, h, 2.4); k.r(20, 30, 3, 5, s); k.r(50, 30, 3, 5, s); k.r(21, 32, 1, 2, dk(s, .2)); k.r(51, 32, 1, 2, dk(s, .2));
      k.e(C, 30, 14, 13, s, 2.6);
      if (L.gaya === 'rapi') { k.p([[21, 28], [20, 16], [28, 9], [42, 8], [51, 14], [53, 28], [49, 27], [48, 21], [40, 22], [32, 19], [26, 22], [24, 28]], h); k.on(h, q => { q.l(27, 13, 36, 10, '#55557a', 2); q.l(38, 12, 46, 14, '#3d3c5c', 1); q.l(31, 12, 28, 20, '#14121f'); }); k.p([[28, 9], [34, 5], [38, 9]], h); }
      if (L.gaya === 'kupluk') { const o = '#ff8a3d'; k.p([[22, 24], [27, 24], [25, 31], [22, 32]], h); k.p([[46, 24], [51, 24], [51, 32], [48, 31]], h); k.p([[29, 24], [36, 24], [31, 28]], h); k.p([[37, 24], [44, 24], [42, 28]], h); k.e(C, 20, 17, 13.5, o, 2.3, 0, 20); k.on(o, q => { q.e(50, 16, 6, 14, '#d9651f'); q.e(28, 12, 4, 3, '#ffb36b'); for (const x of [27, 33, 39, 45]) q.l(C + (x - C) * .5, 7, x, 20, '#e8762a'); }); k.e(C, 21.5, 18, 3.6, '#d9651f', 4); for (let x = 20; x < 54; x += 4) k.r(x, 19, 2, 5, '#f58233'); k.e(C, 6, 4.6, 4.4, '#ffe2a3'); k.r(34, 3, 2, 2, '#fff6e0'); k.s(39, 8, '#e8b95f'); k.s(35, 9, '#e8b95f'); }
      if (L.gaya === 'cepol') { k.r(19, 26, 4, 18, h); k.r(50, 26, 4, 18, h); k.r(20, 44, 2, 3, h); k.r(51, 44, 2, 3, h); k.p([[21, 28], [20, 17], [28, 11], [37, 10], [34, 18], [27, 23], [23, 29]], h); k.p([[52, 28], [53, 17], [46, 11], [37, 10], [40, 18], [46, 23], [50, 29]], h); k.on(h, q => { q.l(24, 19, 32, 13, hl, 1); q.l(25, 21, 33, 15, hl, 1); q.r(52, 26, 2, 18, hd); q.r(21, 30, 1, 12, hl); }); k.l(26, 13, 46, 3, '#ffd166', 3); k.r(25, 12, 3, 3, '#ef6f9c'); k.r(46, 1, 2, 2, '#fff3d8'); k.s(48, 1, INK); k.e(C + .5, 7, 7, 6.6, h); k.on(h, q => { q.e(34, 4, 3, 1.6, hl); q.l(31, 9, 41, 8, hd); q.l(33, 11, 41, 11, hd); q.l(40, 4, 42, 8, hd); }); k.r(30, 12, 13, 2, '#ef6f9c'); k.r(30, 12, 13, 1, '#ff9fbf'); k.r(20, 37, 2, 3, '#ffd166'); k.r(51, 37, 2, 3, '#ffd166'); }
    }
    wajah(k, L, st, f);
    const tepi = []; for (let y = 0; y < 100; y++) for (let x = 0; x < 72; x++) { const c = k.at(x, y); if (!c) continue; if (!k.at(x + 1, y) || !k.at(x + 2, y)) tepi.push([x, y, mix(c, '#bfe3ff', y < 48 ? .30 : .22)]); else if (!k.at(x - 1, y)) tepi.push([x, y, dk(c, .12)]); } tepi.forEach(([x, y, c]) => k.s(x, y, c));   // cahaya tepi dari monitor
    return k.o();
  }
  function lengan(id, st, f) {                                      // lapisan depan: lengan utuh dari bahu sampai tangan
    const L = AG[id], k = new K(72, 100), b = L.baju, bd = dk(b, .22), s = L.skin, a = f % 4 < 2 ? 0 : 1;
    const jalur = (pts, r, c, lewati) => { let d = 0; for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2); for (let j = 0; j <= n; j++) { const x = x0 + (x1 - x0) * j / n, y = y0 + (y1 - y0) * j / n; if (d + Math.hypot(x - x0, y - y0) >= lewati) k.e(x, y, r, r, c); } d += Math.hypot(x1 - x0, y1 - y0); } };
    const tangan = (pts, sisi) => { const [hx, hy] = pts[pts.length - 1]; k.e(hx, hy, 4.7, 4.7, INK); jalur(pts, 4.9, INK, 7); jalur(pts, 3.9, b, 0); k.on(b, q => { for (let i = 0; i + 1 < pts.length; i++) q.l(pts[i][0] + sisi * 3, pts[i][1] + 1, pts[i + 1][0] + sisi * 3, pts[i + 1][1] + 1, bd, 2); }); const [ax, ay] = pts[pts.length - 2], dd = Math.hypot(hx - ax, hy - ay), ux = (hx - ax) / dd, uy = (hy - ay) / dd; k.e(hx - ux * 3.6, hy - uy * 3.6, 3.7, 3.7, L.gaya === 'rapi' ? '#ffffff' : lt(b, .3)); k.e(hx, hy, 3.6, 3.6, s); k.on(s, q => q.r(hx - 3, hy + 2, 7, 2, dk(s, .16))); };
    const kiri = p => tangan([[21, 56], ...p], 1), kanan = p => tangan([[51, 56], ...p], 1);
    if (st === 'working') { kiri([[14, 74], [28, 90 - a * 2]]); kanan([[58, 74], [45, 88 + a * 2]]); }
    else if (st === 'waiting') { kiri([[14, 75], [29, 90]]); kanan([[59, 73], [47, 46 + (f % 16 < 8 ? 0 : 1)]]); }
    else if (st === 'done' || st === 'sapa') { kiri([[14, 75], [28, 90]]); const g = [0, 1, 2, 1][f % 4]; kanan([[62, 48], [59 + g, 27]]); const hx = 59 + g; k.r(hx - 3, 21, 2, 4, s); k.r(hx, 20, 2, 5, s); k.r(hx + 3, 21, 2, 4, s); k.on(null, q => { [[hx - 4, 21], [hx - 1, 20], [hx + 2, 20], [hx + 5, 21]].forEach(([x, y]) => q.r(x, y, 1, 4, INK)); q.r(hx - 3, 20, 2, 1, INK); q.r(hx, 19, 2, 1, INK); q.r(hx + 3, 20, 2, 1, INK); }); }
    else if (st === 'blocked') { const g = a; kiri([[9, 44], [20 + g, 20]]); kanan([[63, 44], [52 - g, 20]]); }
    else { kiri([[14, 75], [29, 88]]); kanan([[58, 75], [43, 88]]); k.r(31, 79, 11, 13, INK); k.r(32, 80, 9, 11, L.acc); k.r(32, 80, 9, 2, '#5a3524'); k.r(38, 82, 3, 9, dk(L.acc, .22)); k.r(33, 84, 1, 5, lt(L.acc, .5)); k.e(29.5, 87, 3, 3.4, s); k.e(43, 87, 3, 3.4, s); }
    return k;
  }

  // ---------- perabot modern ----------
  const IK = {
    ok: ['000000011', '000000111', '110001110', '111011100', '011111000', '001110000', '000100000'], tanya: ['0111100', '1100110', '0000110', '0001100', '0011000', '0000000', '0011000'],
    seru: ['11', '11', '11', '11', '11', '00', '11'], jam: ['111111111', '010000010', '001111100', '000111000', '000010000', '000101000', '001010100', '010111010', '111111111'], z: ['11111', '00010', '00100', '01000', '11111'],
    berlian: ['000010000', '000111000', '001111100', '011111110', '111111111', '011111110', '001111100', '000111000', '000010000'], kursor: ['1000000', '1100000', '1110000', '1111000', '1111100', '1111110', '1111000', '1001100', '0001100'],
    hati: ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'], main: ['1000', '1100', '1110', '1100', '1000'], kunci: ['01110', '10001', '10001', '11111', '11011', '11111'],
  };
  const ik = (k, n, x, y, c, s = 1) => IK[n].forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '1') k.r(x + i * s, y + j * s, s, s, c); });
  const ELOK = '#34304f', LOG = '#8c88a8', LOGL = '#c9c6dc', LOGD = '#55517a';
  function kursi(acc) {                                              // kursi kerja jala dengan sandaran kepala
    const k = new K(64, 66), a = '#3a3658', b = '#4d4874';
    k.r(20, 1, 24, 9, a); k.r(21, 2, 22, 2, b); k.r(27, 10, 3, 6, LOGD); k.r(35, 10, 3, 6, LOGD);
    k.p([[12, 15], [52, 15], [57, 24], [54, 56], [10, 56], [7, 24]], a);
    k.on(a, q => { q.p([[15, 19], [49, 19], [53, 26], [50, 52], [14, 52], [11, 26]], '#2a2744'); }); k.on('#2a2744', q => { for (let y = 20; y < 52; y += 2) for (let x = 10 + y % 4 / 2; x < 54; x += 2) q.s(x, y, b); });
    k.r(10, 42, 44, 5, a); k.r(10, 42, 44, 1, b); k.p([[12, 15], [52, 15], [53, 17], [11, 17]], acc); k.l(8, 24, 11, 54, b); return k.o();
  }
  function kakiKursi(f) { const k = new K(52, 40), n = f % 2; k.r(24, 0, 4, 22, LOG); k.r(24, 0, 1, 22, LOGL); k.r(22, 12, 8, 8, ELOK); [[4, 33], [15, 36], [37, 36], [48, 33]].forEach(([x, y]) => { k.l(26, 23, x, y - 4, LOGD, 3); k.l(26, 22, x, y - 5, LOG); k.e(x, y, 2.6, 2.6, '#1c1a30'); k.s(x - 1, y - 1, '#6a6690'); }); return k.o(); }
  const CELANA = { 'riset-naskah': ['#5b3f8f', '#fff3e6', 'rok'], 'checker-reviewer': ['#2f3a66', '#7a4b2f', 'celana'], 'visual-animasi': ['#3f6fb0', '#ffffff', 'celana'], 'cover-copywriting': ['#e0a52e', '#8a3b4a', 'celana'] };
  function tungkai(id, st, f) {                                      // betis + sepatu di kolong meja
    const k = new K(40, 38), [c, s, m] = CELANA[id], d = dk(c, .3), n = st === 'working' && f % 4 < 2 ? 2 : 0, u = st === 'blocked' && f % 2 ? 1 : 0;
    if (m === 'rok') { k.p([[7, 0], [33, 0], [35, 25], [5, 25]], c); k.on(c, q => { q.l(14, 0, 12, 25, d); q.l(21, 0, 21, 25, d); q.l(28, 0, 30, 25, d); q.r(28, 0, 10, 25, d); q.r(4, 23, 34, 2, lt(c, .2)); }); }
    else for (const [x, z] of [[8, 0], [23, 1]]) { k.r(x, 0, 9, 26 - (z ? n : 0) - u, z ? d : c); k.r(x, 0, 2, 26 - (z ? n : 0) - u, lt(c, z ? 0 : .18)); k.r(x, 23 - (z ? n : 0) - u, 9, 2, lt(c, .35)); }
    for (const [x, z] of [[7, 0], [22, 1]]) { const y = 26 - (z ? n : 0) - u; k.p([[x + 1, y], [x + 10, y], [x + 12, y + 7], [x - 1, y + 7]], s); k.r(x - 1, y + 6, 13, 2, s === '#ffffff' ? '#ff8a3d' : '#2a1a24'); k.r(x + 2, y + 2, 5, 1, s === '#ffffff' ? '#7b5cd6' : lt(s, .4)); }
    return k.o();
  }
  function meja(acc) {                                               // meja berdiri putih, tepi LED, panel hitam dengan batang progres
    const k = new K(158, 74), a = '#f1edfa', b = '#dcd5ee', c = '#b9aed6';
    for (const x of [15, 136]) { k.r(x, 38, 8, 30, LOG); k.r(x, 38, 2, 30, LOGL); k.r(x + 5, 38, 3, 30, LOGD); k.r(x + 1, 47, 6, 1, LOGD); k.r(x - 8, 67, 24, 4, LOG); k.r(x - 8, 67, 24, 1, LOGL); k.r(x - 7, 71, 4, 1, '#1c1a30'); k.r(x + 11, 71, 4, 1, '#1c1a30'); }
    k.r(11, 20, 136, 20, '#262140'); k.r(11, 20, 136, 3, '#191530'); k.r(12, 38, 134, 1, '#3c3566'); for (let y = 24; y < 38; y += 2) for (let x = 102 + (y % 4) / 2; x < 143; x += 2) k.s(x, y, '#3a3360');
    k.r(18, 25, 78, 9, '#120e24'); k.r(18, 25, 78, 1, '#0b0818');
    k.p([[9, 1], [149, 1], [156, 15], [2, 15]], a); k.on(a, q => { q.r(9, 1, 142, 1, '#ffffff'); q.p([[30, 1], [54, 1], [44, 15], [18, 15]], '#fbf9ff'); q.p([[62, 1], [68, 1], [59, 15], [52, 15]], '#fbf9ff'); q.r(0, 12, 158, 3, b); });
    k.r(2, 15, 154, 4, c); k.r(2, 15, 154, 1, '#ffffff'); k.r(2, 18, 154, 2, acc); for (let x = 3; x < 155; x += 6) k.r(x, 18, 3, 1, lt(acc, .5));
    return k.o();
  }
  function cpu(acc, f) { const k = new K(30, 32); k.r(1, 1, 27, 28, '#211d38'); k.r(1, 1, 27, 1, '#5b5488'); k.r(20, 1, 8, 28, '#2f2a4e'); k.r(3, 3, 16, 24, '#0f0c20'); const p = [acc, lt(acc, .4), '#ff6fae', '#7ec8f0']; for (const [cy, z] of [[9, 0], [21, 2]]) { k.e(11, cy, 5.6, 5.6, p[(Math.floor(f / 3) + z) % 4]); k.e(11, cy, 4.3, 4.3, '#19152e'); const a = f % 4 / 4 * Math.PI / 2; for (let i = 0; i < 4; i++) { const t = a + i * Math.PI / 2; k.l(11, cy, 11 + 3.6 * Math.cos(t), cy + 3.6 * Math.sin(t), '#8c88a8'); } k.s(11, cy, '#ffffff'); } k.r(23, 4, 2, 2, f % 6 < 3 ? '#7bd389' : '#3c7a55'); for (let y = 9; y < 25; y += 2) k.r(22, y, 4, 1, '#19152e'); k.r(3, 29, 4, 2, '#0f0c20'); k.r(22, 29, 4, 2, '#0f0c20'); return k.o(); }
  function laci(acc) { const k = new K(28, 32), d = dk(acc, .25); k.r(1, 1, 24, 26, acc); k.r(20, 1, 5, 26, d); k.r(1, 1, 24, 2, lt(acc, .4)); for (const y of [9, 18]) { k.r(2, y, 22, 1, d); k.r(9, y - 4, 7, 2, '#ffffff'); } k.r(9, 22, 7, 2, '#ffffff'); k.e(5, 28, 2, 2, '#1c1a30'); k.e(21, 28, 2, 2, '#1c1a30'); return k.o(); }
  function monitor() {                                               // layar tipis, lampu batang di atas, penyangga logam
    const k = new K(74, 64), a = '#24203e'; k.r(16, 1, 40, 3, '#4d4874'); k.r(18, 4, 36, 1, '#fff3c4'); k.r(34, 0, 5, 3, '#2f2a4e');
    k.r(3, 5, 68, 46, a); k.r(3, 5, 68, 1, '#6f69a0'); k.r(3, 5, 1, 46, '#5b5488'); k.r(3, 50, 68, 1, '#15122a'); k.r(6, 8, 62, 40, '#0b0f1c'); k.r(36, 6, 2, 1, '#7bd389');
    k.r(33, 51, 8, 6, LOG); k.r(33, 51, 2, 6, LOGL); k.r(38, 51, 3, 6, LOGD); k.p([[24, 57], [50, 57], [53, 61], [21, 61]], LOG); k.r(24, 57, 27, 1, LOGL); k.r(21, 60, 32, 1, LOGD); return k.o();
  }
  function muka(k, x, y, kulit, rambut, baju, senang) { k.r(x, y, 13, 14, rambut); k.r(x + 1, y + 4, 11, 9, kulit); k.r(x + 1, y + 3, 5, 2, rambut); k.r(x + 3, y + 7, 2, 2, INK); k.r(x + 8, y + 7, 2, 2, INK); if (senang) { k.r(x + 4, y + 10, 5, 2, '#8a3b4a'); k.r(x + 4, y + 10, 5, 1, '#ffffff'); } else { k.r(x + 5, y + 10, 3, 2, '#5a1f33'); k.r(x + 11, y + 2, 2, 3, '#7ec8f0'); } k.r(x - 2, y + 14, 17, 9, baju); k.r(x - 2, y + 14, 17, 1, lt(baju)); }
  function layar(id, st, f) {                                        // isi layar 62x40
    const k = new K(62, 40), L = AG[id]; if (st === 'sapa') st = 'working';
    if (st === 'working') {
      if (id === 'riset-naskah') { const g = Math.floor(f / 2) % 36, kaca = f % 12 < 6 ? 0 : 1; k.r(0, 0, 62, 40, '#fbfcff'); for (let i = 0; i < 14; i++) { const y = 8 + i * 4 - g % 4, n = i + Math.floor(g / 4), p = 14 + (n * 13) % 19; if (n % 5 === 2) k.r(10, y - 1, p + 2, 3, '#ffe9a8'); k.r(11, y, p, 1, n % 6 === 0 ? '#ef6f9c' : '#7b8bb0'); } k.r(0, 6, 7, 34, '#e6ecfb'); for (let i = 0; i < 5; i++) k.r(2, 9 + i * 6, 3, 3, i === 1 ? '#2ec4b6' : '#b6c3e6'); k.r(0, 0, 62, 6, '#c5d1ee'); k.r(2, 2, 2, 2, '#f25f5c'); k.r(5, 2, 2, 2, '#ffd166'); k.r(8, 2, 2, 2, '#7bd389'); k.r(14, 1, 34, 4, '#ffffff'); k.r(16, 2, 14, 1, '#8f9cc4'); k.r(42, 9, 18, 13, '#8fd3ff'); k.p([[42, 22], [49, 13], [56, 22]], '#6fae86'); k.r(42, 19, 18, 3, '#3fae6a'); k.r(55, 11, 3, 3, '#fff4a3'); k.e(48, 29 + kaca, 5, 5, '#1f8f86'); k.e(48, 29 + kaca, 3.4, 3.4, '#d8f6f2'); k.r(46, 27 + kaca, 2, 1, '#ffffff'); k.l(52, 33 + kaca, 56, 37, '#1f8f86', 2); }
      else if (id === 'checker-reviewer') { k.r(0, 0, 62, 40, '#1f1a38'); k.r(0, 0, 62, 7, '#f25f5c'); k.tx('GERBANG B', 3, 1, '#ffffff'); const n = Math.floor(f / 6) % 6; for (let i = 0; i < 4; i++) { const y = 10 + i * 7; k.r(3, y, 34, 6, '#2d264f'); k.r(4, y + 1, 4, 4, i < n ? '#2e9e5b' : '#4d4874'); if (i < n) { k.l(5, y + 2, 6, y + 4, '#ffffff'); k.l(6, y + 4, 8, y, '#ffffff'); } k.r(11, y + 1, 14 + (i * 7) % 10, 1, '#b8b0d6'); k.r(11, y + 3, 9 + (i * 5) % 9, 1, '#6f69a0'); } k.e(50, 22, 9, 9, '#3a3360'); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283 - 1.57; if (i / 24 < Math.min(1, n / 4)) k.r(Math.round(50 + 8 * Math.cos(a)), Math.round(22 + 8 * Math.sin(a)), 2, 2, '#7bd389'); } k.e(50, 22, 6, 6, '#1f1a38'); if (n >= 4) k.tx('9', 48, 18, '#7bd389', 2); else k.tx('' + (n * 2 + 1), 48, 18, '#ffffff', 2); k.tx('CEK', 45, 34, '#b8b0d6'); }
      else if (id === 'visual-animasi') { const w = Math.floor(f / 4) % 80, x = f % 44 + 4, s = f % 4 < 2; k.r(0, 0, 62, 27, '#8fd3ff'); k.r(0, 0, 62, 5, '#b8e6ff'); k.e(50, 6, 4, 4, '#fff4a3'); k.r(70 - w, 6, 12, 3, '#ffffff'); k.r(73 - w, 4, 6, 2, '#ffffff'); k.e(14, 27, 18, 9, '#5cc47f'); k.e(48, 28, 22, 8, '#4bb270'); k.r(0, 22, 62, 5, '#3fae6a'); for (let i = 0; i < 16; i++) k.s((i * 11) % 62, 23 + i % 4, '#2e8f57'); k.r(34, 12, 14, 11, '#fff3d8'); k.p([[31, 12], [41, 5], [51, 12]], '#f25f5c'); k.r(39, 16, 4, 7, '#8a5a3b'); k.r(35, 15, 3, 3, '#5cb8f0'); k.r(x, 13, 5, 5, '#e0a878'); k.r(x, 11, 5, 3, '#26243a'); k.r(x, 18, 5, 4, '#7b5cd6'); k.r(x + (s ? 0 : 1), 22, 1, 2, INK); k.r(x + (s ? 4 : 3), 22, 1, 2, INK); k.s(x + 3, 15, INK); k.r(0, 0, 5, 27, '#241c44'); [2, 7, 12, 17].forEach((y, i) => k.r(1, y, 3, 3, ['#ff8a3d', '#7ec8f0', '#ef6f9c', '#8c88a8'][i])); k.r(0, 27, 62, 13, '#1a1532'); [['#ff8a3d', 6, 18], ['#2ec4b6', 25, 14], ['#ef6f9c', 40, 17]].forEach(([c, a, b]) => { k.r(a, 29, b, 3, c); k.r(a, 29, b, 1, lt(c)); }); [['#ffd166', 6, 26], ['#7ec8f0', 33, 20]].forEach(([c, a, b]) => k.r(a, 33, b, 2, c)); for (let i = 6; i < 58; i += 2) k.r(i, 37 - (i * 7) % 3, 1, 1 + (i * 7) % 3, '#7b5cd6'); k.r(1, 29, 3, 2, '#6f69a0'); k.r(1, 33, 3, 2, '#6f69a0'); k.r(6 + f % 53, 27, 1, 12, '#ffffff'); k.r(5 + f % 53, 27, 3, 1, '#ffffff'); }
      else { k.r(0, 0, 31, 40, '#2ec4b6'); k.r(31, 0, 31, 40, '#7b5cd6'); k.on('#2ec4b6', q => { for (let i = -40; i < 40; i += 8) q.l(i, 40, i + 40, 0, '#45d8ca', 2); }); k.on('#7b5cd6', q => { for (let i = 20; i < 100; i += 8) q.l(i, 40, i - 40, 0, '#8f72e4', 2); }); k.r(4, 3, 22, 7, '#ffffff'); k.r(36, 3, 22, 7, '#ffd166'); k.tx('TIM X', 6, 4, INK); k.tx('TIM Y', 38, 4, INK); muka(k, 9, 17, '#e0a878', '#26243a', '#ffd166', true); muka(k, 41, 17, '#f0c09a', '#6b3f2a', '#ef6f9c', false); ik(k, 'berlian', 26, 18, '#ffffff'); k.e(30, 22, 5, 5, '#ff8a3d', 1.2); k.tx('VS', 28, 20, '#ffffff'); const t = f % 24, u = t < 12 ? t : 24 - t; for (const [i, j] of [[0, 0], [1, 0], [0, 1]]) { k.s(6 + i, 14 + j, '#ffffff'); k.s(24 - i, 14 + j, '#ffffff'); k.s(6 + i, 38 - j, '#ffffff'); k.s(24 - i, 38 - j, '#ffffff'); } ik(k, 'kursor', 18 + u, 29 - Math.round(u / 2), INK); ik(k, 'kursor', 17 + u, 28 - Math.round(u / 2), '#ffffff'); }
    } else if (st === 'waiting') { k.r(0, 0, 62, 40, '#2d2058'); for (let i = 0; i < 12; i++) k.s((i * 17) % 62, (i * 11) % 40, '#4a3a86'); ik(k, 'jam', 22, 7, f % 16 < 8 ? '#ff8a3d' : '#ffc28f', 2); const n = f % 16; if (n < 8) k.r(30, 17 + n, 2, 2, '#fff3d8'); k.r(16, 32, 30, 3, '#1c1438'); k.r(16 + (f % 24), 32, 7, 3, '#ff8a3d'); }
    else if (st === 'done') { k.r(0, 0, 62, 40, '#14402c'); k.e(31, 19, 14 + (f % 16 < 8 ? 0 : 1), 14 + (f % 16 < 8 ? 0 : 1), '#2e9e5b'); k.e(31, 19, 12, 12, '#3fc27a'); ik(k, 'ok', 22, 13, '#ffffff', 2); for (let i = 0; i < 14; i++) k.r((i * 23) % 60, (i * 9 + f * 2) % 40, 2, 2, ['#ffd166', '#ef6f9c', '#7ec8f0', '#ff8a3d'][i % 4]); }
    else if (st === 'blocked') { k.r(0, 0, 62, 40, '#4a1420'); for (let i = -4; i < 62; i += 8) k.p([[i + f % 8, 36], [i + 4 + f % 8, 36], [i + f % 8, 40], [i - 4 + f % 8, 40]], '#ffd166'); k.p([[31, 2], [49, 31], [13, 31]], f % 10 < 5 ? '#ff6b6b' : '#d13f4a'); k.p([[31, 7], [44, 29], [18, 29]], '#2a0c16'); ik(k, 'seru', 29, 12, '#ffd166', 2); }
    else { k.r(0, 0, 62, 40, '#0e1226'); for (let i = 0; i < 9; i++) k.s((i * 19) % 62, (i * 13) % 40, '#2e3a68'); ik(k, 'berlian', Math.abs((f * 2) % 106 - 53), Math.abs(f % 62 - 31), L.acc); }
    return k;
  }
  const benda = {
    'riset-naskah': () => { const k = new K(34, 58); k.l(4, 52, 9, 16, LOGD, 2); k.l(9, 16, 25, 9, LOG, 2); k.e(9, 16, 2, 2, LOGL); k.r(22, 5, 9, 13, '#34304f'); k.r(22, 5, 9, 7, '#8c88a8'); for (let y = 6; y < 11; y += 2) for (let x = 23; x < 30; x += 2) k.s(x, y, '#4d4874'); k.r(22, 12, 9, 1, '#2ec4b6'); k.r(23, 5, 2, 6, '#c9c6dc'); [['#f25f5c', 47], ['#ffd166', 42], ['#7b5cd6', 37]].forEach(([c, y], i) => { k.r(10 + i, y, 20 - i * 2, 5, c); k.r(10 + i, y, 20 - i * 2, 1, lt(c, .4)); k.r(27 - i, y + 1, 3, 3, '#fff3d8'); k.r(13 + i, y + 2, 6, 1, dk(c)); }); return k.o(); },
    'checker-reviewer': () => { const k = new K(34, 58); k.r(4, 46, 26, 6, '#3b3560'); k.r(4, 46, 26, 1, '#6f69a0'); k.r(9, 39, 15, 7, '#d13f4a'); k.r(9, 39, 15, 1, '#ff8f86'); k.r(21, 39, 3, 7, '#a82c3a'); k.r(13, 30, 7, 9, '#a86b41'); k.r(13, 30, 2, 9, '#d09a68'); k.e(16.5, 26, 6, 5.5, '#c98a55'); k.r(13, 23, 4, 2, '#f0c896'); k.r(25, 49, 3, 1, '#7bd389'); return k.o(); },
    'visual-animasi': () => { const k = new K(34, 58); k.p([[3, 44], [28, 44], [32, 53], [1, 53]], '#24203e'); k.p([[6, 45], [27, 45], [30, 51], [4, 51]], '#8fd3ff'); k.p([[6, 48], [28, 48], [30, 51], [4, 51]], '#3fae6a'); k.e(16, 47, 2, 2, '#ffd166'); k.r(15, 48, 3, 3, '#7b5cd6'); k.r(5, 28, 11, 16, '#ff8a3d'); k.r(5, 28, 2, 16, '#ffb36b'); k.r(13, 28, 3, 16, '#d9651f'); k.l(7, 16, 8, 28, '#7b5cd6', 2); k.l(12, 18, 11, 28, '#ffd166', 2); k.r(6, 14, 3, 2, '#ef6f9c'); k.l(4, 20, 6, 28, '#2ec4b6'); k.l(27, 32, 22, 46, '#f5f0e1', 2); k.r(26, 30, 3, 3, '#ff8a3d'); return k.o(); },
    'cover-copywriting': () => { const k = new K(34, 58); const W = ['#f25f5c', '#ff8a3d', '#ffd166', '#7bd389', '#2ec4b6', '#7b5cd6']; W.forEach((c, i) => { const a = -2.35 + i * .3; k.p([[16, 52], [16 + 26 * Math.cos(a - .15), 52 + 26 * Math.sin(a - .15)], [16 + 26 * Math.cos(a + .17), 52 + 26 * Math.sin(a + .17)], [18, 52]], c); }); k.e(16, 50, 4, 3, '#34304f'); k.s(16, 49, '#ffffff'); k.r(19, 42, 14, 10, '#2a2744'); k.r(22, 40, 6, 2, '#2a2744'); k.e(26, 47, 4, 4, '#8c88a8'); k.e(26, 47, 2.6, 2.6, '#1f3a5c'); k.s(25, 46, '#ffffff'); k.r(30, 43, 2, 1, '#ff6b6b'); return k.o(); },
  };
  function cangkir(c) { const k = new K(16, 16); k.r(2, 4, 9, 10, '#fff6e8'); k.r(8, 4, 3, 10, '#ddd2c4'); k.r(2, 4, 9, 2, '#6b4430'); k.r(2, 9, 9, 2, c); k.r(11, 6, 3, 1, '#fff6e8'); k.r(13, 7, 1, 3, '#ddd2c4'); k.r(11, 10, 3, 1, '#ddd2c4'); return k.o(); }
  function papanKetik(f) { const k = new K(38, 10), P = ['#ff6fae', '#ff8a3d', '#ffd166', '#7bd389', '#2ec4b6', '#7ec8f0', '#a58bff']; k.p([[3, 1], [35, 1], [37, 8], [1, 8]], '#2a2548'); k.r(1, 8, 36, 1, '#15122a'); for (let y = 2; y < 8; y += 2) for (let x = 4; x < 34; x += 3) k.r(x, y, 2, 1, P[(Math.floor(x / 5) + Math.floor(y / 2) + f) % 7]); return k.o(); }

  // ---------- gelembung ----------
  function gelembung(st, f) {
    const k = new K(34, 30); if (st === 'idle') return k;
    const w = { waiting: '#ff8a3d', done: '#2e9e5b', blocked: '#f25f5c', working: '#4a3f7a', sapa: '#ef6f9c' }[st];
    k.e(17, 12, 14, 10, '#ffffff', 3.4); k.p([[9, 20], [16, 20], [8, 27]], '#ffffff'); k.on('#ffffff', q => q.r(4, 19, 26, 3, '#e2dcf2'));
    if (st === 'working') { const n = Math.floor(f / 3) % 4; for (let i = 0; i < 3; i++) k.r(8 + i * 7, i === n ? 9 : 11, 4, 4, i <= n ? w : '#c9c1e2'); }
    if (st === 'waiting') ik(k, 'tanya', 13, 8, w); if (st === 'done') ik(k, 'ok', 13, 8, w); if (st === 'blocked') ik(k, 'seru', 16, 8, w); if (st === 'sapa') k.tx('HAI!', 10, 9, w);
    return k.o();
  }

  // ---------- ruangan ----------
  const LANGIT = { siang: ['#4fb0ee', '#7fccfb', '#b5e6ff', '#e4f7ff'], senja: ['#4a3a8c', '#a4528f', '#f0806f', '#ffc070'], malam: ['#0d1233', '#18204f', '#2a326e', '#4a3f86'] };
  const JW = 192, JH = 184;                                          // jendela kota setinggi dinding
  function kota(w) {
    const k = new K(JW, JH), T = LANGIT[w], B = [[0, 2], [3, 1]];
    for (let y = 0; y < JH; y++) { const t = Math.min(2.999, y / 112 * 3), i = Math.floor(t), a = t - i; for (let x = 0; x < JW; x++) k.s(x, y, a > (B[y % 2][x % 2] + .5) / 4 ? T[i + 1] : T[i]); }
    if (w === 'malam') { for (let i = 0; i < 46; i++) k.s((i * 67) % JW, (i * 29) % 78, i % 4 ? '#aab6f0' : '#ffffff'); k.e(150, 26, 11, 11, '#fff3c4'); k.e(144, 23, 9.5, 9.5, T[0]); }
    else { const y = w === 'senja' ? 92 : 26; k.e(150, y, 15, 15, w === 'senja' ? '#ffd98a' : '#d8f2ff'); k.e(150, y, 11, 11, w === 'senja' ? '#fff0b8' : '#fff4a3'); }
    const G = { siang: ['#8fc3dc', '#7fb0d0', '#5f93bd', '#43729f', '#3fae6a', '#2e8f57'], senja: ['#c06a86', '#a35680', '#7d4377', '#54326a', '#4a3a66', '#38295a'], malam: ['#262f66', '#212a5c', '#1a2150', '#121840', '#15304a', '#0f2238'] }[w], nyala = w === 'siang' ? ['#c4e8fa', '#e4f7ff'] : ['#ffd98a', '#ffb870'];
    k.p([[0, 118], [34, 78], [42, 78], [70, 104], [96, 90], [130, 118]], G[0]); if (w !== 'malam') k.p([[31, 82], [34, 78], [42, 78], [46, 82], [40, 85], [36, 83]], '#ffffff');
    const gd = (x, y, b, c, s, at) => { k.r(x, y, b, JH - y, c); k.r(x, y, 1, JH - y, lt(c, .22)); k.r(x + b - 3, y, 3, JH - y, dk(c, .16)); if (at === 1) { k.r(x + b / 2 - 1, y - 12, 2, 12, c); k.r(x + 4, y - 4, b - 8, 4, c); } if (at === 2) k.p([[x, y], [x + b, y - 10], [x + b, y]], c); if (at === 3) { k.r(x + 3, y - 3, 6, 3, c); k.r(x + b - 8, y - 5, 4, 5, c); } for (let j = 0; j < 40; j++) { const r = Math.floor(j / 4), a = x + 3 + (j % 4) * Math.floor((b - 6) / 4), d = y + 5 + r * 7; if (d < 150 && a < x + b - 4 && (s * 7 + j * 5) % 7 > (w === 'malam' ? 2 : 1)) k.r(a, d, 2, 3, nyala[(s + j) % 3 ? 0 : 1]); } };
    [[2, 74, 20, 1, 0], [28, 88, 16, 2, 3], [48, 66, 18, 3, 1], [92, 82, 20, 4, 2], [116, 60, 17, 5, 1], [136, 84, 22, 6, 0], [168, 70, 20, 7, 3]].forEach(([x, y, b, s, a]) => gd(x, y, b, G[1 + s % 2], s, a));
    const tg = { siang: '#ffffff', senja: '#ffd9c0', malam: '#a9b0ee' }[w]; k.r(76, 74, 4, 60, tg); k.r(79, 74, 1, 60, dk(tg, .15)); k.p([[74, 134], [82, 134], [80, 100], [76, 100]], dk(tg, .06)); k.p([[70, 120], [86, 120], [82, 126], [74, 126]], tg); k.e(78, 71, 3, 4, '#ffd166'); k.s(78, 66, '#fff3c4');   // tugu
    [[0, 108, 26, 1, 3], [30, 116, 22, 3, 0], [98, 106, 26, 5, 0], [128, 114, 20, 2, 3], [152, 102, 26, 4, 2], [180, 114, 12, 6, 0]].forEach(([x, y, b, s, a]) => gd(x, y, b, G[3], s, a));
    k.r(0, 146, JW, 7, w === 'siang' ? '#c9d2e2' : lt(G[3], .16)); k.r(0, 146, JW, 1, w === 'siang' ? '#ffffff' : lt(G[3], .35)); for (let x = 8; x < JW; x += 32) k.r(x, 153, 6, 31, w === 'siang' ? '#aab6cc' : lt(G[3], .08));   // rel layang
    for (let i = 0; i < 13; i++) { const x = i * 16 - 2, r = 8 + (i * 5) % 5; k.e(x, 182 - (i * 3) % 6, r, r + 3, G[4 + i % 2]); k.e(x - 3, 177 - (i * 3) % 6, 3, 3, lt(G[4 + i % 2], .18)); }
    return k;
  }
  function kereta(w) { const k = new K(74, 15), a = w === 'siang' ? '#f3f0fa' : '#a99ecb', c = w === 'siang' ? '#5cb8f0' : '#ffe2a0'; for (let g = 0; g < 3; g++) { const x = 1 + g * 24; k.r(x, 2, 23, 10, a); k.r(x, 9, 23, 2, '#f25f5c'); k.r(x, 2, 23, 1, '#ffffff'); for (let i = 0; i < 4; i++) k.r(x + 2 + i * 5, 4, 3, 4, c); k.r(x + 4, 12, 4, 2, '#2b2748'); k.r(x + 15, 12, 4, 2, '#2b2748'); } k.p([[70, 2], [73, 6], [73, 12], [70, 12]], a); return k; }
  function bingkai() { const k = new K(JW + 12, JH + 16), a = '#1d1836', b = '#4a4378'; const kos = (x, y, w, h) => { k.r(x, y, w, h, a); k.r(x, y, w > h ? w : 1, w > h ? 1 : h, b); }; kos(0, 0, JW + 12, 6); kos(0, JH + 6, JW + 12, 5); kos(0, 0, 6, JH + 11); kos(JW + 6, 0, 6, JH + 11); kos(68, 6, 4, JH); kos(134, 6, 4, JH); kos(6, 44, JW, 3); k.r(0, JH + 11, JW + 12, 5, '#f1edfa'); k.r(0, JH + 14, JW + 12, 2, '#b9aed6'); for (const x of [18, 84, 150]) k.on(null, q => { for (let i = 0; i < 34; i++) q.r(x + 26 - i, 52 + i * 2, 5, 2, 'rgba(255,255,255,.10)'); for (let i = 0; i < 26; i++) q.r(x + 34 - i, 56 + i * 2, 2, 2, 'rgba(255,255,255,.10)'); }); return k; }
  const PW = 76, PH = 172;
  function ruangKamu() { const k = new K(56, 146); k.r(0, 0, 56, 146, '#ffe2ae'); k.r(0, 0, 56, 60, '#ffedc9'); k.r(6, 14, 20, 26, '#ff8a3d'); k.r(8, 16, 16, 22, '#7b5cd6'); ik(k, 'berlian', 12, 22, '#ffd166'); k.r(40, 0, 1, 24, '#8a5a3b'); k.p([[34, 32], [48, 32], [44, 23], [38, 23]], '#f25f5c'); k.r(37, 32, 8, 2, '#ffffff'); k.r(0, 122, 56, 24, '#c98a55'); k.r(0, 122, 56, 1, '#8a5a3b'); k.r(8, 84, 40, 5, '#8a5a3b'); k.r(8, 84, 40, 1, '#c98a55'); k.r(11, 89, 4, 36, '#6b4430'); k.r(41, 89, 4, 36, '#6b4430'); k.r(22, 58, 20, 34, '#2ec4b6'); k.r(22, 58, 3, 34, '#5fdccf'); k.r(24, 72, 16, 12, '#dcd5ee'); ik(k, 'main', 30, 75, '#7b5cd6'); k.r(10, 77, 7, 7, '#ffffff'); k.r(17, 79, 2, 3, '#ffffff'); return k; }
  function kusen(nyala, ada) { const k = new K(PW, PH), a = '#1d1836'; k.r(0, 20, PW, 5, a); k.r(0, 20, PW, 1, '#4a4378'); for (const x of [0, PW - 7]) { k.r(x, 20, 7, PH - 20, a); k.r(x, 20, 1, PH - 20, '#4a4378'); } k.r(12, 2, 52, 16, '#120e24'); k.r(12, 2, 52, 1, '#4a4378'); k.r(14, 4, 48, 12, nyala ? '#ff8a3d' : ada ? '#8a4a2a' : '#1f3b36'); if (nyala) k.r(14, 4, 48, 2, '#ffc28f'); if (ada) { k.tx('PERLU', 18, 8, nyala ? '#ffffff' : '#ffc28f'); k.tx('CEK', 42, 8, nyala ? '#ffffff' : '#ffc28f'); } else { k.tx('AMAN', 24, 8, '#7bd389'); ik(k, 'ok', 44, 6, '#7bd389'); } return k; }
  function daunPintu() { const k = new K(62, 146), g = '#9fb9ea', B = [[0, 2], [3, 1]]; for (let y = 0; y < 146; y++) for (let x = 0; x < 62; x++) k.s(x, y, y / 146 * 4 > B[y % 2][x % 2] + 1 ? '#8ea6de' : g); for (let i = 0; i < 62; i++) for (let j = 0; j < 146; j++) { const d = (i + j * .55) % 62; if (d > 8 && d < 16 || d > 20 && d < 23) k.s(i, j, '#b7cdf5'); } k.r(0, 0, 62, 3, '#4a4378'); k.r(0, 143, 62, 3, '#4a4378'); k.r(0, 0, 3, 146, '#4a4378'); k.r(59, 0, 3, 146, '#4a4378'); k.r(8, 96, 46, 1, '#d6e2fb'); k.r(8, 99, 46, 1, '#d6e2fb'); k.r(52, 62, 3, 32, '#24203e'); k.r(52, 62, 1, 32, '#8c88a8'); k.r(12, 36, 36, 19, '#24183f'); k.r(13, 37, 34, 17, '#ffd166'); k.r(13, 37, 34, 1, '#fff0b8'); k.tx('RUANG', 20, 39, '#24183f'); k.tx('KAMU', 22, 47, '#24183f'); return k; }
  function neon(t, s, c, hidup) {                                    // huruf dari pipa neon
    const k = new K(t.length * 4 * s + 4, 5 * s + 4), P = (x, y) => [2 + x * s + s / 2, 2 + y * s + s / 2], isi = hidup ? c : '#5b5488'; const garis = [];
    [...t].forEach((ch, n) => { const b = F[ch], on = (x, y) => x >= 0 && y >= 0 && x < 3 && y < 5 && b[y * 3 + x] === '1'; for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) if (on(x, y)) { const a = P(n * 4 + x, y); if (on(x + 1, y)) garis.push([a, P(n * 4 + x + 1, y)]); if (on(x, y + 1)) garis.push([a, P(n * 4 + x, y + 1)]); if (on(x + 1, y + 1) && !on(x + 1, y) && !on(x, y + 1)) garis.push([a, P(n * 4 + x + 1, y + 1)]); if (on(x - 1, y + 1) && !on(x - 1, y) && !on(x, y + 1)) garis.push([a, P(n * 4 + x - 1, y + 1)]); } });
    garis.forEach(([a, b]) => k.l(a[0], a[1], b[0], b[1], isi, 3)); garis.forEach(([a, b]) => k.l(a[0], a[1], b[0], b[1], hidup ? lt(c, .75) : '#7a74a6', 1)); return k;
  }
  function jamLed(h, m, titik) { const k = new K(62, 26); k.r(1, 1, 59, 23, '#120e24'); k.r(1, 1, 59, 1, '#4a4378'); const p = n => String(n).padStart(2, '0'); k.tx(p(h), 8, 8, '#2ec4b6', 2).tx(p(m), 39, 8, '#2ec4b6', 2); if (titik) { k.r(29, 10, 3, 2, '#ffd166'); k.r(29, 15, 3, 2, '#ffd166'); } k.r(4, 21, 54, 1, '#2f2a4e'); return k.o(); }
  function rak(piala) {                                              // rak melayang + piala per video selesai
    const k = new K(156, 58); k.r(1, 46, 154, 5, '#f1edfa'); k.r(1, 46, 154, 1, '#ffffff'); k.r(1, 50, 154, 2, '#b9aed6'); k.r(8, 52, 140, 1, '#ffe2a0');
    const P = (x, b) => { const e = b ? 0 : 6; k.r(x, 40, 16, 6, '#34304f'); k.r(x + 2, 42, 12, 2, '#ffd166'); k.r(x + 5, 34, 6, 6, '#e8b83f'); k.e(x + 7.5, 26 + e / 3, 7, 9 - e / 3, '#ffd166', 2.4, 0, 34); k.r(x, 18 + e, 16, 2, '#fff0b8'); k.r(x - 3, 21 + e, 3, 6, '#e8b83f'); k.r(x + 16, 21 + e, 3, 6, '#e8b83f'); k.r(x + 2, 21 + e, 2, 7 - e / 2, '#fff6d8'); if (b) ik(k, 'berlian', x + 4, 21, '#ff8a3d'); };
    P(8, 1); if (piala > 3) P(34, 0);
    k.r(60, 26, 28, 20, '#2b2748'); k.r(60, 26, 28, 6, '#f5f0e1'); for (let i = 0; i < 4; i++) k.p([[62 + i * 7, 26], [66 + i * 7, 26], [63 + i * 7, 32], [59 + i * 7, 32]], '#2b2748'); k.p([[59, 25], [60, 20], [87, 13], [88, 18]], '#f5f0e1'); for (let i = 0; i < 3; i++) k.p([[66 + i * 8, 23 - i * 2], [69 + i * 8, 22 - i * 2], [67 + i * 8, 18 - i * 2], [64 + i * 8, 19 - i * 2]], '#2b2748'); k.tx('ANDAI', 64, 35, '#c9c6dc'); k.r(64, 42, 14, 1, '#8c88a8');
    k.r(98, 18, 5, 28, '#f25f5c'); k.r(103, 22, 5, 24, '#2ec4b6'); k.r(108, 16, 6, 30, '#7b5cd6'); k.p([[114, 22], [118, 21], [123, 45], [118, 46]], '#ffd166'); [[99, 24], [104, 28], [110, 22]].forEach(([x, y]) => k.r(x, y, 2, 6, '#fff3d8'));
    k.r(130, 34, 16, 12, '#f1edfa'); k.r(141, 34, 5, 12, '#c9bfe2'); k.r(130, 36, 16, 2, '#ff8a3d'); [[138, 24, 3, 10], [132, 26, 5, 5], [144, 24, 5, 6], [138, 15, 4, 7]].forEach(([x, y, a, b], i) => k.e(x, y, a, b, i % 2 ? '#3fae6a' : '#5cc47f')); return k.o();
  }
  function tanaman() {                                               // monstera di pot putih berkaki
    const k = new K(72, 120); k.l(22, 104, 18, 117, '#a86b41', 3); k.l(46, 104, 50, 117, '#a86b41', 3); k.p([[14, 84], [54, 84], [50, 108], [18, 108]], '#f1edfa'); k.p([[42, 84], [54, 84], [50, 108], [40, 108]], '#cfc4e6'); k.r(14, 84, 40, 2, '#ffffff'); k.r(18, 86, 32, 3, '#4a3040'); ik(k, 'berlian', 25, 92, '#ff8a3d');
    const D = (x, y, a, b, s, z) => { k.l(34, 86, x, y, '#2e7d4f', 2); const c = s ? '#35a062' : '#52be78'; k.e(x, y, a, b, c, 1.9); k.on(c, q => { q.e(x + z * a * .45, y + b * .45, a * .75, b * .7, s ? '#2b8a53' : '#41a868'); }); k.l(x - z * a, y + b * .55, x + z * a * .9, y - b * .5, s ? '#5cc98a' : '#8ee0a8'); for (let i = 0; i < 3; i++) { const u = x - z * a * .5 + z * i * a * .5; k.m = null; for (let j = 0; j < 4; j++) { const X = Math.round(u + z * j * .4), Y = Math.round(y + b - j - (i === 1 ? 0 : 1.5)); if (k.at(X, Y)) k.g[Y * k.w + X] = null; } } };
    D(14, 54, 13, 10, 1, -1); D(57, 50, 12, 11, 0, 1); D(20, 28, 12, 11, 0, -1); D(49, 20, 14, 11, 1, 1); D(35, 40, 12, 10, 0, 1); D(36, 64, 13, 9, 1, -1); D(12, 74, 10, 8, 0, -1); D(60, 72, 10, 8, 1, 1); return k.o();
  }
  const BX = 468, BY = 20, BW = 300, BH = 134, KOL = [['#2ec4b6', 'NASKAH'], ['#ff8a3d', 'ANIMASI'], ['#ef6f9c', 'RENDER'], ['#5bbf74', 'SIAP']];
  function papan(jml) {                                              // layar LED besar: papan produksi
    const k = new K(BW + 8, BH + 12), w = '#171232'; k.r(1, 1, BW + 5, BH + 4, '#2f2a4e'); k.r(1, 1, BW + 5, 1, '#6f69a0'); k.r(4, 4, BW - 1, BH - 2, w); k.r(130, BH + 5, 46, 4, '#24203e'); k.r(150, BH + 2, 6, 1, '#7bd389');
    KOL.forEach(([c, t], i) => { const x = 7 + i * 74; k.r(x, 7, 71, 12, '#241d47'); k.r(x, 7, 3, 12, c); k.r(x, 18, 71, 1, c); k.tx(t, x + 7, 11, '#ffffff'); const n = '' + (jml[i] || 0); k.r(x + 66 - n.length * 4, 9, n.length * 4 + 3, 8, c); k.tx(n, x + 68 - n.length * 4, 11, '#171232'); k.r(x, 21, 71, 100, '#1c1639'); }); return k.o();
  }
  const VC = ['#ffd166', '#ef8fb0', '#8fd3ff', '#b8f2a0', '#ffbe7a', '#c9a7ff', '#9be3dc', '#ff9f9f', '#a7c7ff', '#d4f08c'];
  function kartu(c, i, sibuk, sorot) {                               // gambar mini video 21x17
    const k = new K(21, 17); k.r(0, 0, 21, 17, sorot ? '#ffffff' : sibuk ? '#ff8a3d' : '#3a3360'); k.r(1, 1, 19, 11, c); k.r(1, 1, 19, 1, lt(c, .5)); const d = dk(c, .35), e = dk(c, .6), t = i % 5;
    if (t === 0) { k.r(1, 9, 19, 3, d); k.r(10, 5, 6, 5, '#ffffff'); k.p([[9, 5], [13, 2], [17, 5]], '#f25f5c'); k.r(4, 6, 2, 2, '#e0a878'); k.r(4, 8, 2, 3, e); }
    if (t === 1) { k.e(10, 8, 4, 4, '#e0a878'); k.r(6, 3, 9, 3, e); k.r(8, 7, 1, 2, INK); k.r(12, 7, 1, 2, INK); k.r(9, 10, 3, 1, '#8a3b4a'); }
    if (t === 2) { k.p([[3, 12], [9, 4], [15, 12]], d); k.p([[11, 12], [15, 7], [19, 12]], e); k.r(15, 3, 3, 3, '#fff4a3'); }
    if (t === 3) { k.r(1, 1, 10, 11, d); k.r(5, 5, 3, 5, '#ffffff'); k.r(13, 5, 3, 5, '#ffffff'); k.r(9, 5, 3, 3, '#ff8a3d'); }
    if (t === 4) { for (let j = 0; j < 4; j++) k.r(3 + j * 4, 10 - j * 2, 3, 2 + j * 2, e); }
    ik(k, 'main', 9, 4, 'rgba(255,255,255,.85)'); k.r(2, 13, 10, 1, '#c9c6dc'); k.r(2, 15, 6, 1, '#6f69a0'); if (sibuk) k.r(14, 14, 5, 2, '#ff8a3d'); return k;
  }
  const letakKartu = (g, i) => [BX + 9 + g * 74 + (i % 3) * 23, BY + 25 + Math.floor(i / 3) * 24];
  function bantal() { const k = new K(78, 44), c = '#7b5cd6', d = '#5f44b2'; k.e(39, 27, 36, 15, c, 2.2); k.e(39, 20, 28, 13, c, 2.4); k.on(c, q => { q.e(44, 38, 34, 9, d); q.e(24, 14, 10, 4, '#9a80e8'); q.l(39, 8, 30, 40, d); q.l(39, 8, 52, 40, d); }); k.on([c, d], q => q.e(39, 17, 21, 7, '#6a4dc2')); k.r(36, 6, 6, 3, '#ff8a3d'); return k.o(); }
  function kucing(pose, f) { const o = '#f59a4a', d = '#d9752a', w = '#fff3e0';
    if (pose === 'tidur') { const k = new K(46, 28), n = f % 20 < 10 ? 0 : 1; k.e(24, 17 - n * .5, 18, 9 + n * .5, o, 2.3); k.on(o, q => { for (const x of [22, 28, 34]) q.l(x, 6, x + 3, 13, d, 2); q.e(26, 25, 16, 4, d); }); k.e(11, 18, 9, 7.5, o); k.p([[4, 12], [6, 6], [10, 11]], o); k.p([[12, 11], [16, 6], [18, 12]], o); k.r(6, 9, 2, 2, '#ff9f9f'); k.e(10, 22, 5, 3, w); k.r(5, 18, 3, 1, INK); k.r(12, 18, 3, 1, INK); k.r(9, 20, 2, 1, '#e8748a'); k.e(34, 23, 9, 3.4, o); k.e(26, 24, 3, 2.4, w); return k.o(); }
    const k = new K(40, 42), t = [0, 1, 2, 1][Math.floor(f / 3) % 4]; k.l(29, 36, 35, 30 - t, d, 4); k.l(35, 30 - t, 34 + t, 20, o, 4); k.r(33 + t, 17, 3, 3, w); k.e(19, 30, 11, 11, o, 2.4); k.on(o, q => { q.r(27, 22, 4, 3, d); q.r(28, 28, 4, 3, d); }); k.e(17, 32, 5, 7, w); k.r(11, 37, 6, 4, o); k.r(19, 37, 6, 4, o); k.r(11, 39, 6, 2, w); k.r(19, 39, 6, 2, w); k.e(18, 14, 11, 9, o, 2.4); k.p([[7, 11], [8, 1], [15, 7]], o); k.p([[21, 7], [28, 1], [29, 11]], o); k.r(9, 5, 2, 3, '#ff9f9f'); k.r(26, 5, 2, 3, '#ff9f9f'); k.r(16, 5, 1, 4, d); k.r(19, 5, 1, 4, d); k.e(18, 18, 5, 3.4, w);
    if (pose === 'senang') for (const x of [11, 22]) { k.r(x + 1, 11, 2, 1, INK); k.s(x, 12, INK); k.s(x + 3, 12, INK); k.s(x, 13, INK); k.s(x + 3, 13, INK); } else if (f % 30 < 2) { k.r(11, 13, 4, 1, INK); k.r(22, 13, 4, 1, INK); } else { k.r(12, 11, 3, 4, INK); k.r(22, 11, 3, 4, INK); k.s(12, 11, '#ffffff'); k.s(22, 11, '#ffffff'); }
    if (pose === 'senang') { k.r(8, 16, 4, 2, '#ff9f9f'); k.r(25, 16, 4, 2, '#ff9f9f'); } k.r(17, 16, 2, 1, '#e8748a'); k.r(15, 18, 2, 1, d); k.r(19, 18, 2, 1, d); if (pose === 'senang') k.r(17, 18, 2, 2, '#e8748a'); k.r(12, 23, 13, 2, '#7b5cd6'); k.r(17, 24, 3, 3, '#ffd166'); return k.o(); }
  function robot(f) { const k = new K(46, 22); k.e(22, 14, 20, 6, '#34304f'); k.e(22, 9, 20, 7, '#f1edfa'); k.on('#f1edfa', q => { q.e(22, 12, 20, 6, '#dcd5ee', 2, 11); q.e(22, 8, 16, 4.6, '#ffffff'); }); k.e(22, 7, 6, 2.4, '#34304f'); k.r(20, 5, 5, 2, '#2ec4b6'); k.r(35, 12, 4, 2, f % 6 < 3 ? '#7bd389' : '#2ec4b6'); k.r(29, 14, 3, 2, INK); k.r(34, 15, 3, 2, INK); const n = f % 4; k.l(38, 18, 42 - n % 2 * 2, 20, '#ff8a3d'); k.l(39, 17, 44, 17 + n % 2, '#ff8a3d'); return k.o(); }
  function sutradara(n) {                                            // tampak samping, menghadap kanan; n = 0 diam, 1..4 langkah
    const k = new K(46, 66), s = '#dba67a', j = '#3f4a7a', jd = '#2f3860', c = '#2b2d42', nn = n ? n - 1 : 0, L = n ? [[-6, 6, 0, 2], [-1, 2, 0, 3], [6, -6, 2, 0], [2, -1, 3, 0]][nn] : [-2, 2, 0, 0], by = n && nn % 2 ? -1 : 0;
    const kaki = (dx, up, c1) => { k.l(21, 44 + by, 21 + dx * .5, 51 + by, c1, 6); k.l(21 + dx * .5, 51 + by, 21 + dx, 58 - up, c1, 5); k.r(18 + dx, 58 - up, 9, 4, '#f5f0e1'); k.r(18 + dx, 61 - up, 9, 1, '#ff8a3d'); };
    kaki(L[0], L[2], '#22243a'); kaki(L[1], L[3], c);
    k.e(21, 36 + by, 9.5, 12, j, 3); k.on(j, q => { q.r(12, 26 + by, 5, 24, jd); q.r(26, 30 + by, 2, 14, '#fff3d8'); }); k.r(12, 45 + by, 19, 2, '#ff8a3d');
    k.e(22, 15 + by, 11.5, 11, s, 2.5); k.on(s, q => q.e(20, 26 + by, 11, 4, dk(s, .15))); k.e(17, 14 + by, 7, 10, '#3a2620', 2.4); k.r(20, 13 + by, 4, 6, s); k.r(18, 16 + by, 3, 4, dk(s, .15)); k.r(28, 14 + by, 3, 5, INK); k.s(29, 14 + by, '#ffffff'); k.r(28, 11 + by, 4, 1, '#3a2620'); k.r(33, 18 + by, 2, 2, s); k.r(25, 20 + by, 4, 2, '#f08f86'); k.r(29, 22 + by, 4, 1, '#8a3b4a');
    const o = '#ff8a3d'; k.e(21, 10 + by, 12.5, 9, o, 2.4, -9, 10 + by); k.on(o, q => { q.r(8, 0, 6, 12, '#d9651f'); q.r(18, 3 + by, 6, 2, '#ffb36b'); }); k.r(26, 9 + by, 13, 3, '#d9651f'); k.r(26, 9 + by, 13, 1, '#ffb36b'); k.r(20, by ? 0 : 1, 3, 2, '#ffd166');
    k.p([[29, 27 + by], [42, 25 + by], [44, 42 + by], [31, 44 + by]], '#24203e'); k.p([[31, 29 + by], [41, 27 + by], [42, 40 + by], [32, 42 + by]], '#8fd3ff'); k.l(33, 31 + by, 39, 30 + by, '#ffffff', 2); [35, 38].forEach((y, i) => k.l(33, y + by, 39 - i * 2, y - 1 + by, '#3f7fb0'));   // tablet
    k.l(18, 31 + by, 21, 40 + by, lt(j, .12), 6); k.l(21, 40 + by, 30, 39 + by, lt(j, .12), 5); k.e(32, 39 + by, 2.8, 2.8, s);
    return k.o();
  }

  // ---------- penyimpanan sprite & latar ----------
  const cache = {}, spr = (k, fn) => cache[k] || (cache[k] = fn().img());
  function karpet() { const k = new K(330, 48), a = '#3d3180'; k.p([[24, 1], [306, 1], [328, 46], [2, 46]], '#ff8a3d'); k.p([[26, 3], [304, 3], [325, 44], [5, 44]], a); k.on(a, q => { q.p([[26, 3], [92, 3], [70, 44], [5, 44]], '#2ec4b6'); q.p([[238, 3], [304, 3], [325, 44], [262, 44]], '#ef6f9c'); q.p([[165, 6], [220, 23], [165, 42], [110, 23]], '#5b3fd0'); }); k.p([[165, 10], [208, 23], [165, 38], [122, 23]], '#ffd166'); k.p([[165, 13], [198, 23], [165, 35], [132, 23]], '#3d3180'); k.on('#2ec4b6', q => { for (let i = 0; i < 6; i++) q.l(14 + i * 14, 44, 32 + i * 12, 3, '#26a99d', 2); }); k.on('#ef6f9c', q => { for (let i = 0; i < 14; i++) q.e(254 + (i * 23) % 62, 9 + (i * 13) % 32, 3, 2, '#ffd9e6'); }); k.tx('ANDAI', 146, 21, '#ffd166', 2); for (let y = 3; y < 45; y += 2) for (let x = y % 4; x < 330; x += 4) if (k.at(x, y) === a) k.s(x, y, '#463a8f'); return k; }
  function latar() {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), R = (a, b, w, h, q) => { x.fillStyle = q; x.fillRect(a, b, w, h); };
    const B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], T = ['#4a3a86', '#3d3074', '#332862'], im0 = x.createImageData(W, 252);
    const TT = T.map(hex); for (let y = 0; y < 252; y++) for (let i = 0; i < W; i++) { const t = Math.min(1.99, y / 235 * 2), n = Math.floor(t), q = t - n > (B[y % 4][i % 4] + .5) / 16 ? TT[n + 1] : TT[n], p = (y * W + i) * 4; im0.data[p] = q[0]; im0.data[p + 1] = q[1]; im0.data[p + 2] = q[2]; im0.data[p + 3] = 255; } x.putImageData(im0, 0, 0);
    // dinding bilah kayu di belakang neon
    R(296, 12, 164, 238, '#3a2340'); for (let i = 0; i < 20; i++) { const a = 298 + i * 8, w = ['#a8704e', '#9c6547', '#b27a56'][(i * 7) % 3]; R(a, 12, 6, 238, w); R(a, 12, 1, 238, lt(w, .25)); R(a + 5, 12, 1, 238, dk(w, .3)); for (let j = 0; j < 5; j++) R(a + 2 + j % 2, 20 + (i * 37 + j * 53) % 215, 1, 12 + (j * 5) % 9, dk(w, .14)); }
    // panel akustik di kanan
    for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const a = 470 + i * 38 + (j % 2) * 19, b = 164 + j * 20; if (a > 780) continue; const q = ['#4b3b8a', '#41337a', '#54439a'][(i * 2 + j) % 3]; const k = new K(38, 24); k.p([[1, 6], [18, 0], [36, 6], [36, 17], [18, 23], [1, 17]], q); k.on(q, z => { z.l(1, 6, 18, 0, lt(q, .22)); z.l(18, 0, 36, 6, lt(q, .22)); z.l(1, 17, 18, 22, dk(q, .3)); z.l(18, 22, 36, 17, dk(q, .3)); }); if (b < 236) x.drawImage(k.img(), a, b); }
    // plafon + lampu LED
    R(0, 0, W, 9, '#1b1534'); R(0, 9, W, 2, '#f0e6ff'); R(0, 11, W, 1, '#b9a4ff'); for (let i = 0; i < 5; i++) { x.fillStyle = `rgba(185,164,255,${.16 - i * .03})`; x.fillRect(0, 12 + i * 3, W, 3); }
    R(0, 242, W, 8, '#1f1840'); R(0, 242, W, 1, '#6a5aa8'); R(0, 250, W, 2, '#0f0b20');
    // lantai papan kayu berperspektif, mengilap
    const P = ['#8f6457', '#855c52', '#9a6e5e', '#7d564e'].map(hex), g = hex('#54383e'), im = x.createImageData(W, H - 252);
    for (let y = 0; y < H - 252; y++) for (let i = 0; i < W; i++) { const z = 120 / (y + 58), u = (i - 400) * z / 30 + 60, v = z * 7, n = Math.floor(u), off = (n * 37 % 10) / 10 * 3, m = Math.floor((v + off) / 2.4), fu = u - n, fv = (v + off) / 2.4 - m, h = (n * 13 + m * 29) % 4, garis = fu < .05 * z + .02 || (fv < .016 * z && y > 14), serat = Math.sin(u * 14 + Math.sin(v * 2.2 + n * 5) * 1.6) > .82 ? -8 : 0, kilap = Math.max(0, 16 - y * .16), q = garis ? g : P[(h + 4) % 4], p = (y * W + i) * 4, b = y < 7 ? (y - 7) * 6 : 0; for (let c2 = 0; c2 < 3; c2++) { const a = garis ? Math.min(1, .12 + y / 90) : 0, d = P[(h + 4) % 4][c2], jauh = Math.min(1, .25 + y / 60), rt = 134 - c2 * 36 + (c2 === 2 ? 40 : 0), e = rt + (d - rt) * jauh; im.data[p + c2] = e + (g[c2] - e) * a + (garis ? 0 : serat * jauh + kilap) + b; } im.data[p + 3] = 255; }
    x.putImageData(im, 0, 252); x.fillStyle = 'rgba(16,10,34,.30)'; for (let i = 0; i < 3; i++) x.fillRect(236 - i * 2, 418 - i, 330, 1); x.drawImage(karpet().img(), 236, 370);
    return c;
  }
  const px = (x, cx, cy, rx, ry, rgb, a, n = 4) => { for (let i = n; i > 0; i--) { x.fillStyle = `rgba(${rgb},${a / n})`; const RX = rx * i / n, RY = ry * i / n; for (let y = -RY; y < RY; y += 2) { const w = Math.round(RX * Math.sqrt(1 - (y / RY) ** 2) / 2) * 2; x.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 2); } } };
  const CAHAYA = { working: '150,205,255', sapa: '150,205,255', done: '120,235,165', blocked: '255,105,115', waiting: '255,165,95', idle: '90,90,190' };
  function stasiun(x, id, a, f, sorot) {
    const L = AG[id], st = CAHAYA[a.state] ? a.state : 'idle', cx = L.x, bx = cx - 32 - C, by = 206, kerja = st === 'working', n = st === 'idle' ? (f % 24 < 12 ? 0 : 1) : kerja ? (f % 16 < 8 ? 0 : 1) : st === 'blocked' ? (f % 4 < 2 ? 0 : 1) : 0, fk = f % 32 < 2 && st !== 'sapa' ? 0 : 5;
    x.fillStyle = 'rgba(16,10,34,.34)'; x.fillRect(cx - 76, 355, 154, 5); x.fillRect(cx - 66, 360, 134, 3);
    x.drawImage(spr('kk', () => kakiKursi(0)), cx - 58, 318);
    x.drawImage(spr(`tk${id}${st}${f % 4}`, () => tungkai(id, st, f % 4)), cx - 52, 320);
    x.drawImage(spr('laci' + id, () => laci(L.acc)), cx + 6, 326); x.drawImage(spr(`cpu${id}${f % 12}`, () => cpu(L.acc, f % 12)), cx + 32, 326);
    x.drawImage(spr('kursi' + id, () => kursi(L.acc)), cx - 64, 238);
    if (sorot) { const s = spr(`sil${id}${st}`, () => { const b = badan(id, st, 5), k = new K(76, 104); for (let y = 0; y < 100; y++) for (let i = 0; i < 72; i++) if (b.at(i, y)) k.r(i, y, 5, 5, '#ffffff'); return k; }); x.drawImage(s, bx - 2, by + n - 2); }
    x.drawImage(spr(`badan${id}${st}${fk}`, () => badan(id, st, fk)), bx, by + n);
    x.drawImage(spr('meja' + id, () => meja(L.acc)), cx - 79, 286);
    x.drawImage(spr('benda' + id, benda[id]), cx - 78, 243);
    x.drawImage(spr('monitor', monitor), cx + 1, 233); x.drawImage(spr(`layar${id}${st}${f % 240}`, () => layar(id, st, f % 240)), cx + 7, 241);
    x.fillStyle = 'rgba(255,255,255,.09)'; for (let i = 0; i < 14; i++) x.fillRect(cx + 54 - i, 241 + i * 2, 7, 2);
    const kt = kerja || st === 'sapa' ? Math.floor(f / 2) % 7 : 0; x.drawImage(spr('ketik' + kt, () => papanKetik(kt)), cx - 50, 292);
    if (st !== 'idle') x.drawImage(spr('cangkir' + id, () => cangkir(L.acc)), cx + 58, 286);
    x.drawImage(spr(`lengan${id}${st}${f % 16}`, () => lengan(id, st, f % 16)), bx, by + n);
    const ux = st === 'idle' ? cx - 33 : cx + 63, uy = st === 'idle' ? 280 : 284; for (let i = 0; i < 3; i++) { const t = (f + i * 5) % 15; x.fillStyle = `rgba(255,255,255,${(.5 * (1 - t / 15)).toFixed(2)})`; x.fillRect(ux + Math.round(Math.sin((t + i * 3) / 2.4) * 2), uy - t, 2, 3); }
    if (st === 'idle') for (let i = 0; i < 3; i++) { const t = (f + i * 9) % 27; x.globalAlpha = 1 - t / 27; x.drawImage(spr('z' + (i === 2 ? 2 : 1), () => { const z = new K(12, 12); ik(z, 'z', 1, 1, '#efe9ff', i === 2 ? 2 : 1); return z; }), cx - 14 + Math.round(t * .5), 216 - t); x.globalAlpha = 1; }
    else x.drawImage(spr(`gel${st}${f % 12}`, () => gelembung(st, f % 12)), cx - 14, 186 + (f % 20 < 10 ? 0 : 1));
    if (typeof a.progress === 'number') { const T = 19, on = Math.round(T * Math.max(0, Math.min(1, a.progress))); for (let i = 0; i < T; i++) { const jln = kerja && i === Math.floor(f / 2) % Math.max(1, on); x.fillStyle = i < on ? jln ? '#ffffff' : L.acc : '#2c254c'; x.fillRect(cx - 60 + i * 4, 313, 3, 5); if (i < on) { x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(cx - 60 + i * 4, 313, 3, 1); } } }
    if (st === 'done') for (let i = 0; i < 16; i++) { const t = (f * 2 + i * 13) % 70; x.globalAlpha = Math.min(1, (70 - t) / 25); x.fillStyle = VC[i % VC.length]; x.fillRect(cx - 74 + (i * 31) % 96 + Math.round(Math.sin((f + i * 4) / 5) * 4), 196 + t, 3, f % 4 < 2 ? 3 : 2); x.globalAlpha = 1; }
  }
  const waktuDari = h => h < 6 || h >= 18 ? 'malam' : h >= 17 || h < 7 ? 'senja' : 'siang';
  // zona sentuh (piksel kanvas): dipakai halaman untuk tombol tak terlihat
  const ZONA = { jendela: [8, 14, 204, 190], pintu: [216, 78, 76, 172], neon: [306, 20, 144, 34], jam: [346, 60, 62, 26], rak: [300, 90, 156, 58], papan: [468, 20, 306, 142], tanaman: [736, 134, 64, 118] };
  Object.keys(AG).forEach(id => { ZONA[id] = [AG[id].x - 78, 200, 156, 158]; });
  function adegan(x, S, f) {
    const now = new Date(), h = S.jam ?? now.getHours() + now.getMinutes() / 60, w = waktuDari(h), nyala = S.lampu !== false, so = S.sorot; x.imageSmoothingEnabled = false; x.globalAlpha = 1;
    x.drawImage(cache.latar || (cache.latar = latar()), 0, 0);
    // jendela kota
    x.drawImage(spr('kota' + w, () => kota(w)), 14, 20); x.save(); x.beginPath(); x.rect(14, 20, JW, JH); x.clip();
    if (w !== 'malam') for (const [i, y, v] of [[0, 40, 6], [90, 58, 9]]) { x.fillStyle = w === 'senja' ? 'rgba(255,214,200,.75)' : 'rgba(255,255,255,.92)'; const q = 14 + Math.round(f / v + i * 1.4) % (JW + 50) - 40; x.fillRect(q, y, 34, 6); x.fillRect(q + 7, y - 5, 18, 5); x.fillRect(q + 4, y + 6, 20, 2); }
    else for (let i = 0; i < 6; i++) if ((f + i * 7) % 26 < 4) { x.fillStyle = '#ffffff'; x.fillRect(14 + (i * 71) % JW, 26 + (i * 23) % 60, 2, 2); }
    if (f % 10 < 5) { x.fillStyle = '#ff5a5a'; x.fillRect(14 + 56, 20 + 53, 2, 2); x.fillRect(14 + 123, 20 + 47, 2, 2); }
    const kr = f * 3 % 700; if (kr < JW + 90) x.drawImage(spr('kereta' + w, () => kereta(w)), 14 - 76 + kr, 20 + 133);
    x.restore(); x.drawImage(spr('bingkai', bingkai), 8, 14); if (so === 'jendela') { x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.strokeRect(9, 15, 202, 193); }
    // pintu kaca
    const buka = S.pintu || 0, pj = S.tanya && f % 10 < 6; x.drawImage(spr('ruang', ruangKamu), 226, 104); x.save(); x.beginPath(); x.rect(223, 103, 62, 146); x.clip(); x.drawImage(spr('daun', daunPintu), 223 - Math.round(56 * buka), 103); x.restore(); x.drawImage(spr(`kusen${!!pj}${!!S.tanya}`, () => kusen(pj, S.tanya)), 216, 78); if (so === 'pintu') { x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.strokeRect(217, 99, 74, 151); }
    // neon, jam, rak
    x.drawImage(spr('neon' + nyala, () => neon('ANDAIKAN', 4, '#ff5fa2', nyala)), 314, 24); x.drawImage(spr('garisneon' + nyala, () => { const k = new K(136, 8); k.r(0, 2, 58, 3, nyala ? '#2ec4b6' : '#5b5488'); k.r(78, 2, 58, 3, nyala ? '#2ec4b6' : '#5b5488'); if (nyala) { k.r(0, 3, 58, 1, '#c4fff8'); k.r(78, 3, 58, 1, '#c4fff8'); } ik(k, 'berlian', 64, 0, nyala ? '#ffb36b' : '#5b5488'); return k; }), 310, 49);
    const jj = Math.floor(h) % 24, mm = Math.floor((h - Math.floor(h)) * 60); x.drawImage(spr(`jam${jj}_${mm}_${f % 10 < 5}`, () => jamLed(jj, mm, f % 10 < 5)), 348, 64); const pl = S.piala ?? 5; x.drawImage(spr('rak' + (pl > 3), () => rak(pl)), 300, 92);
    // layar LED papan produksi
    const kol = S.kolom || [], jml = kol.map(k => k.length); x.drawImage(spr('papan' + jml, () => papan(jml)), BX - 1, BY - 1);
    kol.forEach((l, g) => l.slice(0, 12).forEach((n, i) => { const v = typeof n === 'string' ? { c: n } : n, [a, b] = letakKartu(g, i), s = so === `kartu-${g}-${i}`; x.drawImage(spr(`ka${v.c}${(i + g) % 5}${!!v.sibuk && f % 8 < 5}${s}`, () => kartu(v.c, (i + g) % 5, !!v.sibuk && f % 8 < 5, s)), a, b - (s ? 2 : 0)); }));
    x.fillStyle = 'rgba(255,255,255,.05)'; x.fillRect(BX + 4, BY + 4 + (f * 2) % 126, BW - 4, 3); if (so === 'papan') { x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.strokeRect(BX, BY, BW + 4, BH + 3); }
    x.drawImage(spr('tanaman', tanaman), 732, 134 + (S.goyang ? f % 2 : 0));
    // cahaya siang jatuh ke lantai
    if (w !== 'malam') { x.fillStyle = w === 'senja' ? 'rgba(255,170,100,.13)' : 'rgba(255,250,215,.13)'; for (const s of [0, 62, 124]) for (let i = 0; i < 150; i++) x.fillRect(24 + s + Math.round(i * .8), 262 + i, 48 + Math.round(i * .15), 1); }
    Object.keys(AG).forEach(id => stasiun(x, id, (S.agen || {})[id] || { state: 'idle' }, f, so === id));
    // kucing, bantal, robot, sutradara
    const kc = S.kucing || 'tidur', naik = S.naik && S.robot; x.fillStyle = 'rgba(16,10,34,.30)'; x.fillRect(718, 409, 74, 5); x.drawImage(spr('bantal', bantal), 716, 370);
    if (!naik) x.drawImage(spr('kucing' + kc + f % 60, () => kucing(kc, f % 60)), kc === 'tidur' ? 731 : 736, kc === 'tidur' ? 362 : 347);
    const item = []; if (S.robot) item.push([S.robot.y || 398, () => { const r = S.robot; x.fillStyle = 'rgba(16,10,34,.32)'; x.fillRect(Math.round(r.x) - 20, r.y + 9, 42, 4); x.save(); x.translate(Math.round(r.x), r.y - 8); if (r.kiri) x.scale(-1, 1); x.drawImage(spr('robot' + f % 12, () => robot(f % 12)), -22, 0); if (naik) x.drawImage(spr('kucing' + kc + f % 60, () => kucing(kc === 'tidur' ? 'duduk' : kc, f % 60)), -20, -34); x.restore(); }]);
    if (S.sutradara) item.push([406, () => { const d = S.sutradara, n = d.jalan ? 1 + Math.floor(f / 2) % 4 : 0; x.fillStyle = 'rgba(16,10,34,.32)'; x.fillRect(Math.round(d.x) - 14, 404, 30, 4); x.save(); x.translate(Math.round(d.x), 342); if (d.kiri) x.scale(-1, 1); x.drawImage(spr('sut' + n, () => sutradara(n)), -22, 0); x.restore(); }]);
    item.sort((a, b) => a[0] - b[0]).forEach(i => i[1]());
    (S.hati || []).forEach(q => { x.globalAlpha = Math.max(0, 1 - q.t / 24); x.drawImage(spr('hati', () => { const k = new K(11, 10); ik(k, 'hati', 2, 2, '#ff5f7e'); k.s(3, 3, '#ffffff'); return k.o(); }), Math.round(q.x + Math.sin(q.t / 3 + q.x) * 3), Math.round(q.y - q.t * 1.6)); x.globalAlpha = 1; });
    // suasana lampu
    if (!nyala || w === 'malam') { x.globalCompositeOperation = 'multiply'; x.fillStyle = nyala ? '#ddd3f6' : '#6a5fb4'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
    x.globalCompositeOperation = 'lighter'; const kuat = !nyala ? 1 : w === 'malam' ? .55 : .22;
    if (nyala) { px(x, 380, 42, 104, 44, '255,70,150', .20 * (.5 + kuat)); x.drawImage(spr('neontrue', () => neon('ANDAIKAN', 4, '#ff5fa2', true)), 314, 24); }
    if (S.tanya && pj) px(x, 254, 88, 54, 26, '255,140,60', .34);
    Object.keys(AG).forEach(id => { const st = ((S.agen || {})[id] || {}).state || 'idle', c = CAHAYA[st]; px(x, AG[id].x + 30, 262, 62, 46, c, (st === 'idle' ? .08 : .30) * kuat); px(x, AG[id].x, 306, 88, 12, hex(AG[id].acc).join(','), .22 * kuat); });
    if (kuat > .5) px(x, BX + BW / 2, BY + BH / 2, 190, 90, '110,90,220', .12 * kuat);
    if (!nyala) { x.globalCompositeOperation = 'source-over'; x.globalAlpha = .8;                    // yang memancarkan cahaya tetap terang
      x.save(); x.beginPath(); x.rect(BX, BY, BW, 118); x.rect(BX, BY + 118, 262, BH - 118); x.clip(); x.drawImage(spr('papan' + jml, () => papan(jml)), BX - 1, BY - 1); kol.forEach((l, g) => l.slice(0, 12).forEach((n, i) => { const v = typeof n === 'string' ? { c: n } : n, [a, b] = letakKartu(g, i); x.drawImage(spr(`ka${v.c}${(i + g) % 5}false${so === `kartu-${g}-${i}`}`, () => kartu(v.c, (i + g) % 5, false, so === `kartu-${g}-${i}`)), a, b); })); x.restore();
      x.save(); x.beginPath(); x.rect(14, 20, JW, 164); x.clip(); x.drawImage(spr('kota' + w, () => kota(w)), 14, 20); if (kr < JW + 90) x.drawImage(spr('kereta' + w, () => kereta(w)), 14 - 76 + kr, 153); x.drawImage(spr('bingkai', bingkai), 8, 14); x.restore();
      x.drawImage(spr(`jam${jj}_${mm}_${f % 10 < 5}`, () => jamLed(jj, mm, f % 10 < 5)), 348, 64); x.globalAlpha = 1;
      Object.keys(AG).forEach(id => { const a = (S.agen || {})[id] || {}, cx = AG[id].x; x.fillStyle = AG[id].acc; x.fillRect(cx - 77, 304, 154, 2); if (typeof a.progress === 'number') for (let i = 0; i < Math.round(19 * a.progress); i++) x.fillRect(cx - 60 + i * 4, 313, 3, 5); x.globalAlpha = .85; x.save(); x.beginPath(); x.rect(cx + 34, 328, 18, 26); x.clip(); x.drawImage(spr(`cpu${id}${f % 12}`, () => cpu(AG[id].acc, f % 12)), cx + 32, 326); x.restore(); x.globalAlpha = 1; });
      px(x, 110, 330, 120, 40, w === 'siang' ? '180,220,255' : '90,100,200', .10); }
    x.globalCompositeOperation = 'source-over';
    if (!nyala) { Object.keys(AG).forEach(id => { const st = ((S.agen || {})[id] || {}).state || 'idle'; x.drawImage(spr(`layar${id}${st}${f % 240}`, () => layar(id, st, f % 240)), AG[id].x + 7, 241); }); }
  }
  return { W, H, AG, VC, ZONA, spr, adegan, waktuDari, letakKartu, buat: { badan, lengan, kursi, kakiKursi, tungkai, meja, cpu, laci, monitor, layar, benda, cangkir, papanKetik, gelembung, kota, kereta, bingkai, daunPintu, kusen, ruangKamu, neon, jamLed, rak, tanaman, papan, kartu, bantal, kucing, robot, sutradara, karpet, latar } };
})();
if (typeof module !== 'undefined') module.exports = KANTOR;
