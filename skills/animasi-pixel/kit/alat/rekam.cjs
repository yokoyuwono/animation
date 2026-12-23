/* node alat/rekam.cjs cek                 -> periksa kedua format (galat, jeda, teks menutupi muka, muka terpotong)
   node alat/rekam.cjs lembar h|v [detik]  -> hasil/lembar_h.jpg, cuplikan tiap [detik] untuk dilihat
   node alat/rekam.cjs video  h|v [versi]  -> hasil/video_h.mp4 (30 fps, 720p, -14 LUFS bila ada narasi) */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { spawn, spawnSync } = require('child_process');
const akar = path.join(__dirname, '..'), [mode = 'cek', fmt = 'h', x3] = process.argv.slice(2), hasil = path.join(akar, 'hasil'); fs.mkdirSync(hasil, { recursive: true });
async function buka(b, f, versi = 'long') { const p = await b.newPage(), galat = []; p.on('pageerror', e => galat.push(e.message)); p.on('console', m => m.type() === 'error' && galat.push(m.text())); await p.goto(`${require("url").pathToFileURL(path.join(akar, "index.html"))}?f=${f}&versi=${versi}`); if (galat.length || !await p.evaluate(() => !!window.FILM)) throw new Error('Halaman galat: ' + galat.join(' | ')); return p; }
const bingkai = async (p, t) => Buffer.from((await p.evaluate(t => { FILM.gambar(t); return document.getElementById('k').toDataURL('image/jpeg', .95); }, t)).split(',')[1], 'base64');
const jalan = a => { const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { stdio: ['ignore', 'inherit', 'pipe'] }); if (r.status) throw new Error('ffmpeg: ' + r.stderr); };
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  try {
    if (mode === 'cek') {
      let wajib = 0;
      const p1 = await buka(b, 'h'), versi = await p1.evaluate(() => CERITA.adegan.some(a => a.only) ? ['long', 'short'] : ['long']);
      for (const vs of versi) for (const f of ['h', 'v']) { const p = await buka(b, f, vs), h = await p.evaluate(() => { for (let t = 0; t < FILM.dur; t += .2) FILM.gambar(t); return [FILM.dur, FILM.periksa()]; }); console.log(`${versi[1] ? vs + ' ' : ''}${f === 'h' ? '16:9' : '9:16'}: ${h[0].toFixed(1)} dtk, ${h[1].length || 'tidak ada'} temuan`); h[1].forEach(([j, s]) => { console.log(`  [${j}] ${s}`); wajib += j === 'WAJIB'; }); }
      process.exitCode = wajib ? 1 : 0;
    } else {
      const p0 = await buka(b, fmt, mode === 'video' ? x3 : 'long'), info = await p0.evaluate(() => ({ dur: FILM.dur, suara: FILM.suara }));
      if (mode === 'lembar') {
        const tiap = +x3 || 1, n = Math.ceil(info.dur / tiap), kol = fmt === 'v' ? 8 : 5, ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-i', '-', '-vf', `scale=${fmt === 'v' ? 220 : 380}:-1,tile=${kol}x${Math.ceil(n / kol)}`, '-frames:v', '1', `${hasil}/lembar_${fmt}.jpg`], { stdio: ['pipe', 'inherit', 'inherit'] });
        for (let i = 0; i < n; i++) ff.stdin.write(await bingkai(p0, i * tiap)); ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log(`hasil/lembar_${fmt}.jpg (${n} cuplikan)`);
      } else {
        const hal = [p0, ...await Promise.all([1, 2, 3].map(() => buka(b, fmt, x3)))], n = Math.ceil(info.dur * 30), bisu = `${hasil}/.bisu_${fmt}.mp4`, keluar = `${hasil}/video_${fmt}${x3 && x3 !== 'long' ? '_' + x3 : ''}.mp4`;
        const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-pix_fmt', 'yuv420p', bisu], { stdio: ['pipe', 'inherit', 'inherit'] });
        for (let i = 0; i < n; i += hal.length) for (const g of await Promise.all(hal.map((p, k) => i + k < n ? bingkai(p, (i + k) / 30) : null))) if (g && !ff.stdin.write(g)) await new Promise(r => ff.stdin.once('drain', r));
        ff.stdin.end(); await new Promise(r => ff.on('close', r));
        const s = info.suara.filter(x => fs.existsSync(path.join(akar, x.file)) || console.log('! tidak ada:', x.file)), narasi = s.some(x => x.suara), musik = path.join(akar, 'audio/musik.mp3'), M = fs.existsSync(musik);
        const masuk = s.flatMap(x => ['-i', path.join(akar, x.file)]), f = s.map((x, i) => `[${i + 1}]aresample=44100,volume=${x.suara ? 1 : x.vol * .5},adelay=${Math.round(x.t * 1000)}:all=1[s${i}]`);
        if (M) { masuk.push('-stream_loop', '-1', '-i', musik); f.push(`[${s.length + 1}]aresample=44100,volume=0.12[s${s.length}]`); }
        const k = s.length + M; if (k) f.push(`${Array.from({ length: k }, (_, i) => `[s${i}]`).join('')}amix=inputs=${k}:normalize=0,${narasi ? 'loudnorm=I=-14:TP=-1.5:LRA=11,' : ''}aresample=44100,apad[a]`);
        jalan(k ? ['-i', bisu, ...masuk, '-filter_complex', f.join(';'), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-t', String(n / 30), '-movflags', '+faststart', keluar] : ['-i', bisu, '-c', 'copy', '-movflags', '+faststart', keluar]);
        fs.unlinkSync(bisu); console.log(path.relative(akar, keluar), (n / 30).toFixed(1), 'dtk', narasi ? '' : '(belum ada narasi; durasi perkiraan)');
      }
    }
  } finally { await b.close(); }
})().catch(e => { console.error(e.message); process.exit(1); });
