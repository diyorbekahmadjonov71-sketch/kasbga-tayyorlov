// «Humo Arena»: qovurg'ali kumushrang qobiq, linzasimon tom, katta zina, uch qavatli oq soyabon, yoritish ustunlari. Asosi OpenStreetMap'dan (27.12.2026), balandlik va qismlar ochiq litsenziyali suratlardan o'lchangan (taxminiy). Klub va arena belgisi (emblema) chizilmagan.
import { Qur, round, around, lerp, clamp, smooth, rnd } from "./asbob.js";

const A0 = [-857.3, 1926, -868.6, 1929.4, -880.1, 1930.5, -889.1, 1928.2, -898.2, 1923.4, -905.8, 1918.2, -913.2, 1910, -917.7, 1901.1, -920.7, 1891.2, -920.8, 1881.5, -918.1, 1867.6, -912.7, 1849.2, -906.2, 1831, -898.7, 1811.8, -881, 1779.8, -871, 1765.5, -859.6, 1754.4, -849, 1748.3, -835.5, 1744.5, -821.6, 1744.5, -807.2, 1747.8, -794.4, 1754.2, -783.3, 1763.3, -774.3, 1775.1, -768.2, 1789.7, -765.8, 1806.8, -770.1, 1825.2, -780.3, 1843, -791.1, 1860.2, -802.8, 1876.1, -815.8, 1890.5, -830.7, 1906.2, -847.8, 1920];
const FS = [-879, 1892], FN = [-822, 1801], D = 9; // ends of the spine; height of the deck
const WING = [[-785.6, 1879.4], [-776.9, 1873], [-755.8, 1854.2], [-744.1, 1842], [-730.2, 1824.9], [-719.5, 1807.9]], WIN = [[-749.3, 1771.4], [-750.8, 1792.8], [-753.9, 1810.1], [-763.3, 1834.3], [-779.6, 1859.1], [-788.8, 1870.8]];
const W2 = [[-783.9, 1883.8], [-758.7, 1869.1], [-735.7, 1852.8], [-727.3, 1846.4], [-720.6, 1839.3]], W3 = [[-781.9, 1888.9], [-763.9, 1878], [-733.2, 1856.5]];
export const ZINA = [-779, 1878, -795.5, 1905.3, -833, 1919.2, -811.4, 1888.5];
export const MAYDON = [-838, 1936, -822, 1943, -806, 1936.5, -770, 1917.5, -738, 1900, -725, 1891, -721, 1880, -722, 1862, -719, 1846, -712, 1838, -712, 1806, -741, 1768, -752, 1770, -753, 1800, -760, 1822, -782, 1856, -795, 1878, -815, 1901, -830, 1915];
/** the park between the streets, the canal and the arena: young trees only, so that the arena is seen from the road as it is in life */
export const BOG = [-860, 1975, -806, 1990, -770, 1979.5, -700, 1941.5, -650, 1911, -604, 1882, -600, 1868, -606, 1850, -650, 1829, -690, 1796, -712, 1760, -735, 1715, -748, 1692, -800, 1700, -850, 1716, -880, 1745, -905, 1790, -925, 1835, -948, 1880, -946, 1915, -925, 1950, -900, 1965];
const MAST = [[-724, 1866], [-802, 1909.5], [-745, 1902], [-704, 1812], [-738, 1757], [-690, 1862]];
export const HUMO = { x: -843, z: 1838, hide: [[-845.2, 1835.4, 19330], [-750.5, 1836.3, 3315], [-750.4, 1825.6, 2212], [-759.4, 1871.6, 274], [-747.8, 1853.2, 830]], open: [[-750.5, 1836.3, 3315], [-759.4, 1871.6, 274], [-747.8, 1853.2, 830]], looks: [[[-954.9, 1846.2, 2242], { kind: 4, shop: 0, h: 12.5 }], [[-980, 1914.1, 9699], { kind: 4, shop: 0, h: 12.5 }]] };

/** outline points with what is needed on them: spine point, share of the way from south to north, heights */
function rim(n) {
  const { p } = around(round(A0, 2), n), L = [], ax = FN[0] - FS[0], az = FN[1] - FS[1], q = ax * ax + az * az, l = Math.sqrt(q);
  for (let i = 0; i <= n; i++) { const k = i % n, x = p[k * 2], z = p[k * 2 + 1], s = ((x - FS[0]) * ax + (z - FS[1]) * az) / q, t = clamp(s, 0, 1), fx = FS[0] + ax * t, fz = FS[1] + az * t, d = Math.hypot(x - fx, z - fz), T = clamp((s * l + 38) / (l + 38 + 52), 0, 1), east = (x - FS[0]) * -az + (z - FS[1]) * ax > 0;
    L.push({ x, z, fx, fz, d, T, t, east, hb: 13 + 1.2 * (1 - smooth(0, .2, T)) + 5 * smooth(.42, 1, T), hl: 19 + 3.6 * smooth(0, .30, T) + .9 * smooth(.8, 1, T), hs: 21 + 4.5 * smooth(0, .36, T) + .5 * smooth(.8, 1, T), top: 42 - 13.5 * ((t - .6) / .6) ** 2 }); }
  return L;
}
export function humo(G, F, Y, far = false) {
  const n = far ? 72 : 180, R = rim(n), u = []; { let a = 0; for (let i = 0; i <= n; i++) { if (i) a += Math.hypot(R[i].x - R[i - 1].x, R[i].z - R[i - 1].z); u.push(a); } } const per = u[n], at = (q, e) => [q.fx + (q.x - q.fx) * (1 - e / q.d), q.fz + (q.z - q.fz) * (1 - e / q.d)];
  const S = "#cfcec9", ROOF = "#c9cbcc"; G.at(0, 0, 0);
  // the northern front is a window with lying fins under a slanting edge; its share at a point of the rim
  const eye = (q) => (q.T > .5 ? smooth(q.east ? .625 : .70, q.east ? .76 : .84, q.T) : 0), low = (q) => q.hb + (21.3 - q.hb) * eye(q), eb = (q) => 2.4 + 3.4 * smooth(.45, 1, q.T);
  const row = (y, e, o = {}) => R.map((q, i) => { const [x, z] = at(q, e(q)); return [x, y(q), z, u[i], o.v ? o.v(q) : y(q), o.ao ?? 1]; });
  // under the edge
  G.set("#4b4d50", 1, 60); G.net([row((q) => q.hb + .15, () => 9, { v: () => 0, ao: .35 }), row((q) => q.hb + .05, () => 6, { v: () => 3, ao: .55 }), row((q) => q.hb, eb, { v: () => 7, ao: .8 })], true);
  // the wall leans outwards; ribs of 1 m, lit from inside at night
  const wall = (a, b, m, ao = 1) => { G.set(...m); const P = [], K = far ? 2 : 5; for (let k = 0; k <= K; k++) { const t = k / K, y = (q) => lerp(a(q), b(q), t); P.push(row(y, (q) => eb(q) * (1 - smooth(q.hb, q.hl + 1, y(q)) * .86) , { ao: ao * lerp(.86, 1, t) })); } G.net(P, true); };
  wall((q) => q.hb, low, ["#5d6468", 5, 95]); wall(low, (q) => q.hl, [S, 13, 50]);
  // the round shoulder: ribs, and long louvres in places
  const sh = (i0, i1, m) => { G.set(...m); const P = [], K = far ? 3 : 7; for (let k = 0; k <= K; k++) { const a = k / K * 1.45; P.push(R.slice(i0, i1 + 1).map((q, j) => { const e = eb(q) * .14 + (1 - Math.cos(a)) * 3.4 - Math.sin(a) * .5, [x, z] = at(q, e); return [x, lerp(q.hl, q.hs, Math.sin(a)), z, u[i0 + j], a * 4, 1]; })); } G.net(P, true); };
  const E = R.map((q) => (q.east ? (q.T > .30 && q.T < .70) || (q.T > .13 && q.T < .20) || q.T < .03 : q.T > .28 && q.T < .74) ? 1 : 0); for (let i = 0; i < n;) { let j = i; while (j < n && E[j] === E[i]) j++; sh(i, j, E[i] ? ["#6d7174", 14, 130] : [S, 1, 45]); i = j; }
  // the roof: a lens with standing seams, the inner part a little higher
  const roof = (r0, r1, up, m, K) => { G.set(...m); const P = []; for (let k = 0; k <= K; k++) { const r = lerp(r0, r1, k / K); P.push(R.map((q, i) => { const e0 = 1 - (3.4 + eb(q) * .14) / q.d, rr = e0 * r, f = 1 - r * r; return [q.fx + (q.x - q.fx) * rr, q.hs + (q.top - q.hs) * f + up, q.fz + (q.z - q.fz) * rr, u[i], q.d * r, 1]; })); } G.net(P, true); };
  const C = "#c4c6c7"; roof(1, .80, .05, [C, 1, 45], far ? 2 : 4); G.set("#8b8e90", 0); if (!far) G.net([.05, .36].map((up) => R.map((q, i) => { const r = .80, rr = (1 - (3.4 + eb(q) * .14) / q.d) * r; return [q.fx + (q.x - q.fx) * rr, q.hs + (q.top - q.hs) * (1 - r * r) + up, q.fz + (q.z - q.fz) * rr, u[i], up, .8]; })), true); roof(.80, 0, .36, [ROOF, 1, 45], far ? 4 : 10);
  // the glass storey under the shell and, where there is no deck, the plinth down to the ground
  const base = far ? ["#1d2629", 0] : ["#26343a", 2, 30, 90, 91]; G.set(...base); G.walls(R.slice(0, n).flatMap((q) => at(q, 8.6)), 0, (i) => R[i % n].hb + .2, { smooth: true, ao0: .7, ao1: .45 });
  // ---- the deck round the southern half
  const deck = (q) => (q.T < .60 ? (q.east ? lerp(9, 1.4, smooth(.04, .33, q.T)) : lerp(9, 13, smooth(0, .2, q.T))) : 0), K = []; { let s = 0; while (deck(R[s])) s = (s + 1) % n; for (let k = 0; k < n; k++) { const q = R[(s + k) % n]; if (deck(q)) K.push(q); } }
  const ed = K.map((q) => at(q, -deck(q))), inn = K.map((q) => at(q, 8.8)); G.set("#aeaaa2", 4, 24, 24, 20); for (let i = 0; i + 1 < K.length; i++) { const a = ed[i], b = ed[i + 1], c = inn[i + 1], d = inn[i]; G.quad([d[0], D, d[1]], [a[0], D, a[1]], [b[0], D, b[1]], [c[0], D, c[1]], [.6, 1, 1, .6]); }
  G.set("#5b5f62", 14, 60); G.walls(ed.flat(), .1, D - .7, { close: false, smooth: true, ao0: .7, inside: true }); G.set("#d9d9d5", 0); G.walls(ed.flat(), D - .75, D + .12, { close: false, smooth: true, out: -.12, inside: true });
  if (far) { G.set("#8e8b85", 17, 30); const z = ZINA; G.quad([z[0], .15, z[1]], [z[6], D, z[7]], [z[4], D, z[5]], [z[2], .15, z[3]]); }
  else {
    F.line(ed.map(([x, z]) => [x, D + .1, z]), 1.05, "#f2f2ef", { step: .11, w: .008 });
    // round columns under the shell
    G.set("#e4e4e0", 0); for (let i = 0; i < n; i += 6) { const q = R[i], [x, z] = at(q, 5.4); const y0 = deck(q) ? D : .1; G.cyl(x, y0, z, .32, .32, q.hb - y0, 10); }
    zina(G, F); soyabon(G, F, Y); atrof(G, F, Y);
    if (Y) { const q = R.reduce((a, b) => (Math.hypot(b.x + 806, b.z - 1880) < Math.hypot(a.x + 806, a.z - 1880) ? b : a)), i = R.indexOf(q), a = R[(i + n - 2) % n], b = R[(i + 2) % n], [ex, ez] = at(q, eb(q) * .45), left = [b, a].sort((c, d) => d.z - c.z); G.along([left[0].x, left[0].z], [left[1].x, left[1].z]); const nx = Math.sin(G.R), nz = Math.cos(G.R); G.at(ex + nx * .55, ez + nz * .55, G.R); Y.put(G, Y.text("HUMO ARENA", "#1c57b8", { font: "900 {} Arial, sans-serif", h: 92 }), 0, 18.2, .1, 4.6, .8); G.at(0, 0, 0); }
  }
  if (far) soyabon(G, null, null, true);
}
/** the great stairs: three flights with landings, side walls, handrails, a closed gate of the service road beneath */
function zina(G, F) {
  const z = ZINA, A = [z[0], z[1]], B = [z[2], z[3]], C = [z[4], z[5]], E = [z[6], z[7]], P = (s, t) => { const a = [lerp(A[0], E[0], s), lerp(A[1], E[1], s)], b = [lerp(B[0], C[0], s), lerp(B[1], C[1], s)]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }, fl = [[0, .26], [.36, .60], [.70, .98]], st = 20, h = (D - .15) / (fl.length * st); let y = .15, s = 0; const line = [[0, .15]];
  const flat = (s0, s1, y) => { const a = P(s0, 0), b = P(s0, 1), c = P(s1, 1), d = P(s1, 0); G.quad([a[0], y, a[1]], [d[0], y, d[1]], [c[0], y, c[1]], [b[0], y, b[1]]); }, rise = (s, y0, y1) => { const a = P(s, 0), b = P(s, 1); G.quad([b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [.62, .62, .8, .8]); };
  for (const [s0, s1] of fl) { G.set("#a5a199", 4, 24, 200, 20); if (s0 > s) { flat(s, s0, y); line.push([s0, y]); } for (let k = 0; k < st; k++) { const a = lerp(s0, s1, k / st), b = lerp(s0, s1, (k + 1) / st); G.set("#7d7c79", 0); rise(a, y, y + h); y += h; G.set("#aeaba5", 0); flat(a, b, y); } s = s1; line.push([s1, y]); } G.set("#a5a199", 4, 24, 24, 20); flat(s, 1.02, y); line.push([1.02, y]);
  for (const t of [0, 1]) { G.set("#6b6d6e", 4, 40, 24, 30); const L = line.map(([s, y]) => { const p = P(s, t); return [p[0], y + .35, p[1]]; }); for (let i = 0; i + 1 < L.length; i++) { const a = L[i], b = L[i + 1], q = [[a[0], 0, a[2]], [b[0], 0, b[2]], b, a]; t ? G.quad(...q, [.75, .75, 1, 1]) : G.quad(q[1], q[0], q[3], q[2], [.75, .75, 1, 1]); } const H = L.map(([x, y, z]) => [x, y + 1.05, z]); F.line(L, 1.0, "#e8ecec", { step: 1.4, w: .022, kind: 2 }); G.set("#f1f1ee", 0); for (let i = 0; i + 1 < H.length; i++) G.beam(H[i], H[i + 1], .12, .12); }
  G.set("#eceeec", 0); for (const t of [.33, .67]) { const L = line.map(([s, y]) => { const p = P(s, t); return [p[0], y, p[1]]; }); for (let i = 0; i + 1 < L.length; i++) { const a = L[i], b = L[i + 1], up = ([x, y, z]) => [x, y + 1, z]; G.beam(up(a), up(b), .09, .09); G.bar(a, up(a), .035, .035, 5); } }
  // gates of the road that goes under the stairs
  for (const [t, s] of [[0, .62], [1, .60]]) { const a = P(s - .11, t), b = P(s + .11, t), q = t ? [a, b] : [b, a]; G.along(q[0], q[1]); const w = Math.hypot(b[0] - a[0], b[1] - a[1]); G.set("#c9cbca", 5, 16); G.rect(0, .1, w, 4, .06, .85); G.set("#2f3335", 0); G.box(-.25, 0, 0, 0, 4.2, .22, "b"); G.box(w, 0, 0, w + .25, 4.2, .22, "b"); G.box(-.25, 4, 0, w + .25, 4.3, .22, "b"); G.at(0, 0, 0); }
}
/** the wing by the entrance: a glass hall and three white roofs over one another, two of them bent down to the ground */
function soyabon(G, F, Y, far = false) {
  const hh = (p, a, b) => { const t = clamp(Math.hypot(p[0] + 785, p[1] - 1881) / 98, 0, 1); return lerp(a, b, t); }, WH = "#d6d9da", top = "#c3c6c8", all = [...WING, ...WIN], th = 1.15;
  const plate = (out, inn, y, leg) => { // out: the front edge from the tip to the right end, inn: back along the inner side
    const o = [...out, ...inn], f = o.flat(); G.set(WH, 0); G.walls(f, (i) => y(o[i % o.length]) - th, (i) => y(o[i % o.length])); G.set(top, 1, 45); G.floor([f], (x, z) => y([x, z])); G.set("#8f9598", 0); G.floor([f], (x, z) => y([x, z]) - th, true, .55);
    if (leg) { const a = out[out.length - 1], b = inn[0], dx = a[0] - out[out.length - 2][0], dz = a[1] - out[out.length - 2][1], l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l, Q = []; const y1 = y(a), R = 2.3; for (let k = 0; k <= 6; k++) { const t = k / 6 * 1.5; Q.push([Math.sin(t) * R, y1 - R + Math.cos(t) * R]); } Q.push([R * .55, .1]); const I = []; for (let k = 0; k <= 6; k++) { const t = k / 6 * 1.5; I.push([Math.sin(t) * (R - 1), y1 - R + Math.cos(t) * (R - 1) - (k ? 0 : .15)]); } I.push([R * .55 - 1, .1]);
      G.set(WH, 0); const V = (p, [d, y]) => [p[0] + ux * d, y, p[1] + uz * d]; const w = Math.hypot(b[0] - a[0], b[1] - a[1]), m = [lerp(a[0], b[0], 1.2 / w), lerp(a[1], b[1], 1.2 / w)], N = Q.length - 1;
      for (let k = 0; k < N; k++) { const e = k + 1 < N ? b : m; G.set(k + 1 < N ? top : WH, k + 1 < N && k > 0 ? 1 : 0, 45); G.quad(V(a, Q[k]), V(a, Q[k + 1]), V(e, Q[k + 1]), V(e, Q[k])); G.set(WH, 0); G.quad(V(m, I[k]), V(m, I[k + 1]), V(a, I[k + 1]), V(a, I[k]), .75); G.quad(V(a, I[k]), V(a, I[k + 1]), V(a, Q[k + 1]), V(a, Q[k])); G.quad(V(m, Q[k]), V(m, Q[k + 1]), V(m, I[k + 1]), V(m, I[k]), .8); }
      if (far) G.set("#28373d", 0); else G.set("#2b3b41", 2, 30, 60, 121); const g = [R - .45, y1 - R + .05], h = [R * .55 - .5, .1]; G.quad(V(m, h), V(b, h), V(b, g), V(m, g), .85); } };
  const y1 = (p) => hh(p, 11.4, 13.2), y2 = (p) => hh(p, 9.4, 8.9), y3 = (p) => hh(p, 7.9, 7.1), rev = (l) => l.slice().reverse();
  plate(WING, WIN, y1, false); plate(W2, [[-731.6, 1823.6], [-745.6, 1840.6], [-757.4, 1852.8], [-778.4, 1871.6], [-786.6, 1877.8]], y2, true); plate(W3, [[-736.9, 1851.4], [-759.6, 1867.4], [-784.6, 1882.4]], y3, true);
  // the hall
  const cx = all.reduce((s, p) => s + p[0], 0) / all.length, cz = all.reduce((s, p) => s + p[1], 0) / all.length, hall = all.map(([x, z]) => { const l = Math.hypot(x - cx, z - cz); return [x + (cx - x) / l * 2, z + (cz - z) / l * 2]; }); G.set(...(far ? ["#223036", 0] : ["#24343b", 2, 30, 60, 61])); G.walls(hall.flat(), .1, (i) => y1(all[i % all.length]) - th, { ao0: .8, ao1: .6 });
  if (far) return; G.set("#3a3f42", 0); G.walls(hall.flat(), .1, .5, { out: .06 });
  // doors under the lower roof, thin steel posts
  G.set("#dfe1e0", 0); for (const L of [W2, W3]) for (let i = 1; i + 1 < L.length; i++) { const [x, z] = L[i]; G.cyl(x - .6, .1, z - .9, .14, .14, (L === W2 ? y2 : y3)(L[i]) - th - .1, 8); }
  if (Y) { const a = W2[1], b = W2[2]; G.along(a, b); const w = Math.hypot(b[0] - a[0], b[1] - a[1]); Y.put(G, Y.text("HUMO ARENA", "#1c57b8", { font: "900 {} Arial, sans-serif", h: 92 }), w * .62, (y2(a) + y2(b)) / 2 - th / 2, .07, .82, .8); G.at(0, 0, 0); }
}
/** light masts, fence, booth, benches */
function atrof(G, F) {
  for (const [x, z] of MAST) mast(G, x, z, 29);
  F.line([[-820.5, .15, 1941.2], [-806, .15, 1935.4], [-770, .15, 1916.3], [-738, .15, 1898.8], [-726, .15, 1890.4], [-722.2, .15, 1880], [-723, .15, 1862], [-720.2, .15, 1846]], 1.25, "#17191a", { step: .13, w: .011 });
  F.line([[-712, .15, 1836], [-712.4, .15, 1807], [-741, .15, 1769.4]], 1.25, "#17191a", { step: .13, w: .011 });
  // the booth with a light roof
  G.at(-733, 1886, 2.6); G.set("#2a2d2f", 2, 20, 26, 41); G.box(-2.1, .15, -1.2, 2.1, 2.55, 1.2, "td"); G.set("#e6dfca", 0); G.box(-2.4, 2.55, -1.5, 2.4, 2.75, 1.5); G.at(0, 0, 0);
  for (const [x, z, r] of [[-741, 1893, .5], [-748, 1897, .5], [-757, 1901.6, .5], [-766, 1906.4, .5], [-775, 1911, .5], [-716, 1828, 1.6], [-716, 1816, 1.6], [-722, 1803, 2.3]]) skameyka(G, x, z, r);
}
export function skameyka(G, x, z, r) { G.at(x, z, r); G.set("#8a5730", 6, 12); G.box(-.95, .56, -.24, .95, .62, .24); G.box(-.95, .74, -.27, .95, 1.06, -.22); G.set("#2b2e30", 0); for (const q of [-.75, .75]) { G.box(q - .04, .15, -.22, q + .04, .56, .22, "td"); G.box(q - .03, .56, -.3, q + .03, 1.0, -.26, "d"); } G.at(0, 0, 0); }
/** a high mast with a ring of floodlights and a lightning rod */
export function mast(G, x, z, h, col = "#a9adb0") { G.at(x, z, 0); G.lamp(0, 0, 1); G.set("#8f9294", 0); G.box(-.6, .1, -.6, .6, .5, .6, "d"); G.set(col, 0); G.cyl(0, .4, 0, .34, .15, h, 10); G.cyl(0, h, 0, .05, .02, 3.2, 5); G.set("#6e7376", 0); G.cyl(0, h - .6, 0, 1.0, 1.0, .14, 12, true); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); G.at(x + c * 1.25, z + s * 1.25, Math.atan2(c, s)); G.set("#4a4f52", 0); G.box(-.3, h - .62, -.3, .3, h - .32, .34, "d"); G.set("#fff4d6", 11, 120); G.quad([-.26, h - .64, -.26], [.26, h - .64, -.26], [.26, h - .64, .3], [-.26, h - .64, .3]); } G.at(0, 0, 0); }
