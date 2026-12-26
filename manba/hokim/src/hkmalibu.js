// Hokimning xizmat mashinasi: qora, o'rta-katta sedan (Malibu sinfi). Shu loyiha uchun kodda chizilgan o'z dizayni:
// kesimlardan yig'ilgan tana, oyna, xrom chiziqlar, 18 dyumli kumush g'ildiraklar, LED chiroqlar. Hech qaysi firmaning
// belgisi, nomi yoki aynan dizayni ishlatilmagan. O'lchamlar metrda, oldi +z, yer y = 0 (tana shsport.js usulida yig'iladi).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export const MALIBU = { L: 4.92, W: 1.85, H: 1.46 };
const ZF = 1.46, ZR = -1.37, R = .34, WX = .80, RA = .405, AY = .355; // axles, wheel radius, half track, wheel arch radius and centre height
const NOSE = 2.46, TAIL = -2.46;

/** a smooth curve through [z, value] points (Catmull-Rom, clamped at the ends) */
const curve = (pts) => (z) => {
  const n = pts.length; if (z <= pts[0][0]) return pts[0][1]; if (z >= pts[n - 1][0]) return pts[n - 1][1];
  let i = 0; while (z > pts[i + 1][0]) i++;
  const [z0, y0] = pts[i], [z1, y1] = pts[i + 1], t = (z - z0) / (z1 - z0), h = z1 - z0;
  const m = (k) => (k <= 0 ? (pts[1][1] - pts[0][1]) / (pts[1][0] - pts[0][0]) : k >= n - 1 ? (pts[n - 1][1] - pts[n - 2][1]) / (pts[n - 1][0] - pts[n - 2][0]) : (pts[k + 1][1] - pts[k - 1][1]) / (pts[k + 1][0] - pts[k - 1][0]));
  const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m(i + 1);
};
// side view: top of the body (bonnet, beltline, boot), bottom, shoulder; plan view: half width
const TOP = curve([[-2.46, .88], [-2.42, .98], [-2.34, 1.035], [-2.1, 1.05], [-1.75, 1.045], [-1.2, 1.03], [-.4, 1.012], [.4, 1.0], [.95, .985], [1.4, .955], [1.9, .915], [2.2, .875], [2.34, .83], [2.42, .76], [2.46, .68]]);
const BOT = curve([[-2.46, .40], [-2.40, .30], [-2.25, .22], [-1.85, .19], [-1.0, .175], [0, .17], [1.0, .175], [1.9, .19], [2.25, .22], [2.40, .28], [2.46, .34]]);
const SH = curve([[-2.46, .74], [-2.2, .82], [-1.37, .835], [0, .81], [1.46, .83], [2.2, .76], [2.46, .60]]);
const HW = curve([[-2.46, .74], [-2.42, .84], [-2.30, .895], [-2.0, .915], [-1.37, .925], [-.6, .915], [.4, .915], [1.0, .92], [1.46, .925], [1.95, .902], [2.22, .866], [2.36, .812], [2.43, .74], [2.46, .66]]);
// the glasshouse: roof line and roof half width, from the rear window's foot (G0) to the windscreen's foot (G1)
const G0 = -1.78, G1 = .96;
const ROOF = curve([[G0, 1.05], [-1.55, 1.15], [-1.3, 1.27], [-1.05, 1.37], [-.75, 1.43], [-.35, 1.455], [0, 1.455], [.25, 1.435], [.45, 1.38], [.65, 1.28], [.83, 1.15], [G1, 1.0]]);
const RW = curve([[G0, .62], [-1.3, .655], [0, .675], [.5, .69], [G1, .75]]);
const archY = (z) => { for (const zw of [ZF, ZR]) { const d = z - zw; if (Math.abs(d) < RA) return AY + Math.sqrt(RA * RA - d * d); } return -1; };

/** one cross-section of the body at z: half of it, from the middle of the floor round the side to the middle of the top */
function section(z) {
  const yb = BOT(z), yt = TOP(z), hw = HW(z), ah = archY(z), arch = ah > 0, ysh = Math.min(Math.max(SH(z), yb + .12), yt - .07);
  const ylow = arch ? Math.min(ah, ysh - .05) : yb + .05, fl = arch ? .006 : 0, crown = z > G1 ? .03 : z < G0 ? .02 : 0;
  return [[0, yb - .02], [arch ? WX - .20 : hw - .12, yb - .02], [arch ? WX - .16 : hw - .06, arch ? ylow - .03 : yb - .005], [hw - .018, ylow], [hw - .006 + fl, ylow + (ysh - ylow) * .45], [hw + fl * .5, ysh],
    [hw - .014, ysh + (yt - ysh) * .55], [hw - .05, yt - .014], [hw - .11, yt], [(hw - .11) * .66, yt + crown * .55], [(hw - .11) * .33, yt + crown * .88], [0, yt + crown]];
}
/** one cross-section of the glasshouse: half, from the beltline over the roof to the middle */
function glassSection(z) {
  const by = TOP(z) - .004, bw = HW(z) - .095, ry = Math.max(ROOF(z), by + .004), rw = Math.min(RW(z), bw - .02), k = (ry - by);
  return [[bw, by], [bw - .012, by + Math.min(.03, k * .2)], [bw * .55 + rw * .45 + .025, by + k * .5], [rw + .015, ry - Math.min(.075, k * .3)], [rw - .02, ry - Math.min(.02, k * .1)], [rw - .08, ry - .003], [(rw - .08) * .5, ry + .008], [0, ry + .012]];
}
const stations = (a, b, step, keep) => { const s = new Set(); for (let z = a; z <= b + 1e-6; z += step) s.add(+z.toFixed(4)); for (const zw of [ZF, ZR]) for (let z = zw - RA - .04; z <= zw + RA + .04; z += .015) if (z > a && z < b) s.add(+z.toFixed(4)); for (const k of keep) if (k >= a && k <= b) s.add(k); s.add(a); s.add(b); return [...s].sort((p, q) => p - q); };

/** a loft of rings into triangles with smooth normals, sorted into groups by pick(ring segment j, mid z) */
function loft(rings, closed, pick, ngroups) {
  const n = rings[0].length, pos = [], idx = [];
  for (const r of rings) for (const p of r) pos.push(p[0], p[1], p[2]);
  const nr = closed ? n : n - 1, grp = [];
  for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < nr; j++) { const j1 = (j + 1) % n, a = i * n + j, b = i * n + j1, c = (i + 1) * n + j, d = (i + 1) * n + j1; idx.push(a, b, c, b, d, c); const q = pick(j, (rings[i][0][2] + rings[i + 1][0][2]) / 2); grp.push(q, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const ni = g.toNonIndexed(), P = ni.attributes.position, N = ni.attributes.normal, out = Array.from({ length: ngroups }, () => ({ p: [], n: [] }));
  for (let t = 0; t < P.count; t += 3) { const o = out[grp[t / 3]]; for (let k = 0; k < 3; k++) { o.p.push(P.getX(t + k), P.getY(t + k), P.getZ(t + k)); o.n.push(N.getX(t + k), N.getY(t + k), N.getZ(t + k)); } }
  return out.map((o) => { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3)); q.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3)); return q; });
}
/** the flat front and back of the body */
function cap(ring, z, out) {
  const g = new THREE.BufferGeometry(), p = [], cy = ring.reduce((a, q) => a + q[1], 0) / ring.length, n = ring.length;
  for (let j = 0; j < n; j++) { const a = ring[j], b = ring[(j + 1) % n], tri = out ? [[0, cy], a, b] : [[0, cy], b, a]; for (const q of tri) p.push(q[0], q[1], z); }
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g;
}
/** an Uzbek number plate: region code, the number, flag and UZ */
function plateTexture(plate) {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 116; const x = cv.getContext("2d"); x.fillStyle = "#111"; x.fillRect(0, 0, 512, 116); x.fillStyle = "#fbfbf8"; x.fillRect(5, 5, 502, 106); x.fillStyle = "#111"; x.textAlign = "center"; x.textBaseline = "middle";
  const [reg, ...rest] = plate.split(" ");
  if (rest.length) { x.font = "700 80px 'Arial Narrow',Arial,sans-serif"; x.fillText(reg, 62, 63, 96); x.fillRect(116, 5, 5, 106); x.font = "700 82px 'Arial Narrow',Arial,sans-serif"; x.fillText(rest.join(" "), 296, 63, 300); }
  else { x.font = "700 84px 'Arial Narrow',Arial,sans-serif"; x.fillText(plate, 222, 63, 400); } // one word (IMRS.uz): across the plate
  const fx = 452, fy = 22, fw = 44, fh = 30; for (const [c, y0, h0] of [["#0099b5", 0, 10], ["#fff", 10, 10], ["#1eb53a", 20, 10]]) { x.fillStyle = c; x.fillRect(fx, fy + y0, fw, h0); } x.fillStyle = "#ce1126"; x.fillRect(fx, fy + 9.3, fw, 1.4); x.fillRect(fx, fy + 19.3, fw, 1.4); x.strokeStyle = "#999"; x.lineWidth = 1; x.strokeRect(fx, fy, fw, fh);
  x.fillStyle = "#111"; x.font = "700 30px Arial,sans-serif"; x.fillText("UZ", fx + fw / 2, 80); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** an 18 inch wheel: tyre, five double spokes in bright silver, hub */
function wheelParts() {
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const tyreP = [[.235, -.118], [.28, -.121], [.318, -.116], [.336, -.098], [.34, -.066], [.34, .066], [.336, .098], [.318, .116], [.28, .121], [.235, .118]].map(([r, y]) => new THREE.Vector2(r, y));
  const tyre = new THREE.LatheGeometry(tyreP, 48).rotateZ(-Math.PI / 2);
  const barrel = new THREE.LatheGeometry([[.222, .105], [.229, .095], [.229, -.105], [.222, -.115]].map(([r, y]) => new THREE.Vector2(r, y)), 40).rotateZ(-Math.PI / 2);
  const lip = new THREE.TorusGeometry(.232, .008, 8, 56).rotateY(Math.PI / 2).translate(.102, 0, 0);
  const sp = []; for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const a = k / 5 * Math.PI * 2 + s * .13, b = new THREE.BoxGeometry(.026, .16, .034); b.translate(.086, .148, 0); b.rotateX(a); sp.push(b); }
  const spokes = mergeGeometries(sp), hub = new THREE.CylinderGeometry(.07, .078, .045, 28).rotateZ(Math.PI / 2).translate(.08, 0, 0), cap = new THREE.CylinderGeometry(.034, .034, .012, 24).rotateZ(Math.PI / 2).translate(.104, 0, 0);
  const disc = new THREE.CylinderGeometry(.18, .18, .026, 36).rotateZ(Math.PI / 2).translate(.02, 0, 0);
  const M = { tyre: std({ color: "#17181a", roughness: .9, side: THREE.DoubleSide }), rim: std({ color: "#c9ced4", roughness: .22, metalness: .85 }), face: std({ color: "#8e959d", roughness: .3, metalness: .8 }), dark: std({ color: "#0d0e10", roughness: .5, side: THREE.DoubleSide }), disc: std({ color: "#6f757b", roughness: .45, metalness: .7 }) };
  return { tyre, barrel, lip, spokes, hub, cap, disc, M };
}

let ENV = null;
/** the black sedan, in metres; renderer: for the reflections of the gloss paint (a small studio, made once) */
export function createMalibu(renderer, { plate = "IMRS.uz", color = "#0a0c0f" } = {}) {
  if (!ENV && renderer) { const pm = new THREE.PMREMGenerator(renderer); ENV = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose(); }
  const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color, roughness: .3, metalness: .35, clearcoat: 1, clearcoatRoughness: .08, envMap: ENV, envMapIntensity: .42 });
  const glassM = new THREE.MeshPhysicalMaterial({ color: "#0a0e13", roughness: .04, metalness: .35, clearcoat: .8, envMap: ENV, envMapIntensity: 1.5 });
  const std = (o) => new THREE.MeshStandardMaterial({ envMap: ENV, ...o });
  const blackM = std({ color: "#0e0f11", roughness: .2, metalness: .3 }), matteM = std({ color: "#141518", roughness: .7 }), chromeM = std({ color: "#e4e8ec", roughness: .1, metalness: 1, envMapIntensity: 1.2 });
  const add = (geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, to = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; to.add(o); return o; };

  // ---- body
  const zs = stations(TAIL, NOSE, .04, [G0, G1]);
  const rings = zs.map((z) => { const h = section(z).map(([x, y]) => [x, y, z]); return [...h, ...h.slice(1, -1).reverse().map(([x, y, q]) => [-x, y, q])]; });
  const [bodyG] = loft(rings, true, () => 0, 1);
  const body = add(mergeGeometries([bodyG, cap(rings[rings.length - 1], NOSE, true), cap(rings[0], TAIL, false)]), paint); body.receiveShadow = true;
  // ---- the glasshouse: windscreen, roof, rear glass; the C pillars and the roof are painted, the B pillars black
  const gz = stations(G0, G1, .04, [-.32, .3, -1.08, -1.22]);
  const grings = gz.map((z) => { const h = glassSection(z).map(([x, y]) => [x, y, z]); return [...h, ...h.slice(0, -1).reverse().map(([x, y, q]) => [-x, y, q])]; });
  const gparts = loft(grings, false, (j, z) => { const side = j <= 2 || j >= 11, rail = j === 3 || j === 10; if (side) { if (z < -1.22) return 1; if (Math.abs(z + .32) < .035) return 2; return 0; } if (rail) return 1; return z > .3 || z < -1.08 ? 0 : 1; }, 3);
  add(gparts[0], glassM); add(gparts[1], paint); add(gparts[2], blackM);
  // a bright line round the side windows
  const trimPts = (s, idx, z0, z1) => gz.filter((z) => z >= z0 && z <= z1).map((z) => { const q = glassSection(z)[idx]; return new THREE.Vector3(s * (q[0] + .004), q[1], z); });
  const tube = (pts, r = .007) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(8, pts.length * 2), r, 6, false);
  for (const s of [1, -1]) { add(tube(trimPts(s, 0, -1.22, G1 - .02)), chromeM); add(tube(trimPts(s, 3, -1.22, .86)), chromeM, 0, 0, 0); }
  // door lines and handles: thin dark grooves and chrome handles on both sides
  for (const s of [1, -1]) {
    const x0 = (z, y) => s * (HW(z) + .002 - (y > SH(z) ? (y - SH(z)) * .25 : 0));
    for (const zl of [.94, -.32, -1.24]) { const pts = []; for (let y = .3; y <= TOP(zl) - .02; y += .05) pts.push(new THREE.Vector3(x0(zl, y), y, zl)); add(tube(pts, .0035), matteM); }
    for (const zh of [.2, -.88]) add(new RoundedBoxGeometry(.03, .028, .15, 2, .012), chromeM, s * (HW(zh) + .006), SH(zh) + .02, zh);
    add(tube([-.9, .0, .9].map((z) => new THREE.Vector3(s * (HW(z) + .004), .37, z)), .006), chromeM); // a chrome strip low on the doors
  }

  // ---- face: grille, lower intake, lamps; rear: lamps, chrome strip, plates
  const drlM = new THREE.MeshBasicMaterial({ color: "#eef7ff" }), tailM = std({ color: "#5a0606", emissive: "#ff1414", emissiveIntensity: .45, roughness: .3 });
  { const sh = new THREE.Shape(); sh.moveTo(-.40, .475); sh.lineTo(.40, .475); sh.lineTo(.47, .57); sh.lineTo(.44, .645); sh.lineTo(-.44, .645); sh.lineTo(-.47, .57); sh.closePath();
    add(new THREE.ExtrudeGeometry(sh, { depth: .006, bevelEnabled: false }), matteM, 0, 0, NOSE);
    const fr = new THREE.Shape(); fr.moveTo(-.415, .462); fr.lineTo(.415, .462); fr.lineTo(.488, .57); fr.lineTo(.455, .658); fr.lineTo(-.455, .658); fr.lineTo(-.488, .57); fr.closePath(); fr.holes.push(new THREE.Path(sh.getPoints().reverse()));
    add(new THREE.ExtrudeGeometry(fr, { depth: .016, bevelEnabled: false }), chromeM, 0, 0, NOSE);
    for (const [y, w] of [[.50, .82], [.53, .86], [.562, .9], [.592, .9], [.622, .88]]) add(new THREE.BoxGeometry(w, .01, .012), y === .562 ? chromeM : blackM, 0, y, NOSE + .01);
    // lower intake with a chrome lip and two fog lamps
    add(new RoundedBoxGeometry(.96, .085, .03, 2, .012), blackM, 0, .405, NOSE); add(new THREE.BoxGeometry(.98, .009, .012), chromeM, 0, .452, NOSE + .008);
    for (const s of [1, -1]) { add(new THREE.CylinderGeometry(.022, .022, .02, 16), drlM, s * .56, .405, NOSE + .012, Math.PI / 2); }
    // headlamps: a long swept housing with an LED blade and two lenses
    for (const s of [1, -1]) { const hg = new THREE.Group(); hg.position.set(s * .57, .675, NOSE - .075); hg.rotation.set(-.3, -s * .5, 0); g.add(hg); add(new RoundedBoxGeometry(.42, .095, .1, 2, .026), blackM, 0, 0, 0, 0, 0, 0, hg); add(new THREE.BoxGeometry(.36, .012, .012), drlM, s * .02, -.032, .052, 0, 0, 0, hg); for (const q of [-.09, .07]) add(new THREE.CylinderGeometry(.027, .027, .02, 16), chromeM, s * q, .01, .046, Math.PI / 2, 0, 0, hg); }
  }
  { for (const s of [1, -1]) { add(new RoundedBoxGeometry(.36, .07, .04, 2, .015), tailM, s * .52, .80, TAIL - .002); add(new RoundedBoxGeometry(.2, .07, .04, 2, .015), tailM, s * .80, .80, -2.40, 0, s * .95, 0); }
    add(new THREE.BoxGeometry(.66, .014, .02), chromeM, 0, .80, TAIL - .006);
    add(new RoundedBoxGeometry(1.3, .08, .05, 2, .02), matteM, 0, .45, TAIL);
  }
  // mirrors on the doors
  for (const s of [1, -1]) { add(new RoundedBoxGeometry(.2, .12, .09, 2, .035), paint, s * (HW(.82) + .07), TOP(.82) + .07, .82); add(new THREE.BoxGeometry(.07, .03, .05), blackM, s * (HW(.82) + .015), TOP(.82) + .03, .82); }
  { const pm = new THREE.MeshLambertMaterial({ map: plateTexture(plate) }), pg = new THREE.PlaneGeometry(.5, .113); add(pg, pm, 0, .405, NOSE + .018); add(pg, pm, 0, .62, TAIL - .012, 0, Math.PI); add(new THREE.BoxGeometry(.54, .15, .01), matteM, 0, .62, TAIL - .004); }

  // ---- wheels
  const W = wheelParts(), wheels = [];
  for (let i = 0; i < 4; i++) { const f = i < 2, sd = i % 2 ? -1 : 1, p = new THREE.Group(), m = new THREE.Group(); p.position.set(WX * sd, R, f ? ZF : ZR); p.rotation.y = sd < 0 ? Math.PI : 0; p.add(m); g.add(p);
    for (const [geo, mt] of [[W.tyre, W.M.tyre], [W.barrel, W.M.dark], [W.lip, W.M.rim], [W.spokes, W.M.rim], [W.hub, W.M.face], [W.cap, W.M.rim], [W.disc, W.M.disc]]) add(geo, mt, 0, 0, 0, 0, 0, 0, m);
    add(new THREE.CylinderGeometry(RA + .01, RA + .01, .28, 28, 1, true, 0, Math.PI).rotateZ(Math.PI / 2), std({ color: "#0b0b0c", roughness: .9, side: THREE.BackSide }), WX * sd - sd * .03, AY, f ? ZF : ZR);
    wheels.push({ p, m, f, sd }); }
  g.userData.wheels = wheels; g.userData.tailM = tailM; g.userData.R = R;
  return g;
}
export const malibuKept = () => [ENV]; // yop.js
