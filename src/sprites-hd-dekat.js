// ============================================================
//  ADEGAN DEKAT HD (tampak samping): ruang makan, SPBU, angkot, pabrik, kebun kopi, umrah, toko HP.
//  Ukuran = lama × 2,5 (kunci `${lama}_hd`), ditukar mesin saat STORY.hd. Butuh hdPainter/HDK (sprites-hd-peta.js).
// ============================================================
function buildDekatHDTextures(scene) {
  if (typeof hdPainter !== 'function') return;
  const make = (key, w, h, draw, outline = true) => { const P = hdPainter(HDK(w), HDK(h)); draw(P, P.W, P.H); if (outline) P.outline(); P.toTexture(scene, `${key}_hd`); };
  const wood = (P, x, y, w, h, c = '#7a5a3c', seed = 1) => {            // kayu berserat
    P.rect(x, y, w, h, c); const r = mapRand(seed);
    for (let j = 0; j < h; j += 2) { let xx = x; while (xx < x + w) { const len = 3 + Math.floor(r() * 9); if (r() < 0.5) P.rect(xx, y + j, Math.min(len, x + w - xx), 1, hdDark(c, 0.14)); xx += len + 2; } }
    P.rect(x, y, w, 1, hdLite(c, 0.2)); P.rect(x, y + h - 1, w, 1, hdDark(c, 0.3));
  };

  // ---------------- RUANG MAKAN ----------------
  make('jendela_malam', 34, 30, (P, W, H) => {
    wood(P, 7, 0, 71, 68, '#5a3e2a', 3);
    for (let y = 5; y < 63; y++) { const t = (y - 5) / 58; for (let x = 12; x < 73; x++) P.px(x, y, (x + y) % 2 && t * 3 % 1 > 0.85 ? hdMix('#11163a', '#26306a', t) : hdMix('#0e1335', '#202a60', t)); }   // langit malam bergradasi
    P.ell(57, 17, 7, 7, '#f4e4c1'); P.ell(55, 15, 5, 5, '#fff7dd'); P.px(59, 19, '#d9c8a0'); P.px(56, 20, '#d9c8a0'); P.rect(58, 14, 2, 2, '#e8d8b0');   // bulan
    for (let r = 9; r < 12; r++) for (let a = 0; a < 40; a++) { const x = Math.round(57 + Math.cos(a / 40 * 6.28) * r), y = Math.round(17 + Math.sin(a / 40 * 6.28) * r); const v = P.get(x, y); if (v && v[1] === '1') P.px(x, y, hdMix(v, '#3a4480', 0.5)); }
    [[20, 10], [30, 22], [42, 8], [66, 33], [22, 36], [37, 30], [48, 40], [16, 20]].forEach(([x, y], i) => { P.px(x, y, '#f4f4f4'); if (i % 3 === 0) { P.px(x - 1, y, '#8890c0'); P.px(x + 1, y, '#8890c0'); P.px(x, y - 1, '#8890c0'); P.px(x, y + 1, '#8890c0'); } });
    const roof = (x0, y0, w, h) => { for (let j = 0; j < h; j++) P.rect(x0 + Math.max(0, 4 - j), y0 + j, w - Math.max(0, 4 - j) * 2, 1, '#0a0d24'); };
    roof(12, 48, 22, 15); roof(33, 46, 24, 17); roof(58, 52, 15, 11);
    [[20, 55], [27, 55], [44, 54], [50, 57], [63, 57]].forEach(([x, y]) => { P.rect(x, y, 3, 3, '#ffcd75'); P.px(x, y, '#fff3b0'); });
    P.rect(40, 5, 4, 58, '#5a3e2a'); P.rect(12, 30, 61, 4, '#5a3e2a'); P.rect(40, 5, 1, 58, '#7a5a3c'); P.rect(12, 30, 61, 1, '#7a5a3c');   // kusen
    wood(P, 3, 64, 79, 7, '#8a6a4a', 5); P.rect(3, 71, 79, 2, '#3b2414');                                                                  // ambang
    for (const x0 of [0, 67]) {                                                                                                         // gorden berlipat
      for (let x = x0; x < x0 + 18; x++) for (let y = 2; y < 66; y++) { const f = Math.sin((x - x0) * 0.9); P.px(x, y, f > 0.4 ? '#c8475e' : f < -0.4 ? '#8a2e40' : '#b13e53'); }
      P.rect(x0, 40, 18, 3, '#ffcd75'); P.rect(x0, 41, 18, 1, '#c9a046');                                                             // tali pengikat
    }
    P.rect(0, 0, W, 2, '#c9a046'); P.rect(0, 0, W, 1, '#fff3b0'); P.ell(1, 1, 2, 2, '#c9a046'); P.ell(W - 2, 1, 2, 2, '#c9a046');     // rel kuningan
  });
  make('lampu_gantung', 12, 30, (P, W, H) => {
    P.rect(14, 0, 2, 44, '#2b2a36'); P.rect(12, 44, 6, 3, '#5d606b');
    for (let y = 46; y < 58; y++) { const h = 3 + Math.round((y - 46) * 0.9); for (let x = 15 - h; x < 15 + h; x++) P.px(x, y, x < 15 - h + 3 ? '#f59a70' : x > 15 + h - 4 ? '#c8553a' : '#ef7d57'); }
    P.rect(3, 57, 24, 2, '#b13e53'); P.rect(3, 57, 24, 1, '#d9586a');
    P.ell(15, 62, 4, 4, '#fff3b0'); P.ell(14, 61, 2, 2, '#ffffff');
  });
  make('kalender', 14, 18, (P, W, H) => {
    P.ell(17, 1, 1, 1, '#8a8f99');
    P.rect(3, 3, 30, 42, '#f4f4f4'); P.rect(31, 3, 2, 42, '#d6d6d6'); P.rect(3, 43, 30, 2, '#c2c3c7');
    P.rect(3, 3, 30, 11, '#e43b44'); P.rect(3, 3, 30, 1, '#ff7070'); P.rect(9, 6, 18, 2, '#f4f4f4'); P.rect(12, 10, 12, 1, '#ffb0b0');
    for (let k = 0; k < 6; k++) P.rect(6 + k * 5, 2, 1, 3, '#5d606b');                                                                  // ring
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) P.rect(6 + c * 4 + (c > 2 ? 1 : 0), 18 + r * 6, 2, 3, c === 5 ? '#e43b44' : '#5d606b');
    for (let a = 0; a < 30; a++) P.px(24 + Math.cos(a / 30 * 6.28) * 4, 37 + Math.sin(a / 30 * 6.28) * 3, '#e43b44');                    // tgl 20 dilingkari
  });
  make('jam_dinding', 11, 11, (P, W, H) => {
    P.ell(14, 14, 13, 13, '#3b2414'); P.ell(14, 14, 11, 11, '#f4f4f4'); P.ell(15, 15, 10, 10, '#e4e4e4'); P.ell(13, 13, 9, 9, '#f4f4f4');
    for (let k = 0; k < 12; k++) { const t = k / 12 * 6.28; P.px(14 + Math.cos(t) * 9, 14 + Math.sin(t) * 9, k % 3 ? '#8a8f99' : '#1a1c2c'); }
    P.line(14, 14, 14, 7, '#1a1c2c', 2); P.line(14, 14, 19, 16, '#1a1c2c'); P.line(14, 14, 9, 19, '#e43b44');
    P.ell(14, 14, 1, 1, '#1a1c2c'); P.rect(8, 6, 3, 1, '#ffffff'); P.px(7, 7, '#ffffff');
  });
  make('foto_keluarga', 18, 13, (P, W, H) => {
    P.rect(0, 0, W, H, '#c9a46a'); P.rect(0, 0, W, 2, '#e8c88a'); P.rect(0, 0, 2, H, '#e0bc7a'); P.rect(W - 2, 0, 2, H, '#9a7a42'); P.rect(0, H - 2, W, 2, '#8a6a32');
    P.rect(3, 3, W - 6, H - 6, '#5d3a1a');
    for (let y = 5; y < 21; y++) P.rect(5, y, W - 10, 1, hdMix('#9fd4ff', '#d8f0ff', (y - 5) / 16)); P.rect(5, 21, W - 10, 7, '#73c48f'); P.rect(5, 21, W - 10, 1, '#8fd8a8');
    [[11, '#6b6b70', '#7d8a4a'], [18, '#257179', '#ef7d57'], [26, '#1a1c2c', '#41a6f6'], [33, '#1a1c2c', '#f4f4f4']].forEach(([x, h, b], i) => {
      const y = i > 1 ? 13 : 11; P.rect(x - 2, y + 4, 5, 9 - (i > 1 ? 2 : 0), b); P.ell(x, y + 1, 2, 2, '#f4c29a'); P.rect(x - 2, y - 2, 5, 2, h); P.px(x - 1, y + 1, '#1a1c2c'); P.px(x + 1, y + 1, '#1a1c2c');
    });
    P.line(6, 6, 10, 6, '#ffffff');
  });
  make('tv_tabung', 24, 32, (P, W, H) => {
    P.line(29, 10, 22, 0, '#2b2a36'); P.line(31, 10, 40, 1, '#2b2a36'); P.ell(30, 10, 3, 2, '#3a3a4a');                                 // antena
    P.rect(2, 11, 56, 42, '#3a3a4a'); P.rect(2, 11, 56, 2, '#5a5a6a'); P.rect(55, 11, 3, 42, '#2a2a36');                                  // badan
    P.rect(6, 15, 39, 32, '#1a1c2c'); P.ell(25, 31, 18, 14, '#29366f'); P.rect(9, 18, 33, 26, '#29366f');                               // layar cembung
    P.rect(9, 18, 33, 6, '#3b5dc9'); P.rect(11, 20, 16, 2, '#f4f4f4'); P.rect(30, 20, 9, 2, '#ffcd75');
    for (let i = 0; i < 14; i++) P.rect(12 + i * 2, 36 - Math.round(i * 0.9 + Math.sin(i) * 1.5), 2, 2, '#a7f070');                 // grafik naik
    P.rect(9, 38, 33, 6, '#e43b44'); P.rect(11, 40, 18, 2, '#f4f4f4'); P.rect(31, 40, 8, 2, '#ffcd75');
    P.line(10, 19, 16, 19, 'rgba(255,255,255,0.35)'); P.rect(10, 19, 1, 6, '#5a78e0');
    P.ell(51, 20, 2, 2, '#8a8f99'); P.ell(51, 27, 2, 2, '#8a8f99'); for (let y = 33; y < 46; y += 2) P.rect(48, y, 6, 1, '#1a1c2c');   // tombol & speaker
    wood(P, 0, 53, W, 27, '#7a5a3c', 9); P.rect(3, 57, 25, 20, '#6b4a32'); P.rect(32, 57, 25, 20, '#6b4a32');
    P.rect(4, 58, 23, 1, '#8a6a4a'); P.rect(33, 58, 23, 1, '#8a6a4a'); P.rect(24, 66, 2, 3, '#c9a46a'); P.rect(34, 66, 2, 3, '#c9a46a');
  });
  make('meja_makan', 76, 20, (P, W, H) => {
    for (let y = 0; y < 26; y++) for (let x = 0; x < W; x++) {
      const chk = (Math.floor(x / 7) + Math.floor(y / 7)) % 2, base = chk ? '#f4f4f4' : '#e43b44';
      const fold = Math.sin(x * 0.12) * 0.08 + (y > 20 ? -0.08 : 0);
      P.px(x, y, fold < -0.05 ? hdDark(base, 0.1) : fold > 0.05 ? hdLite(base, 0.08) : base);
    }
    P.rect(0, 0, W, 1, '#ffffff');
    for (let x = 0; x < W; x += 5) P.rect(x, 26, 3, 2, (Math.floor(x / 7) % 2) ? '#f4f4f4' : '#e43b44');                                // tepi taplak
    for (const x of [15, 165]) { P.rect(x, 26, 10, 24, '#3b2414'); P.rect(x + 1, 26, 3, 24, '#5d3a1a'); P.rect(x + 7, 26, 2, 24, '#2a180c'); }
  });
  make('kursi', 12, 20, (P, W, H) => {
    P.rect(3, 0, 24, 5, '#4a2e1a'); P.rect(3, 0, 24, 1, '#6b4a32');
    P.rect(3, 0, 5, 50, '#3b2414'); P.rect(22, 0, 5, 50, '#3b2414'); P.rect(4, 0, 1, 50, '#5d3a1a'); P.rect(23, 0, 1, 50, '#5d3a1a');
    for (const y of [10, 20]) { P.rect(8, y, 14, 3, '#5d3a1a'); P.rect(8, y, 14, 1, '#7a5a3c'); }
  });
  make('bakul_nasi', 12, 9, (P, W, H) => {
    P.ell(15, 8, 13, 6, '#f4f4f4'); P.ell(13, 6, 8, 3, '#ffffff'); for (let i = 0; i < 14; i++) P.px(5 + (i * 7) % 20, 4 + (i * 3) % 7, '#e4e4e4');   // nasi
    for (let y = 9; y < 22; y++) { const ins = Math.round((y - 9) * 0.15); for (let x = 2 + ins; x < 28 - ins; x++) P.px(x, y, ((x + (y % 4 < 2 ? 0 : 2)) % 4 < 2) ? '#c9a46a' : '#a8784a'); }
    P.rect(3, 9, 24, 2, '#8b5a2b'); P.rect(4, 21, 22, 1, '#6b4a2a');
  });
  const plate = (P, W) => { P.ell(17, 11, 16, 3, '#a8a8ae'); P.ell(17, 9, 16, 3, '#f4f4f4'); P.ell(17, 9, 11, 2, '#e4e4e8'); P.rect(6, 7, 6, 1, '#ffffff'); };
  const tempe = (P, x, y, w = 8, h = 5) => { P.rect(x, y, w, h, '#c9a46a'); P.rect(x, y, w, 1, '#e4c48a'); P.rect(x, y + h - 1, w, 1, '#8b5a2b'); for (let i = 0; i < w * h / 6; i++) P.px(x + 1 + (i * 5) % (w - 2), y + 1 + (i * 3) % (h - 2), '#f4e4c1'); };
  make('piring_tempe', 14, 6, (P, W) => { plate(P, W); tempe(P, 5, 2); tempe(P, 14, 1); tempe(P, 23, 3); });
  make('piring_tipis', 14, 6, (P, W) => { plate(P, W); tempe(P, 14, 6, 8, 2); });
  make('teko', 10, 9, (P, W, H) => {
    P.ell(11, 14, 8, 7, '#8a8f99'); P.ell(9, 12, 5, 4, '#b8bcc4'); P.rect(6, 9, 3, 1, '#e4e4e8');
    P.rect(8, 4, 7, 3, '#5d606b'); P.ell(11, 3, 2, 1, '#2b2a36');
    P.line(18, 12, 24, 6, '#8a8f99', 2); P.line(3, 11, 1, 17, '#5d606b', 2); P.rect(1, 9, 3, 2, '#5d606b');
  });
  make('gelas_teh', 5, 7, (P, W, H) => {
    P.rect(0, 0, W, H, '#c2c3c7'); P.rect(1, 0, W - 2, H - 1, '#e8f0f4');
    for (let y = 4; y < H - 2; y++) P.rect(2, y, W - 4, 1, hdMix('#d98a4a', '#9a4a14', (y - 4) / (H - 6)));
    P.rect(2, 3, W - 4, 1, '#f0b070'); P.rect(2, 4, 1, H - 7, '#f4c48a'); P.rect(1, H - 2, W - 2, 1, '#a8a8ae');
  });
  make('tagihan', 10, 12, (P, W, H) => {
    P.rect(0, 0, W, H, '#f4f4f4'); P.rect(W - 2, 0, 2, H, '#d6d6d6'); for (let k = 0; k < 6; k++) P.px(W - 1 - k, k, null);
    P.rect(3, 3, 12, 2, '#1a1c2c'); for (const y of [8, 11, 14, 17]) { P.rect(3, y, 14, 1, '#8a8f99'); P.rect(19, y, 3, 1, '#5d606b'); }
    P.rect(11, 20, 12, 8, '#e43b44'); P.rect(12, 21, 10, 6, '#f4f4f4'); P.rect(13, 23, 8, 2, '#e43b44');
  });
  make('kalkulator', 8, 10, (P, W, H) => {
    P.rect(0, 0, W, H, '#2b2a36'); P.rect(0, 0, W, 1, '#4a4858'); P.rect(2, 2, W - 4, 6, '#3a4a2a'); P.rect(3, 3, W - 6, 4, '#a7f070');
    P.rect(9, 4, 2, 2, '#2b3a1a'); P.rect(12, 4, 2, 2, '#2b3a1a'); P.rect(15, 4, 2, 2, '#2b3a1a');
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const col = c === 3 ? '#ef7d57' : '#8a8f99'; P.rect(2 + c * 4, 10 + r * 4, 3, 3, col); P.rect(2 + c * 4, 10 + r * 4, 3, 1, hdLite(col, 0.3)); }
  });

  // ---------------- SPBU & ANGKOT ----------------
  make('spbu_kanopi', 92, 40, (P, W, H) => {
    P.rect(0, 0, W, 22, '#f4f4f4'); P.rect(0, 0, W, 2, '#ffffff'); P.rect(0, 9, W, 6, '#e43b44'); P.rect(0, 9, W, 1, '#ff7a7a'); P.rect(0, 14, W, 1, '#b13e53');
    P.rect(0, 19, W, 3, '#c2c3c7'); P.rect(2, 22, W - 4, 5, '#8a8f99'); P.rect(2, 22, W - 4, 1, '#a8acb4');
    for (let x = 18; x < W - 10; x += 30) { P.rect(x, 22, 12, 3, '#fff3b0'); P.rect(x + 2, 25, 8, 1, 'rgba(255,243,176,0.6)'); }
    for (const x of [25, 110, 195]) {
      P.rect(x, 27, 12, 70, '#c2c3c7'); P.rect(x, 27, 3, 70, '#e4e4e8'); P.rect(x + 9, 27, 3, 70, '#8a8f99');
      P.rect(x, 74, 12, 6, '#e43b44'); P.rect(x, 74, 12, 1, '#ff7a7a'); P.rect(x - 2, 94, 16, 3, '#5d606b');
    }
    P.rect(0, 96, W, 4, '#5d606b'); P.rect(0, 96, W, 1, '#8a8f99');
  });
  make('pompa_bensin', 12, 22, (P, W, H) => {
    P.rect(3, 0, 24, 52, '#f4f4f4'); P.rect(3, 0, 3, 52, '#ffffff'); P.rect(24, 0, 3, 52, '#c2c3c7');
    P.rect(3, 0, 24, 11, '#e43b44'); P.rect(3, 0, 24, 2, '#ff7a7a'); P.rect(8, 4, 14, 3, '#f4f4f4');
    P.rect(7, 16, 16, 12, '#1a1c2c'); P.rect(8, 17, 14, 4, '#2a3a1a'); P.rect(9, 18, 12, 2, '#a7f070'); P.rect(8, 22, 14, 4, '#2a3a1a'); P.rect(9, 23, 8, 2, '#a7f070');
    P.rect(8, 32, 5, 12, '#5d606b'); P.rect(8, 32, 5, 3, '#2b2a36'); P.line(10, 44, 2, 48, '#1a1c2c', 2); P.line(2, 48, 1, 32, '#1a1c2c', 2);   // nozzle & selang
    P.rect(17, 32, 6, 5, '#8a8f99'); P.rect(2, 50, 26, 5, '#8a8f99'); P.rect(2, 50, 26, 1, '#a8acb4');
  });
  make('papan_harga', 26, 50, (P, W, H) => {
    P.rect(27, 78, 10, 47, '#5d606b'); P.rect(27, 78, 3, 47, '#8a8f99');
    P.rect(0, 0, W, 80, '#1a1c2c'); P.rect(2, 2, W - 4, 15, '#e43b44'); P.rect(2, 2, W - 4, 2, '#ff7a7a'); P.rect(10, 7, 45, 5, '#f4f4f4');
    P.rect(2, 17, W - 4, 61, '#29366f'); P.rect(2, 17, W - 4, 1, '#3b4a8f');
    for (const y of [25, 42, 60]) { P.rect(7, y, 20, 10, '#f4f4f4'); P.rect(7, y + 9, 20, 1, '#c2c3c7'); P.rect(32, y, 26, 10, '#1a1c2c'); P.rect(34, y + 2, 22, 6, '#4a3a10'); P.rect(34, y + 2, 22, 1, '#ffcd75'); }
  });
  make('angkot', 40, 20, (P, W, H) => {
    P.shadow(6, H - 3, W - 10, 3, 0.3);
    P.rect(4, 6, 92, 31, '#3b5dc9'); P.rect(4, 6, 92, 4, '#5a7ae0'); P.rect(4, 33, 92, 4, '#29366f'); P.rect(92, 10, 4, 27, '#2a4aa8');
    P.rect(2, 3, 88, 4, '#3b5dc9'); P.rect(2, 3, 88, 1, '#7a9af0');                                                                 // atap
    for (let x = 12; x < 72; x += 17) { P.rect(x, 13, 13, 10, '#9fd4ff'); P.rect(x, 13, 13, 2, '#d8f4ff'); P.line(x + 2, 21, x + 7, 15, '#d8f4ff'); }
    P.rect(78, 13, 15, 10, '#9fd4ff'); P.rect(78, 13, 15, 2, '#d8f4ff'); P.rect(60, 12, 1, 22, '#29366f');                         // kaca depan & pintu geser
    P.rect(4, 28, 92, 3, '#ffcd75'); P.rect(4, 28, 92, 1, '#fff3b0');
    P.rect(92, 24, 5, 4, '#fff3b0'); P.rect(0, 32, 5, 4, '#e43b44'); P.rect(94, 34, 5, 3, '#8a8f99');
    for (const x of [22, 77]) { P.ell(x, 40, 7, 7, '#1a1c2c'); P.ell(x, 40, 4, 4, '#5d606b'); P.ell(x, 40, 2, 2, '#c2c3c7'); P.px(x - 2, 38, '#e4e4e8'); }
  });

  // ---------------- PABRIK, KOPI, UMRAH, TOKO ----------------
  make('mesin_jahit', 24, 18, (P, W, H) => {
    wood(P, 0, 20, W, 7, '#7a5a3c', 11); P.rect(5, 27, 4, 18, '#4a3222'); P.rect(51, 27, 4, 18, '#4a3222'); P.rect(5, 38, 50, 2, '#3b2414');
    P.rect(10, 5, 38, 15, '#e4e4e4'); P.rect(10, 5, 38, 2, '#ffffff'); P.rect(45, 5, 3, 15, '#c2c3c7'); P.rect(10, 5, 9, 15, '#d6d6d6');
    P.rect(12, 2, 8, 4, '#2b2a36'); P.rect(38, 8, 5, 3, '#e43b44'); P.ell(46, 12, 3, 3, '#8a8f99'); P.rect(22, 18, 1, 4, '#8a8f99');
    P.rect(26, 16, 18, 4, '#41a6f6'); P.rect(26, 16, 18, 1, '#9fd4ff'); for (let x = 28; x < 44; x += 3) P.px(x, 18, '#2a7ac0');
  });
  make('tumpukan_kaus', 16, 12, (P, W, H) => {
    ['#41a6f6', '#ef7d57', '#f4f4f4', '#38b764', '#ffcd75'].forEach((c, i) => { const y = 25 - i * 5; P.rect(3, y, 34, 5, c); P.rect(3, y, 34, 1, hdLite(c, 0.35)); P.rect(3, y + 4, 34, 1, hdDark(c, 0.3)); P.rect(15, y + 1, 10, 1, hdDark(c, 0.15)); });
  });
  make('kaus', 14, 13, (P, W, H) => {
    const c = '#41a6f6';
    P.rect(1, 3, 33, 11, c); P.rect(8, 3, 19, 30, c); P.rect(1, 3, 33, 2, hdLite(c, 0.3));
    P.line(1, 13, 7, 10, hdDark(c, 0.3)); P.line(34, 13, 28, 10, hdDark(c, 0.3)); P.rect(26, 5, 1, 27, hdDark(c, 0.2));
    P.ell(17, 3, 5, 2, '#f4f4f4'); P.ell(17, 2, 3, 1, hdDark(c, 0.4)); P.rect(12, 14, 11, 7, '#f4f4f4'); P.rect(14, 16, 7, 3, '#e43b44');   // sablon
  });
  make('kontainer', 44, 20, (P, W, H) => {
    P.rect(0, 0, W, H, '#c8384a'); P.rect(0, 0, W, 3, '#ef5a6a'); P.rect(0, H - 3, W, 3, '#8a2434');
    for (let x = 4; x < W - 2; x += 6) { P.rect(x, 4, 2, H - 8, '#a82a3c'); P.rect(x + 2, 4, 1, H - 8, '#e05a6a'); }
    P.rect(W - 18, 6, 2, H - 12, '#5d606b'); P.rect(W - 10, 6, 2, H - 12, '#5d606b'); P.rect(6, 8, 22, 6, '#f4f4f4'); P.rect(8, 10, 18, 2, '#29366f');
  });
  make('es_kopi', 10, 16, (P, W, H) => {
    const top = 10, bot = 38, xl = y => 2 + Math.round((y - top) * 0.07), xr = y => 22 - Math.round((y - top) * 0.07);
    for (let y = top; y <= bot; y++) P.rect(xl(y), y, xr(y) - xl(y) + 1, 1, '#dfe9ee');                                              // gelas plastik
    for (let y = top + 2; y < bot; y++) {                                                                                           // kopi -> susu -> gula aren
      const c = y < 20 ? '#6b4423' : y < 30 ? hdMix('#a8784a', '#e8c8a0', (y - 20) / 10) : '#f4e4c1';
      P.rect(xl(y) + 1, y, xr(y) - xl(y) - 1, 1, c);
    }
    for (const [x, y] of [[5, 13], [11, 12], [16, 14], [8, 17], [14, 18]]) {                                                   // es batu
      P.rect(x, y, 5, 4, '#cfeaf5'); P.rect(x, y, 5, 1, '#ffffff'); P.rect(x, y, 1, 4, '#ffffff'); P.rect(x + 4, y + 1, 1, 3, '#9fc8d8'); P.rect(x + 1, y + 3, 4, 1, '#9fc8d8');
    }
    P.rect(xl(12) + 1, 12, 1, 25, '#f4fbff');                                                                                        // kilau kaca
    P.rect(xr(12), top, 1, bot - top, '#b8c4ca');
    P.rect(1, 8, 23, 3, '#e4e8ec'); P.rect(1, 8, 23, 1, '#ffffff'); P.ell(12, 7, 9, 2, '#eef2f4');                                 // tutup
    P.rect(15, 0, 3, 12, '#e43b44'); P.rect(15, 0, 1, 12, '#ff7a7a');                                                    // sedotan
  });
  make('karung_kopi', 14, 14, (P, W, H) => {
    P.ell(17, 22, 12, 12, '#c9a46a'); P.rect(6, 12, 22, 21, '#c9a46a'); P.rect(10, 3, 14, 9, '#a8784a'); P.rect(9, 10, 16, 2, '#7a5a3c');
    for (let y = 13; y < 33; y += 3) P.rect(7, y, 20, 1, '#b8945a'); for (let x = 8; x < 27; x += 3) P.rect(x, 13, 1, 20, '#d8b47a');
    P.ell(17, 22, 5, 5, '#5d3a1a'); P.ell(16, 21, 2, 3, '#8b5a2b'); P.line(17, 18, 17, 26, '#3b2414');                                   // cap biji kopi
  });
  make('celengan', 16, 12, (P, W, H) => {
    P.ell(19, 15, 16, 11, '#ff77a8'); P.ell(16, 12, 10, 6, '#ff9ac1'); P.ell(12, 9, 4, 2, '#ffd9e6');
    P.rect(34, 12, 5, 7, '#ff77a8'); P.px(35, 14, '#b13e53'); P.px(37, 14, '#b13e53');                                                    // moncong
    P.rect(15, 3, 9, 2, '#1a1c2c'); P.ell(29, 10, 1, 1, '#1a1c2c'); P.rect(24, 2, 4, 4, '#ff77a8');
    for (const x of [9, 25]) { P.rect(x, 24, 5, 5, '#e05a8a'); P.rect(x, 28, 5, 1, '#b13e53'); }
    P.line(3, 14, 0, 11, '#ff77a8'); P.ell(32, 22, 2, 1, '#e05a8a');
  });
  make('brosur_umrah', 14, 18, (P, W, H) => {
    P.rect(0, 0, W, H, '#f4f4f4'); P.rect(0, 0, W, 14, '#257179'); P.rect(0, 0, W, 1, '#3a9a9a');
    P.ell(17, 22, 13, 4, '#ffcd75'); P.rect(9, 17, 17, 5, '#2b2a36'); P.rect(9, 17, 17, 1, '#ffcd75');                                // siluet bangunan kubus
    P.line(6, 7, 28, 7, '#f4f4f4'); P.line(17, 4, 15, 10, '#f4f4f4'); P.line(27, 6, 29, 4, '#f4f4f4');                                   // pesawat
    for (const y of [29, 32, 35]) P.rect(4, y, 27, 1, '#8a8f99'); P.rect(4, 38, 18, 4, '#ffcd75'); P.rect(5, 39, 16, 2, '#e0a030');
  });
  make('pintu_tutup', 46, 34, (P, W, H) => {
    P.rect(0, 0, W, 6, '#5d606b'); P.rect(0, 0, W, 1, '#8a8f99');
    for (let y = 6; y < H; y += 4) { P.rect(2, y, W - 4, 3, '#9aa3b0'); P.rect(2, y, W - 4, 1, '#b8c0cc'); P.rect(2, y + 3, W - 4, 1, '#6d7686'); }
    P.rect(0, 6, 2, H - 6, '#5d606b'); P.rect(W - 2, 6, 2, H - 6, '#5d606b');
    P.rect(46, H - 10, 22, 4, '#2b2a36'); P.rect(55, H - 12, 4, 2, '#8a8f99');                                                          // gembok & pegangan
    const r = mapRand(4); for (let i = 0; i < 40; i++) P.px(3 + Math.floor(r() * (W - 6)), 7 + Math.floor(r() * (H - 9)), '#a8784a');   // karat
  });
  make('toko_hp', 60, 44, (P, W, H) => {
    P.rect(0, 0, W, 25, '#29366f'); P.rect(2, 2, W - 4, 21, '#3b5dc9'); P.rect(2, 2, W - 4, 2, '#5a7ae0'); P.rect(10, 7, W - 20, 11, '#f4f4f4');
    for (let x = 14; x < W - 14; x += 9) P.rect(x, 10, 6, 5, '#29366f');                                                                 // huruf papan nama
    P.rect(5, 25, W - 10, H - 25, '#c9b085'); P.noise(5, 25, W - 10, H - 25, '#c9b085', '#b8a074', 0.1, 3); P.rect(5, 25, W - 10, 2, '#a98f66');
    P.rect(10, 34, W - 20, 36, '#5d606b'); P.rect(12, 36, W - 24, 32, '#9fd4ff'); P.rect(12, 36, W - 24, 4, '#c4eef5');
    for (let k = 0; k < 4; k++) P.line(20 + k * 30, 66, 34 + k * 30, 40, 'rgba(255,255,255,0.4)');
    P.rect(14, 58, W - 28, 6, '#c9a46a'); P.rect(14, 58, W - 28, 1, '#e4c48a');                                                         // rak
    for (let x = 20; x < W - 20; x += 22) { P.rect(x, 44, 10, 16, '#1a1c2c'); P.rect(x + 1, 45, 8, 12, '#41a6f6'); P.rect(x + 1, 45, 8, 3, '#9fd4ff'); P.rect(x + 4, 58, 2, 1, '#5d606b'); P.rect(x - 2, 40, 14, 3, '#e43b44'); }
    P.rect(5, H - 6, W - 10, 6, '#8a8f99'); P.rect(5, H - 6, W - 10, 1, '#a8acb4');
  });
}
