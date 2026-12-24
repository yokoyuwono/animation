#!/usr/bin/env node
// Papan status Agentic Pixel Animation Studio -> studio/status.json (dibaca halaman Pixel Office).
//
//   node tools/studio.js agent <agen> <status> "<tugas>" [--video <nama>] [--progress 0.4]
//        agen  : riset-naskah | checker-reviewer | visual-animasi | cover-copywriting
//        status: idle | working | waiting | done | blocked
//   node tools/studio.js video <nama> <tahap> "<catatan>" [--title "Judul"]
//             [--tonton <https://…>]  link menonton yang tampil di tombol "Tonton"
//        tahap : ide naskah gerbang-a ok-naskah animasi gerbang-b ok-animasi suara render gerbang-c cover gerbang-d siap-unggah terbit
//   node tools/studio.js pilih <nama> <file.json|hapus>   -> pilihan untuk pemilik (tampil di "Perlu keputusanmu")
//        isi: [{ "nama": "Thumbnail", "opsi": [{ "l": "Ilustrasi A", "img": "lib/pilih/x.webp", "saran": true }] }, { "nama": "Judul", "opsi": [{ "l": "…" }] }]
//   node tools/studio.js log <agen|sutradara> "<pesan>"
//   node tools/studio.js show            -> ringkasan
//   node tools/studio.js json            -> isi status (untuk disalin ke database halaman Pixel Office)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', 'studio', 'status.json');
const AGENTS = ['riset-naskah', 'checker-reviewer', 'visual-animasi', 'cover-copywriting'];
const STATES = ['idle', 'working', 'waiting', 'done', 'blocked'];
const STAGES = ['ide', 'naskah', 'gerbang-a', 'ok-naskah', 'animasi', 'gerbang-b', 'ok-animasi', 'suara', 'render', 'gerbang-c', 'cover', 'gerbang-d', 'siap-unggah', 'terbit'];

const now = () => { const d = new Date(), o = -d.getTimezoneOffset(), p = n => String(Math.abs(n)).padStart(2, '0');
  return new Date(d.getTime() + o * 60000).toISOString().slice(0, 19) + (o >= 0 ? '+' : '-') + p(Math.trunc(o / 60)) + ':' + p(o % 60); };
const load = () => JSON.parse(fs.readFileSync(FILE, 'utf8'));
const save = s => { s.updated = now(); s.log = s.log.slice(-40); fs.writeFileSync(FILE, JSON.stringify(s, null, 1) + '\n'); };
const die = m => { console.error(m); process.exit(1); };
const opt = (args, k) => { const i = args.indexOf('--' + k); if (i < 0) return undefined; const v = args[i + 1]; args.splice(i, 2); return v; };
const addLog = (s, agent, msg) => s.log.push({ t: now(), agent, msg });

const [cmd, ...args] = process.argv.slice(2);
const s = load();
if (cmd === 'agent') {
  const video = opt(args, 'video'), progress = opt(args, 'progress');
  const [id, state, task = ''] = args;
  const a = s.agents.find(x => x.id === id) || die(`agen tidak dikenal: ${id} (${AGENTS.join(', ')})`);
  if (!STATES.includes(state)) die(`status harus salah satu: ${STATES.join(', ')}`);
  Object.assign(a, { state, task, since: now(), progress: progress === undefined ? null : Math.max(0, Math.min(1, +progress)) });
  if (video !== undefined) a.video = video;
  addLog(s, id, `${{ idle: 'Istirahat', working: 'Mulai', waiting: 'Menunggu', done: 'Selesai', blocked: 'Terhambat' }[state]}: ${task}`);
  save(s);
} else if (cmd === 'video') {
  const title = opt(args, 'title'), tonton = opt(args, 'tonton');
  const [id, stage, note = ''] = args;
  if (!STAGES.includes(stage)) die(`tahap harus salah satu: ${STAGES.join(' ')}`);
  let v = s.videos.find(x => x.id === id);
  if (!v) { v = { id, title: title || id }; s.videos.unshift(v); }
  Object.assign(v, { stage, note, since: now() }, title ? { title } : {}, tonton ? { tonton } : {});
  addLog(s, 'sutradara', `${v.title}: ${stage} — ${note}`);
  save(s);
} else if (cmd === 'pilih') {
  const [id, file] = args, v = s.videos.find(x => x.id === id) || die(`video tidak dikenal: ${id}`);
  if (!file) die('pakai: pilih <nama> <file.json|hapus>');
  if (file === 'hapus') delete v.pilih;
  else {
    const p = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(p) || !p.every(g => g.nama && Array.isArray(g.opsi) && g.opsi.length && g.opsi.every(o => o.l))) die('isi pilihan tidak sesuai (lihat contoh di atas)');
    v.pilih = p; addLog(s, 'sutradara', `${v.title}: menunggu pemilik memilih ${p.map(g => g.nama.toLowerCase()).join(' & ')}`);
  }
  save(s);
} else if (cmd === 'log') {
  const [agent, msg] = args; if (!msg) die('pakai: log <agen> "<pesan>"');
  addLog(s, agent, msg); save(s);
} else if (cmd === 'json') {
  process.stdout.write(JSON.stringify(s));
} else {
  s.agents.forEach(a => console.log(`${a.name.padEnd(6)} ${a.state.padEnd(8)} ${a.video || '-'}  ${a.task}`));
  s.videos.forEach(v => console.log(`  [${v.stage}] ${v.title} — ${v.note}`));
}
