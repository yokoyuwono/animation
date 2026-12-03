// ============================================================
//  BENDA UMUM HD (tampak samping) — dipakai di banyak cerita: pohon, rumah, semak, pagar, bunga,
//  gedung kota, lampu jalan, lampu lalu lintas, meja, kelapa, HP, koin, warung, papan tulis, tenda,
//  pohon kopi, surat, amplop, loket, rak & buku, atap, aspal. Ukuran = lama × 2,5 (kunci `${lama}_hd`).
// ============================================================
function buildUmumHDTextures(scene) {
  if (typeof hdPainter !== 'function') return;
  const make = (key, w, h, draw, outline = true) => { if (!scene.textures.exists(key)) return; const P = hdPainter(HDK(w), HDK(h)); draw(P, P.W, P.H); if (outline) P.outline(); P.toTexture(scene, `${key}_hd`); };
  const leaves = (P, blobs, seed, base = ['#1f6a40', '#257a4a', '#2f8a55', '#38b764', '#5ccf7a']) => {
    blobs.forEach(([x, y, rx, ry], i) => P.ell(x, y, rx, ry, base[Math.min(base.length - 1, i % 3 + (y < blobs[0][1] ? 2 : 0))]));
    const r = mapRand(seed);
    for (let i = 0; i < 60; i++) { const x = Math.floor(r() * P.W), y = Math.floor(r() * P.H), v = P.get(x, y); if (v && base.includes(v)) P.px(x, y, r() < 0.5 ? '#7ae08a' : '#1f6a40'); }
  };

  // ---------- alam & rumah ----------
  make('tree', 16, 19, (P, W, H) => {
    P.shadowEll(20, H - 2, 13, 2, 0.25);
    P.rect(16, 26, 8, 20, '#5d3a1a'); P.rect(16, 26, 3, 20, '#8b5a2b'); P.rect(22, 26, 2, 20, '#3b2414'); P.rect(12, 44, 16, 3, '#5d3a1a');
    P.line(20, 32, 12, 26, '#5d3a1a', 2); P.line(20, 30, 28, 24, '#5d3a1a', 2);
    leaves(P, [[20, 18, 18, 14], [10, 20, 9, 8], [30, 20, 9, 8], [14, 10, 9, 8], [26, 9, 9, 8], [20, 5, 9, 5]], 3);
    [[12, 7], [20, 2], [9, 15]].forEach(([x, y]) => { P.rect(x, y, 3, 1, '#b6f2a8'); P.px(x + 1, y - 1, '#b6f2a8'); });
  });
  make('house', 20, 17, (P, W, H) => {
    P.shadow(4, H - 3, W - 4, 3, 0.25);
    P.rect(4, 18, 42, 22, '#f4e8d0'); P.noise(4, 18, 42, 22, '#f4e8d0', '#e4d8c0', 0.12, 4); P.rect(43, 18, 3, 22, '#d9c8a8'); P.rect(4, 18, 42, 2, '#c9b890');
    for (let y = 0; y < 19; y++) { const half = Math.min(25, Math.round(2 + y * 1.3)); for (let x = 25 - half; x <= 25 + half; x++) P.px(x, y, y % 3 === 2 ? '#8a2a3e' : x > 25 ? '#a8344a' : '#c8475e'); }
    P.rect(0, 18, W, 2, '#7a2434');
    hdWindow(P, 8, 23, 10, 9, { curtain: '#ffcd75' }); hdDoor(P, 30, 23, 9, 16, '#8b5a2b');
    P.rect(4, 38, 42, 2, '#8a8f99'); hdBush(P, 24, 38);
  });
  make('bush', 14, 5, (P, W, H) => { leaves(P, [[17, 8, 15, 5], [8, 6, 7, 5], [26, 6, 8, 5], [17, 4, 7, 4]], 7); P.px(9, 4, '#ff77a8'); P.px(25, 3, '#ffcd75'); });
  make('fence', 18, 7, (P, W, H) => {
    P.rect(0, 6, W, 3, '#f4f4f4'); P.rect(0, 12, W, 3, '#f4f4f4'); P.rect(0, 8, W, 1, '#c2c3c7'); P.rect(0, 14, W, 1, '#c2c3c7');
    for (let x = 1; x < W - 2; x += 9) { P.rect(x, 1, 4, 17, '#f4f4f4'); P.px(x + 1, 0, '#f4f4f4'); P.px(x + 2, 0, '#f4f4f4'); P.rect(x + 3, 1, 1, 17, '#c2c3c7'); }
  });
  ['flower', 'flower2'].forEach((k, i) => make(k, 5, 7, (P, W, H) => {
    const c = i ? '#ffcd75' : '#ff77a8';
    P.rect(6, 6, 1, 12, '#38b764'); P.line(6, 12, 3, 9, '#38b764'); P.ell(3, 9, 1, 1, '#5ccf7a'); P.line(6, 14, 9, 11, '#38b764');
    [[6, 2], [3, 4], [9, 4], [4, 7], [8, 7]].forEach(([x, y]) => P.ell(x, y, 1, 1, c)); P.ell(6, 5, 1, 1, i ? '#ef7d57' : '#ffcd75');
  }));
  make('palm', 14, 14, (P, W, H) => {
    for (let y = 14; y < H; y++) P.rect(16 + Math.round(Math.sin(y * 0.08) * 2), y, 4, 1, y % 4 === 0 ? '#7a5a3c' : '#a0703c');
    for (let k = 0; k < 7; k++) { const t = -Math.PI + k / 6 * Math.PI; for (let r = 2; r < 15; r++) { const x = 18 + Math.cos(t) * r, y = 12 + Math.sin(t) * r * 0.6 + r * r * 0.025; P.rect(x, y, 2, 2, r > 10 ? '#2f8a55' : '#38b764'); if (r % 3 === 0) P.px(x, y + 2, '#257a4a'); } }
    P.ell(15, 15, 2, 2, '#5d3a1a'); P.ell(21, 16, 2, 2, '#5d3a1a'); P.px(14, 14, '#8b5a2b');
  });
  make('kopi', 8, 9, (P, W, H) => {
    P.rect(9, 12, 2, 11, '#5d3a1a');
    leaves(P, [[10, 9, 9, 7], [5, 8, 4, 4], [15, 8, 4, 4], [10, 4, 5, 4]], 11);
    [[5, 8], [12, 6], [15, 11], [8, 13], [11, 10]].forEach(([x, y]) => { P.ell(x, y, 1, 1, '#e43b44'); P.px(x - 1, y - 1, '#ff8a8a'); });
  });

  // ---------- kota ----------
  const tower = (key, w, h, wall, win, lit, seed) => make(key, w, h, (P, W, H) => {
    P.rect(0, 2, W, H - 2, wall); P.rect(0, 2, W, 2, hdLite(wall, 0.3)); P.rect(W - 3, 2, 3, H - 2, hdDark(wall, 0.25)); P.rect(2, 0, W - 4, 2, hdDark(wall, 0.2));
    const r = mapRand(seed);
    for (let y = 7; y < H - 10; y += 6) for (let x = 3; x < W - 5; x += 6) { const on = r() < lit; P.rect(x, y, 4, 4, on ? '#ffd86b' : win); P.px(x, y, on ? '#fff3b0' : hdLite(win, 0.4)); }
    P.rect(Math.floor(W / 2) - 4, H - 9, 8, 9, '#2b2a36'); P.rect(Math.floor(W / 2) - 3, H - 8, 6, 3, '#9fd4ff'); P.rect(0, H - 2, W, 2, '#5d606b');
  });
  tower('building1', 16, 34, '#4a4f5c', '#2b3a5a', 0.45, 1);
  tower('building2', 20, 46, '#5a8fc0', '#9fd4ff', 0.2, 2);
  tower('building3', 14, 26, '#b13e53', '#5d3a1a', 0.5, 3);
  tower('building4', 18, 40, '#29366f', '#41a6f6', 0.35, 4);
  make('lamp', 6, 18, (P, W, H) => { P.rect(6, 6, 3, H - 6, '#4a4f5c'); P.rect(6, 6, 1, H - 6, '#8a8f99'); P.rect(3, H - 3, 9, 3, '#4a4f5c'); P.rect(1, 1, 13, 5, '#2b2a36'); P.rect(3, 5, 9, 2, '#fff3b0'); P.rect(2, 1, 11, 1, '#566c86'); });
  make('trafficlight', 5, 18, (P, W, H) => { P.rect(5, 20, 3, H - 20, '#4a4f5c'); P.rect(1, 0, 11, 21, '#2b2a36'); P.rect(1, 0, 11, 1, '#566c86'); [['#e43b44', 3], ['#ffcd75', 9], ['#38b764', 15]].forEach(([c, y], i) => { P.ell(6, y + 1, 2, 2, i ? hdDark(c, 0.6) : c); if (!i) P.px(5, y, '#ffb0b0'); }); P.rect(3, H - 2, 7, 2, '#4a4f5c'); });

  // ---------- perabot & benda ----------
  make('table', 30, 6, (P, W, H) => { P.rect(0, 0, W, 4, '#8b5a2b'); P.rect(0, 0, W, 1, '#c9a46a'); P.rect(0, 3, W, 1, '#5d3a1a'); for (let x = 4; x < W - 4; x += 9) P.rect(x, 1, 5, 1, '#a0703c'); for (const x of [3, W - 7]) { P.rect(x, 4, 4, H - 4, '#5d3a1a'); P.rect(x, 4, 1, H - 4, '#8b5a2b'); } });
  make('phone', 10, 13, (P, W, H) => {
    P.rect(2, 0, 21, 33, '#1a1c2c'); P.rect(3, 1, 19, 31, '#2b2a36'); P.rect(4, 4, 17, 24, '#41a6f6'); P.rect(4, 4, 17, 3, '#9fd4ff');
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) P.rect(6 + j * 5, 9 + k * 6, 3, 3, ['#ffcd75', '#38b764', '#ff77a8'][(k + j) % 3]);
    P.rect(10, 2, 5, 1, '#566c86'); P.rect(10, 29, 5, 2, '#566c86'); P.line(5, 26, 12, 6, 'rgba(255,255,255,0.25)');
  });
  make('coin', 4, 4, (P, W, H) => { P.ell(5, 5, 4, 4, '#e8b23a'); P.ell(5, 5, 3, 3, '#ffcd75'); P.rect(4, 3, 2, 4, '#e8b23a'); P.px(3, 2, '#fff3b0'); });
  make('coins_pile', 14, 8, (P, W, H) => {
    for (let row = 0; row < 4; row++) for (let i = 0; i < 6 - row; i++) { const x = 5 + i * 5 + row * 2.5, y = 16 - row * 4; P.ell(x, y, 3, 2, '#e8b23a'); P.ell(x, y - 1, 3, 1, '#ffcd75'); P.px(x - 1, y - 2, '#fff3b0'); }
  });
  make('warung', 34, 26, (P, W, H) => {
    P.shadow(3, H - 3, W - 3, 3, 0.25);
    for (let x = 0; x < W; x += 8) { P.rect(x, 0, 4, 14, '#e43b44'); P.rect(x + 4, 0, 4, 14, '#f4f4f4'); P.ell(x + 2, 14, 2, 1, '#e43b44'); P.ell(x + 6, 14, 2, 1, '#f4f4f4'); }
    P.rect(0, 0, W, 2, '#b13e53');
    P.rect(4, 16, W - 8, 30, '#8b5a2b'); P.rect(4, 16, 2, 30, '#5d3a1a'); P.rect(W - 6, 16, 2, 30, '#5d3a1a');
    for (const y of [20, 30]) { P.rect(7, y + 7, W - 14, 2, '#5d3a1a'); for (let x = 9; x < W - 12; x += 6) { P.rect(x, y, 4, 7, ['#ffcd75', '#e43b44', '#41a6f6', '#38b764', '#ff77a8'][(x / 6 | 0) % 5]); P.rect(x, y, 4, 1, '#ffffff'); } }
    P.rect(2, 44, W - 4, 12, '#c9a46a'); P.rect(2, 44, W - 4, 2, '#e4c48a'); P.rect(2, 54, W - 4, 2, '#8b5a2b');
    for (let x = 10; x < W - 12; x += 16) { P.rect(x, 39, 8, 5, '#d8f4ff'); P.rect(x + 1, 41, 6, 3, '#ef7d57'); }
    for (const x of [4, W - 8]) P.rect(x, 56, 4, H - 56, '#5d3a1a');
  });
  make('papan_tulis', 60, 30, (P, W, H) => {
    P.rect(0, 0, W, H - 6, '#8b5a2b'); P.rect(0, 0, W, 2, '#c9a46a'); P.rect(5, 5, W - 10, H - 16, '#2f5a3a');
    const r = mapRand(8); for (let i = 0; i < 120; i++) P.px(6 + Math.floor(r() * (W - 12)), 6 + Math.floor(r() * (H - 18)), '#3a6a48');
    for (let k = 0; k < 4; k++) P.rect(14, 14 + k * 11, 40 + (k % 2) * 30, 2, 'rgba(244,244,244,0.75)');
    P.rect(W - 50, 18, 30, 2, 'rgba(255,205,117,0.8)'); P.rect(4, H - 9, W - 8, 4, '#a0703c'); P.rect(20, H - 11, 8, 2, '#f4f4f4'); P.rect(34, H - 11, 5, 2, '#ffcd75');
  });
  make('tenda', 14, 8, (P, W, H) => {
    for (let y = 0; y < H - 2; y++) { const half = Math.round(1 + y * 0.95); for (let x = 17 - half; x <= 17 + half; x++) P.px(x, y, x < 17 ? '#4a6fd8' : '#3b5dc9'); }
    for (let y = 6; y < H - 2; y++) { const half = Math.round((y - 6) * 0.45); P.rect(17 - half, y, half * 2 + 1, 1, '#1a1c2c'); }
    P.rect(17, 0, 1, H - 2, '#7a9af0'); P.rect(0, H - 2, W, 2, '#29366f');
  });
  make('surat', 11, 11, (P, W, H) => {
    P.rect(1, 0, 25, 28, '#f4f4f4'); P.rect(24, 0, 2, 28, '#d6d6d6'); P.rect(4, 3, 12, 2, '#1a1c2c');
    for (const y of [8, 11, 14, 17]) P.rect(4, y, 18, 1, '#8a8f99'); P.rect(13, 20, 10, 5, '#e43b44'); P.rect(14, 21, 8, 3, '#f4f4f4');
  });
  make('amplop', 12, 8, (P, W, H) => {
    P.rect(0, 0, W, H, '#e8d6a8'); P.rect(W - 2, 0, 2, H, '#c9b48a'); P.rect(0, H - 2, W, 2, '#c9b48a');
    for (let x = 0; x < W; x++) { const y = Math.round(Math.min(x, W - 1 - x) * 0.55); P.px(x, y, '#b8a074'); P.px(x, y + 1, '#d8c494'); }
    P.ell(15, 9, 3, 3, '#b13e53'); P.px(14, 8, '#e05a6a'); P.rect(3, H - 6, 8, 2, '#5d3a1a');
  });
  make('rak_buku', 26, 32, (P, W, H) => {
    P.rect(0, 0, W, H, '#5d3a1a'); P.rect(0, 0, W, 2, '#8b5a2b'); P.rect(3, 3, W - 6, H - 6, '#3b2414');
    const r = mapRand(12), cols = ['#e43b44', '#41a6f6', '#38b764', '#ffcd75', '#7a3b8f', '#ef7d57', '#f4f4f4'];
    for (let s = 0; s < 3; s++) {
      const y0 = 4 + s * 25, y1 = y0 + 21; P.rect(2, y1, W - 4, 3, '#8b5a2b'); P.rect(2, y1, W - 4, 1, '#c9a46a');
      let x = 4; while (x < W - 7) { const bw = 3 + Math.floor(r() * 3), bh = 13 + Math.floor(r() * 7), c = cols[Math.floor(r() * cols.length)]; P.rect(x, y1 - bh, bw, bh, c); P.rect(x, y1 - bh, 1, bh, hdLite(c, 0.3)); P.rect(x, y1 - bh + 3, bw, 1, hdDark(c, 0.3)); x += bw + (r() < 0.2 ? 2 : 0); }
    }
  });
  ['buku', 'buku_basah'].forEach(k => make(k, 14, 7, (P, W, H) => {
    const wet = k === 'buku_basah', pg = wet ? '#b8d4e8' : '#f4f4f4';
    P.rect(1, 4, W - 2, H - 4, wet ? '#29366f' : '#b13e53');
    for (let y = 0; y < 13; y++) { P.rect(2, 2 + y * 0.2, 15, 1, pg); P.rect(18, 2 + y * 0.2, 15, 1, pg); }
    P.rect(2, 2, 15, 12, pg); P.rect(18, 2, 15, 12, pg); P.rect(17, 2, 1, 13, '#c2c3c7');
    for (let y = 5; y < 13; y += 2) { P.rect(4, y, 11, 1, wet ? '#7a9ab8' : '#8a8f99'); P.rect(20, y, 11, 1, wet ? '#7a9ab8' : '#8a8f99'); }
    if (wet) { [[6, 15], [24, 16], [14, 17]].forEach(([x, y]) => { P.ell(x, y, 1, 1, '#41a6f6'); }); }
  }));
  make('loket', 48, 40, (P, W, H) => {
    P.rect(0, 0, W, H, '#c9c3a8'); P.noise(0, 0, W, H, '#c9c3a8', '#b8b298', 0.1, 5); P.rect(0, 0, W, 4, '#8a8f99');
    P.rect(10, 8, W - 20, 10, '#29366f'); P.rect(12, 10, W - 24, 6, '#f4f4f4'); for (let x = 16; x < W - 16; x += 7) P.rect(x, 12, 4, 2, '#29366f');
    P.rect(14, 24, W - 28, 46, '#4a4f5c'); P.rect(16, 26, W - 32, 34, '#9fd4ff'); P.rect(16, 26, W - 32, 4, '#d8f4ff'); P.line(20, 56, 36, 30, 'rgba(255,255,255,0.4)');
    P.rect(Math.floor(W / 2) - 8, 50, 16, 10, '#5d606b'); P.rect(Math.floor(W / 2) - 6, 52, 12, 6, '#1a1c2c');                    // lubang loket
    P.rect(8, 60, W - 16, 6, '#8b5a2b'); P.rect(8, 60, W - 16, 1, '#c9a46a'); P.rect(0, H - 6, W, 6, '#8a8f99');
  });
  ['baru', 'bocor'].forEach(st => make(`atap_${st}`, 96, 12, (P, W, H) => {
    const bocor = st === 'bocor', r = mapRand(st.length);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) P.px(x, y, (x + (Math.floor(y / 5) % 2) * 4) % 8 === 0 || y % 5 === 4 ? '#8a2a3e' : (bocor ? '#a8485a' : '#c8475e'));
    P.rect(0, 0, W, 2, bocor ? '#c8687a' : '#e8687e'); P.rect(0, H - 2, W, 2, '#5d1a2a');
    if (bocor) for (let i = 0; i < 6; i++) { const x = 10 + Math.floor(r() * (W - 20)), y = 4 + Math.floor(r() * (H - 10)); P.rect(x, y, 5 + Math.floor(r() * 5), 4, '#1a1c2c'); P.rect(x + 1, y + 1, 3, 2, '#3a3a4a'); }
  }, false));
  // ---------- motor tampak samping (pengendara menghadap kanan) ----------
  const motor = (key, c, rider = true) => make(key, 20, 15, (P, W, H) => {
    const M = c.M, L = c.L || c.M, wheel = (cx) => { P.ell(cx, 32, 5, 5, '#1a1c2c'); P.ell(cx, 32, 3, 3, '#5d606b'); P.ell(cx, 32, 1, 1, '#c2c3c7'); P.px(cx - 2, 30, '#8a8f99'); };
    P.shadow(3, H - 2, W - 6, 2, 0.25);
    wheel(8); wheel(40);
    if (c.E) { P.rect(1, 27, 14, 3, c.E); P.rect(1, 27, 14, 1, hdLite(c.E, 0.3)); P.rect(0, 26, 2, 4, hdDark(c.E, 0.3)); }   // knalpot
    for (let y = 19; y <= 28; y++) { const x0 = y < 22 ? 8 + (22 - y) : 5; P.rect(x0, y, 26 - x0, 1, M); }                  // bodi belakang membulat
    P.rect(6, 20, 20, 2, hdLite(M, 0.3)); P.rect(5, 28, 21, 1, hdDark(M, 0.35)); P.rect(8, 23, 16, 2, L);
    P.rect(9, 16, 16, 3, '#2b2a36'); P.rect(9, 16, 16, 1, '#4a4858');                                                    // jok
    P.rect(24, 26, 9, 3, hdDark(M, 0.25));                                                                                 // pijakan
    P.rect(31, 13, 6, 16, M); P.rect(31, 13, 2, 16, hdLite(M, 0.3)); P.rect(36, 13, 1, 16, hdDark(M, 0.3));              // tameng depan
    P.rect(34, 24, 11, 3, M); P.rect(34, 24, 11, 1, hdLite(M, 0.3));                                                       // spakbor depan
    P.rect(30, 10, 10, 2, '#2b2a36'); P.rect(37, 15, 3, 4, '#fff3b0'); P.px(39, 16, '#ffffff'); P.rect(3, 21, 3, 2, '#e43b44');
    if (rider) {
      P.line(18, 17, 26, 19, c.B, 4); P.line(26, 19, 28, 26, c.B, 3); P.rect(27, 26, 5, 2, '#2b2a36');                 // paha, betis, sepatu
      P.line(17, 16, 20, 7, c.R, 6); P.line(17, 9, 19, 6, hdLite(c.R, 0.25));                                               // badan
      P.line(22, 9, 31, 11, c.R, 2); P.rect(31, 10, 3, 3, '#f0b98a');                                                       // lengan
      P.ell(20, 4, 5, 4, c.H); P.rect(22, 2, 4, 3, '#2b2a36'); P.px(23, 2, '#566c86'); P.px(17, 1, hdLite(c.H, 0.5)); P.rect(15, 7, 9, 1, hdDark(c.H, 0.3));
      P.rect(23, 6, 2, 2, '#f0b98a');
    }
  });
  if (typeof MOTOR_GAS !== 'undefined') MOTOR_GAS.forEach((c, i) => motor(`motor_gas_${i}`, c));
  if (typeof MOTOR_EV !== 'undefined') MOTOR_EV.forEach((c, i) => motor(`motor_ev_${i}`, { ...c, E: '' }));
  motor('motor_park', { M: '#3b5dc9', L: '#3b5dc9', E: '#566c86' }, false);
  motor('motor_harun', { H: '#8a8f99', R: '#7d8a4a', B: '#333c57', M: '#5d3a1a', E: '#566c86', L: '#5d3a1a' });

  // ---------- internet mati: paket, QR, radio, ring light, nasi bungkus, formulir, makanan ----------
  make('paket', 20, 16, (P, W, H) => {
    P.shadow(2, H - 3, W - 2, 3, 0.25);
    [[0, 20, 28, 20], [25, 22, 25, 18], [7, 2, 30, 18]].forEach(([x, y, w, h], i) => {
      P.rect(x, y, w, h, '#c9a46a'); P.rect(x, y, w, 2, '#e4c48a'); P.rect(x + w - 2, y, 2, h, '#a0703c'); P.rect(x, y + h - 1, w, 1, '#8b5a2b');
      P.rect(x + Math.floor(w / 2) - 2, y, 4, h, '#e8d6a8'); P.rect(x + Math.floor(w / 2) - 2, y, 1, h, '#f4ecd0');                 // lakban
      P.rect(x + 3, y + 5, 8, 5, '#f4f4f4'); P.rect(x + 4, y + 6, 6, 1, '#5d606b'); P.rect(x + 4, y + 8, 4, 1, '#5d606b');           // label alamat
      if (i === 2) P.rect(x + w - 9, y + 4, 5, 4, '#e43b44');
    });
  });
  ['ok', 'fail'].forEach(st => make(`qr_${st}`, 12, 16, (P, W, H) => {
    P.rect(0, 0, W, 35, '#1a1c2c'); P.rect(2, 2, W - 4, 31, '#f4f4f4'); P.rect(2, 2, W - 4, 5, '#e43b44'); P.rect(7, 3, W - 14, 2, '#f4f4f4');
    const r = mapRand(7); for (let y = 9; y < 30; y += 2) for (let x = 5; x < W - 5; x += 2) if (r() > 0.5) P.rect(x, y, 2, 2, '#1a1c2c');
    [[5, 9], [W - 12, 9], [5, 23]].forEach(([x, y]) => { P.rect(x, y, 7, 7, '#1a1c2c'); P.rect(x + 1, y + 1, 5, 5, '#f4f4f4'); P.rect(x + 2, y + 2, 3, 3, '#1a1c2c'); });
    P.rect(11, 35, 8, 5, '#2b2a36');
    if (st === 'fail') for (let i = 0; i < 24; i++) { P.rect(3 + i, 7 + i, 3, 2, '#e43b44'); P.rect(W - 6 - i, 7 + i, 3, 2, '#e43b44'); }
  }));
  make('radio', 16, 11, (P, W, H) => {
    P.line(28, 0, 24, 8, '#8a8f99'); P.px(28, 0, '#c2c3c7');
    P.rect(0, 7, W, 20, '#8b5a2b'); P.rect(0, 7, W, 2, '#c9a46a'); P.rect(0, 25, W, 2, '#5d3a1a'); P.rect(W - 2, 7, 2, 20, '#6b4a2a');
    P.ell(12, 17, 7, 7, '#2b2a36'); for (let a = 0; a < 3; a++) P.ell(12, 17, 5 - a * 2, 5 - a * 2, a % 2 ? '#2b2a36' : '#4a4858'); P.px(10, 14, '#6a6878');
    P.rect(23, 11, 13, 6, '#2b2a36'); P.rect(24, 12, 11, 4, '#ffcd75'); P.rect(28, 12, 1, 4, '#e43b44'); for (let x = 25; x < 35; x += 2) P.px(x, 15, '#c9a046');
    P.ell(26, 21, 2, 2, '#c2c3c7'); P.ell(33, 21, 2, 2, '#c2c3c7'); P.px(25, 20, '#ffffff');
  });
  ['on', 'off'].forEach(st => make(`ringlight_${st}`, 14, 30, (P, W, H) => {
    const on = st === 'on', c = on ? '#fff6c2' : '#565c6e';
    for (let a = 0; a < 120; a++) { const t = a / 120 * Math.PI * 2; P.rect(17 + 13 * Math.cos(t), 17 + 13 * Math.sin(t), 3, 3, c); }
    if (on) for (let a = 0; a < 60; a++) { const t = a / 60 * Math.PI * 2; P.px(18 + 11 * Math.cos(t), 18 + 11 * Math.sin(t), '#ffffff'); }
    P.rect(13, 11, 10, 15, '#1a1c2c'); P.rect(14, 12, 8, 12, on ? '#41a6f6' : '#333c57'); if (on) { P.rect(14, 12, 8, 3, '#9fd4ff'); P.ell(18, 19, 2, 2, '#e43b44'); }
    P.rect(16, 32, 3, 38, '#2b2a36'); P.rect(16, 32, 1, 38, '#566c86'); P.line(17, 68, 6, H - 1, '#2b2a36', 2); P.line(17, 68, 28, H - 1, '#2b2a36', 2); P.line(17, 68, 17, H - 1, '#2b2a36', 2);
  }));
  make('nasi_bungkus', 10, 6, (P, W, H) => {
    P.ell(12, 9, 11, 6, '#c9a46a'); P.ell(10, 7, 7, 3, '#e4c48a'); for (let x = 3; x < 22; x += 4) P.line(x, 4, x + 2, 13, '#a0703c');
    P.rect(4, 7, 17, 2, '#38b764'); P.rect(4, 7, 17, 1, '#5ccf7a'); P.rect(11, 3, 3, 11, '#e43b44');                             // daun & karet
  });
  make('form', 10, 11, (P, W, H) => {
    P.rect(0, 0, W, H, '#f4f4f4'); P.rect(W - 2, 0, 2, H, '#d6d6d6'); P.rect(0, H - 1, W, 1, '#c2c3c7');
    P.rect(3, 3, 14, 2, '#29366f'); for (const y of [8, 12, 16, 20]) { P.rect(3, y, 3, 3, '#8a8f99'); P.rect(4, y + 1, 1, 1, '#f4f4f4'); P.rect(8, y + 1, 14, 1, '#8a8f99'); }
    P.rect(14, 22, 9, 3, '#38b764');
  });
  make('food', 10, 8, (P, W, H) => {
    P.ell(12, 14, 11, 5, '#f4f4f4'); P.ell(12, 13, 10, 4, '#e4e4e8'); P.ell(11, 11, 7, 4, '#f4f4f4'); P.ell(10, 10, 4, 2, '#ffffff');
    P.rect(15, 8, 6, 4, '#c97a3a'); P.rect(15, 8, 6, 1, '#e8a060'); P.rect(4, 9, 4, 3, '#38b764'); P.px(20, 6, '#e43b44'); P.px(21, 7, '#e43b44');
  });

  // ---------- tanpa gunung api: gunung samping, padi, PLTP, danau, api biru ----------
  ['gunung_api', 'gunung_padam'].forEach(k => make(k, 52, 32, (P, W, H) => {
    const on = k === 'gunung_api', cx = W / 2, r = mapRand(on ? 3 : 4);
    for (let y = 0; y < H; y++) {
      const hw = 12 + y * ((W / 2 - 12) / (H - 1));
      for (let x = 0; x < W; x++) {
        const d = x - cx; if (Math.abs(d) > hw) continue;
        const t = (d + hw) / (hw * 2), rock = y < H * 0.55;
        const base = rock ? (on ? (t < 0.4 ? '#a8805e' : t < 0.7 ? '#8a6446' : '#644632') : (t < 0.4 ? '#9a9a86' : t < 0.7 ? '#7a7a68' : '#5d5d50'))
                          : (t < 0.4 ? '#38a35a' : t < 0.7 ? '#2f8a55' : '#1f6b45');
        P.px(x, y, base);
      }
    }
    for (let k2 = -6; k2 <= 6; k2++) { if (!k2) continue; for (let y = 6; y < H * 0.6; y++) if ((y + k2) % 3) { const x = Math.round(cx + k2 * 2.2 + k2 * y * 0.42); const v = P.get(x, y); if (v) P.px(x, y, hdDark(v, 0.2)); } }   // alur lereng
    for (let i = 0; i < 260; i++) { const x = Math.floor(r() * W), y = Math.floor(H * 0.5 + r() * H * 0.5), v = P.get(x, y); if (v) { P.ell(x, y, 2, 1, hdLite(v, 0.15)); P.px(x, y + 1, hdDark(v, 0.25)); } }   // hutan
    for (let i = 0; i < 200; i++) { const x = Math.floor(r() * W), y = Math.floor(r() * H * 0.55), v = P.get(x, y); if (v) P.px(x, y, r() < 0.5 ? hdDark(v, 0.12) : hdLite(v, 0.1)); }
    if (!on) for (let i = 0; i < 40; i++) { const x = Math.floor(cx - 25 + r() * 50), y = Math.floor(12 + r() * 30), v = P.get(x, y); if (v) P.rect(x, y, 2, 1, '#5f9a5a'); }
    P.rect(cx - 9, 0, 18, 3, '#2b1d16');
    if (on) {
      P.rect(cx - 7, 0, 14, 2, '#e43b44'); P.rect(cx - 4, 0, 8, 1, '#ffcd75');
      for (let y = 3; y < 30; y++) { const x = Math.round(cx - 3 + Math.sin(y * 0.35) * 3 - y * 0.15); P.rect(x, y, 3, 1, y % 4 ? '#e43b44' : '#ef7d57'); P.px(x + 1, y, '#ffcd75'); }
    } else P.rect(cx - 7, 0, 14, 2, '#4a5160');
  }));
  ['padi_subur', 'padi_kurus'].forEach(k => make(k, 18, 10, (P, W, H) => {
    const sub = k === 'padi_subur';
    P.rect(0, H - 5, W, 3, '#41a6f6'); P.rect(0, H - 5, W, 1, '#9fd4ff'); P.rect(0, H - 2, W, 2, '#5d3a1a');
    for (let x = 2; x < W; x += sub ? 4 : 6) {
      if (sub) { P.line(x, H - 5, x - 2, 3, '#38b764'); P.line(x + 1, H - 5, x + 2, 2, '#2f8a55'); P.ell(x - 2, 2, 1, 2, '#ffcd75'); P.px(x + 2, 1, '#e8b23a'); }
      else { P.line(x, H - 5, x - 1, H - 13, '#c9c94a'); P.line(x + 1, H - 5, x + 3, H - 11, '#a8a84a'); P.px(x - 1, H - 14, '#e4d07a'); }
    }
  }, false));
  make('pltp', 25, 14, (P, W, H) => {
    P.shadow(2, H - 3, W - 2, 3, 0.25);
    for (let y = 0; y < 16; y++) { const hw = 5 + Math.round(Math.abs(y - 8) * -0.25 + 2 + y * 0.25); P.rect(32 - hw, y, hw * 2, 1, y < 2 ? '#f4f4f4' : (y % 4 === 0 ? '#c2c3c7' : '#dcdcdc')); }   // menara pendingin
    P.ell(32, 0, 5, 1, '#8a8f99'); P.ell(30, -2, 4, 2, '#f4f4f4');
    P.rect(0, 15, 52, 18, '#dcdcdc'); P.rect(0, 15, 52, 2, '#f4f4f4'); P.rect(50, 15, 2, 18, '#a8a8a8');
    for (let x = 4; x < 40; x += 9) { P.rect(x, 20, 6, 5, '#29366f'); P.rect(x, 20, 6, 1, '#41a6f6'); }
    hdDoor(P, 26, 26, 8, 7, '#5d606b');
    P.rect(52, 12, 10, 21, '#8a8f99'); P.rect(52, 12, 10, 2, '#c2c3c7'); for (let y = 16; y < 33; y += 4) P.rect(54, y, 6, 1, '#5d606b');   // pipa uap
    P.rect(58, 24, 4, 3, '#38b764');
  });
  make('danau', 44, 8, (P, W, H) => {
    P.ell(55, 10, 53, 9, '#5fa86a'); P.ell(55, 10, 50, 7, '#2f6fbf'); P.ell(52, 9, 40, 5, '#3b7fd0');
    const r = mapRand(6); for (let i = 0; i < 24; i++) { const x = 10 + Math.floor(r() * 90), y = 5 + Math.floor(r() * 10); if (P.get(x, y) && P.get(x, y) !== '#5fa86a') P.rect(x, y, 3 + Math.floor(r() * 4), 1, i % 3 ? '#5a98e0' : '#bfe4ff'); }
  }, false);
  make('api_biru', 8, 8, (P, W, H) => {
    P.rect(4, 15, 12, 4, '#2b2a36'); P.ell(10, 10, 6, 7, '#3b5dc9'); P.ell(10, 11, 4, 5, '#41a6f6'); P.ell(10, 12, 2, 3, '#9fd4ff'); P.px(10, 13, '#ffffff');
    P.line(6, 6, 4, 1, '#3b5dc9', 2); P.line(14, 6, 16, 2, '#41a6f6', 2);
  });

  make('dinding_kelas', 96, 49, (P, W, H) => {
    P.rect(0, 0, W, H, '#e8dcc0'); P.noise(0, 0, W, H, '#e8dcc0', '#dccfb0', 0.12, 9); P.rect(0, 0, W, 6, '#c9b890'); P.rect(0, 6, W, 2, '#d8c8a0');
    P.rect(0, 100, W, 23, '#a8a8a8'); P.rect(0, 100, W, 2, '#c2c3c7'); for (let x = 0; x < W; x += 20) P.rect(x, 102, 1, 21, '#8a8f99');      // plint
    for (const x0 of [0, W - 10]) { P.rect(x0, 0, 10, H, '#7a5a3c'); P.rect(x0, 0, 3, H, '#a0703c'); P.rect(x0 + 8, 0, 2, H, '#4a3222'); }   // tiang kayu
    hdWindow(P, 172, 24, 40, 34, { curtain: '#ffcd75', frame: '#5d3a1a' });
    const r = mapRand(14); for (let i = 0; i < 6; i++) { const x = 20 + Math.floor(r() * 140), y = 10 + Math.floor(r() * 70); P.line(x, y, x + 3, y + 8, '#c9b890'); }   // retak kecil
  }, false);
  ['tipis', 'lubang', 'tebal'].forEach(st => make(`aspal_${st}`, 80, st === 'tebal' ? 8 : 5, (P, W, H) => {
    const r = mapRand(st.length + 3), base = st === 'tebal' ? '#333c57' : '#4a4f5c';
    P.rect(0, 0, W, H, base); P.rect(0, 0, W, 1, hdLite(base, 0.2));
    for (let i = 0; i < W * H / 6; i++) P.px(Math.floor(r() * W), Math.floor(r() * H), r() < 0.5 ? hdLite(base, 0.12) : hdDark(base, 0.15));
    if (st === 'lubang') for (let i = 0; i < 5; i++) { const x = 15 + i * 38; P.ell(x, Math.floor(H / 2), 7, 3, '#2a1d14'); P.ell(x - 1, Math.floor(H / 2), 4, 1, '#41a6f6'); }
    if (st === 'tebal') for (let x = 6; x < W; x += 24) P.rect(x, Math.floor(H / 2) - 1, 12, 2, '#f4f4f4');
  }, false));
}
