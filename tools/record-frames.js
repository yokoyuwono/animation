// Perekam bingkai demi bingkai (opsional): waktu film dijalankan manual 1/30 detik per gambar, jadi tidak ada gambar macet
// di awal atau bingkai hilang saat mesin lambat. Suara disusun ulang dari catatan bunyi yang diputar mesin film.
// Rekam paralel (opsional): DARI=<bingkai> SAMPAI=<bingkai> hanya menyimpan gambar rentang itu (bagian lain dilewati cepat, acakan disamakan);
// SAMPAI kosong = sampai film selesai, dan berkas .f32 (suara seluruh film) disimpan di <keluar>.f32. Dipakai tools/render-paralel.sh.
//   node tools/record-frames.js <hash> <keluar.mkv> [lebar] [tinggi]      (dipakai render.sh: PEREKAM=tools/record-frames.js tools/render.sh ...)
const { chromium } = require('playwright'); const { spawn, spawnSync } = require('child_process'); const fs = require('fs');
const FPS = 30, SR = 48000, DARI = +process.env.DARI || 0, SAMPAI = +process.env.SAMPAI || Infinity, BAGIAN = process.env.DARI !== undefined;
(async () => {
  const [hash, out, w, h] = process.argv.slice(2), errs = [];
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await (await b.newContext({ viewport: { width: +w || 1100, height: +h || 700 } })).newPage();
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  if (BAGIAN) await p.addInitScript(() => { let a = 7; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; window.__acak = () => { a = 7; }; });
  await p.goto(`http://localhost:${process.env.PORT || 8123}/#${hash}`);
  await p.evaluate(() => { const x = document.querySelector('#btn-start'); if (x && x.offsetParent) x.click(); });
  await p.waitForFunction(() => window.game && game.scene.getScene('movie') && game.scene.getScene('movie').run >= 1, null, { timeout: 60000 });
  await p.evaluate(async () => {   // tunggu semua suara selesai dimuat
    const s = game.scene.getScene('movie'), n = () => s.cache.audio.getKeys().length;
    for (let sama = 0, l = -1; sama < 4;) { sama = n() === l ? sama + 1 : 0; l = n(); await new Promise(r => setTimeout(r, 500)); }
  });
  await p.evaluate(() => {
    const R = window.__rek = { t: performance.now(), t0: 0, log: [], musik: [], mulai: false, selesai: false }, sound = game.sound, d0 = Date.now() - R.t;
    game.loop.stop(); game.loop.smoothStep = false; game.loop.lastTime = R.t; sound.stopAll();
    performance.now = () => R.t; Date.now = () => Math.round(d0 + R.t);
    const catat = (jenis, key, vol) => R.log.push([(R.t - R.t0) / 1000, jenis, key, vol]);
    sound.play = (key, c) => { catat('main', key, c && c.volume !== undefined ? c.volume : 1); return true; };
    const stop = sound.stopAll.bind(sound); sound.stopAll = () => { catat('henti'); return stop(); };
    game.events.once('movie-end', () => { R.selesai = true; });
    game.events.on('movie-scene', i => { if (i === 1 && !R.mulai) { R.mulai = true; R.t0 = R.t; R.log = []; if (window.__acak) __acak(); } });   // gambar pertama = adegan pertama sudah tampil
    document.getElementById('btn-restart').click();
    R.lewati = async (ms, k) => { let j = 0; while (j < k) { const g = R.maju(ms, true); if (g === null) break; if (g) j++; await new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); }); } return j; };
    R.maju = (ms, tanpa) => {
      R.t += ms; game.loop.step(R.t); if (!R.mulai) return '';
      const m = game.scene.getScene('movie').music; R.musik.push(m && m.isPlaying ? m.volume : 0);
      return R.selesai ? null : tanpa ? 'x' : game.canvas.toDataURL('image/png').slice(22);
    };
  });
  const vid = out + '.v.mkv', ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset', 'ultrafast', '-qp', '0', '-pix_fmt', 'yuv444p', vid], { stdio: ['pipe', 'inherit', 'inherit'] });
  const beres = new Promise(r => ff.on('close', r)); let n = 0;
  while (n < DARI) { const j = await p.evaluate(([ms, k]) => __rek.lewati(ms, k), [1000 / FPS, Math.min(300, DARI - n)]); n += j; if (!j) break; }
  for (; n < FPS * 1800 && n < SAMPAI; n++) { const g = await p.evaluate(ms => __rek.maju(ms), 1000 / FPS); if (g === null) break; if (!g) { n--; continue; } if (!ff.stdin.write(Buffer.from(g, 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await beres;
  if (SAMPAI < Infinity) { await b.close(); fs.renameSync(vid, out); console.log('bagian', DARI, n); if (errs.length) console.log(errs); return; }
  const { log, musik, url } = await p.evaluate(() => {
    const url = {}, dir = STORY.audioDir, sfx = STORY.sfxDir || 'audio/_shared/sfx';
    for (const k of game.cache.audio.getKeys()) url[k] = k.startsWith('vo-') ? `${dir}/${k.slice(3)}.mp3` : `${sfx}/${k.slice(4)}.mp3`;
    return { log: __rek.log, musik: __rek.musik, url };
  });
  await b.close();
  // campur suara
  const N = Math.ceil(n / FPS * SR), mix = new Float32Array(N * 2), pcm = {};
  const muat = k => pcm[k] || (pcm[k] = (o => new Float32Array(o.buffer.slice(o.byteOffset, o.byteOffset + (o.length & ~3))))(spawnSync('ffmpeg', ['-v', 'error', '-i', url[k], '-ac', '2', '-ar', SR, '-f', 'f32le', '-'], { maxBuffer: 1 << 30 }).stdout));
  log.forEach(([t, jenis, k, vol], i) => {
    if (jenis !== 'main' || !url[k]) return;
    const a = muat(k), s = Math.max(0, Math.round(t * SR)), habis = log.slice(i).find(x => x[1] === 'henti'), e = habis ? Math.round(habis[0] * SR) : N;
    for (let j = 0; j < a.length / 2 && s + j < Math.min(N, e); j++) { mix[(s + j) * 2] += a[j * 2] * vol; mix[(s + j) * 2 + 1] += a[j * 2 + 1] * vol; }
  });
  if (musik.some(v => v > 0) && url['sfx-music']) {
    const a = muat('sfx-music'), L = a.length / 2, m0 = Math.round(musik.findIndex(v => v > 0) / FPS * SR);
    for (let s = m0; s < N; s++) { const f = s / SR * FPS, i = Math.min(n - 1, f | 0), g = musik[i] + ((musik[Math.min(n - 1, i + 1)] || 0) - musik[i]) * (f - i), j = (s - m0) % L; mix[s * 2] += a[j * 2] * g; mix[s * 2 + 1] += a[j * 2 + 1] * g; }
  }
  const raw = out + '.f32'; fs.writeFileSync(raw, Buffer.from(mix.buffer));
  if (BAGIAN) { fs.renameSync(vid, out); console.log('bagian', DARI, n, '(akhir)'); if (errs.length) console.log(errs); return; }
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', vid, '-f', 'f32le', '-ar', SR, '-ac', '2', '-i', raw, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'pcm_f32le', '-f', 'matroska', out], { stdio: 'inherit' });
  fs.unlinkSync(vid); fs.unlinkSync(raw);
  console.log('rekaman', n, 'bingkai ->', out);
  if (process.env.LOG) console.log(log.map(x => x[0].toFixed(3) + ' ' + x.slice(1).join(' ')).join('\n'));
  console.log('errors:', errs);
})();
