#!/usr/bin/env python3
"""Unggah hasil render ke Cloudflare R2 (bucket pixel-movie).

  python3 tools/r2.py put renders/a.mp4 [renders/shorts/b.mp4 ...]   -> unggah (dilewati bila ukuran & MD5 sama)
  python3 tools/r2.py ls [awalan]                                   -> daftar isi bucket
  python3 tools/r2.py link [awalan]                                 -> link publik (siapa pun yang punya link bisa membuka)

Nama objek = jalur file tanpa "renders/". Batas 300 MB per file (REST API).
Kunci: network secret environment untuk api.cloudflare.com (disisipkan proxy, tidak ada di kode).
"""
import hashlib, json, mimetypes, os, subprocess, sys, urllib.parse
from concurrent.futures import ThreadPoolExecutor

ACC = os.environ.get('R2_ACCOUNT', '3cd730446f523e2a242904e564f6a0c7')
BUCKET = os.environ.get('R2_BUCKET', 'pixel-movie')
PUBLIK = 'https://video.penguinarmy.my.id'
API = f'https://api.cloudflare.com/client/v4/accounts/{ACC}/r2/buckets/{BUCKET}/objects'

def curl(*a):
    r = subprocess.run(['curl', '-sS', '--retry', '3', '--max-time', '900', *a], capture_output=True, text=True)
    if r.returncode: raise RuntimeError(r.stderr.strip()[-300:])
    d = json.loads(r.stdout)
    if not d.get('success'): raise RuntimeError(json.dumps(d.get('errors'))[:300])
    return d

def ls(prefix=''):
    out, cur = [], ''
    while True:
        d = curl(f'{API}?per_page=1000&prefix={urllib.parse.quote(prefix)}' + (f'&cursor={urllib.parse.quote(cur)}' if cur else ''))
        out += d['result']; info = d.get('result_info') or {}; cur = info.get('cursor') or ''
        if not cur or not info.get('is_truncated', True): return out

def put(f, ada):
    key = os.path.relpath(f, 'renders') if os.path.abspath(f).startswith(os.path.abspath('renders') + os.sep) else os.path.basename(f)
    size = os.path.getsize(f)
    if size > 300e6: return key, 'GAGAL: lebih dari 300 MB'
    md5 = hashlib.md5(open(f, 'rb').read()).hexdigest()
    if ada.get(key) == (size, md5): return key, 'sudah ada'
    try:
        d = curl('-X', 'PUT', '-H', f'Content-Type: {mimetypes.guess_type(f)[0] or "application/octet-stream"}', '-T', f, f'{API}/{urllib.parse.quote(key)}')
    except RuntimeError as e: return key, f'GAGAL: {e}'
    return key, 'ok' if d['result'].get('etag', '').strip('"') == md5 else f'GAGAL: isi berbeda {d["result"]}'

def main():
    cmd, args = (sys.argv[1:2] or [''])[0], sys.argv[2:]
    if cmd == 'ls':
        L = ls(*args[:1])
        for o in L: print(f"{int(o['size'])/1e6:8.1f} MB  {o['key']}")
        print(len(L), 'file,', round(sum(int(o['size']) for o in L)/1e9, 2), 'GB')
    elif cmd == 'link':
        for o in ls(*args[:1]): print(f"{PUBLIK}/{urllib.parse.quote(o['key'])}?v={o.get('etag', '').strip(chr(34))[:6]}")   # ?v= berubah saat isi berubah: Cloudflare & browser menyimpan versi lama 4 jam
    elif cmd == 'put':
        ada = {o['key']: (int(o['size']), o.get('etag', '').strip('"')) for o in ls()}
        bad = 0
        with ThreadPoolExecutor(3) as p:
            for k, s in p.map(lambda f: put(f, ada), args): print(s, k, flush=True); bad += s.startswith('GAGAL')
        sys.exit(1 if bad else 0)
    else: sys.exit(__doc__)

if __name__ == '__main__':
    try: main()
    except RuntimeError as e: sys.exit(f'R2: {e}')
