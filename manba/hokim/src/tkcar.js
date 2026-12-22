// The player's taxi: a white sedan with tinted glass, a cabin with seats and a wheel, the driver at the wheel
// (the player's own character), a rear seat for passengers and a front seat for delivery bags. Metres; +z is forward,
// +x is the left (driver's) side.
import { THREE, Batcher, rbox, box, cyl, sph, mat, textTex } from "./tkkit.js";
import { personSpec, makePerson, animPerson, setPose } from "./people.js";

const dark = mat("#1c1e22", { r: .6 }), trim = mat("#2a2d33", { r: .5 }), chrome = mat("#d7dce1", { r: .15, m: .95 });
const seatM = mat("#3a3530", { r: .9 }), dashM = mat("#26282c", { r: .7 }), tyre = mat("#0b0b0d", { r: .85 }), rim = mat("#b8bec6", { r: .3, m: .8 });
const glass = new THREE.MeshStandardMaterial({ color: "#1f2f3a", roughness: .06, metalness: .4, transparent: true, opacity: .62, depthWrite: false });
const checker = (() => { const c = document.createElement("canvas"); c.width = 256; c.height = 32; const x = c.getContext("2d"); for(let i = 0; i < 16; i++) for(let j = 0; j < 2; j++){ x.fillStyle = (i + j) % 2 ? "#111" : "#f2c14e"; x.fillRect(i * 16, j * 16, 16, 16); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: .5 }); })();

function taper(W, H, D, kf, kb){
  const g = new THREE.BoxGeometry(W, H, D, 1, 1, 1), p = g.attributes.position;
  for(let i = 0; i < p.count; i++) if(p.getY(i) > 0){ const z = p.getZ(i); p.setZ(i, z > 0 ? z * kf : z * kb); p.setX(i, p.getX(i) * .9); }
  g.computeVertexNormals(); return g;
}

export const DRIVERS = {
  m: { seed: 21, female: false, age: "adult", skin: "#e0ac83", hair: "#2b211b", shirt: "#2f6f8f", pants: "#2f3542", hat: "none", eye: "#4a2c17", moustache: false, beard: false, dress: "shirt" },
  f: { seed: 22, female: true, age: "adult", skin: "#efc9a8", hair: "#3b2414", shirt: "#c0504d", pants: "#2f3542", hat: "none", scarf: null, eye: "#4a2c17", dress: "modern" }
};

// opts.look: "taxi" (default), "ypx" (patrol car with a light bar) or "civil" with opts.color
export function createCar(scene, driverSpec, opts = {}){
  const look = opts.look || "taxi", body = mat(look === "civil" ? opts.color || "#c9ced4" : "#f3f3f1", { r: .25, m: .55 });
  const g = new THREE.Group(); scene.add(g);
  const B = new Batcher();
  // body: a side profile (z forward, y up) pushed out across the width, with rounded edges and wheel arches
  const prof = (pts, arches) => { const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); for(const [z, y, a] of pts.slice(1)){ if(a === "arch"){ const r = .37, dx = Math.sqrt(r * r - .03 * .03); sh.lineTo(z - dx, .28); sh.absarc(z, .31, r, Math.PI - .08, .08, true); sh.lineTo(z + dx, .28); } else sh.lineTo(z, y); } sh.closePath(); return sh; };
  const sideways = (sh, W, bev, tumble = 0, bs = bev) => {
    const geo = new THREE.ExtrudeGeometry(sh, { depth: W - 2 * bev, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bs, bevelSegments: 3, curveSegments: 10 });
    geo.rotateY(-Math.PI / 2); geo.translate((W - 2 * bev) / 2, 0, 0);
    if(tumble){ const p = geo.attributes.position; for(let i = 0; i < p.count; i++){ const y = p.getY(i); p.setX(i, p.getX(i) * (1 - Math.max(0, y - 1) * tumble)); } }
    geo.computeVertexNormals(); return geo;
  };
  const lower = prof([[-2.2, .3], [-1.31, 0, "arch"], [1.31, 0, "arch"], [2.2, .3], [2.27, .42], [2.29, .62], [2.22, .79], [1.75, .89], [1.06, .99], [-1.5, 1.01], [-1.98, 1.0], [-2.2, .95], [-2.28, .78], [-2.28, .45]]);
  { const m = new THREE.Mesh(sideways(lower, 1.76, .09, 0, .03), body); g.add(m); }
  // greenhouse: tinted glass all round, a roof and pillars in body colour, leaning in towards the top
  const glassSh = prof([[1.07, .985], [.42, 1.45], [-.92, 1.47], [-1.5, 1.0]]);
  const cab = new THREE.Mesh(sideways(glassSh, 1.46, .05, .42), glass); cab.renderOrder = 2; g.add(cab);
  const roofSh = prof([[.47, 1.43], [.38, 1.5], [-.93, 1.52], [-1.02, 1.43]]);
  { const m = new THREE.Mesh(sideways(roofSh, 1.44, .05, .42), body); g.add(m); }
  for(const sx of [-1, 1]){
    const pil = (pts, t) => { const sh = prof(pts); const geo = new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: false }); geo.rotateY(-Math.PI / 2); const p = geo.attributes.position; for(let i = 0; i < p.count; i++){ const y = p.getY(i), k = 1 - Math.max(0, y - 1) * .42; p.setX(i, (p.getX(i) * (sx > 0 ? -1 : 1) + .735) * sx * k); } geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, body)); };
    pil([[1.07, .985], [.42, 1.45], [.34, 1.45], [.96, .985]], .03);            // A pillar
    pil([[-.2, 1.0], [-.2, 1.46], [-.34, 1.46], [-.34, 1.0]], .03);              // B pillar
    pil([[-.86, 1.0], [-.82, 1.47], [-.94, 1.47], [-1.5, 1.0]], .03);           // C pillar, wide like a saloon's
    B.add(box(.025, .04, 2.5), dark, sx * .745, 1.005, -.22);                     // window seal along the waist
  }
  B.add(box(.8, .17, .03), dark, 0, .63, 2.32); // grille
  B.add(box(.46, .04, .035), chrome, 0, .69, 2.335);
  B.add(box(1.66, .15, .1), trim, 0, .4, 2.28); B.add(box(1.66, .15, .1), trim, 0, .42, -2.3); // bumper strips
  for(const sx of [-1, 1]){
    B.add(box(.03, .56, .012), dark, sx * .9, .67, .2); B.add(box(.03, .56, .012), dark, sx * .9, .67, -.95); // door lines
    B.add(box(.1, .07, .1), dark, sx * .95, 1.04, .9); B.add(box(.07, .11, .17), body, sx * .99, 1.06, .9); // mirrors
    B.add(box(.04, .03, .14), chrome, sx * .905, .87, -.3); B.add(box(.04, .03, .14), chrome, sx * .905, .87, .9); // handles
  }
  // plates: 01 is the Tashkent code
  const plateT = textTex(opts.plate || "01 T 777 AA", { w: 256, h: 56, fg: "#111", bg: "#ffffff", border: "#111" });
  const plateM = new THREE.MeshStandardMaterial({ map: plateT, roughness: .5 });
  for(const [z, y, ry] of [[2.335, .5, 0], [-2.355, .6, Math.PI]]){ const p = new THREE.Mesh(new THREE.PlaneGeometry(.52, .12), plateM); p.position.set(0, y, z); p.rotation.y = ry; g.add(p); }
  let tm = null, bar = null;
  if(look === "taxi"){
  // checker stripe on both sides and the roof sign
  for(const sx of [-1, 1]){ const s = new THREE.Mesh(new THREE.PlaneGeometry(2.3, .13), checker); s.position.set(sx * .905, .74, -.38); s.rotation.y = sx * Math.PI / 2; g.add(s); }
  B.add(rbox(.46, .13, .17, .03), mat("#f2c14e", { r: .5 }), 0, 1.6, -.3);
  const tt = textTex("TAXI", { w: 256, h: 72, fg: "#111", bg: "#f2c14e" });  tm = new THREE.MeshStandardMaterial({ map: tt, roughness: .5, emissive: "#ffffff", emissiveMap: tt, emissiveIntensity: .1 });
  for(const [z, ry] of [[-.087, Math.PI], [.087, 0]]){ const s = new THREE.Mesh(new THREE.PlaneGeometry(.42, .11), tm); s.position.set(0, 1.6, -.3 + z); s.rotation.y = ry; g.add(s); }
  } else if(look === "ypx"){
    // white with a navy band along the sides, the service's letters, a light bar on the roof
    const navy = mat("#16264a", { r: .4, m: .2 }), lime = mat("#c9e265", { r: .5 });
    for(const sx of [-1, 1]){
      B.add(box(.012, .2, 3.5), navy, sx * .902, .72, -.02); B.add(box(.013, .035, 3.5), lime, sx * .903, .6, -.02);
      const s = new THREE.Mesh(new THREE.PlaneGeometry(.95, .19), new THREE.MeshStandardMaterial({ map: textTex("YPX", { w: 320, h: 64, fg: "#ffffff", bg: "#16264a" }), roughness: .5 })); s.position.set(sx * .912, .72, -.38); s.rotation.y = sx * Math.PI / 2; g.add(s);
    }
    const hd = new THREE.Mesh(new THREE.PlaneGeometry(.8, .2), new THREE.MeshStandardMaterial({ map: textTex("YPX", { w: 320, h: 80, fg: "#16264a", bg: "#f3f3f1" }), roughness: .4 })); hd.rotation.x = -Math.PI / 2 + .144; hd.position.set(0, .958, 1.5); g.add(hd);
    B.add(box(1.02, .05, .2), dark, 0, 1.55, -.28);
    const mk = c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .15, roughness: .25 });
    bar = [mk("#e0282a"), mk("#2a55ff")]; bar.forEach((m, k) => { const l = new THREE.Mesh(rbox(.46, .11, .19, .04), m); l.position.set(k ? -.27 : .27, 1.62, -.28); g.add(l); });
    const pl = new THREE.PointLight("#5a7cff", 0, 16, 1.6); pl.position.set(0, 2, -.28); g.add(pl); bar.light = pl;
  }
  // interior: floor, dashboard, seats, wheel
  B.add(box(1.5, .05, 3.2), dark, 0, .33, -.1);
  B.add(rbox(1.5, .26, .5, .08), dashM, 0, .88, .8); B.add(box(1.36, .03, .2), trim, 0, 1.0, .86);
  for(const sx of [-1, 1]){ B.add(rbox(.5, .14, .52, .05), seatM, sx * .37, .45, .1); B.add(rbox(.5, .62, .14, .05), seatM, sx * .37, .78, -.2); B.add(rbox(.3, .16, .1, .04), seatM, sx * .37, 1.17, -.22); }
  B.add(rbox(1.4, .14, .55, .05), seatM, 0, .45, -.85); B.add(rbox(1.4, .6, .14, .05), seatM, 0, .77, -1.15);
  B.build(g);
  const wheel = new THREE.Group(); wheel.position.set(.37, .96, .58); wheel.rotation.x = -1.05; g.add(wheel);
  const rimW = new THREE.Mesh(new THREE.TorusGeometry(.17, .022, 8, 24), dark); wheel.add(rimW);
  const hub = new THREE.Mesh(cyl(.05, .05, .04, 10).rotateX(Math.PI / 2), trim); wheel.add(hub);
  for(const a of [0, 2.1, 4.2]){ const sp = new THREE.Mesh(box(.02, .16, .015), trim); sp.position.set(Math.sin(a) * .08, Math.cos(a) * .08, 0); sp.rotation.z = -a; wheel.add(sp); }
  const col = new THREE.Mesh(cyl(.03, .03, .3), trim); col.position.set(.37, .9, .72); col.rotation.x = -1.05 + Math.PI / 2; g.add(col);
  // lights
  const headM = new THREE.MeshStandardMaterial({ color: "#fffbe8", emissive: "#fff6c8", emissiveIntensity: .5, roughness: .2 });
  const tailM = new THREE.MeshStandardMaterial({ color: "#8a1a14", emissive: "#ff2a1a", emissiveIntensity: .4, roughness: .3 });
  for(const sx of [-1, 1]){
    const h = new THREE.Mesh(box(.4, .13, .06), headM); h.position.set(sx * .58, .76, 2.29); h.rotation.y = sx * -.12; g.add(h);
    const t = new THREE.Mesh(box(.36, .14, .06), tailM); t.position.set(sx * .6, .82, -2.3); g.add(t);
  }
  // wheels: steer the front pair, spin all
  const wheels = [];
  for(const [x, z, front] of [[.78, 1.31, 1], [-.78, 1.31, 1], [.78, -1.31, 0], [-.78, -1.31, 0]]){
    const pivot = new THREE.Group(); pivot.position.set(x, .31, z); g.add(pivot);
    const spin = new THREE.Group(); pivot.add(spin);
    const t = new THREE.Mesh(cyl(.31, .31, .21, 18).rotateZ(Math.PI / 2), tyre); spin.add(t);
    const r = new THREE.Mesh(cyl(.19, .19, .215, 12).rotateZ(Math.PI / 2), rim); spin.add(r);
    const cap = new THREE.Mesh(cyl(.07, .07, .22, 8).rotateZ(Math.PI / 2), dark); spin.add(cap);
    wheels.push({ pivot, spin, front });
  }
  // the driver's door swings out on a front hinge
  const door = new THREE.Group(); door.position.set(.85, .34, .62); g.add(door);
  const dp = new THREE.Mesh(box(.04, .58, 1.08), body); dp.position.set(0, .28, -.54); door.add(dp);
  const dw = new THREE.Mesh(box(.02, .42, .9), glass); dw.position.set(-.01, .84, -.5); dw.renderOrder = 2; door.add(dw);
  dw.visible = false;
  // the driver
  const S = .8;
  let spec = personSpec(driverSpec.seed || 21, driverSpec);
  let driver = makePerson(spec, "calm"); driver.scale.setScalar(S); setPose(driver, "sit"); driver.position.set(.37, .23, -.02); g.add(driver);
  // a copy that stands up when the driver gets out (refuelling, carrying a bag)
  let walker = makePerson(spec, "calm"); walker.scale.setScalar(.86); walker.visible = false; if(look !== "civil") scene.add(walker);
  function setDriver(sp){
    g.remove(driver); scene.remove(walker);
    spec = personSpec(sp.seed || 21, sp);
    driver = makePerson(spec, "calm"); driver.scale.setScalar(S); setPose(driver, "sit"); driver.position.set(.37, .23, -.02); g.add(driver);
    walker = makePerson(spec, "calm"); walker.scale.setScalar(.86); walker.visible = false; scene.add(walker);
    api.driver = driver; api.walker = walker;
  }
  // passenger on the right rear seat, a bag on the front passenger seat
  let pax = null;
  const bag = new THREE.Group(); bag.position.set(-.37, .52, .14); bag.visible = false; g.add(bag);
  { const bb = new THREE.Mesh(rbox(.38, .34, .3, .04), mat("#f2c14e", { r: .7 })); bb.position.y = .17; bag.add(bb); const st = new THREE.Mesh(box(.39, .05, .31), mat("#1c1e22")); st.position.y = .26; bag.add(st); }
  // headlights at night
  const spot = new THREE.SpotLight("#fff2d0", 0, 46, .55, .5, 1.2); spot.position.set(0, .8, 2.1); const tgt = new THREE.Object3D(); tgt.position.set(0, 0, 14); spot.target = tgt; if(look !== "civil"){ g.add(spot); g.add(tgt); }
  g.traverse(m => { if(m.isMesh && m.material !== glass){ m.geometry.computeBoundingSphere(); m.castShadow = m.geometry.boundingSphere.radius > .45; } /* small parts throw no visible shadow */ });

  let steerA = 0, roll = 0;
  const api = {
    // the light bar: two quick red flashes, then two blue ones
    setBar(on, t){ if(!bar) return; const q = t * 2.2 % 1, k = q < .5 ? 0 : 1, f = on && (q * 2 % 1) * 5 % 2 < 1.1 ? 1 : 0; bar.forEach((m, j) => m.emissiveIntensity = on ? (j === k ? f * 5 : .15) : .15); bar.light.intensity = on ? f * 14 : 0; bar.light.color.set(k ? "#3a66ff" : "#ff3a3a"); },
    group: g, driver, walker, door, wheel, bag, spot,
    setSteer(a){ steerA = a; for(const w of wheels) if(w.front) w.pivot.rotation.y = a * .5; wheel.rotation.z = -a * 2.2; },
    roll(dist){ roll += dist / .31; for(const w of wheels) w.spin.rotation.x = roll; },
    setBrake(on){ tailM.emissiveIntensity = on ? 2.4 : .4; },
    setNight(k){ headM.emissiveIntensity = .5 + k * 2.5; spot.intensity = opts.lamps === false ? 0 : k * 60; if(tm) tm.emissiveIntensity = .1 + k * 1.2; },
    setDoor(u){ door.rotation.y = -1.1 * u; },
    setGlass(on){ cab.visible = on; }, // the windows are wound down for a talk
    setDriverVisible(on){ driver.visible = on; },
    seatPassenger(sp){ if(pax) g.remove(pax); pax = makePerson(personSpec(sp.seed, sp), "happy"); pax.scale.setScalar(S); setPose(pax, "sit"); pax.position.set(-.38, .1, -.88); g.add(pax); return pax; },
    clearPassenger(){ if(pax){ g.remove(pax); pax = null; } },
    get pax(){ return pax; },
    setDriver,
    // per-frame: breathing, hands on the wheel, glancing at the passenger
    anim(t, dt, o = {}){
      animPerson(driver, t, dt);
      const u = driver.userData, A = u.arms;
      if(!o.free) for(const k of [0, 1]){ A[k].sh.rotation.x = -1.18; A[k].el.rotation.x = -.45; A[k].sh.rotation.z = (k ? -1 : 1) * (.28 - steerA * .35 * (k ? -1 : 1)); }
      if(!o.free || o.look) u.head.rotation.y = o.look || Math.sin(t * .4) * .08;
      if(pax){ animPerson(pax, t, dt); }
    },
    // world position of a point given in car space
    world(x, y, z){ return new THREE.Vector3(x, y, z).applyMatrix4(g.matrixWorld); },
    dispose(){ scene.remove(g); scene.remove(walker); }
  };
  return api;
}
