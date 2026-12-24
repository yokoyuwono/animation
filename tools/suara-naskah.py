#!/usr/bin/env python3
"""Suara multi-tokoh lewat Gemini TTS, langsung dari stories/<nama>.naskah.md.

  python3 tools/suara-naskah.py buat <nama> [id ...]   -> audio/<nama>/raw/<id>.mp3 (yang sudah ada dilewati; id disebut = dibuat ulang)
  python3 tools/suara-naskah.py cek  <nama> [id ...]   -> transkripsi, tampilkan baris yang tidak cocok
  python3 tools/suara-naskah.py tempo <nama>           -> tulis audio/<nama>/speeds.txt untuk tools/process-vo.sh

Suara per tokoh: audio/<nama>/suara.json  {"NARATOR": {"suara": "Charon", "tempo": 1.2, "nada": 1}, ..., "tempo_khusus": {"j10-*": 1.15}}
Kunci disuntik proxy (host generativelanguage.googleapis.com). Di sesi cloud: SSL_CERT_FILE=/root/.ccr/ca-bundle.crt
Penanda emosi cukup satu-dua kata dalam [ ]; kalimat arahan panjang ikut terbaca.
"""
import base64, difflib, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
API = 'https://generativelanguage.googleapis.com/v1beta/models/'
TTS, STT = os.environ.get('MODEL_TTS', 'gemini-3.8-flash-tts'), 'gemini-3.5-flash-lite'  # batas 100 permintaan/hari per model TTS

def post(model, body):
    for _ in range(8):
        try:
            r = urllib.request.Request(API + model + ':generateContent', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
            return json.load(urllib.request.urlopen(r, timeout=90))
        except urllib.error.HTTPError as e:
            t = e.read().decode()
            if e.code != 429 and e.code < 500: raise RuntimeError(f'{e.code} {t[:300]}')
            m = re.search(r'"retryDelay":\s*"(\d+)', t); w = int(m.group(1)) if m else 15
            q = re.search(r'"quotaId":\s*"([^"]+)', t)
            print('  tunggu', e.code, w, q.group(1) if q else '', flush=True)
            if w > 300: raise RuntimeError(f'kuota habis: {t[:300]}')
            time.sleep(w + 1)
        except (OSError, ValueError) as e:
            print('  ulang', e, flush=True); time.sleep(4)
    raise RuntimeError('gagal setelah 8 percobaan')

def baris(nama):
    out, cur = [], None
    for l in open(f'stories/{nama}.naskah.md', encoding='utf8'):
        m = re.match(r'\*\*([a-z]+\d*-\w+) · ([A-Z ]+?)(?: \((long|short)\))?\*\*', l)
        if m: cur = m.groups()
        elif l.startswith('UCAP:') and cur:
            out.append((cur[0], cur[1], cur[2] or '', l[5:].strip())); cur = None
    return out

def buat(nama, x, cfg):
    id, tokoh, _, teks = x; v = cfg[tokoh]; dst = f'audio/{nama}/raw/{id}.mp3'
    for _ in range(4):
        d = post(TTS, {'contents': [{'parts': [{'text': teks}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': v['suara']}}}}})
        p = [q['inlineData'] for q in ((d.get('candidates') or [{}])[0].get('content') or {}).get('parts', []) if 'inlineData' in q]
        if p: break
        time.sleep(2)
    else: raise RuntimeError('tanpa audio')
    with tempfile.NamedTemporaryFile() as t:
        t.write(base64.b64decode(p[0]['data'])); t.flush()
        src = ['-i', t.name] if 'wav' in p[0].get('mimeType', '') else ['-f', 's16le', '-ar', '24000', '-ac', '1', '-i', t.name]
        nada = v.get('nada', 1); af = ['-af', f'rubberband=pitch={nada}:formant=shifted'] if nada != 1 else []
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', *src, *af, '-ar', '44100', '-ac', '1', '-b:a', '160k', dst + '.tmp.mp3'], check=True)
    os.replace(dst + '.tmp.mp3', dst); return id

norm = lambda s: re.sub(r'[^a-z]', '', re.sub(r'\[[^]]*\]', '', s.lower().replace('hp', 'ha pe').replace('igd', 'i ge de')))
def cek(nama, x):
    id, _, _, teks = x
    b = base64.b64encode(open(f'audio/{nama}/raw/{id}.mp3', 'rb').read()).decode()
    d = post(STT, {'contents': [{'parts': [{'inlineData': {'mimeType': 'audio/mp3', 'data': b}}, {'text': 'Transkripsikan persis semua kata yang terdengar dalam bahasa Indonesia. Tulis semua angka dengan huruf (mis. dua ratus ribu), jangan pakai angka. Hanya transkripnya.'}]}]})
    h = ''.join(q.get('text', '') for q in d['candidates'][0]['content']['parts']).strip()
    return difflib.SequenceMatcher(None, norm(teks), norm(h), autojunk=False).ratio(), id, teks, h

if __name__ == '__main__':
    mode, nama, pilih = sys.argv[1], sys.argv[2], sys.argv[3:]
    cfg = json.load(open(f'audio/{nama}/suara.json', encoding='utf8')); L = baris(nama)
    os.makedirs(f'audio/{nama}/raw', exist_ok=True)
    if mode == 'tempo':
        with open(f'audio/{nama}/speeds.txt', 'w') as f:
            for id, tokoh, *_ in L: f.write(f"{id} {cfg[tokoh]['tempo']}\n")
            for k, v in cfg.get('tempo_khusus', {}).items(): f.write(f'{k} {v}\n')
        sys.exit()
    ada = lambda id: os.path.exists(f'audio/{nama}/raw/{id}.mp3')
    kerja = [x for x in L if (x[0] in pilih if pilih else (not ada(x[0]) if mode == 'buat' else ada(x[0])))]
    print(len(L), 'baris,', len(kerja), 'dikerjakan', flush=True); hasil, galat = [], 0
    with ThreadPoolExecutor(6) as p:
        for f in [p.submit(buat, nama, x, cfg) if mode == 'buat' else p.submit(cek, nama, x) for x in kerja]:
            try:
                r = f.result(); hasil.append(r)
                if mode == 'buat': print(r, end=' ', flush=True)
            except Exception as e: galat += 1; print('GALAT', e, flush=True)
    if mode == 'cek':
        for r, id, t, h in sorted(hasil):
            if r < 0.97: print(f'{r:.2f} {id}\n   naskah : {t}\n   dengar : {h}')
    print('\nselesai', len(hasil), 'galat', galat)
