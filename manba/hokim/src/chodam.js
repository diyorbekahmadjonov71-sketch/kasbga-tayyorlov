// Chegara postidagi odamlar: YPX o'yinidagi haqiqiy odam modellari (shahar-odam.js). Chegarachi va bojxonachi formasi
// YPX formasidan bo'yab olinadi: nur qaytaruvchi chiziqlar olib tashlanadi, mato rangi o'zgaradi, yuz va qo'llar o'zgarmaydi.
import * as THREE from "three";

/** where a part of the body is on the texture: triangles whose corners all pass ok(height, vertex) */
function placeMask(geo, w, h, ok) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d", { willReadFrequently: true }), P = geo.attributes.position, U = geo.attributes.uv, I = geo.index; x.fillStyle = "#fff";
  const n = I ? I.count : P.count, at = (k) => (I ? I.getX(k) : k);
  for (let k = 0; k < n; k += 3) { const v = [at(k), at(k + 1), at(k + 2)]; if (!v.every((q) => ok(P.getY(q), q))) continue; x.beginPath(); v.forEach((q, j) => { const px = U.getX(q) * w, py = (1 - U.getY(q)) * h; if (j) x.lineTo(px, py); else x.moveTo(px, py); }); x.closePath(); x.fill(); x.lineWidth = 2; x.strokeStyle = "#fff"; x.stroke(); }
  const a = x.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) m[i] = a[i * 4 + 3] > 0 ? 1 : 0; return m;
}
/** paints a uniform texture: the cloth takes colour col (sRGB 0..1), stripes and badges become cloth; skin and shoes stay */
function repaint(img, col, geo, names) {
  const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); const d = x.getImageData(0, 0, w, h), a = d.data, n = w * h;
  const skin = new Uint8Array(n); for (let i = 0; i < n; i++) { const r = a[i * 4] / 255, g = a[i * 4 + 1] / 255, b = a[i * 4 + 2] / 255, mx = Math.max(r, g, b); if (r > g + .02 && r - b > .08 && mx > .2) skin[i] = 1; }
  // near the skin (eyes, lips, teeth, nails) nothing changes
  const R = 4, t1 = new Uint8Array(n), near = new Uint8Array(n);
  for (let y = 0; y < h; y++) { let c = 0; for (let k = 0; k <= R && k < w; k++) c += skin[y * w + k]; for (let q = 0; q < w; q++) { t1[y * w + q] = c > 0 ? 1 : 0; const o = q - R, p = q + R + 1; if (o >= 0) c -= skin[y * w + o]; if (p < w) c += skin[y * w + p]; } }
  for (let q = 0; q < w; q++) { let c = 0; for (let k = 0; k <= R && k < h; k++) c += t1[k * w + q]; for (let y = 0; y < h; y++) { near[y * w + q] = c > 0 ? 1 : 0; const o = y - R, p = y + R + 1; if (o >= 0) c -= t1[o * w + q]; if (p < h) c += t1[p * w + q]; } }
  const top = geo.attributes.position.array.reduce((m, v, i) => i % 3 === 1 && v > m ? v : m, 0), k0 = top / 1.8, shoe = placeMask(geo, w, h, (y) => y < .115), belt = placeMask(geo, w, h, (y) => y > .915 * k0 && y < 1.0 * k0), head = placeMask(geo, w, h, (y) => y > top - .36 * k0), cap = placeMask(geo, w, h, (y) => y > top - .1 * k0);
  // bare skin is only on the head, the neck and the hands: what looks like skin elsewhere is the edge of a stripe
  const J = geo.attributes.aJ, W4 = geo.attributes.aW, bare = placeMask(geo, w, h, (y, q) => { if (y > top - .42 * k0) return true; for (let c = 0; c < 3; c++) if (W4.array[q * 4 + c] > 60 && /Hand/.test(names[J.array[q * 4 + c]])) return true; return false; }); for (let i = 0; i < n; i++) if (!bare[i]) near[i] = 0;
  let sum = 0, cnt = 0, blue = 0; for (let i = 0; i < n; i++) { if (near[i]) continue; const L = (a[i * 4] * .3 + a[i * 4 + 1] * .59 + a[i * 4 + 2] * .11) / 255; if (L < .25) { sum += L; cnt++; blue += (a[i * 4 + 2] - a[i * 4]) / 255; } } const L0 = cnt ? sum / cnt : .1, black = blue / cnt < .045; // black: the cloth itself has no colour (the woman officer)
  // the reflective stripes and the badges, with 3 pixels around them: their soft edges are darker than the cloth and left black specks
  const band = new Uint8Array(n); for (let i = 0; i < n; i++) { if (near[i] || shoe[i]) continue; const r = a[i * 4] / 255, g = a[i * 4 + 1] / 255, b = a[i * 4 + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (!((g > b + .10 && r > b + .04 && mx > .3) || (mx - mn < .10 && r * .3 + g * .59 + b * .11 > .28))) continue; const X = i % w, Y = i / w | 0; for (let y = Math.max(0, Y - 3); y <= Math.min(h - 1, Y + 3); y++) for (let q = Math.max(0, X - 3); q <= Math.min(w - 1, X + 3); q++) band[y * w + q] = 1; }
  for (let i = 0; i < n; i++) {
    if (near[i]) { if (!(a[i * 4 + 1] > a[i * 4] + 4 && a[i * 4 + 1] > a[i * 4 + 2] + 36)) continue; band[i] = 1; } if (shoe[i]) { const q = Math.min(a[i * 4], a[i * 4 + 1], a[i * 4 + 2]) * .8; a[i * 4] = a[i * 4 + 1] = q; a[i * 4 + 2] = q * 1.05; continue; } const r = a[i * 4] / 255, g = a[i * 4 + 1] / 255, b = a[i * 4 + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b); let L = r * .3 + g * .59 + b * .11;
    if (band[i]) L = L0 * (.9 + .2 * ((i * 2654435761 >>> 24) / 255));
    else if (belt[i] && (black || b - r < .045)) { const q = Math.min(.17, L * .8); a[i * 4] = q * 272; a[i * 4 + 1] = q * 250; a[i * 4 + 2] = q * 225; continue; } // a leather belt
    else if (head[i] && b - r < .045 && (L < .1 || !cap[i]) && !(black && cap[i])) { const q = L * .9; a[i * 4] = a[i * 4 + 1] = a[i * 4 + 2] = q * 255; continue; } // hair and the peak of the cap stay as they are
    const k = Math.min(2.4, Math.max(.45, L / L0)); a[i * 4] = Math.min(255, col[0] * k * 255); a[i * 4 + 1] = Math.min(255, col[1] * k * 255); a[i * 4 + 2] = Math.min(255, col[2] * k * 255);
  }
  x.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.flipY = true; t.anisotropy = 4; return t;
}
/** where on the texture a part of the body is: the triangles whose vertices mostly follow the given bones */
function partMask(geo, names, want, w, h, grow = 1.5) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d", { willReadFrequently: true }), U = geo.attributes.uv, J = geo.attributes.aJ, Wt = geo.attributes.aW, I = geo.index; x.fillStyle = "#fff"; x.strokeStyle = "#fff"; x.lineWidth = grow; x.lineJoin = "round";
  const ok = names.map((n) => want(n)), dom = (q) => { let b = 0, bw = -1; for (let c = 0; c < 3; c++) { const v = Wt.array[q * 4 + c]; if (v > bw) { bw = v; b = J.array[q * 4 + c]; } } return b; };
  const n = I ? I.count : U.count, at = (k) => (I ? I.getX(k) : k);
  for (let k = 0; k < n; k += 3) { const v = [at(k), at(k + 1), at(k + 2)]; if (v.filter((q) => ok[dom(q)]).length < 2) continue; x.beginPath(); v.forEach((q, j) => { const px = U.getX(q) * w, py = (1 - U.getY(q)) * h; if (j) x.lineTo(px, py); else x.moveTo(px, py); }); x.closePath(); x.fill(); x.stroke(); }
  const a = x.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) m[i] = a[i * 4 + 3] > 0 ? 1 : 0; return m;
}
const TOP = (n) => /Spine|Shoulder|Arm/.test(n) && !/Hand/.test(n), LEGS = (n) => /^(Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg)$/.test(n), KEEP = (n) => /Head|head|Hand|Foot|Toe/.test(n);
const lum = (r, g, b) => r * .3 + g * .59 + b * .11;
/** the main colour of the cloth under a mask: the mean of the pixels close to the mean, twice */
function mainColour(a, mask) {
  let m = [0, 0, 0], c = 0; for (let i = 0; i < mask.length; i += 2) if (mask[i]) { m[0] += a[i * 4]; m[1] += a[i * 4 + 1]; m[2] += a[i * 4 + 2]; c++; } if (!c) return null; m = m.map((v) => v / c);
  for (let it = 0; it < 3; it++) { const s = [0, 0, 0]; let k = 0; for (let i = 0; i < mask.length; i += 2) { if (!mask[i]) continue; if (dist(a, i, m) < 45) { s[0] += a[i * 4]; s[1] += a[i * 4 + 1]; s[2] += a[i * 4 + 2]; k++; } } if (k) m = s.map((v) => v / k); }
  return m;
}
/** how far a pixel is from a cloth colour: the hue counts fully, light and shade only a little */
function dist(a, i, m) { const r = a[i * 4], g = a[i * 4 + 1], b = a[i * 4 + 2], l = Math.max(1, lum(r, g, b)), L = Math.max(1, lum(m[0], m[1], m[2])); return Math.abs(r - l - (m[0] - L)) + Math.abs(g - l - (m[1] - L)) + Math.abs(b - l - (m[2] - L)) + 55 * Math.abs(Math.log(l / L)); }
/** the cloth takes the new colours: every pixel outside the face, hands and shoes goes to the nearer of the two cloths, keeping its folds */
function recolor(a, keep, cloths) {
  for (let i = 0; i < keep.length; i++) {
    if (keep[i]) continue; let best = null, bd = 1e9; for (const c of cloths) { const d = dist(a, i, c.m); if (d < bd) { bd = d; best = c; } } if (!best || !best.col) continue; const wgt = bd < 38 ? 1 : bd < 62 ? (62 - bd) / 24 : 0; if (!wgt) continue;
    const r = a[i * 4], g = a[i * 4 + 1], b = a[i * 4 + 2], k = lum(r, g, b) / Math.max(1, lum(best.m[0], best.m[1], best.m[2])); for (let q = 0; q < 3; q++) { const v = Math.min(255, best.col[q] * 255 * k); a[i * 4 + q] = a[i * 4 + q] * (1 - wgt) + v * wgt; }
  }
}
/** a few more clothes for the everyday people of the pack: the same faces, other sweaters, shirts and trousers */
const VARY = {
  qiz: [[["#2f3b57"], ["#1b1c20"]], [["#8c4a5a"]], [["#6d7560"], ["#2a2b30"]], [["#b9c3cf"], ["#3b3f48"]], [["#5a2e36"], ["#1d2333"]]],
  man: [[["#eeeeea"], ["#26282c"]], [["#c9b48f"], ["#3a3328"]], [["#7d8590"], ["#1f2226"]], [["#2c3e57"], ["#5a5248"]], [["#6b3b3b"]]],
  yigit: [[["#6f7278"]], [["#26344f"], ["#2c2c2e"]], [["#56604a"]], [["#6a2f34"], ["#3a3d44"]]]
};
export const VARIANTS = Object.fromEntries(Object.entries(VARY).map(([t, l]) => [t, l.length]));
function vary(PD) {
  for (const t in VARY) { const m = PD.men[t]; if (!m) continue; const img = m.map.image, w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, top = partMask(m.geo, PD.names, TOP, w, h), legs = partMask(m.geo, PD.names, LEGS, w, h), keep = partMask(m.geo, PD.names, KEEP, w, h, 5);
    const cv0 = document.createElement("canvas"); cv0.width = w; cv0.height = h; const x0 = cv0.getContext("2d", { willReadFrequently: true }); x0.drawImage(img, 0, 0, w, h); const src = x0.getImageData(0, 0, w, h).data;
    for (let k = 0; k < top.length; k++) { if (keep[k]) top[k] = legs[k] = 0; } const mt = mainColour(src, top), ml = mainColour(src, legs);
    VARY[t].forEach(([up, lo], i) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h); const d = x.getImageData(0, 0, w, h); recolor(d.data, keep, [{ m: mt, col: hex(up[0]) }, { m: ml, col: lo ? hex(lo[0]) : null }].filter((c) => c.m)); x.putImageData(d, 0, 0); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.flipY = m.map.flipY; tx.anisotropy = 4; PD.men[t + (i + 1)] = { ...m, map: tx }; }); }
}
/** adds the border guard (chg, chgf) and the customs officer (boj, bojf) to the people pack, made from the YPX officers */
export function addUniforms(PD) {
  const make = (from, col) => ({ ...PD.men[from], map: repaint(PD.men[from].map.image, col, PD.men[from].geo, PD.names) });
  vary(PD); PD.men.chg = make("ypx", [.17, .2, .12]); PD.men.chgf = make("ypxf", [.17, .2, .12]); PD.men.boj = make("ypx", [.085, .11, .21]); PD.men.bojf = make("ypxf", [.085, .11, .21]);
  return PD;
}

const hash = (s) => { s = (s ^ 61) ^ (s >>> 16); s = (s + (s << 3)) >>> 0; s ^= s >>> 4; s = Math.imul(s, 0x27d4eb2d) >>> 0; s ^= s >>> 15; return s >>> 0; };
const hex = (c) => { const v = parseInt(String(c).slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
const OWN = { qiz: "#cbbfae", man: "#b8c6dc", yigit: "#1e1f22" }; // the colour of the top each model comes with
const CUSTOMS = "#24344d";
/** which model, cloth colour and size a person of the old game's description gets */
export function lookOf(spec = {}, other = null) {
  const s = hash((spec.seed || 1) >>> 0), f = !!spec.female, age = spec.h && spec.h < .9 ? "child" : spec.age || "adult"; // the old game drew small girls as "young" with a height
  if (spec.uniform) return { type: (spec.uniform === CUSTOMS ? "boj" : "chg") + (f ? "f" : ""), tint: [1, 1, 1], k: 1, gait: f ? "yurf" : "yur" }; // the neighbours' border guards wear green too
  let pool;
  if (age === "child") pool = [f ? "qizcha" : "bola"];
  else if (f) pool = spec.scarf || age === "old" || spec.dress === "atlas" && age !== "young" ? ["opa"] : ["qiz"]; // the opa model is a grown woman in a headscarf
  else if (spec.suit) pool = ["biz"];
  else if (age === "old" || spec.dress === "chopon" && age !== "young") pool = age === "old" ? ["bobo", "biz"] : ["man"];
  else if (age === "young") pool = ["yigit", "man"];
  else pool = ["man", "yigit", "man", "biz"];
  let type = pool[s % pool.length];
  // a passport photo of somebody else: never the same face as the one who brings it
  const base = (t) => t.replace(/\d+$/, "");
  if (other && type === base(other.type)) { const alt = (f ? ["qiz", "opa"] : ["man", "yigit", "biz", "bobo"]).filter((t) => t !== type); type = alt[s % alt.length]; }
  // the everyday clothes: the model's own or one of its variants; a given shirt colour takes the nearest one
  if (VARIANTS[type]) { let v = (s >>> 12) % (VARIANTS[type] + 1); if (spec.shirt) { const c = hex(spec.shirt), d = (q) => (q[0] - c[0]) ** 2 + (q[1] - c[1]) ** 2 + (q[2] - c[2]) ** 2, all = [OWN[type], ...VARY[type].map((q) => q[0][0])].map(hex); v = all.reduce((b, q, i) => (d(q) < d(all[b]) ? i : b), 0); } if (v) type = type + v; }
  let tint = [1, 1, 1];
  if (spec.shirt && /^(opa|bola|qizcha)$/.test(type)) { tint = hex(spec.shirt); const m = Math.max(...tint, .05); tint = tint.map((v) => .35 + .65 * v / m); }
  const k = age === "child" ? (spec.h ? .6 + spec.h * .5 : .92 + ((s >>> 4) % 10) / 100) : .97 + ((s >>> 4) % 7) / 100;
  return { type, tint, k, gait: /^(qiz\d*|opa)$/.test(type) ? "yurf" : /^(bola|qizcha)$/.test(type) ? "tez" : "yur" };
}
