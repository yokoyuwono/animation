// ============================================================
//  TOKOH HD — versi detail dari semua tokoh kecil (CHARACTERS).
//  Grid 29x40 (±2,5x lebih rapat dari tokoh lama 12x15); dipakai dengan skala 0.4
//  sehingga ukurannya di dunia sama dengan tokoh lama, tapi pikselnya lebih halus:
//  bayangan, sorot rambut, mata bersinar, pipi, kerah/kancing/ritsleting, sepatu.
//  Tekstur: `${nama}_hd_0|1|2` (diam, jalan A, jalan B) + animasi `${nama}_hd_walk`.
//  Gaya per tokoh di HD_LOOK (rambut/jilbab/helm/peci/caping, jenis baju, aksesori).
// ============================================================

const HD_W = 29, HD_H = 40, HD_SCALE = 0.4, HD_INK = '#1a1c2c';

function hdHex(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function hdMix(a, b, t) { const A = hdHex(a), B = hdHex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
const hdDark = (c, t = 0.32) => hdMix(c, '#1a1c2c', t);
const hdLite = (c, t = 0.28) => hdMix(c, '#ffffff', t);

function hdGrid() {
  const g = Array.from({ length: HD_H }, () => Array(HD_W).fill(null));
  const G = {
    g,
    px(x, y, c) { x = Math.round(x); y = Math.round(y); if (y >= 0 && y < HD_H && x >= 0 && x < HD_W && c) g[y][x] = c; },
    rect(x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) G.px(x, y, c); },
    get(x, y) { return (g[y] || [])[x] || null; },
    outline() {
      const add = [];
      for (let y = 0; y < HD_H; y++) for (let x = 0; x < HD_W; x++) {
        if (g[y][x]) continue;
        if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => G.get(x + dx, y + dy) && G.get(x + dx, y + dy) !== HD_INK)) add.push([x, y]);
      }
      add.forEach(([x, y]) => { g[y][x] = HD_INK; });
    },
  };
  return G;
}

// tampilan per tokoh: hair = gaya kepala, top = jenis baju, legs = 'pants'|'shorts'|'skirt'|'dress'
const HD_LOOK = {
  boy:      { hair: 'short', top: 'kaos' },
  girl:     { hair: 'long', top: 'blus', legs: 'dress' },
  grandpa:  { hair: 'short', top: 'kemeja', kumis: true, skin: 'tan' },
  kid:      { hair: 'spiky', top: 'kaos', legs: 'shorts' },
  soldier:  { hair: 'helm', top: 'seragam' },
  peace:    { hair: 'helm', top: 'seragam' },
  worker:   { hair: 'short', top: 'kaos', skin: 'tan' },
  diplomat: { hair: 'short', top: 'jas' },
  diplomat2:{ hair: 'long', top: 'jas', legs: 'skirt' },
  dimas:    { hair: 'spiky', top: 'kaos' },
  raka:     { hair: 'short', top: 'kemeja' },
  siti:     { hair: 'hijab', top: 'blus', legs: 'skirt' },
  rina:     { hair: 'long', top: 'seragam', legs: 'skirt' },
  menteri:  { hair: 'peci', top: 'jas' },
  investor: { hair: 'short', top: 'kemeja', tie: '#b13e53' },
  siluet:   { hair: 'short', top: 'kaos', siluet: true },
  siluet2:  { hair: 'long', top: 'blus', legs: 'dress', siluet: true },
  warga:    { hair: 'short', top: 'kaos' },
  warga2:   { hair: 'long', top: 'blus', legs: 'skirt' },
  darto:    { hair: 'caping', top: 'kaos', skin: 'tan' },
  tini:     { hair: 'hijab', top: 'celemek', legs: 'skirt', apron: '#f4f4f4' },
  laras:    { hair: 'long', top: 'kemeja', legs: 'skirt' },
  ojan:     { hair: 'helm', top: 'rompi', skin: 'tan' },
  udin:     { hair: 'helm', top: 'jaket' },
  joko:     { hair: 'short', top: 'rompi', skin: 'tan', kumis: true },
  ijah:     { hair: 'hijab', top: 'celemek', legs: 'skirt', apron: '#f4f4f4' },
  nadia:    { hair: 'long', top: 'blus', legs: 'skirt' },
  hasan:    { hair: 'short', top: 'kemeja' },
  rara:     { hair: 'hijab', top: 'blus', legs: 'skirt', hairColor: '#b13e53' },
  dafa:     { hair: 'short', top: 'kemeja', legs: 'shorts' },
  nenek:    { hair: 'hijab', top: 'blus', legs: 'dress', kacamata: true },
  wiryo:    { hair: 'short', top: 'kemeja', kumis: true, skin: 'tan' },
  endang:   { hair: 'hijab', top: 'kemeja', legs: 'skirt' },
  tole:     { hair: 'spiky', top: 'kaos', legs: 'shorts' },
  bima:     { hair: 'koki', top: 'celemek', apron: '#f4f4f4' },
  slamet:   { hair: 'helm', top: 'kemeja', skin: 'tan' },
  dinda:    { hair: 'kuncir', top: 'kemeja', legs: 'skirt' },
  wati:     { hair: 'hijab', top: 'blus', legs: 'skirt' },
  jali:     { hair: 'short', top: 'kemeja', kacamataHitam: true },
  petugas:  { hair: 'short', top: 'seragam' },
  kayla:    { hair: 'long', top: 'hoodie', legs: 'skirt' },
  rafi:     { hair: 'spiky', top: 'hoodie' },
  bayu:     { hair: 'short', top: 'kemeja', motif: 'kotak' },
  sinta:    { hair: 'long', top: 'blus', legs: 'skirt' },
  harun:    { hair: 'short', top: 'kaos', kumis: true, skin: 'tan' },
  sri:      { hair: 'hijab', top: 'blus', legs: 'dress' },
  dina:     { hair: 'kuncir', top: 'seragam', legs: 'skirt' },
  bimo:     { hair: 'short', top: 'kemeja' },
  yoga:     { hair: 'short', top: 'kaos' },
  juragan:  { hair: 'short', top: 'kemeja', kumis: true, motif: 'batik' },
  andi:     { hair: 'goggles', top: 'hoodie', syal: '#ef7d57' },
  kalau:    { hair: 'peci', top: 'kemeja', kumis: true, motif: 'batik' },
  nara:     { hair: 'hijab', top: 'jaket', legs: 'skirt', kacamata: true },
};
const HD_SKIN = { light: '#f4c29a', mid: '#e8ad80', tan: '#c98a5a' };

// frame: 0 diam, 1 jalan A (kaki melebar), 2 jalan B (kaki merapat, satu terangkat)
function makeTokohHD(name, frame = 0) {
  const ch = CHARACTERS[name] || {}, c = ch.colors || {}, look = HD_LOOK[name] || { hair: 'short', top: 'kaos' };
  const G = hdGrid(), OY = 2, cx = 14;
  const sil = look.siluet;
  const SK = sil ? (c.S || '#566c86') : (c.S && c.S !== PALETTE.S ? c.S : HD_SKIN[look.skin] || HD_SKIN.light);
  const SK2 = hdDark(SK, 0.22), HR = look.hairColor || c.H || '#1a1c2c', TP = c.R || '#b13e53', BT = c.B || '#3b5dc9';
  const girl = ch.body === GIRL_BODY || ['dress', 'skirt'].includes(look.legs);
  const legsKind = look.legs || 'pants';
  const longSleeve = ['jaket', 'hoodie', 'jas'].includes(look.top);
  const y = v => v + OY;                         // semua koordinat badan digeser OY ke bawah

  // ---------- kaki ----------
  const SHOE = sil ? hdDark(TP, 0.3) : '#2b2a36';
  const legCol = legsKind === 'shorts' || girl ? SK : BT;
  const legs = frame === 1 ? [[-1, 0], [1, 0]] : frame === 2 ? [[1, -1], [0, 0]] : [[0, 0], [0, 0]];   // [geser x, angkat]
  const leg = (x0, w, [dx, up], dark) => {
    const top = girl ? y(33) : y(29), bot = y(35) - up;
    const shortsEnd = legsKind === 'shorts' ? y(31) : -1;
    for (let yy = top; yy <= bot; yy++) for (let x = x0 + dx; x < x0 + dx + w; x++) {
      let col = yy <= shortsEnd ? BT : legCol;
      if (x === x0 + dx + w - 1 || dark) col = hdDark(col, 0.18);
      G.px(x, yy, col);
    }
    G.rect(x0 + dx - 1, bot + 1, x0 + dx + w - 1, bot + 2, SHOE);                     // sepatu
    G.rect(x0 + dx - 1, bot + 1, x0 + dx + 1, bot + 1, hdLite(SHOE, 0.25));            // kilap sepatu
  };
  if (girl) { leg(10, 3, legs[0]); leg(16, 3, legs[1], true); }
  else { leg(9, 5, legs[0]); leg(15, 5, legs[1], true); }

  // ---------- badan ----------
  const torsoBot = girl ? y(26) : y(28);
  for (let yy = y(19); yy <= torsoBot; yy++) {
    const x0 = yy === y(19) ? 9 : 8, x1 = yy === y(19) ? 19 : 20;
    for (let x = x0; x <= x1; x++) G.px(x, yy, x <= x0 ? hdLite(TP, 0.18) : x >= x1 - 1 ? hdDark(TP, 0.2) : TP);
  }
  if (!girl) { G.rect(8, y(29), 20, y(29), hdDark(BT, 0.35)); G.px(14, y(29), '#c2c3c7'); }    // ikat pinggang + gesper
  if (girl) {                                                                                 // rok / gaun melebar
    const SKT = legsKind === 'dress' ? TP : BT;
    for (let yy = y(26); yy <= y(33); yy++) {
      const k = yy - y(26), x0 = 8 - Math.floor(k / 3), x1 = 20 + Math.floor(k / 3);
      for (let x = x0; x <= x1; x++) G.px(x, yy, x >= x1 - 1 ? hdDark(SKT, 0.2) : x <= x0 ? hdLite(SKT, 0.15) : SKT);
      if (k > 1) for (const fx of [11, 14, 17]) G.px(fx + (fx - 14) * k / 12, yy, hdDark(SKT, 0.14));    // lipatan rok
    }
    G.rect(8 - 2, y(33), 20 + 2, y(33), hdDark(SKT, 0.3));
  }

  // detail baju
  const TP2 = hdDark(TP, 0.28), TPL = hdLite(TP, 0.3);
  const neckOpen = () => { G.rect(12, y(19), 16, y(19), SK2); G.rect(13, y(20), 15, y(20), SK2); };
  if (look.top === 'kaos' || look.top === 'blus') {
    neckOpen(); G.rect(11, y(19), 11, y(19), TP2); G.rect(17, y(19), 17, y(19), TP2); G.rect(12, y(21), 16, y(21), TP2);
    if (look.top === 'blus') { G.rect(12, y(22), 16, y(22), TPL); G.px(14, y(23), TPL); }
  }
  if (['kemeja', 'seragam', 'celemek'].includes(look.top) || look.motif) {
    neckOpen();
    const col = look.motif ? TPL : '#e8e8ea';
    for (let i = 0; i < 3; i++) { G.px(11 + i, y(19) + i, col); G.px(17 - i, y(19) + i, col); G.px(10 + i, y(19) + i, col); G.px(18 - i, y(19) + i, col); }  // kerah
    for (let yy = y(22); yy <= torsoBot; yy++) G.px(14, yy, TP2);                                                               // kampuh kancing
    for (let yy = y(23); yy <= torsoBot; yy += 2) G.px(14, yy, TPL);
    if (look.top === 'seragam') { G.rect(9, y(22), 11, y(24), TP2); G.rect(9, y(22), 11, y(22), hdDark(TP, 0.4)); G.rect(17, y(22), 19, y(24), TP2); G.rect(17, y(22), 19, y(22), hdDark(TP, 0.4)); G.px(18, y(21), '#ffcd75'); }
  }
  if (look.motif === 'kotak') for (let yy = y(21); yy <= torsoBot; yy++) for (let x = 8; x <= 20; x++) if ((x % 4 === 0) || ((yy - OY) % 4 === 0)) if (G.get(x, yy) === TP || G.get(x, yy) === hdDark(TP, 0.2)) G.px(x, yy, (x % 4 === 0 && (yy - OY) % 4 === 0) ? hdDark(TP, 0.45) : TP2);
  if (look.motif === 'batik') for (let yy = y(21); yy <= torsoBot; yy++) for (let x = 8; x <= 20; x++) if (x !== 14 && ((x + yy) % 4 === 0) && ((x - yy) % 4 === 0)) { G.px(x, yy, '#ffcd75'); G.px(x + 1, yy, hdDark(TP, 0.4)); }
  if (look.top === 'jaket' || look.top === 'hoodie') {
    for (let yy = y(20); yy <= torsoBot; yy++) G.px(14, yy, look.top === 'jaket' ? '#c2c3c7' : TP2);
    if (look.top === 'jaket') { G.rect(10, y(19), 12, y(20), TP2); G.rect(16, y(19), 18, y(20), TP2); G.rect(13, y(19), 15, y(19), SK2); G.rect(8, y(25), 10, y(25), '#e8e8ea'); G.rect(18, y(25), 20, y(25), '#e8e8ea'); }
    else {
      G.rect(10, y(18), 18, y(19), TP2); G.rect(12, y(19), 16, y(19), SK2);                   // tudung di tengkuk
      G.rect(12, y(20), 12, y(23), '#e8e8ea'); G.rect(16, y(20), 16, y(23), '#e8e8ea');      // tali
      G.rect(10, y(25), 18, y(27), TP2); G.rect(10, y(25), 18, y(25), hdDark(TP, 0.4));     // kantong
    }
  }
  if (look.top === 'jas') {
    for (let yy = y(19); yy <= y(24); yy++) { const hw = Math.max(0, 3 - Math.floor((yy - y(19)) / 2)); G.rect(14 - hw, yy, 14 + hw, yy, '#e8e8ea'); }
    G.rect(14, y(20), 14, y(25), look.tie || '#b13e53'); G.px(14, y(26), hdDark(look.tie || '#b13e53', 0.3));
    for (let yy = y(19); yy <= y(25); yy++) { G.px(10 + Math.floor((yy - y(19)) / 2), yy, TP2); G.px(18 - Math.floor((yy - y(19)) / 2), yy, TP2); }
    G.px(14, y(27), TPL);
  }
  if (look.tie && look.top !== 'jas') { G.rect(14, y(21), 14, y(26), look.tie); G.px(14, y(27), hdDark(look.tie, 0.3)); }
  if (look.top === 'rompi') {                     // rompi di atas kaos gelap, strip reflektor
    const IN = '#333c57';
    for (let yy = y(19); yy <= torsoBot; yy++) G.rect(12, yy, 16, yy, IN);
    G.rect(12, y(19), 16, y(19), SK2);
    G.rect(8, y(25), 11, y(25), '#e8e8ea'); G.rect(17, y(25), 20, y(25), '#e8e8ea');
    G.rect(8, y(26), 11, y(26), '#c2c3c7'); G.rect(17, y(26), 20, y(26), '#c2c3c7');
  }
  if (look.top === 'celemek') {                   // celemek menutup depan sampai lutut
    const A = look.apron || '#f4f4f4';
    G.rect(11, y(21), 17, girl ? y(30) : y(31), A); G.rect(17, y(21), 17, girl ? y(30) : y(31), hdDark(A, 0.15));
    G.px(10, y(20), A); G.px(18, y(20), A); G.rect(12, y(25), 16, y(26), hdDark(A, 0.12));
  }

  // ---------- lengan (ayun saat berjalan) ----------
  const swing = frame === 1 ? [1, -1] : frame === 2 ? [-1, 1] : [0, 0];
  const arm = (x0, s, side) => {
    const sleeveEnd = longSleeve ? y(26) : y(23);
    for (let yy = y(20); yy <= y(27) + s; yy++) for (let x = x0; x < x0 + 3; x++) {
      let col = yy <= sleeveEnd ? TP : SK;
      const edge = side < 0 ? x === x0 : x === x0 + 2;
      if (side > 0 || edge) col = hdDark(col, side > 0 ? 0.2 : 0.1);
      if (yy === y(20) && (side < 0 ? x === x0 : x === x0 + 2)) continue;              // bahu membulat
      G.px(x, yy, col);
    }
    if (look.top === 'jaket' || look.top === 'hoodie') G.rect(x0, y(26), x0 + 2, y(26), TP2);   // manset
    G.rect(x0, y(28) + s, x0 + 2, y(28) + s, SK); G.px(side < 0 ? x0 : x0 + 2, y(28) + s, SK2);   // tangan
  };
  arm(5, swing[0], -1); arm(21, swing[1], 1);

  // syal Andi
  if (look.syal) {
    const S1 = look.syal, S2 = '#b13e53';
    G.rect(9, y(18), 19, y(20), S1); G.rect(9, y(19), 19, y(19), S2);
    for (let yy = y(21); yy <= y(27); yy++) G.rect(10, yy, 12, yy, (yy - y(21)) % 3 === 2 ? S2 : S1);
    G.rect(10, y(28), 12, y(28), hdDark(S1, 0.2));
  }

  // ---------- kepala ----------
  const hcy = y(9.5), inHead = (x, yy) => ((x - cx) / 8.4) ** 2 + ((yy - hcy) / 8.6) ** 2 <= 1;
  if (!['hijab'].includes(look.hair)) { G.rect(13, y(17), 15, y(19), SK2); }                      // leher
  // telinga
  if (!['hijab', 'long', 'kuncir'].includes(look.hair) || look.hair === 'kuncir') {
    G.rect(5, y(9), 6, y(12), SK); G.px(5, y(10), SK2); G.rect(22, y(9), 23, y(12), SK2);
  }
  for (let yy = 0; yy < HD_H; yy++) for (let x = 0; x < HD_W; x++) if (inHead(x, yy)) {
    const rim = !inHead(x + 1, yy) || !inHead(x, yy + 1) || !inHead(x + 1, yy + 1);
    G.px(x, yy, rim ? SK2 : SK);
  }

  // ---------- rambut / penutup kepala ----------
  const HR2 = hdDark(HR, 0.3), HRL = hdLite(HR, HR === '#1a1c2c' ? 0.22 : 0.3);
  const hairCap = (edge) => {     // edge(x) = baris terbawah poni pada kolom x
    for (let yy = 0; yy < HD_H; yy++) for (let x = 0; x < HD_W; x++) {
      const out = ((x - cx) / 9.2) ** 2 + ((yy - hcy + 0.6) / 9.4) ** 2 <= 1;
      if (!out) continue;
      const side = (x <= 7 || x >= 21) && yy <= y(11);
      if (yy <= edge(x) || side) G.px(x, yy, x >= 19 ? HR2 : HR);
    }
    for (let x = 9; x <= 12; x++) G.px(x, y(2) + (x === 9 || x === 12 ? 1 : 0), HRL);           // sorot rambut
    G.px(10, y(3) + 1, HRL);
  };
  const fringe = x => y(5) + [1, 2, 1, 0, 1, 2, 2, 1, 0][Math.abs(x - 10) % 9] - (x > 16 ? 1 : 0);
  switch (look.hair) {
    case 'short': case 'peci': case 'koki': case 'caping': case 'helm':
      hairCap(fringe); break;
    case 'spiky': case 'goggles':
      hairCap(fringe);
      for (const sx of [8, 11, 14, 17]) {                    // jambul runcing menempel di puncak rambut
        let top = 0; while (top < HD_H && !G.get(sx + 1, top)) top++;
        const c1 = sx >= 17 ? HR2 : HR;
        G.px(sx, top - 1, c1); G.px(sx + 1, top - 1, c1); G.px(sx + 1, top - 2, c1); G.px(sx + 2, top - 1, HR2); G.px(sx + 2, top - 3, c1);
      }
      break;
    case 'long': case 'kuncir':
      hairCap(x => y(4) + (x >= 12 && x <= 16 ? 2 : 1));
      if (look.hair === 'long') for (let yy = y(5); yy <= y(22); yy++) {     // rambut panjang menjuntai di kedua sisi
        const w = yy > y(19) ? 2 : 3;
        G.rect(7 - w, yy, 7, yy, HR); G.rect(21, yy, 21 + w, yy, HR2); if (yy >= y(8) && yy <= y(12)) G.px(6, yy, HRL); G.px(22, yy, hdDark(HR, 0.45));
      }
      else { G.rect(23, y(6), 26, y(9), HR); G.rect(25, y(9), 27, y(16), HR2); G.rect(23, y(6), 23, y(7), '#e43b44'); }   // kuncir kuda + pita
      break;
    case 'hijab': {
      const HJ = HR, HJ2 = hdDark(HR, 0.22), HJL = hdLite(HR, 0.25);
      const inFace = (x, yy) => ((x - cx) / 6.3) ** 2 + ((yy - y(11.3)) / 6.6) ** 2 <= 1 && yy >= y(5);
      for (let yy = 0; yy < HD_H; yy++) for (let x = 0; x < HD_W; x++) {
        const outer = ((x - cx) / 9.6) ** 2 + ((yy - hcy) / 9.8) ** 2 <= 1;
        const drape = yy >= y(16) && yy <= y(24) && Math.abs(x - cx) <= 8 + (yy - y(16)) * 0.35;
        if ((outer || drape) && !inFace(x, yy)) G.px(x, yy, x >= 19 ? HJ2 : HJ);
      }
      for (let yy = 0; yy < HD_H; yy++) for (let x = 0; x < HD_W; x++) if (inFace(x, yy) && !inFace(x, yy - 1)) G.px(x, yy, HJ2);   // tepi wajah
      for (let x = 9; x <= 12; x++) G.px(x, y(1) + (x === 9 ? 1 : 0), HJL);
      for (const fx of [9, 19]) for (let yy = y(19); yy <= y(24); yy++) G.px(fx + (fx < 14 ? -1 : 1) * Math.floor((yy - y(19)) / 3), yy, HJ2);   // lipatan
      G.rect(12, y(17), 16, y(17), HJ2);
      break;
    }
  }
  if (look.hair === 'helm') {
    const HM = HR, HM2 = hdDark(HR, 0.3);
    for (let yy = 0; yy <= y(8); yy++) for (let x = 0; x < HD_W; x++) if (((x - cx) / 9.6) ** 2 + ((yy - y(8.5)) / 8.6) ** 2 <= 1) G.px(x, yy, x >= 19 ? HM2 : HM);
    G.rect(5, y(7), 23, y(8), HM2); G.rect(6, y(7), 22, y(7), hdLite(HM, 0.15));
    for (let x = 9; x <= 13; x++) G.px(x, y(1) + (x === 9 || x === 13 ? 1 : 0), hdLite(HM, 0.5));
    G.rect(6, y(9), 6, y(14), '#333c57'); G.rect(22, y(9), 22, y(14), '#333c57');                 // tali dagu
  }
  if (look.hair === 'peci') {
    for (let yy = y(-1); yy <= y(4); yy++) G.rect(7, yy, 21, yy, '#2a2836');
    G.rect(7, y(3), 21, y(3), '#45435a'); G.rect(8, y(-1), 12, y(-1), '#45435a');
  }
  if (look.hair === 'koki') {
    for (let yy = 0; yy <= y(1); yy++) for (let x = 0; x < HD_W; x++) if (((x - cx) / 7.5) ** 2 + ((yy - 1.5) / 3) ** 2 <= 1) G.px(x, yy, x >= 18 ? '#c2c3c7' : '#f4f4f4');
    G.rect(7, y(2), 21, y(4), '#f4f4f4'); G.rect(18, y(2), 21, y(4), '#c2c3c7'); G.rect(7, y(4), 21, y(4), '#c2c3c7');
  }
  if (look.hair === 'caping') {
    const CP = HR, CP2 = hdDark(HR, 0.3);
    for (let yy = 0; yy <= y(5); yy++) { const hw = Math.round(1 + yy * 2.15); for (let x = cx - hw; x <= cx + hw; x++) G.px(x, yy, (x + yy) % 3 === 0 ? CP2 : x > cx + hw * 0.5 ? CP2 : CP); }
    G.rect(0, y(5), HD_W - 1, y(5), CP2);
  }
  if (look.hair === 'goggles') {
    G.rect(5, y(5), 23, y(6), '#5d3a1a');
    for (const gx of [10, 18]) { for (let yy = y(3); yy <= y(7); yy++) for (let x = gx - 2; x <= gx + 2; x++) if (Math.abs(x - gx) + Math.abs(yy - y(5)) <= 3) G.px(x, yy, Math.abs(x - gx) + Math.abs(yy - y(5)) === 3 ? '#333c57' : '#73eff7'); G.px(gx - 1, y(4), '#ffffff'); }
  }

  // ---------- wajah ----------
  if (!sil || true) {
    const EYE = sil ? hdDark(SK, 0.5) : '#1a1c2c';
    for (const ex of [10, 17]) { G.rect(ex, y(10), ex + 1, y(12), EYE); if (!sil) G.px(ex, y(10), '#ffffff'); }
    if (!['hijab', 'helm'].includes(look.hair) && !look.kacamataHitam) { G.rect(9, y(8), 11, y(8), HR2); G.rect(17, y(8), 19, y(8), HR2); }
    if (!sil) {
      G.rect(8, y(13), 9, y(13), hdMix(SK, '#e43b44', 0.35)); G.rect(19, y(13), 20, y(13), hdMix(SK, '#e43b44', 0.35));   // pipi
      G.px(14, y(13), SK2);                                                                                                   // hidung
      G.rect(13, y(15), 15, y(15), '#a0405a'); G.px(12, y(14), '#a0405a'); G.px(16, y(14), '#a0405a');                         // senyum
    }
    if (look.kumis) { G.rect(11, y(14), 17, y(14), HR === '#c2c3c7' ? '#8a8f99' : '#2b2a36'); G.px(14, y(14), SK2); }
    if (look.kacamata) for (const ex of [10, 17]) { G.rect(ex - 2, y(9), ex + 3, y(9), '#333c57'); G.rect(ex - 2, y(13), ex + 3, y(13), '#333c57'); G.rect(ex - 2, y(9), ex - 2, y(13), '#333c57'); G.rect(ex + 3, y(9), ex + 3, y(13), '#333c57'); }
    if (look.kacamata) G.rect(14, y(10), 14, y(10), '#333c57');
    if (look.kacamataHitam) { G.rect(8, y(9), 20, y(9), '#1a1c2c'); G.rect(8, y(10), 12, y(12), '#1a1c2c'); G.rect(16, y(10), 20, y(12), '#1a1c2c'); G.px(9, y(10), '#566c86'); G.px(17, y(10), '#566c86'); }
  }
  if (look.stetoskop) {                          // stetoskop menggantung di leher (dokter)
    const C = '#4a4f5c';
    [[11, 19], [11, 20], [12, 21], [12, 22], [13, 23], [17, 19], [17, 20], [16, 21], [16, 22], [15, 23]].forEach(([x, yy]) => G.px(x, y(yy), C));
    G.rect(13, y(24), 14, y(25), '#c2c3c7'); G.px(13, y(24), '#f4f4f4');
  }
  if (look.map) {                                // map / berkas lamaran dipeluk di depan badan
    G.rect(16, y(22), 21, y(28), look.map); G.rect(16, y(22), 21, y(22), hdLite(look.map, 0.35)); G.rect(21, y(22), 21, y(28), hdDark(look.map, 0.3));
    G.rect(17, y(24), 20, y(24), '#f4f4f4');
  }
  if (look.pikul) {                              // karung dipanggul di bahu kanan, ditahan tangan
    const K = look.pikul, K2 = hdDark(K, 0.22), K3 = hdLite(K, 0.25);
    for (let yy = 10; yy <= 20; yy++) {
      const k = yy - 10, x0 = 17 + Math.max(0, 2 - k), x1 = 28 - Math.max(0, k - 8);
      for (let x = x0; x <= x1; x++) G.px(x, y(yy), x >= x1 - 1 || yy === 20 ? K2 : yy <= 11 ? K3 : K);
    }
    G.rect(18, y(15), 27, y(15), K2); G.px(20, y(13), K2); G.px(24, y(17), K2); G.px(26, y(12), K3);   // jahitan & lipatan karung
    G.rect(20, y(19), 22, y(22), SK); G.rect(22, y(19), 22, y(22), SK2);                                // tangan menahan
  }
  G.outline();
  return G.g.map(r => r.map(v => v || '.'));
}

function buildTokohHDTextures(scene) {
  for (const name of Object.keys(CHARACTERS)) {
    if (name === 'cat') continue;
    for (let f = 0; f < 3; f++) {
      const key = `${name}_hd_${f}`;
      if (scene.textures.exists(key)) continue;
      const grid = makeTokohHD(name, f);
      const tex = scene.textures.createCanvas(key, HD_W, HD_H), ctx = tex.getContext();
      grid.forEach((row, yy) => row.forEach((col, x) => { if (col !== '.') { ctx.fillStyle = col; ctx.fillRect(x, yy, 1, 1); } }));
      tex.refresh();
    }
    if (scene.anims && !scene.anims.exists(`${name}_hd_walk`))
      scene.anims.create({ key: `${name}_hd_walk`, frames: [1, 0, 2, 0].map(i => ({ key: `${name}_hd_${i}` })), frameRate: 8, repeat: -1 });
  }
}
