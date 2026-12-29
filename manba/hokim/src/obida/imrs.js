// Makroiqtisodiy va hududiy tadqiqotlar instituti (IMRS) binosi: oq devor, qora oyna lentalar, qavatlar orasida bo'rtgan oq belbog', to'q tosh poydevor, zinali kirish. Asosi OpenStreetMap'dan, ko'rinishi institutning o'z suratidan (old tomoni aniq emas, shuning uchun ikkala uzun tomoni bir xil uslubda).
import { boxO, lerp } from "./asbob.js";
const P = [[-1070.7, 73.7], [-1029.5, 77.1], [-1030.9, 93.4], [-1072.1, 90]], OQ = "#eceeee", QORA = "#12151a", TOSH = "#3b3d42";
export const IMRS = { x: -1051, z: 84, hide: [[-1050.8, 83.5, 676]], looks: [[[-1091.4, 80, 653], { kind: 3, shop: 0, h: 12 }]] };
const TOP = 12.5, B1 = [4.5, 5.12], B2 = [8.2, 9.25];
function yuz(G, F, S, a, b, eshik) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = [], put = (x0, x1, y0, y1) => h.push([x0, y0, x1, y0, x1, y1, x0, y1]); G.along(a, b); const M = [[1.2, 6.2, 1.3, 3.0, 2.7, 4.8], [13.2, 18.2, 13.8, 15.9, 15.2, 17.6], [25.4, 30.4, 26, 28.2, 27, 29.4], [36.4, 40.3, 37, 39.2, 37.4, 39.6]];
  for (const [r0, r1, g0, g1, s0, s1] of M) { put(r0, r1, 5.15, 8.15); put(g0, g1, 1.35, 4.45); put(s0, s1, 9.3, 11.5); } for (const x of [7.2, 11.2, 19.3, 23.3, 31.5, 35.1]) { put(x, x + .92, 1.35, 4.45); put(x, x + .92, 5.15, 8.15); put(x, x + .92, 9.3, 11.5); } if (eshik) put(4.0, 6.0, 1.15, 4.45); else put(4.4, 5.6, 1.35, 4.45);
  G.set(OQ, 0, 0, 0); G.wall(0, 1.1, L, TOP, 0, h); for (const o of h) { G.set("#c9cccd", 0); G.reveal(o, 0, -.22, 1, .65); G.set(QORA, 2, Math.round((o[2] - o[0]) / Math.max(1, Math.round(o[2] - o[0])) / .05), Math.round((o[5] - o[1]) / 2 / .05), 24); const du = G.du, dv = G.dv; G.du = -o[0]; G.dv = -o[1]; G.pane(o, -.2); G.du = du; G.dv = dv; }
  // white bands standing out between the storeys, bent inwards at their upper edge
  G.set("#f3f4f4", 0); for (const [y0, y1] of [B1, B2]) { const d = .34; G.rect(-.02, y0, L + .02, y1 - .18, d); G.quad([-.02, y1 - .18, d], [L + .02, y1 - .18, d], [L + .02, y1, .02], [-.02, y1, .02]); G.quad([L + .02, y0, .01], [L + .02, y0, d], [-.02, y0, d], [-.02, y0, .01].map((v) => v), .5); G.quad([-.02, y0, 0], [L + .02, y0, 0], [L + .02, y0, d], [-.02, y0, d], .5); G.quad([-.02, y0, .0], [-.02, y0, d], [-.02, y1 - .18, d], [-.02, y1, 0]); G.quad([L + .02, y0, d], [L + .02, y0, 0], [L + .02, y1, 0], [L + .02, y1 - .18, d]); }
  G.box(-.05, TOP - .3, -.3, L + .05, TOP, .16, "");
  // dark stone plinth with windows of the lower storey and slabs over them
  G.set(TOSH, 4, 24, 12, 90); G.box(-.05, 0, 0, L + .05, 1.12, .12, "b"); for (let i = 0; i < 6; i++) { const x = eshik ? 8.6 + i * 5.3 : 1.5 + i * 6.4; if (x > L - 3) break; G.set("#0d0f12", 2, 24, 16, 30); G.rect(x, .22, x + 2.6, .86, .13); G.set("#9a9da0", 4, 24, 24, 40); G.box(x - .2, .92, 0, x + 2.8, 1.0, .75, "b"); }
  if (eshik) { // steps, steel rail, glass roof over the door
    G.set("#2f3135", 4, 24, 12, 90); G.box(3.6, 0, 0, 6.6, 1.1, 1.9, "bd"); for (let i = 0; i < 6; i++) G.box(3.6 - (i + 1) * .32, 0, .1, 3.6 - i * .32, 1.1 - (i + 1) * .157, 1.9, "bd"); G.set("#0b0d10", 0); G.box(4.96, 1.15, -.19, 5.04, 4.4, -.14, "b"); G.set("#c9ced1", 0); G.bar([5.3, 2.0, -.1], [5.3, 2.9, -.1], .02);
    G.set("#d3d8da", 0); const R = (p, q) => { for (const y of [1, .66, .33]) G.bar([p[0], p[1] + y, p[2]], [q[0], q[1] + y, q[2]], y === 1 ? .03 : .014, undefined, 5); }, post = (x, y, z) => G.bar([x, y, z], [x, y + 1, z], .022, undefined, 5); R([1.75, .12, 1.8], [3.6, 1.1, 1.8]); R([3.6, 1.1, 1.8], [6.5, 1.1, 1.8]); R([6.5, 1.1, 1.8], [6.5, 1.1, .1]); for (const [x, y, z] of [[1.75, .12, 1.8], [2.7, .62, 1.8], [3.6, 1.1, 1.8], [5.05, 1.1, 1.8], [6.5, 1.1, 1.8]]) post(x, y, z);
    G.set("#dfe6e8", 0); G.quad([3.1, 4.28, 1.75], [6.9, 4.28, 1.75], [6.9, 4.5, .05], [3.1, 4.5, .05]); G.quad([6.9, 4.26, 1.75], [3.1, 4.26, 1.75], [3.1, 4.48, .05], [6.9, 4.48, .05], .7); G.set("#b9bec1", 0); for (const x of [3.3, 6.7]) G.bar([x, 4.9, .1], [x, 4.32, 1.6], .015, undefined, 5);
  }
  G.at(0, 0, 0);
}
export function imrs(G, F, Y, far = false) {
  G.set(far ? OQ : "#8b8d8f", 0); if (far) { G.walls(P.flat(), 0, TOP); G.floor([P.flat()], TOP); for (const [a, b] of [[P[3], P[2]], [P[1], P[0]]]) { G.along(a, b); G.set(QORA, 0); for (const x of [1.2, 13.2, 25.4, 36]) for (const [y, h] of [[1.4, 3], [5.2, 2.9], [9.3, 2.2]]) G.rect(x, y, x + 4.6, y + h, .04); G.at(0, 0, 0); } return; }
  yuz(G, F, 0, P[3], P[2], true); yuz(G, F, 1, P[1], P[0], true); // the street and the yard
  for (const [a, b] of [[P[2], P[1]], [P[0], P[3]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = []; G.along(a, b); for (const x of [2.4, 7.7, 13]) for (const [y0, y1] of [[1.35, 4.45], [5.15, 8.15], [9.3, 11.5]]) h.push([x, y0, x + .92, y0, x + .92, y1, x, y1]); G.set(OQ, 0); G.wall(0, 1.1, L, TOP, 0, h); for (const o of h) { G.set("#c9cccd", 0); G.reveal(o, 0, -.22, 1, .65); G.set(QORA, 2, 18, 31, 24); G.pane(o, -.2); } G.set("#f3f4f4", 0); for (const [y0, y1] of [B1, B2]) G.box(-.34, y0, 0, L + .34, y1, .3, "b"); G.box(-.05, TOP - .3, -.3, L + .05, TOP, .16, ""); G.set(TOSH, 4, 24, 12, 90); G.box(-.05, 0, 0, L + .05, 1.12, .12, "b"); G.at(0, 0, 0); }
  G.set("#8b8d8f", 0); G.floor([P.flat()], TOP - .35); G.at(-1050, 83.5, -.082); G.set("#d6d8d8", 0); G.box(-3, TOP - .4, -2.2, 3, TOP + 2, 2.2, "d"); G.set("#aeb4b7", 5, 10); for (const x of [-9, 6, 10]) G.box(x, TOP - .3, -1, x + 2.4, TOP + 1.1, .8, "d"); G.at(0, 0, 0);
  // garden lamps along the lawn
  for (let i = 0; i < 9; i++) { const t = (i + .5) / 9, x = lerp(P[3][0], P[2][0], t) + .3, z = lerp(P[3][1], P[2][1], t) + 3.6; G.at(x, z, 0); G.set("#17191b", 0); G.cyl(0, .1, 0, .07, .06, .8, 7); G.box(-.13, .9, -.13, .13, .95, .13); G.set("#ffe9bd", 11, 150); G.box(-.09, .95, -.09, .09, 1.2, .09, "td"); G.set("#17191b", 0); G.cyl(0, 1.2, 0, .19, .02, .16, 4); G.at(0, 0, 0); }
  if (Y && Y.pic) { G.along(P[3], P[2]); Y.pic(G, "imrs", 9.65, 3.1, .03, 2.1); G.at(0, 0, 0); G.along(P[1], P[0]); Y.pic(G, "imrs", 9.65, 3.1, .03, 2.1); G.at(0, 0, 0); }
}
export const IMRS_YER = { lawn: [[-1071.6, 91, -1031.4, 94.3, -1031.7, 97.3, -1071.9, 94], [-1070.5, 72.6, -1029.7, 76, -1029.4, 72.8, -1070.2, 69.4]] };
