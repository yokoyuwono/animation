// Buka satu bab, ketuk "Putar", tekan Rekam, simpan video hasil unduhan.
const { chromium } = require('playwright');
(async () => {
  const [hash, out, w, h] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: +w || 1100, height: +h || 700 }, acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(`http://localhost:${process.env.PORT || 8123}/#${hash}`);
  await p.evaluate(() => { const b = document.querySelector('#btn-start'); if (b && b.offsetParent) b.click(); });   // tombol 'Putar dengan suara' (bila ada)
  await p.waitForFunction(() => window.game && game.scene.getScene('movie') && game.scene.getScene('movie').run >= 1);
  await p.waitForTimeout(1500);
  // tunggu sampai semua suara selesai dimuat (memuat sambil merekam membuat gambar macet 1-2 detik di awal)
  await p.evaluate(async () => {
    const s = game.scene.getScene('movie'), n = () => Object.keys(s.voDur || {}).filter(k => s.cache.audio.exists('vo-' + k)).length;
    for (let i = 0, sama = 0, l = -1; i < 60 && sama < 5 && n() < Object.keys(s.voDur || {}).length; i++) { sama = n() === l ? sama + 1 : 0; l = n(); await new Promise(r => setTimeout(r, 500)); }
  });
  const info = await p.evaluate(() => { const s = game.scene.getScene('movie'); return { vo: Object.keys(s.voDur || {}).length, loaded: Object.keys(s.voDur || {}).filter(k => s.cache.audio.exists('vo-' + k)).length, ctx: game.sound.context && game.sound.context.state }; });
  console.log('audio:', JSON.stringify(info));
  const t0 = Date.now();
  const dl = p.waitForEvent('download', { timeout: 900000 });
  await p.click('#btn-rec');
  const d = await dl;
  await d.saveAs(out);
  console.log('rekaman selesai dalam', Math.round((Date.now() - t0) / 1000), 'detik ->', out);
  console.log('errors:', errs);
  await b.close();
})();
