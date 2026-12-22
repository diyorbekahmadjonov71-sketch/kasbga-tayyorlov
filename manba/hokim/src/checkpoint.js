// A border checkpoint: the passport hall (five booths, the queue with belt posts, customs with the X-ray), the shift commander's
// room and the secondary-check room, and the outside seen through the glass: a bridge over the Amudaryo, foothills, the desert,
// a truck terminal or an airport apron, one for each yearly posting.
import { THREE, Batcher, mat, rbox, box, cyl, sph, cone, flagTex, rng, ease } from "./kit.js";
import { personSpec, makePerson, animPerson, setMood, setTalking } from "./people.js";
import { makeJet } from "./airport.js";

const FONT = "Rubik, Inter, system-ui, sans-serif";
const OK = "ʻ";
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const fixA = s => String(s).replace(/([oOgG])'/g, "$1" + OK).replace(/'/g, "ʼ");
function canvasTex(w, h, draw){ const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); if(draw) draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t; }

// the five postings, one a year
export const SITES = {
  termiz: { n: "Ayritom", post: "«Ayritom» chegara-bojxona posti", place: "Surxondaryo viloyati, Termiz tumani", nb: "Afg'oniston", city: "Termiz", land: "river", ground: "#cdb68a", sky: ["#6fa8dc", "#f2dfb8"], haze: "#e8d6b0" },
  andijon: { n: "Do'stlik", post: "«Do'stlik» chegara-bojxona posti", place: "Andijon viloyati, Xo'jaobod tumani", nb: "Qirg'iziston", city: "Andijon", land: "hills", ground: "#8aa35a", sky: ["#5d9fe0", "#d9ecf7"], haze: "#cfdfe6" },
  dovut: { n: "Dovut-ota", post: "«Dovut-ota» chegara-bojxona posti", place: "Qoraqalpog'iston Respublikasi", nb: "Qozog'iston", city: "Nukus", land: "desert", ground: "#d8c79c", sky: ["#7fb2e0", "#efe2c4"], haze: "#eadcbc" },
  gisht: { n: "G'ishtko'prik", post: "«G'ishtko'prik» chegara-bojxona posti", place: "Toshkent viloyati, Toshkent tumani", nb: "Qozog'iston", city: "Toshkent", land: "steppe", ground: "#a7a36a", sky: ["#5f9bd6", "#dceaf2"], haze: "#d4e0e6" },
  aero: { n: "Toshkent aeroporti", post: "Toshkent xalqaro aeroporti chegara-bojxona posti", place: "Toshkent shahri", nb: null, city: "Toshkent", land: "airport", ground: "#8c8f93", sky: ["#4f8bcc", "#cfe0ee"], haze: "#c9d6e0" }
};
export const SITE_ORDER = ["termiz", "andijon", "dovut", "gisht", "aero"];
const BOOTH_X = [-6.5, -3.25, 0, 3.25, 6.5], ME_BOOTH = 2;
const WIN = v3(0, 0, 1.78); // where the traveller stands at the player's window
const QSLOT = (() => { const o = []; for(let i = 0; i < 7; i++) o.push(v3(0, 0, 3.0 + i * .78)); for(let i = 0; i < 6; i++) o.push(v3(1.35, 0, 7.68 - i * .78)); for(let i = 0; i < 6; i++) o.push(v3(2.7, 0, 3.78 + i * .78)); return o; })();
const ENTRY = v3(-.9, 0, 8.6), EXIT = v3(0, 0, -8.6), RDOOR = v3(10.6, 0, -4), LDOOR = v3(-10.6, 0, -5);
const XONA = { boss: v3(-16.2, 0, -5), me: v3(-13.1, 0, -5), spots: [v3(-14.3, 0, -3.9), v3(-14.3, 0, -6.1), v3(-13.4, 0, -3.1), v3(-13.4, 0, -6.9), v3(-12.6, 0, -3.9)] };
const TEKSH = { me: v3(12.4, 0, -4.2), spots: [v3(13.9, 0, -4.2), v3(14.2, 0, -5.4), v3(13.4, 0, -2.8)] };
const BESIDE = [v3(.72, 0, -.72), v3(-.68, 0, -.78), v3(1.7, 0, .6)]; // colleagues step into the booth behind the player (the third waits in the lane)
const STAFF_COL = "#4b5a2c", CUSTOMS_COL = "#24344d";

export function createCheckpoint(W, opts = {}){
  const { renderer } = W;
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#a9cbe6");
  scene.fog = new THREE.Fog("#d9e4ea", 80, 260);
  const camera = new THREE.PerspectiveCamera(42, 1, .05, 400);
  const R0 = rng(77), low = !!opts.lowPower;
  const ME = "hokim";
  // ---------- light ----------
  const hemi = new THREE.HemisphereLight("#f3f7ff", "#6b6355", 1.0); scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff0d6", 2.3); sun.position.set(-18, 26, 22); sun.target.position.set(0, 0, 0); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 16, bottom: -16, near: 1, far: 90 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  const ceilLight = new THREE.DirectionalLight("#fff8ec", .55); ceilLight.position.set(0, 20, 0); scene.add(ceilLight);
  // ---------- materials ----------
  const tile = canvasTex(512, 512, (x, w, h) => { const r = rng(3); x.fillStyle = "#d8d4cc"; x.fillRect(0, 0, w, h); for(let i = 0; i < 3000; i++){ x.fillStyle = `rgba(${r() < .5 ? "255,255,255" : "70,60,50"},${.04 + r() * .06})`; x.fillRect(r() * w, r() * h, 2, 2); } x.strokeStyle = "rgba(120,112,100,.55)"; x.lineWidth = 3; for(let k = 0; k <= 4; k++){ x.beginPath(); x.moveTo(k * w / 4, 0); x.lineTo(k * w / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, k * h / 4); x.lineTo(w, k * h / 4); x.stroke(); } });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(6, 5);
  const parq = canvasTex(256, 256, (x, w, h) => { const r = rng(5); for(let i = 0; i < 8; i++){ let px = -r() * 80; while(px < w){ const len = 60 + r() * 90; x.fillStyle = `hsl(${26 + r() * 8},${34 + r() * 10}%,${34 + r() * 10}%)`; x.fillRect(px, i * h / 8, len, h / 8 - 2); px += len + 2; } } });
  parq.wrapS = parq.wrapT = THREE.RepeatWrapping; parq.repeat.set(3, 4);
  const M = {
    floor: new THREE.MeshStandardMaterial({ map: tile, roughness: .55 }), wall: mat("#eef0ee", { r: .9 }), wall2: mat("#d7dde0", { r: .9 }), trim: mat("#3d5a42", { r: .6 }),
    glass: new THREE.MeshStandardMaterial({ color: "#bfe0ee", roughness: .05, metalness: .1, transparent: true, opacity: .22, depthWrite: false }),
    frame: mat("#7d8790", { m: .5, r: .4 }), booth: mat("#e8ebec", { r: .5 }), boothD: mat("#2f4a37", { r: .55 }), desk: mat("#cfc5b4", { r: .6 }), dark: mat("#1c2228", { r: .4 }),
    post: mat("#b8bec4", { m: .7, r: .3 }), belt: mat("#1f4f8a", { r: .6 }), screen: new THREE.MeshBasicMaterial({ color: "#2b6f9e" }), chair: mat("#2b2f35", { r: .5 }),
    wood: mat("#6b4a2f", { r: .5 }), parq: new THREE.MeshStandardMaterial({ map: parq, roughness: .6 }), green: mat("#2e8b57", { r: .6 }), red: mat("#c0392b", { r: .6 }), yellow: mat("#e8c33a", { r: .6 }),
    leaf: mat("#3f7d3a", { r: .8 }), pot: mat("#b8693f", { r: .8 }), steel: mat("#9aa3ab", { m: .6, r: .35 }), rubber: mat("#222", { r: .9 })
  };
  const root = new THREE.Group(); scene.add(root);
  const st = new Batcher();
  const plane = (w, d, m, x, z, y = 0, grp = root) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); f.rotation.x = -Math.PI / 2; f.position.set(x, y, z); f.receiveShadow = true; grp.add(f); return f; };
  const H = 4.2;
  // ---------- the hall ----------
  plane(22, 18, M.floor, 0, 0, .002);
  plane(6, 8, M.parq, -14, -5, .003); plane(5, 6, M.floor, 13.5, -4, .003);
  // walls: front of glass (z = 9), back (z = -9), sides with doors to the rooms
  for(let x = -11; x <= 11; x += 2.2) st.add(box(.12, H, .12), M.frame, x, H / 2, 9);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(22, H), M.glass); front.position.set(0, H / 2, 9); root.add(front);
  st.add(box(22.2, .3, .3), M.frame, 0, H - .15, 9); st.add(box(22.2, .1, .3), M.frame, 0, .05, 9);
  const wallSeg = (x0, x1, z, m = M.wall) => st.add(box(x1 - x0, H, .2), m, (x0 + x1) / 2, H / 2, z);
  wallSeg(-11, -1.3, -9); wallSeg(1.3, 11, -9); st.add(box(2.6, H - 2.5, .2), M.wall, 0, 2.5 + (H - 2.5) / 2, -9);
  const sideSeg = (x, z0, z1, m = M.wall2) => st.add(box(.2, H, z1 - z0), m, x, H / 2, (z0 + z1) / 2);
  sideSeg(-11, -9, -5.7); sideSeg(-11, -4.3, 9); st.add(box(.2, H - 2.4, 1.4), M.wall2, -11, 2.4 + (H - 2.4) / 2, -5);
  sideSeg(11, -9, -4.7); sideSeg(11, -3.3, 9); st.add(box(.2, H - 2.4, 1.4), M.wall2, 11, 2.4 + (H - 2.4) / 2, -4);
  st.add(box(22, .5, .25), M.trim, 0, .25, -8.88); st.add(box(.25, .5, 18), M.trim, -10.88, .25, 0); st.add(box(.25, .5, 18), M.trim, 10.88, .25, 0);
  // the commander's room and the secondary-check room behind the side walls
  const roomW = mat("#e6dccb", { r: .9 });
  st.add(box(6.2, H, .2), roomW, -14, H / 2, -9); st.add(box(6.2, H, .2), roomW, -14, H / 2, -1); st.add(box(.2, H, 8), roomW, -17.1, H / 2, -5);
  st.add(box(6.0, 1.0, .05), M.wood, -14, .5, -8.88); st.add(box(.05, 1.0, 7.8), M.wood, -16.98, .5, -5);
  { const rugT = canvasTex(256, 384, (x, w, h) => { x.fillStyle = "#7a1d24"; x.fillRect(0, 0, w, h); x.strokeStyle = "#d9b25c"; x.lineWidth = 8; x.strokeRect(12, 12, w - 24, h - 24); for(let yy = 50; yy < h - 30; yy += 46) for(let xx = 50; xx < w - 30; xx += 46){ x.save(); x.translate(xx, yy); x.rotate(Math.PI / 4); x.fillStyle = (xx + yy) % 92 ? "#1c2a4d" : "#d9b25c"; x.fillRect(-10, -10, 20, 20); x.restore(); } });
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.6), new THREE.MeshStandardMaterial({ map: rugT, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(-14.2, .006, -5); rug.receiveShadow = true; root.add(rug); }
  for(let k = 0; k < 4; k++) st.add(box(1.2, .04, .38), M.wood, -12.4, .4 + k * .5, -1.3); st.add(box(1.2, 2.1, .04), M.wood, -12.4, 1.05, -1.12); for(let k = 0; k < 14; k++) st.add(box(.06, .3, .24), mat(["#7a2a2a", "#2c4a6e", "#3a5a3a", "#c9a040"][k % 4], { r: .7 }), -12.9 + (k % 7) * .14, .58 + Math.floor(k / 7) * .5, -1.32);
  st.add(rbox(.8, .45, 2.0, .1), mat("#3a2a24", { r: .6 }), -16.5, .3, -7.6, Math.PI / 2); st.add(rbox(.22, .7, 2.0, .1), mat("#3a2a24", { r: .6 }), -16.5, .62, -8.0, Math.PI / 2);
  st.add(cyl(.22, .22, .04, 24).rotateX(Math.PI / 2), mat("#f4f1e6", { r: .5 }), -14, 3.2, -8.86); st.add(box(.02, .16, .01), M.dark, -14, 3.25, -8.83); st.add(box(.11, .02, .01), M.dark, -13.96, 3.2, -8.83);
  st.add(box(5.2, H, .2), M.wall, 13.5, H / 2, -7); st.add(box(5.2, H, .2), M.wall, 13.5, H / 2, -1); st.add(box(.2, H, 6), M.wall, 16.1, H / 2, -4);
  // ceiling with light panels (hidden when the camera is above it)
  const ceiling = new THREE.Group(); root.add(ceiling);
  { const c = new THREE.Mesh(new THREE.PlaneGeometry(34, 18), new THREE.MeshStandardMaterial({ color: "#e9ebe8", emissive: "#cfd3d0", emissiveIntensity: .55, roughness: .95 })); c.rotation.x = Math.PI / 2; c.position.set(-2.5, H, 0); ceiling.add(c);
    const pm = new THREE.MeshBasicMaterial({ color: "#fffdf2" }); for(let x = -9; x <= 9; x += 3) for(let z = -7; z <= 7; z += 3.5){ const p = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .6), pm); p.rotation.x = Math.PI / 2; p.position.set(x, H - .01, z); ceiling.add(p); }
    for(const [x, z] of [[-14, -5], [13.5, -4]]){ const p = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .6), pm); p.rotation.x = Math.PI / 2; p.position.set(x, H - .01, z); ceiling.add(p); } }
  // ---------- signs ----------
  const sign = (txt, sub, w, h, col = "#1d3f2c") => canvasTex(1024, Math.round(1024 * h / w), (x, W2, H2) => { x.fillStyle = col; x.fillRect(0, 0, W2, H2); x.fillStyle = "#e2b33c"; x.fillRect(0, H2 - 8, W2, 8); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `800 ${Math.round(H2 * (sub ? .36 : .5))}px ${FONT}`; x.fillText(fixA(txt), W2 / 2, H2 * (sub ? .38 : .5)); if(sub){ x.font = `600 ${Math.round(H2 * .22)}px ${FONT}`; x.fillStyle = "#cfe3d4"; x.fillText(sub, W2 / 2, H2 * .74); } });
  const hangSign = (tex, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); m.position.set(x, y, z); m.rotation.y = ry; root.add(m); for(const s of [-1, 1]) st.add(cyl(.012, .012, H - y - h / 2, 4), M.frame, x + s * w * .4, y + h / 2 + (H - y - h / 2) / 2, z); return m; };
  hangSign(sign("PASPORT NAZORATI", "PASSPORT CONTROL", 6, 1), 6, 1, 0, 3.35, 3.1);
  const laneTex = canvasTex(1024, 256); const laneSign = hangSign(laneTex, 3.2, .8, 0, 3.0, 1.3);
  hangSign(sign("BOJXONA NAZORATI", "CUSTOMS", 5, .9), 5, .9, 0, 3.4, -3.6, Math.PI);
  const exitSign = hangSign(sign("CHIQISH", "EXIT", 2.2, .7, "#24563a"), 2.2, .7, 0, 2.95, -8.7, 0);
  const sideSignL = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .45), new THREE.MeshBasicMaterial({ map: sign("Smena boshlig'i", null, 4.8, 1, "#24343f"), toneMapped: false })); sideSignL.position.set(-10.87, 2.75, -5); sideSignL.rotation.y = Math.PI / 2; root.add(sideSignL);
  const sideSignR = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .45), new THREE.MeshBasicMaterial({ map: sign("Qo'shimcha tekshiruv", null, 5.6, 1, "#24343f"), toneMapped: false })); sideSignR.position.set(10.87, 2.75, -4); sideSignR.rotation.y = -Math.PI / 2; root.add(sideSignR);
  // big screen on the back wall: queue and the time
  const boardTex = canvasTex(1024, 512); const board = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.8), new THREE.MeshBasicMaterial({ map: boardTex, toneMapped: false })); board.position.set(-6.5, 2.6, -8.85); root.add(board);
  st.add(box(3.8, 2, .08), M.dark, -6.5, 2.6, -8.92);
  // ---------- booths ----------
  const boothNo = (n) => canvasTex(256, 256, (x, w, h) => { x.fillStyle = "#1d3f2c"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.font = `900 170px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(n), w / 2, h / 2 + 8); });
  const lights = [];
  BOOTH_X.forEach((bx, i) => {
    // cabin: back and side panels, glass front with a counter, roof, a number on top
    st.add(box(1.45, 2.4, .08), M.booth, bx - .375, 1.2, -1.2); st.add(box(.75, .5, .08), M.booth, bx + .725, 2.15, -1.2); for(const s of [-1, 1]) st.add(box(.08, 2.4, 2.4), M.booth, bx + s * 1.1, 1.2, 0);
    st.add(box(2.28, .12, 2.5), M.boothD, bx, 2.46, 0); st.add(box(2.2, 1.0, .1), M.boothD, bx, .5, 1.2); st.add(box(2.3, .06, .45), M.desk, bx, 1.03, 1.18);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.3), M.glass); gl.position.set(bx, 1.75, 1.2); root.add(gl);
    st.add(box(.05, .26, .02), M.frame, bx, 1.15, 1.23); // the slot for documents
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), new THREE.MeshBasicMaterial({ map: boothNo(i + 1), toneMapped: false })); nm.position.set(bx, 2.78, 1.1); root.add(nm); st.add(box(.56, .56, .04), M.dark, bx, 2.78, 1.08);
    // desk with a monitor, the passport reader, the stamp
    st.add(box(1.9, .06, .6), M.desk, bx, .78, .55); st.add(box(.06, .76, .5), M.desk, bx - .9, .38, .55); st.add(box(.06, .76, .5), M.desk, bx + .9, .38, .55);
    st.add(box(.5, .32, .04), M.dark, bx - .62, 1.12, .6, .4); st.add(box(.06, .2, .06), M.dark, bx - .62, .9, .64);
    st.add(box(.24, .06, .18), M.dark, bx + .42, .84, .74); st.add(box(.18, .015, .12), M.screen, bx + .42, .875, .74);
    st.add(cyl(.03, .04, .1, 10), M.wood, bx - .1, .86, .78); st.add(cyl(.05, .05, .02, 12), M.dark, bx - .1, .82, .78);
    // chair
    st.add(rbox(.5, .08, .48, .03), M.chair, bx, .47, -.25); st.add(rbox(.48, .62, .07, .03), M.chair, bx, .8, -.52); st.add(cyl(.03, .03, .4, 8), M.steel, bx, .22, -.25);
    // the lane past the booth with a little door
    st.add(box(.06, 1.0, 1.6), M.frame, bx + 1.62 + .5, .5, -.3);
    const lamp = new THREE.Mesh(sph(.06, 10, 8), new THREE.MeshBasicMaterial({ color: "#3dff6a", toneMapped: false })); lamp.position.set(bx + .85, 2.3, 1.22); root.add(lamp); lights.push(lamp);
  });
  // the yellow line, belt posts of the queue
  st.add(box(2.4, .006, .12), M.yellow, 0, .006, 2.45);
  const posts = []; for(const x of [-.65, .65, 2.0, 3.35]) for(let z = 2.7; z <= 7.9; z += 1.3) posts.push([x, z]);
  for(const [x, z] of posts){ st.add(cyl(.035, .05, .95, 10), M.post, x, .47, z); st.add(cyl(.16, .16, .03, 14), M.post, x, .015, z); }
  for(const x of [-.65, .65, 2.0, 3.35]) for(let z = 2.7; z < 7.8; z += 1.3){ if((x === .65 && z > 7.2) || (x === 2.0 && z < 3.2)) continue; st.add(box(.02, .05, 1.3), M.belt, x, .9, z + .65); }
  // other queues: short belt rows
  for(const bx of [-6.5, -3.25, 6.5]) for(const s of [-.65, .65]){ st.add(cyl(.035, .05, .95, 10), M.post, bx + s, .47, 2.8); st.add(cyl(.035, .05, .95, 10), M.post, bx + s, .47, 5.2); st.add(box(.02, .05, 2.4), M.belt, bx + s, .9, 4.0); }
  // customs zone: X-ray scanner with a belt, tables, the green and red lanes
  st.add(box(1.4, 1.5, 1.8), mat("#d6dde3", { r: .5 }), -2.6, .75, -5.2); st.add(box(.7, .08, 5.0), M.rubber, -2.6, .8, -5.2); st.add(box(.9, .7, .05), M.dark, -2.6, 1.05, -4.29);
  for(const z of [-3.2, -7.2]) st.add(box(.9, .78, .9), M.steel, -2.6, .39, z);
  for(const [x, z] of [[2.5, -5.4], [5.2, -5.4]]){ st.add(box(1.8, .08, .8), M.desk, x, .82, z); for(const s of [-1, 1]) st.add(box(.06, .8, .7), M.desk, x + s * .85, .4, z); }
  st.add(box(4.6, .006, .5), M.green, -6.5, .006, -6.4); st.add(box(4.6, .006, .5), M.red, 6.8, .006, -6.4);
  const corr = (t, col, x) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .55), new THREE.MeshBasicMaterial({ map: sign(t, col === "#2e8b57" ? "Nothing to declare" : "Goods to declare", 4.4, 1, col), toneMapped: false })); m.position.set(x, 2.9, -7.6); root.add(m); };
  corr("YASHIL YO'LAK", "#2e8b57", -6.5); corr("QIZIL YO'LAK", "#a32b22", 6.8);
  // benches, plants, flags, cameras
  for(const [x, z] of [[-9.6, 6], [-9.6, 3.5], [9.6, 6], [9.6, 3.5]]){ st.add(box(.5, .45, 1.8), M.steel, x, .23, z); st.add(box(.08, .4, 1.8), M.steel, x + (x < 0 ? -.22 : .22), .6, z); }
  for(const [x, z] of [[-10.3, 8.3], [10.3, 8.3], [-10.3, -8.3], [10.3, -8.3]]){ st.add(cyl(.28, .22, .55, 12), M.pot, x, .27, z); st.add(sph(.46, 10, 8), M.leaf, x, .95, z); st.add(sph(.32, 9, 7), M.leaf, x + .15, 1.35, z + .1); }
  const flags = [];
  const flagM = new THREE.MeshStandardMaterial({ map: flagTex(), roughness: .8, side: THREE.DoubleSide });
  for(const [x, z] of [[-9.9, -1.6], [-16.6, -8.3]]){ st.add(cyl(.03, .03, 2.6, 8), mat("#c9a040", { m: .7, r: .3 }), x, 1.3, z); const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .55, 8, 2), flagM); fl.position.set(x + .58, 2.25, z); root.add(fl); flags.push(fl); }
  for(const [x, z] of [[-4, 4], [4, -2], [-8, -6]]){ st.add(sph(.12, 10, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.dark, x, H - .02, z); }
  // ---------- the commander's room ----------
  st.add(rbox(1.0, .06, 2.4, .03), M.wood, -15.9, .76, -5); st.add(box(.9, .72, .06), M.wood, -15.9, .38, -6.15); st.add(box(.9, .72, .06), M.wood, -15.9, .38, -3.85);
  st.add(rbox(.55, .08, .52, .03), M.chair, -16.55, .5, -5); st.add(rbox(.07, .9, .52, .03), M.chair, -16.84, .95, -5);
  st.add(rbox(3.0, .06, .9, .03), M.wood, -13.6, .74, -5); for(const z of [-5.4, -4.6]) st.add(box(2.8, .7, .05), M.wood, -13.6, .35, z);
  st.add(box(.04, 1.6, 2.6), mat("#f2efe6", { r: .8 }), -17.0, 1.8, -5); // map board
  const mapTex = canvasTex(1024, 640); const mapM = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.5), new THREE.MeshStandardMaterial({ map: mapTex, roughness: .85 })); mapM.position.set(-16.97, 1.8, -5); mapM.rotation.y = Math.PI / 2; root.add(mapM);
  for(let i = 0; i < 4; i++){ st.add(box(.9, .55, .05), M.dark, -15.6 + (i % 2) * .95, 2.3 + Math.floor(i / 2) * .6, -8.85); }
  const cctvTex = canvasTex(512, 320); const cctv = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 1.15), new THREE.MeshBasicMaterial({ map: cctvTex, toneMapped: false })); cctv.position.set(-15.12, 2.6, -8.81); root.add(cctv);
  for(let i = 0; i < 3; i++) st.add(box(.48, 1.9, .5), mat("#5a646d", { m: .3, r: .5 }), -12, .95, -8.6 + i * .52);
  // ---------- the secondary-check room ----------
  st.add(rbox(1.6, .06, .9, .03), M.desk, 13.6, .76, -4.2); for(const s of [-1, 1]) st.add(box(.06, .74, .8), M.desk, 13.6 + s * .75, .37, -4.2);
  for(const [x, ry] of [[12.6, 0], [14.6, Math.PI]]){ st.add(rbox(.48, .08, .46, .03), M.chair, x, .47, -4.2, ry); }
  st.add(box(.9, 1.6, .5), mat("#5a646d", { m: .3, r: .5 }), 15.6, .8, -6.4);
  st.build(root);
  root.traverse(m => { if(m.isMesh && !m.material.transparent){ m.receiveShadow = true; m.castShadow = true; } });
  front.castShadow = false;

  // ---------- e-gates (only at the airport) ----------
  const egates = new THREE.Group(); root.add(egates); egates.visible = false;
  { const b = new Batcher(); for(let i = 0; i < 4; i++){ const x = -10.2 + i * 1.05; b.add(box(.18, 1.05, 1.3), M.steel, x, .52, 0); b.add(box(.04, .18, .6), M.screen, x + .1, 1.15, .45, 0); const fl = new THREE.Mesh(new THREE.PlaneGeometry(.75, .9), M.glass); fl.position.set(x + .52, .7, .1); fl.rotation.y = Math.PI / 2; egates.add(fl); }
    b.build(egates); const s = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .55), new THREE.MeshBasicMaterial({ map: sign("E-GATE", "O'zbekiston fuqarolari", 6.2, 1, "#1f5f8b"), toneMapped: false })); s.position.set(-8.6, 2.7, .9); egates.add(s); }

  // ---------- outside ----------
  const outside = new THREE.Group(); scene.add(outside);
  const groundM = mat("#cdb68a", { r: 1 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), groundM); ground.rotation.x = -Math.PI / 2; ground.position.set(0, -.01, 0); ground.receiveShadow = true; scene.add(ground);
  const panoTex = canvasTex(4096, 640); panoTex.wrapS = THREE.RepeatWrapping;
  const pano = new THREE.Mesh(new THREE.CylinderGeometry(300, 300, 120, 64, 1, true), new THREE.MeshBasicMaterial({ map: panoTex, side: THREE.BackSide, fog: false, toneMapped: false })); pano.position.set(0, 52, 0); scene.add(pano);
  const siteG = new THREE.Group(); outside.add(siteG);
  const facade = canvasTex(2048, 256);
  let site = "termiz", tod = "day";
  function paintPano(k){
    const S0 = SITES[k], x = panoTex.userData.x, w = 4096, h = 640, r = rng(k.length * 31 + 7);
    const night = tod === "night";
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, night ? "#0b1428" : S0.sky[0]); g.addColorStop(.62, night ? "#1e2a48" : S0.sky[1]); g.addColorStop(1, night ? "#2a3350" : S0.haze); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if(night){ x.fillStyle = "#fff"; for(let i = 0; i < 260; i++) x.fillRect(r() * w, r() * h * .5, 2, 2); }
    else { x.fillStyle = "rgba(255,255,255,.7)"; for(let i = 0; i < 14; i++){ const cx = r() * w, cy = 70 + r() * 140; for(let k2 = 0; k2 < 6; k2++){ x.beginPath(); x.ellipse(cx + k2 * 34, cy + Math.sin(k2) * 8, 60, 22, 0, 0, 7); x.fill(); } } }
    const hz = h * .78; // horizon line on the panorama
    const ridge = (col, base, amp, step, rough) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, h); let y = base; for(let px = 0; px <= w; px += step){ y = base - amp * (.5 + .5 * Math.sin(px * .0021 + rough)) - r() * amp * .35; x.lineTo(px, y); } x.lineTo(w, h); x.closePath(); x.fill(); };
    const L = S0.land;
    if(L === "river"){ ridge(night ? "#2c3248" : "#b8a382", hz - 10, 60, 40, 1); ridge(night ? "#272c40" : "#c9b48e", hz + 8, 26, 30, 3); x.fillStyle = night ? "#22314c" : "#6c9fc0"; x.fillRect(0, hz + 10, w, 26); }
    else if(L === "hills"){ ridge(night ? "#2a3148" : "#c9d6e2", hz - 120, 140, 50, 2); x.fillStyle = night ? "#3a4258" : "#f4f7fa"; for(let px = 0; px < w; px += 180){ x.beginPath(); x.moveTo(px, hz - 170 - r() * 60); x.lineTo(px + 50, hz - 110); x.lineTo(px - 50, hz - 110); x.closePath(); x.fill(); } ridge(night ? "#253040" : "#7f9b62", hz - 30, 70, 40, 5); ridge(night ? "#1f2a33" : "#6b8a4e", hz + 6, 22, 28, 9); }
    else if(L === "desert"){ ridge(night ? "#2e3046" : "#d9c79a", hz + 2, 18, 60, 4); x.fillStyle = night ? "#2a2c40" : "#cdb88a"; x.fillRect(0, hz + 10, w, h - hz); }
    else if(L === "steppe"){ ridge(night ? "#2a3045" : "#b9c4cf", hz - 40, 50, 60, 1); for(let px = 0; px < w; px += 26){ const bh = 20 + r() * 70; x.fillStyle = night ? (r() < .5 ? "#3a3f55" : "#2f3448") : (r() < .5 ? "#9aa6b2" : "#8693a0"); x.fillRect(px, hz - bh, 22, bh + 12); if(night){ x.fillStyle = "#ffd98a"; for(let k2 = 0; k2 < 4; k2++) if(r() < .5) x.fillRect(px + 4 + r() * 12, hz - bh + 6 + r() * (bh - 10), 3, 3); } } ridge(night ? "#232a38" : "#9a9a62", hz + 8, 14, 30, 6); }
    else { for(let px = 0; px < w; px += 40){ const bh = 30 + r() * 90; x.fillStyle = night ? "#2e3448" : "#8e9aa8"; x.fillRect(px, hz - bh, 36, bh + 10); if(night){ x.fillStyle = "#ffd98a"; for(let k2 = 0; k2 < 6; k2++) if(r() < .6) x.fillRect(px + 4 + r() * 26, hz - bh + 6 + r() * (bh - 10), 3, 3); } } x.fillStyle = night ? "#252a36" : "#7f848a"; x.fillRect(0, hz + 6, w, h - hz); }
    panoTex.needsUpdate = true;
  }
  // the building's own sign over the outside canopy
  function paintFacade(k){ const S0 = SITES[k], x = facade.userData.x; x.fillStyle = "#1d3f2c"; x.fillRect(0, 0, 2048, 256); x.fillStyle = "#e2b33c"; x.fillRect(0, 230, 2048, 26); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `800 92px ${FONT}`; x.fillText(fixA(S0.land === "airport" ? "TOSHKENT XALQARO AEROPORTI" : "O'ZBEKISTON RESPUBLIKASI"), 1024, 82); x.font = `700 70px ${FONT}`; x.fillText(fixA(S0.land === "airport" ? "CHEGARA-BOJXONA POSTI" : S0.post.toUpperCase()), 1024, 172); facade.needsUpdate = true; }
  const truck = (b, x, z, ry, col) => { b.add(box(2.4, 2.6, 7.2), mat(col, { r: .6 }), x, 1.75, z, ry); b.add(box(2.3, 2.0, 1.9), mat("#e8e8e8", { r: .5 }), x + Math.sin(ry) * 4.6, 1.5, z + Math.cos(ry) * 4.6, ry); for(const dz of [-2.4, 0, 2.4, 4.4]) for(const s of [-1, 1]) b.add(cyl(.5, .5, .4, 12), M.rubber, x + Math.cos(ry) * s * 1.1 + Math.sin(ry) * dz, .5, z - Math.sin(ry) * s * 1.1 + Math.cos(ry) * dz, ry); };
  const car = (b, x, z, ry, col) => { b.add(rbox(1.8, .7, 4.2, .2), mat(col, { r: .35, m: .3 }), x, .62, z, ry); b.add(rbox(1.6, .55, 2.2, .2), mat("#2a3440", { r: .2 }), x, 1.2, z - Math.cos(ry) * .2, ry); for(const dz of [-1.35, 1.35]) for(const s of [-1, 1]) b.add(cyl(.33, .33, .25, 10), M.rubber, x + Math.cos(ry) * s * .85 + Math.sin(ry) * dz, .33, z - Math.sin(ry) * s * .85 + Math.cos(ry) * dz, ry); };
  let jets = [];
  function buildSite(k){
    while(siteG.children.length) siteG.remove(siteG.children[0]);
    jets = [];
    const S0 = SITES[k], b = new Batcher(), r = rng(k.length * 17 + 3);
    groundM.color.set(S0.ground);
    // forecourt, canopy with the post's name, flags
    const fore = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), mat(S0.land === "airport" ? "#6f747a" : "#5b5f63", { r: .95 })); fore.rotation.x = -Math.PI / 2; fore.position.set(0, .004, 24); fore.receiveShadow = true; siteG.add(fore);
    if(S0.land !== "airport"){
      for(let z = 14; z <= 36; z += 4) for(const x of [-5, 0, 5]) b.add(box(.15, .01, 2), M.yellow, x, .01, z);
      for(const x of [-10, -2.5, 2.5, 10]) b.add(box(.5, 7, .5), M.steel, x, 3.5, 24); b.add(box(24, .6, 14), mat("#e9ecef", { r: .5, e: "#aeb4ba", ei: .7 }), 0, 7.2, 24);
      const fs = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.25), new THREE.MeshBasicMaterial({ map: facade, toneMapped: false })); fs.position.set(0, 8.7, 17.05); siteG.add(fs); b.add(box(18.4, 2.5, .3), M.trim, 0, 8.7, 17.2);
      for(const x of [-7.5, 0, 7.5]){ b.add(box(1.6, 2.4, 1.6), M.booth, x + 1.6, 1.2, 24); b.add(box(1.64, .7, 1.64), mat("#2a3a48", { r: .15 }), x + 1.6, 1.75, 24); b.add(box(1.7, .12, 1.7), M.boothD, x + 1.6, 2.45, 24); b.add(box(.12, .12, 4), M.red, x - 1.4, 1.0, 21.5, 0); }
      for(let i = 0; i < 3; i++) b.add(cyl(.05, .05, 7, 8), mat("#c9a040", { m: .7, r: .3 }), -14 + i * 1.6, 3.5, 13);
      // the queue of trucks and cars waiting outside
      const cols = ["#c0392b", "#2c6fa8", "#e6e6e6", "#2e8b57", "#d48a2c", "#5a6470"];
      for(let i = 0; i < (low ? 5 : 9); i++) truck(b, 5, 40 + i * 9.5, 0, cols[i % cols.length]);
      for(let i = 0; i < (low ? 4 : 7); i++) car(b, -5, 32 + i * 6, 0, cols[(i + 3) % cols.length]);
    }
    if(S0.land === "river"){
      // the Termez–Hairatan bridge over the Amudaryo: a long girder bridge with the railway on top
      const water = new THREE.Mesh(new THREE.PlaneGeometry(900, 120), new THREE.MeshStandardMaterial({ color: "#5d8fae", roughness: .25, metalness: .1 })); water.rotation.x = -Math.PI / 2; water.position.set(0, .03, 170); siteG.add(water);
      for(let i = 0; i < 14; i++) b.add(box(3, 9, 3), mat("#b9b2a6", { r: .8 }), 40, 4.5, 112 + i * 9);
      b.add(box(9, 1.6, 136), mat("#8d969e", { m: .4, r: .5 }), 40, 9.6, 170); b.add(box(9, 2.6, 136), mat("#6f7a84", { m: .4, r: .5 }), 40, 11.6, 170);
      for(let i = 0; i < 46; i++) b.add(box(.2, 2.6, .2), mat("#6f7a84", { m: .4, r: .5 }), 40 + (i % 2 ? 4.4 : -4.4), 11.6, 104 + i * 3);
      for(let i = 0; i < 30; i++){ const x = -60 + r() * 120, z = 90 + r() * 40; if(Math.abs(x - 40) < 8) continue; b.add(cone(1.2 + r(), 4 + r() * 3, 6), mat("#5f7a3a", { r: .9 }), x, 2.5, z); }
    } else if(S0.land === "hills"){
      for(let i = 0; i < (low ? 30 : 60); i++){ const x = -80 + r() * 160, z = 50 + r() * 90; if(Math.abs(x) < 9 && z < 100) continue; b.add(cyl(.18, .24, 5, 6), M.wood, x, 2.5, z); b.add(cone(1.1, 7 + r() * 3, 7), mat(r() < .5 ? "#4f7d34" : "#5d8f3c", { r: .9 }), x, 7.5, z); }
      for(let i = 0; i < 10; i++){ const x = -40 + r() * 80, z = 70 + r() * 40; b.add(box(6, 3, 5), mat("#e8dcc4", { r: .9 }), x, 1.5, z); b.add(cone(4.4, 1.6, 4), mat("#8a3c2c", { r: .8 }), x, 3.8, z, Math.PI / 4); }
    } else if(S0.land === "desert"){
      for(let i = 0; i < 26; i++){ const x = -90 + r() * 180, z = 60 + r() * 120; b.add(sph(1 + r() * 1.5, 8, 6), mat("#9a9466", { r: 1 }), x, .4, z, 0, 1, .5, 1); }
      for(let i = 0; i < 6; i++){ b.add(box(.3, 12, .3), M.steel, -40 + i * 16, 6, 80); }
      for(let i = 0; i < 4; i++) truck(b, -18, 50 + i * 10, Math.PI, ["#c0392b", "#2c6fa8", "#e6e6e6", "#d48a2c"][i]);
    } else if(S0.land === "steppe"){
      for(let i = 0; i < 8; i++){ b.add(box(14, 6 + r() * 6, 10), mat("#c7ccd1", { r: .6 }), -60 + i * 17, 4, 90 + r() * 20); }
      for(let i = 0; i < 3; i++){ b.add(box(.6, 30, .6), mat("#d8a030", { m: .4, r: .5 }), -30 + i * 30, 15, 78); b.add(box(20, .8, .8), mat("#d8a030", { m: .4, r: .5 }), -30 + i * 30 + 8, 30, 78); }
      for(let i = 0; i < 6; i++) truck(b, 12, 46 + i * 9.5, 0, ["#2c6fa8", "#e6e6e6", "#c0392b", "#2e8b57", "#5a6470", "#d48a2c"][i]);
    } else {
      // the apron: parked jets, a tug, stairs; the terminal's glass front is the hall itself
      const ap = new THREE.Mesh(new THREE.PlaneGeometry(260, 160), mat("#9a9ea2", { r: .9 })); ap.rotation.x = -Math.PI / 2; ap.position.set(0, .006, 90); ap.receiveShadow = true; siteG.add(ap);
      for(let i = -3; i <= 3; i++) b.add(box(.25, .01, 30), M.yellow, i * 34, .012, 52);
      for(const [x, z, ry, col] of [[-34, 54, Math.PI, null], [34, 58, Math.PI, "#7a1f2b"], [0, 92, Math.PI / 2, "#1f63a8"]]){ const j = makeJet(col ? { tail: col } : {}); j.position.set(x, 4.0, z); j.rotation.y = ry; siteG.add(j); jets.push(j); }
      b.add(box(260, 14, 20), mat("#c9d2da", { r: .4, m: .2 }), 0, 7, 160);
      for(let i = 0; i < 6; i++) b.add(box(4, 3, 8), mat("#e6e6e6", { r: .6 }), -60 + i * 22, 1.5, 30);
    }
    b.build(siteG); siteG.traverse(m => { if(m.isMesh){ m.castShadow = m.position.z < 60; m.receiveShadow = true; } });
    egates.visible = S0.land === "airport";
    paintPano(k); paintFacade(k); paintMap(); paintLane();
  }
  function paintMap(){
    const S0 = SITES[site], x = mapTex.userData.x, w = 1024, h = 640, r = rng(site.length * 13);
    x.fillStyle = "#efe9d8"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(80,90,70,.25)"; x.lineWidth = 1; for(let k = 0; k < w; k += 64){ x.beginPath(); x.moveTo(k, 0); x.lineTo(k, h); x.stroke(); } for(let k = 0; k < h; k += 64){ x.beginPath(); x.moveTo(0, k); x.lineTo(w, k); x.stroke(); }
    x.strokeStyle = "#c0392b"; x.lineWidth = 6; x.setLineDash([22, 12]); x.beginPath(); let y = 140; x.moveTo(0, y); for(let px = 0; px <= w; px += 64){ y = 140 + Math.sin(px * .01) * 40 + r() * 30; x.lineTo(px, y); } x.stroke(); x.setLineDash([]);
    if(S0.land === "river"){ x.strokeStyle = "#4f86b3"; x.lineWidth = 14; x.beginPath(); x.moveTo(0, 170); for(let px = 0; px <= w; px += 64) x.lineTo(px, 170 + Math.sin(px * .012) * 30); x.stroke(); }
    x.fillStyle = "#1d3f2c"; x.beginPath(); x.arc(520, 330, 14, 0, 7); x.fill(); x.font = `700 30px ${FONT}`; x.fillText(fixA(SITES[site].n), 545, 340);
    x.fillStyle = "#333"; x.font = `800 34px ${FONT}`; x.fillText(fixA("Chegara uchastkasi: " + (S0.nb || "xalqaro reyslar")), 30, h - 30);
    mapTex.needsUpdate = true;
  }
  let lane = "kirish";
  function paintLane(){ const x = laneTex.userData.x; x.fillStyle = lane === "kirish" ? "#1f5f8b" : "#7a4a12"; x.fillRect(0, 0, 1024, 256); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `800 100px ${FONT}`; x.fillText(lane === "kirish" ? "KIRISH" : "CHIQISH", 512, 100); x.font = `600 56px ${FONT}`; x.fillStyle = "#e6eef6"; x.fillText(lane === "kirish" ? "ARRIVALS · 3-KABINA" : "DEPARTURES · 3-KABINA", 512, 196); laneTex.needsUpdate = true; }
  function paintBoard(t){
    const x = boardTex.userData.x, w = 1024, h = 512; x.fillStyle = "#0e1622"; x.fillRect(0, 0, w, h); x.fillStyle = "#e6eef6"; x.font = `800 54px ${FONT}`; x.textBaseline = "middle"; x.fillText(fixA(SITES[site].n.toUpperCase()), 36, 60);
    x.font = `700 44px ${FONT}`; x.fillStyle = "#9fb3c8"; x.fillText(fixA(`Navbatda: ${queueN} kishi`), 36, 170); x.fillText(fixA(`Kutish: ~${Math.max(5, Math.round(queueN * 1.6))} daqiqa`), 36, 240);
    x.fillStyle = "#3dff6a"; x.fillText(clock, 36, 330); x.fillStyle = "#e2b33c"; x.font = `600 34px ${FONT}`; x.fillText(fixA("Hujjatlaringizni tayyorlab turing"), 36, 430);
    boardTex.needsUpdate = true;
    const c = cctvTex.userData.x; c.fillStyle = "#101418"; c.fillRect(0, 0, 512, 320); for(let i = 0; i < 4; i++){ const gx = (i % 2) * 256, gy = Math.floor(i / 2) * 160; c.fillStyle = ["#2b3a2e", "#3a3a32", "#2c3440", "#3a2e2e"][i]; c.fillRect(gx + 4, gy + 4, 248, 152); c.fillStyle = "rgba(255,255,255,.75)"; c.font = "600 18px monospace"; c.fillText(`CAM ${i + 1}  ${clock}`, gx + 12, gy + 26); for(let k = 0; k < 5; k++){ c.fillStyle = "rgba(220,220,200,.55)"; c.fillRect(gx + 30 + k * 40 + Math.sin(t + k + i) * 6, gy + 80, 10, 30); } }
    cctvTex.needsUpdate = true;
  }
  let queueN = 0, clock = "09:00";
  // ---------- people ----------
  const people = new THREE.Group(); root.add(people);
  const actors = {}; let me = null, meSpec = null, cur = "kabina";
  function mk(spec, mood = "calm"){ const sp = personSpec(spec.seed || 1, spec); const p = makePerson(sp, mood); people.add(p); if(spec.bag) addBag(p, spec.bag); return p; }
  function addBag(p, kind){
    const g = new THREE.Group();
    if(kind === "case"){ const c = new THREE.Mesh(rbox(.36, .5, .22, .04), mat(["#2c4a6e", "#7a2a2a", "#3a3a3a"][Math.floor(Math.random() * 3)], { r: .5 })); c.position.set(0, .3, 0); g.add(c); const hd = new THREE.Mesh(box(.02, .5, .02), M.steel); hd.position.set(0, .75, -.05); g.add(hd); g.position.set(.32, 0, -.25); }
    else { const c = new THREE.Mesh(rbox(.4, .34, .26, .06), mat(["#2f5d3a", "#5a4a8a", "#b8693f", "#1f6b8a"][Math.floor(Math.random() * 4)], { r: .8 })); c.position.set(0, .62, 0); g.add(c); g.position.set(.3, 0, .02); }
    g.traverse(m => { if(m.isMesh) m.castShadow = true; }); p.add(g);
  }
  const officer = (seed, female = false, rank = 1, col = STAFF_COL) => ({ seed, female, age: "adult", uniform: col, hat: "furaj", rank, capBand: col === CUSTOMS_COL ? "#2d5aa0" : "#1f6b3a", hair: female ? "#2b1a12" : "#1d1612", scarf: null });
  // officers at the other four booths and customs, all seated/standing for life in the hall
  const npcs = [];
  BOOTH_X.forEach((bx, i) => { if(i === ME_BOOTH) return; const p = mk(officer(400 + i, i % 2 === 1, 1 + (i % 3))); p.position.set(bx, 0, -.25); p.userData.pose = "sit"; npcs.push({ p, kind: "seat" }); });
  for(const [x, z, ry] of [[2.5, -6.1, 0], [5.2, -6.1, 0], [-1.4, -5.2, -Math.PI / 2]]){ const p = mk(officer(450 + Math.round(x * 10), x > 4, 1, CUSTOMS_COL)); p.position.set(x, 0, z); p.rotation.y = ry; npcs.push({ p, kind: "stand" }); }
  // ambient travellers: at the other windows and in their short queues; they pass and new ones come
  const amb = [];
  const ambSpec = () => ({ seed: 1000 + Math.floor(Math.random() * 90000), bag: Math.random() < .6 ? (Math.random() < .5 ? "case" : "bag") : null });
  const ambLanes = (low ? [1, 3] : [0, 1, 3, 4]).map(i => ({ bx: BOOTH_X[i], q: [], win: null, t: 4 + Math.random() * 6 }));
  for(const L of ambLanes){ const w = mk(ambSpec()); w.position.set(L.bx, 0, 1.78); w.rotation.y = Math.PI; L.win = { p: w, path: [] }; amb.push(L.win); for(let k = 0; k < 2; k++){ const q = mk(ambSpec()); q.position.set(L.bx, 0, 3.0 + k * .8); q.rotation.y = Math.PI; const o = { p: q, path: [] }; L.q.push(o); amb.push(o); } }
  // the player's queue
  const queue = []; // { p, spec }
  function spawnQueue(spec, slot){ const p = mk(spec); const s = QSLOT[Math.min(slot, QSLOT.length - 1)]; p.position.copy(s); p.rotation.y = Math.PI; const o = { p, spec, path: [] }; return o; }
  function setQueue(specs, total){
    queue.forEach(o => people.remove(o.p)); queue.length = 0;
    const show = Math.min(QSLOT.length, total ?? specs.length);
    for(let i = 0; i < show; i++) queue.push(spawnQueue(specs[i] || ambSpec(), i));
    queueN = total ?? specs.length; paintBoard(0);
  }
  function setQueueCount(n){ queueN = Math.max(0, Math.round(n)); while(queue.length < Math.min(QSLOT.length, queueN)){ const o = spawnQueue(ambSpec(), queue.length); o.p.position.copy(ENTRY); o.path = [v3(-1.3, 0, 8.2), QSLOT[queue.length].clone()]; o.p.userData.anim = "walk"; queue.push(o); } }
  let atWin = null; // the traveller at the player's window
  function callNext(spec){
    const o = queue.shift();
    let p;
    if(o && (!spec || o.spec === spec)){ p = o.p; } else { if(o) people.remove(o.p); p = mk(spec || ambSpec()); p.position.copy(QSLOT[0]); }
    queue.forEach((q, i) => { q.path = [QSLOT[i].clone()]; q.p.userData.anim = "walk"; });
    queueN = Math.max(0, queueN - 1);
    if(queue.length < Math.min(QSLOT.length, queueN)){ const n = spawnQueue(ambSpec(), queue.length); n.p.position.copy(ENTRY); n.path = [v3(-1.3, 0, 8.2), QSLOT[queue.length].clone()]; n.p.userData.anim = "walk"; queue.push(n); }
    atWin = { p, path: [WIN.clone()], spec };
    p.userData.anim = "walk";
    return new Promise(res => { atWin.res = () => { p.rotation.y = Math.PI; res(); }; });
  }
  // what happens to the traveller after the decision
  const leaving = [];
  function dismiss(kind){
    const o = atWin; if(!o) return Promise.resolve(); atWin = null;
    const p = o.p; p.userData.lookAt = null; setTalking(p, false);
    let path;
    if(kind === "pass") path = [v3(1.62 + .1, 0, 1.6), v3(1.62, 0, -1.9), v3(.9, 0, -4.6), EXIT.clone()];
    else if(kind === "back") path = [v3(-1.2, 0, 2.2), v3(-1.3, 0, 8.0), ENTRY.clone().add(v3(0, 0, 1.2))];
    else { path = [v3(1.62 + .1, 0, 1.6), v3(1.62, 0, -1.9), v3(6, 0, -2.6), RDOOR.clone(), v3(13.4, 0, -3.4)]; escort(p); }
    const l = { p, path, gone: true }; p.userData.anim = "walk"; leaving.push(l);
    return new Promise(res => setTimeout(res, 900));
  }
  // an officer comes out of the side room and walks the traveller there
  function escort(tp){
    const p = mk(officer(800 + Math.floor(Math.random() * 50), false, 2)); p.position.copy(RDOOR);
    leaving.push({ p, path: [v3(6, 0, -2.4), v3(1.9, 0, -1.6), v3(6, 0, -2.6), RDOOR.clone(), v3(13.0, 0, -3.0)], gone: true, slow: true });
  }
  // ---------- dialogue actors (story scenes) ----------
  const placeMe = (area) => {
    cur = area; if(!me) return;
    if(area === "kabina"){ me.position.set(0, 0, -.22); me.rotation.y = 0; me.userData.pose = "sit"; }
    else if(area === "xona"){ me.position.copy(XONA.me); me.rotation.y = -Math.PI / 2; me.userData.pose = "stand"; }
    else if(area === "tekshiruv"){ me.position.copy(TEKSH.me); me.rotation.y = Math.PI / 2; me.userData.pose = "stand"; }
    else { me.position.set(-.4, 0, 3.6); me.rotation.y = 0; me.userData.pose = "stand"; }
    me.userData.anim = "idle";
  };
  function setMe(spec){ if(me) people.remove(me); meSpec = spec; me = mk(spec); actors[ME] = { id: ME, p: me, state: "here" }; placeMe(cur); }
  function has(id){ return !!actors[id] && actors[id].state !== "leaving"; }
  function slotFor(id, staff){
    const used = new Set(Object.values(actors).filter(a => a.id !== ME && a.state !== "leaving").map(a => a.slot));
    if(cur === "kabina"){ const list = staff ? BESIDE.map((p, i) => ["b" + i, p]) : [["win", WIN], ["q0", v3(-.42, 0, 2.4)], ["q1", v3(.5, 0, 2.5)]]; const f = list.find(([k]) => !used.has(k)) || list[list.length - 1]; return f; }
    if(cur === "xona"){ const list = [["boss", XONA.boss], ...XONA.spots.map((p, i) => ["s" + i, p])]; if(id && /^boss|komandir|boshliq/.test(id) && !used.has("boss")) return list[0]; const f = list.slice(1).find(([k]) => !used.has(k)) || list[1]; return f; }
    if(cur === "tekshiruv"){ const list = TEKSH.spots.map((p, i) => ["t" + i, p]); return list.find(([k]) => !used.has(k)) || list[0]; }
    return ["z" + used.size, v3(-.4 + used.size * .8, 0, 5.2)];
  }
  function enter(id, spec, staff = false, boss = false){
    if(has(id)) return Promise.resolve();
    if(cur === "kabina" && !staff && atWin && !atWin.story){ /* a story traveller takes the place of the one at the window */ people.remove(atWin.p); atWin = null; }
    const [slot, pos] = boss && cur === "xona" ? ["boss", XONA.boss] : slotFor(id, staff);
    const p = mk(spec); const a = { id, p, slot, state: "walking", path: [], story: true };
    let from;
    if(cur === "kabina") from = staff ? v3(1.6, 0, -2.6) : QSLOT[0].clone().add(v3(-1.3, 0, .6));
    else if(cur === "xona") from = v3(-11.4, 0, -5);
    else if(cur === "tekshiruv") from = v3(11.4, 0, -4);
    else from = ENTRY.clone();
    p.position.copy(from);
    if(cur === "kabina" && staff) a.path = slot === "b2" ? [v3(1.75, 0, -2.0), pos.clone()] : [v3(.75, 0, -2.0), v3(.75, 0, -1.45), v3(.72, 0, -.95), pos.clone()];
    else if(cur === "kabina" && slot === "win") a.path = [v3(-.2, 0, 2.6), pos.clone()];
    else a.path = [pos.clone()];
    if(slot === "boss"){ a.sitAt = true; }
    p.userData.anim = "walk"; actors[id] = a;
    return new Promise(res => { a.res = res; });
  }
  function leaveGuests(){
    const ps = [];
    for(const a of Object.values(actors)){ if(a.id === ME || a.state === "leaving") continue; a.state = "leaving"; a.p.userData.pose = "stand"; a.p.userData.lookAt = null; setTalking(a.p, false);
      const out = cur === "xona" ? v3(-10.6, 0, -5) : cur === "tekshiruv" ? v3(10.6, 0, -4) : a.slot && a.slot.startsWith("b") ? v3(-1.7, 0, -2.2) : v3(-1.3, 0, 8.4);
      a.path = cur === "kabina" && a.slot && a.slot.startsWith("b") ? (a.slot === "b2" ? [v3(1.75, 0, -2.0), v3(-1.7, 0, -2.2), LDOOR.clone()] : [v3(.72, 0, -.95), v3(.75, 0, -1.5), v3(.75, 0, -2.0), v3(-1.7, 0, -2.2), LDOOR.clone()]) : [out]; a.p.userData.anim = "walk";
      ps.push(new Promise(res => { a.res = () => { people.remove(a.p); delete actors[a.id]; res(); }; })); }
    return Promise.all(ps);
  }
  function anchor(id, out){ const a = actors[id]; if(a){ a.p.updateMatrixWorld(true); return a.p.userData.top.getWorldPosition(out); } if(id === "win" && atWin){ atWin.p.updateMatrixWorld(true); return atWin.p.userData.top.getWorldPosition(out); } return null; }
  function headPos(p, out){ p.updateMatrixWorld(true); p.userData.top.getWorldPosition(out); out.y -= .38; return out; }
  const talk = (id, on) => { const a = actors[id]; if(a) setTalking(a.p, on); else if(id === "win" && atWin) setTalking(atWin.p, on); };
  const mood = (id, m) => { const a = actors[id]; if(a) setMood(a.p, m === "sad" ? "worried" : m || "calm"); else if(id === "win" && atWin) setMood(atWin.p, m || "calm"); };
  function lookAll(id){ const src = id === "win" ? (atWin ? atWin.p.userData.top : null) : actors[id] ? actors[id].p.userData.top : null; for(const a of Object.values(actors)){ a.p.userData.lookAt = a.id === id ? (a.id === ME ? mainTop() : (me ? me.userData.top : null)) : src; } if(atWin) atWin.p.userData.lookAt = me ? me.userData.top : null; }
  function mainTop(){ const g = Object.values(actors).find(a => a.id !== ME && a.state !== "leaving"); return g ? g.p.userData.top : atWin ? atWin.p.userData.top : null; }
  // ---------- camera ----------
  let aspect = 1, vw = 0, vh = 0, bottomInset = 0, bottomTarget = 0, topInset = 0, shotKey = "booth", shotArg = null, sT = 1, sDur = 1, from = null, curS = null;
  const tmp = v3(0, 0, 0), tmp2 = v3(0, 0, 0);
  function compute(kind, arg){
    const portrait = aspect < 1;
    if(kind === "who" && arg){
      const a = actors[arg] || (arg === "win" && atWin ? { p: atWin.p, slot: "win" } : null);
      if(arg === ME && me){ if(cur === "kabina") return { pos: v3(.3, 1.52, portrait ? 3.4 : 2.85), tgt: v3(0, 1.2, -.22), fov: portrait ? 54 : 40 }; const hp = headPos(me, v3()); const f = v3(Math.sin(me.rotation.y), 0, Math.cos(me.rotation.y)); return { pos: hp.clone().addScaledVector(f, portrait ? 2.6 : 2.1).add(v3(0, .35, 0)).add(v3(f.z, 0, -f.x).multiplyScalar(.5)), tgt: hp.clone().add(v3(0, -.15, 0)), fov: portrait ? 52 : 40 }; }
      if(a){
        if(cur === "kabina" && (a.slot === "win" || a.slot === "q0" || a.slot === "q1")) return boothShot(portrait, a.p);
        if(cur === "kabina" && a.slot && a.slot !== "b2"){ const hp = headPos(a.p, v3()); const sx = a.slot === "b0" ? -1 : 1; return { pos: v3(sx * (portrait ? .72 : .86), 1.86, portrait ? 1.08 : 1.0), tgt: hp.add(v3(0, -.18, 0)), fov: portrait ? 68 : 54 }; }
        const hp = headPos(a.p, v3()); const ry = a.p.rotation.y; const f = v3(Math.sin(ry), 0, Math.cos(ry));
        const pos = hp.clone().addScaledVector(f, portrait ? 2.7 : cur === "xona" ? 2.35 : 2.0).add(v3(f.z, 0, -f.x).multiplyScalar(.45)); pos.y = hp.y + .25;
        if(cur === "xona"){ pos.x = Math.max(-16.8, Math.min(-11.3, pos.x)); pos.z = Math.max(-8.7, Math.min(-1.3, pos.z)); }
        if(cur === "tekshiruv"){ pos.x = Math.max(11.3, Math.min(15.8, pos.x)); pos.z = Math.max(-6.7, Math.min(-1.3, pos.z)); }
        return { pos, tgt: hp.clone().add(v3(0, -.1, 0)), fov: portrait ? 50 : 38 };
      }
    }
    if(kind === "booth" || (kind === "who" && cur === "kabina")) return boothShot(portrait, atWin ? atWin.p : null);
    if(kind === "hall") return { pos: v3(portrait ? 7.2 : 9.2, portrait ? 3.6 : 3.7, portrait ? 8.4 : 8.4), tgt: v3(.5, 1.0, .5), fov: portrait ? 66 : 52 };
    if(kind === "queue") return { pos: v3(-2.4, 2.1, 1.6), tgt: v3(1.0, 1.25, 6.4), fov: portrait ? 62 : 46 };
    if(kind === "outside") return SITES[site].land === "airport" ? { pos: v3(-4, 3.2, 12), tgt: v3(0, 4, 60), fov: portrait ? 62 : 46 } : { pos: v3(-7, 2.2, 13), tgt: v3(18, 5, 110), fov: portrait ? 62 : 46 };
    if(kind === "xona" || (kind === "wide" && cur === "xona")) return { pos: v3(-11.5, 2.7, portrait ? -1.3 : -1.5), tgt: v3(-15.2, 1.1, -5.4), fov: portrait ? 64 : 52 };
    if(kind === "tekshiruv" || (kind === "wide" && cur === "tekshiruv")) return { pos: v3(11.4, 2.6, -1.4), tgt: v3(14.2, 1.0, -4.8), fov: portrait ? 64 : 52 };
    if(kind === "wide" && cur === "zal") return { pos: v3(4.5, 2.6, 7.8), tgt: v3(-.4, 1.1, 3.6), fov: portrait ? 60 : 46 };
    return boothShot(portrait, atWin ? atWin.p : null);
  }
  function boothShot(portrait, p){
    const tg = p ? headPos(p, v3()).add(v3(0, -.05, 0)) : v3(-.15, 1.02, .95);
    // over the player's shoulder; if a colleague stands on that side of the booth, look from the other side
    const used = new Set(Object.values(actors).filter(a => a.id !== ME && a.state !== "leaving" && a.slot).map(a => a.slot)), b0 = used.has("b0"), b1 = used.has("b1");
    if(b0 && b1 && !p) return { pos: v3(portrait ? .55 : .9, portrait ? 2.0 : 1.95, portrait ? 3.6 : 3.0), tgt: v3(0, 1.35, -.4), fov: portrait ? 58 : 44 }; // the three of you, seen from the hall
    if(b0 && b1) return { pos: v3(.05, 2.3, portrait ? -1.12 : -1.08), tgt: tg, fov: portrait ? 58 : 44 };
    const sx = b0 ? -1 : 1;
    return { pos: v3(sx * (portrait ? .7 : .98), portrait ? 2.0 : 1.95, portrait ? -1.2 : -.72), tgt: tg, fov: portrait ? 56 : 40 };
  }
  function shot(kind = "booth", arg = null, dur = 1){ shotKey = kind; shotArg = arg; const s = compute(kind, arg); if(!curS) curS = { pos: s.pos.clone(), tgt: s.tgt.clone(), fov: s.fov }; from = { pos: curS.pos.clone(), tgt: curS.tgt.clone(), fov: curS.fov }; sT = 0; sDur = dur; }
  function resize(w, h){ vw = w; vh = h; aspect = w / Math.max(1, h); renderer.setSize(w, h, false); }
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function turn(p, want, dt){ let dy = want - p.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); p.rotation.y += dy * Math.min(1, dt * 9); }
  function walkStep(o, dt, sp0 = 1.5){
    const p = o.p; if(!o.path || !o.path.length) return true;
    const tgt = o.path[0]; tmp.set(tgt.x - p.position.x, 0, tgt.z - p.position.z); const d = tmp.length(), sp = sp0 * dt;
    if(d <= sp){ p.position.set(tgt.x, 0, tgt.z); o.path.shift(); if(!o.path.length){ p.userData.anim = "idle"; return true; } }
    else { tmp.multiplyScalar(1 / d); p.position.addScaledVector(tmp, sp); turn(p, Math.atan2(tmp.x, tmp.z), dt); p.userData.anim = "walk"; }
    return false;
  }
  const frus = new THREE.Frustum(), pm = new THREE.Matrix4();
  function render(dt, t, noDraw){
    const cv = renderer.domElement; const w = cv.clientWidth, h = cv.clientHeight; if(w !== vw || h !== vh) resize(w, h);
    frus.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const vis = p => { p.getWorldPosition(tmp2); return frus.containsPoint(tmp2); };
    // story actors
    for(const a of Object.values(actors)){
      if(a.id !== ME){ if(walkStep(a, dt, 1.6) && a.state !== "here"){ if(a.state === "walking"){ a.state = "here"; if(a.sitAt){ a.p.rotation.y = Math.PI / 2; } else if(a.slot === "win" || a.slot === "q0" || a.slot === "q1") a.p.rotation.y = Math.PI; else if(me) a.p.rotation.y = Math.atan2(me.position.x - a.p.position.x, me.position.z - a.p.position.z); const r = a.res; a.res = null; r && r(); } else if(a.state === "leaving"){ const r = a.res; a.res = null; r && r(); } } }
      animPerson(a.p, t, dt);
      const look = a.p.userData.lookAt; if(look){ look.getWorldPosition(tmp2); const yaw = Math.atan2(tmp2.x - a.p.position.x, tmp2.z - a.p.position.z); let d = yaw - a.p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); a.p.userData.head.rotation.y += Math.max(-1, Math.min(1, d)) * .8; }
    }
    // the traveller at the window and the queue
    if(atWin){ if(walkStep(atWin, dt, 1.4) && atWin.res){ const r = atWin.res; atWin.res = null; r(); } animPerson(atWin.p, t, dt); const look = atWin.p.userData.lookAt; if(look){ look.getWorldPosition(tmp2); const yaw = Math.atan2(tmp2.x - atWin.p.position.x, tmp2.z - atWin.p.position.z); let d = yaw - atWin.p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); atWin.p.userData.head.rotation.y += Math.max(-1, Math.min(1, d)) * .8; } }
    for(const q of queue){ if(walkStep(q, dt, 1.2)) turn(q.p, Math.PI, dt); if(vis(q.p)) animPerson(q.p, t, dt); }
    for(let i = leaving.length - 1; i >= 0; i--){ const l = leaving[i]; if(walkStep(l, dt, l.slow ? 1.5 : 1.35)){ people.remove(l.p); leaving.splice(i, 1); continue; } if(vis(l.p)) animPerson(l.p, t, dt); }
    // the other lanes keep moving
    for(const L of ambLanes){
      L.t -= dt;
      if(L.t <= 0 && L.win){ const p = L.win.p; leaving.push({ p, path: [v3(L.bx + 1.72, 0, 1.6), v3(L.bx + 1.62, 0, -1.9), v3(L.bx * .5, 0, -5.2), EXIT.clone().add(v3(L.bx * .1, 0, 0))] }); amb.splice(amb.indexOf(L.win), 1);
        const nx = L.q.shift(); if(nx){ nx.path = [v3(L.bx, 0, 1.78)]; L.win = nx; } L.q.forEach((q, i) => q.path = [v3(L.bx, 0, 3.0 + i * .8)]);
        const n = { p: mk(ambSpec()), path: [] }; n.p.position.set(L.bx - .4, 0, 8.4); n.path = [v3(L.bx, 0, 3.0 + L.q.length * .8)]; L.q.push(n); amb.push(n); L.t = 7 + Math.random() * 8; }
      for(const o of [L.win, ...L.q]){ if(!o) continue; if(walkStep(o, dt, 1.2)) turn(o.p, Math.PI, dt); if(vis(o.p)) animPerson(o.p, t, dt); }
    }
    for(const n of npcs){ if(vis(n.p)) animPerson(n.p, t, dt); }
    if(me){ animPerson(me, t, dt); if(cur === "kabina"){ const look = atWin || Object.values(actors).find(a => a.id !== ME && a.state === "here"); if(look){ const pp = look.p.position; const yaw = Math.atan2(pp.x - me.position.x, pp.z - me.position.z); me.userData.head.rotation.y += Math.max(-.6, Math.min(.6, yaw)) * .7; } } }
    flags.forEach((f, i) => { f.rotation.y = Math.sin(t * 1.2 + i) * .05; });
    lights[ME_BOOTH].material.color.set(atWin ? "#ff4433" : "#3dff6a");
    for(const j of jets){ const L0 = j.userData.beacon; if(L0) L0.visible = Math.sin(t * 6) > 0; }
    if(t - lastPaint > 2){ lastPaint = t; paintBoard(t); }
    // camera
    const target = compute(shotKey, shotArg); if(!curS) curS = { pos: target.pos.clone(), tgt: target.tgt.clone(), fov: target.fov };
    const moving = sT < 1; sT = Math.min(1, sT + dt / Math.max(.01, reduce ? .01 : sDur)); const e = ease(sT);
    if(moving){ curS = { pos: from.pos.clone().lerp(target.pos, e), tgt: from.tgt.clone().lerp(target.tgt, e), fov: from.fov + (target.fov - from.fov) * e }; }
    else { const k = Math.min(1, dt * 4); curS.pos.lerp(target.pos, k); curS.tgt.lerp(target.tgt, k); curS.fov += (target.fov - curS.fov) * k; }
    bottomInset += (bottomTarget - bottomInset) * Math.min(1, dt * 7);
    camera.fov = curS.fov; camera.position.copy(curS.pos); camera.lookAt(curS.tgt);
    ceiling.visible = camera.position.y < H - .1;
    const shift = (bottomInset - topInset) / 2, fullH = h + 2 * Math.abs(shift);
    if(Math.abs(shift) > .5) camera.setViewOffset(w, fullH, 0, Math.abs(shift) + shift, w, h); else camera.clearViewOffset();
    camera.aspect = w / fullH; camera.updateProjectionMatrix();
    if(!noDraw) renderer.render(scene, camera);
  }
  let lastPaint = -9;
  function setTOD(k){
    tod = k === "night" ? "night" : "day"; const n = tod === "night";
    sun.intensity = n ? .15 : 2.3; hemi.intensity = n ? .55 : 1.0; ceilLight.intensity = n ? 1.1 : .55; scene.fog.color.set(n ? "#0d1426" : SITES[site].haze);
    scene.background.set(n ? "#0b1428" : SITES[site].sky[0]); paintPano(site);
  }
  function setSite(k){ site = SITES[k] ? k : "termiz"; buildSite(site); setTOD(tod); }
  setSite("termiz");
  return {
    scene, camera, render, resize, setBottomInset: px => { bottomTarget = px; }, setTopInset: px => { topInset = px; },
    setSite, site: () => site, setTOD, setSeason: () => {}, setLane: l => { lane = l; paintLane(); }, setClock: c => { clock = c; },
    setMe, placeMe, cur: () => cur, setQueue, setQueueCount, queueLen: () => queueN, callNext, dismiss, atWindow: () => !!atWin, winPerson: () => atWin && atWin.p,
    has, enter, leaveGuests, anchor, talk, mood, lookAll, shot, shotKey: () => shotKey,
    dispose: () => {}
  };
}
