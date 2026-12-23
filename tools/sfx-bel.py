#!/usr/bin/env python3
"""Bel sekolah (lonceng kuningan dipukul palu) lewat sintesis: tanpa rekaman, tanpa kredit.
   python3 tools/sfx-bel.py [keluaran.mp3]   (bawaan: audio/_shared/sfx/bel.mp3)
Nada = beberapa parsial lonceng yang tidak harmonis, tiap parsial sepasang (sedikit fals -> berdenyut), nada tinggi lebih cepat meluruh."""
import array, math, random, subprocess, sys
SR, LAMA, F0 = 44100, 3.0, 640.0
#        rasio   keras  t60 (detik)
PARSIAL = [(0.50, 0.34, 4.2), (1.00, 0.85, 4.0), (1.19, 0.60, 3.2), (1.50, 0.30, 2.2), (2.00, 1.00, 2.6),
           (2.52, 0.42, 1.4), (3.01, 0.40, 1.0), (4.16, 0.32, 0.6), (5.43, 0.24, 0.35), (6.80, 0.16, 0.2)]
random.seed(7)
n = int(SR * LAMA); s = [0.0] * n
for r, a, t60 in PARSIAL:
    k = 6.91 / t60
    for d, p in ((-0.0011, random.random() * 6.28), (0.0011, random.random() * 6.28)):
        w = 2 * math.pi * F0 * r * (1 + d) / SR
        for i in range(n): s[i] += 0.5 * a * math.exp(-k * i / SR) * math.sin(w * i + p)
for i in range(int(SR * 0.018)): s[i] += random.uniform(-1, 1) * 1.1 * math.exp(-i / (SR * 0.0028))          # ketukan palu
for i in range(int(SR * 0.0015)): s[i] *= i / (SR * 0.0015)
e = int(SR * 0.7)
for i in range(e): s[n - 1 - i] *= i / e
m = max(map(abs, s)); pcm = array.array('h', (int(v / m * 0.8 * 32767) for v in s))
out = sys.argv[1] if len(sys.argv) > 1 else 'audio/_shared/sfx/bel.mp3'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '128k', out], input=pcm.tobytes(), check=True)
print('->', out)
