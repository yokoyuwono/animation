// Lembar aset kantor HD Pixel Office → renders/aset_pixel-office_hd.png
//   node tools/aset-pixel-office.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), A = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.error(e.stack));
  await p.setContent('<canvas id="c"></canvas>'); await p.addScriptTag({ content: fs.readFileSync(path.join(A, 'studio/kantor-hd.js'), 'utf8') + ';window.KANTOR=KANTOR' });
  const u = await p.evaluate(() => {
    const K = KANTOR, V = K.VC, c = document.querySelector('#c'), x = c.getContext('2d'); c.width = 1640; c.height = 2700; x.imageSmoothingEnabled = false; x.fillStyle = '#1a1230'; x.fillRect(0, 0, c.width, c.height);
    const jd = (t, X, Y, s = 30, w = '#ffffff', al = 'left') => { x.font = `700 ${s}px sans-serif`; x.fillStyle = w; x.textAlign = al; x.fillText(t, X, Y); };
    let n = 0; const kolom = [2, 5, 8, 7].map(m => Array.from({ length: m }, () => V[n++ % V.length]));
    const S = { kolom, piala: 7, tanya: true, agen: { 'riset-naskah': { state: 'done', progress: 1 }, 'checker-reviewer': { state: 'waiting', progress: .6 }, 'visual-animasi': { state: 'working', progress: .5 }, 'cover-copywriting': { state: 'idle' } }, sutradara: { x: 336, jalan: true }, robot: { x: 560, y: 398 } };
    const ad = (q, f, X, Y, s) => { const o = document.createElement('canvas'); o.width = 800; o.height = 420; K.adegan(o.getContext('2d'), q, f); x.drawImage(o, X, Y, 800 * s, 420 * s); };
    jd('Kantor HD: siang', 20, 44); ad({ ...S, jam: 10.3 }, 44, 20, 60, 2);
    jd('Senja, pintu dibuka', 20, 944, 26); ad({ ...S, jam: 17.4, tanya: false, pintu: 1, kucing: 'senang' }, 60, 20, 960, 1); jd('Malam, lampu dipadamkan', 830, 944, 26); ad({ ...S, jam: 20.2, lampu: false }, 30, 820, 960, 1);
    let y = 1420; jd('Pose tiap agen', 20, y); y += 16; const P = [['working', 'Bekerja'], ['waiting', 'Menunggu'], ['done', 'Selesai'], ['blocked', 'Terhambat'], ['idle', 'Santai'], ['sapa', 'Menyapa']];
    [['riset-naskah', 'Rina'], ['checker-reviewer', 'Cakra'], ['visual-animasi', 'Vino'], ['cover-copywriting', 'Kara']].forEach(([id, nm], j) => { const X = 20 + (j % 2) * 810, Y = y + Math.floor(j / 2) * 262; x.fillStyle = '#241a44'; x.fillRect(X, Y, 790, 250); jd(nm, X + 14, Y + 30, 24, K.AG[id].acc); P.forEach(([st, t], i) => { const a = X + 8 + i * 130; [K.buat.badan(id, st, 5), K.buat.lengan(id, st, 4)].forEach(k => x.drawImage(k.img(), a, Y + 34, 130, 181)); jd(t, a + 65, Y + 238, 18, '#d9d2ef', 'center'); }); });
    y += 560; jd('Benda dan teman', 20, y); y += 20; const b = K.buat, B = [['Meja berdiri', b.meja('#2ec4b6'), 2], ['Kursi jala', b.kursi('#ff8a3d'), 2], ['Monitor', b.monitor(), 2], ['Komputer', b.cpu('#ff8a3d', 3), 3], ['Laci', b.laci('#ffd166'), 3], ['Mikrofon', b.benda['riset-naskah'](), 3], ['Stempel', b.benda['checker-reviewer'](), 3], ['Alat gambar', b.benda['visual-animasi'](), 3], ['Kipas warna', b.benda['cover-copywriting'](), 3], ['Rak piala', b.rak(7), 2], ['Monstera', b.tanaman(), 2], ['Sutradara', b.sutradara(1), 3], ['Kucing', b.kucing('duduk', 5), 3], ['Dielus', b.kucing('senang', 5), 3], ['Tidur', b.kucing('tidur', 5), 3], ['Robot penyapu', b.robot(1), 3], ['Bantal', b.bantal(), 2]];
    for (const r of [B.slice(0, 9), B.slice(9)]) { const w = r.reduce((a, [, k, s]) => a + k.w * s, 0), g = (1600 - w) / (r.length + 1); let X = 20 + g; x.fillStyle = '#241a44'; x.fillRect(20, y, 1600, 300); r.forEach(([t, k, s]) => { x.drawImage(k.img(), X, y + 250 - k.h * s, k.w * s, k.h * s); jd(t, X + k.w * s / 2, y + 284, 18, '#d9d2ef', 'center'); X += k.w * s + g; }); y += 312; }
    c.dataset.h = y; const o = document.createElement('canvas'); o.width = 1640; o.height = y + 8; o.getContext('2d').drawImage(c, 0, 0); return o.toDataURL();
  });
  fs.writeFileSync(path.join(A, 'renders/aset_pixel-office_hd.png'), Buffer.from(u.split(',')[1], 'base64')); await b.close();
})();
