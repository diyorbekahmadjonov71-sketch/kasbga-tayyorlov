#!/usr/bin/env python3
"""Bitta odam modelidan boshqa-boshqa odamlar: kiyim, ro'mol va soch rangi, soqol-mo'ylov, teri. Shakl o'zgarmaydi, faqat rasm (tekstura).

  python3 ichki/kiyim.py teri KIRISH.webp CHIQISH.webp                       # qizarib ketgan yuz va qo'llarni odam terisi rangiga keltiradi (lab ham xiralashadi: ayollarning yuziga ishlatmang)
  python3 ichki/kiyim.py qol KIRISH.webp CHIQISH.webp MODEL.json             # qo'l terisini shu odamning yuz rangiga moslaydi (yasalgan modellarda qo'l ko'pincha qizg'ish chiqadi); yuzga tegmaydi
  python3 ichki/kiyim.py tekis KIRISH.webp CHIQISH.webp MODEL.json           # yuz va bo'yin terisi bir xil tusda: teksturaning bo'laklari orasidagi rang farqi yo'qoladi (ko'z, qosh va lab o'z holicha)
  python3 ichki/kiyim.py lab KIRISH.webp CHIQISH.webp MODEL.json '{"y":0.029,"w":0.028}'   # buzilgan og'iz o'rniga yopiq, jilmaygan lablar; burun ostidagi qora ajinlar yumshaydi (y: burun uchidan pastga, w: og'izning yarmi, metr)
  python3 ichki/kiyim.py libos KIRISH.webp CHIQISH.webp MODEL.json '{"rang":[27,29,38]}'   # qop-qora chiqqan mato (sudya libosi) o'rniga burmalari ko'rinadigan to'q mato; soch, yuz, qo'l, naqsh va poyabzalga tegmaydi
  python3 ichki/kiyim.py KIRISH.webp CHIQISH.webp MODEL.json '{...}'         # yangi odam

MODEL.json: modelning tinch holatdagi nuqtalari (pos), uv, idx, bosh, qo'l panjasi va bilak suyagiga tegishliligi (head, hand, arm) — ichki/odam-nuqta.mjs chiqaradi.
Sozlamalar (ranglar 0..255):
  qora, kul, oq, kok: [r,g,b]  qora kiyim, kulrang shim, oqish ko'ylak, ko'k kombinezon rangi
  rang: [h0, h1, s, [r,g,b]]   rang doirasining h0..h1 gradusidagi (0..360) va to'yinganligi s dan yuqori kiyim (masalan olcha rang kostyum: 318, 352, 0.45)
  gul: [r,g,b], gulk: 0..1     gulli ko'ylak shu rangga o'tadi (gulk: naqshning eski rangidan qancha qoladi)
  romol: [r,g,b]               ro'mol (yuzdan boshqa bosh)
  soch: [r,g,b]                soch rangi; sochpast: yelkaga tushgan soch qaysi balandlikkacha (metr)
  soqol: 0..1, moylov: 0..1    soqol va mo'ylov quyuqligi; soqolrang: [r,g,b]; burun, ogiz: burun osti va lab chizig'i burun uchidan qancha past (metr)
  tana: [r,g,b]                beldan yuqoridagi kiyim, rangi qanday bo'lmasin (bo'yin va qo'llar qoladi)
  xalat: [r,g,b]               oshpaz xalati: beldan yuqorisi va yenglar bir xil rang (eski naqsh ko'rinmaydi)
  fartuk: {"rang": [r,g,b]}    fartuk; en: yarim eni (metr), past, yuqori, bel: balandligi (bo'yning ulushi)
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
    d = json.load(open(js)); P = np.array(d["pos"], np.float32).reshape(-1, 3); uv = np.array(d["uv"], np.float32).reshape(-1, 2); hd = np.array(d["head"], np.float32); V = np.concatenate([P, hd[:, None]] + [np.array(d.get(k, hd * 0), np.float32)[:, None] for k in ("hand", "arm")], 1); M = np.full((H, W, 6), np.nan, np.float32); px = np.stack([uv[:, 0] * W - .5, (1 - uv[:, 1]) * H - .5], 1)
    for t in np.array(d["idx"]).reshape(-1, 3):
        a, b, c = px[t]; x0, y0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int) - 1; x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int) + 1; x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, W - 1), min(y1, H - 1); D = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(D) < 1e-6 or x1 < x0 or y1 < y0: continue
        Y, X = np.mgrid[y0:y1 + 1, x0:x1 + 1]; w0 = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / D; w1 = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / D; w2 = 1 - w0 - w1; k = (w0 > -.02) & (w1 > -.02) & (w2 > -.02); M[Y[k], X[k]] = w0[k][:, None] * V[t[0]] + w1[k][:, None] * V[t[1]] + w2[k][:, None] * V[t[2]]
    for _ in range(8):
        e = np.isnan(M[..., 0])
        if not e.any(): break
        for ax, s in ((0, 1), (0, -1), (1, 1), (1, -1)): r = np.roll(M, s, ax); k = e & ~np.isnan(r[..., 0]); M[k] = r[k]; e = np.isnan(M[..., 0])
    M[np.isnan(M[..., 0])] = [0, 0, 0, -1, 0, 0]
    B = P[hd > .55]; y0, y1 = B[:, 1].min(), B[:, 1].max(); s = (y1 - y0) / .24; cx = (B[:, 0].min() + B[:, 0].max()) / 2; N = B[(abs(B[:, 0] - cx) < .03) & (B[:, 1] > y0 + .035 * s) & (B[:, 1] < y1 - .09 * s)]; n = N[N[:, 2].argmax()]; S = B[(B[:, 1] > n[1] - .025 * s) & (B[:, 1] < n[1] + .06 * s)]; half = abs(S[:, 0] - cx).max(); ez = S[abs(S[:, 0] - cx) > half * .93][:, 2].mean()
    return M, dict(s=s, cx=cx, ny=n[1], nz=n[2], half=half, ez=ez, chin=y0, top=y1)

def qol(a, js):
    """qo'l (va yalang'och bilak) terisining rangi, to'yinganligi va yorug'ligi yuznikiga suriladi; soyalari qoladi"""
    M, F = joy(js, a.shape[1], a.shape[0]); h, s, v = hsv(a); hh = np.where(h > 180, h - 360, h); flesh = (hh > -40) & (hh < 46) & (s > .13) & (v > .30); front = (M[..., 3] > .5) & (M[..., 2] > F["ez"] + .03) & (M[..., 1] > F["chin"] + .008) & (M[..., 1] < F["ny"] + .05) & (hh > 2) & (hh < 40) & (v > .42)
    med = lambda k: [float(np.median(x[k])) for x in (hh, s, v)]; A = med((M[..., 4] > .75) & flesh); B = med(front & flesh); like = (1 - sm(12, 22, abs(hh - A[0]))) * (1 - sm(.13, .22, abs(s - A[1]))) * (1 - sm(.24, .36, abs(v - A[2])))
    soft = lambda m: sum(np.roll(np.roll(m, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)) / 9; m = np.maximum(sm(.10, .40, M[..., 4]) * soft((flesh & (abs(hh - A[0]) < 30)).astype(np.float32)), sm(.35, .7, M[..., 5]) * soft(like)) * (M[..., 3] < .3)
    print("qo'l", [round(x, 2) for x in A], "yuz", [round(x, 2) for x in B]); th, ts, tv = A[0] + np.clip(B[0] - A[0], -4, 26), A[1] * np.clip(B[1] / A[1], .72, 1.12), np.clip(B[2] / A[2], .92, 1.12)
    return a * (1 - m[..., None]) + rgb(th + (hh - A[0]) * .35, np.clip(ts + (s - A[1]) * .45, 0, 1), np.clip(v * tv, 0, 1)) * m[..., None] # kaftning o'ta qizil joylari ham tekislanadi

def bolak(js, W, H):
    """har bir tekstura nuqtasi qaysi bo'lakda (uv orol) ekani; bo'sh joy -1"""
    d = json.load(open(js)); uv = np.array(d["uv"], np.float32).reshape(-1, 2); T = np.array(d["idx"]).reshape(-1, 3); r = np.arange(len(uv))
    def find(i):
        while r[i] != i: r[i] = r[r[i]]; i = r[i]
        return i
    for a, b, c in T: r[find(b)] = find(a); r[find(c)] = find(a)
    root = np.array([find(i) for i in range(len(uv))]); ids = {v: k for k, v in enumerate(sorted(set(root)))}; I = np.full((H, W), -1, np.int32); px = np.stack([uv[:, 0] * W - .5, (1 - uv[:, 1]) * H - .5], 1)
    for t in T:
        a, b, c = px[t]; x0, y0 = np.maximum(np.floor(np.min([a, b, c], 0)).astype(int) - 1, 0); x1, y1 = np.minimum(np.ceil(np.max([a, b, c], 0)).astype(int) + 1, [W - 1, H - 1]); D = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(D) < 1e-6 or x1 < x0 or y1 < y0: continue
        Y, X = np.mgrid[y0:y1 + 1, x0:x1 + 1]; w0 = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / D; w1 = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / D; k = (w0 > -.02) & (w1 > -.02) & (1 - w0 - w1 > -.02); I[Y[k], X[k]] = ids[root[t[0]]]
    for _ in range(4): # orolning cheti: chokda eski rang qolmasin
        e = I < 0
        for ax, s in ((0, 1), (0, -1), (1, 1), (1, -1)): q = np.roll(I, s, ax); k = e & (q >= 0); I[k] = q[k]; e = I < 0
    return I

def tekis(a, js):
    """teri tusi uch o'lchamda o'rtachalanadi: nuqtaning tusi + (atrofdagi hamma teri o'rtachasi - shu bo'lakning o'rtachasi); yorug'lik va mayda tafsilot qoladi"""
    from scipy.ndimage import gaussian_filter as G
    H, W = a.shape[:2]; M, F = joy(js, W, H); I = bolak(js, W, H); s = F["s"]; x, y, z = M[..., 0] - F["cx"], M[..., 1], M[..., 2]; Y = (y - F["ny"]) / s; h, sat, v = hsv(a); hh = np.where(h > 180, h - 360, h); lum = a @ np.array([.3, .59, .11], np.float32); red = (a[..., 0] - a[..., 1]) / np.maximum(a[..., 0], .05)
    zone = (I >= 0) & (M[..., 3] >= 0) & (y > F["chin"] - .10 * s) & (np.maximum(M[..., 3], abs(x) < .075 * s) > .25); skin = zone & (hh > -28) & (hh < 44) & (sat > .10) & (sat < .72) & (v > .30); core = skin & (M[..., 3] > .6) & (z > F["ez"] + .02) & (Y > -.02) & (Y < .06); L, R = np.median(lum[core]), np.median(red[core])
    lips = np.clip(1.25 - ((x / (.036 * s)) ** 2 + ((Y + .030) / .017) ** 2), 0, 1) * sm(F["ez"] + .02, F["ez"] + .04, z) * sm(.03, .10, red - R); eyes = np.exp(-(((abs(x) / s - .033) / .020) ** 2 + ((Y - .034) / .015) ** 2) ** 2) * (z > F["ez"] + .02)
    w = skin * sm(.52, .70, lum / L) * (1 - sm(1.45, 1.70, lum / L)) * (1 - np.clip(lips * 1.4, 0, 1)) * (1 - .85 * eyes); q = .005 * s; o = np.array([F["cx"] - .14 * s, F["chin"] - .12 * s, F["ez"] - .16 * s]); n = np.ceil(np.array([.28, .42, .34]) * s / q).astype(int); C = np.clip(((M[..., :3] - o) / q).astype(int), 0, n - 1); flat = np.ravel_multi_index((C[..., 0], C[..., 1], C[..., 2]), n); out = a.copy(); k = w > .01; f, ww, cc = flat[k], w[k], a[k]
    def mean(sel, sig):
        N = int(np.prod(n)); D = G(np.bincount(f[sel], ww[sel], N).reshape(n), sig, truncate=2.5); return D, [G(np.bincount(f[sel], ww[sel] * cc[sel, i], N).reshape(n), sig, truncate=2.5) / np.maximum(D, 1e-9) for i in range(3)]
    ids = I[k]; every = np.ones(len(f), bool); ln = np.maximum(lum[k], .02)[:, None]; cc = cc / ln # faqat tus tekislanadi, yorug'lik (soya, ajin) o'z holicha: aks holda yangi chok paydo bo'ladi
    for sig in (.034, .014): # avval keng (bo'lakning tusi), keyin tor (chok)
        A = np.stack([m.ravel()[f] for m in mean(every, sig * s / q)[1]], 1); B = np.zeros_like(cc)
        for t in np.unique(ids): e = ids == t; B[e] = np.stack([m.ravel()[f[e]] for m in mean(e, sig * s / q)[1]], 1)
        cc = cc + (A - B)
    cc = cc / np.maximum(cc @ np.array([.3, .59, .11], np.float32), .05)[:, None] * ln; out[k] = a[k] + (cc - a[k]) * np.clip(ww * 1.6, 0, 1)[:, None]; print("teri nuqtasi", int(k.sum()), "bo'lak", len(np.unique(ids))); return out

def lab(a, js, C):
    """yuzning pastki qismidagi qora chiziqlar terining rangiga suriladi, so'ng lablar chiziladi"""
    M, F = joy(js, a.shape[1], a.shape[0]); s = F["s"]; x, Y, ax = (M[..., 0] - F["cx"]) / s, (M[..., 1] - F["ny"]) / s, abs(M[..., 0] - F["cx"]) / s; lum = a @ np.array([.3, .59, .11], np.float32); face = sm(.3, .6, M[..., 3]) * sm(F["ez"] + .005, F["ez"] + .025, M[..., 2]); w, y0, up = C["w"], -C["y"], C.get("kul", .005); low = (F["chin"] - F["ny"]) / s
    cheek = (face > .9) & (ax > .028) & (ax < .055) & (Y > -.012) & (Y < .022); L = np.median(lum[cheek]); T = np.median(a[cheek & (abs(lum - L) < .06)], 0); near = face * (1 - sm(C.get("en", .050), C.get("en", .050) + .012, ax)) * sm(low + .004, low + .012, Y) * (1 - sm(-.009, -.003, Y))
    k = (near * np.maximum(sm(.02, .07, L - lum), sm(.05, .11, lum - L)) * C.get("yumshoq", .85))[..., None]; out = a * (1 - k) + (T * .96) * k; u = np.clip(ax / w, 0, 1); yc = y0 + up * u ** 2; e = .0012
    top = yc + .0066 * (1 - u ** 1.6) * (1 - .28 * np.exp(-(x / (w * .16)) ** 2)); bot = yc - .0088 * (1 - u ** 2.2) ** .8; ins = face * (1 - sm(.96, 1.04, ax / w)); rang = np.array(C.get("rang", [178, 104, 98]), np.float32) / 255
    for m, c in ((sm(bot - e, bot + e, Y) * (1 - sm(yc - e, yc + e, Y)), rang), (sm(yc - e, yc + e, Y) * (1 - sm(top - e, top + e, Y)), rang * .88), (np.exp(-((Y - yc) / .0013) ** 2) * .75, rang * .55)): m = (np.clip(m, 0, 1) * ins * .86)[..., None]; out = out * (1 - m) + c * m
    return out

def libos(a, js, C):
    """pure black cloth hides its folds: it becomes a very dark cloth, darker in the folds. The folds come from the shape: where the surface turns away from the front, and thin vertical lines that a heavy cloth hangs in"""
    H, W = a.shape[:2]; M, _ = joy(js, W, H); x, y, z, hd, hand = (M[..., k] for k in range(5)); mx = a.max(2); sat = mx - a.min(2)
    m = (1 - sm(.13, .24, mx)) * (hd < .35) * (hand < .3) * sm(.10, .16, y) * (1 - sm(.10, .2, sat)); r = np.arctan2(x, z + .02)
    fold = .5 + .5 * np.sin(r * 17 + np.sin(y * 5.1) * .9 + np.sin(y * 2.3 + r * 3) * 1.1); deep = 1 - .30 * (1 - fold) ** 2 * (1 - sm(.95, 1.35, y)) - .12 * (1 - fold) ** 2; c = np.array(C["rang"], np.float32) / 255
    return a * (1 - m[..., None]) + c * (deep * (1 + .5 * mx / .13 * .3))[..., None] * m[..., None]

def odam(a, js, C):
    H, W = a.shape[:2]; M, F = joy(js, W, H); x, y, z, hd = M[..., 0] - F["cx"], M[..., 1], M[..., 2], M[..., 3]; s = F["s"]; ax = abs(x); body = 1 - sm(.15, .45, hd); head = sm(.35, .6, hd); h, sat, v = hsv(a); lum = a @ np.array([.3, .59, .11], np.float32); out = a.copy(); hh = np.where(h > 180, h - 360, h); free = hd < -.5
    skin = sm(-4, 4, hh) * (1 - sm(36, 44, hh)) * sm(.17, .25, sat) * sm(.34, .46, v)
    def dye(m, c, lo, k): nonlocal out; m = np.clip(m, 0, 1)[..., None]; out = out * (1 - m) + np.clip(np.array(c, np.float32) / 255 * (lo + lum[..., None] * k), 0, 1) * m
    if "qora" in C: dye(body * (1 - sm(.20, .30, v)), C["qora"], .62, 3.2)
    if "kul" in C: dye(body * sm(.36, .46, v) * (1 - sm(.82, .90, v)) * (1 - sm(.08, .14, sat)), C["kul"], .30, 1.15)
    if "oq" in C: dye(body * sm(.50, .62, v) * (1 - sm(.22, .30, sat)) * (1 - skin), C["oq"], .16, 1.0)
    if "kok" in C: dye(body * sm(200, 210, h) * (1 - sm(238, 250, h)) * sm(.22, .32, sat), C["kok"], .30, 2.1)
    if "rang" in C: # chetida qolgan eski rangli hoshiya ham bo'yaladi (faqat shu matoga yaqin joyda)
        h0, h1, s0, to = C["rang"]; mid, half = (h0 + h1) / 2, (h1 - h0) / 2; far = abs((h - mid + 180) % 360 - 180); low = 1 - sm(.80, .97, hd); core = low * (1 - sm(half, half + 6, far)) * sm(s0, s0 + .12, sat) * sm(.10, .20, v) * (1 - sm(.3, .7, M[..., 4]) * skin); near = core.copy()
        for _ in range(5): near = np.maximum.reduce([near] + [np.roll(near, k, ax) for k in (-1, 1) for ax in (0, 1)])
        dye(np.maximum(core, near * low * (1 - sm(half + 10, half + 18, far)) * sm(s0 - .14, s0, sat) * (1 - sm(.3, .7, M[..., 4]))), to, .22, C.get("rangk", 1.35))
    if "gul" in C: # qo'l va bo'yin terisi qoladi; oyoqda faqat gulli mato bo'yaladi (oyoq kiyimi qora)
        low = sm(F["chin"] - .02, F["chin"] - .09, y) * np.maximum(sm(.10, .20, y), sm(.28, .42, sat) * sm(.14, .22, v)); flesh = sm(2, 8, hh) * (1 - sm(34, 42, hh)) * sm(.12, .20, sat) * (1 - sm(.58, .70, sat)) * sm(.40, .52, v); palm = sm(-10, -2, hh) * (1 - sm(38, 46, hh)) * sm(.12, .20, sat) * (1 - sm(.60, .70, sat)) * sm(.24, .34, v); palm = sum(np.roll(np.roll(palm, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)) / 9; bare = np.maximum(sm(.25, .6, M[..., 4]) * sm(.35, .7, palm), flesh * sm(F["chin"] - C.get("yoqa", .16), F["chin"] - C.get("yoqa", .16) + .02, y) * (1 - sm(.075, .095, ax)) * (z > F["ez"])); dye(body * low * (1 - bare) * (1 - C.get("gulk", .2)), C["gul"], .30, 1.25)
    face = head * sm(F["ez"] - .010, F["ez"] + .022, z) * (1 - sm(F["ny"] + .070 * s, F["ny"] + .086 * s, y))
    if "romol" in C: dye(np.maximum(head, sm(F["chin"] - .16, F["chin"] - .10, y) * (z < F["ez"] + .02) * (ax < F["half"] * 1.25)) * (1 - face * sm(.5, .8, skin + face * .6)), C["romol"], .28, 1.15)
    if "soch" in C: low = sm(C.get("sochpast", 9) - .02, C.get("sochpast", 9), y); dye(np.maximum(head * (1 - sm(-.004, .012, F["ny"] + .055 * s - y) * face), low * (1 - head)) * (1 - sm(.26, .36, v)), C["soch"], .55, 3.0)
    if "tish" in C: x0, x1, y0, y1 = [q * s for q in C["tish"]]; Y = y - F["ny"]; k = head * sm(x0 - .003, x0 + .003, x) * (1 - sm(x1 - .003, x1 + .003, x)) * sm(-y1 - .002, -y1 + .002, Y) * (1 - sm(-y0 - .002, -y0 + .002, Y)) * sm(.46, .56, v) * (1 - sm(.20, .27, sat)); dye(k, [172, 104, 98], .55, .45)
    if "tana" in C: neck = sm(F["chin"] - .085, F["chin"] - .065, y) * (1 - sm(.065, .085, ax)) * skin; dye(body * sm(.850, .872, y) * (1 - neck) * sm(.26, .38, v), C["tana"], .20, 1.0)
    def yangi(m, c, k): # eski matoning naqshi ko'rinmaydigan yangi mato; faqat mayda burmalar soyasi qoladi
        nonlocal out; from scipy.ndimage import gaussian_filter as GF; d = np.clip(GF(lum, 1.5) / (GF(lum, 14) + .03), .5, 1.5); m = np.clip(m, 0, 1)[..., None]; out = out * (1 - m) + np.clip(np.array(c, np.float32) / 255 * (1 - k + k * d[..., None]), 0, 1) * m
    t = F["top"]; Yb = y / t; arm = np.maximum(M[..., 4], M[..., 5])
    if "xalat" in C: # oshpaz xalati: beldan pastgacha, yengi bilakkacha; bo'yin va panja qoladi
        yq = 1 - sm(.050, .066, ax) * 0; neck = (sm(F["chin"] - .060, F["chin"] - .045, y) * (1 - sm(.062, .078, ax))); k = (hd < .4) * sm(.462, .468, Yb) * (1 - sm(.35, .6, M[..., 4])) * (1 - neck) * (np.where(ax < .24, 1, 1)); yangi(k, C["xalat"], .16); lab = k * (1 - sm(.0016, .003, abs(ax - .0) )) * (z > 0) * .35; dye(lab, [60, 60, 60], .6, .3)
    if "fartuk" in C: # old tomonga yopilgan fartuk: ko'krak qismi, bo'yin va bel tasmasi; bel: odam bo'yining ulushi
        q = C["fartuk"]; bel = q.get("bel", .60); y1 = q.get("yuqori", .785); y0 = q.get("past", .33); w = np.interp(Yb, [y0, bel - .015, bel + .012, y1], [q.get("en", .20), q.get("en", .20), .135, .098]); on = (1 - sm(.3, .5, arm)) * (hd < .3); fr = sm(q.get("z0", .0) - .004, q.get("z0", .0) + .004, z)
        m = on * fr * (1 - sm(w - .003, w + .003, ax)) * sm(y0 - .003, y0 + .003, Yb) * (1 - sm(y1 - .003, y1 + .003, Yb)); tie = on * (1 - sm(.010, .014, abs(Yb - bel))) * (1 - fr) * (ax < q.get("belen", .215)); strap = on * (1 - sm(.011, .015, abs(ax - np.interp(Yb, [y1, .86], [.086, .070])))) * sm(y1 - .004, y1, Yb) * (1 - sm(.855, .865, Yb))
        edge = m * np.maximum(sm(w - .010, w - .006, ax), 1 - sm(y0 + .005, y0 + .008, Yb)); pocket = m * (1 - sm(.0014, .0026, abs(Yb - (bel - .085)))) * (ax < .085); yangi(np.maximum.reduce([m, tie, strap]), q["rang"], .14); yangi(np.maximum(edge * .45, pocket * .75), [v * .5 for v in q["rang"]], .1)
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
    elif sys.argv[1] == "lab": save(lab(load(sys.argv[2]), sys.argv[4], json.loads(sys.argv[5])), sys.argv[3], 95)
    elif sys.argv[1] == "libos": save(libos(load(sys.argv[2]), sys.argv[4], json.loads(sys.argv[5])), sys.argv[3], 84)
    elif sys.argv[1] == "tekis": save(tekis(load(sys.argv[2]), sys.argv[4]), sys.argv[3])
    elif sys.argv[1] == "qol": save(qol(load(sys.argv[2]), sys.argv[4]), sys.argv[3], int(sys.argv[5]) if len(sys.argv) > 5 else 80)
    else: save(odam(load(sys.argv[1]), sys.argv[3], C := json.loads(sys.argv[4])), sys.argv[2], C.get("sifat", 72))
