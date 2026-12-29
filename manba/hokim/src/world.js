// The 3D district of Bog'iston: terrain, town, mahallas, fields, river, dynamic sites, crowds, weather.
import { createPace, ratioSteps, rehearse, nobody } from "./isit.js";
import { PZ } from "./pauza.js";
import { THREE, Batcher, Instancer, loadModels, modelGroup, mat, rbox, box, cyl, sph, cone, textTex, stripeTex, flagTex, rng, ease } from "./kit.js";
import { personSpec, makePerson, animPerson, addSign, setMood, setUmbrella, drawPeople, portraitOf } from "./hkodam.js";
import { createMalibu } from "./hkmalibu.js";
import { createEye } from "./hkkamera.js";
import { makeVehicle, carMix } from "./cars.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ROADS, BRIDGES, MAHALLAS, HOUSES, KILN, MY_HOUSE, DOM, homeSite, CAR_LANE, BUS_LANE, BUS_EDGE, PLACES, GRAPH, LIGHTS, LIGHT_T, STOPS, BARRIERS, UTURNS, MAIN, onRoad, mahallaAt, route, driveRoute, stopNodes, nodesAlong, nearestNode, lightState, siteFor, parkFor, crossesBarrier, nearestRoad, laneOff } from "./map.js";

const PS = .17; // person scale (slightly exaggerated so people read at district zoom)

// ss: [x, z, angle]: where the speakers of a scene stand and the side the camera looks from (measured with rays: nobody stands on the road or in a wall, no wall in front of the camera)
export const LOCS = {
  tuman:      { p: [0, 0, 0],      d: 34, h: .78, a: .55, name: "Bog'iston tumani", ss: [0.86, 2.79, 0.55] },
  hokimiyat:  { p: [0, .4, -3.2],  d: 6.2, h: .42, a: .18, name: "Tuman hokimligi", st: [.3, -2.3], ss: [-0.9, -1.3, -0.17] },
  qabul:      { p: [.35, .28, -2.2], d: 2.7, h: .26, a: .42, name: "Qabul kuni", ss: [-0.84, -1.23, -0.1] },
  maktab:     { p: [-3.5, .4, 3.6], d: 7, h: .5, a: .5, name: "14-maktab", ss: [-2.24, 5.9, -0.02] },
  bogcha:     { p: [9.5, .3, 4.4], d: 6.5, h: .5, a: .4, name: "Bog'cha uchun yer", ss: [10.87, 5.29, 0.57] },
  park:       { p: [10.5, .3, -5.6], d: 8, h: .55, a: .3, name: "Istiqlol bog'i", ss: [10.93, -2.73, 0.13] },
  bozor:      { p: [-3.8, .3, -6.2], d: 6.5, h: .5, a: -.3, name: "Markaziy bozor", ss: [-4.34, -4.02, -0.47] },
  poliklinika:{ p: [3.2, .4, 2.6], d: 5.5, h: .45, a: .5, name: "Tuman poliklinikasi", ss: [4.67, 4.16, 1.37] },
  navbahor:   { p: [-13, .2, 6.3], d: 9, h: .55, a: .2, name: "Navbahor mahallasi", st: [-12.6, 4.2], ss: [-12.6, 3.6, 0.03] },
  shorkol:    { p: [15, .2, 6.4], d: 9, h: .55, a: .45, name: "Sho'rko'l mahallasi", st: [15.6, 6.4], ss: [16, 7.4, 0.45] },
  oqsoy:      { p: [18.5, .2, -6.5], d: 9, h: .5, a: .8, name: "Oqsoy mahallasi va daryo bo'yi", st: [17.6, -6.2], ss: [17.8, -7, 0.8] },
  dala:       { p: [-6, .1, -19], d: 14, h: .6, a: .2, name: "Fermer dalalari va kanal", st: [-6, -16.4] },
  zavod:      { p: [-27.5, .3, 30.6], d: 8, h: .5, a: .1, name: "G'isht zavodi", st: [-27.5, 28.2], ss: [-27.5, 27.4, 0.1] },
  sanoat:     { p: [-12, .3, -7], d: 8, h: .5, a: -.2, name: "Sanoat zonasi", st: [-12.6, -4], ss: [-12.6, -3.4, -0.03] },
  uy:         { p: [-10.5, .2, 9.85], d: 3.6, h: .32, a: Math.PI + .3, name: "Uyingiz", st: [-10.5, 8.4], ss: [3.3, 13.2, 3.09] },
  yol:        { p: [12, .1, 0], d: 9, h: .5, a: .6, name: "Sharqiy yo'l", st: [14.5, 0], ss: [12.9, -1.4, 0.43] },
  yangi_bozor:{ p: [-16, .3, -2.3], d: 7, h: .45, a: .35, name: "Yangi dehqon bozori", st: [-16.4, -1.2], ss: [-16.4, -1.2, 0.18] },
  shifoxona:  { p: [-17, .4, -10.8], d: 7, h: .45, a: -1.25, name: "Tuman ko'p tarmoqli shifoxonasi", st: [-18.7, -10.4] },
  archa:      { p: [-.8, .7, -2.6], d: 5.6, h: .38, a: .3, name: "Bosh archa, hokimlik maydoni", st: [-.2, -1.85], ss: [-1.2, -1.45, 0.13] },
  lunapark:   { p: [4.6, .5, -17.6], d: 8.5, h: .45, a: -1.25, name: "Lunapark", st: [1.9, -17.2] },
  oybarchin:  { p: [-3.6, .4, -15.85], d: 6.5, h: .4, a: 1.3, name: "«Oybarchin» muz saroyi", st: [-1.7, -15.4] },
  minora:     { p: [10.4, 4.2, -10.9], d: 15, h: .22, a: .55, name: "Bog'iston teleminorasi", ss: [12.46, -8.71, 0.9] }
};

export async function createWorld(canvas, opts = {}){
  const models = await loadModels();
  const hooks = [], tr = opts.T || (s => s); let view = null; // tr: the name of a place in the chosen language (the signs on the buildings stay Uzbek)
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.keep });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.lowPower ? 1.25 : 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const SKY = { day: new THREE.Color("#a9d6ea"), eve: new THREE.Color("#f2b88a"), night: new THREE.Color("#1b2742") };
  scene.background = SKY.day.clone();
  scene.fog = new THREE.Fog(scene.background, 45, 95);
  const camera = new THREE.PerspectiveCamera(36, 1, .1, 260);

  const hemi = new THREE.HemisphereLight("#ffffff", "#7d8a6a", 1.25); scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff4e0", 2.4); sun.position.set(-18, 30, 14); sun.castShadow = true;
  sun.shadow.mapSize.set(opts.lowPower ? 1024 : 2048, opts.lowPower ? 1024 : 2048);
  const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 30; sc.bottom = -30; sc.near = 1; sc.far = 90; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
  scene.add(sun); scene.add(sun.target);

  const world = new THREE.Group(); scene.add(world);
  // small pictures that share a material (words on the road, stop and street signs) are joined into one mesh each
  const flats = new Map(), addFlat = m => { m.updateMatrix(); const g = m.geometry.clone(); g.applyMatrix4(m.matrix); m.geometry.dispose(); if(!flats.has(m.material)) flats.set(m.material, { l: [], ro: m.renderOrder }); flats.get(m.material).l.push(g); };
  const joinFlats = () => { for(const [mt, o] of flats){ const k = new THREE.Mesh(mergeGeometries(o.l, false), mt); k.renderOrder = o.ro; world.add(k); o.l.forEach(g => g.dispose()); } flats.clear(); };
  const dyn = new THREE.Group(); scene.add(dyn);
  const R = rng(42);

  // ---------- ground ----------
  const groundMat = mat("#8fbf72");
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 120), groundMat); ground.rotation.x = -Math.PI / 2; ground.position.y = -.02; ground.receiveShadow = true; world.add(ground);
  const st = new Batcher();
  const townMat = mat("#c9cbd3");
  st.add(box(13.6, .04, 19.6), townMat, 0, -.035, 0); st.add(box(26.4, .04, 4.4), townMat, 0, -.034, 0); st.add(box(6.6, .04, 7.6), townMat, 10.5, -.033, -5.4);
  // dusty ground of Sho'rko'l (no water)
  const dustMat = mat("#d6c39a");
  st.add(box(14, .03, 8.2), dustMat, 13.6, .005, 5.3);

  // ---------- fields ----------
  const fieldA = new THREE.MeshStandardMaterial({ map: stripeTex("#6fa04f", "#5d8c40", 8), roughness: 1 });
  const fieldB = new THREE.MeshStandardMaterial({ map: stripeTex("#c9b25a", "#b79f47", 8), roughness: 1 });
  const fieldC = new THREE.MeshStandardMaterial({ map: stripeTex("#7cae55", "#6a9945", 10, true), roughness: 1 });
  const fields = [];
  const addField = (x, z, w, d, m, ry = 0) => { const f = new THREE.Mesh(new THREE.BoxGeometry(w, .05, d), m); f.position.set(x, .01, z); f.rotation.y = ry; f.receiveShadow = true; m.map.repeat.set(w / 3, d / 3); world.add(f); fields.push(f); };
  addField(-27.4, -20, 13, 10, fieldA); addField(-10, -20, 18, 10, fieldB); addField(10.5, -20, 19, 10, fieldC);
  addField(-46, -6, 14, 22, fieldA); addField(-46, 16, 14, 18, fieldC); addField(53, 4, 12, 30, fieldB); addField(-10, -40, 22, 8, fieldC); addField(12, -40, 18, 8, fieldA);

  // ---------- water: canal + river ----------
  const wtex = stripeTex("#3d8fc4", "#4aa0d4", 6); wtex.repeat.set(1, 12);
  const waterMat = new THREE.MeshStandardMaterial({ color: "#5aa9d6", map: wtex, roughness: .25, metalness: .1, transparent: true, opacity: .92 });
  const canal = new THREE.Mesh(new THREE.BoxGeometry(56, .06, .9), waterMat); canal.position.set(-2, .02, -13.6); world.add(canal);
  st.add(box(56, .1, .25), mat("#9a8f7a"), -2, .02, -14.15); st.add(box(56, .1, .25), mat("#9a8f7a"), -2, .02, -13.05);
  const river = new THREE.Mesh(new THREE.BoxGeometry(4.2, .06, 110), waterMat); river.position.set(24.5, .015, 0); world.add(river);
  st.add(box(1.4, .08, 110), mat("#cdbf99"), 21.8, .01, 0); st.add(box(1.4, .08, 110), mat("#cdbf99"), 27.2, .01, 0);
  // bridge
  st.add(rbox(4.6, .1, 2.6, .03), mat("#9aa0ab"), 24.5, .03, 0);
  for(const z of [-1.27, 1.27]) st.add(box(4.6, .16, .06), mat("#7b818c"), 24.5, .16, z);

  // ---------- mountains on the horizon ----------
  const mtnMat = mat("#7d8fa3", { flat: true }), snowMat = mat("#f4f7fb", { flat: true });
  for(let i = 0; i < 14; i++){
    const x = -56 + i * 8.4 + R() * 3, h = 9 + R() * 10, r = 7 + R() * 5, z = -44 - R() * 8;
    st.add(cone(r, h, 6), mtnMat, x, h / 2 - .5, z, R() * 3);
    st.add(cone(r * .36, h * .36, 6), snowMat, x, h - h * .18 - .5, z, R() * 3);
  }

  // ---------- roads ----------
  const inst = new Instancer(models);
  const roadTiles = new Set();
  const road = (x, z, kind, rot = 0) => { inst.add(kind, x, 0, z, rot); roadTiles.add(x + "," + z); };
  // procedural country roads
  const asph = mat("#4a4e57"), dash = mat("#e9e3cf");
  const cRoad = (x1, z1, x2, z2, w = .8) => {
    const dx = x2 - x1, dz = z2 - z1, L = Math.hypot(dx, dz), a = Math.atan2(dx, dz);
    st.add(box(w, .03, L), asph, (x1 + x2) / 2, .012, (z1 + z2) / 2, a);
    for(let s = .6; s < L - .4; s += 1.1) st.add(box(.05, .035, .45), dash, x1 + dx * s / L, .014, z1 + dz * s / L, a);
  };
  const laneMat = mat("#5b5f66"), dirtMat = mat("#b6ad9c", { r: .95 });
  // how "urban" a place is: 0 in the centre, grows outwards (the plan is a little wider east-west)
  const urb = (x, z) => Math.hypot(x, z * 1.1);
  // every road of the plan outside the tiled town centre; cut where bridges and the centre tiles are
  const CUTS = { av: [[22.3, 26.7]], s0: [[-14.6, -12.6]], w1: [[-14.6, -12.6]] };
  const walkMat = mat("#c3c6cc"), kerbMat = mat("#e4e6ea");
  for(const r of ROADS){
    const ax = r.a[1] === r.b[1]; const lo = ax ? Math.min(r.a[0], r.b[0]) : Math.min(r.a[1], r.b[1]), hi = ax ? Math.max(r.a[0], r.b[0]) : Math.max(r.a[1], r.b[1]);
    let parts = [[lo, hi]];
    for(const [c0, c1] of CUTS[r.id] || []) parts = parts.flatMap(([a, b]) => b <= c0 || a >= c1 ? [[a, b]] : [a < c0 ? [a, c0] : null, b > c1 ? [c1, b] : null].filter(Boolean));
    for(const [a, b] of parts){
      if(b - a < .05) continue;
      if(r.kind === "lane"){
        // mahalla streets: asphalt near the town, dirt in the outer villages
        const n = Math.max(1, Math.round((b - a) / 2)), sl = (b - a) / n;
        for(let i = 0; i < n; i++){ const c = a + (i + .5) * sl, px = ax ? c : r.a[0], pz = ax ? r.a[1] : c; st.add(box(r.hw * 2, .026, sl + .002), urb(px, pz) > 23 ? dirtMat : laneMat, px, .011, pz, ax ? Math.PI / 2 : 0); }
      }
      else {
        // where the road ends on another main road it goes on to that road's far edge, so a corner is asphalt all over
        const meets = p => ROADS.some(q => q !== r && q.kind !== "lane" && (q.a[1] === q.b[1]) !== ax && [q.a, q.b].concat([[q.a[0] === q.b[0] ? q.a[0] : p[0], q.a[1] === q.b[1] ? q.a[1] : p[1]]]).some(e => Math.hypot(e[0] - p[0], e[1] - p[1]) < .05 && p[0] >= Math.min(q.a[0], q.b[0]) - .05 && p[0] <= Math.max(q.a[0], q.b[0]) + .05 && p[1] >= Math.min(q.a[1], q.b[1]) - .05 && p[1] <= Math.max(q.a[1], q.b[1]) + .05));
        const at = v => ax ? [v, r.a[1]] : [r.a[0], v], a1 = a === lo && meets(at(a)) ? a - MAIN : a, b1 = b === hi && meets(at(b)) ? b + MAIN : b;
        ax ? cRoad(a1, r.a[1], b1, r.a[1], r.hw * 2) : cRoad(r.a[0], a1, r.a[0], b1, r.hw * 2);
        // pavements on both sides, open where another road or a street joins
        for(const sd of [-1, 1]){
          const base = ax ? r.a[1] : r.a[0], o = base + sd * (r.hw + .1); let bits = [[a1 < a ? a1 - .2 : a1, b1 > b ? b1 + .2 : b1]];
          for(const q of ROADS){ if(q === r || (q.a[1] === q.b[1]) === ax) continue; const c = ax ? q.a[0] : q.a[1], q0 = ax ? Math.min(q.a[1], q.b[1]) : Math.min(q.a[0], q.b[0]), q1 = ax ? Math.max(q.a[1], q.b[1]) : Math.max(q.a[0], q.b[0]); if(o < q0 || o > q1) continue; bits = bits.flatMap(([u, v]) => v <= c - q.hw || u >= c + q.hw ? [[u, v]] : [u < c - q.hw ? [u, c - q.hw] : null, v > c + q.hw ? [c + q.hw, v] : null].filter(Boolean)); }
          for(const [u, v] of bits){ const L = v - u, m = (u + v) / 2, k = base + sd * (r.hw + .005); if(L < .03) continue; st.add(box(.2, .04, L), walkMat, ax ? m : o, .015, ax ? o : m, ax ? Math.PI / 2 : 0); st.add(box(.025, .05, L), kerbMat, ax ? m : k, .02, ax ? k : m, ax ? Math.PI / 2 : 0); }
        }
      }
    }
  }
  // bus lanes: a red strip at the kerb on both sides of every main road, with a white line and the word AVTOBUS
  {
    const red = mat("#9b3d2c", { r: .9 }), white = mat("#f4f4f0");
    const busTex = textTex(["AVTOBUS"], { w: 256, h: 64, fg: "#ffffff", bg: "rgba(0,0,0,0)" });
    const busMat = new THREE.MeshBasicMaterial({ map: busTex, transparent: true, depthWrite: false });
    for(const b of BARRIERS){
      const L = Math.hypot(b.x1 - b.x0, b.z1 - b.z0); if(L < 1.2) continue;
      const ry = Math.atan2(b.ux, b.uz), nx = -b.uz, nz = b.ux, mx = (b.x0 + b.x1) / 2, mz = (b.z0 + b.z1) / 2;
      for(const sd of [1, -1]){
        const o = (BUS_EDGE + MAIN) / 2 * sd; st.add(box(MAIN - BUS_EDGE, .012, L), red, mx + nx * o, .032, mz + nz * o, ry);
        st.add(box(.03, .014, L), white, mx + nx * BUS_EDGE * sd, .034, mz + nz * BUS_EDGE * sd, ry);
        // the word reads along the bus's direction on this side
        for(let d = 1.2; d < L - .6; d += 5.5){
          const x = b.x0 + b.ux * d + nx * BUS_LANE * sd, z = b.z0 + b.uz * d + nz * BUS_LANE * sd;
          const m = new THREE.Mesh(new THREE.PlaneGeometry(.38, .28), busMat); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.atan2(-b.ux * sd, -b.uz * sd); m.position.set(x, .042, z); m.renderOrder = 2; addFlat(m);
        }
      }
    }
  }
  // median barriers with lamps; U-turn openings get a sign
  {
    const conc = mat("#d9d6cf"), stripe = mat("#e8b400"), lampP = mat("#8c939c", { m: .5, r: .4 }), lampH = mat("#fff3c4", { e: "#ffe7a0", ei: .6 });
    for(const b of BARRIERS){
      const L = Math.hypot(b.x1 - b.x0, b.z1 - b.z0), mx = (b.x0 + b.x1) / 2, mz = (b.z0 + b.z1) / 2, ry = Math.atan2(b.ux, b.uz);
      st.add(box(.08, .11, L), conc, mx, .055, mz, ry); st.add(box(.085, .025, L), stripe, mx, .1, mz, ry);
      for(let d = 1.5; d < L - .5; d += 4){ const x = b.x0 + b.ux * d, z = b.z0 + b.uz * d; st.add(cyl(.014, .018, .95, 6), lampP, x, .5, z); st.add(box(.5, .02, .03), lampP, x, .96, z, ry + Math.PI / 2); for(const k of [-.24, .24]) st.add(box(.08, .025, .05), lampH, x + Math.cos(ry) * k, .94, z - Math.sin(ry) * k, ry); }
    }
    const ut = textTex(["↶", "QAYRILISH"], { w: 128, h: 128, fg: "#ffffff", bg: "#1f5fa8" });
    const utMat = new THREE.MeshStandardMaterial({ map: ut, roughness: .6, side: THREE.DoubleSide });
    for(const u of UTURNS){ st.add(cyl(.012, .012, .5, 5), mat("#9aa3ad"), u.x, .25, u.z); const m = new THREE.Mesh(new THREE.PlaneGeometry(.22, .22), utMat); m.position.set(u.x, .55, u.z); m.rotation.y = u.road === "av" || u.road === "n1" || u.road === "s1" ? Math.PI / 2 : 0; addFlat(m); }
    // stop lines and zebra crossings at the lights
    const white = mat("#f4f4f0");
    for(const Lt of LIGHTS) for(const [hx, hz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]){
      // traffic arriving with heading (hx, hz): it comes from the opposite side
      const ox = -hx, oz = -hz, rx = -hz, rz = hx; // right of the heading
      for(let k = -MAIN + .1; k <= MAIN - .08; k += .19){ const d = MAIN + .38; st.add(box(.09, .012, .36), white, Lt.x + ox * d + rx * k * 0 + (hx ? 0 : k), .03, Lt.z + oz * d + (hz ? 0 : k), hx ? Math.PI / 2 : 0); }
      const d2 = MAIN + .7; st.add(box(MAIN - .05, .012, .05), white, Lt.x + ox * d2 + rx * MAIN / 2, .03, Lt.z + oz * d2 + rz * MAIN / 2, hx ? Math.PI / 2 : 0);
    }
  }
  // canal bridges
  for(const b of BRIDGES) if(b.along === "z"){ st.add(rbox(2.4, .1, 1.6, .03), mat("#9aa0ab"), b.x, .03, b.z); for(const dx of [-1.19, 1.19]) st.add(box(.06, .14, 1.6), mat("#7b818c"), b.x + dx, .12, b.z); }

  // ---------- helpers for custom buildings ----------
  const winMats = {}; // windows per district so we can black them out
  const winMat = key => winMats[key] || (winMats[key] = new THREE.MeshStandardMaterial({ color: "#2e3b4b", emissive: "#ffd27a", emissiveIntensity: 0, roughness: .4 }));
  const windowsRow = (b, key, x, y, z, n, span, face = 1, w = .16, h = .2, axis = "x") => {
    for(let i = 0; i < n; i++){
      const o = -span / 2 + (n === 1 ? span / 2 : i * span / (n - 1));
      if(axis === "x") b.add(box(w, h, .03), winMat(key), x + o, y, z + face * .001);
      else b.add(box(.03, h, w), winMat(key), x + face * .001, y, z + o);
    }
  };
  const label = (text, x, y, z, w = 1.4, h = .34, fg = "#ffffff", bg = "#0d6b74", ry = 0) => {
    const t = textTex(text, { w: 512, h: Math.round(512 * h / w), fg, bg });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .6 }));
    m.position.set(x, y, z); m.rotation.y = ry; world.add(m); return m;
  };

  // ---------- hokimiyat ----------
  {
    const b = st; const cx = 0, cz = -4.3;
    b.add(rbox(4.4, .12, 2.2, .03), mat("#b9b3a6"), cx, .06, cz);
    b.add(rbox(4.2, 1.15, 1.7, .05), mat("#efe7d6"), cx, .68, cz - .1);
    b.add(rbox(1.8, 1.55, 1.9, .05), mat("#f6f0e3"), cx, .88, cz);
    b.add(rbox(4.35, .1, 1.85, .03), mat("#5e7d86"), cx, 1.28, cz - .1);
    b.add(rbox(1.95, .12, 2.05, .03), mat("#5e7d86"), cx, 1.7, cz);
    for(let i = 0; i < 6; i++) b.add(cyl(.06, .07, 1.3, 10), mat("#ffffff"), cx - .75 + i * .3, .78, cz + 1.0);
    b.add(rbox(1.95, .12, .3, .02), mat("#f6f0e3"), cx, 1.48, cz + 1.0);
    for(let s = 0; s < 3; s++) b.add(rbox(2.2 - s * .1, .06, .22, .01), mat("#d5cfc2"), cx, .14 + s * .06, cz + 1.3 - s * .14);
    windowsRow(b, "town", cx - 1.5, .55, cz + .76, 4, .9, 1); windowsRow(b, "town", cx + 1.5, .55, cz + .76, 4, .9, 1);
    windowsRow(b, "town", cx - 1.5, .98, cz + .76, 4, .9, 1); windowsRow(b, "town", cx + 1.5, .98, cz + .76, 4, .9, 1);
    b.add(box(.5, .7, .04), mat("#7a5230"), cx, .5, cz + .96);
    label("BOG'ISTON TUMANI HOKIMLIGI", cx, 1.38, cz + 1.17, 1.9, .14, "#10242a", "#f6f0e3");
    // flag
    b.add(cyl(.03, .035, 2.6, 8), mat("#d8d8d8", { m: .4, r: .4 }), cx + 2.6, 1.3, cz + 1.6);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1, .5, 10, 1), new THREE.MeshStandardMaterial({ map: flagTex(), side: THREE.DoubleSide, roughness: .7 }));
    flag.position.set(cx + 3.12, 2.35, cz + 1.6); world.add(flag); flag.userData.base = flag.geometry.attributes.position.array.slice();
    var FLAG = flag;
  }
  // square + fountain + benches
  for(let x = -2; x <= 2; x++) for(const z of [-2.6, -1.6]) inst.add(x === 0 && z === -1.6 ? "pavement-fountain" : "pavement", x, 0, z);
  for(const x of [-1.6, 1.6]) st.add(rbox(.5, .08, .15, .02), mat("#8b5a2b"), x, .14, -2.35);

  // TV tower, in the style of the Tashkent TV tower: three curved legs, a slender steel shaft,
  // a blue glass observation pod, a striped antenna and red beacons (between the park and the canal)
  const minora = new THREE.Group(), beacons = []; {
    const b = new Batcher(), steel = mat("#c3c9d1", { m: .55, r: .35 }), dark = mat("#7f8893", { m: .5, r: .4 }), white = mat("#f2f4f6", { r: .5 });
    const glass = winMats.minora = new THREE.MeshStandardMaterial({ color: "#3d77b8", emissive: "#a8dcff", emissiveIntensity: 0, roughness: .15, metalness: .5 });
    const up = new THREE.Vector3(0, 1, 0);
    const beam = (p0, p1, r, m) => { const d = new THREE.Vector3().subVectors(p1, p0), L = d.length(); const q = new THREE.Quaternion().setFromUnitVectors(up, d.clone().normalize()); b.addM(cyl(r, r, L, 8), m, new THREE.Matrix4().compose(p0.clone().add(p1).multiplyScalar(.5), q, new THREE.Vector3(1, 1, 1))); };
    // three legs, each a curve of four segments from the ground to the shaft
    for(let k = 0; k < 3; k++){
      const a = k * Math.PI * 2 / 3 + Math.PI / 6, pts = [];
      for(let i = 0; i <= 4; i++){ const t = i / 4, r = 1.45 * Math.pow(1 - t, 1.6) + .18, y = t * 3.4; pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r)); }
      for(let i = 0; i < 4; i++) beam(pts[i], pts[i + 1], .1 - i * .012, steel);
      b.add(cyl(.2, .24, .12, 10), dark, pts[0].x, .06, pts[0].z);
      // braces between neighbouring legs
      const a2 = a + Math.PI * 2 / 3;
      for(const [t, r] of [[.25, 1.45 * Math.pow(.75, 1.6) + .18], [.5, 1.45 * Math.pow(.5, 1.6) + .18]]){ const y = t * 3.4; beam(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), new THREE.Vector3(Math.cos(a2) * r, y, Math.sin(a2) * r), .035, dark); }
    }
    // entrance pavilion and the shaft
    b.add(cyl(.62, .66, .34, 20), glass, 0, .17, 0); b.add(cyl(.68, .68, .05, 20), white, 0, .36, 0);
    b.add(cyl(.15, .2, 4.6, 14), steel, 0, 2.6, 0); b.add(cyl(.11, .15, 3.4, 14), steel, 0, 6.6, 0);
    for(let y = 1; y < 8.2; y += .55) b.add(cyl(y < 4.9 ? .2 : .15, y < 4.9 ? .2 : .15, .04, 14), dark, 0, y, 0);
    // observation pod: cone below, glass band, roof
    b.addM(cone(.82, .4, 24), white, new THREE.Matrix4().compose(new THREE.Vector3(0, 4.55, 0), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI), new THREE.Vector3(1, 1, 1)));
    b.add(cyl(.86, .82, .34, 24), glass, 0, 4.92, 0);
    b.add(cyl(.9, .9, .05, 24), white, 0, 5.11, 0);
    b.add(cyl(.66, .7, .22, 24), glass, 0, 5.24, 0);
    b.add(cone(.74, .28, 24), white, 0, 5.49, 0);
    // technical ring higher up and the antenna mast with red-white stripes
    b.add(cyl(.34, .3, .18, 16), white, 0, 7.4, 0); b.add(cyl(.38, .38, .04, 16), dark, 0, 7.51, 0);
    const stripes = new THREE.MeshStandardMaterial({ map: stripeTex("#e2322b", "#f4f4f4", 10), roughness: .5 });
    b.add(cyl(.06, .1, 2.6, 10), stripes, 0, 9.6, 0);
    b.build(minora);
    for(const y of [7.62, 10.95]){ const m = new THREE.Mesh(sph(.06, 8, 6), new THREE.MeshStandardMaterial({ color: "#ff2a1a", emissive: "#ff2a1a", emissiveIntensity: 1 })); m.position.y = y; minora.add(m); beacons.push(m); }
    minora.position.set(10.4, 0, -10.9); world.add(minora);
  }
  // New Year tree in the square (December and January)
  const archa = new THREE.Group(); {
    const b = new Batcher(), gm = mat("#1f6b3a"), gm2 = mat("#2a8048");
    b.add(cyl(.06, .08, .3, 8), mat("#6b4a2b"), 0, .15, 0); b.add(cyl(.32, .36, .12, 12), mat("#c0392b"), 0, .06, 0);
    [[.62, .55, .3], [.5, .5, .62], [.38, .45, .92], [.26, .4, 1.18], [.15, .32, 1.4]].forEach(([r, h, y], i) => b.add(cone(r, h, 14), i % 2 ? gm2 : gm, 0, y, 0));
    b.build(archa);
    const balls = ["#e0483e", "#f2c14e", "#2f8fc4", "#e6e6e6", "#c2367a"];
    for(let i = 0; i < 46; i++){ const k = i / 46, y = .3 + k * 1.15, r = (.6 - k * .48) * .92, a = i * 2.4; const m = new THREE.Mesh(sph(.035, 6, 5), new THREE.MeshStandardMaterial({ color: balls[i % 5], emissive: balls[i % 5], emissiveIntensity: .5, roughness: .3, metalness: .3 })); m.position.set(Math.cos(a) * r, y, Math.sin(a) * r); m.userData.ball = i; archa.add(m); }
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(.1), new THREE.MeshStandardMaterial({ color: "#ffd84a", emissive: "#ffc21a", emissiveIntensity: 1.6 })); star.position.y = 1.62; archa.add(star);
    archa.position.set(-1.15, 0, -2.75); archa.scale.setScalar(1.15); archa.visible = false; archa.traverse(m => { if(m.isMesh) m.castShadow = true; }); world.add(archa);
  }
  // ---------- 14-maktab (school) ----------
  {
    const cx = -3.1, cz = 3.2;
    st.add(rbox(3.6, 1.05, 1.1, .05), mat("#c8553d"), cx, .55, cz);
    st.add(rbox(1.1, 1.05, 2.4, .05), mat("#c8553d"), cx - 1.25, .55, cz + .65);
    st.add(rbox(3.7, .1, 1.2, .03), mat("#8d8f99"), cx, 1.1, cz); st.add(rbox(1.2, .1, 2.5, .03), mat("#8d8f99"), cx - 1.25, 1.1, cz + .65);
    st.add(box(3.62, .06, 1.12), mat("#f2efe6"), cx, .52, cz);
    windowsRow(st, "town", cx + .3, .34, cz + .56, 6, 2.4, 1); windowsRow(st, "town", cx + .3, .78, cz + .56, 6, 2.4, 1);
    windowsRow(st, "town", cx - .69, .34, cz + 1.1, 3, 1.4, 1, .16, .2, "z"); windowsRow(st, "town", cx - .69, .78, cz + 1.1, 3, 1.4, 1, .16, .2, "z");
    label("14-MAKTAB", cx + .3, .98, cz + .565, 1.1, .16, "#ffffff", "#8c2f22");
    // sports field
    st.add(box(2.4, .03, 1.5), mat("#4f9a5a"), cx + .6, .02, cz + 2.4);
    st.add(box(2.2, .035, .03), mat("#ffffff"), cx + .6, .025, cz + 2.4);
    for(const dx of [-1.1, 1.1]) st.add(box(.04, .2, .5), mat("#ffffff"), cx + .6 + dx, .12, cz + 2.4);
  }
  // ---------- poliklinika ----------
  {
    const cx = 3.2, cz = 2.3;
    st.add(rbox(2.6, 1.0, 1.1, .05), mat("#f4f6f7"), cx, .52, cz);
    st.add(rbox(2.7, .1, 1.2, .03), mat("#5aa9a1"), cx, 1.06, cz);
    st.add(box(2.62, .12, 1.12), mat("#5aa9a1"), cx, .3, cz);
    windowsRow(st, "town", cx, .72, cz + .56, 6, 2.1, 1);
    st.add(box(.12, .38, .05), mat("#1b9a8a"), cx + 1, .78, cz + .58); st.add(box(.38, .12, .05), mat("#1b9a8a"), cx + 1, .78, cz + .58);
    label("POLIKLINIKA", cx - .3, .3, cz + .57, 1.2, .12, "#ffffff", "#1b7f72");
  }
  // ---------- bazaar ----------
  {
    const cx = -3.4, cz = -6.3;
    const cols = [["#c0504d", "#f4efe6"], ["#3f6fb5", "#f4efe6"], ["#2f8f6b", "#f4efe6"], ["#d9a43b", "#f4efe6"]];
    for(let i = 0; i < 4; i++) for(let j = 0; j < 2; j++){
      const x = cx - 1.2 + i * .8, z = cz - .5 + j * 1.1;
      const t = stripeTex(cols[(i + j) % 4][0], cols[(i + j) % 4][1], 6, true);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(.72, .05, .8), new THREE.MeshStandardMaterial({ map: t, roughness: .9 })); roof.position.set(x, .62, z); roof.rotation.z = .08; roof.castShadow = true; world.add(roof);
      for(const dx of [-.33, .33]) for(const dz of [-.36, .36]) st.add(cyl(.015, .015, .6, 6), mat("#6d6d6d"), x + dx, .3, z + dz);
      st.add(rbox(.62, .28, .3, .03), mat("#a0784e"), x, .16, z + .15);
      for(let k = 0; k < 5; k++) st.add(sph(.05, 6, 5), mat(["#e74c3c", "#f39c12", "#27ae60", "#f1c40f", "#8e44ad"][(k + i) % 5]), x - .2 + k * .1, .33, z + .15);
    }
    label("MARKAZIY BOZOR", cx, 1.0, cz + 1.25, 1.6, .22, "#ffffff", "#8c2f22");
    st.add(cyl(.03, .03, .9, 6), mat("#6d6d6d"), cx - .78, .5, cz + 1.25); st.add(cyl(.03, .03, .9, 6), mat("#6d6d6d"), cx + .78, .5, cz + 1.25);
  }
  // ---------- multi-storey blocks: one box per tower with a window texture (lit windows at night) ----------
  const facade = (key, wall, glass) => {
    const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d");
    const e = document.createElement("canvas"); e.width = e.height = 256; const y = e.getContext("2d");
    const rr = rng(key.length * 97 + 7);
    x.fillStyle = wall; x.fillRect(0, 0, 256, 256); y.fillStyle = "#000"; y.fillRect(0, 0, 256, 256);
    for(let i = 0; i < 4; i++) for(let j = 0; j < 4; j++){
      const cx = i * 64, cy = j * 64;
      if(glass){ const g = x.createLinearGradient(cx, cy, cx + 64, cy + 64); g.addColorStop(0, "#9cc4e4"); g.addColorStop(1, "#3f6f9e"); x.fillStyle = g; x.fillRect(cx + 3, cy + 3, 58, 58); }
      else { x.fillStyle = "#33414f"; x.fillRect(cx + 16, cy + 14, 32, 36); x.fillStyle = "rgba(255,255,255,.18)"; x.fillRect(cx + 16, cy + 14, 12, 36); x.fillStyle = "rgba(0,0,0,.12)"; x.fillRect(cx + 12, cy + 50, 40, 4); }
      if(rr() < .58){ y.fillStyle = rr() < .8 ? "#ffffff" : "#bcd8ff"; glass ? y.fillRect(cx + 6, cy + 6, 52, 52) : y.fillRect(cx + 16, cy + 14, 32, 36); }
    }
    const t = new THREE.CanvasTexture(c), te = new THREE.CanvasTexture(e);
    for(const q of [t, te]){ q.wrapS = q.wrapT = THREE.RepeatWrapping; q.anisotropy = 4; } t.colorSpace = te.colorSpace = THREE.SRGBColorSpace;
    return (winMats[key] = new THREE.MeshStandardMaterial({ map: t, emissiveMap: te, emissive: glass ? "#6f93b8" : "#d99a45", emissiveIntensity: 0, roughness: glass ? .25 : .75, metalness: glass ? .45 : 0 }));
  };
  const FAC = [facade("apt_a", "#ebe3d1"), facade("apt_b", "#d9dde2"), facade("apt_c", "#ecd2bf"), facade("apt_d", "#cfdde6")], FAC_G = facade("apt_g", "#5f8fc0", true);
  const roofMat = mat("#8a9099"), towerCaps = [];
  // a tower block: floors of .3, the window grid follows the size (one cell ~ .3 wide)
  function tower(x, z, ry, W, D, floors, m, base = 0){
    const H = floors * .3, g = new THREE.BoxGeometry(W, H, D), uv = g.attributes.uv;
    const fw = [D, D, 0, 0, W, W]; // +x, -x, +y, -y, +z, -z face widths
    for(let f = 0; f < 6; f++) for(let k = 0; k < 4; k++){ const i = f * 4 + k; if(!fw[f]){ uv.setXY(i, .01, .01); continue; } uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(fw[f] / .3)) / 4, uv.getY(i) * floors / 4); }
    st.add(g, m, x, base + H / 2, z, ry);
    st.add(box(W + .06, .06, D + .06), roofMat, x, base + H + .03, z, ry);
    st.add(box(W * .32, .2, D * .32), roofMat, x, base + H + .16, z, ry);
    towerCaps.push([x, base + H + .065, z, ry, W, D]);
  }
  // ---------- shops: a glass shop window, an awning and a sign; pharmacies with the green cross ----------
  const shopGlass = winMats.shop = new THREE.MeshStandardMaterial({ color: "#86b4cf", emissive: "#fff0c8", emissiveIntensity: 0, roughness: .12, metalness: .3 });
  const SHOP = {
    DORIXONA: ["#ffffff", "#1f9a55", "#1f9a55"], SUPERMARKET: ["#ffffff", "#d62f2f", "#f2c14e"], NON: ["#5a3410", "#f2c14e", "#c8762a"], KAFE: ["#ffffff", "#6b3f2a", "#e9d8b8"],
    "MEVA-SABZAVOT": ["#ffffff", "#3f8f4a", "#e98f2f"], KIYIM: ["#ffffff", "#7a3fb0", "#efe6f6"], TELEFONLAR: ["#ffffff", "#2f5d9a", "#dfe9f5"], "DO'KON": ["#ffffff", "#c46a1a", "#f4e3c8"], BANK: ["#ffffff", "#0d6b74", "#dceff0"]
  };
  const crossMat = new THREE.MeshStandardMaterial({ map: textTex("+", { w: 128, h: 128, fg: "#ffffff", bg: "#1f9a55" }), emissive: "#1f9a55", emissiveIntensity: .7, side: THREE.DoubleSide, roughness: .5 });
  // a shop front on the +z face of a building of width W and depth D at (x, z) turned by ry
  function shopFront(x, z, ry, W, D, kind){
    const [fg, bg, aw] = SHOP[kind] || SHOP["DO'KON"], s0 = Math.sin(ry), c0 = Math.cos(ry), L = (lx, lz) => [x + lx * c0 + lz * s0, z - lx * s0 + lz * c0];
    let p = L(0, D / 2 + .012); st.add(box(W - .1, .24, .02), shopGlass, p[0], .14, p[1], ry); st.add(box(W - .06, .03, .03), mat("#3a3f46"), p[0], .275, p[1], ry); st.add(box(.13, .24, .025), mat("#3a3f46"), p[0] + c0 * (W / 2 - .14), .13, p[1] - s0 * (W / 2 - .14), ry);
    p = L(0, D / 2 + .09); st.addM(box(W - .04, .025, .17), mat(aw, { r: .8 }), new THREE.Matrix4().compose(new THREE.Vector3(p[0], .31, p[1]), new THREE.Quaternion().setFromEuler(new THREE.Euler(.32, ry, 0, "YXZ")), new THREE.Vector3(1, 1, 1)));
    p = L(0, D / 2 + .016); label(kind, p[0], .41, p[1], W - .08, .11, fg, bg, ry);
    if(kind === "DORIXONA"){ p = L(W / 2 + .02, D / 2 + .06); const cr = new THREE.Mesh(new THREE.PlaneGeometry(.16, .16), crossMat); cr.position.set(p[0], .5, p[1]); cr.rotation.y = ry + Math.PI / 2; world.add(cr); }
  }
  function shop(x, z, ry, kind, floors){
    const W = .84, D = .8, H = .3 + floors * .3;
    st.add(box(W, .3, D), mat("#efe9df"), x, .15, z, ry);
    if(floors) tower(x, z, ry, W, D, floors, FAC[(Math.round(x * 3) & 3)], .3);
    else st.add(box(W + .04, .05, D + .04), roofMat, x, .32, z, ry);
    shopFront(x, z, ry, W, D, kind);
  }
  // ---------- Kenney town blocks ----------
  const kb = ["building-small-a", "building-small-b", "building-small-c", "building-small-d"];
  const townSpots = [[-4.4, -7.4], [-4.4, -1.95], [-3.5, -1.95], [-2.6, -1.95], [3, -1.95], [4, -1.95], [4.4, -1.95], [3, -7.4], [4, -7.4], [4.4, -6.5], [3.5, -6.0], [4.4, -5.3], [3.5, -4.7], [4.4, -4.1],
    [1.6, 5.2], [2.8, 5.2], [4, 5.2], [4.4, 6.3], [1.6, 7.35], [2.8, 7.35], [4, 7.35], [4.4, 7.35], [-1.4, 7.35], [-4.4, 7.35], [-1.4, 1.95], [1.6, 1.95]];
  const SHOPS = ["DORIXONA", "SUPERMARKET", "NON", "KAFE", "MEVA-SABZAVOT", "KIYIM", "TELEFONLAR", "DORIXONA", "DO'KON", "KAFE", "NON", "SUPERMARKET", "KIYIM"];
  townSpots.forEach(([x, z], i) => { const ry = (z > 0 ? Math.PI : 0) + (x < -3 && z < 0 ? Math.PI / 2 : 0); if(i % 2) tower(x, z, ry, .82, .8, 7 + (i * 3) % 4, FAC[i % 4]); else shop(x, z, ry, SHOPS[(i / 2) % SHOPS.length], i % 4 ? 1 : 0); });
  // outer ring of apartment blocks along the avenue
  const AVE_SHOP = ["SUPERMARKET", "KAFE", "DORIXONA", "BANK", "TELEFONLAR", "BANK", "DORIXONA", "KIYIM"]; let aveI = 0;
  for(const [x, z, r, f, gl] of [[-8, -1.9, 0, 18, 1], [-9.2, -1.9, 0, 14, 0], [-10.4, -1.9, 0, 12, 0], [-8, 1.9, Math.PI, 14, 0], [-9.2, 1.9, Math.PI, 16, 1], [8, 1.9, Math.PI, 18, 1], [12, 1.9, Math.PI, 13, 0], [12.3, -1.9, 0, 12, 0]]) { tower(x, Math.sign(z) * 2.02, r, .95, .95, f, gl ? FAC_G : FAC[(f + Math.round(x)) & 3]); shopFront(x, Math.sign(z) * 2.02, r, .95, .95, AVE_SHOP[aveI++ % 8]); }

  // free ground: no road, house, reserved area or landmark
  function onRoadOf(r, x, z){ const L = Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1]), ux = (r.b[0] - r.a[0]) / L, uz = (r.b[1] - r.a[1]) / L; const px = x - r.a[0], pz = z - r.a[1]; const t = px * ux + pz * uz; return t >= -r.hw - .01 && t <= L + r.hw + .01 && Math.abs(-px * uz + pz * ux) <= r.hw + .01; }
  const LANDMARK = [[2, -19.7, 7.2, -15.5], [-6, -16.7, -1.8, -15], [-13.6, -11, 13.6, 11], [-15.2, -9.2, -10.8, -5], [KILN.x - 2.2, KILN.z - 1.2, KILN.x + 2.2, KILN.z + 2], [7, -9, 14, -2.2]];
  function isFree(x, z, r){
    const q = [x - r, z - r, x + r, z + r]; const ov = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    if(ROADS.some(rd => { const x0 = Math.min(rd.a[0], rd.b[0]) - rd.hw, x1 = Math.max(rd.a[0], rd.b[0]) + rd.hw, z0 = Math.min(rd.a[1], rd.b[1]) - rd.hw, z1 = Math.max(rd.a[1], rd.b[1]) + rd.hw; return ov(q, [x0, z0, x1, z1]); })) return false;
    if(HOUSES.some(h => ov(q, h.rect))) return false;
    if(LANDMARK.some(l => ov(q, l))) return false;
    if(Math.abs(z + 13.6) < .9 && x > -30.5 && x < 26.5) return false;
    return true;
  }
  // ---------- mahalla houses ----------
  const roofCols = ["#3f8f6b", "#4a7fb5", "#b5483f", "#5c7a8a", "#8a6f4f"];
  const wallCols = ["#efe6d2", "#e7dcc5", "#f3efe6", "#e2d4b8"];
  const houseRoofGeo = (() => { const g = new THREE.ConeGeometry(.62, .32, 4, 1); g.rotateY(Math.PI / 4); return g; })();
  const snowCaps = [];
  const snowCapMat = mat("#f7f9fc");
  const capB = new Batcher();
  const villWall = ["#d2b98f", "#c9ad83", "#dcc6a0", "#c4a77c"], villRoof = mat("#8d7a5c", { r: .95 }), hay = mat("#d9b45a", { r: 1 }), shed = mat("#8a6a48");
  const hash = (x, z, k = 1) => { const v = Math.sin(x * 12.9898 * k + z * 78.233) * 43758.5453; return v - Math.floor(v); };
  const house = (h, key) => {
    const { x, z, ry, w, d } = h;
    const u = urb(x, z), r1 = hash(x, z), r2 = hash(x, z, 3.7);
    const s0 = Math.sin(ry), c0 = Math.cos(ry), L = (lx, lz) => [x + lx * c0 + lz * s0, z - lx * s0 + lz * c0];
    if(!h.me){
      // near the centre: multi-storey blocks, taller the closer they are
      if(r1 < Math.max(0, Math.min(.75, (17 - u) / 8))){
        const fl = Math.max(5, Math.min(12, Math.round(5 + (17 - u) * .75 + r2 * 2)));
        const p = L(0, .12); tower(p[0], p[1], ry, Math.min(w + .45, 1.35), d + .35, fl, FAC[Math.floor(r2 * 4)]);
        const e = L(0, (d + .35) / 2 + .1); st.add(box(.34, .04, .18), roofMat, e[0], .34, e[1], ry); st.add(box(.22, .3, .02), gateMat, e[0], .15, e[1], ry);
        return;
      }
      // the outer villages: small one-storey cottages, a wooden fence, a vegetable patch and a shed
      if(r2 < Math.max(0, Math.min(1, (u - 21) / 7))){ cottage(h, key, L, styleOf(h, r1), r1, r2, 1, true); return; }
    }
    // around the town: two-storey houses become common; further out one storey
    const two = !h.me && r1 < Math.max(0, Math.min(.85, (25 - u) / 9));
    cottage(h, key, L, h.me ? "de" : styleOf(h, r1), r1, r2, two ? 2 : 1, false);
  };
  // two house styles: German half-timbered (white plaster, dark beams, shutters, steep tiled gable roof)
  // and Japanese (dark timber, shoji windows, low hipped grey roof, a veranda); each mahalla keeps mostly one
  const MAH_IDX = Object.fromEntries(MAHALLAS.map((m, i) => [m.id, i]));
  const styleOf = (h, r) => { const base = (MAH_IDX[h.mah] || 0) % 2 ? "jp" : "de"; return r > .82 ? (base === "de" ? "jp" : "de") : base; };
  const HTEX = {};
  function houseTex(style, v){
    const k = style + v; if(HTEX[k]) return HTEX[k];
    const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d");
    const e = document.createElement("canvas"); e.width = 256; e.height = 128; const y = e.getContext("2d"); y.fillStyle = "#000"; y.fillRect(0, 0, 256, 128);
    for(let b = 0; b < 2; b++){
      const x0 = b * 128, lit = (b + v) % 2 === 0;
      if(style === "de"){
        x.fillStyle = ["#f4efe4", "#efe2c4", "#f1e6b8"][v % 3]; x.fillRect(x0, 0, 128, 128);
        x.fillStyle = x.strokeStyle = "#4a3222"; x.fillRect(x0, 0, 128, 9); x.fillRect(x0, 119, 128, 9); x.fillRect(x0, 0, 8, 128); x.fillRect(x0 + 120, 0, 8, 128); x.fillRect(x0, 92, 128, 6);
        x.lineWidth = 6; x.beginPath(); x.moveTo(x0 + 8, 119); x.lineTo(x0 + 30, 95); x.moveTo(x0 + 120, 119); x.lineTo(x0 + 98, 95); x.stroke();
        x.fillStyle = "#3f7a4a"; x.fillRect(x0 + 22, 22, 14, 64); x.fillRect(x0 + 92, 22, 14, 64); x.fillStyle = "rgba(0,0,0,.25)"; for(let k = 26; k < 86; k += 8){ x.fillRect(x0 + 22, k, 14, 2); x.fillRect(x0 + 92, k, 14, 2); }
        x.fillStyle = "#ffffff"; x.fillRect(x0 + 36, 22, 56, 64);
        const g = x.createLinearGradient(0, 26, 0, 82); g.addColorStop(0, "#56789a"); g.addColorStop(1, "#2c3d50"); x.fillStyle = g; x.fillRect(x0 + 40, 26, 48, 56);
        x.fillStyle = "#ffffff"; x.fillRect(x0 + 62, 26, 4, 56); x.fillRect(x0 + 40, 50, 48, 4);
        x.fillStyle = "#7a4a2a"; x.fillRect(x0 + 34, 86, 60, 7); x.fillStyle = "#d9475a"; for(let k = 0; k < 7; k++){ x.beginPath(); x.arc(x0 + 40 + k * 8, 84, 3.5, 0, 7); x.fill(); }
        if(lit){ y.fillStyle = "#ffffff"; y.fillRect(x0 + 40, 26, 48, 56); }
      } else {
        x.fillStyle = "#efe8d8"; x.fillRect(x0, 0, 128, 128);
        x.fillStyle = v % 2 ? "#5a3e2c" : "#4a3427"; x.fillRect(x0, 76, 128, 52); x.fillStyle = "rgba(0,0,0,.28)"; for(let k = 4; k < 128; k += 11) x.fillRect(x0 + k, 76, 2, 52);
        x.fillStyle = "#2f2119"; x.fillRect(x0, 0, 10, 128); x.fillRect(x0 + 118, 0, 10, 128); x.fillRect(x0, 0, 128, 8); x.fillRect(x0, 70, 128, 8);
        x.fillStyle = "#f6efdc"; x.fillRect(x0 + 24, 16, 80, 48); x.fillStyle = "#5a4030";
        for(let k = 0; k <= 4; k++) x.fillRect(x0 + 24 + k * 19.5, 16, 3, 48); for(let k = 0; k <= 4; k++) x.fillRect(x0 + 24, 16 + k * 11.5, 80, 3);
        if(lit){ y.fillStyle = "#ffffff"; y.fillRect(x0 + 24, 16, 80, 48); }
      }
    }
    const t = new THREE.CanvasTexture(c), te = new THREE.CanvasTexture(e);
    for(const q of [t, te]){ q.wrapS = q.wrapT = THREE.RepeatWrapping; q.colorSpace = THREE.SRGBColorSpace; q.anisotropy = 4; }
    return (HTEX[k] = [t, te]);
  }
  // one material per style, colour and district (so a district can be blacked out at night)
  const houseMat = (key, style, v) => { const k = "h_" + key + "_" + style + v; if(winMats[k]) return winMats[k]; const [t, te] = houseTex(style, v); return (winMats[k] = new THREE.MeshStandardMaterial({ map: t, emissiveMap: te, emissive: style === "de" ? "#ffcf8a" : "#ffdcaa", emissiveIntensity: 0, roughness: .85 })); };
  // a box whose sides repeat the facade texture: one window bay every ~.42, one row per storey
  function facadeBox(W, H, D, floors){
    const g = new THREE.BoxGeometry(W, H, D), uv = g.attributes.uv, fw = [D, D, 0, 0, W, W];
    for(let f = 0; f < 6; f++) for(let k = 0; k < 4; k++){ const i = f * 4 + k; if(!fw[f]){ uv.setXY(i, .02, .02); continue; } uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(fw[f] / .42)) / 2, uv.getY(i) * floors); }
    return g;
  }
  const gableGeo = (() => { const sh = new THREE.Shape([new THREE.Vector2(-.5, 0), new THREE.Vector2(.5, 0), new THREE.Vector2(0, 1)]); const g = new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -.5); g.rotateY(Math.PI / 2); return g; })();
  const roofDE = [mat("#a9472f", { r: .7 }), mat("#8e3a2a", { r: .7 }), mat("#5a5f6a", { r: .6 })], roofJP = mat("#3d424a", { r: .55, m: .2 });
  const doorDE = mat("#5b3a24"), doorJP = mat("#d8ccb0"), darkWood = mat("#3a2a20"), hedge = mat("#4a7d44", { r: .95 }), picket = mat("#b9935f"), whiteM = mat("#f2f2f0"), chim = mat("#8a3a2c"), soil = mat("#6b4a32", { r: 1 }), sprout = mat("#5f9a3f");
  function cottage(h, key, L, style, r1, r2, floors, village){
    const { x, z, ry } = h, w = village ? h.w * .92 : h.w, d = village ? h.d * .92 : h.d, H = floors * .36;
    const v = Math.floor(r2 * 3) % (style === "de" ? 3 : 2);
    st.add(facadeBox(w, H, d, floors), houseMat(key, style, v), x, H / 2, z, ry);
    let p;
    if(style === "de"){
      const rh = Math.min(.5, d * .72), rm = roofDE[(h.roof < 0 ? 0 : h.roof) % 3];
      st.add(gableGeo, rm, x, H, z, ry, w + .14, rh, d + .16);
      capB.add(gableGeo, snowCapMat, x, H + .012, z, ry, w + .18, rh + .02, d + .2);
      p = L(w * .28, -d * .1); st.add(box(.08, .22, .08), chim, p[0], H + rh * .6, p[1], ry);
      p = L(0, d / 2 + .012); st.add(box(.15, .26, .025), doorDE, p[0], .13, p[1], ry); p = L(0, d / 2 + .06); st.add(box(.24, .025, .11), rm, p[0], .29, p[1], ry);
    } else {
      st.add(houseRoofGeo, roofJP, x, H + .12, z, ry, (w + .2) / .82 * 1.04, .82, (d + .2) / .82 * 1.04);
      capB.add(houseRoofGeo, snowCapMat, x, H + .15, z, ry, (w + .2) / .82 * .98, .74, (d + .2) / .82 * .98);
      st.add(box(w * .45, .035, .05), darkWood, x, H + .38, z, ry);
      p = L(0, d / 2 + .012); st.add(box(.2, .25, .02), doorJP, p[0], .125, p[1], ry); st.add(box(.22, .27, .015), darkWood, p[0], .135, p[1], ry);
      p = L(0, d / 2 + .08); st.add(box(w * .72, .035, .14), mat("#8a6a48"), p[0], .03, p[1], ry);
    }
    // the yard: a hedge (German) or a dark wooden fence (Japanese); out in the villages a low picket fence
    const fw = (w + .5) / 2, fm = village ? picket : style === "de" ? hedge : darkWood, fh = village ? .12 : style === "de" ? .15 : .18, ft = village ? .03 : style === "de" ? .09 : .04;
    p = L(-(fw + .2) / 2, d / 2 + .45); st.add(box(fw - .2, fh, ft), fm, p[0], fh / 2, p[1], ry);
    p = L((fw + .2) / 2, d / 2 + .45); st.add(box(fw - .2, fh, ft), fm, p[0], fh / 2, p[1], ry);
    p = L(-fw, d / 2 + .05); st.add(box(ft, fh, .8), fm, p[0], fh / 2, p[1], ry);
    p = L(fw, d / 2 + .05); st.add(box(ft, fh, .8), fm, p[0], fh / 2, p[1], ry);
    p = L(0, d / 2 + .45); st.add(box(.36, fh + .03, .025), style === "de" ? whiteM : darkWood, p[0], (fh + .03) / 2, p[1], ry);
    if(style === "jp" && !village){ st.add(box(.48, .025, .1), roofJP, p[0], .26, p[1], ry); for(const sx of [-.2, .2]){ const q = L(sx, d / 2 + .45); st.add(box(.03, .26, .03), darkWood, q[0], .13, q[1], ry); } }
    if(village){
      p = L(-w / 2 - .02, -d / 2 + .1); st.add(box(.38, .02, .3), soil, p[0], .02, p[1], ry); for(let k = -1; k <= 1; k++){ const q = L(-w / 2 - .02, -d / 2 + .1 + k * .09); st.add(box(.34, .035, .025), sprout, q[0], .035, q[1], ry); }
      p = L(w / 2 + .05, -d / 2 + .15); st.add(box(.22, .2, .2), mat("#8a6a48"), p[0], .1, p[1], ry); st.add(box(.26, .03, .24), roofDE[2], p[0], .215, p[1], ry);
    }
    p = L(.25, d / 2 + .25); if(h.tree || (village && r1 > .7)) treeRound(p[0], p[1], .55 + r2 * .25, () => (Math.abs(x * 13 + z) % 1));
  }
  const gateMat = mat("#5f7f8f", { m: .4, r: .5 });
  // deciduous trees (season-aware)
  const leafMats = { spring: mat("#7cc35a"), summer: mat("#4e9a43"), autumn: mat("#d9902f"), winter: mat("#4e9a43") };
  const leafMesh = []; const trunkMat = mat("#7a5634");
  const leafB = new Batcher();
  function treeRound(x, z, s, rr){ st.add(cyl(.035 * s, .05 * s, .5 * s, 6), trunkMat, x, .25 * s, z); leafB.add(sph(.32 * s, 8, 6), leafMats.summer, x, .62 * s, z, rr() * 3, 1, .9, 1); }
  function poplar(x, z, s){ st.add(cyl(.03 * s, .04 * s, .4 * s, 6), trunkMat, x, .2 * s, z); leafB.add(sph(.2 * s, 7, 7), leafMats.summer, x, .95 * s, z, 0, 1, 3.2, 1); }
  const mahalla = (cx, cz, nx, nz, key, seed, gap = 1.45) => {
    const rr = rng(seed);
    for(let i = 0; i < nx; i++) for(let j = 0; j < nz; j++){
      if(rr() < .08) continue;
      house(cx + i * gap + (rr() - .5) * .2, cz + j * 1.55, (j % 2 ? Math.PI : 0) + (rr() - .5) * .06, key, rr);
    }
  };
  // houses of the 16 mahallas, along their streets (the plan keeps them off the roads)
  for(const h of HOUSES) house(h, h.me ? "home" : ["navbahor", "shorkol", "oqsoy"].includes(h.mah) ? h.mah : "town");
  for(const [x, y, z, ry, W, D] of towerCaps) capB.add(box(W - .02, .03, D - .02), snowCapMat, x, y, z, ry);
  // mahalla name boards where a street leaves a main road
  {
    const signs = {}, signTex = {}, signMat = {}; const brd = mat("#1f5fa8"), post = mat("#9aa3ad", { m: .5, r: .4 });
    // a board on each side of the street, just off the road, facing the cars that turn in
    const put = (m, x, z, fx, fz, hw) => {
      if((signs[m.id] = (signs[m.id] || 0) + 1) > 2) return;
      const rx = -fz, rz = fx, ry = Math.atan2(-fx, -fz);
      const t = signTex[m.id] || (signTex[m.id] = textTex([m.n.toUpperCase(), "mahallasi"], { w: 384, h: 112, fg: "#ffffff", bg: "#1f5fa8" }));
      const sm = signMat[m.id] || (signMat[m.id] = new THREE.MeshStandardMaterial({ map: t, roughness: .6 }));
      for(const side of [1, -1]){
        const o = hw + .34, px = x + rx * o * side, pz = z + rz * o * side;
        for(const k of [-.2, .2]) st.add(cyl(.016, .016, .5, 6), post, px + rx * k, .25, pz + rz * k);
        const b = new THREE.Mesh(new THREE.PlaneGeometry(.5, .15), sm); b.position.set(px, .55, pz); b.rotation.y = ry; addFlat(b);
        st.add(box(.52, .17, .02), brd, px - Math.sin(ry) * .012, .55, pz - Math.cos(ry) * .012, ry);
      }
    };
    for(const r of ROADS){
      if(r.kind !== "lane") continue;
      const L = Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1]), ux = (r.b[0] - r.a[0]) / L, uz = (r.b[1] - r.a[1]) / L;
      const pts = [];
      for(const [P, d] of [[r.a, 1], [r.b, -1]]){ const on = ROADS.find(q => q !== r && q.kind !== "lane" && onRoadOf(q, P[0], P[1])); if(on) pts.push([P[0], P[1], d]); }
      for(const q of ROADS){ if(q.kind === "lane" || Math.abs(ux * (q.b[1] - q.a[1]) - uz * (q.b[0] - q.a[0])) < .5) continue; const cx = Math.abs(ux) > .5 ? q.a[0] : r.a[0], cz = Math.abs(ux) > .5 ? r.a[1] : q.a[1]; if(onRoadOf(q, cx, cz) && onRoadOf(r, cx, cz)){ pts.push([cx, cz, 1], [cx, cz, -1]); } }
      for(const [x, z, d] of pts){ const qx = x + ux * d * 1.2, qz = z + uz * d * 1.2; const m = mahallaAt(qx, qz + .01) || mahallaAt(qx + .01, qz); if(m && onRoadOf(r, qx, qz)) put(m, qx, qz, ux * d, uz * d, r.hw); }
    }
  }
  // poplars along the canal and the river bank, where nothing else stands
  for(let x = -29; x <= 24; x += 1.3){ if(isFree(x, -12.55, .3)) poplar(x, -12.55, 1.05); if(isFree(x + .6, -14.65, .3)) poplar(x + .6, -14.65, 1.0); }
  for(let z = -30; z <= 30; z += 1.6){ if(isFree(21.3, z, .3)) poplar(21.3, z, 1.1); }

  // ---------- park (Istiqlol bog'i) ----------
  const parkG = new THREE.Group(); world.add(parkG);
  {
    const cx = 10.5, cz = -5.6;
    st.add(box(6.4, .03, 6), mat("#6fb05a"), cx, .015, cz);
    st.add(box(6.4, .035, .5), mat("#d8cfb8"), cx, .02, cz); st.add(box(.5, .035, 6), mat("#d8cfb8"), cx, .02, cz);
    inst.add("pavement-fountain", cx, 0, cz);
    const rr = rng(77);
    for(let i = 0; i < 26; i++){ const x = cx - 2.9 + rr() * 5.8, z = cz - 2.7 + rr() * 5.4; if(Math.abs(x - cx) < .6 || Math.abs(z - cz) < .6) continue; treeRound(x, z, .9 + rr() * .5, rr); }
    for(const [x, z] of [[cx - 1.2, cz + .45], [cx + 1.2, cz - .45]]) st.add(rbox(.5, .08, .15, .02), mat("#8b5a2b"), x, .14, z);
  }
  // ---------- industrial + brick kiln ----------
  for(const [x, z] of [[-14, -8], [-12.8, -8], [-11.6, -8], [-14, -6], [-12.8, -6]]) inst.add("building-garage", x, 0, z, 0, 1.1);
  const kiln = { x: KILN.x, z: KILN.z };
  st.add(rbox(3.2, .5, 1.3, .05), mat("#9b5b45"), kiln.x, .26, kiln.z);
  st.add(rbox(3.3, .08, 1.4, .02), mat("#5d5f66"), kiln.x, .54, kiln.z);
  st.add(cyl(.18, .26, 2.6, 10), mat("#a4644c"), kiln.x + 1.2, 1.3, kiln.z - .2);
  for(let i = 0; i < 6; i++) st.add(rbox(.5, .3, .3, .02), mat("#b5654a"), kiln.x - 1.4 + (i % 3) * .55, .16, kiln.z + 1.1 + Math.floor(i / 3) * .35);
  label("G'ISHT ZAVODI", kiln.x - .4, .38, kiln.z + .66, 1.4, .16, "#ffffff", "#6b3426");

  // the five-storey block where the hokim lives first
  {
    const { x, z, w, d } = DOM, pan = mat("#e9e2d3"), pan2 = mat("#d7cdb9"), roof = mat("#7c838c"), bal = mat("#c9c2b2");
    st.add(box(w, 1.6, d), pan, x, .8, z); st.add(box(w + .06, .06, d + .06), roof, x, 1.63, z);
    for(let f = 0; f < 5; f++) for(let i = 0; i < 8; i++){ const wx = x - w / 2 + .25 + i * (w - .5) / 7, wy = .2 + f * .3; st.add(box(.16, .17, .02), winMat("dom"), wx, wy, z - d / 2 - .005); if(i % 2 === 0 && f > 0) st.add(box(.34, .03, .1), bal, wx + .11, wy - .1, z - d / 2 - .05); }
    for(let f = 0; f < 5; f++) for(let i = 0; i < 8; i++) st.add(box(.16, .17, .02), winMat("dom"), x - w / 2 + .25 + i * (w - .5) / 7, .2 + f * .3, z + d / 2 + .005);
    for(const k of [-1, 1]) st.add(box(.06, 1.6, d + .02), pan2, x + k * w / 4, .8, z);
    st.add(box(.32, .38, .03), mat("#4a3426"), x, .19, z - d / 2 - .01); st.add(box(.5, .03, .3), roof, x, .42, z - d / 2 - .15);
    label("12-UY", x + .5, .42, z - d / 2 - .02, .34, .1, "#ffffff", "#2f5d9a", Math.PI);
    // car park between the block and the street: slots left and right of the entrance path
    const lz = 13.5, pav = mat("#55595f", { r: .9 }), line = mat("#f2f2f0");
    st.add(box(3.4, .02, .8), pav, x, .012, lz); st.add(box(3.44, .04, .03), kerbMat, x, .02, lz + .41);
    st.add(box(.36, .022, .82), mat("#c9c2b2"), x, .016, lz);
    const slots = [-1.36, -.98, -.6, .6, .98, 1.36];
    for(const sx of [-1.55, -1.17, -.79, -.41, .41, .79, 1.17, 1.55]) st.add(box(.018, .024, .62), line, x + sx, .018, lz + .05);
    [[-1.36, "gentra", "#c9ced4"], [.98, "tracker", "#1f3a6b"], [1.36, "cobalt", "#f2f2f0"]].forEach(([sx, md, col]) => { const c = makeVehicle(md, .3, col); c.position.set(x + sx, 0, lz + .02); c.rotation.y = 0; world.add(c); });
    st.add(cyl(.012, .012, .5, 5), mat("#9aa3ad"), x - 1.75, .25, lz - .3); label("P", x - 1.75, .52, lz - .3, .14, .14, "#ffffff", "#2f5d9a", Math.PI);
  }
  // a bench by the hokim's own gate
  st.add(rbox(.4, .07, .12, .02), mat("#8b5a2b"), MY_HOUSE.x + .45, .1, MY_HOUSE.z - .95);

  // ---------- Kenney trees around ----------
  const rr2 = rng(5);
  for(let i = 0; i < 420; i++){
    const x = Math.round(-44 + rr2() * 92), z = Math.round(-34 + rr2() * 68);
    if(Math.abs(x) < 14 && Math.abs(z) < 11) continue; if(x > 7 && x < 14 && z < -2 && z > -9) continue;
    if(z < -14.4 && z > -25.6 && x > -34.5 && x < 20.5) continue; // fields
    if(x > 21 && x < 28.5) continue; // river
    if(!isFree(x, z, .75)) continue;
    inst.add(rr2() < .5 ? "grass-trees" : "grass-trees-tall", x, 0, z, Math.floor(rr2() * 4) * Math.PI / 2);
  }

  inst.build(world);
  st.build(world);
  const leafMeshes = leafB.build(world, { cast: true });
  const capMeshes = capB.build(world, { cast: false }); capMeshes.forEach(m => m.visible = false);

  // ---------- dynamic: construction sites & optional buildings ----------
  const sites = {};
  const SITE = {
    bogcha: [9.5, 4.4], maktab_ilova: [-1.2, 6.6], suv: [17.8, 8.6], park: [10.5, -5.6], it: [-1.5, -6.8], zavod_yangi: [-11.8, -10.4], bekat: [12, 2.2], sel_dambasi: [21.2, -6.5], issiqxona: [-6, -19],
    yangi_bozor: [-16, -2.3], shifoxona: [-17, -10.8], lunapark: [4.6, -17.6], oybarchin: [-3.9, -15.85]
  };
  // ---------- venues: a sign in a group, people wandering in a box, a lunapark and an ice palace ----------
  function gSign(g, text, x, y, z, w, h, fg, bg, ry = 0){ const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: textTex(text, { w: 512, h: Math.max(48, Math.round(512 * h / w)), fg, bg }), roughness: .6, emissive: "#222222" })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; }
  function wanderers(g, n, x0, x1, z0, z1, seed, kids = 0){
    const rr = rng(seed), out = [];
    for(let i = 0; i < n; i++){ const p = makePerson(personSpec(Math.floor(rr() * 99999), i < kids ? { age: "child" } : {}), "happy"); p.scale.setScalar(PS); p.position.set(x0 + rr() * (x1 - x0), 0, z0 + rr() * (z1 - z0)); p.userData.goal = null; p.userData.rest = rr() * 3; g.add(p); out.push(p); }
    return (dt, t, show) => { for(let i = 0; i < out.length; i++){ const p = out[i]; p.visible = i < show; if(!p.visible) continue; const u = p.userData;
      if(u.rest > 0){ u.rest -= dt; u.anim = "idle"; } else { if(!u.goal) u.goal = [x0 + rr() * (x1 - x0), z0 + rr() * (z1 - z0)]; const dx = u.goal[0] - p.position.x, dz = u.goal[1] - p.position.z, d = Math.hypot(dx, dz);
        if(d < .05){ u.goal = null; u.rest = 1 + rr() * 4; } else { p.position.x += dx / d * .24 * dt; p.position.z += dz / d * .24 * dt; p.rotation.y = Math.atan2(dx, dz); u.anim = "walk"; } }
      animPerson(p, t, dt); } };
  }
  const near = (g, r) => Math.hypot(g.position.x - controls.target.x, g.position.z - controls.target.z) < r;
  function buildLunapark(g){
    const L = new THREE.Group(); L.rotation.y = -Math.PI / 2; g.add(L); // the entrance faces the road to the west
    const add = (geo, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = true; L.add(o); return o; };
    const C = ["#e0483e", "#f2c14e", "#2f8fc4", "#3fa36b", "#c2367a", "#e98f2f"];
    add(box(4, .04, 5), mat("#ddd0b6"), 0, .03, 0); add(cyl(1.0, 1.0, .02, 28), mat("#c9b27e"), .2, .055, .4);
    for(const [x, z, w, d] of [[-2, 0, .05, 5], [2, 0, .05, 5], [0, -2.5, 4, .05], [-1.27, 2.5, 1.46, .05], [1.27, 2.5, 1.46, .05]]) add(box(w, .14, d), mat("#f2f2f0"), x, .09, z);
    for(const x of [-.55, .55]) add(cyl(.06, .07, .85, 10), mat("#e0483e"), x, .43, 2.5);
    gSign(L, "LUNAPARK", 0, .84, 2.52, 1.3, .22, "#ffffff", "#c2367a"); gSign(L, "LUNAPARK", 0, .84, 2.48, 1.3, .22, "#ffffff", "#c2367a", Math.PI);
    // Ferris wheel
    const wx = -.95, wz = -1.25, hub = 1.4, steel = mat("#c3c9d1", { m: .5, r: .4 });
    for(const sz of [-.2, .2]) for(const sx of [-.5, .5]){ const leg = add(cyl(.03, .03, 1.5, 6), steel, wx + sx / 2, hub / 2, wz + sz); leg.rotation.z = -sx * .62; }
    const wheel = new THREE.Group(); wheel.position.set(wx, hub, wz); L.add(wheel);
    for(const z of [-.12, .12]){ const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, .025, 6, 36), steel); ring.position.z = z; wheel.add(ring); }
    const cabins = [];
    for(let i = 0; i < 10; i++){ const a = i / 10 * Math.PI * 2; const sp = new THREE.Mesh(box(.025, 1.05, .025), steel); sp.position.set(Math.sin(a) * .52, Math.cos(a) * .52, 0); sp.rotation.z = -a; wheel.add(sp);
      const piv = new THREE.Group(); piv.position.set(Math.sin(a) * 1.05, Math.cos(a) * 1.05, 0); wheel.add(piv); const cab = new THREE.Mesh(rbox(.2, .17, .17, .04), mat(C[i % 6])); cab.position.y = -.12; piv.add(cab); cabins.push(piv); }
    // carousel
    const car = new THREE.Group(); car.position.set(1.0, 0, .3); L.add(car);
    const at = (o, x, y, z) => { o.position.set(x, y, z); o.castShadow = true; return o; };
    car.add(at(new THREE.Mesh(cyl(.64, .64, .08, 24), mat("#f2c14e")), 0, .06, 0));
    car.add(at(new THREE.Mesh(cyl(.05, .05, .78, 8), mat("#c9a040", { m: .5 })), 0, .45, 0));
    const roof = new THREE.Mesh(cone(.7, .32, 16), new THREE.MeshStandardMaterial({ map: stripeTex("#e0483e", "#f4f4f0", 16, true), roughness: .6 })); roof.position.y = .9; car.add(roof);
    const horses = [];
    for(let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2; const pole = new THREE.Mesh(cyl(.012, .012, .7, 5), mat("#c9a040", { m: .5 })); pole.position.set(Math.sin(a) * .46, .45, Math.cos(a) * .46); car.add(pole);
      const hs = new THREE.Mesh(rbox(.08, .1, .22, .03), mat(C[i % 6])); hs.position.set(Math.sin(a) * .46, .32, Math.cos(a) * .46); hs.rotation.y = a + Math.PI / 2; car.add(hs); horses.push(hs); }
    // swing ride
    const sw = new THREE.Group(); sw.position.set(1.15, 0, -1.45); L.add(sw);
    sw.add(at(new THREE.Mesh(cyl(.06, .08, 1.35, 10), steel), 0, .67, 0));
    const top = new THREE.Group(); top.position.y = 1.32; sw.add(top);
    top.add(new THREE.Mesh(cyl(.46, .46, .06, 20), mat("#2f8fc4")));
    const seats = [];
    for(let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2; const piv = new THREE.Group(); piv.position.set(Math.sin(a) * .42, -.03, Math.cos(a) * .42); piv.rotation.y = a; top.add(piv);
      const ch = new THREE.Mesh(cyl(.006, .006, .55, 4), steel); ch.position.y = -.27; piv.add(ch); const st0 = new THREE.Mesh(box(.08, .03, .08), mat(C[(i + 2) % 6])); st0.position.y = -.55; piv.add(st0); seats.push(piv); }
    // kiosks, benches, balloons, lamps
    for(const [x, z, t, c] of [[-1.55, 1.5, "MUZQAYMOQ", "#2f8fc4"], [1.5, 1.7, "PAXTA QAND", "#c2367a"], [-1.55, .3, "LAVASH", "#e98f2f"]]){
      add(box(.42, .32, .32), mat("#f4efe6"), x, .17, z); const aw = add(box(.48, .03, .4), new THREE.MeshStandardMaterial({ map: stripeTex(c, "#ffffff", 6, true), roughness: .7 }), x, .36, z + .02); gSign(L, t, x, .44, z + .17, .44, .09, "#ffffff", c); }
    for(let i = 0; i < 6; i++){ const b2 = add(sph(.06, 8, 6), mat(C[i % 6], { r: .3 }), 1.5 + (i % 3 - 1) * .08, .62 + (i > 2 ? .1 : 0), 1.9 + (i % 2) * .06); add(cyl(.003, .003, .3, 3), mat("#555"), b2.position.x, .45, b2.position.z); }
    for(const [x, z] of [[-1.7, -2.2], [1.7, -2.2], [-1.7, 2.2], [1.7, 2.2]]){ add(cyl(.015, .02, .7, 5), mat("#3a3f46"), x, .35, z); add(sph(.05, 8, 6), new THREE.MeshStandardMaterial({ color: "#fff3c4", emissive: "#ffd27a", emissiveIntensity: .8 }), x, .72, z); }
    for(const [x, z] of [[-.2, 1.5], [.2, -.6]]) add(rbox(.34, .06, .1, .02), mat("#8b5a2b"), x, .1, z);
    const walk = wanderers(L, 12, -1.7, 1.7, -2.2, 2.2, 77, 4);
    let spin = 0;
    g.userData.tick = (dt, t) => {
      const on = season !== "winter"; spin += (on ? 1 : 0) * dt;
      wheel.rotation.z = spin * .22; cabins.forEach(c => { c.rotation.z = -wheel.rotation.z; });
      car.rotation.y = spin * .8; horses.forEach((h, i) => { h.position.y = .3 + (on ? Math.sin(t * 2 + i) * .05 : 0); });
      top.rotation.y = spin * 1.2; seats.forEach(sp => { sp.rotation.z = on ? .55 : 0; });
      L.visible = true; walk(dt, t, near(g, 18) ? (on ? 12 : 3) : 0);
    };
  }
  function buildOybarchin(g){
    const add = (geo, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = true; g.add(o); return o; };
    const white = mat("#eef4f8", { r: .5 }), blue = mat("#2f6fb5", { r: .5 }), glassB = winMats.oyb = new THREE.MeshStandardMaterial({ color: "#7fb3d8", emissive: "#cfe8ff", emissiveIntensity: 0, roughness: .15, metalness: .4 });
    // the palace: white hall, a vaulted roof, a glass front towards the rink and the road
    add(box(2.4, .1, 1.5), mat("#9aa7b1"), -.8, .05, 0); add(box(2.4, .62, 1.5), white, -.8, .38, 0);
    const vault = new THREE.CylinderGeometry(.76, .76, 2.42, 24, 1, false, -Math.PI / 2, Math.PI); vault.rotateX(-Math.PI / 2); vault.rotateY(Math.PI / 2);
    const vm = add(vault, new THREE.MeshStandardMaterial({ color: "#a8d0ec", roughness: .35, metalness: .3, side: THREE.DoubleSide }), -.8, .69, 0); vm.scale.set(1, .55, 1);
    add(box(.02, .44, 1.3), glassB, .41, .4, 0); for(const z of [-.4, 0, .4]) add(box(.03, .46, .03), blue, .42, .4, z);
    add(box(.3, .03, .6), blue, .55, .66, 0); for(const z of [-.27, .27]) add(cyl(.015, .015, .64, 6), blue, .68, .33, z);
    gSign(g, "OYBARCHIN", .43, .8, 0, 1.25, .2, "#ffffff", "#2f6fb5", Math.PI / 2); gSign(g, "MUZ SAROYI", .43, .64, 0, .7, .09, "#2f6fb5", "#ffffff", Math.PI / 2);
    for(const [x, z] of [[-1.9, -.76], [-1.9, .76]]){ add(cyl(.015, .015, 1.1, 5), mat("#9aa3ad"), x, .55, z); const f = add(box(.003, .14, .22), blue, x, 1.02, z + .11); }
    // outdoor rink: ice in winter (with skaters and lights), a plaza in the other seasons
    const iceM = new THREE.MeshStandardMaterial({ color: "#e8f6fd", roughness: .08, metalness: .15 });
    add(box(1.45, .03, 1.44), iceM, 1.28, .035, 0);
    for(const [x, z, w, d] of [[1.28, -.73, 1.5, .04], [1.28, .73, 1.5, .04], [2.02, 0, .04, 1.5], [.54, -.5, .04, .5], [.54, .5, .04, .5]]){ add(box(w, .07, d), white, x, .07, z); add(box(w + .01, .015, d + .01), blue, x, .11, z); }
    const bulbs = [];
    for(const [x, z] of [[.56, -.74], [2.0, -.74], [.56, .74], [2.0, .74]]) add(cyl(.012, .015, .62, 5), mat("#3a3f46"), x, .31, z);
    for(let i = 0; i <= 12; i++){ const k = i / 12; for(const [a, b2] of [[[.56, -.74], [2.0, .74]], [[.56, .74], [2.0, -.74]]]){ const m = new THREE.Mesh(sph(.018, 6, 5), new THREE.MeshStandardMaterial({ color: ["#ff5a5a", "#ffd24a", "#5ac8ff", "#7dff8a"][i % 4], emissive: ["#ff5a5a", "#ffd24a", "#5ac8ff", "#7dff8a"][i % 4], emissiveIntensity: 1 })); m.position.set(a[0] + (b2[0] - a[0]) * k, .6 - Math.sin(k * Math.PI) * .1, a[1] + (b2[1] - a[1]) * k); g.add(m); bulbs.push(m); } }
    const skaters = [], rr = rng(91);
    for(let i = 0; i < 9; i++){ const p = makePerson(personSpec(Math.floor(rr() * 99999), i < 3 ? { age: "child" } : {}), "happy"); p.scale.setScalar(PS); p.userData.ph = i / 9 * Math.PI * 2; p.userData.rad = .38 + (i % 3) * .1; g.add(p); skaters.push(p); }
    const walk = wanderers(g, 5, -.2, .5, -.7, .7, 92);
    g.userData.tick = (dt, t) => {
      const win = season === "winter", show = near(g, 18);
      iceM.color.set(win ? "#e8f6fd" : "#9aa5ad"); iceM.roughness = win ? .08 : .8;
      bulbs.forEach(b2 => b2.visible = win);
      skaters.forEach((p, i) => { p.visible = win && show; if(!p.visible) return; const a = p.userData.ph + t * (.55 + (i % 2) * .15), r = p.userData.rad; p.position.set(1.28 + Math.cos(a) * r * 1.15, .05, Math.sin(a) * r); p.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a)) + Math.PI; p.rotation.z = .08; p.userData.anim = "walk"; animPerson(p, t * .45, dt); });
      walk(dt, t, show ? (win ? 5 : 3) : 0);
    };
  }
  function makeBuilt(kind){
    const g = new THREE.Group(); const b = new Batcher();
    if(kind === "bogcha"){
      b.add(rbox(2.4, .5, 1.4, .06), mat("#ffe08a"), 0, .26, 0); b.add(rbox(2.5, .08, 1.5, .03), mat("#e0483e"), 0, .54, 0);
      for(let i = 0; i < 5; i++) b.add(box(.22, .2, .03), mat("#5aa9d6"), -.9 + i * .45, .3, .71);
      b.add(rbox(.3, .5, .3, .02), mat("#4a7fb5"), 1.6, .25, .6); b.add(box(.12, .03, .7), mat("#e0483e"), 1.6, .3, 1.05, 0);
      b.add(box(.04, .45, .04), mat("#666"), 1.0, .22, 1.2); b.add(box(.04, .45, .04), mat("#666"), 1.5, .22, 1.2); b.add(box(.56, .04, .04), mat("#666"), 1.25, .45, 1.2);
      b.add(box(1.4, .03, .8), mat("#e8c07a"), .6, .02, 1.25);
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .2), new THREE.MeshStandardMaterial({ map: textTex("BOG'CHA", { w: 512, h: 96, fg: "#ffffff", bg: "#e0483e" }) })); l.position.set(-.4, .44, .715); g.add(l);
    } else if(kind === "maktab_ilova"){
      b.add(rbox(2.0, 1.0, 1.0, .05), mat("#d8664c"), 0, .5, 0); b.add(rbox(2.1, .1, 1.1, .03), mat("#8d8f99"), 0, 1.05, 0);
      for(const y of [.33, .75]) for(let i = 0; i < 5; i++) b.add(box(.16, .2, .03), winMat("town"), -.75 + i * .375, y, .51);
    } else if(kind === "suv"){
      b.add(cyl(.5, .5, .7, 16), mat("#4a7fb5", { r: .4, m: .3 }), 0, 2.0, 0); b.add(cone(.52, .25, 16), mat("#f4f6f7"), 0, 2.48, 0);
      for(const a of [0, 1, 2, 3]) b.add(cyl(.04, .05, 1.7, 6), mat("#9aa0ab"), Math.sin(a * 1.57 + .78) * .38, .85, Math.cos(a * 1.57 + .78) * .38);
      b.add(box(6, .05, .12), mat("#4a7fb5"), -3, .03, 0);
    } else if(kind === "maktab_park"){
      b.add(rbox(3.4, 1.0, 1.3, .05), mat("#c8553d"), 0, .52, 0); b.add(rbox(3.5, .1, 1.4, .03), mat("#8d8f99"), 0, 1.08, 0);
      for(const y of [.35, .78]) for(let i = 0; i < 7; i++) b.add(box(.16, .2, .03), winMat("town"), -1.3 + i * .43, y, .66);
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .2), new THREE.MeshStandardMaterial({ map: textTex("YANGI MAKTAB", { w: 512, h: 72, fg: "#ffffff", bg: "#8c2f22" }) })); l.position.set(0, .98, .662); g.add(l);
    } else if(kind === "savdo"){
      b.add(rbox(3.6, 1.5, 2.2, .05), mat("#7fb6d9", { r: .15, m: .4 }), 0, .76, 0); b.add(rbox(3.7, .12, 2.3, .03), mat("#e8eef2"), 0, 1.56, 0);
      for(let i = 0; i < 8; i++) b.add(box(.04, 1.4, .02), mat("#e8eef2"), -1.6 + i * .46, .74, 1.11);
      const l = new THREE.Mesh(new THREE.PlaneGeometry(2.0, .3), new THREE.MeshStandardMaterial({ map: textTex("OLTIN SAROY", { w: 512, h: 80, fg: "#7a5a00", bg: "#f0c34a" }) })); l.position.set(0, 1.3, 1.13); g.add(l);
    } else if(kind === "it"){
      b.add(rbox(1.6, .9, 1.0, .06), mat("#2d3a4a"), 0, .46, 0); b.add(box(1.5, .5, .03), mat("#5ad1e6", { e: "#2aa7c0", ei: .6 }), 0, .5, .5);
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .18), new THREE.MeshStandardMaterial({ map: textTex("IT-MARKAZ", { w: 512, h: 76, fg: "#ffffff", bg: "#0d6b74" }) })); l.position.set(0, .84, .505); g.add(l);
    } else if(kind === "zavod_yangi"){
      b.add(rbox(3.0, .8, 1.6, .05), mat("#d5d8de"), 0, .42, 0); b.add(rbox(3.1, .1, 1.7, .03), mat("#4a7fb5"), 0, .86, 0);
      b.add(cyl(.12, .16, 1.6, 8), mat("#bfc3ca"), 1.1, 1.2, -.4);
    } else if(kind === "bekat"){
      b.add(rbox(1.2, .05, .5, .02), mat("#3f6fb5"), 0, .55, 0); for(const dx of [-.5, .5]) b.add(box(.04, .55, .04), mat("#888"), dx, .27, -.18); b.add(rbox(1, .06, .2, .02), mat("#8b5a2b"), 0, .16, -.12);
    } else if(kind === "sel_dambasi"){
      b.add(box(.6, .45, 8), mat("#8a8378"), 0, .22, 0);
    } else if(kind === "issiqxona"){
      for(let i = 0; i < 4; i++){ b.add(box(.9, .5, 3), mat("#cfe9f1", { op: .55, r: .1 }), -1.5 + i * 1.0, .25, 0); }
    } else if(kind === "bozor_yangi"){
      // covered farmers' market facing the avenue: hall, gable roof, stalls with awnings, a sign
      b.add(rbox(3.9, .55, 1.2, .04), mat("#efe6d2"), 0, .28, -.15); b.add(box(4.0, .05, 1.3), mat("#bfb6a2"), 0, .02, -.15);
      for(const sd of [-1, 1]){ const r = new THREE.Mesh(box(4.1, .05, .78), mat("#2f8f6b")); r.position.set(0, .7, -.15 + sd * .33); r.rotation.x = sd * .42; g.add(r); }
      b.add(box(4.1, .1, .08), mat("#26735a"), 0, .86, -.15);
      const C = ["#e0483e", "#f2c14e", "#2f8fc4", "#e98f2f", "#3fa36b", "#c2367a"];
      for(let i = 0; i < 6; i++){ const x = -1.6 + i * .64; b.add(box(.5, .22, .22), mat("#a0764a"), x, .12, .6); const aw = new THREE.Mesh(box(.56, .03, .34), mat(C[i])); aw.position.set(x, .36, .58); aw.rotation.x = .25; g.add(aw); for(const dx of [-.2, .2]) b.add(box(.025, .34, .025), mat("#555"), x + dx, .17, .74); b.add(sph(.05, 6, 5), mat(["#f39c12", "#c0392b", "#7cb342"][i % 3]), x - .1, .27, .6); b.add(sph(.05, 6, 5), mat(["#c0392b", "#7cb342", "#f39c12"][i % 3]), x + .1, .27, .6); }
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .26), new THREE.MeshStandardMaterial({ map: textTex("YANGI BOZOR", { w: 512, h: 96, fg: "#ffffff", bg: "#26735a" }) })); l.position.set(0, .62, .46); g.add(l);
      for(const x of [-1.9, 1.9]) b.add(box(.06, .6, .06), mat("#26735a"), x, .3, .46);
    } else if(kind === "lunapark"){ b.build(g); buildLunapark(g); return g; }
    else if(kind === "oybarchin"){ b.build(g); buildOybarchin(g); return g; }
    else if(kind === "shifoxona"){
      // multi-profile hospital: main block, wing, entrance canopy, red crescent sign, ambulance
      b.add(rbox(2.8, 1.25, 1.0, .04), mat("#f4f6f7"), 0, .63, -.2); b.add(rbox(1.0, .85, 1.0, .04), mat("#e9eef1"), 1.3, .43, .55);
      b.add(rbox(2.9, .08, 1.1, .02), mat("#9aa7b1"), 0, 1.29, -.2); b.add(box(2.82, .06, 1.02), mat("#2f8fc4"), 0, .05, -.2);
      for(const y of [.3, .62, .94]) for(let i = 0; i < 6; i++) b.add(box(.22, .18, .03), winMat("town"), -1.15 + i * .42, y, .31);
      b.add(box(.7, .05, .45), mat("#2f8fc4"), -.6, .46, .5); for(const x of [-.9, -.3]) b.add(box(.04, .44, .04), mat("#9aa7b1"), x, .22, .7);
      const cr = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), new THREE.MeshStandardMaterial({ map: textTex("+", { w: 128, h: 128, fg: "#ffffff", bg: "#d62f2f" }), emissive: "#401010" })); cr.position.set(.95, 1.08, .31); g.add(cr);
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .2), new THREE.MeshStandardMaterial({ map: textTex("SHIFOXONA", { w: 512, h: 80, fg: "#ffffff", bg: "#2f8fc4" }) })); l.position.set(-.2, 1.12, .311); g.add(l);
      b.add(rbox(.42, .18, .2, .04), mat("#f7f7f7"), .4, .14, 1.0); b.add(box(.43, .04, .205), mat("#d62f2f"), .4, .15, 1.0); b.add(box(.08, .04, .08), mat("#2f6fd6"), .4, .25, 1.0);
      g.rotation.y = -Math.PI / 2;
    }
    b.build(g);
    g.traverse(m => { if(m.isMesh){ m.castShadow = true; m.receiveShadow = true; } });
    return g;
  }
  function makeScaffold(w = 2.2, h = 1.2, d = 1.4){
    const g = new THREE.Group(); const b = new Batcher(); const pm = mat("#d9a43b"), bm = mat("#b0b5bd");
    for(const x of [-w / 2, 0, w / 2]) for(const z of [-d / 2, d / 2]) b.add(box(.04, h, .04), pm, x, h / 2, z);
    for(let y = .3; y < h; y += .4){ b.add(box(w, .03, .03), pm, 0, y, d / 2); b.add(box(w, .03, .03), pm, 0, y, -d / 2); }
    b.add(rbox(w * .9, h * .55, d * .8, .03), bm, 0, h * .28, 0);
    b.build(g);
    // crane
    const crane = new THREE.Group(); crane.position.set(w / 2 + .5, 0, 0);
    const cb = new Batcher(); cb.add(box(.14, 2.6, .14), mat("#f0b429"), 0, 1.3, 0); cb.build(crane);
    const jib = new THREE.Group(); jib.position.y = 2.6; const jb = new Batcher(); jb.add(box(2.6, .1, .1), mat("#f0b429"), -.9, 0, 0); jb.add(box(.5, .25, .3), mat("#2d3a4a"), .45, -.05, 0); jb.add(box(.015, .9, .015), mat("#333"), -1.8, -.45, 0); jb.build(jib);
    crane.add(jib); g.add(crane); g.userData.jib = jib;
    // fence
    const fb = new Batcher(); const fm = mat("#5d6d7e");
    fb.add(box(w + 1.2, .25, .03), fm, 0, .12, d / 2 + .5); fb.add(box(w + 1.2, .25, .03), fm, 0, .12, -d / 2 - .5);
    fb.add(box(.03, .25, d + 1), fm, -w / 2 - .6, .12, 0); fb.add(box(.03, .25, d + 1), fm, w / 2 + .6, .12, 0); fb.build(g);
    g.traverse(m => { if(m.isMesh) m.castShadow = true; });
    return g;
  }
  function setSite(id, stage, kind, celebrate = false){
    const s = sites[id]; if(s){ dyn.remove(s); }
    const pos = SITE[id] || [0, 0];
    let g = null;
    if(stage === "build") g = makeScaffold(id === "park" || id === "lunapark" ? 3.2 : 2.2, id === "park" ? 1.5 : 1.1, 1.6);
    else if(stage === "done") g = makeBuilt(kind || id);
    if(!g){ delete sites[id]; return; }
    g.position.set(pos[0], 0, pos[1]); dyn.add(g); sites[id] = g;
    if(id === "park"){ parkG.visible = stage !== "done"; }
    if(stage === "done" && celebrate) burst(pos[0], 1.2, pos[1], "confetti", 70);
  }

  // ---------- crowds ----------
  const crowds = {};
  const walkers = [];
  function crowd(id, locKey, mood = "angry", n = 8, sign = null, spread = 1.4){
    clearCrowd(id);
    const L = LOCS[locKey] || LOCS.hokimiyat; const g = new THREE.Group(); dyn.add(g);
    const base = new THREE.Vector3(...L.p); base.y = 0;
    const { dir: camDir, center } = spot(L); center.addScaledVector(camDir, -.75);
    const rr = rng(id.length * 31 + n);
    const people = [];
    for(let i = 0; i < n; i++){
      const p = makePerson(personSpec(Math.floor(rr() * 99999)), mood === "angry" ? "angry" : mood === "happy" ? "happy" : mood === "sad" ? "worried" : "calm");
      p.scale.setScalar(PS);
      const a = rr() * Math.PI * 2, r = Math.sqrt(rr()) * spread * .5;
      p.position.set(center.x + Math.cos(a) * r, 0, center.z + Math.sin(a) * r);
      p.rotation.set(0, Math.atan2(base.x - p.position.x, base.z - p.position.z), 0);
      p.userData.baseRy = p.rotation.y; p.userData.baseY = 0;
      p.userData.anim = mood === "angry" ? "angry" : mood === "happy" ? "happy" : "idle";
      if(sign && i % 3 === 0) addSign(p, sign, mood === "happy" ? "#1b7f4c" : "#c0392b");
      g.add(p); people.push(p);
    }
    crowds[id] = { g, people };
  }
  function clearCrowd(id){ const c = crowds[id]; if(c){ dyn.remove(c.g); delete crowds[id]; } }
  function clearCrowds(){ Object.keys(crowds).forEach(clearCrowd); }
  // queue of visitors at the reception
  function queue(specs){
    clearCrowd("queue");
    const g = new THREE.Group(); dyn.add(g); const people = [];
    specs.forEach((sp0, i) => {
      const sp = personSpec(sp0.seed || i + 1, sp0);
      const p = makePerson(sp, "calm"); p.scale.setScalar(PS);
      if(i === 0){ p.position.set(.3, 0, -2.15); p.rotation.y = .42; }
      else { p.position.set(.75 + i * .32, 0, -2.55 - i * .12); p.rotation.y = .2 + i * .1; }
      p.userData.baseRy = p.rotation.y; p.userData.baseY = 0; p.userData.anim = i === 0 ? "talk" : "idle";
      g.add(p); people.push(p);
    });
    crowds.queue = { g, people };
  }
  // ambient pedestrians
  const amb = new THREE.Group(); dyn.add(amb);
  for(let i = 0; i < 24; i++){
    const p = makePerson(personSpec(1000 + i)); p.scale.setScalar(PS); p.userData.anim = "walk";
    const lane = i % 3; const sx = -12 + R() * 24;
    // each walks a stretch of pavement between two crossings (the roads are crossed only on the zebras, by the pedestrians below)
    const segX = [[-12.5, -7.5], [-4.6, 4.6], [7.5, 12.5]][i % 3], segZ = R() < .5 ? [-8, -1.5] : [1.5, 8];
    p.userData.path = lane === 2 ? { axis: "z", x: R() < .5 ? -7.12 : 7.12, from: segZ[0], to: segZ[1], v: (.25 + R() * .2) * (R() < .5 ? 1 : -1) } : { axis: "x", z: lane ? 1.12 : -1.12, from: segX[0], to: segX[1], v: (.25 + R() * .2) * (R() < .5 ? 1 : -1) };
    const PP = p.userData.path; if(PP.axis === "x") p.position.set(PP.from + R() * (PP.to - PP.from), 0, PP.z); else p.position.set(PP.x, 0, PP.from + R() * (PP.to - PP.from));
    amb.add(p); walkers.push(p);
  }
  // people strolling in Istiqlol park and on the square in front of the hokimiyat (more in the warm months)
  const strollG = new THREE.Group(); dyn.add(strollG);
  const strolls = [[wanderers(strollG, 10, 8.0, 13.2, -8.6, -2.6, 55, 3), 10.6, -5.6, 10], [wanderers(strollG, 6, -1.8, 1.8, -2.55, -1.75, 56, 1), 0, -2.1, 6]];
  // ---------- traffic: cars on the main roads, stopping at red lights and behind each other ----------
  const CAR_COLS = ["#f2f2f0", "#c9ced4", "#1d1f24", "#2f5d9a", "#9b2b2b", "#e8e4d8", "#4b6b3a", "#f2f2f0", "#c9ced4"];
  function makeAuto(kind, col){
    const g = new THREE.Group(); const b = new Batcher();
    const body = mat(col, { r: .3, m: .55 }), glass = mat("#2c3e50", { r: .05, m: .4 }), wheel = mat("#0b0b0d", { r: .8 });
    if(kind === "damas"){ b.add(rbox(.22, .2, .42, .04), body, 0, .14, 0); b.add(box(.205, .07, .02), glass, 0, .19, .21); b.add(box(.225, .06, .3), glass, 0, .19, -.01); }
    else if(kind === "bus"){ b.add(rbox(.3, .25, 1.0, .05), body, 0, .19, 0); b.add(box(.305, .08, .86), glass, 0, .23, -.03); b.add(box(.28, .09, .02), glass, 0, .22, .5); b.add(box(.31, .035, 1.0), mat("#2f5d9a"), 0, .12, 0); }
    else { b.add(rbox(.23, .07, .5, .03), body, 0, .07, 0); b.add(rbox(.2, .07, .26, .04), body, 0, .135, -.03); b.add(rbox(.205, .055, .24, .03), glass, 0, .14, -.03); }
    const L = kind === "bus" ? .38 : kind === "damas" ? .15 : .16;
    for(const [x, z] of [[-.1, L], [.1, L], [-.1, -L], [.1, -L]]){ const wg = cyl(.035, .035, .03, 10); wg.rotateZ(Math.PI / 2); b.add(wg, wheel, x * (kind === "bus" ? 1.4 : 1.05), .035, z); }
    const lamp = mat("#fff6c8", { e: "#fff6c8", ei: .8 }), tail = mat("#c0392b", { e: "#c0392b", ei: .6 }), hl = kind === "bus" ? .5 : kind === "damas" ? .21 : .25;
    b.add(box(.05, .025, .01), lamp, -.07, .08, hl); b.add(box(.05, .025, .01), lamp, .07, .08, hl); b.add(box(.05, .025, .01), tail, -.08, .09, -hl); b.add(box(.05, .025, .01), tail, .08, .09, -hl);
    b.build(g); g.traverse(m => { if(m.isMesh) m.castShadow = true; }); return g;
  }
  const traffic = [];
  const mainNodes = GRAPH.map((n, i) => n.main ? i : -1).filter(i => i >= 0);
  // a car keeps to its part of the district: town cars stay near the centre, village cars on the outskirts
  const pickNext = (from, prev, c) => { let a = GRAPH[from].adj.filter(j => GRAPH[j].main && j !== prev); if(c && c.zone && a.length > 1){ const f = a.filter(j => c.zone === "in" ? urb(GRAPH[j].x, GRAPH[j].z) < 22 : urb(GRAPH[j].x, GRAPH[j].z) > 13); if(f.length) a = f; } return a.length ? a[Math.floor(R() * a.length)] : prev; };
  const VMX = { malibu: 1.5, tracker: 1.45, gentra: 1.35, cobalt: 1.3, taxi: 1.4, nexia: 1.25, matiz: 1.15, zhiguli: 1.05, damas: 1.0, labo: .95, truck: .95 };
  // every car knows the node it comes from, the node it drives to and the one after (to turn properly)
  let carId = 0;
  function planSeg(c){
    c.nn = c.route && c.route.length ? c.route.shift() : pickNext(c.next, c.from, c);
    const A = GRAPH[c.from], B = GRAPH[c.next], C = GRAPH[c.nn];
    const dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz) || 1; c.dx = dx / L; c.dz = dz / L;
    const ex = C.x - B.x, ez = C.z - B.z, L2 = Math.hypot(ex, ez) || 1, dot = c.dx * ex / L2 + c.dz * ez / L2;
    c.dead = c.nn === c.from || dot < -.7; c.turn = !c.dead && dot < .9; c.wi = 0; c.uturn = c.dead && !!c.ride; if(c.uturn){ c.dead = false; c.turn = true; }
  }
  // put a car on a free stretch of road (far from the view when it is re-used)
  function place(c, far){
    c.wait = 0;
    for(let k = 0; k < 120; k++){ if(k === 60) far = false; // nothing far enough away: any free stretch will do
      const from = mainNodes[Math.floor(R() * mainNodes.length)], next = pickNext(from, -1); if(next === from) continue;
      const A = GRAPH[from], u = urb(A.x, A.z); if(far && Math.hypot(A.x - controls.target.x, A.z - controls.target.z) < 18) continue;
      if(c.pref === "in" && u > 16) continue;
      if(c.pref === "out" && u < 14) continue;
      c.from = from; c.next = next; c.off = c.offT = c.kind === "bus" ? BUS_LANE : CAR_LANE; planSeg(c);
      const x = A.x - c.dz * c.off, z = A.z + c.dx * c.off;
      if(traffic.some(o => o !== c && o.g && o.g.parent && Math.hypot(o.g.position.x - x, o.g.position.z - z) < (o.ride ? 4 : 1.3))) continue;
      // the model fits the place where the car appears
      if(c.kind === "car"){ const md = carMix(u, R()); if(!c.g || c.g.userData.model !== md){ if(c.g) dyn.remove(c.g); c.g = makeVehicle(md, R()); dyn.add(c.g); c.vmax = (VMX[md] || 1.2) * (.88 + R() * .22); } c.zone = u < 16 ? "in" : "out"; }
      c.g.position.set(x, 0, z); c.g.rotation.y = Math.atan2(c.dx, c.dz); c.v = 0; c.wait = 0; c.overT = 0; return;
    }
  }
  function addCar(kind, vmax, extra = {}){
    const c = { id: carId++, g: null, v: 0, vmax, kind, ...extra };
    if(kind !== "car"){ c.g = makeVehicle(kind === "bus" ? (R() < .35 ? "ebus" : "bus") : "school", R()); dyn.add(c.g); }
    traffic.push(c); place(c, false); if(!c.g){ c.g = makeVehicle("gentra", R()); dyn.add(c.g); } return c;
  }
  // half the cars live in town, half on the outskirts (the centre has fewer roads, so it is busier)
  for(let i = 0; i < 22; i++) addCar("car", 1.2, { pref: i % 2 ? "in" : "out" });
  // more cars once the new bazaar or hospital draws people from other districts
  const extra = [];
  function setExtraTraffic(n){
    while(extra.length > n){ const c = extra.pop(); dyn.remove(c.g); traffic.splice(traffic.indexOf(c), 1); }
    while(extra.length < n) extra.push(addCar("car", 1.2, { pref: "in" }));
  }
  // yellow school buses once the district buys them
  const schoolBus = [];
  function setSchoolBuses(n){
    while(schoolBus.length > n){ const c = schoolBus.pop(); dyn.remove(c.g); traffic.splice(traffic.indexOf(c), 1); }
    while(schoolBus.length < n) schoolBus.push(addCar("school", .95));
  }
  // city buses on the bus lanes (they stop at every stop on their side)
  for(let i = 0; i < 6; i++){
    addCar("bus", 1.05, { dwell: 0, lastStop: -1 });
  }
  // traffic lights at the crossings: an overhead head for each approach, lit lamps glow
  const lightHeads = [];
  const glowTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.35, "rgba(255,255,255,.6)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  {
    const pole = mat("#3a3f46", { m: .5, r: .5 }), head = mat("#15181c"), plate = mat("#f2f2f0");
    const COL = { r: "#ff2a1a", y: "#ffc21a", g: "#25e06a" };
    for(const Lt of LIGHTS){
      const mk = () => Object.fromEntries(["r", "y", "g"].map(k => [k, { lamp: new THREE.MeshStandardMaterial({ color: "#222", emissive: COL[k], emissiveIntensity: 0 }), glow: new THREE.SpriteMaterial({ map: glowTex, color: COL[k], transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }) }]));
      const M = { x: mk(), z: mk() }; lightHeads.push({ L: Lt, M });
      for(const [hx, hz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]){
        const axis = hx ? "x" : "z", ox = -hx, oz = -hz, rx = -hz, rz = hx;
        const back = MAIN + .95; const px = Lt.x + ox * back + rx * (MAIN + .22), pz = Lt.z + oz * back + rz * (MAIN + .22);
        const hxp = Lt.x + ox * back + rx * .42, hzp = Lt.z + oz * back + rz * .42; const fy = Math.atan2(-hx, -hz);
        st.add(cyl(.024, .03, 1.42, 7), pole, px, .71, pz);
        st.add(box(MAIN - .2, .03, .03), pole, (px + hxp) / 2, 1.4, (pz + hzp) / 2, hx ? 0 : Math.PI / 2);
        st.add(box(.16, .44, .1), head, hxp, 1.18, hzp, fy); st.add(box(.2, .5, .015), plate, hxp - Math.sin(fy) * .055, 1.18, hzp - Math.cos(fy) * .055, fy);
        const fx = Math.sin(fy), fz = Math.cos(fy);
        [["r", 1.32], ["y", 1.18], ["g", 1.04]].forEach(([k, y]) => {
          const m = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 8), M[axis][k].lamp); m.position.set(hxp + fx * .052, y, hzp + fz * .052); world.add(m);
          const g = new THREE.Sprite(M[axis][k].glow); g.scale.setScalar(.34); g.position.set(hxp + fx * .07, y, hzp + fz * .07); g.renderOrder = 4; world.add(g);
        });
      }
    }
  }
  // bus stops: a shelter with a roof, glass back and sides, a bench, a timetable, a sign pole and a bin
  {
    const roofM = mat("#2f5d9a", { r: .5 }), frame = mat("#9aa3ad", { m: .5, r: .4 }), glassM = mat("#cfe3ec", { op: .45, r: .1 }), bench = mat("#8b5a2b"), board = mat("#f2efe6"), bin = mat("#3f8f6b");
    const signT = textTex(["A", "BEKAT"], { w: 128, h: 128, fg: "#ffffff", bg: "#2f5d9a" }), signM = new THREE.MeshStandardMaterial({ map: signT, roughness: .6, side: THREE.DoubleSide });
    const nameT = textTex("AVTOBUS BEKATI", { w: 512, h: 64, fg: "#ffffff", bg: "#2f5d9a" }), nameM = new THREE.MeshStandardMaterial({ map: nameT, roughness: .6 });
    for(const b of STOPS){
      const nx = b.nx, nz = b.nz, ax = -nz, az = nx; // n: away from the road, a: along the kerb
      const P = (u, v) => [b.x + ax * u + nx * v, b.z + az * u + nz * v];
      let p = P(0, .13); st.add(box(.9, .03, .34), roofM, p[0], .56, p[1], b.ry);
      p = P(0, .27); st.add(box(.86, .5, .012), glassM, p[0], .29, p[1], b.ry);
      for(const u of [-.43, .43]){ p = P(u, .13); st.add(box(.012, .5, .26), glassM, p[0], .29, p[1], b.ry); for(const v of [.01, .26]){ const q = P(u, v); st.add(cyl(.012, .012, .56, 5), frame, q[0], .28, q[1]); } }
      p = P(0, .2); st.add(box(.7, .025, .1), bench, p[0], .085, p[1], b.ry); for(const u of [-.3, .3]){ const q = P(u, .2); st.add(box(.03, .085, .08), frame, q[0], .042, q[1], b.ry); }
      p = P(.3, .26); st.add(box(.16, .2, .015), board, p[0], .3, p[1], b.ry);
      p = P(.62, .02); st.add(cyl(.012, .012, .62, 5), frame, p[0], .31, p[1]);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(.13, .13), signM); sg.position.set(p[0], .58, p[1]); sg.rotation.y = b.ry + Math.PI / 2; addFlat(sg);
      p = P(-.58, .06); st.add(cyl(.04, .035, .1, 8), bin, p[0], .05, p[1]);
      const nm = new THREE.Mesh(new THREE.PlaneGeometry(.6, .075), nameM); p = P(0, -.04); nm.position.set(p[0], .56, p[1]); nm.rotation.y = b.ry; addFlat(nm);
    }
  }
  st.build(world); // light poles and bus shelters come after the first build
  // clouds
  const clouds = [];
  for(let i = 0; i < 7; i++){ const c = modelGroup(models, "cloud", 1.4 + R() * 1.4); c.position.set(-40 + R() * 80, 9 + R() * 5, -30 + R() * 50); c.traverse(m => { if(m.isMesh){ m.castShadow = false; m.material = mat("#ffffff", { r: 1 }); } }); dyn.add(c); clouds.push(c); }

  // ---------- particles: confetti, coins, smoke, snow, rain ----------
  const bursts = [];
  const confMat = ["#e0483e", "#f0b429", "#1b9a8a", "#4a7fb5", "#ffffff", "#8e5ea2"].map(c => new THREE.MeshBasicMaterial({ color: c }));
  const confGeo = new THREE.PlaneGeometry(.08, .05);
  function burst(x, y, z, kind = "confetti", n = 50){
    const g = new THREE.Group(); dyn.add(g);
    const parts = [];
    for(let i = 0; i < n; i++){
      let m;
      if(kind === "coins"){ m = modelGroup(models, "coin", .16); }
      else { m = new THREE.Mesh(confGeo, confMat[i % confMat.length]); m.material.side = THREE.DoubleSide; }
      m.position.set(x, y, z);
      m.userData.v = new THREE.Vector3((Math.random() - .5) * 2.4, 2 + Math.random() * 2.2, (Math.random() - .5) * 2.4);
      m.userData.r = new THREE.Vector3(Math.random() * 6, Math.random() * 6, 0);
      g.add(m); parts.push(m);
    }
    bursts.push({ g, parts, t: 0, life: 3.2 });
  }
  const smoke = []; let smokeOn = true;
  const smokeMat = new THREE.MeshStandardMaterial({ color: "#8d8a86", transparent: true, opacity: .5, roughness: 1, depthWrite: false });
  for(let i = 0; i < 14; i++){ const m = new THREE.Mesh(sph(.22, 8, 6), smokeMat.clone()); m.userData.t = i / 14 * 4; dyn.add(m); smoke.push(m); }
  const weather = { kind: null, pts: null }; let season = "spring";
  const dotTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d"); const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.6, "rgba(255,255,255,.8)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
  // weather: snow, rain, fog (tuman), cloudy (bulut) or clear; it changes the sky, the light, the fog and the roads
  const WX = {
    snow: { sky: "#c3ccd5", k: .75, sun: .55, hemi: 1.05, near: 26, far: 72 },
    rain: { sky: "#7f8b97", k: .85, sun: .38, hemi: .85, near: 22, far: 66 },
    fog: { sky: "#c9cdd1", k: .9, sun: .45, hemi: 1.0, near: 6, far: 34 },
    cloudy: { sky: "#9eabb6", k: .7, sun: .55, hemi: 1.0, near: 40, far: 90 }
  };
  const ROADC = { asph: [asph, "#4a4e57"], lane: [laneMat, "#5b5f66"], walk: [walkMat, "#c3c6cc"], dirt: [dirtMat, "#b6ad9c"] };
  const ripples = []; const ripTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.strokeStyle = "rgba(220,235,255,.9)"; x.lineWidth = 3; x.beginPath(); x.arc(32, 32, 26, 0, 7); x.stroke(); return new THREE.CanvasTexture(c); })();
  for(let i = 0; i < 46; i++){ const m = new THREE.Mesh(new THREE.PlaneGeometry(.3, .3), new THREE.MeshBasicMaterial({ map: ripTex, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.visible = false; m.userData.t = Math.random(); dyn.add(m); ripples.push(m); }
  let flash = 0, nextFlash = 14;
  function setWeather(kind){
    if(weather.pts){ dyn.remove(weather.pts); weather.pts.geometry.dispose(); weather.pts = null; }
    weather.kind = WX[kind] ? kind : null; kind = weather.kind;
    for(const p of walkers) setUmbrella(p, kind === "rain" && (p.userData.spec.seed % 3 !== 0));
    if(WK.me) setUmbrella(WK.me, kind === "rain", "#1d1f24"); if(WK.fol) setUmbrella(WK.fol, kind === "rain", "#1f3a6b");
    ripples.forEach(m => m.visible = kind === "rain");
    // roads: wet and glossy in rain, dusted with snow when it snows in winter
    const wet = kind === "rain", snowy = kind === "snow" && season === "winter";
    for(const k in ROADC){ const [m, c] = ROADC[k]; m.color.set(c); m.roughness = .85; if(wet){ m.color.multiplyScalar(.84); m.roughness = .45; } if(snowy) m.color.lerp(new THREE.Color("#e8edf2"), k === "asph" ? .35 : .7); }
    groundMat.color.set((SEASON[season] || SEASON.spring).ground); if(wet) groundMat.color.multiplyScalar(.82); else if(kind === "cloudy" || kind === "fog") groundMat.color.multiplyScalar(.93);
    applyLight();
    if(kind === "snow"){
      const N = 3600, pos = new Float32Array(N * 3);
      for(let i = 0; i < N; i++){ pos[i * 3] = (Math.random() - .5) * 60; pos[i * 3 + 1] = Math.random() * 18; pos[i * 3 + 2] = (Math.random() - .5) * 60; }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      weather.pts = new THREE.Points(g, new THREE.PointsMaterial({ color: "#ffffff", size: .22, map: dotTex, alphaTest: .05, transparent: true, opacity: .95, depthWrite: false }));
    } else if(kind === "rain"){
      const N = 2600, pos = new Float32Array(N * 6);
      for(let i = 0; i < N; i++){ const x = (Math.random() - .5) * 60, y = Math.random() * 18, z = (Math.random() - .5) * 60; pos.set([x, y, z, x + .08, y + .7, z + .03], i * 6); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      weather.pts = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: "#d2deea", transparent: true, opacity: .6, depthWrite: false }));
    }
    if(weather.pts){ weather.pts.frustumCulled = false; dyn.add(weather.pts); }
  }
  // flood plane for mudflow (sel)
  const flood = new THREE.Mesh(new THREE.BoxGeometry(9, .1, 12), new THREE.MeshStandardMaterial({ color: "#8a6f4f", roughness: .6, transparent: true, opacity: .85 }));
  flood.position.set(18.5, -.2, -7); flood.visible = false; dyn.add(flood);
  let floodTarget = -.2;

  // police / inspection car
  const police = new THREE.Group(); {
    const b = new Batcher(); b.add(rbox(.5, .16, .26, .05), mat("#f4f6f7"), 0, .12, 0); b.add(rbox(.28, .12, .24, .04), mat("#2e3b4b"), -.02, .25, 0); b.add(box(.52, .05, .27), mat("#2f6fb5"), 0, .1, 0);
    for(const x of [-.16, .16]) for(const z of [-.13, .13]) b.add(cyl(.06, .06, .04, 10), mat("#1f1f22"), x, .06, z);
    b.build(police);
    police.rotation.y = Math.PI / 2; police.position.set(30, 0, .22); police.visible = false; dyn.add(police);
    police.userData.light = new THREE.Mesh(box(.12, .05, .1), new THREE.MeshBasicMaterial({ color: "#ff3b3b" })); police.userData.light.position.y = .33; police.add(police.userData.light);
  }
  let policeTarget = null;

  // ---------- focus label ----------
  const tag = document.createElement("div"); tag.className = "w-tag"; tag.hidden = true; (opts.labelHost || canvas.parentElement).appendChild(tag);
  let tagPos = null;

  // ---------- camera control ----------
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.maxPolarAngle = 1.32; controls.minDistance = 2.2; controls.maxDistance = 60; controls.screenSpacePanning = false;
  controls.target.set(0, 0, 0);
  let fly = null;
  function camFor(L){
    const t = new THREE.Vector3(...L.p);
    const pos = new THREE.Vector3(t.x + Math.sin(L.a) * Math.cos(L.h) * L.d, t.y + Math.sin(L.h) * L.d, t.z + Math.cos(L.a) * Math.cos(L.h) * L.d);
    return { t, pos };
  }
  function focus(key, dur = 1.6, labelText, dMul = 1){
    const L0 = LOCS[key] || LOCS.tuman; const L = { ...L0, d: L0.d * dMul }; const { t, pos } = camFor(L);
    fly = { t0: performance.now(), dur: dur * 1000, fromT: controls.target.clone(), fromP: camera.position.clone(), toT: t, toP: pos };
    tagPos = key === "tuman" ? null : new THREE.Vector3(L.p[0], L.p[1] + 1.4, L.p[2]);
    tag.textContent = labelText || tr(L.name); tag.hidden = !tagPos;
  }
  { const { t, pos } = camFor(LOCS.tuman); controls.target.copy(t); camera.position.copy(pos); }

  // ---------- time of day & seasons ----------
  const TOD = {
    day: { sky: "#a9d6ea", sun: 2.4, sunC: "#fff4e0", hemi: 1.25, win: 0, exp: 1.05 },
    eve: { sky: "#f0b386", sun: 1.5, sunC: "#ffb37a", hemi: .9, win: .9, exp: 1.0 },
    night: { sky: "#1a2540", sun: .72, sunC: "#aebfff", hemi: .72, win: 1.6, exp: 1.15 }
  };
  let tod = "day"; const blackout = {};
  function setTime(k){ tod = TOD[k] ? k : "day"; applyLight(); }
  function applyLight(){
    const T = TOD[tod], X = WX[weather.kind];
    scene.background.set(T.sky); if(X) scene.background.lerp(new THREE.Color(X.sky).multiplyScalar(tod === "night" ? .25 : tod === "eve" ? .75 : 1), X.k);
    scene.fog.color.copy(scene.background); scene.fog.near = X ? X.near : 45; scene.fog.far = X ? X.far : 95;
    sun.intensity = T.sun * (X ? X.sun : 1); sun.color.set(T.sunC); hemi.intensity = T.hemi * (X ? X.hemi : 1); renderer.toneMappingExposure = T.exp;
    for(const k in winMats) winMats[k].emissiveIntensity = blackout[k.startsWith("h_") ? k.split("_")[1] : k] ? 0 : T.win;
  }
  function setBlackout(key, on){ blackout[key] = !!on; applyLight(); }
  const SEASON = {
    winter: { ground: "#e9eef3", leaf: "winter", caps: true, town: "#dfe4ea" },
    spring: { ground: "#8fc46e", leaf: "spring", caps: false, town: "#c9cbd3" },
    summer: { ground: "#93b862", leaf: "summer", caps: false, town: "#c9cbd3" },
    autumn: { ground: "#b5b06a", leaf: "autumn", caps: false, town: "#c9cbd3" }
  };
  function setSeason(s){
    const S = SEASON[s] || SEASON.spring; season = s;
    groundMat.color.set(S.ground);
    leafMeshes.forEach(m => { m.material = leafMats[S.leaf]; m.visible = s !== "winter"; });
    capMeshes.forEach(m => m.visible = S.caps);
    fields.forEach(f => f.material.color.set(s === "winter" ? "#f2f5f8" : "#ffffff"));
    setWeather(weather.kind === "snow" && s !== "winter" ? null : weather.kind);
  }

  // ---------- portraits (bust renders for the dialogue panel) ----------
  const pr = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  pr.setSize(220, 220); pr.outputColorSpace = THREE.SRGBColorSpace; pr.toneMapping = THREE.ACESFilmicToneMapping;
  const pScene = new THREE.Scene(); pScene.add(new THREE.HemisphereLight("#ffffff", "#9aa4ad", 1.4));
  const pl = new THREE.DirectionalLight("#fff2e0", 2.2); pl.position.set(1.5, 3, 4); pScene.add(pl);
  const pCam = new THREE.PerspectiveCamera(30, 1, .1, 20); pCam.position.set(.28, 1.7, 1.55); pCam.lookAt(0, 1.5, 0);
  const pCache = new Map();
  // the people are the real models (hkodam.js): the mood does not change the face, so one picture per person
  function portrait(spec0){
    const key = JSON.stringify(spec0);
    if(pCache.has(key)) return pCache.get(key);
    const url = portraitOf(pr, personSpec(spec0.seed || 1, spec0));
    if(url) pCache.set(key, url);
    return url;
  }
  void pScene; void pl; void pCam;

  // ---------- field stage: speakers standing at a location ----------
  const stageG = new THREE.Group(); dyn.add(stageG); const actors = {}; let stageAt = null;
  const spot = L => { const a = L.ss ? L.ss[2] : L.a, dir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)); return { dir, center: L.ss ? new THREE.Vector3(L.ss[0], 0, L.ss[1]) : L.st ? new THREE.Vector3(L.st[0], 0, L.st[1]) : new THREE.Vector3(L.p[0], 0, L.p[2]).addScaledVector(dir, Math.min(2.0, L.d * .26) + .8) }; };
  function stage(key, close = true){
    const L = LOCS[key] || LOCS.hokimiyat;
    const base = new THREE.Vector3(...L.p); base.y = 0;
    const { dir, center } = spot(L);
    const side = new THREE.Vector3(dir.z, 0, -dir.x);
    stageAt = { key, center, dir, side }; layout();
    if(close){
      stageAt.close = true; stageAt.n = 0; frameStage(1300);
      tag.textContent = tr(L.name); tagPos = new THREE.Vector3(base.x, (L.p[1] || 0) + 1.0, base.z); tag.hidden = false;
    }
  }
  // everybody who speaks is in the picture; the fewer they are, the nearer the camera comes
  function frameStage(dur){
    const { center, dir } = stageAt, n = Math.max(2, stageAt.n || Object.keys(actors).length), asp = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    const wide = (n - 1) / 2 * (asp < 1 ? .3 : .34) + .23, D = Math.min(asp < 1 ? 4.2 : 1.9, Math.max(asp < 1 ? 2.3 : 1.5, wide / (Math.tan(camera.fov * Math.PI / 360) * asp))), h = .3;
    if(stageAt.D && Math.abs(stageAt.D - D) < .06) return; stageAt.D = D;
    const tgt = center.clone(); tgt.y = .26; const pos = tgt.clone().addScaledVector(dir, Math.cos(h) * D); pos.y += Math.sin(h) * D;
    fly = { t0: performance.now(), dur, fromT: controls.target.clone(), fromP: camera.position.clone(), toT: tgt, toP: pos };
  }
  function layout(){
    if(!stageAt) return; const ids = Object.keys(actors); const n = ids.length, gap = camera.aspect < 1 ? .3 : .34;
    ids.forEach((id, i) => {
      const p = actors[id]; const off = (i - (n - 1) / 2) * gap;
      p.position.copy(stageAt.center).addScaledVector(stageAt.side, off); p.position.y = 0;
      p.rotation.set(0, Math.atan2(stageAt.dir.x, stageAt.dir.z) - off * 1.1, 0);
    });
    if(stageAt.close && n && n !== stageAt.n){ stageAt.n = n; frameStage(1000); }
  }
  function stageActor(id, spec, mood = "calm"){
    let p = actors[id];
    if(!p){ p = makePerson(personSpec(spec.seed || 1, spec), mood); p.scale.setScalar(PS * 1.15); p.userData.anim = "idle"; p.userData.pop = 0; stageG.add(p); actors[id] = p; if(weather.kind === "rain" && (id === "hokim" || id === "nodira")) setUmbrella(p, true, id === "hokim" ? "#1d1f24" : "#1f3a6b"); layout(); }
    else setMood(p, mood);
    return p;
  }
  function npc(id, spec, x, z, fx, fz, mood){
    let p = actors[id];
    if(!p){ p = makePerson(personSpec(spec.seed || 1, spec), mood || "calm"); p.scale.setScalar(PS * 1.15); p.userData.anim = "idle"; p.userData.pop = 0; stageG.add(p); actors[id] = p; }
    p.position.set(x, 0, z); p.rotation.y = Math.atan2(fx - x, fz - z); return p;
  }
  function npcRemove(id){ const p = actors[id]; if(p){ stageG.remove(p); delete actors[id]; } }
  function clearStage(){ for(const id in actors){ stageG.remove(actors[id]); delete actors[id]; } stageAt = null; }
  const tmpA = new THREE.Vector3();
  function anchorOf(id, out){ const p = actors[id]; if(!p) return null; p.updateMatrixWorld(true); return p.userData.top.getWorldPosition(out || tmpA); }
  hooks.push((dt, t) => { for(const id in actors){ const p = actors[id]; if(p.userData.pop < 1){ p.userData.pop = Math.min(1, p.userData.pop + dt * 4); p.scale.setScalar(PS * 1.15 * ease(p.userData.pop)); } animPerson(p, t, dt); } });

  // ---------- walk & drive mode: the hokim drives the service car himself, parks at the roadside and walks to people ----------
  const walkG = new THREE.Group(); dyn.add(walkG); const eye = createEye(() => [world, ...Object.values(sites)]);
  const CAR_S = .55, VMAX = 2.3;
  const WK = { on: false, me: null, fol: null, car: null, ring: null, inCar: true, lock: false, ctl: { steer: 0, gas: 0, brake: 0 }, v: 0, camHead: 0, sites: {}, target: null, gpsPts: null, gpsLen: 0, gpsT: 0, cb: {},
    zone: undefined, zoneT: 0, nearT: 0, auto: false, revT: 0, prevGas: false, seq: null, jam: null, bus: null, zoom: 1, inBox: new Set(), avoid: null, bump: 0, stuck: 0 };
  let myCar = null;
  function makeCar(){
    // the hokim's black service sedan (hkmalibu.js, in metres): as long as a traffic Malibu (.6); the walk scales the car by CAR_S. It is built once
    if(!myCar){ const g0 = new THREE.Group(), m0 = createMalibu(renderer); m0.scale.setScalar(.6 / 4.92 / CAR_S); g0.add(m0); myCar = g0; } myCar.visible = true; return myCar;
  }
  function makeCarOld(){
    const g = new THREE.Group(); const b = new Batcher();
    const body = mat("#111418", { r: .22, m: .7 }), glass = mat("#2c3e50", { r: .05, m: .4 }), wheel = mat("#0b0b0d", { r: .8 }), rim = mat("#9aa3ad", { r: .3, m: .8 }), chrome = mat("#c9ced4", { r: .2, m: .9 });
    b.add(rbox(.42, .12, .96, .05), body, 0, .12, 0);
    b.add(rbox(.38, .12, .5, .07), body, 0, .23, -.06);
    b.add(rbox(.385, .09, .46, .05), glass, 0, .245, -.06);
    b.add(box(.36, .015, .3), body, 0, .19, .3); b.add(box(.3, .02, .02), chrome, 0, .12, .485);
    for(const [x, z] of [[-.2, .3], [.2, .3], [-.2, -.3], [.2, -.3]]){ b.add(rbox(.07, .15, .15, .05), wheel, x, .075, z); b.add(box(.075, .06, .06), rim, x, .075, z); }
    const lamp = mat("#fff6c8", { e: "#fff6c8", ei: 1 }), tail = mat("#c0392b", { e: "#c0392b", ei: .8 });
    b.add(box(.08, .035, .01), lamp, -.13, .13, .482); b.add(box(.08, .035, .01), lamp, .13, .13, .482);
    b.add(box(.08, .035, .01), tail, -.14, .14, -.482); b.add(box(.08, .035, .01), tail, .14, .14, -.482);
    b.add(box(.12, .04, .01), mat("#f4f1e8"), 0, .09, -.483);
    b.build(g); g.traverse(m => { if(m.isMesh) m.castShadow = true; }); return g;
  }
  function markerTex(color, icon){
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
    x.fillStyle = "rgba(0,0,0,.25)"; x.beginPath(); x.arc(66, 68, 52, 0, 7); x.fill();
    x.fillStyle = color; x.beginPath(); x.arc(64, 62, 52, 0, 7); x.fill(); x.lineWidth = 8; x.strokeStyle = "#fff"; x.stroke();
    x.fillStyle = "#fff"; x.font = "800 62px Rubik, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(icon, 64, 66);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const gpsMesh = new THREE.InstancedMesh(new THREE.CircleGeometry(.04, 10).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#14c4cf", transparent: true, opacity: .95, depthWrite: false }), 500);
  gpsMesh.count = 0; gpsMesh.frustumCulled = false; gpsMesh.renderOrder = 3; dyn.add(gpsMesh);
  const V3 = (x, z) => new THREE.Vector3(x, 0, z);
  const fwd = ry => [Math.sin(ry), Math.cos(ry)];
  const rightOf = ry => [-Math.cos(ry), Math.sin(ry)];
  function person(spec, s){ const p = makePerson(personSpec(spec.seed || 1, spec), "calm"); p.scale.setScalar(PS * s); walkG.add(p); if(weather.kind === "rain") setUmbrella(p, true, "#1d1f24"); return p; }
  // in the rain most people walk under an umbrella (always the hokim)
  const rainGear = (p, k = .65) => { if(weather.kind === "rain" && R() < k) setUmbrella(p, true); return p; };
  function walkStart(o){
    walkStop(); WK.on = true; WK.goal = null; eye.reset(); fly = null; controls.enabled = false; tag.hidden = true;
    Object.assign(WK, { lock: false, v: 0, ctl: { steer: 0, gas: 0, brake: 0 }, sites: {}, target: null, gpsPts: null, gpsLen: 0, cb: o, zone: undefined, seq: null, jam: null, bus: null, inBox: new Set(), avoid: null, auto: !!o.auto, bump: 0, stuck: 0 });
    WK.me = person(o.spec, 1.2); WK.fol = o.follower ? person(o.follower, 1.15) : null;
    WK.car = makeCar(); WK.car.scale.setScalar(CAR_S); walkG.add(WK.car);
    WK.ring = new THREE.Mesh(new THREE.RingGeometry(.12, .16, 28), new THREE.MeshBasicMaterial({ color: "#14c4cf", transparent: true, opacity: .9 })); WK.ring.rotation.x = -Math.PI / 2; walkG.add(WK.ring);
    const s0 = o.start; WK.car.position.set(s0.x, 0, s0.z); WK.car.rotation.y = s0.ry; WK.camHead = s0.ry;
    WK.inCar = true; WK.me.visible = false; if(WK.fol) WK.fol.visible = false; WK.me.position.copy(WK.car.position);
    for(const h of o.sites || []) addSite(h);
    snapCam();
  }
  /** the camera straight behind the car, without a flight across the district */
  function snapCam(){ const c = WK.car, ry = c.rotation.y, [fx, fz] = fwd(ry), x = c.position.x, z = c.position.z; WK.camHead = ry; camera.position.set(x - fx * 1.6, 1.0, z - fz * 1.6); controls.target.set(x + fx, .1, z + fz); }
  function addSite(h){
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex(h.color || "#e0483e", h.icon || "!"), depthTest: false, transparent: true }));
    sp.scale.setScalar(.36); sp.position.set(h.x, .95, h.z); sp.renderOrder = 10; sp.userData = { id: h.id, x: h.x, z: h.z, base: .95 };
    walkG.add(sp);
    const ring = new THREE.Mesh(new THREE.RingGeometry(.2, .26, 28), new THREE.MeshBasicMaterial({ color: h.color || "#e0483e", transparent: true, opacity: .75 })); ring.rotation.x = -Math.PI / 2; ring.position.set(h.x, .03, h.z); walkG.add(ring);
    WK.sites[h.id] = { ...h, sp, ring, done: false };
  }
  function spotDone(id){ const s0 = WK.sites[id]; if(!s0) return; walkG.remove(s0.sp); walkG.remove(s0.ring); s0.done = true; if(WK.target === id){ WK.target = null; gpsMesh.count = 0; WK.gpsPts = null; } }
  function setTarget(id){ WK.target = id && WK.sites[id] && !WK.sites[id].done ? id : null; WK.gpsT = 0; WK.ap = null; if(WK.auto && WK.target){ makeAutoPath(); return WK.gpsLen; } if(!WK.target){ gpsMesh.count = 0; WK.gpsPts = null; } else computeGps(); return WK.gpsLen; }
  const gm = new THREE.Matrix4();
  // the navigator: a legal route (barrier, turning places), drawn along the right-hand lane
  // the point where the lane of segment a->b meets the lane of b->c (offsets o1, o2 to the right),
  // or an arc around b for a U-turn; used by the navigator, Hamid aka, the hokim's bus and traffic
  function corner(a, b, c, o1, o2){
    let d1x = b.x - a.x, d1z = b.z - a.z, L1 = Math.hypot(d1x, d1z) || 1; d1x /= L1; d1z /= L1;
    let d2x = c.x - b.x, d2z = c.z - b.z, L2 = Math.hypot(d2x, d2z) || 1; d2x /= L2; d2z /= L2;
    const r1x = -d1z, r1z = d1x, r2x = -d2z, r2z = d2x, cr = d1x * d2z - d1z * d2x, dot = d1x * d2x + d1z * d2z;
    if(dot < -.7 || a === c){ const out = []; for(let k = 0; k <= 6; k++){ const th = k / 6 * Math.PI; out.push([b.x + r1x * o1 * Math.cos(th) + d1x * o1 * .9 * Math.sin(th), b.z + r1z * o1 * Math.cos(th) + d1z * o1 * .9 * Math.sin(th)]); } return out; }
    if(Math.abs(cr) < .3) return [[b.x + r1x * (o1 + o2) / 2, b.z + r1z * (o1 + o2) / 2]];
    const wide = Math.min(o1, o2) > .7; if(wide) o1 = o2 = cr > 0 && b.junc ? .52 : .64; // a long bus: a little away from the kerb, on a round arc
    const qx = r2x * o2 - r1x * o1, qz = r2z * o2 - r1z * o1, sP = (qx * d2z - qz * d2x) / cr;
    const X = [b.x + r1x * o1 + d1x * sP, b.z + r1z * o1 + d1z * sP], k = wide ? (cr > 0 ? .98 - o1 : 1.05) : Math.min(.35, Math.max(o1, o2) * .6);
    if(wide) return [0, .25, .5, .75, 1].map(q => { const a = q * Math.PI / 2, u = k * (Math.sin(a) - 1), v = k * (1 - Math.cos(a)); return [X[0] + d1x * u + d2x * v, X[1] + d1z * u + d2z * v]; });
    return [[X[0] - d1x * k, X[1] - d1z * k], [X[0] + d2x * k, X[1] + d2z * k]];
  }
  function lanePath(nodes, from, to, busLane){
    const P = nodes.map(i => GRAPH[i]); const out = [[from.x, from.z]];
    const off = i => busLane ? BUS_LANE : P[i].main && (P[Math.max(0, i - 1)].main || P[Math.min(P.length - 1, i + 1)].main) ? CAR_LANE : .19;
    for(let i = 0; i < P.length; i++){
      if(i === 0 || i === P.length - 1){ const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1; out.push([P[i].x - dz / L * off(i), P[i].z + dx / L * off(i)]); continue; }
      out.push(...corner(P[i - 1], P[i], P[i + 1], off(i - 1), off(i + 1)));
    }
    out.push([to.x, to.z]); return out;
  }
  function computeGps(){
    const s0 = WK.sites[WK.target]; if(!s0 || !WK.car) return;
    const from = WK.inCar ? WK.car.position : WK.me.position;
    const r = driveRoute({ x: from.x, z: from.z, ry: WK.car.rotation.y }, s0.park, WK.avoid);
    if(!r){ gpsMesh.count = 0; WK.gpsPts = null; return; }
    const pts = lanePath(r.nodes, from, s0.park);
    WK.gpsPts = pts; drawDots(pts);
  }
  function drawDots(pts){
    let n = 0, len = 0;
    for(let i = 1; i < pts.length && n < 500; i++){
      const [ax, az] = pts[i - 1], [bx, bz] = pts[i]; const L = Math.hypot(bx - ax, bz - az); len += L; if(L < 1e-4) continue;
      for(let d = (n ? .42 - ((len - L) % .42) : .4); d < L && n < 500; d += .42){ gm.makeTranslation(ax + (bx - ax) * d / L, .075, az + (bz - az) * d / L); gpsMesh.setMatrixAt(n++, gm); }
    }
    gpsMesh.count = n; gpsMesh.instanceMatrix.needsUpdate = true; WK.gpsLen = len;
  }
  // ---------- Hamid aka drives: follows the legal route exactly, keeps his distance, stops at red ----------
  function chaikin(P, it = 2){ let Q = P; for(let k = 0; k < it; k++){ const N2 = [Q[0]]; for(let i = 0; i < Q.length - 1; i++){ const a = Q[i], b = Q[i + 1]; N2.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } N2.push(Q[Q.length - 1]); Q = N2; } return Q; }
  function makeAutoPath(){
    const s0 = WK.sites[WK.target], car = WK.car; WK.ap = null; if(!s0 || s0.done) return;
    const r = driveRoute({ x: car.position.x, z: car.position.z, ry: car.rotation.y }, s0.park, WK.avoid); if(!r) return;
    const pts = chaikin(lanePath(r.nodes, car.position, s0.park), 2); const S = [0];
    for(let i = 1; i < pts.length; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    WK.ap = { pts, S, L: S[S.length - 1], s: 0, id: WK.target }; WK.gpsPts = pts; drawDots(pts);
  }
  function pathAt(ap, s){
    s = Math.max(0, Math.min(ap.L, s)); let lo = 0, hi = ap.S.length - 1; while(hi - lo > 1){ const m = (lo + hi) >> 1; if(ap.S[m] <= s) lo = m; else hi = m; }
    const L = ap.S[hi] - ap.S[lo] || 1e-6, k = (s - ap.S[lo]) / L; const a = ap.pts[lo], b = ap.pts[hi]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }
  function chauffeur(dt, t){
    const car = WK.car; if(!WK.ap || WK.ap.id !== WK.target) makeAutoPath(); const ap = WK.ap;
    if(!ap){ WK.v = 0; // parked, waiting for the next place: the clock does not run
      if(!WK.target || WK.sites[WK.target].done){ WK.noWay = 0; return; }
      // a place was chosen but no road leads there from here: the jam is let go, and in the worst case he is taken to the place, so that the day never stops
      WK.noWay = (WK.noWay || 0) + dt; if(WK.noWay > 1.5 && (WK.jam || WK.avoid)){ clearJam(); WK.avoid = null; WK.noWay = 0; } else if(WK.noWay > 3){ WK.noWay = 0; const id = WK.target; carTo(id); snapCam(); arrive(WK.sites[id]); }
      return; }
    WK.noWay = 0;
    const [x0, z0] = pathAt(ap, ap.s), [x1, z1] = pathAt(ap, ap.s + .3), [xa, za] = pathAt(ap, ap.s + .6), [xb, zb] = pathAt(ap, ap.s + 1.3);
    const hd = Math.atan2(x1 - x0, z1 - z0); let tr = Math.atan2(xb - xa, zb - za) - hd; tr = Math.abs(Math.atan2(Math.sin(tr), Math.cos(tr)));
    const remain = ap.L - ap.s; let want = Math.min(2.0 - Math.min(1.4, tr * 1.5), .3 + remain * .9) * (weather.kind === "snow" ? .72 : weather.kind === "rain" || weather.kind === "fog" ? .85 : 1);
    const fx = Math.sin(hd), fz = Math.cos(hd);
    const hx = car.position.x + fx * .45, hz = car.position.z + fz * .45;
    for(const c of traffic){ const q = c.g.position, ox = q.x - car.position.x, oz = q.z - car.position.z, al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); const par = Math.sin(c.g.rotation.y) * fx + Math.cos(c.g.rotation.y) * fz > .5;
      if((al > 0 && al < .85 && lat < .25 && par) || (al > 0 && c.v > .15 && Math.hypot(q.x - hx, q.z - hz) < .32)){ want = 0; break; } }
    if(want > 0) for(const o of obstacles("cars")){ const ox = o.x - car.position.x, oz = o.z - car.position.z, al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); if(al > 0 && al < .85 && lat < .25){ want = 0; break; } }
    for(const L of LIGHTS){ const ox = L.x - car.position.x, oz = L.z - car.position.z, al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); if(al > MAIN + .4 && al < MAIN + 1.35 && lat < MAIN && lightState(L, t)[Math.abs(fx) > .5 ? "x" : "z"] !== "g") want = 0; }
    WK.v += Math.max(-3.5 * dt, Math.min(1.6 * dt, want - WK.v));
    ap.s = Math.min(ap.L, ap.s + Math.max(0, WK.v) * dt);
    const [px, pz] = pathAt(ap, ap.s), [qx, qz] = pathAt(ap, ap.s + .3);
    car.position.x = px; car.position.z = pz; car.position.y = onBridge(px, pz) ? .07 : 0;
    if(Math.hypot(qx - px, qz - pz) > 1e-3){ let dr = Math.atan2(qx - px, qz - pz) - car.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); car.rotation.y += dr * Math.min(1, dt * 7); }
    if((WK.zoneT -= dt) <= 0){ WK.zoneT = .4; const m = mahallaAt(px, pz); const id = m ? m.id : null; if(id !== WK.zone){ WK.zone = id; if(WK.cb.onZone) WK.cb.onZone(m); } }
    if(WK.jam && !WK.jam.hit && WK.jam.cars.some(g => Math.hypot(g.position.x - px, g.position.z - pz) < 1.0)){ WK.jam.hit = true; WK.v = 0; if(WK.cb.onJam) WK.cb.onJam(); return; }
    if(WK.cb.onTick) WK.cb.onTick(dt, WK.v);
    if(remain < .1){ const s0 = WK.sites[ap.id]; WK.ap = null; WK.v = 0; if(s0 && !s0.done) arrive(s0); }
  }
  function walkStop(){
    WK.on = false; while(walkG.children.length) walkG.remove(walkG.children[0]); clearJam(); dropBus(WK.busC); while(busGone.length) dropBus(busGone[0]);
    WK.sites = {}; WK.me = WK.fol = WK.car = WK.ring = null; WK.seq = null; gpsMesh.count = 0; controls.enabled = !view;
    sun.target.position.set(0, 0, 0); sun.position.set(-18, 30, 14);
  }
  // ---------- car physics ----------
  const onBridge = (x, z) => (Math.abs(x - 24.5) < 2.3 && Math.abs(z) < 1.25) || (Math.abs(z + 13.6) < .8 && (Math.abs(x) < 1.2 || Math.abs(x + 20) < 1.2));
  function poseOk(x, z, ry){
    const [fx, fz] = fwd(ry), [rx, rz] = rightOf(ry);
    for(const [a, b] of [[.27, .12], [.27, -.12], [-.27, .12], [-.27, -.12]]){ const cx = x + fx * a + rx * b, cz = z + fz * a + rz * b; if(!onRoad(cx, cz, -.05) || crossesBarrier(x, z, cx, cz)) return false; }
    return true;
  }
  function obstacles(skip){
    const out = [];
    if(skip !== "cars") for(const c of traffic) if(c !== skip) out.push(c.g.position);
    if(WK.jam) for(const g of WK.jam.cars) out.push(g.position);
    if(skip !== "player") for(const p of peds) out.push(p.g.position);
    return out;
  }
  // what the car would touch at this pose: another car, a jam or a person on the road (depth > 0 = overlap)
  function contact(x, z, ry){
    const [fx, fz] = fwd(ry); let best = null;
    const take = (h, d) => { if(d > 0 && (!best || d > best.d)) best = { ...h, d }; };
    for(const o of obstacles("player")) for(const k of [.13, -.13]) take({ kind: "car", o }, .27 - Math.hypot(o.x - (x + fx * k), o.z - (z + fz * k)));
    if(WK.jam){ const J = WK.jam; for(const k of [.27, -.27]){ const px = x + fx * k - J.x, pz = z + fz * k - J.z; const al = px * J.ux + pz * J.uz, lat = Math.abs(-px * J.uz + pz * J.ux); if(lat < MAIN) take({ kind: "car", o: J.cars[0].position }, Math.min(al + .35, J.len + .35 - al)); } }
    for(const p of peds) if(!p.down) for(const k of [.15, -.1]) take({ kind: "ped", p }, .17 - Math.hypot(p.g.position.x - (x + fx * k), p.g.position.z - (z + fz * k)));
    return best;
  }
  // a move is blocked only if it goes deeper into something than the car is now
  function hits(x, z, ry){
    const h = contact(x, z, ry); if(!h) return null;
    const now = contact(WK.car.position.x, WK.car.position.z, WK.car.rotation.y);
    return now && h.d <= now.d + 1e-4 ? null : h;
  }
  function autoCtl(){
    const car = WK.car, P = WK.gpsPts; if(!P) return { steer: 0, gas: 0, brake: 1 };
    // nearest segment of the path, then a point .7 further along it
    let bi = 0, bd = 1e9;
    for(let i = 1; i < P.length; i++){ const [ax, az] = P[i - 1], [bx, bz] = P[i]; const L = Math.hypot(bx - ax, bz - az) || 1e-6; let u = ((car.position.x - ax) * (bx - ax) + (car.position.z - az) * (bz - az)) / (L * L); u = Math.max(0, Math.min(1, u)); const d = Math.hypot(ax + (bx - ax) * u - car.position.x, az + (bz - az) * u - car.position.z); if(d < bd){ bd = d; bi = i; WK.pathU = u; } }
    let need = .75, i = bi, px = P[bi - 1][0] + (P[bi][0] - P[bi - 1][0]) * WK.pathU, pz = P[bi - 1][1] + (P[bi][1] - P[bi - 1][1]) * WK.pathU, T = P[P.length - 1];
    while(i < P.length){ const L = Math.hypot(P[i][0] - px, P[i][1] - pz); if(L >= need){ T = [px + (P[i][0] - px) * need / L, pz + (P[i][1] - pz) * need / L]; break; } need -= L; px = P[i][0]; pz = P[i][1]; i++; }
    const end = P[P.length - 1], dEnd = Math.hypot(end[0] - car.position.x, end[1] - car.position.z);
    let dr = Math.atan2(T[0] - car.position.x, T[1] - car.position.z) - car.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr));
    const [fx, fz] = fwd(car.rotation.y); let stop = false;
    for(const o of obstacles(null)){ const ox = o.x - car.position.x, oz = o.z - car.position.z; const al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); if(al > 0 && ((al < .8 && lat < .26) || Math.hypot(ox, oz) < .5)) stop = true; }
    // waiting too long behind something that does not move: back up a little and go round
    WK.waitT = stop && WK.v < .05 ? (WK.waitT || 0) + 1 / 30 : 0; if(WK.waitT > 4){ WK.waitT = 0; WK.revT = .7; }
    for(const L of LIGHTS){ const ox = L.x - car.position.x, oz = L.z - car.position.z; const al = ox * fx + oz * fz; if(al > MAIN + .45 && al < MAIN + 1.3 && Math.abs(-ox * fz + oz * fx) < MAIN && lightState(L, t)[Math.abs(fx) > .5 ? "x" : "z"] !== "g") stop = true; }
    if(WK.revT > 0){ WK.revT -= 1 / 30; return { steer: Math.sign(dr), gas: 0, brake: 1 }; }
    if(Math.abs(dr) > 1.0){ if(WK.v === 0 && WK.prevGas){ WK.stuck += 1 / 30; if(WK.stuck > .25){ WK.stuck = 0; WK.revT = .6; } } WK.prevGas = true; return { steer: -Math.sign(dr), gas: WK.v < .45 && !stop ? 1 : 0, brake: stop ? 1 : 0 }; }
    WK.prevGas = false;
    return { steer: Math.max(-1, Math.min(1, -dr * 2.4)), gas: !stop && dEnd > .6 && WK.v < (dEnd < 2 ? .5 : Math.abs(dr) > .4 ? .8 : 1.7) ? 1 : 0, brake: stop || (dEnd < 1.1 && WK.v > .2) || (Math.abs(dr) > .5 && WK.v > 1) ? 1 : 0 };
  }
  function drive(dt, t){
    if(WK.crashT > 0) WK.crashT -= dt;
    const car = WK.car; const c = WK.auto ? autoCtl() : WK.ctl; let v = WK.v;
    // snow and rain: weaker grip, longer braking
    const grip = weather.kind === "snow" ? .5 : weather.kind === "rain" ? .75 : 1;
    if(c.gas) v += (v < 0 ? 3.2 : 1.4) * dt * (grip < 1 ? .8 : 1);
    if(c.brake){ if(v > .04) v -= 3.8 * dt * grip; else if(!WK.auto || v > -.3) v = Math.max(-.6, v - 1.0 * dt); }
    if(!c.gas && !c.brake){ const f = .7 * dt; v = Math.abs(v) <= f ? 0 : v - Math.sign(v) * f; }
    v = Math.max(-.6, Math.min(VMAX, v));
    let ry = car.rotation.y - c.steer * Math.min(1, Math.abs(v) / .45) * 2.1 * (grip < 1 ? .85 : 1) * Math.sign(v) * dt;
    if(Math.abs(v) > .001){
      // try the move; at a kerb or the barrier, glance along it instead of stopping dead
      let moved = false, hit = null;
      for(const [dr, k] of [[0, 1], [.07, .7], [-.07, .7], [.16, .4], [-.16, .4]]){
        const r2 = ry + dr * Math.sign(v || 1), [gx, gz] = fwd(r2), x2 = car.position.x + gx * v * dt * k, z2 = car.position.z + gz * v * dt * k;
        if(!poseOk(x2, z2, r2)) continue;
        const h = hits(x2, z2, r2); if(h){ hit = hit || h; continue; }
        car.position.x = x2; car.position.z = z2; car.rotation.y = r2; if(dr) v *= .9; moved = true; break;
      }
      if(!moved){
        if(hit && WK.cb.onCrash && Math.abs(v) > .12 && !(WK.crashT > 0)){ WK.crashT = 2; crashFx(hit, Math.abs(v)); WK.v = 0; WK.cb.onCrash({ kind: hit.kind, speed: Math.abs(v) * 24 }); return; }
        if(Math.abs(v) > .9) WK.bump = .25; v = 0;
      }
    }
    WK.v = v; car.position.y = onBridge(car.position.x, car.position.z) ? .07 : 0;
    // red light: entering a crossing while the own direction is red
    for(const L of LIGHTS){
      const inside = Math.abs(car.position.x - L.x) < MAIN + .05 && Math.abs(car.position.z - L.z) < MAIN + .05;
      if(inside && !WK.inBox.has(L)){ WK.inBox.add(L); const ax = Math.abs(Math.sin(car.rotation.y)) > Math.abs(Math.cos(car.rotation.y)) ? "x" : "z"; if(lightState(L, t)[ax] === "r" && Math.abs(v) > .15 && !WK.auto && WK.cb.onRed) WK.cb.onRed(L); }
      else if(!inside) WK.inBox.delete(L);
    }
    // mahalla names on the way
    if((WK.zoneT -= dt) <= 0){ WK.zoneT = .4; const m = mahallaAt(car.position.x, car.position.z); const id = m ? m.id : null; if(id !== WK.zone){ WK.zone = id; if(WK.cb.onZone) WK.cb.onZone(m); } }
    // traffic jam ahead
    if(WK.jam && !WK.jam.hit && WK.jam.cars.some(g => Math.hypot(g.position.x - car.position.x, g.position.z - car.position.z) < .8)){ WK.jam.hit = true; WK.v = 0; if(WK.cb.onJam) WK.cb.onJam(); return; }
    // arrived: the car stops next to a place, on its side of the road
    for(const s0 of Object.values(WK.sites)){
      if(s0.done) continue; const d = Math.hypot(s0.park.x - car.position.x, s0.park.z - car.position.z);
      if(d < .72 && Math.abs(v) < .3 && !crossesBarrier(car.position.x, car.position.z, s0.park.x, s0.park.z)){ arrive(s0); return; }
      if(d < 2.4 && Math.abs(v) >= .3 && (WK.nearT -= dt) <= 0){ WK.nearT = 1.2; if(WK.cb.onNear) WK.cb.onNear(s0.id); }
    }
    if(WK.cb.onTick) WK.cb.onTick(dt, v);
  }
  // a crash is felt: hard shake, the other car stops with its hazard lights, a person falls
  function crashFx(hit, sp){
    WK.bump = Math.min(.8, .3 + sp * .25); WK.shakeK = Math.min(.12, .03 + sp * .04);
    if(hit.kind === "car" && !WK.auto && sp > .5){ const c = traffic.find(q => q.g.position === hit.o); if(c){ c.ghost = 0; c.hold = 8; } }
    if(hit.kind === "ped" && sp > .3){ const p = hit.p; p.down = true; p.g.rotation.x = -Math.PI / 2; p.g.position.y = .03; p.g.userData.anim = "idle"; }
  }
  function arrive(s0){
    WK.v = 0; WK.lock = true; WK.goal = s0;
    // on a narrow street the car may come from either way: it stops at the place's kerb facing the way it came
    let to = s0.park; const [fx, fz] = fwd(WK.car.rotation.y);
    if(Math.sin(to.ry) * fx + Math.cos(to.ry) * fz < 0) to = { ...to, ry: to.ry + Math.PI };
    const steps = [{ k: "park", to, dur: .7 }];
    if(s0.lot) steps.push({ k: "park", to: s0.lot, dur: 1.1 });
    runSeq([...steps, { k: "exit", toward: [s0.x, s0.z] }, { k: "walk", pts: [V3(s0.x, s0.z)] }, { k: "face", to: s0.npc }]).then(() => { if(WK.cb.onArrive) WK.cb.onArrive(s0.id); });
  }
  // ---------- scripted moves ----------
  function runSeq(steps){ return new Promise(res => { WK.seq = { steps: [...steps, { k: "fn", f: res }] }; }); }
  function seqStep(dt){
    const S0 = WK.seq; const st = S0.steps[0]; const car = WK.car, me = WK.me;
    if(!st){ WK.seq = null; return; }
    const next = () => { S0.steps.shift(); if(!S0.steps.length) WK.seq = null; };
    if(st.k === "park"){
      if(!st.from) st.from = { x: car.position.x, z: car.position.z, ry: car.rotation.y }, st.t = 0;
      st.t += dt; const k = Math.min(1, st.t / st.dur), e = ease(k); let dr = st.to.ry - st.from.ry; dr = Math.atan2(Math.sin(dr), Math.cos(dr));
      car.position.x = st.from.x + (st.to.x - st.from.x) * e; car.position.z = st.from.z + (st.to.z - st.from.z) * e; car.rotation.y = st.from.ry + dr * e;
      if(k >= 1) next();
    } else if(st.k === "exit"){
      WK.inCar = false; let [rx, rz] = rightOf(car.rotation.y); const [fx, fz] = fwd(car.rotation.y);
      if(st.toward && (st.toward[0] - car.position.x) * rx + (st.toward[1] - car.position.z) * rz < 0){ rx = -rx; rz = -rz; } WK.exitSide = [rx, rz];
      me.position.set(car.position.x + rx * .2 + fx * .04, 0, car.position.z + rz * .2 + fz * .04); me.visible = true; me.rotation.y = Math.atan2(rx, rz);
      if(WK.fol){ WK.fol.position.set(car.position.x + rx * .2 - fx * .2, 0, car.position.z + rz * .2 - fz * .2); WK.fol.visible = true; }
      next();
    } else if(st.k === "enter"){ WK.inCar = true; me.visible = false; if(WK.fol) WK.fol.visible = false; next(); }
    else if(st.k === "walk"){
      if(!st.pts.length){ me.userData.anim = "idle"; next(); return; }
      me.userData.anim = "walk"; const [d, done] = moveTo(me, st.pts[0], (st.speed || 1.1) * dt, dt * 10);
      if(done){ st.pts.shift(); if(!st.pts.length){ me.userData.anim = "idle"; next(); } }
    } else if(st.k === "face"){ if(st.to) me.rotation.y = Math.atan2(st.to[0] - me.position.x, st.to[1] - me.position.z); next(); }
    else if(st.k === "wait"){ st.t = (st.t ?? st.dur) - dt; if(st.t <= 0) next(); }
    else if(st.k === "bus"){
      const c = WK.busC; if(!c){ next(); return; }
      if(!st.on){ st.on = true; c.at = null; c.goal = st.stop; }
      if(st.carry){ me.position.copy(c.g.position); if(WK.fol) WK.fol.position.copy(c.g.position); }
      if(c.at === st.stop) next();
    } else if(st.k === "fn"){ next(); st.f(); }
  }
  const wtmp = new THREE.Vector3();
  function moveTo(obj, tg, sp, turn){
    wtmp.set(tg.x - obj.position.x, 0, tg.z - obj.position.z); const d = wtmp.length();
    if(d <= sp){ obj.position.x = tg.x; obj.position.z = tg.z; return [d, true]; }
    wtmp.multiplyScalar(1 / d); obj.position.addScaledVector(wtmp, sp);
    if(turn){ const want = Math.atan2(wtmp.x, wtmp.z); let dy = want - obj.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); obj.rotation.y += dy * Math.min(1, turn); }
    return [sp, false];
  }
  const free = (a, b) => { for(let k = 0; k <= 40; k++){ const x = a.x + (b.x - a.x) * k / 40, z = a.z + (b.z - a.z) * k / 40; if(HOUSES.some(h => Math.abs(x - h.x) < .6 && Math.abs(z - h.z) < .6)) return false; } return true; };
  // a walking path along the roads, on the pavement to the right of the way
  function footPath(x0, z0, x1, z1){
    const r = route(x0, z0, x1, z1); if(!r) return [V3(x1, z1)];
    const P = r.nodes.map(i => GRAPH[i]); const out = [];
    for(let i = 0; i < P.length; i++){
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1;
      const off = P[i].main ? MAIN + .14 : .6; out.push(V3(P[i].x - dz / L * off, P[i].z + dx / L * off));
    }
    out.push(V3(x1, z1));
    // drop points that make the walker step back (the nearest road node can lie behind him or past the place)
    const D0 = Math.hypot(x1 - x0, z1 - z0);
    while(out.length > 1 && out[0].distanceTo(V3(x1, z1)) > D0 + .05 && free({ x: x0, z: z0 }, out[1])) out.shift();
    while(out.length > 2 && free(out[out.length - 3], out[out.length - 1]) && Math.hypot(out[out.length - 2].x - x1, out[out.length - 2].z - z1) > Math.hypot(out[out.length - 3].x - x1, out[out.length - 3].z - z1)) out.splice(out.length - 2, 1);
    return out;
  }
  function backToCar(){
    WK.goal = null; if(WK.inCar) return Promise.resolve();
    const car = WK.car; let [rx, rz] = rightOf(car.rotation.y); const me = WK.me;
    if((me.position.x - car.position.x) * rx + (me.position.z - car.position.z) * rz < 0){ rx = -rx; rz = -rz; }
    return runSeq([{ k: "walk", pts: [V3(car.position.x + rx * .22, car.position.z + rz * .22)] }, { k: "enter" }]).then(() => { WK.lock = false; WK.v = 0; WK.ap = null; });
  }
  function carTo(id){ const s0 = WK.sites[id]; if(!s0) return; WK.car.position.set(s0.park.x, 0, s0.park.z); WK.car.rotation.y = s0.park.ry; WK.v = 0; WK.ap = null; }
  // ---------- traffic jam on the way and the bus ----------
  function placeJam(id){
    const s0 = WK.sites[id]; if(!s0 || WK.jam) return false; const car = WK.car;
    const r = driveRoute({ x: car.position.x, z: car.position.z, ry: car.rotation.y }, s0.park); if(!r) return false;
    const P = r.nodes.map(i => GRAPH[i]); let acc = Math.hypot(P[0] ? P[0].x - car.position.x : 0, P[0] ? P[0].z - car.position.z : 0), k = -1;
    for(let i = 1; i < P.length - 3; i++){
      acc += Math.hypot(P[i].x - P[i - 1].x, P[i].z - P[i - 1].z);
      const rest = r.len - acc;
      if(acc >= 3.2 && rest > 2.5 && P[i].main && P[i + 1].main && P[i + 2].main && !LIGHTS.some(L => Math.hypot(L.x - P[i].x, L.z - P[i].z) < 2)){ k = i; break; }
    }
    if(k < 0) return false;
    const dx = P[k + 1].x - P[k].x, dz = P[k + 1].z - P[k].z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, rx = -uz, rz = ux;
    const cars = [];
    for(let j = 0; j < 6; j++) for(const side of [1, -1]){
      if(j === 5 && side < 0) continue;
      const g = makeVehicle(carMix(urb(P[k].x, P[k].z), R()), R()); dyn.remove(g);
      g.position.set(P[k].x + ux * j * .6 + rx * CAR_LANE * side + (R() - .5) * .04, 0, P[k].z + uz * j * .6 + rz * CAR_LANE * side); g.rotation.y = Math.atan2(ux * side, uz * side) + (R() - .5) * .08; dyn.add(g); cars.push(g);
    }
    const nodes = new Set(); GRAPH.forEach((n, i) => { if(Math.hypot(n.x - P[k].x - ux * 1.5, n.z - P[k].z - uz * 1.5) < 2.4) nodes.add(i); });
    WK.jam = { cars, hit: false, x: P[k].x, z: P[k].z, ux, uz, len: 3.0, nodes };
    return true;
  }
  function clearJam(){ if(WK.jam){ WK.jam.cars.forEach(g => dyn.remove(g)); WK.jam = null; WK.avoid = null; } }
  // another way round the jam: from where he stands if the road allows it; if not (the barrier in the middle of the avenue), from the last side street behind him
  function wayRound(){
    const s0 = WK.sites[WK.target], car = WK.car; if(!s0 || !WK.jam) return null; const av = WK.jam.nodes, here = { x: car.position.x, z: car.position.z, ry: car.rotation.y };
    const direct = driveRoute(here, s0.park, av); if(direct) return { len: direct.len, pose: null, back: 0 };
    const [fx, fz] = fwd(here.ry); let best = null;
    GRAPH.forEach((n, u) => {
      if(av.has(u)) return; const ox = n.x - here.x, oz = n.z - here.z, al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); if(al > -.3 || al < -11 || lat > .9) return;
      for(const v of n.adj){ if(av.has(v)) continue; const m = GRAPH[v], dx = m.x - n.x, dz = m.z - n.z, L = Math.hypot(dx, dz); if(L < .8) continue; const ux = dx / L, uz = dz / L; if(Math.abs(ux * fx + uz * fz) > .5) continue;
        const off = m.main && n.main ? CAR_LANE : .19, d = Math.min(1.5, L * .6), pose = { x: n.x + ux * d - uz * off, z: n.z + uz * d + ux * off, ry: Math.atan2(ux, uz) }, r = driveRoute(pose, s0.park, av); if(!r) continue;
        const c = r.len - al * 1.2; if(!best || c < best.c) best = { c, len: r.len, pose, back: -al }; }
    });
    return best;
  }
  /** false: there is no other way (the answer is then not offered) */
  const canDetour = () => wayRound();
  function detour(){ const w = wayRound(); if(WK.jam){ WK.avoid = WK.jam.nodes; WK.jam.hit = true; } if(w && w.pose){ for(const o of traffic) if(Math.hypot(o.g.position.x - w.pose.x, o.g.position.z - w.pose.z) < 1.3) place(o, true); WK.car.position.set(w.pose.x, 0, w.pose.z); WK.car.rotation.y = w.pose.ry; snapCam(); } else if(!w) clearJam(); WK.v = 0; computeGps(); WK.ap = null; WK.lock = false; return w; }
  // ride the bus on its own lane past the jam, all the way to the place; the bus stops next to it
  const LANE_NODES = new Set(GRAPH.map((n, i) => n.main ? -1 : i).filter(i => i >= 0));
  function takeBus(id){
    const s0 = WK.sites[id]; const car = WK.car, me = WK.me;
    const from = WK.inCar ? car.position.clone() : me.position.clone();
    const byDist = (x, z) => STOPS.map((b, i) => ({ b, i, d: Math.hypot(b.x - x, b.z - z) })).sort((a, c) => a.d - c.d);
    const S1 = (byDist(from.x, from.z).find(o => !crossesBarrier(from.x, from.z, o.b.x, o.b.z)) || { b: STOPS[0] }).b;
    let S2 = null, rr = null;
    // prefer a stop on the same side of its road as the place (no crossing the road on foot)
    const sameSide = b => (s0.x - (b.x - b.nx * (MAIN + .22))) * b.nx + (s0.z - (b.z - b.nz * (MAIN + .22))) * b.nz > 0;
    for(const e of byDist(s0.x, s0.z).slice(0, 10).sort((a, c) => (a.d + (sameSide(a.b) ? 0 : 4)) - (c.d + (sameSide(c.b) ? 0 : 4)))){
      if(Math.hypot(e.b.x - S1.x, e.b.z - S1.z) < 2) continue;
      const r = driveRoute({ x: S1.bx, z: S1.bz, ry: S1.bry }, { x: e.b.bx, z: e.b.bz, ry: e.b.bry, road: e.b.road }, LANE_NODES, 80); // a bus goes round the block rather than turning back on the road
      const N = r && r.nodes; if(N && WK.jam && N.some((n, i) => i > 1 && N[i - 2] === n && WK.jam.nodes.has(N[i - 1]))) continue; // no turning back in the middle of the jam
      if(r){ S2 = e.b; rr = r; break; }
    }
    // the place is near this stop anyway: just walk
    if(!S2 || Math.hypot(S1.x - s0.x, S1.z - s0.z) < Math.hypot(S2.x - s0.x, S2.z - s0.z) + 2){ const w = walkOn(id); return { len: 0, walk: w.len, wait: 0, done: w.done }; }
    // the line of this bus: it comes along the main roads, takes the hokim from stop to stop and drives on in ordinary traffic
    const N1 = stopNodes(S1), N2 = stopNodes(S2), mid = rr.nodes.length ? [...rr.nodes] : nodesAlong(S1, S2); if(mid[0] !== N1.ahead) mid.unshift(N1.ahead); if(mid.length > 1 || N1.ahead !== N2.behind){ if(mid[mid.length - 1] !== N2.behind) mid.push(N2.behind); }
    const line = [...trailTo(N1.behind, N1.ahead, 9), ...mid, N2.ahead]; const len = rr.len;
    const front = b => [b.x - b.nx * .1, b.z - b.nz * .1]; // before the shelter, not inside its glass
    const toStop = footPath(from.x, from.z, ...front(S1));
    const ax2 = Math.sin(S2.bry), az2 = Math.cos(S2.bry), along = (s0.x - S2.x) * ax2 + (s0.z - S2.z) * az2;
    const [k2x, k2z] = front(S2), kerb = V3(k2x + ax2 * along, k2z + az2 * along);
    // straight along the pavement and then to the place, unless a house stands in between
    const straight = Math.hypot(S2.x - s0.x, S2.z - s0.z) < 12 && free(S2, kerb) && free(kerb, s0) && !crossesBarrier(S2.x, S2.z, kerb.x, kerb.z) && !crossesBarrier(kerb.x, kerb.z, s0.x, s0.z);
    const fromStop = straight ? (Math.abs(along) > .35 ? [kerb, V3(s0.x, s0.z)] : [V3(s0.x, s0.z)]) : footPath(S2.x, S2.z, s0.x, s0.z);
    const pl = pts => { let l = 0; for(let i = 1; i < pts.length; i++) l += pts[i].distanceTo(pts[i - 1]); return l; };
        const steps = []; if(WK.inCar) steps.push({ k: "exit" });
    steps.push(
      { k: "walk", pts: toStop, speed: 1.3 }, { k: "face", to: [S1.x - S1.nx, S1.z - S1.nz] }, { k: "wait", dur: 1.2 },
      { k: "fn", f: () => { car.position.set(9e3, 0, 9e3); WK.busC = lineBus(line); WK.bus = WK.busC.g; } },
      { k: "bus", stop: S1 }, { k: "wait", dur: .5 },
      { k: "fn", f: () => { me.visible = false; if(WK.fol) WK.fol.visible = false; } },
      { k: "bus", stop: S2, carry: true }, { k: "wait", dur: .5 },
      // off at the stop together with a few others; the bus drives on along its lane
      { k: "fn", f: () => { me.position.set(k2x, 0, k2z); me.visible = true; if(WK.fol){ WK.fol.position.set(k2x - ax2 * .2, 0, k2z - az2 * .2); WK.fol.visible = true; }
        const c = WK.busC; WK.bus = WK.busC = null; c.vmax = 1.05; busGone.push(c); } },
      { k: "wait", dur: .6 }, { k: "walk", pts: fromStop, speed: 1.3 }, { k: "face", to: s0.npc }
    );
    return { len, walk: pl(toStop) + pl(fromStop), wait: 6, done: runSeq(steps) };
  }
  const busGone = [];
  // the ride never hangs: a bus that has stood for long (no red light lasts so) or has lost its stop is put on its lane shortly before the stop
  function toStop(c){
    const b = c.goal, N = stopNodes(b), L = c.line, dx = Math.sin(b.bry), dz = Math.cos(b.bry), x = b.bx - dx * .9, z = b.bz - dz * .9; let i = -1; for(let k = 1; k < L.length; k++) if(L[k] === N.ahead && L[k - 1] === N.behind) i = k;
    c.from = N.behind; c.next = N.ahead; c.route = i >= 0 ? L.slice(i + 1) : []; c.off = c.offT = BUS_LANE; c.overT = 0; c.still = c.wait = c.v = 0; c.claim = undefined; c.halt = null; planSeg(c);
    for(const o of traffic) if(o !== c && Math.hypot(o.g.position.x - x, o.g.position.z - z) < 1.7) place(o, true); c.g.position.set(x, 0, z); c.g.rotation.y = b.bry; if(WK.busC === c) snapCam();
  }
  function dropBus(c){ if(!c) return; dyn.remove(c.g); let i = traffic.indexOf(c); if(i >= 0) traffic.splice(i, 1); i = busGone.indexOf(c); if(i >= 0) busGone.splice(i, 1); if(WK.busC === c) WK.bus = WK.busC = null; }
  // main-road nodes that lead to node n (the bus goes on to node "to"), about len long, straight where possible
  function trailTo(n, to, len){
    const out = [n]; let a = to, b = n, L = 0;
    while(L < len){
      const dx = GRAPH[b].x - GRAPH[a].x, dz = GRAPH[b].z - GRAPH[a].z, l = Math.hypot(dx, dz) || 1; let best = -1, bs = -.5;
      for(const j of GRAPH[b].adj){ if(j === a || !GRAPH[j].main) continue; const ex = GRAPH[j].x - GRAPH[b].x, ez = GRAPH[j].z - GRAPH[b].z, k = (dx * ex + dz * ez) / l / (Math.hypot(ex, ez) || 1); if(k > bs){ bs = k; best = j; } }
      if(best < 0) break; L += Math.hypot(GRAPH[best].x - GRAPH[b].x, GRAPH[best].z - GRAPH[b].z); out.unshift(best); a = b; b = best;
    }
    return out;
  }
  // a city bus that follows the given nodes in ordinary traffic: its own lane, red lights, right of way
  function lineBus(nodes){
    // it appears on a plain stretch, not in the middle of a crossing
    for(let k = 0; k < 7; k++){ const A = GRAPH[nodes[k]]; if(!GRAPH.some((n, i) => JUNC[i] && Math.hypot(n.x - A.x, n.z - A.z) < 2.8)){ nodes = nodes.slice(k); break; } }
    const c = { id: carId++, g: makeVehicle("bus", R()), v: 0, vmax: 2.2, kind: "bus", ride: true, line: nodes, dwell: 0, lastStop: -1, wait: 0, overT: 0, from: nodes[0], next: nodes[1], route: nodes.slice(2), off: BUS_LANE, offT: BUS_LANE };
    planSeg(c); const A = GRAPH[c.from], x = A.x - c.dz * c.off, z = A.z + c.dx * c.off;
    for(const o of traffic) if(Math.hypot(o.g.position.x - x, o.g.position.z - z) < 1.4) place(o, true);
    c.g.position.set(x, 0, z); c.g.rotation.y = Math.atan2(c.dx, c.dz); dyn.add(c.g); traffic.push(c); return c;
  }
  function walkOn(id){
    const s0 = WK.sites[id]; const me = WK.me; const car = WK.car;
    const steps = []; if(WK.inCar) steps.push({ k: "exit" });
    const from = WK.inCar ? car.position : me.position; const pts = footPath(from.x, from.z, s0.x, s0.z);
    let len = 0; for(let i = 1; i < pts.length; i++) len += pts[i].distanceTo(pts[i - 1]);
    steps.push({ k: "fn", f: () => { car.position.set(9e3, 0, 9e3); } }, { k: "walk", pts, speed: 1.4 }, { k: "face", to: s0.npc });
    return { len, done: runSeq(steps) };
  }
  // ---------- per-frame ----------
  function walkStep(dt, t){
    const me = WK.me, car = WK.car; if(!me) return;
    if(WK.seq) seqStep(dt);
    else if(WK.inCar && !WK.lock){ if(WK.auto) chauffeur(dt * 1.6, t); else drive(dt, t); }
    else if(WK.inCar) WK.v = 0;
    if(WK.fol && WK.fol.visible && !WK.inCar){ const dx = me.position.x - .2 - WK.fol.position.x, dz = me.position.z - .2 - WK.fol.position.z; if(Math.hypot(dx, dz) > .06){ WK.fol.position.x += dx * Math.min(1, dt * 3); WK.fol.position.z += dz * Math.min(1, dt * 3); WK.fol.rotation.y = Math.atan2(dx, dz); WK.fol.userData.anim = "walk"; } else WK.fol.userData.anim = "idle"; }
    animPerson(me, t, dt); if(WK.fol) animPerson(WK.fol, t, dt);
    for(const s0 of Object.values(WK.sites)) if(!s0.done) s0.sp.position.y = s0.sp.userData.base + Math.sin(t * 3 + s0.x) * .07;
    for(let i = busGone.length - 1; i >= 0; i--){ const c = busGone[i], q = c.g.position; if(Math.hypot(q.x - me.position.x, q.z - me.position.z) > 16) dropBus(c); }
    if((WK.gpsT -= dt) <= 0 && WK.target && !WK.auto){ WK.gpsT = .7; computeGps(); }
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight); const k = WK.zoom * (aspect < 1 ? 1.5 : 1);
    const focusObj = WK.bus && WK.seq && WK.seq.steps[0] && WK.seq.steps[0].carry ? WK.bus : WK.inCar ? car : me;
    const fp = focusObj.position;
    sun.target.position.set(fp.x, 0, fp.z); sun.position.set(fp.x - 18, 30, fp.z + 14);
    if(focusObj !== me){
      let dh = focusObj.rotation.y - WK.camHead; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); WK.camHead += dh * Math.min(1, dt * 2.6);
      const [fx, fz] = fwd(WK.camHead); const shake = WK.bump > 0 ? (WK.bump -= dt, Math.sin(t * 60) * (WK.shakeK || .03)) : (WK.shakeK = .03, 0);
      const want = new THREE.Vector3(fp.x - fx * 1.5 * k, .9 * k, fp.z - fz * 1.5 * k);
      camera.position.lerp(want, Math.min(1, dt * 4)); camera.position.x += fz * shake; camera.position.y += shake; camera.position.z -= fx * shake; controls.target.lerp(wtmp.set(fp.x + fx * 1.1, .12, fp.z + fz * 1.1), Math.min(1, dt * 5));
      WK.ring.visible = false;
    } else {
      // the side from which houses, fences and trees do not hide the people who talk
      const G = WK.goal && Math.hypot(WK.goal.x - fp.x, WK.goal.z - fp.z) < 1.6 ? WK.goal : Object.values(WK.sites).find(q => !q.done && q.npc && Math.hypot(q.x - fp.x, q.z - fp.z) < 1) || null;
      const E = eye.at(G ? G.x : fp.x, G ? G.z : fp.z, G ? G.npc : null, k, dt);
      const want = new THREE.Vector3(fp.x + E[0] * k, E[1] * k, fp.z + E[2] * k);
      camera.position.lerp(want, Math.min(1, dt * 2.5)); controls.target.lerp(wtmp.set(fp.x, canvas.clientHeight < 500 && aspect > 1 ? .4 : .2, fp.z), Math.min(1, dt * 3)); // on a phone held sideways the people stand a little lower: the speech is above their heads
      WK.ring.visible = true; WK.ring.position.set(fp.x, .04, fp.z); WK.ring.scale.setScalar(1 + Math.sin(t * 4) * .08);
    }
    camera.lookAt(controls.target);
  }
  // ---------- people crossing the road ----------
  const peds = [];
  function addPed(x0, z0, x1, z1, v){ const g = rainGear(makePerson(personSpec(Math.floor(R() * 99999)), "calm")); g.scale.setScalar(PS); g.position.set(x0, 0, z0); g.rotation.y = Math.atan2(x1 - x0, z1 - z0); g.userData.anim = "walk"; dyn.add(g); peds.push({ g, x1, z1, v, down: false, t: 0 }); }
  let pedT = 0;
  const LP = 2 * (LIGHT_T.green + LIGHT_T.yellow), LH = LIGHT_T.green + LIGHT_T.yellow;
  // seconds of red left for the cars on axis ax at light L
  const redLeft = (L, t, ax) => { const k = ((t + L.off) % LP + LP) % LP; return ax === "x" ? (k >= LH ? LP - k : 0) : (k < LH ? LH - k : 0); };
  function pedStep(dt, t){
    if((pedT -= dt) <= 0){
      pedT = 1.2;
      for(const L of LIGHTS){
        if(R() > .45) continue;
        // people cross a road on its zebra only while its cars have red, and only if the red lasts until they are over
        for(const ax of ["x", "z"]){
          if(redLeft(L, t, ax) < 7.5) continue;
          const side = R() < .5 ? 1 : -1, d = (MAIN + .38) * side, w = MAIN + .22, dir = R() < .5 ? 1 : -1, v = .4 + R() * .08;
          if(ax === "x") addPed(L.x + d, L.z - w * dir, L.x + d, L.z + w * dir, v);
          else addPed(L.x - w * dir, L.z + d, L.x + w * dir, L.z + d, v);
        }
      }
    }
    for(let i = peds.length - 1; i >= 0; i--){
      const p = peds[i]; p.t += dt;
      if(p.down){ if(p.t > 40){ dyn.remove(p.g); peds.splice(i, 1); } continue; }
      const dx = p.x1 - p.g.position.x, dz = p.z1 - p.g.position.z, d = Math.hypot(dx, dz);
      if(d < .03 || p.t > 30){ dyn.remove(p.g); peds.splice(i, 1); continue; }
      // people wait if a car is right in front of them
      const blocked = WK.car && Math.hypot(WK.car.position.x - p.g.position.x - dx / d * .2, WK.car.position.z - p.g.position.z - dz / d * .2) < .22;
      if(!blocked){ p.g.position.x += dx / d * p.v * dt; p.g.position.z += dz / d * p.v * dt; p.g.userData.anim = "walk"; } else p.g.userData.anim = "idle";
      animPerson(p.g, t, dt);
    }
  }
  // people waiting at the stops near the camera; passengers get off and on when a bus stops
  const pax = [], waiting = new Map(); let waitT = 0;
  function paxWalk(x, z, pts, vanish){ const g = rainGear(makePerson(personSpec(Math.floor(R() * 99999)), "calm")); g.scale.setScalar(PS); g.position.set(x, 0, z); g.userData.anim = "walk"; dyn.add(g); pax.push({ g, pts: pts.map(p => V3(p[0], p[1])), vanish }); return g; }
  function busAtStop(c, b){
    const g = c.g, [rx, rz] = [Math.cos(g.rotation.y) * -1, Math.sin(g.rotation.y)], door = [g.position.x + b.nx * .2, g.position.z + b.nz * .2];
    // one or two get off and walk away along the pavement
    const n = 1 + Math.floor(R() * 2), fx = Math.sin(b.bry), fz = Math.cos(b.bry);
    for(let k = 0; k < n; k++){ const sd = R() < .5 ? 1 : -1; paxWalk(door[0], door[1], [[b.x - fx * .1 * k - b.nx * .1, b.z - fz * .1 * k - b.nz * .1], [b.x + fx * 2.5 * sd - b.nx * .1, b.z + fz * 2.5 * sd - b.nz * .1]], true); }
    // those waiting get on
    const w = waiting.get(b); if(w){ for(const p of w){ p.userData.pose = "stand"; pax.push({ g: p, pts: [V3(b.x, b.z), V3(door[0], door[1])], vanish: true }); p.userData.anim = "walk"; } waiting.delete(b); }
  }
  function paxStep(dt, t){
    for(let i = pax.length - 1; i >= 0; i--){
      const p = pax[i]; if(!p.pts.length){ if(p.vanish){ dyn.remove(p.g); pax.splice(i, 1); } continue; }
      const [d, done] = moveTo(p.g, p.pts[0], .45 * dt, dt * 8); if(done) p.pts.shift(); animPerson(p.g, t, dt);
    }
    if((waitT -= dt) > 0) { for(const w of waiting.values()) for(const p of w) animPerson(p, t, dt); return; }
    waitT = 1.5; const fx = controls.target.x, fz = controls.target.z;
    for(const b of STOPS){
      const d = Math.hypot(b.x - fx, b.z - fz);
      if(d < 11 && !waiting.has(b)){
        const n = Math.floor(R() * 4), arr = [], ax = -b.nz, az = b.nx;
        for(let k = 0; k < n; k++){
          const g = makePerson(personSpec(Math.floor(R() * 99999)), "calm"); g.scale.setScalar(PS);
          // the first two sit on the bench, the others stand under the roof
          const sit = k < 2, u = sit ? (k ? .16 : -.16) : (k === 2 ? .3 : -.3), v = sit ? .19 : .1;
          g.position.set(b.x + ax * u + b.nx * v, 0, b.z + az * u + b.nz * v); g.rotation.y = Math.atan2(-b.nx, -b.nz) + (sit ? 0 : (R() - .5) * .6);
          g.userData.anim = "idle"; g.userData.pose = sit ? "sit" : "stand"; dyn.add(g); arr.push(g);
        }
        waiting.set(b, arr);
      }
      else if(d > 15 && waiting.has(b)){ for(const g of waiting.get(b)) dyn.remove(g); waiting.delete(b); }
    }
  }
  // the light ahead of the car: its colour for this direction and the seconds left
  function nextLight(){
    if(!WK.car) return null; const car = WK.car, [fx, fz] = fwd(car.rotation.y); let best = null;
    for(const L of LIGHTS){ const ox = L.x - car.position.x, oz = L.z - car.position.z; const al = ox * fx + oz * fz; if(al < MAIN - .1 || al > 6 || Math.abs(-ox * fz + oz * fx) > MAIN + .3) continue; if(!best || al < best.al) best = { L, al }; }
    if(!best) return null; const ax = Math.abs(fx) > .5 ? "x" : "z"; const st = lightState(best.L, t)[ax];
    const P = 2 * (LIGHT_T.green + LIGHT_T.yellow), half = LIGHT_T.green + LIGHT_T.yellow; const k = ((t + best.L.off) % P + P) % P;
    let left; if(ax === "x") left = k < LIGHT_T.green ? LIGHT_T.green - k : k < half ? half - k : P - k; else left = k < half ? half - k : k < half + LIGHT_T.green ? half + LIGHT_T.green - k : P - k;
    return { st, left: Math.ceil(left), dist: best.al };
  }
  // ---------- traffic ----------
  const lightAt = new Map(); GRAPH.forEach((n, i) => { const L = LIGHTS.find(l => Math.hypot(l.x - n.x, l.z - n.z) < .2); if(L) lightAt.set(i, L); });
  const RESPAWN = { n: 0 };
  const JUNC = GRAPH.map(n => { const A = n.adj.map(j => GRAPH[j]).filter(q => q.main); return n.junc = n.main && (A.length >= 3 || A.some(q => Math.abs(q.x - n.x) > .1) && A.some(q => Math.abs(q.z - n.z) > .1)); }); // crossings and plain corners
  const DIM = { bus: [1.0, .3], damas: [.42, .22], truck: [.56, .25], sedan: [.5, .23], me: [.56, .28] };
  // is point (x, z) inside the body of a vehicle at q with heading ry (box L x W grown by m)?
  const inBody = (x, z, q, ry, L, Wd, m) => { const fx = Math.sin(ry), fz = Math.cos(ry), ox = x - q.x, oz = z - q.z; return Math.abs(ox * fx + oz * fz) < L / 2 + m && Math.abs(-ox * fz + oz * fx) < Wd / 2 + m; };
  // the vehicle that c would newly run into when standing at (x, z) with heading r (boxes on the ground)
  const boxAt = (x, z, r, L, Wd) => { const fx = Math.sin(r), fz = Math.cos(r); return { x, z, fx, fz, l: L / 2, w: Wd / 2 }; };
  const boxes = (a, b) => { const dx = b.x - a.x, dz = b.z - a.z; for(const [p, q] of [[a, b], [b, a]]) for(const [ux, uz, e] of [[p.fx, p.fz, p.l], [-p.fz, p.fx, p.w]]){ const f = Math.abs(q.fx * ux + q.fz * uz) * q.l + Math.abs(-q.fz * ux + q.fx * uz) * q.w; if(Math.abs(dx * ux + dz * uz) >= e + f) return false; } return true; };
  const into = (c, x, z, r) => { const [L, Wd] = c.g.userData.dim || DIM.bus, A = boxAt(x, z, r, L, Wd), p = c.g.position; let now = null; for(const o of traffic){ if(o === c) continue; const q = o.g.position; if(Math.abs(q.x - x) > 1.2 || Math.abs(q.z - z) > 1.2) continue; const [oL, oW] = o.g.userData.dim || DIM.sedan, B = boxAt(q.x, q.z, o.g.rotation.y, oL, oW); if(!boxes(A, B)) continue; if(!now) now = boxAt(p.x, p.z, c.g.rotation.y, L, Wd); if(!boxes(now, B)) return o; } return null; };
  // does this bus go straight on through junction J?
  const onward = (c, J) => { const L = [c.from, c.next, c.nn, ...(c.route || [])], i = L.indexOf(J); if(i < 1 || i > L.length - 2) return false; const A = GRAPH[L[i - 1]], B = GRAPH[J], C = GRAPH[L[i + 1]], ax = B.x - A.x, az = B.z - A.z, bx = C.x - B.x, bz = C.z - B.z; return (ax * bx + az * bz) / ((Math.hypot(ax, az) || 1) * (Math.hypot(bx, bz) || 1)) > .95; };
  function trafficStep(dt, t){
    const me = WK.on && WK.car ? WK.car : null;
    for(const c of traffic){
      const g = c.g, px = g.position.x, pz = g.position.z, B = GRAPH[c.next];
      const fx = Math.sin(g.rotation.y), fz = Math.cos(g.rotation.y), rx = -c.dz, rz = c.dx;
      let want = c.vmax, red = false; c.blk = null;
      if(c.hold > 0){ c.hold -= dt; want = 0; }
      // slow down for a turn
      const toNode = Math.hypot(B.x - px, B.z - pz);
      if(c.turn && toNode < 1.6) want = Math.min(want, .6);
      // buses: stop at the stops on their side; go round the hokim's car parked in the bus lane
      if(c.kind === "bus"){
        if(c.dwell > 0){ c.dwell -= dt; want = 0; }
        else if(c.goal){ // the hokim's bus: only the stop where he gets on or off
          const b = c.goal, ox = b.bx - px, oz = b.bz - pz, al = ox * c.dx + oz * c.dz, lat = Math.abs(ox * rx + oz * rz);
          if(lat < .9 && al < -.3 && al > -1.6 && Math.sin(b.bry) * c.dx + Math.cos(b.bry) * c.dz > .7){ toStop(c); continue; } // it went by in the other lane
          if(lat < .3 && Math.sin(b.bry) * c.dx + Math.cos(b.bry) * c.dz > .7 && al > -.3){ if(al < .06){ c.dwell = 2.6; c.lastStop = STOPS.indexOf(b); c.goal = null; c.at = b; want = 0; c.v = 0; busAtStop(c, b); } else if(al < 1.6) want = Math.min(want, .25 + al); }
        }
        else if(c.off > BUS_LANE - .05 && !c.ride) for(let si = 0; si < STOPS.length; si++){
          const b = STOPS[si]; if(si === c.lastStop) continue;
          const ox = b.bx - px, oz = b.bz - pz, al = ox * c.dx + oz * c.dz, lat = Math.abs(ox * rx + oz * rz);
          if(al > -.05 && al < .3 && lat < .3 && Math.sin(b.bry) * c.dx + Math.cos(b.bry) * c.dz > .7){ c.dwell = 2.6; c.lastStop = si; want = 0; busAtStop(c, b); break; }
        }
        if(me && WK.v < .05){ const ox = me.position.x - px, oz = me.position.z - pz, al = ox * c.dx + oz * c.dz, lat = Math.abs(ox * rx + oz * rz - c.off * 0) ; const onLine = Math.abs((me.position.x - B.x) * rx + (me.position.z - B.z) * rz - BUS_LANE) < .3; if(al > 0 && al < 2.4 && onLine){ c.offT = CAR_LANE; c.overT = 2.6; } }
        if(c.overT > 0 && (c.overT -= dt) <= 0) c.offT = BUS_LANE;
      }
      // the junction ahead (road nodes are 1 apart, so it can be the node after the next one)
      const Jn = JUNC[c.next] || lightAt.has(c.next) ? c.next : JUNC[c.nn] || lightAt.has(c.nn) ? c.nn : c.route && c.route.length && !c.turn && (JUNC[c.route[0]] || lightAt.has(c.route[0])) ? c.route[0] : -1, brake = c.v * c.v / 5.2, JB = Jn >= 0 ? GRAPH[Jn] : null;
      const toJ = JB ? Math.hypot(JB.x - px, JB.z - pz) : 99;
      // red light ahead: stop before the stop line
      const Lt = c.ride ? LIGHTS.find(l => { const ox = l.x - px, oz = l.z - pz, al = ox * c.dx + oz * c.dz; return al > 0 && al < 4 && Math.abs(ox * rx + oz * rz) < MAIN; }) : Jn >= 0 ? lightAt.get(Jn) : null;
      if(Lt){ const along = (Lt.x - px) * c.dx + (Lt.z - pz) * c.dz; const inside = Math.abs(px - Lt.x) < MAIN + .05 && Math.abs(pz - Lt.z) < MAIN + .05; if(!inside && along < MAIN + Math.max(1.25, .75 + brake) && along > MAIN + .3 && lightState(Lt, t)[Math.abs(c.dx) > .5 ? "x" : "z"] !== "g" && (along - MAIN - .1 > brake || c.halt === Lt)) c.halt = Lt;
        if(c.halt === Lt){ if(inside || along < MAIN + .05 || lightState(Lt, t)[Math.abs(c.dx) > .5 ? "x" : "z"] === "g") c.halt = null; else { want = 0; red = true; } } }
      // a junction is entered only when nobody crosses it the other way
      // (a car claims the junction before it enters and keeps the claim until it is through)
      if(c.claim !== undefined && c.claim !== Jn){ const J = GRAPH[c.claim]; if(Math.hypot(J.x - px, J.z - pz) > MAIN + .7) c.claim = undefined; }
      if(want > 0 && JB && c.claim !== Jn && toJ < MAIN + Math.max(1.35, .8 + brake)){
        for(const o of traffic){ if(o === c) continue; const q = o.g.position; if(o.claim !== Jn && Math.hypot(q.x - JB.x, q.z - JB.z) > MAIN + .5) continue;
          const par = Math.abs(o.dx * c.dz - o.dz * c.dx) < .4 && o.dx * c.dx + o.dz * c.dz > -.2; if(c.past && par && !o.turn && o.kind !== "bus" && (o.next === Jn || o.from === Jn) && onward(c, Jn)) continue; /* both straight on, side by side: they do not meet (the queue before a jam would hold the junction for ever) */ if(!par || o.turn || c.turn || o.kind === "bus" || c.kind === "bus"){ want = 0; break; } }
        if(want > 0 && me && Math.hypot(me.position.x - JB.x, me.position.z - JB.z) < MAIN + .5){ const mx = Math.sin(me.rotation.y), mz = Math.cos(me.rotation.y); if(Math.abs(mx * c.dz - mz * c.dx) > .4) want = 0; }
        if(want > 0) c.claim = Jn;
      }
      // keep clear of everything ahead or about to be in the way; two cars facing off: the older one goes first
      if(want > 0){
        // probe points in front of the bumper (further at speed) must stay out of every other body
        const [mL, mW] = c.g.userData.dim || DIM.sedan, la = mL / 2 + .08 + Math.max(c.v * .34, brake + .05), P = [[px + fx * la, pz + fz * la], [px + fx * la - fz * mW / 2, pz + fz * la + fx * mW / 2], [px + fx * la + fz * mW / 2, pz + fz * la - fx * mW / 2]];
        const hit = (q, ry, L, Wd, m) => { const ox = q.x - px, oz = q.z - pz; if(ox * fx + oz * fz < -.05) return false; return P.some(([x, z]) => inBody(x, z, q, ry, L, Wd, m)); };
        for(const o of traffic){ if(o === c) continue; const q = o.g.position; if(Math.abs(q.x - px) > 2.6 || Math.abs(q.z - pz) > 2.6) continue; const [oL, oW] = o.g.userData.dim || DIM.sedan;
          if(hit(q, o.g.rotation.y, oL, oW, .05)){ want = 0; c.blk = o; break; } }
        if(want > 0 && me && hit(me.position, me.rotation.y, DIM.me[0], DIM.me[1], .05)) want = 0;
        if(want > 0) for(const p of peds){ if(!p.down && hit(p.g.position, 0, .16, .16, .04)){ want = 0; break; } }
        if(want > 0 && WK.jam && !c.past) for(const q of WK.jam.cars){ if(hit(q.position, q.rotation.y, .5, .23, .05)){ want = 0; break; } }
      }
      // turning back: only into a free lane
      if(c.uturn && c.wi === 0 && want > 0 && toNode < 1.5){ const x = B.x - rx * BUS_LANE, z = B.z - rz * BUS_LANE; for(const o of traffic) if(o !== c && o.dx * c.dx + o.dz * c.dz < -.5 && Math.hypot(o.g.position.x - x, o.g.position.z - z) < 1.9){ want = 0; c.blk = o; break; } }
      // stuck for long (a real knot): the car leaves the road and comes back far away, never through others
      c.wait = want === 0 && c.v < .05 && !red && !(c.hold > 0) && !(c.dwell > 0) ? (c.wait || 0) + dt : 0;
      if(c.ride && c.wait > 6){ c.wait = 0; if(!c.blk && WK.jam) c.past = true; if(c.blk && !c.blk.ride) place(c.blk, true); else for(const o of traffic) if(!o.ride && Math.hypot(o.g.position.x - px, o.g.position.z - pz) < 2.6) place(o, true); continue; }
      if(c.ride && c.goal){ c.still = c.v < .05 && !(c.dwell > 0) ? (c.still || 0) + dt : 0; if(c.still > 40 || (!c.route.length && c.nn !== undefined && Math.hypot(c.goal.bx - px, c.goal.bz - pz) > 14)){ toStop(c); continue; } }
      if(c.wait > 14){ place(c, true); RESPAWN.n++; continue; }
      c.v += Math.sign(want - c.v) * Math.min(Math.abs(want - c.v), 2.6 * dt);
      const step = c.v * dt;
      if(step > 0 && c.off !== c.offT) c.off += Math.sign(c.offT - c.off) * Math.min(Math.abs(c.offT - c.off), step * .7);
      // waypoints past the next node: one on a straight road, two at a corner
      const W = c.dead || !c.turn ? [[B.x + rx * c.off, B.z + rz * c.off]] : corner(GRAPH[c.from], B, c.uturn ? GRAPH[c.from] : GRAPH[c.nn], c.off, c.off);
      const T = W[Math.min(c.wi, W.length - 1)], ex = T[0] - px, ez = T[1] - pz, d = Math.hypot(ex, ez);
      // a long bus swings its sides out in a turn: it waits rather than go through somebody standing there
      if(c.kind === "bus" && step > 0 && d > .001){ const k = Math.min(d, step + .03) / d; let dr = Math.atan2(ex, ez) - g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); const o = into(c, px + ex * k, pz + ez * k, g.rotation.y + dr * Math.min(1, dt * 9 + .05));
        if(o){ c.v = 0; c.blk = o; c.side = (c.side || 0) + dt; if(c.ride ? c.side > 5 && !o.ride : c.side > 14){ c.side = 0; place(c.ride ? o : c, true); } continue; } c.side = 0; }
      if(d <= step + .02){
        g.position.x = T[0]; g.position.z = T[1];
        if(++c.wi >= W.length){ if(c.dead){ place(c, true); continue; } c.from = c.next; c.next = c.nn; planSeg(c); }
      } else if(step > 0){ g.position.x += ex / d * step; g.position.z += ez / d * step; let dr = Math.atan2(ex, ez) - g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); g.rotation.y += dr * Math.min(1, dt * 9); }
      g.position.y = onBridge(g.position.x, g.position.z) ? .07 : 0;
    }
    for(const h of lightHeads){ const st = lightState(h.L, t); for(const ax of ["x", "z"]) for(const k of ["r", "y", "g"]){ const on = st[ax] === k; h.M[ax][k].lamp.emissiveIntensity = on ? 2.6 : 0; h.M[ax][k].lamp.color.set(on ? "#ffffff" : "#222222"); h.M[ax][k].glow.opacity = on ? .95 : 0; } }
  }
  // clicks: a marker picks the navigator target
  const rc = new THREE.Raycaster(), rv = new THREE.Vector2(); let pdn = null;
  canvas.addEventListener("pointerdown", e => { pdn = [e.clientX, e.clientY]; });
  canvas.addEventListener("pointerup", e => {
    if(!WK.on || !pdn || Math.hypot(e.clientX - pdn[0], e.clientY - pdn[1]) > 8) return; const r = canvas.getBoundingClientRect();
    rv.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); rc.setFromCamera(rv, camera);
    const hits0 = rc.intersectObjects(Object.values(WK.sites).filter(s0 => !s0.done).map(s0 => s0.sp)); if(hits0.length && WK.cb.onPick) WK.cb.onPick(hits0[0].object.userData.id);
  });
  canvas.addEventListener("wheel", e => { if(!WK.on) return; WK.zoom = Math.max(.6, Math.min(2.4, WK.zoom * (e.deltaY > 0 ? 1.1 : .9))); }, { passive: true });

  joinFlats(); makeCar().visible = false; dyn.add(myCar); // his car waits here, so that its programs are ready before the first drive

  // ---------- main loop ----------
  const clock = new THREE.Clock(); let running = true; let t = 0;
  const tmpV = new THREE.Vector3();
  let inset = 0, insetCur = 0;
  function resize(){
    const w = canvas.clientWidth, h = canvas.clientHeight; if(!w || !h) return;
    renderer.setSize(w, h, false); applyInset();
  }
  function applyInset(){
    const w = canvas.clientWidth, h = canvas.clientHeight; if(!w || !h) return;
    const shift = insetCur / 2, fullH = h + 2 * Math.abs(shift);
    if(Math.abs(shift) > .5) camera.setViewOffset(w, fullH, 0, Math.abs(shift) + shift, w, h); else camera.clearViewOffset();
    camera.aspect = w / fullH; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // on a slow device the picture gets lighter step by step: fewer pixels first, then a smaller shadow map
  const lighter = ratioSteps(renderer, () => resize(), { min: .8, more: [() => { const s = sun.shadow, m = s.mapSize.x, set = n => { s.mapSize.set(n, n); if(s.map){ s.map.dispose(); s.map = null; } }; set(1024); return () => set(m); }] }), pace = createPace(lighter.down, lighter.up);
  function frame(){
    if(!running) return;
    requestAnimationFrame(frame);
    if(PZ.on){ clock.getDelta(); return; } // paused (pauza.js): nothing moves
    const raw = clock.getDelta(), dt = Math.min(raw, WK.on ? .08 : .05); t += dt; if(!opts.keep) pace(raw);
    if(fly){
      const k = Math.min(1, (performance.now() - fly.t0) / (reduce ? 1 : fly.dur)), e = ease(k);
      controls.target.lerpVectors(fly.fromT, fly.toT, e); camera.position.lerpVectors(fly.fromP, fly.toP, e);
      if(k >= 1) fly = null;
    }
    if(Math.abs(inset - insetCur) > .5){ insetCur += (inset - insetCur) * Math.min(1, dt * 7); applyInset(); }
    // the ride is a time-lapse: twice as fast at first, four times on a long way, at the usual pace when the stop is near
    const sq = WK.on && WK.busC && WK.seq && WK.seq.steps[0];
    if(sq && sq.k === "bus"){ sq.rt = (sq.rt || 0) + dt; const q = WK.busC.g.position, near = Math.hypot(sq.stop.bx - q.x, sq.stop.bz - q.z) < 4; for(let k = near ? 0 : sq.carry && sq.rt > 8 ? 3 : 1; k > 0; k--){ t += dt; trafficStep(dt, t); pedStep(dt, t); paxStep(dt, t); } }
    if(WK.on) walkStep(dt, t); else if(!view) controls.update();
    // flag wave
    const fa = FLAG.geometry.attributes.position, fb = FLAG.userData.base;
    for(let i = 0; i < fa.count; i++){ const x = fb[i * 3]; fa.array[i * 3 + 2] = Math.sin(x * 4 + t * 5) * .06 * (x + .5); }
    fa.needsUpdate = true;
    wtex.offset.y -= dt * .25;
    // people
    for(const c of Object.values(crowds)) for(const p of c.people) animPerson(p, t, dt);
    for(const [f, cx, cz, n] of strolls) f(dt, t, Math.hypot(cx - controls.target.x, cz - controls.target.z) < 16 ? (season === "winter" ? Math.ceil(n / 3) : n) : 0);
    const nearC = Math.hypot(controls.target.x, controls.target.z) < 20;
    for(const p of walkers){
      p.visible = nearC; if(!nearC) continue;
      const P = p.userData.path; const k = P.axis;
      p.position[k] += P.v * dt;
      if(p.position[k] > P.to){ p.position[k] = P.to; P.v = -Math.abs(P.v); } else if(p.position[k] < P.from){ p.position[k] = P.from; P.v = Math.abs(P.v); }
      p.rotation.y = k === "x" ? (P.v > 0 ? Math.PI / 2 : -Math.PI / 2) : (P.v > 0 ? 0 : Math.PI);
      animPerson(p, t, dt);
    }
    trafficStep(dt, t); pedStep(dt, t); paxStep(dt, t);
    for(const c of clouds){ c.position.x += dt * .35; if(c.position.x > 45) c.position.x = -45; }
    for(const s of Object.values(sites)) if(s.userData.jib) s.userData.jib.rotation.y = Math.sin(t * .3) * 1.2;
    // particles
    for(let i = bursts.length - 1; i >= 0; i--){
      const b = bursts[i]; b.t += dt;
      for(const m of b.parts){ m.userData.v.y -= 3.2 * dt; m.position.addScaledVector(m.userData.v, dt); if(m.position.y < .02){ m.position.y = .02; m.userData.v.set(0, 0, 0); } m.rotation.x += m.userData.r.x * dt; m.rotation.y += m.userData.r.y * dt; }
      if(b.t > b.life){ dyn.remove(b.g); bursts.splice(i, 1); }
    }
    smoke.forEach((m, i) => {
      m.visible = smokeOn; if(!smokeOn) return;
      m.userData.t = (m.userData.t + dt) % 4; const k = m.userData.t / 4;
      m.position.set(kiln.x + 1.2 + k * 1.6 + Math.sin(i) * .2, 2.7 + k * 3, kiln.z - .2 - k * .6);
      m.scale.setScalar(.6 + k * 2.6); m.material.opacity = .55 * (1 - k);
    });
    if(weather.pts){
      // the volume follows the view; near the ground (walking, driving) it shrinks so it reads dense around the camera
      const cd = camera.position.distanceTo(controls.target), sc = Math.max(.3, Math.min(1, cd / 26));
      const a = weather.pts.geometry.attributes.position, A = a.array, snow = weather.kind === "snow";
      if(snow){ for(let i = 0; i < a.count; i++){ A[i * 3 + 1] -= dt * (.6 + (i % 7) / 10) * 1.1 / sc; A[i * 3] += Math.sin(t * .8 + i) * dt * .25; if(A[i * 3 + 1] < 0) A[i * 3 + 1] += 18; } }
      else { const d = dt * 11 / sc; for(let i = 0; i < a.count; i += 2){ let y = A[i * 3 + 1] - d; if(y < 0) y += 18; A[i * 3 + 1] = y; A[i * 3 + 4] = y + .7; } }
      a.needsUpdate = true; weather.pts.scale.set(sc, sc, sc); if(snow) weather.pts.material.size = .22 * Math.max(.35, sc); weather.pts.position.set(controls.target.x, 0, controls.target.z);
    }
    beacons.forEach((m, i) => { m.material.emissiveIntensity = Math.sin(t * 2.4 + i) > .2 ? 2.2 : .15; });
    if(archa.visible) archa.children.forEach(m => { if(m.userData.ball !== undefined) m.material.emissiveIntensity = .35 + (Math.sin(t * 3 + m.userData.ball * 1.7) > .3 ? .9 : 0); });
    if(weather.kind === "rain"){
      const cd = camera.position.distanceTo(controls.target), r = Math.max(2.5, Math.min(14, cd * .45));
      for(const m of ripples){ m.userData.t += dt * 1.6; if(m.userData.t > 1){ m.userData.t = 0; m.position.set(controls.target.x + (Math.random() - .5) * r * 2, .045, controls.target.z + (Math.random() - .5) * r * 2); } const k = m.userData.t; m.scale.setScalar((.25 + k * 1.1) * Math.max(.6, r / 6)); m.material.opacity = .32 * (1 - k); }
      nextFlash -= dt; if(nextFlash < 0){ flash = .35; nextFlash = 12 + Math.random() * 22; }
    }
    if(flash > 0){ flash -= dt; hemi.intensity = TOD[tod].hemi * WX.rain.hemi * (flash > .25 || (flash > .1 && flash < .16) ? 3.2 : 1); if(flash <= 0) applyLight(); }
    if(flood.visible){ flood.position.y += (floodTarget - flood.position.y) * Math.min(1, dt * .8); if(floodTarget < -.15 && flood.position.y < -.15) flood.visible = false; }
    if(police.visible){
      if(policeTarget !== null){ const dx = policeTarget - police.position.x; police.position.x += Math.sign(dx) * Math.min(Math.abs(dx), dt * 3); }
      police.userData.light.material.color.set(Math.floor(t * 4) % 2 ? "#ff3b3b" : "#3b7bff");
    }
    for(const f of hooks) f(dt, t);
    for(const k in sites){ const sg = sites[k]; if(sg && sg.userData.tick) sg.userData.tick(dt, t); }
    if(view){ view.render(dt, t); return; }
    // tag
    if(tagPos && !tag.hidden){
      tmpV.copy(tagPos).project(camera);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      tag.style.transform = `translate(${(tmpV.x * .5 + .5) * w}px, ${(-tmpV.y * .5 + .5) * h}px) translate(-50%, -100%)`;
      tag.style.opacity = tmpV.z < 1 ? 1 : 0;
    }
    drawPeople(scene, camera, dt, { H: 1.55 });
    renderer.render(scene, camera);
  }
  // things that come and go (markers of a visit, rain, snow): one of each stays hidden in the town, so their programs are ready behind the start window and are never thrown away
  { const g = new THREE.Group(), p = new THREE.BufferGeometry(); p.setAttribute("position", new THREE.BufferAttribute(new Float32Array(6), 3)); g.visible = false;
    g.add(new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex("#e0483e", "!"), depthTest: false, transparent: true })), new THREE.Mesh(new THREE.RingGeometry(.2, .26, 3), new THREE.MeshBasicMaterial({ color: "#e0483e", transparent: true, opacity: .75 })),
      new THREE.Points(p, new THREE.PointsMaterial({ color: "#ffffff", size: .22, map: dotTex, alphaTest: .05, transparent: true, opacity: .95, depthWrite: false })), new THREE.LineSegments(p, new THREE.LineBasicMaterial({ color: "#d2deea", transparent: true, opacity: .6, depthWrite: false }))); scene.add(g); }
  resize(); setSeason("spring"); setTime("day"); frame();

  return {
    THREE, scene, camera, renderer, controls, models,
    _sim: (n, dt) => { for(let i = 0; i < n; i++){ t += dt; trafficStep(dt, t); pedStep(dt, t); paxStep(dt, t); } }, _traffic: traffic, _peds: peds, _walkers: walkers, _pax: pax, _walkStep: walkStep, _gone: busGone, _simT: () => t, _strolls: strollG, _stops: STOPS, _wk: WK, _eye: eye, _respawn: () => RESPAWN.n,
    setSchoolBuses, focus, setSeason, setTime, setWeather, weather: () => weather.kind, setArcha: on => { archa.visible = !!on; }, setExtraTraffic, setBlackout, setSite, crowd, clearCrowd, clearCrowds, queue, burst,
    setSmoke: on => { smokeOn = !!on; },
    setFlood: on => { flood.visible = true; floodTarget = on ? .18 : -.25; },
    police: on => { police.visible = !!on; police.position.x = on ? 30 : 30; policeTarget = on ? 1.2 : null; },
    portrait, resize, locs: LOCS,
    setInset: px => { inset = px; },
    // the hokim's home in the town (flat in the block, or the house in Navbahor) for scenes at home
    setHome: k => { const h = homeSite(k === "hovli" ? "hovli" : "kv"); LOCS.uy.p = k === "hovli" ? [MY_HOUSE.x, .2, MY_HOUSE.z] : [DOM.x, .4, DOM.z]; LOCS.uy.st = [h.x, k === "hovli" ? 8.4 : 12.6]; LOCS.uy.ss = k === "hovli" ? [-11.9, 9, 3.14] : [3.3, 13.2, 3.09]; LOCS.uy.name = k === "hovli" ? "Uyingiz (hovli)" : "Uyingiz (kvartira)"; },
    setView: v => { view = v; controls.enabled = !v; if(v) tag.hidden = true; },
    onFrame: f => hooks.push(f),
    renderTo: (rt, cam) => { const au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = au; },
    /** the same picture once behind the start window, so that the first one does not stop the game */
    rehearseTo: (rt, cam) => { drawPeople(scene, cam, 0, { H: 1.55 }); rehearse(renderer, scene, cam, nobody, rt); },
    camFor: (key, dMul = 1) => { const L0 = LOCS[key] || LOCS.tuman; return camFor({ ...L0, d: L0.d * dMul }); },
    stage, stageActor, clearStage, anchorOf, hasActor: id => !!actors[id], npc, npcRemove,
    actorTalk: (id, on) => { const p = actors[id]; if(p) p.userData.talking = !!on; },
    activeCam: () => camera,
    walk: { start: walkStart, stop: walkStop, on: () => WK.on, done: spotDone, add: addSite, target: setTarget, input: c => { Object.assign(WK.ctl, c); }, lock: v => { WK.lock = !!v; if(v) WK.v = 0; }, auto: v => { WK.auto = !!v; WK.ap = null; WK.v = 0; if(!v && WK.target) computeGps(); },
      backToCar, carTo, placeJam, clearJam, detour, canDetour, takeBus, walkOn, nextLight, _crash: (kind, sp) => { if(WK.cb.onCrash) WK.cb.onCrash({ kind, speed: sp }); }, dist: () => WK.gpsLen, speed: () => WK.v, inCar: () => WK.inCar, busy: () => !!WK.seq,
      face: (x, z) => { if(WK.me) WK.me.rotation.y = Math.atan2(x - WK.me.position.x, z - WK.me.position.z); }, pos: () => WK.me ? [WK.me.position.x, WK.me.position.z] : null,
      anchor: (out) => { const o = WK.inCar ? WK.car : WK.me; if(!o) return null; return (out || new THREE.Vector3()).set(o.position.x, WK.inCar ? .45 : .62, o.position.z); } },
    coins: (from, to) => { const L = LOCS[from] || LOCS.hokimiyat; burst(L.p[0], 1.4, L.p[2], "coins", 18); },
    hideTag: () => { tag.hidden = true; },
    setLabel: txt => { tag.textContent = txt; },
    pause: () => { running = false; }, resume: () => { if(!running){ running = true; clock.getDelta(); frame(); } },
    dispose: () => { running = false; ro.disconnect(); controls.dispose(); /* it listens to the whole page */ for(const r of [renderer, pr]) try { r.dispose(); r.forceContextLoss(); } catch(e){} tag.remove(); }
  };
}
