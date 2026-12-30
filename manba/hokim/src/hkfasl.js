// Hokim o'yinining fasllari: barg va daraxt rasmlari (kuzda sarg'aygan, qishda yalang'och shoxlar shu yerda chiziladi), maysa, dala ekinlari, tog'dagi qor.
// Rasmlar boshlash oynasi ortida bir marta tayyorlanadi, fasl almashganda faqat tayyor rasm ulanadi (o'yin qotmaydi).
import * as THREE from "three";
import { WX } from "./shobhavo.js";

const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
/** a picture with its smaller copies: thin twigs would vanish in them, so the copies get stronger edges; dots: a whole tree seen from afar would become a blob, so its copies are made of single dots, as many as the twigs cover */
function withMips(cv, like, boost, dots = false) {
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = like.anisotropy; if (!boost) return t;
  const L = [cv]; let w = cv.width, h = cv.height, p = cv, k = 0; while (w > 1 || h > 1) { w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); k++; const c = canvas(w, h), x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(p, 0, 0, w, h); L.push(c); p = c; }
  const R = rng(17); L.forEach((c, k) => { if (!k) return; const x = c.getContext("2d", { willReadFrequently: true }), d = x.getImageData(0, 0, c.width, c.height), a = d.data, m = dots ? Math.min(1, k / 2) : 0, q = dots ? boost : 1 + boost * Math.min(3, k) / 3; for (let i = 3; i < a.length; i += 4) { const v = a[i] / 255 * q; a[i] = 255 * ((1 - m) * Math.min(1, v) + m * (v > .10 + .9 * R() ? 1 : 0)); } x.putImageData(d, 0, 0); });
  t.mipmaps = L; t.generateMipmaps = false; return t;
}
/** new colours for the green of a picture: f(red, green, blue, x, y) gives the new three numbers */
function recolour(im, w, h, f) { const c = canvas(w, h), x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0, w, h); const d = x.getImageData(0, 0, w, h), a = d.data; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 4; if (a[o + 3] < 8) continue; const g = a[o + 1] - Math.max(a[o + 2], a[o] * .86); if (g < 6) continue; const k = Math.min(1, (g - 6) / 16), q = f(a[o], a[o + 1], a[o + 2], i / w, j / h); for (let b = 0; b < 3; b++) a[o + b] += (Math.min(255, q[b]) - a[o + b]) * k; } x.putImageData(d, 0, 0); return c; }
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

/** a leafless tree of the size of the picture it replaces: x0, y0 the foot, h the height, all in pixels */
function bareTree(x, x0, y0, h, w, kind, seed) {
  const r = rng(seed), tall = kind === 2; x.lineCap = "round";
  const col = (t) => { const v = 62 + 52 * t + r() * 18; return `rgb(${v * 1.08 | 0},${v * .97 | 0},${v * .86 | 0})`; };
  const limb = (a, b, dir, len, wd, lv) => { // a slightly crooked line with its own smaller ones
    let px = a, py = b; const n = Math.max(3, Math.round(len / 14)), kids = []; for (let i = 0; i < n; i++) { dir += (r() - .5) * .22 - (tall ? 0 : Math.sin(dir) * -.0) + (-Math.PI / 2 - dir) * (tall ? .10 : .035); const s = len / n, qx = px + Math.cos(dir) * s, qy = py + Math.sin(dir) * s; x.strokeStyle = col(Math.min(1, lv * .24)); x.lineWidth = Math.max(1.5, wd * (1 - i / n * .62)); x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); px = qx; py = qy; if (i > (lv ? 0 : 1)) kids.push([px, py, dir, i / n]); }
    if (lv > 3 || len < h * .035) return; for (const [kx, ky, kd, t] of kids) { const m = lv ? 1 : 2; for (let q = 0; q < m; q++) { if (r() < (lv > 1 ? .34 : .16)) continue; const sd = (q % 2 ? -1 : 1) * (r() < .5 ? 1 : -1); limb(kx, ky, kd + sd * (tall ? .28 + r() * .3 : .42 + r() * .55), len * (lv ? .56 : tall ? .30 : .50) * (1 - t * .45) * (.75 + r() * .4), wd * (.46 - lv * .02) * (1 - t * .3), lv + 1); } }
  };
  const foot = h * .30; x.strokeStyle = "#5d5143"; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + 2, y0 - foot * (tall ? .6 : 1)); x.stroke(); x.strokeStyle = "#dcdad2"; x.lineWidth = w * 1.04; x.beginPath(); x.moveTo(x0, y0 - 2); x.lineTo(x0 + 1, y0 - h * .105); x.stroke();
  if (tall) limb(x0 + 2, y0 - foot * .55, -Math.PI / 2, h * .80, w * .9, 0); else { const F = y0 - foot * .95; limb(x0 + 2, F, -Math.PI / 2 + .04, h * .62, w * .8, 0); for (const d of [-.62, .60, -.98, .95, -.30, .30]) limb(x0 + 2, F + (r() - .3) * h * .05, -Math.PI / 2 + d, h * (.52 - Math.abs(d) * .10), w * .52, 1); }
}
/** twigs that go out from the middle of the square: the bunches of the near trees in winter */
function twigs(n) { const c = canvas(n, n), x = c.getContext("2d"), r = rng(91); x.lineCap = "round"; const go = (px, py, d, len, w, lv) => { const m = 4; for (let i = 0; i < m; i++) { d += (r() - .5) * .34; const qx = px + Math.cos(d) * len / m, qy = py + Math.sin(d) * len / m, v = 84 + r() * 46; x.strokeStyle = `rgb(${v * 1.08 | 0},${v * .95 | 0},${v * .82 | 0})`; x.lineWidth = Math.max(n * .0042, w * (1 - i / m * .5)); x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); px = qx; py = qy; if (lv < 2 && (i || lv) && r() < .8) go(px, py, d + (r() < .5 ? 1 : -1) * (.4 + r() * .5), len * .5, w * .62, lv + 1); } }; for (let i = 0; i < 4; i++) go(n / 2, n / 2, i / 4 * 6.283 + r() * .9, n * .47, n * .0105, 0); return c; }

const EK = { // height (part of the full one) and colour of the fields: wheat, cotton; bolls: 1 when the cotton is ripe
  winter: [[.105, .16, .055, .14], [.10, .07, .04, 0], 0], spring: [[.115, .185, .055, .72], [.09, .17, .035, .20], 0], summer: [[.60, .40, .12, .90], [.045, .125, .022, .84], 0], autumn: [[.44, .33, .14, .20], [.10, .115, .03, .80], 1],
};
const GR = { winter: [1.18, 1.0, .74], spring: [.98, 1.06, .92], summer: [1.12, 1.02, .78], autumn: [1.18, 1.0, .74] }, SN = { winter: 120, spring: 330, summer: 660, autumn: 470 };

export function fasl(S, { ek, mt, vines, q, renderer }) {
  const { tex } = S, bi = tex.barg.image, di = tex.daraxt.image, k = q.hi ? 1 : .5, W = Math.round(di.width * k), H = Math.round(di.height * k), B = Math.round(bi.width * k), P = { summer: [null, null] };
  const patch = (x, y) => .5 + .5 * Math.sin(x * 37 + Math.sin(y * 23) * 2.2) * Math.cos(y * 31 + x * 9);
  P.spring = [withMips(recolour(bi, B, B, (r, g, b) => [r * 1.04 + 4, g * 1.05 + 4, b * .94]), tex.barg), withMips(recolour(di, W, H, (r, g, b, x) => (x > .75 ? [r, g, b] : [r * 1.05 + 3, g * 1.06 + 4, b * .92])), tex.daraxt)];
  const AUT = [[1.18, 1.0, .56], [1.22, .86, .50], [1.36, 1.17, .42]];
  P.autumn = [withMips(recolour(bi, B, B, (r, g, b, x, y) => { const p = patch(x, y); return [g * (1.10 + .24 * p) + 12, g * (1.02 - .22 * p) + 8, b * .62 + 2]; }), tex.barg), withMips(recolour(di, W, H, (r, g, b, x, y) => { const c = AUT[Math.min(2, Math.floor(x * 4))]; if (x > .75) return [r, g, b]; const p = patch(x * 5, y * 5); return [g * c[0] * (.92 + .16 * p) + 9, g * c[1] * (1.06 - .20 * p) + 6, b * c[2] + 2]; }), tex.daraxt)];
  { const c = canvas(W, H), x = c.getContext("2d"), u = W / 4; x.drawImage(di, di.width * .75, 0, di.width * .25, di.height, u * 3, 0, u, H); [[.5, 0, 77], [.5, 1, 1313], [.5, 2, 909]].forEach(([f, kind, s], i) => { x.save(); x.beginPath(); x.rect(u * i + 2, 0, u - 4, H); x.clip(); bareTree(x, u * (i + f), H - 2, H * .985, W * (kind === 2 ? .0062 : .0078), kind, s); x.restore(); }); P.winter = [withMips(twigs(B), tex.barg, .55), withMips(c, tex.daraxt, 1.2, true)]; }
  if (renderer) for (const l of Object.values(P)) for (const t of l) if (t) renderer.initTexture(t);
  const X = { snow: 0, name: "" }, V = (a, b) => a.set(b[0], b[1], b[2], b[3]);
  X.set = (s) => { if (!EK[s]) s = "spring"; X.name = s; const [a, b] = P[s]; S.trees.season(a, b); S.trees.refresh(); WX.grass.value.set(...GR[s]); const u = ek.userData.u, E = EK[s]; V(u.uEk.value[0], E[0]); V(u.uEk.value[1], E[1]); u.uOq.value = E[2]; mt.userData.u.line.value = SN[s]; vines.season(s, a); X.snow = s === "winter" ? .82 : 0; };
  return X;
}
