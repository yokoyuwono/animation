/* node alat/audio.cjs   -> membuat efek suara gratis (sintesis) dan audio/durasi.js dari audio/<id baris>.mp3
   Waktu kata yang diukur boleh ditulis di audio/kata.json: {"a1":{"berhenti":3.42}} */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const A = path.join(__dirname, '../audio'), R = 44100; fs.mkdirSync(A + '/efek', { recursive: true });
function wav(nama, dur, f) {
  const p = A + '/efek/' + nama + '.wav'; if (fs.existsSync(p)) return;
  const n = Math.round(dur * R), b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, f(i / R, i / n) * Math.min(1, (n - i) / 200))) * 30000), 44 + i * 2); fs.writeFileSync(p, b);
}
const sin = (f, t) => Math.sin(2 * Math.PI * f * t), kotak = (f, t) => sin(f, t) > 0 ? .5 : -.5; let r = 1; const desis = () => (r = r * 16807 % 2147483647) / 1073741823 - 1;
wav('pop', .12, (t, p) => sin(420 + 700 * p, t) * (1 - p) * .6);
wav('tick', .06, (t, p) => kotak(1500, t) * (1 - p) ** 3 * .6);
wav('stamp', .3, (t, p) => (sin(95 - 45 * p, t) * .9 + desis() * .5 * (1 - p) ** 8) * (1 - p) ** 2);
wav('success', .5, (t, p) => kotak([523, 659, 784, 1047][Math.min(3, Math.floor(t / .09))], t) * (1 - p) * .5);
wav('sapu', .25, (t, p) => desis() * Math.sin(Math.PI * p) * .35);
const kata = fs.existsSync(A + '/kata.json') ? JSON.parse(fs.readFileSync(A + '/kata.json')) : {}, D = {};
for (const f of fs.readdirSync(A).filter(f => f.endsWith('.mp3'))) { const id = f.slice(0, -4); D[id] = { dur: +(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(A, f)])).toFixed(3), ...(kata[id] && { kata: kata[id] }) }; }
fs.writeFileSync(A + '/durasi.js', 'window.DURASI = ' + JSON.stringify(D, null, 1) + ';\n'); console.log('efek siap;', Object.keys(D).length, 'suara narasi');
