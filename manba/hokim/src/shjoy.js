// Toshkentning taniqli joylari, soddalashtirilgan holda kod bilan chizilgan: mehmonxona panjarasi, muzey va Chorsu gumbazlari, sirk, soat minorasi, teleminora, maydondagi haykal poydevori.
// Joyi va o'lchami OpenStreetMap'dan. Yozuv va belgilar qo'yilmagan.
import * as THREE from "three";
import { YK } from "./shxarita.js";
import { WX } from "./shobhavo.js";
import OUT from "./shtashqi.json"; // outlines whose own parts are drawn anyway

const col = (c) => new THREE.Color(c), W = col("#ece8de"), W2 = col("#d9d3c4"), TQ = col("#2ba3b4"), TQ2 = col("#1d7f96"), GLASS = col("#22333d"), GOLD = col("#c79a3c"), GR = col("#8d8a84");
class G3 { constructor() { this.p = []; this.n = []; this.c = []; this.i = []; }
  v(x, y, z, nx, ny, nz, c) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c.r, c.g, c.b); return this.p.length / 3 - 1; }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  /** surface of revolution: P = [[radius, height], ...] from the bottom up; ribs make it wavy; colour by function (part of the turn, step) */
  lathe(x, z, P, seg, c, { ribs = 0, amp = 0, a0 = 0, a1 = Math.PI * 2 } = {}) { const cf = typeof c === "function" ? c : () => c, b = this.p.length / 3, m = P.length; for (let j = 0; j < m; j++) { const q = P[Math.max(0, j - 1)], w = P[Math.min(m - 1, j + 1)], dr = w[0] - q[0], dy = w[1] - q[1], l = Math.hypot(dr, dy) || 1, ny = -dr / l, nr = dy / l; for (let i = 0; i <= seg; i++) { const t = i / seg, a = a0 + (a1 - a0) * t, rib = ribs ? 1 + amp * Math.abs(Math.cos(a * ribs / 2)) : 1, r = P[j][0] * rib, tilt = ribs ? -amp * ribs / 2 * Math.sign(Math.cos(a * ribs / 2)) * Math.sin(a * ribs / 2) : 0, ca = Math.cos(a), sa = Math.sin(a); let nx = ca * nr + sa * tilt, nz = sa * nr - ca * tilt; const L = Math.hypot(nx, ny, nz) || 1; this.v(x + ca * r, P[j][1], z + sa * r, nx / L, ny / L, nz / L, cf(t, j, a)); } } for (let j = 0; j + 1 < m; j++) for (let i = 0; i < seg; i++) { const o = b + j * (seg + 1) + i; this.i.push(o, o + seg + 1, o + 1, o + 1, o + seg + 1, o + seg + 2); } return this; }
  disc(x, y, z, r, seg, c) { const o = this.v(x, y, z, 0, 1, 0, c); for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2; this.v(x + Math.cos(a) * r, y, z + Math.sin(a) * r, 0, 1, 0, c); if (i) this.i.push(o, o + i + 1, o + i); } return this; }
  /** box: centre x,z, from height y0, size w,h,d, turned by ry */
  box(x, y0, z, w, h, d, ry, c, cTop = c) { const s = Math.sin(ry), k = Math.cos(ry), X = w / 2, Z = d / 2, P = (a, b, y) => [x + a * k + b * s, y, z - a * s + b * k], N = (a, b) => [a * k + b * s, 0, -a * s + b * k]; for (const [a, b, u, v] of [[0, 1, 1, 0], [0, -1, -1, 0], [1, 0, 0, -1], [-1, 0, 0, 1]]) { const n = N(a, b), q = [[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([e, f]) => this.v(...P(a * X + e * u * X, b * Z + e * v * Z, y0 + f * h), ...n, c)); this.quad(...q); } const t = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([e, f]) => this.v(...P(e * X, f * Z, y0 + h), 0, 1, 0, cTop)); this.quad(...t); return this; }
  /** four-sided pyramid roof */
  pyr(x, y0, z, w, h, ry, c) { const s = Math.sin(ry), k = Math.cos(ry), q = w / 2, P = [[-q, q], [q, q], [q, -q], [-q, -q]].map(([a, b]) => [x + a * k + b * s, z - a * s + b * k]); for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4], nx = (a[0] + b[0]) / 2 - x, nz = (a[1] + b[1]) / 2 - z, l = Math.hypot(nx, nz), ny = l / h, L = Math.hypot(1, ny), n = [nx / l / L, ny / L, nz / l / L]; this.i.push(this.v(a[0], y0, a[1], ...n, c), this.v(b[0], y0, b[1], ...n, c), this.v(x, y0 + h, z, ...n, c)); } return this; }
  /** a slanting beam between two points */
  beam(a, b, r0, r1, c, seg = 6) { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), L = d.length(); d.normalize(); const u = new THREE.Vector3(d.y > .9 ? 1 : 0, d.y > .9 ? 0 : 1, 0).cross(d).normalize(), w = new THREE.Vector3().crossVectors(d, u), o = this.p.length / 3; for (let i = 0; i <= seg; i++) { const t = i / seg * Math.PI * 2, n = u.clone().multiplyScalar(Math.cos(t)).addScaledVector(w, Math.sin(t)); for (const [q, r] of [[0, r0], [1, r1]]) { const p = A.clone().addScaledVector(d, L * q).addScaledVector(n, r); this.v(p.x, p.y, p.z, n.x, n.y, n.z, c); } } for (let i = 0; i < seg; i++) { const k = o + i * 2; this.i.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } return this; }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); g.computeBoundingSphere(); return g; } }

/** two more facade pictures, drawn by code: 0 the concrete screen of the hotel, 1 white columns with tall glass between them. Four bays by four floors each, with a mask for the glass */
export function drawnFacades(size) {
  const mk = () => { const c = document.createElement("canvas"); c.width = c.height = size; return [c, c.getContext("2d")]; }, out = [], u = size / 4; let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const grain = (x, a) => { for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < .5 ? "0,0,0" : "255,255,255"},${r() * a})`; x.fillRect(r() * size, r() * size, 1 + r() * 3, 1 + r() * 5); } };
  { const [c, x] = mk(), [m, y] = mk(); x.fillStyle = "#3a4146"; x.fillRect(0, 0, size, size); y.fillStyle = "#000"; y.fillRect(0, 0, size, size);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const X = i * u, Y = j * u, g = x.createLinearGradient(0, Y, 0, Y + u); g.addColorStop(0, "#2c3438"); g.addColorStop(.35, "#5a666c"); g.addColorStop(1, "#8a9090"); x.fillStyle = g; x.fillRect(X, Y, u, u); x.fillStyle = r() < .4 ? "#8b8574" : "#5d676c"; x.fillRect(X + u * .2, Y + u * .3, u * .26, u * .55); y.fillStyle = "#fff"; y.fillRect(X + u * .16, Y + u * .25, u * .68, u * .62); }
    // the screen: upright ribs, floor slabs and frames that jump half a floor from bay to bay
    const bar = (X, Y, w, h, up) => { x.fillStyle = "rgba(20,22,24,.55)"; x.fillRect(X + u * .035, Y + u * .035, w, h); const g = up ? x.createLinearGradient(X, 0, X + w, 0) : x.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, "#fbf3de"); g.addColorStop(.55, "#eadfc4"); g.addColorStop(1, "#c2b596"); x.fillStyle = g; x.fillRect(X, Y, w, h); y.fillStyle = "#000"; y.fillRect(X, Y, w, h); };
    for (let j = 0; j < 4; j++) bar(0, j * u + u * .90, size, u * .10, false);
    for (let i = -1; i < 4; i++) for (let j = -1; j < 5; j++) { const X = i * u, Y = j * u + (((i % 2) + 2) % 2 ? u * .5 : 0); bar(X + u * .10, Y + u * .12, u * .80, u * .085, false); bar(X + u * .10, Y + u * .60, u * .80, u * .085, false); bar(X + u * .10, Y + u * .12, u * .085, u * .56, true); bar(X + u * .815, Y + u * .12, u * .085, u * .56, true); bar(X + u * .33, Y + u * .27, u * .34, u * .055, false); bar(X + u * .33, Y + u * .46, u * .34, u * .055, false); bar(X + u * .33, Y + u * .27, u * .055, u * .24, true); bar(X + u * .615, Y + u * .27, u * .055, u * .24, true); }
    for (let i = 0; i <= 4; i++) bar(i * u - u * .055, 0, u * .11, size, true); grain(x, .06); out.push([c, m]); }
  { const [c, x] = mk(), [m, y] = mk(); y.fillStyle = "#000"; y.fillRect(0, 0, size, size); x.fillStyle = "#ece9e0"; x.fillRect(0, 0, size, size);
    for (let i = 0; i < 4; i++) { const X = i * u, g = x.createLinearGradient(0, 0, 0, size); g.addColorStop(0, "#31434f"); g.addColorStop(.5, "#54707f"); g.addColorStop(1, "#2d3b45"); x.fillStyle = g; x.fillRect(X + u * .2, 0, u * .6, size); y.fillStyle = "#fff"; y.fillRect(X + u * .23, 0, u * .54, size); x.fillStyle = "#d9d6cc"; y.fillStyle = "#000"; for (let j = 0; j < 8; j++) { x.fillRect(X + u * .2, j * u * .5, u * .6, u * .03); y.fillRect(X + u * .2, j * u * .5, u * .6, u * .03); } for (const q of [.39, .59]) { x.fillRect(X + u * q, 0, u * .02, size); y.fillRect(X + u * q, 0, u * .02, size); }
      const k = x.createLinearGradient(X - u * .16, 0, X + u * .16, 0); k.addColorStop(0, "#b9b5a9"); k.addColorStop(.3, "#fbf9f3"); k.addColorStop(.65, "#efece3"); k.addColorStop(1, "#a6a297"); for (const q of [X, X + size]) { x.save(); x.translate(q - X, 0); x.fillStyle = k; x.fillRect(X - u * .16, 0, u * .32, size); x.restore(); } }
    // top row: cornice with a band of ornament; bottom row: plinth
    x.fillStyle = "#f3f0e8"; x.fillRect(0, 0, size, u * .34); y.fillStyle = "#000"; y.fillRect(0, 0, size, u * .34); x.fillStyle = "#2f86a0"; x.fillRect(0, u * .11, size, u * .12); x.fillStyle = "#e9e4d3"; for (let i = 0; i < 32; i++) { x.save(); x.translate((i + .5) * u / 8, u * .17); x.rotate(Math.PI / 4); x.fillRect(-u * .03, -u * .03, u * .06, u * .06); x.restore(); } x.fillStyle = "rgba(0,0,0,.28)"; x.fillRect(0, u * .34, size, u * .03); x.fillStyle = "#cfcabd"; x.fillRect(0, size - u * .12, size, u * .12); y.fillRect(0, size - u * .12, size, u * .12); grain(x, .035); out.push([c, m]); }
  return out;
}
/** the famous places built in detail: a file of its own, shahar-obida.js (src/obida) */
const OBIDA = () => (typeof window === "undefined" ? null : window.ShObida);
/** before anything is built: which buildings look different, which are only outlines. A building is named by the middle of its outline and its area (M.build) */
export function prepareJoy(M) {
  const B = M.B; B.hid = new Uint8Array(B.n); const set = (c, o) => { for (const i of M.build(...c)) for (const k in o) B[k][i] = o[k]; }, hide = (...l) => l.forEach((i) => { B.hid[i] = 1; }), gone = (...l) => l.forEach((c) => hide(...M.build(...c)));
  gone(...OUT); set([1723, 1661.5, 9868], { kind: 12, h: 21, shop: 0 }); set([1715.8, 1656.2, 3129], { kind: 12, h: 26, m: 0, rh: 15, roof: 3, shop: 0 }); // the palace of forums
  gone([-1592.3, -27.1, 7389], [-1594.8, 9.7, 3186], [-1594.7, 9.7, 2531], [-1594.7, 9.5, 1352], [-1594.6, 9.6, 894], [-1594.5, 9.7, 1933], [-1594.4, 9.5, 525], [-1594.4, 9.4, 250]); set([-1594.9, 10.2, 3817], { kind: 12, h: 12.5, shop: 0 }); // the circus
  if (OBIDA()) OBIDA().prepare(M, hide);
}
export const SQUARE = { x: 1487, z: 1479 };
export function createJoy(S, hi) {
  const { scene, M, env } = S, list = [], mat = hi ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, envMapIntensity: .6 }) : new THREE.MeshLambertMaterial({ vertexColors: true });
  mat.onBeforeCompile = (s) => { s.uniforms.uNt = env.night; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uNt;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor*uNt*.20;"); };
  const put = (g, r = 700) => { const m = new THREE.Mesh(g.geo(), mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.r = r; scene.add(m); list.push(m); return m; }, y = YK;
  { // the circus: a shallow dome with white ribs
    const g = new G3(), x = -1594.8, z = 9.8, H = 12.6, P = []; for (let k = 0; k <= 9; k++) { const t = k / 9 * 1.5; P.push([Math.cos(t) * 35.4, H + Math.sin(t) * 14]); } g.lathe(x, z, P, 128, (t) => (Math.floor(t * 64) % 4 === 0 ? W : TQ)); g.lathe(x, z, [[5, H + 13.6], [5, H + 16], [5.6, H + 16], [3, H + 17.6], [.1, H + 18.4]], 24, W); put(g); }
  S.pedestal = { x: SQUARE.x, y: 4.62, z: SQUARE.z, h: 1.2 };
  const ob = OBIDA() ? OBIDA().create({ THREE, S, WX, hi }) : null;
  S.joyLook = (x, z, t = 0) => { if (ob) ob.look(x, z, t); for (const m of list) { const c = m.geometry.boundingSphere.center, p = m.position; m.visible = (c.x + p.x - x) ** 2 + (c.z + p.z - z) ** 2 < Math.min(m.userData.r, S.q.view * 1.25) ** 2; } };
  S.joy = list; return list;
}
/** the horseman on the pedestal; his model comes with the later files */
export function addStatue(S, st, hi) { const m = new THREE.Mesh(st.geo, hi ? new THREE.MeshStandardMaterial({ map: st.map, roughness: .5, metalness: .25, envMapIntensity: .9 }) : new THREE.MeshLambertMaterial({ map: st.map })), P = S.pedestal; m.position.set(P.x, P.y, P.z); m.rotation.y = P.h; m.scale.setScalar(1.3); m.castShadow = true; m.userData.r = 260; m.updateMatrix(); m.matrixAutoUpdate = false; st.geo.computeBoundingSphere(); S.scene.add(m); S.joy.push(m); }
/** trees and small things keep away from these places (before the tiles are built) */
export function blockJoy(S) { S.block(SQUARE.x, SQUARE.z, 15); S.block(-2248, -253, 50); S.block(-1595, 10, 40); S.block(1422, 1201, 44); S.block(1486, 1653, 7); S.block(1911, -2352, 50); }
