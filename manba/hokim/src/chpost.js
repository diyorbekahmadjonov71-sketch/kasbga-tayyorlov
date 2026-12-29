// Chegara o'tkazish punkti: pasport zali (beshta kabina, navbat yo'laklari, bojxona), smena boshlig'i xonasi, qo'shimcha
// tekshiruv xonasi va oynadan ko'rinadigan tashqari: har yilgi post uchun o'z manzarasi. Odamlar va mashinalar YPX shahridagi
// haqiqiy modellar (shahar-odam.js, shahar-mashina.js), osmon va yer rasmlari shahar-rasm.js dan.
import { warm, rehearse } from "./isit.js";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createSky } from "./shosmon.js";
import { createPeople } from "./shodam.js";
import { createCars } from "./shmashina.js";
import { lookOf } from "./chodam.js";
import { makeJet } from "./chjet.js";

const FONT = "Rubik, Inter, system-ui, sans-serif";
const OK = "ʻ";
const v3 = (x, y, z) => new THREE.Vector3(x, y, z), ease = (u) => u * u * (3 - 2 * u), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const fixA = (s) => String(s).replace(/([oOgG])'/g, "$1" + OK).replace(/'/g, "ʼ");
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); if (draw) draw(x, w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t; }

// the five postings, one a year
export const SITES = {
  termiz: { n: "Ayritom", post: "«Ayritom» chegara-bojxona posti", place: "Surxondaryo viloyati, Termiz tumani", nb: "Afg'oniston", city: "Termiz", land: "river" },
  andijon: { n: "Do'stlik", post: "«Do'stlik» chegara-bojxona posti", place: "Andijon viloyati, Xo'jaobod tumani", nb: "Qirg'iziston", city: "Andijon", land: "hills" },
  dovut: { n: "Dovut-ota", post: "«Dovut-ota» chegara-bojxona posti", place: "Qoraqalpog'iston Respublikasi", nb: "Qozog'iston", city: "Nukus", land: "desert" },
  gisht: { n: "G'ishtko'prik", post: "«G'ishtko'prik» chegara-bojxona posti", place: "Toshkent viloyati, Toshkent tumani", nb: "Qozog'iston", city: "Toshkent", land: "steppe" },
  aero: { n: "Toshkent aeroporti", post: "Toshkent xalqaro aeroporti chegara-bojxona posti", place: "Toshkent shahri", nb: null, city: "Toshkent", land: "airport" }
};
export const SITE_ORDER = ["termiz", "andijon", "dovut", "gisht", "aero"];
const H = 4.2, BOOTH_X = [-6.5, -3.25, 0, 3.25, 6.5], ME_BOOTH = 2;
const WIN = v3(0, 0, 1.78); // where the traveller stands at the player's window
// the queue: three lanes between belt posts, front at the booth; one walks the lanes as a snake (lane 3 from the door, lane 2 back, lane 1 to the window)
const QSLOT = (() => { const o = []; for (let i = 0; i < 7; i++) o.push(v3(0, 0, 3.0 + i * .741)); for (let i = 0; i < 6; i++) o.push(v3(1.35, 0, 7.45 - i * .72)); for (let i = 0; i < 6; i++) o.push(v3(2.7, 0, 3.85 + i * .72)); return o; })();
const DOOR_IN = v3(3.2, 0, 8.65), OUTSIDE = v3(3.3, 0, 10.6), DOOR_X = 3.3, EXIT = v3(0, 0, -8.6), RDOOR = v3(10.6, 0, -4), LDOOR = v3(-10.6, 0, -5);
// the commander's room: his desk at the far wall and a meeting table in front of it; the player takes the chair nearest to him
const XONA = { boss: v3(-16.2, 0, -5), me: [-14.75, -4.1, Math.PI], chairs: [[-14.75, -5.9, 0], [-13.95, -5.9, 0], [-13.95, -4.1, Math.PI], [-13.15, -5.9, 0], [-13.15, -4.1, Math.PI]] };
const behind = (c) => v3(c[0], 0, c[2] ? -3.42 : -6.58); // where one stands before sitting down: behind the chair, clear of the table
// the secondary-check room: a steel table for opening luggage; the player at its door end, the others around it, each with a way in that goes round the rest
const TEKSH = { me: v3(12.3, 0, -4.0), spots: [[v3(13.3, 0, -5.05), [v3(11.9, 0, -5.1)]], [v3(13.3, 0, -2.95), [v3(11.9, 0, -2.9)]], [v3(14.35, 0, -5.05), [v3(11.9, 0, -5.1), v3(13.8, 0, -5.75)]], [v3(14.35, 0, -2.95), [v3(11.9, 0, -2.9), v3(13.8, 0, -2.3)]], [v3(15.35, 0, -4.0), [v3(11.9, 0, -5.1), v3(13.8, 0, -5.8), v3(15.0, 0, -5.6)]], [v3(15.25, 0, -2.0), [v3(11.9, 0, -2.9), v3(13.8, 0, -2.2)]]] };
const BESIDE = [v3(.82, 0, -.98), v3(-.78, 0, -1.0), v3(1.7, 0, .6)]; // an arm's length and more from the seated player, so no idle hand rests on his cap // colleagues step into the booth behind the player (the third waits in the passage)
const SEAT_H = .5;

/** T(uzbek, …values): a text in the player's language. The big words on the walls stay in Uzbek as at a real post, the line under them and the screens follow the player; relabel() paints them again */
export function createCheckpoint(W, { lowPower = false, tex, people: PD, cars: CP, T: tr = (s) => s } = {}) {
  const signsL = []; // the signs to paint again when the language changes
  const { renderer } = W, hi = !lowPower, low = lowPower;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(42, 1, .05, 2400);
  const ME = "hokim";
  // ---------- sky, light and reflections ----------
  const env = createSky(scene, tex, hi); env.sun.castShadow = true; const SR = low ? 1024 : 2048; env.sun.shadow.mapSize.set(SR, SR); Object.assign(env.sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 160 }); env.sun.shadow.bias = -.0004; env.sun.shadow.normalBias = .04; env.sun.shadow.camera.updateProjectionMatrix();
  const pm = new THREE.PMREMGenerator(renderer); let skyEnv = null, roomEnv = null;
  { const s2 = new THREE.Scene(), dm = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: tex.osmon } }, vertexShader: "varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "uniform sampler2D a; varying vec3 v; void main(){ vec3 d=normalize(v); float el=asin(clamp(d.y,-1.,1.))/1.5708; vec3 c=textureLod(a,vec2(atan(d.x,d.z)*.15915+.5,clamp(el*.97+.012,.012,.985)),0.).rgb; c=d.y<0.?mix(vec3(.42,.40,.36),c*.6,exp(d.y*9.)):c*1.25; gl_FragColor=vec4(c,1.); }" })); s2.add(dm); skyEnv = pm.fromScene(s2, 0, .1, 100).texture; dm.geometry.dispose(); dm.material.dispose(); }
  roomEnv = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
  scene.environment = hi ? skyEnv : null; scene.environmentIntensity = .6;
  const fill = new THREE.DirectionalLight("#fff6ea", .7); fill.position.set(2, 20, 4); scene.add(fill, fill.target); // the ceiling lights of the hall
  const key = new THREE.SpotLight("#fff4e4", 9, 14, .9, .7, 1.6); key.position.set(.6, 2.6, .2); key.target.position.set(0, 1.35, 1.9); scene.add(key, key.target); // the lamp over the booth's window: it lights the face of whoever stands there
  if (hi) { key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.camera.near = .5; key.shadow.camera.far = 9; }
  const roomLights = [[-14, 3.6, -5, 9], [13.5, 3.6, -4, 7]].map(([x, y, z, k]) => { const l = new THREE.PointLight("#fff1dc", k, 9, 1.6); l.position.set(x, y, z); scene.add(l); return l; });
  // ---------- materials ----------
  const Mt = (o) => { if (hi) return new THREE.MeshStandardMaterial({ roughness: .7, metalness: 0, ...o }); const l = new THREE.MeshLambertMaterial({ color: o.color ?? "#fff", map: o.map || null, transparent: !!o.transparent, opacity: o.opacity ?? 1, side: o.side ?? THREE.FrontSide, alphaTest: o.alphaTest || 0, depthWrite: o.depthWrite ?? true, emissive: o.emissive ?? "#000", emissiveMap: o.emissiveMap || null, emissiveIntensity: o.emissiveIntensity ?? 1 }); return l; };
  const In = (o) => { const m = Mt(o); if (hi) m.envMap = roomEnv, (m.envMapIntensity = o.envMapIntensity ?? .55); return m; }; // inside: the room reflects the room, not the sky
  const tilesT = canvasTex(1024, 1024, (x, w) => { const r = rng(11), n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const b = 206 + r() * 14; x.fillStyle = `rgb(${b},${b - 4},${b - 12})`; x.fillRect(i * s, j * s, s, s); for (let k = 0; k < 1300; k++) { const v = r(); x.fillStyle = v < .55 ? `rgba(90,80,70,${.08 + r() * .22})` : v < .8 ? `rgba(255,255,250,${.15 + r() * .3})` : `rgba(150,120,95,${.1 + r() * .2})`; const q = .6 + r() * 2.4; x.fillRect(i * s + r() * s, j * s + r() * s, q, q); } } x.strokeStyle = "rgba(120,112,104,.75)"; x.lineWidth = 2.5; for (let k = 0; k <= n; k++) { x.beginPath(); x.moveTo(k * s, 0); x.lineTo(k * s, w); x.stroke(); x.beginPath(); x.moveTo(0, k * s); x.lineTo(w, k * s); x.stroke(); } });
  tilesT.wrapS = tilesT.wrapT = THREE.RepeatWrapping; tilesT.repeat.set(22 / 2.4, 18 / 2.4);
  const panelT = canvasTex(512, 512, (x, w) => { const r = rng(5); x.fillStyle = "#e6e8e6"; x.fillRect(0, 0, w, w); for (let k = 0; k < 2600; k++) { x.fillStyle = `rgba(${r() < .5 ? "255,255,255" : "120,125,120"},${r() * .05})`; x.fillRect(r() * w, r() * w, 2, 2); } x.fillStyle = "#b9bdb9"; x.fillRect(0, 0, w, 3); x.fillRect(0, 0, 3, w); });
  panelT.wrapS = panelT.wrapT = THREE.RepeatWrapping;
  const ceilT = canvasTex(512, 512, (x, w) => { const r = rng(9); x.fillStyle = "#f1f2ef"; x.fillRect(0, 0, w, w); for (let k = 0; k < 4000; k++) { x.fillStyle = `rgba(150,150,140,${r() * .12})`; x.fillRect(r() * w, r() * w, 1.5, 1.5); } x.fillStyle = "#c4c7c4"; x.fillRect(0, 0, w, 6); x.fillRect(0, 0, 6, w); });
  ceilT.wrapS = ceilT.wrapT = THREE.RepeatWrapping; ceilT.repeat.set(34 / .6, 18 / .6);
  const woodT = canvasTex(512, 512, (x, w) => { const r = rng(21); for (let y = 0; y < w; y += 2) { const b = 150 + Math.sin(y * .09 + r() * .3) * 12 + r() * 10; x.fillStyle = `rgb(${b},${b * .72},${b * .5})`; x.fillRect(0, y, w, 2); } for (let k = 0; k < 60; k++) { x.strokeStyle = `rgba(90,55,30,${.1 + r() * .15})`; x.beginPath(); const y0 = r() * w; x.moveTo(0, y0); x.bezierCurveTo(w * .3, y0 + r() * 20 - 10, w * .6, y0 + r() * 20 - 10, w, y0 + r() * 16 - 8); x.stroke(); } });
  const im = (k, rep = 1, srgb = true) => { const t = new THREE.Texture(tex[k]); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; t.needsUpdate = true; return t; };
  const M = {
    floor: In({ map: tilesT, roughness: .2, envMapIntensity: .75 }), wall: In({ map: panelT, roughness: .75 }), wallR: In({ color: "#ece4d6", roughness: .9 }), trim: In({ color: "#22402d", roughness: .5 }),
    glass: In({ color: "#d7ecf3", roughness: .04, metalness: 0, transparent: true, opacity: .16, depthWrite: false, envMapIntensity: 1.4 }), frost: In({ color: "#f4f8f8", roughness: .55, transparent: true, opacity: .72, envMapIntensity: .4 }),
    alu: In({ color: "#c7ccd1", roughness: .32, metalness: .85 }), alu2: In({ color: "#8d949b", roughness: .4, metalness: .8 }), chrome: In({ color: "#e8ecef", roughness: .12, metalness: 1 }), booth: In({ color: "#eef0ef", roughness: .45 }), boothD: In({ color: "#1f3e2c", roughness: .5 }),
    desk: In({ map: woodT, color: "#e8dccb", roughness: .5 }), dark: In({ color: "#1b1f24", roughness: .45 }), plastic: In({ color: "#2a2e33", roughness: .55 }), screen: new THREE.MeshBasicMaterial({ color: "#2f7fb6" }), seat: In({ color: "#25292e", roughness: .8 }),
    belt: In({ color: "#1f4f8a", roughness: .75 }), ceil: In({ map: ceilT, roughness: .95, envMapIntensity: .2 }), led: new THREE.MeshBasicMaterial({ color: "#fffdf4" }), yellow: In({ color: "#e8c33a", roughness: .6 }), green: In({ color: "#2e8b57", roughness: .6 }), red: In({ color: "#b8352a", roughness: .6 }),
    rubber: In({ color: "#202326", roughness: .9 }), steel: In({ color: "#a8b0b7", roughness: .3, metalness: .8 }), parq: In({ map: im("u_pol", 1), roughness: .45, color: "#cdb69a" }), leaf: In({ color: "#3f6b34", roughness: .8 }), pot: In({ color: "#d9d4cc", roughness: .5 })
  };
  M.parq.map.repeat.set(6 / 2.1, 8 / 2.1);
  // ---------- geometry batches: everything with one material becomes one mesh ----------
  const Batch = () => { const m = new Map(), e = new THREE.Euler(), q = new THREE.Quaternion(), mx = new THREE.Matrix4(); return { add(g, mat, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) { const k = (g.index ? g.toNonIndexed() : g.clone()); e.set(rx, ry, rz); mx.compose(v3(x, y, z), q.setFromEuler(e), v3(1, 1, 1)); k.applyMatrix4(mx); if (!m.has(mat)) m.set(mat, []); m.get(mat).push(k); }, build(par, cast = true, recv = true) { for (const [mat, l] of m) { const mesh = new THREE.Mesh(mergeGeometries(l, false), mat); mesh.castShadow = cast && !mat.transparent; mesh.receiveShadow = recv; par.add(mesh); } m.clear(); } }; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, s = 14) => new THREE.CylinderGeometry(a, b, h, s), rbox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 3, r);
  const root = new THREE.Group(); scene.add(root); const st = Batch();
  const plane = (w, d, m, x, z, y = 0, grp = root) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); f.rotation.x = -Math.PI / 2; f.position.set(x, y, z); f.receiveShadow = true; grp.add(f); return f; };
  // ---------- the hall ----------
  plane(22, 18, M.floor, 0, 0, .002);
  { const g = plane(6, 8, M.parq, -14, -5, .003); g.material = M.parq; } plane(5.2, 6, M.floor, 13.5, -4, .003);
  // the glass front (z = 9) with mullions and the sliding doors of the entrance
  const front = new THREE.Group(); root.add(front);
  for (let x = -11; x <= 11.01; x += 2.2) st.add(box(.1, H, .16), M.alu2, x, H / 2, 9); st.add(box(22.2, .22, .2), M.alu2, 0, H - .11, 9); st.add(box(22.2, .08, .2), M.alu2, 0, .04, 9); st.add(box(22.2, .06, .14), M.alu2, 0, 2.6, 9);
  for (let i = 0; i < 10; i++) { if (i === 6) continue; const x0 = -11 + i * 2.2, gl = new THREE.Mesh(new THREE.PlaneGeometry(2.1, H - .3), M.glass); gl.position.set(x0 + 1.1, H / 2, 9); front.add(gl); }
  { const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.1, H - 2.75), M.glass); gl.position.set(DOOR_X, 2.6 + (H - 2.6) / 2, 9); front.add(gl); }
  st.add(box(2.4, .28, .36), M.alu2, DOOR_X, 2.48, 9.05); // the door motor box over the sliding doors
  const leaves = [-1, 1].map((s) => { const g = new THREE.Group(), gl = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 2.32), M.glass); gl.position.y = 1.2; g.add(gl); for (const [w, h, x, y] of [[1.08, .05, 0, .06], [1.08, .05, 0, 2.34], [.05, 2.3, -.53, 1.2], [.05, 2.3, .53, 1.2]]) { const f = new THREE.Mesh(box(w, h, .05), M.alu2); f.position.set(x, y, 0); g.add(f); } g.position.set(DOOR_X + s * .54, 0, 9.08); g.userData.s = s; root.add(g); return g; });
  let doorOpen = 0;
  // back wall with the exit to customs, the side walls with the doors of the two rooms
  const wallSeg = (x0, x1, z, m = M.wall) => { const g = box(x1 - x0, H, .2), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * (x1 - x0) / 1.2, u.getY(i) * H / 1.2); st.add(g, m, (x0 + x1) / 2, H / 2, z); };
  const sideSeg = (x, z0, z1, m = M.wall) => { const g = box(.2, H, z1 - z0), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * (z1 - z0) / 1.2, u.getY(i) * H / 1.2); st.add(g, m, x, H / 2, (z0 + z1) / 2); };
  wallSeg(-11, -1.3, -9); wallSeg(1.3, 11, -9); st.add(box(2.6, H - 2.5, .2), M.wall, 0, 2.5 + (H - 2.5) / 2, -9);
  sideSeg(-11, -9, -5.7); sideSeg(-11, -4.3, 9); st.add(box(.2, H - 2.4, 1.4), M.wall, -11, 2.4 + (H - 2.4) / 2, -5);
  sideSeg(11, -9, -4.7); sideSeg(11, -3.3, 9); st.add(box(.2, H - 2.4, 1.4), M.wall, 11, 2.4 + (H - 2.4) / 2, -4);
  for (const [x, z, ry] of [[-11, -5, Math.PI / 2], [11, -4, Math.PI / 2]]) { st.add(box(.12, 2.42, .08), M.alu2, x, 1.21, z - .72, 0); st.add(box(.12, 2.42, .08), M.alu2, x, 1.21, z + .72, 0); st.add(box(.12, .08, 1.52), M.alu2, x, 2.4, z, 0); void ry; }
  st.add(box(22, .12, .03), M.trim, 0, .06, -8.88); st.add(box(.03, .12, 18), M.trim, -10.88, .06, 0); st.add(box(.03, .12, 18), M.trim, 10.88, .06, 0);
  // the commander's room and the secondary-check room behind the side walls
  st.add(box(6.2, H, .2), M.wallR, -14, H / 2, -9); st.add(box(6.2, H, .2), M.wallR, -14, H / 2, -1); st.add(box(.2, H, 8), M.wallR, -17.1, H / 2, -5);
  st.add(box(5.2, H, .2), M.wall, 13.5, H / 2, -7); st.add(box(5.2, H, .2), M.wall, 13.5, H / 2, -1); st.add(box(.2, H, 6), M.wall, 16.1, H / 2, -4);
  st.add(box(6.0, .9, .04), M.desk, -14, .45, -8.88); st.add(box(.04, .9, 7.8), M.desk, -16.98, .45, -5); // wooden panels in the commander's room
  // the roof: one slab over everything, so the sun only comes in through the glass
  { const r = new THREE.Mesh(box(36, .3, 19.6), Mt({ color: "#8c8f92" })); r.position.set(-.6, H + .15, -.2); r.castShadow = true; r.receiveShadow = false; root.add(r); }
  // suspended ceiling with light panels and air vents (hidden when the camera is above it)
  const ceiling = new THREE.Group(); root.add(ceiling);
  { const c = new THREE.Mesh(new THREE.PlaneGeometry(34, 18), M.ceil); c.rotation.x = Math.PI / 2; c.position.set(-2.5, H, 0); ceiling.add(c); const b = Batch();
    for (let x = -9; x <= 9; x += 3) for (let z = -7; z <= 7; z += 3.5) { b.add(box(1.2, .02, .6), M.led, x, H - .012, z); b.add(box(1.26, .03, .66), M.alu, x, H - .006, z); }
    for (const [x, z] of [[-14, -5], [-14, -7.2], [13.5, -4]]) { b.add(box(1.2, .02, .6), M.led, x, H - .012, z); b.add(box(1.26, .03, .66), M.alu, x, H - .006, z); }
    for (const [x, z] of [[-4.5, 4.4], [4.5, 4.4], [-4.5, -4.4], [4.5, -4.4]]) b.add(box(.6, .02, .6), M.alu2, x, H - .01, z); b.build(ceiling, false, false); }
  // ---------- signs ----------
  const sign = (txt, sub0, w, h, col = "#1d3f2c", acc = "#e2b33c") => { const H0 = Math.round(1024 * h / w), t = canvasTex(1024, H0), draw = (x, W2, H2) => { const own = tr(sub0 || txt), sub = own !== txt ? own : null, g = x.createLinearGradient(0, 0, 0, H2); g.addColorStop(0, col); g.addColorStop(1, new THREE.Color(col).multiplyScalar(.78).getStyle()); x.fillStyle = g; x.fillRect(0, 0, W2, H2); x.fillStyle = acc; x.fillRect(0, H2 - 7, W2, 7); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `800 ${Math.round(H2 * (sub ? .36 : .5))}px ${FONT}`; x.fillText(fixA(txt), W2 / 2, H2 * (sub ? .38 : .5), W2 * .96); if (sub) { x.font = `600 ${Math.round(H2 * .22)}px ${FONT}`; x.fillStyle = "#d2e6d8"; x.fillText(sub, W2 / 2, H2 * .74, W2 * .94); } }, paint = () => { draw(t.userData.x, 1024, H0); t.needsUpdate = true; }; paint(); signsL.push(paint); return t; };
  const lit = (t) => new THREE.MeshBasicMaterial({ map: t, toneMapped: false, color: new THREE.Color(.92, .92, .92) });
  const hangSign = (t, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lit(t)); m.position.set(x, y, z); m.rotation.y = ry; root.add(m); const back = new THREE.Mesh(box(w + .08, h + .08, .06), M.dark); back.position.set(x - Math.sin(ry) * .035, y, z - Math.cos(ry) * .035); back.rotation.y = ry; root.add(back); for (const s of [-1, 1]) st.add(cyl(.008, .008, H - y - h / 2, 6), M.alu, x + Math.cos(ry) * s * w * .4, y + h / 2 + (H - y - h / 2) / 2, z - Math.sin(ry) * s * w * .4); return m; };
  // a sign seen from both sides: one dark box, a face on each side of it
  const sign2 = (t, w, h, x, y, z) => { const m = hangSign(t, w, h, x, y, z + .036); const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m.material); b.position.set(x, y, z - .036); b.rotation.y = Math.PI; root.add(b); return m; };
  sign2(sign("PASPORT NAZORATI", "PASSPORT CONTROL", 6, 1), 6, 1, 0, 3.4, 3.1); // people walk from the entrance (+z) towards the exit (-z), so a sign for them faces +z
  const laneTex = canvasTex(1024, 256); hangSign(laneTex, 3.2, .8, 0, 3.0, 1.36);
  sign2(sign("BOJXONA NAZORATI", "CUSTOMS", 5, .9), 5, .9, 0, 3.4, -3.6);
  hangSign(sign("CHIQISH", "EXIT", 2.2, .7, "#24563a"), 2.2, .7, 0, 2.95, -8.78, 0);
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .45), lit(sign("Smena boshlig'i", null, 4.8, 1, "#24343f"))); s.position.set(-10.87, 2.75, -5); s.rotation.y = Math.PI / 2; root.add(s); const s2 = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .45), lit(sign("Qo'shimcha tekshiruv", null, 5.6, 1, "#24343f"))); s2.position.set(10.87, 2.75, -4); s2.rotation.y = -Math.PI / 2; root.add(s2); }
  // the big screen on the back wall: the queue and the time; and the screen over the entrance
  const boardTex = canvasTex(1024, 512); { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.8), lit(boardTex)); b.position.set(-6.5, 2.6, -8.86); root.add(b); st.add(box(3.76, 1.96, .08), M.dark, -6.5, 2.6, -8.93); }
  const board2 = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), lit(boardTex)); board2.position.set(-6.5, 2.9, 8.86); board2.rotation.y = Math.PI; root.add(board2); st.add(box(2.52, 1.32, .08), M.dark, -6.5, 2.9, 8.93);
  // ---------- booths ----------
  const boothNo = (n) => canvasTex(256, 256, (x, w, h) => { x.fillStyle = "#1d3f2c"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.font = `900 170px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(n), w / 2, h / 2 + 8); });
  // what the inspector's monitor shows: the empty card of the passport programme
  const pcDraw = (x, w, h) => {
    x.fillStyle = "#e9eef1"; x.fillRect(0, 0, w, h); x.fillStyle = "#1d3f2c"; x.fillRect(0, 0, w, 58); x.fillStyle = "#e2b33c"; x.fillRect(0, 58, w, 5); x.fillStyle = "#fff"; x.font = "700 27px Rubik, sans-serif"; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(tr("PASPORT NAZORATI"), 22, 31, w - 44);
    x.fillStyle = "#fff"; x.fillRect(20, 84, w - 40, 210); x.fillStyle = "#cfd8dc"; x.fillRect(38, 102, 136, 174); x.fillStyle = "#9fb0b8"; x.beginPath(); x.arc(106, 166, 34, 0, 7); x.fill(); x.beginPath(); x.ellipse(106, 262, 56, 48, 0, Math.PI, 0); x.fill();
    x.font = "500 19px Inter, sans-serif"; ["Familiyasi", "Ismi", "Tug'ilgan sana", "Pasport raqami", "Bazada"].forEach((t, i) => { x.fillStyle = "#5c7078"; x.fillText(tr(t), 198, 116 + i * 36, 166); x.fillStyle = "#dbe3e6"; x.fillRect(372, 104 + i * 36, 214, 22); });
    x.fillStyle = "#1f8a4c"; x.fillRect(20, 312, 250, 52); x.fillStyle = "#fff"; x.font = "700 22px Rubik, sans-serif"; x.fillText(tr("SKANER TAYYOR"), 44, 339, 204); x.fillStyle = "#c9d3d7"; x.fillRect(290, 312, 156, 52); x.fillRect(464, 312, 156, 52); }, pcT = canvasTex(640, 384, pcDraw), pcM = new THREE.MeshBasicMaterial({ map: pcT, color: new THREE.Color(.86, .86, .86) });
  const lights = [], screens = [];
  BOOTH_X.forEach((bx, i) => {
    // the cabin: aluminium posts, panels below, frosted glass above, a clear window at the counter, the roof with its number
    for (const [x, z] of [[-1.1, -1.2], [1.1, -1.2], [-1.1, 1.2], [1.1, 1.2]]) st.add(box(.07, 2.46, .07), M.alu, bx + x, 1.23, z);
    st.add(box(1.45, 2.4, .06), M.booth, bx - .375, 1.2, -1.2); st.add(box(.75, .5, .06), M.booth, bx + .725, 2.15, -1.2);
    for (const s of [-1, 1]) { st.add(box(.06, 1.1, 2.33), M.booth, bx + s * 1.1, .55, 0); st.add(box(.04, 1.3, 2.33), M.frost, bx + s * 1.1, 1.75, 0); st.add(box(.08, .05, 2.4), M.alu, bx + s * 1.1, 1.1, 0); }
    st.add(box(2.28, .14, 2.5), M.boothD, bx, 2.47, 0); st.add(box(2.3, .03, 2.52), M.alu, bx, 2.39, 0);
    st.add(box(2.2, 1.0, .08), M.boothD, bx, .5, 1.2); st.add(rbox(2.34, .05, .42, .015), M.desk, bx, 1.04, 1.24); st.add(box(2.24, .05, .08), M.alu, bx, 1.1, 1.2);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.14, 1.28), M.glass); gl.position.set(bx, 1.76, 1.2); root.add(gl); st.add(box(2.2, .04, .06), M.alu, bx, 2.4, 1.2);
    st.add(box(.5, .02, .05), M.alu2, bx, 1.12, 1.23); // the slot for documents
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(.44, .44), lit(boothNo(i + 1))); nm.position.set(bx, 2.78, 1.13); root.add(nm); st.add(box(.5, .5, .04), M.dark, bx, 2.78, 1.1); st.add(box(.04, .27, .04), M.alu, bx, 2.6, 1.08);
    // the desk inside: monitor, the passport reader, the fingerprint pad, a camera on its arm, the stamp
    st.add(rbox(1.9, .04, .62, .01), M.desk, bx, .78, .55); st.add(box(.04, .76, .56), M.booth, bx - .9, .38, .55); st.add(box(.04, .76, .56), M.booth, bx + .9, .38, .55); st.add(box(1.8, .5, .03), M.booth, bx, .5, .84);
    st.add(rbox(.54, .34, .035, .01), M.dark, bx - .58, 1.13, .64, .38); st.add(box(.05, .2, .05), M.plastic, bx - .62, .9, .68); st.add(box(.2, .015, .14), M.plastic, bx - .62, .8, .68);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(.5, .3), pcM); sc.position.set(bx - .58 - Math.sin(.38) * .019, 1.13, .64 - Math.cos(.38) * .019); sc.rotation.y = .38 + Math.PI; root.add(sc); screens.push(sc);
    st.add(rbox(.28, .07, .2, .02), M.plastic, bx + .42, .835, .72); st.add(box(.2, .006, .13), M.screen, bx + .42, .872, .72);
    st.add(rbox(.12, .04, .12, .015), M.plastic, bx + .12, .82, .82); st.add(cyl(.012, .012, .3, 8), M.alu2, bx + .75, .95, .8); st.add(rbox(.08, .06, .08, .015), M.plastic, bx + .75, 1.12, .82);
    st.add(cyl(.028, .036, .09, 12), M.desk, bx - .14, .84, .74); st.add(cyl(.046, .046, .02, 14), M.dark, bx - .14, .8, .74);
    // the chair: seat, back, the gas lift, five legs on wheels
    st.add(rbox(.5, .08, .48, .03), M.seat, bx, .47, -.25); st.add(rbox(.46, .58, .07, .03), M.seat, bx, .84, -.53, 0, -.08); st.add(cyl(.025, .025, .38, 8), M.chrome, bx, .24, -.25);
    for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; st.add(box(.04, .03, .3), M.plastic, bx + Math.sin(a) * .15, .05, -.25 + Math.cos(a) * .15, a); }
    // the passage beside the booth: a low gate
    st.add(box(.04, .95, .04), M.alu, bx + 2.08, .475, -.95); st.add(box(.03, .03, 1.0), M.alu, bx + 2.08, .9, -.45); st.add(box(.02, .6, .95), M.frost, bx + 2.08, .55, -.45);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 10), new THREE.MeshBasicMaterial({ color: "#3dff6a", toneMapped: false })); lamp.position.set(bx + .85, 2.3, 1.24); root.add(lamp); lights.push(lamp);
  });
  // the yellow line, the belt posts of the queue (see QSLOT)
  st.add(box(2.4, .004, .1), M.yellow, 0, .004, 2.45);
  const posts = [], belts = [];
  const PZ = [2.7, 3.775, 4.85, 5.925, 7.0];
  for (const x of [-.65, .65, 2.0, 3.35]) for (const z of PZ) posts.push([x, z]); for (const [x, z] of [[-.65, 7.9], [.65, 7.9], [2.0, 7.9], [3.35, 7.9]]) posts.push([x, z]);
  for (const x of [-.65, .65, 2.0, 3.35]) for (let k = 0; k < PZ.length - 1; k++) { if (x === 2.0 && k < 2) continue; belts.push([x, PZ[k], x, PZ[k + 1]]); }
  for (const x of [-.65, 2.0, 3.35]) belts.push([x, 7.0, x, 7.9]); belts.push([-.65, 7.9, .65, 7.9], [.65, 7.9, 2.0, 7.9], [.65, 2.7, 2.0, 2.7], [2.0, 2.7, 3.35, 2.7]);
  // the other queues: short rows of posts
  for (const bx of [-6.5, -3.25, 6.5]) for (const s of [-.65, .65]) { posts.push([bx + s, 2.8], [bx + s, 4.0], [bx + s, 5.2]); belts.push([bx + s, 2.8, bx + s, 4.0], [bx + s, 4.0, bx + s, 5.2]); }
  for (const [x, z] of posts) { st.add(cyl(.026, .03, .92, 12), M.chrome, x, .46, z); st.add(cyl(.15, .16, .025, 18), M.chrome, x, .0125, z); st.add(cyl(.04, .04, .06, 12), M.dark, x, .92, z); }
  for (const [x0, z0, x1, z1] of belts) { const L = Math.hypot(x1 - x0, z1 - z0); st.add(box(.006, .05, L - .08), M.belt, (x0 + x1) / 2, .88, (z0 + z1) / 2, Math.atan2(x1 - x0, z1 - z0)); }
  // customs: the X-ray with its belt, tables, the green and red corridors
  { st.add(rbox(1.5, 1.6, 1.9, .06), In({ color: "#d9dfe4", roughness: .4 }), -2.6, .8, -5.2); st.add(box(.9, .7, .08), M.dark, -2.6, 1.05, -4.24); st.add(box(.8, .66, .1), M.rubber, -2.6, 1.0, -4.22); st.add(box(.7, .08, 5.0), M.rubber, -2.6, .78, -5.2); for (let k = 0; k < 24; k++) st.add(cyl(.03, .03, .72, 10), M.steel, -2.6, .74, -7.6 + k * .21, 0, 0, Math.PI / 2);
    st.add(box(.4, .5, .3), M.dark, -1.6, 1.25, -4.6); st.add(box(.36, .26, .02), M.screen, -1.6, 1.3, -4.44); for (const z of [-3.2, -7.2]) st.add(box(.9, .76, .9), M.steel, -2.6, .38, z);
    for (const [x, z] of [[2.5, -5.4], [5.2, -5.4]]) { st.add(rbox(1.8, .05, .8, .01), M.steel, x, .82, z); for (const s of [-1, 1]) st.add(box(.04, .8, .7), M.alu2, x + s * .85, .4, z); }
    st.add(box(4.6, .004, .5), M.green, -6.5, .004, -6.4); st.add(box(4.6, .004, .5), M.red, 6.8, .004, -6.4);
    const corr = (t, col, x) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .55), lit(sign(t, col === "#2e8b57" ? "NOTHING TO DECLARE" : "GOODS TO DECLARE", 4.4, 1, col, "#fff"))); m.position.set(x, 2.9, -7.6); root.add(m); }; corr("YASHIL YO'LAK", "#2e8b57", -6.5); corr("QIZIL YO'LAK", "#a32b22", 6.8); }
  // benches, plants, flags, cameras on the ceiling
  for (const [x, z] of [[-9.6, 6], [-9.6, 3.5], [9.6, 6], [9.6, 3.5]]) { st.add(rbox(.5, .05, 1.8, .02), M.alu, x, .45, z); st.add(rbox(.05, .4, 1.8, .02), M.alu, x + (x < 0 ? -.23 : .23), .66, z, 0, 0, x < 0 ? .1 : -.1); for (const d of [-.75, .75]) st.add(box(.04, .44, .44), M.alu2, x, .22, z + d); }
  const plants = new THREE.Group(); root.add(plants);
  const flags = [], flagT = canvasTex(1024, 512, (x, w, h) => { const b = h / 3; x.fillStyle = "#0099b5"; x.fillRect(0, 0, w, b); x.fillStyle = "#fff"; x.fillRect(0, b, w, b); x.fillStyle = "#1eb53a"; x.fillRect(0, 2 * b, w, b); x.fillStyle = "#ce1126"; x.fillRect(0, b - 6, w, 12); x.fillRect(0, 2 * b - 6, w, 12); x.fillStyle = "#fff"; x.beginPath(); x.arc(120, 85, 62, 0, 7); x.fill(); x.fillStyle = "#0099b5"; x.beginPath(); x.arc(146, 85, 56, 0, 7); x.fill(); x.fillStyle = "#fff"; const star = (cx, cy, r) => { x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * .42 : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.fill(); }; const rows = [[3, 0], [4, 1], [5, 2]]; for (const [n, row] of rows) for (let k = 0; k < n; k++) star(320 - (n - 1 - k) * 44 + (5 - n) * 0, 40 + row * 46, 15); });
  const flagM = Mt({ map: flagT, roughness: .85, side: THREE.DoubleSide });
  for (const [x, z] of [[-9.9, -1.6], [-16.6, -8.3]]) { st.add(cyl(.025, .025, 2.6, 8), In({ color: "#c9a040", metalness: .8, roughness: .3 }), x, 1.3, z); st.add(cyl(.16, .2, .06, 16), M.dark, x, .03, z); const g = new THREE.PlaneGeometry(1.1, .55, 12, 3); const fl = new THREE.Mesh(g, flagM); fl.position.set(x + .58, 2.25, z); fl.castShadow = true; root.add(fl); fl.userData.p0 = g.attributes.position.array.slice(); flags.push(fl); }
  for (const [x, z] of [[-4, 4], [4, -2], [-8, -6], [8, 6.5]]) { st.add(new THREE.SphereGeometry(.09, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.dark, x, H - .02, z); st.add(cyl(.05, .05, .04, 10), M.alu, x, H - .02, z); }
  // ---------- the commander's room ----------
  { st.add(rbox(1.0, .05, 2.4, .02), M.desk, -15.9, .76, -5); st.add(box(.9, .72, .05), M.desk, -15.9, .38, -6.15); st.add(box(.9, .72, .05), M.desk, -15.9, .38, -3.85); st.add(box(.05, .6, 2.2), M.desk, -15.42, .45, -5);
    st.add(rbox(.6, .1, .56, .03), M.seat, -16.55, .5, -5); st.add(rbox(.08, .78, .54, .03), M.seat, -16.86, .95, -5); st.add(cyl(.025, .025, .4, 8), M.chrome, -16.55, .26, -5);
    st.add(rbox(2.8, .05, .95, .02), M.desk, -13.95, .74, -5); for (const x of [-15.25, -12.65]) for (const z of [-5.38, -4.62]) st.add(box(.06, .72, .06), M.chrome, x, .36, z);
    for (const [x, z, r] of [XONA.me, ...XONA.chairs]) { const d = r ? 1 : -1; st.add(rbox(.46, .07, .44, .02), M.seat, x, .46, z); st.add(rbox(.44, .45, .05, .02), M.seat, x, .75, z + d * .22); st.add(cyl(.025, .025, .42, 8), M.chrome, x, .21, z); st.add(box(.44, .02, .05), M.chrome, x, .02, z); st.add(box(.05, .02, .44), M.chrome, x, .02, z); }
    st.add(box(.04, 1.6, 2.6), Mt({ color: "#f2efe6" }), -17.0, 1.8, -5); // map board
    const files = canvasTex(512, 480, (x, w, h) => { x.fillStyle = "#6b4a2e"; x.fillRect(0, 0, w, h); let k = 7; const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647); const COL = ["#1f3f6a", "#2c5a3a", "#7a2a2a", "#d8d2c4", "#3a3a3a", "#a87a2a"];
      for (let r = 0; r < 4; r++) { const y0 = 18 + r * 113, y1 = y0 + 98; x.fillStyle = "#2a1e14"; x.fillRect(14, y0 - 6, w - 28, 104); if (r === 3) { for (let q = 0; q < 2; q++) { x.fillStyle = "#5a3d24"; x.fillRect(20 + q * (w - 40) / 2, y0, (w - 44) / 2, 98); x.fillStyle = "#c9b48a"; x.fillRect(20 + q * (w - 40) / 2 + (w - 44) / 4 - 14, y0 + 44, 28, 8); } continue; }
        let px = 22; while (px < w - 40) { const bw = 22 + rnd() * 16, bh = 80 + rnd() * 14, c = COL[Math.floor(rnd() * COL.length)]; x.fillStyle = c; x.fillRect(px, y1 - bh, bw - 3, bh); x.fillStyle = "rgba(255,255,255,.85)"; x.fillRect(px + 4, y1 - bh + 14, bw - 11, 22); x.fillStyle = "rgba(0,0,0,.25)"; x.beginPath(); x.arc(px + bw / 2 - 1.5, y1 - 22, 5, 0, 7); x.fill(); px += bw; if (rnd() < .12) px += 30; } }
      x.strokeStyle = "rgba(220,235,240,.35)"; x.lineWidth = 2; for (const q of [w / 2]) { x.beginPath(); x.moveTo(q, 10); x.lineTo(q, 352); x.stroke(); } });
    const cab = new THREE.Mesh(box(2.4, 2.2, .46), [M.desk, M.desk, M.desk, M.desk, Mt({ map: files, roughness: .35, metalness: .05 }), M.desk]); cab.position.set(-12.6, 1.1, -8.7); cab.castShadow = cab.receiveShadow = true; root.add(cab);
    st.add(cyl(.22, .22, .04, 24), Mt({ color: "#f4f1e6" }), -14, 3.2, -8.86, 0, Math.PI / 2); st.add(box(.02, .16, .01), M.dark, -14, 3.25, -8.83); st.add(box(.11, .02, .01), M.dark, -13.96, 3.2, -8.83);
    for (let i = 0; i < 4; i++) st.add(box(.9, .55, .05), M.dark, -15.6 + (i % 2) * .95, 2.3 + Math.floor(i / 2) * .6, -8.85);
    const pot = (x, z, s = 1) => { st.add(cyl(.2 * s, .16 * s, .4 * s, 16), M.pot, x, .2 * s, z); if (tex.ficus) { const t = im("ficus"); t.repeat.set(1, 1); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; const fm = Mt({ map: t, alphaTest: .45, side: THREE.DoubleSide, roughness: .7, color: "#dfe6dc" }); for (let k = 0; k < 2; k++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0 * s, 1.75 * s), fm); p.position.set(x, .3 * s + .87 * s, z); p.rotation.y = k * Math.PI / 2 + .4; p.castShadow = true; plants.add(p); } } };
    pot(-16.6, -1.6); pot(-10.3, 8.3); pot(10.3, 8.3); pot(-10.3, -8.3, .9); pot(10.3, -8.3, .9); pot(15.6, -1.6, .8); }
  const mapTex = canvasTex(1024, 640); { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.5), Mt({ map: mapTex, roughness: .85 })); m.position.set(-16.97, 1.8, -5); m.rotation.y = Math.PI / 2; root.add(m); }
  const cctvTex = canvasTex(512, 320); { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 1.15), lit(cctvTex)); m.position.set(-15.12, 2.6, -8.81); root.add(m); }
  // ---------- the secondary-check room ----------
  { st.add(rbox(1.8, .05, .9, .02), M.steel, 13.8, .86, -4.0); for (const x of [12.98, 14.62]) for (const z of [-4.38, -3.62]) st.add(box(.05, .84, .05), M.alu2, x, .42, z); st.add(box(1.7, .03, .8), M.alu2, 13.8, .2, -4.0); // the search table, at standing height
    for (const x of [12.1, 12.7]) { st.add(rbox(.46, .07, .44, .02), M.seat, x, .46, -6.55); st.add(rbox(.44, .45, .05, .02), M.seat, x, .74, -6.79); for (const s of [-1, 1]) st.add(box(.03, .44, .4), M.chrome, x + s * .2, .22, -6.55); }
    st.add(box(.9, 1.6, .5), In({ color: "#5a646d", metalness: .3, roughness: .5 }), 15.6, .8, -6.4); st.add(box(1.6, 1.0, .03), In({ color: "#1d2a33", roughness: .05, metalness: .6 }), 16.0, 1.6, -4, Math.PI / 2);
    const cs = new THREE.Mesh(new RoundedBoxGeometry(.62, .24, .42, 3, .04), In({ color: "#2c3440", roughness: .45 })); cs.position.set(13.75, 1.0, -4.05); cs.rotation.y = .2; cs.castShadow = true; root.add(cs); }
  st.build(root);
  // ---------- e-gates (only at the airport) ----------
  const egates = new THREE.Group(); root.add(egates); egates.visible = false;
  { const b = Batch(); for (let i = 0; i < 4; i++) { const x = -10.2 + i * 1.05; b.add(rbox(.18, 1.05, 1.3, .03), M.steel, x, .52, 0); b.add(box(.04, .18, .5), M.screen, x + .1, 1.12, .45); b.add(box(.02, .75, .9), M.frost, x + .52, .7, .1); } b.build(egates);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .55), lit(sign("E-GATE", "O'zbekiston fuqarolari", 6.2, 1, "#1f5f8b"))); s.position.set(-8.6, 2.7, .9); s.rotation.y = Math.PI; egates.add(s); }

  // ---------- outside ----------
  const T = { soil: im("tuproq", 1), grass: im("maysa", 1), asf: im("asfalt", 1), kerb: im("bordyur", 1), cobble: im("plita", 1), pave: im("yolak", 1) };
  const groundM = Mt({ map: T.soil, roughness: 1 }); T.soil.repeat.set(300, 300); T.grass.repeat.set(260, 260);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800), groundM); ground.rotation.x = -Math.PI / 2; ground.position.set(0, -.02, 0); ground.receiveShadow = true; scene.add(ground);
  const siteG = new THREE.Group(); scene.add(siteG);
  const facade = canvasTex(2048, 256);
  const cars = createCars(scene, CP, env, { hi, shadow: hi, max: 14 }); let carList = [];
  // billboard trees and bushes from the photo atlas (four trees side by side)
  const treeT = new THREE.Texture(tex.daraxt); treeT.colorSpace = THREE.SRGBColorSpace; treeT.needsUpdate = true; treeT.anisotropy = 4;
  const treeM = Mt({ map: treeT, alphaTest: .5, side: THREE.DoubleSide, roughness: .9 });
  const treeGeo = (k) => { const g = mergeGeometries([0, 1].map((r) => new THREE.PlaneGeometry(1, 1).translate(0, .5, 0).rotateY(r * Math.PI / 2)), false), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, (k + u.getX(i)) / 4); return g; };
  const butaT = new THREE.Texture(tex.buta); butaT.colorSpace = THREE.SRGBColorSpace; butaT.needsUpdate = true;
  const butaM = Mt({ map: butaT, alphaTest: .45, side: THREE.DoubleSide, roughness: .9 });
  function forest(list, kind = null) { // list of [x, z, h, k]
    const by = [[], [], [], [], []]; for (const t of list) by[kind ?? t[3]].push(t); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    by.forEach((l, k) => { if (!l.length) return; const g = k === 4 ? mergeGeometries([0, 1].map((r) => new THREE.PlaneGeometry(2, 1).translate(0, .5, 0).rotateY(r * Math.PI / 2)), false) : treeGeo(k), mesh = new THREE.InstancedMesh(g, k === 4 ? butaM : treeM, l.length); l.forEach(([x, z, h], i) => { const w = k === 4 ? h : h * .375; e.set(0, (i * 1.7) % 6.28, 0); m4.compose(v3(x, -.05, z), q.setFromEuler(e), v3(w, h, w)); mesh.setMatrixAt(i, m4); }); mesh.castShadow = hi && k !== 4; mesh.receiveShadow = false; siteG.add(mesh); });
  }
  // a mountain range far away: a long strip with heights, rock and snow by height
  function mountains(z0, x0, len, hmax, snow, seed, col = [.42, .44, .42]) {
    const nx = 220, nz = 18, g = new THREE.PlaneGeometry(len, 900, nx, nz), p = g.attributes.position, c = new Float32Array(p.count * 3), r = rng(seed), ph = [r() * 9, r() * 9, r() * 9];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), t = (y + 450) / 900, ridge = Math.abs(Math.sin(x * .0045 + ph[0])) * .55 + Math.abs(Math.sin(x * .011 + ph[1])) * .3 + Math.abs(Math.sin(x * .027 + ph[2])) * .15, hh = hmax * ridge * Math.sin(Math.PI * Math.min(1, t * 1.25)) * (.75 + .25 * Math.sin(y * .02 + x * .004)); p.setZ(i, Math.max(0, hh)); const s = snow && hh > hmax * .52 ? 1 : 0, k = .75 + .25 * Math.sin(x * .05 + y * .03); c[i * 3] = s ? .93 : col[0] * k; c[i * 3 + 1] = s ? .95 : col[1] * k; c[i * 3 + 2] = s ? .98 : col[2] * k; }
    g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.rotation.x = -Math.PI / 2; m.position.set(x0, -1, z0); siteG.add(m); return m;
  }
  function flagPole(b, x, z, hgt = 9) { b.add(cyl(.07, .1, hgt, 10), M.alu, x, hgt / 2, z); const g = new THREE.PlaneGeometry(2.4, 1.2, 14, 4), fl = new THREE.Mesh(g, flagM); fl.position.set(x + 1.24, hgt - .75, z); fl.castShadow = hi; fl.userData.p0 = g.attributes.position.array.slice(); siteG.add(fl); flags.push(fl); }
  let jets = [], site = "termiz", tod = "day";
  function buildSite(k) {
    while (siteG.children.length) { const o = siteG.children[0]; siteG.remove(o); o.traverse && o.traverse((m) => { if (m.geometry && m.geometry !== ground.geometry) m.geometry.dispose(); }); }
    for (let i = flags.length - 1; i >= 0; i--) if (!flags[i].parent) flags.splice(i, 1);
    jets = []; carList = [];
    const S0 = SITES[k], b = Batch(), r = rng(k.length * 17 + 3), L = S0.land, pal = ["#f4f5f4", "#141516", "#dcdedd", "#a9adae", "#27406b", "#7a1f22", "#5d6265", "#c9bfa8"];
    groundM.map = L === "hills" || L === "steppe" ? T.grass : T.soil; groundM.color.set(L === "desert" ? "#efe2c4" : L === "steppe" ? "#c9c08a" : L === "hills" ? "#cfe0b8" : L === "airport" ? "#c8c0a8" : "#d8cbb0"); groundM.needsUpdate = true;
    const asfM = Mt({ map: T.asf, roughness: .95, color: L === "airport" ? "#cfd2d4" : "#b8bbbd" }); T.asf.repeat.set(10, 8);
    const fore = new THREE.Mesh(new THREE.PlaneGeometry(64, 52), asfM); fore.rotation.x = -Math.PI / 2; fore.position.set(0, .006, 35); fore.receiveShadow = true; siteG.add(fore);
    const kerbM = Mt({ map: T.kerb, roughness: .9 }); b.add(box(64, .16, .3), kerbM, 0, .08, 9.4); b.add(box(.3, .16, 52), kerbM, -32, .08, 35); b.add(box(.3, .16, 52), kerbM, 32, .08, 35);
    { const pv = new THREE.Mesh(new THREE.PlaneGeometry(64, .9), Mt({ map: T.pave, roughness: .9 })); T.pave.repeat.set(30, .5); pv.rotation.x = -Math.PI / 2; pv.position.set(0, .012, 9.55); siteG.add(pv); }
    const white = Mt({ color: "#e9e9e2", roughness: .8 });
    if (L !== "airport") {
      // lanes in front of the hall, the inspection canopy with the post's name, booths of the vehicle lanes, barriers, flags
      for (let z = 14; z <= 58; z += 4) for (const x of [-9, -3, 3, 9]) b.add(box(.15, .006, 2), white, x, .012, z);
      for (const x of [-12, -4, 4, 12]) { b.add(box(.45, 6.6, .45), M.alu, x, 3.3, 22); b.add(box(.45, 6.6, .45), M.alu, x, 3.3, 34); }
      b.add(box(28, .7, 15), Mt({ color: "#e6e9ec", roughness: .5 }), 0, 6.95, 28); b.add(box(28.2, .12, 15.2), M.alu2, 0, 6.55, 28);
      for (let x = -12; x <= 12; x += 4) for (const z of [23, 28, 33]) b.add(box(2.4, .03, .25), new THREE.MeshBasicMaterial({ color: "#fffaf0" }), x, 6.53, z);
      const fs = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.25), lit(facade)); fs.position.set(0, 8.55, 20.4); fs.rotation.y = Math.PI; siteG.add(fs); b.add(box(18.4, 2.5, .3), M.boothD, 0, 8.55, 20.55);
      for (const x of [-6, 0, 6]) { b.add(rbox(1.6, 2.5, 1.8, .05), Mt({ color: "#eef0ef", roughness: .45 }), x, 1.25, 28); b.add(box(1.64, .9, 1.84), Mt({ color: "#2a3a48", roughness: .1, metalness: .2 }), x, 1.75, 28); b.add(box(1.7, .12, 1.9), M.boothD, x, 2.56, 28); b.add(box(.12, .12, 4.2), M.red, x - 1.0, 1.0, 25.5); b.add(box(.12, .12, 4.2), white, x - 1.0, 1.0, 23.2); b.add(box(.2, 1.0, .2), M.alu, x - 1.0, .5, 27.6); }
      for (let i = 0; i < 3; i++) flagPole(b, -22 + i * 2.6, 13.5);
      // the border fence along the line
      for (let x = -300; x <= 300; x += 3) { if (Math.abs(x) < 36) continue; b.add(box(.08, 2.6, .08), M.alu2, x, 1.3, 62); } { const fm = Mt({ color: "#56614e", roughness: .7, transparent: true, opacity: .55, depthWrite: false, side: THREE.DoubleSide }); for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(264, 2.4), fm); f.position.set(s * 168, 1.3, 62); siteG.add(f); } }
      // the queue outside: lorries in one lane, cars and a minibus in the others
      for (let i = 0; i < (low ? 5 : 9); i++) carList.push({ type: "truck", x: 9, z: 40 + i * 10.5, h: Math.PI, col: ["#c0392b", "#2c6fa8", "#e6e6e6", "#2e8b57", "#d48a2c", "#5a6470"][i % 6], plate: i });
      const cars0 = ["cobalt", "gentra", "damas", "spark", "cobalt", "tracker", "vaz", "gentra"]; for (let i = 0; i < (low ? 4 : 8); i++) carList.push({ type: cars0[i], x: i % 2 ? -3 : 3, z: 26 + Math.floor(i / 2) * 6.5 + (i % 2) * 2, h: Math.PI, col: pal[i % pal.length], plate: 20 + i });
      carList.push({ type: "bus", x: -9, z: 44, h: Math.PI, col: "#e8e6dc", plate: 40 });
    }
    if (L === "river") {
      // the Amudaryo and the Friendship bridge (Termiz – Hayraton): concrete piers, the steel truss with the road and the railway
      const water = new THREE.Mesh(new THREE.PlaneGeometry(1800, 150), Mt({ color: "#5d8a96", roughness: .08, metalness: .1 })); water.rotation.x = -Math.PI / 2; water.position.set(0, -.3, 190); siteG.add(water);
      for (const z of [110, 270]) { const bank = new THREE.Mesh(new THREE.PlaneGeometry(1800, 12), Mt({ map: T.soil, color: "#c7b79a", roughness: 1 })); bank.rotation.x = -Math.PI / 2; bank.position.set(0, -.1, z + (z < 200 ? 0 : 0)); siteG.add(bank); }
      const bx = 46, conc = Mt({ color: "#b9b4aa", roughness: .85 }), steel = Mt({ color: "#7c858c", roughness: .5, metalness: .55 });
      for (let i = 0; i < 9; i++) b.add(box(4, 10, 3), conc, bx, 5, 112 + i * 20); b.add(box(8, .9, 170), conc, bx, 10.4, 190); b.add(box(8.4, .3, 170), Mt({ color: "#3a3d40", roughness: .9 }), bx, 10.95, 190);
      for (const s of [-1, 1]) { b.add(box(.35, .35, 170), steel, bx + s * 4.1, 16.4, 190); b.add(box(.35, .35, 170), steel, bx + s * 4.1, 11.2, 190); for (let z = 105; z <= 275; z += 5) { b.add(box(.25, 5.2, .25), steel, bx + s * 4.1, 13.8, z); b.add(box(.2, 7.3, .2), steel, bx + s * 4.1, 13.8, z + 2.5, 0, Math.atan(5 / 5.2) * (Math.floor(z / 5) % 2 ? 1 : -1)); } }
      for (let z = 105; z <= 275; z += 10) b.add(box(8.4, .25, .25), steel, bx, 16.4, z);
      const tr = []; for (let i = 0; i < (low ? 40 : 90); i++) { const x = -260 + r() * 520, z = 70 + r() * 36; if (Math.abs(x - bx) < 10 || Math.abs(x) < 34) continue; tr.push([x, z, 9 + r() * 7, Math.floor(r() * 3)]); } for (let i = 0; i < 60; i++) tr.push([-400 + r() * 800, 282 + r() * 30, 8 + r() * 6, Math.floor(r() * 3)]); forest(tr);
      mountains(1300, 0, 3600, 120, false, 5, [.62, .58, .5]);
      for (let i = 0; i < 12; i++) b.add(box(10 + r() * 14, 4 + r() * 6, 9), Mt({ color: ["#d8cdb6", "#cfc4ad", "#e2d8c4"][i % 3], roughness: .9 }), -160 + i * 30, 3, 330 + r() * 30);
    } else if (L === "hills") {
      const hl = mountains(520, 0, 2600, 70, false, 7, [.42, .52, .32]); hl.material.color.set("#ffffff"); mountains(1400, 0, 4200, 420, true, 11, [.45, .47, .45]);
      const tr = []; for (let i = 0; i < (low ? 70 : 160); i++) { const x = -300 + r() * 600, z = 70 + r() * 260; if (Math.abs(x) < 40 && z < 120) continue; tr.push([x, z, 12 + r() * 10, r() < .8 ? Math.floor(r() * 3) : 3]); } forest(tr);
      for (let i = 0; i < 14; i++) { const x = -180 + r() * 360, z = 150 + r() * 120; b.add(box(7, 3, 6), Mt({ color: "#e8dcc4", roughness: .9 }), x, 1.5, z); b.add(new THREE.ConeGeometry(5.2, 1.8, 4), Mt({ color: "#8a3c2c", roughness: .8 }), x, 3.9, z, Math.PI / 4); }
    } else if (L === "desert") {
      const tr = []; for (let i = 0; i < (low ? 60 : 140); i++) { const x = -360 + r() * 720, z = 66 + r() * 320; if (Math.abs(x) < 36 && z < 110) continue; tr.push([x, z, 1.4 + r() * 1.6, 4]); } forest(tr); butaM.color.set("#a9a88a");
      for (let i = 0; i < 10; i++) { const x = -260 + i * 52; b.add(box(.3, 14, .3), Mt({ color: "#8a8d90", roughness: .6 }), x, 7, 120); b.add(box(3.4, .2, .2), Mt({ color: "#8a8d90", roughness: .6 }), x, 13.4, 120); }
      { const d = mountains(900, 0, 3000, 28, false, 13, [.84, .76, .6]); d.material.color.set("#ffffff"); }
      for (let i = 0; i < 4; i++) carList.push({ type: "truck", x: -20, z: 60 + i * 11, h: 0, col: ["#c0392b", "#2c6fa8", "#e6e6e6", "#d48a2c"][i], plate: 60 + i });
    } else if (L === "steppe") {
      const wh = Mt({ color: "#c7ccd1", roughness: .6, metalness: .2 }); for (let i = 0; i < 8; i++) { const w = 26, hh = 7 + r() * 5; b.add(box(w, hh, 16), wh, -110 + i * 30, hh / 2, 110 + r() * 25); b.add(box(w + .4, .5, 16.4), Mt({ color: "#7d8a96", roughness: .6 }), -110 + i * 30, hh + .25, 110); }
      for (let i = 0; i < 3; i++) { b.add(box(.6, 30, .6), Mt({ color: "#d8a030", roughness: .5, metalness: .4 }), -40 + i * 40, 15, 92); b.add(box(22, .8, .8), Mt({ color: "#d8a030", roughness: .5, metalness: .4 }), -40 + i * 40 + 9, 30, 92); }
      for (let i = 0; i < (low ? 4 : 8); i++) carList.push({ type: "truck", x: 15, z: 46 + i * 10.5, h: Math.PI, col: ["#2c6fa8", "#e6e6e6", "#c0392b", "#2e8b57", "#5a6470", "#d48a2c"][i % 6], plate: 80 + i });
      const tr = []; for (let i = 0; i < (low ? 40 : 90); i++) { const x = -320 + r() * 640, z = 150 + r() * 220; tr.push([x, z, 10 + r() * 8, Math.floor(r() * 3)]); } forest(tr);
      mountains(1500, 0, 4000, 160, true, 17, [.5, .52, .54]);
    } else {
      // the apron: parked jets, the terminal far away, buses and tugs; the glass front of the hall looks onto it
      const ap = new THREE.Mesh(new THREE.PlaneGeometry(420, 200), Mt({ map: T.kerb, color: "#d4d6d6", roughness: .9 })); T.kerb.repeat.set(70, 34); ap.rotation.x = -Math.PI / 2; ap.position.set(0, .004, 100); ap.receiveShadow = true; siteG.add(ap);
      for (let i = -3; i <= 3; i++) b.add(box(.25, .008, 34), M.yellow, i * 36, .012, 54);
      for (const [x, z, ry, col] of [[-36, 58, Math.PI, null], [36, 62, Math.PI, "#7a1f2b"], [0, 104, Math.PI / 2, "#1f63a8"]]) { const j = makeJet(col ? { tail: col } : {}); j.position.set(x, 4.0, z); j.rotation.y = ry; siteG.add(j); jets.push(j); }
      b.add(box(320, 16, 22), Mt({ color: "#c9d2da", roughness: .25, metalness: .3 }), 0, 8, 190); b.add(box(320, 1.2, 24), Mt({ color: "#8e98a2", roughness: .5 }), 0, 16.6, 190);
      for (let i = 0; i < 3; i++) carList.push({ type: "bus", x: -60 + i * 16, z: 30, h: Math.PI / 2, col: "#e8e6dc", plate: 90 + i }); carList.push({ type: "damas", x: 16, z: 30, h: 0, col: "#f4f5f4", plate: 95 });
      mountains(1600, 0, 4200, 260, true, 19, [.5, .52, .56]);
    }
    b.build(siteG); siteG.traverse((m) => { if (m.isMesh && m.castShadow !== false && !m.isInstancedMesh) { m.castShadow = hi && Math.abs(m.position.z) < 80; m.receiveShadow = true; } });
    egates.visible = L === "airport"; paintFacade(k); paintMap(); paintLane();
  }
  function paintFacade(k) { const S0 = SITES[k], x = facade.userData.x; x.fillStyle = "#1d3f2c"; x.fillRect(0, 0, 2048, 256); x.fillStyle = "#e2b33c"; x.fillRect(0, 230, 2048, 26); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `800 92px ${FONT}`; x.fillText(fixA("O'ZBEKISTON RESPUBLIKASI"), 1024, 82); x.font = `700 70px ${FONT}`; x.fillText(fixA(S0.post.toUpperCase()), 1024, 172); facade.needsUpdate = true; }
  function paintMap() {
    const S0 = SITES[site], x = mapTex.userData.x, w = 1024, h = 640, r = rng(site.length * 13);
    x.fillStyle = "#efe9d8"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(80,90,70,.25)"; x.lineWidth = 1; for (let k = 0; k < w; k += 64) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, h); x.stroke(); } for (let k = 0; k < h; k += 64) { x.beginPath(); x.moveTo(0, k); x.lineTo(w, k); x.stroke(); }
    x.strokeStyle = "#c0392b"; x.lineWidth = 6; x.setLineDash([22, 12]); x.beginPath(); let y = 140; x.moveTo(0, y); for (let px = 0; px <= w; px += 64) { y = 140 + Math.sin(px * .01) * 40 + r() * 30; x.lineTo(px, y); } x.stroke(); x.setLineDash([]);
    if (S0.land === "river") { x.strokeStyle = "#4f86b3"; x.lineWidth = 14; x.beginPath(); x.moveTo(0, 170); for (let px = 0; px <= w; px += 64) x.lineTo(px, 170 + Math.sin(px * .012) * 30); x.stroke(); }
    x.fillStyle = "#1d3f2c"; x.beginPath(); x.arc(520, 330, 14, 0, 7); x.fill(); x.font = `700 30px ${FONT}`; x.fillText(fixA(tr(SITES[site].n)), 545, 340);
    x.fillStyle = "#333"; x.font = `800 34px ${FONT}`; x.fillText(fixA(tr("Chegara uchastkasi: {0}", tr(S0.nb || "xalqaro reyslar"))), 30, h - 30, w - 60); mapTex.needsUpdate = true;
  }
  let lane = "kirish";
  function paintLane() { const x = laneTex.userData.x; x.fillStyle = lane === "kirish" ? "#1f5f8b" : "#7a4a12"; x.fillRect(0, 0, 1024, 256); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `800 100px ${FONT}`; x.fillText(lane === "kirish" ? "KIRISH" : "CHIQISH", 512, 100); x.font = `600 56px ${FONT}`; x.fillStyle = "#e6eef6"; x.fillText(tr(lane === "kirish" ? "ARRIVALS · 3-KABINA" : "DEPARTURES · 3-KABINA"), 512, 196, 980); laneTex.needsUpdate = true; }
  function paintBoard(t) {
    const x = boardTex.userData.x, w = 1024, h = 512; x.fillStyle = "#0e1622"; x.fillRect(0, 0, w, h); x.fillStyle = "#e6eef6"; x.font = `800 54px ${FONT}`; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(fixA(tr(SITES[site].n).toUpperCase()), 36, 60, w - 72);
    x.font = `700 44px ${FONT}`; x.fillStyle = "#9fb3c8"; x.fillText(fixA(tr("Navbatda: {0} kishi", queueN)), 36, 170, w - 72); x.fillText(fixA(tr("Kutish: ~{0} daqiqa", Math.max(5, Math.round(queueN * 1.6)))), 36, 240, w - 72);
    x.fillStyle = "#3dff6a"; x.fillText(clock, 36, 330); x.fillStyle = "#e2b33c"; x.font = `600 34px ${FONT}`; x.fillText(fixA(tr("Hujjatlaringizni tayyorlab turing")), 36, 430, w - 72); boardTex.needsUpdate = true;
    const c = cctvTex.userData.x; c.fillStyle = "#101418"; c.fillRect(0, 0, 512, 320); for (let i = 0; i < 4; i++) { const gx = (i % 2) * 256, gy = Math.floor(i / 2) * 160; c.fillStyle = ["#2b3a2e", "#3a3a32", "#2c3440", "#3a2e2e"][i]; c.fillRect(gx + 4, gy + 4, 248, 152); c.fillStyle = "rgba(255,255,255,.75)"; c.font = "600 18px monospace"; c.fillText(`CAM ${i + 1}  ${clock}`, gx + 12, gy + 26); for (let k = 0; k < 5; k++) { c.fillStyle = "rgba(220,220,200,.55)"; c.fillRect(gx + 30 + k * 40 + Math.sin(t + k + i) * 6, gy + 80, 10, 30); } } cctvTex.needsUpdate = true;
  }
  let queueN = 0, clock = "09:00";

  // ---------- people ----------
  const P = createPeople(scene, PD, env, { hi, shadow: hi, max: low ? 16 : 28, R: 70, soft: .85 });
  const tmp = v3(0, 0, 0), tmp2 = v3(0, 0, 0);
  const caseM = In({ color: "#2c3440", roughness: .45 }), bagM = In({ color: "#3d4a3a", roughness: .85 });
  /** a person: the model, where they walk, whom they look at, whether they talk */
  const everyone = new Set();
  class Man {
    constructor(spec, x = 0, z = 0, h = 0) { everyone.add(this); this.spec = spec; this.look = lookOf(spec); this.o = new P.Odam(this.look.type, { x, y: 0, z, h, k: this.look.k, tint: this.look.tint, gait: this.look.gait, clip: "tur" }); this.path = []; this.sp = 1.3; this.want = null; this.yaw = 0; this.talkT = 0; this.g = 0; this.mood = "calm"; this.seat = null; this.face = null; this.bag = spec.bag ? this.makeBag(spec.bag) : null; }
    get x() { return this.o.x; } get z() { return this.o.z; }
    makeBag(kind) { const g = new THREE.Group(); if (kind === "case") { const c = new THREE.Mesh(new RoundedBoxGeometry(.4, .58, .24, 3, .04), caseM); c.position.y = .33; g.add(c); for (const s of [-1, 1]) { const w = new THREE.Mesh(cyl(.03, .03, .03, 10), M.rubber); w.rotation.z = Math.PI / 2; w.position.set(s * .15, .03, -.08); g.add(w); } const hd = new THREE.Mesh(box(.02, 1, .02), M.alu2); hd.position.set(0, .62, -.09); g.add(hd); g.userData.h = hd; } else { const c = new THREE.Mesh(new RoundedBoxGeometry(.42, .3, .24, 3, .06), bagM); g.add(c); g.userData.hang = true; } g.traverse((m) => { if (m.isMesh) m.castShadow = hi; }); scene.add(g); g.userData.kind = kind; return g; }
    remove() { everyone.delete(this); this.o.remove(); if (this.bag) { scene.remove(this.bag); this.bag = null; } }
    head(out = v3()) { return this.o.joint("Head", out); }
    /** sit on a chair at x, z facing ry: the hips come onto the seat */
    sitAt(x, z, ry, y = SEAT_H) { const p = this.o; p.play("otir", .01); p.clip = "otir"; p.old = null; p.f = 1; const pz = p.pose; p.pose = null; p.x = p.y = p.z = p.h = 0; const j = p.joint("Hips", v3()); p.pose = pz; const s = Math.sin(ry), c = Math.cos(ry); p.x = x - (j.x * c + j.z * s); p.z = z - (-j.x * s + j.z * c); p.y = y + .065 - j.y; p.h = ry; this.seat = { x, z, ry }; this.path = []; }
    go(path, sp = 1.3) { if (this.seat) { const p = this.o; this.seat = null; p.y = 0; p.play("tur", .2); } this.path = path.map((q) => q.clone()); this.sp = sp; return new Promise((res) => { this.res = res; }); }
    step(dt) {
      const p = this.o; if (this.path.length) { const g = this.path[0], dx = g.x - p.x, dz = g.z - p.z, d = Math.hypot(dx, dz), s = this.sp * dt; if (d <= s) { p.x = g.x; p.z = g.z; this.path.shift(); } else { p.x += dx / d * s; p.z += dz / d * s; p.h += wrap(Math.atan2(dx, dz) - p.h) * Math.min(1, dt * 7); } p.walk(this.sp); if (!this.path.length) { p.walk(0); const r = this.res; this.res = null; if (r) r(); } }
      else if (this.face != null && !this.seat) p.h += wrap(this.face - p.h) * Math.min(1, dt * 5);
      this.g += ((this.talkT ? 1 : 0) - this.g) * Math.min(1, dt * 5);
      if (!this.path.length && !this.seat) { const c = this.talkT ? (this.mood === "angry" ? "jahl" : "gap") : "tur"; if (p.clip !== c && !(p.clip === "tur" && c === "tur")) p.play(c, .35); }
      // the bag: a roller case stands by the right hand and rolls behind when walking; a holdall hangs from the hand
      if (this.bag && Math.abs(p.x - camera.position.x) + Math.abs(p.z - camera.position.z) < 30) { const hnd = p.joint("RightHand", tmp); const b = this.bag; if (b.userData.hang) { b.position.set(hnd.x, hnd.y - .2, hnd.z); b.rotation.y = p.h; } else { const back = this.path.length ? .22 : -.02, sx = Math.sin(p.h), cz = Math.cos(p.h); b.position.set(hnd.x - sx * back, 0, hnd.z - cz * back); b.rotation.set(this.path.length ? -.35 : 0, p.h, 0); b.userData.h.scale.y = Math.max(.2, Math.min(1.1, (hnd.y - .62) / .9)); b.userData.h.position.y = .62 + b.userData.h.scale.y * .5 - .02; } b.visible = !this.seat; }
    }
  }
  /** look, talk and sit poses for the people the camera comes close to */
  function poseOf(m) { return (t, p) => { t.spin("Head", "y", m.yaw * .7); t.spin("neck", "y", m.yaw * .3); if (m.mood === "worried") t.spin("Head", "x", .22); if (m.seat && m.desk) { for (const [s, e] of [["Left", 1], ["Right", -1]]) { t.aim(s + "Arm", e * .18, -.92, .38, .9); t.aim(s + "ForeArm", -e * .16, .06, 1, .9); } t.talk(m.T || 0, m.g * .8, (m.no = m.no ?? Math.random())); } }; }
  function lookStep(m, dt) { let y = 0; if (m.want) { const o = m.want; const dx = o.x - m.o.x, dz = o.z - m.o.z; y = Math.max(-1.2, Math.min(1.2, wrap(Math.atan2(dx, dz) - m.o.h))); } m.yaw += (y - m.yaw) * Math.min(1, dt * 4); m.T = (m.T || 0) + dt; }
  const ambSpec = () => ({ seed: 1000 + Math.floor(Math.random() * 90000), female: Math.random() < .42, age: Math.random() < .12 ? "old" : Math.random() < .2 ? "young" : "adult", bag: Math.random() < .6 ? (Math.random() < .6 ? "case" : "bag") : null });
  const officer = (seed, female = false, customs = false) => ({ seed, female, uniform: customs ? "#24344d" : "#4b5a2c" });
  // officers at the other four booths and at customs, the travellers at their windows and in their short queues
  const npcs = [];
  BOOTH_X.forEach((bx, i) => { if (i === ME_BOOTH) return; const m = new Man(officer(400 + i, i % 2 === 1)); m.sitAt(bx, -.25, 0); npcs.push(m); });
  for (const [x, z, ry, f] of [[2.5, -6.1, 0, false], [5.2, -6.1, 0, true], [-1.4, -5.2, -Math.PI / 2, false]]) { const m = new Man(officer(450 + Math.round(x * 10), f, true), x, z, ry); m.face = ry; npcs.push(m); }
  const ambLanes = (low ? [1, 4] : [0, 1, 4]).map((i) => ({ bx: BOOTH_X[i], q: [], win: null, t: 4 + Math.random() * 6 }));
  for (const L of ambLanes) { L.win = new Man(ambSpec(), L.bx, 1.78, Math.PI); L.win.face = Math.PI; for (let k = 0; k < 2; k++) { const q = new Man(ambSpec(), L.bx, 3.0 + k * .8, Math.PI); q.face = Math.PI; L.q.push(q); } }
  // the player's queue: one person per slot, walking the snake one slot after another
  const queue = [];
  const toSlot = (from, i) => { const l = []; for (let k = from - 1; k >= i; k--) l.push(QSLOT[k]); return l; };
  const arrive = (i) => [DOOR_IN, v3(2.7, 0, 8.3), ...toSlot(QSLOT.length, i)];
  function spawnQueue(spec, slot) { const s = QSLOT[Math.min(slot, QSLOT.length - 1)], m = new Man(spec, s.x, s.z, Math.PI); m.face = Math.PI; m.slot = slot; return m; }
  function setQueue(specs, total) { queue.forEach((m) => m.remove()); queue.length = 0; const show = Math.min(QSLOT.length, total ?? specs.length); for (let i = 0; i < show; i++) { const m = spawnQueue(specs[i] || ambSpec(), i); m.spec0 = specs[i]; queue.push(m); } queueN = total ?? specs.length; paintBoard(0); }
  function walkIn() { const i = queue.length, m = new Man(ambSpec(), OUTSIDE.x, OUTSIDE.z, Math.PI); m.slot = i; m.face = Math.PI; m.go(arrive(i), 1.25); queue.push(m); }
  function setQueueCount(n) { queueN = Math.max(0, Math.round(n)); while (queue.length < Math.min(QSLOT.length, queueN)) walkIn(); }
  let atWin = null; // the traveller at the player's window
  function callNext(spec) {
    let m = queue.shift();
    if (!m || (spec && m.spec0 !== spec)) { if (m) m.remove(); m = new Man(spec || ambSpec(), QSLOT[0].x, QSLOT[0].z, Math.PI); }
    queue.forEach((q, i) => { const from = q.slot ?? i + 1; q.slot = i; if (q.path.length) q.path.push(...toSlot(from, i).map((v) => v.clone())); else q.go(toSlot(from, i), 1.1); });
    queueN = Math.max(0, queueN - 1); if (queue.length < Math.min(QSLOT.length, queueN)) walkIn();
    atWin = m; m.face = Math.PI; m.want = me; m.o.pose = poseOf(m);
    return m.go([WIN], 1.2).then(() => { m.o.h = Math.PI; });
  }
  // what happens to the traveller after the decision
  const leaving = [];
  function dismiss(kind) {
    const m = atWin; if (!m) return Promise.resolve(); atWin = null; m.want = null; m.talkT = 0; m.o.pose = null;
    let path;
    if (kind === "pass") path = [v3(1.62, 0, 1.6), v3(1.62, 0, -1.9), v3(1.0, 0, -3.0), v3(.6, 0, -7.5), EXIT];
    else if (kind === "back") path = [v3(-1.25, 0, 2.3), v3(-1.3, 0, 8.45), v3(DOOR_X, 0, 8.55), OUTSIDE];
    else { path = [v3(1.62, 0, 1.6), v3(1.62, 0, -1.9), v3(6, 0, -2.6), RDOOR, v3(11.75, 0, -3.5)]; escort(); }
    m.go(path, 1.3); leaving.push(m);
    return new Promise((res) => setTimeout(res, 900));
  }
  // an officer comes out of the side room and walks the traveller there
  function escort() { const m = new Man(officer(800 + Math.floor(Math.random() * 50), false), RDOOR.x, RDOOR.z, -Math.PI / 2); m.go([v3(6, 0, -2.4), v3(2.1, 0, -1.6), v3(6, 0, -2.6), RDOOR, v3(11.75, 0, -4.4)], 1.5); leaving.push(m); }
  // ---------- dialogue actors (story scenes) ----------
  const actors = {}; let me = null, meSpec = null, cur = "kabina";
  const placeMe = (area) => {
    cur = area; if (!me) return; me.desk = area === "kabina"; me.o.pose = poseOf(me);
    if (area === "kabina") me.sitAt(0, -.25, 0);
    else if (area === "xona") { me.desk = true; me.sitAt(XONA.me[0], XONA.me[1], XONA.me[2]); me.face = XONA.me[2]; }
    else { me.seat = null; me.o.y = 0; me.o.play("tur", .01); const p = area === "tekshiruv" ? [TEKSH.me, Math.PI / 2] : [v3(-.4, 0, 3.6), 0]; me.o.x = p[0].x; me.o.z = p[0].z; me.o.h = p[1]; me.face = p[1]; }
  };
  function setMe(spec) { if (me) me.remove(); meSpec = spec; me = new Man(spec); actors[ME] = { id: ME, m: me, state: "here" }; placeMe(cur); }
  function has(id) { return !!actors[id] && actors[id].state !== "leaving"; }
  function slotFor(id, staff) {
    const used = new Set(Object.values(actors).filter((a) => a.id !== ME && a.state !== "leaving").map((a) => a.slot));
    if (cur === "kabina") { const list = staff ? BESIDE.map((p, i) => ["b" + i, p]) : [["win", WIN], ["q0", v3(-.42, 0, 2.4)], ["q1", v3(.5, 0, 2.5)]]; return list.find(([k]) => !used.has(k)) || list[list.length - 1]; }
    if (cur === "xona") { const list = [["boss", XONA.boss], ...XONA.chairs.map((c, i) => ["s" + i, behind(c)])]; if (id && /^(boss|komandir|boshliq)/.test(id) && !used.has("boss")) return list[0]; return list.slice(1).find(([k]) => !used.has(k)) || list[1]; }
    if (cur === "tekshiruv") { const list = TEKSH.spots.map((p, i) => ["t" + i, p[0]]); return list.find(([k]) => !used.has(k)) || ["t9", v3(15.4, 0, -1.6)]; }
    return ["z" + used.size, v3(-.4 + used.size * .8, 0, 5.2)];
  }
  /** a story person comes into the scene; with now, the people of a room are already there when the scene opens (the commander at his desk, the others at the table) */
  function enter(id, spec, staff = false, boss = false, now = false) {
    if (has(id)) return Promise.resolve();
    for (const k in actors) { const o = actors[k]; if (o.state === "leaving" && o.id !== id) { o.m.remove(); delete actors[k]; } } // the last scene's people still on their way out
    if (cur === "kabina" && !staff && atWin) { atWin.remove(); atWin = null; } // a story traveller takes the place of the one at the window
    const [slot, pos] = boss && cur === "xona" ? ["boss", XONA.boss] : slotFor(id, staff);
    let from;
    if (cur === "kabina") from = staff ? v3(1.6, 0, -2.6) : v3(-1.3, 0, 3.4);
    else if (cur === "xona") from = v3(-11.4, 0, -5); else if (cur === "tekshiruv") from = v3(11.4, 0, -4); else from = DOOR_IN.clone();
    const m = new Man(spec, from.x, from.z, 0); m.o.pose = poseOf(m); m.want = me; const a = { id, m, slot, state: "walking" }; actors[id] = a;
    let path; if (cur === "xona" && slot !== "boss") path = [v3(-12.05, 0, pos.z < -5 ? -6.58 : -3.42), pos]; else if (cur === "xona") path = [v3(-12.05, 0, -6.58), v3(-16.62, 0, -6.58), v3(-16.62, 0, -5.4)]; // the commander goes round the table to his desk
    else if (cur === "tekshiruv") path = [...(TEKSH.spots[+slot.slice(1)] || [0, [v3(11.9, 0, -2.9), v3(13.8, 0, -2.1)]])[1], pos]; else if (cur === "kabina" && staff) path = slot === "b2" ? [v3(1.75, 0, -2.0), pos] : [v3(.75, 0, -2.0), v3(.75, 0, -1.45), v3(.72, 0, -.95), pos]; else if (cur === "kabina" && slot === "win") path = [v3(-.2, 0, 2.6), pos]; else path = [pos];
    const done = () => { a.state = "here"; if (slot === "boss") { m.desk = true; m.sitAt(-16.55, -5, Math.PI / 2, .5); } else if (cur === "xona" && /^s\d$/.test(slot)) { const c = XONA.chairs[+slot[1]]; m.desk = true; m.sitAt(c[0], c[1], c[2]); } else if (slot === "win" || slot === "q0" || slot === "q1") m.face = Math.PI; else if (me) { m.face = Math.atan2(me.x - m.x, me.z - m.z); if (now) m.o.h = m.face; } };
    if (now && (cur === "xona" || cur === "tekshiruv")) { const end = path[path.length - 1]; m.o.x = end.x; m.o.z = end.z; done(); return Promise.resolve(); }
    return m.go(path, 1.5).then(done);
  }
  function leaveGuests() {
    const ps = [];
    for (const a of Object.values(actors)) { if (a.id === ME || a.state === "leaving") continue; a.state = "leaving"; const m = a.m; m.want = null; m.talkT = 0; m.mood = "calm";
      const out = cur === "xona" ? v3(-10.6, 0, -5) : cur === "tekshiruv" ? v3(10.6, 0, -4) : a.slot && a.slot.startsWith("b") ? v3(-1.7, 0, -2.2) : v3(-1.3, 0, 8.4);
      const path = cur === "kabina" && a.slot && a.slot.startsWith("b") ? (a.slot === "b2" ? [v3(1.75, 0, -2.0), v3(-1.7, 0, -2.2), LDOOR] : [v3(.72, 0, -.95), v3(.75, 0, -1.5), v3(.75, 0, -2.0), v3(-1.7, 0, -2.2), LDOOR]) : cur === "xona" ? [...(a.slot !== "boss" && /^s\d$/.test(a.slot) ? [behind(XONA.chairs[+a.slot[1]]), v3(-12.05, 0, XONA.chairs[+a.slot[1]][2] ? -3.42 : -6.58)] : a.slot === "boss" ? [v3(-16.6, 0, -6.6), v3(-12.05, 0, -6.58)] : []), out, v3(-9.6, 0, -5)] : cur === "tekshiruv" ? [...((TEKSH.spots[+a.slot.slice(1)] || [0, [v3(13.8, 0, -2.1), v3(11.9, 0, -2.9)]])[1].slice().reverse()), out, v3(9.6, 0, -4)] : [v3(-1.25, 0, 2.3), v3(-1.3, 0, 8.45), v3(DOOR_X, 0, 8.55), OUTSIDE];
      ps.push(m.go(path, 1.45).then(() => { m.remove(); delete actors[a.id]; })); }
    return Promise.all(ps);
  }
  const manOf = (id) => (actors[id] ? actors[id].m : id === "win" ? atWin : null);
  function anchor(id, out) { const m = manOf(id); if (!m) return null; m.head(out); out.y += .26; return out; }
  const talk = (id, on) => { const m = manOf(id); if (m) m.talkT = on ? 1 : 0; };
  const mood = (id, k) => { const m = manOf(id); if (m) m.mood = k === "sad" ? "worried" : k || "calm"; };
  function lookAll(id) { const src = manOf(id); for (const a of Object.values(actors)) a.m.want = a.id === id ? (a.id === ME ? mainMan() : me) : src; if (atWin) atWin.want = me; if (me && id !== ME) me.want = src; }
  function mainMan() { const g = Object.values(actors).find((a) => a.id !== ME && a.state !== "leaving"); return g ? g.m : atWin; }
  // ---------- portraits: a small studio far from the hall, a plain backdrop, soft light from the front ----------
  const studio = v3(0, 0, -600), pcam = new THREE.PerspectiveCamera(17, 240 / 296, .1, 20), plight = new THREE.PointLight("#fff4ea", 9, 6, 1.4); plight.position.set(studio.x + .6, 1.9, studio.z + 1.6); scene.add(plight);
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ color: "#dfe5ea" })); backdrop.position.set(studio.x, 1.4, studio.z - .7); scene.add(backdrop);
  const pCache = new Map();
  function portrait(spec, opts = {}) {
    const look = spec.not ? lookOf(spec, lookOf(spec.not)) : lookOf(spec), key = JSON.stringify(look) + (opts.bg || ""); if (pCache.has(key)) return pCache.get(key);
    const o = new P.Odam(look.type, { x: studio.x, y: 0, z: studio.z, h: .1, k: look.k, tint: look.tint, clip: "tur", far: true }); o.t = .5; o.rate = 0;
    const hd = o.joint("Head", v3()); pcam.position.set(hd.x + .04, hd.y + .08, hd.z + 1.80); pcam.lookAt(hd.x, hd.y + .01, hd.z); /* the peaked cap has to fit too */ pcam.updateMatrixWorld(); backdrop.material.color.set(opts.bg || "#dfe5ea");
    const url = W.snap(scene, pcam, 240, 296, () => P.update(0, pcam)); o.remove(); P.update(0, camera); pCache.set(key, url); return url;
  }
  // ---------- camera ----------
  let aspect = 1, bottomInset = 0, bottomTarget = 0, topInset = 0, rightInset = 0, rightTarget = 0, shotKey = "booth", shotArg = null, sT = 1, sDur = 1, from = null, curS = null;
  const headPos = (m) => m.head(v3()).add(v3(0, .05, 0));
  function compute(kind, arg) {
    const portrait = aspect < 1;
    if (kind === "who" && arg) {
      const a = actors[arg] || (arg === "win" && atWin ? { m: atWin, slot: "win" } : null);
      if (arg === ME && me && ROOM[cur]) return roomShot(me, portrait);
      // somebody stands at the window: the camera looks past their shoulder
      if (arg === ME && me) { if (cur === "kabina") { const busy = atWin || Object.values(actors).some((a) => a.slot === "win" && a.state !== "leaving"); return busy ? { pos: v3(portrait ? .98 : 1.08, 1.62, portrait ? 2.45 : 2.35), tgt: v3(portrait ? .02 : .12, 1.2, -.3), fov: portrait ? 54 : 40 } : { pos: v3(.3, 1.5, portrait ? 3.4 : 2.85), tgt: v3(0, 1.15, -.22), fov: portrait ? 54 : 40 }; } const hp = headPos(me), f = v3(Math.sin(me.o.h), 0, Math.cos(me.o.h)); return { pos: hp.clone().addScaledVector(f, portrait ? 2.6 : 2.1).add(v3(0, .3, 0)).add(v3(f.z, 0, -f.x).multiplyScalar(.5)), tgt: hp.clone().add(v3(0, -.12, 0)), fov: portrait ? 52 : 40 }; }
      if (a) {
        if (cur === "kabina" && (a.slot === "win" || a.slot === "q0" || a.slot === "q1")) return boothShot(portrait, a.m);
        if (cur === "kabina" && a.slot && a.slot !== "b2") { const hp = headPos(a.m), sx = a.slot === "b0" ? -1 : 1; return { pos: v3(sx * (portrait ? .72 : .86), 1.78, portrait ? 1.2 : 1.12), tgt: hp.add(v3(0, .12, 0)), fov: portrait ? 66 : 54 }; } // the camera looks a little above the head, so the head sits below the middle: room for the speech bubble over it
        if (ROOM[cur]) return roomShot(a.m, portrait);
        const hp = headPos(a.m), ry = a.m.o.h, f = v3(Math.sin(ry), 0, Math.cos(ry));
        const pos = hp.clone().addScaledVector(f, portrait ? 2.7 : 2.0).add(v3(f.z, 0, -f.x).multiplyScalar(.45)); pos.y = hp.y + .2;
        return { pos, tgt: hp.clone().add(v3(0, -.08, 0)), fov: portrait ? 50 : 38 };
      }
    }
    if (kind === "booth" || (kind === "who" && cur === "kabina")) return boothShot(portrait, atWin);
    if (kind === "hall") return { pos: v3(portrait ? 7.2 : 9.2, portrait ? 3.4 : 3.5, 8.4), tgt: v3(.5, 1.0, .5), fov: portrait ? 66 : 52 };
    if (kind === "queue") return { pos: v3(-2.4, 2.1, 1.6), tgt: v3(1.0, 1.25, 6.4), fov: portrait ? 62 : 46 };
    if (kind === "outside") return SITES[site].land === "airport" ? { pos: v3(-4, 3.2, 12), tgt: v3(0, 4, 60), fov: portrait ? 62 : 46 } : { pos: v3(-7, 2.2, 13), tgt: v3(18, 5, 110), fov: portrait ? 62 : 46 };
    if (kind === "xona" || (kind === "wide" && cur === "xona")) return { pos: v3(-11.5, 2.6, portrait ? -1.3 : -1.5), tgt: v3(-15.2, 1.1, -5.4), fov: portrait ? 64 : 52 };
    if (kind === "tekshiruv" || (kind === "wide" && cur === "tekshiruv")) return { pos: v3(11.4, 2.5, -1.4), tgt: v3(14.2, 1.0, -4.8), fov: portrait ? 64 : 52 };
    if (kind === "wide" && cur === "zal") return { pos: v3(4.5, 2.6, 7.8), tgt: v3(-.4, 1.1, 3.6), fov: portrait ? 60 : 46 };
    return boothShot(portrait, atWin);
  }
  // the rooms: walls (x0, x1, z0, z1) the camera stays inside
  const ROOM = { xona: [-16.75, -11.35, -8.65, -1.35], tekshiruv: [11.35, 15.85, -6.75, -1.35] };
  /** a close shot of one person in a room: from the angles in front of the face, the one with nobody in the way and the walls behind the camera */
  let pick = null; // the angle chosen for the current close shot: kept while it stays clear, so the camera does not jump between angles
  function roomShot(m, portrait) {
    const hp = headPos(m), B = ROOM[cur], base = portrait ? 2.45 : 1.95, near = [...everyone].filter((o) => o !== m && Math.abs(o.o.x - hp.x) + Math.abs(o.o.z - hp.z) < 7), now = performance.now();
    const at = (da, k) => { const a = m.o.h + da, d = base * k; return v3(hp.x + Math.sin(a) * d, hp.y + .14, hp.z + Math.cos(a) * d); };
    if (pick && pick.m === m && pick.portrait === portrait) { const pos = at(pick.da, pick.k), sc = score(pos, pick.da, pick.k); if (sc > -8 || now - pick.t < 1200) return { pos, tgt: hp.clone().add(v3(0, .1, 0)), fov: portrait ? 50 : 38 }; }
    function score(pos, da, k) { let sc = -Math.abs(Math.abs(da) - .38) * 2.2 - Math.abs(k - 1) * 1.5;
      const out = Math.max(B[0] - pos.x, pos.x - B[1], B[2] - pos.z, pos.z - B[3], 0); if (out > 0) sc -= 30 + out * 20;
      const vx = hp.x - pos.x, vz = hp.z - pos.z, L2 = vx * vx + vz * vz;
      for (const o of near) { const t = Math.max(0, Math.min(1, ((o.o.x - pos.x) * vx + (o.o.z - pos.z) * vz) / L2)), dd = Math.hypot(o.o.x - pos.x - vx * t, o.o.z - pos.z - vz * t); if (t < .9 && dd < .5) sc -= 8 + 20 * (1 - dd / .5); const dc = Math.hypot(o.o.x - pos.x, o.o.z - pos.z); if (dc < .75) sc -= 6 + 10 * (1 - dc / .75); }
      return sc; }
    let best = null, bs = -1e9;
    for (const da of [.38, -.38, .18, -.18, .62, -.62, 0, .9, -.9]) for (const k of [1, .82, 1.2]) { const sc = score(at(da, k), da, k); if (sc > bs) { bs = sc; best = { m, da, k, portrait, t: now }; } }
    pick = best; return { pos: at(best.da, best.k), tgt: hp.clone().add(v3(0, .1, 0)), fov: portrait ? 50 : 38 };
  }
  function boothShot(portrait, m) {
    const tg = m ? headPos(m).add(v3(0, -.04, 0)) : v3(-.1, 1.3, 3.4); // nobody at the window: look out at the queue
    // over the player's shoulder; if a colleague stands on that side of the booth, look from the other side
    const used = new Set(Object.values(actors).filter((a) => a.id !== ME && a.state !== "leaving" && a.slot).map((a) => a.slot)), b0 = used.has("b0"), b1 = used.has("b1");
    if (b0 && b1 && !m) return { pos: v3(portrait ? .55 : .9, portrait ? 2.0 : 1.95, portrait ? 3.6 : 3.0), tgt: v3(0, 1.35, -.4), fov: portrait ? 58 : 44 };
    if (b0 && b1) return { pos: v3(.05, 2.25, portrait ? -1.12 : -1.08), tgt: tg, fov: portrait ? 58 : 44 };
    const sx = b0 ? -1 : 1;
    return { pos: v3(sx * (portrait ? .62 : .82), portrait ? 1.72 : 1.7, portrait ? -1.12 : -.86), tgt: tg, fov: portrait ? 56 : 40 };
  }
  function shot(kind = "booth", arg = null, dur = 1) { pick = null; shotKey = kind; shotArg = arg; const s = compute(kind, arg); if (!curS) curS = { pos: s.pos.clone(), tgt: s.tgt.clone(), fov: s.fov }; from = { pos: curS.pos.clone(), tgt: curS.tgt.clone(), fov: curS.fov }; sT = 0; sDur = dur; }
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastPaint = -9;
  function render(dt, t, noDraw) {
    const cv = renderer.domElement, w = cv.clientWidth, h = cv.clientHeight; aspect = w / Math.max(1, h);
    // people
    for (const a of Object.values(actors)) { lookStep(a.m, dt); a.m.step(dt); }
    if (atWin) { lookStep(atWin, dt); atWin.step(dt); }
    for (const q of queue) q.step(dt);
    for (let i = leaving.length - 1; i >= 0; i--) { const m = leaving[i]; m.step(dt); if (!m.path.length) { m.remove(); leaving.splice(i, 1); } }
    for (const L of ambLanes) {
      L.t -= dt;
      if (L.t <= 0 && L.win) { const m = L.win, bx = L.bx, sx = bx > 0 ? 1 : -1; m.go([v3(bx + 1.62, 0, 1.6), v3(bx + 1.62, 0, -2.3), v3(sx * 1.1, 0, -2.4), v3(sx * .6, 0, -7.5), EXIT], 1.3); leaving.push(m);
        const nx = L.q.shift(); if (nx) { nx.go([v3(bx, 0, 1.78)], 1.1); L.win = nx; } L.q.forEach((q, i) => q.go([v3(bx, 0, 3.0 + i * .8)], 1.0));
        const n = new Man(ambSpec(), OUTSIDE.x, OUTSIDE.z, Math.PI); n.face = Math.PI; n.go([DOOR_IN, v3(bx, 0, 8.45), v3(bx, 0, 5.8), v3(bx, 0, 3.0 + L.q.length * .8)], 1.25); L.q.push(n); L.t = 7 + Math.random() * 8; }
      for (const o of [L.win, ...L.q]) if (o) o.step(dt);
    }
    for (const n of npcs) n.step(dt);
    { let near = false; for (const m of everyone) if (Math.abs(m.o.x - DOOR_X) < 1.4 && Math.abs(m.o.z - 9) < 1.9) { near = true; break; } doorOpen += ((near ? 1 : 0) - doorOpen) * Math.min(1, dt * 4); for (const g of leaves) g.position.x = DOOR_X + g.userData.s * (.54 + doorOpen * .98); }
    if (me) { if (cur === "kabina") me.want = atWin || mainMan(); lookStep(me, dt); me.step(dt); }
    for (const f of flags) { const a = f.geometry.attributes.position, p0 = f.userData.p0; for (let i = 0; i < a.count; i++) { const x = p0[i * 3], u = x / 1.2 + .5; a.setZ(i, Math.sin(x * 4 - t * 3.2) * .06 * u + Math.sin(x * 9 - t * 5) * .02 * u); } a.needsUpdate = true; f.geometry.computeVertexNormals(); }
    lights[ME_BOOTH].material.color.set(atWin ? "#ff4433" : "#3dff6a");
    for (const j of jets) { const L0 = j.userData.beacon; if (L0) L0.visible = Math.sin(t * 6) > 0; }
    if (t - lastPaint > 2) { lastPaint = t; paintBoard(t); }
    // camera
    const target = compute(shotKey, shotArg); if (!curS) curS = { pos: target.pos.clone(), tgt: target.tgt.clone(), fov: target.fov };
    const moving = sT < 1; sT = Math.min(1, sT + dt / Math.max(.01, reduce ? .01 : sDur)); const e = ease(sT);
    if (moving) curS = { pos: from.pos.clone().lerp(target.pos, e), tgt: from.tgt.clone().lerp(target.tgt, e), fov: from.fov + (target.fov - from.fov) * e };
    else { const k = Math.min(1, dt * 4); curS.pos.lerp(target.pos, k); curS.tgt.lerp(target.tgt, k); curS.fov += (target.fov - curS.fov) * k; }
    bottomInset += (bottomTarget - bottomInset) * Math.min(1, dt * 7); rightInset += (rightTarget - rightInset) * Math.min(1, dt * 7);
    camera.fov = curS.fov; camera.position.copy(curS.pos); camera.lookAt(curS.tgt); ceiling.visible = camera.position.y < H - .1;
    const shift = (bottomInset - topInset) / 2, fullH = h + 2 * Math.abs(shift);
    const fullW = w + rightInset; /* the picture sits in the free part: above the answers, below the bubble, beside the desk */
    if (Math.abs(shift) > .5 || rightInset > .5) camera.setViewOffset(fullW, fullH, rightInset, Math.abs(shift) + shift, w, h); else camera.clearViewOffset();
    camera.aspect = fullW / fullH; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    env.follow(camera); env.sun.position.copy(env.dir).multiplyScalar(70).add(v3(0, 0, 8)); env.sun.target.position.set(0, 0, 8); env.sun.target.updateMatrixWorld();
    P.update(dt, camera); cars.update(carList, camera);
    if (!noDraw) renderer.render(scene, camera);
  }
  function setTOD(k) {
    tod = k === "night" ? "night" : "day"; const n = tod === "night";
    env.set(n ? 22.2 : 11.5); scene.environmentIntensity = n ? .12 : .6; renderer.toneMappingExposure = n ? 1.0 : .86;
    fill.intensity = n ? 1.05 : .7; key.intensity = n ? 12 : 9; for (const l of roomLights) l.intensity = n ? 12 : 8;
  }
  function setSite(k) { site = SITES[k] ? k : "termiz"; buildSite(site); setTOD(tod); }
  setSite("termiz");
  if (/[#&]scene=/.test(location.hash)) window.ChegaraDebug = { everyone, actors, queue, get atWin() { return atWin; }, get me() { return me; }, shot: (...a) => shot(...a), setSite: (k) => setSite(k), setTOD: (k) => setTOD(k) }; // the test pages read who stands where
  return {
    /** programs, pictures and shadows of the post are made ready behind the start window */
    warm: async () => { await warm(renderer, scene, camera); rehearse(renderer, scene, camera, (o) => o.geometry && o.geometry.instanceCount === 0); },
    scene, camera, render, setBottomInset: (px) => { bottomTarget = px; }, setTopInset: (px) => { topInset = px; }, setRightInset: (px) => { rightTarget = px; },
    setSite, site: () => site, setTOD, setSeason: () => {}, setLane: (l) => { lane = l; paintLane(); }, setClock: (c) => { clock = c; },
    /** the language was changed: the signs, the map and the screens again */ relabel() { signsL.forEach((f) => f()); pcDraw(pcT.userData.x, 640, 384); pcT.needsUpdate = true; paintLane(); paintMap(); paintBoard(lastPaint); },
    setMe, placeMe, cur: () => cur, setQueue, setQueueCount, queueLen: () => queueN, callNext, dismiss, atWindow: () => !!atWin,
    has, enter, leaveGuests, anchor, talk, mood, lookAll, shot, shotKey: () => shotKey, portrait, people: P, dispose: () => {}
  };
}
