#!/usr/bin/env python3
"""Cek ucapan VO lewat fal.ai (fal-ai/whisper, saldo fal): python3 tools/cek-suara-fal.py audio/<nama> <id...>
Menampilkan transkripsi dan waktu tiap kata; kunci disuntik proxy seperti tools/tts-fal.py."""
import base64, json, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
d, ids = sys.argv[1], sys.argv[2:]
def cek(i):
    b = base64.b64encode(open(f'{d}/{i}.mp3', 'rb').read()).decode()
    body = {'audio_url': 'data:audio/mpeg;base64,' + b, 'task': 'transcribe', 'language': 'id', 'chunk_level': 'word'}
    r = urllib.request.Request('https://fal.run/fal-ai/whisper', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
    try: o = json.load(urllib.request.urlopen(r, timeout=90))
    except urllib.error.HTTPError as e: return f'{i} GALAT {e.code} {e.read().decode()[:200]}'
    return f"{i}: {o['text'].strip()}\n   " + ' '.join(f"{c['text'].strip()}@{c['timestamp'][0]}" for c in o.get('chunks', []))
with ThreadPoolExecutor(3) as p: print('\n'.join(p.map(cek, ids)))
