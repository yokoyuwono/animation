// ============================================================
//  PETA HD — bangunan, kendaraan & pohon tampak atas (¾) versi detail.
//  Ukuran = ukuran lama × 2,5; dipakai dengan skala 0.4 (sama seperti tokoh HD),
//  jadi letak & ukuran di peta tidak berubah, hanya pikselnya lebih rapat.
//  Kunci tekstur: `${kunci_lama}_hd`. Butuh hdMix/hdDark/hdLite dari sprites-hd.js.
// ============================================================

const HDK = v => Math.round(v * 2.5);
const HD_OUT = '#1a1c2c';

function hdPainter(W, H) {
  const g = Array.from({ length: H }, () => Array(W).fill(null));
  const sh = Array.from({ length: H }, () => Array(W).fill(0));          // bayangan (alfa)
  const P = {
    W, H, g,
    px(x, y, c) { x = Math.round(x); y = Math.round(y); if (c && y >= 0 && y < H && x >= 0 && x < W) g[y][x] = c; },
    rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P.px(x + i, y + j, c); },
    ell(cx, cy, rx, ry, c) { for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) if ((x * x) / (rx * rx + 0.4) + (y * y) / (ry * ry + 0.4) <= 1) P.px(cx + x, cy + y, c); },
    line(x0, y0, x1, y1, c, t = 1) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) P.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t, t, c); },
    get(x, y) { return (g[y] || [])[x] || null; },
    shadow(x, y, w, h, a = 0.28) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (Y >= 0 && Y < H && X >= 0 && X < W) sh[Y][X] = Math.max(sh[Y][X], a); } },
    shadowEll(cx, cy, rx, ry, a = 0.28) { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1) P.shadow(cx + x, cy + y, 1, 1, a); },
    noise(x, y, w, h, base, alt, dens = 0.12, seed = 1) { const r = mapRand(seed); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (P.get(x + i, y + j) === base && r() < dens) P.px(x + i, y + j, alt); },
    outline(c = HD_OUT) {
      const add = [];
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (g[y][x]) continue;
        if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const v = P.get(x + dx, y + dy); return v && v !== c; })) add.push([x, y]);
      }
      add.forEach(([x, y]) => { g[y][x] = c; });
    },
    toTexture(scene, key) {
      if (scene.textures.exists(key)) return;
      const tex = scene.textures.createCanvas(key, W, H), ctx = tex.getContext();
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (g[y][x]) { ctx.fillStyle = g[y][x]; ctx.fillRect(x, y, 1, 1); }
        else if (sh[y][x]) { ctx.fillStyle = `rgba(20,16,40,${sh[y][x]})`; ctx.fillRect(x, y, 1, 1); }
      }
      tex.refresh();
    },
  };
  return P;
}

// ---------- unsur bangunan ----------
function hdWindow(P, x, y, w, h, o = {}) {
  const fr = o.frame || '#4a3f5c', gl = o.lit ? '#ffd86b' : (o.glass || '#7fc8f8');
  P.rect(x, y, w, h, fr);
  P.rect(x + 1, y + 1, w - 2, h - 2, gl);
  P.rect(x + 1, y + 1, w - 2, 1, hdLite(gl, 0.45));                                         // pantulan atas
  if (!o.lit) for (let i = 0; i < Math.min(w, h) - 3; i++) P.px(x + 2 + i, y + h - 3 - i, hdLite(gl, 0.55));   // kilau diagonal
  if (w >= 6) P.rect(x + Math.floor(w / 2), y + 1, 1, h - 2, fr);                           // kusen tengah
  if (h >= 7) P.rect(x + 1, y + Math.floor(h / 2), w - 2, 1, fr);
  if (o.curtain) { P.rect(x + 1, y + 1, 2, h - 2, o.curtain); P.rect(x + w - 3, y + 1, 2, h - 2, o.curtain); P.px(x + 2, y + h - 2, hdDark(o.curtain, 0.25)); }
  if (o.lit) P.rect(x + 1, y + h - 3, w - 2, 1, hdDark(gl, 0.12));
  P.rect(x - 1, y + h, w + 2, 1, o.sill || '#e8e0cc');                                       // ambang
}
function hdDoor(P, x, y, w, h, col = '#8b5a2b') {
  P.rect(x, y, w, h, hdDark(col, 0.35));
  P.rect(x + 1, y + 1, w - 2, h - 1, col);
  P.rect(x + 2, y + 2, w - 4, Math.floor(h / 2) - 2, hdDark(col, 0.15));
  P.rect(x + 2, y + Math.floor(h / 2) + 1, w - 4, Math.floor(h / 2) - 2, hdDark(col, 0.15));
  P.rect(x + 1, y + 1, 1, h - 1, hdLite(col, 0.18));
  P.px(x + w - 3, y + Math.floor(h / 2) + 1, '#ffcd75');                                      // gagang
  P.rect(x - 1, y + h, w + 2, 1, '#a8a8a8');                                                  // anak tangga
}
function hdBush(P, x, y, s = 1) {
  P.ell(x, y, 3 * s, 2 * s, '#2f8a55'); P.ell(x - 1, y - 1, 2 * s, 1 * s + 1, '#38b764'); P.px(x - 2, y - 2, '#7ae08a'); P.px(x + 1, y - 1, '#ff77a8');
}
// atap ¾ (trapesium) bergenteng + dinding berplester
function hdGedung(scene, key, w, h, roof, wall, o, extra) {
  const W = HDK(w), H = HDK(h), P = hdPainter(W, H), rh = Math.round(H * 0.45);
  const R2 = hdDark(roof, 0.25), R3 = hdDark(roof, 0.45), RL = hdLite(roof, 0.2);
  P.shadow(4, H - 3, W - 4, 3, 0.3);
  // dinding
  const wx = 2, wy = rh, ww = W - 4, wh = H - rh - 3;
  P.rect(wx, wy, ww, wh, wall);
  P.noise(wx, wy, ww, wh, wall, hdDark(wall, 0.06), 0.1, W + H);
  P.rect(wx + ww - 3, wy, 3, wh, hdDark(wall, 0.12));
  P.rect(wx, wy, ww, 3, hdDark(wall, 0.28)); P.rect(wx, wy + 3, ww, 1, hdDark(wall, 0.12));   // bayang di bawah atap
  P.rect(wx, wy + wh - 2, ww, 2, o.base || '#8a8f99'); P.rect(wx, wy + wh - 2, ww, 1, hdLite(o.base || '#8a8f99', 0.25));
  // atap
  for (let y = 0; y < rh; y++) {
    const ins = Math.max(0, Math.round((rh - 1 - y) * 0.6)), x0 = ins, x1 = W - 1 - ins;
    for (let x = x0; x <= x1; x++) {
      let c = roof;
      if (o.roofStyle === 'seng') c = (x % 4 === 0) ? R2 : (x % 4 === 1 ? RL : roof);
      else if (y % 3 === 2) c = R2;
      else if ((x + (Math.floor(y / 3) % 2) * 3) % 6 === 0) c = R2;
      if (x - x0 < 2) c = RL; if (x1 - x < 2) c = R3;
      if (y === 0) c = RL;
      P.px(x, y, c);
    }
  }
  for (let x = 4; x < W * 0.4; x++) for (let y = 1; y < rh * 0.5; y++) if (P.get(x, y) === roof && (x + y) % 5 === 0) P.px(x, y, RL);   // kilau atap
  P.rect(0, rh - 1, W, 1, R3); P.rect(0, rh - 2, W, 1, hdDark(roof, 0.1));                  // lis atap
  if (extra) extra(P, { W, H, rh, wx, wy, ww, wh, roof });
  P.outline();
  P.toTexture(scene, `${key}_hd`);
}

function buildPetaHDTextures(scene) {
  if (typeof hdMix !== 'function') return;
  // ---------- rumah kecil ----------
  ['#b13e53', '#3b5dc9', '#7a3b8f', '#ef7d57'].forEach((roof, i) => {
    const W = HDK(13), H = HDK(12), P = hdPainter(W, H), R2 = hdDark(roof, 0.25), R3 = hdDark(roof, 0.45), RL = hdLite(roof, 0.22);
    P.shadow(4, H - 3, W - 4, 3, 0.3);
    const wall = ['#f4e4c1', '#e8eef4', '#f2e0e8', '#f4ecd0'][i];
    P.rect(2, 15, W - 4, H - 18, wall); P.noise(2, 15, W - 4, H - 18, wall, hdDark(wall, 0.06), 0.1, 7 + i);
    P.rect(W - 5, 15, 3, H - 18, hdDark(wall, 0.12)); P.rect(2, 15, W - 4, 2, hdDark(wall, 0.28));
    P.rect(2, H - 5, W - 4, 2, '#8a8f99'); P.rect(2, H - 5, W - 4, 1, '#b8bcc4');
    for (let y = 0; y < 15; y++) {                                                         // atap pelana segitiga
      const half = Math.min(Math.floor(W / 2), Math.round(1 + y * 1.2)), cx = Math.floor(W / 2);
      for (let x = cx - half; x <= cx + half; x++) {
        let c = y % 3 === 2 ? R2 : ((x + (Math.floor(y / 3) % 2) * 2) % 4 === 0 ? R2 : roof);
        if (x > cx) c = c === roof ? hdDark(roof, 0.12) : R3;
        if (x === cx) c = RL;
        P.px(x, y, c);
      }
    }
    P.rect(0, 14, W, 1, R3);
    P.rect(Math.floor(W / 2) - 2, 5, 4, 4, '#f4f4f4'); P.rect(Math.floor(W / 2) - 1, 6, 2, 2, hdDark(roof, 0.5));   // lubang angin
    hdWindow(P, 4, 18, 7, 6, { curtain: ['#ffcd75', '#ff77a8', '#73eff7', '#a7f070'][i] });
    hdWindow(P, W - 11, 18, 7, 6, { curtain: ['#ffcd75', '#ff77a8', '#73eff7', '#a7f070'][i] });
    hdDoor(P, Math.floor(W / 2) - 3, 18, 6, H - 23, ['#8b5a2b', '#5d3a1a', '#a0703c', '#7a4a2a'][i]);
    hdBush(P, 4, H - 5); hdBush(P, W - 5, H - 5);
    P.outline(); P.toTexture(scene, `rumah_top_${i}_hd`);
  });

  // ---------- pohon ----------
  {
    const W = HDK(10), H = HDK(11), P = hdPainter(W, H);
    P.shadowEll(14, H - 3, 9, 2, 0.3);
    P.rect(10, 17, 5, 9, '#5d3a1a'); P.rect(10, 17, 2, 9, '#8b5a2b'); P.px(12, 21, '#3b2a1a');
    [[12, 12, 10, 9, '#1f6a40'], [8, 10, 6, 6, '#257a4a'], [16, 9, 7, 6, '#257a4a'], [11, 7, 7, 6, '#2f8a55']].forEach(([x, y, rx, ry, c]) => P.ell(x, y, rx, ry, c));
    [[9, 7, 4, 3, '#38b764'], [15, 6, 4, 3, '#38b764'], [11, 4, 4, 3, '#4cc46a']].forEach(([x, y, rx, ry, c]) => P.ell(x, y, rx, ry, c));
    const r = mapRand(5); for (let i = 0; i < 30; i++) { const x = 3 + Math.floor(r() * 19), y = 2 + Math.floor(r() * 17), v = P.get(x, y); if (v && v !== '#5d3a1a') P.px(x, y, r() < 0.5 ? '#7ae08a' : '#1f6a40'); }
    P.px(8, 3, '#b6f2a8'); P.px(9, 3, '#b6f2a8'); P.px(14, 2, '#b6f2a8');
    P.outline(); P.toTexture(scene, 'pohon_top_hd');
  }
  // ---------- tenda ----------
  {
    const W = HDK(12), H = HDK(9), P = hdPainter(W, H), cx = 15;
    P.shadow(4, H - 3, W - 4, 3, 0.3);
    for (let y = 2; y < 20; y++) { const half = Math.round((y - 1) * 0.8); for (let x = cx - half; x <= cx + half; x++) P.px(x, y, x < cx ? '#4a6fd8' : x === cx ? '#7a9af0' : '#3b5dc9'); }
    for (let y = 6; y < 20; y += 4) { const half = Math.round((y - 1) * 0.8); P.px(cx - half, y, '#29366f'); P.px(cx + half, y, '#29366f'); }
    for (let y = 9; y < 20; y++) { const half = Math.round((y - 9) * 0.45); P.rect(cx - half, y, half * 2 + 1, 1, '#1a1c2c'); }
    P.rect(cx, 0, 1, 3, '#c2c3c7'); P.rect(cx + 1, 0, 3, 2, '#e43b44');
    P.rect(1, 19, W - 2, 1, '#29366f');
    P.outline(); P.toTexture(scene, 'tenda_top_hd');
  }

  // ---------- gedung-gedung ----------
  hdGedung(scene, 'sekolah_top', 42, 22, '#b13e53', '#f4e4c1', {}, (P, d) => {
    for (let x = 8; x < d.W - 12; x += 14) if (x < 42 || x > 60) hdWindow(P, x, d.rh + 6, 9, 9, {});
    hdDoor(P, 46, d.rh + 8, 13, d.wh - 10, '#8b5a2b'); P.rect(45, d.rh + 4, 15, 3, '#29366f'); P.rect(46, d.rh + 5, 13, 1, '#f4f4f4');   // papan nama
    P.rect(d.W - 4, 0, 1, 26, '#c2c3c7'); P.rect(d.W - 11, 0, 7, 4, '#e43b44'); P.rect(d.W - 11, 4, 7, 4, '#f4f4f4');                       // bendera
    hdBush(P, 6, d.H - 5); hdBush(P, 70, d.H - 5); hdBush(P, 90, d.H - 5);
  });
  ['on', 'off'].forEach(st => hdGedung(scene, `dapur_top_${st}`, 28, 18, st === 'on' ? '#ef7d57' : '#6f6f70', st === 'on' ? '#f4f4f4' : '#a8a8a8', {}, (P, d) => {
    P.rect(50, 0, 7, d.rh - 2, '#7a4a2a'); P.rect(50, 0, 2, d.rh - 2, '#a0703c'); P.rect(49, 0, 9, 2, '#5d3a1a');   // cerobong
    if (st === 'on') { P.ell(55, -1, 2, 1, '#e4e4e4'); }
    hdWindow(P, 8, d.rh + 6, 10, 8, { lit: st === 'on', glass: '#565c6e' }); hdWindow(P, 51, d.rh + 6, 10, 8, { lit: st === 'on', glass: '#565c6e' });
    hdDoor(P, 28, d.rh + 6, 14, d.wh - 8, '#8b5a2b');
    if (st === 'off') { P.line(27, d.rh + 6, 42, d.H - 5, '#e43b44', 2); P.line(42, d.rh + 6, 27, d.H - 5, '#e43b44', 2); }
    else { P.rect(26, d.rh + 3, 18, 2, '#ffcd75'); }
  }));
  hdGedung(scene, 'kos_top', 30, 22, '#3b5dc9', '#f4e4c1', {}, (P, d) => {
    for (let r = 0; r < 2; r++) for (let x = 6; x < d.W - 8; x += 15) if (!(r === 1 && x > 30 && x < 45)) { const lit = (x + r) % 3 === 0; hdWindow(P, x, d.rh + 5 + r * 13, 9, 8, { lit, curtain: lit ? null : (r ? '#ff77a8' : '#ffcd75') }); }
    P.rect(4, d.rh + 15, d.W - 8, 2, '#c9b48a');                                              // balkon
    hdDoor(P, 32, d.H - 15, 10, 11, '#5d3a1a');
  });
  hdGedung(scene, 'mall_top', 44, 22, '#7a3b8f', '#c2c3c7', {}, (P, d) => {
    for (let x = 4; x < d.W - 4; x += 9) hdWindow(P, x, d.rh + 4, 8, 12, { glass: '#5fcde4' });
    P.rect(36, d.rh + 19, 38, d.wh - 21, '#29366f'); for (let x = 38; x < 72; x += 6) P.rect(x, d.rh + 20, 5, d.wh - 22, '#8fd8f0');   // pintu kaca
    P.rect(38, d.rh + 20, 34, 1, '#d8f4ff');
    P.rect(20, 2, 70, 6, '#ffcd75'); P.rect(20, 2, 70, 1, '#fff3b0'); for (let x = 24; x < 86; x += 6) P.rect(x, 4, 3, 2, '#b13e53');   // papan nama
  });
  hdGedung(scene, 'bank_top', 30, 22, '#257179', '#f4f4f4', {}, (P, d) => {
    for (let x = 7; x < d.W - 6; x += 12) { P.rect(x, d.rh + 4, 5, d.wh - 6, '#dcdcdc'); P.rect(x, d.rh + 4, 1, d.wh - 6, '#ffffff'); P.rect(x + 4, d.rh + 4, 1, d.wh - 6, '#a8a8a8'); P.rect(x - 1, d.rh + 3, 7, 1, '#c2c3c7'); }
    hdDoor(P, 32, d.rh + 10, 10, d.wh - 12, '#5d3a1a');
    P.ell(37, 7, 6, 4, '#ffcd75'); P.ell(37, 7, 4, 2, '#e8b23a'); P.rect(35, 6, 4, 2, '#fff3b0');                                         // lambang
  });
  hdGedung(scene, 'bengkel_top', 26, 16, '#ef7d57', '#a8a8a8', { roofStyle: 'seng' }, (P, d) => {
    P.rect(8, d.rh + 4, 46, d.wh - 6, '#333c57'); for (let y = d.rh + 6; y < d.H - 5; y += 3) P.rect(8, y, 46, 1, '#565c6e');   // pintu gulung
    P.rect(8, d.rh + 4, 46, 2, '#1a1c2c');
    P.ell(59, d.H - 7, 3, 3, '#1a1c2c'); P.ell(59, d.H - 7, 1, 1, '#8a8f99'); P.ell(59, d.H - 12, 3, 3, '#1a1c2c'); P.ell(59, d.H - 12, 1, 1, '#8a8f99');   // ban
  });
  hdGedung(scene, 'shelter_top', 26, 14, '#38b764', '#d6d6d6', {}, (P, d) => {
    P.rect(4, d.rh + 3, d.W - 8, d.wh - 5, '#5d606b'); for (let x = 6; x < d.W - 6; x += 12) P.rect(x, d.rh + 3, 2, d.wh - 5, '#a8a8a8');
    P.rect(8, d.H - 10, d.W - 16, 3, '#8b5a2b'); P.rect(8, d.H - 10, d.W - 16, 1, '#c9a46a');                           // bangku
  });
  hdGedung(scene, 'halte_top', 22, 12, '#3b5dc9', '#c2c3c7', {}, (P, d) => {
    P.rect(4, d.rh + 2, d.W - 8, d.wh - 4, '#9fd4ff'); P.rect(4, d.rh + 2, d.W - 8, 1, '#d8f4ff');
    P.rect(8, d.H - 9, d.W - 16, 3, '#8b5a2b'); P.rect(8, d.H - 9, d.W - 16, 1, '#c9a46a');
    P.rect(d.W - 8, d.rh + 2, 4, 5, '#ffcd75');
  });
  hdGedung(scene, 'pangkalan_top', 18, 12, '#ef7d57', '#f4e4c1', {}, (P, d) => {
    P.rect(6, d.H - 9, d.W - 12, 3, '#8b5a2b'); P.rect(6, d.H - 9, d.W - 12, 1, '#c9a46a');
    P.rect(8, d.rh + 3, 16, 5, '#1a1c2c'); P.rect(9, d.rh + 4, 14, 3, '#ffcd75');                                          // papan "OJEK"
  });
  hdGedung(scene, 'warung_top', 22, 14, '#e43b44', '#f4e4c1', {}, (P, d) => {
    for (let x = 0; x < d.W; x += 6) { P.rect(x, d.rh - 3, 3, 5, '#f4f4f4'); P.px(x + 1, d.rh + 2, '#f4f4f4'); }          // tenda belang
    P.rect(5, d.rh + 9, d.W - 10, 8, '#c9a46a'); P.rect(5, d.rh + 9, d.W - 10, 1, '#e4d3a8');                               // meja
    [[8, '#ffcd75'], [15, '#ef7d57'], [22, '#38b764'], [29, '#ff77a8'], [36, '#41a6f6'], [43, '#ffcd75']].forEach(([x, c]) => { P.rect(x, d.rh + 5, 4, 4, '#d8f4ff'); P.rect(x + 1, d.rh + 6, 2, 3, c); });   // toples
  });
  hdGedung(scene, 'gudang_top', 40, 22, '#8a8f99', '#c9c3a8', { roofStyle: 'seng' }, (P, d) => {
    hdDoor(P, 34, d.rh + 6, 32, d.wh - 8, '#7a5a3a'); P.line(35, d.rh + 7, 65, d.H - 6, '#5d3a1a'); P.line(65, d.rh + 7, 35, d.H - 6, '#5d3a1a');
    hdWindow(P, 10, d.rh + 6, 9, 6, { glass: '#565c6e' }); hdWindow(P, 80, d.rh + 6, 9, 6, { glass: '#565c6e' });
  });
  hdGedung(scene, 'roti_top', 24, 16, '#ffcd75', '#f4f4f4', {}, (P, d) => {
    [8, 36].forEach(x => { hdWindow(P, x, d.rh + 4, 15, 9, { glass: '#fff3d6' }); for (let k = 0; k < 3; k++) P.ell(x + 4 + k * 4, d.rh + 10, 1, 1, '#c97a3a'); });
    hdDoor(P, 25, d.rh + 8, 10, d.wh - 10, '#a0703c');
    for (let x = 0; x < d.W; x += 6) P.rect(x, d.rh - 2, 3, 3, '#f4f4f4');
  });
  hdGedung(scene, 'balai_top', 46, 26, '#b13e53', '#f4f4f4', {}, (P, d) => {
    for (let x = 8; x < d.W - 8; x += 14) { P.rect(x, d.rh + 4, 5, d.wh - 6, '#dcdcdc'); P.rect(x, d.rh + 4, 1, d.wh - 6, '#ffffff'); P.rect(x + 4, d.rh + 4, 1, d.wh - 6, '#a8a8a8'); }
    hdDoor(P, 48, d.rh + 12, 18, d.wh - 14, '#5d3a1a');
    P.rect(26, 2, 64, 5, '#ffcd75'); P.rect(26, 2, 64, 1, '#fff3b0');
    P.rect(d.W - 4, 0, 1, 26, '#c2c3c7'); P.rect(d.W - 11, 0, 7, 4, '#e43b44'); P.rect(d.W - 11, 4, 7, 4, '#f4f4f4');
  });

  // ---------- menara sinyal ----------
  ['on', 'off'].forEach(st => {
    const W = HDK(14), H = HDK(30), P = hdPainter(W, H), c = st === 'on' ? '#c2c3c7' : '#6f6f70', c2 = hdDark(c, 0.3), cx = 17;
    P.shadow(5, H - 3, W - 8, 3, 0.3);
    for (let y = 6; y < H - 2; y++) { const h = Math.round(2 + (y - 6) * 0.17); P.px(cx - h, y, c); P.px(cx + h, y, c2); if (y % 9 === 6) P.rect(cx - h, y, h * 2 + 1, 1, c); }
    for (let y = 6; y + 9 < H - 2; y += 9) { const h0 = Math.round(2 + (y - 6) * 0.17), h1 = Math.round(2 + (y + 3) * 0.17); P.line(cx - h0, y, cx + h1, y + 9, c2); P.line(cx + h0, y, cx - h1, y + 9, c); }
    P.rect(cx - 1, 0, 3, 7, c); P.rect(cx, 0, 1, 7, hdLite(c, 0.3));
    [[cx - 7, 9], [cx + 4, 9], [cx - 7, 16], [cx + 4, 16]].forEach(([x, y]) => { P.rect(x, y, 4, 6, st === 'on' ? '#f4f4f4' : '#8a8f99'); P.rect(x + 3, y, 1, 6, '#8a8f99'); });   // panel antena
    if (st === 'on') { P.rect(cx - 1, 0, 3, 2, '#e43b44'); P.px(cx, 0, '#ff9a9a'); P.px(cx - 10, 2, '#41a6f6'); P.px(cx + 10, 2, '#41a6f6'); P.px(cx - 12, 0, '#41a6f6'); P.px(cx + 12, 0, '#41a6f6'); }
    P.rect(cx - 8, H - 3, 17, 2, '#8a8f99');
    P.outline(); P.toTexture(scene, `menara_top_${st}_hd`);
  });

  // ---------- kendaraan ----------
  [['#e43b44', 0], ['#3b5dc9', 1], ['#ffcd75', 2]].forEach(([c, i]) => {
    const W = HDK(14), H = HDK(9), P = hdPainter(W, H);
    P.shadow(4, H - 3, W - 4, 3, 0.32);
    P.rect(3, 6, 29, 13, c); P.rect(3, 6, 29, 2, hdLite(c, 0.25)); P.rect(3, 17, 29, 2, hdDark(c, 0.3)); P.rect(30, 6, 2, 13, hdDark(c, 0.2));
    P.rect(9, 3, 16, 7, hdDark(c, 0.15)); P.rect(10, 4, 14, 5, '#9fd4ff'); P.rect(10, 4, 14, 1, '#d8f4ff'); P.line(12, 8, 15, 5, '#d8f4ff');   // kabin & kaca
    P.rect(17, 4, 1, 5, hdDark(c, 0.15));
    P.rect(31, 8, 2, 3, '#fff3b0'); P.rect(31, 14, 2, 3, '#fff3b0'); P.rect(2, 8, 2, 3, '#e43b44'); P.rect(2, 14, 2, 3, '#e43b44');
    [[6, 18], [25, 18]].forEach(([x, y]) => { P.rect(x, y, 5, 3, '#1a1c2c'); P.rect(x + 1, y, 3, 1, '#566c86'); });
    P.outline(); P.toTexture(scene, `mobil_top_${i}_hd`);
  });
  const motorHD = (key, jacket, helmet, body) => {
    const W = key === 'ojol_top' ? HDK(9) : HDK(11), H = HDK(8), P = hdPainter(W, H);
    P.shadow(3, H - 3, W - 3, 3, 0.3);
    P.rect(2, 12, W - 4, 4, body); P.rect(2, 12, W - 4, 1, hdLite(body, 0.3));
    P.ell(4, 15, 3, 3, '#1a1c2c'); P.ell(W - 5, 15, 3, 3, '#1a1c2c'); P.px(4, 15, '#8a8f99'); P.px(W - 5, 15, '#8a8f99');
    P.rect(W - 6, 9, 2, 4, '#8a8f99'); P.rect(W - 4, 11, 2, 2, '#fff3b0');
    P.rect(8, 5, 7, 8, jacket); P.rect(8, 5, 2, 8, hdLite(jacket, 0.25)); P.rect(14, 5, 1, 8, hdDark(jacket, 0.25));   // pengendara
    P.ell(12, 3, 3, 3, helmet); P.rect(13, 2, 3, 2, '#29366f'); P.px(10, 1, hdLite(helmet, 0.5));
    P.outline(); P.toTexture(scene, `${key}_hd`);
  };
  motorHD('ojol_top', '#38b764', '#2f8a55', '#1a1c2c');
  motorHD('motor_top', '#7d8a4a', '#8a8f99', '#5d3a1a');

  // ---------- kandang, pasar, SPBU ----------
  {
    const W = HDK(30), H = HDK(16), P = hdPainter(W, H);
    P.shadow(3, H - 3, W - 3, 3, 0.25);
    P.rect(1, 11, W - 2, 26, '#c9b07a'); P.noise(1, 11, W - 2, 26, '#c9b07a', '#b39a62', 0.15, 9);
    for (let x = 1; x < W - 1; x += 7) { P.rect(x, 9, 2, 29, '#5d3a1a'); }
    P.rect(1, 10, W - 2, 2, '#8b5a2b'); P.rect(1, 35, W - 2, 2, '#8b5a2b'); P.rect(1, 10, W - 2, 1, '#c9a46a');
    P.rect(4, 0, 30, 12, '#7a5a3a'); for (let y = 2; y < 10; y += 3) P.rect(4, y, 30, 1, '#5d3a1a'); P.rect(4, 0, 30, 2, '#a0703c'); P.rect(14, 5, 8, 7, '#2b2a36');
    [[44, 18], [54, 25], [64, 16], [22, 26], [36, 30], [60, 30]].forEach(([x, y]) => { P.ell(x, y, 2, 2, '#f4f4f4'); P.px(x + 1, y - 2, '#e43b44'); P.px(x + 3, y, '#ffcd75'); P.px(x - 1, y + 1, '#dcdcdc'); });
    P.outline(); P.toTexture(scene, 'kandang_top_hd');
  }
  {
    const W = HDK(36), H = HDK(18), P = hdPainter(W, H);
    P.shadow(3, H - 3, W - 3, 3, 0.28);
    [0, 30, 60].forEach((x, i) => {
      const c = ['#e43b44', '#41a6f6', '#38b764'][i];
      P.rect(x + 2, 16, 25, 22, '#8b5a2b'); P.rect(x + 2, 16, 25, 1, '#c9a46a'); P.rect(x + 25, 16, 2, 22, '#5d3a1a');
      for (let k = 0; k < 28; k += 4) { P.rect(x + k, 0, 2, 14, c); P.rect(x + k + 2, 0, 2, 14, '#f4f4f4'); P.px(x + k + 1, 14, c); P.px(x + k + 3, 14, '#f4f4f4'); }   // tenda belang bergerigi
      P.rect(x, 0, 28, 1, hdLite(c, 0.3));
      const goods = [['#ffcd75', '#ef7d57', '#a7f070'], ['#f4f4f4', '#73eff7', '#c2c3c7'], ['#38b764', '#e43b44', '#ffcd75']][i];
      for (let k = 0; k < 6; k++) P.ell(x + 6 + (k % 3) * 8, 21 + Math.floor(k / 3) * 5, 2, 2, goods[k % 3]);
      P.rect(x + 4, 31, 21, 2, '#5d3a1a');
    });
    P.outline(); P.toTexture(scene, 'pasar_top_hd');
  }
  {
    const W = HDK(30), H = HDK(22), P = hdPainter(W, H);
    P.shadow(3, H - 3, W - 3, 3, 0.25);
    P.rect(0, 0, W, 28, '#f4f4f4'); P.rect(0, 0, W, 2, '#ffffff'); P.rect(0, 12, W, 5, '#e43b44'); P.rect(0, 12, W, 1, '#ff7a7a'); P.rect(0, 26, W, 2, '#c2c3c7');
    for (const x of [12, 32, 52]) { P.rect(x, 29, 8, 20, '#c2c3c7'); P.rect(x, 29, 2, 20, '#e4e4e4'); P.rect(x + 1, 32, 6, 5, '#e43b44'); P.rect(x + 2, 33, 4, 2, '#1a1c2c'); P.rect(x + 2, 40, 1, 6, '#1a1c2c'); }
    P.rect(65, 29, 8, 20, '#29366f'); P.rect(66, 31, 6, 6, '#ffcd75');
    P.rect(0, H - 4, W, 2, '#5d606b');
    P.outline(); P.toTexture(scene, 'spbu_top_hd');
  }
  // ---------- pohon kelapa dari atas ----------
  {
    const W = HDK(15), H = HDK(15), P = hdPainter(W, H), c = 18;
    P.shadowEll(c, H - 4, 12, 3, 0.25);
    for (let k = 0; k < 9; k++) {
      const t = (k / 9) * Math.PI * 2 + 0.3;
      for (let r = 2; r < 17; r++) {
        const x = c + Math.cos(t) * r, y = c + Math.sin(t) * r * 0.85 + (r * r) * 0.015;
        P.rect(x, y, 2, 2, r > 12 ? '#2f8a55' : r > 6 ? '#38b764' : '#4cc46a');
        if (r % 3 === 0) { P.px(x + Math.sin(t) * 2, y - Math.cos(t) * 2, '#2f8a55'); P.px(x - Math.sin(t) * 2, y + Math.cos(t) * 2, '#257a4a'); }
      }
    }
    P.ell(c, c, 3, 3, '#8b5a2b'); P.ell(c - 1, c - 1, 1, 1, '#c9a46a'); P.ell(c + 3, c + 2, 1, 1, '#5d3a1a');
    P.outline(); P.toTexture(scene, 'kelapa_top_hd');
  }
  // ---------- perahu & kapal ----------
  {
    const W = HDK(20), H = HDK(9), P = hdPainter(W, H);
    P.shadow(3, H - 3, W - 3, 3, 0.22);
    for (let y = 6; y < 18; y++) { const ins = Math.abs(y - 12) < 4 ? 0 : (Math.abs(y - 12) - 3); P.rect(ins * 2, y, W - ins * 4, 1, y < 9 ? '#a0703c' : '#8b5a2b'); }
    P.rect(4, 8, W - 8, 8, '#5d3a1a'); for (let x = 8; x < W - 8; x += 6) P.rect(x, 8, 1, 8, '#7a4a2a');
    P.rect(22, 0, 14, 10, '#c9a46a'); P.rect(24, 2, 10, 6, '#e4d3a8'); P.rect(22, 0, 14, 1, '#f4ecd0');
    P.outline(); P.toTexture(scene, 'perahu_top_hd');
  }
  {
    const W = HDK(30), H = HDK(10), P = hdPainter(W, H);
    P.shadow(4, H - 3, W - 4, 3, 0.22);
    P.rect(0, 8, 5, 10, '#e43b44'); P.rect(4, 3, 64, 19, '#b13e53'); P.rect(4, 3, 64, 2, '#e05a6a'); P.rect(66, 6, 6, 13, '#b13e53'); P.rect(4, 20, 64, 2, '#7a2a3a');
    [[10, '#ffcd75'], [22, '#41a6f6'], [34, '#38b764'], [46, '#ffcd75']].forEach(([x, c]) => { P.rect(x, 6, 10, 12, c); P.rect(x, 6, 10, 1, hdLite(c, 0.4)); for (let k = 2; k < 10; k += 3) P.rect(x + k, 7, 1, 11, hdDark(c, 0.2)); });
    P.rect(58, 6, 7, 12, '#f4f4f4'); P.rect(59, 8, 5, 2, '#41a6f6');
    P.outline(); P.toTexture(scene, 'kapal_top_hd');
  }
  // ---------- rumah batu & lumbung ----------
  {
    const W = HDK(44), H = HDK(34), P = hdPainter(W, H);
    P.shadow(4, H - 3, W - 4, 3, 0.3);
    P.rect(5, 35, W - 10, H - 38, '#8a8f99');
    const r = mapRand(21);
    for (let y = 36; y < H - 4; y += 6) for (let x = 6 + ((y / 6) % 2) * 7; x < W - 7; x += 15) { const c = r() > 0.5 ? '#c2c3c7' : '#a8a8a8'; P.rect(x, y, 13, 5, c); P.rect(x, y, 13, 1, hdLite(c, 0.3)); P.rect(x + 12, y, 1, 5, hdDark(c, 0.2)); }
    for (let y = 0; y < 36; y++) { const half = Math.min(Math.floor(W / 2), Math.round(3 + y * 1.55)); for (let x = 55 - half; x <= 55 + half; x++) P.px(x, y, y % 3 === 2 ? '#3b2a1a' : x > 55 ? '#4a3420' : '#5d3a1a'); }
    for (let y = 2; y < 36; y += 3) P.px(55, y, '#7a5a3a');
    hdDoor(P, 45, 55, 20, H - 59, '#5d3a1a'); hdWindow(P, 15, 45, 16, 13, {}); hdWindow(P, 78, 45, 16, 13, {});
    P.outline(); P.toTexture(scene, 'rumah_batu_hd');
  }
  {
    const W = HDK(30), H = HDK(32), P = hdPainter(W, H);
    P.shadow(4, H - 3, W - 4, 3, 0.3);
    [12, 32, 52].forEach(x => { P.rect(x, 55, 5, 22, '#5d3a1a'); P.rect(x, 55, 1, 22, '#8b5a2b'); P.ell(x + 2, 56, 4, 1, '#3b2a1a'); });
    P.rect(10, 30, 55, 25, '#8b5a2b'); for (let x = 12; x < 64; x += 4) P.rect(x, 31, 1, 23, '#a0703c'); P.rect(10, 53, 55, 2, '#5d3a1a');
    for (let y = 0; y < 31; y++) { const half = Math.round(1 + y * 1.25); for (let x = 37 - half; x <= 37 + half; x++) P.px(x, y, (x + y) % 4 === 0 ? '#a88a42' : x > 37 ? '#b89a4a' : '#c9a85a'); }
    for (let y = 4; y < 31; y += 5) { const half = Math.round(1 + y * 1.25); P.rect(37 - half, y, half * 2, 1, '#a88a42'); }
    P.rect(30, 37, 15, 17, '#5d3a1a'); P.rect(32, 39, 11, 5, '#ffcd75'); P.rect(32, 39, 11, 1, '#fff3b0');
    P.outline(); P.toTexture(scene, 'lumbung_hd');
  }
}
