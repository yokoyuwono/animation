const fs = require('fs');
const SPRITES = ['sprites.js', 'sprites-city.js', 'sprites-war.js', 'sprites-money.js', 'sprites-politik.js', 'sprites-map.js', 'sprites-faces.js'];
const src = SPRITES.map(f => fs.readFileSync('src/' + f, 'utf8')).join(';\n') + ';\n' + fs.readFileSync(process.argv[2], 'utf8') + ';module.exports=STORY;';
const m = { exports: {} }; new Function('module', src)(m); const STORY = m.exports;
const VIS = ['camera','focus','card','chart','route','block','ping','blackout','swap','move','enter','label','badge','hook','title','restoreColor','emote','raise','shake','convert','glow','alpha','haze'];
function dur(st) {
  if (st.together) return Math.max(...st.together.map(dur));
  if (st.caption) return (st.dur ?? Math.max(1300, st.caption.length * 62)) + 280;
  if (st.hook) return (st.dur ?? Math.max(1800, st.hook.length * 60)) + 460;
  if (st.title) return (st.dur || 2200) + 400 + (st.keep ? 0 : 400);
  if (st.wait) return st.wait;
  if (st.card) return 160 + (st.items||[]).length * ((st.stagger ?? 220) + 140) + (st.dur ?? 300);
  if (st.chart) return 160 + 900 + (st.dur ?? 300);
  if (st.camera || st.focus) return st.dur ?? (st.camera ? 1200 : 800);
  if (st.route) return st.dur ?? 1200;
  if (st.move) return st.dur ?? 3000;
  if (st.emote) return (st.dur || 1100) + 450;
  if (st.label || st.badge || st.ping || st.block || st.swap) return (st.dur ?? 300) + 300;
  return st.dur ?? 300;
}
function isVis(st) { return st.together ? st.together.some(isVis) : VIS.some(k => k in st); }
// cue di dalam kalimat (sinkron kata) juga perubahan visual: dipakai untuk kolom "dg cue" (standar hook ≤ 2 dtk)
const CUE_VIS = [...VIS, 'mug', 'sticker', 'pop', 'poof', 'strike', 'counter', 'count', 'link', 'unlink', 'mono', 'show', 'hide', 'jump', 'tag', 'dialog', 'stamp', 'receipt', 'score', 'quote', 'bigHook', 'tint', 'kw', 'clock', 'batang', 'nyala'];
function cueTimes(st) {   // waktu (ms, relatif awal langkah) tiap cue visual
  const caps = st.together ? st.together.filter(s => s.caption) : (st.caption ? [st] : []);
  return caps.flatMap(c => {
    const sp = (c.speak || c.caption).toLowerCase(), d = dur(c);
    return (c.cues || []).filter(q => CUE_VIS.some(k => k in q && !(k === 'kw' && !q.kw))).map(q => {
      const f = typeof q.at === 'number' ? q.at : (q.at ? Math.max(0, sp.indexOf(q.at.toLowerCase())) / Math.max(1, sp.length) : 0);
      return f * d;
    });
  });
}
// Cerita bersuara asli dengan cue `ms` (STORY.pikiran / STORY.sekolah): durasi dari manifest.json, kalimat boleh menyeberang adegan (potong/lanjut).
// STORY.kataCue (paylater-2): cue dijangkar ke kata; tanpa rekaman memakai tempo perkiraan yang sama dengan mesin (msKata di src/engine.js).
if (STORY.pikiran || STORY.sekolah || STORY.kataCue) {
  const man = fs.existsSync(`${STORY.audioDir}/manifest.json`) ? JSON.parse(fs.readFileSync(`${STORY.audioDir}/manifest.json`, 'utf8')) : {};
  const berat = t => [...t].reduce((n, c) => n + (/[.?!]/.test(c) ? 5 : c === ',' ? 3 : 1), 0); let kal = '', J = null;
  const ms = q => { if (!STORY.kataCue) return q.ms ?? 0; if (!q.at) return q.geser || 0; const i = kal.indexOf((typeof q.at === "number" ? "" : q.at).toLowerCase()); if (i < 0) console.log('  KATA TIDAK ADA:', q.at, '|', kal.slice(0, 50)); if (J) return ukur(i) + (q.geser || 0); return berat(kal.slice(0, Math.max(0, i))) / berat(kal.replace(/[.?!"]+$/, '')) * (lama - 320) + (q.geser || 0); };
  const ukur = i => { const b = J.findIndex(([n]) => n > i); if (b < 0) return J[J.length - 1][1]; if (!b) return J[0][1]; const [a, x] = J[b - 1], [c, y] = J[b]; return x + (y - x) * (i - a) / Math.max(1, c - a); };
  let lama = 0;
  const V = [...CUE_VIS, 'pikir', 'ucap', 'stiker', 'dongak', 'latar', 'sisi', 'skorMini', 'hujanKertas', 'kilat', 'siluet', 'sorak', 'konfeti', 'gerak', 'lempar', 'airMata', 'gambar', 'hadap'].filter(k => k !== 'hadap');
  const vis = q => V.some(k => k in q) && !q.hapus && !('kw' in q && !q.kw);
  for (const ch of STORY.chapters) for (const mode of (ch.scenes.some(s => s.only === 'short') || ch.scenes.some(s => (s.steps || []).some(x => x.only === 'short')) ? ['long', 'short'] : ['long'])) {
    const ev = []; let t = 0, vo = 0, n = 0; lama = 0;
    const cues = (st, off) => (st.cues || []).filter(q => (STORY.kataCue && ms(q), vis(q))).forEach(q => ev.push([t + Math.max(0, ms(q) - off), Object.keys(q).find(k => V.includes(k))]));
    const jalan = st => {   // -> lama langkah (ms)
      if (st.only && st.only !== mode) return 0;
      if (st.together) return Math.max(0, ...st.together.map(jalan));
      if (st.caption) { n++; vo = t; kal = st.speak.toLowerCase(); J = man[st.vo] !== undefined && Array.isArray((STORY.waktuKata || {})[st.vo]) ? STORY.waktuKata[st.vo] : null; lama = man[st.vo] !== undefined ? man[st.vo] * 1000 + (STORY.kataCue ? 320 : 120) : kal.length * (STORY.tempo || 59) + 320; cues(st, 0); return Array.isArray(st.potong) ? ms({ at: st.potong[0], geser: st.potong[1] }) : st.potong ?? lama; }
      if (st.lanjut) { const off = t - vo; cues(st, off); return Math.max(0, (Array.isArray(st.potong) ? ms({ at: st.potong[0], geser: st.potong[1] }) : st.potong ?? lama) - off); }
      if (vis(st)) ev.push([t, Object.keys(st).find(k => V.includes(k))]);
      return st.wait ?? (st.camera || st.bigHook ? st.dur ?? 700 : 0);
    };
    for (const sc of ch.scenes) { if (sc.only && sc.only !== mode) continue; ev.push([t, 'adegan']); for (const st of sc.steps) t += jalan(st); t += sc.endPause ?? STORY.endPause ?? 500; }
    ev.push([t, 'akhir']); ev.sort((a, b) => a[0] - b[0]);
    let g = 0, di = ''; ev.forEach((e, i) => { if (i && e[0] - ev[i - 1][0] > g) { g = e[0] - ev[i - 1][0]; di = `${(ev[i - 1][0] / 1000).toFixed(1)}s ${ev[i - 1][1]} -> ${e[1]}`; } });
    const w = new Set(ev.map(e => Math.round(e[0] / 150))).size;
    console.log(`${ch.id.padEnd(6)} ${mode.padEnd(5)} ${(t / 1000).toFixed(1)}s  narasi: ${n}  perubahan visual: ${w} (tiap ${(t / 1000 / w).toFixed(1)}s)  jeda terlama: ${(g / 1000).toFixed(1)}s (${di})`);
  }
  process.exit(0);
}
const chapters = [{ id: 'intro', scenes: STORY.intro || [] }, ...STORY.chapters, { id: 'outro', scenes: STORY.outro || [] }];
let total = 0;
for (const ch of chapters) {
  let t = 0, last = 0, maxGap = 0, gapAt = '', events = 0, caps = 0;
  let lastC = 0, maxC = 0;   // versi dengan cue
  const hitC = at => { maxC = Math.max(maxC, at - lastC); lastC = Math.max(lastC, at); };
  for (const sc of ch.scenes) {
    t += 700; last = t; events++; // ganti adegan = peristiwa visual
    lastC = Math.max(lastC, t);
    for (const st of sc.steps) {
      const d = dur(st);
      if (isVis(st)) { const g = t - last; if (g > maxGap) { maxGap = g; gapAt = JSON.stringify(st).slice(0, 60); } last = t; events++; hitC(t); }
      cueTimes(st).sort((a, b) => a - b).forEach(c => hitC(t + c));
      if (st.caption || (st.together && st.together.some(s => s.caption))) caps++;
      t += d;
    }
  }
  const g = t - last; if (g > maxGap) { maxGap = g; gapAt = '(akhir bab)'; }
  hitC(t);
  total += t;
  console.log(`${ch.id.padEnd(6)} ${(t/1000).toFixed(0).padStart(3)}s  peristiwa visual: ${String(events).padStart(2)} (tiap ${(t/1000/events).toFixed(1)}s)  narasi: ${caps}  jeda visual terlama: ${(maxGap/1000).toFixed(1)}s (dg cue: ${(maxC/1000).toFixed(1)}s) sebelum ${gapAt}`);
}
console.log('TOTAL ≈', Math.floor(total/60000) + 'm' + Math.round(total/1000 % 60) + 's');
