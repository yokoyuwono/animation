// ============================================================
//  SPRITE "ANDAIKAN INDONESIA 2045" (stories/indonesia-2045.js)
//  Tokoh: Nayla (anak / dokter / pelamar kerja), Pak Darman, Bu Yanti, Raya.
//  Peta Kampung Muara 2045: rusun, stasiun, kereta, tanggul laut, rumah kebanjiran.
//  Adegan dekat: puskesmas, kantor lowongan, rusun (samping), air banjir.
//  Bab 2 (2026): rumah Nayla terbuka (teras + kamar), kasur, meja, meja lipat, gambar stetoskop, bohlam, kapal di pelabuhan.
//  Tiap benda digambar langsung versi HD (×2,5); versi lama (kunci tanpa _hd) = HD diperkecil.
// ============================================================

if (typeof CHARACTERS !== 'undefined') Object.assign(CHARACTERS, {
  nayla_kecil: { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#1a1c2c', R: '#ffcd75', B: '#b13e53' } },   // 8 th, kaos kuning
  nayla_dr:    { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#1a1c2c', R: '#f4f4f4', B: '#29366f' } },   // dokter, jas putih
  nayla_kerja: { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#1a1c2c', R: '#e8eef4', B: '#2b2a36' } },   // pelamar: kemeja putih, rok hitam
  darman:      { body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#1a1c2c', R: '#3b5dc9', B: '#4a4f5c' } },   // 40 th, buruh pelabuhan
  darman_pikul:{ body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#1a1c2c', R: '#3b5dc9', B: '#4a4f5c' } },   // memanggul karung
  darman_tua:  { body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#c2c3c7', R: '#566c86', B: '#4a4f5c' } },   // 59 th
  yanti:       { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#7a2a3a', R: '#ef7d57', B: '#5d3a1a' } },   // jilbab marun, warung
  yanti_tua:   { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#8a5a6a', R: '#c97a5a', B: '#5d3a1a' } },
  raya:        { body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#1a1c2c', R: '#ff77a8', B: '#41a6f6' } },   // anak Nayla, 2 th
  pelamar_a:   { body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#1a1c2c', R: '#e8eef4', B: '#2b2a36' } },
  pelamar_b:   { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#5d3a1a', R: '#e8eef4', B: '#29366f' } },
  // bab 4–14
  nayla_ojek:  { body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#1a1c2c', R: '#257179', B: '#2b2a36' } },   // 27 th (CEMAS): helm + jaket ojek polos
  darman_tua_pikul: { body: BOY_BODY, legs: BOY_LEGS, colors: { H: '#c2c3c7', R: '#566c86', B: '#4a4f5c' } }, // 59 th, masih memanggul karung
  bidan:       { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#ff77a8', R: '#f4f4f4', B: '#29366f' } },   // bidan posyandu
  ibu_muda:    { body: GIRL_BODY, legs: GIRL_LEGS, colors: { H: '#41a6f6', R: '#ffcd75', B: '#5d3a1a' } },   // ibu di posyandu
  ojek_warga:  { body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#1a1c2c', R: '#e4a63a', B: '#2b2a36' } },   // pelanggan warung: ojek
  anak_sekolah:{ body: BOY_BODY,  legs: BOY_LEGS,  colors: { H: '#1a1c2c', R: '#f4f4f4', B: '#e43b44' } },   // seragam SD
});
if (typeof HD_LOOK !== 'undefined') Object.assign(HD_LOOK, {
  nayla_kecil: { hair: 'kuncir', top: 'kaos', legs: 'skirt' },
  nayla_dr:    { hair: 'kuncir', top: 'jas', tie: '#2a8a8f', legs: 'pants', stetoskop: true },
  nayla_kerja: { hair: 'kuncir', top: 'kemeja', legs: 'skirt', map: '#ef7d57' },
  darman:      { hair: 'short', top: 'kaos', kumis: true, skin: 'tan' },
  darman_pikul:{ hair: 'short', top: 'kaos', kumis: true, skin: 'tan', pikul: '#d8c8a0' },
  darman_tua:  { hair: 'short', top: 'kaos', kumis: true, skin: 'tan' },
  yanti:       { hair: 'hijab', top: 'celemek', legs: 'dress', apron: '#f4f4f4' },
  yanti_tua:   { hair: 'hijab', top: 'blus', legs: 'dress', kacamata: true },
  raya:        { hair: 'short', top: 'kaos', legs: 'shorts' },
  pelamar_a:   { hair: 'short', top: 'kemeja', tie: '#29366f', map: '#ef7d57' },
  pelamar_b:   { hair: 'hijab', top: 'kemeja', legs: 'skirt', hairColor: '#5d3a1a', map: '#ef7d57' },
  nayla_ojek:  { hair: 'helm', top: 'jaket' },
  darman_tua_pikul: { hair: 'short', top: 'kaos', kumis: true, skin: 'tan', pikul: '#d8c8a0' },
  bidan:       { hair: 'hijab', top: 'kemeja', legs: 'skirt' },
  ibu_muda:    { hair: 'hijab', top: 'blus', legs: 'dress' },
  ojek_warga:  { hair: 'helm', top: 'jaket', skin: 'tan' },
  anak_sekolah:{ hair: 'short', top: 'seragam', legs: 'shorts' },
});

function build2045Textures(scene) {
  if (typeof hdPainter !== 'function') return;
  // gambar HD (w×h dalam piksel lama, digambar ×2,5) -> `${key}_hd`; versi lama = HD diperkecil
  const make = (key, w, h, draw, outline = true) => {
    if (scene.textures.exists(key)) return;
    const P = hdPainter(HDK(w), HDK(h)); draw(P, P.W, P.H); if (outline) P.outline(); P.toTexture(scene, `${key}_hd`);
    const src = scene.textures.get(`${key}_hd`).getSourceImage();
    const t = scene.textures.createCanvas(key, w, h), ctx = t.getContext(); ctx.imageSmoothingEnabled = false; ctx.drawImage(src, 0, 0, w, h); t.refresh();
  };

  // ---------------- PETA (tampak atas ¾) ----------------
  make('rusun_top', 30, 34, (P, W, H) => {
    P.shadow(6, H - 4, W - 6, 4, 0.3);
    P.rect(4, 10, W - 8, H - 14, '#e8dcc0'); P.rect(W - 9, 10, 5, H - 14, '#c9b890'); P.rect(4, 10, W - 8, 3, '#b8a888');
    for (let y = 16; y < H - 10; y += 9) for (let x = 9; x < W - 12; x += 9) { hdWindow(P, x, y, 6, 6, { lit: (x + y) % 27 === 0, glass: '#7fc8f8', curtain: (x + y) % 18 === 0 ? '#ff77a8' : null }); P.rect(x - 1, y + 7, 8, 1, '#8a8f99'); }
    for (let y = 0; y < 11; y++) P.rect(2 + Math.max(0, 6 - y), y, W - 4 - Math.max(0, 6 - y) * 2, 1, y % 3 === 2 ? '#5d606b' : '#8a8f99');   // atap datar + tangki air
    P.rect(W - 20, 1, 8, 6, '#41a6f6'); P.rect(W - 20, 1, 8, 1, '#9fd4ff'); P.rect(10, 3, 6, 4, '#38b764');           // tangki & taman atap
    hdDoor(P, Math.floor(W / 2) - 5, H - 13, 10, 9, '#5d606b');
  });
  make('stasiun_top', 40, 20, (P, W, H) => {
    P.shadow(4, H - 4, W - 4, 4, 0.28);
    P.rect(2, 14, W - 4, H - 18, '#dcdcdc'); P.rect(2, 14, W - 4, 2, '#f4f4f4'); P.rect(W - 6, 14, 4, H - 18, '#a8a8a8');
    for (let y = 0; y < 15; y++) P.rect(Math.max(0, 8 - y), y, W - Math.max(0, 8 - y) * 2, 1, y % 4 === 3 ? '#1d5f63' : '#2a8a8f');   // atap lengkung teal
    P.rect(4, 1, W - 8, 1, '#5fcde4');
    for (let x = 10; x < W - 12; x += 12) { P.rect(x, 20, 8, 12, '#29366f'); P.rect(x + 1, 21, 6, 10, '#9fd4ff'); P.rect(x + 1, 21, 6, 2, '#d8f4ff'); }
    P.rect(W / 2 - 14, 17, 28, 4, '#1a1c2c'); P.rect(W / 2 - 12, 18, 24, 2, '#ffcd75');                                    // papan nama
  });
  make('kereta_top', 44, 8, (P, W, H) => {
    P.shadow(2, H - 3, W - 2, 3, 0.25);
    for (const x0 of [0, 37, 74]) {
      P.rect(x0 + 1, 2, 34, 14, '#f4f4f4'); P.rect(x0 + 1, 2, 34, 2, '#ffffff'); P.rect(x0 + 1, 13, 34, 3, '#c2c3c7');
      P.rect(x0 + 1, 8, 34, 3, '#2a8a8f'); for (let x = x0 + 4; x < x0 + 32; x += 6) P.rect(x, 4, 4, 3, '#5fcde4');
    }
    P.rect(W - 5, 4, 4, 10, '#2a8a8f'); P.rect(W - 2, 6, 2, 2, '#fff3b0'); P.rect(W - 2, 11, 2, 2, '#fff3b0');
  });
  make('tanggul_top', 64, 8, (P, W, H) => {
    P.rect(0, 2, W, 10, '#a8a8ae'); P.rect(0, 2, W, 2, '#d0d0d6'); P.rect(0, 10, W, 2, '#6d7686');
    for (let x = 0; x < W; x += 16) { P.rect(x, 2, 1, 10, '#8a8f99'); P.rect(x + 8, 4, 1, 6, '#b8bcc4'); }
    P.rect(0, 12, W, 6, '#566c86'); for (let x = 3; x < W; x += 9) P.rect(x, 14, 4, 2, '#8a8f99');                       // kaki tanggul batu
    P.rect(0, 0, W, 2, '#e4e4e8');
  }, false);
  make('rumah_banjir_top', 14, 12, (P, W, H) => {
    P.ell(17, 22, 15, 6, '#5a8fc0'); P.ell(17, 22, 12, 4, '#4a7fb0');
    for (let y = 2; y < 18; y++) { const half = Math.min(15, Math.round(1 + y * 0.95)); for (let x = 17 - half; x <= 17 + half; x++) P.px(x, y, y % 3 === 2 ? '#7a2434' : x > 17 ? '#8a2a3e' : '#a8344a'); }
    P.rect(2, 17, 30, 3, '#d8c8a8'); P.rect(2, 19, 30, 2, '#8fb8d8');                                                    // dinding tinggal sedikit
    [[4, 25], [28, 24], [12, 27]].forEach(([x, y]) => P.rect(x, y, 4, 1, '#bfe4ff'));
    P.rect(26, 12, 4, 3, '#c9a46a');                                                                                       // ember mengapung
  }, false);
  make('puskesmas_top', 32, 20, (P, W, H) => {
    P.shadow(4, H - 4, W - 4, 4, 0.28);
    P.rect(2, 20, W - 4, H - 24, '#f4f4f4'); P.rect(W - 6, 20, 4, H - 24, '#d6d6d6'); P.rect(2, 20, W - 4, 2, '#c2c3c7');
    for (let y = 0; y < 21; y++) P.rect(Math.max(0, Math.round((20 - y) * 0.6)), y, W - Math.max(0, Math.round((20 - y) * 0.6)) * 2, 1, y % 3 === 2 ? '#1d6a40' : '#38b764');
    P.rect(W / 2 - 3, 6, 6, 14, '#f4f4f4'); P.rect(W / 2 - 7, 10, 14, 6, '#f4f4f4');                                        // tanda +
    hdWindow(P, 8, 26, 8, 8, {}); hdWindow(P, W - 18, 26, 8, 8, {}); hdDoor(P, W / 2 - 5, 30, 10, H - 34, '#2a8a8f');
  });

  // ---------------- ADEGAN DEKAT (tampak samping) ----------------
  make('puskesmas', 80, 48, (P, W, H) => {
    P.shadow(4, H - 3, W - 4, 3, 0.25);
    P.rect(2, 14, W - 4, H - 16, '#f4f4f4'); P.noise(2, 14, W - 4, H - 16, '#f4f4f4', '#e8e8ec', 0.1, 4); P.rect(W - 8, 14, 6, H - 16, '#dcdce2');
    P.rect(0, 8, W, 7, '#38b764'); P.rect(0, 8, W, 2, '#5ccf7a'); P.rect(0, 14, W, 2, '#1d6a40');                       // lis atap hijau
    P.rect(W / 2 - 40, 0, 80, 9, '#1d6a40'); P.rect(W / 2 - 38, 2, 76, 5, '#f4f4f4');
    for (let x = W / 2 - 34; x < W / 2 + 34; x += 6) P.rect(x, 3, 4, 3, '#1d6a40');                                       // tulisan "PUSKESMAS"
    P.rect(18, 22, 10, 26, '#f4f4f4'); P.rect(12, 28, 22, 10, '#f4f4f4'); P.rect(19, 23, 8, 24, '#38b764'); P.rect(13, 29, 20, 8, '#38b764');   // tanda +
    hdWindow(P, 44, 30, 26, 20, { glass: '#9fd4ff' }); hdWindow(P, W - 60, 30, 26, 20, { glass: '#9fd4ff' });
    P.rect(W / 2 - 16, 58, 32, H - 61, '#29366f'); P.rect(W / 2 - 14, 60, 13, H - 63, '#9fd4ff'); P.rect(W / 2 + 1, 60, 13, H - 63, '#9fd4ff');   // pintu kaca
    P.rect(W / 2 - 14, 60, 28, 3, '#d8f4ff'); P.rect(W / 2 - 22, H - 4, 44, 4, '#c2c3c7');
    hdBush(P, 10, H - 6); hdBush(P, W - 12, H - 6);
  });
  make('rusun', 44, 76, (P, W, H) => {
    P.rect(2, 4, W - 4, H - 4, '#e8dcc0'); P.noise(2, 4, W - 4, H - 4, '#e8dcc0', '#dccfb0', 0.1, 6); P.rect(W - 8, 4, 6, H - 4, '#c9b890');
    P.rect(0, 0, W, 5, '#8a8f99'); P.rect(0, 0, W, 1, '#c2c3c7');
    for (let y = 12; y < H - 20; y += 18) {
      P.rect(2, y + 13, W - 4, 3, '#a8a8ae');                                                                              // balkon
      for (const x of [8, 40, 72]) if (x < W - 20) { hdWindow(P, x, y, 18, 12, { lit: (x + y) % 5 === 0, curtain: (x + y) % 3 ? '#ffcd75' : '#ff77a8' }); }
      P.rect(10, y + 10, 20, 2, ['#e43b44', '#41a6f6', '#ffcd75'][(y / 18 | 0) % 3]);                                      // jemuran
    }
    hdDoor(P, W / 2 - 8, H - 20, 16, 18, '#5d606b');
  });
  make('kantor_lowongan', 80, 48, (P, W, H) => {
    P.shadow(4, H - 3, W - 4, 3, 0.25);
    P.rect(2, 8, W - 4, H - 10, '#a8a8b0'); P.noise(2, 8, W - 4, H - 10, '#a8a8b0', '#9a9aa2', 0.12, 5); P.rect(W - 8, 8, 6, H - 10, '#8a8f99');
    P.rect(0, 0, W, 9, '#4a4f5c'); P.rect(0, 0, W, 2, '#6d7686');
    for (let x = 10; x < W - 20; x += 30) hdWindow(P, x, 18, 22, 18, { glass: '#7a9ab0' });
    P.rect(W / 2 - 18, 56, 36, H - 59, '#2b2a36'); P.rect(W / 2 - 16, 58, 32, H - 61, '#5d606b');                         // pintu besi tertutup
    for (let y = 60; y < H - 4; y += 4) P.rect(W / 2 - 16, y, 32, 1, '#4a4858');
    P.rect(W / 2 - 34, 42, 68, 12, '#1a1c2c'); P.rect(W / 2 - 32, 44, 64, 8, '#ffcd75');                                  // papan "LOWONGAN"
    for (let x = W / 2 - 28; x < W / 2 + 28; x += 7) P.rect(x, 46, 5, 4, '#1a1c2c');
    P.rect(16, H - 30, 22, 26, '#f4f4f4'); for (let y = H - 26; y < H - 8; y += 4) P.rect(18, y, 18, 1, '#8a8f99');        // kertas pengumuman
    P.rect(22, H - 29, 10, 3, '#e43b44');
  });
  // ---------------- BAB 2: KAMPUNG MUARA 2026 (tampak samping) ----------------
  // rumah Nayla "terbuka" (gaya rumah boneka): kiri teras beratap seng, kanan kamar tanpa dinding depan.
  // Lantai atas = y 34,6 (piksel lama) -> tokoh di lantai berdiri di y bawah-3.
  make('rumah_muara', 100, 38, (P, W, H) => {
    const FL = H - 9, T = 96, Rx = 101;                                   // lantai, batas teras | sekat | kamar
    P.shadow(2, H - 3, W - 2, 3, 0.25);
    // dinding belakang teras: tembok luar bercat biru pudar + pintu + jendela berteralis
    P.rect(4, 12, T - 4, FL - 12, '#8fb3c4'); P.noise(4, 12, T - 4, FL - 12, '#8fb3c4', '#7fa3b4', 0.12, 3);
    P.rect(4, FL - 14, T - 4, 14, '#9a8a6a'); P.noise(4, FL - 14, T - 4, 14, '#9a8a6a', '#8a7a5a', 0.2, 5);   // bekas rob (kotor kecoklatan)
    P.rect(4, FL - 15, T - 4, 1, '#6f6248');
    hdDoor(P, 50, 34, 20, FL - 34, '#8b5a2b'); P.rect(52, 50, 2, 2, '#ffcd75');
    hdWindow(P, 14, 30, 24, 20, { glass: '#3d4f66' }); for (let x = 18; x < 36; x += 5) P.rect(x, 31, 1, 18, '#2b2a36');
    // sekat (potongan bata)
    P.rect(T, 12, Rx - T, FL - 12, '#a0503c'); for (let y = 14; y < FL; y += 4) P.rect(T, y, Rx - T, 1, '#d8b8a0');
    // kamar: dinding dalam hijau muda, noda lembap di bawah, jendela kecil, paku + baju, kalender
    P.rect(Rx, 12, W - Rx - 5, FL - 12, '#b8d4a8'); P.noise(Rx, 12, W - Rx - 5, FL - 12, '#b8d4a8', '#a8c498', 0.1, 7);
    P.rect(Rx, FL - 16, W - Rx - 5, 16, '#a09a72'); P.noise(Rx, FL - 16, W - Rx - 5, 16, '#a09a72', '#8f8a62', 0.22, 8);
    P.rect(Rx, FL - 17, W - Rx - 5, 1, '#7a7452');
    for (let i = 0; i < 6; i++) P.rect(Rx + 10 + i * 23, FL - 17 - (i % 3) * 2, 6, 2 + (i % 3) * 2, 'rgba(110,100,70,0.35)');    // rembesan
    hdWindow(P, 196, 22, 22, 18, { glass: '#9fd4ff' }); P.rect(194, 40, 26, 2, '#7a5a3c');
    P.rect(150, 22, 2, 2, '#4a4f5c'); P.rect(144, 24, 14, 16, '#ef7d57'); P.rect(144, 24, 14, 2, '#c95f3c'); P.rect(149, 24, 4, 3, '#b8d4a8');   // baju digantung
    P.rect(W - 5, 12, 5, FL - 12, '#a0503c'); for (let y = 14; y < FL; y += 4) P.rect(W - 5, y, 5, 1, '#d8b8a0');
    // lantai semen (teras & kamar), retak halus
    P.rect(0, FL, W, H - FL, '#a8a090'); P.rect(0, FL, W, 2, '#c8c0ae'); P.rect(0, H - 2, W, 2, '#7a7466');
    P.noise(0, FL + 2, W, H - FL - 4, '#a8a090', '#989080', 0.2, 9); P.line(40, FL + 3, 52, FL + 6, '#7a7466'); P.line(170, FL + 4, 182, FL + 3, '#7a7466');
    // tiang teras kayu
    for (const x of [2, 88]) { P.rect(x, 12, 5, FL - 12, '#8b5a2b'); P.rect(x, 12, 1, FL - 12, '#a8744a'); P.rect(x + 4, 12, 1, FL - 12, '#5d3a1a'); }
    // atap seng bergelombang + karat, balok kayu di bawahnya
    P.rect(0, 9, W, 3, '#5d3a1a');
    for (let x = 0; x < W; x++) for (let y = 0; y < 9; y++) {
      const c = x % 5 === 0 ? '#6d7686' : x % 5 === 1 ? '#c2c3c7' : '#9aa1ad';
      P.px(x, y, y === 0 ? '#d0d4dc' : c);
    }
    [[22, 2, 14, 5], [120, 1, 20, 6], [200, 3, 12, 4], [70, 4, 8, 4]].forEach(([x, y, w, h]) => { P.rect(x, y, w, h, 'rgba(160,80,40,0.55)'); P.rect(x + 2, y + 1, w - 5, h - 2, 'rgba(120,50,20,0.4)'); });
    P.rect(0, 8, W, 1, '#4a4f5c');
  });
  make('meja_kayu', 22, 11, (P, W, H) => {
    P.shadow(2, H - 2, W - 2, 2, 0.25);
    P.rect(0, 0, W, 5, '#8b5a2b'); P.rect(0, 0, W, 1, '#c9a46a'); P.rect(0, 4, W, 1, '#5d3a1a');
    for (let x = 6; x < W - 6; x += 12) P.rect(x, 2, 7, 1, '#a0703c');
    for (const x of [3, W - 7]) { P.rect(x, 5, 4, H - 5, '#6b4422'); P.rect(x, 5, 1, H - 5, '#8b5a2b'); }
    P.rect(6, H - 8, W - 12, 2, '#6b4422');
  });
  make('meja_lipat', 16, 7, (P, W, H) => {
    P.rect(0, 0, W, 4, '#c97a3a'); P.rect(0, 0, W, 1, '#efa56a'); P.rect(0, 3, W, 1, '#8b4a22');
    P.line(4, 4, 12, H - 1, '#5d3a1a', 2); P.line(W - 5, 4, W - 13, H - 1, '#5d3a1a', 2);
  });
  make('kasur', 26, 6, (P, W, H) => {
    P.shadow(2, H - 2, W - 2, 2, 0.25);
    P.rect(1, 3, W - 2, H - 4, '#e8e0d0'); for (let x = 3; x < W - 2; x += 6) P.rect(x, 3, 3, H - 4, '#d07a8a');   // kasur kapuk bergaris
    P.rect(1, 3, W - 2, 1, '#f4f4f4'); P.rect(1, H - 2, W - 2, 1, '#a89a88');
    P.ell(10, 4, 7, 3, '#f4f4f4'); P.ell(10, 4, 5, 2, '#ffffff');                                                     // bantal
  });
  make('gambar_stetoskop', 20, 16, (P, W, H) => {
    P.rect(1, 1, W - 2, H - 2, '#f8f4e8'); P.rect(1, 1, W - 2, 1, '#ffffff'); for (let y = 8; y < H - 2; y += 6) P.rect(3, y, W - 6, 1, '#d8e4f0');
    const C = '#e43b44', B = '#3b5dc9';                                                                                // coretan krayon anak
    for (let a = 0; a <= 1.0001; a += 0.02) { const t = Math.PI * (1 + a); P.rect(Math.round(25 + Math.cos(t) * 12), Math.round(10 - Math.sin(t) * 10), 2, 2, C); }
    P.line(14, 10, 14, 6, C, 2); P.line(37, 10, 37, 6, C, 2);
    P.line(25, 20, 24, 26, B, 2); P.line(24, 26, 30, 31, B, 2); P.ell(33, 32, 3, 3, '#8a8f99'); P.ell(33, 32, 1, 1, '#c2c3c7');
    P.ell(12, 31, 2, 2, '#ffcd75'); P.px(9, 28, '#ffcd75'); P.px(15, 28, '#ffcd75'); P.px(12, 27, '#ffcd75');           // bintang kecil
    P.rect(40, 30, 6, 2, '#38b764'); P.rect(42, 28, 2, 6, '#38b764');                                                     // tanda +
  });
  make('bohlam', 6, 14, (P, W, H) => {
    P.rect(7, 0, 1, H - 9, '#1a1c2c');
    P.rect(6, H - 10, 3, 3, '#4a4f5c'); P.ell(7, H - 5, 4, 4, '#ffe08a'); P.ell(6, H - 6, 2, 2, '#fff3b0'); P.px(6, H - 7, '#ffffff');
  });
  make('kapal_jauh', 60, 22, (P, W, H) => {                                                                            // pelabuhan di cakrawala
    P.rect(8, 22, 120, 22, '#7a2434'); P.rect(8, 22, 120, 3, '#a8344a'); P.rect(12, 40, 112, 4, '#4a1c28');           // lambung
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) P.rect(16 + i * 11, 10 + j * 6, 10, 5, ['#2a8a8f', '#ef7d57', '#3b5dc9', '#ffcd75', '#b13e53'][(i + j * 2) % 5]);
    P.rect(108, 2, 16, 20, '#e8e8ea'); P.rect(108, 2, 16, 2, '#ffffff'); for (let x = 110; x < 122; x += 4) P.rect(x, 7, 2, 2, '#29366f');
    P.rect(128, 4, 3, 40, '#e4a63a'); P.rect(120, 4, 22, 3, '#e4a63a'); P.line(131, 6, 142, 20, '#4a4f5c');              // derek
    P.rect(W - 8, 30, 8, 25, '#6d7686'); P.rect(W - 9, 30, 9, 2, '#8a8f99');                                              // ujung dermaga
  }, false);
  // ---------------- BAB 3: WARUNG MALAM (TV berita) ----------------
  make('layar_mati', 16, 13, (P, W, H) => {                                                                          // tutup layar tv_tabung saat dimatikan
    P.rect(0, 0, W, H, '#1a1c2c'); P.ell(20, 16, 18, 14, '#20243a'); P.rect(3, 3, W - 6, H - 6, '#20243a');
    P.line(6, 5, 14, 5, 'rgba(255,255,255,0.18)'); P.rect(6, 5, 1, 7, 'rgba(255,255,255,0.12)'); P.ell(20, 16, 1, 1, '#41a6f6');
  }, false);
  make('awan_pikir', 44, 32, (P, W, H) => {                                                                          // gelembung pikiran
    const C = '#f4f4f4', E = '#c9d6e3';
    [[30, 34, 26, 20], [62, 30, 24, 20], [86, 38, 20, 16], [24, 52, 18, 14], [52, 54, 26, 16], [82, 56, 18, 13]].forEach(([x, y, rx, ry]) => P.ell(x, y, rx, ry, E));
    [[30, 32, 24, 18], [62, 28, 22, 18], [86, 36, 18, 14], [24, 50, 16, 12], [52, 52, 24, 14], [82, 54, 16, 11]].forEach(([x, y, rx, ry]) => P.ell(x, y, rx, ry, C));
    P.ell(58, 72, 5, 4, C); P.ell(66, 77, 3, 2, C);                                                                    // titik ekor ke bawah
  });
  make('bendera_mini', 10, 16, (P, W, H) => {
    P.rect(4, 2, 2, H - 2, '#8b5a2b'); P.rect(4, 2, 1, H - 2, '#c9a46a'); P.ell(5, 2, 2, 2, '#ffcd75');
    for (let x = 6; x < 23; x++) { const d = Math.round(Math.sin(x * 0.4) * 1.2); P.rect(x, 4 + d, 1, 7, '#e43b44'); P.rect(x, 11 + d, 1, 7, '#f4f4f4'); }
    P.rect(6, 4, 1, 14, 'rgba(0,0,0,0.12)');
  });
  // air banjir/rob (lapisan transparan bergelombang): air_banjir 40 tinggi (lama), air_rob 64 tinggi (cukup untuk 9:16 vLow)
  [['air_banjir', 40], ['air_rob', 64], ['air_dalam', 120]].forEach(([key, hh]) => make(key, 200, hh, (P, W, H) => {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const top = 4 + Math.round(Math.sin(x * 0.12) * 2 + Math.sin(x * 0.05) * 1.5);
      if (y < top) continue;
      P.px(x, y, y === top ? 'rgba(214,236,250,0.85)' : y < top + 3 ? 'rgba(120,170,210,0.75)' : 'rgba(80,120,160,0.68)');
    }
    const r = mapRand(9); for (let i = 0; i < 90 * hh / 40; i++) { const x = Math.floor(r() * W), y = 10 + Math.floor(r() * (H - 12)); P.rect(x, y, 4 + Math.floor(r() * 8), 1, 'rgba(200,230,250,0.6)'); }
  }, false));

  // ================= BAB 4–14 =================
  // ---------- peta ----------
  make('pipa_top', 120, 4, (P, W, H) => {                                                                            // pipa air bersih (tampak atas)
    P.rect(0, 3, W, 5, '#2f6fbf'); P.rect(0, 3, W, 1, '#9fd4ff'); P.rect(0, 7, W, 1, '#1d4f8f');
    for (let x = 8; x < W; x += 36) { P.rect(x, 1, 4, 9, '#5fcde4'); P.rect(x, 1, 4, 1, '#d8f4ff'); }                 // sambungan
  });
  make('pompa_top', 8, 8, (P, W, H) => {                                                                             // sumur bor (tampak atas)
    P.shadowEll(10, 14, 8, 4, 0.3); P.ell(10, 10, 7, 7, '#8a8f99'); P.ell(10, 10, 5, 5, '#3b5dc9'); P.ell(9, 9, 2, 2, '#7fa3f0');
    P.rect(14, 2, 5, 9, '#4a4f5c'); P.rect(14, 2, 5, 1, '#8a8f99');
  });
  // ---------- pesisir (tampak samping) ----------
  make('tanggul', 96, 26, (P, W, H) => {                                                                             // tanggul laut: pagar + jalan di atas, dinding beton
    const top = 12;
    for (let x = 4; x < W; x += 20) { P.rect(x, 0, 3, top, '#c2c3c7'); P.rect(x, 0, 1, top, '#f4f4f4'); }           // tiang pagar
    P.rect(0, 2, W, 2, '#e8e8ec'); P.rect(0, 7, W, 2, '#c2c3c7');                                                       // pagar
    P.rect(0, top, W, 8, '#d0d0d6'); P.rect(0, top, W, 2, '#f4f4f4'); P.rect(0, top + 7, W, 1, '#8a8f99');               // jalan di atas tanggul
    P.rect(0, top + 8, W, H - top - 8, '#a8a8ae'); P.noise(0, top + 8, W, H - top - 8, '#a8a8ae', '#9a9aa2', 0.12, 21);
    for (let x = 0; x < W; x += 30) P.rect(x, top + 8, 1, H - top - 8, '#8a8f99');                                     // sambungan panel
    for (let y = top + 22; y < H; y += 14) P.rect(0, y, W, 1, '#94949c');
    P.rect(0, H - 8, W, 8, '#7a7f8c'); P.noise(0, H - 8, W, 8, '#7a7f8c', '#4f7a4f', 0.15, 22);                         // kaki tanggul berlumut
    [[18, top + 30, 2], [70, top + 26, 3], [150, top + 34, 2], [200, top + 28, 3]].forEach(([x, y, w]) => P.rect(x, y, w, 6, '#86868e'));
  });
  make('cipratan', 40, 18, (P, W, H) => {                                                                           // ombak pecah di atas tanggul
    [[20, 34, 16, 10], [46, 26, 18, 14], [74, 30, 16, 12], [36, 16, 10, 8], [60, 12, 10, 8]].forEach(([x, y, rx, ry]) => P.ell(x, y, rx, ry, '#c4eef5'));
    [[20, 32, 12, 7], [46, 24, 14, 10], [74, 28, 12, 8], [60, 10, 6, 5]].forEach(([x, y, rx, ry]) => P.ell(x, y, rx, ry, '#ffffff'));
    [[8, 8], [88, 14], [30, 4], [80, 4], [52, 2]].forEach(([x, y]) => P.rect(x, y, 3, 3, '#ffffff'));
  }, false);
  make('bata', 20, 5, (P, W, H) => {                                                                                 // dua lapis bata merah
    P.rect(0, 0, W, H, '#d8c8a8');
    for (let r = 0; r < 2; r++) for (let x = (r ? -6 : 0); x < W; x += 12) {
      P.rect(x + 1, r * 6 + 1, 10, 5, '#b1503c'); P.rect(x + 1, r * 6 + 1, 10, 1, '#d47a5a'); P.rect(x + 1, r * 6 + 5, 10, 1, '#8a3a2c');
    }
  });
  make('pompa_air', 12, 16, (P, W, H) => {                                                                           // pompa air tanah (sumur bor) + pipa
    P.shadow(2, H - 3, W - 2, 3, 0.3);
    P.rect(12, 18, 6, H - 18, '#8a8f99'); P.rect(12, 18, 2, H - 18, '#c2c3c7');                                        // pipa masuk tanah
    P.rect(4, 8, 22, 12, '#3b5dc9'); P.rect(4, 8, 22, 2, '#7fa3f0'); P.rect(4, 18, 22, 2, '#29366f');                    // mesin
    for (let x = 7; x < 24; x += 4) P.rect(x, 11, 2, 6, '#29366f');
    P.rect(24, 12, 6, 4, '#8a8f99'); P.rect(26, 4, 4, 10, '#8a8f99'); P.rect(26, 4, 4, 1, '#c2c3c7');                      // pipa keluar
    P.rect(2, 2, 8, 6, '#e4a63a'); P.rect(3, 3, 3, 2, '#fff3b0');                                                         // saklar
  });
  // ---------- kerja ----------
  make('kereta_samping', 120, 24, (P, W, H) => {                                                                     // kereta komuter (tampak samping), 2 gerbong
    for (const x0 of [0, 150]) {
      const w = 148;
      P.rect(x0 + 2, 6, w - 4, 46, '#f4f4f4'); P.rect(x0 + 2, 6, w - 4, 3, '#ffffff'); P.rect(x0 + 2, 46, w - 4, 6, '#c2c3c7');
      P.rect(x0 + 2, 34, w - 4, 6, '#2a8a8f'); P.rect(x0 + 2, 40, w - 4, 2, '#5fcde4');
      for (let x = x0 + 12; x < x0 + w - 16; x += 22) hdWindow(P, x, 13, 16, 15, { glass: '#7fc8f8', frame: '#29366f' });
      for (const dx of [40, 98]) { P.rect(x0 + dx, 12, 10, 34, '#c2c3c7'); P.rect(x0 + dx + 1, 13, 8, 20, '#9fd4ff'); }   // pintu
      for (const dx of [18, 40, w - 40, w - 18]) { P.ell(x0 + dx, 54, 6, 5, '#2b2a36'); P.ell(x0 + dx, 54, 2, 2, '#8a8f99'); }
    }
    P.rect(W - 8, 14, 6, 18, '#2a8a8f'); P.rect(W - 4, 30, 3, 4, '#fff3b0');                                             // moncong + lampu
    P.rect(0, 57, W, 3, '#4a4f5c');                                                                                       // rel
  });
  make('kunci', 8, 10, (P, W, H) => {
    for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const d = Math.hypot(x, y); if (d <= 6.4 && d >= 3) P.px(10 + x, 7 + y, d < 4 ? '#e4a63a' : x + y < -3 ? '#fff3b0' : '#ffcd75'); }
    P.rect(9, 12, 3, 12, '#ffcd75'); P.rect(9, 12, 1, 12, '#fff3b0'); P.rect(12, 18, 4, 2, '#e4a63a'); P.rect(12, 22, 3, 2, '#e4a63a');
    P.rect(4, 1, 2, 4, '#e43b44');                                                                                        // gantungan
  });
  // ---------- jendela bonus demografi (raksasa) ----------
  const jendela = mode => (P, W, H) => {
    const open = mode !== 'tutup';
    const F = '#8b5a2b', F2 = '#5d3a1a', F3 = '#c9a46a';
    const cx = W / 2, ox = 30, ow = W - 60, oy = 18, oh = H - 34;                                                         // lubang jendela
    P.rect(ox - 8, oy - 8, ow + 16, oh + 16, F); P.rect(ox - 8, oy - 8, ow + 16, 3, F3); P.rect(ox - 8, oy + oh + 5, ow + 16, 3, F2);
    for (let y = 0; y < oy; y++) { const half = Math.round((ow / 2 + 8) * Math.sqrt(Math.max(0, 1 - ((oy - y) / oy) ** 2))); P.rect(cx - half, y, half * 2, 1, y < 3 ? F3 : F); }   // lengkung atas
    if (open) {
      for (let y = oy; y < oy + oh; y++) P.rect(ox, y, ow, 1, hdMix('#9fd4ff', '#fff3b0', (y - oy) / oh * 0.7));       // langit terang
      P.ell(cx, oy + oh - 18, 16, 16, '#ffe08a'); P.ell(cx, oy + oh - 18, 11, 11, '#fff3b0');                            // matahari terbit
      P.rect(ox, oy + oh - 14, ow, 14, '#38b764'); P.rect(ox, oy + oh - 14, ow, 2, '#7ae08a');                          // bukit
      for (const x of [ox + 14, ox + ow - 30]) { P.rect(x, oy + oh - 30, 12, 16, '#e8dcc0'); for (let y = oy + oh - 27; y < oy + oh - 16; y += 5) P.rect(x + 2, y, 8, 2, '#7fc8f8'); }   // gedung jauh
      // daun jendela terbuka ke samping (dilihat miring); 'separuh' -> daun kiri sudah menutup
      if (mode === 'separuh') {
        P.rect(ox, oy, ow / 2, oh, '#a8744a'); for (let x = ox + 3; x < ox + ow / 2 - 2; x += 7) P.rect(x, oy, 1, oh, '#8b5a2b');
        P.rect(ox + 4, oy + 6, ow / 2 - 8, oh / 2 - 9, '#8b5a2b'); P.rect(ox + 4, oy + oh / 2 + 3, ow / 2 - 8, oh / 2 - 9, '#8b5a2b');
      }
      for (const s of (mode === 'separuh' ? [1] : [-1, 1])) for (let y = oy - 6; y < oy + oh + 6; y++) {
        const x0 = s < 0 ? ox - 30 : ox + ow + 8;
        for (let x = 0; x < 22; x++) P.px(x0 + (s < 0 ? x : 21 - x), y + Math.round(x * 0.25), x % 7 === 0 ? F2 : x < 3 ? F3 : '#a8744a');
      }
    } else {
      for (const s of [0, 1]) {                                                                                           // dua daun jendela tertutup
        const x0 = ox + s * ow / 2;
        P.rect(x0, oy, ow / 2, oh, '#a8744a');
        for (let x = x0 + 3; x < x0 + ow / 2 - 2; x += 7) P.rect(x, oy, 1, oh, '#8b5a2b');
        P.rect(x0 + 4, oy + 6, ow / 2 - 8, oh / 2 - 9, '#8b5a2b'); P.rect(x0 + 4, oy + oh / 2 + 3, ow / 2 - 8, oh / 2 - 9, '#8b5a2b');
        P.rect(x0 + 6, oy + 8, ow / 2 - 12, oh / 2 - 13, '#9a6a40'); P.rect(x0 + 6, oy + oh / 2 + 5, ow / 2 - 12, oh / 2 - 13, '#9a6a40');
      }
      P.rect(cx - 1, oy, 2, oh, F2); P.rect(cx - 5, oy + oh / 2 - 3, 10, 6, '#c2c3c7'); P.rect(cx - 2, oy + oh / 2 - 1, 4, 2, '#4a4f5c');   // gerendel
    }
    P.rect(ox - 14, oy + oh + 6, ow + 28, 6, F3); P.rect(ox - 14, oy + oh + 11, ow + 28, 2, F2);                          // ambang
  };
  make('jendela_buka', 64, 56, jendela('buka'));
  make('jendela_separuh', 64, 56, jendela('separuh'));
  make('jendela_tutup', 64, 56, jendela('tutup'));
  // ---------- warung 2045 ----------
  make('buku_utang', 12, 5, (P, W, H) => {
    P.rect(1, 3, W - 2, H - 4, '#f4ecd8'); for (let y = 5; y < H - 2; y += 2) P.rect(2, y, W - 5, 1, '#d8cfb8');
    P.rect(0, 1, W, 3, '#b13e53'); P.rect(0, H - 2, W, 2, '#b13e53'); P.rect(W - 3, 1, 3, H - 1, '#7a2434');
  });
  make('buku_utang_tebal', 12, 12, (P, W, H) => {
    P.rect(1, 3, W - 2, H - 4, '#f4ecd8'); for (let y = 5; y < H - 2; y += 2) P.rect(2, y, W - 5, 1, y % 6 === 1 ? '#c8bfa8' : '#e0d8c0');
    for (const [y, c] of [[9, '#ffcd75'], [15, '#41a6f6'], [21, '#ef7d57']]) P.rect(W - 6, y, 6, 3, c);                  // kertas selip
    P.rect(0, 1, W, 3, '#b13e53'); P.rect(0, H - 2, W, 2, '#b13e53'); P.rect(W - 3, 1, 3, H - 1, '#7a2434');
  });
  make('piring_kecap', 14, 7, (P, W, H) => {                                                                         // nasi + kecap, tanpa lauk
    P.ell(17, 12, 16, 4, '#c2c3c7'); P.ell(17, 11, 15, 4, '#f4f4f4'); P.ell(17, 11, 11, 2, '#e8e8ec');
    P.ell(15, 8, 8, 5, '#ffffff'); P.ell(14, 6, 5, 3, '#f8f8f8');
    [[12, 6, 5], [15, 8, 6], [18, 5, 3]].forEach(([x, y, w]) => P.rect(x, y, w, 1, '#3a2418'));
    P.ell(20, 9, 2, 1, '#5d3a1a');
  });
  make('kecap', 4, 11, (P, W, H) => {
    P.rect(3, 8, 5, H - 9, '#2b1a12'); P.rect(3, 8, 1, H - 9, '#5d3a1a'); P.rect(4, 3, 3, 6, '#2b1a12'); P.rect(4, 1, 3, 2, '#e43b44');
    P.rect(3, 14, 5, 6, '#ffcd75'); P.rect(4, 16, 3, 1, '#b13e53');
  });
  make('panci', 12, 7, (P, W, H) => {
    P.rect(4, 5, 22, 12, '#a8a8ae'); P.rect(4, 5, 22, 2, '#e4e4e8'); P.rect(22, 5, 4, 12, '#8a8f99');
    P.rect(2, 3, 26, 3, '#c2c3c7'); P.rect(12, 0, 6, 3, '#4a4f5c'); P.rect(0, 9, 4, 2, '#4a4f5c'); P.rect(26, 9, 4, 2, '#4a4f5c');
  });
  make('tas_ungsi', 12, 10, (P, W, H) => {                                                                           // buntelan kain pengungsi
    P.shadow(2, H - 3, W - 2, 3, 0.3);
    P.ell(15, 15, 13, 9, '#3b5dc9'); P.ell(13, 13, 9, 6, '#5a7fe0'); for (let i = 0; i < 6; i++) P.px(8 + i * 3, 12 + (i % 2) * 4, '#ffcd75');
    P.rect(11, 2, 8, 6, '#3b5dc9'); P.rect(9, 4, 4, 3, '#29366f'); P.rect(18, 4, 4, 3, '#29366f');                        // simpul
  });
  // ---------- kesehatan ----------
  make('obat', 8, 7, (P, W, H) => {
    P.rect(2, 4, 10, 13, '#f4f4f4'); P.rect(2, 4, 2, 13, '#ffffff'); P.rect(3, 1, 8, 4, '#e43b44');
    P.rect(4, 8, 6, 4, '#38b764'); P.rect(6, 7, 2, 6, '#f4f4f4');
    P.rect(13, 9, 6, 8, '#c2c3c7'); for (const [x, y] of [[14, 10], [17, 10], [14, 14], [17, 14]]) P.rect(x, y, 2, 2, '#ffcd75');   // strip pil
  });
  make('timbangan', 18, 9, (P, W, H) => {                                                                            // timbangan bayi
    P.shadow(2, H - 3, W - 2, 3, 0.3);
    P.ell(22, 7, 20, 6, '#f4f4f4'); P.ell(22, 8, 18, 4, '#d8e4f0');                                                       // baki
    P.rect(6, 12, 34, 9, '#41a6f6'); P.rect(6, 12, 34, 2, '#9fd4ff'); P.rect(6, 19, 34, 2, '#2f6fbf');
    P.rect(16, 14, 14, 5, '#1a1c2c'); P.rect(18, 15, 10, 3, '#a7f070');
  });
  make('buku_kia', 8, 10, (P, W, H) => {
    P.rect(1, 1, W - 2, H - 2, '#ff77a8'); P.rect(1, 1, 3, H - 2, '#d04f86'); P.rect(6, 4, W - 9, 6, '#ffffff');
    P.ell(12, 16, 3, 3, '#ffcd75'); P.ell(12, 16, 1, 1, '#ef7d57');
  });
  const kms = ok => (P, W, H) => {                                                                                  // grafik pertumbuhan (KMS)
    P.rect(0, 0, W, H, '#fbf6e8'); P.rect(0, 0, W, 7, ok ? '#38b764' : '#e43b44'); for (let x = 4; x < W - 10; x += 6) P.rect(x, 2, 4, 3, '#ffffff');
    const band = (y0, col) => { for (let x = 6; x < W - 4; x++) { const y = Math.round(y0 - (x - 6) * 0.42); P.rect(x, y, 1, 8, col); } };
    band(H - 12, '#ffcd75'); band(H - 20, '#a7f070'); band(H - 28, '#a7f070');
    P.rect(6, 9, 1, H - 13, '#8a8f99'); P.rect(6, H - 4, W - 10, 1, '#8a8f99');
    const pts = ok ? [[10, H - 22], [20, H - 26], [30, H - 30], [40, H - 34], [52, H - 40]] : [[10, H - 22], [20, H - 22], [30, H - 18], [40, H - 15], [52, H - 12]];
    for (let i = 0; i < pts.length - 1; i++) P.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], '#29366f', 2);
    const [lx, ly] = pts[pts.length - 1]; P.ell(lx, ly, 3, 3, ok ? '#1d6a40' : '#e43b44'); P.px(lx - 1, ly - 1, '#ffffff');
  };
  make('kms_ok', 26, 20, kms(true));
  make('kms_bawah', 26, 20, kms(false));
  make('posyandu', 76, 44, (P, W, H) => {
    P.shadow(4, H - 3, W - 4, 3, 0.25);
    P.rect(6, 22, W - 12, H - 24, '#f4ecd8'); P.noise(6, 22, W - 12, H - 24, '#f4ecd8', '#e8dcc0', 0.1, 31); P.rect(W - 12, 22, 6, H - 24, '#d8c8a8');
    for (let y = 0; y < 18; y++) P.rect(Math.max(0, 12 - y), 6 + y, W - Math.max(0, 12 - y) * 2, 1, y % 3 === 2 ? '#1d5f63' : '#2a8a8f');   // atap
    P.rect(W / 2 - 50, 26, 100, 14, '#ff77a8'); P.rect(W / 2 - 48, 28, 96, 10, '#ffffff');                                 // papan POSYANDU
    for (let x = W / 2 - 42; x < W / 2 + 40; x += 8) P.rect(x, 30, 6, 6, '#d04f86');
    hdWindow(P, 18, 50, 26, 22, { glass: '#9fd4ff', curtain: '#ff77a8' }); hdWindow(P, W - 46, 50, 26, 22, { glass: '#9fd4ff', curtain: '#ff77a8' });
    hdDoor(P, W / 2 - 12, 52, 24, H - 55, '#2a8a8f');
    for (let x = 10; x < W - 10; x += 14) P.rect(x, H - 4, 8, 2, '#ff77a8');                                              // bendera kecil di bawah
    hdBush(P, 10, H - 6); hdBush(P, W - 12, H - 6);
  });
  // ---------- bab 12–14 ----------
  make('piring_nasi', 14, 7, (P, W, H) => {                                                                          // nasi putih saja
    P.ell(17, 12, 16, 4, '#c2c3c7'); P.ell(17, 11, 15, 4, '#f4f4f4'); P.ell(17, 11, 11, 2, '#e8e8ec');
    P.ell(16, 8, 8, 5, '#ffffff'); P.ell(15, 6, 5, 3, '#f8f8f8'); P.px(13, 5, '#e8e8ec'); P.px(18, 7, '#e8e8ec');
  });
  make('tiang_ukur', 6, 40, (P, W, H) => {                                                                           // tiang ukur muka air/tanah
    P.rect(5, 0, 6, H, '#f4f4f4'); P.rect(5, 0, 2, H, '#ffffff'); P.rect(10, 0, 1, H, '#c2c3c7');
    for (let y = 0; y < H; y += 10) P.rect(5, y, 6, 5, '#e43b44');
    for (let y = 0; y < H; y += 5) P.rect(11, y, 3, 1, '#1a1c2c');
    P.rect(3, H - 3, 10, 3, '#4a4f5c');
  });
  make('garis_tengah', 2, 120, (P, W, H) => {
    for (let y = 0; y < H; y += 14) P.rect(0, y, W, 9, '#f4f4f4');
  }, false);
  make('kabut_cemas', 96, 150, (P, W, H) => { P.rect(0, 0, W, H, 'rgba(42,53,80,0.38)'); }, false);
  make('catatan', 120, 84, (P, W, H) => {                                                                            // buku catatan Andi (terbuka)
    P.shadow(6, H - 6, W - 6, 6, 0.35);
    P.rect(4, 4, W - 8, H - 10, '#fbf6e8'); P.rect(4, 4, W - 8, 3, '#ffffff'); P.rect(W - 8, 4, 4, H - 10, '#e8dcc0');
    for (let y = 30; y < H - 10; y += 18) P.rect(16, y, W - 32, 1, '#a8c8e8');
    P.rect(30, 8, 2, H - 16, '#f0a0a8');                                                                                  // garis margin
    for (let y = 14; y < H - 12; y += 12) { P.ell(10, y, 3, 3, '#8a8f99'); P.ell(10, y, 1, 1, '#4a4f5c'); }              // spiral
    P.rect(W - 60, 10, 46, 8, '#ffcd75');                                                                                 // stiker judul
  });
  make('kotak_suara', 12, 12, (P, W, H) => {                                                                         // kotak suara netral (tanpa logo)
    P.shadow(2, H - 3, W - 2, 3, 0.3);
    P.rect(2, 6, W - 4, H - 8, '#c2c3c7'); P.rect(2, 6, W - 4, 2, '#e8e8ec'); P.rect(W - 6, 6, 4, H - 8, '#8a8f99');
    P.rect(8, 9, W - 16, 3, '#1a1c2c'); P.rect(12, 0, 8, 10, '#f4f4f4'); P.rect(13, 2, 6, 1, '#8a8f99'); P.rect(13, 4, 4, 1, '#8a8f99');
    P.rect(8, 16, W - 16, 8, '#29366f');
  });
}
