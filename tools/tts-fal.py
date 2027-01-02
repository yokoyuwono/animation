#!/usr/bin/env python3
"""Suara narasi lewat fal.ai (saldo fal; kunci = network secret host fal.run, header Authorization: Key ...).

  python3 tools/tts-fal.py <model> <suara> <out-dir> <lines.json> [--lang id]
    model: xai        -> xai/tts/v1 (suara: eve, ara, rex, sal, leo; tag [pause] [laugh] [sigh])
           el-v4      -> fal-ai/elevenlabs/tts/eleven-v4 (suara: voice_id, mis. Fikri uzkxbhFCx9Ni2LANf1zB)
           el-v3      -> fal-ai/elevenlabs/tts/eleven-v3
           el-turbo   -> fal-ai/elevenlabs/tts/turbo-v2.5
           gemini     -> fal-ai/gemini-tts (suara Gemini: Charon, Orus, Iapetus, ...)
    --gaya "..." (khusus gemini) = arahan gaya bicara, tidak ikut dibacakan
    lines.json = [["n1-1", "teks ucapan"], ...]  -> <out-dir>/<id>.mp3 per kalimat
"""
import json, os, subprocess, sys, time, urllib.request

ENDPOINT = {
    'xai': 'xai/tts/v1',
    'el-v4': 'fal-ai/elevenlabs/tts/eleven-v4',
    'el-v3': 'fal-ai/elevenlabs/tts/eleven-v3',
    'el-turbo': 'fal-ai/elevenlabs/tts/turbo-v2.5',
    'gemini': 'fal-ai/gemini-tts',
}

args = sys.argv[1:]
lang = 'id'
if '--lang' in args:
    i = args.index('--lang'); lang = args[i + 1]; del args[i:i + 2]
gaya = ''
if '--gaya' in args:
    i = args.index('--gaya'); gaya = args[i + 1]; del args[i:i + 2]
model, voice, out_dir, lines_file = args
os.makedirs(out_dir, exist_ok=True)
lines = json.load(open(lines_file))


def call(text):
    body = {'prompt': text, 'voice': voice} if model == 'gemini' else {'text': text, 'voice': voice}
    if model == 'gemini' and gaya:
        body['style_instructions'] = gaya
    if model == 'xai':
        body['language'] = lang
    req = urllib.request.Request(f'https://fal.run/{ENDPOINT[model]}', data=json.dumps(body).encode(),
                                 headers={'Content-Type': 'application/json'})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                return json.load(r)['audio']['url']
        except Exception as e:  # coba lagi untuk gangguan sementara
            if attempt == 3:
                raise
            print(f'   gagal ({e}), coba lagi', flush=True)
            time.sleep(5 * (attempt + 1))


for id_, text in lines:
    url = call(text)
    tmp = os.path.join(out_dir, f'.{id_}.tmp')
    urllib.request.urlretrieve(url, tmp)
    # samakan format dengan VO lain (mp3 44,1 kHz mono 128k)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-ar', '44100', '-ac', '1', '-b:a', '128k',
                    os.path.join(out_dir, f'{id_}.mp3')], check=True)
    os.remove(tmp)
    print('->', id_, flush=True)
