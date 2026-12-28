// YPX tezkor patrul sedani: 20 ta chaqiruvdan keyin beriladigan tez mashina. Shu loyiha uchun kodda chizilgan
// o'z dizayni (hech qaysi firmaning modeli, belgisi yoki nomi emas): kesimlardan yig'ilgan past va keng tana, xira grafit
// rang, qora 20 dyumli g'ildiraklar, yupqa LED chiroqlar. Tomda mayoq yo'q: ko'k-qizil chiroqlar panjara ichida,
// old oynaning tepasida va orqa oynada yashiringan («yashirin patrul»). Kabina patrul mashinasiniki (o'lchamlari bir xil).
// Qaytariladigan obyekt patrul mashinasiniki bilan bir xil: update(d, dt, t), inside_(on), setDoor(u), gauges(), setMap(), mirror().
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { headlight } from "./shchiroq.js";
import { blinkLamps, lampK, beamK } from "./shradar.js";
import { createCabin, createHands, HINGE } from "./shkabina.js";
import { plateTexture } from "./shpatrul.js";

/** fizika uchun: o'lcham, og'irlik, quvvat, 8 pog'onali uzatma, eng yuqori tezlik 300 km/soat (o'yin qiymatlari) */
export const SPORT = { L: 5.0, W: 1.95, wb: 2.96, mass: 1940, power: 460e3, gears: [4.71, 3.14, 2.11, 1.67, 1.29, 1.0, .84, .67], fin: 3.15, rw: .355, up: 6900, up0: 2400, down: 4300, down0: 1500, idle: 900, cap: 8.6, vmax: 300 / 3.6, sub: true, red: 7200, top: 320 };

const ZF = 1.50, ZR = -1.46, R = .355, WX = .862, RA = .42, AY = .37; // axles, wheel radius, track, wheel arch radius and centre height
const DOOR_Z = [-.25, .91]; // the driver's door: from the B pillar to the hinge (shkabina HINGE.z .925)

/** a smooth curve through [z, value] points (Catmull-Rom, clamped at the ends) */
const curve = (pts) => (z) => {
  const n = pts.length; if (z <= pts[0][0]) return pts[0][1]; if (z >= pts[n - 1][0]) return pts[n - 1][1];
  let i = 0; while (z > pts[i + 1][0]) i++;
  const [z0, y0] = pts[i], [z1, y1] = pts[i + 1], t = (z - z0) / (z1 - z0), h = z1 - z0;
  const m = (k) => (k <= 0 ? (pts[1][1] - pts[0][1]) / (pts[1][0] - pts[0][0]) : k >= n - 1 ? (pts[n - 1][1] - pts[n - 2][1]) / (pts[n - 1][0] - pts[n - 2][0]) : (pts[k + 1][1] - pts[k - 1][1]) / (pts[k + 1][0] - pts[k - 1][0]));
  const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m(i + 1);
};
// side view: top of the body (hood, beltline, deck), bottom, shoulder; plan view: half width
const TOP = curve([[-2.5, .95], [-2.46, 1.02], [-2.40, 1.085], [-2.30, 1.10], [-2.0, 1.105], [-1.85, 1.10], [-1.5, 1.09], [-1.0, 1.075], [-.5, 1.062], [0, 1.055], [.5, 1.048], [1.0, 1.04], [1.5, 1.0], [2.0, .925], [2.25, .855], [2.38, .805], [2.46, .745], [2.5, .665]]);
const BOT = curve([[-2.5, .30], [-2.42, .22], [-2.30, .17], [-1.9, .15], [-1.0, .128], [0, .122], [1.0, .128], [2.0, .135], [2.35, .14], [2.45, .16], [2.5, .21]]);
const SH = curve([[-2.5, .76], [-2.3, .85], [-1.46, .86], [0, .835], [1.5, .855], [2.25, .78], [2.5, .60]]);
const HW = curve([[-2.5, .80], [-2.45, .885], [-2.35, .945], [-2.1, .985], [-1.46, 1.008], [-.9, .97], [-.3, .958], [.4, .958], [1.0, .972], [1.5, 1.004], [2.0, .968], [2.25, .922], [2.38, .864], [2.46, .79], [2.5, .70]]);
// the glasshouse: roof line and roof width, from the rear window's foot (-1.85) to the windscreen's foot (1.0)
const ROOF = curve([[-1.85, 1.11], [-1.62, 1.20], [-1.4, 1.31], [-1.1, 1.41], [-.8, 1.455], [-.4, 1.47], [0, 1.46], [.25, 1.425], [.45, 1.36], [.65, 1.265], [.85, 1.15], [1.0, 1.06]]);
const RW = curve([[-1.85, .66], [-1.4, .685], [0, .69], [.5, .71], [1.0, .78]]);
const G0 = -1.85, G1 = 1.0;
const archY = (z) => { for (const zw of [ZF, ZR]) { const d = z - zw; if (Math.abs(d) < RA) return AY + Math.sqrt(RA * RA - d * d); } return -1; };

/** one cross-section of the body at z: half of it, from the middle of the floor round the side to the middle of the top */
function section(z) {
  const yb = BOT(z), yt = TOP(z), hw = HW(z), ah = archY(z), arch = ah > 0, ysh = Math.min(Math.max(SH(z), yb + .12), yt - .07);
  const ylow = arch ? Math.min(ah, ysh - .05) : yb + .05, fl = arch ? .008 : 0, crown = z > G1 ? .036 : z < G0 ? .022 : .0;
  return [[0, yb - .02], [arch ? .60 : hw - .12, yb - .02], [arch ? .64 : hw - .06, arch ? ylow - .03 : yb - .005], [hw - .018, ylow], [hw - .006 + fl, ylow + (ysh - ylow) * .45], [hw + fl * .5, ysh],
    [hw - .012, ysh + (yt - ysh) * .55], [hw - .045, yt - .012], [hw - .10, yt], [(hw - .10) * .66, yt + crown * .55], [(hw - .10) * .33, yt + crown * .88], [0, yt + crown]];
}
/** one cross-section of the glasshouse: half, from the beltline over the roof to the middle */
function glassSection(z) {
  const by = TOP(z) - .004, bw = HW(z) - .088, ry = Math.max(ROOF(z), by + .004), rw = Math.min(RW(z), bw - .02), k = (ry - by);
  return [[bw, by], [bw - .012, by + Math.min(.03, k * .2)], [bw * .55 + rw * .45 + .02, by + k * .5], [rw + .015, ry - Math.min(.075, k * .3)], [rw - .02, ry - Math.min(.02, k * .1)], [rw - .08, ry - .003], [(rw - .08) * .5, ry + .008], [0, ry + .012]];
}
const stations = (a, b, step, keep) => { const s = new Set(); for (let z = a; z <= b + 1e-6; z += step) s.add(+z.toFixed(4)); for (const zw of [ZF, ZR]) for (let z = zw - RA - .04; z <= zw + RA + .04; z += .015) if (z > a && z < b) s.add(+z.toFixed(4)); for (const k of keep) if (k >= a && k <= b) s.add(k); s.add(a); s.add(b); return [...s].sort((p, q) => p - q); };

/** uv: the two sides of the livery picture (left side on the upper half, right side on the lower half), seen from the side */
const uvOf = (side, y, z) => [side ? (z + 2.55) / 5.1 : (2.55 - z) / 5.1, (side ? 0 : .5) + Math.min(1, Math.max(0, y / 1.25)) * .5];

/** a loft of rings into triangles; returns non-indexed geometry with smooth normals and uv chosen per triangle side, sorted into groups by pick(ring segment j, mid z) for each quad */
function loft(rings, closed, pick, ngroups) {
  const n = rings[0].length, pos = [], idx = [];
  for (const r of rings) for (const p of r) pos.push(p[0], p[1], p[2]);
  const nr = closed ? n : n - 1;
  const grp = []; for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < nr; j++) { const j1 = (j + 1) % n, a = i * n + j, b = i * n + j1, c = (i + 1) * n + j, d = (i + 1) * n + j1; idx.push(a, b, c, b, d, c); const q = pick(j, (rings[i][0][2] + rings[i + 1][0][2]) / 2); grp.push(q, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const ni = g.toNonIndexed(), P = ni.attributes.position, N = ni.attributes.normal, out = Array.from({ length: ngroups }, () => ({ p: [], n: [], uv: [] }));
  for (let t = 0; t < P.count; t += 3) {
    let cx = 0; for (let k = 0; k < 3; k++) cx += P.getX(t + k) / 3;
    const o = out[grp[t / 3]], side = cx < 0 ? 1 : 0;
    for (let k = 0; k < 3; k++) { o.p.push(P.getX(t + k), P.getY(t + k), P.getZ(t + k)); o.n.push(N.getX(t + k), N.getY(t + k), N.getZ(t + k)); o.uv.push(...uvOf(side, P.getY(t + k), P.getZ(t + k))); }
  }
  return out.map((o) => { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3)); q.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(o.uv, 2)); q.computeBoundingSphere(); return q; });
}
/** the flat front and back of the body */
function cap(ring, z, out) {
  const g = new THREE.BufferGeometry(), p = [], uv = [], cy = ring.reduce((a, q) => a + q[1], 0) / ring.length, n = ring.length;
  for (let j = 0; j < n; j++) { const a = ring[j], b = ring[(j + 1) % n], side = a[0] + b[0] < 0 ? 1 : 0, tri = out ? [[0, cy], a, b] : [[0, cy], b, a]; for (const q of tri) { p.push(q[0], q[1], z); uv.push(...uvOf(side, q[1], z)); } }
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}

/** the livery: matte graphite, a dark sill, a thin reflective blue and green line, silver lettering, door lines and handles; drawn for both sides */
function livery() {
  const cv = document.createElement("canvas"); cv.width = 2048; cv.height = 1024; const x = cv.getContext("2d");
  for (const side of [0, 1]) {
    const X = (z) => (side ? (z + 2.55) / 5.1 : (2.55 - z) / 5.1) * 2048, Y = (y) => (side ? 1024 : 512) - Math.min(1, Math.max(0, y / 1.25)) * 512, o = side ? 512 : 0;
    x.save(); x.beginPath(); x.rect(0, o, 2048, 512); x.clip();
    { const g = x.createLinearGradient(0, Y(1.2), 0, Y(.2)); g.addColorStop(0, "#4d535a"); g.addColorStop(.55, "#43484e"); g.addColorStop(1, "#383c41"); x.fillStyle = g; x.fillRect(0, o, 2048, 512); }
    { const g = x.createLinearGradient(0, Y(.87), 0, Y(.80)); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.5, "rgba(190,200,210,.10)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, Y(.87), 2048, Y(.80) - Y(.87)); }
    x.fillStyle = "#101113"; x.fillRect(0, Y(.235), 2048, Y(0) - Y(.235));
    const band = (z0, z1, y0, y1, slant, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(X(z0), Y(y1)); x.lineTo(X(z1), Y(y1)); x.lineTo(X(z1), Y(y0)); x.lineTo(X(z0 - slant), Y(y0)); x.closePath(); x.fill(); };
    band(2.30, -2.40, .335, .349, .04, "#3b74ff"); band(2.26, -2.40, .322, .329, .02, "#22c55e");
    const text = (s, z, y, h, col, w = 0) => { x.fillStyle = col; x.font = `800 ${Math.round(h / 1.25 * 512)}px Arial,Helvetica,sans-serif`; x.textAlign = "center"; x.textBaseline = "alphabetic"; if (w) x.fillText(s, X(z), Y(y), w); else x.fillText(s, X(z), Y(y)); };
    text("YPX", -.70, .52, .13, "#b9c2cc"); text("YO‘L PATRUL XIZMATI", -.70, .43, .04, "#8f99a4", Math.abs(X(-.25) - X(-1.15)));
    text("021", 1.50, .805, .05, "#9aa3ad");
    { const cx = X(1.86), cy = Y(.75), r = .065 / 1.25 * 512; x.fillStyle = "#2a3a5c"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#16a34a"; x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, r - 6, 0, 7); x.stroke(); x.fillStyle = "#fff"; x.font = "800 15px Arial"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("YPX", cx, cy + 1); }
    // door lines and flush handles
    x.strokeStyle = "#141619"; x.lineWidth = 2.4; const line = (pts) => { x.beginPath(); pts.forEach(([z, y], i) => (i ? x.lineTo(X(z), Y(y)) : x.moveTo(X(z), Y(y)))); x.stroke(); };
    line([[.91, .25], [.91, 1.03]]); line([[-.25, .25], [-.25, 1.06]]); line([[-1.0, .25], [-1.0, .42], [-1.06, .62], [-1.2, .80], [-1.2, 1.07]]);
    for (const z of [.02, -.98]) { x.fillStyle = "#3b4047"; x.strokeStyle = "#16181b"; x.lineWidth = 1.5; const a = X(z), b = X(z - .14); x.beginPath(); x.roundRect(Math.min(a, b), Y(.895), Math.abs(b - a), Y(.87) - Y(.895), 5); x.fill(); x.stroke(); }
    x.restore();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** a black 20 inch wheel: tyre, ten double spokes, hub; the disc turns with it, the blue calliper does not */
function wheelParts(hi) {
  const std = (o) => (hi ? new THREE.MeshStandardMaterial(o) : new THREE.MeshLambertMaterial({ color: o.color }));
  const tyreP = [[.252, -.137], [.30, -.141], [.334, -.136], [.351, -.116], [.355, -.08], [.355, .08], [.351, .116], [.334, .136], [.30, .141], [.252, .137]].map(([r, y]) => new THREE.Vector2(r, y));
  const tyre = new THREE.LatheGeometry(tyreP, 56).rotateZ(-Math.PI / 2);
  const barrel = new THREE.LatheGeometry([[.235, .12], [.243, .11], [.243, -.12], [.236, -.13]].map(([r, y]) => new THREE.Vector2(r, y)), 48).rotateZ(-Math.PI / 2);
  const lip = new THREE.TorusGeometry(.247, .009, 8, 64).rotateY(Math.PI / 2).translate(.118, 0, 0);
  const sp = []; for (let k = 0; k < 10; k++) for (const s of [-1, 1]) { const a = k / 10 * Math.PI * 2 + s * .075, b = new THREE.BoxGeometry(.03, .17, .026); b.translate(.098, .158, 0); b.rotateX(a); sp.push(b); }
  const spokes = mergeGeometries(sp), hub = new THREE.CylinderGeometry(.078, .085, .05, 32).rotateZ(Math.PI / 2).translate(.092, 0, 0), cap = new THREE.CylinderGeometry(.036, .036, .012, 24).rotateZ(Math.PI / 2).translate(.12, 0, 0);
  const nuts = mergeGeometries(Array.from({ length: 5 }, (_, k) => new THREE.CylinderGeometry(.011, .011, .02, 8).rotateZ(Math.PI / 2).translate(.112, Math.cos(k / 5 * 6.283) * .056, Math.sin(k / 5 * 6.283) * .056)));
  const disc = new THREE.CylinderGeometry(.19, .19, .028, 40).rotateZ(Math.PI / 2).translate(.02, 0, 0);
  const caliper = new RoundedBoxGeometry(.07, .09, .2, 2, .02).translate(.045, .155, .05);
  const M = { tyre: std({ color: "#17181a", roughness: .9, side: THREE.DoubleSide }), rim: std({ color: "#16181b", roughness: .38, metalness: .55 }), face: std({ color: "#2b2f34", roughness: .3, metalness: .6 }), dark: std({ color: "#0d0e10", roughness: .5, side: THREE.DoubleSide }), disc: std({ color: "#7f858b", roughness: .45, metalness: .7 }), cal: std({ color: "#1d4ed8", roughness: .35, metalness: .2 }) };
  return { tyre, barrel, lip, spokes, hub, cap, nuts, disc, caliper, M };
}

export function createSportCar(scene, C, env, { hi = true, plate = "UZ A 021 FB", glow, soft } = {}) {
  const g = new THREE.Group(); g.rotation.order = "YXZ"; scene.add(g); g.visible = false;
  const tex = livery(), paint = hi ? new THREE.MeshPhysicalMaterial({ color: "#ffffff", map: tex, roughness: .55, metalness: .22, clearcoat: .2, clearcoatRoughness: .45, envMapIntensity: .8 }) : new THREE.MeshLambertMaterial({ map: tex });
  const glassM = hi ? new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .05, metalness: .3, clearcoat: .6, envMapIntensity: 1.4 }) : new THREE.MeshLambertMaterial({ vertexColors: true });
  const std = (o) => (hi ? new THREE.MeshStandardMaterial(o) : new THREE.MeshLambertMaterial({ color: o.color, emissive: o.emissive || "#000" }));
  const blackM = std({ color: "#0e0f11", roughness: .18, metalness: .3 }), matteM = std({ color: "#141518", roughness: .7 }), chromeM = std({ color: "#dfe4ea", roughness: .12, metalness: 1 });
  const carbon = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const x = cv.getContext("2d"); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? "#1c1e22" : "#2a2d32"; x.fillRect(i * 8, j * 8, 8, 8); } const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 2); t.colorSpace = THREE.SRGBColorSpace; return hi ? new THREE.MeshStandardMaterial({ map: t, roughness: .3, metalness: .3 }) : new THREE.MeshLambertMaterial({ map: t }); })();
  const add = (geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; to.add(o); return o; };

  // ---- body: rings along the car; the driver's door is its own piece
  const zs = stations(-2.5, 2.5, .04, [DOOR_Z[0], DOOR_Z[1], -1.2, G0, G1]);
  const half = zs.map((z) => section(z).map(([x, y]) => [x, y, z]));
  const rings = half.map((h) => [...h, ...h.slice(1, -1).reverse().map(([x, y, z]) => [-x, y, z])]);
  // ring segments 3…6 on the left are the side from the sill to the beltline; 8…13 the deck, left open over the cabin (from behind the rear seats to the windscreen)
  const [bodyG, doorG0] = loft(rings, true, (j, z) => (j >= 8 && j <= 13 && z > -1.2 && z < G1 ? 2 : j >= 3 && j <= 6 && z > DOOR_Z[0] && z < DOOR_Z[1] ? 1 : 0), 3);
  const front = cap(rings[rings.length - 1], 2.5, true), back = cap(rings[0], -2.5, false);
  // the glasshouse; its rear sides are the C pillars, painted like the body
  const gz = stations(G0, G1, .04, [DOOR_Z[0], DOOR_Z[1], -1.45, .27, -1.32]);
  const gh = gz.map((z) => glassSection(z).map(([x, y]) => [x, y, z]));
  const grings = gh.map((h) => [...h, ...h.slice(0, -1).reverse().map(([x, y, z]) => [-x, y, z])]);
  // ring segments: 0…2 left side glass, 3 and 10 the roof rails, 4…9 windscreen, roof and rear glass, 11…13 right side glass
  const gparts = loft(grings, false, (j, z) => { const side = j <= 2 || j >= 11, rail = j === 3 || j === 10; if (side) { if (z < -1.45) return 2; if (Math.abs(z - DOOR_Z[0]) < .03) return 3; if (j <= 2 && z > DOOR_Z[0] && z < DOOR_Z[1] + .07) return 1; return 0; } if (rail) return 3; return z > .27 || z < -1.32 ? 0 : 2; }, 4);
  const colorize = (geo, f) => { const P = geo.attributes.position, c = new Float32Array(P.count * 3), k = new THREE.Color(); for (let i = 0; i < P.count; i++) { f(P.getX(i), P.getY(i), P.getZ(i), k); c.set([k.r, k.g, k.b], i * 3); } geo.setAttribute("color", new THREE.BufferAttribute(c, 3)); return geo; };
  const glassCol = (x, y, z, k) => k.set("#070a0e");
  const body = add(mergeGeometries([bodyG, front, back, gparts[2]].map((q) => { q.deleteAttribute("color"); return q; })), paint); body.receiveShadow = true;
  const glass = add(mergeGeometries([colorize(gparts[0], glassCol), colorize(gparts[3], (x, y, z, k) => k.set("#0b0c0e"))]), glassM);
  // window frames: a thin bright line along the side glass, on both sides
  const trimPts = (s, idx, z0, z1) => gz.filter((z) => z >= z0 && z <= z1).map((z) => { const q = glassSection(z)[idx]; return new THREE.Vector3(s * (q[0] + .004), q[1], z); });
  const tube = (pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(8, pts.length * 2), .0075, 6, false);
  for (const s of [1, -1]) for (const idx of [0, 3]) { const pts = trimPts(s, idx, -1.45, .97); if (s > 0) { const a = pts.filter((p) => p.z <= DOOR_Z[0] + .01), b = pts.filter((p) => p.z >= DOOR_Z[0] - .01); if (a.length > 1) add(tube(a), blackM); if (b.length > 1) add(tube(b), blackM).userData.door = 1; } else add(tube(pts), blackM); }
  // the driver's door: body panel, glass and its frame turn on the hinge
  const H = new THREE.Vector3(HINGE.x, 0, HINGE.z), doorG = new THREE.Group(); doorG.position.copy(H); g.add(doorG);
  const dPanel = add(doorG0, paint, -H.x, 0, -H.z, 0, 0, 0, doorG), dGlass = add(colorize(gparts[1], glassCol), glassM, -H.x, 0, -H.z, 0, 0, 0, doorG);
  g.children.filter((o) => o.userData.door).forEach((o) => { g.remove(o); o.position.sub(H); doorG.add(o); });
  void dPanel; void dGlass;

  // lamp materials: day running lights always on, tail lamps brighter when braking and at night
  const drlM = new THREE.MeshBasicMaterial({ color: "#eef7ff" }), tailM = std({ color: "#5a0606", emissive: "#ff1414", emissiveIntensity: .4, roughness: .3 });
  // ---- face: grille (with hidden flashers), intakes, splitter, lamps; back: lamps, diffuser, two flat tail outlets, lip
  { const sh = new THREE.Shape(); sh.moveTo(-.33, .40); sh.lineTo(.33, .40); sh.lineTo(.46, .50); sh.lineTo(.40, .595); sh.lineTo(-.40, .595); sh.lineTo(-.46, .50); sh.closePath();
    const gr = add(new THREE.ExtrudeGeometry(sh, { depth: .025, bevelEnabled: true, bevelThickness: .008, bevelSize: .008, bevelSegments: 2 }), blackM, 0, 0, 2.488);
    const frame = new THREE.Shape(); frame.moveTo(-.34, .39); frame.lineTo(.34, .39); frame.lineTo(.475, .50); frame.lineTo(.41, .607); frame.lineTo(-.41, .607); frame.lineTo(-.475, .50); frame.closePath(); frame.holes.push(new THREE.Path(sh.getPoints().reverse()));
    add(new THREE.ExtrudeGeometry(frame, { depth: .012, bevelEnabled: false }), blackM, 0, 0, 2.516);
    for (let i = 0; i < 4; i++) { const y = .425 + i * .042, w = .33 + (.46 - .33) * Math.min(1, (y - .40) / .10) - (y > .50 ? (y - .50) / .095 * .06 : 0); add(new THREE.BoxGeometry(w * 2 - .05, .008, .01), matteM, 0, y, 2.517); } void gr;
    for (const s of [1, -1]) { add(new RoundedBoxGeometry(.22, .15, .05, 2, .03), blackM, s * .545, .33, 2.49); for (const f of [-.045, .045]) add(new THREE.BoxGeometry(.008, .13, .03), carbon, s * (.545 + f), .33, 2.51); }
    add(new RoundedBoxGeometry(1.30, .028, .14, 2, .012), carbon, 0, .215, 2.47);
    // lamps: a dark housing with two thin light blades each
    for (const s of [1, -1]) { const hg = new THREE.Group(); hg.position.set(s * .555, .675, 2.462); hg.rotation.set(-.42, -s * .30, 0); g.add(hg); add(new RoundedBoxGeometry(.38, .085, .08, 2, .022), blackM, 0, 0, 0, 0, 0, 0, hg); for (const [y, w] of [[-.022, .32], [.018, .20]]) add(new THREE.BoxGeometry(w, .011, .012), drlM, s * (.32 - w) * .5, y, .042, 0, 0, 0, hg); for (const q of [-.06, .05]) add(new THREE.CylinderGeometry(.022, .022, .02, 16), chromeM, s * q, -.002, .036, Math.PI / 2, 0, 0, hg); }
  }
  // the rear: lamps across the back, diffuser, two flat tail outlets, a carbon lip on the boot lid
  { for (const s of [1, -1]) { add(new THREE.BoxGeometry(.40, .042, .03), tailM, s * .62, .885, -2.493); add(new THREE.BoxGeometry(.16, .042, .03), tailM, s * .845, .885, -2.43, 0, -s * .55, 0); }
    add(new THREE.BoxGeometry(.84, .011, .02), tailM, 0, .885, -2.495);
    add(new RoundedBoxGeometry(1.34, .13, .22, 2, .03), carbon, 0, .285, -2.43); for (let i = -2; i <= 2; i++) add(new THREE.BoxGeometry(.008, .11, .2), matteM, i * .12, .29, -2.46);
    for (const s of [1, -1]) { add(new RoundedBoxGeometry(.26, .075, .1, 2, .025), blackM, s * .56, .29, -2.49); add(new THREE.BoxGeometry(.22, .045, .02), matteM, s * .56, .29, -2.535); }
    add(new THREE.BoxGeometry(1.36, .022, .085), carbon, 0, 1.112, -2.405, .18);
  }
  // mirrors: housings round the cabin's mirror glass; plates
  const cabin = createCabin(C, { hi }), cab = cabin.cab; cab.visible = false; g.add(cab); if (cabin.rc) g.add(cabin.rc); const hands = createHands(C, cabin, { hi }); hands.g.visible = false;
  cab.traverse((m) => { if (m.isMesh && m.material.map && m.material.map.isRenderTargetTexture && Math.abs(m.position.x) > .85) { const s = Math.sign(m.position.x), w = m.getWorldPosition(new THREE.Vector3()); void w; add(new RoundedBoxGeometry(.25, .135, .10, 3, .04), blackM, m.position.x, m.position.y, m.position.z + .055); add(new THREE.BoxGeometry(.06, .03, .05), blackM, m.position.x - s * .12, m.position.y - .045, m.position.z + .05); } });
  { const pm = new THREE.MeshLambertMaterial({ map: plateTexture(plate) }), pg = new THREE.PlaneGeometry(.5, .113); add(pg, pm, 0, .31, 2.505); add(pg, pm, 0, .60, -2.505, 0, Math.PI); add(new THREE.BoxGeometry(.54, .15, .01), matteM, 0, .60, -2.498); }

  // ---- wheels
  const W = wheelParts(hi), wheels = [];
  for (let i = 0; i < 4; i++) { const f = i < 2, sd = i % 2 ? -1 : 1, p = new THREE.Group(), m = new THREE.Group(); p.position.set(WX * sd, R, f ? ZF : ZR); p.add(m); g.add(p);
    add(W.tyre, W.M.tyre, 0, 0, 0, 0, 0, 0, m); add(W.barrel, W.M.dark, 0, 0, 0, 0, 0, 0, m); add(W.lip, W.M.face, 0, 0, 0, 0, 0, 0, m); add(W.spokes, W.M.rim, 0, 0, 0, 0, 0, 0, m); add(W.hub, W.M.rim, 0, 0, 0, 0, 0, 0, m); add(W.cap, W.M.face, 0, 0, 0, 0, 0, 0, m); add(W.nuts, W.M.face, 0, 0, 0, 0, 0, 0, m); add(W.disc, W.M.disc, 0, 0, 0, 0, 0, 0, m); add(W.caliper, W.M.cal, 0, 0, 0, 0, 0, 0, p);
    // a dark wheel arch liner, so the arch does not show the inside of the body
    add(new THREE.CylinderGeometry(RA + .01, RA + .01, .30, 28, 1, true, 0, Math.PI).rotateZ(Math.PI / 2), std({ color: "#0b0b0c", roughness: .9, side: THREE.BackSide }), WX * sd - sd * .03, AY, f ? ZF : ZR);
    wheels.push({ p, m, f, sd }); }

  // ---- hidden flashers (no roof bar): dark strips in the grille, on top of the windscreen and of the rear window; blue on the left, red on the right
  const bar = new THREE.Group(); g.add(bar); const leds = [], ledMat = (s) => { const m = std({ color: "#0b0c0e", emissive: s < 0 ? "#2f66ff" : "#ff2a1c", emissiveIntensity: 0, roughness: .6, metalness: 0 }); return m; };
  const wz = .31, wy = ROOF(wz) + .004, rz = -1.37, ry = ROOF(rz) + .004;
  for (const s of [-1, 1]) {
    for (const xx of [.13, .29]) { const m = ledMat(s); add(new THREE.BoxGeometry(.13, .02, .006), m, s * xx, .505, 2.523, 0, 0, 0, bar); leds.push([s, m]); }
    for (const xx of [.12, .3]) { const m = ledMat(s); add(new THREE.BoxGeometry(.15, .012, .05), m, s * xx, wy, wz, .45, 0, 0, bar); leds.push([s, m]); }
    for (const xx of [.12, .3]) { const m = ledMat(s); add(new THREE.BoxGeometry(.15, .012, .05), m, s * xx, ry, rz, -.32, 0, 0, bar); leds.push([s, m]); }
  }
  const flash = new THREE.PointLight("#3c6cff", 0, 26, 1.6); flash.position.set(0, .9, 2.8); if (hi) g.add(flash);
  const spr = [[-1, .21, .505, 2.6], [1, .21, .505, 2.6], [-1, .21, ry + .03, rz - .12], [1, .21, ry + .03, rz - .12], [-1, .21, wy + .03, wz + .1], [1, .21, wy + .03, wz + .1]].map(([s, x, y, z]) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: s < 0 ? "#2f66ff" : "#ff2a1c", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); m.position.set(s * x, y, z); m.scale.set(.85, .6, 1); m.userData.s = s; g.add(m); return m; });
  const heads = [-1, 1].map((s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: "#eaf4ff", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); m.position.set(s * .56, .68, 2.50); m.scale.set(.8, .8, 1); g.add(m); return m; });
  const bl = blinkLamps(g, [body], { f: [.74, .66], r: [.80, .885], L: SPORT.L, hi, glow });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(SPORT.W * 1.0, SPORT.L * 1.08).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ alphaMap: soft, color: "#000", transparent: true, opacity: .62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); sh.position.y = .03; sh.renderOrder = 1; g.add(sh);

  const hide = [body, glass, doorG, cab, sh, ...spr, ...heads, ...bl.list, bar, ...wheels.map((w) => w.p)];
  const S = { group: g, body, cab, cabin, hands, wheels, siren: false, C: { L: SPORT.L, W: SPORT.W, R }, eye: cabin.eye, screen: cabin.screen, get inside() { return !!S.eyes; }, setMap: cabin.setMap, gauges: (d) => cabin.gauges({ ...d, top: SPORT.top, rmax: 8000, step: 40 }),
    open: 0, setDoor(u) { S.open = u; doorG.rotation.y = cabin.pivot.rotation.y = -1.12 * u; if (!S.eyes) { cab.visible = u > .01; hands.g.visible = false; } },
    inside_(on) { S.eyes = on; hands.g.visible = on; cab.visible = on || S.open > .01; sh.visible = !on; for (const q of [...spr, ...heads]) q.visible = !on; },
    update(d, dt, t) {
      g.position.set(d.x, d.y, d.z); g.rotation.set(d.pitch, d.h, d.roll); for (let i = 0; i < 4; i++) { const w = wheels[i]; w.p.position.y = R + d.sus[i]; w.p.rotation.set(0, (w.f ? d.steer : 0) + (w.sd < 0 ? Math.PI : 0), 0); w.m.rotation.x = d.spin * w.sd % 6.2832; }
      cabin.update(d, dt); const nt = env.night.value, lk = lampK(d, nt); tailM.emissiveIntensity = .35 + lk * .9 + (d.brk > .05 && d.u > -.3 ? 2.6 : 0); for (const h of heads) h.material.opacity = lk * .9; bl.set(d, nt);
      { const f = SPORT.L / 2 - .15; headlight(d.x + Math.sin(d.h) * f, d.y, d.z + Math.cos(d.h) * f, d.h, beamK(d, nt) * 14 * (S.dim ?? 1)); }
      if (S.siren) { const q = t % .9, b = (q < .08 || (q > .16 && q < .24)) ? 1 : 0, r = (q > .45 && q < .53) || (q > .61 && q < .69) ? 1 : 0; for (const [s, m] of leds) m.emissiveIntensity = (s < 0 ? b : r) * 7; for (const q of spr) q.material.opacity = (q.userData.s < 0 ? b : r) * (.55 + nt * .45); flash.color.set(r ? "#ff2a1c" : "#2f66ff"); flash.intensity = (b || r) * (14 + nt * 42); }
      else { for (const [, m] of leds) m.emissiveIntensity = 0; for (const q of spr) q.material.opacity = 0; flash.intensity = 0; }
      if (S.eyes) hands.update(); g.updateMatrixWorld(true); },
    mirror(r, sc, dt) { if (S.eyes) cabin.mirrors(r, sc, dt, hide); }, ready(r, sc) { if (cabin.ready) cabin.ready(r, sc, hide); } };
  return S;
}
