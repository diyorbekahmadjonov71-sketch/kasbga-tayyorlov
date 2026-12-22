#!/usr/bin/env python3
# YPX xodimining uyi uchun rasmlar (gilam, pol, deraza, javon, so'zana, fikus): asl rasmlar -> webp.
# python3 uy.py <asl rasmlar papkasi> <chiqish papkasi>
import sys, os, numpy as np, cv2
from PIL import Image
S, O = sys.argv[1:3]; rd = lambda n: Image.open(f"{S}/u_{n}.png").convert("RGB")
def save(im, n, q, **k): im.save(f"{O}/u_{n}.webp", quality=q, method=6, **k); print(n, im.size, os.path.getsize(f"{O}/u_{n}.webp"))
def part(im, x0, y0, x1, y1): w, h = im.size; return im.crop((int(x0*w), int(y0*h), int(x1*w), int(y1*h)))
save(part(rd("gilam"), .006, .022, .994, .985).resize((1024, 672), Image.LANCZOS), "gilam", 56)
save(rd("pol").resize((768, 768), Image.LANCZOS), "pol", 55)
save(part(rd("deraza"), .137, .108, .873, 1).resize((960, 864), Image.LANCZOS), "deraza", 62)
save(rd("stenka").resize((1360, 765), Image.LANCZOS), "stenka", 56)
save(part(rd("suzani"), .012, .012, .988, .988).resize((640, 480), Image.LANCZOS), "suzani", 55)
# the plant is cut out of its magenta background
a = np.array(rd("ficus")).astype(np.float32); m = np.minimum(a[..., 0], a[..., 2])-a[..., 1]; al = 1-np.clip((m-22)/90, 0, 1); sp = np.maximum(m, 0)*(al < 1); a[..., 0] -= sp*.95; a[..., 2] -= sp*.95
ys, xs = np.where(al > .5); b = np.dstack([np.clip(a, 0, 255), al*255]).astype(np.uint8)[ys.min():ys.max()+1, xs.min():xs.max()+1]; k = 512/b.shape[0]
rgb, w = b[..., :3].astype(np.float32), (b[..., 3:] > 128).astype(np.float32); f = rgb*w; 
for r in (5, 15, 45, 135): c = cv2.blur(f, (r, r)); d = cv2.blur(w, (r, r)).reshape(*w.shape[:2], 1); rgb = np.where(w > .5, rgb, np.where(d > 1e-3, c/np.maximum(d, 1e-3), rgb)); f = np.where(w > .5, f, np.where(d > 1e-3, rgb, 0)); w = np.maximum(w, (d > 1e-3).astype(np.float32))
save(Image.fromarray(np.dstack([rgb.astype(np.uint8), b[..., 3]])).resize((int(b.shape[1]*k), 512), Image.LANCZOS), "ficus", 60, alpha_quality=80, exact=True); print("ficus eni/bo'yi", round(b.shape[1]/b.shape[0], 3))
