// Suara narasi lewat Gemini TTS (Google AI Studio): alternatif gratis untuk ElevenLabs, dengan kuota harian terbatas.
//
//   node tools/tts-gemini.js --list                                  -> model TTS yang tersedia (bawaan: gemini-3.8-flash-tts)
//   node tools/tts-gemini.js <suara> <out-dir> <lines.json> [--model m] [--style "..."]
//        suara: Charon, Algieba, Sadaltager, Iapetus, Orus, ... (30 suara bawaan)
//        lines.json = [["k-08", "teks ucapan"], ...]  -> <out-dir>/<id>.mp3 per kalimat
//
// Kunci: network secret di environment (host generativelanguage.googleapis.com, header x-goog-api-key)
// atau variabel GEMINI_API_KEY. Di sesi cloud, jalankan dengan NODE_USE_ENV_PROXY=1. Butuh ffmpeg (PCM 24 kHz -> MP3).
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const API = 'https://generativelanguage.googleapis.com/v1beta';
const headers = { 'Content-Type': 'application/json', ...(process.env.GEMINI_API_KEY ? { 'x-goog-api-key': process.env.GEMINI_API_KEY } : {}) };
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args.splice(i, 2)[1] : d; };
const MODEL = opt('--model', 'gemini-3.8-flash-tts');
const STYLE = opt('--style', ''); // instruksi gaya bisa ikut terbaca; kosong = teks saja
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function synth(voice, text) {
  for (let i = 0; i < 6; i++) {
    const r = await fetch(`${API}/models/${MODEL}:generateContent`, { method: 'POST', headers, signal: AbortSignal.timeout(60000), body: JSON.stringify({
      contents: [{ parts: [{ text: STYLE ? `${STYLE}\n${text}` : text }] }],
      generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
    }) });
    if (r.ok) {
      const part = (await r.json()).candidates?.[0]?.content?.parts?.find(p => p.inlineData);
      if (part) return { buf: Buffer.from(part.inlineData.data, 'base64'), wav: /wav/i.test(part.inlineData.mimeType || '') };
    } else if (r.status !== 429 && r.status < 500) {
      throw new Error(`${r.status} ${await r.text()}`);
    } else {
      const body = await r.text();
      const wait = Number((body.match(/"retryDelay":\s*"(\d+)/) || [])[1] || 20);
      console.log(`   ${r.status}, coba lagi dalam ${wait} dtk`);
      await sleep(wait * 1000 + 500);
      continue;
    }
    await sleep(3000); // jawaban tanpa audio: coba sekali lagi
  }
  throw new Error('gagal setelah 6 percobaan');
}

(async () => {
  const [a, outDir, linesFile] = args;
  if (a === '--list') {
    const r = await fetch(`${API}/models?pageSize=200`, { headers });
    if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
    (await r.json()).models.filter(m => /tts/i.test(m.name)).forEach(m => console.log(m.name.replace('models/', '')));
    return;
  }
  const lines = JSON.parse(fs.readFileSync(linesFile, 'utf8'));
  fs.mkdirSync(outDir, { recursive: true });
  const tmp = path.join(os.tmpdir(), `gemini-tts-${process.pid}.bin`);
  for (const [id, text] of lines) {
    const { buf, wav } = await synth(a, text);
    fs.writeFileSync(tmp, buf);
    // Gemini kadang mengirim WAV (berheader), kadang PCM mentah 24 kHz. Salah baca = bunyi kresek.
    const input = wav ? ['-i', tmp] : ['-f', 's16le', '-ar', '24000', '-ac', '1', '-i', tmp];
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...input, '-ar', '44100', '-b:a', '128k', path.join(outDir, `${id}.mp3`)]);
    console.log('->', id);
  }
  fs.rmSync(tmp, { force: true });
})().catch(e => { console.error(e.message); process.exit(1); });
