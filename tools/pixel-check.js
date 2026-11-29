// Cek "mixel" (ukuran piksel campur) di satu cerita.
//   node tools/pixel-check.js stories/<nama>.js
// Ukuran 1 piksel sprite di layar = S (5) x scale. Idealnya SEMUA = 5 (scale 1).
//  - "bulat ≠5"  : piksel lebih besar/kecil dari dunia -> terlihat campur (mixel)
//  - "pecahan"   : 5 x scale bukan bilangan bulat -> lebar piksel tidak rata (3-2-3-2...)
const fs = require('fs');
const path = require('path');
const file = process.argv[2];
if (!file) { console.error('pakai: node tools/pixel-check.js stories/<nama>.js'); process.exit(1); }
const root = path.join(__dirname, '..');
const S = 5;

// muat sprite + naskah persis urutan index.html
const order = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="(src\/sprites[^"]*\.js)"/g)].map(m => m[1]);
const src = order.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join(';\n') + ';\n' +
  fs.readFileSync(path.resolve(file), 'utf8') + ';\nmodule.exports = STORY;';
const m = { exports: {} };
const fake = { location: { hash: '', search: '' }, addEventListener() {} };
new Function('module', 'window', 'document', src)(m, fake, { createElement: () => ({ getContext: () => ({}) }) });
const STORY = m.exports;

const found = new Map();   // "sprite|scale" -> {sprite, scale, n, where}
const add = (sprite, scale, where) => {
  const k = `${sprite}|${scale}`;
  if (!found.has(k)) found.set(k, { sprite, scale, n: 0, where });
  found.get(k).n++;
};
const seen = new Set();
(function walk(o, where) {
  if (!o || typeof o !== 'object' || seen.has(o)) return;
  seen.add(o);
  if (Array.isArray(o)) return o.forEach(x => walk(x, where));
  const here = o.id && typeof o.id === 'string' && !o.sprite ? o.id : where;
  if (typeof o.sprite === 'string') add(o.sprite, o.scale ?? 1, here);
  if (o.walkers && typeof o.walkers === 'object') add('(warga jalan)', o.walkers.scale ?? 0.5, here);
  for (const [k, v] of Object.entries(o)) if (k !== 'walkers' || typeof v === 'object') walk(v, here);
})(STORY, 'cerita');

const rows = [...found.values()].map(r => {
  const px = +(S * r.scale).toFixed(3);
  const kind = px === S ? 'ok' : Number.isInteger(px) ? 'bulat ≠5' : 'pecahan';
  return { ...r, px, kind };
}).sort((a, b) => (a.kind === 'ok') - (b.kind === 'ok') || a.sprite.localeCompare(b.sprite));

const bad = rows.filter(r => r.kind !== 'ok');
console.log(`${path.basename(file)}: ${rows.length} kombinasi sprite/skala, ${bad.length} bermasalah\n`);
if (bad.length) {
  console.log('ukuran  jenis      jumlah  sprite (scale) — bab/adegan pertama');
  bad.forEach(r => console.log(`${String(r.px).padEnd(7)} ${r.kind.padEnd(10)} ${String(r.n).padStart(5)}   ${r.sprite} (${r.scale}) — ${r.where}`));
  console.log('\nSaran: gambar ulang sprite di ukuran yang dibutuhkan lalu pakai scale 1 (lihat .claude/skills/pixel-art/SKILL.md).');
}
