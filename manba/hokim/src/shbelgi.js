// Xona o'yinlarining qo'zg'aluvchan narsalari uchun umumiy asbob: material va shakllar, ochiladigan eshiklar, poldagi belgi (qayerga borish), odam ustidagi belgilar, qo'lga narsa berish.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { roundBox } from "./shichki.js";
const P = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
export function createProps(scene, { hi = true } = {}) {
  const M = (c, r = .6, o = {}) => (hi ? new THREE.MeshStandardMaterial({ color: c, roughness: r, ...o }) : new THREE.MeshLambertMaterial({ color: c, ...(o.map ? { map: o.map } : {}), ...(o.side ? { side: o.side } : {}), ...(o.vertexColors ? { vertexColors: true } : {}), ...(o.transparent ? { transparent: true, opacity: o.opacity ?? 1 } : {}) })), me = (g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.rotation.set(rx, ry, rz, "YXZ"); return q; }, box = (w, h, d) => new THREE.BoxGeometry(w, h, d), rb = (w, h, d, r = .012) => roundBox(w, h, d, 1, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001)), cyl = (r, h, n = 14, r2 = r) => new THREE.CylinderGeometry(r2, r, h, n), grp = (...l) => { const g = new THREE.Group(); for (const o of l) g.add(o); return g; }, tex = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const met = M("#c9d0d3", .35, hi ? { metalness: .5 } : {});
  // ---- doors that open for whoever comes near: { p: hinge, w, a: how the shut leaf lies, s: side it opens to }
  const D = {}; const doors = (list, map, root = scene) => { const wood = M("#ffffff", .5, { map }); for (const k in list) { const d = list[k], w = d.w - .015, g = grp(me(box(w, 2.075, .042), wood, w / 2, 1.045, 0)); for (const s of [-1, 1]) g.add(me(rb(.045, .16, .012), met, w - .085, 1.04, s * .027), me(cyl(.009, .05, 8), met, w - .085, 1.06, s * .05, P / 2), me(rb(.12, .02, .018), met, w - .13, 1.06, s * .078)); g.position.set(d.p[0] + .005 * Math.cos(d.a), 0, d.p[1]); g.rotation.y = d.a; root.add(g); D[k] = { g, d, x: d.p[0] + Math.cos(d.a) * d.w / 2, z: d.p[1] - Math.sin(d.a) * d.w / 2, a: 0, open: false, root }; } };
  // ---- a ring on the floor with an arrow
  const gold = new THREE.MeshBasicMaterial({ color: "#f5b921", transparent: true, opacity: .92, depthWrite: false }), arrow = new THREE.MeshBasicMaterial({ color: "#f5b921" }), rings = Array.from({ length: 6 }, () => { const g = grp(me(new THREE.RingGeometry(.26, .34, 36), gold, 0, .016, 0, -P / 2), me(new THREE.ConeGeometry(.10, .19, 4), arrow, 0, 1.95, 0, P)); g.visible = false; scene.add(g); return g; });
  /** l: [[x, z, height of the arrow]] */
  const mark = (l) => rings.forEach((g, i) => { g.visible = !!(l && l[i]); if (l && l[i]) { g.position.set(l[i][0], 0, l[i][1]); g.userData.y = l[i][2] || 0; } });
  // ---- round signs above people's heads
  const SIGN = {
    qol: ["#2f8f5b", (x) => { x.fillStyle = "#fff"; for (const [a, h] of [[-19, 26], [-7, 36], [5, 34], [17, 26]]) { x.beginPath(); x.roundRect(a - 5, 4 - h, 10, h + 8, 5); x.fill(); } x.beginPath(); x.roundRect(-24, 0, 46, 30, 13); x.fill(); x.save(); x.translate(-22, 14); x.rotate(-.75); x.beginPath(); x.roundRect(-20, -5, 26, 11, 5); x.fill(); x.restore(); }],
    gap: ["#c0562a", (x) => { x.fillStyle = "#fff"; x.beginPath(); x.roundRect(-30, -24, 42, 30, 10); x.fill(); x.beginPath(); x.moveTo(-20, 2); x.lineTo(-24, 16); x.lineTo(-8, 4); x.fill(); x.globalAlpha = .75; x.beginPath(); x.roundRect(-8, -6, 40, 28, 10); x.fill(); x.beginPath(); x.moveTo(20, 18); x.lineTo(26, 32); x.lineTo(10, 20); x.fill(); x.globalAlpha = 1; }],
    tel: ["#8e3b8a", (x) => { x.fillStyle = "#fff"; x.beginPath(); x.roundRect(-16, -30, 32, 60, 7); x.fill(); x.fillStyle = "#8e3b8a"; x.fillRect(-11, -22, 22, 38); x.beginPath(); x.arc(0, 23, 3.4, 0, 7); x.fill(); }],
    uxla: ["#3b5f9e", (x) => { x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "800 40px Rubik,sans-serif"; x.fillText("Z", -10, 10); x.font = "800 26px Rubik,sans-serif"; x.fillText("z", 14, -8); x.font = "800 20px Rubik,sans-serif"; x.fillText("z", 26, -20); }],
    diq: ["#c0392b", (x) => { x.fillStyle = "#fff"; x.beginPath(); x.roundRect(-6, -30, 12, 40, 6); x.fill(); x.beginPath(); x.arc(0, 23, 7, 0, 7); x.fill(); }],
    sav: ["#2f6fa8", (x) => { x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "800 62px Rubik,sans-serif"; x.fillText("?", 0, 4); }],
  }, pics = {}, signs = new Map(); const pic = (k) => (pics[k] ||= tex(128, 128, (x) => { const [c, f] = SIGN[k]; x.translate(64, 64); x.fillStyle = "rgba(255,255,255,.96)"; x.beginPath(); x.arc(0, 0, 60, 0, 7); x.fill(); x.fillStyle = c; x.beginPath(); x.arc(0, 0, 53, 0, 7); x.fill(); f(x); }));
  /** kind: qol, gap, tel, uxla, diq, sav or null (away) */
  const sign = (a, kind) => { let s = signs.get(a); if (!kind) { if (s) { scene.remove(s); s.material.dispose(); signs.delete(a); } return; } if (!s) { s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, sizeAttenuation: false })); s.renderOrder = 9; scene.add(s); signs.set(a, s); } s.material.map = pic(kind); s.material.needsUpdate = true; };
  // ---- things held in a hand: o moves with the hand of a
  const held = new Map(), a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0), q = new THREE.Quaternion(), UP = V(0, 1, 0);
  /** side: Left, Right or both; off: [ahead, up, to the left] from the hand; turn: f(object, actor) for its angle */
  const hold = (o, w, { side = "Right", off = [.06, 0, 0], turn = null } = {}) => { if (!w) { held.delete(o); o.visible = false; return; } o.visible = true; held.set(o, { w, side, off, turn }); };
  return { THREE, M, me, box, rb, cyl, grp, tex, met, doors, D, door(k, on) { D[k].open = on; }, mark, sign, hold, held, clear() { mark(null); for (const k of [...signs.keys()]) sign(k, null); for (const o of [...held.keys()]) hold(o, null); for (const k in D) D[k].open = false; },
    step(dt, t, all) {
      for (const k in D) { const d = D[k]; if (!d.root.visible) continue; let near = d.open; if (!near) for (const w of all) if (w.p.on && w.st !== "sit" && w.st !== "lie" && Math.hypot(w.x - d.x, w.z - d.z) < 1.15) { near = true; break; } d.a += ((near ? 1.5 : 0) - d.a) * Math.min(1, dt * 4.5); d.g.rotation.y = d.d.a - d.a * d.d.s; }
      for (const g of rings) if (g.visible) { g.children[0].scale.setScalar(1 + Math.sin(t * 3.4) * .07); g.children[1].position.y = 1.95 + (g.userData.y || 0) + Math.sin(t * 3.4) * .05; g.children[1].rotation.y = t * 1.6; }
      for (const [w, s] of signs) { s.visible = w.p.on; if (!s.visible) continue; w.p.joint("Head", a); s.position.set(a.x, a.y + .42 + Math.sin(t * 3 + a.z) * .012, a.z); const k = .062 * (1 + .05 * Math.sin(t * 4)); s.scale.set(k, k, 1); }
      for (const [o, h] of held) { const w = h.w; o.visible = w.p.on; if (!o.visible) continue; if (h.side === "both") { w.p.joint("RightHand", a); w.p.joint("LeftHand", b); a.add(b).multiplyScalar(.5); } else w.p.joint(h.side + "Hand", a); const s = Math.sin(w.h), k = Math.cos(w.h); o.position.set(a.x + s * h.off[0] + k * h.off[2], a.y + h.off[1], a.z + k * h.off[0] - s * h.off[2]); if (h.turn) h.turn(o, w, { q, V, UP, c }); else o.rotation.set(0, w.h, 0, "YXZ"); }
    } };
}
/** one rose: three rings of petals, darker inside */
function rose(R, color) {
  const l = [], base = new THREE.Color(color), c = new THREE.Color(); for (const [r, n, flare, t0, t1, k, a0] of [[.46, 3, .02, .14, .82, .72, 0], [.74, 4, .22, .22, .82, .88, .5], [1, 5, .50, .32, .80, 1, .2]]) for (let i = 0; i < n; i++) {
    const g = new THREE.SphereGeometry(r * R, 5, 4, -1.0 - Math.PI / 2, 2.0, t0 * Math.PI, (t1 - t0) * Math.PI), p = g.attributes.position, col = []; for (let v = 0; v < p.count; v++) { const x = p.getX(v), y = p.getY(v), z = p.getZ(v), q = Math.max(0, y / (r * R)), f = 1 + flare * q * q; p.setXYZ(v, x * f, y * (1 - flare * .5 * q), z * f); c.copy(base).multiplyScalar(k * (.50 + .50 * (y / (r * R) + 1) / 2)); col.push(c.r, c.g, c.b); }
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.rotateY(a0 + i / n * Math.PI * 2); g.computeVertexNormals(); l.push(g); }
  return mergeGeometries(l);
}
/** a bunch of roses in paper: the stems at the bottom, the flowers on top */
export function bunch(B) {
  const { M, me, cyl, grp } = B, two = { side: THREE.DoubleSide }, leafs = [], heads = [], cs = ["#b51f35", "#efe6d8", "#d9738f", "#b51f35", "#c23a4c"], at = (g, x, y, z, ax, az) => g.applyMatrix4(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(ax, 0, az)), V(1, 1, 1)));
  for (let i = 0; i < 11; i++) { const a = i * 2.4, r = i ? .030 + .052 * Math.sqrt(i / 11) : 0; heads.push(at(rose(.030 + (i % 3) * .003, cs[i % 5]), Math.cos(a) * r, .175 - r * r * 5, Math.sin(a) * r, Math.sin(a) * r * 6, -Math.cos(a) * r * 6)); }
  for (let i = 0; i < 9; i++) { const g = new THREE.PlaneGeometry(.036, .095, 2, 4), p = g.attributes.position, a = i * .7; for (let v = 0; v < p.count; v++) { const y = p.getY(v) / .095 + .5; p.setX(v, p.getX(v) * Math.sin(Math.PI * Math.min(1, y * .92 + .06))); p.setZ(v, Math.abs(p.getX(v)) * .5 - y * y * .02); } g.rotateX(.75); g.rotateY(-a + Math.PI / 2); g.translate(Math.cos(a) * .088, .150, Math.sin(a) * .088); g.computeVertexNormals(); leafs.push(g); }
  const w = new THREE.ConeGeometry(.112, .29, 26, 3, true), q = w.attributes.position; for (let v = 0; v < q.count; v++) { const k = (.145 - q.getY(v)) / .29, a = Math.atan2(q.getZ(v), q.getX(v)), f = 1 + .07 * k * Math.sin(a * 7); q.setX(v, q.getX(v) * f); q.setZ(v, q.getZ(v) * f); q.setY(v, q.getY(v) - .012 * k * Math.sin(a * 5 + 1)); } w.computeVertexNormals();
  return grp(me(mergeGeometries(heads), M("#ffffff", .7, { vertexColors: true, ...two })), me(mergeGeometries(leafs), M("#40763a", .75, two)), me(w, M("#d8c6a2", .85, two), 0, .02, 0, P), me(new THREE.TorusGeometry(.024, .006, 6, 18), M("#b51f35", .4), 0, -.088, 0, P / 2), me(cyl(.018, .12, 9, .024), M("#4c7a3f", .8), 0, -.17, 0));
}
