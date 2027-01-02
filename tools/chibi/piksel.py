"""Alat gambar tokoh chibi: kanvas, bentuk bergaris tepi, batang lengan/kaki, peta wajah, penyimpan lembar sprite.
Koordinat tokoh memakai ruang 72x64; Fig menggesernya (OX, OY) ke kanvas 96x72. Pivot (48, 72) = tengah telapak."""
import json, math
from pathlib import Path
from PIL import Image, ImageDraw
W, H, OX, OY = 96, 72, 12, 8
PIVOT, TICK_MS = (48, 72), 1000/24
def C(h): h = h.lstrip("#"); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))+(255,)
def ramp(*h): """Tangga warna, gelap ke terang."""; return [C(x) for x in h]
TINTA = C("33082a")
class Fig:
    """Kanvas satu frame. put(P) menimpa piksel P = {(x, y): warna} dan memberi garis tepi 1 px; o=None = tanpa garis tepi."""
    def __init__(s, w=W, h=H, ox=OX, oy=OY): s.im = Image.new("RGBA", (w, h)); s.ox, s.oy = ox, oy
    def put(s, P, o=TINTA):
        W, H = s.im.size
        P = {(x+s.ox, y+s.oy): c for (x, y), c in P.items()}
        for x, y in (P if o else ()):
            for q in ((x-1, y), (x+1, y), (x, y-1), (x, y+1)):
                if q not in P and 0 <= q[0] < W and 0 <= q[1] < H: s.im.putpixel(q, o)
        for (x, y), c in P.items():
            if 0 <= x < W and 0 <= y < H: s.im.putpixel((x, y), c)
def bentuk(poly, warna, isi=()):
    """Poligon terisi; isi = [(poligon, warna), (["-", titik, titik...], warna)] untuk bayangan, kilap, lipatan. Isi tidak pernah keluar dari poligon."""
    im = Image.new("RGBA", (128, 112)); d = ImageDraw.Draw(im); g = lambda P: [(round(x)+24, round(y)+24) for x, y in P]
    d.polygon(g(poly), fill=warna); a = im.getchannel("A").load(); M = {(x, y) for y in range(112) for x in range(128) if a[x, y]}
    for P, c in isi: (d.line(g(P[1:]), fill=c) if P[0] == "-" else d.polygon(g(P), fill=c))
    return {(x-24, y-24): im.getpixel((x, y)) for x, y in M}
def garis(T, tebal, c, c2=None):
    """Batang lengan atau kaki: lingkaran kecil sepanjang garis; c2 = sisi bayangan."""
    P = {}
    for (x0, y0), (x1, y1) in zip(T, T[1:]):
        n = max(2, round(2*math.hypot(x1-x0, y1-y0)))
        for i in range(n+1):
            x, y = x0+(x1-x0)*i/n, y0+(y1-y0)*i/n
            for a in range(-3, 4):
                for b in range(-3, 4):
                    if math.hypot(a, b) <= tebal/2: P[round(x+a), round(y+b)] = c
    if c2:
        for q in list(P):
            if (q[0], q[1]+1) not in P or (q[0]-1, q[1]) not in P: P[q] = c2
    return P
def geser(P, dx=0, dy=0): return {(x+dx, y+dy): c for (x, y), c in P.items()}
def rows(s, x, y, W):
    """Peta huruf ke piksel: W = {huruf: warna}; titik dan spasi = kosong."""
    return {(x+i, y+j): W[c] for j, r in enumerate(s.strip("\n").split("\n")) for i, c in enumerate(r) if c not in ". "}
def condong(P, m, poros=50): """Badan miring ke depan m piksel; pinggul (y=poros) ke bawah tetap diam."""; return {(x+round(m*max(0, poros-y)/30), y): c for (x, y), c in P.items()} if m else P
def ayun(P, x0, y0, z, a, fase, lag=0.0):
    """Kain/rambut berayun: makin jauh dari pangkal (x0, y0) makin besar, paling besar a piksel sejauh z; lag = terlambat dari badan."""
    u = lambda x, y: a*min(1, math.hypot(x-x0, y-y0)/z); return {(x+round(u(x, y)*math.sin(math.tau*(fase-lag))), y+round(.6*u(x, y)*math.cos(math.tau*(fase-lag)))): c for (x, y), c in P.items()}

# ---------- wajah 15x12 px, ditaruh di (31, 23) ----------
# s d e h = kulit dasar, bayangan, paling gelap, kilap; k = garis mata dan alis; w = putih mata; i j = iris gelap, terang
# r = pipi; m = mulut; g = gigi; b = keringat; l = kantung mata
MATA = {"buka": """
ddsssssssssssdd
skkkssssssskkks
ssskkssssskksss
skkkkssssskkkks
skwkkssssskwkks
swkiissssswkiis
swkjissssswkjis
ssssssdssssssss
ersssssssssssrs
ddsssmmmsssssse
.edsssssssssse.
...eddssdde....""", "kedip": """
ddsssssssssssdd
skkkssssssskkks
ssskkssssskksss
sssssssssssssss
sssssssssssssss
skssskssskssskk
sskkksssskkksss
ssssssdssssssss
ersssssssssssrs
ddsssmmmsssssse
.edsssssssssse.
...eddssdde....""", "kuat": """
ddsssssssssssdd
skssssssssssskk
skkksssssskkkss
ssskkssssskksss
skksssssssssskk
ssskkksssskkkss
skkssssssssskkk
ssssssdssssssss
erssskkkkssssrs
ddsskgggkssssse
.edsskkkkssssse
...eddssdde....""", "kaget": """
dkkkssssssskkkd
kssssssssssssks
skkkkssssskkkks
kwwwwksssswwwwk
kwkkwksssswkkwk
kwkiwksssswkiwk
skwwksssssswwss
ssssssdssssssss
erssssmmsssssrs
ddsssmrrmssssse
.edssmrrmssssse
...eddmmdde....""", "senang": """
ddsssssssssssdd
skkkssssssskkks
sssssssssssssss
sskkssssssskkss
skssksssssksskk
kssssksssksssss
sssssssssssssss
ssssssdssssssss
errskkkkkksssrs
ddsskgggrssssse
.edsskrrkssssse
...eddssdde....""", "cemas": """
ddsssssssssssdd
ssskkssssskksss
skksssssssssskk
skkkkssssskkkks
skwkkssssskwkks
swkiissssswkiis
swkjissssswkjis
ssssssdssssssss
erssssssssssbrs
ddssskkkssssbbe
.edskssskssssbe
...eddssdde....""", "tengadah": """
ddskkssssskksdd
sskksssssssskks
sssssssssssssss
skkkkssssskkkks
swkjwssssswkjws
swiiwssssswiiws
swwwwssssswwwws
sssssssssssssss
srrsssssssssrrs
ssssssdssssssss
ddssskkkkssssdd
...eddssdde....""", "lelah": """
ddsssssssssssdd
ssskkssssskksss
skksssssssssskk
sssssssssssssss
skkkkssssskkkks
skwkkssssskwkks
slkilssssslkils
sslllsdssslllss
essssssssssssss
ddsssskkksssssd
.edsssssssssse.
...eddssdde...."""}
def warna_wajah(kulit, iris=("6a3a24", "b06c34"), garis="1f0a14"):
    """kulit = ramp 4 warna (gelap ke terang)."""
    return {"e": kulit[0], "d": kulit[1], "s": kulit[2], "h": kulit[3], "k": C(garis), "w": C("ffffff"), "i": C(iris[0]), "j": C(iris[1]), "r": C("e0664a"), "m": C("8c3a34"), "g": C("fffaf0"), "b": C("8cc8f0"), "l": C("b0705c")}

def simpan(tujuan, nama, klip):
    """klip = {nama_klip: (frames, ticks, berulang)}. Menulis nama.png (satu baris per klip) dan nama.json."""
    tujuan = Path(tujuan); tujuan.mkdir(parents=True, exist_ok=True); w, h = next(iter(klip.values()))[0][0].size
    s = Image.new("RGBA", (w*max(len(v[0]) for v in klip.values()), h*len(klip))); M = {}
    for r, (k, (F, t, loop)) in enumerate(klip.items()):
        assert len(F) == len(t), f"{k}: {len(F)} frame tetapi {len(t)} tick"
        for i, f in enumerate(F): s.paste(f, (i*w, r*h))
        M[k] = {"row": r, "ticks": t, "loop": loop}
    s.save(tujuan/f"{nama}.png", optimize=True)
    (tujuan/f"{nama}.json").write_text(json.dumps({"file": f"{nama}.png", "frame": {"w": w, "h": h}, "pivot": {"x": w//2, "y": h}, "tick_ms": round(TICK_MS, 4), "clips": M}, indent=1)+"\n")
