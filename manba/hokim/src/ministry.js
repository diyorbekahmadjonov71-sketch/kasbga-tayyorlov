// Ministry of Economy and Finance: one floor of the building seen from above (glass partitions, the front wall cut away),
// departments with staff at work, the minister walking between rooms, wall screens painted from the game's numbers.
import { THREE, Batcher, mat, rbox, box, cyl, sph, flagTex, rng, ease } from "./kit.js";
import { personSpec, makePerson, animPerson, setMood, setTalking } from "./people.js";

const FONT = "Rubik, Inter, system-ui, sans-serif";
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
function canvasTex(w, h, draw){
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d"); if(draw) draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x };
  return t;
}
const rr = (x, X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
// the words and numbers on the screens come in the language of the game (opts.T, opts.f1, opts.fmt); the signs on the walls are Uzbek, as in the real building
let T = (s, ...v) => s.replace(/\{(\d)\}/g, (m, i) => v[i]), fmt1 = v => (Math.round(v * 10) / 10).toLocaleString("ru-RU"), fmt0 = v => Math.round(v).toLocaleString("ru-RU");
/** a line of text made smaller until it fits */
const fitText = (x, t, X, Y, max, wt, fs) => { x.font = `${wt} ${fs}px ${FONT}`; while(x.measureText(t).width > max && fs > 14){ fs--; x.font = `${wt} ${fs}px ${FONT}`; } x.fillText(t, X, Y); };

// x -22..22, z -10..10; the corridor runs along x between z = -1.6 and 1.6
const ZC = 1.6, ZE = 10, XE = 22;
export const ROOMS = {
  qabulxona: { n: "Vazir qabulxonasi", x0: -22, x1: -12, side: -1, door: -14.6, kind: "reception" },
  kollegiya: { n: "Kollegiya zali", x0: -12, x1: -1, side: -1, door: -6.5, kind: "board" },
  budjet: { n: "Davlat budjeti siyosati departamenti", short: "Budjet departamenti", x0: -1, x1: 9, side: -1, door: 4, kind: "open" },
  qarz: { n: "Davlat qarzini boshqarish departamenti", short: "Davlat qarzi departamenti", x0: 9, x1: 22, side: -1, door: 15.5, kind: "dealing" },
  lift: { n: "Lift holli", x0: -22, x1: -14, side: 1, door: -18, kind: "lobby" },
  gazna: { n: "G'aznachilik", x0: -14, x1: -3, side: 1, door: -8.5, kind: "treasury" },
  soliq: { n: "Soliq-budjet siyosati va makroprognoz departamenti", short: "Soliq siyosati departamenti", x0: -3, x1: 7, side: 1, door: 2, kind: "open2" },
  xarid: { n: "Davlat xaridlari va ichki audit", short: "Davlat xaridlari", x0: 7, x1: 15, side: 1, door: 11, kind: "audit" },
  ochiq: { n: "«Ochiq budjet» markazi", x0: 15, x1: 22, side: 1, door: 18.5, kind: "call" }
};
for(const k in ROOMS){
  const R = ROOMS[k]; R.id = k; R.short = R.short || R.n;
  R.z0 = R.side < 0 ? -ZE : ZC; R.z1 = R.side < 0 ? -ZC : ZE;
  R.mz = R.side * (R.side < 0 ? 4.4 : 4.1); R.mx = R.door; // meeting point: inside, near the door
}
ROOMS.qabulxona.mx = -15.6; ROOMS.qabulxona.mz = -5.0;
ROOMS.lift.mx = -17.2; ROOMS.lift.mz = 4.4;

export function createMinistry(W, opts = {}){
  if(opts.T) T = opts.T; if(opts.f1) fmt1 = opts.f1; if(opts.fmt) fmt0 = opts.fmt;
  const { renderer } = W;
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#1a2230");
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 140);
  const R0 = rng(311);
  const ME = "hokim";

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight("#f4f8ff", "#5c564e", 1.05); scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff1dc", 2.2); sun.position.set(-14, 22, 16); sun.target.position.set(0, 0, 0);
  sun.castShadow = true; sun.shadow.mapSize.set(opts.lowPower ? 1024 : 1536, opts.lowPower ? 1024 : 1536);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 16, bottom: -16, near: 1, far: 70 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target);
  // office lamps at night: one warm light from above instead of many point lights (cheap on phones)
  const lampD = new THREE.DirectionalLight("#ffdcaa", 0); lampD.position.set(2, 20, 3); scene.add(lampD);

  // ---------- textures ----------
  const carpet = canvasTex(512, 512, (x, w, h) => { const r = rng(4); x.fillStyle = "#5d6b7c"; x.fillRect(0, 0, w, h); for(let i = 0; i < 9000; i++){ x.fillStyle = `rgba(${r() < .5 ? "255,255,255" : "0,0,0"},${.03 + r() * .05})`; x.fillRect(r() * w, r() * h, 2, 2); } x.strokeStyle = "rgba(0,0,0,.12)"; x.lineWidth = 2; for(let i = 0; i <= 4; i++){ x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
  carpet.wrapS = carpet.wrapT = THREE.RepeatWrapping; carpet.repeat.set(5, 5);
  const stone = canvasTex(512, 512, (x, w, h) => { const r = rng(8); x.fillStyle = "#d9d3c7"; x.fillRect(0, 0, w, h); for(let i = 0; i < 2600; i++){ x.fillStyle = `rgba(${90 + r() * 60},${80 + r() * 50},${70 + r() * 40},${.08 + r() * .12})`; x.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); } x.strokeStyle = "rgba(80,70,60,.3)"; x.lineWidth = 3; for(let i = 0; i <= 2; i++){ x.beginPath(); x.moveTo(i * 256, 0); x.lineTo(i * 256, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 256); x.lineTo(w, i * 256); x.stroke(); } });
  stone.wrapS = stone.wrapT = THREE.RepeatWrapping; stone.repeat.set(22, 2);
  const parq = canvasTex(512, 512, (x, w, h) => { const r = rng(5); const rh = h / 10; for(let i = 0; i < 10; i++){ let px = -r() * 120; while(px < w){ const len = 90 + r() * 140; x.fillStyle = `hsl(${24 + r() * 8},${36 + r() * 10}%,${36 + r() * 10}%)`; x.fillRect(px, i * rh, len, rh); x.fillStyle = "rgba(25,12,4,.5)"; x.fillRect(px, i * rh, 2, rh); px += len; } x.fillRect(0, i * rh, w, 2); } });
  parq.wrapS = parq.wrapT = THREE.RepeatWrapping; parq.repeat.set(4, 3);
  const marble = canvasTex(512, 512, (x, w, h) => { const r = rng(12); x.fillStyle = "#ebe6dd"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(120,110,100,.25)"; for(let i = 0; i < 40; i++){ x.lineWidth = .5 + r() * 2; x.beginPath(); let px = r() * w, py = r() * h; x.moveTo(px, py); for(let k = 0; k < 6; k++){ px += (r() - .5) * 120; py += (r() - .5) * 120; x.lineTo(px, py); } x.stroke(); } x.strokeStyle = "rgba(90,80,70,.35)"; x.lineWidth = 3; x.strokeRect(0, 0, w, h); });
  marble.wrapS = marble.wrapT = THREE.RepeatWrapping; marble.repeat.set(4, 4);
  const pano = canvasTex(2048, 512); // window panorama: Tashkent
  let tod = "day", season = "spring";
  function paintPano(){
    const x = pano.userData.x, w = 2048, h = 512, r = rng(19);
    const SK = { day: ["#8fc2e6", "#e2f1f8"], eve: ["#5b6aa0", "#f4b37c"], night: ["#0b1226", "#26345c"] }[tod];
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, SK[0]); g.addColorStop(.8, SK[1]); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if(tod === "night"){ x.fillStyle = "#fff"; for(let i = 0; i < 120; i++) x.fillRect(r() * w, r() * h * .45, 2, 2); }
    // far mountains (Chimgan)
    x.fillStyle = tod === "night" ? "#18213a" : season === "winter" ? "#dfe6ee" : "#9aaabd"; x.beginPath(); x.moveTo(0, 330); for(let i = 0; i <= 32; i++) x.lineTo(i * 64, 300 + Math.sin(i * 1.3) * 30 - (i % 4) * 12); x.lineTo(w, h); x.lineTo(0, h); x.fill();
    for(let i = 0; i < 46; i++){ const bw = 34 + r() * 56, bh = 60 + r() * 140, bx = i * 46 - 10; x.fillStyle = tod === "night" ? "#141a2a" : tod === "eve" ? "#7a6a72" : "#c3beb3"; x.fillRect(bx, 440 - bh, bw, bh + 80);
      for(let wy = 440 - bh + 10; wy < 430; wy += 14) for(let wx = bx + 5; wx < bx + bw - 6; wx += 11){ x.fillStyle = tod === "day" ? "rgba(90,120,150,.45)" : r() < .5 ? "#ffd58a" : "rgba(0,0,0,.3)"; x.fillRect(wx, wy, 5, 7); } }
    // Tashkent City towers and the TV tower
    for(const [bx, bw, bh] of [[1180, 60, 290], [1250, 50, 250], [1310, 70, 330], [1390, 46, 230]]){ x.fillStyle = tod === "night" ? "#18233a" : tod === "eve" ? "#7d7f99" : "#9cb4c8"; x.fillRect(bx, 440 - bh, bw, bh + 80); x.fillStyle = tod === "day" ? "rgba(255,255,255,.3)" : "rgba(255,214,140,.55)"; for(let wy = 440 - bh + 8; wy < 430; wy += 10) x.fillRect(bx + 3, wy, bw - 6, 2); }
    const tx = 1720, dk = tod === "night" ? "#1a2134" : tod === "eve" ? "#5d5262" : "#8e99a6";
    x.fillStyle = dk; x.beginPath(); x.moveTo(tx - 44, 452); x.lineTo(tx - 7, 300); x.lineTo(tx + 7, 300); x.lineTo(tx + 44, 452); x.closePath(); x.fill();
    x.fillRect(tx - 6, 70, 12, 240); x.beginPath(); x.ellipse(tx, 160, 26, 16, 0, 0, 7); x.fill(); x.fillRect(tx - 16, 174, 32, 12);
    for(let i = 0; i < 6; i++){ x.fillStyle = i % 2 ? "#d33" : "#f4f4f4"; x.fillRect(tx - 2, 16 + i * 9, 4, 9); }
    if(tod !== "day"){ x.fillStyle = "#ff4040"; x.beginPath(); x.arc(tx, 14, 5, 0, 7); x.fill(); }
    const tree = season === "winter" ? "#e9eef3" : season === "autumn" ? "#c98a2e" : "#3f7d3a";
    for(let i = 0; i < 40; i++){ const px = 10 + i * 52 + r() * 20; x.fillStyle = tod === "night" ? "#0f1a12" : tree; x.beginPath(); x.ellipse(px, 420, 16, 46, 0, 0, 7); x.fill(); }
    x.fillStyle = tod === "night" ? "#0d1210" : season === "winter" ? "#eef2f5" : "#6d8f4e"; x.fillRect(0, 452, w, 60);
    pano.needsUpdate = true;
  }
  // desk monitors (four kinds)
  const MON = ["sheet", "chart", "doc", "tick"].map((k, i) => canvasTex(256, 160, (x, w, h) => {
    const r = rng(30 + i); x.fillStyle = k === "tick" ? "#0b1220" : "#f6f8fb"; x.fillRect(0, 0, w, h); x.fillStyle = k === "tick" ? "#16243b" : "#1f5f8b"; x.fillRect(0, 0, w, 16);
    if(k === "sheet"){ x.strokeStyle = "#c9d3de"; for(let yy = 24; yy < h; yy += 11){ x.beginPath(); x.moveTo(0, yy); x.lineTo(w, yy); x.stroke(); } for(let xx = 0; xx < w; xx += 42){ x.beginPath(); x.moveTo(xx, 16); x.lineTo(xx, h); x.stroke(); } x.fillStyle = "#33465a"; for(let yy = 30; yy < h; yy += 11) for(let xx = 4; xx < w; xx += 42) if(r() < .8) x.fillRect(xx, yy, 14 + r() * 20, 3); x.fillStyle = "#1f7a4d"; x.fillRect(4, 24, 30, 4); }
    if(k === "chart"){ for(let b = 0; b < 9; b++){ const bh = 20 + r() * 100; x.fillStyle = b % 3 ? "#2f6fb0" : "#e0952a"; x.fillRect(16 + b * 26, h - 12 - bh, 18, bh); } x.strokeStyle = "#c0392b"; x.lineWidth = 3; x.beginPath(); for(let b = 0; b < 9; b++) x.lineTo(25 + b * 26, 60 + Math.sin(b) * 20); x.stroke(); }
    if(k === "doc"){ x.fillStyle = "#3a4a5a"; for(let yy = 28; yy < h - 8; yy += 9) x.fillRect(14, yy, 60 + r() * 160, 3); x.fillStyle = "#1f5f8b"; x.fillRect(14, 22, 120, 4); }
    if(k === "tick"){ x.font = `700 13px ${FONT}`; for(let yy = 32; yy < h; yy += 18){ x.fillStyle = "#9fb3c8"; x.fillText(["UZB 31", "UZS 29", "UST 10", "BRENT", "OLTIN", "USD/UZS"][Math.floor(yy / 18) % 6], 8, yy); x.fillStyle = r() < .5 ? "#2ecc71" : "#e74c3c"; x.fillText((r() * 12 + 2).toFixed(2), 120, yy); x.fillRect(190, yy - 8, 40 * r(), 6); } }
  }));
  const signTex = (txt, sub) => canvasTex(1024, 192, (x, w, h) => { x.fillStyle = "#18324a"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9b25c"; x.fillRect(0, h - 10, w, 10); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; let fs = 64; x.font = `800 ${fs}px ${FONT}`; while(x.measureText(txt).width > w - 60 && fs > 30){ fs -= 2; x.font = `800 ${fs}px ${FONT}`; } x.fillText(txt, w / 2, sub ? h / 2 - 22 : h / 2); if(sub){ x.fillStyle = "#b9c8d8"; x.font = `600 34px ${FONT}`; x.fillText(sub, w / 2, h / 2 + 40); } });

  // ---------- materials ----------
  const M = {
    carpet: new THREE.MeshStandardMaterial({ map: carpet, roughness: .95 }), stone: new THREE.MeshStandardMaterial({ map: stone, roughness: .45 }),
    parq: new THREE.MeshStandardMaterial({ map: parq, roughness: .55 }), marble: new THREE.MeshStandardMaterial({ map: marble, roughness: .3 }),
    wall: mat("#eee7da", { r: .9 }), wall2: mat("#e4dccd", { r: .9 }), base: mat("#d8cfbf", { r: .8 }), trim: mat("#7a5a3a", { r: .5 }),
    glass: new THREE.MeshStandardMaterial({ color: "#cfe7f2", roughness: .08, transparent: true, opacity: .16, depthWrite: false }),
    frame: mat("#4a5563", { r: .4, m: .6 }), desk: mat("#e9e4da", { r: .6 }), deskL: mat("#9a7a58", { r: .55 }), leg: mat("#3b4148", { r: .4, m: .5 }),
    chair: mat("#2c3440", { r: .6 }), chairB: mat("#1f6b74", { r: .6 }), black: mat("#16181c", { r: .4 }), metal: mat("#9aa3ad", { r: .35, m: .8 }),
    gold: mat("#c99a3b", { r: .3, m: .8 }), wood: mat("#5a3420", { r: .45 }), woodD: mat("#3a2215", { r: .5 }), leather: mat("#3a241a", { r: .5 }),
    paper: mat("#fbf8f1", { r: .9 }), folder: mat("#2a5ea8", { r: .7 }), folder2: mat("#b5413a", { r: .7 }), folder3: mat("#d9a43b", { r: .7 }),
    leaf: mat("#3f7d3a", { r: .8 }), leaf2: mat("#4f9446", { r: .8 }), pot: mat("#e9e4da", { r: .6 }), sofa: mat("#7d2f35", { r: .8 }), cab: mat("#c9ced4", { r: .5, m: .3 }),
    pano: new THREE.MeshBasicMaterial({ map: pano, toneMapped: false }), water: mat("#9fd3ee", { r: .1, op: .7 })
  };
  const monMats = MON.map(t => new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
  const st = new Batcher();
  const root = new THREE.Group(); scene.add(root);

  // ---------- floors ----------
  const plane = (w, d, m, x, z, y = 0) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); f.rotation.x = -Math.PI / 2; f.position.set(x, y, z); f.receiveShadow = true; root.add(f); return f; };
  plane(2 * XE, 2 * ZC, M.stone, 0, 0, .002);
  for(const k in ROOMS){ const R = ROOMS[k]; const m = R.kind === "board" || R.kind === "reception" ? M.parq : R.kind === "lobby" ? M.marble : M.carpet; plane(R.x1 - R.x0, R.z1 - R.z0, m, (R.x0 + R.x1) / 2, (R.z0 + R.z1) / 2); }
  plane(2 * XE + 8, 2 * ZE + 8, mat("#20242b", { r: 1 }), 0, 0, -.02); // ground outside the floor
  // ---------- walls ----------
  const H = 3.2;
  // north outer wall with windows looking at the city
  st.add(box(2 * XE + .4, .9, .25), M.wall, 0, .45, -ZE - .12); st.add(box(2 * XE + .4, .35, .25), M.wall, 0, H - .17, -ZE - .12);
  for(let x = -XE; x <= XE; x += 4){ st.add(box(.3, H, .3), M.wall2, x, H / 2, -ZE - .12); }
  const panoMesh = new THREE.Mesh(new THREE.PlaneGeometry(2 * XE, 2.0), M.pano); panoMesh.position.set(0, .9 + 1.0, -ZE - .2); root.add(panoMesh);
  const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(2 * XE, 2.0), M.glass); winGlass.position.set(0, 1.9, -ZE - .05); root.add(winGlass);
  // east and west outer walls (full height), south outer wall cut down so the camera sees in
  st.add(box(.25, H, 2 * ZE), M.wall, -XE - .12, H / 2, 0); st.add(box(.25, H, 2 * ZE), M.wall, XE + .12, H / 2, 0);
  st.add(box(2 * XE + .5, .55, .25), M.wall, 0, .275, ZE + .12); st.add(box(2 * XE + .5, .06, .3), M.trim, 0, .58, ZE + .12);
  // corridor walls: solid base + glass, gaps at the doors
  function glassWall(xa, xb, z){
    const len = xb - xa; if(len < .1) return; const cx = (xa + xb) / 2;
    st.add(box(len, .95, .14), M.base, cx, .475, z); st.add(box(len, .05, .18), M.trim, cx, .97, z); st.add(box(len, .08, .12), M.frame, cx, H - .04, z);
    for(let x = xa; x <= xb + .01; x += Math.max(1.2, len / Math.ceil(len / 2.2))) st.add(box(.06, H - 1, .08), M.frame, x, .95 + (H - 1) / 2, z);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(len, H - 1), M.glass); g.position.set(cx, .95 + (H - 1) / 2, z); root.add(g);
  }
  const doorsN = Object.values(ROOMS).filter(R => R.side < 0).map(R => R.door).sort((a, b) => a - b);
  const doorsS = Object.values(ROOMS).filter(R => R.side > 0 && R.kind !== "lobby").map(R => R.door).sort((a, b) => a - b);
  const wallWithGaps = (doors, z, from, to) => { let x = from; for(const d of doors){ glassWall(x, d - .75, z); x = d + .75; } glassWall(x, to, z); };
  wallWithGaps(doorsN, -ZC, -XE, XE);
  wallWithGaps(doorsS, ZC, ROOMS.lift.x1, XE); // the lift hall is open to the corridor
  // partitions between rooms (solid, seen edge-on)
  const parts = [[-12, -1], [-1, -1], [9, -1], [-14, 1], [-3, 1], [7, 1], [15, 1]];
  for(const [x, s] of parts){ st.add(box(.18, H, ZE - ZC), M.wall2, x, H / 2, s * (ZC + ZE) / 2); st.add(box(.2, .1, ZE - ZC), M.trim, x, .05, s * (ZC + ZE) / 2); }
  // door signs above the gaps
  const signs = {};
  for(const k in ROOMS){ const R = ROOMS[k]; if(R.kind === "lobby") continue;
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .36), new THREE.MeshStandardMaterial({ map: signTex(R.short.toUpperCase()), roughness: .5 }));
    sg.position.set(R.door, H - .32, R.side * ZC + (R.side < 0 ? .1 : -.1)); if(R.side > 0) sg.rotation.y = Math.PI; root.add(sg); signs[k] = sg;
    // the back of the south signs faces the camera: a second plate on the room side
    if(R.side > 0){ const s2 = sg.clone(); s2.rotation.y = 0; s2.position.z = ZC + .1; root.add(s2); }
  }

  // ---------- furniture helpers ----------
  const seats = []; // staff seats {x,z,ry,room,mon}
  function desk(x, z, ry, room, mon = 0, piles = 0){
    const f = v3(Math.sin(ry), 0, Math.cos(ry));
    const dx = x + f.x * .62, dz = z + f.z * .62;
    st.add(box(1.3, .05, .7), M.desk, dx, .75, dz, ry);
    for(const [a, b] of [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]]){ const c = Math.cos(ry), s = Math.sin(ry); st.add(box(.05, .74, .05), M.leg, dx + a * c + b * s, .37, dz - a * s + b * c, ry); }
    // monitor on its stand
    const mx = x + f.x * .88, mz = z + f.z * .88;
    st.add(box(.08, .25, .08), M.leg, mx, .9, mz, ry); st.add(box(.62, .4, .04), M.black, mx, 1.2, mz, ry);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.57, .35), monMats[mon % monMats.length]); scr.position.set(mx - f.x * .025, 1.2, mz - f.z * .025); scr.rotation.y = ry + Math.PI; root.add(scr);
    st.add(box(.42, .02, .14), M.black, x + f.x * .48, .785, z + f.z * .48, ry);
    for(let i = 0; i < piles; i++) st.add(box(.24, .04 + i * .02, .32), [M.paper, M.folder, M.folder2][i % 3], x + f.x * .55 + Math.cos(ry) * .45, .79 + i * .03, z + f.z * .55 - Math.sin(ry) * .45, ry + .2 * i);
    // chair
    st.add(cyl(.05, .05, .4, 8), M.leg, x - f.x * .05, .2, z - f.z * .05); st.add(rbox(.5, .08, .48, .03), M.chair, x - f.x * .05, .45, z - f.z * .05, ry);
    st.add(rbox(.48, .55, .07, .03), M.chair, x - f.x * .32, .78, z - f.z * .32, ry);
    seats.push({ x, z, ry, room });
  }
  function plant(x, z, s = 1){ st.add(cyl(.2 * s, .16 * s, .45 * s, 12), M.pot, x, .22 * s, z); st.add(sph(.36 * s, 10, 8), M.leaf, x, .78 * s, z); st.add(sph(.26 * s, 9, 7), M.leaf2, x + .12 * s, 1.0 * s, z - .06 * s); }
  function cabinet(x, z, ry, n = 3){ for(let i = 0; i < n; i++){ const c = Math.cos(ry), s = Math.sin(ry); const ox = (i - (n - 1) / 2) * .5; st.add(box(.48, 1.3, .5), M.cab, x + ox * c, .65, z - ox * s, ry); for(let d = 0; d < 3; d++) st.add(box(.16, .03, .03), M.metal, x + ox * c + Math.sin(ry) * .26, .3 + d * .4, z - ox * s + Math.cos(ry) * .26, ry); } }
  function chairAt(x, z, ry, m = M.chair){ st.add(rbox(.48, .08, .46, .03), m, x, .47, z, ry); st.add(rbox(.46, .6, .07, .03), m, x - Math.sin(ry) * .23, .8, z - Math.cos(ry) * .23, ry); st.add(cyl(.04, .04, .45, 6), M.leg, x, .23, z); }
  // wall screens painted by the game (or by the defaults below)
  const screens = {};
  function screen(id, x, y, z, ry, w = 3.2, h = 1.8){
    const tex = canvasTex(1280, 720); const m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    const f = new THREE.Mesh(new THREE.BoxGeometry(w + .12, h + .12, .08), M.black); f.position.set(x, y, z); f.rotation.y = ry; root.add(f);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x + Math.sin(ry) * .05, y, z + Math.cos(ry) * .05); p.rotation.y = ry; root.add(p);
    screens[id] = { tex, x: tex.userData.x };
  }
  function flagPole(x, z, ry = 0){ st.add(cyl(.025, .025, 2.4, 8), M.gold, x, 1.2, z); st.add(sph(.05, 8, 6), M.gold, x, 2.42, z); const fl = new THREE.Mesh(new THREE.PlaneGeometry(.95, .5, 8, 2), new THREE.MeshStandardMaterial({ map: flagTex(), side: THREE.DoubleSide, roughness: .8 })); fl.position.set(x + Math.sin(ry + Math.PI / 2) * .5, 2.0, z + Math.cos(ry + Math.PI / 2) * .5); fl.rotation.y = ry; root.add(fl); flags.push(fl); }
  const flags = [];

  // ---------- rooms ----------
  // reception: secretary, sofas, the double doors of the minister's cabinet
  {
    const R = ROOMS.qabulxona;
    st.add(box(2.6, 2.6, .12), M.woodD, -17, 1.3, -ZE + .08); st.add(box(1.24, 2.4, .06), M.wood, -17.64, 1.2, -ZE + .16); st.add(box(1.24, 2.4, .06), M.wood, -16.36, 1.2, -ZE + .16);
    st.add(box(.05, .3, .06), M.gold, -17.1, 1.15, -ZE + .21); st.add(box(.05, .3, .06), M.gold, -16.9, 1.15, -ZE + .21);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .3), new THREE.MeshStandardMaterial({ map: signTex("VAZIR"), roughness: .4 })); pl.position.set(-17, 2.75, -ZE + .2); root.add(pl);
    st.add(box(2.2, .9, .7), M.woodD, -14.2, .45, -7.4); st.add(box(2.3, .05, .8), M.deskL, -14.2, .92, -7.4);
    desk(-14.2, -6.6, Math.PI, "qabulxona", 2, 2);
    st.add(rbox(2.4, .45, .85, .1), M.sofa, -20.9, .3, -6.2, Math.PI / 2); st.add(rbox(.3, .5, 2.4, .1), M.sofa, -21.45, .65, -6.2);
    st.add(rbox(1.0, .4, .6, .05), M.woodD, -19.6, .2, -6.2); plant(-21.3, -8.9, 1.2); plant(-12.6, -9.2, 1.1); flagPole(-19.2, -9.3);
    seats.pop(); seats.push({ x: -14.2, z: -6.6, ry: Math.PI, room: "qabulxona", sec: true });
  }
  // board room: oval table, chairs, a big screen, flags
  {
    st.add(rbox(7.0, .07, 2.2, .5), M.woodD, -6.5, .76, -6.4); st.add(rbox(6.2, .7, 1.2, .3), M.wood, -6.5, .38, -6.4);
    BOARD.forEach(([x, z, ry]) => chairAt(x, z, ry, M.leather));
    screen("kollegiya", -6.5, 1.9, -ZE + .12, 0, 3.6, 2.0); flagPole(-9.6, -9.4); flagPole(-3.4, -9.4);
    plant(-11.4, -2.4); plant(-1.6, -2.4);
  }
  // budget department: desk clusters, whiteboard with the deadline
  {
    for(const x of [.8, 3.0, 5.2, 7.4]){ desk(x, -6.0, Math.PI, "budjet", 0 + (x > 4 ? 1 : 0), 2); desk(x, -8.3, 0, "budjet", 2, 1); }
    screen("budjet", -.85, 1.8, -5.8, Math.PI / 2, 2.6, 1.4); cabinet(8.6, -3.3, -Math.PI / 2, 3); plant(-.5, -9.3);
  }
  // public debt: dealing desks with tickers, a yields screen
  {
    for(const x of [11.0, 13.2, 15.4, 17.6, 19.8]){ desk(x, -6.2, Math.PI, "qarz", 3, 0); }
    for(const x of [12.1, 16.5, 20.9]) desk(x, -8.6, 0, "qarz", 1, 1);
    screen("qarz", XE - .15, 1.9, -5.6, -Math.PI / 2, 3.0, 1.7); plant(9.6, -9.3); cabinet(9.4, -3.4, Math.PI / 2, 2);
  }
  // lift hall: two lifts, security desk, turnstiles, the ministry's name
  {
    for(const z of [4.0, 7.4]){ st.add(box(.1, 2.5, 1.6), M.metal, -XE + .08, 1.25, z); st.add(box(.04, 2.4, .02), M.black, -XE + .14, 1.2, z); st.add(box(.12, .2, .5), M.black, -XE + .12, 2.75, z); }
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(5.2, .9), new THREE.MeshStandardMaterial({ map: signTex("IQTISODIYOT VA MOLIYA VAZIRLIGI", "O'zbekiston Respublikasi".replace("'", "ʻ")), roughness: .4 }));
    nm.position.set(-14.12, 2.3, 5.8); nm.rotation.y = -Math.PI / 2; root.add(nm);
    st.add(box(1.6, 1.0, .6), M.woodD, -15.6, .5, 8.4); for(const z of [3.2, 4.4, 5.6]) { st.add(box(.9, .95, .14), M.metal, -16.2, .48, z); }
    flagPole(-14.8, 2.4); plant(-21.3, 9.2, 1.3); plant(-14.8, 9.3, 1.1);
  }
  // treasury: desks and the payment queue screen
  {
    for(const x of [-12.4, -10.2, -5.8, -3.8]){ desk(x, 6.4, 0, "gazna", 0, 1); desk(x, 8.6, Math.PI, "gazna", 2, 0); }
    screen("gazna", -13.88, 1.8, 5.4, Math.PI / 2, 2.8, 1.6); cabinet(-8.1, 9.5, Math.PI, 3);
  }
  // tax policy and forecasting
  {
    for(const x of [-1.2, 1.0, 3.2, 5.4]){ desk(x, 6.2, 0, "soliq", 1, 1); desk(x, 8.5, Math.PI, "soliq", 0, 0); }
    screen("soliq", 6.88, 1.8, 5.2, -Math.PI / 2, 2.4, 1.4);
  }
  // procurement and audit: paper piles, cabinets
  {
    for(const x of [8.6, 10.8, 13.0]){ desk(x, 6.3, 0, "xarid", 2, 3); }
    for(const x of [9.7, 11.9]) desk(x, 8.6, Math.PI, "xarid", 0, 2);
    cabinet(14.5, 8.0, -Math.PI / 2, 3); cabinet(7.5, 3.4, Math.PI / 2, 2);
    for(let i = 0; i < 5; i++) st.add(box(.4, .3 + (i % 3) * .1, .3), [M.folder, M.folder2, M.folder3][i % 3], 13.6 + (i % 2) * .5, .15, 4.0 + i * .5);
  }
  // open budget centre: operators facing the map
  {
    for(const z of [4.6, 6.4, 8.2]){ desk(16.4, z, Math.PI / 2, "ochiq", 1, 0); desk(18.8, z, Math.PI / 2, "ochiq", 3, 0); }
    screen("ochiq", XE - .15, 1.9, 6.4, -Math.PI / 2, 3.0, 1.7);
  }
  // corridor: plants, water cooler, benches
  for(const x of [-11, -1.2, 9.2, 14.8]) plant(x, -1.15, .8);
  st.add(box(.35, 1.1, .35), M.cab, -13.4, .55, 1.25); st.add(cyl(.14, .14, .4, 10), M.water, -13.4, 1.32, 1.25);
  st.add(rbox(1.6, .1, .45, .03), M.wood, 6.2, .45, 1.2); st.add(rbox(1.6, .1, .45, .03), M.wood, -2.4, .45, -1.2);
  st.build(root);
  // monitors and signs do not need shadows
  root.traverse(m => { if(m.isMesh && m.material && (m.material.isMeshBasicMaterial || m.material === M.glass)) m.castShadow = false; });

  // ---------- people ----------
  const tmp = v3(), tmp2 = v3(), frus = new THREE.Frustum(), pm = new THREE.Matrix4();
  const actors = {}; // speakers and the minister
  const staff = [];
  function mkPerson(spec, mood = "calm", shadow = true){ const sp = personSpec(spec.seed || 1, spec); const p = makePerson(sp, mood); p.traverse(m => { if(m.isMesh) m.castShadow = shadow; }); root.add(p); return p; }
  const SH = ["#f2efe6", "#dfe7f0", "#e8e2d4", "#2f6f8f", "#6b5b95", "#c0504d", "#3f8f6b"];
  seats.forEach((s, i) => {
    const r = rng(500 + i * 13), fem = r() < .45, suit = r() < .45;
    const spec = { seed: 900 + i, female: fem, age: r() < .35 ? "young" : "adult", hat: "none", suit, tie: suit && !fem ? ["#0d6b74", "#7a1a1a", "#1d3a6b"][i % 3] : null, shirt: SH[Math.floor(r() * SH.length)], scarf: fem && r() < .35 ? "#3f6fb5" : null, glasses: r() < .3, dress: fem && !suit ? (r() < .5 ? "modern" : "atlas") : undefined };
    const p = mkPerson(spec, "calm", false); p.position.set(s.x, 0, s.z); p.rotation.y = s.ry; p.userData.pose = "sit"; p.userData.anim = "idle";
    staff.push({ p, s, stay: s.sec ? .2 : r(), type: r() < .7 });
  });
  // corridor walkers with folders
  const walkers = [];
  for(let i = 0; i < 4; i++){
    const r = rng(77 + i), p = mkPerson({ seed: 1200 + i, female: i % 2 === 1, age: "adult", hat: "none", suit: i % 2 === 0, tie: i % 2 === 0 ? "#1d3a6b" : null }, "calm", false);
    const fold = new THREE.Mesh(box(.04, .3, .24), [M.folder, M.folder2, M.folder3][i % 3]); fold.position.set(-.28, .95, .05); p.add(fold);
    p.position.set(-18 + r() * 36, 0, i % 2 ? .6 : -.6); p.userData.anim = "walk"; walkers.push({ p, dir: i % 2 ? 1 : -1, sp: 1.1 + r() * .4, stay: r() });
  }
  // the security guard and the reception secretary are part of the staff list (seated) — add a standing guard
  const guard = mkPerson({ seed: 1301, female: false, age: "adult", hat: "cap", shirt: "#2d3a4a", pants: "#22313f" }); guard.position.set(-15.6, 0, 9.2); guard.rotation.y = Math.PI; guard.userData.anim = "idle";

  // ---------- markers above rooms with a pending matter ----------
  const markTex = canvasTex(128, 128, (x) => { x.fillStyle = "#e0952a"; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = 8; x.stroke(); x.fillStyle = "#fff"; x.font = `900 84px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("!", 64, 70); });
  const infoTex = canvasTex(128, 128, (x) => { x.fillStyle = "#2f7fc1"; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = 8; x.stroke(); x.fillStyle = "#fff"; x.font = `900 84px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("i", 64, 70); });
  const marks = {};
  function mark(id, on, info){
    const R = ROOMS[id]; if(!R) return;
    if(on && !marks[id]){ const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: info ? infoTex : markTex, depthTest: false, transparent: true })); s.scale.set(.75, .75, 1); s.position.set(R.mx, 3.3, R.mz); s.renderOrder = 10; root.add(s); marks[id] = s; }
    if(!on && marks[id]){ root.remove(marks[id]); delete marks[id]; }
  }
  function clearMarks(){ for(const k of Object.keys(marks)) mark(k, false); }

  // ---------- the minister and speakers ----------
  let me = null, meSpec = null, cur = "lift", walk = null;
  function setMe(spec){ if(me){ root.remove(me); } meSpec = spec; me = mkPerson(spec); me.userData.anim = "idle"; actors[ME] = { id: ME, p: me, state: "idle" }; placeMe(cur); }
  // three or four assistants walk behind the minister and stand behind him in the rooms
  const trail = []; let retinue = [];
  function setRetinue(list){
    for(const r of retinue){ root.remove(r.p); delete actors[r.id]; }
    retinue = list.map((x, i) => { const p = mkPerson(x.spec); if(x.folder){ const f = new THREE.Mesh(box(.04, .3, .24), [M.folder, M.folder2, M.folder3][i % 3]); f.position.set(-.28, .95, .05); p.add(f); } const a = { id: x.id, p, state: "follow", follow: true, slot: i }; actors[x.id] = a; return a; });
    snapRetinue();
  }
  function retinueSpot(i, out){
    const f = v3(Math.sin(me.rotation.y), 0, Math.cos(me.rotation.y)), sd = v3(f.z, 0, -f.x);
    const row = Math.floor(i / 2), col = i % 2 ? 1 : -1;
    return out.copy(me.position).addScaledVector(f, -(1.0 + row * .75)).addScaledVector(sd, col * (.42 + row * .1));
  }
  function snapRetinue(){ if(!me) return; trail.length = 0; retinue.forEach((r, i) => { if(r.state === "follow"){ retinueSpot(i, r.p.position); r.p.rotation.y = me.rotation.y; r.p.userData.anim = "idle"; } }); }
  function mePoint(id){ const R = ROOMS[id]; return v3(R.mx - .85, 0, R.mz); }
  function placeMe(id){ cur = id; if(!me) return; const p = mePoint(id); me.position.copy(p); me.rotation.y = Math.PI / 2; me.userData.anim = "idle"; walk = null; snapRetinue(); }
  function pathTo(id){
    const R = ROOMS[id], A = ROOMS[cur], pts = [];
    const here = me.position.clone();
    const out = (Rm) => Rm.kind === "lobby" ? v3(Rm.mx, 0, 1.0) : v3(Rm.door, 0, Rm.side * (ZC + .9));
    if(Math.abs(here.z) > ZC) { pts.push(out(A)); }
    pts.push(v3(A.kind === "lobby" ? A.mx : A.door, 0, 0));
    pts.push(v3(R.kind === "lobby" ? R.mx : R.door, 0, 0));
    pts.push(out(R)); pts.push(mePoint(id));
    return pts;
  }
  function goTo(id){
    if(!me || id === cur && !walk) return Promise.resolve();
    const pts = pathTo(id); cur = id;
    return new Promise(res => { walk = { pts, res }; me.userData.anim = "walk"; });
  }
  function skipWalk(){ if(!walk) return; const w = walk; walk = null; const p = w.pts[w.pts.length - 1]; me.position.copy(p); me.rotation.y = Math.PI / 2; me.userData.anim = "idle"; snapRetinue(); w.res(); }
  const SPOTS = [[.85, 0], [.7, -1.05], [.7, 1.05], [1.6, -.5]];
  function spotPos(i){ const R = ROOMS[cur], s = SPOTS[i % SPOTS.length]; return v3(R.mx + s[0], 0, R.mz + s[1]); }
  function has(id){ return !!actors[id] && actors[id].state !== "leaving"; }
  function enter(id, spec){
    if(has(id)) return Promise.resolve();
    if(actors[id]){ root.remove(actors[id].p); delete actors[id]; }
    const used = Object.values(actors).filter(a => a.id !== ME && !a.follow && a.state !== "leaving").map(a => a.spot);
    let i = 0; while(used.includes(i)) i++;
    const p = mkPerson(spec), to = spotPos(i), R = ROOMS[cur];
    const from = to.clone().add(v3(1.6, 0, R.side * (R.kind === "lobby" ? 1 : 1.4))); from.x = Math.min(R.x1 - .4, Math.max(R.x0 + .4, from.x)); from.z = Math.max(-ZE + .4, Math.min(ZE - .4, from.z));
    p.position.copy(from); p.userData.anim = "walk";
    const a = { id, p, state: "walking", spot: i, path: [to] }; actors[id] = a;
    return new Promise(r => { a.res = r; });
  }
  function leaveGuests(){
    for(const r of retinue) if(r.state !== "follow"){ r.state = "follow"; r.path = null; }
    return Promise.all(Object.values(actors).filter(a => a.id !== ME && !a.follow).map(a => new Promise(r => {
      const R = ROOMS[cur]; a.state = "leaving"; a.p.userData.anim = "walk"; a.path = [a.p.position.clone().add(v3(1.8, 0, R.side * 1.6))]; a.res = () => { root.remove(a.p); delete actors[a.id]; r(); };
    })));
  }
  function anchor(id, out){ const a = actors[id]; if(!a) return null; a.p.updateMatrixWorld(true); return a.p.userData.top.getWorldPosition(out); }
  function headPos(id, out){ const a = actors[id]; if(!a) return null; a.p.updateMatrixWorld(true); a.p.userData.top.getWorldPosition(out); out.y -= .4; return out; }
  function talk(id, on){ const a = actors[id]; if(a) setTalking(a.p, on); }
  function mood(id, m){ const a = actors[id]; if(a) setMood(a.p, m === "sad" ? "worried" : m || "calm"); }
  function lookAll(id){ const src = actors[id] ? actors[id].p.userData.top : null; for(const a of Object.values(actors)) a.p.userData.lookAt = a.id === id ? (a.id === ME ? mainGuestTop() : (actors[ME] ? actors[ME].p.userData.top : null)) : src; }
  function mainGuestTop(){ const g = Object.values(actors).find(a => a.id !== ME && !a.follow && a.state !== "leaving") || Object.values(actors).find(a => a.id !== ME && a.state !== "leaving"); return g ? g.p.userData.top : null; }

  // board meeting: fill the chairs
  const board = [];
  function fillBoard(n, specs = []){
    clearBoard();
    BOARD.slice(0, n).forEach(([x, z, ry], i) => { const sp = specs[i] || { seed: 1500 + i, female: i % 3 === 1, age: "adult", hat: "none", suit: true, tie: i % 3 === 1 ? null : ["#1d3a6b", "#7a1a1a", "#0d6b74"][i % 3], glasses: i % 4 === 0 }; const p = mkPerson(sp, "calm", false); p.position.set(x, 0, z); p.rotation.y = ry; p.userData.pose = "sit"; board.push(p); });
  }
  function clearBoard(){ board.forEach(p => root.remove(p)); board.length = 0; }

  // ---------- camera ----------
  let aspect = 1, vw = 0, vh = 0, bottomInset = 0, bottomTarget = 0, topInset = 0;
  let shotKey = "floor", shotArg = null, sT = 1, sDur = 1, from = null, curS = null, first = true;
  function compute(kind, arg){
    const portrait = aspect < 1, fov = portrait ? 56 : 38;
    if(kind === "floor"){ const tgt = v3(0, 0, .5); const d = portrait ? 62 : 38; return { pos: v3(0, d * .78, d * .62), tgt, fov }; }
    if(kind === "follow" && me){ const tgt = me.position.clone(); tgt.y = .8; const d = portrait ? 17 : 12.5; return { pos: tgt.clone().add(v3(0, d * .72, d * .7)), tgt, fov }; }
    if(kind === "room" || kind === "wide" || (kind === "follow" && !me)){
      const R = ROOMS[arg || cur]; const tgt = v3(R.mx, 1.0, R.mz);
      const off = R.side < 0 ? (portrait ? v3(-.3, 3.3, 2.5) : v3(-.5, 2.2, 2.45)) : (portrait ? v3(-.3, 3.6, 5.4) : v3(-.5, 2.4, 4.3));
      return { pos: tgt.clone().add(off), tgt, fov };
    }
    if(kind === "who"){
      const sp = headPos(arg, v3()); if(!sp) return compute("wide");
      const otherId = arg === ME ? (Object.values(actors).find(a => a.id !== ME && !a.follow && a.state !== "leaving") || Object.values(actors).find(a => a.id !== ME && a.state !== "leaving") || {}).id : ME;
      const op = otherId ? headPos(otherId, v3()) : null;
      const dir = op ? sp.clone().sub(op).setY(0).normalize() : v3(0, 0, 1); // from the listener towards the speaker
      const side = v3(dir.z, 0, -dir.x);
      const base = op || sp.clone().addScaledVector(dir, -1.6);
      const dist = portrait ? 1.6 : 1.3;
      const pos = base.clone().addScaledVector(dir, -dist).addScaledVector(side, portrait ? .4 : .75); pos.y = sp.y + .26;
      return { pos, tgt: sp.clone().add(v3(0, -.02, 0)), fov: portrait ? 50 : 36 };
    }
    return compute("follow");
  }
  function shot(kind = "wide", arg = null, dur = 1){
    shotKey = kind; shotArg = arg; const s = compute(kind, arg);
    if(!curS) curS = { pos: s.pos.clone(), tgt: s.tgt.clone(), fov: s.fov };
    from = { pos: curS.pos.clone(), tgt: curS.tgt.clone(), fov: curS.fov }; sT = 0; sDur = dur;
  }
  function resize(w, h){ vw = w; vh = h; aspect = w / Math.max(1, h); renderer.setSize(w, h, false); }
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- per frame ----------
  function step(a, dt){
    const p = a.p;
    if(a.path && a.path.length){
      const tgt = a.path[0]; tmp.set(tgt.x - p.position.x, 0, tgt.z - p.position.z); const d = tmp.length(), sp = 1.8 * dt;
      if(d <= sp){ p.position.set(tgt.x, 0, tgt.z); a.path.shift(); }
      else { tmp.multiplyScalar(1 / d); p.position.addScaledVector(tmp, sp); turn(p, Math.atan2(tmp.x, tmp.z), dt); }
      if(!a.path.length){ p.userData.anim = "idle"; if(a.state === "walking"){ a.state = "here"; const r = a.res; a.res = null; if(r) r(); } else if(a.state === "leaving"){ const r = a.res; a.res = null; if(r) r(); } }
    } else if(a.state === "here" && me){ turn(p, Math.atan2(me.position.x - p.position.x, me.position.z - p.position.z), dt); }
  }
  function turn(p, want, dt){ let dy = want - p.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); p.rotation.y += dy * Math.min(1, dt * 9); }
  function render(dt, t){
    const cv = renderer.domElement; const w = cv.clientWidth, h = cv.clientHeight; if(w !== vw || h !== vh) resize(w, h);
    // minister walking
    if(me && walk){
      const tg = walk.pts[0]; tmp.set(tg.x - me.position.x, 0, tg.z - me.position.z); const d = tmp.length(), sp = 3.0 * dt;
      if(d <= sp){ me.position.set(tg.x, 0, tg.z); walk.pts.shift(); if(!walk.pts.length){ const r = walk.res; walk = null; me.userData.anim = "idle"; me.rotation.y = Math.PI / 2; r(); } }
      else { tmp.multiplyScalar(1 / d); me.position.addScaledVector(tmp, sp); turn(me, Math.atan2(tmp.x, tmp.z), dt); }
    } else if(me && !walk){ const g = Object.values(actors).find(a => a.id !== ME && a.state === "here"); if(g) turn(me, Math.atan2(g.p.position.x - me.position.x, g.p.position.z - me.position.z), dt); }
    if(me){
      if(walk){ const lp = trail[trail.length - 1]; if(!lp || lp.distanceTo(me.position) > .12){ trail.push(me.position.clone()); if(trail.length > 120) trail.shift(); } }
      retinue.forEach((r, i) => {
        if(r.state !== "follow") return;
        let tgt = null;
        if(walk && trail.length > 2){ let need = 1.0 + i * .65, acc = 0; for(let k = trail.length - 1; k > 0; k--){ acc += trail[k].distanceTo(trail[k - 1]); if(acc >= need){ tgt = trail[k - 1]; break; } } }
        if(!tgt) tgt = retinueSpot(i, tmp2.clone());
        const d = r.p.position.distanceTo(tgt);
        if(d > .06){ const sp = Math.min(d, (walk ? 3.3 : 2.0) * dt); tmp.copy(tgt).sub(r.p.position).setY(0).normalize(); r.p.position.addScaledVector(tmp, sp); turn(r.p, Math.atan2(tmp.x, tmp.z), dt); r.p.userData.anim = "walk"; }
        else { r.p.userData.anim = "idle"; turn(r.p, walk ? r.p.rotation.y : me.rotation.y, dt); }
      });
    }
    for(const a of Object.values(actors)){ if(a.id !== ME && !a.follow) step(a, dt); animPerson(a.p, t, dt); const look = a.p.userData.lookAt; if(look){ look.getWorldPosition(tmp2); const yaw = Math.atan2(tmp2.x - a.p.position.x, tmp2.z - a.p.position.z); let d = yaw - a.p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); a.p.userData.head.rotation.y += Math.max(-1, Math.min(1, d)) * .8; } }
    // staff typing
    frus.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for(const s of staff){ if(!s.p.visible) continue; s.p.getWorldPosition(tmp); if(!frus.containsPoint(tmp)) continue; animPerson(s.p, t, dt); if(s.type){ const A = s.p.userData.arms, ph = s.p.userData.phase; A[0].el.rotation.x = -1.25 + Math.sin(t * 13 + ph) * .07; A[1].el.rotation.x = -1.25 + Math.sin(t * 11 + ph * 2) * .07; A[0].sh.rotation.x = -.7; A[1].sh.rotation.x = -.7; s.p.userData.head.rotation.x = .12; } }
    for(const p of board){ animPerson(p, t, dt); }
    for(const wk of walkers){ if(!wk.p.visible) continue; wk.p.position.x += wk.dir * wk.sp * dt; if(wk.p.position.x > XE - 2.5){ wk.dir = -1; } if(wk.p.position.x < -XE + 9){ wk.dir = 1; } turn(wk.p, wk.dir > 0 ? Math.PI / 2 : -Math.PI / 2, dt); animPerson(wk.p, t, dt); }
    animPerson(guard, t, dt);
    const showMarks = shotKey === "floor" || shotKey === "follow";
    for(const k in marks){ const s = marks[k]; s.visible = showMarks; s.position.y = 3.3 + Math.sin(t * 3) * .12; s.material.rotation = Math.sin(t * 2) * .08; }
    flags.forEach((f, i) => { f.rotation.z = Math.sin(t * 1.3 + i) * .03; });
    // camera
    if(first){ const s = compute(shotKey, shotArg); curS = { pos: s.pos, tgt: s.tgt, fov: s.fov }; from = { ...curS }; first = false; }
    const target = compute(shotKey, shotArg);
    const moving = sT < 1; sT = Math.min(1, sT + dt / (reduce ? .01 : sDur)); const e = ease(sT);
    if(moving){ curS = { pos: from.pos.clone().lerp(target.pos, e), tgt: from.tgt.clone().lerp(target.tgt, e), fov: from.fov + (target.fov - from.fov) * e }; }
    else { const k = Math.min(1, dt * (shotKey === "follow" ? 5 : 3)); curS.pos.lerp(target.pos, k); curS.tgt.lerp(target.tgt, k); curS.fov += (target.fov - curS.fov) * k; }
    bottomInset += (bottomTarget - bottomInset) * Math.min(1, dt * 7);
    camera.fov = curS.fov; camera.position.copy(curS.pos); camera.lookAt(curS.tgt);
    const shift = (bottomInset - topInset) / 2, fullH = h + 2 * Math.abs(shift);
    if(Math.abs(shift) > .5) camera.setViewOffset(w, fullH, 0, Math.abs(shift) + shift, w, h); else camera.clearViewOffset();
    camera.aspect = w / fullH; camera.updateProjectionMatrix();
    // screens refresh every 2 s
    if(t - lastPaint > 2){ lastPaint = t; paintScreens(t); }
    renderer.render(scene, camera);
  }
  let lastPaint = -9;

  // ---------- time of day and how many people are still at work ----------
  function setTOD(k){
    tod = ["day", "eve", "night"].includes(k) ? k : "day";
    const T = { day: [2.2, "#fff1dc", 1.05, 0], eve: [.9, "#ffb072", .62, 5], night: [0, "#9fb4ff", .3, 8] }[tod];
    sun.intensity = T[0]; sun.color.set(T[1]); hemi.intensity = T[2]; lampD.intensity = T[3] * .16;
    scene.background.set(tod === "night" ? "#0b1020" : tod === "eve" ? "#2a2436" : "#1a2230");
    paintPano();
  }
  function setOccupancy(f){ staff.forEach(s => { s.p.visible = s.stay < f; }); walkers.forEach(w => { w.p.visible = w.stay < f; }); }
  function setSeason(s){ season = s; paintPano(); }

  // ---------- wall screens ----------
  let D = { yil: 2027, oy: "Yanvar", gazna: 20, navbat: 3.1, qarzYaim: 25, taqchil: 0, usd: 12100, yUSD: 6.4, yUZS: 12.25, tayyor: 0, ovoz: 0, daromad: [0, 0], xarajat: [0, 0], slide: null };
  function setData(d){ Object.assign(D, d); paintScreens(performance.now() / 1000); }
  const PAY = ["Maktabgacha va maktab ta'limi vazirligi — ish haqi", "Sog'liqni saqlash vazirligi — dori-darmon", "Ijtimoiy himoya agentligi — nafaqalar", "Qashqadaryo viloyati — transfert", "Pensiya jamg'armasiga transfert", "Suv xo'jaligi vazirligi — nasoslar", "Transport vazirligi — yo'l ta'miri", "Hududlarga dotatsiya", "Tashqi qarz — foiz to'lovi", "Oliy ta'lim — stipendiya"];
  const head = (x, w, title, sub, col = "#1f5f8b") => { x.fillStyle = "#0e1622"; x.fillRect(0, 0, w, 720); x.fillStyle = col; x.fillRect(0, 0, w, 96); x.fillStyle = "#fff"; x.font = `800 46px ${FONT}`; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(title, 40, 50); if(sub){ x.font = `600 30px ${FONT}`; x.fillStyle = "#cfe0f0"; x.textAlign = "right"; x.fillText(sub, w - 40, 50); x.textAlign = "left"; } };
  function paintScreens(t){
    const r = rng(Math.floor(t / 2) + 7);
    for(const id in screens){
      const s = screens[id], x = s.x, w = 1280, h = 720;
      if(opts.paint && opts.paint(id, x, w, h, D)){ s.tex.needsUpdate = true; continue; }
      if(id === "gazna"){
        head(x, w, T("TO'LOVLAR NAVBATI"), T("G'azna qoldig'i: {0} trln", fmt1(D.gazna)), D.gazna < 5 ? "#a32b2b" : "#1f5f8b");
        PAY.slice(0, 7).forEach((p, i) => { const y = 140 + i * 78; x.fillStyle = i % 2 ? "#152233" : "#111b29"; x.fillRect(30, y - 30, w - 60, 70); x.fillStyle = "#e6eef6"; fitText(x, T(p), 50, y + 5, w - 480, 600, 30); x.font = `600 30px ${FONT}`; const st = (i + Math.floor(t / 2)) % 5; x.fillStyle = st === 0 ? "#e0952a" : st === 4 && D.gazna < 5 ? "#e74c3c" : "#2ecc71"; x.textAlign = "right"; x.fillText(T(st === 0 ? "kutilmoqda" : st === 4 && D.gazna < 5 ? "to'xtatildi" : "o'tkazildi"), w - 50, y + 5); x.fillStyle = "#9fb3c8"; x.fillText(T("{0} trln", fmt1(.2 + r() * 2.4)), w - 290, y + 5); x.textAlign = "left"; });
      } else if(id === "qarz"){
        head(x, w, T("DAVLAT QARZI · BOZOR"), `${D.oy} ${D.yil}`);
        const rows = [["Qarz / YaIM", fmt1(D.qarzYaim) + "%", D.qarzYaim > 35 ? "#e74c3c" : "#2ecc71"], ["Evrobond, $ (10 yil)", fmt1(D.yUSD + (r() - .5) * .06) + "%", "#e6eef6"], ["Evrobond, so'm (3 yil)", fmt1(D.yUZS + (r() - .5) * .08) + "%", "#e6eef6"], ["USD / UZS", fmt0(D.usd + (r() - .5) * 20), "#e6eef6"], ["Reyting (S&P / Fitch)", D.rey || "BB / BB", "#f1c40f"]];
        rows.forEach(([a, b, c], i) => { const y = 170 + i * 104; x.fillStyle = "#9fb3c8"; x.font = `600 36px ${FONT}`; x.fillText(T(a), 60, y); x.fillStyle = c; x.font = `800 54px ${FONT}`; x.textAlign = "right"; x.fillText(b, w - 60, y); x.textAlign = "left"; x.fillStyle = "#1d2b3c"; x.fillRect(60, y + 36, w - 120, 2); });
      } else if(id === "ochiq"){
        head(x, w, T("TASHABBUSLI BUDJET"), "openbudget.uz", "#1f7a4d");
        const reg = ["Toshkent sh.", "Samarqand", "Farg'ona", "Andijon", "Namangan", "Qashqadaryo", "Surxondaryo", "Buxoro", "Xorazm", "Navoiy", "Jizzax", "Sirdaryo", "Toshkent v.", "Qoraqalpog'iston"];
        reg.forEach((g, i) => { const y = 135 + i * 41, v = (.3 + rng(i + 3)() * .7) * (D.ovoz || .6); x.fillStyle = "#cfe0f0"; x.font = `600 26px ${FONT}`; x.fillText(T(g), 50, y + 6); x.fillStyle = "#1d2b3c"; x.fillRect(330, y - 10, 820, 24); x.fillStyle = "#2ecc71"; x.fillRect(330, y - 10, 820 * v, 24); });
      } else if(id === "kollegiya"){
        const sl = D.slide;
        x.fillStyle = "#f4f6f9"; x.fillRect(0, 0, w, h); x.fillStyle = "#18324a"; x.fillRect(0, 0, w, 120); x.fillStyle = "#d9b25c"; x.fillRect(0, 120, w, 8);
        x.fillStyle = "#fff"; x.font = `800 48px ${FONT}`; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(sl ? sl.title : T("KOLLEGIYA YIG'ILISHI"), 50, 62);
        const bars = sl ? sl.bars : [["Daromad (reja)", D.daromad[0], Math.max(1, D.daromad[0], D.daromad[1])], ["Daromad (amalda)", D.daromad[1], Math.max(1, D.daromad[0], D.daromad[1])], ["Xarajat (reja)", D.xarajat[0], Math.max(1, D.xarajat[0], D.xarajat[1])], ["Xarajat (amalda)", D.xarajat[1], Math.max(1, D.xarajat[0], D.xarajat[1])]];
        bars.forEach(([a, v, m], i) => { const y = 200 + i * 120; x.fillStyle = "#33465a"; x.font = `700 34px ${FONT}`; x.fillText(T(a), 50, y); x.fillStyle = "#dde3ea"; x.fillRect(50, y + 26, 1000, 40); x.fillStyle = i % 2 ? "#e0952a" : "#2f6fb0"; x.fillRect(50, y + 26, 1000 * Math.max(0, Math.min(1, v / m)), 40); x.fillStyle = "#18324a"; x.textAlign = "right"; x.fillText(T("{0} trln", fmt1(v)), w - 40, y + 46); x.textAlign = "left"; });
      } else if(id === "budjet"){
        x.fillStyle = "#fbfbf8"; x.fillRect(0, 0, w, h); x.strokeStyle = "#9aa3ad"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
        x.fillStyle = "#1d3a6b"; x.font = `800 52px ${FONT}`; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(T("{0}-YIL BUDJETI LOYIHASI", D.yil + 1), 50, 90);
        x.fillStyle = "#a32b2b"; x.font = `700 40px ${FONT}`; x.fillText(T("Oliy Majlisga: 15-oktyabrgacha"), 50, 170);
        x.fillStyle = "#dde3ea"; x.fillRect(50, 240, 1100, 60); x.fillStyle = D.tayyor >= 100 ? "#2ecc71" : "#2f6fb0"; x.fillRect(50, 240, 1100 * Math.min(1, D.tayyor / 100), 60);
        x.fillStyle = "#18324a"; x.font = `800 40px ${FONT}`; x.fillText(T("Tayyorlik: {0}%", Math.round(D.tayyor)), 50, 350);
        ["Vazirliklar so'rovlari", "Daromadlar prognozi", "Qarz limiti", "Budjetnoma matni"].forEach((s, i) => { const done = D.tayyor >= (i + 1) * 25; x.fillStyle = done ? "#1f7a4d" : "#5b6573"; x.font = `600 34px ${FONT}`; x.fillText((done ? "✓ " : "○ ") + T(s), 70, 430 + i * 62); });
      } else if(id === "soliq"){
        x.fillStyle = "#fbfbf8"; x.fillRect(0, 0, w, h); x.strokeStyle = "#9aa3ad"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
        x.fillStyle = "#1d3a6b"; x.font = `800 46px ${FONT}`; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(T("Daromadlar tarkibi"), 50, 80);
        const PT = [["QQS", 34, "#2f6fb0"], ["Foyda solig'i", 18, "#e0952a"], ["Jismoniy shaxslar", 14, "#1f7a4d"], ["Yer qa'ri", 16, "#8e5ea2"], ["Aksiz", 9, "#c0392b"], ["Boshqa", 9, "#7f8c8d"]];
        let a0 = -Math.PI / 2; PT.forEach(([n, v, c]) => { const a1 = a0 + v / 100 * Math.PI * 2; x.fillStyle = c; x.beginPath(); x.moveTo(330, 400); x.arc(330, 400, 230, a0, a1); x.fill(); a0 = a1; });
        PT.forEach(([n, v, c], i) => { x.fillStyle = c; x.fillRect(640, 200 + i * 70, 36, 36); x.fillStyle = "#18324a"; x.font = `600 34px ${FONT}`; x.fillText(`${T(n)} — ${v}%`, 700, 220 + i * 70); });
      }
      s.tex.needsUpdate = true;
    }
  }

  setTOD("day"); setOccupancy(1);
  return {
    scene, camera, rooms: ROOMS, render, resize, setTOD, setSeason, setOccupancy, setData,
    setBottomInset: px => { bottomTarget = px; }, setTopInset: px => { topInset = px; },
    setMe, setRetinue, placeMe, goTo, skipWalk, walking: () => !!walk, cur: () => cur, mark, clearMarks,
    enter, leaveGuests, has, anchor, talk, mood, lookAll, shot, shotKey: () => shotKey,
    fillBoard, clearBoard, labelPos: (id, out) => { const R = ROOMS[id]; return out.set(R.kind === "lobby" ? R.mx : R.door, 3.0, R.side * (R.kind === "lobby" ? 4 : ZC)); },
    meScreen: out => me ? out.copy(me.position).setY(1.9) : null
  };
}
// board-room chairs around the oval table: [x, z, facing]
const BOARD = (() => { const out = []; for(let i = 0; i < 6; i++){ const x = -9.3 + i * 1.12; out.push([x, -5.05, Math.PI]); out.push([x, -7.75, 0]); } out.push([-10.6, -6.4, Math.PI / 2]); out.push([-2.4, -6.4, -Math.PI / 2]); return out; })();
