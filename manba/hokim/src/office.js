// Hokim's office: interior with desk, assistant, visitor seats, a TV that shows the district live, and the case document on the desk.
import { THREE, Batcher, mat, rbox, box, cyl, sph, flagTex, rng, ease } from "./kit.js";
import * as CARTOON from "./people.js";
import { warm, rehearse, screenLike, screenMaterial } from "./isit.js";
import { faceOf } from "./home.js";

const FONT = "Rubik, Inter, system-ui, sans-serif";
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

function canvasTex(w, h, draw){
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d"); if(draw) draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x };
  return t;
}
export function wrapText(x, text, maxW){
  const words = String(text).split(/\s+/); const lines = []; let cur = "";
  for(const w of words){ const t = cur ? cur + " " + w : w; if(x.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else cur = t; }
  if(cur) lines.push(cur); return lines;
}

// seats: position of the hips (floor level), facing angle
const SEATS = {
  hokim: { p: [0, 0, -2.02], ry: 0 },
  nodira: { p: [-1.0, 0, .3], ry: Math.PI / 2 - .34 },
  g1: { p: [1.0, 0, .3], ry: -Math.PI / 2 + .34 },
  g2: { p: [1.0, 0, 1.5], ry: -Math.PI / 2 + .34 },
  g3: { p: [-1.0, 0, 1.5], ry: Math.PI / 2 - .34 },
  // standing places when more people come to one discussion than there are chairs
  g4: { p: [2.1, 0, 1.0], ry: -Math.PI / 2 + .25, stand: true },
  g5: { p: [-2.05, 0, 2.35], ry: Math.PI / 2 - .55, stand: true }
};
const DOOR = { out: v3(6.2, 0, 2.75), in: v3(4.2, 0, 2.75) };
const PATHS = {
  g1: [v3(2.2, 0, 2.3), v3(1.55, 0, .3)],
  g2: [v3(1.95, 0, 2.2), v3(1.55, 0, 1.5)],
  g3: [v3(1.6, 0, 3.25), v3(-1.6, 0, 3.15), v3(-1.55, 0, 1.5)],
  g4: [v3(2.5, 0, 2.3), v3(2.1, 0, 1.0)],
  g5: [v3(1.6, 0, 3.25), v3(-1.6, 0, 3.15), v3(-2.05, 0, 2.35)],
  nodira: [v3(1.6, 0, 3.25), v3(-1.6, 0, 3.15), v3(-1.55, 0, .3)]
};
export const DOC_KIND = {
  qabul: ["FUQARO MUROJAATI", "#0f7c74"], masala: ["MA'LUMOTNOMA", "#2a5ea8"], kengash: ["KENGASH SESSIYASI", "#6b4fa0"],
  inqiroz: ["SHOSHILINCH", "#c0392b"], kirish: ["TAYINLOV", "#9a6a12"], qongiroq: ["QO'NG'IROQ", "#9a6a12"], oila: ["SHAXSIY", "#8a5a3b"],
  majlis: ["MAJLIS KUN TARTIBI", "#34495e"], loyiha: ["LOYIHA TAKLIFI", "#1b7a5a"], mavsum: ["TADBIRKOR TAKLIFI", "#c46a1a"]
};

export function createOffice(W, opts = {}){
  // the people: the hokim game passes its real models (hkodam.js) as opts.people; the minister's game keeps the cartoon people.js
  const { personSpec, makePerson, animPerson, setMood, setTalking } = opts.people || CARTOON, drawPeople = opts.people ? opts.people.drawPeople : null;
  const { renderer } = W;
  const ME = opts.me || "hokim", AIDE = opts.aide || "nodira", PLATE = opts.plate || "TUMAN HOKIMI", CH = opts.channel || "BOG'ISTON 24";
  const LIVE = !!W.camFor, tr = opts.T || (s => s); // tr: the words of the paper and the television in the chosen language; the name plate stays Uzbek, as in a real office
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#141a22");
  const camera = new THREE.PerspectiveCamera(40, 1, .05, 80);
  const R = rng(77);

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight("#fff6ea", "#5e4a3c", .85); scene.add(hemi);
  const key = new THREE.DirectionalLight("#fff0d8", 2.6); key.position.set(-9, 6.5, .5); key.target.position.set(.5, 0, 0);
  key.castShadow = true; key.shadow.mapSize.set(opts.lowPower ? 1024 : 2048, opts.lowPower ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 22 }); key.shadow.bias = -.0005; key.shadow.normalBias = .03;
  scene.add(key, key.target);
  const ceil = [v3(0, 3.1, -1.2), v3(0, 3.1, 1.8), v3(-3, 3.1, .2), v3(3, 3.1, .2)].map(p => { const l = new THREE.PointLight("#ffe2b8", 8, 0, 2); l.position.copy(p); scene.add(l); return l; });
  const fill = new THREE.DirectionalLight("#cfe0ff", .5); fill.position.set(4, 4, 8); scene.add(fill);
  const lampL = new THREE.PointLight("#ffd08a", 0, 0, 2); lampL.position.set(1.12, 1.05, -1.38); scene.add(lampL);

  // ---------- textures ----------
  const parquet = canvasTex(1024, 1024, (x, w, h) => {
    const r = rng(5), rows = 16, rh = h / rows;
    for(let i = 0; i < rows; i++){
      let px = -r() * 240;
      while(px < w){
        const len = 170 + r() * 230;
        x.fillStyle = `hsl(${22 + r() * 8}, ${38 + r() * 12}%, ${33 + r() * 11}%)`; x.fillRect(px, i * rh, len, rh);
        x.strokeStyle = "rgba(50,25,8,.14)"; x.lineWidth = 1.4;
        for(let k = 0; k < 5; k++){ const yy = i * rh + 4 + r() * (rh - 8); x.beginPath(); x.moveTo(px, yy); x.bezierCurveTo(px + len * .3, yy + (r() - .5) * 7, px + len * .7, yy + (r() - .5) * 7, px + len, yy); x.stroke(); }
        x.fillStyle = "rgba(25,12,4,.6)"; x.fillRect(px, i * rh, 2, rh); px += len;
      }
      x.fillStyle = "rgba(25,12,4,.55)"; x.fillRect(0, i * rh, w, 2);
    }
  });
  parquet.wrapS = parquet.wrapT = THREE.RepeatWrapping; parquet.repeat.set(2.6, 2.4);
  const rugTex = canvasTex(768, 1104, (x, w, h) => {
    x.fillStyle = "#7a1820"; x.fillRect(0, 0, w, h);
    // field pattern
    for(let yy = 120; yy < h - 100; yy += 46) for(let xx = 120 + ((yy / 46) % 2) * 23; xx < w - 100; xx += 46){
      x.save(); x.translate(xx, yy); x.rotate(Math.PI / 4); x.fillStyle = "rgba(217,164,59,.22)"; x.fillRect(-7, -7, 14, 14); x.restore();
    }
    // border
    x.fillStyle = "#1c2a4d"; x.fillRect(0, 0, w, 78); x.fillRect(0, h - 78, w, 78); x.fillRect(0, 0, 78, h); x.fillRect(w - 78, 0, 78, h);
    x.strokeStyle = "#d9a43b"; x.lineWidth = 5; x.strokeRect(20, 20, w - 40, h - 40); x.strokeRect(82, 82, w - 164, h - 164);
    x.fillStyle = "#d9a43b";
    for(let t = 100; t < w - 80; t += 40){ x.beginPath(); x.arc(t, 49, 7, 0, 7); x.fill(); x.beginPath(); x.arc(t, h - 49, 7, 0, 7); x.fill(); }
    for(let t = 100; t < h - 80; t += 40){ x.beginPath(); x.arc(49, t, 7, 0, 7); x.fill(); x.beginPath(); x.arc(w - 49, t, 7, 0, 7); x.fill(); }
    // medallion
    const star = (cx, cy, r, c1, c2) => { x.save(); x.translate(cx, cy); for(const a of [0, Math.PI / 4]){ x.save(); x.rotate(a); x.fillStyle = c1; x.fillRect(-r, -r, 2 * r, 2 * r); x.strokeStyle = c2; x.lineWidth = 6; x.strokeRect(-r, -r, 2 * r, 2 * r); x.restore(); } x.restore(); };
    star(w / 2, h / 2, 150, "#1c2a4d", "#d9a43b"); star(w / 2, h / 2, 92, "#9b2a2a", "#f2e2b5"); star(w / 2, h / 2, 40, "#d9a43b", "#1c2a4d");
    for(const [cx, cy] of [[150, 150], [w - 150, 150], [150, h - 150], [w - 150, h - 150]]) star(cx, cy, 34, "#1c2a4d", "#d9a43b");
  });
  const medTex = canvasTex(512, 512, (x, w) => {
    const c = w / 2; x.clearRect(0, 0, w, w);
    const g = x.createRadialGradient(c, c, 40, c, c, 250); g.addColorStop(0, "#f6dc8c"); g.addColorStop(1, "#b07d1c");
    x.fillStyle = g; x.beginPath(); x.arc(c, c, 250, 0, 7); x.fill();
    x.strokeStyle = "#7a5410"; x.lineWidth = 10; x.beginPath(); x.arc(c, c, 236, 0, 7); x.stroke();
    x.save(); x.translate(c, c);
    for(let i = 0; i < 16; i++){ x.rotate(Math.PI / 8); x.fillStyle = i % 2 ? "#2a5ea8" : "#1eb53a"; x.beginPath(); x.moveTo(0, -200); x.lineTo(22, -120); x.lineTo(-22, -120); x.closePath(); x.fill(); }
    for(const a of [0, Math.PI / 4]){ x.save(); x.rotate(a); x.fillStyle = "#fff6dc"; x.fillRect(-92, -92, 184, 184); x.strokeStyle = "#7a5410"; x.lineWidth = 6; x.strokeRect(-92, -92, 184, 184); x.restore(); }
    x.fillStyle = "#1eb5e8"; x.beginPath(); x.arc(0, 0, 70, 0, 7); x.fill();
    x.fillStyle = "#fff6dc"; x.beginPath(); x.arc(-14, -6, 34, 0, 7); x.fill(); x.fillStyle = "#1eb5e8"; x.beginPath(); x.arc(-2, -6, 30, 0, 7); x.fill();
    x.restore();
  });
  const viewTex = canvasTex(1024, 512);
  const plateTex = canvasTex(512, 128, (x, w, h) => {
    x.fillStyle = "#1b1712"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c99a3b"; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = "#e6c06a"; x.font = `800 46px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `800 ${PLATE.length > 14 ? 34 : 46}px ${FONT}`; x.fillText(PLATE, w / 2, h / 2 + 2);
  });
  const clockTex = canvasTex(256, 256);
  const tvCapTex = canvasTex(1024, 72);
  const callTex = canvasTex(1024, 576);
  const docTex = canvasTex(1240, 886);
  const cupTex = canvasTex(256, 128, (x, w, h) => {
    x.fillStyle = "#f7f8fb"; x.fillRect(0, 0, w, h); x.fillStyle = "#1e4fa8";
    for(let i = 0; i < 8; i++){ const cx = 16 + i * 32; x.beginPath(); x.moveTo(cx, 40); x.lineTo(cx + 10, 64); x.lineTo(cx, 88); x.lineTo(cx - 10, 64); x.closePath(); x.fill(); x.beginPath(); x.arc(cx + 16, 64, 5, 0, 7); x.fill(); }
    x.fillRect(0, 20, w, 6); x.fillRect(0, 102, w, 6);
  });

  // ---------- materials ----------
  const M = {
    floor: new THREE.MeshStandardMaterial({ map: parquet, roughness: .55, metalness: 0 }),
    wall: mat("#ece3d3", { r: .95 }), wall2: mat("#e3d7c3", { r: .95 }),
    wood: mat("#5a3420", { r: .45 }), woodD: mat("#3a2215", { r: .5 }), woodL: mat("#7a4a2c", { r: .5 }),
    trim: mat("#f6f1e6", { r: .6 }), gold: mat("#c99a3b", { r: .3, m: .8 }), metal: mat("#9aa3ad", { r: .35, m: .8 }), black: mat("#16181c", { r: .4 }),
    leather: mat("#3a241a", { r: .5 }), leather2: mat("#6b3f2a", { r: .55 }), curtain: mat("#b89b6a", { r: .95 }), curtain2: mat("#8f7448", { r: .95 }),
    glass: new THREE.MeshStandardMaterial({ color: "#cfe7f2", roughness: .1, metalness: 0, transparent: true, opacity: .18 }),
    rug: new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 }),
    view: new THREE.MeshBasicMaterial({ map: viewTex, toneMapped: false }),
    leaf: mat("#3f7d3a", { r: .8 }), leaf2: mat("#4f9446", { r: .8 }), pot: mat("#c56e45", { r: .8 }),
    paper: mat("#fbf8f1", { r: .9 }), folder: mat("#2a5ea8", { r: .7 }), folder2: mat("#b5413a", { r: .7 }), folder3: mat("#d9a43b", { r: .7 }),
    cup: new THREE.MeshStandardMaterial({ map: cupTex, roughness: .3 }), screen: mat("#0d1117", { r: .3, e: "#000" })
  };
  const st = new Batcher();
  // ---------- room ----------
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 9.4), M.floor); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 1.0); floor.receiveShadow = true; scene.add(floor);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.9), M.rug); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .006, .95); rug.receiveShadow = true; scene.add(rug);
  // back wall z=-3.4, side walls x=±5.1
  st.add(box(10.4, 3.6, .2), M.wall, 0, 1.8, -3.5);
  st.add(box(10.4, 1.0, .06), M.woodL, 0, .5, -3.37); st.add(box(10.4, .06, .1), M.wood, 0, 1.02, -3.35); st.add(box(10.4, .14, .08), M.trim, 0, 3.45, -3.36);
  st.add(box(.2, 3.6, 9.4), M.wall2, -5.2, 1.8, 1.0); st.add(box(.06, 1.0, 9.4), M.woodL, -5.07, .5, 1.0); st.add(box(.1, .06, 9.4), M.wood, -5.05, 1.02, 1.0);
  st.add(box(.2, 3.6, 9.4), M.wall2, 5.2, 1.8, 1.0); st.add(box(.06, 1.0, 9.4), M.woodL, 5.07, .5, 1.0); st.add(box(.1, .06, 9.4), M.wood, 5.05, 1.02, 1.0);
  for(const z of [-3.3]) st.add(box(10.4, .1, .04), M.wood, 0, .05, z);
  // the fourth wall, behind the viewer: only its inner side is drawn, so it closes the room when the camera looks back at a guest and never hides it in the wide picture
  for(const [h, y, z, m] of [[3.6, 1.8, 5.7, M.wall2], [1.0, .5, 5.66, M.woodL], [.06, 1.02, 5.64, M.wood], [.14, 3.45, 5.65, M.trim]]){ const w4 = new THREE.Mesh(new THREE.PlaneGeometry(10.4, h), m); w4.rotation.y = Math.PI; w4.position.set(0, y, z); w4.userData.open = true; scene.add(w4); }
  // windows on the left wall
  const views = [], rtW = LIVE ? screenLike(opts.lowPower ? 688 : 1032, opts.lowPower ? 320 : 480, { samples: 4 }) : null;
  for(const [z, off] of [[-1.5, 0], [1.3, .5]]){
    const vw = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), LIVE ? screenMaterial(rtW) : M.view.clone());
    if(LIVE){ const uv = vw.geometry.attributes.uv, a = (1.3 - z) / 4.3; for(let i = 0; i < 4; i++) uv.setX(i, a + uv.getX(i) * 1.5 / 4.3); } // both windows look at one picture of the real town
    else { vw.material.map = viewTex.clone(); vw.material.map.needsUpdate = true; vw.material.map.repeat.set(.5, 1); vw.material.map.offset.set(off, 0); }
    vw.position.set(-5.08, 2.0, z); vw.rotation.y = Math.PI / 2; scene.add(vw); views.push(vw);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), M.glass); g.position.set(-5.04, 2.0, z); g.rotation.y = Math.PI / 2; scene.add(g);
    st.add(box(.12, .1, 1.7), M.trim, -5.04, .98, z); st.add(box(.12, .1, 1.7), M.trim, -5.04, 3.02, z);
    st.add(box(.12, 2.1, .1), M.trim, -5.04, 2.0, z - .8); st.add(box(.12, 2.1, .1), M.trim, -5.04, 2.0, z + .8); st.add(box(.08, 2.0, .05), M.trim, -5.04, 2.0, z); st.add(box(.08, .05, 1.5), M.trim, -5.04, 2.2, z);
    st.add(box(.26, .05, 1.8), M.trim, -4.98, .95, z);
    // curtains
    for(const s of [-1, 1]){ for(let k = 0; k < 4; k++) st.add(cyl(.07, .07, 2.95, 8), k % 2 ? M.curtain2 : M.curtain, -4.92, 1.6, z + s * (.98 + k * .09)); }
    st.add(box(.2, .24, 2.6), M.curtain2, -4.93, 3.12, z);
  }
  // door on the right wall
  st.add(box(.14, 2.35, .14), M.woodD, 5.06, 1.17, 2.17); st.add(box(.14, 2.35, .14), M.woodD, 5.06, 1.17, 3.33); st.add(box(.14, .14, 1.3), M.woodD, 5.06, 2.38, 2.75);
  const doorPivot = new THREE.Group(); doorPivot.position.set(5.02, 0, 2.25); scene.add(doorPivot);
  const leaf = new THREE.Mesh(rbox(.06, 2.28, 1.0, .02), M.wood); leaf.position.set(0, 1.14, .5); leaf.castShadow = true; doorPivot.add(leaf);
  for(const y of [.62, 1.62]){ const pnl = new THREE.Mesh(box(.02, .7, .72), M.woodL); pnl.position.set(-.035, y, .5); doorPivot.add(pnl); }
  const handle = new THREE.Mesh(cyl(.02, .02, .16, 8), M.gold); handle.rotation.x = Math.PI / 2; handle.position.set(-.08, 1.05, .88); doorPivot.add(handle);
  // back wall: flag, medallion, TV, bookshelf, plants
  const med = new THREE.Mesh(new THREE.CircleGeometry(.62, 48), new THREE.MeshStandardMaterial({ map: medTex, transparent: true, roughness: .4, metalness: .3 })); med.position.set(0, 2.45, -3.38); scene.add(med);
  const flagPole = new THREE.Group(); flagPole.position.set(-1.75, 0, -2.95); scene.add(flagPole);
  { const b = new Batcher(); b.add(cyl(.22, .26, .06, 16), M.gold, 0, .03, 0); b.add(cyl(.025, .025, 2.6, 8), M.gold, 0, 1.33, 0); b.add(sph(.06, 10, 8), M.gold, 0, 2.66, 0); b.build(flagPole); }
  const fgeo = new THREE.PlaneGeometry(1.15, .58, 24, 6); const flagMesh = new THREE.Mesh(fgeo, new THREE.MeshStandardMaterial({ map: flagTex(), side: THREE.DoubleSide, roughness: .9 }));
  flagMesh.position.set(.6, 2.22, 0); flagMesh.rotation.y = -.15; flagMesh.castShadow = true; flagPole.add(flagMesh);
  const fBase = Float32Array.from(fgeo.attributes.position.array);
  // TV
  const tvG = new THREE.Group(); tvG.position.set(2.35, 1.82, -3.34); scene.add(tvG);
  const tvW = 2.0, tvH = 1.125;
  const bez = new THREE.Mesh(rbox(tvW + .1, tvH + .26, .06, .02), M.black); bez.position.set(0, -.06, 0); tvG.add(bez);
  // the live picture of the town is drawn with the screen's own programs; charts and calls are painted pictures with a material of their own
  const rt = screenLike(opts.lowPower ? 512 : 768, opts.lowPower ? 288 : 432), tvLiveM = screenMaterial(rt), tvMat = new THREE.MeshBasicMaterial({ map: null });
  const tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(tvW, tvH), tvLiveM), tvShow = map => { if(map){ tvMat.map = map; tvMat.needsUpdate = true; } tvScreen.material = map ? tvMat : tvLiveM; }; tvScreen.position.set(0, .03, .035); tvG.add(tvScreen);
  const tvCap = new THREE.Mesh(new THREE.PlaneGeometry(tvW, .14), new THREE.MeshBasicMaterial({ map: tvCapTex, toneMapped: false })); tvCap.position.set(0, -tvH / 2 - .07 + .0, .036); tvG.add(tvCap);
  tvG.userData.anchor = new THREE.Object3D(); tvG.userData.anchor.position.set(0, tvH / 2 + .1, .1); tvG.add(tvG.userData.anchor);
  // bookshelf on the right wall
  { const g = new THREE.Group(); g.position.set(4.82, 0, -1.6); g.rotation.y = -Math.PI / 2; scene.add(g); const b = new Batcher();
    b.add(box(1.8, 2.3, .06), M.woodD, 0, 1.15, -.2); b.add(box(.06, 2.3, .42), M.woodD, -.9, 1.15, 0); b.add(box(.06, 2.3, .42), M.woodD, .9, 1.15, 0);
    const cols = ["#7a1c1c", "#1c3d6e", "#2f5d3a", "#8a6a2f", "#3d3d4d", "#6b3f6b", "#a0522d", "#e8e0cf"].map(c => mat(c, { r: .7 }));
    for(let s = 0; s < 5; s++){ const y = .08 + s * .5; b.add(box(1.8, .04, .42), M.woodD, 0, y, 0); if(s === 4) continue;
      let xx = -.84; while(xx < .8){ const bw = .04 + R() * .05, bh = .3 + R() * .12; if(R() < .08){ xx += .1; continue; } b.add(box(bw, bh, .3), cols[Math.floor(R() * cols.length)], xx + bw / 2, y + .02 + bh / 2, 0); xx += bw + .004; } }
    b.add(box(1.86, .06, .46), M.woodD, 0, 2.33, 0); b.build(g); }
  // plants
  function plant(x, z, s = 1){ const b = new Batcher(); b.add(cyl(.2 * s, .15 * s, .42 * s, 14), M.pot, x, .21 * s, z); b.add(cyl(.19 * s, .19 * s, .02, 14), mat("#4a3426"), x, .42 * s, z);
    b.add(cyl(.02, .03, .9 * s, 6), M.woodD, x, .85 * s, z);
    for(let i = 0; i < 9; i++){ const a = i * 2.4, r = .14 + (i % 3) * .07, y = .9 + (i % 4) * .22; b.add(sph(.2 * s, 9, 7), i % 2 ? M.leaf : M.leaf2, x + Math.cos(a) * r * s, y * s, z + Math.sin(a) * r * s, a, 1, .8, 1); }
    b.build(scene); }
  plant(-4.4, -2.85, 1.1); plant(4.35, -2.85, 1.0); plant(-4.45, 3.6, .95);
  // clock above the door
  const clock = new THREE.Mesh(new THREE.CircleGeometry(.26, 40), new THREE.MeshStandardMaterial({ map: clockTex, roughness: .5 })); clock.position.set(5.08, 2.95, 2.75); clock.rotation.y = -Math.PI / 2; scene.add(clock);
  st.add(cyl(.28, .28, .04, 40), M.wood, 5.09, 2.95, 2.75, 0, 1, 1, 1);
  // ---------- desk + T-table ----------
  st.add(rbox(2.7, .07, 1.05, .02), M.wood, 0, .74, -1.12);
  st.add(rbox(2.6, .62, .05, .01), M.woodD, 0, .4, -.64);
  for(const s of [-1, 1]){ st.add(rbox(.55, .7, .95, .01), M.woodD, s * 1.02, .36, -1.12); for(const y of [.18, .42, .64]) st.add(box(.42, .01, .01), M.gold, s * 1.02, y, -.64 + .005); }
  st.add(rbox(1.3, .05, 3.25, .02), M.woodL, 0, .72, 1.0);
  for(const [x, z] of [[-.55, -.5], [.55, -.5], [-.55, 2.5], [.55, 2.5]]) st.add(cyl(.035, .035, .7, 10), M.woodD, x, .35, z);
  st.add(box(1.0, .04, .04), M.woodD, 0, .12, -.5); st.add(box(1.0, .04, .04), M.woodD, 0, .12, 2.5); st.add(box(.04, .04, 3.0), M.woodD, 0, .12, 1.0);
  // chairs
  function chair(name, big){
    const S = SEATS[name]; const g = new THREE.Group(); g.position.set(S.p[0], 0, S.p[2]); g.rotation.y = S.ry; const b = new Batcher();
    const w = big ? .66 : .54, bh = big ? 1.1 : .66, mtl = big ? M.leather : M.leather2;
    b.add(rbox(w, .1, .52, .04), mtl, 0, .39, -.04);
    b.add(rbox(w, bh, .1, .05), mtl, 0, .44 + bh / 2, -.32);
    if(big){ for(const s of [-1, 1]) b.add(rbox(.08, .08, .44, .03), mtl, s * (w / 2 + .02), .64, -.06); b.add(cyl(.04, .04, .3, 8), M.metal, 0, .18, -.05); for(let i = 0; i < 5; i++){ const a = i * Math.PI * 2 / 5; b.add(box(.32, .03, .04), M.metal, Math.cos(a) * .16, .04, -.05 + Math.sin(a) * .16, -a); } }
    else for(const [x, z] of [[-.22, .16], [.22, .16], [-.22, -.26], [.22, -.26]]) b.add(cyl(.018, .018, .36, 6), M.metal, x, .17, z);
    b.build(g); scene.add(g); return g;
  }
  Object.keys(SEATS).filter(n => !SEATS[n].stand).forEach(n => chair(n, n === "hokim"));
  // desk props
  const plate = new THREE.Mesh(new THREE.BoxGeometry(.5, .12, .05), [M.black, M.black, M.black, M.black, new THREE.MeshStandardMaterial({ map: plateTex, roughness: .4 }), M.black]); plate.position.set(-.42, .835, -.72); plate.rotation.set(-.25, .12, 0); plate.castShadow = true; scene.add(plate);
  st.add(box(.48, .03, .05), M.gold, -.42, .78, -.7, .12);
  // lamp
  st.add(cyl(.08, .1, .03, 16), M.gold, 1.12, .79, -1.42); st.add(cyl(.012, .012, .3, 8), M.gold, 1.12, .93, -1.42);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(.06, .13, .12, 20, 1, true), new THREE.MeshStandardMaterial({ color: "#1f6b3a", roughness: .3, metalness: .2, side: THREE.DoubleSide })); shade.position.set(1.12, 1.1, -1.36); shade.rotation.x = .25; scene.add(shade);
  const bulb = new THREE.Mesh(sph(.035, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffe6b0" })); bulb.position.set(1.12, 1.07, -1.35); scene.add(bulb);
  // laptop facing the hokim
  st.add(rbox(.42, .02, .3, .01), M.metal, .62, .785, -1.4); const scr = new THREE.Group(); scr.position.set(.62, .79, -1.27); scr.rotation.x = .3 + Math.PI; scene.add(scr);
  { const s = new THREE.Mesh(rbox(.42, .28, .015, .01), M.metal); s.position.y = -.14; scr.add(s); }
  // folders
  for(let i = 0; i < 5; i++) st.add(box(.34, .025, .46), [M.folder, M.folder2, M.folder3, M.folder, M.paper][i], -.78 + i * .006, .79 + i * .026, -1.3, (i - 2) * .05);
  // pen holder, small flag
  st.add(cyl(.04, .04, .12, 12), M.black, -1.15, .835, -1.4); for(let i = 0; i < 3; i++) st.add(cyl(.006, .006, .16, 6), [M.gold, M.metal, M.black][i], -1.15 + (i - 1) * .015, .9, -1.4);
  st.add(cyl(.05, .06, .02, 12), M.gold, -1.2, .785, -.9); st.add(cyl(.004, .004, .32, 6), M.gold, -1.2, .95, -.9);
  const mini = new THREE.Mesh(new THREE.PlaneGeometry(.18, .09), new THREE.MeshStandardMaterial({ map: flagTex(), side: THREE.DoubleSide })); mini.position.set(-1.11, 1.06, -.9); scene.add(mini);
  // phone
  const phone = new THREE.Group(); phone.position.set(-.98, .78, -1.02); phone.rotation.y = .4; scene.add(phone);
  { const b = new Batcher(); b.add(rbox(.22, .06, .18, .02), M.black, 0, .03, 0); for(let i = 0; i < 9; i++) b.add(box(.025, .008, .02), M.metal, -.04 + (i % 3) * .035, .064, .01 + Math.floor(i / 3) * .03); b.build(phone); }
  const handset = new THREE.Group(); handset.position.set(0, .085, -.055); phone.add(handset);
  { const b = new Batcher(); b.add(rbox(.22, .035, .05, .015), M.black, 0, 0, 0); b.add(rbox(.06, .05, .06, .02), M.black, -.09, -.01, 0); b.add(rbox(.06, .05, .06, .02), M.black, .09, -.01, 0); b.build(handset); }
  const ringLed = new THREE.Mesh(sph(.012, 8, 6), new THREE.MeshBasicMaterial({ color: "#331010" })); ringLed.position.set(.08, .065, .06); phone.add(ringLed);
  // tea set on the T-table
  { const b = new Batcher(); const tx = 0, tz = .55; b.add(sph(.09, 14, 10), M.cup, tx, .82, tz, 0, 1, .8, 1); b.add(cyl(.035, .05, .03, 12), M.cup, tx, .89, tz); b.add(sph(.018, 8, 6), M.cup, tx, .915, tz);
    b.addM(cyl(.012, .02, .14, 8), M.cup, new THREE.Matrix4().compose(v3(tx + .1, .84, tz), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -.9)), v3(1, 1, 1)));
    b.add(cyl(.14, .12, .015, 20), M.gold, tx, .752, tz);
    for(const [cx, cz] of [[-.36, .3], [.36, .3], [.36, 1.5], [-.36, 1.5], [-.2, .58], [.2, .58]]){ b.add(cyl(.045, .028, .05, 14), M.cup, cx, .77, cz); }
    b.add(rbox(.32, .02, .24, .01), M.trim, 0, .75, 1.15); b.add(sph(.03, 8, 6), mat("#c0392b"), -.06, .77, 1.12); b.add(sph(.03, 8, 6), mat("#e7b84b"), .02, .77, 1.16); b.add(sph(.03, 8, 6), mat("#6b8e23"), .07, .77, 1.1);
    b.build(scene); }
  st.build(scene);
  scene.traverse(o => { if(o.isMesh){ o.receiveShadow = true; if(o.castShadow === false) o.castShadow = !o.userData.open; } });
  floor.castShadow = false; rug.castShadow = false;
  views.forEach(v => { v.castShadow = false; v.receiveShadow = false; });

  // ---------- document on the desk ----------
  const docMesh = new THREE.Mesh(new THREE.PlaneGeometry(.56, .4), new THREE.MeshStandardMaterial({ map: docTex, roughness: .9 }));
  // the page faces the hokim's chair so he can read it
  docMesh.rotation.set(-Math.PI / 2, 0, Math.PI); docMesh.position.set(0, .777, -1.18); docMesh.visible = false; docMesh.receiveShadow = true; scene.add(docMesh);
  let docAnim = null; let doc = null;
  function drawDoc(d){
    const x = docTex.userData.x, w = 1240, h = 886;
    x.fillStyle = "#fbf8f1"; x.fillRect(0, 0, w, h);
    x.fillStyle = "rgba(0,0,0,.05)"; x.fillRect(0, h - 10, w, 10);
    const [kn0, kc] = DOC_KIND[d.kind] || DOC_KIND.masala, kname = tr(kn0);
    x.fillStyle = "#6b6b6b"; x.font = `600 24px ${FONT}`; x.textAlign = "center"; x.textBaseline = "alphabetic";
    x.fillText(tr("O'ZBEKISTON RESPUBLIKASI · BOG'ISTON TUMANI HOKIMLIGI").replace(/'/g, "ʻ"), w / 2, 58);
    x.fillStyle = kc; x.fillRect(70, 78, w - 140, 4);
    x.textAlign = "left"; x.font = `800 28px ${FONT}`; const kw = x.measureText(kname).width + 40;
    x.fillStyle = kc; roundRect(x, 70, 104, kw, 48, 24); x.fill(); x.fillStyle = "#fff"; x.fillText(kname, 90, 138);
    x.fillStyle = "#555"; x.font = `600 26px ${FONT}`; x.textAlign = "right"; x.fillText(d.date || "", w - 70, 138); x.textAlign = "left";
    let fs = 60; x.font = `800 ${fs}px ${FONT}`; let tl = wrapText(x, d.title || "", w - 140);
    if(tl.length > 2){ fs = 48; x.font = `800 ${fs}px ${FONT}`; tl = wrapText(x, d.title || "", w - 140).slice(0, 2); }
    x.fillStyle = "#14202b"; tl.forEach((l, i) => x.fillText(l, 70, 222 + i * fs * 1.1));
    let y = 222 + (tl.length - 1) * fs * 1.1 + 64;
    const body = (d.lines || []).filter(Boolean);
    let bs = 42; let wrapped;
    for(;;){ x.font = `500 ${bs}px ${FONT}`; wrapped = body.map(t => wrapText(x, t, w - 190)); const n = wrapped.reduce((a, l) => a + l.length, 0) * bs * 1.28 + body.length * 14; if(y + n < h - 120 || bs <= 22) break; bs -= 2; }
    x.fillStyle = "#26323d";
    wrapped.forEach((ls, i) => { if(y > h - 110) return; x.fillStyle = kc; x.beginPath(); x.arc(84, y - bs * .35, 6, 0, 7); x.fill(); x.fillStyle = "#26323d"; ls.forEach(l => { if(y > h - 110) return; x.fillText(l, 104, y); y += bs * 1.28; }); y += 14; });
    x.fillStyle = "#777"; x.font = `500 24px ${FONT}`; x.fillText(d.foot || "", 70, h - 52);
    // stamp
    x.save(); x.translate(w - 210, h - 140); x.rotate(-.2); x.globalAlpha = .55; x.strokeStyle = kc; x.lineWidth = 7; x.beginPath(); x.arc(0, 0, 92, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 76, 0, 7); x.stroke();
    x.fillStyle = kc; let sf = 28; x.font = `800 ${sf}px ${FONT}`; while(x.measureText(d.stamp || tr("IJRO UCHUN")).width > 140 && sf > 14){ sf--; x.font = `800 ${sf}px ${FONT}`; } x.textAlign = "center"; x.fillText(d.stamp || tr("IJRO UCHUN"), 0, 10); x.restore();
    docTex.needsUpdate = true;
  }
  function roundRect(x, a, b, w, h, r){ x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function setDoc(d){
    doc = d; if(!d){ docMesh.visible = false; return; }
    drawDoc(d); docMesh.visible = true;
    docAnim = { t: 0, from: v3(-.75, .86, -1.3), to: v3(0, .777, -1.18) };
  }

  // ---------- window view, clock, TV caption ----------
  let tod = "day", season = "spring";
  // the hokim's windows show the town itself: the bazaar, the poplars along the canal and the mountains, as they are at this season and hour (one still picture, taken when something has changed)
  const winCam = new THREE.PerspectiveCamera(27, 2.15, .1, 260); winCam.position.set(-2.1, 1.08, -5.4); winCam.lookAt(-2.1 - Math.sin(.34) * 3, 1.13, -5.4 - Math.cos(.34) * 3); let outOld = true;
  const lookOut = () => { if(!LIVE || !outOld) return; outOld = false; W.photo(rtW, winCam); };
  function paintView(){
    outOld = true; if(LIVE) return paintClock();
    const x = viewTex.userData.x, w = 1024, h = 512;
    const SK = { day: ["#7fb6dd", "#d8ecf6"], eve: ["#5b6aa0", "#f2b07a"], night: ["#0b1226", "#25335a"] }[tod];
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, SK[0]); g.addColorStop(.75, SK[1]); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if(tod === "night"){ x.fillStyle = "#fff"; for(let i = 0; i < 60; i++) x.fillRect(R() * w, R() * h * .5, 2, 2); x.fillStyle = "#f3efd8"; x.beginPath(); x.arc(800, 90, 28, 0, 7); x.fill(); }
    if(tod === "eve"){ x.fillStyle = "rgba(255,200,120,.9)"; x.beginPath(); x.arc(300, 300, 40, 0, 7); x.fill(); }
    x.fillStyle = tod === "night" ? "#1a2238" : season === "winter" ? "#c9d2dc" : "#8fa1b5"; x.beginPath(); x.moveTo(0, 300);
    for(let i = 0; i <= 16; i++) x.lineTo(i * 64, 250 + Math.sin(i * 1.7) * 40 - (i % 3) * 18); x.lineTo(w, h); x.lineTo(0, h); x.fill();
    if(season === "winter" && tod !== "night"){ x.fillStyle = "#f4f7fa"; for(let i = 0; i <= 16; i++){ x.beginPath(); x.moveTo(i * 64 - 20, 262 + Math.sin(i * 1.7) * 40 - (i % 3) * 18); x.lineTo(i * 64, 250 + Math.sin(i * 1.7) * 40 - (i % 3) * 18); x.lineTo(i * 64 + 20, 262 + Math.sin(i * 1.7) * 40 - (i % 3) * 18); x.fill(); } }
    const rr = rng(9);
    for(let i = 0; i < 22; i++){ const bw = 30 + rr() * 50, bh = 50 + rr() * 110, bx = i * 48 - 10; x.fillStyle = tod === "night" ? "#141a2a" : tod === "eve" ? "#7a6a72" : "#c7c0b4"; x.fillRect(bx, 420 - bh, bw, bh + 100);
      for(let wy = 420 - bh + 10; wy < 410; wy += 16) for(let wx = bx + 6; wx < bx + bw - 8; wx += 12){ x.fillStyle = tod === "day" ? "rgba(90,120,150,.5)" : rr() < .55 ? "#ffd58a" : "rgba(0,0,0,.3)"; x.fillRect(wx, wy, 6, 8); } }
    if(opts.city){ // Toshkent: glass towers and the TV tower on the skyline
      for(const [bx, bw, bh] of [[540, 46, 250], [592, 40, 214], [640, 54, 290], [702, 38, 196]]){
        x.fillStyle = tod === "night" ? "#18233a" : tod === "eve" ? "#7d7f99" : "#9fb6c9"; x.fillRect(bx, 420 - bh, bw, bh + 100);
        x.fillStyle = tod === "day" ? "rgba(255,255,255,.28)" : "rgba(255,214,140,.55)"; for(let wy = 420 - bh + 8; wy < 410; wy += 10) x.fillRect(bx + 3, wy, bw - 6, 2);
      }
      const tx = 870, dk = tod === "night" ? "#1a2134" : tod === "eve" ? "#5d5262" : "#8e99a6";
      x.fillStyle = dk; x.beginPath(); x.moveTo(tx - 36, 432); x.lineTo(tx - 6, 300); x.lineTo(tx + 6, 300); x.lineTo(tx + 36, 432); x.closePath(); x.fill();
      x.fillRect(tx - 5, 92, 10, 220); x.beginPath(); x.ellipse(tx, 172, 22, 14, 0, 0, 7); x.fill(); x.fillRect(tx - 14, 184, 28, 10);
      for(let i = 0; i < 6; i++){ x.fillStyle = i % 2 ? "#d33" : "#f4f4f4"; x.fillRect(tx - 2, 40 + i * 9, 4, 9); }
      if(tod !== "day"){ x.fillStyle = "#ff4040"; x.beginPath(); x.arc(tx, 38, 4, 0, 7); x.fill(); }
    }
    const tree = season === "winter" ? "#e9eef3" : season === "autumn" ? "#c98a2e" : "#3f7d3a";
    for(let i = 0; i < 14; i++){ const tx = 20 + i * 75 + rr() * 20; x.fillStyle = tod === "night" ? "#0f1a12" : tree; x.beginPath(); x.ellipse(tx, 380, 14, 70, 0, 0, 7); x.fill(); }
    x.fillStyle = tod === "night" ? "#0d1210" : season === "winter" ? "#eef2f5" : "#6d8f4e"; x.fillRect(0, 440, w, 80);
    views.forEach(v => { v.material.map.image = viewTex.image; v.material.map.needsUpdate = true; });
    paintClock();
  }
  function paintClock(){
    const c = clockTex.userData.x; c.fillStyle = "#fbf6ea"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "#3a2215"; c.lineWidth = 8; c.beginPath(); c.arc(128, 128, 118, 0, 7); c.stroke();
    c.fillStyle = "#3a2215"; for(let i = 0; i < 12; i++){ const a = i * Math.PI / 6; c.fillRect(128 + Math.sin(a) * 96 - 3, 128 - Math.cos(a) * 96 - 8, 6, 16); }
    const [hh, mm] = { day: [10, 10], eve: [18, 40], night: [22, 15] }[tod];
    const hand = (a, l, wd) => { c.lineWidth = wd; c.lineCap = "round"; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.sin(a) * l, 128 - Math.cos(a) * l); c.stroke(); };
    hand((hh % 12 + mm / 60) * Math.PI / 6, 58, 9); hand(mm * Math.PI / 30, 86, 6); clockTex.needsUpdate = true;
  }
  function setTOD(k){
    tod = ["day", "eve", "night"].includes(k) ? k : "day";
    const T = { day: [2.6, "#fff0d8", .85, 7, 0], eve: [1.1, "#ffb072", .6, 14, 3], night: [0, "#9fb4ff", .38, 18, 4] }[tod];
    key.intensity = T[0]; key.color.set(T[1]); hemi.intensity = T[2]; ceil.forEach(l => l.intensity = T[3]); lampL.intensity = T[4];
    bulb.material.color.set(tod === "day" ? "#e8dcc0" : "#ffe6b0");
    paintView();
  }
  function setSeason(s){ season = s; paintView(); }
  let tvLabel = "";
  function drawTvCap(label, live = true){
    const x = tvCapTex.userData.x; x.fillStyle = "#0b0f14"; x.fillRect(0, 0, 1024, 72);
    x.textBaseline = "middle"; x.textAlign = "left";
    let lw = 0; if(live){ const w0 = tr("JONLI"); x.font = `800 26px ${FONT}`; lw = x.measureText(w0).width + 40; x.fillStyle = "#d92b2b"; roundRect(x, 14, 14, lw, 44, 8); x.fill(); x.fillStyle = "#fff"; x.fillText(w0, 34, 37); }
    x.fillStyle = "#e9eef4"; x.font = `700 30px ${FONT}`; x.fillText(label, live ? lw + 32 : 24, 37);
    x.fillStyle = "#8fa0b3"; x.font = `600 24px ${FONT}`; x.textAlign = "right"; x.fillText(tr(CH).replace("'", "ʻ"), 1004, 37);
    tvCapTex.needsUpdate = true;
  }

  // ---------- TV ----------
  const tvCam = new THREE.PerspectiveCamera(36, 16 / 9, .1, 260);
  let tvMode = "live", tvLoc = "tuman", tvAng = 0, tvFrame = 0;
  const chartTex = canvasTex(1024, 576);
  function tvLive(loc, label){
    if(!LIVE){ // no town to film: the TV shows a chart or a news card painted by the game
      tvMode = "chart"; const x = chartTex.userData.x; x.clearRect(0, 0, 1024, 576);
      tvLabel = (opts.tvPaint && opts.tvPaint(x, 1024, 576, loc)) || label || "";
      chartTex.needsUpdate = true; tvShow(chartTex); drawTvCap(tvLabel, true); return;
    }
    tvMode = "live"; tvLoc = loc; tvShow(null);
    tvLabel = label || (W.locs[loc] && tr(W.locs[loc].name)) || ""; drawTvCap(tvLabel, true); tvAng = 0; tvFrame = 0;
  }
  function tvCall(img, name, role){
    tvMode = "call"; const x = callTex.userData.x, w = 1024, h = 576;
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#1d2a3a"); g.addColorStop(1, "#0d141d"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "rgba(255,255,255,.06)"; x.beginPath(); x.arc(w / 2, 250, 190, 0, 7); x.fill();
    const draw = im => { x.save(); x.beginPath(); x.arc(w / 2, 250, 170, 0, 7); x.clip(); x.fillStyle = "#e7edf3"; x.fillRect(w / 2 - 170, 80, 340, 340); x.drawImage(im, w / 2 - 170, 80, 340, 340); x.restore(); callTex.needsUpdate = true; };
    if(img){ const im = new Image(); im.onload = () => draw(im); im.src = img; }
    x.fillStyle = "#fff"; x.font = `800 40px ${FONT}`; x.textAlign = "center"; x.fillText(name || "", w / 2, 480);
    x.fillStyle = "#9fb3c8"; x.font = `600 26px ${FONT}`; x.fillText(role || "", w / 2, 522);
    x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(60, 50, 10, 0, 7); x.fill(); x.fillStyle = "#cfe"; x.font = `700 24px ${FONT}`; x.textAlign = "left"; x.fillText(tr("Video qo'ng'iroq").replace("'", "ʻ").replace("'", "ʻ"), 80, 58);
    callTex.needsUpdate = true; tvShow(callTex); drawTvCap(name || "", false);
  }

  // ---------- actors ----------
  const actors = {}; // id -> { p, seat, path, res, state }
  let mainGuest = null;
  const tmp = v3(0, 0, 0), tmp2 = v3(0, 0, 0);
  function placeSeated(a, seat){
    const S = SEATS[seat]; a.p.position.set(S.p[0], 0, S.p[2]); a.p.rotation.y = S.ry; a.p.userData.pose = S.stand ? "stand" : "sit"; a.p.userData.anim = "idle"; a.seat = seat; a.state = "seated";
  }
  function make(id, spec, mood = "calm"){
    const sp = personSpec(spec.seed || 1, spec); const p = makePerson(sp, mood);
    p.traverse(m => { if(m.isMesh){ m.castShadow = true; } });
    scene.add(p); return { id, p, seat: null, state: "idle", path: null, res: null, spec };
  }
  function setActor(id, spec, seat){
    if(actors[id]){ scene.remove(actors[id].p); delete actors[id]; }
    const a = make(id, spec); actors[id] = a; placeSeated(a, seat); return a;
  }
  function seatFree(seat){ return !Object.values(actors).some(a => a.seat === seat && a.state !== "leaving"); }
  function freeSeat(){ return ["g1", "g2", "g3", "g4", "g5"].find(seatFree) || null; }
  function enter(id, spec, seat){
    if(actors[id] && actors[id].state !== "leaving") return actors[id].ready || Promise.resolve();
    if(actors[id]){ scene.remove(actors[id].p); delete actors[id]; }
    seat = seat || freeSeat();
    if(!seat){ const oldest = Object.values(actors).find(a => /^g/.test(a.seat || "") && a.state === "seated"); if(oldest){ leave(oldest.id); seat = oldest.seat; } else seat = "g1"; }
    const a = make(id, spec); actors[id] = a; a.seat = seat; a.state = "walking"; mainGuest = id;
    a.p.position.copy(DOOR.out); a.p.userData.anim = "walk"; a.p.userData.pose = "stand";
    a.path = [DOOR.in.clone(), ...(PATHS[seat] || PATHS.g1).map(v => v.clone())];
    a.ready = new Promise(r => { a.res = r; });
    return a.ready;
  }
  function leave(id){
    const a = actors[id]; if(!a || a.state === "leaving") return Promise.resolve();
    const seat = a.seat; const wasSeated = a.state === "seated";
    a.state = "leaving"; a.p.userData.pose = "stand"; a.p.userData.anim = "walk"; a.p.userData.lookAt = null; setTalking(a.p, false);
    const P = PATHS[seat] || PATHS.g1; const stand = P[P.length - 1].clone();
    a.path = [...P.slice(0, -1).map(v => v.clone()).reverse(), DOOR.in.clone(), DOOR.out.clone()];
    if(wasSeated) a.p.position.set(stand.x, 0, stand.z);
    return new Promise(r => { a.res = () => { scene.remove(a.p); if(actors[id] === a) delete actors[id]; r(); }; });
  }
  function leaveGuests(){ return Promise.all(Object.values(actors).filter(a => ![ME, AIDE].includes(a.id)).map(a => leave(a.id))); }
  function stepActors(dt, t){
    let nearDoor = false;
    for(const a of Object.values(actors)){
      const p = a.p;
      if(a.path && a.path.length){
        const tgt = a.path[0]; tmp.set(tgt.x - p.position.x, 0, tgt.z - p.position.z); const d = tmp.length(); const sp = 1.7 * dt;
        if(d <= sp){ p.position.set(tgt.x, 0, tgt.z); a.path.shift(); }
        else { tmp.multiplyScalar(1 / d); p.position.addScaledVector(tmp, sp); const want = Math.atan2(tmp.x, tmp.z); let dy = want - p.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); p.rotation.y += dy * Math.min(1, dt * 10); }
        if(!a.path.length){
          if(a.state === "walking"){ placeSeated(a, a.seat); const r = a.res; a.res = null; if(r) r(); }
          else if(a.state === "leaving"){ const r = a.res; a.res = null; if(r) r(); }
        }
      }
      if(p.position.distanceTo(DOOR.in) < 1.9 || p.position.x > 4.6) nearDoor = true;
      animPerson(p, t, dt);
      // look at speaker / camera
      const look = p.userData.lookAt;
      if(look && a.state === "seated"){
        look.getWorldPosition ? look.getWorldPosition(tmp2) : tmp2.copy(look);
        const yaw = Math.atan2(tmp2.x - p.position.x, tmp2.z - p.position.z); let d = yaw - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
        p.userData.head.rotation.y += Math.max(-1, Math.min(1, d)) * .85;
      }
    }
    const want = nearDoor ? -1.35 : 0; doorPivot.rotation.y += (want - doorPivot.rotation.y) * Math.min(1, dt * 5);
  }
  function anchor(id, out){
    if(id === "tv"){ return tvG.userData.anchor.getWorldPosition(out); }
    const a = actors[id]; if(!a) return null;
    a.p.updateMatrixWorld(true); return a.p.userData.top.getWorldPosition(out);
  }
  const HP = v3();
  function headPos(id, out){ const a = actors[id]; if(!a) return null; const o = a.p.userData.hk && a.p.userData.hk.o; if(o){ faceOf(a, o, HP); return out.copy(a.hp); }
    a.p.updateMatrixWorld(true); a.p.userData.top.getWorldPosition(out); out.y -= .4; return out; }
  function talk(id, on){ const a = actors[id]; if(a) setTalking(a.p, on); }
  function mood(id, m){ const a = actors[id]; if(a) setMood(a.p, m === "sad" ? "worried" : m || "calm"); }
  function lookAll(id){
    const src = id === "tv" ? tvG.userData.anchor : actors[id] ? actors[id].p.userData.top : null;
    for(const a of Object.values(actors)){ a.p.userData.lookAt = a.id === id ? (a.id === "hokim" ? null : actors.hokim ? actors.hokim.p.userData.top : null) : src; }
  }
  // ---------- phone ----------
  let ringing = false, onPhone = false;
  function ring(on){ ringing = !!on; if(!on) handset.position.set(0, .085, -.055); }
  /** a video call: he sits and looks at the screen on the wall, the handset stays where it is */
  function phonePose(on){ onPhone = !!on; const h = actors.hokim; if(h) h.p.userData.anim = "idle"; }

  // ---------- camera shots ----------
  let shotCur = { pos: v3(0, 3.1, 6.6), tgt: v3(0, .95, -.3) }, shotFrom = null, shotT = 1, shotDur = 1;
  let shotKey = "wide", shotArg = null;
  let aspect = 1, bottomInset = 0, bottomTarget = 0, topInset = 0, vw = 1, vh = 1;
  const pointer = { x: 0, y: 0 };
  function computeShot(kind, arg){
    const portrait = aspect < 1; const fov = portrait ? 54 : 40; const tn = Math.tan(fov * Math.PI / 360);
    if(kind === "desk"){
      // the hokim's own view: from above his chair, looking down at the page
      const tgt = v3(0, .78, -1.14); const need = Math.max(.25 / tn, .34 / (tn * aspect)) * 1.35;
      const dir = v3(0, .84, -.54).normalize(); return { pos: tgt.clone().addScaledVector(dir, need), tgt, fov };
    }
    if(kind === "tv"){
      const tv = v3(2.35, 1.82, -3.3);
      if(portrait){ const need = Math.max(.7 / tn, 1.2 / (tn * aspect)); return { pos: tv.clone().add(v3(-.2, -.05, need)), tgt: tv, fov }; }
      // he sits on the left, the screen hangs on the right, the caller's words fit above the screen: the bars and the bubble take a part of the picture, so the camera steps back for them
      const z = (vh + Math.abs(bottomInset - topInset)) / Math.max(1, vh), tgt = v3(1.45, 1.5, -2.75), need = Math.min(6.6, Math.max(1.34 * z / tn, 2.45 * z / (tn * aspect)));
      return { pos: tgt.clone().addScaledVector(v3(-.06, .1, 1).normalize(), need), tgt, fov };
    }
    if(kind === "who" && arg){
      if(arg === "tv") return computeShot("tv");
      const sp = headPos(arg, v3());
      let lid = arg === "hokim" ? (mainGuest && actors[mainGuest] && actors[mainGuest].state === "seated" ? mainGuest : AIDE) : "hokim";
      const lp = actors[lid] ? headPos(lid, v3()) : null;
      if(sp && lp){
        const d = sp.clone().sub(lp); d.y = 0; d.normalize();
        const s1 = v3(-d.z, 0, d.x), s2 = s1.clone().negate();
        if(portrait){
          const toL = lp.clone().sub(sp); toL.y = 0; toL.normalize();
          const D = Math.min(sp.distanceTo(lp) * .72, 1.9);
          const pos = sp.clone().addScaledVector(toL, D); pos.y = sp.y + (drawPeople ? .18 : .38);
          pos.x = Math.max(-4.6, Math.min(4.6, pos.x)); pos.z = Math.max(-3.05, Math.min(6, pos.z));
          const tgt = sp.clone(); tgt.y -= drawPeople ? .10 : .3; return { pos, tgt, fov: 50 };
        }
        const back = .85, sideD = .55;
        const c1 = lp.clone().addScaledVector(d, -back).addScaledVector(s1, sideD), c2 = lp.clone().addScaledVector(d, -back).addScaledVector(s2, sideD);
        let pos = c1.z > c2.z + .05 ? c1 : c2.z > c1.z + .05 ? c2 : (Math.abs(c1.x) > Math.abs(c2.x) ? c1 : c2);
        pos.x = Math.max(-4.6, Math.min(4.6, pos.x)); pos.z = Math.max(-3.05, Math.min(6, pos.z));
        pos.y = lp.y + (portrait ? .55 : .42) - (drawPeople ? .2 : 0);
        const tgt = sp.clone(); tgt.y -= drawPeople ? .10 : portrait ? .32 : .22;
        return { pos, tgt, fov };
      }
      if(sp){ const tgt = sp.clone(); tgt.y -= drawPeople ? .10 : .25; return { pos: tgt.clone().add(v3(0, .6, 3)), tgt, fov }; }
    }
    // wide
    const tgt = v3(0, .9, -.15); const need = Math.max(2.35 / tn, (portrait ? 2.15 : 3.6) / (tn * aspect));
    const dir = v3(0, .43, .9).normalize(); return { pos: tgt.clone().addScaledVector(dir, need), tgt, fov };
  }
  function shot(kind = "wide", arg = null, dur = 1.1){
    const prevKind = shotKey; shotKey = kind; shotArg = arg;
    const s = computeShot(kind, arg);
    // big jumps between conversation shots are cuts (a glide would pass through furniture)
    const far = shotCur.pos.distanceTo(s.pos) > 2.2 && prevKind !== "wide" && kind !== "wide" && kind !== "desk";
    shotFrom = { pos: shotCur.pos.clone(), tgt: shotCur.tgt.clone(), fov: shotCur.fov || s.fov }; shotT = 0; shotDur = far ? .01 : Math.max(.01, dur);
    shotCur = { ...shotCur, to: s };
  }
  // ---------- render ----------
  let first = true, topTarget = 0;
  function resize(w, h){ vw = w; vh = h; aspect = w / h; }
  function setBottomInset(px){ bottomTarget = px; }
  function setTopInset(px){ topTarget = px; }
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function render(dt, t){
    const cv = renderer.domElement; const w = cv.clientWidth, h = cv.clientHeight; if(w !== vw || h !== vh) resize(w, h);
    // flag
    const fa = fgeo.attributes.position;
    for(let i = 0; i < fa.count; i++){ const x0 = fBase[i * 3] + .575; fa.array[i * 3 + 2] = Math.sin(x0 * 5 + t * 2.2) * .04 * x0; fa.array[i * 3 + 1] = fBase[i * 3 + 1] - x0 * x0 * .12; }
    fa.needsUpdate = true;
    stepActors(dt, t);
    if(ringing){ handset.position.y = .085 + Math.abs(Math.sin(t * 40)) * .012 * (Math.sin(t * 3) > 0 ? 1 : 0); ringLed.material.color.set(Math.sin(t * 8) > 0 ? "#ff3030" : "#331010"); } else ringLed.material.color.set("#331010");
    if(docAnim){ docAnim.t = Math.min(1, docAnim.t + dt / .55); const e = ease(docAnim.t); docMesh.position.lerpVectors(docAnim.from, docAnim.to, e); docMesh.position.y += Math.sin(e * Math.PI) * .08; docMesh.rotation.z = Math.PI + (1 - e) * .5; if(docAnim.t >= 1) docAnim = null; }
    // camera
    if(shotCur.to){
      const target = computeShot(shotKey, shotArg); // follow moving subjects
      shotT = Math.min(1, shotT + dt / (reduce ? .01 : shotDur)); const e = ease(shotT);
      const pos = shotFrom.pos.clone().lerp(target.pos, e), tgt = shotFrom.tgt.clone().lerp(target.tgt, e);
      shotCur.pos = pos; shotCur.tgt = tgt; shotCur.fov = shotFrom.fov + (target.fov - shotFrom.fov) * e;
      if(shotT >= 1) shotFrom = { pos: target.pos, tgt: target.tgt, fov: target.fov };
    }
    if(first){ const s = computeShot("wide"); shotCur = { pos: s.pos, tgt: s.tgt, fov: s.fov }; shotFrom = { ...shotCur }; first = false; }
    bottomInset += (bottomTarget - bottomInset) * Math.min(1, dt * 7); topInset += (topTarget - topInset) * Math.min(1, dt * 7);
    camera.fov = shotCur.fov || 40;
    const drift = reduce ? 0 : shotKey === "desk" ? .15 : 1;
    camera.position.set(shotCur.pos.x + (Math.sin(t * .23) * .05 + pointer.x * .12) * drift, shotCur.pos.y + (Math.sin(t * .31) * .03 - pointer.y * .06) * drift, shotCur.pos.z);
    camera.lookAt(shotCur.tgt);
    const shift = (bottomInset - topInset) / 2, fullH = h + 2 * Math.abs(shift);
    if(Math.abs(shift) > .5) camera.setViewOffset(w, fullH, 0, Math.abs(shift) + shift, w, h); else camera.clearViewOffset();
    camera.aspect = w / fullH; camera.updateProjectionMatrix();
    lookOut();
    // TV (live town render)
    if(tvMode === "live"){
      const N = opts.lowPower ? 8 : 4; tvFrame++; // the town is a big picture: the television shows every fourth frame of it
      if(tvFrame % N === 1){
        const c = W.camFor(tvLoc, .8); tvAng += dt * N * .04;
        const off = c.pos.clone().sub(c.t); off.applyAxisAngle(v3(0, 1, 0), Math.sin(tvAng) * .35);
        tvCam.position.copy(c.t).add(off); tvCam.lookAt(c.t);
        W.renderTo(rt, tvCam);
      }
    }
    if(drawPeople) drawPeople(scene, camera, dt, { H: 1.84, floor: 0, shade: false });
    renderer.render(scene, camera);
  }
  function onPointer(e){ const r = renderer.domElement.getBoundingClientRect(); pointer.x = ((e.clientX - r.left) / r.width - .5) * 2; pointer.y = ((e.clientY - r.top) / r.height - .5) * 2; }
  window.addEventListener("pointermove", onPointer);
  setTOD("day"); tvLive("tuman"); if(LIVE) drawTvCap(tr(W.locs.tuman.name), true);
  return {
    /** the first look at this room must not stop the game: its programs, pictures and shadows are made ready behind the start window */
    warm: async () => { const put = () => { if(drawPeople) drawPeople(scene, camera, 0, { H: 1.84, floor: 0, shade: false }); }; put(); await warm(renderer, scene, camera); put(); rehearse(renderer, scene, camera, o => o.geometry && o.geometry.instanceCount === 0); if(LIVE){ W.rehearseTo(rt, tvCam); lookOut(); } },
    /** the weather has changed: the windows show it */ outside: () => { outOld = true; },
    scene, camera, seats: SEATS,
    render, resize, setTOD, setSeason, setBottomInset, setTopInset,
    setActor, enter, leave, leaveGuests, freeSeat, has: id => !!actors[id] && actors[id].state !== "leaving",
    anchor, talk, mood, lookAll, shot, shotKey: () => shotKey, setDoc, doc: () => doc,
    tvLive, tvCall, ring, phonePose, /** the words on the television again: the language was changed */ relabel: () => { if(tvMode === "live") tvLive(tvLoc); },
    dispose: () => { window.removeEventListener("pointermove", onPointer); rt.dispose(); if(rtW) rtW.dispose(); }
  };
}
