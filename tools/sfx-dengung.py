#!/usr/bin/env python3
"""Dengung sepi: sisa getar bel sekolah + angin pelan, lewat sintesis (tanpa rekaman, tanpa kredit).
   python3 tools/sfx-dengung.py [folder]   (bawaan: audio/_shared/sfx -> dengung.mp3, 6 detik, muncul dan hilang perlahan)"""
import array, math, random, subprocess, sys
SR = 44100; OUT = sys.argv[1] if len(sys.argv) > 1 else 'audio/_shared/sfx'; N = SR * 6
random.seed(9); a = b = 0.0; s = []
for i in range(N):
    t = i / SR; a += (random.uniform(-1, 1) - a) * 0.035; b += (a - b) * 0.05                       # angin = derau yang dihaluskan dua kali
    angin = b * (5 + 2.5 * math.sin(2 * math.pi * 0.31 * t))
    bel = sum(g * math.sin(2 * math.pi * f * t) for f, g in ((392, 0.5), (394.2, 0.5), (787, 0.18), (1181, 0.07))) * math.exp(-t * 0.55)   # dua nada berdekatan = berdenyut
    s.append((angin + 0.55 * bel) * min(1, t / 0.6) * min(1, (6 - t) / 0.8))
m = max(map(abs, s)); pcm = array.array('h', (int(v / m * 0.5 * 32767) for v in s))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', f'{OUT}/dengung.mp3'], input=pcm.tobytes(), check=True); print('->', f'{OUT}/dengung.mp3')
