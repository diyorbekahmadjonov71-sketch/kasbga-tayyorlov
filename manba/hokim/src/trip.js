// The minister's trips to the regions: a flight over the map of Uzbekistan, landing at the region's airport,
// the place with the problem (hospital, school, canal, mine...), and the flight back.
import { THREE, Batcher, mat, rbox, box, cyl, sph, cone, flagTex, rng, ease } from "./kit.js";
import { personSpec, makePerson, animPerson, setMood, setTalking } from "./people.js";
import UZ0 from "./uzmap.json";
import { makeJet, buildAirport, landingPose, takeoffPose, LAND_ROLL_END, TAKEOFF_END, TO_ROT_X, GEAR_H, MAIN_Z, SILL, STAND, TD } from "./airport.js";
const UZ = typeof UZ0 === "string" ? JSON.parse(UZ0) : UZ0;

const FONT = "Rubik, Inter, system-ui, sans-serif";
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const OK = "ʻ", fixA = t => t.replace(/([oOgG])'/g, "$1" + OK).replace(/'/g, "ʼ");
function canvasTex(w, h, draw){ const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); if(draw) draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t; }
// regional centres (approximate coordinates) and what the land around looks like
export const REGIONS = {
  toshkent: { n: "Toshkent", city: "Toshkent", lon: 69.28, lat: 41.31, land: "city" },
  qoraqalpogiston: { n: "Qoraqalpog'iston Respublikasi", city: "Nukus", lon: 59.60, lat: 42.46, land: "desert" },
  xorazm: { n: "Xorazm viloyati", city: "Urganch", lon: 60.63, lat: 41.55, land: "fields", mark: "minaret" },
  buxoro: { n: "Buxoro viloyati", city: "Buxoro", lon: 64.42, lat: 39.77, land: "desert", mark: "dome" },
  navoiy: { n: "Navoiy viloyati", city: "Navoiy", lon: 65.37, lat: 40.10, land: "desert" },
  samarqand: { n: "Samarqand viloyati", city: "Samarqand", lon: 66.96, lat: 39.65, land: "fields", mark: "dome" },
  qashqadaryo: { n: "Qashqadaryo viloyati", city: "Qarshi", lon: 65.79, lat: 38.86, land: "steppe" },
  surxondaryo: { n: "Surxondaryo viloyati", city: "Termiz", lon: 67.28, lat: 37.22, land: "steppe", mark: "mount" },
  jizzax: { n: "Jizzax viloyati", city: "Jizzax", lon: 67.84, lat: 40.12, land: "steppe", mark: "mount" },
  sirdaryo: { n: "Sirdaryo viloyati", city: "Guliston", lon: 68.78, lat: 40.49, land: "fields" },
  toshkent_v: { n: "Toshkent viloyati", city: "Nurafshon", lon: 69.36, lat: 41.04, land: "fields", mark: "mount" },
  namangan: { n: "Namangan viloyati", city: "Namangan", lon: 71.67, lat: 41.00, land: "fields", mark: "mount" },
  andijon: { n: "Andijon viloyati", city: "Andijon", lon: 72.34, lat: 40.78, land: "fields", mark: "mount" },
  fargona: { n: "Farg'ona viloyati", city: "Farg'ona", lon: 71.79, lat: 40.38, land: "fields", mark: "mount" }
};
const geo = (lon, lat) => [(lon - 65) * 7.684, (41.5 - lat) * 10]; // map units: 146 x 100 for lon 55.5–74.5, lat 36.5–46.5

export function createTrip(W, opts = {}){
  const T = opts.T || (s => s); // the names on the map in the language of the game; the signs of the airport and the houses stay Uzbek
  const { renderer } = W;
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#9fcbe6"); scene.fog = new THREE.Fog("#9fcbe6", 140, 320);
  const camera = new THREE.PerspectiveCamera(40, 1, .1, 600);
  const hemi = new THREE.HemisphereLight("#ffffff", "#8a7f6a", 1.25); scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff3dc", 2.1); sun.position.set(-30, 60, 40); scene.add(sun); scene.add(sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 140 });
  const ME = "hokim";

  // ---------- the map ----------
  const mapTex = canvasTex(2048, 1400, (x, w, h) => {
    const P = ([lon, lat]) => [(lon - 55.5) / 19 * w, (46.5 - lat) / 10 * h];
    x.fillStyle = "#d9d3c4"; x.fillRect(0, 0, w, h);
    const ring = (r, fill, stroke, lw) => { x.beginPath(); r.forEach((p, i) => { const [a, b] = P(p); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath(); if(fill){ x.fillStyle = fill; x.fill(); } if(stroke){ x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };
    for(const k of ["kz", "tm", "tj", "kg", "af"]) for(const r of UZ[k] || []) ring(r, "#cfc8b6", "rgba(120,110,90,.55)", 2);
    for(const r of UZ.uz) ring(r, "#e8e0c0", null);
    // relief: the eastern mountains and the Fergana valley, the western desert
    const g1 = x.createRadialGradient(...P([71.3, 41.2]), 20, ...P([71.3, 41.2]), 260); g1.addColorStop(0, "rgba(120,170,90,.55)"); g1.addColorStop(1, "rgba(120,170,90,0)");
    const g2 = x.createRadialGradient(...P([61.5, 42.6]), 30, ...P([61.5, 42.6]), 420); g2.addColorStop(0, "rgba(230,200,140,.6)"); g2.addColorStop(1, "rgba(230,200,140,0)");
    x.save(); x.beginPath(); for(const r of UZ.uz){ r.forEach((p, i) => { const [a, b] = P(p); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath(); } x.clip();
    x.fillStyle = g2; x.fillRect(0, 0, w, h); x.fillStyle = g1; x.fillRect(0, 0, w, h);
    // rivers (schematic): Amu Darya and Syr Darya
    x.strokeStyle = "rgba(70,140,200,.75)"; x.lineWidth = 6; x.lineCap = "round";
    const line = pts => { x.beginPath(); pts.forEach((p, i) => { const [a, b] = P(p); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.stroke(); };
    line([[67.3, 37.2], [65.9, 37.9], [64.3, 39.2], [62.5, 40.5], [61.0, 41.6], [60.0, 42.5], [59.0, 43.6]]);
    line([[71.6, 40.95], [70.2, 40.4], [69.0, 40.6], [68.6, 40.9], [68.2, 41.4]]);
    x.restore();
    for(const r of UZ.uz) ring(r, null, "#2f6f6a", 6);
    // the capitals of the regions
    for(const k in REGIONS){
      const R = REGIONS[k]; if(k === "toshkent_v") continue; const [a, b] = P([R.lon, R.lat]);
      x.fillStyle = k === "toshkent" ? "#c0392b" : "#1d3a6b"; x.beginPath(); x.arc(a, b, k === "toshkent" ? 13 : 9, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = 3; x.stroke();
      x.fillStyle = "#1a2a33"; x.font = `700 ${k === "toshkent" ? 34 : 28}px ${FONT}`; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(T(R.city), a + 16, b - 2);
    }
    x.fillStyle = "rgba(40,60,70,.55)"; x.font = `800 64px ${FONT}`; x.textAlign = "center"; x.fillText(T("O" + OK + "ZBEKISTON"), ...P([64.8, 42.3]));
  });
  const world = new THREE.Group(); scene.add(world);
  const mapM = new THREE.Mesh(new THREE.PlaneGeometry(146, 100), new THREE.MeshStandardMaterial({ map: mapTex, roughness: 1 })); mapM.rotation.x = -Math.PI / 2; world.add(mapM);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), mat("#cfc8b6", { r: 1 })); under.rotation.x = -Math.PI / 2; under.position.y = -.05; world.add(under);
  // clouds
  const clouds = []; const cm = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, transparent: true, opacity: .85 });
  const RC = rng(5); for(let i = 0; i < 22; i++){ const g = new THREE.Group(); for(let k = 0; k < 4; k++){ const s = new THREE.Mesh(sph(1.4 + RC() * 1.2, 10, 8), cm); s.position.set(k * 1.5 - 2, RC() * .6, RC() * 1.2); g.add(s); } g.position.set(-70 + RC() * 140, 6 + RC() * 3.5, -45 + RC() * 90); world.add(g); clouds.push(g); }

  // ---------- the plane ----------
  const plane = makeJet(); world.add(plane); plane.scale.setScalar(.2); plane.userData.gear.visible = false; plane.rotation.order = "XYZ";
  const dots = new THREE.InstancedMesh(new THREE.CylinderGeometry(.18, .18, .02, 8), mat("#ffffff", { e: "#ffffff", ei: .4 }), 80); dots.count = 0; world.add(dots);

  // ---------- airport (real size, see airport.js) and the place, far from the map ----------
  const AIR = v3(0, 0, 9000), SITE = v3(400, 0, 0);
  const air = new THREE.Group(); air.position.copy(AIR); scene.add(air);
  const AP = buildAirport(air);
  const jet = makeJet(); air.add(jet); jet.visible = false;
  const JD = jet.userData;
  const site = new THREE.Group(); site.position.copy(SITE); scene.add(site);
  const actors = {}; let retinue = [], me = null, meSpec0 = null;
  const people = new THREE.Group(); scene.add(people);
  function mk(spec, mood = "calm", shadow = true){ const p = makePerson(personSpec(spec.seed || 1, spec), mood); p.traverse(m => { if(m.isMesh) m.castShadow = shadow; }); people.add(p); return p; }
  const SIGN = (txt, bg, fg = "#fff") => canvasTex(1024, 192, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.textAlign = "center"; x.textBaseline = "middle"; let fs = 70; x.font = `800 ${fs}px ${FONT}`; while(x.measureText(txt).width > w - 50 && fs > 30){ fs -= 2; x.font = `800 ${fs}px ${FONT}`; } x.fillText(txt, w / 2, h / 2); });
  const M0 = v3(0, 0, 0); // meeting point on the site (local)
  function building(g, w, h, d, col, x, z, sign, signBg){
    const st = new Batcher(); st.add(box(w, h, d), mat(col, { r: .8 }), x, h / 2, z); st.add(box(w + .3, .3, d + .3), mat("#8a7f72"), x, h + .15, z);
    for(let fx = -w / 2 + 1; fx < w / 2 - .5; fx += 1.4) for(let fy = 1; fy < h - .6; fy += 1.3) st.add(box(.8, .8, .05), mat("#7fa9c2", { r: .2 }), x + fx + .2, fy, z + d / 2 + .03);
    st.add(box(1.4, 2, .06), mat("#5a3a22"), x, 1, z + d / 2 + .04); st.build(g);
    if(sign){ const s = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w - .5, 7), 1.0), new THREE.MeshStandardMaterial({ map: SIGN(fixA(sign), signBg || "#1d3a6b"), roughness: .5 })); s.position.set(x, h - .45, z + d / 2 + .06); g.add(s); }
  }
  function landmark(g, kind){
    const st = new Batcher();
    if(kind === "dome"){ st.add(box(7, 6, 4), mat("#d9c7a3"), -9, 3, -22); st.add(box(3.6, 5, .3), mat("#2f7fb5"), -9, 3.4, -19.9); const d = new THREE.Mesh(sph(2.6, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat("#2fa7c4", { r: .4 })); d.position.set(-9, 6, -22); d.scale.y = 1.25; g.add(d); for(const x of [-13.5, -4.5]){ st.add(cyl(.55, .7, 11, 12), mat("#d9c7a3"), x, 5.5, -21); st.add(cyl(.75, .75, .6, 12), mat("#2f7fb5"), x, 10.6, -21); } }
    if(kind === "minaret"){ st.add(cyl(2.2, 3.0, 9, 20), mat("#2fa7c4", { r: .4 }), -10, 4.5, -22); st.add(cyl(2.4, 2.4, .6, 20), mat("#d9c7a3"), -10, 9.2, -22); st.add(box(14, 4, 3), mat("#c9b08a"), 4, 2, -24); }
    if(kind === "mount"){ for(let i = 0; i < 6; i++){ const m = new THREE.Mesh(cone(9 + (i % 3) * 3, 10 + (i % 2) * 5, 6), mat(i % 2 ? "#8b8f7a" : "#9a9a88", { flat: true })); m.position.set(-30 + i * 12, 4, -42 - (i % 2) * 6); g.add(m); const cap = new THREE.Mesh(cone(3, 3, 6), mat("#f4f6f8", { flat: true })); cap.position.set(m.position.x, m.position.y + (10 + (i % 2) * 5) / 2 - 1.4, m.position.z); g.add(cap); } }
    st.build(g);
  }
  const VENUE = {
    shifoxona: g => { building(g, 12, 6, 6, "#f1efe9", 0, -8, "SHIFOXONA", "#c0392b"); },
    maktab: g => { building(g, 14, 5, 6, "#f0d9b5", 0, -8, "MAKTAB", "#0f7c74"); const st = new Batcher(); for(let i = -6; i <= 6; i += 2) st.add(box(.1, 1, .1), mat("#6b8e23"), i, .5, -4.5); st.build(g); },
    zavod: g => { building(g, 16, 6, 7, "#cfd4d8", 0, -9, "ZAVOD", "#34495e"); const st = new Batcher(); st.add(cyl(.6, .8, 12, 12), mat("#9a6a4a"), 9, 6, -10); st.add(box(4, 3, 4), mat("#b0b7bd"), -10, 1.5, -6); st.build(g); },
    kon: g => { const st = new Batcher(); for(let i = 0; i < 4; i++) st.add(cone(5 - i, 3, 8), mat(i % 2 ? "#b39c7a" : "#a68e6b", { flat: true }), -8 + i * 5, 1.5, -12); st.add(box(14, .3, 1), mat("#5b5f66"), 3, 2, -6); for(let x = -3; x <= 9; x += 3) st.add(box(.2, 2, .2), mat("#5b5f66"), x, 1, -6); st.add(box(4, 2.5, 3), mat("#e0a030"), 10, 1.2, -9); st.build(g); building(g, 8, 4, 5, "#d8d2c4", -12, -6, "KON BOSHQARMASI", "#7a5410"); },
    kanal: g => { const w = new THREE.Mesh(new THREE.PlaneGeometry(60, 4), mat("#5fa3c8", { r: .15 })); w.rotation.x = -Math.PI / 2; w.position.set(0, .03, -7); g.add(w); building(g, 6, 4, 5, "#d8d2c4", 8, -12, "NASOS STANSIYASI", "#2a8fb5"); const st = new Batcher(); for(let x = -24; x < 24; x += 3) st.add(box(2.4, .3, 1.6), mat("#7da55a"), x, .15, -3.5); st.build(g); },
    bozor: g => { const st = new Batcher(); const C = ["#e0483e", "#2f8fc4", "#3fa36b", "#f2c14e"]; for(let i = 0; i < 6; i++){ st.add(box(2.6, .9, 1.6), mat("#c9a77a"), -8 + i * 3.2, .45, -7); st.add(box(2.9, .12, 2), mat(C[i % 4]), -8 + i * 3.2, 2.3, -7); for(const sx of [-1.3, 1.3]) st.add(box(.08, 2.3, .08), mat("#5b5f66"), -8 + i * 3.2 + sx, 1.15, -6.2); } st.build(g); building(g, 10, 4, 5, "#e9e2d4", 0, -14, "SAVDO MARKAZI", "#c46a1a"); },
    qurilish: g => { const st = new Batcher(); for(let fy = 0; fy < 4; fy++) for(let fx = -2; fx <= 2; fx++) st.add(box(.25, 2.4, .25), mat("#9aa3ad"), fx * 2.4, fy * 2.6 + 1.2, -9); for(let fy = 1; fy <= 4; fy++) st.add(box(10, .25, 5), mat("#b8b8b0"), 0, fy * 2.6, -9); st.add(box(.6, 18, .6), mat("#e0a030"), 9, 9, -10); st.add(box(14, .5, .5), mat("#e0a030"), 6, 17.8, -10); st.build(g); },
    mahalla: g => { for(let i = 0; i < 4; i++) building(g, 5, 3, 4, ["#e8d8bd", "#f0e6d2", "#d9c7a3", "#ead9b9"][i], -10 + i * 6.5, -9, i === 1 ? "MAHALLA GUZARI" : null, "#0f7c74"); }
  };
  const LAND = { desert: "#d8c08c", steppe: "#b7b07a", fields: "#8fae62", city: "#9a9a8a" };
  function buildSite(rk, joy){
    site.clear(); const R = REGIONS[rk] || REGIONS.samarqand;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), mat(LAND[R.land] || "#9fb070", { r: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; site.add(ground);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(160, 5), mat("#55595f", { r: .9 })); road.rotation.x = -Math.PI / 2; road.position.set(0, .02, 6); road.receiveShadow = true; site.add(road);
    if(R.land === "fields" || R.land === "steppe"){ const st = new Batcher(); const r = rng(rk.length * 7); for(let i = 0; i < 40; i++){ const x = -60 + r() * 120, z = -40 + r() * 30; if(Math.abs(x) < 16 && z > -16) continue; st.add(cyl(.12, .14, 1.4, 6), mat("#6b4f35"), x, .7, z); st.add(sph(1.1, 8, 6), mat(R.land === "fields" ? "#4f8f3f" : "#7a8a4a"), x, 2.0, z); } st.build(site); }
    if(R.land === "desert"){ const r = rng(rk.length * 3); for(let i = 0; i < 12; i++){ const d = new THREE.Mesh(sph(6 + r() * 6, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat("#d2b67c", { flat: true })); d.scale.y = .22; d.position.set(-60 + r() * 120, 0, -30 - r() * 30); site.add(d); } }
    if(R.mark) landmark(site, R.mark);
    (VENUE[joy] || VENUE.mahalla)(site);
    // service cars at the kerb
    const st = new Batcher(); for(let i = 0; i < 3; i++){ st.add(rbox(1.9, .7, .9, .1), mat("#16181c", { r: .3 }), 8 + i * 2.4, .45, 6.3); st.add(rbox(1.1, .45, .8, .1), mat("#16181c", { r: .3 }), 8 + i * 2.4, 1.0, 6.3); } st.build(site);
    site.traverse(m => { if(m.isMesh){ m.castShadow = true; m.receiveShadow = true; } });
  }

  // ---------- people on the site ----------
  const tmp = v3(), tmp2 = v3();
  const W0 = () => SITE.clone().add(M0);
  function setMe(spec){ meSpec0 = spec; if(me) people.remove(me); me = mk(spec); actors[ME] = { id: ME, p: me, state: "idle" }; me.visible = false; }
  function setRetinue(list){ for(const r of retinue){ people.remove(r.p); delete actors[r.id]; } retinue = list.map((x, i) => { const p = mk(x.spec); p.visible = false; const a = { id: x.id, p, follow: true, state: "follow", slot: i }; actors[x.id] = a; return a; }); }
  // the assistants keep a step behind the minister: two in the first row, two in the second
  let heading = Math.PI / 2;
  function slotOf(i, out){ const f = tmp3.set(Math.sin(heading), 0, Math.cos(heading)), row = Math.floor(i / 2), col = i % 2 ? 1 : -1; return out.copy(me.position).addScaledVector(f, -(1.0 + row * .8)).add(tmp4.set(f.z, 0, -f.x).multiplyScalar(col * (.48 + row * .08))); }
  const tmp3 = v3(), tmp4 = v3(), tmp5 = v3();
  function standGroup(base, ry){
    me.visible = true; me.position.copy(base); me.rotation.y = ry; me.userData.anim = "idle"; heading = ry;
    retinue.forEach((r, i) => { r.p.visible = true; slotOf(i, r.p.position); r.p.rotation.y = ry; r.p.userData.anim = "idle"; r.state = "follow"; });
  }
  const crowd = [];
  function setCrowd(n, mood){
    crowd.forEach(p => people.remove(p)); crowd.length = 0; const r = rng(n * 13 + 7);
    for(let i = 0; i < n; i++){ const p = mk({ seed: 3000 + Math.floor(r() * 9999) }, mood || "calm", false); const a = .6 + r() * 1.9, d = 3.4 + r() * 1.6; p.position.copy(W0()).add(v3(Math.cos(a) * d + 1.2, 0, -Math.sin(a) * d * .6 - 1.4)); p.lookAt(W0().x, 0, W0().z); crowd.push(p); }
  }
  const SPOTS = [[.85, 0], [.75, -1.05], [.75, 1.05], [1.6, -.5]];
  function has(id){ return !!actors[id] && actors[id].state !== "leaving" && actors[id].p.visible !== false; }
  function enter(id, spec, road){
    if(has(id)) return Promise.resolve();
    if(actors[id]){ people.remove(actors[id].p); delete actors[id]; }
    const used = Object.values(actors).filter(a => a.id !== ME && !a.follow && a.state !== "leaving").map(a => a.spot); let i = 0; while(used.includes(i)) i++;
    const base = W0(), to = base.clone().add(v3(SPOTS[i % 4][0], 0, SPOTS[i % 4][1])), from = road ? base.clone().add(v3(6 + i * .6, 0, 5.4)) : base.clone().add(v3(1.2 + i * .5, 0, -5.2));
    const p = mk(spec); p.position.copy(from); p.userData.anim = "walk";
    const a = { id, p, state: "walking", spot: i, path: [to] }; actors[id] = a; return new Promise(r => { a.res = r; });
  }
  function leaveGuests(){ return Promise.all(Object.values(actors).filter(a => a.id !== ME && !a.follow).map(a => new Promise(r => { a.state = "leaving"; a.p.userData.anim = "walk"; a.path = [W0().add(v3(1.4 + Math.random(), 0, -5.4))]; a.res = () => { people.remove(a.p); delete actors[a.id]; r(); }; }))); }
  function anchor(id, out){ const a = actors[id]; if(!a || a.p.visible === false) return null; a.p.updateMatrixWorld(true); return a.p.userData.top.getWorldPosition(out); }
  function headPos(id, out){ const p = anchor(id, out); if(p) p.y -= .4; return p; }
  function talk(id, on){ const a = actors[id]; if(a) setTalking(a.p, on); }
  function mood(id, m){ const a = actors[id]; if(a) setMood(a.p, m === "sad" ? "worried" : m || "calm"); }
  function lookAll(id){ const src = actors[id] ? actors[id].p.userData.top : null; for(const a of Object.values(actors)) a.p.userData.lookAt = a.id === id ? null : src; }

  // ---------- camera and modes ----------
  const fdir = v3(1, 0, 0);
  let mode = "map", flight = null, aspect = 1, vw = 0, vh = 0, bottomInset = 0, bottomTarget = 0, topInset = 0, shotKey = "wide", shotArg = null, sT = 1, sDur = 1, from = null, curS = null;
  function compute(kind, arg){
    const portrait = aspect < 1, fov = portrait ? 56 : 40;
    if(mode === "map"){ const p = plane.position; if(kind === "map") return { pos: v3(0, portrait ? 190 : 120, portrait ? 60 : 70), tgt: v3(0, 0, -5), fov }; return { pos: p.clone().add(v3(-fdir.x * 24, 0, -fdir.z * 24 + 5)).setY(Math.max(19, p.y + 15)), tgt: p.clone().add(v3(fdir.x * 6, -3, fdir.z * 6)), fov: portrait ? 62 : 46 }; }
    if(mode === "air") return airCam(portrait);
    if(kind === "who"){
      const sp = headPos(arg, v3()); if(!sp) return compute("wide");
      const oid = arg === ME ? (Object.values(actors).find(a => a.id !== ME && !a.follow && a.state !== "leaving") || {}).id : ME; const op = oid ? headPos(oid, v3()) : null;
      // outdoors the assistants stand behind the minister, so the camera looks from the side (the road side), not over his shoulder
      const dir = op ? sp.clone().sub(op).setY(0).normalize() : v3(1, 0, 0), side = v3(dir.z, 0, -dir.x); if(side.z < 0) side.multiplyScalar(-1);
      const base = op ? op.clone().lerp(sp, .62) : sp.clone();
      const pos = base.clone().addScaledVector(side, portrait ? 2.9 : 2.3).addScaledVector(dir, -.35); pos.y = sp.y + .12; return { pos, tgt: sp.clone().addScaledVector(dir, -.25), fov: portrait ? 50 : 38 };
    }
    const b = W0().add(v3(.4, 1, 0));
    if(kind === "arr") return { pos: b.clone().add(portrait ? v3(-3, 6, 15) : v3(-4.5, 4.6, 12.5)), tgt: b.clone().add(v3(1.8, -.3, 0)), fov };
    return { pos: b.clone().add(portrait ? v3(-1.5, 4.2, 9) : v3(-1.2, 3.0, 7.2)), tgt: b, fov };
  }
  function shot(kind = "wide", arg = null, dur = 1){ shotKey = kind; shotArg = arg; const s = compute(kind, arg); if(!curS) curS = { pos: s.pos.clone(), tgt: s.tgt.clone(), fov: s.fov }; from = { pos: curS.pos.clone(), tgt: curS.tgt.clone(), fov: curS.fov }; sT = 0; sDur = dur; }
  function resize(w, h){ vw = w; vh = h; aspect = w / Math.max(1, h); renderer.setSize(w, h, false); }
  function turn(p, want, dt){ let dy = want - p.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); p.rotation.y += dy * Math.min(1, dt * 9); }

  // flight over the map from one region to another
  function fly(fromK, toK){
    const A = REGIONS[fromK], B = REGIONS[toK]; const [ax, az] = geo(A.lon, A.lat), [bx, bz] = geo(B.lon, B.lat);
    const a = v3(ax, 0, az), b = v3(bx, 0, bz), mid = a.clone().lerp(b, .5); const L = a.distanceTo(b);
    const side = v3(b.z - a.z, 0, -(b.x - a.x)).normalize().multiplyScalar(L * .12); mid.add(side);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const n = Math.min(80, Math.round(L / 1.2)); dots.count = n; const m4 = new THREE.Matrix4();
    for(let i = 0; i < n; i++){ const p = curve.getPoint(i / (n - 1)); m4.makeTranslation(p.x, .06, p.z); dots.setMatrixAt(i, m4); } dots.instanceMatrix.needsUpdate = true;
    mode = "map"; setRange(false); plane.visible = true; plane.position.copy(a); jet.visible = false;
    flight = { curve, t: 0, dur: Math.max(5, Math.min(9, L / 9)), res: null }; fdir.copy(b).sub(a).normalize();
    plane.scale.setScalar(.2); for(const a of Object.values(actors)) a.p.visible = false; crowd.forEach(p => p.visible = false);
    shot("map", null, .01); setTimeout(() => { if(mode === "map" && flight) shot("follow", null, 1.8); }, 900);
    return new Promise(r => { flight.res = r; });
  }
  // ---------- the airport sequences (real sizes: the jet is 37 m long, the runway 45 m wide) ----------
  let seq = null; const D2R = Math.PI / 180;
  const L2W = (x, y, z) => v3(AIR.x + x, AIR.y + y, AIR.z + z);
  const skyT = (() => { const c = document.createElement("canvas"); c.width = 4; c.height = 256; const x = c.getContext("2d"); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, "#4f8fd0"); g.addColorStop(.55, "#8fc0e6"); g.addColorStop(1, "#d6e6ee"); x.fillStyle = g; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const skyCol = scene.background;
  function setRange(far){ scene.background = far ? skyT : skyCol; scene.fog.color.set(far ? "#cfe0ea" : "#9fcbe6"); scene.fog.near = far ? 450 : 140; scene.fog.far = far ? 2600 : 320; camera.far = far ? 4000 : 600;
    const c = sun.shadow.camera, b = far ? 48 : 18; c.left = -b; c.right = b; c.top = b; c.bottom = -b; c.far = far ? 220 : 140; c.updateProjectionMatrix(); }
  // the jet turns about its main gear: on the ground the wheels stay on the runway when the nose goes up
  function poseJet(p){ const a = p.pitch * D2R; jet.position.set(p.x, p.y + GEAR_H * Math.cos(a) - MAIN_Z * Math.sin(a), p.z); jet.rotation.set(-a, p.yaw, 0); JD.gear.visible = p.gear !== false; }
  // the door first moves out of its frame, then swings forward along the fuselage
  function doorOpen(k){ const a = Math.min(1, k / .35), b = Math.max(0, (k - .35) / .65); JD.door.position.set(.05 + a * .32, 0, b * 1.3); JD.door.rotation.y = 0; }
  // the motorcade waits on the apron; the stairs drive up to the front door
  const stairHome = () => v3(STAND.x + JD.R + 24, 0, STAND.z + JD.doorZ), stairDock = () => v3(STAND.x + JD.R + .08, 0, STAND.z + JD.doorZ);
  function hidePeople(){ for(const a of Object.values(actors)) a.p.visible = false; crowd.forEach(p => p.visible = false); }
  // walking down the stairs: door → platform → 13 steps → apron
  function stairPath(){ const d = stairDock(); return [[d.x - .6, SILL, d.z], [d.x + .75, SILL, d.z], [d.x + 7.1, .3, d.z], [d.x + 7.9, 0, d.z], [d.x + 10.2, 0, d.z + 2.6]]; }
  function landAt(rk, onPhase){
    const R = REGIONS[rk]; AP.setCity(fixA(R.city.toUpperCase() + " XALQARO AEROPORTI"));
    mode = "air"; setRange(true); dots.count = 0; plane.visible = false; jet.visible = true; hidePeople();
    AP.stairs.position.copy(stairHome()); AP.stairs.rotation.y = 0; doorOpen(0);
    seq = { kind: "land", t: 0, phase: "app", res: null, on: onPhase }; poseJet(landingPose(0)); shot("air", null, .01);
    return new Promise(r => { seq.res = r; });
  }
  function takeoff(){
    mode = "air"; setRange(true); hidePeople(); plane.visible = false; jet.visible = true; doorOpen(0); AP.stairs.position.copy(stairHome());
    seq = { kind: "to", t: 0, phase: "roll", res: null }; poseJet(takeoffPose(0)); shot("air", null, .01);
    return new Promise(r => { seq.res = r; });
  }
  function seqDone(){ const r = seq && seq.res; seq = null; r && r(); }
  function stepSeq(dt){
    if(!seq) return; seq.t += dt;
    if(seq.kind === "to"){ const p = takeoffPose(seq.t); poseJet(p); if(seq.t >= TAKEOFF_END) seqDone(); return; }
    if(seq.phase === "app"){
      const p = landingPose(seq.t); poseJet(p);
      if(p.x > TD + 125 && !seq.cut){ seq.cut = 1; shot("air", null, .01); }
      if(seq.t >= LAND_ROLL_END){ seq.phase = "park"; seq.t0 = seq.t; shot("air", null, .01); seq.on && seq.on("park"); }
    } else if(seq.phase === "park"){
      // after the fast exit: the last metres to the stand along the yellow lead-in line, braking to a stop
      const k = Math.min(1, (seq.t - seq.t0) / 3.6), e = 1 - Math.pow(1 - k, 2);
      poseJet({ x: STAND.x, z: STAND.z - 24 * (1 - e), y: 0, pitch: 0, yaw: 0, gear: true });
      if(k >= 1){ seq.phase = "stairs"; seq.t0 = seq.t; shot("air", null, 1.6); }
    } else if(seq.phase === "stairs"){
      const k = Math.min(1, (seq.t - seq.t0) / 4.2), e = ease(Math.min(1, k / .7));
      AP.stairs.position.copy(stairHome().lerp(stairDock(), e)); doorOpen(Math.max(0, (k - .72) / .28));
      if(k >= 1){ seq.phase = "down"; seq.t0 = seq.t; startDown(); seq.on && seq.on("down"); }
    } else if(seq.phase === "down"){
      let all = true; const m0 = seq.walkers[0];
      if(m0.i >= m0.path.length){ m0.done = m0.done ?? seq.t; if(seq.t - m0.done > 1.6) all = true; }
      for(const w of seq.walkers){ if(seq.t - seq.t0 < w.delay){ all = false; continue; } w.p.visible = true; if(w.i >= w.path.length) continue; all = false;
        const tg = w.path[w.i]; tmp.set(tg[0] - w.lx, tg[1] - w.ly, tg[2] - w.lz); const d = tmp.length(), sp = 1.35 * dt;
        if(d <= sp){ w.lx = tg[0]; w.ly = tg[1]; w.lz = tg[2]; w.i++; } else { tmp.multiplyScalar(1 / d); w.lx += tmp.x * sp; w.ly += tmp.y * sp; w.lz += tmp.z * sp; w.p.rotation.y = Math.atan2(tmp.x, tmp.z); }
        w.p.position.copy(L2W(w.lx, w.ly, w.lz)); w.p.userData.anim = w.i >= w.path.length ? "idle" : "walk"; }
      if(all || (m0.done != null && seq.t - m0.done > 1.6)){ seq.phase = "end"; seq.t0 = seq.t; }
    } else if(seq.phase === "end" && seq.t - seq.t0 > .8) seqDone();
  }
  function startDown(){
    const ps = [me, ...retinue.map(r => r.p)], path = stairPath();
    seq.walkers = ps.map((p, i) => { const tail = path.map(q => [q[0], q[1], q[2]]); const last = tail[tail.length - 1]; last[0] += (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .9; last[2] -= Math.ceil(i / 2) * 1.1; return { p, path: tail, i: 1, lx: path[0][0], ly: path[0][1], lz: path[0][2], delay: i * .85 }; });
    ps.forEach(p => { p.visible = false; p.position.copy(L2W(...path[0])); });
  }
  // camera at the airport: a spotter by the runway for the approach and roll-out, then the apron
  function airCam(portrait){
    const jp = jet.position, fov = portrait ? 44 : 28, at = (x, y, z) => L2W(x, y, z);
    if(seq && seq.kind === "to"){ return { pos: at(TO_ROT_X + 70, 1.7, -72), tgt: at(jp.x, jp.y + 1, jp.z), fov }; } // a spotter beside the runway
    const ph = seq ? seq.phase : "end";
    if(ph === "app"){
      if(!seq.cut) return { pos: at(TD + 95, 1.8, -66), tgt: at(jp.x, jp.y + 1, jp.z), fov }; // short final, flare and touchdown
      return { pos: at(-150, 1.8, -58), tgt: at(jp.x, jp.y + 1.2, jp.z), fov: portrait ? 30 : 17 }; // the roll-out, seen from further down the runway
    }
    if(ph === "park") return { pos: at(STAND.x + 36, 7, STAND.z + 34), tgt: at(jp.x, 2.5, jp.z + 6), fov: portrait ? 50 : 34 };
    const d = stairDock(); return { pos: at(d.x + (portrait ? 15.5 : 12.5), 4.2, d.z + (portrait ? 11 : 8.5)), tgt: at(d.x + 3.2, 2.2, d.z - 1.2), fov: portrait ? 52 : 40 };
  }

  // from the cars at the kerb the minister walks to the place, the assistants behind him
  function arrive(rk, joy){
    mode = "site"; setRange(false); plane.visible = false; jet.visible = false; buildSite(rk, joy); setCrowd(7, "calm");
    for(const id of Object.keys(actors)) if(id !== ME && !actors[id].follow){ people.remove(actors[id].p); delete actors[id]; }
    standGroup(W0().add(v3(7.5, 0, 5.2)), -Math.PI * .8);
    const a = actors[ME]; a.state = "walking"; a.path = [W0().add(v3(1.2, 0, 2.6)), W0().add(v3(-.85, 0, 0))]; me.userData.anim = "walk";
    shot("arr", null, .01);
    return new Promise(r => { a.res = () => { a.state = "here"; me.rotation.y = Math.PI / 2; heading = Math.PI / 2; r(); }; });
  }
  function skip(){
    if(flight){ flight.t = flight.dur; }
    if(seq){ if(seq.kind === "to"){ seq.t = TAKEOFF_END; } else { poseJet({ x: STAND.x, z: STAND.z, y: 0, pitch: 0, yaw: 0, gear: true }); AP.stairs.position.copy(stairDock()); doorOpen(1); const path = stairPath(); [me, ...retinue.map(r => r.p)].forEach((p, i) => { const q = path[path.length - 1]; p.visible = true; p.position.copy(L2W(q[0] + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .9, 0, q[2] - Math.ceil(i / 2) * 1.1)); p.userData.anim = "idle"; }); seq.phase = "end"; seq.t0 = seq.t - .7; } }
    const a = actors[ME]; if(a && a.path && a.path.length){ const last = a.path[a.path.length - 1]; me.position.copy(last); a.path = []; me.userData.anim = "idle"; const r = a.res; a.res = null; r && r(); retinue.forEach((f, i) => slotOf(i, f.p.position)); }
  }

  let t0 = 0;
  function render(dt, t, noDraw){
    const cv = renderer.domElement; const w = cv.clientWidth, h = cv.clientHeight; if(w !== vw || h !== vh) resize(w, h);
    if(flight){
      flight.t += dt; const k = Math.min(1, flight.t / flight.dur), e = ease(k);
      const p = flight.curve.getPoint(e), q = flight.curve.getPoint(Math.min(1, e + .01));
      const alt = Math.sin(k * Math.PI) * 9 + 1.2; plane.position.set(p.x, alt, p.z);
      plane.lookAt(q.x, alt + (k < .5 ? .3 : -.3), q.z); plane.rotateZ(Math.sin(k * Math.PI * 2) * .15);
      tmp5.copy(q).sub(p).setY(0); if(tmp5.lengthSq() > 1e-8) fdir.lerp(tmp5.normalize(), Math.min(1, dt * 3)).normalize();
      if(k >= 1){ const r = flight.res; flight = null; r && r(); }
    }
    stepSeq(dt);
    for(const c of clouds){ c.position.x += dt * .6; if(c.position.x > 75) c.position.x = -75; }
    for(const a of Object.values(actors)){
      const p = a.p; if(p.visible === false) continue;
      if(a.path && a.path.length){ const tg = a.path[0]; tmp.set(tg.x - p.position.x, 0, tg.z - p.position.z); const d = tmp.length(), sp = 1.8 * dt;
        if(d <= sp){ p.position.set(tg.x, 0, tg.z); a.path.shift(); if(!a.path.length){ p.userData.anim = "idle"; if(a.state === "walking"){ a.state = "here"; const r = a.res; a.res = null; r && r(); } else if(a.state === "leaving"){ const r = a.res; a.res = null; r && r(); } } }
        else { tmp.multiplyScalar(1 / d); p.position.addScaledVector(tmp, sp); turn(p, Math.atan2(tmp.x, tmp.z), dt); } }
      else if(a.follow && me && mode !== "air"){ const sl = slotOf(a.slot, tmp4.clone()); tmp.set(sl.x - p.position.x, 0, sl.z - p.position.z); const d = tmp.length(), sp = (d > 1.2 ? 2.6 : 1.9) * dt;
        if(d > .06){ tmp.multiplyScalar(1 / d); p.position.addScaledVector(tmp, Math.min(d, sp)); p.userData.anim = "walk"; turn(p, Math.atan2(tmp.x, tmp.z), dt); } else { p.userData.anim = "idle"; turn(p, heading, dt); } }
      else if(a.state === "here" && a.id !== ME && me) turn(p, Math.atan2(me.position.x - p.position.x, me.position.z - p.position.z), dt);
      if(a.id === ME && a.path && a.path.length){ const tg = a.path[0]; heading = Math.atan2(tg.x - p.position.x, tg.z - p.position.z); }
      animPerson(p, t, dt);
      const look = p.userData.lookAt; if(look){ look.getWorldPosition(tmp2); const yaw = Math.atan2(tmp2.x - p.position.x, tmp2.z - p.position.z); let d = yaw - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.userData.head.rotation.y += Math.max(-1, Math.min(1, d)) * .8; }
    }
    crowd.forEach(p => { if(p.visible) animPerson(p, t, dt); });
    if(me && me.visible && mode === "site" && !(actors[ME].path && actors[ME].path.length)){ const g = Object.values(actors).find(a => a.id !== ME && !a.follow && a.state === "here"); if(g) turn(me, Math.atan2(g.p.position.x - me.position.x, g.p.position.z - me.position.z), dt); }
    // camera
    const target = compute(shotKey, shotArg); if(!curS) curS = { pos: target.pos.clone(), tgt: target.tgt.clone(), fov: target.fov };
    const moving = sT < 1; sT = Math.min(1, sT + dt / Math.max(.01, sDur)); const e = ease(sT);
    if(moving){ curS = { pos: from.pos.clone().lerp(target.pos, e), tgt: from.tgt.clone().lerp(target.tgt, e), fov: from.fov + (target.fov - from.fov) * e }; }
    else { const k = mode === "air" ? 1 : Math.min(1, dt * 4); curS.pos.lerp(target.pos, k); curS.tgt.lerp(target.tgt, k); curS.fov += (target.fov - curS.fov) * k; }
    bottomInset += (bottomTarget - bottomInset) * Math.min(1, dt * 7);
    camera.fov = curS.fov; camera.position.copy(curS.pos); camera.lookAt(curS.tgt);
    const shift = (bottomInset - topInset) / 2, fullH = h + 2 * Math.abs(shift);
    if(Math.abs(shift) > .5) camera.setViewOffset(w, fullH, 0, Math.abs(shift) + shift, w, h); else camera.clearViewOffset();
    camera.aspect = w / fullH; camera.updateProjectionMatrix();
    if(mode === "air") sun.target.position.copy(L2W(jet.position.x, 0, jet.position.z)); else sun.target.position.copy(mode === "site" ? SITE : plane.position).setY(0);
    sun.position.copy(sun.target.position).add(v3(-40, 80, 50));
    if(!noDraw) renderer.render(scene, camera);
  }
  return {
    scene, camera, render, resize, setBottomInset: px => { bottomTarget = px; }, setTopInset: px => { topInset = px; },
    setMe, setRetinue, fly, landAt, arrive, takeoff, skip, busy: () => !!(flight || seq),
    has, enter, leaveGuests, anchor, talk, mood, lookAll, shot, shotKey: () => shotKey, setTOD: () => {}
  };
}
