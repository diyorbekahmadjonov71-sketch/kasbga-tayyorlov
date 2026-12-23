#!/usr/bin/env python3
"""Bitta odam modelidan boshqa-boshqa odamlar: kiyim, ro'mol va soch rangi, soqol-mo'ylov, teri. Shakl o'zgarmaydi, faqat rasm (tekstura).

  python3 ichki/kiyim.py teri KIRISH.webp CHIQISH.webp                       # qizarib ketgan yuz va qo'llarni odam terisi rangiga keltiradi
  python3 ichki/kiyim.py KIRISH.webp CHIQISH.webp MODEL.json '{...}'         # yangi odam

MODEL.json: modelning tinch holatdagi nuqtalari (pos), uv, idx va bosh suyagiga tegishliligi (head) — ichki/odam-nuqta.mjs chiqaradi.
Sozlamalar (ranglar 0..255):
  qora, kul, oq, kok: [r,g,b]  qora kiyim, kulrang shim, oqish ko'ylak, ko'k kombinezon rangi
  gul: [r,g,b], gulk: 0..1     gulli ko'ylak shu rangga o'tadi (gulk: naqshning eski rangidan qancha qoladi)
  romol: [r,g,b]               ro'mol (yuzdan boshqa bosh)
  soch: [r,g,b]                soch rangi; sochpast: yelkaga tushgan soch qaysi balandlikkacha (metr)
  soqol: 0..1, moylov: 0..1    soqol va mo'ylov quyuqligi; soqolrang: [r,g,b]; burun, ogiz: burun osti va lab chizig'i burun uchidan qancha past (metr)
  tana: [r,g,b]                beldan yuqoridagi kiyim, rangi qanday bo'lmasin (bo'yin va qo'llar qoladi)
  bugdoy: 0..1                 teri qorayishi
  tish: [x0, x1, y0, y1]       tishlar ko'rinmasin, og'iz yopiq: og'izning o'rni burun uchidan (metr)
  sifat: 72                    webp sifati (mayda gulli matoga 58 yetadi)
"""
import sys, json, numpy as np
from PIL import Image

def hsv(a):
    mx, mn = a.max(2), a.min(2); d = mx - mn; h = np.zeros_like(mx); s = np.where(mx > 0, d / np.maximum(mx, 1e-6), 0); k = d > 1e-6; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    i = k & (mx == r); h[i] = ((g - b)[i] / d[i]) % 6
    i = k & (mx == g) & (mx != r); h[i] = (b - r)[i] / d[i] + 2
    i = k & (mx == b) & (mx != r) & (mx != g); h[i] = (r - g)[i] / d[i] + 4
    return h * 60, s, mx

def rgb(h, s, v):
    h = (h % 360) / 60; i = np.floor(h).astype(int) % 6; f = h - np.floor(h); p, q, t = v * (1 - s), v * (1 - s * f), v * (1 - s * (1 - f))
    return np.stack([np.choose(i, c) for c in ([v, q, p, p, t, v], [t, v, v, q, p, p], [p, p, t, v, v, q])], 2)

sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
load = lambda f: np.asarray(Image.open(f).convert("RGB"), np.float32) / 255
def save(a, f, q=80): Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(f, quality=q, method=6)

def teri(a):
    """hue 340..20 va to'yingan, yorug' — qizargan teri; soyalari o'z holicha qoladi"""
    h, s, v = hsv(a); hh = np.where(h > 180, h - 360, h); m = sm(-34, -24, hh) * (1 - sm(19, 25, hh)) * sm(.30, .42, s) * sm(.36, .50, v)
    h2 = 20 + (hh - 8) * .22; s2 = np.clip(.40 + (s - .62) * .45, .28, .56); v2 = np.clip(v * .97 + .02, 0, .93)
    return a * (1 - m[..., None]) + rgb(h2, s2, v2) * m[..., None]

def joy(js, W, H):
    """har bir tekstura nuqtasi odamning qayerida: x, y, z va boshga tegishliligi; bo'sh joylar 8 nuqtagacha yaqin qo'shnisidan to'ldiriladi (chokda eski rang ko'rinmasin)"""
    d = json.load(open(js)); P = np.array(d["pos"], np.float32).reshape(-1, 3); uv = np.array(d["uv"], np.float32).reshape(-1, 2); hd = np.array(d["head"], np.float32); V = np.concatenate([P, hd[:, None]], 1); M = np.full((H, W, 4), np.nan, np.float32); px = np.stack([uv[:, 0] * W - .5, (1 - uv[:, 1]) * H - .5], 1)
    for t in np.array(d["idx"]).reshape(-1, 3):
        a, b, c = px[t]; x0, y0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int) - 1; x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int) + 1; x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, W - 1), min(y1, H - 1); D = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(D) < 1e-6 or x1 < x0 or y1 < y0: continue
        Y, X = np.mgrid[y0:y1 + 1, x0:x1 + 1]; w0 = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / D; w1 = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / D; w2 = 1 - w0 - w1; k = (w0 > -.02) & (w1 > -.02) & (w2 > -.02); M[Y[k], X[k]] = w0[k][:, None] * V[t[0]] + w1[k][:, None] * V[t[1]] + w2[k][:, None] * V[t[2]]
    for _ in range(8):
        e = np.isnan(M[..., 0])
        if not e.any(): break
        for ax, s in ((0, 1), (0, -1), (1, 1), (1, -1)): r = np.roll(M, s, ax); k = e & ~np.isnan(r[..., 0]); M[k] = r[k]; e = np.isnan(M[..., 0])
    M[np.isnan(M[..., 0])] = [0, 0, 0, -1]
    B = P[hd > .55]; y0, y1 = B[:, 1].min(), B[:, 1].max(); s = (y1 - y0) / .24; cx = (B[:, 0].min() + B[:, 0].max()) / 2; N = B[(abs(B[:, 0] - cx) < .03) & (B[:, 1] > y0 + .035 * s) & (B[:, 1] < y1 - .09 * s)]; n = N[N[:, 2].argmax()]; S = B[(B[:, 1] > n[1] - .025 * s) & (B[:, 1] < n[1] + .06 * s)]; half = abs(S[:, 0] - cx).max(); ez = S[abs(S[:, 0] - cx) > half * .93][:, 2].mean()
    return M, dict(s=s, cx=cx, ny=n[1], nz=n[2], half=half, ez=ez, chin=y0, top=y1)

def odam(a, js, C):
    H, W = a.shape[:2]; M, F = joy(js, W, H); x, y, z, hd = M[..., 0] - F["cx"], M[..., 1], M[..., 2], M[..., 3]; s = F["s"]; ax = abs(x); body = 1 - sm(.15, .45, hd); head = sm(.35, .6, hd); h, sat, v = hsv(a); lum = a @ np.array([.3, .59, .11], np.float32); out = a.copy(); hh = np.where(h > 180, h - 360, h); free = hd < -.5
    skin = sm(-4, 4, hh) * (1 - sm(36, 44, hh)) * sm(.17, .25, sat) * sm(.34, .46, v)
    def dye(m, c, lo, k): nonlocal out; m = np.clip(m, 0, 1)[..., None]; out = out * (1 - m) + np.clip(np.array(c, np.float32) / 255 * (lo + lum[..., None] * k), 0, 1) * m
    if "qora" in C: dye(body * (1 - sm(.20, .30, v)), C["qora"], .62, 3.2)
    if "kul" in C: dye(body * sm(.36, .46, v) * (1 - sm(.82, .90, v)) * (1 - sm(.08, .14, sat)), C["kul"], .30, 1.15)
    if "oq" in C: dye(body * sm(.50, .62, v) * (1 - sm(.22, .30, sat)) * (1 - skin), C["oq"], .16, 1.0)
    if "kok" in C: dye(body * sm(200, 210, h) * (1 - sm(238, 250, h)) * sm(.22, .32, sat), C["kok"], .30, 2.1)
    if "gul" in C: low = sm(F["chin"] - .02, F["chin"] - .09, y) * sm(.10, .20, y); hands = skin * sm(.50, .60, ax) ; dye(body * low * (1 - hands) * (1 - C.get("gulk", .2)), C["gul"], .30, 1.25)
    face = head * sm(F["ez"] - .010, F["ez"] + .022, z) * (1 - sm(F["ny"] + .070 * s, F["ny"] + .086 * s, y))
    if "romol" in C: dye(np.maximum(head, sm(F["chin"] - .16, F["chin"] - .10, y) * (z < F["ez"] + .02) * (ax < F["half"] * 1.25)) * (1 - face * sm(.5, .8, skin + face * .6)), C["romol"], .28, 1.15)
    if "soch" in C: low = sm(C.get("sochpast", 9) - .02, C.get("sochpast", 9), y); dye(np.maximum(head * (1 - sm(-.004, .012, F["ny"] + .055 * s - y) * face), low * (1 - head)) * (1 - sm(.26, .36, v)), C["soch"], .55, 3.0)
    if "tish" in C: x0, x1, y0, y1 = [q * s for q in C["tish"]]; Y = y - F["ny"]; k = head * sm(x0 - .003, x0 + .003, x) * (1 - sm(x1 - .003, x1 + .003, x)) * sm(-y1 - .002, -y1 + .002, Y) * (1 - sm(-y0 - .002, -y0 + .002, Y)) * sm(.46, .56, v) * (1 - sm(.20, .27, sat)); dye(k, [172, 104, 98], .55, .45)
    if "tana" in C: neck = sm(F["chin"] - .085, F["chin"] - .065, y) * (1 - sm(.065, .085, ax)) * skin; dye(body * sm(.850, .872, y) * (1 - neck) * sm(.26, .38, v), C["tana"], .20, 1.0)
    if C.get("bugdoy"): m = (sm(-25, -10, hh) * (1 - sm(45, 60, hh)) * sm(.10, .20, sat) * sm(.22, .40, v) * np.maximum(head, skin) * C["bugdoy"])[..., None]; out = out * (1 - m) + out * np.array([.84, .74, .66], np.float32) * m
    if C.get("soqol") or C.get("moylov"):
        nb, og = C["burun"] * s, C["ogiz"] * s; Y = y - F["ny"]; grain = 1 + .22 * (np.random.default_rng(7).random((H, W)).astype(np.float32) - .5); front = sm(.04, .25, hd) * sm(F["ez"] + .002, F["ez"] + .020, z); c = np.array(C.get("soqolrang", [36, 29, 26]), np.float32) / 255
        up = np.interp(ax, np.array([0, .018, .026, .034, .050, .070, .086]) * s, [-og - .015, -og - .013, -(nb + og) / 2, -(nb + og) / 2 - .002, -og + .010, -.010, .012]).astype(np.float32)
        be = front * sm(-.002, .008, up - Y) * sm(F["chin"] - .022, F["chin"] - .004, y) * C.get("soqol", 0)
        mid = -(nb + .56 * (og - nb)) - .006 * (ax / (.034 * s)) ** 2; th = min(.0066, .34 * (og - nb)) * np.sqrt(np.clip(1 - (ax / (.038 * s)) ** 2, 0, 1)); mo = front * (1 - sm(th - .001, th + .0035, abs(Y - mid))) * (th > 0) * C.get("moylov", 0)
        m = np.clip(np.maximum(be, mo) * grain, 0, 1)[..., None]; out = out * (1 - m) + (out * .30 + c * .70) * m
    out[free] = out[~free].mean(0); return out # bo'sh joylar bir xil rang: fayl kichrayadi

if __name__ == "__main__":
    if sys.argv[1] == "teri": save(teri(load(sys.argv[2])), sys.argv[3])
    else: save(odam(load(sys.argv[1]), sys.argv[3], C := json.loads(sys.argv[4])), sys.argv[2], C.get("sifat", 72))
