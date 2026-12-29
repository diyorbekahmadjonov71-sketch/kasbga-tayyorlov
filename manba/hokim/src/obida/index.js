// Toshkentning taniqli joylari batafsil: dist/shahar-obida.js (window.ShObida). Taksi va YPX shahri birga ishlatadi, build-shahar.mjs yig'adi. THREE o'yinning o'zidan keladi.
// Har joyda ikki ko'rinish bor: yaqindan batafsil, uzoqdan sodda. Yangi joy qo'shish: modelini shu papkada yozib, JOYLAR ga qator qo'shish kifoya.
import { Qur } from "./asbob.js";
import { obidaMaterial, panjaraMaterial, Panjara, Yozuv, uT } from "./modda.js";
import { humo, HUMO, ZINA, MAYDON, BOG } from "./humo.js";
import { vestminster, VEST, VEST_YER } from "./vestminster.js";
import { hampton, HAMPTON, kfc, KFC, BURCHAK } from "./istiqbol.js";
import { imrs, IMRS, IMRS_YER } from "./imrs.js";
import { paxtakor, PAXTA } from "./paxtakor.js";
import { bunyodkor, BUNYO } from "./bunyodkor.js";
import { mehmonxona, HOTEL, HOVLI, xiyobon, XIY, xiyLampa, YOLAK, FAVR, muzey, MUZEY } from "./maydon.js";
import { navoiy, NAVOIY } from "./navoiy.js";
import { teleminora, TELE } from "./teleminora.js";
import { chorsu, CHORSU } from "./chorsu.js";
import { nest, NEST, koklar, KOKLAR, otel, OTEL, uchlik, UCHLIK, park, PARK, parkPrep } from "./shahar_city.js";
import { minor, MINOR } from "./minor.js";
import { forum, FORUM, sirk, SIRK } from "./forum.js";
import { kokaldosh, KOKAL, jome, JOME } from "./eski.js";
import { soatlar, SOAT, gishtlar, GISHT } from "./minora.js";
import { rnd, inPoly, doira } from "./asbob.js";

const JOYLAR = [
  { key: "humo", x: HUMO.x, z: HUMO.z, near: 430, far: 3200, hide: HUMO.hide, open: HUMO.open, build: humo, walls: [ZINA], areas: [[7, MAYDON]], keep: [BOG], looks: HUMO.looks, young: { p: BOG, step: 8, share: .6, h: [3.2, 5.6] },
    trees: [[-724.5, 1869, 6.4, 2, 1], [-723.5, 1856, 7, 2, 2], [-720.5, 1851, 6.6, 2, 4], [-714.6, 1833, 6.2, 2, 5], [-714.6, 1824, 7, 2, 1], [-714.6, 1815, 6.5, 2, 3], [-722, 1797, 6.8, 2, 2], [-728, 1789, 6.4, 2, 5], [-734, 1781, 7, 2, 1], ...[[-778, 1910.5], [-784, 1914], [-790, 1917.5], [-796.5, 1921], [-803, 1924.5], [-810, 1928.5], [-817, 1932]].map(([x, z], i) => [x, z, 2.5 + (i * 7 % 5) * .22, 3, i])] },
  { key: "vest", x: VEST.x, z: VEST.z, near: 330, far: 1500, hide: VEST.hide, build: vestminster, keep: [VEST_YER.keep], areas: [[5, VEST_YER.pave], ...VEST_YER.lawn.map((p) => [2, p]), [5, VEST_YER.way]], trees: VEST_YER.bush.map(([p, h], i) => [...p, h, 4, i * 1.7]) },
  { key: "hampton", x: HAMPTON.x, z: HAMPTON.z, near: 330, far: 2200, hide: HAMPTON.hide, build: hampton, keep: [BURCHAK.keep], areas: [[5, BURCHAK.pave]] },
  { key: "kfc", x: KFC.x, z: KFC.z, near: 260, far: 900, hide: KFC.hide, build: kfc },
  { key: "imrs", x: IMRS.x, z: IMRS.z, near: 260, far: 900, hide: IMRS.hide, looks: IMRS.looks, build: imrs, areas: IMRS_YER.lawn.map((p) => [2, p]) },
  { key: "paxtakor", x: PAXTA.x, z: PAXTA.z, near: 420, far: 2600, hide: PAXTA.hide, build: paxtakor, cuts: [PAXTA.cut], areas: [[7, PAXTA.yer]] },
  { key: "bunyodkor", x: BUNYO.x, z: BUNYO.z, near: 460, far: 3000, hide: BUNYO.hide, build: bunyodkor, keep: BUNYO.keep, walls: BUNYO.walls, areas: [[5, BUNYO.yer]], young: BUNYO.atrof.map((p) => ({ p, step: 9, share: .5, h: [2.8, 6], mix: [.16, .26, .4] })) },
  { key: "hotel", x: HOTEL.x, z: HOTEL.z, near: 460, far: 3000, hide: HOTEL.hide, build: mehmonxona, keep: [HOVLI.keep], walls: HOVLI.bed, trees: HOVLI.tree.map((t, i) => [...t, i * 1.3]) },
  { key: "xiyobon", x: XIY.x, z: XIY.z, near: 300, far: 700, build: xiyobon, prep: xiyLampa, walls: [doira(XIY.x, XIY.z, 16.4, 28), ...XIY.fav], keep: [XIY.atrof], young: { p: XIY.atrof, step: 9.5, share: .62, h: [3, 6.8], mix: [.2, .38, .44], no: [[XIY.x, XIY.z, 33], ...FAVR.map((p) => [(p[0] + p[40]) / 2, (p[1] + p[41]) / 2, 10])], cut: YOLAK } },
  { key: "muzey", tun: 1, x: MUZEY.x, z: MUZEY.z, near: 380, far: 1800, hide: MUZEY.hide, build: muzey, walls: [doira(MUZEY.x, MUZEY.z, 40.2), MUZEY.zina, MUZEY.fav], keep: [doira(MUZEY.x, MUZEY.z, 46), MUZEY.may, [1487, 1214, 1512, 1228, 1505, 1268, 1500, 1283, 1482, 1279, 1498, 1262]], areas: [[7, MUZEY.may]] },
  { key: "soat", tun: 1, x: SOAT.x, z: SOAT.z, near: 330, far: 1500, hide: SOAT.hide, build: soatlar },
  { key: "gisht", x: GISHT.x, z: GISHT.z, near: 330, far: 1100, hide: GISHT.hide, build: gishtlar },
  { key: "navoiy", tun: 1, x: NAVOIY.x, z: NAVOIY.z, near: 380, far: 1700, hide: NAVOIY.hide, build: navoiy, walls: NAVOIY.walls, keep: NAVOIY.keep, areas: NAVOIY.areas },
  { key: "tele", x: TELE.x, z: TELE.z, near: 900, far: 1e9, sky: true, hide: TELE.hide, build: teleminora, walls: TELE.walls, keep: TELE.keep, areas: TELE.areas },
  { key: "chorsu", tun: 1, x: CHORSU.x, z: CHORSU.z, near: 420, far: 2600, hide: CHORSU.hide, looks: CHORSU.looks, build: chorsu, walls: CHORSU.walls, keep: CHORSU.keep, areas: CHORSU.areas },
  { key: "kokaldosh", tun: 1, x: KOKAL.x, z: KOKAL.z, near: 400, far: 2200, hide: KOKAL.hide, build: kokaldosh, walls: KOKAL.walls, keep: KOKAL.keep, areas: KOKAL.areas },
  { key: "jome", tun: 1, x: JOME.x, z: JOME.z, near: 380, far: 2200, hide: JOME.hide, looks: JOME.looks, build: jome, walls: JOME.walls, keep: JOME.keep },
  { key: "nest", x: NEST.x, z: NEST.z, near: 520, far: 3600, hide: NEST.hide, looks: NEST.looks, build: nest, keep: [NEST.keep, NEST.keep2], young: { p: NEST.keep, step: 9, share: .4, h: [2.6, 5], mix: [.3, .5, .7] } },
  { key: "park", x: PARK.x, z: PARK.z, near: 420, far: 1200, prep: parkPrep, build: park, keep: [PARK.atrof], young: { p: PARK.atrof, step: 11, share: .6, h: [2.6, 6.2], mix: [.34, .56, .74] } },
  { key: "koklar", x: KOKLAR.x, z: KOKLAR.z, near: 420, far: 3000, hide: KOKLAR.hide, looks: KOKLAR.looks, build: koklar },
  { key: "otel", x: OTEL.x, z: OTEL.z, near: 430, far: 3000, hide: OTEL.hide, build: otel },
  { key: "uchlik", x: UCHLIK.x, z: UCHLIK.z, near: 460, far: 3000, hide: UCHLIK.hide, build: uchlik },
  { key: "minor", tun: 1, x: MINOR.x, z: MINOR.z, near: 400, far: 2600, hide: MINOR.hide, looks: MINOR.looks, build: minor, walls: MINOR.walls, keep: MINOR.keep, areas: MINOR.areas, trees: MINOR.tree.map((t, i) => [...t, i * 1.7]), young: { p: MINOR.bog, step: 9, share: .42, h: [2.4, 5], mix: [.24, .34, .62], cut: [MINOR.areas[0][1]], no: [[1173, -1281, 9]] } },
  { key: "forum", tun: 1, x: FORUM.x, z: FORUM.z, near: 400, far: 2400, hide: FORUM.hide, build: forum },
  { key: "sirk", x: SIRK.x, z: SIRK.z, near: 360, far: 1500, hide: SIRK.hide, build: sirk, walls: [doira(SIRK.x, SIRK.z, 36.6)] },
];
/** before the city is built: whose outlines are drawn here, where nothing else may stand */
function prepare(M, hide) { for (const j of JOYLAR) { if (j.when && !j.when(M)) continue; if (j.prep) j.prep(M); hide(...(j.hide || []).flatMap((c) => M.build(...c))); for (const c of j.open || []) for (const i of M.build(...c)) M.B.off[i] = 1; for (const p of j.walls || []) M.extra("walls", p); for (const [k, p] of j.areas || []) M.extra("areas", p, k); for (const p of j.keep || []) M.extra("keep", p); for (const p of j.cuts || []) M.extra("cuts", p); for (const [c, o] of j.looks || []) for (const i of M.build(...c)) for (const k in o) M.B[k][i] = o[k]; M.X.trees.push(...(j.trees || [])); for (const y of [j.young || []].flat()) young(M, y); } }
/** what is seen from the whole city (the television tower): no fog of its own, only paler with the distance */
function skyMesh(T, g2) { const g = g2.geo(T), c = g.getAttribute("aC"), v = new Float32Array(c.count * 3); for (let i = 0; i < c.count; i++) for (let k = 0; k < 3; k++) v[i * 3 + k] = Math.pow(c.array[i * 4 + k] / 255, 2.2); g.setAttribute("color", new T.BufferAttribute(v, 3)); for (const k of ["uv", "aM", "aC"]) g.deleteAttribute(k); const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, fog: false })); m.renderOrder = -1; return m; }
/** young trees on the lawns inside the outline p: about one on every step x step metres with the given share, h: heights from, to */
function young(M, { p, step, share, h, mix = [.42, .7, .88], no = [], cut = [] }) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); c = Math.min(c, p[i + 1]); d = Math.max(d, p[i + 1]); } const A = new Map(), of = (t) => { if (!A.has(t)) A.set(t, [M.areas(t).filter((q) => q.kind < 4), M.lanes(t), M.ground(t).w]); return A.get(t); }; let n = 0;
  for (let z = c; z < d; z += step) for (let x = a; x < b; x += step) { const k = ++n * 7 + 3, X = x + (rnd(k) - .5) * step * .8, Z = z + (rnd(k + 1) - .5) * step * .8; if (rnd(k + 2) > share || !inPoly(p, X, Z) || no.some((q) => Math.hypot(q[0] - X, q[1] - Z) < q[2]) || cut.some((q) => inPoly(q, X, Z))) continue; const t = M.tileAt(X, Z); if (t < 0) continue; const ox = M.tileX(t), oz = M.tileZ(t), lx = X - ox, lz = Z - oz, [ar, ln, w] = of(t); if (!ar.some((q) => inPoly(q.p[0], lx, lz)) || w.some((r) => inPoly(r[0], lx, lz)) || M.onRoad(X, Z, 3) || M.wallD(X, Z, 3) < 3) continue;
    if (ln.some((l) => { for (let i = 2; i < l.p.length; i += 2) { const px = l.p[i - 2], pz = l.p[i - 1], vx = l.p[i] - px, vz = l.p[i + 1] - pz, L = vx * vx + vz * vz || 1, u = Math.max(0, Math.min(1, ((lx - px) * vx + (lz - pz) * vz) / L)); if (Math.hypot(px + vx * u - lx, pz + vz * u - lz) < l.w / 2 + 1) return true; } return false; })) continue;
    const r = rnd(k + 3); M.X.trees.push([X, Z, h[0] + (h[1] - h[0]) * rnd(k + 4), r < mix[0] ? 0 : r < mix[1] ? 1 : r < mix[2] ? 2 : 3, r * 6.28]); } }
function create({ THREE: T, S, WX, hi }) {
  const mat = obidaMaterial(T, { tex: S.tex, env: S.env, WX, hi }), pan = panjaraMaterial(T, { env: S.env, tex: S.tex }), Y = new Yozuv(1024), L = [], LL = [], pics = [];
  // pictures the game already has: the logo of the institute, given by the user for the billboards
  const pic = { imrs: S.furn.F.boardf && S.furn.F.boardf.m.material.map }; Y.pic = (g, k, x, y, z, w) => { if (!pic[k]) return; const m = new T.Mesh(new T.PlaneGeometry(w, w * 4.11 / 5.6), new T.MeshLambertMaterial({ map: pic[k], emissive: "#ffffff", emissiveMap: pic[k], emissiveIntensity: .12 })), [X, Z] = g.world(x, z); m.position.set(X, g.Y + y, Z); m.rotation.y = g.R; m.updateMatrix(); m.matrixAutoUpdate = false; S.scene.add(m); pics.push([m, X, Z]); };
  for (const j of JOYLAR) { const g = new Qur(), f = new Panjara(), y0 = Y.i.length; g.tun = j.tun ? 100 : 0; j.build(g, f, Y); LL.push(...g.lamps); const m = new T.Mesh(g.geo(T), mat), near = [m]; m.castShadow = m.receiveShadow = true; if (f.i.length) { const p = f.mesh(T, pan); p.renderOrder = 3; near.push(p); } const g2 = new Qur(); g2.tun = g.tun; j.build(g2, null, null, true); const far = j.sky ? skyMesh(T, g2) : new T.Mesh(g2.geo(T), mat); far.castShadow = false; for (const q of [...near, far]) { q.matrixAutoUpdate = false; S.scene.add(q); } L.push({ j, near, far, tri: [g.i.length / 3, g2.i.length / 3] }); }
  S.obLamps = LL; const ym = Y.i.length ? Y.mesh(T, S.env) : null; if (ym) { ym.matrixAutoUpdate = false; ym.renderOrder = 4; S.scene.add(ym); }
  const k = S.q.name === "high" ? 1 : S.q.name === "mid" ? .8 : .6; S.obida = L;
  return { look(x, z, t = 0) { uT.value = t % 600; let any = false; for (const q of L) { const d = Math.hypot(q.j.x - x, q.j.z - z), n = d < q.j.near * k; for (const m of q.near) m.visible = n; if (q.j.sky && !n) { const f = 1 - Math.exp(-((d * .00034) ** 2)), m = q.far.material; m.color.setScalar(1 - f * .9); m.emissive.copy(S.env.haze).multiplyScalar(f * .92); } q.far.visible = !n && d < q.j.far; if (d < 500) any = true; } if (ym) ym.visible = any; for (const [m, a, b] of pics) m.visible = Math.hypot(a - x, b - z) < 200 * k; } };
}
window.ShObida = { prepare, create, JOYLAR };
