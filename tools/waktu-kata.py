#!/usr/bin/env python3
"""Jangkar waktu kata untuk STORY.kataCue: python3 tools/waktu-kata.py audio/<nama> -> baris JS WAKTU_KATA.
Tiap kalimat = [[indeks huruf di teks ucapan, ms di audio jadi], ...]: awal dan akhir tiap penggal ucapan.
Sumber: penggal.json (awal penggal di berkas raw) yang dirapatkan ke jeda hening berkas jadi (silencedetect)."""
import json, re, subprocess, sys, difflib, fnmatch, os
d = sys.argv[1]; lihat = '--lihat' in sys.argv
P = json.load(open(f'{d}/penggal.json'))['penggal']; L = dict(json.load(open(f'{d}/lines.json'))); M = json.load(open(f'{d}/manifest.json'))
aturan = [l.split() for l in open(f'{d}/speeds.txt')] if os.path.exists(f'{d}/speeds.txt') else []
def laju(i):
    v = 1.2
    for a in aturan:
        if len(a) > 1 and not a[0].startswith('#') and fnmatch.fnmatch(i, a[0]): v = float(a[1])
    return v
def hening(f, db, mn):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', f'silencedetect=noise={db}dB:d={mn}', '-f', 'null', '-'], capture_output=True, text=True).stderr
    a = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', e)]; b = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]
    return list(zip(a, b))
KEC = {'hp': 'hape', 'ojk': 'ojeka', 'vip': 'veipe', 'wifi': 'waifai'}
hrf = lambda s: re.sub('[^a-z]', '', re.sub(r'\b(hp|ojk|vip|wifi)\b', lambda m: KEC[m[1]], s.lower()))
out = {}
for i, t in L.items():
    t = t.lower(); v = laju(i); raw = hening(f'{d}/raw/{i}.mp3', -45, 0.02); awal = raw[0][1] if raw and raw[0][0] <= 0.02 else 0
    H = [(a * 1000, b * 1000) for a, b in hening(f'{d}/{i}.mp3', -34, 0.09)]; dur = M[i] * 1000
    akhir = H[-1][0] if H and H[-1][1] > dur - 60 else dur
    pg = [(s, hrf(x)) for s, x in P[i] if hrf(x)]; gab = ''.join(x for _, x in pg)
    pos = [k for k, c in enumerate(t) if 'a' <= c <= 'z']; polos = ''.join(t[k] for k in pos)
    blok = difflib.SequenceMatcher(None, gab, polos, autojunk=False).get_matching_blocks()
    def ke(n):
        for b in blok:
            if b.a <= n < b.a + b.size: return b.b + n - b.a
        q = [b for b in blok if b.a >= n]; return max(0, q[0].b - (q[0].a - n)) if q else len(polos) - 1
    A = [[0, max(0, H[0][1] if H and H[0][0] < 20 else 0)]]; n = 0; kata = [m.start() for m in re.finditer(r'[a-z]+', t)]
    for k, (s, x) in enumerate(pg):
        if k:
            c = min(kata, key=lambda w: abs(w - pos[min(ke(n), len(pos) - 1)])); ms = (s - awal + 0.05) / v * 1000
            dekat = [h for h in H if h[0] > 30 and h[1] < dur - 80 and abs(h[1] - ms) < 420]
            if dekat:
                h = min(dekat, key=lambda h: abs(h[1] - ms)); hab = len(t[:c].rstrip(' ,.?!"'))
                if hab > A[-1][0] and h[0] > A[-1][1]: A.append([hab, h[0]])
                ms = h[1]
            if c > A[-1][0] - 1 and ms >= A[-1][1]: A.append([c, ms])
        n += len(x)
    hab = len(t.rstrip(' ,.?!"'))
    if A[-1][0] < hab: A.append([hab, akhir])
    out[i] = [[a, round(b)] for a, b in A]
    if lihat: print(i, ' '.join(f'[{b/1000:.2f}]{t[a:a+14]!r}' for a, b in out[i]))
if not lihat: print('{\n' + '\n'.join(f"  '{i}': {json.dumps(a, separators=(',', ':'))}," for i, a in out.items()) + '\n}')
