// Samolyot: aeroportdagi chegara posti tashqarisi uchun. Vazir o'yinidagi (airport.js) samolyotning nusxasi, kit.js siz.
import * as THREE from "three";
const FONT = "Rubik, Inter, system-ui, sans-serif";
const OK = "ʻ";
const D2R = Math.PI / 180;
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (rt, rb, h, s = 12) => new THREE.CylinderGeometry(rt, rb, h, s), sph = (r, ws = 12, hs = 10, ...a) => new THREE.SphereGeometry(r, ws, hs, ...a), cone = (r, h, s = 8) => new THREE.ConeGeometry(r, h, s);
function canvasTex(w, h, draw){ const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); if(draw) draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t; }

// a tapered, swept, slightly cambered surface (wing, stabiliser, fin): s = +1 / -1 side; up = true builds it vertically (the fin)
function surface({ span, root, tip, sweep, tr, tt, dih = 0, s = 1, up = false }){
  const sec = (c, t) => [[0, 0], [.22 * c, .55 * t], [.62 * c, .35 * t], [c, .02 * t], [.62 * c, -.12 * t], [.22 * c, -.3 * t]];
  const A = sec(root, tr), B = sec(tip, tt), n = A.length, pos = [], uv = [], idx = [];
  const lead = span * Math.tan(sweep * D2R), rise = span * Math.tan(dih * D2R);
  const P = (ring, k, e) => { const [c, h] = ring[k]; const z = -c - (e ? lead : 0); const sp = e ? span : 0; return up ? [h, sp, z] : [s * sp, h + (e ? rise : 0), z]; };
  for(let k = 0; k < n; k++){ pos.push(...P(A, k, 0)); uv.push(A[k][0] / root, 0); }
  for(let k = 0; k < n; k++){ pos.push(...P(B, k, 1)); uv.push(B[k][0] / tip, 1); }
  for(let k = 0; k < n; k++){ const a = k, b = (k + 1) % n, c = n + (k + 1) % n, d = n + k; if(s > 0 || up) idx.push(a, d, b, b, d, c); else idx.push(a, b, d, b, c, d); }
  for(let k = 1; k < n - 1; k++){ if(s > 0 || up){ idx.push(0, k + 1, k); idx.push(n, n + k, n + k + 1); } else { idx.push(0, k, k + 1); idx.push(n, n + k + 1, n + k); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
// the jet: nose to +z, fuselage axis at y = 0; on the ground its group sits at y = GEAR_H
export const GEAR_H = 4.0, MAIN_Z = -2.6, SILL = 3.4;
export function makeJet(o = {}){
  const g = new THREE.Group(); g.rotation.order = "YXZ";
  const R = 1.95, L = 25, NOSE = 4.6, TAIL = 8.5;
  const white = new THREE.MeshStandardMaterial({ color: "#f4f6f9", roughness: .32, metalness: .15 });
  const grey = new THREE.MeshStandardMaterial({ color: "#b9c0c8", roughness: .4, metalness: .5 });
  const dark = new THREE.MeshStandardMaterial({ color: "#1b232b", roughness: .25, metalness: .2 });
  const blue = o.tail || "#1f63a8", green = "#1f9a5a";
  // livery: windows, cheat line, the country's name, doors (canvas x = around the body, y = along it, top = nose)
  const liv = canvasTex(2048, 1024, (x, w, h) => {
    x.fillStyle = "#f4f6f9"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#c9ced4"; x.fillRect(0, 0, w * .12, h); x.fillRect(w * .88, 0, w * .12, h); // grey belly
    for(const [a, b, c] of [[.335, .352, blue], [.354, .362, green], [.638, .646, green], [.648, .665, blue]]){ x.fillStyle = c; x.fillRect(w * a, 0, w * (b - a), h); }
    x.fillStyle = "#26323d"; for(let y = h * .07; y < h * .93; y += h / 50){ for(const u of [.292, .708]){ const cx = w * u; x.beginPath(); x.roundRect(cx - 26, y, 52, 9, 4); x.fill(); } }
    x.strokeStyle = "#8f98a2"; x.lineWidth = 3; for(const [u, y] of [[.708, .04], [.708, .955], [.292, .955]]){ x.strokeRect(w * u - 50, h * y, 100, 30); }
    x.fillStyle = blue; x.font = `800 112px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle";
    for(const [u, rot] of [[.4, Math.PI / 2], [.6, -Math.PI / 2]]){ x.save(); x.translate(w * u, h * .45); x.rotate(rot); x.fillText("O" + OK + "ZBEKISTON", 0, 0); x.restore(); }
  });
  const bodyM = new THREE.MeshStandardMaterial({ map: liv, roughness: .32, metalness: .12 });
  const fg = new THREE.CylinderGeometry(R, R, L, 48, 1, true); fg.rotateX(Math.PI / 2); g.add(new THREE.Mesh(fg, bodyM));
  // nose with the cockpit windows
  const noseT = canvasTex(512, 256, (x, w, h) => { x.fillStyle = "#f4f6f9"; x.fillRect(0, 0, w, h); x.fillStyle = "#1b232b"; for(const [u0, u1] of [[.36, .45], [.455, .545], [.555, .64]]){ x.beginPath(); x.moveTo(w * u0, h * .42); x.lineTo(w * u1, h * .42); x.lineTo(w * (u1 - .01), h * .58); x.lineTo(w * (u0 + .01), h * .58); x.closePath(); x.fill(); } x.fillStyle = "#c9ced4"; x.fillRect(0, 0, w * .12, h); x.fillRect(w * .88, 0, w * .12, h); });
  const np = []; for(let i = 0; i <= 14; i++){ const t = i / 14; np.push(new THREE.Vector2(R * Math.pow(Math.max(0, 1 - t * t), .5) * (1 - .15 * t), t * NOSE)); }
  const ng = new THREE.LatheGeometry(np, 48); ng.rotateX(Math.PI / 2); ng.translate(0, 0, L / 2);
  { const p = ng.attributes.position; for(let i = 0; i < p.count; i++){ const z = p.getZ(i) - L / 2; p.setY(i, p.getY(i) - Math.pow(z / NOSE, 2) * .55); } ng.computeVertexNormals(); }
  g.add(new THREE.Mesh(ng, new THREE.MeshStandardMaterial({ map: noseT, roughness: .3, metalness: .12 })));
  // tail cone, swept up
  const tp = []; for(let i = 0; i <= 12; i++){ const t = i / 12; tp.push(new THREE.Vector2(R * (1 - t * .78), -t * TAIL)); }
  tp.reverse(); const tg = new THREE.LatheGeometry(tp, 48); tg.rotateX(Math.PI / 2); tg.translate(0, 0, -L / 2);
  { const p = tg.attributes.position; for(let i = 0; i < p.count; i++){ const t = (-L / 2 - p.getZ(i)) / TAIL; p.setY(i, p.getY(i) + Math.pow(Math.max(0, t), 1.6) * 1.35); } tg.computeVertexNormals(); }
  g.add(new THREE.Mesh(tg, white));
  // wings (low, swept 25°, dihedral 5°), winglets, wing-body fairing
  const wingY = -1.05, wingZ = 2.5;
  for(const s of [1, -1]){
    const w = new THREE.Mesh(surface({ span: 15.2, root: 6.6, tip: 1.6, sweep: 26, tr: .8, tt: .2, dih: 5, s }), white); w.position.set(s * 1.7, wingY, wingZ); g.add(w);
    const tipZ = wingZ - 15.2 * Math.tan(26 * D2R);
    const wl = new THREE.Mesh(surface({ span: 1.8, root: 1.5, tip: .5, sweep: 40, tr: .16, tt: .08, up: true }), new THREE.MeshStandardMaterial({ color: blue, roughness: .4 })); wl.position.set(s * 16.9, wingY + 15.2 * Math.tan(5 * D2R), tipZ - .05); g.add(wl);
    // engine under the wing: nacelle, intake, exhaust cone, pylon
    const ex = s * 5.9, ey = -2.3, ez = wingZ + 1.8;
    const nac = new THREE.Mesh(new THREE.CylinderGeometry(1.0, .82, 4.4, 28, 1, false), grey); nac.rotation.x = Math.PI / 2; nac.position.set(ex, ey, ez); g.add(nac);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(.95, .1, 10, 28), white); lip.position.set(ex, ey, ez + 2.2); g.add(lip);
    const fan = new THREE.Mesh(new THREE.CircleGeometry(.92, 28), dark); fan.position.set(ex, ey, ez + 2.12); g.add(fan);
    const sp = new THREE.Mesh(cone(.25, .5, 14), grey); sp.rotation.x = Math.PI / 2; sp.position.set(ex, ey, ez + 2.3); g.add(sp);
    const exh = new THREE.Mesh(cone(.55, 1.2, 18), dark); exh.rotation.x = -Math.PI / 2; exh.position.set(ex, ey, ez - 2.7); g.add(exh);
    const py = new THREE.Mesh(box(.3, 1.1, 3.4), white); py.position.set(ex, ey + 1.0, ez - .4); g.add(py);
  }
  const fair = new THREE.Mesh(box(3.4, .9, 8.5), white); fair.position.set(0, -1.55, wingZ - 2.6); g.add(fair);
  // tail: horizontal stabiliser and the fin in the national colours
  const finT = canvasTex(256, 512, (x, w, h) => { x.fillStyle = "#f4f6f9"; x.fillRect(0, 0, w, h); x.fillStyle = blue; x.fillRect(0, h * .66, w, h * .34); x.fillStyle = "#c62828"; x.fillRect(0, h * .645, w, h * .015); x.fillRect(0, h * .34, w, h * .015); x.fillStyle = green; x.fillRect(0, 0, w, h * .34); });
  finT.flipY = false;
  for(const s of [1, -1]){ const hs = new THREE.Mesh(surface({ span: 5.8, root: 3.8, tip: 1.4, sweep: 30, tr: .35, tt: .12, dih: 6, s }), white); hs.position.set(s * .5, .55, -L / 2 - 4.6); g.add(hs); }
  const fin = new THREE.Mesh(surface({ span: 6.4, root: 6.4, tip: 2.2, sweep: 38, tr: .5, tt: .16, up: true }), new THREE.MeshStandardMaterial({ map: finT, roughness: .35 })); fin.position.set(0, R * .75, -L / 2 - 1.9); g.add(fin);
  // the main door (front left = +x side), opens outwards and forwards
  const doorG = new THREE.Group(); doorG.position.set(R * .975, SILL - GEAR_H + .925, L / 2 - 1.7); g.add(doorG);
  const doorHole = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.85), dark); doorHole.rotation.y = Math.PI / 2; doorHole.position.x = .01; doorG.add(doorHole);
  const door = new THREE.Mesh(box(.08, 1.85, .9), white); door.position.set(.05, 0, 0); doorG.add(door);
  const doorEdge = new THREE.Mesh(box(.02, 1.95, 1.0), grey); doorEdge.position.set(.0, 0, 0); doorG.add(doorEdge); doorG.children.reverse();
  // landing gear: nose gear and two main gears with two wheels each
  const gear = new THREE.Group(); g.add(gear);
  const tyre = new THREE.MeshStandardMaterial({ color: "#1a1a1a", roughness: .9 }), hub = new THREE.MeshStandardMaterial({ color: "#c9ced4", roughness: .4, metalness: .6 });
  const wheel = (r, w) => { const gw = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 20), tyre); t.rotation.z = Math.PI / 2; gw.add(t); const hb = new THREE.Mesh(new THREE.CylinderGeometry(r * .55, r * .55, w + .02, 14), hub); hb.rotation.z = Math.PI / 2; gw.add(hb); return gw; };
  const strut = (x, y0, y1, z, r = .13) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y0 - y1, 10), hub); m.position.set(x, (y0 + y1) / 2, z); gear.add(m); };
  strut(0, -R + .2, -GEAR_H + .42, L / 2 + 1.0, .11); for(const s of [-1, 1]){ const w0 = wheel(.42, .3); w0.position.set(s * .2, -GEAR_H + .42, L / 2 + 1.0); gear.add(w0); }
  for(const s of [-1, 1]){ strut(s * 3.7, wingY - .3, -GEAR_H + .6, MAIN_Z, .17); for(const k of [-1, 1]){ const w1 = wheel(.6, .38); w1.position.set(s * 3.7 + k * .42, -GEAR_H + .6, MAIN_Z); gear.add(w1); } }
  // lights: landing lights in the wing roots, beacon, wingtip navigation lights
  const lightM = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
  const beacon = new THREE.Mesh(sph(.14, 8, 6), lightM("#ff2a2a")); beacon.position.set(0, R + .05, 0); g.add(beacon);
  const navL = new THREE.Mesh(sph(.12, 8, 6), lightM("#ff3b30")); navL.position.set(17.1, wingY + 1.4, wingZ - 7.6); g.add(navL);
  const navR = new THREE.Mesh(sph(.12, 8, 6), lightM("#33ff66")); navR.position.set(-17.1, wingY + 1.4, wingZ - 7.6); g.add(navR);
  const land = []; for(const s of [-1, 1]){ const l = new THREE.Mesh(new THREE.CircleGeometry(.18, 12), lightM("#fffbe6")); l.position.set(s * 2.4, wingY - .05, wingZ + .35); g.add(l); land.push(l); }
  g.traverse(m => { if(m.isMesh){ m.castShadow = true; m.receiveShadow = false; } });
  g.userData = { gear, doorG, door, beacon, land, R, L, doorZ: L / 2 - 1.7 };
  return g;
}
