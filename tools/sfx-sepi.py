#!/usr/bin/env python3
"""Sepi malam: angin sangat pelan + satu-dua jangkrik jauh, lewat sintesis (tanpa rekaman, tanpa kredit).
   python3 tools/sfx-sepi.py [folder]   (bawaan: audio/_shared/sfx -> sepi.mp3, 4,3 detik, masuk dan keluar perlahan)"""
import array, math, random, subprocess, sys
SR = 44100; OUT = sys.argv[1] if len(sys.argv) > 1 else 'audio/_shared/sfx'; D = 4.3; N = int(SR * D)
random.seed(4); a = b = 0.0; s = []
for i in range(N):
    t = i / SR; a += (random.uniform(-1, 1) - a) * 0.06; b += (a - b) * 0.08                        # angin = derau yang dihaluskan dua kali
    angin = b * (4 + 1.6 * math.sin(2 * math.pi * 0.27 * t + 1))
    krik = 0.0
    for mulai in (0.9, 1.75, 2.75):                                                                  # tiap "krik" = empat denyut pendek
        u = t - mulai
        if 0 <= u < 0.32: krik += math.sin(2 * math.pi * 4150 * t) * max(0, math.sin(2 * math.pi * 12.5 * u)) ** 2
    s.append((angin + 0.10 * krik) * math.sin(math.pi / 2 * min(1, t / 1.1)) ** 2 * math.sin(math.pi / 2 * min(1, (D - t) / 1.5)) ** 2)
r = math.sqrt(sum(v * v for v in s) / N); pcm = array.array('h', (int(max(-1, min(1, v / r * 0.1)) * 32767) for v in s))   # rata-rata -20 dBFS
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', f'{OUT}/sepi.mp3'], input=pcm.tobytes(), check=True); print('->', f'{OUT}/sepi.mp3')
