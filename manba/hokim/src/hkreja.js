// Bog'iston tumanining rejasi metrda: binolar, mahalla hovlilari, maydonlar, daraxtlar, dala va suvlar. Yo'llar va uylarning joyi map.js da (1 birlik = 8 metr),
// bu yerda faqat ko'rinish. xarita/bogiston.mjs shu rejadan assets/hokim/bogiston.bin ni yasaydi, o'yinda esa hkshahar.js va hkbino.js o'qiydi.
// three.js ishlatilmaydi: node ham o'qiydi. x sharqqa, z janubga; to'rtburchak: [x0, z0, x1, z1].
import { ROADS, HOUSES, STOPS, PLACES, DOM, KILN } from "./map.js";

/** metres in one unit of map.js: with it the roads, the lanes and the cars have their real sizes */
export const K = 8;
export const box = (x0, z0, x1, z1) => [x0, z0, x1, z0, x1, z1, x0, z1];
export const round = (x, z, r, n = 28) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * Math.PI * 2) * r, z + Math.sin(i / n * Math.PI * 2) * r]).flat();
export const h2 = (a, b) => { let t = (Math.imul(Math.round(a * 5) | 0, 374761393) + Math.imul(Math.round(b * 5) | 0, 668265263)) | 0; t = Math.imul(t ^ (t >>> 13), 1274126177); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };

// ---------------------------------------------------------------- big buildings
// kinds as in shbino.js: 0 panel house, 1 brick house, 2 old plastered house, 3 stone office, 4 glass, 5 new house, 6 sun-breaker front, 8 and 9 houses of the mahalla. [box, kind, height, shops on the ground floor]
export const BINO = [
  [[-34.5, -27, -25.5, -14], 2, 8.1, 1], [[25.5, -27, 34.5, -14], 5, 7.5, 1],                 // shops left and right of the square
  [[26, -44, 34.5, -32], 1, 7.3, 1],                                                          // a shop with a flat over it
  [[3.5, -58.8, 34.5, -47.2], 1, 13.1, 1],                                                    // four storeys behind the hokimiyat
  [[-34.5, 17.5, -4.5, 29.5], 6, 10.5, 0], [[-34.5, 29.5, -23.5, 43], 6, 10.5, 0],            // school 14: two wings
  [[11, 16.5, 34.5, 28.5], 3, 7.2, 0],                                                        // the clinic
  [[5.5, 47.4, 34.5, 58.8], 0, 14.25, 0],                                                     // five storeys, panel
  [[-106, -25.2, -62, -13.8], 5, 16.8, 1], [[-106, 13.8, -62, 25.4], 1, 16, 1],               // the avenue to the west
  [[59.5, 13.8, 74, 20.8], 3, 7.2, 0],                                                        // bank
  [[90, 14.2, 105, 26], 0, 25.65, 0],                                                         // nine storeys
  [[DOM.x * K - 14.4, DOM.z * K - 5.2, DOM.x * K + 14.4, DOM.z * K + 5.4], 1, 14.5, 0]        // block 12, the hokim's first home
];
/** signs on the walls: text, middle of the wall, the way it looks, height of the letters, how high, colours */
export const BLOK12 = { x: DOM.x * K, z: DOM.z * K - 5.2 };

// ---------------------------------------------------------------- yards of the mahalla
const roadOf = Object.fromEntries(ROADS.map((r) => [r.id, r]));
const HALF = 6.0, BACK = 12.5;
/** one yard for every house of map.js: b houses [corners, height, kind], w walls [x0, z0, x1, z1, height, outwards nx, nz, 1 street], g the gate [x, z, nx, nz, half width], t trees [x, z, height, kind], v vine frames [corners] */
const KATTA = ROADS.filter((r) => r.kind !== "lane");
export const HOVLI = HOUSES.map((h, n) => {
  const { fx, fz } = h, hw = roadOf[h.road].hw, main = hw > .6, gx = h.gate[0] * K, gz = h.gate[1] * K, ex = gx + fx * .16 * K, ez = gz + fz * .16 * K, tx = fz, tz = -fx, F = main ? 5.8 : 3.6;
  // a yard whose side comes to a main road is narrower there: a pavement of about 5 m stays free for people and bus stops
  const trim = (q) => { let c = 0; for (const v of [F, (F + BACK) / 2, BACK]) { const x = ex + tx * q * HALF - fx * v, z = ez + tz * q * HALF - fz * v; for (const w of KATTA) { const dx = w.b[0] - w.a[0], dz = w.b[1] - w.a[1], L = Math.hypot(dx, dz), px = x - w.a[0] * K, pz = z - w.a[1] * K, t = (px * dx + pz * dz) / L; if (t > -K && t < L * K + K) c = Math.max(c, 12.9 - Math.abs(-px * dz + pz * dx) / L); } } return c; }, cL = trim(-1), cR = trim(1);
  const P = (u, v) => { u = Math.max(-HALF - .06 + cL, Math.min(HALF + .06 - cR, u)); return [ex + tx * u - fx * v, ez + tz * u - fz * v]; }, quad = (u0, u1, v0, v1) => [...P(u0, v0), ...P(u1, v0), ...P(u1, v1), ...P(u0, v1)], r = (k) => h2(gx + k * 7.3, gz - k * 3.1);
  const next = (s) => HOUSES.some((q) => q !== h && q.road === h.road && Math.abs(q.fx - fx) < .1 && Math.abs(q.fz - fz) < .1 && Math.abs(q.gate[0] * K - gx - tx * s * 12.16) < 1.5 && Math.abs(q.gate[1] * K - gz - tz * s * 12.16) < 1.5);
  const o = { id: n, mah: h.mah, me: !!h.me, main, F, b: [], w: [], t: [], v: [], g: null, P }, s = cR > .3 ? -1 : cL > .3 ? 1 : r(1) < .5 ? 1 : -1, old = r(2) < (h.mah.length % 3 === 0 ? .5 : .28) ? 8 : 9, type = h.me ? 2 : r(3) < .38 ? 0 : r(3) < .74 ? 1 : r(3) < .9 ? 2 : 3, uu = (a, b) => (s > 0 ? [a, b] : [-b, -a]);
  const house = (u0, u1, v0, v1, ht, k = old) => { const [a, b] = uu(u0, u1); o.b.push([quad(a, b, v0, v1), ht, k]); }, wall = (u0, v0, u1, v1, ht, nu, nv, st = 0) => { const a = P(u0, v0), b = P(u1, v1); o.w.push([a[0], a[1], b[0], b[1], ht, tx * nu - fx * nv, tz * nu - fz * nv, st]); };
  const tree = (u, v, ht, k) => { const [x, z] = P(u, v); o.t.push([x, z, ht, k]); }, H = 2.05 + Math.floor(r(4) * 4) * .16; let from = -HALF - .05, to = HALF + .05;
  if (type === 0) { // the house stands on the street, the gate beside it
    house(1.75, HALF, F, F + 5.2 + r(5) * .6, 3.25 + r(6) * .35); if (!main) house(-HALF, HALF - .1, BACK - 3.7, BACK, 3.0 + r(7) * .3); else house(-HALF, -1.2, BACK - 3.3, BACK, 3.0); if (s > 0) to = 1.75; else from = -1.75; if (r(8) < .6) o.v.push(quad(...uu(-5.2, 1.2), F + 1.6, F + 4.6));
  } else if (type === 1) { // the house at the back, sometimes with a side wing
    const v0 = main ? BACK - 5.2 : BACK - 5.4; house(-HALF, HALF - .1, v0, BACK, 3.35 + r(6) * .4); if (r(5) < .55) house(3.0, HALF - .1, F + .02, v0 + .3, 3.05); if (r(5) < .55) { if (s > 0) to = 3.0; else from = -3.0; } if (r(8) < .5 && !main) o.v.push(quad(...uu(-5.4, .8), v0 - 2.7, v0 - .2));
  } else if (type === 2) { // two storeys, new
    house(-HALF + .1, 2.6, BACK - (main ? 5.6 : 6.2), BACK, 6.35 + r(6) * .3, 9); house(2.6, HALF - .1, BACK - 3.4, BACK, 3.1, 9); if (r(8) < .5) o.v.push(quad(...uu(2.4, 5.6), F + .8, F + 4.4));
  } else { house(-HALF + .1, 1.4, BACK - 4.6, BACK, 3.2); tree(s * 3.8, BACK - 2.2, 5.2 + r(9) * 1.4, 1); tree(s * 4.2, F + 2.6, 4.6 + r(10) * 1.2, 1); }
  wall(from, F, to, F, type === 2 ? H + .35 : H, 0, -1, 1); wall(HALF + .06, F, HALF + .06, BACK, 2.0, 1, 0); if (!next(-1)) wall(-HALF - .06, F, -HALF - .06, BACK, 2.0, -1, 0); if (type === 3 || type === 0 && main) wall(-HALF, BACK, HALF, BACK, 2.0, 0, 1);
  { const gu = type === 0 ? -s * .15 : type === 1 && r(5) < .55 ? -s * .4 : s * (r(11) - .5) * 2, [x, z] = P(gu, F); o.g = [x, z, fx, fz, 1.62, gu]; }
  if (type < 3 && r(12) < .8) tree(-s * (3.4 + r(13)), type === 2 ? F + 2.6 : F + 2.9, 4.4 + r(14) * 1.8, 1);
  if (!main && r(15) < .62) tree(HALF - .1, 1.15, 6.4 + r(16) * 2.6, r(17) < .55 ? 0 : 1);
  return o;
});
/** houses that hide themselves in the map but take room there: hkshahar.js draws them with the walls of their yards */
export const UYLAR = HOVLI.flatMap((h) => h.b);

// ---------------------------------------------------------------- the ground
/** kinds as in shyer.js: 0 park, 2 lawn without trees, 5 paving, 6 asphalt, 8 bare soil, 9 dry grass */
export const YUZA = [
  // the square before the hokimiyat
  [5, box(-25.5, -28.4, 25.5, -22.4)], [5, box(-8, -22.6, 8, -12.6)], [2, box(-25.5, -22.4, -8.2, -13)], [2, box(8.2, -22.4, 25.5, -13)],
  [5, box(-36.5, -61, -20.6, -40)], [5, box(-37, -40.2, -26, -27)], [2, box(-19.5, -59.4, -4.6, -49)], [6, box(3, -46.4, 25.6, -43.2)],
  // school, alley, clinic
  [5, box(-35, 12.8, -4, 17.5)], [5, box(-23.5, 29.5, -3.4, 46)], [2, box(-19, 47.6, -.6, 58.4)], [2, box(-36.4, 45.6, -20.6, 60)], [5, box(-2.6, 12.6, 6.6, 47)], [5, box(10, 12.8, 35.4, 16.5)], [5, box(10, 28.5, 36.4, 34.6)], [6, box(11, 37, 34.8, 44.6)],
  // the avenue
  [8, box(-146, -26, -110, -13.4)], [5, box(59, 12.6, 75, 14)], [2, box(63.4, 22, 88.4, 47)], [5, box(88.4, 26, 107, 29.4)],
  // the park and the tower
  [0, box(57.8, -79.5, 108.8, -13.3)], [5, round(84, -44.8, 8.6)], [5, round(83.2, -89.4, 10.5)],
  // works and building sites
  [6, box(-123, -73.5, -60, -37)], [8, box(-110, -98, -76, -75)], [2, box(-147, -103, -123, -68)],
  // block 12: the car park before it
  [6, box(14.2, 104.6, 42, 111.4)], [5, box(25.6, 104.4, 30.4, 111.6)],
  // the brick works
  [8, box(KILN.x * K - 42, 226, KILN.x * K + 38, 273)],
  // places along the south road
  [9, box(12, -160, 61, -122)], [9, box(-51, -138, -12, -119)]
];
/** fields: box, crop (0 wheat, 1 cotton), the way of the rows (1: along x) */
export const EKIN = [
  [[-147, -197, -14, -141], 0, 1], [[-147, -139, -54, -121], 1, 1], [[64, -197, 158, -121], 1, 1], [[14, -197, 61, -163], 1, 0], [[-266, -197, -170, -121], 1, 0], [[-330, -197, -280, -20], 0, 0], [[-330, 20, -280, 232], 1, 0],
  [[230, 14, 280, 14.1], 1, 1]
].filter((f) => f[0][3] - f[0][1] > 5);
// the yards of the mahallas are trodden earth
for (const h of HOVLI) { const a = h.P(-6, h.F), b = h.P(6, BACK); YUZA.push([8, box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]))]); }
for (const [b] of EKIN) YUZA.push([8, box(b[0] - 2, b[1] - 2, b[2] + 2, b[3] + 2)]);

// ---------------------------------------------------------------- water: the canal with its concrete banks, the river
export const KANAL = { z: -108.8, w: 5.2, x0: -252, x1: 184 }, DARYO = { x0: 184, x1: 208 };
export const SUV = [box(KANAL.x0, KANAL.z - KANAL.w / 2, KANAL.x1 + 1, KANAL.z + KANAL.w / 2), box(DARYO.x0, -400, DARYO.x1, 400)];
/** where a road goes over the water: middle, half sizes of what is left dry */
export const KOPRIK = [{ x: 196, z: 0, a: 18.4, b: 10.4, r: "av" }, { x: 0, z: KANAL.z, a: 10.4, b: 7, r: "s0" }, { x: -160, z: KANAL.z, a: 10.4, b: 7, r: "w1" }];

// ---------------------------------------------------------------- yard roads and paths: [2 asphalt, 4 path], width, points
export const YOLAK = [
  [4, 2.6, [84, -13.4, 84, -36.4]], [4, 2.6, [84, -53.2, 84, -79]], [4, 2.6, [58, -44.8, 75.6, -44.8]], [4, 2.6, [92.4, -44.8, 108.6, -44.8]], [4, 2, [58, -20, 66, -26, 70, -34, 70, -56, 64, -66, 58, -72]], [4, 2, [108.6, -20, 101, -26, 98, -34, 98, -56, 103, -68, 108.6, -74]],
  [2, 4.2, [8, 46, 8, 63]], [2, 4, [-108.5, -28, -108.5, -12.8]], [2, 4, [-60, 13, -60, 29.6]], [2, 4, [86.4, 12.8, 86.4, 27.6, 92, 32, 92, 47.4]], [2, 3.6, [44, 104.6, 44, 126]], [2, 4, [1.2, -63.4, 1.2, -45, 26, -45]]
];

// ---------------------------------------------------------------- trees by hand: x, z, height, kind (0 plane, 1 oak, 2 poplar, 3 spruce, 4 round bush)
export const DARAXT = [];
const T = (x, z, h, k) => DARAXT.push([x, z, h, k]);
// spruces and bushes on the square
for (const s of [-1, 1]) { for (const [x, h] of [[24, 9.5], [19.6, 8.2]]) T(s * x, -24.6 + (x < 20 ? 7.4 : 0), h, 3); T(s * 12.6, -17.9, 4.4, 1); }
for (let z = 15; z < 46; z += 7.6) for (const x of [-2.2, 6.4]) if (Math.abs(z - 22) > 3 || x < 0) T(x, z, 8.4 + 1.5 * h2(x, z), 0);
// round the school yard and the clinic, between the blocks
for (const [x, z, h, k] of [[-37, 36, 9, 0], [-37, 24, 8.4, 1], [-1.6, 48.8, 7, 1], [36.6, 22, 7.6, 1], [22, 46, 8.6, 0], [31, 46, 7.8, 1], [9.4, 40.6, 8, 1], [36.8, 41.4, 8.2, 0], [37, -52, 9, 0], [-20.4, -46, 7, 1], [-4, -46, 6.4, 1], [1, -52, 8, 0], [24.4, -38, 7.4, 1], [-24.4, -38, 7.4, 3], [37, -36, 8, 1],
  [-110.4, -20, 8, 1], [-56.6, -26, 8, 0], [-57.6, 20, 9, 0], [-110, 19, 8.4, 1], [80, 17, 8, 1], [84.4, 21, 7.2, 1], [108, 20, 9, 0], [87.6, 30, 8.6, 0], [108, 44, 7.6, 1], [62, 26, 6.6, 1], [62, 40, 7.4, 0], [10.6, 116, 9, 0], [11.4, 126, 8, 1], [46.4, 112, 8.6, 0], [46.6, 122, 9.2, 1], [24, 126.5, 7.6, 1], [34, 127, 8.2, 0]]) T(x, z, h, k);
// poplars along the canal and the river, the way of the wind
for (let x = -246; x < 180; x += 5.4) for (const [z, d] of [[KANAL.z + 5.4, 0], [KANAL.z - 5.4, 2.7]]) { const X = x + d; if (Math.abs(X) < 13 || Math.abs(X + 160) < 13 || (z > KANAL.z && X > 128 && X < 145)) continue; T(X, z + (h2(X, z) - .5) * .8, 12.5 + 5 * h2(z, X), 2); }
for (let z = -390; z < 390; z += 6.6) { if (Math.abs(z) < 16 || Math.abs(z - KANAL.z) < 8) continue; T(178.6 + h2(z, 3), z, 13 + 5 * h2(z, 9), 2); if (h2(z, 4) < .7) T(213.5 + 2 * h2(z, 5), z, 8 + 5 * h2(z, 6), h2(z, 7) < .5 ? 0 : 1); }
// belts of poplars round the fields
for (let z = -194; z < -124; z += 5) for (const x of [-12, 12.4, -170.8, 161]) if (Math.abs(x) > 13 || z < -164 || x < 0 && z < -142) T(x + h2(z, x) * .6, z, 13 + 5 * h2(x, z), 2);
for (const [x, z, h, k] of [[-126, -64, 9, 0], [-126, -50, 8, 1], [-58.4, -70, 9.4, 0], [-58, -50, 8, 1], [-70, -80, 9, 0], [-64, -92, 10, 0], [-118, -100, 8, 1]]) T(x, z, h, k);
for (const h of HOVLI) for (const t of h.t) T(...t);

// ---------------------------------------------------------------- places kept free of the trees and the small things that the city engine sets by itself
export const BOSH = [box(90, 8.4, 102, 13.4), box(-39, -63, 39, -13.2), box(-39, 13.2, 39, 63), box(-150, -27, -57, -13.3), box(-150, 13.3, -57, 30), box(57.6, 13.3, 109, 47.6), box(68, -101, 98, -80), box(-151, -106, -57, -36), box(9, 104.4, 48, 128), box(-152, -200, -9, -115), box(9, -200, 164, -115), box(-272, -200, -168, -115), box(-400, -200, -276, 240), box(KILN.x * K - 46, 229.6, KILN.x * K + 42, 276),
  // mahallas: their trees come with the yards
  box(-146, 30, -57.6, 130.4), box(-54, 80, -13.6, 130.4), box(-13.4, 86, 9, 130.4), box(48, 80, 166, 130.4), box(57.6, 47, 166, 80), box(109.4, 13.4, 166, 48), box(109.4, -100, 166, -13.4), box(-268, 13.4, -173.6, 130.4), box(-268, -106, -173.6, -13.4), box(224, 13.4, 274.4, 240), box(301.6, 13.4, 366, 240), box(224, -240, 274.4, -13.4), box(301.6, -240, 366, -13.4), box(-272, -272, -13.4, -221.4), box(13.4, -272, 166, -221.4), box(-272, 157.6, -173.6, 232), box(-146.4, 157.6, -13.6, 268), box(13.6, 157.6, 170, 268)];
/** and round everybody who has to stand somewhere */
for (const p of Object.values(PLACES)) BOSH.push(round(p.at[0] * K, p.at[1] * K, 3.4, 10));

/** districts whose light can go out: name and boxes; the rest of the town is "town" */
export const ZONA = { navbahor: [[-156, 8, -52, 84.8]], shorkol: [[52, 8, 165, 76.8]], oqsoy: [[112, -101, 183, -8]] };
export const BEKATLAR = STOPS;
