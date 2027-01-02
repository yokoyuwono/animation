// ============================================================
//  BALIK LAYAR JUDI ONLINE, BAB 4: MESIN HAMPIR MENANG
//  Dimuat sesudah sprites-judol.js & sprites-judol-hp.js; menambah isi JD_PROP, JD_LATAR, JD_ADEGAN, JD_ANDI.
//  Mesin memakai bahasa gambar yang sama dengan layar HP: deretan 7 7 7 7, kotak terakhir berbingkai merah, papan HAMPIR MENANG!
//  jd_mesin_mati · jd_mesin_0..4 (lampu berjalan) · jd_mesin_stop (berhenti satu kotak sebelum bintang) · _stop_b (bingkai merah padam) · jd_mesin_hampir (+ papan pesan)
// ============================================================
const jdMesin = (P, m) => {
  const n = typeof m === 'number' ? m : -1, stop = /^stop|^hampir/.test(m), merah = m === 'stop' || m === 'hampir';
  // badan
  P.rect(0, 2, 208, 98, '#4a2496'); P.rect(2, 0, 204, 2, '#a878f0'); P.rect(0, 2, 208, 2, '#8a5cf0'); P.rect(0, 4, 2, 94, '#7a4ad0'); P.rect(204, 4, 4, 96, '#33186c'); P.rect(0, 74, 208, 2, '#33186c'); P.rect(0, 76, 208, 2, '#6a35c8');
  // papan pesan (sama dengan pesan di layar HP)
  P.rect(8, 5, 192, 20, '#120828'); if (m === 'hampir') { P.rect(9, 6, 190, 18, '#1a0e38'); P.rect(9, 6, 190, 1, '#ff4fa0'); P.rect(9, 23, 190, 1, '#ff4fa0'); jdTeks(P, 'HAMPIR', 60, 10, JD_U.kuning, 2); jdTeks(P, 'MENANG!', 143, 11, '#e83f90', 2); jdTeks(P, 'MENANG!', 142, 10, '#ffffff', 2); } else for (let x = 14; x < 196; x += 6) P.rect(x, 14, 2, 2, '#2e1a5c');
  // lampu bulat di atas tiap kotak + deretan simbol
  P.rect(5, 27, 198, 47, m === 'mati' ? '#8a6a3a' : '#d8a030'); P.rect(5, 27, 198, 1, '#f4d088'); P.rect(8, 30, 192, 41, JDS_K);
  for (let i = 0; i < 5; i++) {
    const x = 9 + i * 38 + (i ? i * 0.25 | 0 : 0), akhir = i === 4, on = i === n || (stop && !akhir), lewat = n > i, latar = on ? (i % 2 ? '#e2d4f8' : '#f4ecff') : lewat ? '#7a5aa8' : '#33254f';
    P.rect(x, 31, 37, 39, latar); if (on) { P.rect(x, 31, 37, 2, '#ffffff'); P.rect(x, 68, 37, 2, '#ffd86b'); }
    jdsIkon(akhir ? 'bintang' : 'tujuh').forEach((b, y) => b.forEach((v, q) => { if (v) P.px(x + 5 + q, 37 + y, on ? v : hdMix(v, latar, lewat ? 0.45 : akhir ? 0.42 : 0.66)); }));
    if (akhir && merah) for (const [a, b, w, h] of [[0, 0, 37, 3], [0, 36, 37, 3], [0, 0, 3, 39], [34, 0, 3, 39]]) P.rect(x + a, 31 + b, w, h, '#e8344e');
    P.ell(x + 18, 28, 5, 4, '#120828'); P.ell(x + 18, 28, 4, 3, on ? '#ffe14a' : '#5a3c78'); if (on) P.rect(x + 16, 26, 3, 1, '#ffffff');
  }
  // panel bawah: kisi, tuas ukur, baut
  for (let x = 14; x < 60; x += 6) P.rect(x, 82, 3, 12, '#2a1458'); for (let x = 150; x < 196; x += 6) P.rect(x, 82, 3, 12, '#2a1458');
  P.rect(72, 81, 64, 14, '#2a1458'); P.rect(72, 81, 64, 1, '#8a5cf0'); for (let i = 0; i < 5; i++) P.ell(80 + i * 12, 88, 3, 3, (n >= i || (stop && i < 4)) ? '#7af0b0' : '#54348c'); for (const x of [4, 201]) for (const y of [80, 94]) P.px(x, y, '#c4a8ff');
};
// jalur lampu di latar pabrik (252x40), seragam dengan mesin: 7 7 7 7 menyala, bintang tidak
function jdJalurMesin(P) {
  P.rect(0, 0, 252, 40, '#d8a030'); P.rect(0, 0, 252, 1, '#f4d088'); P.rect(3, 3, 246, 34, JDS_K);
  for (let i = 0; i < 5; i++) { const x = 4 + i * 49, akhir = i === 4, latar = akhir ? '#33254f' : i % 2 ? '#e2d4f8' : '#f4ecff'; P.rect(x, 4, 48, 32, latar); jdsIkon(akhir ? 'bintang' : 'tujuh').forEach((b, y) => b.forEach((v, q) => { if (v) P.px(x + 10 + q, 6 + y, akhir ? hdMix(v, latar, 0.42) : v); })); if (akhir) for (const [a, b, w, h] of [[0, 0, 48, 3], [0, 29, 48, 3], [0, 0, 3, 32], [45, 0, 3, 32]]) P.rect(x + a, 4 + b, w, h, '#e8344e'); }
}
// bingkai HP sepenuh layar (tengah kosong): ruangan pabrik ternyata ada di dalam HP. v 180x320, h 320x180
const jdBingkaiHP = (P, W, H, tengah) => { const t = 6, B = '#23273f'; P.rect(0, 0, W, 5, B); P.rect(0, H - 14, W, 14, B); P.rect(0, 0, t, H, B); P.rect(W - t, 0, t, H, B); P.rect(1, 1, W - 2, 1, '#6a7298'); P.rect(1, 1, 1, H - 2, '#6a7298'); P.rect(t, 5, W - t * 2, 20, '#1c1240'); P.rect(t, 25, W - t * 2, 2, '#5a4a90'); jdTeks(P, 'JUDI ONLEN', W < H && !tengah ? 116 : W / 2, 10, '#d8ccf4', 2); P.rect(W / 2 - 16, H - 9, 32, 3, '#5a6288'); P.rect(t - 1, 27, 1, H - 41, '#5a4a90'); P.rect(W - t, 27, 1, H - 41, '#5a4a90'); P.rect(t, H - 15, W - t * 2, 1, '#5a4a90'); };
// pencetak hasil: kertas keluar dari celah atas
const jdPencetak = (P, nyala) => { P.rect(0, 8, 56, 42, '#5a35b0'); P.rect(0, 8, 56, 2, '#a878f0'); P.rect(52, 10, 4, 40, '#3a1c7c'); P.rect(3, 3, 50, 7, '#23273f'); P.rect(3, 3, 50, 1, '#6a7298'); P.rect(6, 6, 44, 3, '#0c0e1c'); P.rect(6, 16, 40, 15, '#120828'); jdTeks(P, 'HASIL', 26, 21, nyala ? '#7af0b0' : '#4a3a78', 1); P.ell(12, 40, 4, 4, '#120828'); P.ell(12, 40, 3, 3, nyala ? '#e8344e' : '#5a2a48'); for (let x = 22; x < 46; x += 5) P.rect(x, 36, 3, 9, '#33186c'); P.rect(2, 50, 8, 3, '#120828'); P.rect(44, 50, 8, 3, '#120828'); };
const jdOrang = (P, x, y, tidur) => { P.ell(x, y, 11, 11, '#c98f62'); for (let j = -11; j < -2; j++) { const w = Math.round(Math.sqrt(121 - j * j)); P.rect(x - w, y + j, w * 2 + 1, 1, '#2a2228'); } if (tidur) { P.rect(x - 7, y + 2, 5, 1, PL_K); P.rect(x + 2, y + 2, 5, 1, PL_K); P.rect(x - 2, y + 7, 4, 1, PL_K); } else { for (const s of [-7, 2]) { P.rect(x + s, y - 1, 6, 6, '#ffffff'); P.rect(x + s + 2, y + 1, 2, 4, PL_K); P.rect(x + s, y + 6, 6, 1, '#8a6a9a'); } P.rect(x - 2, y + 9, 4, 1, PL_K); } };
// dua layar kecil: kalah telak -> tidur, hampir menang -> begadang
const jdKartuMalam = (P, jaga) => {
  P.rect(0, 0, 112, 84, '#23273f'); P.rect(1, 1, 110, 1, '#6a7298'); const a = jaga ? '#54389c' : '#1c2444', b = jaga ? '#7a4ab8' : '#141a34'; for (let y = 20; y < 81; y++) P.rect(3, y, 106, 1, hdMix(a, b, (y - 20) / 60));
  if (jaga) { P.rect(3, 3, 106, 17, '#1a0e38'); P.rect(3, 19, 106, 1, '#ff4fa0'); jdTeks(P, 'HAMPIR MENANG!', 56, 9, JD_U.kuning, 1); } else { P.rect(3, 3, 106, 17, '#ffffff'); P.rect(3, 19, 106, 1, '#e43b44'); jdTeks(P, 'KALAH', 56, 6, '#d8283a', 2); }
  P.rect(8, 60, 96, 14, '#6a4a34'); P.rect(8, 60, 96, 1, '#9a7048'); P.rect(8, 40, 5, 38, '#6a4a34');
  if (jaga) { P.rect(30, 46, 26, 26, '#3f7fc0'); jdOrang(P, 43, 38, false); P.rect(56, 40, 12, 18, '#12142a'); P.rect(58, 42, 8, 14, '#ffd0ea'); P.rect(53, 52, 5, 5, '#c98f62'); P.rect(24, 62, 76, 12, '#8a5a9a'); P.rect(24, 62, 76, 2, '#b080c0'); for (const [x, y] of [[74, 34], [78, 44], [74, 54]]) P.rect(x, y, 6, 2, '#ffe98a'); }
  else { P.rect(14, 53, 30, 9, '#dfe6f0'); jdOrang(P, 29, 49, true); P.rect(40, 54, 62, 20, '#4a5a8a'); P.rect(40, 54, 62, 2, '#7a8aba'); P.rect(84, 48, 14, 6, '#12142a'); for (const [x, y, k] of [[50, 40, 1], [60, 32, 1], [72, 24, 2]]) jdTeks(P, 'Z', x, y, '#dfe6f0', k); }
};
const jdPintuPabrik = (P, buka) => {   // 72x100: 0 tertutup, 1 celah, 2 terbuka
  P.rect(0, 0, 72, 100, '#a878f0'); P.rect(1, 1, 70, 1, '#dcc4ff'); P.rect(5, 6, 62, 94, '#120828'); const w = [62, 52, 14][buka];
  if (buka) for (let y = 6; y < 100; y++) { P.rect(5 + w, y, 62 - w, 1, hdMix('#fff3b0', '#ffb52e', (y - 6) / 94)); }
  P.rect(5, 6, w, 94, '#5a35b0'); P.rect(5, 6, w, 2, '#8a5cf0'); if (w > 20) { for (const y of [16, 58]) { P.rect(11, y, w - 12, 34, '#4a2a98'); P.rect(11, y, w - 12, 1, '#33186c'); P.rect(11, y + 33, w - 12, 1, '#8a5cf0'); } P.rect(w - 4, 50, 6, 10, '#ffe14a'); P.rect(w - 4, 50, 6, 1, '#fff6c0'); }
};
const jdJam = (P, jam, mnt) => { const c = 21; P.ell(c, c, 20, 20, '#a878f0'); P.ell(c, c, 17, 17, '#fff6ea'); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; P.rect(Math.round(c + Math.sin(a) * 14) - 1, Math.round(c - Math.cos(a) * 14) - 1, 2, 2, '#7a4ad0'); } const j = (jam + mnt / 60) * Math.PI / 6, m = mnt * Math.PI / 30; P.line(c, c, Math.round(c + Math.sin(m) * 12), Math.round(c - Math.cos(m) * 12), '#2b2f4a', 2); P.line(c, c, Math.round(c + Math.sin(j) * 8), Math.round(c - Math.cos(j) * 8), '#e8344e', 3); P.ell(c, c, 2, 2, '#2b2f4a'); };
const jdCatatan = P => {   // papan jepit: dua kolom wajah, judul & keterangan
  P.rect(0, 6, 176, 112, '#8b5a2b'); P.rect(0, 6, 176, 2, '#c08a50'); P.rect(6, 12, 164, 100, '#fffaf0'); P.rect(66, 0, 44, 12, '#8a94a8'); P.rect(66, 0, 44, 2, '#dfe6f0'); jdTeks(P, 'HASIL PENELITIAN', 88, 17, '#5a35b0', 1);
  for (const [x, t, c, bg] of [[13, 'KALAH BIASA', '#d8283a', '#f0d8d4'], [92, 'HAMPIR MENANG', '#8a2a78', '#e8d8f8']]) { P.rect(x, 26, 71, 66, bg); P.rect(x, 26, 71, 1, c); jdTeks(P, t, x + 35, 98, c, 1); }
};
// kartu penelitian satu temuan: HAMPIR MENANG di kiri, wajah di kanan
const jdCatatanSatu = P => {
  P.rect(0, 6, 176, 112, '#8b5a2b'); P.rect(0, 6, 176, 2, '#c08a50'); P.rect(6, 12, 164, 100, '#fffaf0'); P.rect(66, 0, 44, 12, '#8a94a8'); P.rect(66, 0, 44, 2, '#dfe6f0'); jdTeks(P, 'HASIL PENELITIAN', 88, 17, '#5a35b0', 1);
  P.rect(86, 27, 72, 78, '#e8d8f8'); P.rect(86, 27, 72, 1, '#8a2a78'); jdTeks(P, 'HAMPIR', 47, 46, '#8a2a78', 2); jdTeks(P, 'MENANG', 47, 60, '#8a2a78', 2); P.rect(36, 82, 18, 4, '#d8283a'); for (let i = 0; i < 8; i++) P.rect(54 + i, 76 + i, 1, 16 - i * 2, '#d8283a');
};
Object.assign(JD_PROP, {
  sorot_kolom: [75, 86, P => { for (const [x, y, w, h] of [[0, 0, 75, 3], [0, 83, 75, 3], [0, 0, 3, 86], [72, 0, 3, 86]]) P.rect(x, y, w, h, '#e8344e'); }], redup_kolom: [71, 84, P => P.rect(0, 0, 71, 84, 'rgba(255,250,240,0.62)')],
  ...Object.fromEntries([0, 1].map(f => [`tombol_lagi_${f}`, [44, 46, P => { const y = f ? 24 : 21; P.ell(22, 25, 20, 19, '#1c1240'); P.ell(22, y, 20, 19, f ? '#5a8a80' : '#7fb8a8'); P.ell(22, y, 17, 16, f ? '#33564f' : '#3f6b62'); for (let a = 50; a < 315; a += 3) { const q = a * Math.PI / 180; P.rect(21 + Math.cos(q) * 9, y - 1 + Math.sin(q) * 9, 3, 3, '#ffffff'); } for (let i = 0; i < 10; i++) P.rect(34 - i, y - 11 + i, i + 1, 1, '#ffffff'); }]])),
  bingkai_hp_vt: [180, 320, P => jdBingkaiHP(P, 180, 320, true)], bingkai_hp_v: [180, 320, P => jdBingkaiHP(P, 180, 320)], bingkai_hp_h: [320, 180, P => jdBingkaiHP(P, 320, 180)], ...Object.fromEntries([JD_U.pink, JD_U.cyan, JD_U.kuning, '#7af0b0', '#ffffff'].map((c, i) => [`butir_${i}`, [5, 3, P => P.rect(0, 0, 5, 3, c)]])),
  ...Object.fromEntries(['mati', 0, 1, 2, 3, 4, 'stop', 'stop_b', 'hampir'].map(m => [`mesin_${m}`, [208, 100, P => jdMesin(P, m)]])),
  pencetak_0: [56, 53, P => jdPencetak(P, false)], pencetak_1: [56, 53, P => jdPencetak(P, true)],
  kartu_tidur: [112, 84, P => jdKartuMalam(P, false)], kartu_begadang: [112, 84, P => jdKartuMalam(P, true)],
  pintu_pabrik: [72, 100, P => jdPintuPabrik(P, 0)], pintu_celah: [72, 100, P => jdPintuPabrik(P, 1)], pintu_terbuka: [72, 100, P => jdPintuPabrik(P, 2)],
  ...Object.fromEntries([[8, 0], [8, 20], [8, 40], [9, 0]].map(([j, m], i) => [`jam_pabrik_${i}`, [43, 43, P => jdJam(P, j, m)]])),
  ...Object.fromEntries([[11, 45], [12, 0], [12, 20], [12, 45]].map(([j, m], i) => [`jam_malam_${i}`, [43, 43, P => jdJam(P, j, m)]])),
  catatan_satu: [176, 118, jdCatatanSatu], catatan_teliti: [176, 118, jdCatatan],
  ...Object.fromEntries([1, 2].map(n => [`angka_${n}`, [24, 24, P => { P.ell(12, 12, 11, 11, '#ffe14a'); P.ell(12, 12, 9, 9, '#e8344e'); jdTeks(P, String(n), 12, 5, '#ffffff', 3); }]])),
  ...Object.fromEntries([1, 2].map(n => [`kalender_${n}`, [76, 80, P => { P.rect(0, 4, 76, 76, '#fffaf0'); P.rect(0, 4, 76, 22, '#e8593f'); P.rect(0, 4, 76, 2, '#ff9a80'); for (const x of [16, 56]) P.rect(x, 0, 4, 10, '#6a7298'); jdTeks(P, 'BULAN', 38, 11, '#ffffff', 2); jdTeks(P, String(n), 38, 33, '#2b2f4a', 8); P.rect(0, 78, 76, 2, '#d8ccb8'); }]])),
  gaji: [66, 52, P => { P.rect(0, 0, 66, 52, '#fffaf0'); P.rect(0, 50, 66, 2, '#d8ccb8'); P.rect(0, 0, 66, 14, '#2f9a5a'); jdTeks(P, 'GAJI', 33, 3, '#ffffff', 2); for (const y of [22, 30, 38]) P.rect(6, y, y === 38 ? 16 : 24, 2, '#a8a0b8'); jdsPoly(P, [[48, 18], [60, 31], [52, 31], [52, 45], [44, 45], [44, 31], [36, 31]], '#3fb068'); }],
  peluit: [44, 32, P => { P.ell(15, 18, 12, 12, '#ffb52e'); P.rect(15, 6, 26, 10, '#ffb52e'); P.rect(15, 6, 26, 2, '#fff0a8'); P.ell(15, 18, 5, 5, '#7a3a10'); P.rect(27, 6, 5, 6, '#7a3a10'); }],
  hp_meja: [30, 12, P => { P.rect(2, 4, 26, 6, '#2b2f4a'); P.rect(0, 9, 30, 2, '#12142a'); P.rect(5, 5, 20, 3, '#ff9ac8'); }],
});
Object.assign(JD_LATAR, {
  mesin: P => { jdPabrik(P); P.rect(122, 1, 88, 60, '#23273f'); P.rect(122, 1, 88, 1, '#5a6288'); },   // jendela kaca di atas mesin (wajah = jd_kaca_v_*), mesin = benda
  lorong: P => { jdPabrik(P); for (const x of [40, 280]) { P.rect(x - 1, 18, 2, 8, '#120828'); for (let j = 0; j < 8; j++) P.rect(x - 4 - j, 26 + j, 9 + j * 2, 1, j < 2 ? '#ffe98a' : '#ffb52e'); } },
});
// ---------- pose tambahan ----------
Object.assign(SL_PEGANG, { jd_arloji: { dpn: (G, a) => { const [x, y] = a.J([5, 5]).map(Math.round); slLapis(G, T => T.rect(x - 1, y - 2, x + 2, y + 1, '#ffd23f'), { tepi: PL_K }); G.px(x, y - 1, '#ffffff'); } } });
Object.assign(SL_POSE, {
  jd_jam: { L: [[-9, 5], [-7, 9]], R: [[9, 6], [3, 5]], benda: 'jd_arloji', atas: true, hy: 2 }, jd_uap: { L: [[-9, 5], [-7, 9]], R: [[11, 4], [8, -2]], atas: true, hy: -1 },
  jd_kucek: { L: [[-8, 5], [-3, 9]], R: [[10, 3], [6, -6]], atas: true, hy: 1 },
});
Object.assign(JD_EKS, { jd_uap: 'diam' });
const jdMimik4 = slMimik;
slMimik = function (G, cx, cy, L, ex, hd = 0) {
  if (!L.jd || ex !== 'jd_uap') return jdMimik4(G, cx, cy, L, ex, hd);
  const r = (a, b, c, d, v) => G.rect(cx + a + hd, cy + b, cx + c + hd, cy + d, v), A = hdDark(L.H, 0.2); for (const a of [-6, 2]) { r(a, 1, a + 4, 1, PL_K); r(a, 2, a, 2, PL_K); r(a + 4, 2, a + 4, 2, PL_K); r(a, -3, a + 4, -3, A); } r(-2, 4, 2, 8, PL_K); r(-1, 6, 1, 8, '#a0405a');   // menguap
};
JD_ADEGAN.push(['hampir', 'jam', 'jd_jam', 'jd_letih'], ['hampir', 'uap', 'jd_uap', 'jd_uap'], ['hampir', 'tas_letih', 'jd_ransel', 'jd_letih'], ['hendra', 'duduk_kucek', 'jd_kucek', 'jd_letih', 1]);
JD_ANDI.push(['garuk_0', 'garuk', 'jd_curiga', 0], ['garuk_1', 'garuk', 'jd_curiga', 1]);
