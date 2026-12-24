#!/usr/bin/env python3
"""Gabungkan VO jadi satu rekaman dengar, urut naskah.  python3 tools/suara-gabung.py <nama> long|<bab> <keluaran.mp3>
Jeda antarbaris 0,45 dtk, antarbab 0,8 dtk; jeda khusus sesudah baris: "jeda" di audio/<nama>/suara.json {"j10-3": 0.8}."""
import importlib.util, json, re, subprocess, sys, os
s = importlib.util.spec_from_file_location('sn', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'suara-naskah.py'))
sn = importlib.util.module_from_spec(s); sys.dont_write_bytecode = True; s.loader.exec_module(sn)
nama, mode = sys.argv[1:3]; out = sys.argv[3] if len(sys.argv) > 3 else None
cfg = json.load(open(f'audio/{nama}/suara.json')); man = json.load(open(f'audio/{nama}/manifest.json')); jd = cfg.get('jeda', {})
L = sn.baris(nama); bab = lambda i: (re.match(r'[a-z]+(\d+)-', i) or [0, 0])[1]
if mode == 'long': pilih = [x[0] for x in L if x[2] != 'short' and bab(x[0])]
else:
    b = [x[0] for x in L if bab(x[0]) == mode and x[2] != 'long']
    aw = [i for i in b if i.endswith('-s')]; ak = [i for i in b if i.endswith('-o')]
    pilih = aw + [i for i in b if i not in aw + ak] + ak + ['jk-s']
t, inp, f = 0, [], ''
for n, i in enumerate(pilih):
    g = jd.get(i, 0.8 if n + 1 < len(pilih) and bab(pilih[n + 1]) != bab(i) and mode == 'long' else 0.45)
    if mode == 'long' and (n == 0 or bab(pilih[n - 1]) != bab(i)): print(f'Bab {bab(i)}  {int(t // 60)}:{t % 60:04.1f}')
    inp += ['-i', f'audio/{nama}/{i}.mp3']; f += f'[{n}:a]aresample=44100,apad=pad_dur={g}[a{n}];'; t += man[i] + g
print(f'{mode}: {len(pilih)} baris, {t:.1f} dtk')
if out:
    f += ''.join(f'[a{n}]' for n in range(len(pilih))) + f'concat=n={len(pilih)}:v=0:a=1[o]'
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', *inp, '-filter_complex', f, '-map', '[o]', '-b:a', '128k', out], check=True)
