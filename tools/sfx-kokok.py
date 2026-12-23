#!/usr/bin/env python3
"""Kokok ayam jago dan dering weker lewat sintesis: tanpa rekaman, tanpa kredit.
   python3 tools/sfx-kokok.py [folder]   (bawaan: audio/_shared/sfx -> kokok.mp3, weker.mp3)
Kokok = gelombang serak (banyak harmonik) melewati tiga puncak bunyi paruh; nada "ku-ku-ru-YUUUK" naik lalu melorot di akhir (lucu)."""
import array, math, random, subprocess, sys
SR = 44100; OUT = sys.argv[1] if len(sys.argv) > 1 else 'audio/_shared/sfx'
random.seed(5)
# suku: mulai, lama, titik nada [(bagian, Hz)], keras, geser puncak (paruh menutup 0 .. terbuka 1)
SUKU = [(0.00, 0.13, [(0, 430), (0.5, 540), (1, 470)], 0.60, 0.15), (0.17, 0.11, [(0, 500), (0.5, 620), (1, 560)], 0.68, 0.25),
        (0.31, 0.15, [(0, 600), (0.6, 760), (1, 720)], 0.80, 0.45),
        (0.47, 0.86, [(0, 740), (0.12, 1010), (0.45, 1040), (0.62, 960), (0.80, 720), (0.93, 520), (1, 430)], 1.0, 1.0)]
def di(pts, u):
    for (a, x), (b, y) in zip(pts, pts[1:]):
        if u <= b: k = (u - a) / (b - a); k = k * k * (3 - 2 * k); return x + (y - x) * k
    return pts[-1][1]
def tulis(nama, s, puncak):
    m = max(map(abs, s)); pcm = array.array('h', (int(v / m * puncak * 32767) for v in s))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '128k', f'{OUT}/{nama}.mp3'], input=pcm.tobytes(), check=True); print('->', f'{OUT}/{nama}.mp3')
s = [0.0] * int(SR * 1.42)
for t0, lama, nada, keras, buka in SUKU:
    n = int(lama * SR); i0 = int(t0 * SR); fasa = 0.0; serak = 0.0
    for i in range(n):
        u = i / n; t = i / SR; serak += (random.uniform(-1, 1) - serak) * 0.02
        f = di(nada, u) * (1 + 0.012 * math.sin(2 * math.pi * 27 * t) * min(1, u * 3) + 0.05 * serak); fasa += f / SR
        env = min(1, i / (SR * 0.012)) * min(1, (n - i) / (SR * (0.10 if lama > 0.5 else 0.03))) * (1 - 0.25 * u)
        F1, F2, F3 = 900 + 450 * buka, 2000 + 500 * buka, 3700; v = 0.0
        for h in range(1, 12):
            q = h * f
            if q > 9000: break
            g = math.exp(-((q - F1) / 480) ** 2) + 0.75 * math.exp(-((q - F2) / 620) ** 2) + 0.35 * math.exp(-((q - F3) / 800) ** 2) + 0.12 / h
            v += g * math.sin(2 * math.pi * h * fasa)
        v += random.uniform(-1, 1) * 0.10 * buka
        s[i0 + i] += v * env * keras * (1 - 0.28 * (0.5 + 0.5 * math.sin(2 * math.pi * 58 * t)))           # getar pita suara
tulis('kokok', s, 0.8)
w = [0.0] * int(SR * 0.75)                                                                                # weker: dua lonceng kecil dipukul bergantian
for k in range(16):
    f0, i0 = (2150, 2480)[k % 2], int(k * 0.042 * SR)
    for i in range(min(len(w) - i0, int(SR * 0.16))): t = i / SR; w[i0 + i] += math.exp(-t * 30) * (math.sin(2 * math.pi * f0 * t) + 0.5 * math.sin(2 * math.pi * f0 * 2.41 * t) * math.exp(-t * 30))
tulis('weker', w, 0.55)
