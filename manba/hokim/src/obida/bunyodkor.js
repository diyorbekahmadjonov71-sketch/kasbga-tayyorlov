// Milliy stadion («Bunyodkor»): oq mato tom har ustun ustida cho'qqi bo'lib ko'tariladi va ikki ustun orasida o'tkir ravoq hosil qiladi, ostida oq tosh podium, ayvon va ikki qavatli minbarlar. Asosi OpenStreetMap'dan (Overture Maps, 16.12.2026), nisbatlari ochiq litsenziyali suratlardan o'lchangan (balandliklar va ustunlar soni taxminiy). Klub belgisi va reklama chizilmagan.
import { archO, lerp, smooth, boxO } from "./asbob.js";
const CX = -4135.2, CZ = 4970.1, N = 76, H0 = 8.7, H1 = 18.2, TIP = 28.3, AYV = 7.95;
/** superellipse, n points at equal steps clockwise from the northern end, with the direction outwards */
function halqa(a, b, p, n = 1520) {
  const m = 4000, P = [], L = [0]; for (let i = 0; i <= m; i++) { const t = -Math.PI / 2 + i / m * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); P.push([CX + a * Math.sign(c) * Math.abs(c) ** (2 / p), CZ + b * Math.sign(s) * Math.abs(s) ** (2 / p)]); if (i) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); }
  const Q = []; let k = 0; for (let i = 0; i < n; i++) { const s = L[m] * i / n; while (L[k + 1] < s) k++; const t = (s - L[k]) / (L[k + 1] - L[k] || 1); Q.push([lerp(P[k][0], P[k + 1][0], t), lerp(P[k][1], P[k + 1][1], t)]); }
  const R = Q.map(([x, z], i) => { const u = Q[(i + n - 6) % n], v = Q[(i + 6) % n], dx = v[0] - u[0], dz = v[1] - u[1], l = Math.hypot(dx, dz); return [x, z, dz / l, -dx / l]; }); R.len = L[m];
  /** place at the share s of the way round, out metres outwards */
  R.at = (s, out = 0) => { s = ((s % 1) + 1) % 1 * n; const i = Math.floor(s) % n, j = (i + 1) % n, t = s - Math.floor(s), q = R[i], w = R[j], nx = lerp(q[2], w[2], t), nz = lerp(q[3], w[3], t); return [lerp(q[0], w[0], t) + nx * out, lerp(q[1], w[1], t) + nz * out]; };
  R.dir = (s) => { const i = Math.floor(((s % 1) + 1) % 1 * n) % n; return [R[i][2], R[i][3]]; }; return R;
}
const O = halqa(89.7, 108.1, 2.83), I = halqa(48.5, 67.8, 3.85), poly = (R, out, n = 76) => Array.from({ length: n }, (_, i) => R.at(i / n, out)).flat();
/** lawns round the stadium: small pines instead of a wood */
const ATROF = [[-4248, 4816, -4025, 4816, -4025, 4905, -4062, 4874, -4135, 4851, -4208, 4872, -4245, 4910], [-4245, 4910, -4300, 4890, -4330, 5010, -4290, 5120, -4242, 5010], [-4025, 4905, -4020, 4880, -3962, 4870, -3950, 5080, -4060, 5130, -4190, 5130, -4235, 5030, -4205, 5078, -4135, 5095, -4060, 5075, -4028, 5010]];
export const BUNYO = { atrof: ATROF, x: CX, z: CZ, hide: [[-4135.2, 4970.4, 33711], [-4135, 4831.5, 247], [-4041.5, 4866, 208], [-4226.9, 4864.8, 245], [-3949.3, 4970.4, 212]], keep: [poly(O, 14), ...ATROF], yer: poly(O, 3), walls: [poly(halqa(6.1, 6.1, 2, 120), 0, 24).map((v, i) => (i % 2 ? v - CZ + 4788 : v - CX - 4135))], fav: [-4135, 4788] };

export function bunyodkor(G, F, Y, far = false) {
  const half = O.len / N / 2, D = 41, W = "#f1f0ea"; G.at(0, 0, 0);
  // ---- stands: two tiers round the field, a white balcony between them
  const n = far ? 38 : 152, S = Array.from({ length: n + 1 }, (_, i) => i / n), A = halqa(44.5, 62, 6, 760), B = halqa(60, 78, 4, 760), C = halqa(61.2, 79.2, 4, 760), E = halqa(81.5, 99.6, 3, 760);
  const tier = (P, Q, y0, y1, rows, cols) => { const K = far ? 1 : 4; cols.forEach((c, j) => { G.set(c, 8); const a = j / cols.length, b = (j + 1) / cols.length, R = []; for (let k = 0; k <= K; k++) { const t = lerp(a, b, k / K); R.push(S.map((s) => { const p = P.at(s), q = Q.at(s); return [lerp(p[0], q[0], t), lerp(y0, y1, t * .9 + t * t * .1), lerp(p[1], q[1], t), s * lerp(P.len, Q.len, .5), t * rows, .95]; })); } G.net(R); }); };
  tier(A, B, 1.35, 8.2, 24, ["#2e8a63", "#e9eae6"]); tier(C, E, 10.7, 19.4, 26, ["#a5323b", "#a5323b"]);
  const ring = (R, out, y0, y1, c, m, inside = false, o = {}) => { G.set(c, ...m); G.walls(S.slice(0, -1).flatMap((s) => R.at(s, out)), y0, y1, { smooth: true, inside, ...o }); };
  ring(A, 0, .05, 1.4, "#2a66b8", [0], true); ring(B, .1, 8.1, 9.1, "#2a333b", [0], true, { ao0: .6 }); ring(C, 0, 9.1, 10.75, "#efefec", [0], true);
  G.set("#2f74c8", 10); G.floor([poly(A, .3, far ? 38 : 76)], .2); G.at(CX, CZ, Math.PI / 2); G.set("#ffffff", 9, 105, 68); G.quad([-55, .26, 36.5], [55, .26, 36.5], [55, .26, -36.5], [-55, .26, -36.5]); G.at(0, 0, 0);
  // ---- the roof of white cloth: a sharp top over every pair of columns, folds running to the ring over the field
  const us = far ? [-1, 0, 1] : [-1, -.72, -.45, -.2, 0, .2, .45, .72, 1], rs = far ? [0, 6, 12, 41] : [0, 1.6, 3, 4.2, 5.2, 6, 6.8, 7.9, 9.6, 12.5, 18, 29, 41], step = far ? 2 : 1, M = N / step, hw = half * step;
  const val = (r) => lerp(H1, 21.7, smooth(0, 1, r / D)), top = (u, r) => { const d = Math.hypot(u * half * (1 - r / D * .4), r - 6), v = val(r), c2 = Math.cos(u * Math.PI / 2) ** 2; return v + 1.5 * c2 * smooth(3, 14, r) * (1 - .5 * r / D) + (TIP - val(6)) * Math.max(0, 1 - d / 5.95) ** 1.85 - .5 * (1 - u * u) * Math.max(0, 1 - r / 3); };
  for (let i = 0; i < M; i++) { const sc = (i + .5) / M, su = (u, w = 1) => sc + u * w * .5 / M;
    G.set(W, 16, 1); G.net(rs.map((r) => us.map((u) => { const s = su(u), a = O.at(s, .93 * (1 - u * u) * Math.max(0, 1 - r / 3)), b = I.at(s), t = r / D; return [lerp(a[0], b[0], t), top(u, r), lerp(a[1], b[1], t), u * half, r, lerp(.86, 1, Math.abs(u) < .9 ? 1 : 0)]; })), true);
    // the funnel in front: narrow over the columns, as wide as the bay at the top
    const H = H1 - H0, Rr = (H * H + hw * hw) / (2 * hw), wt = (t) => .075 / step + (1 - .075 / step) * (Rr - Math.sqrt(Rr * Rr - (t * H) ** 2)) / hw, ot = (t) => lerp(-3, 0, t ** 1.6), pt = (u, t) => { const w = wt(t), p = O.at(su(u, w), ot(t) + (1 - u * u) * .93 * w); return [p[0], H0 + t * H - .5 * (1 - u * u) * t * t, p[1], u * w * half, t * 11, .9]; }, ts = far ? [0, .55, 1] : [0, .2, .4, .6, .8, .92, 1];
    G.net(ts.map((t) => us.map((u) => pt(u, t))), true); if (far) continue;
    G.set("#dcdcd7", 0); for (const u of [-1, 1]) for (let k = 0; k < 6; k += 2) { const a = pt(u, ts[k]), b = pt(u, ts[Math.min(6, k + 2)]); G.bar(a.slice(0, 3), b.slice(0, 3), .14, .14, 5); }
    // struts from the top to the two neighbours and back to the roof
    const q = O.at(sc, 0), z = I.at(sc), T = [lerp(q[0], z[0], 6 / D), TIP, lerp(q[1], z[1], 6 / D)], P = (u, r, y) => { const s = su(u), a = O.at(s), b = I.at(s); return [lerp(a[0], b[0], r / D), y, lerp(a[1], b[1], r / D)]; }; G.set("#e6e6e2", 0); for (const u of [-1, 1]) { G.bar(T, P(u, 0, H1 + .1), .11, .11, 4); G.bar(T, P(u, 13, val(13) + .3), .1, .1, 4); } G.bar([T[0], TIP - 5, T[2]], [T[0], TIP + .35, T[2]], .2, .16, 5);
    // the columns under it: two posts on a round white foot, a round head at the height of the terrace
    const [cx, cz] = O.at(sc, -3), [nx, nz] = O.dir(sc); G.set("#e9e8e3", 0); for (const k of [-.48, .48]) G.cyl(cx - nz * k, .3, cz + nx * k, .21, .2, H0 - .3, 7); G.cyl(cx, .05, cz, 1.02, .98, .45, 12, true); G.cyl(cx, 7.4, cz, .78, .95, .5, 12, true);
    // raking beam and post of the upper stand
    const b0 = O.at(sc, -13.2), b1 = O.at(sc, -7), b2 = O.at(sc, -7.4); G.set("#b4b2ab", 0); G.beam([b0[0], 11.1, b0[1]], [b1[0], 18.7, b1[1]], .5, .9); G.bar([b2[0], AYV, b2[1]], [b2[0], 18.2, b2[1]], .3, .3, 5);
  }
  // ceiling, underside of the upper stand, back wall and floor of the terrace
  const net = (l, c, m, flip) => { G.set(c, ...m); G.net(l.map(([R, out, y, ao]) => S.map((s, i) => { const p = R.at(s, out); return [p[0], y, p[1], s * O.len, y + out, ao]; })), flip); };
  net([[O, -.25, 17.9, .85], [O, -4, 18.3, .7], [O, -12, 20.4, .5], [I, 0, 21.3, .75]], "#d9d6cb", [0], false); net([[O, -13.4, 11.4, .42], [O, -6.6, 19.4, .62]], "#bdbab2", [0], true); net([[O, -13.4, AYV, .6], [O, -4.2, AYV, 1]], "#b5b1a8", [4, 24, 24, 20], true);
  ring(O, -13.3, AYV, 11.6, "#d9d6ce", [4, 60, 36, 30], false, { ao0: .55, ao1: .45 }); ring(O, -4.2, 7.25, AYV + .02, W, [0]); net([[O, -4.2, 7.25, .6], [O, -6.3, 7.25, .4]], "#cfccc4", [0], true);
  // the podium: plinth, glass of the ground floor, white band, dark blue glass
  if (far) { ring(O, -6.2, 0, 7.3, "#59636e", [0]); } else { ring(O, -6.2, 0, .6, "#8f8c86", [4, 24, 12, 20]); ring(O, -6.2, .6, 3.5, "#27323c", [2, 43, 58, 214], false, { ao0: .8, ao1: .65 }); ring(O, -6.1, 3.5, 4.2, W, [0], false, { ao0: .75, ao1: .75 }); ring(O, -6.2, 4.2, 7.25, "#1f3450", [2, 43, 61, 120], false, { ao0: .75, ao1: .5 }); F.line(S.map((s) => { const p = O.at(s, -4.4); return [p[0], AYV, p[1]]; }), 1.1, "#e7e8e6", { step: .14, w: .01 }); }
  // the ring over the field with its floodlights
  ring(I, .15, 20.9, 22.3, "#3b4046", [0], true); ring(I, 1.6, 20.2, 20.75, "#f4f6f0", [11, 210], true); for (const [s, r] of [[0, 0], [.5, Math.PI]]) { const [x, z] = I.at(s, 2); G.at(x, z, r); G.set("#1b1f24", 0); G.box(-7.5, 12.6, -.8, 7.5, 19.6, .2, ""); G.set("#2a62a8", 11, 90); G.rect(-7, 13, 7, 19.2, .24); G.at(0, 0, 0); }
  darvoza(G, F, Y, far); if (!far) { zina(G, F); favvora(G); }
  for (const [x, z, r, l, t] of [[-4135, 4831.5, Math.PI, 47, "KIRISH 2"], [-4041.5, 4866, Math.atan2(.72, -.69), 40, "KIRISH 1"], [-4226.9, 4864.8, Math.atan2(-.72, -.69), 46, "KIRISH 3"], [-3949.3, 4970.4, Math.PI / 2, 40, "KIRISH 4"]]) kirish(G, F, Y, far, x, z, r, l, t);
}
/** the white stone front on the northern axis with three arched windows */
function darvoza(G, F, Y, far) {
  G.at(CX, CZ - 108.1 + 5.2, Math.PI); const h = [archO(0, .5, 7.2, 4.7, 1.5, 6), archO(-8.6, .5, 3.7, 4.9, .8, 5), archO(8.6, .5, 3.7, 4.9, .8, 5)]; G.set("#efede6", 4, 24, 12, 40); if (far) { G.box(-12.4, 0, -1, 12.4, 8.4, 0, "bd"); G.at(0, 0, 0); return; }
  G.wall(-12.4, 0, 12.4, 8.4, 0, h); G.set("#efede6", 0); G.box(-12.4, 0, -1, 12.4, 8.4, 0, "fbd"); G.box(-12.6, 8.05, -1, 12.6, 8.45, .18, "b"); for (const o of h) { G.set("#7d7f83", 4, 16, 12, 60); G.frame(o, -.5, .05, .05); G.set("#b9b7b1", 0); G.reveal(o, 0, -.35, 1, .7); G.set("#1f4f86", 2, 24, 34, 60); G.pane(o, -.3); }
  if (Y) Y.put(G, Y.text("BUNYODKOR", "#2a46b0", { font: "900 {} Arial, sans-serif", h: 92 }), 0, 9.15, .1, 1.02, .9); G.at(0, 0, 0);
}
/** flights of stairs from the ground to the terrace, along the podium */
function zina(G, F) { const L = 15, w = 2.6; for (const [s0, d] of [[.040, 1], [.092, -1], [.960, -1], [.908, 1], [.54, 1], [.592, -1], [.46, -1], [.408, 1], [.215, 1], [.285, -1], [.715, 1], [.785, -1]]) { const m = 22, P = []; for (let k = 0; k <= m; k++) { const s = s0 + d * L * k / m / O.len; P.push([O.at(s, -4.1), O.at(s, -4.1 + w), .1 + (AYV - .1) * k / m]); } const f = d > 0; for (let k = 0; k < m; k++) { const [a, b, y] = P[k], [c, e, y1] = P[k + 1]; G.set("#85868a", 0); const q = [[a[0], y, a[1]], [b[0], y, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], t = [[a[0], y1, a[1]], [b[0], y1, b[1]], [e[0], y1, e[1]], [c[0], y1, c[1]]]; f ? G.quad(...q, .7) : G.quad(q[1], q[0], q[3], q[2], .7); f ? G.quad(...t) : G.quad(t[1], t[0], t[3], t[2]); G.set("#6c6e73", 0); const g = [[b[0], Math.max(.05, y - .9), b[1]], [e[0], Math.max(.05, y - .55), e[1]], [e[0], y1, e[1]], [b[0], y1, b[1]]]; f ? G.quad(...g, .8) : G.quad(g[1], g[0], g[3], g[2], .8); const h = [[a[0], g[0][1], a[1]], [c[0], g[1][1], c[1]], g[1], g[0]]; f ? G.quad(...h, .5) : G.quad(h[1], h[0], h[3], h[2], .5); } F.line(P.map(([, b, y]) => [b[0], y, b[1]]), 1.05, "#e7e8e6", { step: .14, w: .01 }); } }
/** low entrance hall: a flat white roof on posts, gratings between them, a higher block in the middle */
function kirish(G, F, Y, far, x, z, r, L, t) {
  G.at(x, z, r); G.set("#e3e4e2", 0); G.box(-L / 2, 3, -2.7, L / 2, 4, 2.7, ""); G.box(-4.6, 0, -2.4, 4.6, 4.9, 3.3, "d"); G.set("#23282e", 0); G.rect(-1.7, .1, 1.7, 3, 3.33); if (!far) { G.set("#8a8e92", 14, 34); for (const s of [-1, 1]) G.rect(s < 0 ? -L / 2 + .3 : 4.7, .1, s < 0 ? -4.7 : L / 2 - .3, 3, 1.2, .8); G.set("#d5d7d6", 0); for (let i = 0; i <= 8; i++) { const q = -L / 2 + .3 + i * (L - .6) / 8; if (Math.abs(q) > 5) G.box(q - .15, 0, 1.1, q + .15, 3, 1.4, "td"); } if (Y) { Y.put(G, Y.text(t, "#24408f", { font: "800 {} Arial, sans-serif", h: 72 }), 0, 4.45, 3.34, .72, .8); for (const s of [-1, 1]) Y.put(G, Y.text("SEKTORLAR", "#24408f", { font: "800 {} Arial, sans-serif", h: 56 }), s * (L / 4 + 2.2), 3.5, 2.74, .5, .8); } } G.at(0, 0, 0);
}
function favvora(G) { const [x, z] = BUNYO.fav; G.at(0, 0, 0); G.set("#b98f78", 4, 12, 12, 40); G.lathe(x, z, [[6.1, .05], [6.1, .62], [5.6, .66], [5.6, .3]], 36, { flat: true }); G.set("#3f6f74", 19); G.floor([Array.from({ length: 36 }, (_, i) => [x + Math.cos(i / 36 * Math.PI * 2) * 5.6, z + Math.sin(i / 36 * Math.PI * 2) * 5.6]).flat()], .42); G.set("#c9c4ba", 0); G.lathe(x, z, [[3.1, .4], [3.1, .5], [2.95, .5], [2.95, .4]], 30, { flat: true }); G.cyl(x, .3, z, .25, .12, .7, 8, true); }
