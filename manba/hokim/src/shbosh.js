// Boshdagi himoya vositalari va bosh kiyimi: to'qilgan qish shapkasi, quloqchin, chang niqobi, ko'zoynak. Har bir odam modelining boshi o'lchanadi, buyum shunga moslab yasaladi va bosh suyagi bilan birga yuradi.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { roundBox } from "./shichki.js";
const P = Math.PI, K = new THREE.Color();
/** a shape painted with one colour (a: how solid), moved to its place; all shapes of one thing become one mesh */
const part = (g, c, x = 0, y = 0, z = 0, { r = [0, 0, 0], s = [1, 1, 1], a = 1 } = {}) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute("uv"); g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r, "YXZ")), new THREE.Vector3(...s))); K.set(c); const n = g.attributes.position.count, v = new Float32Array(n * 4); for (let i = 0; i < n; i++) v.set([K.r, K.g, K.b, a], i * 4); g.setAttribute("color", new THREE.BufferAttribute(v, 4)); return g; };
export function createGear(scene, people, men, { hi = true } = {}) {
  const H = people.J.Head, size = {}, shapes = {}, L = []; let n = 0;
  const cloth = hi ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .7 }) : new THREE.MeshLambertMaterial({ vertexColors: true }), clear = hi ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .12, transparent: true, side: THREE.DoubleSide }) : new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide });
  /** the head of a model at rest: top, chin, nose, ears */
  const measure = (t) => (size[t] ||= (() => {
    const g = men[t].geo.attributes, V = []; for (let i = 0; i < g.position.count; i++) { let w = 0; for (let k = 0; k < 3; k++) if (g.aJ.getComponent(i, k) === H) w += g.aW.getComponent(i, k); if (w > .55) V.push([g.position.getX(i), g.position.getY(i), g.position.getZ(i)]); }
    const lim = (f, j) => V.filter(f).reduce(([a, b], v) => [Math.min(a, v[j]), Math.max(b, v[j])], [9, -9]), all = () => true, [y0, y1] = lim(all, 1), s = (y1 - y0) / .24, X = lim(all, 0), cx = (X[0] + X[1]) / 2; let nose = null; for (const v of V) if (Math.abs(v[0] - cx) < .03 && v[1] > y0 + .035 * s && v[1] < y1 - .09 * s && (!nose || v[2] > nose[2])) nose = v;
    const ny = nose[1], side = V.filter((v) => v[1] > ny - .025 * s && v[1] < ny + .06 * s), half = Math.max(...side.map((v) => Math.abs(v[0] - cx))), ears = side.filter((v) => Math.abs(v[0] - cx) > half * .93), ez = ears.reduce((a, v) => a + v[2], 0) / ears.length, eye = V.filter((v) => Math.abs(v[1] - ny - .042 * s) < .02 * s && Math.abs(Math.abs(v[0] - cx) - .034) < .02);
    return { V, s, cx, top: y1, chin: y0, ny, nz: nose[2], half, ez, ey: ny + .018 * s, eye: Math.max(...eye.map((v) => v[2]), nose[2] - .034), lim };
  })());
  const make = {
    shapka(m, c) {
      const yb = m.ny + .062 * m.s, up = (v) => v[1] > yb, Z = m.lim(up, 2), X = m.lim(up, 0), cx = (X[0] + X[1]) / 2, cz = (Z[0] + Z[1]) / 2, r = [(X[1] - X[0]) / 2, m.top - yb, (Z[1] - Z[0]) / 2]; let k = 1; for (const v of m.V) if (up(v)) k = Math.max(k, Math.hypot((v[0] - cx) / r[0], (v[1] - yb) / r[1], (v[2] - cz) / r[2])); k = Math.min(k, 1.16); const R = [r[0] * k + .004, r[1] * k + .008, r[2] * k + .004], n = 60;
      // knitted: fine ribs all round, a turned-up edge that follows the head
      const rib = (g, a, f = () => 1) => { g = g.toNonIndexed(); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = f(p.getY(i)) * (1 + a * (Math.round(Math.atan2(p.getX(i), p.getZ(i)) / (P * 2) * n + n) % 2)); p.setX(i, p.getX(i) * q); p.setZ(i, p.getZ(i) * q); } g.computeVertexNormals(); return g; }, h = .044 * m.s, lo = .010 * m.s;
      return [part(rib(new THREE.SphereGeometry(1, n, 9, 0, P * 2, 0, P / 2), .014), c, cx, yb, cz, { s: R }), part(rib(new THREE.CylinderGeometry(1, 1, h, n, 4, true), .020, (y) => { const u = y + h / 2 - lo, t = (y + h / 2) / h; return Math.sqrt(Math.max(0, 1 - (Math.max(0, u) / R[1]) ** 2)) * (1.012 + .030 * Math.sin(P * Math.min(1, Math.max(0, t)) ) ** .6); }), "#" + K.set(c).multiplyScalar(1.25).getHexString(), cx, yb - lo + h / 2, cz, { s: [R[0], 1, R[2]] })];
    },
    quloqchin(m, c) { let a = m.half + .012, b = m.top - m.ey + .010, k = 1; for (const v of m.V) if (v[1] > m.ey && Math.abs(v[2] - m.ez) < .05) k = Math.max(k, Math.hypot((v[0] - m.cx) / a, (v[1] - m.ey) / b)); a *= k; b *= k; const o = []; o.push(part(new THREE.TorusGeometry(1, .055, 6, 26, P), "#23282c", m.cx, m.ey, m.ez, { s: [a, b, .10] })); for (const i of [-1, 1]) { o.push(part(new THREE.CylinderGeometry(.036, .032, .024, 18), c, m.cx + i * (m.half + .024), m.ey - .004, m.ez, { r: [0, 0, -i * P / 2], s: [1.12, 1, .92] }), part(new THREE.CylinderGeometry(.034, .036, .016, 18), "#2b3034", m.cx + i * (m.half + .006), m.ey - .004, m.ez, { r: [0, 0, -i * P / 2], s: [1.12, 1, .92] })); } return o; },
    niqob(m, c) { const s = m.s, y = m.ny - .030 * s, z = m.nz - .024 * s, cz = (m.lim((v) => v[1] > m.ny, 2)[0] + z) / 2; const dome = part(new THREE.SphereGeometry(1, 20, 9, 0, P * 2, 0, P / 2), c, 0, 0, 0, { s: [.049 * s, .042 * s, .047 * s] }); dome.applyMatrix4(new THREE.Matrix4().makeRotationX(P / 2)); dome.translate(m.cx, y, z); return [dome, part(new THREE.CylinderGeometry(.0125, .0125, .006, 14), "#c4ccd0", m.cx + .018 * s, y - .012 * s, z + .036 * s, { r: [P / 2 + .2, .45, 0] }), part(new THREE.BoxGeometry(.034 * s, .004, .003), "#8e989d", m.cx, y + .034 * s, z + .024 * s, { r: [-.9, 0, 0] })]; },
    /** the bands of the dust mask: not drawn while it hangs on the chin */
    tasma(m) { const s = m.s, z = m.nz - .024 * s, cz = (m.lim((v) => v[1] > m.ny, 2)[0] + z) / 2; return [part(new THREE.TorusGeometry(1, .022, 4, 30, P * 1.36), "#e9ecec", m.cx, m.ny + .006 * s, cz, { r: [P / 2 - .16, 0, P * .82], s: [m.half * .985, z - cz + .010, .10] })]; },
    kozoynak(m, c) { const s = m.s, y = m.ny + .040 * s, z = m.eye + .012, o = [part(new THREE.BoxGeometry(.118 * s, .007, .007), c, m.cx, y + .020 * s, z)]; for (const i of [-1, 1]) { o.push(part(roundBox(.054 * s, .040 * s, .004, 1, .0018), "#c9e2e6", m.cx + i * .030 * s, y, z - .001, { r: [0, i * .20, 0], a: .2 }), part(new THREE.BoxGeometry(.004, .010, Math.max(.03, z - m.ez)), c, m.cx + i * (m.half * .5 + .031 * s), y + .013 * s, (z + m.ez) / 2, { r: [0, -i * Math.atan2(m.half - .060 * s, z - m.ez), 0] })); } return o; },
  };
  return {
    /** kind: shapka, quloqchin, niqob, kozoynak; one person may wear several */
    put(a, kind, c) { const k = [a.p.type, kind, c].join(), g = (shapes[k] ||= mergeGeometries(make[kind](measure(a.p.type), c))), m = new THREE.Mesh(g, kind === "kozoynak" ? clear : cloth); m.matrixAutoUpdate = false; m.frustumCulled = false; if (kind === "kozoynak") m.renderOrder = 3; scene.add(m); L.push({ a, m, kind, low: 0, want: 0, i: L.length }); if (kind === "niqob") this.put(a, "tasma", c); },
    /** somebody pulls the mask down to talk (on: true) and puts it back */
    lower(a, on) { for (const g of L) if (g.a === a && (g.kind === "niqob" || g.kind === "tasma")) g.want = on ? 1 : 0; },
    clear() { for (const g of L) scene.remove(g.m); L.length = 0; },
    step(dt) { n++; for (const g of L) { const p = g.a.p; g.m.visible = p.on && !(g.kind === "tasma" && g.low > .08); if (!g.m.visible && g.want === g.low || (!hi && (n + g.i) % 2 && g.old)) continue; g.old = true; g.low += (g.want - g.low) * Math.min(1, dt * 7); p.frame("Head", g.m.matrix); if (g.low > .001) g.m.matrix.multiply(TR.makeTranslation(0, -.064 * g.low, -.010 * g.low)); g.m.matrixWorldNeedsUpdate = true; } },
  };
}
const TR = new THREE.Matrix4();
