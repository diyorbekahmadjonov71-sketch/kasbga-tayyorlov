// The hokim's home: dinner table with the family, guests come in through the door. Same interface as the office stage.
import { warm, rehearse } from "./isit.js";
import { THREE, Batcher, mat, rbox, box, cyl, sph, rng, ease } from "./kit.js";
import * as CARTOON from "./people.js";

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
/** where the face of a real model is (a.hp): it follows the head slowly, so that the camera does not nod with whoever is speaking */
export function faceOf(a, o, tmp){ o.joint("Head", tmp); tmp.y += .07 * (a.scale || 1); if(!a.hp || a.hp.distanceToSquared(tmp) > .04) a.hp = tmp.clone(); else a.hp.lerp(tmp, .05); return a.hp; }
function canvasTex(w, h, draw){ const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); if(draw) draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t; }

// seat = hips position on the floor plan + facing angle
export const HOME_SEATS = {
  hokim: { p: [-1.6, 0, .15], ry: Math.PI / 2 },
  turmush: { p: [-1.1, 0, -.62], ry: .1 },
  s1: { p: [-.55, 0, -.62], ry: 0 },
  s2: { p: [0, 0, -.62], ry: 0 },
  s3: { p: [.55, 0, -.62], ry: 0 },
  s4: { p: [1.1, 0, -.62], ry: -.1 },
  ona: { p: [1.6, 0, .15], ry: -Math.PI / 2 },
  mehmon: { p: [0, 0, 1.0], ry: -2.06 }
};
const DOOR = { out: v3(5.6, 0, 2.6), in: v3(3.8, 0, 2.6) };
const CHAIR_OFF = .06;

export function createHome(W, opts = {}){
  // the people: the hokim game passes its real models (hkodam.js) as opts.people; the minister's game keeps the cartoon people.js
  const { personSpec, makePerson, animPerson, setMood, setTalking } = opts.people || CARTOON, drawPeople = opts.people ? opts.people.drawPeople : null;
  const { renderer } = W;
  // opts.room: the realistic living room of the other games (shxona.js): the same floor plan, real furniture. Without it the old drawn room is built
  const room = opts.room || null, scene = room ? room.scene : new THREE.Scene(), camera = room ? room.camera : new THREE.PerspectiveCamera(40, 1, .05, 60);
  if(!room) scene.background = new THREE.Color("#141a22");
  const SEATS = room ? { ...HOME_SEATS, hokim: { p: [-1.62, 0, .15], ry: Math.PI / 2 }, turmush: { p: [-1.1, 0, -.66], ry: .1 }, s1: { p: [-.55, 0, -.66], ry: 0 }, s2: { p: [0, 0, -.66], ry: 0 }, s3: { p: [.62, 0, -.66], ry: 0 }, s4: { p: [1.18, 0, -.66], ry: -.06 }, ona: { p: [1.62, 0, .15], ry: -Math.PI / 2 }, mehmon: { p: [.05, 0, 1.12], ry: -2.2 } } : HOME_SEATS;
  let curStyle = "kv";
  const old = room ? null : drawnRoom();
  function drawnRoom(){
  const R = rng(91);
  // lights: evening home
  const hemi = new THREE.HemisphereLight("#ffeedd", "#4a3a30", .55); scene.add(hemi);
  const lamp = new THREE.PointLight("#ffd9a8", 22, 0, 2); lamp.position.set(0, 2.75, .2); lamp.castShadow = true; lamp.shadow.mapSize.set(opts.lowPower ? 512 : 1024, opts.lowPower ? 512 : 1024); lamp.shadow.bias = -.002; scene.add(lamp);
  const fill = new THREE.DirectionalLight("#c9d8ff", .45); fill.position.set(3, 4, 7); scene.add(fill);
  const tvGlow = new THREE.PointLight("#8fb8ff", 2.5, 0, 2); tvGlow.position.set(3.8, 1.2, -.6); scene.add(tvGlow);
  // textures
  const rugTex = canvasTex(512, 768, (x, w, h) => {
    x.fillStyle = "#8c1d24"; x.fillRect(0, 0, w, h); x.strokeStyle = "#e7c66b"; x.lineWidth = 10; x.strokeRect(18, 18, w - 36, h - 36); x.lineWidth = 4; x.strokeRect(46, 46, w - 92, h - 92);
    for(let yy = 90; yy < h - 60; yy += 70) for(let xx = 90; xx < w - 60; xx += 70){ x.save(); x.translate(xx, yy); x.rotate(Math.PI / 4); x.fillStyle = (xx + yy) % 140 ? "#1c2a4d" : "#e7c66b"; x.fillRect(-14, -14, 28, 28); x.restore(); }
  });
  const suzaniTex = canvasTex(512, 384, (x, w, h) => {
    x.fillStyle = "#f2e6cf"; x.fillRect(0, 0, w, h); x.strokeStyle = "#9b2a2a"; x.lineWidth = 8; x.strokeRect(10, 10, w - 20, h - 20);
    const flower = (cx, cy, r) => { x.fillStyle = "#b3262e"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = "#f2e6cf"; x.beginPath(); x.arc(cx, cy, r * .62, 0, 7); x.fill(); x.fillStyle = "#1f4a7a"; x.beginPath(); x.arc(cx, cy, r * .38, 0, 7); x.fill();
      x.fillStyle = "#2f6b3a"; for(let i = 0; i < 8; i++){ const a = i * Math.PI / 4; x.beginPath(); x.ellipse(cx + Math.cos(a) * r * 1.25, cy + Math.sin(a) * r * 1.25, r * .25, r * .12, a, 0, 7); x.fill(); } };
    flower(w / 2, h / 2, 70); flower(110, 100, 40); flower(w - 110, 100, 40); flower(110, h - 100, 40); flower(w - 110, h - 100, 40);
  });
  const nightTex = canvasTex(512, 384, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0d1530"); g.addColorStop(1, "#2a3760"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "#fff"; for(let i = 0; i < 40; i++) x.fillRect(R() * w, R() * h * .45, 2, 2);
    x.fillStyle = "#f3efd8"; x.beginPath(); x.arc(400, 70, 22, 0, 7); x.fill();
    for(let i = 0; i < 9; i++){ const bx = i * 60 - 10, bh = 60 + R() * 60; x.fillStyle = "#151b2b"; x.fillRect(bx, h - bh, 52, bh); x.fillStyle = "#ffcf7a"; if(R() < .8) x.fillRect(bx + 16, h - bh + 18, 14, 14); }
  });
  // evening view of the own yard: vine trellis, a tree, the gate
  const yardTex = canvasTex(512, 384, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1b2a4f"); g.addColorStop(.6, "#3d4f78"); g.addColorStop(1, "#2b3324"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "#fff"; for(let i = 0; i < 30; i++) x.fillRect(R() * w, R() * h * .35, 2, 2);
    x.fillStyle = "#26331d"; x.fillRect(0, h * .72, w, h * .28);
    x.fillStyle = "#1c2416"; x.beginPath(); x.arc(390, 170, 70, 0, 7); x.fill(); x.fillRect(383, 200, 14, 100);
    x.strokeStyle = "#6b4a2a"; x.lineWidth = 6; for(const px of [60, 200]) { x.beginPath(); x.moveTo(px, h * .72); x.lineTo(px, 150); x.stroke(); } x.beginPath(); x.moveTo(40, 150); x.lineTo(230, 150); x.stroke();
    x.fillStyle = "#2f5a24"; for(let i = 0; i < 26; i++){ x.beginPath(); x.arc(50 + R() * 180, 140 + R() * 26, 10 + R() * 8, 0, 7); x.fill(); }
    x.fillStyle = "#ffcf7a"; x.fillRect(300, 250, 60, 40); x.fillStyle = "#c9b28a"; x.fillRect(0, h * .72 - 20, w, 10);
  });
  const tvTex = canvasTex(512, 288, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#1f6fb5"); g.addColorStop(1, "#0f3d6e"); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = "#ffd54a"; x.beginPath(); x.arc(140, 150, 60, 0, 7); x.fill(); x.fillStyle = "#fff"; x.font = "700 40px Rubik, sans-serif"; x.fillText("Futbol: 2-1", 230, 160); });
  const M = {
    floor: new THREE.MeshStandardMaterial({ color: "#7a5236", roughness: .6 }), wall: new THREE.MeshStandardMaterial({ color: "#efe4d2", roughness: .95 }), wall2: new THREE.MeshStandardMaterial({ color: "#e6d8c1", roughness: .95 }), wood: mat("#6b3f24", { r: .45 }), woodD: mat("#3e2416", { r: .5 }),
    cloth: mat("#f6f1e6", { r: .9 }), chair: mat("#7a4a2c", { r: .5 }), cushion: mat("#9b2a2a", { r: .9 }), sofa: mat("#3f5f7a", { r: .9 }), gold: mat("#c99a3b", { r: .3, m: .8 }), black: mat("#16181c", { r: .4 }),
    plate: mat("#f7f8fb", { r: .3 }), rice: mat("#e8b864", { r: .8 }), carrot: mat("#e07a2f", { r: .8 }), meat: mat("#7a4a2c", { r: .8 }), non: mat("#c98a4a", { r: .8 }), nonC: mat("#e8c48a", { r: .8 }),
    green: mat("#4f8d3a", { r: .8 }), red: mat("#c0392b", { r: .7 }), tea: mat("#1e4fa8", { r: .3 })
  };
  const st = new Batcher();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 9), M.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, .8); floor.receiveShadow = true; scene.add(floor);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.2), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.rotation.z = Math.PI / 2; rug.position.set(0, .006, .2); rug.receiveShadow = true; scene.add(rug);
  st.add(box(10, 3.4, .2), M.wall, 0, 1.7, -3.3); st.add(box(10, .9, .05), M.wood, 0, .45, -3.18);
  st.add(box(.2, 3.4, 9), M.wall2, -4.9, 1.7, .8); st.add(box(.2, 3.4, 9), M.wall2, 4.9, 1.7, .8);
  // window on the back wall
  const plainG = new THREE.Group(); scene.add(plainG); const pb = new Batcher();
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.25), new THREE.MeshBasicMaterial({ map: nightTex })); win.position.set(-2.2, 1.85, -3.18); plainG.add(win);
  // home style: the old flat, the renovated flat, or the house with a yard
  const STYLE = { yotoq: ["#cfd6c8", "#c3ccbc", "#7d8378", nightTex], kv: ["#ddd0b8", "#d2c3a8", "#6e4a31", nightTex], kvr: ["#f6f0e6", "#ece4d6", "#9a6a43", nightTex], hovli: ["#f2e7d3", "#e9dbc1", "#7a5236", yardTex], villa: ["#f4ecdc", "#efe5d2", "#efebe4", yardTex] };
  function setStyle(k){ curStyle = k; const st0 = STYLE[k] || STYLE.kv; M.wall.color.set(st0[0]); M.wall2.color.set(st0[1]); M.floor.color.set(st0[2]); win.material.map = st0[3]; win.material.needsUpdate = true;
    const v = k === "villa", dm = k === "yotoq"; lux.visible = v; plainG.visible = !v; dorm.visible = dm; suz.visible = !dm; rug.visible = !dm; lamp.intensity = v ? 30 : 22; hemi.intensity = v ? .7 : .55; M.chair.color.set(v ? "#3a2418" : "#7a4a2c"); M.cushion.color.set(v ? "#7a1f2b" : "#9b2a2a"); M.sofa.color.set(v ? "#b8925a" : "#3f5f7a"); }
  pb.add(box(1.8, .1, .1), M.cloth, -2.2, 2.52, -3.15); pb.add(box(1.8, .1, .12), M.cloth, -2.2, 1.18, -3.13); pb.add(box(.1, 1.35, .1), M.cloth, -3.07, 1.85, -3.15); pb.add(box(.1, 1.35, .1), M.cloth, -1.33, 1.85, -3.15); pb.add(box(.06, 1.25, .05), M.cloth, -2.2, 1.85, -3.15);
  for(const s of [-1, 1]) for(let k = 0; k < 3; k++) pb.add(cyl(.07, .07, 2.6, 8), k % 2 ? M.cushion : mat("#b3262e"), -2.2 + s * (1.0 + k * .08), 1.5, -3.08);
  // suzani on the wall
  const suz = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.65), new THREE.MeshStandardMaterial({ map: suzaniTex, roughness: .95 })); suz.position.set(1.4, 1.95, -3.18); plainG.add(suz);
  // TV on the right wall + cabinet
  st.add(rbox(.5, .55, 1.9, .02), M.woodD, 4.55, .28, -.6); const tv = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .85), new THREE.MeshBasicMaterial({ map: tvTex })); tv.position.set(4.73, 1.4, -.6); tv.rotation.y = -Math.PI / 2; scene.add(tv);
  st.add(rbox(.05, .95, 1.6, .02), M.black, 4.77, 1.4, -.6);
  // sofa on the left wall
  pb.add(rbox(.9, .42, 2.4, .08), M.sofa, -4.3, .3, 1.6); pb.add(rbox(.25, .7, 2.4, .08), M.sofa, -4.68, .62, 1.6); for(const z of [.45, 2.75]) pb.add(rbox(.9, .55, .22, .08), M.sofa, -4.3, .42, z);
  // door
  st.add(box(.14, 2.3, .14), M.woodD, 4.86, 1.15, 2.05); st.add(box(.14, 2.3, .14), M.woodD, 4.86, 1.15, 3.15); st.add(box(.14, .14, 1.24), M.woodD, 4.86, 2.33, 2.6);
  const doorPivot = new THREE.Group(); doorPivot.position.set(4.82, 0, 2.12); scene.add(doorPivot);
  { const leaf = new THREE.Mesh(rbox(.06, 2.22, .96, .02), M.wood); leaf.position.set(0, 1.11, .48); leaf.castShadow = true; doorPivot.add(leaf); }
  // table + dasturxon
  st.add(rbox(2.7, .06, 1.25, .02), M.wood, 0, .74, .15); st.add(rbox(2.72, .012, 1.27, .01), M.cloth, 0, .775, .15);
  for(const [x, z] of [[-1.2, -.35], [1.2, -.35], [-1.2, .65], [1.2, .65]]) st.add(cyl(.04, .04, .72, 10), M.woodD, x, .36, z);
  // plov in the middle
  st.add(cyl(.32, .26, .05, 28), M.plate, 0, .8, .15); st.add(sph(.25, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.rice, 0, .82, .15, 0, 1, .35, 1);
  for(let i = 0; i < 9; i++){ const a = i * .7; st.add(box(.05, .02, .02), M.carrot, Math.cos(a) * .12, .89, .15 + Math.sin(a) * .12, a); }
  st.add(rbox(.1, .05, .08, .02), M.meat, .02, .9, .15); st.add(rbox(.08, .05, .07, .02), M.meat, -.06, .9, .19);
  // non breads, salads, tea
  for(const [x, z] of [[-.85, .0], [.85, .05], [.5, .55]]){ st.add(cyl(.13, .13, .03, 18), M.non, x, .795, z); st.add(cyl(.07, .07, .032, 14), M.nonC, x, .797, z); }
  for(const [x, z, c] of [[-.45, -.15, M.green], [.45, -.12, M.red], [-.45, .5, M.green]]){ st.add(cyl(.11, .08, .06, 16), M.plate, x, .81, z); st.add(sph(.08, 10, 6), c, x, .83, z, 0, 1, .4, 1); }
  st.add(sph(.08, 12, 8), M.tea, .95, .84, .45, 0, 1, .8, 1); for(const [x, z] of [[-1.2, .15], [-1.05, -.25], [-.5, -.25], [.05, -.25], [.55, -.25], [1.05, -.25], [1.2, .15]]) st.add(cyl(.035, .024, .04, 12), M.tea, x * .95, .8, z);
  // chandelier
  pb.add(cyl(.02, .02, .5, 6), M.gold, 0, 3.05, .2); pb.add(cyl(.32, .2, .14, 20), M.gold, 0, 2.78, .2);
  const glow = new THREE.Mesh(sph(.16, 14, 10), new THREE.MeshBasicMaterial({ color: "#fff1cf" })); glow.position.set(0, 2.7, .2); plainG.add(glow);
  // chairs
  for(const [n, S] of Object.entries(HOME_SEATS)){
    if(n === "mehmon") continue;
    const g = new THREE.Group(); g.position.set(S.p[0], 0, S.p[2]); g.rotation.y = S.ry; const b = new Batcher();
    b.add(rbox(.5, .08, .48, .03), M.chair, 0, .4, -CHAIR_OFF); b.add(rbox(.46, .04, .42, .03), M.cushion, 0, .45, -CHAIR_OFF); b.add(rbox(.5, .6, .06, .03), M.chair, 0, .74, -.3);
    for(const [x, z] of [[-.2, .14], [.2, .14], [-.2, -.26], [.2, -.26]]) b.add(cyl(.02, .02, .4, 6), M.woodD, x, .2, z);
    b.build(g); scene.add(g);
  }
  // mehmon stool
  st.add(cyl(.24, .22, .45, 16), M.sofa, 0, .22, 1.05);
  // plants
  { const b = new Batcher(); for(const [x, z] of [[-4.3, -2.8], [3.9, -2.8]]){ b.add(cyl(.18, .14, .4, 12), mat("#c56e45"), x, .2, z); for(let i = 0; i < 7; i++){ const a = i * 2.4; b.add(sph(.17, 8, 6), i % 2 ? mat("#3f7d3a") : mat("#4f9446"), x + Math.cos(a) * .12, .65 + (i % 3) * .18, z + Math.sin(a) * .12); } } b.build(scene); }
  st.build(scene); pb.build(plainG);
  const lux = buildVilla(); lux.visible = false; scene.add(lux);
  // an officers' dormitory room at a remote post: a metal bunk bed, lockers, a notice board
  const dorm = new THREE.Group(); dorm.visible = false; scene.add(dorm);
  { const db = new Batcher(), steel = mat("#5d666e", { r: .4, m: .6 }), blanket = mat("#56604a", { r: .95 }), sheet = mat("#eef0ea", { r: .9 }), locker = mat("#7d8a74", { r: .5, m: .3 }), board = mat("#b98f5a", { r: .9 }), paper = mat("#f4f1e8", { r: .9 });
    for(const x of [.4, 2.6]) for(const z of [-3.05, -2.25]) db.add(cyl(.03, .03, 1.9, 8), steel, x, .95, z);
    for(const y of [.42, 1.42]){ db.add(box(2.3, .05, .05), steel, 1.5, y, -3.05); db.add(box(2.3, .05, .05), steel, 1.5, y, -2.25); db.add(rbox(2.1, .14, .76, .04), sheet, 1.5, y + .1, -2.65); db.add(rbox(1.5, .06, .8, .03), blanket, 1.82, y + .19, -2.65); db.add(rbox(.42, .1, .6, .04), sheet, .72, y + .22, -2.65); }
    for(let k = 0; k < 4; k++) db.add(box(.04, .04, .8), steel, 2.62, .25 + k * .38, -2.65);
    for(const x of [3.45, 4.1]){ db.add(rbox(.62, 1.9, .5, .02), locker, x, .95, -2.95); db.add(box(.04, .22, .02), steel, x + .2, 1.05, -2.69); for(let k = 0; k < 3; k++) db.add(box(.36, .02, .01), mat("#3d443a"), x, 1.7 - k * .05, -2.695); }
    db.add(box(1.1, .8, .04), board, -.45, 1.9, -3.16); for(const [x, y] of [[-.72, 2.08], [-.25, 2.05], [-.55, 1.7], [-.15, 1.72]]) db.add(box(.3, .36, .01), paper, x, y, -3.13);
    db.build(dorm); }
  scene.traverse(o => { if(o.isMesh){ o.receiveShadow = true; o.castShadow = true; } }); floor.castShadow = false; rug.castShadow = false;
  // the minister's villa: marble floor, a glass wall to the lit garden and pool, columns, a crystal chandelier, a fireplace and a painting
  function buildVilla(){
    const g = new THREE.Group(), b = new Batcher(), r = rng(57);
    const marble = canvasTex(512, 512, (x, w, h) => { x.fillStyle = "#efebe4"; x.fillRect(0, 0, w, h); for(let i = 0; i < 26; i++){ x.strokeStyle = `rgba(120,115,110,${.08 + r() * .14})`; x.lineWidth = .6 + r() * 1.8; x.beginPath(); let px = r() * w, py = r() * h; x.moveTo(px, py); for(let k = 0; k < 7; k++){ px += (r() - .3) * 90; py += (r() - .5) * 70; x.lineTo(px, py); } x.stroke(); } x.strokeStyle = "rgba(160,150,135,.6)"; x.lineWidth = 2; x.strokeRect(0, 0, w, h); });
    marble.wrapS = marble.wrapT = THREE.RepeatWrapping; marble.repeat.set(5, 4.5);
    const mf = new THREE.Mesh(new THREE.PlaneGeometry(10, 9), new THREE.MeshStandardMaterial({ map: marble, roughness: .18, metalness: .05 })); mf.rotation.x = -Math.PI / 2; mf.position.set(0, .003, .8); mf.receiveShadow = true; g.add(mf);
    const garden = canvasTex(1024, 560, (x, w, h) => {
      const sky = x.createLinearGradient(0, 0, 0, h * .55); sky.addColorStop(0, "#0e1838"); sky.addColorStop(1, "#40507e"); x.fillStyle = sky; x.fillRect(0, 0, w, h);
      x.fillStyle = "#fff"; for(let i = 0; i < 50; i++) x.fillRect(r() * w, r() * h * .3, 2, 2);
      x.fillStyle = "#121a2c"; for(let i = 0; i < 12; i++){ const bx = r() * w, bh = 30 + r() * 50; x.beginPath(); x.ellipse(bx, h * .5, 60 + r() * 50, bh, 0, Math.PI, 0); x.fill(); }
      x.fillStyle = "#1f3320"; x.fillRect(0, h * .5, w, h * .5);
      for(const cx of [90, 300, 720, 930]){ x.fillStyle = "#0f1d12"; x.beginPath(); x.ellipse(cx, h * .38, 22, 120, 0, 0, 7); x.fill(); }
      const pg = x.createLinearGradient(0, h * .66, 0, h * .92); pg.addColorStop(0, "#38d1e0"); pg.addColorStop(1, "#0f7d9a"); x.fillStyle = "#d9cfbd"; x.fillRect(250, h * .63, 524, h * .32); x.fillStyle = pg; x.fillRect(268, h * .66, 488, h * .26);
      x.strokeStyle = "rgba(255,255,255,.45)"; x.lineWidth = 2; for(let i = 0; i < 9; i++){ x.beginPath(); const yy = h * .7 + i * 12; x.moveTo(280, yy); for(let xx = 280; xx < 750; xx += 30) x.lineTo(xx + 15, yy + (r() - .5) * 5); x.stroke(); }
      for(const lx of [200, 420, 600, 820]){ x.fillStyle = "#2a2a2a"; x.fillRect(lx - 3, h * .5, 6, 60); const lg = x.createRadialGradient(lx, h * .5, 2, lx, h * .5, 40); lg.addColorStop(0, "rgba(255,220,150,1)"); lg.addColorStop(1, "rgba(255,220,150,0)"); x.fillStyle = lg; x.fillRect(lx - 40, h * .5 - 40, 80, 80); }
      x.fillStyle = "#e7dfcf"; x.fillRect(0, h * .95, w, h * .05);
    });
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.75), new THREE.MeshBasicMaterial({ map: garden })); glass.position.set(-1.7, 1.55, -3.185); g.add(glass);
    const gold = M.gold, cream = mat("#f7f1e3", { r: .5 }), stone = mat("#e9e2d4", { r: .35 }), frameM = mat("#2b2b2b", { r: .4, m: .6 });
    for(let k = 0; k <= 4; k++) b.add(box(.07, 2.8, .07), frameM, -4 + k * 1.15, 1.55, -3.15);
    b.add(box(4.75, .08, .09), frameM, -1.7, 2.93, -3.15); b.add(box(4.75, .08, .09), frameM, -1.7, .17, -3.15);
    for(const [x, z] of [[-4.45, -2.9], [1.05, -2.9], [4.45, -2.9]]){ b.add(cyl(.2, .2, 2.9, 20), cream, x, 1.6, z); b.add(box(.55, .18, .55), stone, x, .09, z); b.add(box(.55, .14, .55), gold, x, 3.12, z); b.add(cyl(.27, .2, .18, 20), gold, x, 2.98, z); for(let k = 0; k < 8; k++){ const a = k / 8 * Math.PI * 2; b.add(box(.03, 2.6, .03), mat("#ece4d2", { r: .5 }), x + Math.cos(a) * .2, 1.6, z + Math.sin(a) * .2); } }
    b.add(box(10, .22, .3), cream, 0, 3.3, -3.15); b.add(box(10, .04, .06), gold, 0, 3.17, -3.03); b.add(box(.06, .04, 9), gold, -4.77, 3.17, .8); b.add(box(.06, .04, 9), gold, 4.77, 3.17, .8);
    b.add(box(1.9, 1.15, .45), stone, 2.9, .58, -3.0); b.add(box(2.1, .1, .55), stone, 2.9, 1.2, -2.98); b.add(box(1.1, .75, .1), mat("#1a1412"), 2.9, .46, -2.76);
    const fire = new THREE.Mesh(new THREE.PlaneGeometry(.8, .4), new THREE.MeshBasicMaterial({ color: "#ffb347", toneMapped: false, transparent: true, opacity: .9 })); fire.position.set(2.9, .32, -2.7); g.add(fire); g.userData.fire = fire;
    const paint = canvasTex(512, 340, (x, w, h) => { const sk = x.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, "#e9b77a"); sk.addColorStop(.6, "#f3dcb0"); sk.addColorStop(1, "#7a8f5a"); x.fillStyle = sk; x.fillRect(0, 0, w, h); x.fillStyle = "#8a9ab0"; x.beginPath(); x.moveTo(0, h * .62); for(let i = 0; i <= 8; i++) x.lineTo(i * w / 8, h * (.38 + r() * .2)); x.lineTo(w, h * .62); x.fill(); for(const [cx, rr] of [[180, 34], [300, 46], [400, 30]]){ x.fillStyle = "#c9a36a"; x.fillRect(cx - rr, h * .58, rr * 2, h * .2); x.fillStyle = "#3b6b8f"; x.beginPath(); x.arc(cx, h * .58, rr, Math.PI, 0); x.fill(); } x.fillStyle = "#c9a36a"; x.fillRect(120, h * .45, 14, h * .33); x.fillRect(440, h * .45, 14, h * .33); x.fillStyle = "#4f6b37"; x.fillRect(0, h * .78, w, h * .22); });
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.12), new THREE.MeshStandardMaterial({ map: paint, roughness: .7 })); pm.position.set(2.9, 2.2, -3.17); g.add(pm);
    b.add(box(1.9, .1, .05), gold, 2.9, 2.81, -3.16); b.add(box(1.9, .1, .05), gold, 2.9, 1.59, -3.16); b.add(box(.1, 1.32, .05), gold, 1.95, 2.2, -3.16); b.add(box(.1, 1.32, .05), gold, 3.85, 2.2, -3.16);
    const vaseM = mat("#1f4a7a", { r: .2, m: .2 });
    for(const x of [-3.95, .55]){ b.add(box(.36, .9, .36), stone, x, .45, -2.75); b.add(cyl(.12, .16, .5, 16), vaseM, x, 1.15, -2.75); b.add(cyl(.07, .12, .14, 16), vaseM, x, 1.47, -2.75); b.add(cyl(.17, .12, .06, 16), gold, x, .93, -2.75); }
    const crystal = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#fff3d6", emissiveIntensity: .5, roughness: .05, metalness: .1, transparent: true, opacity: .85 });
    b.add(cyl(.015, .015, .45, 6), gold, 0, 3.12, .2);
    for(const [rr, y, n] of [[.62, 2.86, 18], [.44, 2.66, 14], [.26, 2.48, 10]]){ b.add(new THREE.TorusGeometry(rr, .014, 6, 36).rotateX(Math.PI / 2), gold, 0, y, .2); for(let k = 0; k < n; k++){ const a = k / n * Math.PI * 2; b.add(new THREE.OctahedronGeometry(.045), crystal, Math.cos(a) * rr, y - .1, .2 + Math.sin(a) * rr, 0, 1, 1.7, 1); b.add(new THREE.OctahedronGeometry(.03), crystal, Math.cos(a) * rr, y - .22, .2 + Math.sin(a) * rr, 0, 1, 1.6, 1); } }
    for(const [rr, y] of [[.62, 2.86], [.44, 2.66]]) for(let k = 0; k < 4; k++){ const a = k / 4 * Math.PI * 2 + .4; b.add(cyl(.008, .008, 3.12 - y, 4), gold, Math.cos(a) * rr * .5, (3.12 + y) / 2, .2 + Math.sin(a) * rr * .5); }
    const glow2 = new THREE.Mesh(sph(.2, 14, 10), new THREE.MeshBasicMaterial({ color: "#fff6dc" })); glow2.position.set(0, 2.62, .2); g.add(glow2);
    const leather = mat("#e8dcc6", { r: .55 }); b.add(rbox(.95, .42, 2.6, .1), leather, -4.25, .3, 1.6); b.add(rbox(.28, .78, 2.6, .1), leather, -4.65, .66, 1.6); for(const z of [.3, 2.9]) b.add(rbox(.95, .6, .24, .1), leather, -4.25, .44, z);
    b.add(rbox(.8, .06, 1.3, .03), mat("#2b2320", { r: .25 }), -3.2, .42, 1.6); b.add(box(.7, .36, 1.2), gold, -3.2, .2, 1.6);
    b.build(g); g.traverse(o => { if(o.isMesh){ o.receiveShadow = true; o.castShadow = o !== mf && o !== glass; } });
    return g;
  }
  return { setStyle, doorPivot, tvGlow, lux };
  }
  // the renovated flat and the house have lighter walls than the old flat
  const setStyle = k => { if(old) return old.setStyle(k); curStyle = k; room.wall.color.set({ kv: "#efe3cf", kvr: "#ffffff", hovli: "#fff4e2" }[k] || "#ffffff"); };
  const doorPivot = room ? room.door : old.doorPivot, blackM = mat("#16181c", { r: .4 });
  // the tablet on the table for video calls (the son in the USA joins the family dinner)
  const tabTex = canvasTex(512, 352); const tab = new THREE.Group(); tab.position.set(-.55, room ? .768 : .79, room ? -.1 : -.28); tab.rotation.y = .12; tab.visible = false; scene.add(tab);
  { const b = new Batcher(); b.add(rbox(.36, .25, .018, .012), blackM, 0, .15, 0); b.add(box(.05, .12, .03), blackM, 0, .05, -.06); b.add(box(.14, .01, .12), blackM, 0, .005, -.05); b.build(tab);
    tab.children.forEach(m => { m.rotation.x = -.18; }); const scr = new THREE.Mesh(new THREE.PlaneGeometry(.33, .225), new THREE.MeshBasicMaterial({ map: tabTex, toneMapped: false })); scr.position.set(0, .152, .011); scr.rotation.x = -.18; tab.add(scr); }
  const tabTop = new THREE.Object3D(); tabTop.position.set(0, .33, 0); tab.add(tabTop);
  function tvCall(url, name, where){
    const x = tabTex.userData.x, w = 512, h = 352; const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2a3b52"); g.addColorStop(1, "#141c28"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const done = () => { x.fillStyle = "rgba(0,0,0,.55)"; x.fillRect(0, h - 54, w, 54); x.fillStyle = "#fff"; x.font = "700 26px Rubik, Inter, sans-serif"; x.textBaseline = "middle"; x.fillText(name, 18, h - 27); x.font = "500 20px Rubik, Inter, sans-serif"; x.fillStyle = "#b9d4f0"; x.textAlign = "right"; x.fillText(where || "", w - 18, h - 27); x.textAlign = "left";
      x.fillStyle = "#e74c3c"; x.beginPath(); x.arc(w - 30, 28, 9, 0, 7); x.fill(); x.fillStyle = "#3a4a5e"; x.fillRect(w - 128, 48, 104, 72); x.strokeStyle = "#fff"; x.lineWidth = 2; x.strokeRect(w - 128, 48, 104, 72); tabTex.needsUpdate = true; };
    if(url){ const im = new Image(); im.onload = () => { const s0 = Math.min(w / im.width, (h - 54) / im.height) * 1.15; x.drawImage(im, (w - im.width * s0) / 2, (h - 54 - im.height * s0) / 2 + 10, im.width * s0, im.height * s0); done(); }; im.src = url; } else done();
    tabTex.needsUpdate = true;
  }

  // ---------- actors ----------
  // how tall a grown person is here (the drawn furniture is larger than life); no hard shadows of noses and hair on the faces
  const BIG = { H: room ? 1.72 : 1.84, floor: 0, shade: false };
  const actors = {};
  const tmp = v3(0, 0, 0), tmp2 = v3(0, 0, 0);
  function seatPos(a){ const S = SEATS[a.seat]; const s = a.scale || 1; a.p.position.set(S.p[0], Math.max(0, .5 - .5 * s) - (room && a.seat === "mehmon" ? .07 : 0), S.p[2]); a.p.rotation.y = S.ry; a.p.userData.pose = "sit"; a.p.userData.anim = "idle"; a.state = "seated"; }
  function make(id, spec, scale = 1){ const p = makePerson(personSpec(spec.seed || 1, spec), "calm"); p.scale.setScalar(scale); if(drawPeople && scale < 1) p.userData.ks = 1; /* the real models: the size of a child is this scale alone */ scene.add(p); return { id, p, seat: null, state: "idle", path: null, res: null, scale }; }
  function setActor(id, spec, seat, scale = 1){ if(actors[id]){ scene.remove(actors[id].p); delete actors[id]; } const a = make(id, spec, scale); actors[id] = a; a.seat = seat; seatPos(a); return a; }
  // someone who does not sit down with the hokim (stands by the door)
  function setStanding(id, spec, x, z, fx, fz, scale = 1){ if(actors[id]){ scene.remove(actors[id].p); delete actors[id]; } const a = make(id, spec, scale); actors[id] = a; a.seat = "stand"; a.state = "seated"; a.p.position.set(x, 0, z); a.p.rotation.y = Math.atan2(fx - x, fz - z); a.p.userData.pose = "stand"; a.p.userData.anim = "idle"; return a; }
  function clear(keep = []){ for(const id in actors) if(!keep.includes(id)){ scene.remove(actors[id].p); delete actors[id]; } }
  function freeSeat(){ return ["mehmon", "s4", "s3"].find(s => !Object.values(actors).some(a => a.seat === s && a.state !== "leaving")) || "mehmon"; }
  // route from the door to a seat (back-row seats go round the right end of the table)
  function route(seat){
    const S = SEATS[seat]; const back = S.p[2] < 0;
    const stand = back ? v3(S.p[0], 0, -1.2) : v3(S.p[0] + Math.sin(S.ry) * -.55, 0, S.p[2] + Math.cos(S.ry) * -.55 + .5);
    return back ? [DOOR.in.clone(), v3(2.6, 0, 1.6), v3(2.5, 0, -1.25), stand] : [DOOR.in.clone(), v3(2.2, 0, 2.2), stand];
  }
  function enter(id, spec, seat, scale = 1){
    if(actors[id] && actors[id].state !== "leaving") return Promise.resolve();
    seat = seat && !Object.values(actors).some(a => a.seat === seat && a.state !== "leaving") ? seat : freeSeat();
    const a = make(id, spec, scale); actors[id] = a; a.seat = seat; a.state = "walking";
    a.p.position.copy(DOOR.out); a.p.userData.anim = "walk"; a.p.userData.pose = "stand";
    a.path = route(seat);
    return new Promise(r => { a.res = r; });
  }
  function leave(id){
    const a = actors[id]; if(!a || a.state === "leaving") return Promise.resolve();
    const r0 = route(a.seat || "mehmon"); const wasSeated = a.state === "seated";
    a.state = "leaving"; a.p.userData.pose = "stand"; a.p.userData.anim = "walk"; a.p.userData.lookAt = null; setTalking(a.p, false); a.p.position.y = 0;
    if(wasSeated){ const st = r0[r0.length - 1]; a.p.position.set(st.x, 0, st.z); }
    a.path = [...r0.slice(1, -1).reverse(), DOOR.in.clone(), DOOR.out.clone()];
    return new Promise(r => { a.res = () => { scene.remove(a.p); if(actors[id] === a) delete actors[id]; r(); }; });
  }
  function step(dt, t){
    let near = false;
    for(const a of Object.values(actors)){
      const p = a.p;
      if(a.path && a.path.length){
        const tg = a.path[0]; tmp.set(tg.x - p.position.x, 0, tg.z - p.position.z); const d = tmp.length(), sp = 1.6 * dt;
        if(d <= sp){ p.position.set(tg.x, 0, tg.z); a.path.shift(); } else { tmp.multiplyScalar(1 / d); p.position.addScaledVector(tmp, sp); const want = Math.atan2(tmp.x, tmp.z); let dy = want - p.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); p.rotation.y += dy * Math.min(1, dt * 10); }
        if(!a.path.length){ if(a.state === "walking") seatPos(a); const r = a.res; a.res = null; if(r) r(); }
      }
      if(p.position.x > 3.4) near = true;
      animPerson(p, t, dt);
      const look = p.userData.lookAt;
      if(look && a.state === "seated"){ look.getWorldPosition(tmp2); const yaw = Math.atan2(tmp2.x - p.position.x, tmp2.z - p.position.z); let d = yaw - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.userData.head.rotation.y += Math.max(-1, Math.min(1, d)) * .85; }
    }
    doorPivot.rotation.y += ((near ? -1.3 : 0) - doorPivot.rotation.y) * Math.min(1, dt * 5);
  }
  function anchor(id, out){ if(id === "tab"){ tab.updateMatrixWorld(true); return tabTop.getWorldPosition(out); } const a = actors[id]; if(!a) return null; a.p.updateMatrixWorld(true); return a.p.userData.top.getWorldPosition(out); }
  const HP = v3();
  function headPos(id, out){ const a = actors[id]; if(!a) return null; const o = a.p.userData.hk && a.p.userData.hk.o; if(o){ faceOf(a, o, HP); return out.copy(a.hp); }
    a.p.updateMatrixWorld(true); a.p.userData.top.getWorldPosition(out); out.y -= .4 * a.scale; return out; }
  const talk = (id, on) => { const a = actors[id]; if(a) setTalking(a.p, on); };
  const mood = (id, m) => { const a = actors[id]; if(a) setMood(a.p, m === "sad" ? "worried" : m || "calm"); };
  function lookAll(id){ const src = id === "tab" ? tabTop : actors[id] ? actors[id].p.userData.top : null; for(const a of Object.values(actors)) a.p.userData.lookAt = a.id === id ? (id === "hokim" ? null : actors.hokim ? actors.hokim.p.userData.top : null) : src; }
  // ---------- camera ----------
  let aspect = 1, bottomInset = 0, bottomTarget = 0, topInset = 0, topTarget = 0, vw = 1, vh = 1, shotKey = "wide", shotArg = null, cur = null, from = null, sT = 1, sDur = 1, mainGuest = null;
  function compute(kind, arg){
    const portrait = aspect < 1, fov = portrait ? 54 : 40, tn = Math.tan(fov * Math.PI / 360);
    if(kind === "tab"){ tab.updateMatrixWorld(true); const tp = tabTop.getWorldPosition(v3()); tp.y -= .14; return { pos: v3(tp.x + .55, tp.y + .42, tp.z + (portrait ? 2.1 : 1.65)), tgt: v3(tp.x - .15, tp.y - .05, tp.z), fov: portrait ? 50 : 42 }; }
    if(kind === "who" && arg && actors[arg]){
      const sp = headPos(arg, v3()); const lid = arg === "hokim" ? (Object.values(actors).find(a => a.seat === "mehmon") || Object.values(actors).find(a => a.seat === "turmush") || { id: null }).id : "hokim"; const lp = lid && actors[lid] ? headPos(lid, v3()) : null;
      if(sp && lp){
        // camera from the open front of the room, turned toward the speaker's face
        const ry = actors[arg].p.rotation.y; const face = v3(Math.sin(ry), 0, Math.cos(ry));
        const dir = face.clone().multiplyScalar(.6).add(v3(0, 0, 1)).normalize();
        const D = portrait ? 2.5 : 2.15;
        const pos = sp.clone().addScaledVector(dir, D); pos.y = sp.y + (portrait ? .6 : .72);
        pos.x = Math.max(-4.4, Math.min(4.4, pos.x)); pos.z = Math.max(-2.9, Math.min(5, pos.z));
        const sc = actors[arg].scale || 1; pos.y = sp.y + (room ? .38 : portrait ? .6 : .72) * Math.max(.7, sc); const tgt = sp.clone(); tgt.y -= (room ? .10 : portrait ? .3 : .22) * sc; return { pos, tgt, fov: portrait ? 50 : 42 };
      }
    }
    const villa = curStyle === "villa";
    const tgt = villa ? v3(-.25, 1.2, -.25) : v3(0, .85, .1); const need = Math.max((room ? 1.78 : 1.9) / tn, (portrait ? 1.9 : room ? 2.8 : 3.0) / (tn * aspect)) * (villa ? 1.12 : 1);
    return { pos: tgt.clone().addScaledVector(villa ? v3(0, .3, .95).normalize() : v3(0, .45, .9).normalize(), need), tgt, fov };
  }
  function shot(kind = "wide", arg = null, dur = 1){
    const prev = shotKey; shotKey = kind; shotArg = arg; const s = compute(kind, arg);
    if(!cur){ cur = { pos: s.pos.clone(), tgt: s.tgt.clone(), fov: s.fov }; }
    const far = cur.pos.distanceTo(s.pos) > 2.2 && prev !== "wide" && kind !== "wide";
    from = { pos: cur.pos.clone(), tgt: cur.tgt.clone(), fov: cur.fov }; sT = 0; sDur = far ? .01 : dur;
  }
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function render(dt, t){
    const cv = renderer.domElement, w = cv.clientWidth, h = cv.clientHeight; if(w !== vw || h !== vh){ vw = w; vh = h; aspect = w / h; }
    step(dt, t);
    if(old){ old.tvGlow.intensity = 2 + Math.sin(t * 7) * .6 + Math.sin(t * 2.3) * .4; }
    if(room && room.pouf) room.pouf.visible = Object.values(actors).some(a => a.seat === "mehmon");
    if(old && old.lux.visible && old.lux.userData.fire){ const f = old.lux.userData.fire; f.material.opacity = .75 + Math.sin(t * 11) * .1 + Math.sin(t * 4.3) * .08; f.scale.y = 1 + Math.sin(t * 7.7) * .12; }
    if(!cur){ shot("wide", null, .01); }
    const target = compute(shotKey, shotArg); sT = Math.min(1, sT + dt / (reduce ? .01 : sDur)); const e = ease(sT);
    cur.pos = from.pos.clone().lerp(target.pos, e); cur.tgt = from.tgt.clone().lerp(target.tgt, e); cur.fov = from.fov + (target.fov - from.fov) * e;
    if(sT >= 1) from = { pos: target.pos, tgt: target.tgt, fov: target.fov };
    bottomInset += (bottomTarget - bottomInset) * Math.min(1, dt * 7); topInset += (topTarget - topInset) * Math.min(1, dt * 7); // the picture sits in the free part between the bar (and the speech bubble) and the answers
    camera.fov = cur.fov; camera.position.set(cur.pos.x + Math.sin(t * .23) * .04, cur.pos.y + Math.sin(t * .31) * .025, cur.pos.z); camera.lookAt(cur.tgt);
    const shift = (bottomInset - topInset) / 2, fullH = h + 2 * Math.abs(shift);
    if(Math.abs(shift) > .5) camera.setViewOffset(w, fullH, 0, Math.abs(shift) + shift, w, h); else camera.clearViewOffset();
    camera.aspect = w / fullH; camera.updateProjectionMatrix();
    if(room){ room.front.position.copy(camera.position); room.front.position.y += .5; room.front.target.position.copy(cur.tgt); room.front.target.updateMatrixWorld(); }
    if(drawPeople) drawPeople(scene, camera, dt, BIG);
    const ex = renderer.toneMappingExposure; if(room) renderer.toneMappingExposure = 1; // the district's hour of the day does not light the room
    renderer.render(scene, camera); renderer.toneMappingExposure = ex;
  }
  return {
    /** the first look at this room must not stop the game: its programs, pictures and shadows are made ready behind the start window */
    warm: async () => { const put = () => { if(drawPeople) drawPeople(scene, camera, 0, BIG); }; put(); await warm(renderer, scene, camera); put(); rehearse(renderer, scene, camera, o => o.geometry && o.geometry.instanceCount === 0); },
    setStyle, tvCall, setTablet: on => { tab.visible = !!on; },
    scene, camera, seats: SEATS, render, setActor, setStanding, clear, enter, leave, freeSeat, has: id => !!actors[id] && actors[id].state !== "leaving",
    anchor, talk, mood, lookAll, shot, shotKey: () => shotKey,
    leaveGuests: () => Promise.all(Object.values(actors).filter(a => a.seat === "mehmon").map(a => leave(a.id))),
    setBottomInset: px => { bottomTarget = px; }, setTopInset: px => { topTarget = px; }, setTOD: () => {}, setSeason: () => {}, setDoc: () => {}, tvLive: () => {}, ring: () => {}, phonePose: on => { const a = actors.hokim; if(a) a.p.userData.anim = on ? "phone" : "idle"; },
    dispose: () => {}
  };
}
