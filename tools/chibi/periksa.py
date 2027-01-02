"""Periksa lembar sprite dan buat gambar zoom untuk dilihat mata.
   python3 periksa.py cek   tokoh.json... [--tingkat utama|pendukung|figuran]
   python3 periksa.py lihat tokoh.json keluar.png [klip...]
Klip boleh diberi "bebas": ["tanah", "tepi", "lepas"] di JSON kalau memang melompat, memegang benda yang keluar kanvas, atau punya bagian terpisah."""
import json, sys
from pathlib import Path
from PIL import Image
TINGKAT = {"utama": (42, 60), "pendukung": (30, 46), "figuran": (22, 36)}                     # pergantian warna per 100 piksel
def muat(p):
    p = Path(p); m = json.loads(p.read_text()); s = Image.open(p.parent/m["file"]).convert("RGBA"); w, h = m["frame"]["w"], m["frame"]["h"]
    return m, {k: [s.crop((i*w, c["row"]*h, i*w+w, c["row"]*h+h)) for i in range(len(c["ticks"]))] for k, c in m["clips"].items()}
def px(f): a = f.load(); return {(x, y): a[x, y] for y in range(f.height) for x in range(f.width) if a[x, y][3]}
def bagian(P):
    """Ukuran tiap gugus piksel yang tersambung (8 arah), besar ke kecil."""
    sisa, o = set(P), []
    while sisa:
        t = [sisa.pop()]; n = 0
        while t:
            x, y = t.pop(); n += 1
            for q in [(x+i, y+j) for i in (-1, 0, 1) for j in (-1, 0, 1)]:
                if q in sisa: sisa.remove(q); t.append(q)
        o.append(n)
    return sorted(o, reverse=True)
def rinci(P): return 100*sum(P.get((x+1, y), c) != c for (x, y), c in P.items())/max(1, len(P))
def cek(berkas, tingkat=None):
    G, n = [], 0
    for b in berkas:
        m, K = muat(b); nama = Path(b).stem
        for k, F in K.items():
            bebas = m["clips"][k].get("bebas", ())
            for i, f in enumerate(F, 1):
                n += 1; P = px(f); t = f"{nama} {k} {i}"
                if not P: G.append(f"{t}: kosong"); continue
                x0, y0, x1, y1 = f.getbbox()
                if any(c[3] != 255 for c in P.values()): G.append(f"{t}: ada piksel semi-transparan")
                if y1 != f.height and "tanah" not in bebas: G.append(f"{t}: telapak {f.height-y1} px di atas garis tanah")
                if (x0 == 0 or y0 == 0 or x1 == f.width) and "tepi" not in bebas: G.append(f"{t}: menyentuh tepi kanvas ({x0}, {y0}, {x1}, {y1})")
                q = bagian(P)
                if len(q) > 1 and "lepas" not in bebas: G.append(f"{t}: ada {len(q)-1} bagian lepas dari badan ({q[1]} px)")
                if tingkat:
                    lo, hi = TINGKAT[tingkat]; r = rinci(P)
                    if not lo <= r <= hi: G.append(f"{t}: kerincian {r:.0f}, tingkat {tingkat} {lo}-{hi}")
    print("\n".join("GAGAL "+g for g in G) or f"Lolos: {n} frame"); return bool(G)
def lihat(b, keluar, pilih=(), k=5):
    """Semua frame dibesarkan, di atas latar gelap dan terang supaya celah dan tepi mudah terlihat."""
    m, K = muat(b); K = {n: F for n, F in K.items() if not pilih or n in pilih}; w, h = m["frame"]["w"]*k, m["frame"]["h"]*k
    o = Image.new("RGB", (w*max(map(len, K.values())), h*len(K)))
    for r, F in enumerate(K.values()):
        for i, f in enumerate(F): o.paste("#8d86a6" if (i+r) % 2 else "#e8d8b8", (i*w, r*h, i*w+w, r*h+h)); q = f.resize((w, h), 0); o.paste(q, (i*w, r*h), q)
    o.save(keluar); print(keluar, o.size)
if __name__ == "__main__":
    a = sys.argv[1:]; t = None
    if "--tingkat" in a: i = a.index("--tingkat"); t = a[i+1]; del a[i:i+2]
    if len(a) < 2 or a[0] not in ("cek", "lihat"): sys.exit(__doc__)
    if a[0] == "cek": sys.exit(cek(a[1:], t))
    lihat(a[1], a[2], a[3:])
