// ============================================================
//  SPRITE "ANDAIKAN SEMUA ORANG BISA BACA PIKIRAN" (stories/baca-pikiran.js) — awalan kunci bp_
//  Aktif hanya bila STORY.pikiran = true (video lain tidak tersentuh).
//  Tokoh HD (grid 29x40, pola src/sprites-hd.js) dengan SATU desain untuk peta & adegan dekat:
//    bp_<tokoh> (diam/jalan) · bp_<tokoh>_lari (3 frame) · bp_<tokoh>_duduk (di kursi)
//    bp_<tokoh>_<tenang|panik|curiga|senang> (badan utuh berekspresi) · bp_<tokoh>_foil (helm foil)
//    bp_<tokoh>_face_<tenang|panik|curiga|senang> (wajah besar 44x56)
//  Andi = sprite tetap `andi`; pose bp_andi_* dirakit dari piksel sprite itu, tidak digambar ulang.
//  Balon pikiran: bp_balon_* (ukuran bebas lewat bpBalon). Latar dekat 320x180: bp_latar_* (pakai sebagai bgImage).
//  Kerapatan: 1 sel latar = 1 sel tokoh bila tokoh/prop berskala 1.5 (0,6 satuan dunia).
//  Oyen: skala 0,75x tokoh di adegan dekat (gembul, setinggi pinggang-dada), 1x di peta agar terbaca.
// ============================================================
const BP_PAL = { rahasia: ['#ef7d57', '#ffcd75', '#b13e53'], terbuka: ['#7a4fd0', '#73eff7', '#c4b5f5'] };
const BP_EKSPRESI = ['tenang', 'panik', 'curiga', 'senang'];
const BP_CAST = {
  andi:  { key: 'andi',     nama: 'Andi',        umur: 'penjelajah',         note: 'Sprite tetap andi|Sok tenang, balonnya panik' },
  dimas: { key: 'bp_dimas', nama: 'Dimas',       umur: '17 th, SMA',         note: 'Jambul, seragam kusut|kemeja keluar, dasi longgar|tas selempang oranye|Pikirannya selalu bocor' },
  salsa: { key: 'bp_salsa', nama: 'Salsa',       umur: '17 th, SMA',         note: 'Kuncir, seragam rapi|rok panjang, tote bag|Tampak kalem|isi kepalanya paling ribut' },
  wati:  { key: 'bp_wati',  nama: 'Bu Wati',     umur: 'pemilik warung',     note: 'Kerudung instan|daster bunga|Senyum ke pembeli|balonnya menghitung utang' },
  gito:  { key: 'bp_gito',  nama: 'Pak RT Gito', umur: 'ketua RT',           note: 'Peci, batik, map biru|Pidato bijak|balonnya makan siang' },
  guru:  { key: 'bp_guru',  nama: 'Pak Guru',    umur: 'guru matematika',    note: 'Kacamata, rompi rajut|dasi merah|Ikut bingung baca balon' },
  // tambahan (figuran)
  ibu:   { key: 'bp_ibu',   nama: 'Ibu Dimas',   umur: 'adegan rumah',       extra: true },
  siswa: { key: 'bp_siswa', nama: 'Siswa',     umur: 'figuran kelas',      extra: true },
  siswi: { key: 'bp_siswi', nama: 'Siswi',     umur: 'figuran kelas',      extra: true },
};
const BP_ABU = '#7b8496';
function bpDaftar() {                                        // daftarkan tokoh saat dibutuhkan saja
  if (CHARACTERS.bp_dimas) return;
  const boy = (H, R, B) => ({ body: BOY_BODY, legs: BOY_LEGS, colors: { H, R, B } }), girl = (H, R, B) => ({ body: GIRL_BODY, legs: GIRL_LEGS, colors: { H, R, B } });
  Object.assign(CHARACTERS, {
    bp_dimas: boy('#4a2f1c', '#f4f4f4', BP_ABU), bp_salsa: girl('#241f33', '#f4f4f4', BP_ABU),
    bp_wati: girl('#c8487f', '#2a9d8f', '#2a9d8f'), bp_gito: boy('#8a8f99', '#8a4b2a', '#3a3a48'),
    bp_guru: boy('#33303f', '#a9cdf0', '#5a4a3c'), bp_ibu: girl('#33241c', '#4f9ad0', '#6a4fa0'),
    bp_siswa: boy('#1a1c2c', '#f4f4f4', BP_ABU), bp_siswi: girl('#e6e9f2', '#f4f4f4', BP_ABU),
  });
  Object.assign(HD_LOOK, {
    bp_dimas: { hair: 'spiky', top: 'kemeja', skin: 'mid' }, bp_salsa: { hair: 'kuncir', top: 'kemeja', legs: 'skirt' },
    bp_wati: { hair: 'hijab', top: 'blus', legs: 'dress', skin: 'tan' }, bp_gito: { hair: 'peci', top: 'kemeja', kumis: true, motif: 'batik', skin: 'tan' },
    bp_guru: { hair: 'short', top: 'kemeja', kacamata: true, tie: '#c8324a' }, bp_ibu: { hair: 'long', top: 'blus', legs: 'skirt', skin: 'mid' },
    bp_siswa: { hair: 'short', top: 'kemeja', skin: 'tan' }, bp_siswi: { hair: 'hijab', top: 'kemeja', legs: 'skirt', skin: 'mid' },
  });
}

// ---------- alat sel ----------
const bpSalin = g => g.map(r => r.slice());
function bpAlat(g) {
  const G = { g, px(x, y, c) { x = Math.round(x); y = Math.round(y); if (g[y] && x >= 0 && x < g[y].length) g[y][x] = c; },
    rect(x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) G.px(x, y, c); },
    line(x0, y0, x1, y1, c, t = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) { const X = Math.round(x0 + (x1 - x0) * i / n), Y = Math.round(y0 + (y1 - y0) * i / n); G.rect(X, Y, X + t - 1, Y + t - 1, c); } },
    ell(cx, cy, rx, ry, c) { for (let y = -Math.ceil(ry); y <= ry; y++) for (let x = -Math.ceil(rx); x <= rx; x++) if ((x * x) / (rx * rx + .4) + (y * y) / (ry * ry + .4) <= 1) G.px(cx + x, cy + y, c); },
    get: (x, y) => (g[y] || [])[x] };
  return G;
}
function bpTepi(g, ink = HD_INK) {
  const H = g.length, W = g[0].length, add = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!g[y][x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const v = (g[y + b] || [])[x + a]; return v && v !== ink; })) add.push([x, y]);
  add.forEach(([x, y]) => { g[y][x] = ink; }); return g;
}
const bpGadis = key => ['skirt', 'dress'].includes((HD_LOOK[key] || {}).legs);
const bpKulit = key => { const c = (CHARACTERS[key].colors || {}).S; return c && c !== PALETTE.S ? c : HD_SKIN[HD_LOOK[key].skin] || HD_SKIN.light; };

const bpHatiKecil = (G, x, y) => ['.#.#.', '#####', '#####', '.###.', '..#..'].forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') G.px(x + i, y + j, '#7a4fd0'); }));
// lepas lengan yang menggantung, lalu gambar ulang sesuai pose
function bpTangan(g, key, pose, tahap) {                      // tahap: 'lepas' (hapus lengan lama) | 'gambar' (lengan pose, paling atas)
  const G = bpAlat(g), c = CHARACTERS[key].colors || {}, L = HD_LOOK[key], TP = c.R, SK = bpKulit(key), gadis = bpGadis(key), hj = L.hair === 'hijab', pj = L.top === 'hoodie' || hj, y0 = hj ? 27 : 23;
  if (tahap === 'lepas') {
  for (let y = y0; y <= 32; y++) for (const x of [2, 3, 4, 5, 6, 7, 21, 22, 23, 24, 25]) if (!(L.hair === 'long' && y < 25) && !(L.hair === 'kuncir' && x > 23)) G.px(x, y, null);
  if (gadis) for (let y = 28; y <= 33; y++) { const k = Math.floor((y - 28) / 3), BT = L.legs === 'dress' ? TP : c.B; G.rect(8 - k, y, 8, y, BT); G.rect(20, y, 20 + k, y, hdDark(BT, 0.2)); }
    return;
  }
  if (pose === 'lipat') {
    const y = hj ? 25 : 24, T = hdDark(TP, 0.12), S = pj ? T : SK;
    G.rect(5, y - 1, 7, y + 2, TP); G.rect(21, y - 1, 23, y + 2, hdDark(TP, 0.22));
    G.rect(6, y + 1, 22, y + 5, HD_INK); G.rect(7, y + 2, 21, y + 2, S); G.rect(7, y + 3, 14, y + 4, S); G.rect(15, y + 3, 21, y + 4, hdDark(S, 0.16)); G.rect(18, y + 1, 21, y + 2, SK); G.rect(7, y + 3, 9, y + 4, SK); G.line(14, y + 2, 15, y + 4, HD_INK);
  } else {
    const T = hdDark(TP, 0.12);
    for (const [x, a] of [[4, T], [22, hdDark(TP, 0.25)]]) { G.rect(x - 1, 19, x + 3, 26, HD_INK); G.rect(x, 21, x + 2, 25, a); G.rect(x, pj ? 20 : 19, x + 2, 21, pj ? a : SK); }
    G.rect(4, 14, 8, 20, HD_INK); G.rect(20, 14, 24, 20, HD_INK); G.rect(5, 15, 7, 19, SK); G.rect(21, 15, 23, 19, hdDark(SK, 0.12)); G.rect(5, 15, 7, 15, hdLite(SK, 0.2)); G.px(6, 17, hdDark(SK, 0.2)); G.px(22, 17, hdDark(SK, 0.3));
  }
}

// ---------- tokoh: sprite dasar HD + ciri khas ----------
function bpBadan(key, frame = 0, tas = true, pose) {           // pose: 'pipi' (tangan menutup pipi) | 'lipat' (tangan bersedekap)
  const g = makeTokohHD(key, frame).map(r => r.map(v => v === '.' ? null : v)), G = bpAlat(g);
  const isi = (x, y, c) => { const v = G.get(x, y); if (v && v !== HD_INK && !(key === 'bp_wati' && y > 27 && (x < 8 || x > 20) && y < 33)) G.px(x, y, c); };
  if (pose) { bpTangan(g, key, pose, 'lepas'); if (key === 'bp_gito') tas = false; }                              // kedua tangan terpakai: map ditaruh
  else if (HD_LOOK[key].hair === 'hijab') { const SK = bpKulit(key), TP = CHARACTERS[key].colors.R; for (let y = 22; y <= 28; y++) for (const x of [4, 5, 6, 7, 21, 22, 23, 24]) { const v = G.get(x, y); if (v && v !== HD_INK && [SK, ...[0.1, 0.12, 0.14, 0.15, 0.16, 0.18, 0.2, 0.22, 0.25, 0.3].map(k => hdDark(SK, k)), ...[0.1, 0.12, 0.15, 0.2, 0.25].map(k => hdLite(SK, k))].includes(v)) G.px(x, y, x > 20 ? hdDark(TP, 0.22) : hdDark(TP, 0.08)); } }   // lengan panjang
  if (bpGadis(key)) { const SK = bpKulit(key), kulit = [SK, hdDark(SK, 0.12), hdDark(SK, 0.16), hdDark(SK, 0.18), hdDark(SK, 0.2), hdDark(SK, 0.22), hdDark(SK, 0.25)]; for (let y = 35; y < g.length; y++) g[y].forEach((v, x) => { if (kulit.includes(v)) g[y][x] = '#2b2a36'; }); }   // langkah: sepatu, bukan betis
  if (key === 'andi') { if (pose) bpTangan(g, key, pose, 'gambar'); return bpTepi(g); }
  if (bpGadis(key)) {                                         // rok/daster panjang (sopan): diteruskan sampai mata kaki
    const col = CHARACTERS[key].colors, SK = HD_LOOK[key].legs === 'dress' ? col.R : col.B;
    for (let y = 34; y <= 36; y++) for (let x = 5; x <= 23; x++) G.px(x, y, x >= 22 ? hdDark(SK, 0.2) : x === 5 ? hdLite(SK, 0.15) : [10, 14, 18].includes(x) ? hdDark(SK, 0.14) : SK);
    G.rect(5, 37, 23, 37, hdDark(SK, 0.3));
  }
  const dasi = (lebar) => { for (let y = 22; y <= 29; y++) G.px(14, y, y === 22 ? '#4a5266' : '#5d667c'); if (lebar) { G.rect(13, 26, 15, 28, '#5d667c'); G.px(15, 27, '#4a5266'); } };
  if (key === 'bp_dimas') {
    [[12, 24], [11, 25], [17, 26], [18, 27], [11, 28], [16, 29]].forEach(([x, y]) => isi(x, y, '#c9ced8'));      // kemeja kusut
    G.line(14, 23, 16, 28, '#5d667c'); G.line(15, 24, 17, 28, '#4a5266'); G.rect(13, 22, 15, 23, '#4a5266');     // dasi miring
    G.rect(8, 31, 12, 31, '#f4f4f4'); G.rect(8, 32, 11, 32, '#d9dde6'); G.rect(17, 31, 20, 31, '#d9dde6'); G.rect(18, 32, 19, 32, '#c9ced8'); // ujung kemeja keluar
    const H = CHARACTERS.bp_dimas.colors.H, SK = bpKulit(key);                                                    // jambul miring naik ke kanan (sama dengan wajah besar)
    for (let y = 0; y <= 9; y++) for (let x = 3; x <= 25; x++) G.px(x, y, null);
    G.rect(8, 7, 20, 9, SK); G.rect(6, 9, 21, 9, SK); G.rect(6, 7, 7, 11, H); G.rect(21, 7, 22, 11, '#33200f');
    for (let x = 5; x <= 24; x++) { const a = Math.max(1, 6 - Math.round((x - 5) * 0.29)); G.rect(x, a, x, x > 22 ? 5 : 7, x > 21 ? '#3b2415' : H); if (x > 7 && x < 22) G.px(x, a + 1, '#7d5434'); }
    for (const x of [9, 13, 17, 21]) { G.line(x, 6, x + 2, 3, '#2f1c10'); G.px(x - 1, 8, H); G.px(x - 2, 8, H); }
    if (tas) { G.line(18, 21, 8, 30, '#b13e53'); G.line(19, 21, 9, 30, '#ef7d57'); G.rect(2, 29, 9, 35, '#ef7d57'); G.rect(2, 29, 9, 31, '#c8553a'); G.rect(5, 31, 6, 32, '#ffcd75'); G.rect(9, 32, 9, 35, '#c8553a'); }
  }
  if (key === 'bp_salsa') {
    dasi(true); G.rect(23, 8, 23, 9, '#73eff7'); G.rect(24, 8, 25, 8, '#73eff7');                                   // pita
    G.px(9, 12, HD_INK); G.px(19, 12, HD_INK);                                                                    // bulu mata
    if (tas) { G.line(21, 22, 22, 28, '#5d3fa6'); G.rect(20, 28, 27, 36, '#73eff7'); G.rect(27, 28, 27, 36, '#41a6c8'); G.rect(20, 28, 27, 28, '#c8f8fc'); bpHatiKecil(G, 21, 30); }
  }
  if (key === 'bp_siswa' || key === 'bp_siswi') { if (key === 'bp_siswa') dasi(true); else G.rect(10, 27, 10, 27, '#c9ced8'); }
  if (key === 'bp_wati') {
    [[8, 29], [13, 30], [19, 29], [9, 34], [16, 33], [21, 34], [12, 36]].forEach(([x, y]) => { isi(x, y, '#ffcd75'); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => isi(x + a, y + b, '#f7a8c4')); });
    [[14, 24], [13, 23], [15, 23]].forEach(([x, y]) => G.px(x, y, '#e889b0'));                                     // lipatan & bros
    G.px(14, 23, '#ffcd75');
  }
  if (key === 'bp_gito' && tas) {                             // map biru dipeluk
    G.rect(17, 24, 24, 32, '#3b5dc9'); G.rect(17, 24, 24, 24, '#7a9af0'); G.rect(24, 24, 24, 32, '#29366f'); G.rect(19, 26, 22, 27, '#f4f4f4'); G.rect(20, 32, 22, 33, HD_SKIN.tan);
  }
  if (key === 'bp_guru') {                                    // rompi rajut
    for (let y = 23; y <= 30; y++) for (let x = 8; x <= 20; x++) { const v = Math.abs(x - 14); if (v > 30 - y - 4 && !(x === 14 && y < 27) && G.get(x, y)) G.px(x, y, (x + y) % 3 ? '#4f8a6a' : '#3f7056'); }
    G.rect(8, 30, 20, 30, '#36604a');
  }
  if (key === 'bp_ibu') { G.rect(11, 22, 17, 22, '#fff0dc'); [[10, 25], [16, 26], [12, 28], [19, 24]].forEach(([x, y]) => isi(x, y, '#fff0dc')); }
  if (pose) bpTangan(g, key, pose, 'gambar');
  return bpTepi(g);
}

// ---------- ekspresi di badan utuh ----------
function bpMuka(src, key, ex, dx = 0, dy = 0, kering) {
  if (!ex) return src;
  const g = bpSalin(src), G = bpAlat(g), SK = bpKulit(key), L = HD_LOOK[key], K = HD_INK, HR = hdDark((CHARACTERS[key].colors || {}).H || K, 0.3);
  const p = (x, y, c) => G.px(x + dx, y + dy, c), r = (a, b, c, d, col) => G.rect(a + dx, b + dy, c + dx, d + dy, col);
  if (L.kacamata) r(8, 11, 20, 15, SK);
  if (!['hijab', 'peci'].includes(L.hair) || L.hair === 'peci') { r(9, 10, 11, 10, SK); r(17, 10, 19, 10, SK); }
  r(9, 12, 12, 14, SK); r(17, 12, 19, 14, SK); r(9, 15, 19, 15, SK); r(11, 16, 17, 17, SK);
  const merah = hdMix(SK, '#e43b44', 0.55), alis = L.hair === 'hijab' ? hdDark(SK, 0.55) : HR, kum = L.kumis;
  if (kum) { r(11, 16, 17, 16, '#5d606b'); p(14, 16, hdDark(SK, 0.2)); }
  const keringat = (x, y, besar) => { if (kering) return; const B = '#41a6f6'; p(x + 1, y - 1, B); r(x, y, x + 2, y + (besar ? 4 : 2), B); p(x + 1, y + (besar ? 5 : 3), B); r(x, y + 1, x, y + 2, '#e0fbff'); };
  if (ex === 'panik') {
    r(8, 11, 11, 14, K); r(17, 11, 20, 14, K); r(9, 11, 11, 14, '#ffffff'); r(17, 11, 19, 14, '#ffffff'); p(10, 13, K); p(18, 13, K);
    p(9, 9, alis); p(10, 8, alis); p(11, 8, alis); p(19, 9, alis); p(18, 8, alis); p(17, 8, alis);
    r(7, 15, 10, 16, merah); r(18, 15, 21, 16, merah);
    r(12, 17, 16, 19, K); r(13, 18, 15, 19, '#e43b44'); r(13, 17, 15, 17, '#ffffff');
    keringat(2, 5); if (L.hair !== 'kuncir') keringat(24, 5);
  } else if (ex === 'tenang') {
    for (const x of [8, 16]) { r(x, 11, x + 4, 11, K); r(x, 12, x + 4, 14, '#ffffff'); r(x + 3, 12, x + (L.kacamata ? 3 : 4), 13, K); r(x + 1, 15, x + 3, 15, hdDark(SK, 0.3)); }           // mata terbuka, melirik ke samping
    r(8, 9, 11, 9, alis); p(12, 10, alis); r(17, 9, 20, 9, alis); p(16, 10, alis);
    r(10, 16 + (kum ? 1 : 0), 18, 19, K); r(11, 17, 17, 18, '#ffffff'); p(13, 18, '#b8c2d2'); p(15, 18, '#b8c2d2'); p(9, 16, K); p(19, 16, K);   // cengir dipaksakan
    if (kum) r(11, 16, 17, 16, '#5d606b');
    r(8, 15, 9, 15, merah); r(19, 15, 20, 15, merah); keringat(2, 6, true);
  } else if (ex === 'curiga') {
    r(8, 13, 12, 13, K); r(9, 14, 11, 14, hdDark(SK, 0.3)); r(8, 10, 10, 10, alis); r(10, 11, 13, 11, alis);                       // mata kiri menyipit, alis menekan
    r(16, 11, 20, 11, K); r(16, 12, 20, 14, '#ffffff'); r(L.kacamata ? 17 : 16, 12, 17, 13, K); r(17, 15, 19, 15, hdDark(SK, 0.3)); { const t = L.hair === 'hijab' ? 1 : 0; r(16, 8 + t, 18, 8 + t, alis); r(18, 7 + t, 20, 7 + t, alis); if (!t) p(21, 8, alis); }       // mata kanan melotot, alis naik
    r(12, 17, 16, 17, '#6a2038'); p(11, 18, '#6a2038'); p(17, 18, '#6a2038'); p(10, 19, '#6a2038');                                 // mulut melengkung turun
  } else if (ex === 'haru') {
    for (const x of [9, 17]) { r(x, 11, x + 2, 14, K); r(x, 11, x + 1, 12, '#ffffff'); p(x + 2, 14, '#73eff7'); p(x + 1, 14, '#73eff7'); }
    p(8, 10, alis); p(9, 9, alis); r(10, 8, 11, 8, alis); p(20, 10, alis); p(19, 9, alis); r(17, 8, 18, 8, alis);
    r(7, 15, 9, 16, merah); r(19, 15, 21, 16, merah); r(8, 15, 8, 18, '#73d0ff'); p(8, 15, '#ffffff');
    r(12, 17, 16, 17, '#8a3048'); p(11, 16, '#8a3048'); p(17, 16, '#8a3048');
  } else {
    for (const x of [9, 17]) { p(x, 13, K); p(x + 1, 12, K); p(x + 2, 12, K); p(x + 3, 13, K); }
    r(9, 9, 11, 9, alis); r(18, 9, 20, 9, alis); r(7, 15, 9, 15, merah); r(19, 15, 21, 15, merah);
    r(11, 17, 17, 17, K); r(12, 18, 16, 18, '#ffffff'); r(13, 19, 15, 19, '#e43b44');
  }
  if (L.kacamata) { for (const x of [8, 16]) { r(x, 11, x + 4, 11, '#333c57'); r(x, 15, x + 4, 15, '#333c57'); r(x, 11, x, 15, '#333c57'); r(x + 4, 11, x + 4, 15, '#333c57'); } r(12, 12, 16, 12, '#333c57'); }
  return bpTepi(g);
}

const bpPose = ex => ({ panik: 'pipi', curiga: 'lipat' })[ex];
const bpTokoh = (key, ex) => bpMuka(bpBadan(key, 0, true, bpPose(ex)), key, ex);        // badan utuh berekspresi + pose tangan

// ---------- duduk di kursi (tampak depan) ----------
function bpDuduk(key, ex) {
  const src = bpMuka(bpBadan(key, 0, false), key, ex), g = Array.from({ length: 40 }, () => Array(29).fill(null)), G = bpAlat(g);
  for (let y = 0; y <= 27; y++) for (let x = 0; x < 29; x++) if (y + 6 < 40) g[y + 6][x] = src[y][x];
  const c = CHARACTERS[key].colors || {}, L = HD_LOOK[key], BT = L.legs === 'dress' ? c.R : c.B || '#3b5dc9', SK = bpKulit(key);
  if (bpGadis(key)) { G.rect(6, 32, 22, 37, BT); G.rect(6, 32, 22, 32, hdLite(BT, 0.2)); G.rect(21, 33, 22, 37, hdDark(BT, 0.2)); G.rect(14, 34, 14, 37, hdDark(BT, 0.15)); if (key === 'bp_wati') [[9, 35], [18, 34], [12, 36]].forEach(([x, y]) => { G.rect(x - 1, y, x + 1, y, '#f7a8c4'); G.px(x, y, '#ffcd75'); }); }
  else { G.rect(7, 32, 13, 34, BT); G.rect(15, 32, 21, 34, hdDark(BT, 0.1)); G.rect(7, 32, 13, 32, hdLite(BT, 0.2)); G.rect(15, 32, 21, 32, hdLite(BT, 0.12)); G.rect(8, 35, 12, 37, hdDark(BT, 0.15)); G.rect(16, 35, 20, 37, hdDark(BT, 0.25)); G.rect(14, 32, 14, 34, hdDark(BT, 0.45)); }
  G.rect(8, 33, 10, 34, SK); G.rect(18, 33, 20, 34, hdDark(SK, 0.12));                                            // tangan di paha
  G.rect(7, 38, 12, 39, '#2b2a36'); G.rect(16, 38, 21, 39, '#2b2a36'); G.rect(7, 38, 9, 38, '#5d5c70'); G.rect(16, 38, 18, 38, '#5d5c70');
  return bpTepi(g);
}

// ---------- lari: badan condong, kaki & tangan terayun (35x40, menghadap kanan) ----------
function bpLari(key, frame = 0, ex) {
  const src = bpMuka(bpBadan(key, 0, false), key, ex), g = Array.from({ length: 40 }, () => Array(35).fill(null)), G = bpAlat(g);
  const c = CHARACTERS[key].colors || {}, L = HD_LOOK[key], BT = L.legs === 'dress' ? c.R : c.B || '#3b5dc9', SK = bpKulit(key), TP = c.R || '#b13e53';
  const up = frame === 0 || key === 'bp_gito' ? 0 : 1, girl = bpGadis(key), hj = L.hair === 'hijab', panjang = hj || ['hoodie', 'jaket'].includes(L.top);
  const kaki = (pts, col, sepatu) => { for (let i = 0; i < pts.length - 1; i++) G.line(pts[i][0], pts[i][1] - up, pts[i + 1][0], pts[i + 1][1] - up, col, 4); const [x, y] = pts[pts.length - 1]; if (sepatu === 'belakang') G.rect(x - 2, y - 1 - up, x, y + 4 - up, '#2b2a36'); else { G.rect(x, y + 3 - up, x + 5, y + 4 - up, '#2b2a36'); G.rect(x + 2, y + 3 - up, x + 4, y + 3 - up, '#5d5c70'); } };
  const tangan = (pts, gelap) => { const T = gelap ? hdDark(TP, 0.22) : TP, S = gelap ? hdDark(SK, 0.18) : SK; G.line(pts[0][0], pts[0][1] - up, pts[1][0], pts[1][1] - up, T, 3); G.line(pts[1][0], pts[1][1] - up, pts[2][0], pts[2][1] - up, panjang ? T : S, 3); G.rect(pts[2][0], pts[2][1] - up, pts[2][0] + 2, pts[2][1] + 2 - up, S); };
  const D = hdDark(BT, 0.22), K0 = girl ? SK : BT, K1 = girl ? hdDark(SK, 0.2) : D;
  if (girl) {                                                                                                     // rok/daster panjang: hanya sepatu yang terlihat
    tangan(...[[[[8, 22], [6, 26], [9, 29]]], [[[8, 22], [4, 25], [6, 29]]], [[[8, 22], [3, 23], [1, 27]]]][frame], true);
    const [d, b] = [[[17, 37], [9, 36]], [[26, 37], [1, 34]], [[21, 37], [2, 32]]][frame];
    G.rect(b[0], b[1] - up, b[0] + 3, b[1] + 4 - up, '#2b2a36'); G.rect(b[0], b[1] - up, b[0], b[1] + 2 - up, '#5d5c70'); G.rect(d[0], d[1] - up, d[0] + 6, d[1] + 2 - up, '#2b2a36'); G.rect(d[0] + 3, d[1] - up, d[0] + 5, d[1] - up, '#5d5c70');
  } else if (frame === 1) { tangan([[8, 22], [4, 25], [6, 29]], true); kaki([[13, 30], [10, 33], [5, 33]], K1, 'belakang'); kaki([[18, 30], [24, 32], [25, 35]], K0); }
  else if (frame === 2) { tangan([[8, 22], [3, 23], [1, 27]], true); kaki([[17, 30], [23, 31], [21, 35]], K1); kaki([[13, 30], [9, 33], [4, 31]], K0, 'belakang'); }
  else { tangan([[8, 22], [6, 26], [9, 29]], true); kaki([[14, 30], [12, 33], [8, 34]], K1, 'belakang'); kaki([[16, 30], [18, 33], [17, 35]], K0); }
  const batas = girl ? 27 : 31;                                                                                  // badan atas, condong ke depan
  for (let y = batas; y >= 0; y--) { const o = 2 + Math.round((30 - y) / 11); for (let x = 0; x < 29; x++) { const v = src[y][x]; if (!v) continue; if (y >= (hj ? 27 : 22) && (x <= 7 || x >= 21) && !(L.hair === 'long' && y < 24)) continue; if (y - up >= 0) G.px(x + o, y - up, v); } }
  if (girl) for (let y = 28; y <= 37; y++) { const k = y - 28, kn = [0.35, 0.95, 0.4][frame], kr = [0.8, 0.9, 1][frame], x0 = 10 - Math.round(k * kr * (k > 6 ? 0.92 : 1)), x1 = 22 + Math.round(k * kn);
    for (let x = x0; x <= x1; x++) { if (y > 35 && x < x0 + (y - 35) * 3) continue; G.px(x, y - up, y === 37 ? hdDark(BT, 0.3) : Math.round(x - (x - 16) * k * 0.05) % 5 === 0 ? hdDark(BT, 0.14) : x > x1 - 2 ? D : x < x0 + 1 ? hdLite(BT, 0.15) : BT); } }
  if (key === 'bp_wati') [[12, 31], [19, 30], [8, 34], [23, 34], [15, 34]].forEach(([x, y]) => { G.rect(x - 1, y - up, x + 1, y - up, '#f7a8c4'); G.px(x, y - up, '#ffcd75'); });
  if (frame === 1) tangan([[21, 22], [25, 26], [28, 22]]); else if (frame === 2) tangan([[21, 22], [22, 27], [18, 29]]); else tangan([[21, 22], [24, 26], [24, 23]]);
  if (key === 'andi') { G.line(11, 20 - up, 5, 19 - up + frame % 2, '#ef7d57', 3); G.line(5, 19 - up + frame % 2, 1, 21 - up - frame, '#ef7d57', 2); G.px(6, 20 - up, '#b13e53'); G.px(3, 20 - up, '#b13e53'); }   // ujung syal berkibar
  if (key === 'bp_dimas') { G.line(20, 21, 10, 29, '#ef7d57', 1); G.rect(3, 27 - frame, 9, 32 - frame, '#ef7d57'); G.rect(3, 27 - frame, 9, 28 - frame, '#c8553a'); G.px(6, 29 - frame, '#ffcd75'); }
  if (key === 'bp_salsa') { G.rect(1, 25 + frame, 7, 32 + frame, '#73eff7'); G.rect(1, 25 + frame, 7, 25 + frame, '#c8f8fc'); bpHatiKecil(G, 2, 27 + frame); G.line(9, 22, 5, 25 + frame, '#5d3fa6'); }
  return bpTepi(g);
}

// ---------- helm foil dipakai (kanvas 29x53, kaki tetap di bawah) ----------
function bpHelm(G, cx, y0) {                                  // kerucut foil kusut, lebar 23, tinggi 15
  const c = ['#dfe6f0', '#b8c2d2', '#f7fbff', '#94a0b4'];
  for (let y = 0; y < 14; y++) { const h = Math.round(1 + y * 0.72); for (let x = -h; x <= h; x++) { const k = (x * 3 + y * 5 + 60) % 11; G.px(cx + x, y0 + y, k < 2 ? c[2] : k < 4 ? c[3] : x > h * 0.45 ? c[1] : c[0]); } }
  G.rect(cx - 11, y0 + 14, cx + 11, y0 + 15, c[1]); for (let x = -11; x <= 11; x += 3) G.rect(cx + x, y0 + 14, cx + x, y0 + 15, c[2]);
  G.line(cx, y0 - 1, cx, y0 - 4, '#94a0b4'); G.rect(cx - 1, y0 - 6, cx + 1, y0 - 4, '#ef7d57'); G.px(cx - 1, y0 - 6, '#ffcd75');
  [[-2, 3, -6, 13], [3, 4, 1, 12], [5, 8, 8, 13]].forEach(([a, b, d, e]) => { G.line(cx + a, y0 + b, cx + d, y0 + e, '#7d8aa0'); G.line(cx + a + 1, y0 + b, cx + d + 1, y0 + e, '#ffffff'); });
}
function bpFoil(key, ex) {
  const src = bpMuka(bpBadan(key, 0, true, bpPose(ex)), key, ex, 0, 0, true), g = Array.from({ length: 53 }, () => Array(29).fill(null));
  src.forEach((r, y) => r.forEach((v, x) => { if (v && !(y < 4)) g[y + 13][x] = v; }));
  const h = Array.from({ length: 53 }, () => Array(29).fill(null)); bpHelm(bpAlat(h), 14, 6); bpTepi(h);
  h.forEach((r, y) => r.forEach((v, x) => { if (v) g[y][x] = v; }));
  if (ex) { const G = bpAlat(g), B = '#41a6f6'; for (const x of [1, 26]) { G.px(x, 24, B); G.rect(x - 1, 25, x + 1, 27, B); G.px(x - 1, 25, '#e0fbff'); } }              // keringat di bawah helm
  return bpTepi(g);
}

// ---------- wajah besar 44x56 ----------
const BP_WAJAH = {
  dimas: { hair: '#4a2f1c', shirt: '#f4f4f4', style: 'spiky' }, salsa: { hair: '#241f33', shirt: '#f4f4f4', style: 'neat' },
  wati: { hair: '#c8487f', shirt: '#2a9d8f', style: 'hijab' }, gito: { hair: '#8a8f99', shirt: '#8a4b2a', style: 'neat', acc: ['peci'], accColor: '#2a2836', accColor2: '#45435a' },
  guru: { hair: '#33303f', shirt: '#4f8a6a', style: 'neat' }, ibu: { hair: '#33241c', shirt: '#4f9ad0', style: 'neat' },
};
const BP_ANDI_WAJAH = { tenang: 'grin', panik: 'panic', curiga: 'sus', senang: 'happy' };                          // wajah andi_* yang sudah ada
function bpWajah(k, ex) {
  const andi = k === 'andi', o = andi ? { hair: '#1a1c2c', shirt: '#7a3b8f', style: 'spiky', acc: ['goggles'], accColor: '#73eff7', accColor2: '#5d3a1a', face: BP_ANDI_WAJAH[ex] } : { ...BP_WAJAH[k], face: 'kosong' };
  const f = makePortrait(o), pal = { ...PALETTE, x: '#e43b44', ...f.colors };
  pal.S = bpKulit(andi ? 'andi' : `bp_${k}`);                                                                     // kulit sama dengan sprite kecil
  const g = f.rows.map(r => [...r].map(ch => ch === '.' ? null : pal[ch] || null));
  if (andi) {                                                // syal oranye khas Andi (aset andi_* lama tidak diubah)
    const A = bpAlat(g); A.rect(11, 41, 32, 47, '#1a1c2c'); A.rect(12, 42, 31, 46, '#ef7d57'); A.rect(12, 44, 31, 44, '#b13e53'); A.rect(12, 47, 18, 55, '#1a1c2c'); A.rect(13, 46, 17, 55, '#ef7d57'); A.rect(13, 49, 17, 49, '#b13e53'); A.rect(13, 53, 17, 53, '#b13e53'); return g;
  }
  const G = bpAlat(g), K = '#1a1c2c', S = pal.S, H = pal.H, W = '#ffffff', { rect: r, px: p, line: l } = G;
  // ciri tokoh
  if (k === 'dimas') { for (let x = 9; x <= 33; x++) { const a = Math.max(1, 8 - Math.round((x - 9) * 0.32)) + (x > 31 ? 2 : 0); r(x, a, x, 10, H); if (x > 13 && x < 31) p(x, a + 1, '#7d5434'); } for (const x of [15, 20, 25, 30]) l(x, 9, x + 3, 5, '#2f1c10'); r(33, 4, 34, 8, H); l(20, 45, 24, 54, '#5d667c', 3); r(18, 44, 22, 46, '#4a5266'); l(33, 46, 25, 55, '#ef7d57', 3); }
  if (k === 'salsa') { r(38, 12, 41, 16, H); r(40, 15, 43, 34, H); r(41, 34, 43, 38, H); r(37, 12, 38, 17, '#73eff7'); r(5, 12, 8, 24, H); r(35, 12, 38, 21, H); for (let x = 8; x < 35; x++) r(x, 9, x, 12 + (x % 5 < 2 ? 2 : 0), H); r(12, 7, 19, 7, '#57507a'); r(20, 44, 23, 47, '#4a5266'); r(21, 47, 22, 55, '#5d667c'); }
  if (k === 'ibu') { r(4, 14, 8, 42, H); r(35, 14, 38, 42, H); r(12, 10, 18, 10, '#6a4a38'); r(18, 47, 25, 47, '#fff0dc'); }
  if (k === 'wati') { r(12, 5, 18, 5, '#ee8ab4'); [[10, 51], [21, 53], [32, 50]].forEach(([x, y]) => { G.ell(x, y, 2, 1, '#f7a8c4'); p(x, y, '#ffcd75'); }); G.ell(21, 48, 1, 1, '#ffcd75'); }
  if (k === 'gito') for (let y = 46; y < 55; y++) for (let x = 6; x < 38; x++) if (g[y][x] === pal.R && (x + y) % 5 === 0) p(x, y, (x - y) % 3 ? '#ffcd75' : '#5d2f18');
  if (k === 'guru') { for (let x = 7; x <= 36; x++) r(x, 8, x, 12 + (x % 6 < 3 ? 2 : 0) - (x > 24 && x < 29 ? 2 : 0), H); r(5, 12, 8, 22, H); r(35, 12, 38, 22, H); r(18, 43, 25, 45, '#a9cdf0'); r(20, 45, 23, 48, '#c8324a'); r(21, 48, 22, 54, '#c8324a'); r(11, 7, 17, 7, '#5d5a70'); }
  const bibir = '#7a2038', merah = hdMix(S, '#e43b44', 0.5), alis = k === 'gito' ? '#5d606b' : k === 'wati' ? '#5d3a2a' : hdDark(H, 0.25), GEL = '#41a6f6';
  const tetes = (x, y) => { p(x + 1, y, GEL); r(x, y + 1, x + 2, y + 3, GEL); p(x, y + 1, '#bfe9ff'); };
  if (ex !== 'curiga') r(9, 30, 12, 31, hdMix(S, '#ff77a8', 0.6)), r(31, 30, 34, 31, hdMix(S, '#ff77a8', 0.6));
  const dasar = bpSalin(g);
  if (ex === 'tenang') {                                     // sok tenang: kelopak berat, lirikan ke samping, senyum miring, keringat
    for (const x of [10, 26]) { r(x, 19, x + 8, 27, K); r(x + 1, 20, x + 7, 26, W); r(x + 5, 21, x + 7, 25, K); p(x + 5, 21, W); }   // melirik menghindar
    for (const x of [10, 26]) { r(x + 1, 13, x + 7, 14, alis); r(x - 1, 14, x, 15, alis); r(x + 8, 14, x + 9, 15, alis); }
    for (let y = 31; y <= 38; y++) { const h = y < 36 ? 10 : 10 - (y - 35) * 2; r(21 - h, y, 22 + h, y, K); if (y > 31 && y < 38) r(22 - h, y, 21 + h, y, y === 34 ? '#94a0b4' : W); } for (let x = 14; x < 32; x += 4) r(x, 32, x, 36, '#b8c2d2');   // cengir dipaksakan
    r(9, 29, 10, 30, K); r(33, 29, 34, 30, K);
    p(3, 6, GEL); r(2, 7, 4, 8, GEL); r(1, 9, 5, 14, GEL); r(2, 15, 4, 15, GEL); r(2, 9, 2, 12, '#e0fbff'); tetes(39, 18);
  } else if (ex === 'panik') {                               // panik/malu: mata melotot, muka merah, mulut bergetar, keringat bercucuran
    for (const x of [7, 30]) { r(x, 29, x + 6, 32, merah); for (let i = 0; i < 3; i++) l(x + 2 + i * 2, 29, x + i * 2, 32, '#e43b44'); }
    for (const x of [14, 29]) { G.ell(x, 22, 6, 6, K); G.ell(x, 22, 5, 5, W); r(x, 22, x + 1, 23, K); }
    l(8, 14, 15, 11, alis, 2); l(35, 14, 28, 11, alis, 2);
    for (let x = 14; x <= 29; x++) { const o = x % 6 < 3 ? 0 : 1, e = x === 14 || x === 29; r(x, 34 + o, x, 39 + o, K); if (!e) { r(x, 35 + o, x, 38 + o, W); if (x % 3 === 0) r(x, 35 + o, x, 38 + o, '#b8c2d2'); p(x, 37 + o, '#94a0b4'); } }                         // gigi terkatup, gemetar
    tetes(1, 9); tetes(0, 18); tetes(40, 10); tetes(41, 20); tetes(37, 3);
  } else if (ex === 'curiga') {                              // curiga: mata sipit melirik, satu alis naik tinggi, bibir menceng
    r(9, 23, 18, 24, K); r(11, 25, 17, 25, hdDark(S, 0.3)); r(10, 27, 17, 27, hdDark(S, 0.2)); r(8, 18, 12, 20, alis); r(12, 19, 16, 21, alis); r(16, 20, 19, 22, alis);   // satu mata menyipit
    r(25, 18, 35, 27, K); r(26, 19, 34, 26, W); r(26, 20, 29, 25, K); r(27, 21, 27, 21, W); r(25, 13, 28, 14, alis); r(28, 10, 33, 12, alis); r(33, 12, 35, 14, alis);        // satu mata melotot, alis naik
    r(17, 34, 26, 35, K); r(15, 35, 17, 37, K); r(26, 35, 28, 37, K); r(13, 37, 15, 39, K); r(28, 37, 29, 38, K); r(18, 38, 25, 38, hdDark(S, 0.2));                            // mulut melengkung turun
  } else if (ex === 'haru') {                                // haru: mata berkaca-kaca, alis lembut, senyum kecil, setitik air mata
    for (const x of [14, 29]) { G.ell(x, 23, 5, 5, K); G.ell(x - 2, 21, 2, 2, W); r(x + 1, 25, x + 2, 26, W); r(x - 2, 27, x + 2, 27, '#73d0ff'); }
    l(9, 17, 12, 15, alis, 2); r(13, 14, 17, 15, alis); l(33, 17, 30, 15, alis, 2); r(26, 14, 30, 15, alis);
    r(7, 29, 12, 32, merah); r(31, 29, 36, 32, merah); r(10, 28, 11, 33, '#73d0ff'); r(9, 33, 12, 35, '#73d0ff'); r(9, 33, 9, 34, W);
    r(17, 35, 26, 36, K); r(15, 33, 17, 35, K); r(26, 33, 28, 35, K);
  } else {                                                   // senang: mata melengkung, mulut lebar terbuka, kilau
    for (const x of [10, 26]) for (let i = 0; i < 9; i++) r(x + i, 24 - Math.round(Math.sin(i / 8 * Math.PI) * 4), x + i, 25 - Math.round(Math.sin(i / 8 * Math.PI) * 4), K);
    r(11, 15, 17, 16, alis); r(27, 15, 33, 16, alis); r(8, 28, 12, 30, merah); r(32, 28, 35, 30, merah);
    for (let y = 30; y <= 39; y++) { const h = y < 33 ? 10 : 10 - Math.round((y - 32) * 0.95); r(21 - h, y, 22 + h, y, K); if (y > 30 && y < 39 && h > 1) r(22 - h, y, 21 + h, y, y < 34 ? W : y > 35 && Math.abs(h) > 1 ? '#ff8fa0' : bibir); }
  }
  if (k === 'wati') dasar.forEach((b, y) => { if (y < 19) b.forEach((v, x) => { if (v === H && g[y][x] !== K) g[y][x] = v; }); });       // alis tidak menimpa kerudung
  if (k === 'ibu') dasar.forEach((b, y) => { if (y >= 12 && y <= 42) b.forEach((v, x) => { if (v === H && (x <= 8 || x >= 35)) g[y][x] = v; }); });       // mata & pipi tidak menimpa rambut
  if (k === 'gito') { r(13, 29, 30, 30, '#5d606b'); r(11, 30, 14, 31, '#5d606b'); r(29, 30, 32, 31, '#5d606b'); r(21, 29, 22, 29, S); }
  if (k === 'salsa' || k === 'wati' || k === 'ibu') if (ex === 'senang') { p(9, 20, K); p(10, 21, K); p(35, 20, K); p(34, 21, K); }
  if (k === 'guru') for (const x of [14, 29]) for (let a = 0; a < 48; a++) { const t = a / 48 * 6.283; p(x + 0.5 + Math.cos(t) * 7.4, 23 + Math.sin(t) * 6.6, '#29366f'); }
  if (k === 'guru') r(21, 21, 22, 22, '#29366f');
  return bpTepi(g);
}

// ---------- OYEN: kucing oranye gembul ----------
const BP_OY = { O: '#f08a3c', o: '#c8602a', L: '#ffb469', C: '#fff0d8', P: '#ff9aa8' };
function bpOyenKepala(G, x, y, mata = 'datar', depan = true) {     // kepala 20x16 (x,y = pusat)
  const { O, o, L, C, P } = BP_OY, K = HD_INK;
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const h = Math.round(i * 0.5), X = x + s * 7 - (s > 0 ? 1 : 0); G.rect(X - h, y - 13 + i, X + h, y - 13 + i, O); if (i > 3) G.rect(X - h + 2, y - 13 + i, X + h - 2, y - 13 + i, P); }
  G.ell(x, y, 10, 8, O); G.ell(x - 3, y - 4, 4, 2, L);
  G.rect(x - 1, y - 8, x, y - 5, o); G.rect(x - 4, y - 7, x - 3, y - 5, o); G.rect(x + 2, y - 7, x + 3, y - 5, o); G.rect(x - 10, y, x - 8, y, o); G.rect(x + 8, y, x + 10, y, o); G.rect(x - 9, y + 2, x - 7, y + 2, o); G.rect(x + 7, y + 2, x + 9, y + 2, o);
  G.ell(x, y + 4, 5, 3, C);
  if (mata === 'datar') for (const e of [-6, 3]) { G.rect(x + e, y - 1, x + e + 3, y - 1, K); G.rect(x + e, y, x + e + 3, y + 1, '#d8f07a'); G.rect(x + e + 1, y, x + e + 2, y + 1, K); }
  else if (mata === 'lapar') for (const e of [-5, 4]) { G.ell(x + e, y - 1, 3, 3, K); G.rect(x + e - 1, y - 3, x + e, y - 2, '#ffffff'); G.px(x + e + 1, y, '#73eff7'); }
  else for (const e of [-6, 3]) { G.px(x + e, y, K); G.rect(x + e + 1, y + 1, x + e + 2, y + 1, K); G.px(x + e + 3, y, K); }
  G.rect(x - 1, y + 2, x, y + 2, P);
  if (mata === 'lapar') { G.rect(x - 3, y + 4, x + 2, y + 6, K); G.rect(x - 2, y + 5, x + 1, y + 6, '#ff7a8a'); G.rect(x + 3, y + 5, x + 3, y + 9, '#73d0ff'); }
  else { G.rect(x - 1, y + 3, x, y + 3, K); G.rect(x - 3, y + 4, x + 2, y + 4, K); }
}
function bpOyen(pose = 'diam', f = 0, mata = 'datar') {
  const W = pose === 'duduk' ? 30 : 44, H = pose === 'duduk' ? 36 : pose === 'tidur' ? 22 : 30, g = Array.from({ length: H }, () => Array(W).fill(null)), G = bpAlat(g), { O, o, L, C } = BP_OY;
  if (pose === 'duduk') {
    G.line(24, 32, 28, 28, O, 3); G.line(27, 28, 26, 22, o, 2);                                                  // ekor
    G.ell(14, 26, 11, 9, O); G.ell(14, 28, 7, 7, C); for (const y of [21, 24, 27]) { G.rect(3, y, 6, y, o); G.rect(22, y, 25, y, o); }
    G.rect(8, 32, 12, 34, L); G.rect(16, 32, 20, 34, L); G.rect(10, 33, 10, 34, o); G.rect(18, 33, 18, 34, o); bpOyenKepala(G, 14, 13, mata);
  } else if (pose === 'tidur') {
    G.ell(26, 14, 16, 7, O); G.ell(26, 18, 14, 3, C); for (const x of [22, 27, 32]) G.rect(x, 7, x + 1, 11, o); G.line(40, 16, 34, 20, O, 2); bpOyenKepala(G, 12, 13, 'tidur');
  } else {
    const lari = pose === 'lari', dy = lari ? (f === 1 ? -2 : 0) : 0;
    const kk = lari ? [[[8, 24], [35, 24], [13, 24], [30, 24]], [[2, 22], [38, 23], [6, 24], [34, 25]], [[14, 25], [26, 25], [17, 25], [22, 25]]][f] : [[[9, 26], [28, 26], [13, 26], [24, 26]], [[6, 26], [30, 26], [15, 26], [23, 26]], [[11, 26], [26, 26], [10, 26], [28, 26]]][f];
    [[10, 0], [28, 1], [13, 2], [25, 3]].forEach(([x, i]) => { G.line(x, 19 + dy, kk[i][0], kk[i][1] + dy, i > 1 ? O : o, 3); G.rect(kk[i][0], kk[i][1] + 1 + dy, kk[i][0] + 3, kk[i][1] + 2 + dy, C); });
    G.line(6, 16 + dy, lari ? 0 : 2, (lari ? 13 : 8) + dy, O, 3); G.line(lari ? 0 : 2, (lari ? 13 : 8) + dy, lari ? 0 : 4, (lari ? 11 : 3) + dy, o, 2);
    G.ell(18, 17 + dy, 14, 8, O); G.ell(16, 12 + dy, 9, 2, L); G.ell(19, 23 + dy, 10, 2, C); for (const x of [9, 14, 19]) { G.rect(x, 9 + dy, x + 1, 14 + dy, o); }
    bpOyenKepala(G, 32, 13 + dy, mata);
  }
  return bpTepi(g);
}
function bpOyenWajah(ex = 'datar') {
  const g = Array.from({ length: 56 }, () => Array(60).fill(null)), G = bpAlat(g), { O, o, L, C, P } = BP_OY, K = HD_INK, x = 29, y = 32;
  for (const s of [-1, 1]) for (let i = 0; i < 18; i++) { const h = Math.round(i * 0.5); G.rect(x + s * 17 - h, 3 + i, x + s * 17 + h, 3 + i, O); if (i > 5) G.rect(x + s * 17 - Math.round((i - 5) * 0.32), 4 + i, x + s * 17 + Math.round((i - 5) * 0.32), 4 + i, P); }
  G.ell(x, y, 27, 21, O); G.ell(x - 9, y - 13, 10, 4, L);
  G.rect(x - 1, 11, x + 1, 21, o); G.rect(x - 8, 13, x - 6, 20, o); G.rect(x + 6, 13, x + 8, 20, o);
  for (const [a, b] of [[33, 9], [38, 8], [43, 6]]) { G.rect(x - 27 + (43 - a) / 5 * 0 + (a > 40 ? 3 : 0), a, x - 27 + b, a + 1, o); G.rect(x + 27 - b, a, x + 27 - (a > 40 ? 3 : 0), a + 1, o); }
  G.ell(x, y + 10, 13, 8, C);
  if (ex === 'datar') for (const e of [-18, 7]) { G.rect(x + e, 27, x + e + 11, 28, K); G.rect(x + e, 29, x + e + 11, 33, '#d8f07a'); G.rect(x + e + 4, 29, x + e + 7, 33, K); G.rect(x + e + 1, 34, x + e + 10, 34, K); G.px(x + e + 4, 29, '#ffffff'); }
  else for (const e of [-12, 12]) { G.ell(x + e, 29, 8, 8, K); G.ell(x + e - 2, 26, 3, 3, '#ffffff'); G.ell(x + e + 3, 32, 1, 1, '#ffffff'); G.rect(x + e - 4, 34, x + e + 3, 35, '#5d3fa6'); }
  G.rect(x - 3, 36, x + 3, 37, P); G.rect(x - 2, 38, x + 2, 38, P); G.rect(x, 39, x, 41, K);
  if (ex === 'datar') { G.rect(x - 8, 42, x + 8, 43, K); }
  else { G.rect(x - 8, 41, x + 8, 42, K); for (let i = 0; i < 8; i++) { const h = 8 - Math.round(i * 0.7); G.rect(x - h, 42 + i, x + h, 42 + i, K); if (i && h > 2) G.rect(x - h + 1, 42 + i, x + h - 1, 42 + i, i < 4 ? '#7a2038' : '#ff7a8a'); } G.rect(x - 6, 42, x - 4, 45, '#ffffff'); G.rect(x + 4, 42, x + 6, 45, '#ffffff'); G.rect(x + 9, 43, x + 11, 52, '#73d0ff'); G.rect(x + 9, 43, x + 9, 50, '#c8f0ff'); }
  return bpTepi(g);
}

// ---------- huruf pixel 5 baris (papan nama, spanduk) ----------
const BP_HURUF = (() => { const F = {}, d = `A.##.,#..#,####,#..#,#..#|B###.,#..#,###.,#..#,###.|C.###,#...,#...,#...,.###|D###.,#..#,#..#,#..#,###.|E####,#...,###.,#...,####|F####,#...,###.,#...,#...|G.###,#...,#.##,#..#,.###|H#..#,#..#,####,#..#,#..#|I###,.#.,.#.,.#.,###|J..##,...#,...#,#..#,.##.|K#..#,#.#.,##..,#.#.,#..#|L#...,#...,#...,#...,####|M#...#,##.##,#.#.#,#...#,#...#|N#...#,##..#,#.#.#,#..##,#...#|O.##.,#..#,#..#,#..#,.##.|P###.,#..#,###.,#...,#...|Q.##.,#..#,#..#,#.##,.###|R###.,#..#,###.,#.#.,#..#|S.###,#...,.##.,...#,###.|T#####,..#..,..#..,..#..,..#..|U#..#,#..#,#..#,#..#,####|V#...#,#...#,#...#,.#.#.,..#..|W#...#,#...#,#.#.#,##.##,#...#|X#..#,#..#,.##.,#..#,#..#|Y#...#,.#.#.,..#..,..#..,..#..|Z####,..#.,.#..,#...,####|0.##.,#..#,#..#,#..#,.##.|1.#.,##.,.#.,.#.,###|2###.,...#,.##.,#...,####|3###.,...#,.##.,...#,###.|4#..#,#..#,####,...#,...#|5####,#...,###.,...#,###.|6.##.,#...,###.,#..#,.##.|7####,...#,..#.,.#..,.#..|8.##.,#..#,.##.,#..#,.##.|9.##.,#..#,.###,...#,.##.|!#,#,#,.,#|..,.,.,.,#|,.,.,.,#,#|?###.,...#,.##.,....,.#..|+...,.#.,###,.#.,...|=...,###,...,###,...|-...,...,###,...,...|:.,#,.,#,.|/..#,..#,.#.,#..,#..`; d.split('|').forEach(s => { F[s[0]] = s.slice(1).split(','); }); return F; })();
const bpLebar = (t, k = 1) => [...t].reduce((a, c) => a + (c === ' ' ? 3 : (BP_HURUF[c] || ['...'])[0].length + 1) * k, -k);
function bpTulis(P, t, x, y, c, k = 1, bayang) {              // x = tengah
  let X = Math.round(x - bpLebar(t, k) / 2);
  for (const ch of t) { const f = BP_HURUF[ch]; if (f) f.forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') { if (bayang) P.rect(X + i * k + 1, y + j * k + 1, k, k, bayang); } })); if (f) f.forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') P.rect(X + i * k, y + j * k, k, k, c); })); X += (ch === ' ' ? 3 : f ? f[0].length + 1 : 4) * k; }
}

// ---------- BALON PIKIRAN ----------
// bpBalon(w, h, { gaya: 'biasa'|'getar'|'bocor'|'kosong'|'kresek', f, isi: (P, cx, cy) => …, ekor: -1|0|1 }) → hdPainter
// w,h = ruang isi (sel). Awan bergelombang + gelembung kecil turun ke kepala: jelas beda dari kotak dialog krem.
function bpBalon(w, h, o = {}) {
  const m = 9, ek = 15, W = w + m * 2, H = h + m * 2 + ek, P = hdPainter(W, H), gaya = o.gaya || 'biasa', f = o.f || 0;
  const A = gaya === 'getar' ? '#ffe9ec' : '#fbf9ff', B = gaya === 'getar' ? '#f7a8b8' : '#c4b5f5', L = '#ffffff';
  const nx = Math.max(3, Math.round(w / 11)), ny = Math.max(1, Math.round(h / 11)), bola = [];
  for (let i = 0; i <= nx; i++) for (const s of [0, 1]) bola.push([m + w * i / nx, s ? m + h : m, (i + s) % 2 ? 7 : 6]);
  for (let i = 1; i < ny + 1; i++) for (const s of [0, 1]) bola.push([s ? m + w : m, m + h * i / (ny + 1), (i + s) % 2 ? 6 : 7]);
  if (gaya === 'getar') bola.forEach((b, i) => { b[2] += (i + f) % 2 ? 1.5 : -1; });
  P.rect(m - 2, m - 2, w + 5, h + 5, A); bola.forEach(([x, y, r]) => P.ell(Math.round(x), Math.round(y), r, r, A));
  const di = (x, y) => !!P.get(x, y);
  const sel = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (di(x, y)) sel.push([x, y]);
  sel.forEach(([x, y]) => { if (!di(x, y + 3) || !di(x + 3, y + 1)) P.px(x, y, B); else if (!di(x - 2, y - 2)) P.px(x, y, L); });
  const cx = Math.round(W / 2), dir = o.ekor ?? -1, by = m * 2 + h;                                               // gelembung menuju kepala
  [[0, 2, 4, 3], [5, 8, 3, 2], [9, 13, 1, 1]].forEach(([a, b, rx, ry], i) => { const X = cx + dir * (Math.min(10, w / 4) + a), Y = by + b; P.ell(X, Y, rx, ry, A); P.rect(X - rx + 1, Y + ry, rx * 2 - 1, 1, B); });
  if (gaya === 'kosong') for (let i = 0; i < w; i += 6) { P.rect(m + i, m, 3, 1, '#d8ccf8'); P.rect(m + i, m + h - 1, 3, 1, '#d8ccf8'); }
  if (gaya === 'bocor') {                                                                                         // retak, plester, tetesan pikiran
    const X = m + w + 3, Y = m + h + 1; P.line(X, Y - 11, X - 3, Y - 7, '#5d3fa6'); P.line(X - 3, Y - 7, X + 1, Y - 4, '#5d3fa6'); P.line(X + 1, Y - 4, X - 2, Y + 5, '#5d3fa6', 2); P.line(X - 3, Y - 7, X - 7, Y - 5, '#5d3fa6');
    [[X - 2, by + 1], [X + 4, by + 5], [X - 5, by + 8], [X + 1, by + 11]].forEach(([x, y], i) => { y += f; P.ell(x, y, 1, 2, '#41c8e8'); P.px(x, y - 3, '#41c8e8'); P.px(x - 1, y, '#e0fbff'); });
    P.rect(m - 4, m - 3, 12, 5, '#f0b98a'); P.rect(m, m - 3, 4, 5, '#d99868'); P.px(m - 3, m - 1, '#c98a5a'); P.px(m + 6, m - 1, '#c98a5a');
  }
  if (o.isi) o.isi(P, cx, m + Math.round(h / 2));
  if (gaya === 'kresek') {                                                                                        // kantong kresek menutup balon, diikat di bawah
    const R = '#d8434f', R2 = '#a82a3c', R3 = '#f28a90';
    for (let y = 2; y < by - 1; y++) { const t = (y - 2) / (by - 3), in0 = Math.round(t < 0.3 ? (1 - Math.sqrt(1 - ((0.3 - t) / 0.3) ** 2)) * 17 : t > 0.72 ? (t - 0.72) * W * 0.95 : 0) + (y % 7 === 0 ? 1 : 0); for (let x = 1 + in0; x < W - 1 - in0; x++) P.px(x, y, x > W - 7 - in0 ? R2 : (x - 1 - in0) < 3 ? R3 : x % 12 < 3 ? '#f4d8da' : R); }
    [[12, 6, 20, 16], [30, 5, 27, 14], [W - 18, 8, W - 24, 20], [16, by - 14, cx - 4, by - 4], [W - 18, by - 14, cx + 5, by - 4]].forEach(([a, b, c, d]) => { P.line(a, b, c, d, R2); P.line(a + 1, b, c + 1, d, R3); });
    P.ell(cx, by - 2, 4, 2, R2); P.line(cx - 3, by - 1, cx - 9, by + 5, R, 3); P.line(cx + 2, by - 1, cx + 8, by + 5, R, 3); P.rect(cx - 2, by - 3, 3, 2, R3);
  }
  P.outline('#2b1d48');
  if (gaya === 'getar') for (const s of [0, 1]) for (const k of [0, 1]) { const X = s ? W - 1 - k * 0 : 0, Y = m + 2 + k * (h - 8); P.line(X, Y + (f ? 2 : 0), X, Y + 5 + (f ? 2 : 0), '#e43b44'); }
  return P;
}
// ukuran isi untuk teks (font Press Start 2P, 1 piksel huruf = 1 sel): baris dipisah \n
const bpUkuranTeks = t => { const b = t.split('\n'); return [Math.max(...b.map(s => s.length)) * 8, b.length * 11 - 3]; };
const BP_IKON = {
  hati: (P, x, y) => { P.ell(x - 4, y - 3, 4, 4, '#e43b44'); P.ell(x + 4, y - 3, 4, 4, '#e43b44'); for (let i = 0; i < 9; i++) P.rect(x - 8 + i, y - 1 + i, 17 - i * 2, 1, i > 5 ? '#b13e53' : '#e43b44'); P.rect(x - 6, y - 5, 3, 2, '#ffb0b8'); },
  ikan: (P, x, y) => { for (let i = 0; i < 7; i++) P.rect(x + 7 + i, y - i, 1, i * 2 + 1, i > 4 ? '#2f7fc0' : '#41a6f6'); P.ell(x - 1, y, 10, 6, '#41a6f6'); P.ell(x - 2, y - 2, 8, 3, '#8fd4ff'); P.ell(x - 1, y + 4, 7, 1, '#e0f4ff'); P.rect(x - 3, y - 4, 1, 8, '#2f7fc0'); P.line(x, y - 7, x + 5, y - 5, '#2f7fc0', 2); P.rect(x - 8, y - 2, 3, 3, '#ffffff'); P.rect(x - 8, y - 1, 2, 2, '#1a1c2c'); P.rect(x - 11, y + 2, 3, 1, '#1a1c2c'); },
  nasi: (P, x, y) => { P.ell(x, y - 2, 9, 6, '#ffffff'); for (const [a, b] of [[-5, -4], [0, -6], [4, -3], [-2, -3], [6, -2]]) P.rect(x + a, y + b, 2, 1, '#c9ced8'); P.rect(x - 11, y, 23, 2, '#e43b44'); for (let i = 0; i < 6; i++) P.rect(x - 10 + i, y + 2 + i, 21 - i * 2, 1, i > 3 ? '#b13e53' : '#ef7d57'); for (const a of [-5, 0, 5]) { P.px(x + a, y - 10, '#94b0c2'); P.px(x + a + 1, y - 11, '#94b0c2'); P.px(x + a, y - 12, '#94b0c2'); } },
  uang: (P, x, y) => { P.rect(x - 12, y - 6, 22, 13, '#2f8a55'); P.rect(x - 11, y - 5, 20, 11, '#5ccf7a'); P.ell(x - 1, y, 4, 4, '#d8ffe0'); bpTulis(P, 'RP', x - 1, y - 2, '#1f6b45'); P.ell(x + 9, y + 6, 5, 5, '#c98a1a'); P.ell(x + 9, y + 6, 4, 4, '#ffcd75'); P.rect(x + 8, y + 4, 2, 5, '#c98a1a'); },
  tidur: (P, x, y) => { const z = (X, Y, n, c) => { P.rect(X, Y, n, 2, c); P.line(X + n - 2, Y + 1, X, Y + n - 2, c, 2); P.rect(X, Y + n - 1, n, 2, c); }; z(x - 11, y + 1, 7, '#7a4fd0'); z(x - 2, y - 4, 9, '#5d3fa6'); z(x + 9, y - 9, 5, '#a48af0'); },
  tanya: (P, x, y) => bpTulis(P, '?', x + 1, y - 7, '#7a4fd0', 3),
};

// ---------- PROP ----------
const BP_KAYU = '#a0703c';
function bpKayu(P, x, y, w, h, c = BP_KAYU, s = 1) { P.rect(x, y, w, h, c); const r = mapRand(s); for (let j = 1; j < h; j += 2) for (let i = 0; i < w;) { const n = 4 + Math.floor(r() * 12); if (r() < 0.4) P.rect(x + i, y + j, Math.min(n, w - i), 1, hdDark(c, 0.13)); i += n + 3; } P.rect(x, y, w, 1, hdLite(c, 0.25)); P.rect(x, y + h - 1, w, 1, hdDark(c, 0.35)); }
const bpGorengan = (P, x, y, j) => { if (j === 0) { P.ell(x, y, 5, 3, '#c98a3a'); P.ell(x - 1, y - 1, 3, 1, '#e8b25a'); P.px(x + 2, y, '#5ccf7a'); P.px(x - 2, y + 1, '#ef7d57'); P.px(x + 1, y - 2, '#a86a24'); } else if (j === 1) { P.rect(x - 5, y - 2, 10, 5, '#d9a04a'); P.rect(x - 5, y - 2, 10, 1, '#f4cc7a'); P.rect(x + 1, y, 3, 1, '#a86a24'); P.px(x - 3, y + 1, '#38b764'); } else { P.ell(x, y, 5, 2, '#b8742c'); P.rect(x - 3, y - 2, 6, 1, '#e0a04a'); P.px(x + 4, y, '#7a4a1a'); } };
const BP_PROP = {
  helm_foil: [27, 24, P => bpHelm(P2A(P), 13, 6)],
  buku_utang: [76, 44, P => {
    P.rect(0, 3, 76, 40, '#b13e53'); P.rect(0, 41, 76, 2, '#7a2a3a'); P.rect(3, 1, 34, 38, '#fff6dc'); P.rect(39, 1, 34, 38, '#fff6dc'); P.rect(36, 1, 4, 39, '#d9c9a0'); P.rect(37, 1, 2, 39, '#a8946a');
    bpTulis(P, 'UTANG', 20, 4, '#b13e53'); bpTulis(P, 'DIMAS', 56, 4, '#29366f');
    for (let y = 13; y < 37; y += 5) { P.rect(6, y + 3, 28, 1, '#bcd0e4'); P.rect(42, y + 3, 28, 1, '#bcd0e4'); P.rect(7, y, 11 + y % 4, 2, '#4a5266'); P.rect(27, y, 6, 2, '#4a5266'); }
    for (let i = 0; i < 2; i++) { const X = 44 + i * 14, Y = 18; for (let k = 0; k < 4; k++) P.rect(X + 1 + k * 2, Y, 1, 10, '#e43b44'); if (!i) P.line(X, Y + 8, X + 9, Y + 1, '#e43b44'); }   // 5 + 4 = utang ke-9
  }],
  kertas_ulangan: [50, 52, P => {
    P.rect(1, 1, 48, 50, '#ffffff'); P.rect(48, 2, 1, 49, '#c9ced8'); P.rect(1, 50, 48, 1, '#c9ced8'); bpTulis(P, 'ULANGAN', 25, 5, '#29366f'); P.rect(5, 12, 40, 1, '#7a8aa8');
    ['1. C', '2. C', '3. C', '4. ?'].forEach((t, i) => { bpTulis(P, t, 13, 17 + i * 8, i > 2 ? '#e43b44' : '#4a5266'); });
    for (let a = 0; a < 70; a++) P.rect(35 + Math.cos(a / 70 * 6.28) * 10, 29 + Math.sin(a / 70 * 6.28) * 8, 1, 1, '#e43b44'); bpTulis(P, '40', 36, 27, '#e43b44');
  }],
  spanduk: [168, 62, P => {
    bpKayu(P, 2, 0, 4, 61, '#8b5a2b', 2); bpKayu(P, 162, 0, 4, 61, '#8b5a2b', 3);
    for (let x = 6; x < 162; x++) { const d = Math.round(Math.sin((x - 6) / 156 * 3.14) * 3); P.rect(x, 3 + d, 1, 40, x % 26 < 13 ? '#7a4fd0' : '#7448ca'); P.rect(x, 3 + d, 1, 2, '#73eff7'); P.rect(x, 41 + d, 1, 2, '#73eff7'); }
    bpTulis(P, 'KURSUS', 84, 10, '#ffcd75', 1); bpTulis(P, 'PIKIRAN KOSONG', 84, 19, '#ffffff', 2, '#2b1d48'); bpTulis(P, 'DIJAMIN BENGONG!', 84, 34, '#73eff7', 1);
  }],
  gorengan: [44, 24, P => { P.ell(21, 18, 20, 4, '#c9ced8'); P.ell(21, 16, 19, 4, '#f4f4f4'); P.ell(21, 16, 15, 2, '#dfe6f0'); [[10, 14, 0], [31, 14, 1], [21, 14, 2], [15, 10, 1], [27, 10, 0], [21, 6, 0]].forEach(a => bpGorengan(P, ...a)); P.line(34, 9, 39, 5, '#38b764', 2); P.line(36, 11, 41, 8, '#e43b44', 2); }],
  kipas: [32, 64, P => {
    P.rect(14, 30, 3, 28, '#94a0b4'); P.rect(14, 30, 1, 28, '#dfe6f0'); P.ell(15, 60, 10, 2, '#566c86'); P.rect(12, 44, 7, 6, '#566c86'); P.px(14, 46, '#e43b44'); P.px(16, 46, '#5ccf7a');
    P.ell(15, 16, 15, 15, '#566c86'); P.ell(15, 16, 14, 14, '#dff4fa'); for (let k = 0; k < 3; k++) { const t = k * 2.094 + 0.5; for (let r = 2; r < 12; r++) P.ell(15 + Math.cos(t + r * 0.05) * r, 16 + Math.sin(t + r * 0.05) * r, 2, 2, r % 3 ? '#41c8e8' : '#73eff7'); }
    for (let k = 0; k < 12; k++) { const t = k / 12 * 6.283; P.line(15, 16, 15 + Math.cos(t) * 14, 16 + Math.sin(t) * 14, 'rgba(60,80,110,0.4)'); } P.ell(15, 16, 3, 3, '#ef7d57'); P.px(14, 15, '#ffcd75');
  }],
  kresek: [30, 36, P => { for (let y = 10; y < 35; y++) { const i = Math.round(Math.max(0, 14 - y) * 0.8 + (y > 31 ? y - 31 : 0)); for (let x = 2 + i; x < 28 - i; x++) P.px(x, y, x > 23 - i ? '#a82a3c' : x % 8 < 2 ? '#f4d8da' : '#d8434f'); } for (const x of [6, 19]) { P.rect(x, 1, 2, 11, '#d8434f'); P.rect(x + 3, 1, 2, 11, '#a82a3c'); P.rect(x, 0, 5, 2, '#f28a90'); } P.line(9, 15, 12, 26, '#a82a3c'); P.line(20, 16, 17, 24, '#f28a90'); }],
  meja_siswa: [54, 28, P => { bpKayu(P, 0, 0, 54, 6, '#c08a50', 4); bpKayu(P, 4, 6, 46, 9, '#a87440', 5); P.rect(4, 6, 46, 1, '#6a4424'); P.rect(4, 15, 4, 13, '#566c86'); P.rect(46, 15, 4, 13, '#566c86'); P.rect(4, 15, 1, 13, '#94a0b4'); P.rect(46, 15, 1, 13, '#94a0b4'); }],
  meja_guru: [84, 36, P => { bpKayu(P, 0, 0, 84, 5, '#8b5a2b', 6); bpKayu(P, 3, 5, 78, 30, '#74481f', 7); P.rect(8, 10, 28, 21, '#5d3a1a'); P.rect(9, 11, 26, 19, '#855528'); P.rect(48, 10, 28, 9, '#855528'); P.rect(48, 21, 28, 9, '#855528'); P.rect(60, 14, 4, 1, '#ffcd75'); P.rect(60, 25, 4, 1, '#ffcd75'); }],
  kursi_plastik: [30, 38, P => { const R = '#e43b44', D = '#b13e53'; P.rect(4, 0, 22, 20, R); P.rect(3, 2, 24, 16, R); P.rect(5, 1, 20, 1, '#ff9a9a'); for (const x of [9, 14, 19]) P.rect(x, 4, 2, 11, D); P.rect(1, 20, 28, 4, '#f05a60'); P.rect(1, 23, 28, 1, D); P.rect(3, 24, 3, 14, R); P.rect(24, 24, 3, 14, D); }],
  bangku: [80, 20, P => { bpKayu(P, 0, 0, 80, 5, '#b07a42', 8); for (const x of [6, 68]) { P.rect(x, 5, 5, 15, '#74481f'); P.rect(x, 5, 1, 15, '#a0703c'); } P.rect(10, 12, 60, 2, '#74481f'); }],
  meja_rapat: [150, 40, P => { for (let y = 0; y < 34; y++) for (let x = 0; x < 150; x++) { const s = Math.sin(x * 0.22 + (y > 6 ? 0 : 1)); P.px(x, y, y < 6 ? (y ? '#3fae9f' : '#8fe0d4') : s > 0.6 ? '#35a090' : s < -0.6 ? '#1f7266' : '#2a8a7d'); } for (let x = 0; x < 150; x += 6) P.rect(x, 32, 4, 3, '#ffcd75'); P.rect(5, 35, 4, 5, '#74481f'); P.rect(141, 35, 4, 5, '#74481f'); }],
  konter: [196, 52, P => {
    bpKayu(P, 0, 0, 196, 6, '#c08a50', 9); for (let x = 3; x < 193; x += 10) bpKayu(P, x, 6, 10, 45, x % 20 === 3 ? '#3f9a8a' : '#378a7c', x); P.rect(3, 6, 190, 2, '#1f5a50');
    P.rect(116, 14, 66, 28, '#fff6dc'); P.rect(116, 14, 66, 2, '#ef7d57'); bpTulis(P, 'BOLEH UTANG', 149, 20, '#b13e53'); bpTulis(P, 'TAPI BESOK', 149, 30, '#29366f'); P.rect(3, 48, 190, 3, '#1f5a50');
  }],
  etalase: [62, 36, P => { P.rect(0, 0, 62, 36, '#8fa4b8'); P.rect(2, 2, 58, 31, '#dff4fa'); P.rect(2, 16, 58, 2, '#8fa4b8'); P.rect(2, 31, 58, 3, '#74481f'); for (let i = 0; i < 5; i++) { bpGorengan(P, 9 + i * 11, 13, i % 3); bpGorengan(P, 9 + i * 11, 28, (i + 1) % 3); if (i < 4) bpGorengan(P, 14 + i * 11, 24, (i + 2) % 3); } P.line(6, 3, 3, 9, '#ffffff'); P.line(52, 4, 44, 14, 'rgba(255,255,255,0.7)', 2); }],
  toples: [16, 22, P => { P.rect(3, 0, 10, 4, '#e43b44'); P.rect(3, 0, 10, 1, '#ff9a9a'); P.rect(1, 4, 14, 17, '#dff4fa'); for (let y = 9; y < 20; y += 3) for (let x = 3; x < 13; x += 4) { P.ell(x + (y % 2), y, 1, 1, ['#ffcd75', '#ff77a8', '#5ccf7a'][(x + y) % 3]); } P.rect(2, 5, 1, 14, '#ffffff'); }],
  piring_nasi: [30, 16, P => { P.ell(14, 11, 14, 3, '#c9ced8'); P.ell(14, 10, 13, 3, '#f4f4f4'); P.ell(11, 7, 7, 5, '#ffffff'); P.ell(12, 8, 6, 3, '#eef1f6'); P.ell(21, 8, 4, 2, '#c98a3a'); P.rect(18, 6, 3, 1, '#38b764'); }],
};
function P2A(P) { return { px: P.px, rect: (a, b, c, d, col) => P.rect(a, b, c - a + 1, d - b + 1, col), line: P.line, ell: P.ell, get: P.get }; }

// ---------- STIKER REAKSI (tepi putih, buatan sendiri) ----------
const BP_STIKER = {};
function bpStiker(nama) {
  const P = hdPainter(nama === 'ketahuan' ? 66 : 46, 46), K = '#2b1d48', c = 22; const G = P2A(P), warna = { malu: '#ff9ab0', panik: '#ffcd75', curiga: '#ffcd75', ngakak: '#ffcd75', bengong: '#c4b5f5', meleleh: '#ef7d57' }[nama];
  if (warna) {
    P.ell(c, c, 21, 21, '#ffffff'); P.ell(c, c, 18, 18, hdDark(warna, 0.25)); P.ell(c, c - 1, 18, 17, warna); P.ell(c - 6, c - 10, 6, 3, hdLite(warna, 0.5));
    if (nama === 'malu') { for (const x of [13, 31]) { P.line(x - 4, 17, x + 1, 20, K, 2); P.line(x + 1, 20, x - 4, 23, K, 2); if (x > 20) { P.rect(x - 5, 16, 8, 9, warna); P.line(x + 3, 17, x - 2, 20, K, 2); P.line(x - 2, 20, x + 3, 23, K, 2); } } P.rect(7, 26, 7, 4, '#e43b44'); P.rect(31, 26, 7, 4, '#e43b44'); for (let x = 16; x < 29; x++) P.rect(x, 31 + (x % 4 < 2 ? 0 : 1), 1, 2, K); }
    if (nama === 'panik') { for (const x of [14, 30]) { P.ell(x, 19, 6, 6, K); P.ell(x, 19, 5, 5, '#ffffff'); P.rect(x, 19, 2, 2, K); } P.rect(14, 29, 17, 7, K); for (let x = 15; x < 30; x++) P.rect(x, 30, 1, 5, x % 3 ? '#ffffff' : '#94a0b4'); P.ell(39, 12, 2, 4, '#41a6f6'); P.ell(5, 14, 2, 3, '#41a6f6'); }
    if (nama === 'curiga') { P.rect(8, 19, 11, 2, K); P.rect(26, 19, 11, 2, K); P.rect(9, 21, 9, 4, '#ffffff'); P.rect(27, 21, 9, 4, '#ffffff'); P.rect(9, 21, 4, 4, K); P.rect(27, 21, 4, 4, K); P.rect(8, 14, 10, 2, K); P.line(26, 12, 31, 8, K, 2); P.line(31, 8, 36, 10, K, 2); P.line(16, 33, 28, 30, K, 2); }
    if (nama === 'ngakak') { for (const x of [13, 31]) { P.line(x - 5, 21, x, 16, K, 2); P.line(x, 16, x + 5, 21, K, 2); } for (let y = 0; y < 11; y++) { const h = 11 - Math.round(y * y * 0.07); P.rect(c - h, 25 + y, h * 2, 1, K); if (y && y < 10) P.rect(c - h + 1, 25 + y, h * 2 - 2, 1, y < 4 ? '#ffffff' : '#e43b44'); } P.ell(6, 24, 3, 4, '#41a6f6'); P.ell(38, 24, 3, 4, '#41a6f6'); }
    if (nama === 'bengong') { P.ell(14, 19, 2, 2, K); P.ell(30, 19, 2, 2, K); P.ell(22, 30, 4, 4, K); P.ell(22, 31, 2, 2, '#e43b44'); P.rect(24, 34, 2, 7, '#73d0ff'); }
    if (nama === 'meleleh') { for (const x of [13, 30]) P.ell(x, 19, 3, 3, K), P.px(x - 1, 18, '#ffffff'); P.line(14, 28, 18, 31, K, 2); P.rect(18, 31, 9, 2, K); P.line(27, 31, 31, 27, K, 2); for (const [x, h] of [[9, 7], [18, 11], [28, 8], [35, 5]]) P.rect(x, 33, 5, h, warna); }
  } else if (nama === 'hati_bocor') {
    const hati = (r, col) => { P.ell(c - 8, 16, r, r, col); P.ell(c + 8, 16, r, r, col); for (let i = 0; i < 24; i++) { const h = Math.round((r + 8) * (1 - i / 24)); P.rect(c - h, 17 + i, h * 2 + 1, 1, col); } }; hati(12, '#ffffff'); hati(9, '#e43b44'); P.ell(c - 10, 12, 3, 2, '#ffb0b8'); P.line(c, 10, c - 4, 17, K, 2); P.line(c - 4, 17, c + 3, 22, K, 2); P.line(c + 3, 22, c - 1, 29, K, 2);
  } else {                                                    // ketahuan
    const Q = hdPainter(62, 21); Q.rect(0, 0, 62, 21, '#ffffff'); Q.rect(2, 2, 58, 17, '#e43b44'); Q.rect(4, 4, 54, 13, '#b13e53'); bpTulis(Q, 'KETAHUAN!', 31, 8, '#ffffff', 1, '#5d1a30');
    Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.px(x + 2, y + 19 - Math.floor(x / 5), v); }));               // miring
  }
  P.outline(K); return P;
}
const BP_STIKER_NAMA = ['malu', 'panik', 'curiga', 'ngakak', 'bengong', 'meleleh', 'hati_bocor', 'ketahuan'];

// ---------- PETA KAMPUNG SUKAJUJUR ----------
const BP_PETA = {
  map: { roads: [[0, 57, 192, 57], [58, 57, 58, 108], [132, 0, 132, 57], [132, 57, 132, 108], [30, 28, 30, 57]], dirt: [] },
  // [kunci, x tengah, y bawah] — kunci lama yang punya padanan HD dipakai ulang
  benda: [['sekolah_top', 33, 32], ['bp_lapangan_top', 90, 38], ['bp_gapura_top', 132, 20], ['nyp_pos_top', 146, 52], ['bp_rumah_dimas_top', 172, 50], ['warung_top', 34, 88], ['balai_top', 95, 90], ['rumah_top_1', 153, 86], ['rumah_top_2', 175, 88], ['rumah_top_3', 10, 104], ['rumah_top_0', 162, 22], ['rumah_top_2', 181, 21], ['rumah_top_1', 153, 105], ['rumah_top_3', 176, 107],
    ['pohon_top', 6, 24], ['pohon_top', 62, 26], ['pohon_top', 112, 16], ['pohon_top', 123, 40], ['pohon_top', 9, 78], ['pohon_top', 68, 104], ['pohon_top', 122, 104], ['pohon_top', 188, 65], ['pohon_top', 60, 47]],
  tempat: [['SMA SUKAJUJUR', 33, 35], ['LAPANGAN', 90, 41], ['POS RONDA', 145, 53], ['RUMAH DIMAS', 174, 51], ['WARUNG BU WATI', 32, 91], ['BALAI RT', 95, 93]],
};
function bpPetaTekstur(scene) {
  hdGedung(scene, 'bp_rumah_dimas_top', 26, 20, '#ef7d57', '#e2f1ee', {}, (P, d) => {
    hdWindow(P, 6, d.rh + 6, 10, 9, { curtain: '#73eff7' }); hdWindow(P, 47, d.rh + 6, 10, 9, { curtain: '#73eff7' }); hdDoor(P, 25, d.rh + 6, 11, d.wh - 8, '#7a4fd0');
    P.rect(22, d.rh + 3, 17, 2, '#c8553a'); P.rect(48, 0, 1, 12, '#c2c3c7'); P.rect(44, 2, 9, 1, '#c2c3c7'); P.rect(45, 5, 7, 1, '#c2c3c7');                                        // antena TV
    P.ell(42, d.H - 5, 2, 2, '#1a1c2c'); P.ell(50, d.H - 5, 2, 2, '#1a1c2c'); P.rect(42, d.H - 10, 9, 3, '#e43b44'); P.rect(50, d.H - 13, 1, 4, '#c2c3c7'); hdBush(P, 5, d.H - 5);       // motor
  });
  let P = hdPainter(100, 62); P.shadow(3, 58, 96, 3, 0.25); P.rect(0, 2, 98, 57, '#c96f4a'); P.noise(0, 2, 98, 57, '#c96f4a', '#b8603c', 0.12, 5); P.rect(8, 7, 82, 47, '#3f9a8a'); P.noise(8, 7, 82, 47, '#3f9a8a', '#378a7c', 0.1, 6);
  P.rect(8, 7, 82, 1, '#ffffff'); P.rect(8, 53, 82, 1, '#ffffff'); P.rect(8, 7, 1, 47, '#ffffff'); P.rect(89, 7, 1, 47, '#ffffff'); P.rect(48, 7, 1, 47, '#ffffff'); for (let a = 0; a < 60; a++) P.px(48 + Math.cos(a / 60 * 6.283) * 9, 30 + Math.sin(a / 60 * 6.283) * 9, '#ffffff');
  for (const x of [8, 78]) { P.rect(x, 18, 12, 1, '#ffffff'); P.rect(x, 42, 12, 1, '#ffffff'); P.rect(x ? (x < 20 ? 19 : 78) : 0, 18, 1, 25, '#ffffff'); } for (const x of [1, 90]) { P.rect(x, 20, 7, 21, 'rgba(255,255,255,0.35)'); P.rect(x, 19, 7, 1, '#f4f4f4'); P.rect(x, 41, 7, 1, '#f4f4f4'); P.rect(x < 20 ? 1 : 96, 19, 1, 23, '#f4f4f4'); }
  P.ell(58, 24, 2, 2, '#ffffff'); P.px(58, 24, '#1a1c2c'); P.outline(); P.toTexture(scene, 'bp_lapangan_top_hd');
  P = hdPainter(92, 44); P.shadow(3, 40, 14, 3, 0.3); P.shadow(78, 40, 13, 3, 0.3); for (const x of [2, 77]) { P.rect(x, 12, 12, 30, '#f4e4c1'); P.rect(x + 9, 12, 3, 30, '#d9c49a'); P.rect(x, 36, 12, 6, '#8a8f99'); P.rect(x - 1, 9, 14, 3, '#ef7d57'); P.ell(x + 6, 7, 2, 2, '#ffcd75'); } for (let x = 8; x < 84; x++) { const y = 12 - Math.round(Math.sin((x - 8) / 76 * 3.14) * 9); P.rect(x, y, 1, 13, '#7a4fd0'); P.rect(x, y, 1, 1, '#73eff7'); P.rect(x, y + 12, 1, 1, '#5d3fa6'); } bpTulis(P, 'SUKAJUJUR', 46, 7, '#ffffff'); P.outline(); P.toTexture(scene, 'bp_gapura_top_hd');
}

// ---------- LATAR ADEGAN DEKAT (320x180, lantai/tanah mulai y=150 untuk telapak kaki) ----------
function bpLantai(P, y0, a, b, maks = 180) { let y = y0, i = 0; for (const h of [5, 7, 9, 12, 15, 18, 21, 24, 27]) { for (let yy = y; yy < Math.min(maks, y + h); yy++) { const t = 12 + (yy - y0) * 0.42; for (let x = 0; x < 320; x++) { const k = Math.floor((x - 160) / t); P.px(x, yy, yy === y ? hdDark(b, 0.12) : (k + i) & 1 ? a : b); } } y += h; i++; } P.rect(0, y0, 320, 1, hdDark(b, 0.4)); }
function bpDinding(P, atas, bawah, yb, yl) { P.rect(0, 0, 320, yb, atas); P.noise(0, 0, 320, yb, atas, hdDark(atas, 0.04), 0.06, 3); P.rect(0, yb, 320, yl - yb, bawah); P.rect(0, yb, 320, 2, hdLite(bawah, 0.35)); P.rect(0, yb + 2, 320, 1, hdDark(bawah, 0.3)); P.rect(0, yl - 5, 320, 5, hdDark(bawah, 0.35)); P.rect(0, 0, 320, 3, hdDark(atas, 0.18)); }
function bpJendela(P, x, y, w, h) { P.rect(x - 3, y - 3, w + 6, h + 6, '#8b5a2b'); P.rect(x - 3, y - 3, w + 6, 1, '#c08a50'); for (let j = 0; j < h; j++) P.rect(x, y + j, w, 1, hdMix('#8fdcf0', '#e0f8fc', j / h)); P.ell(x + w * 0.3, y + h * 0.3, 7, 3, '#ffffff'); for (let i = 0; i < w; i += 8) P.ell(Math.min(x + w - 6, x + i + 5), y + h - 6, 5, 6, i % 16 ? '#4cb06a' : '#38985a'); P.rect(x, y + h - 3, w, 3, '#2f8a55'); P.rect(x + Math.floor(w / 2) - 1, y, 3, h, '#8b5a2b'); P.rect(x, y + Math.floor(h / 2) - 1, w, 2, '#8b5a2b'); P.line(x + 4, y + 12, x + 12, y + 4, '#ffffff', 2); P.rect(x - 5, y + h + 3, w + 10, 3, '#c08a50'); }
function bpJam(P, x, y) { P.ell(x, y, 11, 11, '#5d3fa6'); P.ell(x, y, 9, 9, '#ffffff'); for (let k = 0; k < 12; k++) P.px(x + Math.cos(k / 12 * 6.283) * 8, y + Math.sin(k / 12 * 6.283) * 8, '#4a5266'); P.line(x, y, x, y - 6, '#1a1c2c', 2); P.line(x, y, x + 4, y + 1, '#1a1c2c', 2); P.px(x, y, '#e43b44'); }
const BP_LATAR = {
  kelas: (P, papan = 0) => {
    bpDinding(P, '#f4ead0', '#8cc4b4', 98, 128); bpLantai(P, 128, '#d9cdb8', '#c9bba4'); bpJendela(P, 14, 34, 52, 46);
    bpKayu(P, 90, 22, 148, 70, '#a0703c', 3); P.rect(94, 26, 140, 61, '#2f6b55'); P.noise(94, 26, 140, 61, '#2f6b55', '#3a7a62', 0.08, 8); P.rect(94, 26, 140, 2, '#245242');
    if (papan) { bpTulis(P, '1. 2X + 5 = 15', 146, 51, '#dff0e6'); bpTulis(P, '2. X = ?', 131, 61, '#dff0e6'); }                       // soal & judul hanya di Bab 4
    if (papan > 1) { bpTulis(P, 'ULANGAN DADAKAN', 164, 37, '#ffffff', 1); P.rect(118, 44, 92, 1, '#c8e0d4'); }
    bpTulis(P, 'JANGAN DIPIKIRIN', 164, 75, '#ffcd75'); P.rect(100, 88, 128, 3, '#c08a50'); P.rect(180, 86, 7, 2, '#ffffff'); P.rect(192, 86, 5, 2, '#ff9ab0');
    bpJam(P, 279, 24); P.rect(252, 44, 54, 44, '#c08a50'); P.rect(254, 46, 50, 40, '#fff6dc'); bpTulis(P, 'JUJUR', 279, 50, '#b13e53', 2); bpTulis(P, 'ITU', 279, 65, '#29366f'); bpTulis(P, 'HEBAT', 279, 74, '#29366f');
  },
  kelas_soal: P => BP_LATAR.kelas(P, 1),
  kelas_ulangan: P => BP_LATAR.kelas(P, 2),
  warung: P => {
    P.rect(0, 0, 320, 132, '#c9a46a'); for (let x = 0; x < 320; x += 16) bpKayu(P, x, 0, 16, 132, x % 32 ? '#a8783e' : '#b08046', x + 1);
    P.rect(26, 38, 268, 94, '#6a4424'); P.noise(26, 38, 268, 94, '#6a4424', '#5d3a1a', 0.15, 2);                                                                                // dalam warung
    for (const y of [66, 92]) bpKayu(P, 30, y, 260, 4, '#c08a50', y); const r = mapRand(4), wr = ['#e43b44', '#ffcd75', '#41a6f6', '#5ccf7a', '#ff77a8', '#ef7d57', '#f4f4f4', '#7a4fd0'];
    for (const y of [66, 92]) for (let x = 34; x < 282;) { const w = 7 + Math.floor(r() * 6), h = 10 + Math.floor(r() * 9), c = wr[Math.floor(r() * 8)], t = Math.floor(r() * 3); if (t === 0) { P.rect(x + 2, y - h - 3, w - 4, 3, hdDark(c, 0.3)); P.rect(x, y - h, w, h, '#dff4fa'); P.rect(x + 1, y - h + 4, w - 2, h - 5, c); } else { P.rect(x, y - h, w, h, c); P.rect(x, y - h, 1, h, hdLite(c, 0.4)); P.rect(x + w - 1, y - h, 1, h, hdDark(c, 0.3)); P.rect(x + 2, y - h + 3, w - 4, 3, '#ffffff'); } x += w + 2; }
    for (let i = 0; i < 9; i++) { const x = 34 + i * 7 + (i > 3 ? 184 : 0), n = 3 + i % 3; P.rect(x + 2, 38, 1, n * 9, '#ffffff'); for (let k = 0; k < n; k++) { P.rect(x, 41 + k * 9, 6, 7, wr[(i * 2 + k % 2) % 8]); P.rect(x + 1, 43 + k * 9, 4, 1, '#ffffff'); } }   // renceng sachet
    P.rect(20, 34, 6, 98, '#74481f'); P.rect(294, 34, 6, 98, '#74481f'); P.rect(20, 34, 1, 98, '#a0703c'); P.rect(294, 34, 1, 98, '#a0703c');
    P.rect(60, 25, 200, 19, '#fff6dc'); P.rect(60, 25, 200, 2, '#ef7d57'); P.rect(60, 42, 200, 2, '#ef7d57'); bpTulis(P, 'WARUNG BU WATI', 160, 30, '#b13e53', 2);
    for (let x = 4; x < 316; x++) { const s = Math.floor((x - 4) / 13) % 2; for (let y = 0; y < 20 + Math.round(Math.sin(((x - 4) % 13) / 13 * 3.14) * 4); y++) P.px(x, y, s ? (y > 17 ? '#c8553a' : '#ef7d57') : (y > 17 ? '#d9dde6' : '#fff6ea')); }
    bpLantai(P, 132, '#b8a890', '#a8987e');
  },
  balai: P => {
    bpDinding(P, '#e8f0f4', '#7fa8d0', 96, 128); bpLantai(P, 128, '#e4dccb', '#cfc4ae'); bpJendela(P, 12, 50, 44, 38); bpJendela(P, 264, 50, 44, 38);
    P.rect(56, 10, 208, 26, '#7a4fd0'); P.rect(56, 10, 208, 2, '#73eff7'); P.rect(56, 34, 208, 2, '#73eff7'); bpTulis(P, 'RAPAT WARGA RT 07', 160, 14, '#ffffff', 2, '#2b1d48'); bpTulis(P, 'SEBENTAR SAJA KOK', 160, 27, '#ffcd75');
    P.rect(96, 44, 128, 50, '#8a94a4'); P.rect(98, 46, 124, 46, '#ffffff'); P.rect(98, 46, 124, 1, '#dfe6f0'); bpTulis(P, 'AGENDA', 160, 50, '#b13e53'); ['1. IURAN', '2. RONDA', '3. LAIN-LAIN', '4. LAIN-LAIN LAGI'].forEach((t, i) => bpTulis(P, t, 104 + bpLebar(t) / 2, 59 + i * 8, '#29366f'));
    P.rect(120, 93, 80, 2, '#8a94a4'); bpJam(P, 34, 26); bpJam(P, 286, 26);
  },
  gang: P => {
    for (let y = 0; y < 90; y++) P.rect(0, y, 320, 1, hdMix('#6cc8e8', '#d8f4f8', y / 90)); [[70, 20, 16, 5], [84, 16, 10, 6], [230, 28, 18, 5], [218, 24, 9, 5]].forEach(([x, y, a, b]) => P.ell(x, y, a, b, '#ffffff'));
    for (const [x, w, c] of [[92, 60, '#c8553a'], [160, 70, '#b13e53']]) { for (let y = 0; y < 26; y++) for (let i = -y * 1.4; i < w + y * 0.2; i++) P.px(x + i, 40 + y, y % 4 === 3 ? hdDark(c, 0.25) : (Math.round(i) + y) % 7 ? c : hdDark(c, 0.12)); P.rect(x - 14, 66, w + 6, 20, '#e8dcc0'); hdWindow(P, x + 12, 70, 14, 12, { curtain: '#ffcd75' }); }
    P.rect(60, 86, 200, 46, '#d8c49a'); P.rect(70, 82, 180, 50, '#f4e4c1'); P.noise(70, 82, 180, 50, '#f4e4c1', '#e4d2a8', 0.12, 9); P.rect(70, 80, 180, 4, '#8a8f99'); bpTulis(P, 'KAMPUNG', 142, 90, '#ef7d57', 2); bpTulis(P, 'SUKAJUJUR', 142, 104, '#7a4fd0', 2);
    const rumah = (x0, dir, c, at) => { for (let y = 30; y < 132; y++) P.rect(dir > 0 ? 0 : x0, y, dir > 0 ? x0 : 320 - x0, 1, c); P.noise(dir > 0 ? 0 : x0, 30, dir > 0 ? x0 : 320 - x0, 102, c, hdDark(c, 0.07), 0.1, x0); for (let y = 0; y < 30; y++) { const e = Math.round(y * 0.5); P.rect(dir > 0 ? 0 : x0 - e, y, dir > 0 ? x0 + e : 320 - x0 + e, 1, y % 5 === 4 ? hdDark(at, 0.3) : at); if (y % 5 < 4) for (let x = (Math.floor(y / 5) % 2) * 4; x < 90; x += 8) { const X = dir > 0 ? x : x0 - e + x; if (dir < 0 ? X < 320 : X < x0 + e) P.px(X, y, hdDark(at, 0.25)); } } P.rect(dir > 0 ? 0 : x0, 30, dir > 0 ? x0 : 320 - x0, 3, hdDark(c, 0.35)); P.rect(dir > 0 ? 0 : x0, 122, dir > 0 ? x0 : 320 - x0, 10, '#8a8f99'); };
    rumah(66, 1, '#8cc4d8', '#c8553a'); rumah(254, -1, '#f0b8a0', '#5d6a9a'); hdWindow(P, 10, 56, 26, 28, { curtain: '#ff77a8' }); hdDoor(P, 278, 58, 28, 72, '#7a4fd0');
    for (const [x, c] of [[12, '#5ccf7a'], [32, '#ff77a8'], [264, '#5ccf7a']]) { P.rect(x - 5, 124, 11, 9, '#c8553a'); P.rect(x - 6, 122, 13, 3, '#ef7d57'); for (let k = -2; k < 3; k++) P.line(x, 121, x + k * 4, 111 - (k ? 0 : 5), '#2f8a55', 2); P.ell(x, 108, 3, 2, c); }
    P.line(66, 44, 160, 53, '#4a5266'); P.line(160, 53, 254, 44, '#4a5266'); [[92, 48, '#e43b44'], [112, 50, '#ffffff'], [136, 52, '#ffcd75'], [180, 52, '#41a6f6'], [204, 50, '#7a4fd0'], [226, 48, '#ffffff']].forEach(([x, y, c], i) => { if (i % 2) { P.rect(x, y, 13, 17, c); P.rect(x + 6, y + 6, 1, 11, hdDark(c, 0.35)); } else { P.rect(x + 3, y, 10, 17, c); P.rect(x, y + 1, 16, 5, c); P.rect(x + 11, y + 6, 2, 11, hdDark(c, 0.2)); } P.rect(x + 3, y - 2, 1, 3, '#c08a50'); P.rect(x + 11, y - 2, 1, 3, '#c08a50'); });   // jemuran
    P.rect(0, 132, 320, 48, '#a8a49c'); for (let y = 132, i = 0; y < 180; y += 6, i++) { P.rect(0, y, 320, 1, '#8a867e'); for (let x = (i % 2) * 8; x < 320; x += 16) P.rect(x, y, 1, 6, '#8a867e'); } P.noise(0, 132, 320, 48, '#a8a49c', '#b8b4aa', 0.1, 4); P.rect(0, 132, 320, 3, '#5d606b');
  },
};
function bpLatarRumah(scene) {                               // ruang makan rumah Dimas: pakai ulang benda HD "dekat" yang sudah ada
  const P = hdPainter(320, 180); bpDinding(P, '#f0d8b0', '#a87a50', 100, 128); for (let y = 8; y < 98; y += 14) for (let x = (y % 28 ? 7 : 0) + 6; x < 320; x += 14) { P.px(x, y, '#dfbe8c'); P.px(x - 1, y + 1, '#dfbe8c'); P.px(x + 1, y + 1, '#dfbe8c'); P.px(x, y + 2, '#dfbe8c'); }
  bpLantai(P, 128, '#c89a78', '#b88866');
  P.rect(262, 44, 46, 92, '#5fb8c8'); P.rect(262, 44, 46, 2, '#b0ecf4'); P.rect(304, 44, 4, 92, '#3f8a9a'); P.rect(262, 74, 46, 2, '#2f6a78'); P.rect(266, 56, 2, 12, '#f4f4f4'); P.rect(266, 82, 2, 22, '#f4f4f4'); P.rect(278, 52, 10, 9, '#ffcd75'); P.rect(291, 56, 9, 11, '#ffffff'); P.rect(293, 59, 5, 1, '#e43b44'); P.rect(293, 62, 5, 1, '#94a0b4'); P.ell(284, 88, 3, 3, '#ff77a8'); P.rect(261, 136, 48, 2, '#1a1c2c'); P.rect(261, 44, 1, 92, '#1a1c2c'); P.rect(308, 44, 1, 92, '#1a1c2c'); P.rect(262, 43, 46, 1, '#1a1c2c');
  P.toTexture(scene, 'bp_latar_rumah'); const tx = scene.textures.get('bp_latar_rumah'), cv = tx.getSourceImage(), c = cv.getContext('2d');
  [['jendela_malam_hd', 18, 16], ['foto_keluarga_hd', 124, 22], ['kalender_hd', 214, 18], ['jam_dinding_hd', 182, 24]].forEach(([k, x, y]) => { if (scene.textures.exists(k)) c.drawImage(scene.textures.get(k).getSourceImage(), x, y); }); if (tx.refresh) tx.refresh();
}

// ---------- daftar tekstur ----------
function buildPikiranTextures(scene) {
  if (typeof makeTokohHD !== 'function' || scene.textures.exists('bp_balon_teks_m')) return;
  bpDaftar();
  const ada = k => scene.textures.exists(k);
  const kanvas = g => { const c = document.createElement('canvas'); c.width = g[0].length; c.height = g.length; const x = c.getContext('2d'); g.forEach((r, yy) => r.forEach((v, xx) => { if (v) { x.fillStyle = v; x.fillRect(xx, yy, 1, 1); } })); return c; };
  const add = (k, cv, w = cv.width, h = cv.height) => { if (ada(k)) return; const t = scene.textures.createCanvas(k, w, h), c = t.getContext(); c.imageSmoothingEnabled = false; c.drawImage(cv, 0, 0, w, h); t.refresh(); };
  const kecil = (k, cv) => add(k, cv, Math.max(1, Math.round(cv.width * HD_SCALE)), Math.max(1, Math.round(cv.height * HD_SCALE)));   // versi non-HD; mesin menukarnya dengan `${k}_hd`
  const pasang = (k, g) => { const cv = Array.isArray(g) ? kanvas(g) : g; add(`${k}_hd`, cv); kecil(k, cv); };
  const jalan = (n, frames) => {                              // sprite 3 frame + animasi jalan, terdaftar sebagai tokoh supaya bisa dipakai actor
    if (!CHARACTERS[n]) CHARACTERS[n] = { body: CAT_BODY, legs: CAT_LEGS, colors: {} };
    frames.forEach((g, i) => { const cv = kanvas(g); add(`${n}_hd_${i}`, cv); kecil(`${n}_${i}`, cv); });
    if (!scene.anims.exists(`${n}_walk`)) scene.anims.create({ key: `${n}_walk`, frames: [1, 0, 2, 0].map(i => ({ key: `${n}_${i}` })), frameRate: 8, repeat: -1 });
  };
  const F = [0, 1, 2];
  Object.entries(BP_CAST).forEach(([k, c]) => {
    const n = `bp_${k}`; if (k !== 'andi') jalan(n, F.map(f => bpBadan(c.key, f)));
    pasang(`${n}_duduk`, bpDuduk(c.key)); BP_EKSPRESI.forEach(ex => { pasang(`${n}_${ex}`, bpTokoh(c.key, ex)); pasang(`${n}_duduk_${ex}`, bpDuduk(c.key, ex)); });
    if (k === 'ibu' || k === 'dimas') { pasang(`${n}_haru`, bpTokoh(c.key, 'haru')); pasang(`${n}_duduk_haru`, bpDuduk(c.key, 'haru')); add(`${n}_face_haru`, kanvas(bpWajah(k, 'haru'))); }
    if (!c.extra) { jalan(`${n}_lari`, F.map(f => bpLari(c.key, f))); pasang(`${n}_foil`, bpFoil(c.key)); pasang(`${n}_foil_panik`, bpFoil(c.key, 'panik')); pasang(`${n}_foil_tegang`, bpFoil(c.key, 'tenang')); }
    if (k === 'andi' || BP_WAJAH[k]) BP_EKSPRESI.forEach(ex => add(`${n}_face_${ex}`, kanvas(bpWajah(k, ex))));
  });
  jalan('bp_oyen', F.map(f => bpOyen('jalan', f))); jalan('bp_oyen_lari', F.map(f => bpOyen('lari', f)));
  pasang('bp_oyen_duduk', bpOyen('duduk')); pasang('bp_oyen_lapar', bpOyen('duduk', 0, 'lapar')); pasang('bp_oyen_tidur', bpOyen('tidur'));
  ['datar', 'lapar'].forEach(e => add(`bp_oyen_face_${e}`, kanvas(bpOyenWajah(e))));
  const dariP = (k, P) => { P.toTexture(scene, `${k}_hd`); kecil(k, scene.textures.get(`${k}_hd`).getSourceImage()); };
  Object.entries({ s: [32, 8], m: [72, 8], l: [128, 8], xl: [152, 19] }).forEach(([k, [w, h]]) => dariP(`bp_balon_teks_${k}`, bpBalon(w, h)));
  Object.entries(BP_IKON).forEach(([k, isi]) => dariP(`bp_balon_${k}`, bpBalon(30, 24, { isi })));
  F.slice(0, 2).forEach(f => { dariP(`bp_balon_getar_${f}`, bpBalon(72, 12, { gaya: 'getar', f })); dariP(`bp_balon_bocor_${f}`, bpBalon(72, 12, { gaya: 'bocor', f })); });
  dariP('bp_balon_kosong', bpBalon(48, 22, { gaya: 'kosong' })); dariP('bp_balon_kresek', bpBalon(48, 24, { gaya: 'kresek' }));
  Object.entries(BP_PROP).forEach(([k, [w, h, d]]) => { const P = hdPainter(w + 2, h + 2), Q = hdPainter(w, h); d(Q); Q.g.forEach((r, y) => r.forEach((v, x) => { if (v) P.g[y + 1][x + 1] = v; })); P.outline(); dariP(`bp_${k}`, P); });
  BP_STIKER_NAMA.forEach(k => dariP(`bp_stiker_${k}`, bpStiker(k)));
  if (typeof buildPetaHDTextures === 'function') buildPetaHDTextures(scene);
  if (typeof buildDekatHDTextures === 'function') buildDekatHDTextures(scene);
  bpPetaTekstur(scene); ['bp_rumah_dimas_top', 'bp_lapangan_top', 'bp_gapura_top'].forEach(k => kecil(k, scene.textures.get(`${k}_hd`).getSourceImage()));
  Object.entries(BP_LATAR).forEach(([k, d]) => { if (ada(`bp_latar_${k}`)) return; const P = hdPainter(320, 180); d(P); P.toTexture(scene, `bp_latar_${k}`); });
  if (!ada('bp_latar_rumah')) bpLatarRumah(scene);
  // sambungan lantai/tanah di bawah latar untuk 9:16 (40 satuan dunia = 67 sel), petak ubin meneruskan perspektif yang sama
  const EXT = 67, geser = P => ({ ...P, px: (x, y, c) => P.px(x, y - 180, c), rect: (x, y, w, h, c) => { if (y >= 180) P.rect(x, y - 180, w, h, c); } });
  Object.entries({ ...Object.fromEntries(['kelas', 'kelas_soal', 'kelas_ulangan'].map(k => [k, [128, '#d9cdb8', '#c9bba4']])), warung: [132, '#b8a890', '#a8987e'], balai: [128, '#e4dccb', '#cfc4ae'], rumah: [128, '#c89a78', '#b88866'] }).forEach(([k, [y0, a, b]]) => { if (ada(`bp_latar_${k}_ext`)) return; const P = hdPainter(320, EXT); bpLantai(geser(P), y0, a, b, 180 + EXT); P.toTexture(scene, `bp_latar_${k}_ext`); });
  if (!ada('bp_latar_gang_ext')) { const P = hdPainter(320, EXT); P.rect(0, 0, 320, EXT, '#a8a49c'); for (let y = 0, i = 8; y < EXT; y += 6, i++) { P.rect(0, y, 320, 1, '#8a867e'); for (let x = (i % 2) * 8; x < 320; x += 16) P.rect(x, y, 1, 6, '#8a867e'); } P.noise(0, 0, 320, EXT, '#a8a49c', '#b8b4aa', 0.1, 4); P.toTexture(scene, 'bp_latar_gang_ext'); }
}
if (typeof module !== 'undefined') module.exports = { BP_CAST, BP_PAL, BP_PETA, buildPikiranTextures };
