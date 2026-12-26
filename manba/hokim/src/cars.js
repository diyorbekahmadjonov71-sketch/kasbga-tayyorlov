// Vehicles of the district at traffic scale (a sedan is about .5 long; local +z is forward, -x is the right side).
// Outskirts: Zhiguli, Damas, Labo, Nexia, Matiz; centre: Gentra, Cobalt, Malibu, Tracker, taxis; city buses, electric buses, school buses.
import { THREE, Batcher, rbox, box, cyl, mat, textTex } from "./kit.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const P = (a, r) => a[Math.floor(r * a.length) % a.length];
const COLS = {
  malibu: ["#0d0f12", "#e9e9ea", "#5a5f66", "#1d2a3a"], gentra: ["#f2f2f0", "#c9ced4", "#1d1f24", "#6f747b", "#e8e4d8"], cobalt: ["#f2f2f0", "#c9ced4", "#e8e4d8", "#1d1f24"],
  nexia: ["#f2f2f0", "#c9ced4", "#2f4f3f", "#6b1f2a", "#e8e4d8"], matiz: ["#f2c14e", "#7cc35a", "#d62f2f", "#4a7fb5", "#f2f2f0", "#e98f7a"],
  zhiguli: ["#f2efe6", "#e3d6b0", "#8fb8d6", "#8a2a2a", "#4f6b3a", "#c9c2a8"], damas: ["#f2f2f0", "#cfe3ec", "#e8e4d8"], labo: ["#f2f2f0", "#9fc7e0"],
  tracker: ["#b5282d", "#f2f2f0", "#1f3a6b", "#1d1f24", "#c9ced4"], taxi: ["#f2c14e"], truck: ["#f2f2f0", "#2f5d9a", "#d62f2f"]
};
const glassM = mat("#22303e", { r: .06, m: .5 }), tyre = mat("#0b0b0d", { r: .85 }), rimM = mat("#b8bec6", { r: .3, m: .8 }), chrome = mat("#d7dce1", { r: .15, m: .95 });
const blackP = mat("#1a1c20", { r: .7 }), plate = mat("#f4f4f2", { r: .5 }), plateB = mat("#1f6fb5"), gold = mat("#d9a832", { r: .3, m: .8 });
const headM = mat("#fff8d8", { e: "#fff6c8", ei: .9 }), tailM = mat("#c0392b", { e: "#c0392b", ei: .7 }), indM = mat("#f29b2e", { e: "#f29b2e", ei: .4 });

// a whole car is one mesh: the colour, roughness, shine and lamps of its parts are kept in the vertices (a street of thirty cars is thirty drawings, not three hundred)
let oneM = null;
const ONE = () => oneM || (oneM = (() => {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true });
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aS; varying vec3 vS;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vS=aS;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vS;").replace("#include <roughnessmap_fragment>", "float roughnessFactor=vS.x;").replace("#include <metalnessmap_fragment>", "float metalnessFactor=vS.y;").replace("#include <emissivemap_fragment>", "totalEmissiveRadiance+=diffuseColor.rgb*vS.z;");
  }; return m; })());
function whole(b, g){
  const all = [];
  for(const [m, l] of b.groups) for(const q of l){
    const n = q.attributes.position.count, c = new Float32Array(n * 3), a = new Float32Array(n * 3), e = m.emissive.getHex() ? m.emissiveIntensity : 0;
    for(let i = 0; i < n; i++){ c[i * 3] = m.color.r; c[i * 3 + 1] = m.color.g; c[i * 3 + 2] = m.color.b; a[i * 3] = m.roughness; a[i * 3 + 1] = m.metalness; a[i * 3 + 2] = e; }
    q.setAttribute("color", new THREE.BufferAttribute(c, 3)); q.setAttribute("aS", new THREE.BufferAttribute(a, 3)); q.deleteAttribute("uv"); all.push(q);
  }
  const o = new THREE.Mesh(mergeGeometries(all, false), ONE()); o.castShadow = o.receiveShadow = true; g.add(o); b.groups.clear(); for(const q of all) q.dispose(); return o;
}

// a box whose top is shorter at the front (kf) and back (kb): sloped windscreens
const TP = {};
function taper(W, H, D, kf, kb, kw = .94){
  const k = [W, H, D, kf, kb, kw].join(); if(TP[k]) return TP[k];
  const g = new THREE.BoxGeometry(W, H, D), p = g.attributes.position;
  for(let i = 0; i < p.count; i++) if(p.getY(i) > 0){ const z = p.getZ(i); p.setZ(i, z > 0 ? z * kf : z * kb); p.setX(i, p.getX(i) * kw); }
  g.computeVertexNormals(); return (TP[k] = g);
}
function wheels(b, xs, zs, r = .04){
  for(const x of xs) for(const z of zs){ const t = cyl(r, r, .034, 12); t.rotateZ(Math.PI / 2); b.add(t, tyre, x, r, z); const h = cyl(r * .6, r * .6, .036, 10); h.rotateZ(Math.PI / 2); b.add(h, rimM, x, r, z); }
}
function plates(b, W, y, zf, zr){ for(const z of [zf, zr]){ b.add(box(.075, .022, .006), plate, 0, y, z); b.add(box(.012, .022, .007), plateB, -.031, y, z); } }

// a three-box car: lower body, cabin with glass, wheels, lights, plates
function car(o){
  const g = new THREE.Group(), b = new Batcher(), body = mat(o.col, { r: o.matte ? .6 : .28, m: o.matte ? .15 : .6 });
  const { L, W, bh, cl, ch, cz = 0, wr = .04, y0 = .028 } = o, top = y0 + bh;
  (o.boxy ? b.add(box(W, bh, L), body, 0, y0 + bh / 2, 0) : b.add(rbox(W, bh, L, Math.min(.03, bh / 2.2)), body, 0, y0 + bh / 2, 0));
  // cabin: tinted glass with sloped screens (upright on the old Zhiguli), a roof in the body colour and pillars
  const kf = o.boxy ? .8 : o.hatch ? .62 : .58, kb = o.boxy ? .84 : o.hatch ? .96 : .66, cw = W * (o.boxy ? .9 : .88);
  b.add(taper(cw, ch, cl, kf, kb), glassM, 0, top + ch / 2, cz);
  const rl = cl * (kf + kb) / 2, rz = cz + cl * (kf - kb) / 4;
  b.add(box(cw * .93, .014, rl * .98), body, 0, top + ch + .004, rz);
  for(const sx of [-1, 1]) b.add(box(.012, ch * .92, .018), body, sx * cw * .47 * (o.boxy ? .98 : .97), top + ch * .47, rz);
  const wx = W / 2 - .01, wz = L * .31; wheels(b, [-wx, wx], [wz, -wz], wr);
  if(o.arches) for(const z of [wz, -wz]) for(const x of [-W / 2 - .002, W / 2 + .002]) b.add(box(.006, .03, wr * 2.6), blackP, x, wr + .012, z);
  // front and back
  const zf = L / 2 + .003, yl = y0 + bh * .62;
  if(o.round){ for(const sx of [-1, 1]) for(const k of [0, 1]){ const c = cyl(.016, .016, .006, 10); c.rotateX(Math.PI / 2); b.add(c, headM, sx * (W / 2 - .03 - k * .034), yl, zf); } }
  else for(const sx of [-1, 1]) b.add(box(o.led ? W * .26 : .05, o.led ? .012 : .022, .006), headM, sx * (W / 2 - (o.led ? W * .15 : .04)), yl + (o.led ? .006 : 0), zf);
  for(const sx of [-1, 1]) b.add(box(o.led ? W * .24 : .045, o.led ? .016 : .024, .006), tailM, sx * (W / 2 - (o.led ? W * .14 : .035)), yl + .004, -zf);
  if(o.grille === "chev"){ b.add(box(W * .42, .014, .006), chrome, 0, yl + .004, zf + .001); b.add(box(W * .5, .022, .005), blackP, 0, yl - .016, zf); b.add(box(.026, .01, .008), gold, 0, yl + .004, zf + .003); }
  else if(o.grille === "bars"){ for(const k of [0, 1, 2]) b.add(box(W * .38, .005, .006), chrome, 0, yl - .008 + k * .008, zf + .001); }
  else b.add(box(W * .36, .02, .005), blackP, 0, yl - .004, zf);
  if(o.bumpers){ b.add(box(W + .01, .014, .012), chrome, 0, y0 + .012, zf + .004); b.add(box(W + .01, .014, .012), chrome, 0, y0 + .012, -zf - .004); }
  else { b.add(box(W * .98, .02, .01), blackP, 0, y0 + .008, zf); b.add(box(W * .98, .02, .01), blackP, 0, y0 + .008, -zf); }
  for(const sx of [-1, 1]) b.add(box(.016, .014, .022), body, sx * (W / 2 + .006), top + .02, cz + cl / 2 - .03);
  plates(b, W, y0 + bh * .3, zf + .004, -zf - .004);
  if(o.rails) for(const sx of [-1, 1]) b.add(box(.008, .008, cl * .9), chrome, sx * W * .36, top + ch + .004, cz);
  whole(b, g);
  if(o.taxi){ const t = new THREE.Mesh(box(.07, .022, .03), TAXI()); t.position.set(0, top + ch + .012, cz); g.add(t); }
  return g;
}
let taxiM = null;
const TAXI = () => taxiM || (taxiM = new THREE.MeshStandardMaterial({ map: textTex("TAXI", { w: 128, h: 48, fg: "#1d1f24", bg: "#f2c14e" }), emissive: "#f2c14e", emissiveIntensity: .25 }));

function van(o){ // Damas: one box, sloping nose, glass band, sliding door line
  const g = new THREE.Group(), b = new Batcher(), body = mat(o.col, { r: .35, m: .45 });
  b.add(rbox(.21, .18, .41, .04), body, 0, .118, -.005); b.addM(rbox(.2, .08, .1, .03), body, new THREE.Matrix4().compose(new THREE.Vector3(0, .06, .17), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)));
  b.add(box(.214, .06, .3), glassM, 0, .165, -.04); b.addM(box(.18, .006, .09), glassM, new THREE.Matrix4().compose(new THREE.Vector3(0, .175, .2), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -.7), new THREE.Vector3(1, 1, 1)));
  b.add(box(.004, .14, .006), blackP, -.107, .11, -.02);
  wheels(b, [-.095, .095], [.13, -.13], .034);
  for(const sx of [-1, 1]){ b.add(box(.04, .02, .006), headM, sx * .07, .075, .213); b.add(box(.03, .04, .006), tailM, sx * .09, .1, -.213); }
  b.add(box(.2, .02, .01), blackP, 0, .036, .214); plates(b, .21, .05, .217, -.217);
  whole(b, g); return g;
}
function labo(o){ // Damas pickup: short cab, open bed, sometimes a load of melons
  const g = new THREE.Group(), b = new Batcher(), body = mat(o.col, { r: .35, m: .4 });
  b.add(rbox(.2, .16, .15, .03), body, 0, .11, .13); b.add(box(.204, .06, .1), glassM, 0, .15, .14);
  b.add(box(.2, .02, .27), body, 0, .055, -.07); for(const sx of [-1, 1]) b.add(box(.01, .05, .27), body, sx * .095, .085, -.07); b.add(box(.2, .05, .01), body, 0, .085, -.2);
  if(o.load) for(let i = 0; i < 9; i++) b.add(new THREE.SphereGeometry(.03, 8, 6), mat(i % 3 ? "#d9c25a" : "#3f7a3a"), -.06 + (i % 3) * .06, .09, -.14 + Math.floor(i / 3) * .06);
  wheels(b, [-.09, .09], [.13, -.12], .033); for(const sx of [-1, 1]) b.add(box(.035, .02, .006), headM, sx * .065, .07, .207);
  plates(b, .2, .045, .208, -.206); whole(b, g); return g;
}
function truck(o){ // Isuzu-style light truck: cab-over and a cargo box
  const g = new THREE.Group(), b = new Batcher(), cab = mat(o.col, { r: .35, m: .4 });
  b.add(rbox(.24, .2, .16, .03), cab, 0, .14, .21); b.add(box(.244, .07, .1), glassM, 0, .19, .25); b.add(box(.22, .03, .01), blackP, 0, .08, .292);
  b.add(box(.25, .23, .4), mat("#eef0f2", { r: .6 }), 0, .17, -.08); b.add(box(.26, .03, .42), blackP, 0, .055, -.08);
  wheels(b, [-.11, .11], [.2, -.18], .042); for(const sx of [-1, 1]){ b.add(box(.04, .022, .006), headM, sx * .08, .1, .292); b.add(box(.03, .03, .006), tailM, sx * .1, .08, -.282); }
  plates(b, .24, .06, .293, -.283); whole(b, g); return g;
}
// city buses: low floor, a long glass band, three doors on the right, a roof unit and an orange route sign
const signM = {};
const routeSign = (t, bg = "#111418", fg = "#ffa31a") => signM[t + bg] || (signM[t + bg] = new THREE.MeshStandardMaterial({ map: textTex(t, { w: 256, h: 48, fg, bg }), emissive: fg === "#ffa31a" ? "#ffa31a" : "#000000", emissiveIntensity: fg === "#ffa31a" ? .35 : 0, roughness: .5 }));
function bus(o){
  const g = new THREE.Group(), b = new Batcher(), L = o.school ? .86 : 1.05, W = .29, H = o.school ? .25 : .3;
  const body = mat(o.school ? "#f2b81f" : o.ebus ? "#f4f6f8" : "#f2f2f0", { r: .35, m: .35 }), band = mat(o.school ? "#1d1f24" : o.ebus ? "#1f6fb5" : "#2f8f5a", { r: .4 });
  b.add(rbox(W, H, L, .05), body, 0, .04 + H / 2, 0);
  b.add(box(W + .006, H * .38, L * .84), glassM, 0, .04 + H * .66, -L * .03);
  b.addM(box(W * .92, H * .66, .008), glassM, new THREE.Matrix4().compose(new THREE.Vector3(0, .04 + H * .55, L / 2 + .002), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -.12), new THREE.Vector3(1, 1, 1)));
  b.add(box(W * .7, H * .35, .006), glassM, 0, .04 + H * .66, -L / 2 - .002);
  b.add(box(W + .008, .028, L * .98), band, 0, .04 + H * .2, 0);
  if(o.school){ b.add(box(W + .008, .012, L * .98), band, 0, .04 + H * .45, 0); }
  // doors on the right side (-x): dark glass with a frame
  const doors = o.school ? [L * .38] : [L * .38, 0, -L * .3];
  for(const z of doors){ b.add(box(.006, H * .82, .1), glassM, -W / 2 - .003, .04 + H * .44, z); b.add(box(.007, H * .82, .006), blackP, -W / 2 - .004, .04 + H * .44, z); }
  if(!o.school) b.add(box(W * .6, .045, L * .3), mat("#d9dde2", { r: .5 }), 0, .04 + H + .022, -L * .1);
  if(o.ebus){ b.add(box(W * .7, .03, L * .25), mat("#5a6370", { m: .4 }), 0, .04 + H + .015, L * .18); }
  wheels(b, [-W / 2 + .02, W / 2 - .02], [L * .3, -L * .32], .045);
  for(const sx of [-1, 1]){ b.add(box(.05, .02, .006), headM, sx * (W / 2 - .04), .1, L / 2 + .004); b.add(box(.04, .045, .006), tailM, sx * (W / 2 - .03), .12, -L / 2 - .004); }
  b.add(box(W * .9, .03, .012), blackP, 0, .05, L / 2 + .004);
  whole(b, g);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(W * .82, .045), o.school ? routeSign("MAKTAB", "#1d1f24", "#f2b81f") : routeSign(o.route || "12")); sg.position.set(0, .04 + H * .9, L / 2 + .006); g.add(sg);
  if(o.school) for(const sx of [-1, 1]){ const s = new THREE.Mesh(new THREE.PlaneGeometry(L * .6, .05), routeSign("MAKTAB AVTOBUSI", "#f2b81f", "#1d1f24")); s.position.set(sx * (W / 2 + .006), .04 + H * .32, 0); s.rotation.y = sx * Math.PI / 2; g.add(s); }
  else if(o.ebus) for(const sx of [-1, 1]){ const s = new THREE.Mesh(new THREE.PlaneGeometry(L * .4, .035), routeSign("ELEKTROBUS", "#1f6fb5", "#ffffff")); s.position.set(sx * (W / 2 + .006), .04 + H * .2, -L * .2); s.rotation.y = sx * Math.PI / 2; g.add(s); }
  return g;
}

// the dimensions traffic uses for keeping its distance
export const VDIM = { malibu: [.6, .25], gentra: [.5, .23], cobalt: [.5, .23], nexia: [.48, .22], matiz: [.38, .2], zhiguli: [.46, .21], damas: [.42, .21], labo: [.44, .2], tracker: [.5, .24], taxi: [.5, .23], truck: [.6, .25], bus: [1.05, .3], ebus: [1.05, .3], school: [.86, .3] };
const made = new Map(); // a car of the same model, colour and load is built once
export function makeVehicle(model, r = Math.random(), col){
  let g;
  const c = col || P(COLS[model] || COLS.gentra, r), key = [model, c, model === "labo" ? r > .5 : model === "bus" ? P(["12", "34", "67", "91", "15", "8"], r) : model === "ebus" ? P(["E1", "E3", "E7"], r) : ""].join();
  if(made.has(key)){ g = made.get(key).clone(); g.userData = { model, dim: VDIM[model] || VDIM.gentra }; return g; }
  if(model === "malibu") g = car({ col: c, L: .6, W: .25, bh: .078, cl: .3, ch: .072, cz: -.03, led: true, grille: "chev" });
  else if(model === "gentra") g = car({ col: c, L: .5, W: .23, bh: .08, cl: .27, ch: .078, cz: -.02, grille: "chev" });
  else if(model === "cobalt") g = car({ col: c, L: .5, W: .23, bh: .085, cl: .27, ch: .084, cz: -.01, grille: "chev" });
  else if(model === "taxi") g = car({ col: c, L: .5, W: .23, bh: .085, cl: .27, ch: .084, cz: -.01, grille: "chev", taxi: true });
  else if(model === "nexia") g = car({ col: c, L: .48, W: .22, bh: .076, cl: .25, ch: .076, cz: -.01, grille: "bars" });
  else if(model === "matiz") g = car({ col: c, L: .37, W: .2, bh: .085, cl: .23, ch: .09, cz: -.06, hatch: true });
  else if(model === "zhiguli") g = car({ col: c, L: .46, W: .21, bh: .074, cl: .23, ch: .074, cz: -.02, boxy: true, round: true, bumpers: true, matte: true });
  else if(model === "tracker") g = car({ col: c, L: .5, W: .24, bh: .105, cl: .29, ch: .082, cz: -.02, wr: .045, arches: true, rails: true, grille: "chev", y0: .034 });
  else if(model === "damas") g = van({ col: c });
  else if(model === "labo") g = labo({ col: c, load: r > .5 });
  else if(model === "truck") g = truck({ col: c });
  else if(model === "bus") g = bus({ route: P(["12", "34", "67", "91", "15", "8"], r) });
  else if(model === "ebus") g = bus({ ebus: true, route: P(["E1", "E3", "E7"], r) });
  else if(model === "school") g = bus({ school: true });
  else g = car({ col: c, L: .5, W: .23, bh: .08, cl: .27, ch: .078 });
  g.userData.model = model; g.userData.dim = VDIM[model] || VDIM.gentra;
  g.traverse(m => { if(m.isMesh) m.castShadow = true; }); made.set(key, g.clone());
  return g;
}
// which cars drive where: old Soviet and Daewoo cars on the outskirts, newer Chevrolets in the centre
export function carMix(u, r){
  const T = u > 20 ? [["zhiguli", .28], ["damas", .2], ["labo", .12], ["nexia", .15], ["matiz", .15], ["truck", .05], ["cobalt", .05]]
    : u > 13 ? [["nexia", .18], ["cobalt", .2], ["matiz", .14], ["gentra", .16], ["damas", .1], ["zhiguli", .07], ["taxi", .08], ["labo", .04], ["tracker", .03]]
    : [["gentra", .22], ["cobalt", .16], ["malibu", .14], ["tracker", .16], ["taxi", .12], ["matiz", .08], ["nexia", .08], ["damas", .04]];
  let a = 0; for(const [k, p] of T){ a += p; if(r < a) return k; } return T[0][0];
}
export const carsKept = () => [oneM, TP, taxiM, signM, made]; // yop.js
