#!/usr/bin/env python3
"""Suara Gemini TTS (langsung, kunci = network secret generativelanguage.googleapis.com) — beberapa kalimat
per permintaan agar hemat kuota harian (100 permintaan/hari di Tier 1) dan intonasi lebih mengalir.
Audio tiap permintaan dipotong otomatis per kalimat di jeda terpanjang.

  SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 tools/tts-gemini-batch.py <suara> <out-dir> <lines.json> [--per 8] [--model m]
    lines.json = [["r-01", "teks ucapan"], ...] -> <out-dir>/<id>.mp3
"""
import base64, json, os, subprocess, sys, tempfile, time, urllib.request, urllib.error

args = sys.argv[1:]
def opt(k, d):
    if k in args:
        i = args.index(k); v = args[i + 1]; del args[i:i + 2]; return v
    return d
PER = int(opt('--per', '8'))
MODEL = opt('--model', 'gemini-3.8-flash-tts')
voice, out_dir, lines_file = args
os.makedirs(out_dir, exist_ok=True)
lines = json.load(open(lines_file))
API = f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent'


def synth(text):
    body = json.dumps({'contents': [{'parts': [{'text': text}]}],
                       'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {
                           'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice}}}}}).encode()
    for attempt in range(6):
        req = urllib.request.Request(API, data=body, headers={'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                d = json.load(r)
            part = next(p for p in d['candidates'][0]['content']['parts'] if 'inlineData' in p)['inlineData']
            return base64.b64decode(part['data']), 'wav' in part.get('mimeType', '')
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:300]
            if e.code != 429 and e.code < 500:
                raise SystemExit(f'{e.code} {msg}')
            print(f'   {e.code}, tunggu 30 dtk', flush=True); time.sleep(30)
        except Exception as e:
            print(f'   {e}, coba lagi', flush=True); time.sleep(10)
    raise SystemExit('gagal setelah 6 percobaan')


def to_wav(buf, is_wav, path):
    tmp = path + '.bin'
    open(tmp, 'wb').write(buf)
    src = ['-i', tmp] if is_wav else ['-f', 's16le', '-ar', '24000', '-ac', '1', '-i', tmp]
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *src, '-ar', '44100', '-ac', '1', path], check=True)
    os.remove(tmp)


def silences(path):
    r = subprocess.run(['ffmpeg', '-i', path, '-af', 'silencedetect=noise=-38dB:d=0.18', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    out, start = [], None
    for ln in r.splitlines():
        if 'silence_start' in ln: start = float(ln.split('silence_start:')[1])
        elif 'silence_end' in ln and start is not None:
            end = float(ln.split('silence_end:')[1].split('|')[0]); out.append((start, end)); start = None
    return out


def duration(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                capture_output=True, text=True).stdout)


with tempfile.TemporaryDirectory() as td:
    for g in range(0, len(lines), PER):
        group = lines[g:g + PER]
        wav = os.path.join(td, 'grp.wav')
        if len(group) == 1:
            cuts = []
            to_wav(*synth(group[0][1]), wav)
        else:
            for attempt in range(3):
                to_wav(*synth('\n\n'.join(t for _, t in group)), wav)
                total = duration(wav)
                # pilih n-1 jeda (urut) yang paling cocok dengan posisi perkiraan dari panjang huruf tiap kalimat,
                # dan lebih suka jeda yang panjang (DP)
                mids = [s for s in silences(wav) if s[0] > 0.3 and s[1] < total - 0.3]
                n = len(group) - 1
                chars = [len(t) for _, t in group]
                exp = [total * sum(chars[:k + 1]) / sum(chars) for k in range(n)]
                cost = lambda k, si: abs((mids[si][0] + mids[si][1]) / 2 - exp[k]) - 1.5 * (mids[si][1] - mids[si][0])
                INF = float('inf'); m = len(mids)
                dp = [[INF] * m for _ in range(n)]; back = [[-1] * m for _ in range(n)]
                for si in range(m): dp[0][si] = cost(0, si)
                for k in range(1, n):
                    for si in range(m):
                        for pj in range(si):
                            v = dp[k - 1][pj] + cost(k, si)
                            if v < dp[k][si]: dp[k][si], back[k][si] = v, pj
                if m >= n:
                    si = min(range(m), key=lambda j: dp[n - 1][j]); pick = []
                    for k in range(n - 1, -1, -1): pick.append(si); si = back[k][si]
                    best = [mids[j] for j in reversed(pick)]
                else:
                    best = []
                if len(best) == n:
                    cuts = [(a + b) / 2 for a, b in best]
                    break
                print(f'   jeda kurang ({len(best)}/{len(group) - 1}), ulang', flush=True)
            else:
                raise SystemExit('gagal memotong per kalimat')
        bounds = [0.0, *cuts, duration(wav)]
        for (id_, _), a, b in zip(group, bounds, bounds[1:]):
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ss', f'{a:.3f}', '-to', f'{b:.3f}',
                            '-b:a', '128k', os.path.join(out_dir, f'{id_}.mp3')], check=True)
            print('->', id_, f'{b - a:.2f}s', flush=True)
