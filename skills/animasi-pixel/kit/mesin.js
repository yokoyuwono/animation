/* Mesin animasi pixel kecil, tanpa pustaka luar. Gambar pada detik t selalu sama (deterministik),
   jadi video bisa direkam bingkai demi bingkai tanpa macet. Dokumentasi: ../SKILL.md bagian 6. */
(() => {
  const S = 4, UKURAN = { h: [320, 180], v: [180, 320] };
  const CADANG = new Set(['t', 'at', 'dur', 'who', 'pose', 'face', 'flip', 'cam', 'text', 'warna', 'bubble', 'shake', 'sfx', 'vol', 'ty', 'diam']);
  const jepit = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
  const halus = p => p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;

  /* ---------- huruf pixel 5x7 ---------- */
  const F = {}; `A 01110 10001 10001 11111 10001 10001 10001|B 11110 10001 10001 11110 10001 10001 11110|C 01110 10001 10000 10000 10000 10001 01110|D 11110 10001 10001 10001 10001 10001 11110|E 11111 10000 10000 11110 10000 10000 11111|F 11111 10000 10000 11110 10000 10000 10000|G 01110 10001 10000 10111 10001 10001 01110|H 10001 10001 10001 11111 10001 10001 10001|I 01110 00100 00100 00100 00100 00100 01110|J 00111 00010 00010 00010 00010 10010 01100|K 10001 10010 10100 11000 10100 10010 10001|L 10000 10000 10000 10000 10000 10000 11111|M 10001 11011 10101 10101 10001 10001 10001|N 10001 11001 10101 10011 10001 10001 10001|O 01110 10001 10001 10001 10001 10001 01110|P 11110 10001 10001 11110 10000 10000 10000|Q 01110 10001 10001 10001 10101 10010 01101|R 11110 10001 10001 11110 10100 10010 10001|S 01111 10000 10000 01110 00001 00001 11110|T 11111 00100 00100 00100 00100 00100 00100|U 10001 10001 10001 10001 10001 10001 01110|V 10001 10001 10001 10001 10001 01010 00100|W 10001 10001 10001 10101 10101 11011 10001|X 10001 10001 01010 00100 01010 10001 10001|Y 10001 10001 01010 00100 00100 00100 00100|Z 11111 00001 00010 00100 01000 10000 11111|0 01110 10001 10011 10101 11001 10001 01110|1 00100 01100 00100 00100 00100 00100 01110|2 01110 10001 00001 00110 01000 10000 11111|3 11110 00001 00001 01110 00001 00001 11110|4 00010 00110 01010 10010 11111 00010 00010|5 11111 10000 11110 00001 00001 10001 01110|6 01110 10000 10000 11110 10001 10001 01110|7 11111 00001 00010 00100 01000 01000 01000|8 01110 10001 10001 01110 10001 10001 01110|9 01110 10001 10001 01111 00001 00001 01110|. 00000 00000 00000 00000 00000 01100 01100|, 00000 00000 00000 00000 01100 00100 01000|! 00100 00100 00100 00100 00100 00000 00100|? 01110 10001 00001 00110 00100 00000 00100|: 00000 01100 01100 00000 01100 01100 00000|- 00000 00000 00000 11111 00000 00000 00000|+ 00000 00100 00100 11111 00100 00100 00000|% 11001 11001 00010 00100 01000 10011 10011|/ 00001 00001 00010 00100 01000 10000 10000|= 00000 00000 11111 00000 11111 00000 00000|' 00100 00100 01000 00000 00000 00000 00000|" 01010 01010 00000 00000 00000 00000 00000|( 00010 00100 01000 01000 01000 00100 00010|) 01000 00100 00010 00010 00010 00100 01000|~ 00000 00000 01000 10101 00010 00000 00000`
    .split('|').forEach(s => { F[s[0]] = s.slice(2).split(' '); });
  const lebar = s => s.length * 6 - 1;
  function tulis(c, s, x, y, k, warna, tepi) {            // x,y = kiri atas; k = besar satu titik
    const jalan = (dx, dy) => [...String(s).toUpperCase()].forEach((ch, i) => (F[ch] || []).forEach((r, j) => {
      for (let q = 0; q < 5; q++) if (r[q] === '1') c.fillRect(x + (i * 6 + q + dx) * k, y + (j + dy) * k, k, k);
    }));
    if (tepi) { c.fillStyle = tepi; for (const d of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1], [0, 2]]) jalan(...d); }
    c.fillStyle = warna; jalan(0, 0);
  }

  /* ---------- tokoh dari parameter: satu rumus, banyak orang ---------- */
  function buatTokoh(o) {
    const w = Object.assign({ kulit: '#c98a5b', rambut: '#2b1d2e', baju: '#e9b949', celana: '#3a5a98', sepatu: '#f4f4f4', gaya: 'jabrik' }, o), simpan = {};
    function gambar(pose, face, langkah, kedip, napas) {
      const id = [pose, face, langkah, kedip, napas].join(); if (simpan[id]) return simpan[id];
      const L = 30, T = 38, g = Array.from({ length: T }, () => Array(L).fill(0));
      const k = (x, y, a, b, c) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) if (g[j] && i >= 0 && i < L) g[j][i] = c; };
      const n = napas ? 1 : 0, turun = pose === 'lemas' ? 2 : 0, gel = '#0003';
      // kaki
      const [a, b] = pose === 'jalan' ? (langkah ? [-2, 2] : [2, -2]) : [0, 0];
      k(10 + a, 28, 4, 6, w.celana); k(16 + b, 28, 4, 6, w.celana); k(9 + a, 34, 5, 2, w.sepatu); k(16 + b, 34, 5, 2, w.sepatu);
      // badan
      const by = 19 + n + turun; k(9, by, 12, 10 - n - turun + 1, w.baju); k(9, 27, 12, 2, w.celana);
      if (w.kerah) k(12, by, 6, 2, w.kerah);
      // tangan
      if (pose === 'sorak') { k(5, by - 9, 3, 10, w.baju); k(22, by - 9, 3, 10, w.baju); k(5, by - 12, 3, 3, w.kulit); k(22, by - 12, 3, 3, w.kulit); }
      else if (pose === 'panik') { k(5, by - 3, 4, 5, w.baju); k(21, by - 3, 4, 5, w.baju); k(5, by - 6, 3, 3, w.kulit); k(22, by - 6, 3, 3, w.kulit); }
      else { const s = pose === 'jalan' ? (langkah ? 1 : -1) : 0; k(6 - s, by + 1, 3, 6, w.baju); k(21 + s, by + 1, 3, 6, w.baju); k(6 - s, by + 7, 3, 2, w.kulit); k(21 + s, by + 7, 3, 2, w.kulit); }
      // kepala
      const y = 5 + n + turun; k(8, y, 14, 14, w.kulit); k(7, y + 6, 16, 4, w.kulit); k(8, y, 14, 4, w.rambut);
      if (w.gaya === 'jabrik') { k(9, y - 2, 3, 2, w.rambut); k(14, y - 3, 3, 3, w.rambut); k(19, y - 2, 3, 2, w.rambut); k(7, y + 1, 2, 5, w.rambut); }
      if (w.gaya === 'panjang') { k(7, y - 1, 2, 3, w.rambut); k(6, y + 1, 3, 15, w.rambut); k(21, y + 1, 3, 15, w.rambut); k(9, y - 1, 12, 2, w.rambut); }
      if (w.gaya === 'jilbab') { k(10, y - 2, 10, 2, w.rambut); k(8, y - 1, 14, 5, w.rambut); k(7, y + 1, 16, 3, w.rambut); k(6, y + 4, 4, 11, w.rambut); k(20, y + 4, 4, 11, w.rambut); k(10, y + 3, 2, 2, w.rambut); k(18, y + 3, 2, 2, w.rambut); k(8, y + 13, 14, 4, w.rambut); k(11, y + 17, 8, 2, w.rambut); }
      if (w.gaya === 'topi') { k(7, y - 2, 16, 5, w.topi || '#b13e53'); k(20, y + 2, 6, 2, w.topi || '#b13e53'); }
      // muka
      const H = '#1a1c2c', P = '#fff', m = y + 6;
      const mata = (x, besar) => { if (kedip && face !== 'kaget') return k(x, m + 1, 3, 1, H); if (besar) { k(x - 1, m - 1, 4, 4, P); k(x, m, 2, 2, H); } else { k(x, m, 2, 3, H); k(x, m, 1, 1, P); } };
      const besar = face === 'panik' || face === 'kaget'; mata(11, besar); mata(17, besar);
      if (face === 'senang') { k(12, y + 10, 6, 1, H); k(12, y + 11, 6, 1, '#fff'); k(13, y + 12, 4, 1, '#b13e53'); k(9, y + 9, 2, 1, '#e8846b'); k(19, y + 9, 2, 1, '#e8846b'); }
      else if (besar) { k(13, y + 10, 4, 3, H); k(14, y + 11, 2, 1, '#b13e53'); if (face === 'panik') { k(22, y + 2, 2, 3, '#73c2fb'); } }
      else if (face === 'sedih') { k(13, y + 10, 4, 1, H); k(12, y + 11, 1, 1, H); k(17, y + 11, 1, 1, H); k(10, m + 3, 1, 3, '#73c2fb'); k(19, m + 3, 1, 3, '#73c2fb'); k(10, m - 2, 3, 1, H); k(17, m - 2, 3, 1, H); }
      else if (face === 'kesal') { k(13, y + 11, 4, 1, H); k(10, m - 2, 2, 1, H); k(12, m - 1, 1, 1, H); k(18, m - 2, 2, 1, H); k(17, m - 1, 1, 1, H); }
      else k(13, y + 11, 4, 1, H);
      // bayangan sisi kanan + garis tepi otomatis
      const kv = document.createElement('canvas'); kv.width = L; kv.height = T; const c = kv.getContext('2d');
      for (let j = 0; j < T; j++) for (let i = 0; i < L; i++) {
        if (g[j][i]) { c.fillStyle = g[j][i]; c.fillRect(i, j, 1, 1); if (j > 18 && i > 18 && !g[j][i + 2]) { c.fillStyle = gel; c.fillRect(i, j, 1, 1); } }
        else if ([[0, 1], [0, -1], [1, 0], [-1, 0]].some(([p, q]) => (g[j + q] || [])[i + p])) { c.fillStyle = H; c.fillRect(i, j, 1, 1); }
      }
      return simpan[id] = kv;
    }
    const f = (c, s) => {
      const p = (s.t + s.fase) % 3.7, kv = gambar(s.jalan ? 'jalan' : s.pose || 'diam', s.face || 'datar', Math.floor(s.t * 7 + s.fase) % 2, p < .12, Math.floor((s.t + s.fase) * s.irama) % 2);
      c.fillStyle = '#0003'; c.fillRect(-9, -1, 18, 2); c.fillRect(-7, -2, 14, 4);   // bayangan kaki
      c.drawImage(kv, -15, -36);
    };
    f.muka = [-9, -34, 18, 17]; f.badan = [-10, -34, 20, 34]; return f;
  }

  /* ---------- naskah -> garis waktu ---------- */
  function susun(C, fmt, opsi = {}) {
    const M = window.DURASI || {}, galat = [], adegan = [], suara = []; let t = 0;
    const pilih = v => v && typeof v === 'object' && !Array.isArray(v) && ('h' in v || 'v' in v) ? v[fmt] : v;
    for (const a of C.adegan) {
      if (a.only && a.only !== (opsi.versi || 'long')) continue;
      const mulai = t, aksi = [], baris = [];
      const tambah = (x, w) => { const y = {}; for (const k in x) y[k] = pilih(x[k]); y.t = w; if (y.who && !a.isi[y.who]) galat.push(`${a.id}: "${y.who}" tidak ada di isi adegan`); aksi.push(y); if (y.sfx) suara.push({ file: `audio/efek/${y.sfx}.wav`, t: w, vol: y.vol ?? .5 }); };
      (a.awal || []).forEach(x => tambah(x, mulai + (x.at || 0)));
      for (const b of a.baris) {
        if (baris.concat(...adegan.map(x => x.baris)).some(x => x.id === b.id)) galat.push(`id baris "${b.id}" dipakai dua kali`);
        const ucap = b.speak || b.text, d = M[b.id], dur = d ? d.dur : Math.max(1.2, ucap.length * .06);
        if (d) suara.push({ file: `audio/${b.id}.mp3`, t, vol: 1, suara: true });
        baris.push({ id: b.id, t, dur, text: b.text });
        for (const x of b.aksi || []) {
          let w = 0;
          if (typeof x.at === 'number') w = x.at;
          else if (x.at) {
            const i = ucap.toLowerCase().indexOf(x.at.toLowerCase());
            if (i < 0) galat.push(`${b.id}: kata "${x.at}" tidak ada di ucapan`);
            w = d && d.kata && x.at in d.kata ? d.kata[x.at] : Math.max(0, i) / ucap.length * dur;
          }
          tambah(x, t + w);
        }
        t += dur + (b.jeda ?? .15);
      }
      t += a.jeda ?? .5; aksi.sort((x, y) => x.t - y.t);
      adegan.push({ a, mulai, akhir: t, aksi, baris, kam: pilih(a.cam) });
    }
    return { adegan, suara, galat, dur: t };
  }

  function buat(C, kanvas, fmt, opsi) {
    const [W, H] = UKURAN[fmt], T = susun(C, fmt, opsi), c = kanvas.getContext('2d'); kanvas.width = W * S; kanvas.height = H * S;
    const benih = s => [...s].reduce((n, h) => (n * 31 + h.charCodeAt(0)) % 997, 7);
    function keadaan(t) {
      const A = T.adegan.find(x => t < x.akhir) || T.adegan[T.adegan.length - 1], isi = {}, teks = [], balon = []; let kam = [...A.kam], goyang = 0, z = 0;
      for (const id in A.a.isi) {
        const o = A.a.isi[id], b = benih(id); const n = {};
        for (const k in o) { const v = o[k]; n[k] = v && typeof v === 'object' && ('h' in v || 'v' in v) ? v[fmt] : v; }
        isi[id] = Object.assign({ x: 0, y: 0, scale: 1, alpha: 1, rot: 0, fase: b % 37 / 10, irama: 1.1 + b % 7 / 10, z: z++ }, n);
      }
      for (const x of A.aksi) {
        if (x.t > t) break;
        const d = x.dur ?? .35, p = d ? jepit((t - x.t) / d) : 1, e = halus(p);
        if (x.cam) kam = kam.map((v, i) => v + (x.cam[i] - v) * e);
        if (x.shake && p < 1) goyang = x.shake * (1 - p);
        if (x.text && t - x.t < (x.dur ?? 1.6)) teks.push({ ...x, umur: t - x.t });
        if (x.bubble && t - x.t < (x.dur ?? 1.8)) balon.push({ ...x, umur: t - x.t });
        const s = isi[x.who]; if (!s || x.bubble) continue;
        for (const k of ['pose', 'face', 'flip']) if (k in x) s[k] = x[k];
        for (const k in x) if (!CADANG.has(k) && typeof x[k] === 'number') s[k] = (s[k] ?? 0) + (x[k] - (s[k] ?? 0)) * e;
        if (('x' in x) && p < 1 && !x.diam) s.jalan = true;
      }
      return { A, isi, kam, teks, balon, goyang };
    }
    const layar = (kam, x, y) => [((x - kam[0]) * kam[2] + W / 2) * S, ((y - kam[1]) * kam[2] + H / 2) * S];
    const kotak = (kam, s, b) => { const q = s.scale, [x, y] = layar(kam, s.x + b[0] * q, s.y + b[1] * q); return [x, y, b[2] * q * kam[2] * S, b[3] * q * kam[2] * S]; };
    function tataTeks(x) {
      const kata = x.text, s = kata.join(' '), k = Math.max(2, Math.min(fmt === 'v' ? 8 : 9, Math.floor(W * S * .92 / lebar(s)))), w = lebar(s) * k;
      return { k, x: Math.round((W * S - w) / 2), y: Math.round(H * S * (x.ty ?? .86) - 4 * k), w, h: 8 * k };
    }
    function tataBalon(x, st) {
      const s = st.isi[x.who], m = (s.gambar.muka || [-10, -20, 20, 20]), [mx, my, mw] = kotak(st.kam, s, m), k = 5, baris = []; let r = '';
      for (const q of x.bubble.split(' ')) { if (r && lebar(r + ' ' + q) * k > W * S * .55) { baris.push(r); r = q; } else r = r ? r + ' ' + q : q; } baris.push(r);
      const w = Math.max(...baris.map(lebar)) * k + 8 * k, h = baris.length * 9 * k + 5 * k;
      return { baris, k, w, h, x: Math.round(jepit(mx + mw / 2 - w / 2, 4 * k, W * S - w - 4 * k)), y: Math.round(Math.max(4 * k, my - h - 5 * k)), px: mx + mw / 2 };
    }
    function gambar(t) {
      const st = keadaan(jepit(t, 0, T.dur - .001)), { A, isi, kam } = st;
      const gx = st.goyang ? Math.sin(t * 90) * st.goyang : 0, gy = st.goyang ? Math.cos(t * 77) * st.goyang : 0, z = kam[2] * S;
      c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false; c.fillStyle = A.a.warna || '#29366f'; c.fillRect(0, 0, W * S, H * S);
      const dunia = () => c.setTransform(z, 0, 0, z, Math.round((W / 2 - (kam[0] + gx) * kam[2]) * S), Math.round((H / 2 - (kam[1] + gy) * kam[2]) * S));
      dunia(); A.a.latar(c, t - A.mulai, t);
      for (const s of Object.values(isi).sort((a, b) => a.z - b.z)) {
        if (s.alpha <= .01) continue; dunia(); c.globalAlpha = s.alpha; c.translate(s.x, s.y - (s.jalan && Math.floor(t * 7 + s.fase) % 2 ? 1 : 0)); if (s.rot) c.rotate(s.rot); c.scale(s.scale * (s.flip ? -1 : 1), s.scale); s.t = t; s.gambar(c, s); c.globalAlpha = 1;
      }
      c.setTransform(1, 0, 0, 1, 0, 0);
      for (const x of st.balon) {
        const b = tataBalon(x, st), k = b.k, naik = x.umur < .12 ? Math.round((1 - x.umur / .12) * 3) * k : 0;
        c.fillStyle = '#1a1c2c'; c.fillRect(b.x - k, b.y - k + naik, b.w + 2 * k, b.h + 2 * k); c.fillStyle = '#fff6e0'; c.fillRect(b.x, b.y + naik, b.w, b.h);
        const px = Math.round(jepit(b.px, b.x + 4 * k, b.x + b.w - 4 * k)); for (let i = 0; i < 3; i++) c.fillRect(px - (2 - i) * k, b.y + b.h + i * k + naik, (5 - 2 * i) * k, k);
        b.baris.forEach((s, i) => tulis(c, s, b.x + 4 * k, b.y + (3 + i * 9) * k + naik, k, '#1a1c2c'));
      }
      for (const x of st.teks) {
        const p = tataTeks(x), n = x.umur < .1 ? Math.round((1 - x.umur / .1) * 4) * p.k : 0; let X = p.x;
        x.text.forEach((s, i) => { tulis(c, s, X, p.y + n, p.k, i === x.text.length - 1 && x.text.length > 1 ? (x.warna || '#ffcd75') : '#fff', '#1a1c2c'); X += (s.length + 1) * 6 * p.k; });
      }
    }
    /* Pemeriksa otomatis: cacat yang paling sering lolos dari mata. */
    function periksa() {
      const hasil = T.galat.map(x => ['WAJIB', x]), rentang = {}, lihat = [];
      for (const A of T.adegan) { lihat.push(A.mulai); A.aksi.forEach(x => { if (x.cam || x.text || x.bubble || x.who || x.shake) lihat.push(x.t); if (x.cam || (x.who && !x.bubble)) for (let q = .5; q < (x.dur ?? 0); q += .5) lihat.push(x.t + q); }); }
      lihat.push(T.dur); lihat.sort((a, b) => a - b);
      for (let i = 1; i < lihat.length; i++) { const d = lihat[i] - lihat[i - 1], hook = lihat[i - 1] < 6; if (d > (hook ? 2 : 4)) hasil.push([hook ? 'WAJIB' : 'SARAN', `tidak ada perubahan ${d.toFixed(1)} dtk mulai ${lihat[i - 1].toFixed(1)}${hook ? ' (hook)' : ''}`]); }
      const catat = (n, j, t) => { (rentang[n] ||= { j, a: t }).b = t; };
      for (let t = 0; t < T.dur; t += .1) {
        const st = keadaan(t), kena = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
        const label = [...st.teks.map(x => { const p = tataTeks(x); return [x.text.join(' '), [p.x, p.y, p.w, p.h]]; }), ...st.balon.map(x => { const b = tataBalon(x, st); return [x.bubble, [b.x, b.y, b.w, b.h]]; })];
        for (const [n, k] of label) if (k[0] < 0 || k[1] < 0 || k[0] + k[2] > W * S || k[1] + k[3] > H * S) catat(`teks "${n}" keluar layar`, 'WAJIB', t);
        if (label.length > 1) for (let i = 1; i < label.length; i++) if (kena(label[i - 1][1], label[i][1])) catat(`teks "${label[i - 1][0]}" bertumpuk dengan "${label[i][0]}"`, 'WAJIB', t);
        for (const id in st.isi) {
          const s = st.isi[id]; if (s.alpha < .5) continue;
          if (s.penting) { const b = typeof s.gambar.badan === 'function' ? s.gambar.badan(s) : s.gambar.badan, q = b && kotak(st.kam, s, b); if (q && (q[0] < 0 || q[1] < 0 || q[0] + q[2] > W * S || q[1] + q[3] > H * S)) catat(`benda penting ${id} terpotong tepi layar`, 'WAJIB', t); }
          if (!s.gambar.muka) continue;
          const m = kotak(st.kam, s, s.gambar.muka), diLuar = m[0] > W * S || m[0] + m[2] < 0 || m[1] > H * S || m[1] + m[3] < 0; if (diLuar) continue;
          for (const [n, k] of label) if (kena(m, k)) catat(`teks "${n}" menutupi muka ${id}`, 'WAJIB', t);
          if ((m[0] < 0 || m[0] + m[2] > W * S || m[1] < 0 || m[1] + m[3] > H * S) && !s.jalan) catat(`muka ${id} terpotong tepi layar`, 'WAJIB', t);
          if (fmt === 'v' && m[1] + m[3] / 2 > H * S * .85 && !s.jalan) catat(`muka ${id} di 15% terbawah (tertutup caption aplikasi)`, 'SARAN', t);
        }
      }
      for (const n in rentang) { const r = rentang[n]; if (r.b - r.a >= .15 || r.j === 'WAJIB') hasil.push([r.j, `${n}, dtk ${r.a.toFixed(1)}-${r.b.toFixed(1)}`]); }
      return hasil;
    }
    return { gambar, periksa, dur: T.dur, suara: T.suara, baris: T.adegan.flatMap(x => x.baris), adegan: T.adegan.map(x => ({ id: x.a.id, mulai: x.mulai, akhir: x.akhir })) };
  }
  window.Mesin = { buat, buatTokoh, tulis, lebar };
})();
