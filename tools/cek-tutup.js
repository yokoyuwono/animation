// Cek otomatis tata letak (STORY.paylater2 dan cerita ber-"gambar"): kartu/kata kunci di wajah, wajah terpotong tepi, tokoh di atas atap/pohon peta.
//   node tools/cek-tutup.js <hash> [hash…]        contoh: node tools/cek-tutup.js paylater-2--v--bab-4--long paylater-2--h--bab-4--long
// Satu peramban; film dijalankan cepat, diperiksa tiap 0,2 dtk; temuan >= 0,4 dtk dilaporkan sebagai rentang.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const hash of process.argv.slice(2)) {
    const V = hash.includes('--v'), ctx = await b.newContext({ viewport: { width: V ? 600 : 1100, height: V ? 1100 : 700 } }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(`http://localhost:${process.env.PORT || 8123}/#${hash}`);
    await p.evaluate(() => { const x = document.querySelector('#btn-start'); if (x && x.offsetParent) x.click(); });
    await p.waitForFunction(() => window.game && game.scene.getScene('movie') && game.scene.getScene('movie').run >= 1, null, { timeout: 60000 }); await p.waitForTimeout(2500);
    const hasil = await p.evaluate(async () => {
      const R = { t: performance.now(), t0: 0, on: false, end: false }, s = game.scene.getScene('movie'), catat = {}, S = 5; let vo = '';
      game.loop.stop(); game.loop.smoothStep = false; game.loop.lastTime = R.t; const d = Date.now() - R.t; performance.now = () => R.t; Date.now = () => Math.round(d + R.t);
      game.sound.stopAll(); game.sound.play = k => { if (k.startsWith('vo-')) vo = k.slice(3); return true; };
      game.events.once('movie-end', () => { R.end = true; }); game.events.on('movie-scene', i => { if (i === 1 && !R.on) { R.on = true; R.t0 = R.t; } }); document.getElementById('btn-restart').click();
      const lapor = (k, t) => { const a = catat[k] = catat[k] || [], l = a[a.length - 1]; if (l && t - l[1] <= 420) l[1] = t; else a.push([t, t, vo]); };
      const iris = (a, c) => Math.max(0, Math.min(a[2], c[2]) - Math.max(a[0], c[0])) * Math.max(0, Math.min(a[3], c[3]) - Math.max(a[1], c[1])) / Math.max(1, (a[2] - a[0]) * (a[3] - a[1]));
      for (let n = 0; n < 60000 && !R.end; n++) {
        R.t += 1000 / 30; game.loop.step(R.t); await new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });
        if (!R.on || n % 6) continue; const t = R.t - R.t0, GW = s.GW, GH = s.GH, cam = s.ctl[0].cam, kartu = [], wajah = [];
        for (const [id, g] of Object.entries(s.gambarUI)) { if (!g.c.active || g.c.alpha < 0.5) continue; const q = g.im.getBounds(), k = g.im.texture && g.im.type === 'Image' ? g.im.texture.key : g.im.text;
          if (/_face_/.test(k)) { const w = q.width, h = q.height; wajah.push([`muka ${k}`, [q.x + w * 0.2, q.y + h * 0.38, q.x + w * 0.8, q.y + h * 0.78], g.c.depth]); } else { let r = [q.x, q.y, q.right, q.bottom]; kartu.push([String(k).replace(/\n/g, ' '), r, g.c.depth]); } }
        if (s.kwObj && s.kwObj.active) { const q = s.kwObj.getBounds(); kartu.push([`kw ${s.kwObj.list.map(x => x.text).join('')}`, [q.x, q.y, q.right, q.bottom], 160]); }
        const gelap = wajah.length > 0, lay = (x, y) => [(x - cam.worldView.x) * cam.zoom + cam.x, (y - cam.worldView.y) * cam.zoom + cam.y];
        for (const a of Object.values(s.actors)) { const o = a.spr; if (!o || !o.active || !o.visible || o.alpha < 0.5) continue; const key = a.sprite || ''; if (a.prop && !/tombol_|celengan_[0-9]/.test(key)) continue;
          const q = o.getBounds(), rebah = q.width > q.height * 1.15 && !/tombol|celengan/.test(key), blk = /belakang/.test(key);
          if (!gelap && !rebah && !blk) { const [x0, y0] = lay(q.x + q.width * 0.25, q.y + q.height * (/tombol/.test(key) ? 0.12 : 0.18)), [x1, y1] = lay(q.x + q.width * 0.75, q.y + q.height * (/tombol/.test(key) ? 0.5 : 0.46)); if (x1 > 0 && x0 < GW && y1 > 0 && y0 < GH) { wajah.push([`${a.name} ${key.replace('pl_', '')}`, [x0, y0, x1, y1], 0]); } }
          if (!a.prop && !a.busy) for (const i of s.props) { const k = i.texture.key; if (!i.active || !i.visible || !/_top/.test(k) || /tiang|gapura/.test(k)) continue; const r = i.getBounds(), y = o.y; if (o.x > r.x + r.width * 0.12 && o.x < r.right - r.width * 0.12 && y > r.y + r.height * 0.1 && y < r.bottom - 3 * S) lapor(`BERDIRI DI ATAS ${k.replace(/pl_|_hd/g, '')}: ${a.name}`, t); }
        }
        for (const [n1, r, dp] of wajah) {
          const luar = 1 - iris(r, [0, 0, GW, GH]); if (luar > 0.3 && luar < 0.95) lapor(`TERPOTONG TEPI: ${n1}`, t);
          for (const [k, q, dk] of kartu) { if (dk < dp) continue; if (iris(r, q) > 0.3) lapor(`TERTUTUP "${k}": ${n1}`, t); }
        }
      }
      return catat;
    });
    console.log(`\n== ${hash}${errs.length ? ' GALAT ' + errs.slice(0, 3).join(' | ') : ''}`);
    for (const [k, a] of Object.entries(hasil)) for (const [x, y, vo] of a) if (y - x >= 380) console.log(`${(x / 1000).toFixed(1)}-${(y / 1000).toFixed(1)}  ${vo}  ${k}`);
    await ctx.close();
  }
  await b.close();
})();
