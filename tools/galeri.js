// Galeri animasi untuk tab "Animasi" di Pixel Office.
//
//   node tools/galeri.js            -> studio/lib/library.json + klip ringan per bab di studio/lib/<cerita>/
//   node tools/galeri.js --json     -> hanya library.json (tanpa membuat ulang klip)
//
// Sumber klip: renders/shorts/<cerita>_short_<bab>.mp4 (atau renders/<cerita>_draf_short_<bab>.mp4).
// Cerita dari cabang/chat lain: daftarkan di studio/galeri-cabang.json (lihat di bawah).
// --previews: buat ulang pratinjau saja. Tiap bab: <bab>.mp4 (540x960, ringan, bersuara), <bab>.webp (pratinjau bergerak 2,5 dtk), <bab>.jpg (gambar diam).
// Klip yang sudah ada dan lebih baru dari sumbernya dilewati. Media di studio/lib tidak masuk git (bisa dibuat ulang).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'studio/lib');
const RAW = 'https://github.com/yokoyuwono/animation/raw/ccr-0cfe3368-giuo4e/renders/';
const onlyJson = process.argv.includes('--json');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const ids = JSON.parse((html.match(/const STORIES = (\[[^\]]+\])/) || [, '[]'])[1].replace(/'/g, '"'));
const status = JSON.parse(fs.readFileSync(path.join(ROOT, 'studio/status.json'), 'utf8'));
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
const okVid = f => { try { return dur(f) > 0; } catch { return false; } }; // lewati file yang masih ditulis
const ff = args => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
// Cari detik pratinjau yang bukan awan/transisi: kecerahan stabil, tidak putih/hitam penuh.
const yavg = (f, at) => execFileSync('ffmpeg', ['-v', 'error', '-ss', String(at), '-t', '2.5', '-i', f, '-vf',
  'fps=2,scale=54:96,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-', '-an', '-f', 'null', '-']).toString()
  .match(/YAVG=[0-9.]+/g)?.map(v => +v.slice(5)) || [];
const pickAt = (f, d) => {
  const cands = [8, 12, 16, 20, 25, 30, d * 0.5, 6].filter(t => t < d - 3);
  for (const t of cands) { const y = yavg(f, t); if (y.length && Math.max(...y) < 195 && Math.min(...y) > 25 && Math.max(...y) - Math.min(...y) < 25) return t.toFixed(2); }
  return Math.min(6, d * 0.3).toFixed(2);
};
const previews = process.argv.includes('--previews');
const fresh = (out, src) => fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(src).mtimeMs;

const git = (...a) => { try { return execFileSync('git', ['-C', ROOT, ...a], { stdio: ['ignore', 'pipe', 'ignore'] }).toString(); } catch { return null; } };
const stories = [];
// x = { id, src, renders: dir render, raw: url raw cabang, branch?, player? }
function addStory(x) {
  const { id, src } = x;
  const title = (src.match(/const STORY = \{[\s\S]*?\btitle:\s*(['"`])(.*?)\1/) || [])[2] || id;
  const seen = new Set(), chapters = [];
  for (const m of src.matchAll(/\bid:\s*(['"`])([a-z0-9-]+)\1,\s*title:\s*(['"`])(.*?)\3/g)) {
    if (seen.has(m[2])) continue;
    seen.add(m[2]);
    chapters.push({ id: m[2], title: m[4] });
  }
  const st = status.videos.find(v => v.id === id) || {};
  const story = { id, title: st.title || title, stage: st.stage || x.stage || '', note: st.note || '', long: x.long || [], chapters: [] };
  if (x.branch) Object.assign(story, { branch: x.branch, player: false });
  for (const c of chapters) {
    const cand = x.renders && [`shorts/${id}_short_${c.id}.mp4`, `${id}_draf_short_${c.id}.mp4`].map(f => path.join(x.renders, f)).find(f => fs.existsSync(f) && okVid(f));
    const ch = { id: c.id, title: c.title };
    const dir = path.join(OUT, id), base = path.join(dir, c.id);
    if (cand) {
      fs.mkdirSync(dir, { recursive: true });
      const d = dur(cand), redo = !onlyJson && !fresh(base + '.mp4', cand);
      if (redo) ff(['-i', cand, '-vf', 'scale=540:960:flags=neighbor', '-c:v', 'libx264', '-preset', 'slow', '-crf', '34', '-tune', 'animation', '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-b:a', '48k', '-ac', '1', '-movflags', '+faststart', base + '.mp4']);
      if (redo || (previews && !onlyJson)) {
        const at = pickAt(cand, d);
        ff(['-ss', at, '-t', '2.5', '-i', cand, '-vf', 'fps=6,scale=216:384:flags=neighbor', '-c:v', 'libwebp', '-q:v', '45', '-loop', '0', '-an', base + '.webp']);
        ff(['-ss', at, '-i', cand, '-frames:v', '1', '-vf', 'scale=216:384:flags=neighbor', '-q:v', '4', base + '.jpg']);
        console.log('->', id, c.id);
      }
      Object.assign(ch, { dur: Math.round(d), draf: /_draf_|\[draf\]/.test(cand) || !!x.draf });
      if (!x.branch) ch.full = RAW + path.relative(x.renders, cand);
    } else if (fs.existsSync(base + '.mp4')) Object.assign(ch, { dur: Math.round(dur(base + '.mp4')), draf: !!x.draf }); // klip lama tetap dipakai
    if (fs.existsSync(base + '.mp4')) Object.assign(ch, { clip: `lib/${id}/${c.id}.mp4`, preview: `lib/${id}/${c.id}.webp`, still: `lib/${id}/${c.id}.jpg` });
    story.chapters.push(ch);
  }
  if (story.chapters.length) stories.push(story);
}
const longOf = (names, raw) => ['_long_16x9', '_long_9x16', '_draf_16x9', '_draf_9x16'].map(sfx => names.find(f => f.endsWith(sfx + '.mp4'))).filter(Boolean)
  .map(f => ({ label: /16x9/.test(f) ? '16:9' : '9:16', url: raw + f, draf: /_draf_/.test(f) }));

for (const id of ids) {
  const file = path.join(ROOT, 'stories', id + '.js');
  if (!fs.existsSync(file)) continue;
  const names = fs.readdirSync(path.join(ROOT, 'renders')).filter(f => f.startsWith(id + '_'));
  addStory({ id, src: fs.readFileSync(file, 'utf8'), renders: path.join(ROOT, 'renders'), long: longOf(names, RAW) });
}
// Cerita dari cabang/chat lain: studio/galeri-cabang.json = [{ id, branch, wt? }]. Klip bab dirender di worktree cabang itu
// (wt, bawaan ../wt/<id>: FORCE=1 tools/render.sh <id> shorts). Tanpa worktree, klip lama di studio/lib tetap dipakai.
const extraFile = path.join(ROOT, 'studio/galeri-cabang.json');
for (const x of fs.existsSync(extraFile) ? JSON.parse(fs.readFileSync(extraFile, 'utf8')) : []) {
  const src = git('show', `origin/${x.branch}:stories/${x.id}.js`);
  if (!src) { console.log('lewati', x.id, '(cabang tidak ada, jalankan git fetch)'); continue; }
  const names = (git('ls-tree', '--name-only', `origin/${x.branch}`, 'renders/') || '').split('\n').map(f => f.replace(/^renders\//, '')).filter(f => f.startsWith(x.id + '_'));
  const wt = path.resolve(ROOT, x.wt || `../wt/${x.id}`);
  addStory({ id: x.id, src, branch: x.branch, renders: fs.existsSync(wt) ? path.join(wt, 'renders') : null,
    long: longOf(names, `https://github.com/yokoyuwono/animation/raw/${x.branch}/renders/`), draf: !names.some(f => /_long_/.test(f)) });
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'library.json'), JSON.stringify({ updated: new Date().toISOString(), player: 'https://claude.ai/artifact/8rpomo7GzqcbnZqkKaTstX', stories }, null, 1));
const n = stories.reduce((a, s) => a + s.chapters.filter(c => c.clip).length, 0);
console.log(`library.json: ${stories.length} cerita, ${n} bab berklip`);
