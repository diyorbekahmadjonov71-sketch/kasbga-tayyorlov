// Toshkentdagi Vestminster xalqaro universiteti: g'ishtli bosh bino, pog'onali tirgaklar, uch xil deraza, o'yma ayvon, maysazor. Asosi OpenStreetMap'dan, qavat va oraliqlar ochiq litsenziyali suratlardan o'lchangan (CC BY-SA 4.0: Jamshid Nurkulov, Robiyaaa, Галиев Ярослав; faqat o'lchash uchun, rasm sifatida ishlatilmagan).
import { archO, boxO, inset, lerp, rnd } from "./asbob.js";

const O = [[1797.1, 1932], [1798.1, 1931.2], [1809.7, 1946.8], [1808.2, 1947.9], [1824.5, 1969.9], [1817.2, 1974.5], [1802.5, 1980.2], [1796.7, 1967.7], [1801.6, 1965.3], [1793, 1953], [1787.1, 1957.2], [1776.1, 1941.3], [1780.6, 1938.3], [1771.9, 1925.8], [1760.8, 1933.5], [1765.6, 1940.4], [1750.8, 1950.6], [1737.5, 1931.5], [1762.3, 1914.4], [1757.7, 1907.7], [1739.4, 1920.3], [1733.3, 1911.4], [1765.4, 1889.1]];
export const VEST = { x: 1780, z: 1935, hide: [[1777.1, 1932.9, 2733]] };
const BR = "#b1a184", BL = "#c0b194", DK = "#97886c", MET = "#40474b", RAMKA = "#573629", GRAN = "#5d322b", SHISHA = "#2c3a42";
const g3 = (G, c = BR, t = 150) => G.set(c, 3, t);
// heights of a storey row: ground windows [sill, straight part, rise], first and second floor [sill, height], width; where the bands run
const QANOT = { top: 14.6, post: 15.5, g: [1.75, 1.5, .95], f: [6.45, 2.4], s: [11.9, 1.5], w: 1.42, mid: 1, sup: 1 }, ORTA = { top: 16.35, post: 17.75, g: [1.55, 1.6, .95], f: [6.4, 3.2], s: [12.0, 2.3], w: 1.72, mid: 2, sup: 2 };

/** a wooden window in the opening o: sides of the opening, frame, bars, glass. mid: number of upright bars, tr: heights of the cross bars */
function deraza(G, o, dep, mid, tr, x, y0) {
  g3(G, DK); G.reveal(o, 0, -dep, 1, .55); G.set(RAMKA, 0); const z = -dep + .07; G.frame(o, .085, z, .06, 0, o.length / 2, .85); let xa = 1e9, xb = -1e9, yb = -1e9; for (let i = 0; i < o.length; i += 2) { xa = Math.min(xa, o[i]); xb = Math.max(xb, o[i]); yb = Math.max(yb, o[i + 1]); }
  const topAt = (q) => { let t = y0; for (let i = 0, n = o.length; i < n; i += 2) { const j = (i + 2) % n, a = o[i], b = o[j]; if ((a <= q && b >= q) || (b <= q && a >= q)) { const f = Math.abs(b - a) < 1e-6 ? 0 : (q - a) / (b - a); t = Math.max(t, o[i + 1] + (o[j + 1] - o[i + 1]) * f); } } return t; };
  for (let k = 1; k <= mid; k++) { const q = lerp(xa, xb, k / (mid + 1)); G.box(q - .035, y0, z - .06, q + .035, topAt(q) - .02, z, "bdt", .85); } for (const y of tr) G.box(xa + .02, y - .035, z - .06, xb - .02, y + .035, z - .003, "blr", .85);
  G.set(SHISHA, 12, Math.round((xb - xa) / .05), Math.min(255, Math.round((yb - y0) / .05)), 150); const du = G.du, dv = G.dv; G.du = -xa; G.dv = -y0; G.pane(o, -dep + .02, .8); G.du = du; G.dv = dv;
}
/** bricks laid along an arch: the corners from..to of the outline o, w wide, proud by z */
function ravoq(G, o, from, to, w, z) { const I = inset(o, -w), g = (i) => [o[i * 2], o[i * 2 + 1]], h = (i) => [I[i * 2], I[i * 2 + 1]]; let s = 0; for (let i = from; i < to; i++) { const a = g(i), b = g(i + 1), c = h(i + 1), d = h(i), l = Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.12, uv = [[0, s], [0, s + l], [w, s + l], [w, s]], q = a[0] > b[0] ? [a, d, c, b] : [a, b, c, d], u = a[0] > b[0] ? [uv[0], uv[3], uv[2], uv[1]] : uv; G.quad(...q.map(([x, y]) => [x, y, z]), 1, u); const e = a[0] > b[0] ? [d, c] : [c, d]; G.quad([e[1][0], e[1][1], z], [e[0][0], e[0][1], z], [e[0][0], e[0][1], 0], [e[1][0], e[1][1], 0], .9); s += l; } }
/** one bay from x0, w wide, between two buttresses */
function oraliq(G, x0, w, T, seed) {
  const c = x0 + w / 2, ww = T.w, [gy, gh, gr] = T.g, [fy, fh] = T.f, [sy, sh] = T.s, og = archO(c, gy, ww, gh, gr, 5, true), of = boxO(c, fy, ww, fh), os = boxO(c, sy, ww, sh), a = x0 + .3, b = x0 + w - .3;
  g3(G); G.wall(x0, .85, x0 + w, T.top, 0, [og, of, os]); deraza(G, og, .28, 1, [gy + gh * .62], c, gy); deraza(G, of, .26, T.mid, T.mid > 1 ? [fy + fh * .36, fy + fh * .68] : [fy + fh * .62], c, fy); deraza(G, os, .24, T.sup, T.sup > 1 ? [sy + sh * .5] : [], c, sy);
  // arches of brick
  g3(G, BL, 170); ravoq(G, og, 2, og.length / 2 - 1, .30, .05); { const s = archO(c, fy + fh - .02, ww + .1, .02, .36, 5), n = s.length / 2; ravoq(G, s, 2, n - 1, .27, .06); g3(G, DK); G.pane(s.slice(4), .012, .72); }
  // sill with little brackets, bands, plates of tin
  g3(G, BL); G.box(c - ww / 2 - .14, gy - .12, 0, c + ww / 2 + .14, gy, .13, "b"); for (const q of [-.52, -.18, .18, .52]) G.box(c + q - .06, gy - .42, 0, c + q + .06, gy - .12, .08, "bt");
  const band = (y, z, m = true) => { g3(G, BL); G.box(x0, y - .13, 0, x0 + w, y, z, "blr"); if (m) { G.set(MET, 0); G.box(x0, y, 0, x0 + w, y + .035, z + .05, "blr"); } }; band(5.02, .10); band(6.36, .12); band(T.up1 = sy - .16, .10);
  // the stepped pattern over the ground windows
  g3(G, BL); for (const [h, y] of [[.86, 4.72], [.54, 4.56], [.24, 4.40]]) if (y > gy + gh + gr + .3 || h > .8) G.box(c - h / 2 * (w / 2.8), y, 0, c + h / 2 * (w / 2.8), y + .15, .05, "b");
  // crosses between two bands under the first floor
  { const y0 = 5.40, y1 = 5.98, n = Math.max(3, Math.round((b - a) / .46)), s = (b - a) / n; g3(G, DK); G.rect(a, y0, b, y1, .012, .8); g3(G, BL, 170); G.box(a - .06, y1, 0, b + .06, y1 + .07, .055, "b"); G.box(a - .06, y0 - .07, 0, b + .06, y0, .055, "b"); for (let i = 0; i < n; i++) { const x = a + s * (i + .5), hw = s * .42, hh = (y1 - y0) * .46, m = (y0 + y1) / 2, t = .042; G.quad([x - hw - t, m - hh, .05], [x - hw + t, m - hh, .05], [x + hw + t, m + hh, .05], [x + hw - t, m + hh, .05]); G.quad([x + hw - t, m - hh, .052], [x + hw + t, m - hh, .052], [x - hw + t, m + hh, .052], [x - hw - t, m + hh, .052]); } }
  // frieze of corbels over the first floor; niches under the second
  const fb = T.top < 15 ? 9.98 : 11.2; g3(G, BL); G.box(x0, fb + .18, 0, x0 + w, fb + .36, .13, "blr"); const n = Math.max(5, Math.round((b - a) / .36)); for (let i = 0; i < n; i++) { const x = lerp(a, b, (i + .5) / n), low = i === 0 || i === n - 1 ? .46 : i === 1 || i === n - 2 ? .3 : .16; G.box(x - .085, fb + .18 - low, 0, x + .085, fb + .18, .10, "bt"); }
  if (T.top < 15) { g3(G, BL); G.box(x0, 10.54, 0, x0 + w, 10.66, .08, "blr"); const y0 = 10.74, y1 = 11.52, m = 7; g3(G, DK); G.rect(a, y0, b, y1, .01, .78); g3(G, BL); for (let i = 0; i <= m; i++) { const x = lerp(a, b, i / m); G.box(x - .055, y0, 0, x + .055, y1, .07, "bdt"); } }
  // over the top windows, under the eaves
  g3(G, BL); G.box(c - ww / 2 - .2, sy + sh + .13, 0, c + ww / 2 + .2, sy + sh + .24, .06, "b"); G.box(a, T.top - .72, 0, b, T.top - .6, .05, "b"); G.box(x0, T.top - .24, 0, x0 + w, T.top - .02, .12, "blr"); G.set(MET, 0); G.box(x0, T.top - .04, -.2, x0 + w, T.top + .13, .34, "lr");
  G.set(GRAN, 4, 26, 18, 100); G.box(x0, 0, 0, x0 + w, .85, .10, "blrd");
}
/** stepped buttress at x: three stages, tin caps, a slit in the lowest one, the post over the roof */
function tirgak(G, x, T, k = 1) {
  const slit = (q, y0, y1, w, z) => { g3(G, "#4a4032"); G.rect(q - w / 2, y0, q + w / 2, y1, z + .004, .55); }, st = (w, y0, y1, d, s = "bd") => G.box(x - w / 2 * k, y0, 0, x + w / 2 * k, y1, d, s), cap = (w, y, d0, d1, h) => { G.set("#5d5e5c", 0); const a = x - w / 2 * k, b = x + w / 2 * k; G.quad([a, y, d0], [b, y, d0], [b, y + h, d1], [a, y + h, d1]); G.tri([a, y, d1], [a, y, d0], [a, y + h, d1]); G.tri([b, y, d0], [b, y, d1], [b, y + h, d1]); };
  G.set(GRAN, 4, 26, 18, 100); st(1.12, 0, .85, .78, "bd"); g3(G); st(.98, .85, 3.25, .64, "bdt"); g3(G, BL); st(1.06, 2.72, 2.86, .69); st(1.06, 3.1, 3.27, .71); st(.62, 1.1, 1.22, .68); slit(x, 1.35, 2.6, .13, .64); slit(x - .2 * k, 1.75, 2.6, .10, .64); slit(x + .2 * k, 1.75, 2.6, .10, .64); cap(1.1, 3.27, .76, .40, .42);
  g3(G); st(.76, 3.27, 6.95, .42, "bdt"); g3(G, BL); st(.80, 6.62, 6.78, .46); st(.92, 6.95, 7.14, .50); st(.70, 7.14, 7.34, .42); st(.50, 7.34, 7.56, .34); slit(x, 5.9, 6.55, .12, .42);
  const s = T.s[0]; g3(G); st(.52, 7.3, T.top, .25, "bdt"); g3(G, BL); st(.66, s - .1, s + .06, .33); st(.60, s + .06, s + .24, .30); for (const y of [T.f[0] + T.f[1] + .35, s + 1.75]) for (const q of [-.1, 0, .1]) slit(x + q, y, y + .26, .045, .25);
  g3(G); G.box(x - .30 * k, T.top - .05, -.34, x + .30 * k, T.post - .16, .29, "d"); g3(G, BL); G.box(x - .37 * k, T.post - .16, -.41, x + .37 * k, T.post, .36, ""); G.set(MET, 0); G.box(x - .33 * k, T.post, -.37, x + .33 * k, T.post + .05, .32, "d");
}
/** a front of n bays between points a and b (a on the left of the one who looks at it) */
function old(G, F, a, b, n, T, { e0 = .5, e1 = .5, big = false, y = 0 } = {}) {
  G.along(a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = (L - e0 - e1) / n; g3(G); G.rect(0, .85, e0, T.top, 0); G.rect(L - e1, .85, L, T.top, 0); G.set(GRAN, 4, 26, 18, 100); G.box(0, 0, 0, e0, .85, .1, "bd"); G.box(L - e1, 0, 0, L, .85, .1, "bd");
  for (let i = 0; i < n; i++) oraliq(G, e0 + w * i, w, T, i); for (let i = big ? 1 : 0; i <= (big ? n - 1 : n); i++) tirgak(G, e0 + w * i, T); if (big) for (const x of [e0 * .5, L - e1 * .5]) { tirgak(G, x, { ...T, post: T.post + .15 }, 1.22); }
  if (F) { const p = (x) => { const [X, Z] = G.world(x, .12); return [X, T.top + .1, Z]; }; for (let i = 0; i < n; i++) F.line([p(e0 + w * i + .35), p(e0 + w * (i + 1) - .35)], .62, "#2b3033", { step: .10, w: .009 }); }
  // rain pipe
  G.set("#39434a", 0); G.cyl(L - e1 - w * (n > 10 ? 9 : 0) - .42, .3, .12, .06, .06, T.top - .4, 7); G.at(0, 0, 0);
}
/** the plain sides towards the yards: brick, windows, bands */
function yon(G, a, b, T = QANOT) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); G.along(a, b); const n = Math.floor((L - 1) / 2.9); if (n < 1) { g3(G); G.rect(0, 0, L, T.top, 0); G.set(MET, 0); G.box(0, T.top - .04, -.2, L, T.top + .13, .25, "lr"); G.at(0, 0, 0); return; } const e = (L - n * 2.9) / 2, H = []; for (let i = 0; i < n; i++) { const c = e + 2.9 * (i + .5); for (const [y, h] of [[1.7, 2.3], T.f, T.s]) H.push(boxO(c, y, 1.4, h)); } g3(G); G.wall(0, 0, L, T.top, 0, H); for (const o of H) deraza(G, o, .2, 1, [], 0, o[1]); g3(G, BL); for (const y of [5.0, 10.5]) G.box(0, y - .14, 0, L, y, .09, "blr"); G.set(MET, 0); G.box(0, T.top - .04, -.2, L, T.top + .13, .3, "lr"); G.at(0, 0, 0); }

/** the porch in the middle: a deep pointed arch, side arches, turrets on the corners, granite steps */
function ayvon(G, a, b) {
  G.along(a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = L / 2, w = 4.7, d = 3.0, h = 7.15, x0 = c - w / 2, x1 = c + w / 2, X = G.X, Z = G.Z, R = G.R, front = archO(c, .85, 2.15, 2.75, 1.5, 7, true);
  const face = (f) => { const p = G.world(...f); return p; }; const [fx, fz] = face([0, d]); // the front wall of the porch
  G.at(fx, fz, R); g3(G); G.wall(x0, .85, x1, h - .5, 0, [front]); g3(G, DK); G.reveal(front, 0, -.62, 1, .7); g3(G, BL, 170); ravoq(G, front, 2, front.length / 2 - 1, .42, .06); G.set(GRAN, 4, 26, 18, 100); G.box(x0, 0, 0, c - 1.075, .85, .1, "bd"); G.box(c + 1.075, 0, 0, x1, .85, .1, "bd");
  for (const s of [-1, 1]) { const q = c + s * (w / 2 - .52), T = { ...QANOT, top: 7.1 }; G.set(GRAN, 4, 26, 18, 100); G.box(q - .62, 0, -.4, q + .62, .85, .66, "d"); g3(G); G.box(q - .5, .85, -.4, q + .5, 3.35, .5, "d"); g3(G, "#4a4032"); G.rect(q - .07, 1.35, q + .07, 2.85, .504, .5); G.rect(q - .27, 1.85, q - .17, 2.85, .504, .5); G.rect(q + .17, 1.85, q + .27, 2.85, .504, .5); g3(G, BL); G.box(q - .56, 2.98, 0, q + .56, 3.14, .56, "b"); G.box(q - .58, 3.22, 0, q + .58, 3.38, .58, "b"); G.set("#5d5e5c", 0); G.quad([q - .6, 3.38, .62], [q + .6, 3.38, .62], [q + .6, 3.8, .22], [q - .6, 3.8, .22]); g3(G); G.box(q - .4, 3.35, -.4, q + .4, 7.5, .26, "d"); g3(G, "#4a4032"); G.rect(q - .07, 5.5, q + .07, 6.8, .264, .5); g3(G, BL); G.box(q - .5, 7.05, -.5, q + .5, 7.3, .36, ""); G.box(q - .44, 7.3, -.44, q + .44, 7.62, .3, ""); G.set(MET, 0); G.box(q - .5, 7.62, -.5, q + .5, 7.69, .36, "d"); }
  // stepped parapet
  const m = 7, sp = w - 2.1; for (let i = 0; i < m; i++) { const x = c - sp / 2 + sp * (i + .5) / m, e = Math.abs(i - 3), y = h - .5 + (e === 0 ? .55 : e === 1 ? .35 : e === 2 ? .2 : .42); g3(G, i % 2 ? BR : BL); G.box(x - sp / m / 2, h - .5, -.4, x + sp / m / 2, y, .08, "d"); } g3(G, BL); G.box(c - sp / 2, 5.55, 0, c + sp / 2, 5.72, .07, "b"); for (let i = 0; i < 8; i++) { const x = c - sp / 2 + sp * (i + .5) / 8, lo = Math.abs(i - 3.5) > 2.4 ? .7 : Math.abs(i - 3.5) > 1.4 ? .45 : .22; G.box(x - .09, 6.55 - lo, 0, x + .09, 6.55, .07, "bt"); } G.box(c - sp / 2, 6.55, 0, c + sp / 2, 6.68, .1, "b");
  // the sides with a lower arch
  for (const s of [-1, 1]) { const [px, pz] = G.world(s < 0 ? x0 : x1, s < 0 ? -d : 0), g = G.R; G.at(px, pz, g + s * Math.PI / 2); const o = archO(d / 2, .85, 1.3, 2.3, .95, 5, true); g3(G); G.wall(0, .85, d, h - .35, 0, [o]); g3(G, DK); G.reveal(o, 0, -.5, 1, .7); g3(G, BL, 170); ravoq(G, o, 2, o.length / 2 - 1, .3, .05); G.set(GRAN, 4, 26, 18, 100); G.box(0, 0, 0, d / 2 - .65, .85, .1, "bd"); G.box(d / 2 + .65, 0, 0, d, .85, .1, "bd"); G.at(fx, fz, R); }
  // floor, steps, ceiling, door
  G.set(GRAN, 4, 26, 26, 100); for (let i = 0; i < 4; i++) G.box(c - 1.35 - i * .02, 0, -.5, c + 1.35 + i * .02, .62 - i * .155, .1 + i * .33, "bd"); G.box(x0 + .3, .6, -d, x1 - .3, .62, .1, "bdlr"); G.set("#23272c", 0); G.box(c - .75, .62, -d, c + .75, .635, .1, "bdlr"); for (let i = 0; i < 4; i++) G.box(c - .75, .62 - i * .155 + .001, .1 + (i - 1) * .33, c + .75, .632 - i * .155, .1 + i * .33, "bdlr");
  g3(G, DK); G.quad([x0 + .3, 5.6, -d], [x1 - .3, 5.6, -d], [x1 - .3, 5.6, -.3], [x0 + .3, 5.6, -.3], .5); G.set("#3d2417", 6, 16); const dr = archO(c, .62, 1.9, 2.4, 1.0, 5, true); G.pane(dr, -d + .05, .6); G.set("#1d2428", 12, 30, 40, 0); G.pane(boxO(c - .42, 1.5, .5, 1.5), -d + .07, .6); G.pane(boxO(c + .42, 1.5, .5, 1.5), -d + .07, .6); G.set(MET, 0); G.box(x0 - .1, h - .5, -d, x1 + .1, h - .42, -.3, "d");
  // lanterns
  for (const s of [-1, 1]) { G.set("#1b1e20", 0); G.bar([c + s * 1.35, 4.1, .1], [c + s * 1.35, 4.35, .5], .02); G.set("#ffe2ae", 11, 150); G.box(c + s * 1.35 - .1, 3.85, .4, c + s * 1.35 + .1, 4.15, .6); } G.at(X, Z, R);
}
/** white street lamp with two arms */
export function oqChiroq(G, x, z, r) { G.at(x, z, r); G.lamp(0, 0, 1); G.set("#e6e6e2", 0); G.cyl(0, .1, 0, .2, .11, 8.9, 10); G.set("#70777b", 0); for (const s of [-1, 1]) { let p = [0, 8.9, 0]; for (let k = 1; k <= 6; k++) { const t = k / 6, q = [s * (s < 0 ? 1.1 : 2.3) * t, 8.9 + Math.sin(t * 1.35) * (s < 0 ? .5 : 1.9), 0]; G.bar(p, q, .045, .04, 6); p = q; } G.set("#2c3236", 0); G.box(p[0] - (s < 0 ? .5 : 0), p[1] - .06, -.14, p[0] + (s < 0 ? 0 : .6), p[1] + .08, .14); G.set("#fff0cf", 11, 170); G.quad([p[0] - (s < 0 ? .45 : -.05), p[1] - .07, -.11], [p[0] + (s < 0 ? -.05 : .55), p[1] - .07, -.11], [p[0] + (s < 0 ? -.05 : .55), p[1] - .07, .11], [p[0] - (s < 0 ? .45 : -.05), p[1] - .07, .11]); G.set("#70777b", 0); } G.at(0, 0, 0); }

const U = [.5965, .8026], N = [.8026, -.5965]; // along the front (to the south-east) and out of it (to the street)
export const oldida = (s, o) => [1797.1 + U[0] * s + N[0] * o, 1932 + U[1] * s + N[1] * o]; // a place in front: s metres from the left corner of the right wing, o metres from the wall
export function vestminster(G, F, Y, far = false) {
  const C0 = O[4], C1 = O[3], B0 = O[2], B1 = O[1], A0 = O[0], A1 = O[22];
  if (far) { const f = O.flat(); g3(G); G.walls(f, 0, 14.6); G.set("#54595c", 0); G.floor([f], 14.6); for (const [a, b, n] of [[C0, C1, 9], [B0, B1, 5], [A0, A1, 19]]) { G.along(a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = L / n, big = n === 5; if (big) { g3(G); G.box(0, 14, -13, L, 16.4, 0, "bd"); } for (let i = 0; i < n; i++) { const c = w * (i + .5); G.set("#33424a", 0); for (const [y, h] of [[1.8, 2.3], big ? [6.4, 3.2] : [6.45, 2.4], big ? [12, 2.3] : [11.9, 1.5]]) G.rect(c - .7, y, c + .7, y + h, .05); g3(G); G.box(w * i - .25, 0, 0, w * i + .25, big ? 17.6 : 15.5, .35, "bd"); } G.at(0, 0, 0); } return; }
  old(G, F, C0, C1, 9, QANOT); old(G, F, A0, A1, 19, QANOT, { e0: .4 }); old(G, F, B0, B1, 5, ORTA, { e0: 1.25, e1: 1.25, big: true }); ayvon(G, B0, B1);
  yon(G, O[3], O[2], ORTA); yon(G, O[1], O[0], ORTA); for (let i = 4; i < 22; i++) yon(G, O[i + 1], O[i]);
  // the end towards Shahrisabz street: a gable with a round window
  { const a = O[6], b = O[5]; G.along(a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = L / 2; g3(G); G.tri([1.5, 14.6, .02], [L - 1.5, 14.6, .02], [c, 19.2, .02]); G.tri([L - 1.5, 14.6, -.5], [1.5, 14.6, -.5], [c, 19.2, -.5]); g3(G, BL); G.beam([1.3, 14.5, .05], [c, 19.3, .05], .4, .28); G.beam([L - 1.3, 14.5, .05], [c, 19.3, .05], .4, .28); const o = []; for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI * 2; o.push(c + Math.cos(t) * .8, 16.4 + Math.sin(t) * .8); } G.set("#dfe3e2", 0); G.pane(o, .06); g3(G, BL); ravoq(G, o, 0, 15, .22, .09); G.at(0, 0, 0); }
  // roofs of dark tin
  { const f = O.flat(); G.set("#50565a", 1, 30); G.floor([f], 14.55); const I = inset(f, 3.1); G.walls(f, 14.6, 16.1, { lean: -3.1 }); G.floor([I], 16.1); G.along(B0, B1); const L = 19.4; g3(G); G.rect(L, 14.5, 0, 16.35, -13); G.box(0, 14.5, -13, L, 16.35, -.02, "fbtd"); G.set("#50565a", 1, 30); G.quad([0, 16.3, 0], [L, 16.3, 0], [L, 17.6, -6.5], [0, 17.6, -6.5]); G.quad([L, 16.3, -13], [0, 16.3, -13], [0, 17.6, -6.5], [L, 17.6, -6.5]); G.at(0, 0, 0); }
  // in front: boards with the name, low fence, lamps, paving of the way in
  const T0 = -Math.atan2(U[1], U[0]) + Math.PI; for (const s of [4.4, -11.2 + 26.2]) { const [x, z] = oldida(s + 2.4, 5.2); G.at(x, z, Math.atan2(N[0], N[1])); G.set("#141517", 4, 60, 60, 110); G.box(-1.05, .15, -.12, 1.05, 1.62, .12, "d"); if (Y) ["WESTMINSTER", "INTERNATIONAL", "UNIVERSITY", "IN TASHKENT"].forEach((t, i) => Y.put(G, Y.text(t, "#d8c48c", { font: "600 {} Georgia, serif", h: 44 }), 0, 1.36 - i * .3, .125, .24, .35)); G.at(0, 0, 0); }
  const kerb = 13.7; for (const [s0, s1] of [[-49, 4], [18, 38]]) F.line([oldida(s0, 7.6), oldida(s1, 7.6)].map(([x, z]) => [x, .15, z]), .5, "#1c1f21", { step: .16, w: .012 });
  for (const s of [-33, 3, 27]) { const [x, z] = oldida(s, kerb - 1.2); oqChiroq(G, x, z, Math.atan2(N[0], N[1]) + Math.PI / 2); }
  G.at(0, 0, 0);
}
/** lawns with round bushes before the front, stone paving on the way in; nothing else grows there */
export const VEST_YER = { keep: [oldida(-54, -1), oldida(40, -1), oldida(36, 30), oldida(-44, 30), oldida(-54, 13.4)].flat(), lawn: [[oldida(-53, .2), oldida(.4, .2), oldida(4.4, 7.4), oldida(-53, 7.4)].flat(), [oldida(19.3, .2), oldida(46.5, .2), oldida(41, 7.4), oldida(17, 7.4)].flat()], pave: [oldida(-54, 7.4), oldida(42, 7.4), oldida(40, 13.6), oldida(-54, 13.6)].flat(), way: [oldida(.4, 0), oldida(19.3, 0), oldida(17, 7.6), oldida(4.4, 7.6)].flat(),
  bush: [...Array(11)].map((_, i) => [oldida(-50 + i * 4.75 + rnd(i) * .7, 2.7 + rnd(i + 40) * .5), 2.7 + rnd(i + 9) * .9]).concat([...Array(6)].map((_, i) => [oldida(22 + i * 4.1 + rnd(i + 70) * .6, 2.7 + rnd(i + 50) * .5), 2.7 + rnd(i + 19) * .9])) };
