// Suara narasi lewat Google Cloud Text-to-Speech (pembanding / alternatif ElevenLabs).
//
//   node tools/tts-google.js --list                          -> daftar suara id-ID
//   node tools/tts-google.js <voice> <out-dir> <lines.json>  -> <out-dir>/<id>.mp3 per kalimat
//        lines.json = [["k-08", "teks ucapan"], ...]
//
// Kunci API: network secret environment (host texttospeech.googleapis.com, header X-Goog-Api-Key)
// atau variabel GOOGLE_TTS_KEY. Jalankan dengan NODE_USE_ENV_PROXY=1 di sesi cloud.
const fs = require('fs');
const path = require('path');
const API = 'https://texttospeech.googleapis.com/v1';
const headers = { 'Content-Type': 'application/json', ...(process.env.GOOGLE_TTS_KEY ? { 'X-Goog-Api-Key': process.env.GOOGLE_TTS_KEY } : {}) };

(async () => {
  const [a, outDir, linesFile] = process.argv.slice(2);
  if (a === '--list') {
    const r = await fetch(`${API}/voices?languageCode=id-ID`, { headers });
    if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
    (await r.json()).voices.forEach(v => console.log(v.name.padEnd(32), v.ssmlGender));
    return;
  }
  const lines = JSON.parse(fs.readFileSync(linesFile, 'utf8'));
  fs.mkdirSync(outDir, { recursive: true });
  for (const [id, text] of lines) {
    const r = await fetch(`${API}/text:synthesize`, { method: 'POST', headers,
      body: JSON.stringify({ input: { text }, voice: { languageCode: 'id-ID', name: a }, audioConfig: { audioEncoding: 'MP3', sampleRateHertz: 44100 } }) });
    if (!r.ok) throw new Error(`${id}: ${r.status} ${await r.text()}`);
    fs.writeFileSync(path.join(outDir, `${id}.mp3`), Buffer.from((await r.json()).audioContent, 'base64'));
    console.log('->', id);
  }
})().catch(e => { console.error(e.message); process.exit(1); });
