// Ambil 1 frame ASLI kanvas (tanpa kompresi video) untuk menilai kualitas piksel.
//   node tools/pixel-frame.js <hash> <ms> <out.png> [crop x:y:w:h] [perbesar]
// Contoh: node tools/pixel-frame.js tanpa-aturan--h 6000 /tmp/f.png 350:260:240:135 4
// Butuh server lokal (python3 -m http.server 8123). Crop diperbesar nearest-neighbor (piksel tetap tajam).
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [hash, ms, out, crop, zoom] = process.argv.slice(2);
  if (!out) { console.error('pakai: node tools/pixel-frame.js <hash> <ms> <out.png> [x:y:w:h] [perbesar]'); process.exit(1); }
  const v = /--v(--|$)/.test(hash);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: v ? { width: 600, height: 1100 } : { width: 1100, height: 700 } });
  await p.goto(`http://localhost:${process.env.PORT || 8123}/#${hash}`);
  if (await p.isVisible('#btn-start')) await p.click('#btn-start');
  await p.waitForFunction(() => window.game && game.scene.getScene('movie') && game.scene.getScene('movie').run >= 1);
  await p.waitForTimeout(+ms || 3000);
  const url = await p.evaluate(([crop, zoom]) => {
    const c = game.canvas;
    if (!crop) return c.toDataURL('image/png');
    const [x, y, w, h] = crop.split(':').map(Number), z = +zoom || 4;
    const o = document.createElement('canvas'); o.width = w * z; o.height = h * z;
    const ctx = o.getContext('2d'); ctx.imageSmoothingEnabled = false;
    ctx.drawImage(c, x, y, w, h, 0, 0, w * z, h * z);
    return o.toDataURL('image/png');
  }, [crop, zoom]);
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
  console.log('->', out);
  await b.close();
})();
