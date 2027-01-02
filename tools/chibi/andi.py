"""Andi si penjelajah, gaya chibi (skill pixel-chibi).  python3 tools/chibi/andi.py [folder_tujuan]
Ciri: rambut jabrik hitam, kacamata selam cyan di dahi, syal oranye berekor, hoodie ungu, jin digulung, bot cokelat, ransel kecil."""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import piksel as T
from piksel import MATA, rows
B, G, geser, H = T.bentuk, T.garis, T.geser, T.C; O, O2 = H("2a0f2e"), H("1c0c26")
SK0, SK1, SK2, SK3 = map(H, ("9c5640", "cc8456", "eba06c", "ffc896"))             # kulit
R0, R1, R2, R3, R4 = map(H, ("100c1e", "1d1a34", "2f2f58", "4a4e86", "7c86bc"))   # rambut hitam kebiruan
U0, U1, U2, U3, U4 = map(H, ("32206c", "50359a", "7450c4", "9a78e2", "c8b0f8"))   # hoodie ungu
S0, S1, S2, S3, S4 = map(H, ("8c2424", "c8401f", "f2702c", "ff9c50", "ffd08c"))   # syal oranye
Y0, Y1, Y2, Y3 = map(H, ("0e5c78", "1ea8bc", "62e8e4", "e6fffa"))                 # kaca cyan
K0, K1, K2, K3 = map(H, ("3a1f1c", "643826", "925a34", "c48850"))                 # kulit cokelat: bot, ransel, tali
D0, D1, D2, D3 = map(H, ("1e2446", "2c3a6c", "40589a", "88a4d4"))                 # jin
P0, P1 = map(H, ("c8c0e0", "fffaf0"))                                             # tali hoodie
WJ = T.warna_wajah((SK0, SK1, SK2, SK3), iris=("4a281c", "8c5430"))
BOT = ".kbbk..\n.kbhbk.\nkbbbhbb\nooooooo"

MATA = dict(MATA, ramah="""
ddsssssssssssdd
skkksssssskkkss
kssssssssssssks
skkkkssssskkkks
skwkkssssskwkks
swkiissssswkiis
swkjissssswkjis
ssssssdssssssss
errsmsssssmsrrs
ddssmgggggmssse
.edssmmmmmssse.
...eddssdde....""")
MATA["kedip_ramah"] = "\n".join(MATA["kedip"].strip("\n").split("\n")[:8]+MATA["ramah"].strip("\n").split("\n")[8:])   # kedip tanpa kehilangan senyum

def andi(dekat=((-2, 5), (-1, 10)), jauh=((3, 4), (3, 9)), bob=0, m=0, kaki=((0, 0), (0, 0)), mata="ramah", fase=0.0, amp=1.0):
    F = T.Fig(); b = bob; kp = round(m*.62)
    ay = lambda P, x0, y0, z, a, lag=0: T.ayun(P, x0, y0, z, a*amp, fase, lag)
    badan = lambda P, o=O: F.put(geser(T.condong(P, m), 0, b), o); kepala = lambda P, o=O2: F.put(geser(P, kp, b), o)
    def lengan(bx, q, d):
        (e, h) = q; A = (bx+round(m*11/30), 40+b); e, h = (A[0]+e[0], A[1]+e[1]), (A[0]+h[0], A[1]+h[1])
        a, a2, a3 = (SK2, SK1, SK3) if d else (SK1, SK0, SK1); J, Jg, Jt = (U2, U1, U3) if d else (U1, U0, U2)
        L = math.hypot(h[0]-e[0], h[1]-e[1]) or 1; ux, uy = (h[0]-e[0])/L, (h[1]-e[1])/L
        P = G([h, (h[0]+ux, h[1]+uy)], 5.0, a, a2); P[round(h[0]+ux), round(h[1]+uy)-1] = a3; F.put(P)
        P = G([e, (h[0]-ux*2, h[1]-uy*2)], 5.4, J, Jg)
        for (x, y) in P:
            u = (x-e[0])*ux+(y-e[1])*uy
            if u > L-2.4: P[x, y] = Jg
            elif u > L-3.4: P[x, y] = Jt
        F.put(P); P = G([(A[0], A[1]-1), e], 7, J, Jg)
        for (x, y) in P:
            if y <= A[1]-3: P[x, y] = Jt
        F.put(P)
    # ransel kecil, mengintip di belakang punggung
    badan(B([(19, 37), (27, 35), (30, 38), (30, 51), (20, 52), (18, 48)], K2, [([(18, 48), (19, 37), (22, 37), (22, 52), (19, 52)], K1), (["-", (20, 38), (28, 36)], K3), ([(20, 45), (28, 44), (28, 51), (20, 51)], K1), (["-", (20, 45), (28, 44)], K0), (["-", (23, 47), (25, 47)], K3)]))
    # ekor syal berkibar ke belakang
    badan(ay(B([(30, 35), (24, 36), (17, 41), (11, 43), (8, 48), (11, 49), (12, 51), (15, 49), (17, 51), (20, 47), (26, 43), (32, 41)], S2, [([(8, 48), (11, 49), (12, 51), (15, 49), (17, 51), (20, 47), (26, 43), (32, 41), (31, 39), (22, 43), (14, 47)], S1),
        ([(24, 36), (21, 38), (25, 44), (28, 42)], S0), ([(17, 41), (14, 42), (17, 49), (20, 47)], S0), (["-", (23, 38), (18, 41)], S3), (["-", (13, 43), (10, 46)], S3), (["-", (29, 36), (25, 37)], S3)]), 30, 37, 20, 1.7, .15))
    lengan(44, jauh, False)
    for i, fx in ((1, 41), (0, 32)):
        dx, up = kaki[i]; d = i == 0; x = fx+dx; g = min(b, 1); a, a2, a3 = (D2, D1, D3) if d else (D1, D0, D2)
        P = B([(fx-5, 48+g), (fx+5, 48+g), (x+4, 58-up), (x-3, 58-up)], a, [([(fx-5, 48+g), (fx-3, 48+g), (x-2, 57-up), (x-3, 57-up)], a2), (["-", (fx+2, 51+g), (x+1, 54-up)], a3)])
        for (q, y) in P:
            if y >= 57-up: P[q, y] = D3 if d else D2
        F.put(P); F.put(rows(BOT, x-3, 60-up, {"k": K1 if d else K0, "b": K2 if d else K1, "h": K3 if d else K2, "o": K0}))
    # hoodie: badan, saku kanguru, karet bawah, tali
    badan(B([(28, 35), (44, 35), (45, 41), (46, 51), (27, 52), (26, 42)], U2, [([(26, 42), (28, 35), (31, 38), (30, 52), (26, 52)], U1), ([(43, 36), (47, 40), (47, 52), (44, 52)], U1), ([(36, 39), (42, 39), (42, 43), (36, 43)], U3),
        ([(35, 46), (42, 46), (45, 50), (33, 50)], U1), (["-", (35, 45), (42, 45)], U3), (["-", (35, 46), (33, 49)], U0), (["-", (42, 46), (44, 49)], U0), (["-", (33, 50), (45, 50)], U1), ([(26, 51), (47, 51), (47, 53), (26, 53)], U0), (["-", (29, 51), (44, 51)], U1)]))
    badan(B([(29, 36), (32, 36), (33, 50), (31, 50)], K2, [(["-", (29, 36), (31, 50)], K1)]))                     # tali ransel
    # lilitan syal: gulungan tebal bergaris, lalu tali hoodie di bawahnya
    for x, n in ((37, 44), (41, 43)): badan({(x, y): P1 if y < n else P0 for y in range(39, n+1)}, None)
    badan(B([(28, 35), (46, 34), (47, 37), (43, 39), (37, 40), (31, 39), (27, 38)], S1, [(["-", (30, 38), (45, 36)], S2), ([(32, 36), (34, 36), (35, 41), (33, 41)], S0), ([(41, 36), (43, 36), (43, 40), (41, 40)], S0)]))
    badan(B([(27, 33), (46, 32), (48, 34), (45, 36), (37, 37), (29, 37), (26, 35)], S2, [(["-", (29, 36), (44, 35)], S1), (["-", (28, 34), (46, 33)], S3), (["-", (36, 34), (40, 34)], S4), ([(30, 33), (32, 33), (33, 38), (31, 38)], S0), ([(39, 32), (41, 32), (41, 38), (39, 38)], S0), ([(46, 32), (49, 34), (46, 37)], S1)]))
    # rambut belakang dan wajah
    kepala(B([(23, 12), (21, 20), (18, 22), (22, 25), (20, 29), (25, 29), (26, 33), (30, 31), (45, 32), (48, 27), (50, 17), (46, 10)], R1, [([(27, 29), (31, 29), (31, 33), (26, 33)], R0), (["-", (25, 23), (29, 25)], R2), (["-", (22, 20), (26, 27)], R2), (["-", (24, 27), (27, 31)], R2)]))
    kepala(B([(31, 15), (46, 15), (46, 25), (31, 25)], SK2, [(["-", (31, 21), (46, 21)], SK1)]), None)
    kepala(rows(MATA[mata], 31, 23, WJ)); kepala({(x, 22): SK2 for x in range(32, 46)}, None)
    kepala(rows(".ss.\nsdds\nskds\n.sd.", 27, 26, {"s": SK2, "d": SK1, "k": SK0}))                                # telinga
    # rambut atas: jabrik pendek, gumpalan besar condong ke kanan
    kepala(ay(B([(25, 25), (21, 24), (23, 20), (18, 19), (21, 15), (18, 11), (24, 10), (24, 5), (30, 7), (33, 2), (37, 5), (43, 1), (43, 5), (49, 4), (48, 8), (53, 10), (50, 13), (52, 18), (49, 20), (46, 15), (31, 15), (29, 20), (28, 25)], R1, [
        (["-", (22, 23), (26, 22)], R2), ([(22, 16), (23, 12), (29, 9), (35, 7), (31, 11), (26, 16)], R2), ([(39, 7), (45, 8), (48, 13), (43, 11)], R2),
        ([(25, 13), (29, 10), (33, 9), (29, 12)], R3), (["-", (41, 8), (45, 10)], R3), (["-", (27, 11), (30, 10)], R4), (["-", (33, 4), (35, 8)], R2), (["-", (42, 3), (39, 7)], R2), (["-", (48, 6), (44, 8)], R2), (["-", (25, 7), (29, 10)], R2), (["-", (20, 12), (24, 14)], R2), (["-", (50, 11), (47, 11)], R2), (["-", (20, 18), (24, 17)], R2),
        (["-", (36, 6), (33, 12)], R0), (["-", (38, 8), (41, 13)], R0), (["-", (28, 8), (26, 14)], R0), (["-", (46, 9), (49, 15)], R0)]), 38, 18, 20, .6, .1))
    # kacamata selam di dahi
    kepala(B([(22, 19), (30, 16), (48, 16), (51, 18), (50, 20), (30, 20), (23, 23)], K1, [(["-", (23, 20), (30, 17), (48, 17)], K2), (["-", (26, 21), (30, 19)], K0)]))
    for x in (29, 39):
        kepala(rows("..kkkkk..\n.kcccdak.\nkcwwccdak\nkcwcccdak\nkdccccdak\n.kddddak.\n..kkkkk..", x, 15, {"k": K0, "c": Y2, "w": Y3, "d": Y1, "a": Y0}))
    # poni pendek di bawah kacamata
    for p in ([(31, 21), (35, 21), (32, 25)], [(37, 21), (41, 21), (40, 24)], [(45, 21), (49, 20), (48, 26)]): kepala(B(p, R1, [(["-", p[0], p[2]], R2)]), None)
    lengan(29, dekat, True); return F.im

def klip():
    return {"diam": ([andi(bob=i % 4//2, mata="kedip_ramah" if i == 7 else "ramah", fase=i/8) for i in range(8)], [7]*7+[4], True)}
if __name__ == "__main__": T.simpan(sys.argv[1] if len(sys.argv) > 1 else "aset/chibi", "andi", klip())
