// ============================================================
//  SPRITE "ANDAIKAN SEMUA NYAMUK HILANG" (stories/tanpa-nyamuk.js)
//  Cast: Andi (sprite tetap `andi`), Raka, Bu Ningsih, Pak Tarno, Bidan Yuli — SEMUA memakai pola tokoh HD
//  (src/sprites-hd.js, grid 29x40 ×0,4) dengan satu desain untuk peta (kecil) & adegan dekat (besar).
//  Tokoh: ny_<tokoh> (diam/jalan otomatis), pose ny_<tokoh>_sit / ny_raka_tidur / ny_andi_sit.
//  Wajah besar: ny_<tokoh>_face_<senang|kaget|gatal|pusing> (makePortrait, sama dengan wajah andi_*).
//  Peta: nyp_*_top / nyp_genangan versi HD buatan tangan (NY_PETA_HD). Nyamuk & jentik: ny_nyamuk_*, ny_jentik_*.
//  Dipakai di mesin: buildNyamukTextures(scene) (aman dipanggil berkali-kali).
// ============================================================

const NY_INK = '#1a1c2c';
const NY_PAL = {
  ada:   ['#ef7d57', '#b13e53', '#ffcd75', '#5d275d'],   // ADA NYAMUK: oranye/merah, malam berasap
  tanpa: ['#38b764', '#41a6f6', '#73eff7', '#257179'],   // TANPA NYAMUK: teal/hijau, terang
};
function nyHex(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function nyMix(a, b, t) { const A = nyHex(a), B = nyHex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
const nyDk = (c, t = 0.3) => nyMix(c, NY_INK, t), nyLt = (c, t = 0.3) => nyMix(c, '#ffffff', t);

function nyGrid(w, h) {
  const g = Array.from({ length: h }, () => Array(w).fill(null));
  const G = { g, w, h,
    px(x, y, c) { x = Math.round(x); y = Math.round(y); if (c && x >= 0 && y >= 0 && x < w && y < h) g[y][x] = c; },
    rect(x0, y0, x1, y1, c) { for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) G.px(x, y, c); },
    shade(x0, y0, x1, y1, c) { G.rect(x0, y0, x1, y1, c); G.rect(x0, y0, x0, y1, nyLt(c, 0.22)); G.rect(x1, y0, x1, y1, nyDk(c, 0.25)); },
    ell(cx, cy, rx, ry, c) { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx + .5) + (y * y) / (ry * ry + .5) <= 1) G.px(cx + x, cy + y, c); },
    line(x0, y0, x1, y1, c, t = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) G.rect(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, x0 + (x1 - x0) * i / n + t - 1, y0 + (y1 - y0) * i / n + t - 1, c); },
    outline() { const add = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!g[y][x] && [[1,0],[-1,0],[0,1],[0,-1]].some(([a, b]) => (g[y + b] || [])[x + a] && g[y + b][x + a] !== NY_INK)) add.push([x, y]); add.forEach(([x, y]) => g[y][x] = NY_INK); return G; },
  };
  return G;
}

// ---------- Data tokoh (gaya HD yang sama dengan semua tokoh lain: src/sprites-hd.js grid 29x40, skala 0,4) ----------
// Andi = sprite tetap channel `andi` (desain HD yang sudah ada). Tokoh lokal = CHARACTERS + HD_LOOK baru berkunci ny_<tokoh>,
// jadi peta (tampak atas, kecil) dan adegan dekat (tampak samping, besar) memakai SATU desain yang sama.
const NY_CAST = {
  andi:   { key: 'andi',       nama: 'Andi',       umur: 'penjelajah', note: 'Sprite tetap andi: hoodie ungu, syal oranye, kacamata selam cyan di dahi' },
  raka:   { key: 'ny_raka',    nama: 'Raka',       umur: '9 th', kid: true, note: 'Piyama biru muda motif bintang, bentol merah di pipi & tangan' },
  ningsih:{ key: 'ny_ningsih', nama: 'Bu Ningsih', umur: 'ibu, kader jumantik', note: 'Jilbab teal, rompi kader oranye, rok ungu tua' },
  tarno:  { key: 'ny_tarno',   nama: 'Pak Tarno',  umur: 'peternak cupang', note: 'Caping, kaos hijau, kumis, celana digulung' },
  yuli:   { key: 'ny_yuli',    nama: 'Bidan Yuli', umur: 'puskesmas', note: 'Jilbab putih, seragam putih kerah hijau, rok biru, stetoskop' },
};
if (typeof CHARACTERS !== 'undefined' && typeof BOY_BODY !== 'undefined') Object.assign(CHARACTERS, {
  ny_raka:    { body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#1a1c2c', R: '#7cc6f2', B: '#4a8fd8' } },
  ny_ningsih: { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#257179', R: '#ef7d57', B: '#5d275d' } },
  ny_tarno:   { body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#c9a86a', R: '#4f9a4a', B: '#4a4f5c' } },
  ny_yuli:    { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#f4f4f4', R: '#f4f4f4', B: '#41a6f6' } },
});
if (typeof HD_LOOK !== 'undefined') Object.assign(HD_LOOK, {
  ny_raka:    { hair: 'short', top: 'kaos', skin: 'mid' },
  ny_ningsih: { hair: 'hijab', top: 'rompi', legs: 'skirt', skin: 'tan' },
  ny_tarno:   { hair: 'caping', top: 'kaos', kumis: true, skin: 'tan' },
  ny_yuli:    { hair: 'hijab', top: 'kemeja', legs: 'skirt', stetoskop: true },
});

// ---------- tokoh HD + detail khas (ditambahkan di atas hasil makeTokohHD, tanpa mengubah tokoh lain) ----------
const NY_SKIN = new Set();
function nyHDCells(key, frame = 0) {
  const g = makeTokohHD(key, frame).map(r => r.map(v => v === '.' ? null : v));
  const at = (x, y) => (g[y] || [])[x], set = (x, y, c) => { if (g[y] && x >= 0 && x < g[y].length && g[y][x] && g[y][x] !== HD_INK) g[y][x] = c; };
  const ch = CHARACTERS[key] || {}, col = ch.colors || {};
  if (key === 'ny_raka') {                       // piyama bintang + bentol
    const TP = col.R, BT = col.B, isCloth = v => v && v !== HD_INK && (hdHex(v)[2] > 150) && v !== '#ffffff';
    [[10, 24], [17, 23], [12, 28], [18, 28], [10, 33], [17, 35], [11, 36]].forEach(([x, y]) => { if (isCloth(at(x, y))) set(x, y, '#ffcd75'); });
    [[20, 15], [8, 16], [5, 30]].forEach(([x, y]) => set(x, y, '#e43b44'));
  }
  if (key === 'ny_tarno')                        // celana digulung: betis kelihatan
    for (let y = 34; y <= 36; y++) for (let x = 7; x <= 21; x++) { const v = at(x, y); if (v && v !== HD_INK && v !== '#2b2a36') set(x, y, y === 34 ? hdLite(col.B, 0.25) : (v === hdDark(col.B, 0.18) ? hdDark(HD_SKIN.tan, 0.18) : HD_SKIN.tan)); }
  if (key === 'ny_yuli')                         // kerah hijau
    for (let y = 21; y <= 23; y++) for (let x = 9; x <= 19; x++) if (at(x, y) === '#e8e8ea') set(x, y, '#38b764');
  if (key === 'ny_ningsih') { set(10, 23, '#ffcd75'); set(11, 23, '#ffcd75'); set(10, 24, '#ffcd75'); }   // lencana kader
  return g;
}
function nyOutline(g) {
  const H = g.length, W = g[0].length, add = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!g[y][x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => (g[y + b] || [])[x + a] && g[y + b][x + a] !== HD_INK)) add.push([x, y]);
  add.forEach(([x, y]) => g[y][x] = HD_INK); return g;
}
// pose tambahan dari desain HD yang sama: 'sit' (duduk bersila) | 'tidur' (mata terpejam, untuk diputar di kasur)
function nyHDPose(key, pose) {
  const src = nyHDCells(key, 0), H = src.length, W = src[0].length;
  if (pose === 'tidur') {
    const g = src.map(r => r.slice()), SK = g[14][12];
    for (const ex of [10, 17]) { for (let y = 12; y <= 14; y++) for (let x = ex; x <= ex + 1; x++) g[y][x] = g[y][x] && g[y][x] !== HD_INK ? SK : g[y][x]; g[14][ex] = '#1a1c2c'; g[14][ex + 1] = '#1a1c2c'; g[13][ex - 1] = '#1a1c2c'; }
    for (let x = 12; x <= 16; x++) if (g[16][x] && g[16][x] !== HD_INK) g[16][x] = SK;
    g[17][13] = '#a0405a'; g[17][14] = '#a0405a'; g[17][15] = '#a0405a';
    return g;
  }
  const d = 5, cut = 31, g = Array.from({ length: H }, () => Array(W).fill(null));
  for (let y = 0; y < cut; y++) for (let x = 0; x < W; x++) if (y + d < H) g[y + d][x] = src[y][x];
  const ch = CHARACTERS[key] || {}, BT = (ch.colors || {}).B || '#3b5dc9', look = HD_LOOK[key] || {};
  const girl = ch.body === GIRL_BODY || ['skirt', 'dress'].includes(look.legs);
  const LC = girl && look.legs === 'dress' ? (ch.colors || {}).R : BT;
  for (let y = 34; y <= 37; y++) for (let x = 4; x <= 24; x++) {          // pangkuan + lutut bersila
    if (y === 34 && (x < 7 || x > 21)) continue;
    g[y][x] = y === 34 ? hdLite(LC, 0.2) : x >= 20 ? hdDark(LC, 0.2) : LC;
  }
  for (const [x0, x1] of [[4, 8], [20, 24]]) { g[38][x0] = '#2b2a36'; for (let x = x0; x <= x1; x++) g[38][x] = '#2b2a36'; g[38][x0 + 1] = '#45435a'; }   // telapak
  for (let y = 33; y <= 35; y++) { g[y][5] = g[y][5] || null; }
  return nyOutline(g);
}

// ---------- Wajah besar (makePortrait, sama dengan wajah andi_* di sprites-faces.js) ----------
const NY_FACE_MAP = { senang: 'happy', kaget: 'shock', gatal: 'cry', pusing: 'panic', curiga: 'sus' };
const NY_FACE_LOOK = {
  andi:    { hair: '#1a1c2c', shirt: '#7a3b8f', style: 'spiky', acc: ['goggles'], accColor: '#73eff7', accColor2: '#5d3a1a' },
  raka:    { hair: '#1a1c2c', shirt: '#7cc6f2', style: 'neat' },
  ningsih: { hair: '#257179', shirt: '#ef7d57', style: 'hijab' },
  tarno:   { hair: '#2b2a36', shirt: '#4f9a4a', style: 'neat', acc: ['kumis'], accColor: '#c9a86a', accColor2: '#8b6a3a' },
  yuli:    { hair: '#f4f4f4', shirt: '#f4f4f4', style: 'hijab' },
};
function nyFaceData(k, ex) {
  const f = makePortrait({ ...NY_FACE_LOOK[k], face: NY_FACE_MAP[ex] || ex });
  const rows = f.rows.map(r => r.split('')), colors = { ...f.colors };
  const px = (x, y, c) => { if (rows[y] && rows[y][x] !== undefined) rows[y][x] = c; };
  if (k === 'tarno') {                                       // caping anyaman
    for (let y = 0; y <= 13; y++) { const half = Math.round(3 + y * 1.55); for (let x = 22 - half; x <= 21 + half; x++) px(x, y, y === 13 || x === 22 - half || x === 21 + half ? 'K' : ((x + y) % 4 === 0 ? 'A' : 'a')); }
  }
  if (k === 'raka') { colors.b = '#e43b44'; [[33, 27], [34, 27], [33, 28], [10, 34]].forEach(([x, y]) => px(x, y, 'b')); [[18, 47], [25, 49], [21, 52]].forEach(([x, y]) => px(x, y, 'Y')); colors.Y = '#ffcd75'; }
  if (k === 'yuli') { colors.Z = '#38b764'; for (let i = 0; i < 4; i++) { px(18 + i, 44 + i, 'Z'); px(25 - i, 44 + i, 'Z'); } }
  if (k === 'ningsih') { colors.Z = '#ffcd75'; [[14, 50], [15, 50], [14, 51], [15, 51]].forEach(([x, y]) => px(x, y, 'Z')); }
  return { rows: rows.map(r => r.join('')), colors };
}

// ---------- Nyamuk & jentik ----------
function nyMosq(kind = 'betina', f = 0) {   // 24x16, sayap 2 frame; betina loreng; jantan antena berbulu; 'w' lencana Wolbachia
  const G = nyGrid(24, 16), body = '#333c57';
  G.ell(10, 9, 6, 1, body); for (let x = 5; x <= 15; x += 2) G.px(x, 9, kind === 'jantan' ? '#566c86' : '#f4f4f4');
  G.ell(17, 8, 2, 2, body); G.px(18, 7, '#b13e53');
  G.line(19, 9, 23, 11, '#566c86');                                      // belalai
  if (kind === 'jantan') [[19, 5], [20, 4], [21, 5], [20, 3]].forEach(([x, y]) => G.px(x, y, '#94b0c2'));
  else G.px(19, 6, '#566c86');
  const wy = f ? 6 : 3; G.ell(11, wy, 5, 2, 'rgba(0,0,0,0)'); G.ell(11, wy, 5, 2, '#c2e6f7'); G.ell(8, wy + 1, 3, 1, '#e8f6fd');
  [[8, 10, 4, 15], [11, 10, 9, 15], [14, 10, 16, 15]].forEach(([a, b, x, y]) => G.line(a, b, x, y, '#566c86'));
  if (kind === 'w') { G.ell(4, 4, 3, 3, '#38b764'); G.px(3, 4, '#fff'); G.px(4, 5, '#fff'); G.px(5, 4, '#fff'); }
  return G.outline();
}
function nyLarva(f = 0) {                    // 10x16 jentik menggantung di permukaan air
  const G = nyGrid(10, 16), b = '#566c86', o = f ? 1 : 0;
  G.ell(5 + o, 12, 2, 2, b); for (let y = 2; y < 11; y++) G.px(5 + (y % 4 < 2 ? o : -o) * (y > 6 ? 1 : 0), y, nyLt(b, .15));
  G.line(5, 2, 7, 0, b); G.px(3 + o, 15, '#94b0c2'); G.px(7 + o, 15, '#94b0c2');
  return G.outline();
}


// ---------- Properti adegan (skala dunia 1:1; dibuat sebelum HD → ikut dihaluskan HD otomatis) ----------
// Kunci: nyp_* (benda) — tanpa merek. Tokoh tetap HANYA sprite cast di atas.
function nyProps() {
  const P = {}, mk = (k, w, h, fn, plain) => { const G = nyGrid(w, h); fn(G); P['nyp_' + k] = plain ? G : G.outline(); };
  const bed = (G, isi) => {                                              // ranjang besi puskesmas 30x14
    G.rect(1, 2, 2, 13, '#94b0c2'); G.rect(27, 5, 28, 13, '#94b0c2');
    G.rect(2, 8, 27, 9, '#f4f4f4'); G.rect(2, 10, 27, 10, '#94b0c2'); G.rect(3, 6, 8, 7, '#e8f6fd');
    if (isi) { G.rect(8, 5, 26, 7, '#ef7d57'); G.ell(5, 5, 2, 2, '#c98b5e'); G.px(4, 5, NY_INK); G.rect(9, 4, 25, 4, '#ef7d57'); }
    else { G.rect(9, 6, 26, 7, '#73eff7'); G.rect(9, 6, 26, 6, '#a7f0f7'); }
  };
  mk('ranjang', 30, 14, G => bed(G, false)); mk('ranjang_isi', 30, 14, G => bed(G, true));
  mk('infus_kosong', 8, 24, G => { G.rect(3, 2, 3, 23, '#94b0c2'); G.rect(1, 23, 6, 23, '#566c86'); G.rect(2, 1, 5, 1, '#94b0c2'); G.px(5, 2, '#94b0c2'); });
  mk('infus', 8, 24, G => { G.rect(3, 2, 3, 23, '#94b0c2'); G.rect(1, 23, 6, 23, '#566c86'); G.rect(4, 3, 7, 8, '#e8f6fd'); G.rect(5, 6, 6, 8, '#ffcd75'); G.line(6, 9, 6, 14, '#e8f6fd'); });
  mk('dipan', 30, 10, G => { G.rect(0, 0, 1, 9, '#8b5a2b'); G.rect(28, 2, 29, 9, '#8b5a2b'); G.rect(1, 4, 28, 6, '#b86f50'); G.rect(2, 2, 27, 3, '#e8f6fd'); G.rect(3, 1, 8, 2, '#ffffff'); });
  mk('kelambu', 34, 26, G => { for (let y = 1; y < 26; y++) for (let x = 1; x < 33; x++) { const edge = x === 1 || x === 32 || y === 1; if (edge) G.px(x, y, 'rgba(232,246,253,0.7)'); else if (x % 4 === 0 || y % 4 === 0) G.px(x, y, 'rgba(232,246,253,0.22)'); } G.rect(15, 0, 18, 1, '#e8f6fd'); }, true);
  mk('spiral', 12, 6, G => { G.rect(1, 4, 10, 5, '#94b0c2'); G.ell(6, 3, 4, 1, '#38b764'); G.ell(6, 3, 2, 0, '#257179'); G.px(10, 2, '#ef7d57'); });
  mk('toples', 8, 10, G => { G.rect(1, 1, 6, 9, 'rgba(160,220,240,0.7)'); G.rect(1, 0, 6, 0, '#94b0c2'); G.ell(4, 6, 2, 1, '#e43b44'); G.px(2, 5, '#e43b44'); G.px(5, 7, '#ffcd75'); });
  mk('toples_b', 8, 10, G => { G.rect(1, 1, 6, 9, 'rgba(160,220,240,0.7)'); G.rect(1, 0, 6, 0, '#94b0c2'); G.ell(4, 5, 2, 1, '#3b5dc9'); G.px(2, 4, '#5d3fa6'); G.px(5, 6, '#73eff7'); });
  mk('rak_toples', 40, 4, G => { G.rect(0, 0, 39, 1, '#8b5a2b'); G.rect(1, 2, 2, 3, '#5d3a1a'); G.rect(37, 2, 38, 3, '#5d3a1a'); });
  const sar = (G, isi) => { G.ell(5, 4, 4, 2, '#e8f6fd'); G.ell(5, 4, 3, 1, isi ? '#566c86' : '#c2e6f7'); if (isi) [[3, 4], [5, 3], [7, 4]].forEach(([x, y]) => G.px(x, y, '#1a1c2c')); G.line(9, 3, 15, 0, '#8b5a2b'); };
  mk('saringan', 16, 7, G => sar(G, true)); mk('saringan_kosong', 16, 7, G => sar(G, false));
  mk('cacing', 8, 10, G => { G.rect(1, 2, 6, 9, 'rgba(232,246,253,0.8)'); G.rect(2, 5, 5, 8, '#b13e53'); G.rect(3, 1, 4, 1, '#ffcd75'); });
  mk('kolam', 40, 12, G => { G.rect(0, 0, 39, 11, '#8b8b8b'); G.rect(2, 1, 37, 10, '#2f6fbf'); G.rect(2, 1, 37, 2, '#5fb0e8'); [[8, 6, '#e43b44'], [20, 7, '#ef7d57'], [30, 5, '#5d3fa6']].forEach(([x, y, c]) => { G.ell(x, y, 2, 1, c); G.px(x - 3, y, c); }); });
  mk('parit', 60, 6, G => { G.rect(0, 0, 59, 5, '#6b5434'); G.rect(1, 1, 58, 4, '#3d6a6a'); G.rect(1, 1, 58, 1, '#5d8f86'); });
  mk('air_rawa', 120, 10, G => { G.rect(0, 0, 119, 9, '#2f6f6a'); G.rect(0, 0, 119, 1, '#5aa89a'); for (let x = 4; x < 120; x += 13) G.rect(x, 3, x + 4, 3, '#4d9a8c'); });
  mk('teratai', 14, 5, G => { G.ell(7, 3, 6, 1, '#38b764'); G.ell(7, 2, 2, 1, '#f4a6c8'); G.px(7, 1, '#ffffff'); });
  mk('rumput_rawa', 14, 14, G => { [[2, 13, 1, 2], [5, 13, 4, 0], [8, 13, 9, 1], [11, 13, 13, 3], [6, 13, 7, 4]].forEach(([a, b, x, y]) => G.line(a, b, x, y, '#257179')); G.rect(4, 0, 4, 2, '#8b5a2b'); G.rect(9, 1, 9, 3, '#8b5a2b'); });
  mk('bunga_rawa', 8, 14, G => { G.line(4, 13, 4, 5, '#38b764'); G.px(3, 9, '#38b764'); G.ell(4, 3, 3, 2, '#ffcd75'); G.px(4, 3, '#ef7d57'); });
  mk('anggrek', 10, 14, G => { G.line(5, 13, 5, 4, '#38b764'); G.ell(5, 3, 3, 2, '#c4a6f7'); G.ell(5, 3, 1, 1, '#5d3fa6'); G.ell(8, 7, 1, 1, '#c4a6f7'); });
  mk('katak', 8, 6, G => { G.ell(4, 3, 3, 2, '#38b764'); G.px(2, 1, '#ffffff'); G.px(5, 1, '#ffffff'); G.px(2, 1, NY_INK); G.rect(0, 5, 1, 5, '#257179'); G.rect(6, 5, 7, 5, '#257179'); });
  mk('capung', 12, 6, G => { G.rect(1, 3, 9, 3, '#41a6f6'); G.px(10, 3, '#29366f'); G.ell(5, 1, 3, 1, 'rgba(200,240,255,0.8)'); G.ell(5, 5, 3, 1, 'rgba(200,240,255,0.8)'); });
  mk('nimfa', 10, 5, G => { G.ell(5, 2, 4, 2, '#6b5434'); G.px(8, 1, '#ffcd75'); G.line(2, 4, 0, 4, '#6b5434'); G.line(7, 4, 9, 4, '#6b5434'); });
  mk('kelelawar', 14, 7, G => { G.ell(7, 3, 1, 2, '#333c57'); G.line(0, 1, 6, 3, '#333c57', 2); G.line(13, 1, 8, 3, '#333c57', 2); G.px(7, 1, '#b13e53'); });
  mk('ngengat', 8, 6, G => { G.ell(2, 3, 2, 2, '#c2a06a'); G.ell(6, 3, 2, 2, '#c2a06a'); G.rect(4, 1, 4, 5, '#6b5434'); });
  mk('kakao', 8, 10, G => { G.ell(4, 5, 3, 4, '#ef7d57'); G.line(4, 1, 4, 9, '#b13e53'); G.rect(4, 0, 4, 0, '#6b5434'); });
  mk('agas', 5, 4, G => { G.rect(1, 2, 3, 2, '#333c57'); G.ell(2, 1, 1, 0, '#c2e6f7'); });
  mk('serbuk', 3, 3, G => { G.ell(1, 1, 1, 1, '#ffcd75'); });
  mk('raket', 7, 14, G => { G.ell(3, 3, 3, 3, '#ffcd75'); G.ell(3, 3, 2, 2, 'rgba(255,255,255,0.3)'); G.rect(3, 7, 3, 13, '#333c57'); });
  mk('losion', 4, 9, G => { G.rect(0, 2, 3, 8, '#73eff7'); G.rect(1, 0, 2, 1, '#41a6f6'); G.rect(0, 5, 3, 5, '#ffffff'); });
  mk('semprot', 5, 11, G => { G.rect(0, 3, 4, 10, '#a7f070'); G.rect(1, 0, 3, 2, '#566c86'); G.rect(0, 6, 4, 7, '#ffffff'); });
  mk('kotak_obat', 8, 6, G => { G.rect(0, 0, 7, 5, '#38b764'); G.rect(1, 2, 6, 3, '#ffffff'); G.ell(4, 2, 1, 0, '#38b764'); });
  mk('bak', 20, 14, G => { G.rect(0, 0, 19, 13, '#94b0c2'); G.rect(1, 1, 18, 4, '#5fcde4'); G.rect(0, 0, 19, 0, '#c2e6f7'); });
  mk('ban', 12, 6, G => { G.ell(6, 3, 5, 2, '#333c57'); G.ell(6, 3, 3, 1, '#566c86'); });
  mk('termometer', 4, 12, G => { G.rect(1, 0, 2, 9, '#f4f4f4'); G.rect(1, 4, 2, 9, '#e43b44'); G.ell(1, 10, 1, 1, '#e43b44'); });
  mk('virus', 9, 9, G => { G.ell(4, 4, 3, 3, '#b13e53'); [[4, 0], [4, 8], [0, 4], [8, 4], [1, 1], [7, 7], [1, 7], [7, 1]].forEach(([x, y]) => G.px(x, y, '#ef7d57')); });
  mk('perisai', 10, 12, G => { G.rect(1, 0, 8, 6, '#41a6f6'); G.ell(4.5, 7, 4, 4, '#41a6f6'); G.rect(4, 2, 5, 8, '#ffffff'); G.rect(2, 4, 7, 5, '#ffffff'); });
  mk('tabung', 6, 14, G => { G.rect(1, 0, 4, 13, 'rgba(232,246,253,0.8)'); G.rect(1, 7, 4, 12, '#73eff7'); G.rect(0, 0, 5, 0, '#94b0c2'); });
  mk('kaca_pembesar', 14, 14, G => { G.ell(5, 5, 4, 4, '#ffcd75'); G.ell(5, 5, 3, 3, 'rgba(200,240,255,0.45)'); G.line(8, 8, 13, 13, '#8b5a2b', 2); });
  mk('poster_peta', 36, 22, G => { G.rect(0, 0, 35, 21, '#f4e4c1'); G.rect(0, 0, 35, 0, '#8b5a2b'); [[5, 9, 4, 2], [12, 12, 3, 2], [16, 8, 3, 3], [22, 12, 3, 1], [30, 11, 4, 3]].forEach(([x, y, rx, ry]) => G.ell(x, y, rx, ry, '#73c48f')); });
  mk('titik_merah', 3, 3, G => { G.ell(1, 1, 1, 1, '#e43b44'); });
  mk('buku_belanja', 12, 8, G => { G.rect(0, 0, 11, 7, '#ffffff'); G.rect(5, 0, 6, 7, '#94b0c2'); [2, 4, 6].forEach(y => { G.rect(1, y, 4, y, '#94b0c2'); G.rect(7, y, 10, y, '#94b0c2'); }); });
  mk('ikon', 7, 5, G => { G.rect(1, 3, 4, 3, '#566c86'); G.ell(3, 1, 2, 1, '#c2e6f7'); G.px(5, 3, '#566c86'); G.px(6, 4, '#566c86'); });
  mk('ikon_merah', 7, 5, G => { G.rect(1, 3, 4, 3, '#e43b44'); G.ell(3, 1, 2, 1, '#ffb0b0'); G.px(5, 3, '#e43b44'); G.px(6, 4, '#e43b44'); });
  // hook Bab 1: jaring makanan + ruang rawat (versi HD buatan tangan di NY_HOOK_HD)
  mk('cupang', 14, 9, G => { G.ell(8, 4, 4, 2, '#e43b44'); G.ell(3, 4, 2, 3, '#7a3bd0'); G.px(11, 3, '#ffffff'); });
  mk('burung', 10, 10, G => { G.ell(5, 5, 3, 2, '#8b5a2b'); G.ell(3, 3, 2, 2, '#5d3a1a'); G.px(1, 3, '#ffcd75'); G.rect(4, 8, 6, 8, '#6b4a32'); });
  mk('simpul', 20, 20, G => { G.ell(10, 10, 9, 9, '#f4e4c1'); });
  mk('selimut', 14, 5, G => { G.rect(0, 1, 13, 4, '#73eff7'); G.rect(0, 1, 13, 1, '#a7f0f7'); G.rect(1, 3, 12, 3, '#41a6f6'); G.rect(4, 1, 4, 4, '#ffffff'); G.rect(9, 1, 9, 4, '#ffffff'); });
  mk('sepatu', 12, 6, G => { G.rect(1, 2, 7, 4, '#29366f'); G.rect(5, 3, 11, 4, '#29366f'); G.rect(1, 5, 11, 5, '#ffffff'); G.px(3, 3, '#ffffff'); });
  mk('tirai', 64, 56, G => {                                            // tirai jendela (ukuran = jendela_buka 64x56, dipasang tepat di atasnya)
    G.rect(0, 0, 63, 2, '#8b5a2b'); G.rect(0, 0, 63, 0, '#b07a42'); G.ell(1, 1, 1, 1, '#5d3a1a'); G.ell(62, 1, 1, 1, '#5d3a1a');
    for (let x = 1; x < 63; x++) { const y1 = 8 + Math.round(Math.sin(x / 5) * 2); G.rect(x, 3, x, y1, x % 6 < 3 ? '#e8e0c8' : '#d6cba8'); }
    const drape = (x0, dir) => { for (let y = 3; y < 54; y++) { const w = 9 - Math.round(Math.max(0, y - 30) / 8) * dir * 0; for (let i = 0; i < w; i++) { const x = dir > 0 ? x0 + i : x0 - i; G.px(x, y, i % 3 === 1 ? '#c9b98a' : '#e8e0c8'); } } G.rect(dir > 0 ? x0 : x0 - 8, 32, dir > 0 ? x0 + 8 : x0, 33, '#b13e53'); };
    drape(1, 1); drape(62, -1);
  });
  // peta tampak atas
  mk('genangan', 10, 5, G => { G.ell(5, 2, 4, 2, '#5aa0d6'); G.px(3, 1, '#a8e4f0'); });
  mk('teratai_top', 5, 4, G => { G.ell(2, 2, 2, 1, '#38b764'); G.px(2, 1, '#f4a6c8'); });
  mk('rumput_top', 6, 6, G => { [[1, 5, 1, 1], [3, 5, 3, 0], [5, 5, 5, 2]].forEach(([a, b, x, y]) => G.line(a, b, x, y, '#257179')); });
  mk('kolam_top', 20, 12, G => { G.rect(0, 0, 19, 11, '#8b8b8b'); G.rect(1, 1, 18, 10, '#3f8fd0'); G.px(5, 4, '#e43b44'); G.px(12, 7, '#ef7d57'); G.px(15, 3, '#5d3fa6'); });
  mk('pos_top', 12, 10, G => { G.rect(0, 0, 11, 9, '#8b5a2b'); G.rect(1, 1, 10, 3, '#b86f50'); G.rect(5, 4, 6, 9, '#5d3a1a'); });
  return P;
}

// ---------- Peta tampak atas: benda baru versi HD buatan tangan (gaya src/sprites-hd-peta.js, kunci `${lama}_hd`) ----------
// ukuran [w, h] = ukuran lama (nyp_*), digambar ×2,5 lewat hdPainter; mesin menukar otomatis saat STORY.hd.
const NY_PETA_HD = {
  nyp_genangan: [10, 5, P => {                                   // genangan air hujan
    P.ell(12, 6, 11, 5, '#3f86c4'); P.ell(12, 6, 10, 4, '#5aa0d6'); P.ell(10, 5, 7, 2, '#7cc0ea');
    P.rect(6, 3, 4, 1, '#c8ecf8'); P.px(16, 4, '#c8ecf8'); P.ell(17, 8, 2, 1, '#3f86c4'); P.px(5, 8, '#a8e4f0');
  }, false],
  nyp_teratai_top: [5, 4, P => {                                 // daun teratai + bunga
    P.ell(6, 5, 5, 4, '#2f8a55'); P.ell(5, 4, 4, 3, '#38b764'); P.rect(6, 1, 1, 4, '#257a4a'); P.px(3, 3, '#7ae08a');
    P.ell(8, 3, 2, 1, '#f4a6c8'); P.px(8, 2, '#ffffff'); P.px(9, 3, '#e06a9a');
  }],
  nyp_rumput_top: [6, 6, P => {                                  // rumpun rumput rawa + bunga ekor kucing
    P.shadowEll(7, 13, 6, 2, 0.25);
    [[3, 14, 1, 4, '#257a4a'], [6, 14, 5, 1, '#2f8a55'], [8, 14, 9, 2, '#38b764'], [11, 14, 13, 5, '#257a4a'], [5, 14, 3, 7, '#38b764'], [10, 14, 11, 6, '#2f8a55']].forEach(([a, b, x, y, c]) => P.line(a, b, x, y, c));
    P.rect(5, 0, 2, 4, '#8b5a2b'); P.px(5, 0, '#b07a42'); P.rect(9, 1, 2, 4, '#7a4a2a'); P.px(9, 1, '#a0703c');
  }],
  nyp_kolam_top: [20, 12, P => {                                 // kolam semen ikan cupang
    P.shadow(3, 27, 47, 3, 0.3);
    P.rect(0, 0, 50, 28, '#9a9aa2'); P.noise(0, 0, 50, 28, '#9a9aa2', '#86868e', 0.18, 11);
    for (let x = 6; x < 50; x += 8) P.rect(x, 0, 1, 3, '#7a7a84'); for (let x = 2; x < 50; x += 8) P.rect(x, 25, 1, 3, '#7a7a84');
    P.rect(0, 0, 50, 1, '#c2c3c7'); P.rect(3, 3, 44, 22, '#235f9a'); P.rect(3, 3, 44, 3, '#1a4a7a');
    P.rect(4, 6, 42, 18, '#2f6fbf'); P.ell(30, 16, 14, 6, '#3f86d0'); P.rect(8, 8, 6, 1, '#7cc0ea'); P.rect(34, 20, 4, 1, '#7cc0ea');
    const ikan = (x, y, c, f) => { P.ell(x, y, 3, 1, c); P.rect(x + (f ? 3 : -5), y - 1, 2, 3, hdLite(c, 0.25)); P.px(x + (f ? -2 : 2), y - 1, '#1a1c2c'); };
    ikan(14, 13, '#e43b44', false); ikan(30, 18, '#ef7d57', true); ikan(38, 10, '#7a3bd0', false); ikan(22, 20, '#41a6f6', true);
    P.ell(41, 21, 3, 2, '#38b764'); P.px(41, 20, '#f4a6c8');
  }],
  nyp_pos_top: [12, 10, P => {                                   // pos ronda kayu, atap seng, kentongan
    P.shadow(3, 22, 27, 3, 0.3);
    for (let y = 0; y < 11; y++) { const ins = Math.max(0, Math.round((10 - y) * 0.4)); for (let x = ins; x < 30 - ins; x++) P.px(x, y, x % 4 === 0 ? '#7a7f8c' : x % 4 === 1 ? '#c2c3c7' : '#9aa0ac'); }
    P.rect(0, 10, 30, 1, '#566c86');
    P.rect(2, 11, 26, 12, '#8b5a2b'); P.rect(2, 11, 26, 2, '#5d3a1a');
    for (let y = 14; y < 23; y += 3) P.rect(3, y, 24, 1, '#a0703c');
    P.rect(2, 11, 2, 12, '#6b4220'); P.rect(26, 11, 2, 12, '#6b4220');
    P.rect(22, 12, 2, 7, '#c9a86a'); P.rect(22, 12, 1, 7, '#e0c48a'); P.px(23, 18, '#5d3a1a');
    P.rect(6, 19, 12, 2, '#c9a86a');
  }],
};

// ---------- Hook Bab 1: hewan jaring makanan + simpul, versi HD buatan tangan (×2,5; kunci `${lama}_hd`) ----------
// nyp_capung & nyp_kelelawar juga dipakai Bab 6–7: versi HD ini menggantikan hasil HD otomatis yang buram.
const NY_HOOK_HD = {
  nyp_capung: [12, 6, P => {                                     // capung: ekor biru beruas, mata hijau besar, 4 sayap bening
    const wing = 'rgba(205,240,255,0.72)', vein = '#9fd4ee';
    P.ell(15, 3, 7, 2, wing); P.ell(14, 11, 7, 2, wing); P.ell(20, 3, 5, 2, wing); P.ell(20, 11, 5, 2, wing);
    P.line(9, 3, 21, 4, vein); P.line(9, 11, 21, 10, vein);
    for (let x = 2; x <= 19; x++) P.rect(x, 7, 1, 2, x % 3 === 0 ? '#29366f' : (x < 5 ? '#3b5dc9' : '#41a6f6'));
    P.rect(2, 7, 18, 1, '#7cc6f2');
    P.ell(22, 7, 2, 2, '#257a4a'); P.px(21, 6, '#38b764');
    P.ell(26, 7, 2, 2, '#38b764'); P.ell(27, 6, 1, 1, '#a7f070'); P.px(27, 6, '#ffffff');
  }],
  nyp_kelelawar: [14, 7, P => {                                  // kelelawar terbang tampak depan: sayap bergerigi, telinga runcing
    const wingC = '#3b3450', bone = '#6b6080';
    for (let x = 0; x <= 15; x++) {
      const top = Math.round(7 - (15 - x) * 0.33), bot = 12 + Math.round(Math.abs(Math.sin((15 - x) / 15 * Math.PI * 2.5)) * 3) - (x < 2 ? 2 : 0);
      for (let y = top; y <= bot; y++) { P.px(x, y, wingC); P.px(34 - x, y, wingC); }
    }
    [[15, 8, 2, 3], [15, 8, 6, 12], [15, 8, 11, 13]].forEach(([a, b, c, d]) => { P.line(a, b, c, d, bone); P.line(34 - a, b, 34 - c, d, bone); });
    P.ell(17, 9, 3, 5, '#4a3f5c'); P.ell(17, 10, 2, 3, '#5d4a6e');
    P.ell(17, 5, 3, 3, '#5d4a6e'); P.line(15, 3, 14, 0, '#5d4a6e', 2); P.line(19, 3, 20, 0, '#5d4a6e', 2); P.px(14, 1, '#b07a9a'); P.px(20, 1, '#b07a9a');
    P.px(16, 5, '#ffcd75'); P.px(18, 5, '#ffcd75'); P.px(17, 7, '#b13e53');
  }],
  nyp_cupang: [14, 9, P => {                                     // ikan cupang: badan merah, sirip ekor kipas biru-ungu menghadap kanan
    for (let x = 0; x <= 12; x++) { const r = Math.round(3 + (12 - x) * 0.62); for (let y = 11 - r; y <= 11 + r; y++) P.px(x, y, (x + Math.abs(y - 11)) % 4 === 0 ? '#5d3fa6' : (x < 6 ? '#7a3bd0' : '#b13e53')); }
    for (let x = 12; x <= 22; x++) { const h = Math.round(3 + Math.sin((x - 12) / 10 * Math.PI) * 4); for (let y = 8 - h; y <= 8; y++) P.px(x, y, (x + y) % 3 ? '#c8452f' : '#e86a50'); }
    for (let x = 13; x <= 24; x++) { const h = Math.round(2 + Math.sin((x - 13) / 11 * Math.PI) * 5); for (let y = 14; y <= 14 + h; y++) P.px(x, y, (x + y) % 3 ? '#7a3bd0' : '#c4a6f7'); }
    P.ell(21, 11, 9, 4, '#e43b44'); P.ell(21, 10, 8, 2, '#ef7d57'); P.rect(15, 9, 12, 1, '#ffb08a');
    P.ell(29, 11, 3, 3, '#e43b44'); P.ell(30, 10, 1, 1, '#ffffff'); P.px(31, 10, '#1a1c2c'); P.px(33, 12, '#8a2030');
    P.line(23, 13, 26, 17, '#b13e53');
  }],
  nyp_burung: [10, 10, P => {                                    // burung kecil (kutilang) hinggap di ranting, menghadap kiri
    P.rect(2, 21, 22, 2, '#6b4a32'); P.rect(2, 21, 22, 1, '#8b6a4a'); P.px(20, 20, '#38b764'); P.px(21, 19, '#38b764');
    P.line(17, 13, 23, 18, '#4a3a2a', 3);
    P.ell(13, 14, 7, 5, '#8b6a4a'); P.ell(11, 16, 5, 3, '#f4e4c1'); P.px(16, 18, '#ffcd75'); P.px(17, 18, '#ffcd75');
    P.ell(15, 12, 5, 3, '#6b4a32'); P.line(12, 12, 19, 14, '#4a3a2a');
    P.ell(8, 8, 4, 4, '#8b6a4a'); P.ell(8, 6, 4, 2, '#1a1c2c'); P.px(9, 3, '#1a1c2c'); P.px(10, 2, '#1a1c2c');
    P.px(6, 8, '#ffffff'); P.px(6, 9, '#1a1c2c'); P.px(7, 9, '#1a1c2c');
    P.rect(1, 9, 3, 1, '#ffcd75'); P.px(2, 10, '#e0a030');
    P.line(11, 19, 11, 21, '#ef7d57'); P.line(14, 19, 14, 21, '#ef7d57');
  }],
  nyp_simpul: [20, 20, P => {                                    // simpul jaring makanan: lingkaran krem bertepi
    P.shadowEll(26, 27, 23, 23, 0.25);
    P.ell(25, 25, 23, 23, '#e8d4a8'); P.ell(25, 25, 21, 21, '#fff6dc'); P.ell(23, 22, 15, 14, '#fffbef');
  }],
};

// ---------- Daftar semua tekstur ----------
function nyGridToCanvas(g, px = 1) {
  const H = g.length, W = g[0].length, cv = document.createElement('canvas'); cv.width = W * px; cv.height = H * px;
  const ctx = cv.getContext('2d'); g.forEach((r, y) => r.forEach((c, x) => { if (c && c !== '.') { ctx.fillStyle = c; ctx.fillRect(x * px, y * px, px, px); } }));
  return cv;
}
function nyAllGrids() {                                     // nyamuk & jentik (grid lama, gaya 24x16 tetap)
  const out = {};
  ['betina', 'jantan', 'w'].forEach(k => { out[`ny_nyamuk_${k}_0`] = nyMosq(k, 0); out[`ny_nyamuk_${k}_1`] = nyMosq(k, 1); });
  out.ny_jentik_0 = nyLarva(0); out.ny_jentik_1 = nyLarva(1);
  return out;
}
function nyPaint(ctx, G, ox, oy, px) {
  G.g.forEach((row, y) => row.forEach((c, x) => { if (c) { ctx.fillStyle = c; ctx.fillRect(ox + x * px, oy + y * px, px, px); } }));
}
function buildNyamukTextures(scene, px = 1) {
  const all = Object.assign(nyAllGrids(), nyProps());
  Object.entries(all).forEach(([k, G]) => {
    if (scene.textures.exists(k)) return;
    const t = scene.textures.createCanvas(k, G.w * px, G.h * px); nyPaint(t.getContext(), G, 0, 0, px); t.refresh();
  });
  // tekstur kanvas: versi HD `${k}_hd` + versi lama (HD diperkecil) `${k}`; mesin menukar keduanya saat STORY.hd
  const add = (k, cv) => { if (scene.textures.exists(k)) return; const t = scene.textures.createCanvas(k, cv.width, cv.height); t.getContext().drawImage(cv, 0, 0); t.refresh(); };
  const pair = (k, hdCv, w, h) => {
    add(`${k}_hd`, hdCv);
    if (!scene.textures.exists(k)) { const t = scene.textures.createCanvas(k, w, h), c = t.getContext(); c.imageSmoothingEnabled = false; c.drawImage(hdCv, 0, 0, w, h); t.refresh(); }
  };
  if (typeof makeTokohHD === 'function') {
    // tokoh lokal: frame HD diam/jalan (detail khas) sebelum buildTokohHDTextures membuat versi polos
    Object.values(NY_CAST).forEach(c => { if (c.key !== 'andi') [0, 1, 2].forEach(f => add(`${c.key}_hd_${f}`, nyGridToCanvas(nyHDCells(c.key, f)))); });
    // pose tambahan (kunci tanpa _0 → dipakai lewat swap/prop)
    [['andi', 'sit'], ['ny_raka', 'sit'], ['ny_raka', 'tidur'], ['ny_ningsih', 'sit'], ['ny_tarno', 'sit'], ['ny_yuli', 'sit']].forEach(([k, p]) => {
      const name = `${k === 'andi' ? 'ny_andi' : k}_${p}`;
      pair(name, nyGridToCanvas(nyHDPose(k, p)), 12, 16);
    });
  }
  if (typeof makePortrait === 'function' && typeof pxTexture === 'function')
    Object.keys(NY_CAST).forEach(k => Object.keys(NY_FACE_MAP).forEach(ex => { const f = nyFaceData(k, ex); pxTexture(scene, `ny_${k}_face_${ex}`, f.rows, { ...PALETTE, ...f.colors }); }));
  if (typeof hdPainter === 'function')
    Object.entries({ ...NY_PETA_HD, ...NY_HOOK_HD }).forEach(([k, [w, h, draw, outline]]) => {
      if (scene.textures.exists(`${k}_hd`)) return;
      const P = hdPainter(HDK(w), HDK(h)); draw(P); if (outline !== false) P.outline(); P.toTexture(scene, `${k}_hd`);
    });
  // alias nyamuk terbang + animasi
  const alias = (k, src) => { if (scene.textures.exists(k) || !scene.textures.exists(src)) return; const s = scene.textures.get(src).getSourceImage(), c = scene.textures.createCanvas(k, s.width, s.height); c.getContext().drawImage(s, 0, 0); c.refresh(); };
  ['betina', 'jantan', 'w'].forEach(k => alias(`ny_nyamuk_${k}_2`, `ny_nyamuk_${k}_0`));
  const anim = (key, frames, rate) => { if (!scene.anims.exists(key)) scene.anims.create({ key, frames: frames.map(f => ({ key: f })), frameRate: rate, repeat: -1 }); };
  ['betina', 'jantan', 'w'].forEach(k => { anim(`ny_nyamuk_${k}`, [`ny_nyamuk_${k}_0`, `ny_nyamuk_${k}_1`], 18); anim(`ny_nyamuk_${k}_walk`, [`ny_nyamuk_${k}_0`, `ny_nyamuk_${k}_1`], 18); });
  anim('ny_jentik', ['ny_jentik_0', 'ny_jentik_1'], 3);
}
if (typeof module !== 'undefined') module.exports = { NY_CAST, NY_PAL, nyAllGrids, buildNyamukTextures };
