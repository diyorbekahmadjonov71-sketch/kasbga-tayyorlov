// Teksturalarni ochish: rasm fayllari (webp, base64) bitta yoki ikkita .js faylda keladi, bu yerda GPU uchun qatlamlarga yig'iladi.
import * as THREE from "three";
import { drawnFacades } from "./shjoy.js";

export function loadImage(src) {
  // a page in the background never finishes img.decode(): then the plain "loaded" is enough, so that the game goes on loading while the player reads something else
  return new Promise((ok, no) => { if (!src) return no(new Error("rasm yo'q")); const im = new Image(); im.decoding = "async"; im.onerror = () => no(new Error("rasm ochilmadi")); im.onload = () => { let d = false; const f = () => { if (!d) { d = true; ok(im); } }; if (document.hidden) return f(); im.decode().then(f, f); setTimeout(f, 2500); }; im.src = src; });
}
function layers(imgs, size, mask) {
  const n = imgs.length, data = new Uint8Array(size * size * 4 * n), cv = document.createElement("canvas"); cv.width = cv.height = size; const c = cv.getContext("2d", { willReadFrequently: true }), row = size * 4;
  for (let k = 0; k < n; k++) {
    const own = Array.isArray(imgs[k]); c.drawImage(own ? imgs[k][0] : imgs[k], 0, 0, size, size); const a = c.getImageData(0, 0, size, size).data; let b = null; if (own) { c.drawImage(imgs[k][1], 0, 0, size, size); b = c.getImageData(0, 0, size, size).data; } else if (mask) { c.drawImage(mask, k % 4 * 256, Math.floor(k / 4) * 256, 256, 256, 0, 0, size, size); b = c.getImageData(0, 0, size, size).data; }
    for (let y = 0; y < size; y++) { const o = ((k + 1) * size - 1 - y) * row, s = y * row; data.set(a.subarray(s, s + row), o); if (b) for (let x = 0; x < size; x++) data[o + x * 4 + 3] = b[s + x * 4]; }
  }
  const t = new THREE.DataArrayTexture(data, size, size, n); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
/** soft random picture used everywhere to break up repeats */
export function noiseTexture(N = 256) {
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), data = new Uint8Array(N * N * 4), oct = [[4, 8, 16, 32], [8, 16, 32, 64], [16, 32, 64, 128], [4, 8, 16, 64]];
  for (let ch = 0; ch < 4; ch++) {
    const f = new Float32Array(N * N); let amp = 1; for (const q of oct[ch]) { const g = new Float32Array(q * q).map(r); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * q, v = y / N * q, x0 = Math.floor(u), y0 = Math.floor(v); let a = u - x0, b = v - y0; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const x1 = (x0 + 1) % q, y1 = (y0 + 1) % q; f[y * N + x] += amp * ((g[y0 * q + x0] * (1 - a) + g[y0 * q + x1] * a) * (1 - b) + (g[y1 * q + x0] * (1 - a) + g[y1 * q + x1] * a) * b); } amp *= .55; }
    let lo = 1e9, hi = -1e9; for (const v of f) { if (v < lo) lo = v; if (v > hi) hi = v; } for (let i = 0; i < f.length; i++) data[i * 4 + ch] = (f[i] - lo) / (hi - lo) * 255;
  }
  const t = new THREE.DataTexture(data, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
const plain = (im, srgb = true) => { const t = new THREE.Texture(im); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
export async function loadTextures(P, hi, aniso = 4) {
  const I = {}; await Promise.all(Object.entries(P).map(async ([k, v]) => { I[k] = await loadImage(v); }));
  const f = []; for (let i = 0; I["fasad" + i]; i++) f.push(I["fasad" + i]);
  const X = { fasad: layers([...f, ...drawnFacades(hi ? 1024 : 512)], hi ? 1024 : 512, I.oyna), yer: layers([I.asfalt, I.yolak, I.maysa, I.tuproq, I.bordyur, I.plita], 512), nz: noiseTexture(), barg: plain(I.barg), daraxt: plain(I.daraxt), buta: plain(I.buta), osmon: plain(I.osmon), shom: plain(I.shom) };
  X.fasad.anisotropy = X.yer.anisotropy = aniso; X.nz.anisotropy = 2; for (const k of ["osmon", "shom"]) { X[k].wrapS = THREE.RepeatWrapping; X[k].generateMipmaps = false; X[k].minFilter = THREE.LinearFilter; } X.daraxt.anisotropy = X.barg.anisotropy = 2; return X;
}
