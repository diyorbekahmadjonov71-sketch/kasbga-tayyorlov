// A real-size jet (about 37 m long) and a regional airport: runway with markings and lights, a fast exit, the apron with a stand,
// a mobile stair and the motorcade. The landing follows the real sequence: 3° glide path, flare, main gear first, nose down,
// braking, taxi to the stand, stairs, the door opens and the minister walks down. The take-off: roll, rotation, lift-off, gear up.
import { THREE, Batcher, mat, box, cyl, sph, cone, flagTex, rng, ease } from "./kit.js";

const FONT = "Rubik, Inter, system-ui, sans-serif";
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const OK = "ʻ";
const D2R = Math.PI / 180;
const addR = (b, geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => b.addM(geo, m, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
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

// the airport around the local origin: the runway along x (threshold at x = -850), a fast exit at x = -300, the apron and terminal to +z
const TH = -850, TD = -560, EXIT_X = -40, STAND = v3(60, 0, 250);
export function buildAirport(group, o = {}){
  const st = new Batcher();
  const grass = canvasTex(256, 256, (x, w, h) => { const r = rng(3); x.fillStyle = "#a9a676"; x.fillRect(0, 0, w, h); for(let i = 0; i < 3000; i++){ x.fillStyle = `rgba(${r() < .5 ? "80,90,40" : "200,190,140"},${.08 + r() * .12})`; x.fillRect(r() * w, r() * h, 2, 2); } });
  grass.wrapS = grass.wrapT = THREE.RepeatWrapping; grass.repeat.set(160, 160);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; group.add(ground);
  const asphaltT = canvasTex(256, 256, (x, w, h) => { const r = rng(9); x.fillStyle = "#3e4247"; x.fillRect(0, 0, w, h); for(let i = 0; i < 4000; i++){ x.fillStyle = `rgba(${r() < .5 ? "0,0,0" : "255,255,255"},${.03 + r() * .05})`; x.fillRect(r() * w, r() * h, 1.5, 1.5); } });
  asphaltT.wrapS = asphaltT.wrapT = THREE.RepeatWrapping;
  const asphalt = (w, d, x, z, rx = 1, rz = 1) => { const t = asphaltT.clone(); t.needsUpdate = true; t.repeat.set(rx, rz); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: t, roughness: .92 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .02, z); m.receiveShadow = true; group.add(m); return m; };
  asphalt(2000, 45, 0, 0, 120, 3); // runway 2 km x 45 m
  asphalt(23, 240, EXIT_X + 30, 120, 2, 20); // exit taxiway
  asphalt(60, 60, EXIT_X + 10, 24, 4, 4); // the fillet where it leaves the runway
  const conc = new THREE.Mesh(new THREE.PlaneGeometry(520, 150), mat("#b9b6ae", { r: .95 })); conc.rotation.x = -Math.PI / 2; conc.position.set(-60, .025, 250); conc.receiveShadow = true; group.add(conc); // apron
  asphalt(300, 23, -110, 190, 24, 2); // taxi lane along the apron
  // runway markings
  const W = mat("#f2f2ee", { r: .7 }), Y = mat("#e7b51f", { r: .7 });
  for(let x = TH + 120; x < 900; x += 50) st.add(box(30, .02, .9), W, x, .04, 0); // centre line
  for(const z of [-21.6, 21.6]) st.add(box(1940, .02, .9), W, 0, .04, z); // edges
  for(let k = 0; k < 12; k++){ const z = -18.5 + k * 3.35 + (k >= 6 ? 3.4 : 0); if(Math.abs(z) > 20.5) continue; st.add(box(30, .02, 1.8), W, TH + 22, .04, z); } // threshold "piano keys"
  st.add(box(1, .02, 43), W, TH + 4, .04, 0);
  for(const s of [-1, 1]) st.add(box(55, .02, 9), W, TD + 40, .04, s * 6.5); // aiming point
  for(const dx of [150, 300, 450]) for(const s of [-1, 1]) for(let k = 0; k < 3 - Math.floor(dx / 200); k++) st.add(box(22, .02, 1.8), W, TH + dx, .04, s * (4 + k * 3)); // touchdown zone
  // the runway designator painted at the threshold
  const num = canvasTex(256, 256, (x, w, h) => { x.fillStyle = "#f2f2ee"; x.font = `900 220px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("08", w / 2, h / 2); });
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshBasicMaterial({ map: num, transparent: true, depthWrite: false })); nm.rotation.x = -Math.PI / 2; nm.rotation.z = -Math.PI / 2; nm.position.set(TH + 75, .05, 0); group.add(nm);
  // taxiway centre lines (yellow) and the stand lead-in line
  st.add(box(.3, .02, 220), Y, EXIT_X + 30, .045, 130); st.add(box(300, .02, .3), Y, -110, .045, 190); st.add(box(.3, .02, 60), Y, STAND.x, .045, STAND.z - 30); st.add(box(4, .02, .5), Y, STAND.x, .045, STAND.z + 1.5);
  for(let k = 0; k < 10; k++){ const a = k / 9 * Math.PI / 2; st.add(box(4.5, .02, .3), Y, EXIT_X - 10 + Math.sin(a) * 40, .045, 40 - Math.cos(a) * 40, a); }
  // runway edge lights and the approach lighting
  const lightM = new THREE.MeshBasicMaterial({ color: "#fff6d8", toneMapped: false }), redM = new THREE.MeshBasicMaterial({ color: "#ff4433", toneMapped: false }), grnM = new THREE.MeshBasicMaterial({ color: "#3dff6a", toneMapped: false });
  for(let x = TH; x <= 900; x += 60) for(const z of [-23.5, 23.5]) st.add(box(.35, .35, .35), lightM, x, .2, z);
  for(let z = -20; z <= 20; z += 4) st.add(box(.35, .35, .35), grnM, TH - 2, .2, z);
  for(let x = TH - 30; x > TH - 420; x -= 30){ st.add(box(.25, 1.6 + (TH - x) * .004, .25), mat("#c9c9c9"), x, .8, 0); for(let z = -6; z <= 6; z += 1.5) st.add(box(.3, .3, .3), lightM, x, 1.7 + (TH - x) * .004, z); }
  // the PAPI lights at the side of the touchdown zone (two white, two red on a correct glide path)
  for(let k = 0; k < 4; k++) st.add(box(1.2, .8, .8), k < 2 ? lightM : redM, TD + 60, .45, 32 + k * 3);
  // terminal building with a glass front, the control tower
  st.add(box(260, 16, 34), mat("#e8e4da", { r: .7 }), 20, 8, 340); st.add(box(264, 1.2, 38), mat("#7f8b97", { r: .5 }), 20, 16.6, 340);
  const glass = new THREE.MeshStandardMaterial({ color: "#6e9fc0", roughness: .08, metalness: .6 }); st.add(box(250, 11, .3), glass, 20, 7, 322.8);
  for(let x = -105; x <= 145; x += 10) st.add(box(.5, 11, .5), mat("#a9b2bb", { m: .5, r: .4 }), x, 7, 322.6);
  for(const x of [-60, 0, 100]){ st.add(box(4, 4.5, 26), mat("#cfd5db", { r: .5 }), x + 18, 5, 310); st.add(box(4.4, .6, 26.4), mat("#8a96a2"), x + 18, 7.5, 310); } // jet bridges, folded back
  st.add(cyl(3.2, 4.2, 36, 16), mat("#e8e4da", { r: .7 }), 210, 18, 300); st.add(cyl(7, 6, 5, 16), glass, 210, 38, 300); st.add(cyl(7.6, 7.6, 1, 16), mat("#7f8b97"), 210, 41, 300);
  // a fence, distant hangars
  for(let x = -1000; x <= 1000; x += 8) st.add(box(.12, 2.4, .12), mat("#8d949b"), x, 1.2, -140);
  st.add(box(1980, 2, .05), mat("#9aa1a8", { op: .35 }), 0, 1.4, -140);
  for(const x of [-520, -440]){ st.add(box(60, 18, 50), mat("#c8ccd0", { r: .6 }), x, 9, 300); st.add(box(54, 14, .3), mat("#7e8790", { m: .4 }), x, 7, 274.8); }
  { const r = rng(21), hm = mat("#7f8a70", { r: 1, flat: true }); for(let i = 0; i < 46; i++){ const a = i / 46 * Math.PI * 2 + r() * .05, d = 1700 + r() * 500, hgt = 60 + r() * 160; const c = new THREE.Mesh(cone(260 + r() * 260, hgt, 9), hm); c.position.set(Math.cos(a) * d, hgt / 2 - 4, Math.sin(a) * d); c.rotation.y = r() * 3; group.add(c); } }
  st.build(group);
  group.traverse(m => { if(m.isMesh && !m.material.isMeshBasicMaterial) m.receiveShadow = true; });
  // the city name on the terminal
  const signT = canvasTex(2048, 256); const sign = new THREE.Mesh(new THREE.PlaneGeometry(120, 15), new THREE.MeshBasicMaterial({ map: signT, toneMapped: false })); sign.position.set(20, 19.6, 322.5); group.add(sign);
  // the mobile stairs (airstair truck) and the motorcade
  const stairs = new THREE.Group(); group.add(stairs);
  { const sb = new Batcher(), wM = mat("#e9ecef", { r: .5 }), rM = mat("#1f63a8", { r: .5 }), tyreM = mat("#1a1a1a", { r: .9 }), stepM = mat("#9aa3ad", { m: .5, r: .45 }), railM = mat("#dfe3e7", { r: .5 });
    sb.add(box(5.6, .55, 2.5), wM, 3.4, .72, 0); sb.add(box(1.9, 1.7, 2.3), rM, 1.65, 1.85, 0); sb.add(box(.05, .8, 2.1), mat("#26323d", { r: .15 }), .69, 2.15, 0);
    for(const x of [1.4, 5.4]) for(const z of [-1.15, 1.15]) addR(sb, cyl(.45, .45, .32, 14), tyreM, x, .45, z, Math.PI / 2, 0, 0);
    const n = 15, run = 6.2, y1 = .3; // from the door sill down to the ground behind the truck
    for(let i = 0; i < n; i++){ const t = i / (n - 1); sb.add(box(.42, .07, 1.3), stepM, .9 + t * run, SILL - .05 - t * (SILL - .05 - y1), 0); }
    const ang = Math.atan2(SILL - y1, run), len = Math.hypot(run, SILL - y1);
    for(const z of [-.68, .68]){ addR(sb, box(len + .3, .07, .07), railM, .9 + run / 2, (SILL + y1) / 2 + 1.0, z, 0, 0, -ang); addR(sb, box(len, .22, .05), rM, .9 + run / 2, (SILL + y1) / 2 - .05, z, 0, 0, -ang); for(let k = 0; k <= 4; k++){ const t = k / 4; sb.add(box(.05, 1.0, .05), railM, .9 + t * run, SILL - t * (SILL - y1) + .45, z); } }
    sb.add(box(1.3, .08, 1.6), stepM, .45, SILL - .04, 0); for(const z of [-.78, .78]) sb.add(box(1.3, 1.05, .05), railM, .45, SILL + .5, z);
    for(const x of [.2, 3.6]) sb.add(box(.12, SILL - .9, .12), mat("#7d8790", { m: .5 }), x, (SILL - .9) / 2 + .9, 0);
    sb.build(stairs); stairs.traverse(m => { if(m.isMesh) m.castShadow = true; }); }
  const cars = new THREE.Group(); group.add(cars);
  { const cb = new Batcher(), body = mat("#121417", { r: .25, m: .5 }), glassM = mat("#26323d", { r: .15 }), tyreM = mat("#151515", { r: .9 });
    for(let i = 0; i < 3; i++){ const z = i * 6.5; cb.add(box(1.9, .75, 4.9), body, 0, .62, z); cb.add(box(1.75, .55, 2.6), glassM, 0, 1.25, z - .2); cb.add(box(1.8, .08, 2.7), body, 0, 1.55, z - .2); for(const [x, dz] of [[-.92, -1.5], [.92, -1.5], [-.92, 1.5], [.92, 1.5]]) addR(cb, cyl(.34, .34, .25, 12), tyreM, x, .34, z + dz, 0, 0, Math.PI / 2); }
    cb.build(cars); cars.position.set(STAND.x + 22, 0, STAND.z + 15); cars.traverse(m => { if(m.isMesh) m.castShadow = true; }); }
  // a second aircraft parked at the next stand
  const other = makeJet({ tail: "#7a1f2b" }); other.position.set(STAND.x - 70, GEAR_H, STAND.z + 4); other.rotation.y = 0; group.add(other);
  function setCity(t){ const x = signT.userData.x; x.clearRect(0, 0, 2048, 256); x.fillStyle = "#1d3a6b"; x.fillRect(0, 30, 2048, 196); x.fillStyle = "#fff"; x.font = `800 130px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, 1024, 130); signT.needsUpdate = true; }
  return { stairs, cars, setCity, STAND, TH, TD, EXIT_X };
}

// one landing: a 3° glide path at 70 m/s, the flare from 10 m (pitch 2.5° → 6°, sink rate cut to a sixth), the main gear touches at TD,
// the nose comes down in 2 s, braking at 5 m/s² (autobrake MED); x is the main gear's distance along the runway
const VAPP = 70, G3 = Math.tan(3 * D2R), HF = 10, LF = HF / G3, X0 = TD - 450, DEC = 5, V_TD = 66, V_CUT = 25;
const T_FL = (TD - LF - X0) / VAPP, T_TD = T_FL + LF / ((VAPP + V_TD) / 2), T_ROLL = (V_TD - V_CUT) / DEC;
export function landingPose(t){
  if(t < T_FL){ const x = X0 + VAPP * t; return { x, z: 0, y: (TD - x) * G3, pitch: 2.5, yaw: Math.PI / 2, v: VAPP, phase: "app" }; }
  if(t < T_TD){
    const k = (t - T_FL) / (T_TD - T_FL), v = VAPP + (V_TD - VAPP) * k, x = TD - LF + LF * (k * (VAPP + (v - VAPP) / 2) / ((VAPP + V_TD) / 2));
    const s = Math.min(1, (x - (TD - LF)) / LF), m0 = -HF, m1 = -HF / 6;
    const h = (2 * s ** 3 - 3 * s * s + 1) * HF + (s ** 3 - 2 * s * s + s) * m0 + (s ** 3 - s * s) * m1;
    return { x, z: 0, y: Math.max(0, h), pitch: 2.5 + 3.5 * Math.min(1, s * 1.3), yaw: Math.PI / 2, v, phase: "flare" };
  }
  const tr = t - T_TD, tt = Math.min(tr, T_ROLL), v = V_TD - DEC * tt, x = TD + V_TD * tt - .5 * DEC * tt * tt + Math.max(0, tr - T_ROLL) * V_CUT;
  return { x, z: 0, y: 0, pitch: Math.max(0, 6 * (1 - tr / 2)), yaw: Math.PI / 2, v, phase: "roll", tr };
}
export const LAND_ROLL_END = T_TD + T_ROLL;
// take-off: the roll (seen from the middle of the runway at 40 m/s), rotation at 70 m/s to 9°, lift-off 1.4 s later, gear up after 2.5 s
const TO_V0 = 50, TO_A = 3.5, T_ROT = (70 - TO_V0) / TO_A, T_LO = T_ROT + 1.4;
export function takeoffPose(t){
  const v = Math.min(85, TO_V0 + TO_A * t), x = TH + 350 + TO_V0 * t + .5 * TO_A * t * t;
  let pitch = 0, y = 0;
  if(t > T_ROT) pitch = Math.min(9, (t - T_ROT) / 1.6 * 9);
  if(t > T_LO){ const tc = t - T_LO; y = Math.min(tc, 2) ** 2 * 1.8 + Math.max(0, tc - 2) * 9.5 + Math.max(0, tc - 2) ** 2 * .4; pitch = Math.min(12, 9 + tc); }
  return { x, z: 0, y, pitch, yaw: Math.PI / 2, v, gear: !(t > T_LO + 2.5), phase: t < T_LO ? "roll" : "climb" };
}
export const TAKEOFF_END = T_LO + 5.5, TO_ROT_X = TH + 350 + TO_V0 * T_ROT + .5 * TO_A * T_ROT * T_ROT;
export { TH, TD, EXIT_X, STAND };
