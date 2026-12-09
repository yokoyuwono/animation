// ============================================================
//  SPRITE "ANDAIKAN SEMUA NYAMUK HILANG" (stories/tanpa-nyamuk.js)
//  Cast: Andi (kostum Rawa Indah), Raka, Bu Ningsih, Pak Tarno, Bidan Yuli, nyamuk & jentik.
//  Side view besar (grid 40x64, HD buatan tangan): diam, jalan A/B/C, lari, duduk.
//  Wajah 24x24: senang, kaget, sedih/gatal, pusing. Peta tampak atas 14x14.
//  Kunci tekstur: ny_<tokoh>_<pose>, ny_<tokoh>_face_<ekspresi>, ny_<tokoh>_top, ny_nyamuk_*, ny_jentik_*.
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

// ---------- Data tokoh ----------
// h = tinggi badan (piksel grid 64 = dewasa 60); warna: S kulit, H rambut, T atas, B bawah, A aksen
const NY_CAST = {
  andi:   { nama: 'Andi',       umur: 'penjelajah', h: 54, S: '#e0a47a', H: '#1a1c2c', T: '#5d3fa6', B: '#333c57', A: '#ef7d57',
            hair: 'spiky', top: 'hoodie', extra: ['goggles', 'syal', 'senter'], note: 'Kostum Rawa Indah: hoodie ungu, syal oranye, kacamata selam, sepatu bot karet, senter' },
  raka:   { nama: 'Raka',       umur: '9 th', h: 40, S: '#c98b5e', H: '#1a1c2c', T: '#73eff7', B: '#41a6f6', A: '#ffcd75',
            hair: 'short', top: 'piyama', extra: ['bentol'], note: 'Piyama bintang biru muda, bentol merah di lengan/pipi' },
  ningsih:{ nama: 'Bu Ningsih', umur: 'ibu, kader jumantik', h: 56, S: '#b5774f', H: '#257179', T: '#ef7d57', B: '#5d275d', A: '#ffcd75',
            hair: 'jilbab', top: 'rompi', extra: ['senter'], note: 'Jilbab teal, rompi kader oranye, rok panjang, senter jentik' },
  tarno:  { nama: 'Pak Tarno',  umur: 'peternak cupang', h: 58, S: '#9e6440', H: '#566c86', T: '#a7f070', B: '#4a4f5c', A: '#c2a06a',
            hair: 'topi', top: 'kaos', extra: ['saringan', 'kumis'], note: 'Topi caping cokelat, kaos hijau, celana digulung, saringan jentik' },
  yuli:   { nama: 'Bidan Yuli', umur: 'puskesmas', h: 57, S: '#d69a72', H: '#f4f4f4', T: '#f4f4f4', B: '#41a6f6', A: '#38b764',
            hair: 'jilbab', top: 'seragam', extra: ['stetoskop'], note: 'Jilbab putih, seragam putih kerah hijau, celana biru, stetoskop' },
};

// ---------- Tokoh tampak samping (40x64, menghadap kanan) ----------
// pose: idle | walk0 | walk1 | walk2 | run | sit
function nyBody(key, pose) {
  const c = NY_CAST[key], G = nyGrid(40, 64);
  const s = c.h / 58;                       // skala tubuh (Raka lebih kecil)
  const foot = 61, headR = Math.round(7 * (key === 'raka' ? 1.05 : 1));
  const legL = Math.round(20 * s), torso = Math.round(18 * s);
  const sit = pose === 'sit', run = pose === 'run';
  const hipY = sit ? foot - 10 : foot - legL, shY = hipY - torso;
  const lean = run ? 3 : 0, cx = 19;
  const hy = shY - headR - 1;
  // kaki: [depan, belakang] offset x di telapak
  const step = { idle: [0, 0], walk0: [4, -4], walk1: [0, 0], walk2: [-4, 4], run: [8, -7], sit: [0, 0] }[pose];
  const shoe = c.extra.includes('syal') ? '#2b2a36' : nyDk(c.B, 0.5);
  const leg = (dx, col) => {
    if (sit) { G.rect(cx - 2, hipY, cx + 9, hipY + 3, col); G.rect(cx + 7, hipY + 3, cx + 9, foot - 2, col); G.rect(cx + 7, foot - 1, cx + 12, foot, shoe); return; }
    const kx = cx + dx * 0.6 + (run && dx > 0 ? 3 : 0), ky = hipY + legL / 2 - (run && dx > 0 ? 3 : 0);
    G.line(cx - 1, hipY, kx - 1, ky, col, 4); G.line(kx - 1, ky, cx + dx - 1, foot - 2, col, 4);
    G.rect(cx + dx - 2, foot - 1, cx + dx + 4, foot, shoe);
  };
  const longSkirt = key === 'ningsih';
  leg(step[1], nyDk(c.B, 0.2));
  if (longSkirt && !sit) G.rect(cx - 5, hipY - 1, cx + 5, foot - 4, c.B), G.rect(cx - 5, hipY - 1, cx - 5, foot - 4, nyLt(c.B, .2));
  leg(step[0], c.B);
  if (key === 'tarno' && !sit) G.rect(cx + step[0] - 2, foot - 6, cx + step[0] + 2, foot - 2, c.S); // celana digulung
  // badan
  const tx = cx - 6 + lean;
  G.shade(tx, shY, tx + 11, hipY + 1, c.T);
  if (c.top === 'piyama') [[2, 3], [7, 8], [4, 12], [9, 14]].forEach(([x, y]) => y + shY < hipY && G.px(tx + x, shY + y, c.A));
  if (c.top === 'rompi') { G.rect(tx, shY, tx + 2, hipY, '#f4f4f4'); G.rect(tx + 5, shY + 3, tx + 11, shY + 4, '#ffcd75'); G.rect(tx + 5, hipY - 4, tx + 11, hipY - 3, '#ffcd75'); }
  if (c.top === 'seragam') { G.rect(tx + 4, shY, tx + 9, shY + 2, c.A); G.rect(tx + 7, shY + 6, tx + 9, shY + 8, '#b13e53'); G.px(tx + 8, shY + 5, '#b13e53'); G.px(tx + 8, shY + 9, '#b13e53'); }
  if (c.top === 'hoodie') { G.rect(tx + 3, hipY - 5, tx + 9, hipY - 2, nyDk(c.T, .2)); G.rect(tx - 1, shY - 1, tx + 3, shY + 3, nyDk(c.T, .15)); }
  if (c.top === 'kaos') G.rect(tx + 2, shY + 1, tx + 9, shY + 1, nyDk(c.T, .2));
  // kepala
  const hx = cx + lean + 1;
  G.ell(hx, hy, headR, headR, c.S);
  G.rect(hx - 1, hy + headR - 1, hx + 2, shY, c.S);                    // leher
  if (c.hair === 'spiky') { G.ell(hx - 1, hy - 3, headR, headR - 3, c.H); for (let i = -6; i <= 4; i += 3) G.px(hx + i, hy - headR - 1, c.H); }
  if (c.hair === 'short') G.ell(hx - 1, hy - 3, headR, headR - 3, c.H), G.px(hx + 6, hy - 6, c.H);
  if (c.hair === 'jilbab') { G.ell(hx - 1, hy, headR + 2, headR + 2, c.H); G.ell(hx + 2, hy + 1, headR - 2, headR - 2, c.S); G.rect(hx - 8, hy + 3, hx + 3, shY + 5, c.H); }
  if (c.hair === 'topi') { G.ell(hx - 1, hy - 3, headR, headR - 4, c.H); G.rect(hx - 12, hy - 5, hx + 10, hy - 4, c.A); G.ell(hx - 1, hy - 8, 5, 3, nyDk(c.A, .15)); }
  // wajah (samping)
  G.px(hx + 4, hy, NY_INK); G.px(hx + 4, hy - 1, NY_INK); G.px(hx + 5, hy - 1, '#ffffff');
  G.px(hx + 7, hy + 1, nyDk(c.S, .25));
  G.rect(hx + 3, hy + 4, hx + 5, hy + 4, run ? NY_INK : nyDk(c.S, .45));
  G.px(hx + 2, hy + 2, nyMix(c.S, '#b13e53', .35));
  if (c.extra.includes('kumis')) G.rect(hx + 3, hy + 3, hx + 6, hy + 3, '#333c57');
  if (c.extra.includes('goggles')) { G.rect(hx - 6, hy - 5, hx + 6, hy - 4, NY_INK); G.rect(hx + 1, hy - 7, hx + 6, hy - 4, '#73eff7'); G.px(hx + 2, hy - 6, '#ffffff'); }
  if (c.extra.includes('syal')) { G.rect(hx - 4, shY - 1, hx + 4, shY + 1, c.A); G.line(hx - 4, shY, hx - 8 - (run ? 4 : 0), shY + 6 - (run ? 4 : 0), c.A, 2); }
  if (c.extra.includes('bentol')) { G.px(hx + 1, hy + 2, '#b13e53'); }
  if (c.extra.includes('stetoskop')) { G.line(tx + 3, shY + 1, tx + 5, shY + 9, '#566c86'); G.ell(tx + 5, shY + 10, 1, 1, '#94b0c2'); }
  // lengan & benda di tangan
  const swing = { idle: 0, walk0: -4, walk1: 0, walk2: 4, run: 7, sit: 3 }[pose];
  const ax = tx + 6, ay = shY + 2, hdx = ax + swing, hdy = ay + Math.round(13 * s) - Math.abs(swing) / 2 - (run ? 4 : 0);
  G.line(ax, ay, hdx, hdy, nyDk(c.T, 0.12), 3); G.rect(hdx, hdy + 2, hdx + 2, hdy + 3, c.S);
  if (c.extra.includes('bentol')) G.px(hdx + 1, hdy + 2, '#b13e53');
  if (c.extra.includes('senter')) { G.rect(hdx + 1, hdy + 1, hdx + 5, hdy + 2, '#566c86'); G.px(hdx + 6, hdy + 1, '#ffcd75'); G.px(hdx + 6, hdy + 2, '#ffcd75'); }
  if (c.extra.includes('saringan')) { G.line(hdx + 1, hdy + 2, hdx + 7, hdy - 6, '#8b5a2b'); G.ell(hdx + 9, hdy - 8, 3, 3, '#c2c3c7'); G.ell(hdx + 9, hdy - 8, 2, 2, '#e8eef4'); }
  if (sit) G.rect(cx - 8, hipY + 4, cx + 12, hipY + 5, '#8b5a2b'), G.rect(cx - 7, hipY + 6, cx - 6, foot, '#5c3a1e'), G.rect(cx + 10, hipY + 6, cx + 11, foot, '#5c3a1e');
  return G.outline();
}

// ---------- Wajah depan 24x24 ----------
// ekspresi: senang | kaget | gatal (sedih) | pusing
function nyFace(key, ex) {
  const c = NY_CAST[key], G = nyGrid(24, 24);
  if (c.hair === 'jilbab') G.ell(12, 12, 11, 11, c.H);
  G.ell(12, 13, 8, 9, c.S); G.rect(5, 13, 6, 15, nyDk(c.S, .12));
  if (c.hair === 'spiky' || c.hair === 'short') { G.ell(12, 6, 9, 4, c.H); if (c.hair === 'spiky') [4, 8, 12, 16, 20].forEach(x => G.px(x, 1, c.H)); }
  if (c.hair === 'topi') { G.ell(12, 6, 8, 3, c.H); G.rect(0, 5, 23, 6, c.A); G.ell(12, 3, 6, 2, nyDk(c.A, .15)); }
  if (c.hair === 'jilbab') G.rect(4, 4, 19, 5, c.H);
  const eye = (x) => {
    if (ex === 'senang') { G.px(x - 1, 12, NY_INK); G.px(x, 11, NY_INK); G.px(x + 1, 12, NY_INK); }
    else if (ex === 'kaget') { G.rect(x - 1, 10, x + 1, 13, '#ffffff'); G.rect(x, 11, x, 12, NY_INK); }
    else if (ex === 'gatal') { G.rect(x - 1, 12, x + 1, 13, NY_INK); G.px(x + (x < 12 ? -1 : 1), 10, NY_INK); G.px(x, 11, NY_INK); }
    else { G.px(x - 1, 11, NY_INK); G.px(x + 1, 13, NY_INK); G.px(x, 12, NY_INK); G.px(x + 1, 11, NY_INK); G.px(x - 1, 13, NY_INK); }
  };
  eye(9); eye(15);
  if (ex === 'senang') { G.rect(9, 17, 15, 17, NY_INK); G.rect(10, 18, 14, 18, '#b13e53'); G.px(6, 15, '#ef7d57'); G.px(18, 15, '#ef7d57'); }
  if (ex === 'kaget') G.ell(12, 18, 2, 2, NY_INK);
  if (ex === 'gatal') { G.rect(10, 18, 14, 18, NY_INK); G.px(9, 19, NY_INK); G.px(15, 19, NY_INK); G.px(17, 16, '#b13e53'); G.px(7, 17, '#b13e53'); G.px(19, 12, '#73eff7'); G.px(19, 13, '#73eff7'); }
  if (ex === 'pusing') { G.line(9, 18, 15, 17, NY_INK); [[3, 3], [20, 2], [21, 8]].forEach(([x, y]) => G.px(x, y, '#ffcd75')); }
  if (c.extra.includes('kumis')) G.rect(9, 16, 15, 16, '#333c57');
  if (c.extra.includes('goggles')) { G.rect(4, 6, 20, 6, NY_INK); G.rect(6, 4, 11, 7, '#73eff7'); G.rect(13, 4, 18, 7, '#73eff7'); G.px(7, 5, '#fff'); G.px(14, 5, '#fff'); }
  if (c.extra.includes('bentol')) G.px(17, 14, '#b13e53');
  if (c.extra.includes('syal')) G.rect(6, 22, 18, 23, c.A);
  else G.rect(7, 22, 17, 23, c.T);
  return G.outline();
}

// ---------- Tampak atas 14x14 (peta) ----------
function nyTop(key, f = 0) {
  const c = NY_CAST[key], G = nyGrid(14, 14);
  G.ell(7, 8, 4, 3, c.T);                                              // bahu
  G.rect(3 + (f ? 1 : 0), 10, 4 + (f ? 1 : 0), 12, c.S); G.rect(9 - (f ? 1 : 0), 10, 10 - (f ? 1 : 0), 12, c.S);
  if (c.hair === 'topi') G.ell(7, 6, 5, 4, c.A), G.ell(7, 6, 2, 2, nyDk(c.A, .2));
  else G.ell(7, 6, 3, 3, c.H);
  if (c.extra.includes('syal')) G.rect(4, 8, 10, 8, c.A);
  if (c.extra.includes('goggles')) G.rect(5, 4, 9, 4, '#73eff7');
  if (c.top === 'rompi') G.rect(4, 9, 10, 9, '#ffcd75');
  return G.outline();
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

// ---------- Daftar semua tekstur ----------
const NY_POSES = ['idle', 'walk0', 'walk1', 'walk2', 'run', 'sit'];
const NY_FACES = ['senang', 'kaget', 'gatal', 'pusing'];
function nyAllGrids() {
  const out = {};
  Object.keys(NY_CAST).forEach(k => {
    NY_POSES.forEach(p => out[`ny_${k}_${p}`] = nyBody(k, p));
    NY_FACES.forEach(e => out[`ny_${k}_face_${e}`] = nyFace(k, e));
    out[`ny_${k}_top`] = nyTop(k, 0); out[`ny_${k}_top_1`] = nyTop(k, 1);
  });
  ['betina', 'jantan', 'w'].forEach(k => { out[`ny_nyamuk_${k}_0`] = nyMosq(k, 0); out[`ny_nyamuk_${k}_1`] = nyMosq(k, 1); });
  out.ny_jentik_0 = nyLarva(0); out.ny_jentik_1 = nyLarva(1);
  return out;
}
function nyPaint(ctx, G, ox, oy, px) {
  G.g.forEach((row, y) => row.forEach((c, x) => { if (c) { ctx.fillStyle = c; ctx.fillRect(ox + x * px, oy + y * px, px, px); } }));
}
function buildNyamukTextures(scene, px = 1) {
  const all = nyAllGrids();
  Object.entries(all).forEach(([k, G]) => {
    if (scene.textures.exists(k)) return;
    const t = scene.textures.createCanvas(k, G.w * px, G.h * px); nyPaint(t.getContext(), G, 0, 0, px); t.refresh();
  });
  const anim = (key, frames, rate) => { if (!scene.anims.exists(key)) scene.anims.create({ key, frames: frames.map(f => ({ key: f })), frameRate: rate, repeat: -1 }); };
  Object.keys(NY_CAST).forEach(k => { anim(`ny_${k}_walk`, ['walk0', 'walk1', 'walk2', 'walk1'].map(p => `ny_${k}_${p}`), 7); anim(`ny_${k}_topwalk`, [`ny_${k}_top`, `ny_${k}_top_1`], 4); });
  ['betina', 'jantan', 'w'].forEach(k => anim(`ny_nyamuk_${k}`, [`ny_nyamuk_${k}_0`, `ny_nyamuk_${k}_1`], 18));
  anim('ny_jentik', ['ny_jentik_0', 'ny_jentik_1'], 3);
}
if (typeof module !== 'undefined') module.exports = { NY_CAST, NY_PAL, nyAllGrids, buildNyamukTextures };
