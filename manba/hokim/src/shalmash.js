// Yuz almashtirish: bitta gavda boshqa odamning yuzi bilan. Hamma yuz rasmlari (assets/yuz) bir xil joylashgan: ko'zlar tepadan 38 %, og'iz 67 % da,
// shuning uchun bir odamning ko'zi, burni va lablari boshqasining boshiga to'g'ri tushadi; peshana, soch va furajka o'zinikida qoladi, teri rangi moslanadi.
// Shu tufayli postdagi zobitlar bir-biriga o'xshamaydi, xodim uyda esa o'z yuzi bilan furajkasiz o'tiradi.
import * as THREE from "three";

const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function pixels(img, w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); return { c, x, d: x.getImageData(0, 0, w, h) }; }
/** the skin of both cheeks */
function cheeks(a, w, h) { const s = [0, 0, 0]; let n = 0; for (let y = Math.round(h * .43); y < h * .58; y += 2) for (let x = Math.round(w * .18); x < w * .82; x += 2) { if (x > w * .32 && x < w * .68) continue; const i = (y * w + x) * 4; for (let q = 0; q < 3; q++) s[q] += a[i + q]; n++; } return s.map((v) => v / n); }
/** body, who: entries of men; top: where the borrowed face begins (part of the height from above: under the peak of a cap, over the eyebrows) */
export function swapFace(body, who, top = [.235, .285]) {
  if (!body || !who || !body.face || !who.face) return body; const im = body.face.map.image, w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, A = pixels(im, w, h), B = pixels(who.face.map.image, w, h), a = A.d.data, b = B.d.data, ca = cheeks(a, w, h), cb = cheeks(b, w, h), k = ca.map((v, q) => Math.pow(v / Math.max(8, cb[q]), .92));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const t = (y + .5) / h, u = (x + .5) / w * 2 - 1, r = Math.hypot(u, t * 2 - 1), m = step(top[0], top[1], t) * (1 - step(.66, .88, r)); if (m <= 0) continue; const i = (y * w + x) * 4, c = [0, 1, 2].map((q) => Math.min(255, b[i + q] * k[q])); if (t > .5) { c[2] = Math.min(c[2], c[0] * .86); c[1] = Math.min(c[1], c[0] * .93); } /* a shaved chin stays warm, not blue */ for (let q = 0; q < 3; q++) a[i + q] += (c[q] - a[i + q]) * m; }
  A.x.putImageData(A.d, 0, 0); const map = new THREE.CanvasTexture(A.c); map.colorSpace = THREE.SRGBColorSpace; map.flipY = true; map.anisotropy = 8; return { ...body, face: { map, box: body.face.box } };
}
/** the officer at home: his own face, but no cap: the body and the hair of somebody in everyday clothes */
export const atHome = (men, officer, body) => swapFace(men[body], men[officer], [.235, .275]);
