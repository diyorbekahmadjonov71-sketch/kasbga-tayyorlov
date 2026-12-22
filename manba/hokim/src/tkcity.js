// Taxi game city: a grid of Tashkent-like blocks with two-lane-each-way streets, traffic lights, cameras,
// filling stations, landmarks, trees and lamps; plus traffic and pedestrians that follow the lights.
// Units are metres. x runs east, z runs south. Traffic keeps to the right.
import { THREE, Batcher, rbox, box, cyl, sph, cone, mat, textTex, rng } from "./tkkit.js";
import { makeVehicle, carMix } from "./cars.js";
import { personSpec, makePerson, animPerson } from "./people.js";
import { POIS, STREETS_X, STREETS_Z, FUEL } from "./tkdata.js";

export const NB = 7, P = 84, RW = 14, HW = RW / 2, CURB = .15;
export const X = i => (i - NB / 2) * P;
export const HALF = NB * P / 2;
const LANES = [1.75, 5.25];

// ---------- traffic light phases: every crossing runs a 30 s cycle, neighbours offset by half ----------
export function lightOf(i, j, axis, T){
  const tt = ((T + ((i + j) % 2) * 15) % 30 + 30) % 30;
  if(axis === "z") return tt < 13 ? "g" : tt < 15 ? "y" : "r";
  return tt < 15 ? "r" : tt < 28 ? "g" : "y";
}
// seconds of green left for traffic on an axis (0 when not green)
export function greenLeft(i, j, axis, T){
  const tt = ((T + ((i + j) % 2) * 15) % 30 + 30) % 30;
  if(axis === "z") return tt < 13 ? 13 - tt : 0;
  return tt >= 15 && tt < 28 ? 28 - tt : 0;
}

// a window-grid texture: one tile is one 3 m bay of one floor
// (the night map is a 4 x 4 bay tile with some windows lit, repeated at a quarter scale)
function facadeTex(wall, lit, seed = 1){
  const r = rng(seed * 31 + 7);
  const n = lit ? 4 : 1, c = document.createElement("canvas"); c.width = c.height = 64 * n; const x = c.getContext("2d");
  x.fillStyle = lit ? "#000000" : wall; x.fillRect(0, 0, 64 * n, 64 * n);
  for(let a = 0; a < n; a++) for(let b = 0; b < n; b++){
    const ox = a * 64, oy = b * 64;
    if(lit){ if(r() < .45){ x.fillStyle = r() < .3 ? "#cfe4ff" : "#ffd98a"; x.fillRect(ox + 14, oy + 14, 36, 30); } continue; }
    x.fillStyle = "rgba(0,0,0,.07)"; x.fillRect(ox, oy + 58, 64, 6);
    x.fillStyle = "#3c4f63"; x.fillRect(ox + 14, oy + 14, 36, 30);
    x.fillStyle = "#e9edf0"; x.fillRect(ox + 30, oy + 14, 3, 30); x.fillRect(ox + 14, oy + 28, 36, 2); x.fillStyle = "rgba(255,255,255,.18)"; x.fillRect(ox + 16, oy + 16, 12, 10);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  if(lit) t.repeat.set(1 / n, 1 / n);
  return t;
}
// a box whose side faces repeat a texture once per 3 m
function bayBox(w, h, d, bay = 3){
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  for(let f = 0; f < 6; f++){
    const sx = f < 2 ? d / bay : f < 4 ? 0 : w / bay, sy = f < 2 || f > 3 ? h / bay : 0;
    for(let k = 0; k < 4; k++){ const i = f * 4 + k; uv.setXY(i, uv.getX(i) * sx, uv.getY(i) * sy); }
  }
  return g;
}

export function buildCity(scene, o = {}){
  const R = rng(20261221);
  const low = !!o.lowPower;
  const root = new THREE.Group(); scene.add(root);
  const B = new Batcher();
  const M = {
    asphalt: mat("#3b3f45", { r: .95 }), walk: mat("#b9b4aa", { r: .9 }), curb: mat("#d9d6cf", { r: .8 }), grass: mat("#6f9d4e", { r: 1 }), yard: mat("#a7a08f", { r: 1 }),
    line: mat("#f2f2ee", { r: .7 }), yel: mat("#f2c14e", { r: .7 }), pole: mat("#5d646c", { r: .5, m: .5 }), dark: mat("#23272c", { r: .6 }),
    trunk: mat("#b7ab96", { r: .9 }), leaf: mat("#4f8a3a", { r: .9, flat: true }), leaf2: mat("#5f9a40", { r: .9, flat: true }),
    roof: mat("#7d7a74", { r: .95 }), glassB: mat("#4f86b8", { r: .1, m: .6 }), glassT: mat("#6fa3c9", { r: .08, m: .7 }), white: mat("#f1efe9", { r: .7 }),
    dome: mat("#2c7cc0", { r: .35, m: .2 }), gold: mat("#d9a832", { r: .3, m: .8 }), red: mat("#c0392b", { r: .6 }), stall: mat("#e9e2cf", { r: .8 }),
    pump: mat("#e8ecef", { r: .5 }), canopy: mat("#f4f4f2", { r: .6 }), green: mat("#2f9a5c", { r: .6 }), water: mat("#5aa9d6", { r: .1, m: .3 }), bench: mat("#8a6a48", { r: .8 })
  };
  const LAMP = new THREE.MeshStandardMaterial({ color: "#fff6d8", emissive: "#ffe9a8", emissiveIntensity: .2, roughness: .4 });
  const WALLS = ["#e8dcc4", "#dcd7cb", "#cfe0e8", "#efe6d2", "#d9b8a0", "#e6e1f0"].map((c, q) => new THREE.MeshStandardMaterial({ map: facadeTex(c), roughness: .9, emissive: "#ffffff", emissiveMap: facadeTex(c, true, q + 1), emissiveIntensity: 0 }));

  // ---------- ground: asphalt under the whole city, raised blocks with sidewalks ----------
  const SZ = HALF + 120;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(SZ * 2 + 600, SZ * 2 + 600), mat("#86a35c", { r: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.02; ground.receiveShadow = true; root.add(ground);
  const asphalt = new THREE.Mesh(new THREE.PlaneGeometry(NB * P + RW + 2, NB * P + RW + 2), M.asphalt); asphalt.rotation.x = -Math.PI / 2; asphalt.receiveShadow = true; root.add(asphalt);

  const blocks = [], colliders = [], spots = [], stations = [], cams = [], radars = [], lampsAt = [];
  const blockAt = (bi, bj) => blocks[bj * NB + bi];
  // which blocks hold what
  const order = []; for(let bj = 0; bj < NB; bj++) for(let bi = 0; bi < NB; bi++) order.push([bi, bj]);
  const kinds = new Array(NB * NB).fill("uy");
  const put = (bi, bj, k) => { kinds[bj * NB + bi] = k; };
  put(3, 3, "park"); put(1, 1, "bozor"); put(5, 1, "univ"); put(2, 5, "vokzal"); put(4, 2, "city"); put(1, 4, "maktab"); put(5, 5, "shifo"); put(3, 1, "teatr"); put(5, 3, "savdo"); put(0, 3, "station"); put(6, 4, "station"); put(3, 6, "metan");
  const poiBlock = { chorsu: [1, 1], park: [3, 3], metro1: [2, 3], metro2: [4, 4], maktab: [1, 4], shifo: [5, 5], univ: [5, 1], vokzal: [2, 5], teatr: [3, 1], savdo: [5, 3], city: [4, 2], osh: [2, 2], somsa: [0, 1], lavash: [4, 5], pitsa: [6, 2], dori: [3, 4], gul: [2, 0], market: [6, 6] };

  for(const [bi, bj] of order){
    const x0 = X(bi) + HW, x1 = X(bi + 1) - HW, z0 = X(bj) + HW, z1 = X(bj + 1) - HW;
    const k = kinds[bj * NB + bi];
    const b = { bi, bj, x0, x1, z0, z1, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, kind: k, pois: [] };
    blocks.push(b);
    let cz1 = z1;
    if(k === "station" || k === "metan") cz1 = z1 - 26; // drive-in lot on the south side
    colliders.push({ x0, x1, z0, z1: cz1 });
    // raised slab: sidewalk ring and inner ground
    const w = x1 - x0, h = cz1 - z0;
    B.add(box(w, CURB, h), M.walk, b.cx, CURB / 2, (z0 + cz1) / 2);
    B.add(box(w - 7, .02, h - 7), k === "park" ? M.grass : k === "uy" || k === "maktab" ? M.yard : M.walk, b.cx, CURB + .01, (z0 + cz1) / 2);
    // curbs
    B.add(box(w, CURB + .02, .25), M.curb, b.cx, CURB / 2, z0 + .12); B.add(box(w, CURB + .02, .25), M.curb, b.cx, CURB / 2, cz1 - .12);
    B.add(box(.25, CURB + .02, h), M.curb, x0 + .12, CURB / 2, (z0 + cz1) / 2); B.add(box(.25, CURB + .02, h), M.curb, x1 - .12, CURB / 2, (z0 + cz1) / 2);
    // trees along the sidewalk (plane trees)
    const tree = (tx, tz, s = 1) => {
      B.add(cyl(.18 * s, .24 * s, 3.2 * s, 6), M.trunk, tx, CURB + 1.6 * s, tz);
      const ic = new THREE.IcosahedronGeometry(1, 0);
      B.add(ic, R() < .5 ? M.leaf : M.leaf2, tx, CURB + 4.2 * s, tz, R() * 3, 2.3 * s, 1.9 * s, 2.3 * s);
      B.add(ic, M.leaf, tx + .9 * s, CURB + 3.5 * s, tz - .5 * s, R() * 3, 1.5 * s, 1.3 * s, 1.5 * s);
    };
    const step = low ? 22 : 15;
    for(let t = x0 + 6; t < x1 - 4; t += step){ tree(t, z0 + 1.6); if(cz1 === z1) tree(t + 4, z1 - 1.6); }
    for(let t = z0 + 8; t < cz1 - 4; t += step){ tree(x0 + 1.6, t); tree(x1 - 1.6, t + 4); }
    // pickup spots on the four sides (road point in the curb lane, heading with the traffic there)
    const sides = [
      { s: "n", x: b.cx, z: z0 - 5.4, hx: 1, hz: 0, wx: b.cx, wz: z0 + 1.8 },
      { s: "s", x: b.cx, z: z1 + 5.4, hx: -1, hz: 0, wx: b.cx, wz: z1 - 1.8 },
      { s: "w", x: x0 - 5.4, z: b.cz, hx: 0, hz: -1, wx: x0 + 1.8, wz: b.cz },
      { s: "e", x: x1 + 5.4, z: b.cz, hx: 0, hz: 1, wx: x1 - 1.8, wz: b.cz }
    ];
    b.sides = sides.filter(sd => !((k === "station" || k === "metan") && sd.s === "s"));
    for(const sd of b.sides){ sd.block = b; spots.push(sd); }
    // street names for addresses
    b.addr = { n: STREETS_Z[bj], s: STREETS_Z[bj + 1], w: STREETS_X[bi], e: STREETS_X[bi + 1] };
  }
  // border: everything outside the outer ring is solid
  const E = HALF + HW;
  colliders.push({ x0: -E - 400, x1: E + 400, z0: -E - 400, z1: -E }, { x0: -E - 400, x1: E + 400, z0: E, z1: E + 400 }, { x0: -E - 400, x1: -E, z0: -E, z1: E }, { x0: E, x1: E + 400, z0: -E, z1: E });
  // outer verge with trees
  for(let t = -E; t < E; t += low ? 24 : 14){
    for(const [tx, tz] of [[t, -E - 3], [t + 6, E + 3], [-E - 3, t + 3], [E + 3, t]]){
      B.add(cyl(.2, .26, 3.4, 6), M.trunk, tx, 1.7, tz);
      B.add(new THREE.IcosahedronGeometry(1, 0), M.leaf, tx, 4.4, tz, R() * 3, 2.5, 2, 2.5);
    }
  }
  B.add(box(2 * E + 8, CURB, 4), M.walk, 0, CURB / 2, -E - 2); B.add(box(2 * E + 8, CURB, 4), M.walk, 0, CURB / 2, E + 2);
  B.add(box(4, CURB, 2 * E), M.walk, -E - 2, CURB / 2, 0); B.add(box(4, CURB, 2 * E), M.walk, E + 2, CURB / 2, 0);

  // ---------- road markings ----------
  for(let n = 0; n <= NB; n++){
    const c = X(n);
    for(let s = 0; s < NB; s++){
      const a = X(s) + HW, bb = X(s + 1) - HW, mid = (a + bb) / 2, L = bb - a;
      // centre double line, dashed lane lines, stop lines and zebras at both ends
      for(const [ax, cc] of [["x", c], ["z", c]]){
        const put2 = (along, across, w, d, m2) => ax === "x" ? B.add(box(w, .02, d), m2, along, .015, cc + across) : B.add(box(d, .02, w), m2, cc + across, .015, along);
        put2(mid, -.14, L - 12, .12, M.line); put2(mid, .14, L - 12, .12, M.line);
        for(let t = a + 9; t < bb - 9; t += 6){ put2(t, 3.5, 3, .12, M.line); put2(t, -3.5, 3, .12, M.line); }
        // stop lines (right half of each approach) and zebra crossings
        put2(a + 5.2, -3.5, .4, 7, M.line); put2(bb - 5.2, 3.5, .4, 7, M.line);
        for(const zc of [a + 2.4, bb - 2.4]) for(let q = -6; q <= 6; q += 1.4) put2(zc, q, 3, .7, M.line);
      }
    }
  }

  // ---------- intersections: traffic lights (materials toggled per phase group) ----------
  const LM = {};
  for(const g of [0, 1]) for(const ax of ["x", "z"]) for(const c of ["r", "y", "g"]){
    const col = c === "r" ? "#ff3b30" : c === "y" ? "#ffb020" : "#30d158";
    LM[g + ax + c] = new THREE.MeshStandardMaterial({ color: "#1b1d20", emissive: col, emissiveIntensity: 0, roughness: .3 });
  }
  const nodes = [];
  const camRand = rng(77);
  for(let j = 0; j <= NB; j++) for(let i = 0; i <= NB; i++){
    const nx = X(i), nz = X(j), g = (i + j) % 2;
    const node = { i, j, x: nx, z: nz, cam: false };
    nodes.push(node);
    // one head per approach, on the near right corner, facing the cars that come
    const heads = [
      { ax: "x", px: nx - HW - 1.2, pz: nz + HW + 1.2, ry: -Math.PI / 2, has: i > 0 },   // eastbound cars come from the west
      { ax: "x", px: nx + HW + 1.2, pz: nz - HW - 1.2, ry: Math.PI / 2, has: i < NB },   // westbound
      { ax: "z", px: nx - HW - 1.2, pz: nz - HW - 1.2, ry: Math.PI, has: j > 0 },        // southbound come from the north
      { ax: "z", px: nx + HW + 1.2, pz: nz + HW + 1.2, ry: 0, has: j < NB }              // northbound
    ];
    for(const hd of heads){
      if(!hd.has) continue;
      B.add(cyl(.09, .11, 4.6, 6), M.pole, hd.px, 2.3, hd.pz);
      const fx = Math.sin(hd.ry), fz = Math.cos(hd.ry); // the head faces the approaching cars
      const hx = hd.px + fx * .25, hz = hd.pz + fz * .25;
      B.add(box(.42, 1.15, .32), M.dark, hx, 3.9, hz, hd.ry);
      ["r", "y", "g"].forEach((c, q) => B.add(cyl(.13, .13, .06, 10).rotateX(Math.PI / 2), LM[g + hd.ax + c], hx + fx * .17, 4.3 - q * .38, hz + fz * .17, hd.ry));
    }
    // street lamps at the corners
    for(const [sx, sz] of [[-1, -1], [1, 1]]){
      const lx = nx + sx * (HW + .6), lz = nz + sz * (HW + 4);
      if(Math.abs(lx) > E || Math.abs(lz) > E) continue;
      B.add(cyl(.08, .1, 7, 6), M.pole, lx, 3.5, lz); B.add(box(1.6, .1, .14), M.pole, lx - sx * .8, 7, lz); B.add(box(.5, .14, .3), LAMP, lx - sx * 1.5, 6.9, lz);
      lampsAt.push([lx - sx * 1.5, lz]);
    }
    // cameras at about a third of the crossings
    if(i > 0 && i < NB && j > 0 && j < NB && camRand() < .38){ node.cam = true; cams.push(node); }
  }
  for(const n of cams){
    const px = n.x + HW + 1.6, pz = n.z - HW - 3.5;
    B.add(cyl(.1, .12, 6, 6), M.pole, px, 3, pz); B.add(box(2.6, .12, .12), M.pole, px - 1.3, 5.9, pz);
    B.add(box(.5, .3, .7), M.white, px - 2.4, 5.7, pz); B.add(box(.3, .2, .1), M.dark, px - 2.4, 5.7, pz + .38);
  }
  const nodeAt = (i, j) => nodes[j * (NB + 1) + i];

  // ---------- road segments with names and limits ----------
  const segs = [];
  for(let n = 0; n <= NB; n++) for(let s = 0; s < NB; s++){
    for(const ax of ["x", "z"]){
      const main = n === 0 || n === NB || n === 3 || n === 4;
      const seg = { ax, c: X(n), n, s, a: X(s), b: X(s + 1), name: ax === "x" ? STREETS_Z[n] : STREETS_X[n], limit: main ? 70 : 60 };
      segs.push(seg);
    }
  }
  // school zone around the school block
  const sch = blockAt(1, 4);
  for(const sg of segs){
    const nearX = sg.ax === "x" && (sg.n === 4 || sg.n === 5) && sg.s === 1, nearZ = sg.ax === "z" && (sg.n === 1 || sg.n === 2) && sg.s === 4;
    if(nearX || nearZ) sg.limit = 40, sg.school = true;
  }
  const segAt = (ax, n, s) => segs.find(q => q.ax === ax && q.n === n && q.s === s);
  // radar cameras in the middle of some segments, with warning signs
  const radarSegs = [segAt("x", 3, 1), segAt("x", 3, 5), segAt("z", 4, 2), segAt("z", 4, 5), segAt("x", 0, 3), segAt("z", 7, 3), segAt("x", 4, 1), segAt("z", 3, 0), segAt("x", 7, 4), segAt("z", 0, 5)];
  const signTex = {}, signMat = v => signTex[v] || (signTex[v] = new THREE.MeshStandardMaterial({ map: limitTex(v), roughness: .6 }));
  const camSignM = new THREE.MeshStandardMaterial({ map: camTex(), roughness: .6 });
  for(const sg of radarSegs){
    if(!sg) continue;
    const mid = (sg.a + sg.b) / 2;
    const rx = sg.ax === "x" ? mid : sg.c + HW + 1.5, rz = sg.ax === "x" ? sg.c - HW - 1.5 : mid;
    radars.push({ seg: sg, x: sg.ax === "x" ? mid : sg.c, z: sg.ax === "x" ? sg.c : mid, px: rx, pz: rz });
    B.add(cyl(.1, .12, 5.5, 6), M.pole, rx, 2.75, rz); B.add(box(.55, .42, .55), M.white, rx, 5.6, rz); B.add(box(.3, .2, .6), M.dark, rx, 5.6, rz);
  }
  // signs: speed limit at the start of each approach (right side), camera warning before radars
  const signs = new THREE.Group(); root.add(signs);
  const disc = new THREE.CircleGeometry(.42, 20), sq = new THREE.PlaneGeometry(.7, .7);
  const addSign = (geo, m2, x, z, ry, y = 2.4) => {
    B.add(cyl(.04, .04, y, 5), M.pole, x, y / 2, z);
    const s = new THREE.Mesh(geo, m2); s.position.set(x, y + .2, z); s.rotation.y = ry; signs.add(s);
  };
  for(const sg of segs){
    // eastbound / southbound start at a, westbound / northbound start at b
    if(sg.ax === "x"){
      addSign(disc, signMat(sg.limit), sg.a + HW + 7, sg.c + HW + 1.2, -Math.PI / 2);
      addSign(disc, signMat(sg.limit), sg.b - HW - 7, sg.c - HW - 1.2, Math.PI / 2);
    } else {
      addSign(disc, signMat(sg.limit), sg.c - HW - 1.2, sg.a + HW + 7, Math.PI);
      addSign(disc, signMat(sg.limit), sg.c + HW + 1.2, sg.b - HW - 7, 0);
    }
  }
  for(const r of radars){
    const sg = r.seg, mid = (sg.a + sg.b) / 2;
    if(sg.ax === "x"){ addSign(sq, camSignM, mid - 24, sg.c + HW + 1.2, -Math.PI / 2, 2.9); addSign(sq, camSignM, mid + 24, sg.c - HW - 1.2, Math.PI / 2, 2.9); }
    else { addSign(sq, camSignM, sg.c - HW - 1.2, mid - 24, Math.PI, 2.9); addSign(sq, camSignM, sg.c + HW + 1.2, mid + 24, 0, 2.9); }
  }
  for(const n of cams){ addSign(sq, camSignM, n.x - HW - 1.2, n.z + HW + 12, -Math.PI / 2, 2.9); }

  // ---------- buildings ----------
  const labels = new THREE.Group(); root.add(labels);
  const boardTex = {};
  const board = (text, x, y, z, ry, w = 6, h = 1.3, fg = "#ffffff", bg = "#1f5f8b") => {
    const key = text + fg + bg; const t = boardTex[key] || (boardTex[key] = textTex(text, { w: 512, h: Math.round(512 * h / w), fg, bg }));
    const m2 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .6, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: .15 }));
    m2.position.set(x, y, z); m2.rotation.y = ry; labels.add(m2); return m2;
  };
  const panel = (x, z, w, d, floors, wall, ry = 0) => {
    const h = floors * 3 + .6;
    B.addM(bayBox(w, h, d), WALLS[wall % WALLS.length], new THREE.Matrix4().compose(new THREE.Vector3(x, CURB + h / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(1, 1, 1)));
    B.add(box(w + .4, .5, d + .4), M.roof, x, CURB + h + .25, z, ry);
    return h;
  };
  const sideFacing = (b, s) => b.sides.find(q => q.s === s) || b.sides[0];
  for(const b of blocks){
    const { x0, x1, z0, z1, cx, cz } = b, w = x1 - x0, d = z1 - z0, k = b.kind, wr = () => Math.floor(R() * 6);
    if(k === "uy"){
      // panel houses on two or three sides, a courtyard with trees inside
      const f = [5, 5, 7, 9, 9, 12][Math.floor(R() * 6)];
      panel(cx, z0 + 12, w - 16, 12, f, wr());
      if(R() < .7) panel(cx, z1 - 12, w - 16, 12, [5, 7, 9][Math.floor(R() * 3)], wr());
      if(R() < .5) panel(x0 + 12, cz, 12, d - 40, [4, 5, 9][Math.floor(R() * 3)], wr());
      for(let t = 0; t < 4; t++){ const tx = cx - 12 + R() * 24, tz = cz - 8 + R() * 16; B.add(cyl(.2, .25, 3, 6), M.trunk, tx, CURB + 1.5, tz); B.add(new THREE.IcosahedronGeometry(1, 0), M.leaf2, tx, CURB + 4, tz, R() * 3, 2.2, 1.8, 2.2); }
    } else if(k === "park"){
      // fountain, paths, benches and many trees
      B.add(cyl(7, 7.4, .6, 24), M.white, cx, CURB + .3, cz); B.add(cyl(6.3, 6.3, .2, 24), M.water, cx, CURB + .55, cz);
      B.add(cyl(.8, 1.1, 2.2, 12), M.white, cx, CURB + 1.4, cz); B.add(sph(.9, 12, 8), M.water, cx, CURB + 2.8, cz);
      B.add(box(w - 8, .03, 3), M.walk, cx, CURB + .03, cz); B.add(box(3, .03, d - 8), M.walk, cx, CURB + .03, cz);
      for(let t = 0; t < (low ? 14 : 30); t++){ const tx = x0 + 6 + R() * (w - 12), tz = z0 + 6 + R() * (d - 12); if(Math.abs(tx - cx) < 9 && Math.abs(tz - cz) < 9) continue; if(Math.abs(tx - cx) < 3 || Math.abs(tz - cz) < 3) continue; B.add(cyl(.2, .26, 3.4, 6), M.trunk, tx, CURB + 1.7, tz); B.add(new THREE.IcosahedronGeometry(1, 0), R() < .5 ? M.leaf : M.leaf2, tx, CURB + 4.5, tz, R() * 3, 2.6, 2.1, 2.6); }
      for(const [bx, bz] of [[cx - 12, cz + 2.4], [cx + 12, cz - 2.4], [cx + 2.4, cz - 14], [cx - 2.4, cz + 14]]) B.add(box(2, .5, .6), M.bench, bx, CURB + .25, bz);
    } else if(k === "bozor"){
      // a big blue dome on a round hall, stalls around it
      B.add(cyl(19, 19, 6, 32), M.white, cx, CURB + 3, cz); B.add(cyl(19.6, 19.6, .6, 32), M.dome, cx, CURB + 6.2, cz);
      B.add(sph(18, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.dome, cx, CURB + 6.4, cz); B.add(cyl(.3, .3, 3, 6), M.gold, cx, CURB + 25.5, cz);
      for(let q = 0; q < 12; q++){ const a = q / 12 * Math.PI * 2; B.add(box(4, 2.6, 3), M.stall, cx + Math.cos(a) * 27, CURB + 1.3, cz + Math.sin(a) * 27, -a); B.add(box(4.6, .2, 3.6), q % 2 ? M.red : M.dome, cx + Math.cos(a) * 27, CURB + 2.7, cz + Math.sin(a) * 27, -a); }
    } else if(k === "univ"){
      panel(cx, z0 + 16, w - 14, 16, 4, 3);
      for(let q = -5; q <= 5; q++) B.add(cyl(.5, .5, 10, 10), M.white, cx + q * 4.2, CURB + 5, z0 + 7.2);
      B.add(box(w - 12, 1.2, 4), M.white, cx, CURB + 10.6, z0 + 7.6);
    } else if(k === "vokzal"){
      B.add(box(w - 10, 12, 18), M.white, cx, CURB + 6, z0 + 16); B.add(box(w - 8, .8, 19), M.roof, cx, CURB + 12.4, z0 + 16);
      B.add(box(6, 26, 6), M.white, cx, CURB + 13, z0 + 9); B.add(cone(4.6, 6, 4).rotateY(Math.PI / 4), M.dome, cx, CURB + 29, z0 + 9);
      B.add(cyl(1.6, 1.6, .3, 20).rotateX(Math.PI / 2), M.dark, cx, CURB + 21, z0 + 5.9);
      for(let q = 0; q < 6; q++) B.add(box(w - 10, .3, .3), M.pole, cx, CURB + .3, z1 - 6 - q * 2.4);
    } else if(k === "city"){
      // glass towers of the business district
      const t1 = 78, t2 = 58, t3 = 42;
      B.add(box(16, t1, 16), M.glassT, cx - 14, CURB + t1 / 2, cz - 10); B.add(box(14, t2, 14), M.glassB, cx + 14, CURB + t2 / 2, cz - 6); B.add(box(20, t3, 12), M.glassT, cx, CURB + t3 / 2, cz + 18);
      B.add(box(16.4, 1.2, 16.4), M.white, cx - 14, CURB + t1 + .6, cz - 10); B.add(box(14.4, 1.2, 14.4), M.white, cx + 14, CURB + t2 + .6, cz - 6);
    } else if(k === "maktab"){
      panel(cx, z0 + 14, w - 18, 14, 3, 3); panel(x1 - 14, cz + 8, 12, 28, 3, 3);
      B.add(box(24, .03, 16), M.green, cx - 6, CURB + .03, cz + 14);
    } else if(k === "shifo"){
      panel(cx, cz - 6, w - 16, 18, 6, 1); panel(cx + 14, z1 - 12, 22, 12, 3, 1);
    } else if(k === "teatr"){
      B.add(box(34, 12, 26), M.white, cx, CURB + 6, cz); B.add(sph(11, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.dome, cx, CURB + 12, cz);
      for(let q = -3; q <= 3; q++) B.add(cyl(.6, .6, 11, 10), M.white, cx + q * 4.6, CURB + 5.5, cz - 15);
      B.add(box(34, 1.4, 4), M.white, cx, CURB + 11.6, cz - 15);
    } else if(k === "savdo"){
      B.add(box(w - 12, 16, d - 20), M.glassB, cx, CURB + 8, cz + 2); B.add(box(w - 11, 1, d - 19), M.white, cx, CURB + 16.5, cz + 2);
      B.add(box(w - 12, 3, 1), M.white, cx, CURB + 13, z0 + 9.5);
    } else if(k === "station" || k === "metan"){
      // building at the back, lot with canopy and pumps at the front (south side)
      panel(cx, z0 + 12, w - 30, 10, 1, 3);
      const lz = z1 - 13;
      B.add(box(w - 4, .02, 26), M.asphalt, cx, .01, lz);
      B.add(box(26, .5, 12), M.canopy, cx, 5.6, lz); for(const sx of [-10, 10]) B.add(cyl(.25, .25, 5.4, 8), M.pole, cx + sx, 2.7, lz);
      B.add(box(26.2, .9, 12.2), k === "metan" ? M.green : M.red, cx, 6.2, lz);
      const pumps = [];
      for(const sx of [-6, 6]){ B.add(box(1.4, .25, 4), M.curb, cx + sx, .12, lz); B.add(box(.9, 1.7, .7), M.pump, cx + sx, 1.1, lz); B.add(box(.92, .4, .72), k === "metan" ? M.green : M.red, cx + sx, 1.8, lz); pumps.push({ x: cx + sx, z: lz }); }
      colliders.push({ x0: cx - 6.7, x1: cx - 5.3, z0: lz - 2, z1: lz + 2 }, { x0: cx + 5.3, x1: cx + 6.7, z0: lz - 2, z1: lz + 2 });
      const st = FUEL.stations.find(q => q.id === (k === "metan" ? "m" : stations.some(z => z.id === "a") ? "b" : "a"));
      stations.push({ ...st, x: cx, z: lz, x0: x0 + 2, x1: x1 - 2, z0: z1 - 26, z1: z1, pumps, block: b });
      board(st.kind === "metan" ? "METAN" : "AYoQSh", cx, 6.2, lz + 6.15, 0, 10, 1.1, "#ffffff", st.kind === "metan" ? "#2f9a5c" : "#c0392b");
      board((st.kind === "metan" ? "Metan " : "AI-92 ") + st.price.toLocaleString("ru-RU") + " so'm", cx + 18, 4.6, z1 - 3, 0, 9, 1.8, "#10242a", "#ffd54a");
      B.add(cyl(.12, .12, 3.6, 6), M.pole, cx + 18, 1.8, z1 - 3.1);
    }
  }
  // places: shops and landmarks get a board over the entrance side
  const poiOut = [];
  for(const p of POIS){
    const [bi, bj] = poiBlock[p.id]; const b = blockAt(bi, bj); if(!b) continue;
    const side = p.kind === "metro" ? sideFacing(b, "e") : p.kind === "taom" || p.kind === "dori" || p.kind === "dokon" ? sideFacing(b, ["n", "s", "w", "e"][bi % 4]) : sideFacing(b, "n");
    const P2 = { ...p, block: b, spot: side };
    b.pois.push(P2); poiOut.push(P2);
    const bx = side.wx + (side.s === "w" ? 3.5 : side.s === "e" ? -3.5 : 0), bz = side.wz + (side.s === "n" ? 3.5 : side.s === "s" ? -3.5 : 0);
    const ry = side.s === "n" ? Math.PI : side.s === "s" ? 0 : side.s === "w" ? -Math.PI / 2 : Math.PI / 2;
    if(p.kind === "metro"){
      // entrance pavilion with the big M
      B.add(box(7, 3.6, 5), M.white, bx, CURB + 1.8, bz, ry); B.add(box(7.6, .5, 5.6), M.dome, bx, CURB + 3.8, bz, ry);
      const mx = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), new THREE.MeshStandardMaterial({ map: textTex("M", { w: 128, h: 128, fg: "#ffffff", bg: "#1f6fb5" }), emissive: "#ffffff", emissiveIntensity: .2, roughness: .5 }));
      const fx = Math.sin(ry), fz = Math.cos(ry);
      const pole = new THREE.Mesh(cyl(.08, .08, 5, 6), M.pole); pole.position.set(bx + fx * 3.4 + 4 * Math.cos(ry), CURB + 2.5, bz + fz * 3.4 - 4 * Math.sin(ry)); labels.add(pole);
      mx.position.set(pole.position.x, CURB + 5.4, pole.position.z); mx.rotation.y = ry; labels.add(mx);
      board(p.n, bx + fx * 2.55, CURB + 3.1, bz + fz * 2.55, ry, 6, 1, "#ffffff", "#1f6fb5");
    } else if(p.kind === "taom" || p.kind === "dori" || p.kind === "dokon"){
      // a ground-floor shop: awning and a sign on the building line
      const fx = Math.sin(ry), fz = Math.cos(ry);
      const col = p.kind === "dori" ? "#2f9a5c" : p.kind === "dokon" ? "#7a3fb0" : "#c0392b";
      B.add(box(9, .2, 2.2), mat(col, { r: .7 }), bx + fx * 1.1, CURB + 3.1, bz + fz * 1.1, ry);
      B.add(box(9, 3.4, 4), M.white, bx - fx * 2, CURB + 1.7, bz - fz * 2, ry);
      board(p.n, bx + fx * .02, CURB + 4, bz + fz * .02, ry, 8, 1.2, "#ffffff", col);
    } else {
      const fx = Math.sin(ry), fz = Math.cos(ry);
      const big = { bozor: [16, 2.2, 26, "#2c7cc0"], univ: [14, 1.6, 12, "#1f4f7a"], vokzal: [16, 2, 13, "#1f4f7a"], city: [18, 2, 8, "#10242a"], maktab: [10, 1.5, 10.2, "#1b6e3c"], shifo: [12, 1.6, 19.6, "#c0392b"], teatr: [12, 1.6, 13.6, "#7a2f2f"], savdo: [16, 2, 14.5, "#7a3fb0"], park: [8, 1.3, 2.4, "#2f6b4a"] }[p.kind] || [10, 1.5, 4, "#1f5f8b"];
      const d0 = p.kind === "park" ? 1 : p.kind === "bozor" ? 8 : p.kind === "univ" ? 5.4 : p.kind === "teatr" ? 14 : p.kind === "savdo" ? 9.3 : p.kind === "city" ? 6 : p.kind === "vokzal" ? 6.9 : p.kind === "maktab" ? 7 : p.kind === "shifo" ? 16 : 4;
      board(p.n, bx + fx * (3.5 - d0), CURB + big[2], bz + fz * (3.5 - d0), ry, big[0], big[1], "#ffffff", big[3]);
    }
  }
  // the TV tower and mountains on the horizon
  B.add(cyl(1.6, 5, 150, 8), M.white, HALF + 170, 75, -HALF - 150); B.add(sph(7, 16, 10), M.red, HALF + 170, 112, -HALF - 150); B.add(cyl(.6, 1.2, 40, 6), M.red, HALF + 170, 170, -HALF - 150);
  for(let q = 0; q < 3; q++) B.add(cyl(.5, 3.5, 70, 4).rotateZ(.35 * (q - 1)), M.white, HALF + 170 + (q - 1) * 9, 30, -HALF - 150 + 6);
  const mtn = mat("#8fa2b3", { r: 1, flat: true });
  for(let q = 0; q < 14; q++){ const a = -1.4 + q * .16; B.add(cone(70 + R() * 50, 50 + R() * 50, 5), mtn, Math.cos(a) * 1100, 20, Math.sin(a) * 1100 - 200); }

  B.build(root);

  // ---------- light switching ----------
  let lastKey = "";
  function updateLights(T){
    const key = Math.floor(T * 4);
    if(key === lastKey) return; lastKey = key;
    for(const g of [0, 1]) for(const ax of ["x", "z"]){
      const st = lightOf(g, 0, ax, T);
      for(const c of ["r", "y", "g"]) LM[g + ax + c].emissiveIntensity = st === c ? 2.4 : 0;
    }
  }
  function setNight(k){
    LAMP.emissiveIntensity = .2 + k * 2.2;
    WALLS.forEach(m => m.emissiveIntensity = k * .9);
    labels.children.forEach(m => { if(m.material && m.material.emissiveMap) m.material.emissiveIntensity = .15 + k * .8; });
  }

  // which segment or crossing a point is on
  function locate(x, z){
    const fi = (x + HALF) / P, fj = (z + HALF) / P;
    const i = Math.round(fi), j = Math.round(fj);
    const onX = Math.abs(z - X(j)) < HW + .5 && j >= 0 && j <= NB, onZ = Math.abs(x - X(i)) < HW + .5 && i >= 0 && i <= NB;
    if(onX && onZ) return { cross: true, i, j };
    if(onX){ const s = Math.floor(fi); if(s >= 0 && s < NB) return { seg: segAt("x", j, s), i: s, j }; }
    if(onZ){ const s = Math.floor(fj); if(s >= 0 && s < NB) return { seg: segAt("z", i, s), i, j: s }; }
    return {};
  }

  return { root, blocks, blockAt, colliders, spots, stations, cams, radars, nodes, nodeAt, segs, segAt, pois: poiOut, locate, updateLights, setNight, lampsAt, school: sch, kinds };
}

function limitTex(v){
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
  x.fillStyle = "#ffffff"; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill();
  x.strokeStyle = "#d62f2f"; x.lineWidth = 14; x.beginPath(); x.arc(64, 64, 54, 0, 7); x.stroke();
  x.fillStyle = "#111"; x.font = "800 52px Rubik, Inter, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(v), 64, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function camTex(){
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
  x.fillStyle = "#1f6fb5"; x.fillRect(0, 0, 128, 128); x.fillStyle = "#ffffff"; x.fillRect(8, 8, 112, 112); x.fillStyle = "#1f6fb5"; x.fillRect(14, 14, 100, 100);
  x.fillStyle = "#ffffff"; x.fillRect(30, 50, 52, 32); x.beginPath(); x.moveTo(82, 58); x.lineTo(100, 48); x.lineTo(100, 84); x.lineTo(82, 74); x.fill();
  x.fillStyle = "#1f6fb5"; x.beginPath(); x.arc(56, 66, 9, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- traffic ----------
// Cars run along lanes; at a crossing they pick straight, right or left and follow a curve to the next lane.
export function createTraffic(scene, city, n, opts = {}){
  const R = rng(99);
  const cars = [];
  const S9 = 9;
  const dirs = { E: [1, 0], W: [-1, 0], S: [0, 1], N: [0, -1] };
  // lane centre for a heading on a road line
  const laneXZ = (d, line, lane, along) => {
    const off = LANES[lane];
    if(d === "E") return [along, line + off]; if(d === "W") return [along, line - off];
    if(d === "S") return [line - off, along]; return [line + off, along];
  };
  const axisOf = d => d === "E" || d === "W" ? "x" : "z";
  function spawn(c){
    // a random road line, segment and direction
    for(let tries = 0; tries < 50; tries++){
      const d = ["E", "W", "S", "N"][Math.floor(R() * 4)], line = Math.floor(R() * (NB + 1)), s = Math.floor(R() * NB);
      const a = X(s) + HW + 4, b = X(s + 1) - HW - 8;
      const along = a + R() * (b - a);
      const lane = R() < .5 ? 0 : 1;
      if(cars.some(o => o.d === d && o.line === line && o.lane === lane && Math.abs(o.p - along) < 14)) continue;
      Object.assign(c, { d, line, lane, p: along, v: 6 + R() * 4, turn: null, wait: 0 });
      return;
    }
  }
  for(let q = 0; q < n; q++){
    const model = carMix(R() * 18, R());
    const g = makeVehicle(model, R()); g.scale.setScalar(S9); scene.add(g);
    g.traverse(m => { if(m.isMesh){ m.castShadow = !opts.lowPower; m.receiveShadow = false; } });
    const c = { g, model, len: g.userData.dim[0] * S9, wid: g.userData.dim[1] * S9, pace: .78 + R() * .2 };
    spawn(c); cars.push(c);
  }
  const limitAt = (d, line, p) => {
    const ax = axisOf(d), s = Math.max(0, Math.min(NB - 1, Math.floor((p + HALF) / P)));
    const sg = city.segAt(ax, line, s); return sg ? sg.limit : 60;
  };
  // the crossing a car on (d, line, p) is heading to
  const nextNode = (d, line, p) => {
    const k = (p + HALF) / P; const idx = d === "E" || d === "S" ? Math.floor(k + 1e-6) + 1 : Math.ceil(k - 1e-6) - 1;
    return idx;
  };
  function choose(c, nodeIdx){
    const [fx, fz] = dirs[c.d];
    const opts2 = [];
    const ni = axisOf(c.d) === "x" ? nodeIdx : c.line, nj = axisOf(c.d) === "x" ? c.line : nodeIdx;
    const ok = (d) => { const [dx, dz] = dirs[d]; const ti = ni + dx, tj = nj + dz; return ti >= 0 && ti <= NB && tj >= 0 && tj <= NB; };
    // right of heading (fx, fz) is (-fz, fx)
    const right = Object.keys(dirs).find(k => dirs[k][0] === -fz && dirs[k][1] === fx), left = Object.keys(dirs).find(k => dirs[k][0] === fz && dirs[k][1] === -fx);
    if(ok(c.d)) opts2.push([c.d, .55]); if(ok(right)) opts2.push([right, .28]); if(ok(left)) opts2.push([left, .17]);
    let tot = opts2.reduce((a, q) => a + q[1], 0), r = R() * tot;
    for(const [d, w] of opts2){ r -= w; if(r <= 0) return { d, ni, nj, kind: d === c.d ? "s" : d === right ? "r" : "l" }; }
    return { d: opts2[0][0], ni, nj, kind: "s" };
  }
  const tmp = new THREE.Vector3();
  function update(dt, T, player, peds){
    // lane queues for following
    const lanes = new Map();
    for(const c of cars){ if(c.turn) continue; const k = c.d + c.line + ":" + c.lane; if(!lanes.has(k)) lanes.set(k, []); lanes.get(k).push(c); }
    for(const list of lanes.values()) list.sort((a, b) => (dirs[a.d][0] + dirs[a.d][1]) * (a.p - b.p));
    for(const c of cars){
      if(c.turn){
        const t = c.turn; t.u += c.v * dt / t.len;
        if(t.u >= 1){ c.d = t.d; c.line = t.line; c.lane = t.lane; c.p = t.p1; c.turn = null; }
        else {
          const u = t.u, a = 1 - u;
          const x = a * a * t.x0 + 2 * a * u * t.cx + u * u * t.x1, z = a * a * t.z0 + 2 * a * u * t.cz + u * u * t.z1;
          const dx = 2 * a * (t.cx - t.x0) + 2 * u * (t.x1 - t.cx), dz = 2 * a * (t.cz - t.z0) + 2 * u * (t.z1 - t.cz);
          c.g.position.set(x, 0, z); c.g.rotation.y = Math.atan2(dx, dz);
          // keep moving, but slow for the player in the box
          const pd = Math.hypot(player.x - x, player.z - z);
          const tv = pd < 6 ? 0 : t.kind === "s" ? Math.min(c.vmax || 12, 12) : 6;
          c.v += Math.max(-8 * dt, Math.min(3 * dt, tv - c.v));
          continue;
        }
      }
      const [fx, fz] = dirs[c.d], sgn = fx + fz;
      const vmax = limitAt(c.d, c.line, c.p) / 3.6 * c.pace; c.vmax = vmax;
      const ni = nextNode(c.d, c.line, c.p), nodeP = X(ni);
      const atEdge = ni < 0 || ni > NB;
      const stopP = nodeP - sgn * (HW + 5.6); // stop line
      let target = vmax;
      // leader in the same lane
      const list = lanes.get(c.d + c.line + ":" + c.lane), idx = list ? list.indexOf(c) : -1, lead = idx >= 0 ? list[idx + 1] : null;
      if(lead){ const gap = sgn * (lead.p - c.p) - (lead.len + c.len) / 2 - 2.5; target = Math.min(target, Math.max(0, gap * .9)); }
      // the player ahead in this lane
      const [lx, lz] = laneXZ(c.d, X(c.line), c.lane, c.p);
      const ahead = fx * (player.x - lx) + fz * (player.z - lz), side = Math.abs(-fz * (player.x - lx) + fx * (player.z - lz));
      if(ahead > 0 && ahead < 30 && side < 2.4){ const gap = ahead - (c.len + 4.5) / 2 - 2.5; target = Math.min(target, Math.max(0, gap * .9)); }
      // pedestrians on the zebra just ahead
      if(peds){ for(const pd of peds.crossing()){ const ax = fx * (pd.x - lx) + fz * (pd.z - lz), sd = Math.abs(-fz * (pd.x - lx) + fx * (pd.z - lz)); if(ax > 0 && ax < 14 && sd < 3.5){ target = Math.min(target, Math.max(0, (ax - 5) * .8)); } } }
      // the light at the next crossing
      const dist = sgn * (stopP - c.p);
      if(!atEdge){
        const li = axisOf(c.d) === "x" ? ni : c.line, lj = axisOf(c.d) === "x" ? c.line : ni;
        const st = lightOf(li, lj, axisOf(c.d), T);
        if(st !== "g" && dist > -.5 && !(st === "y" && dist < 4)) target = Math.min(target, Math.max(0, (dist - .5) * 1.1));
      }
      c.v += Math.max(-9 * dt, Math.min(2.6 * dt, target - c.v)); if(c.v < 0) c.v = 0;
      c.p += sgn * c.v * dt;
      // reaching the crossing: start a turn
      const entryP = nodeP - sgn * HW;
      if(!atEdge && sgn * (c.p - entryP) >= 0){
        const ch = choose(c, ni);
        const [x0, z0] = laneXZ(c.d, X(c.line), c.lane, entryP);
        const nl = ch.kind === "r" ? 1 : ch.kind === "l" ? 0 : c.lane;
        const nAx = axisOf(ch.d), nLine = nAx === "x" ? ch.nj : ch.ni, [ndx, ndz] = dirs[ch.d];
        const nodeAlong = nAx === "x" ? X(ch.ni) : X(ch.nj), p1 = nodeAlong + (ndx + ndz) * HW;
        const [x1, z1] = laneXZ(ch.d, X(nLine), nl, p1);
        // control point where the two lane lines meet (straight: the middle)
        let cxp, czp;
        if(ch.kind === "s"){ cxp = (x0 + x1) / 2; czp = (z0 + z1) / 2; }
        else if(axisOf(c.d) === "x"){ cxp = x1; czp = z0; } else { cxp = x0; czp = z1; }
        const len = Math.hypot(cxp - x0, czp - z0) + Math.hypot(x1 - cxp, z1 - czp);
        c.turn = { u: 0, x0, z0, cx: cxp, cz: czp, x1, z1, len: Math.max(1, len), d: ch.d, line: nLine, lane: nl, p1, kind: ch.kind };
      } else if(atEdge && sgn * (c.p - (nodeP - sgn * (HW + 6))) > 0){ c.v = 0; spawn(c); }
      const [px, pz] = laneXZ(c.d, X(c.line), c.lane, c.p);
      c.g.position.set(px, 0, pz); c.g.rotation.y = Math.atan2(fx, fz);
    }
  }
  // circles for collisions with the player
  function bodies(){ return cars.map(c => ({ c, x: c.g.position.x, z: c.g.position.z, ry: c.g.rotation.y, len: c.len, wid: c.wid })); }
  return { cars, update, bodies, setVisible: v => cars.forEach(c => c.g.visible = v), dispose: () => cars.forEach(c => scene.remove(c.g)) };
}

// ---------- pedestrians: walk round blocks on the sidewalk and cross on green ----------
export function createPeds(scene, city, n, opts = {}){
  const R = rng(4242);
  const peds = [];
  const S = .86;
  for(let q = 0; q < n; q++){
    const p = makePerson(personSpec(300 + q), "calm"); p.scale.setScalar(S); scene.add(p);
    p.userData.anim = "walk";
    const b = city.blocks[Math.floor(R() * city.blocks.length)];
    peds.push({ g: p, b, t: R() * 4, sp: 1.1 + R() * .4, cross: null, cw: R() < .5 ? 1 : -1, wait: 0 });
  }
  // the walking loop of a block: 1.9 m inside the block edge
  const ring = b => { const m = 1.9; return [[b.x0 + m, b.z0 + m], [b.x1 - m, b.z0 + m], [b.x1 - m, b.z1 - m], [b.x0 + m, b.z1 - m]]; };
  function update(dt, T, t, player){
    for(const pd of peds){
      const g = pd.g;
      if(pd.cross){
        const c = pd.cross;
        // stop if a car is right on the zebra in front
        const nx = g.position.x + c.dx * pd.sp * dt, nz = g.position.z + c.dz * pd.sp * dt;
        const pdist = Math.hypot(player.x - nx, player.z - nz);
        if(pdist < 3.2){ g.userData.anim = "idle"; animPerson(g, t, dt); continue; }
        g.userData.anim = "walk";
        g.position.x = nx; g.position.z = nz; c.left -= pd.sp * dt;
        if(c.left <= 0){ pd.cross = null; pd.b = c.to; pd.t = c.t2; g.position.y = CURB; }
        animPerson(g, t, dt); continue;
      }
      const pts = ring(pd.b), per = 4;
      // move along the loop parameter (corner index + fraction)
      const seg = Math.floor(pd.t) % per, f = pd.t - Math.floor(pd.t);
      const a = pts[seg], bb = pts[(seg + 1) % per];
      const L = Math.hypot(bb[0] - a[0], bb[1] - a[1]);
      if(pd.wait > 0){ pd.wait -= dt; g.userData.anim = "idle"; animPerson(g, t, dt); continue; }
      pd.t += pd.cw * pd.sp * dt / L; if(pd.t < 0) pd.t += per * 100;
      const x = a[0] + (bb[0] - a[0]) * f, z = a[1] + (bb[1] - a[1]) * f;
      g.position.set(x, CURB, z);
      const dx = (bb[0] - a[0]) * pd.cw, dz = (bb[1] - a[1]) * pd.cw; g.rotation.y = Math.atan2(dx, dz);
      g.userData.anim = "walk"; animPerson(g, t, dt);
      // at a corner: maybe cross to the next block when the crossed road has red for cars
      const nf = pd.t - Math.floor(pd.t);
      if((pd.cw > 0 ? nf < .02 : nf > .98) && R() < .5 && !pd.justCrossed){
        const corner = pd.cw > 0 ? Math.floor(pd.t) % per : (Math.floor(pd.t) + 1) % per;
        tryCross(pd, corner, T);
      }
      if(nf > .1 && nf < .9) pd.justCrossed = false;
    }
  }
  function tryCross(pd, corner, T){
    const b = pd.b;
    // corner 0 = NW, 1 = NE, 2 = SE, 3 = SW. Cross along x (over a z-road) or along z (over an x-road)
    const opts2 = [];
    const W = corner === 0 || corner === 3, N = corner === 0 || corner === 1;
    const bi = b.bi + (W ? -1 : 1), bj = b.bj + (N ? -1 : 1);
    // over the vertical road: node i is the road between b and the block at bi
    if(bi >= 0 && bi < NB){ const ni = W ? b.bi : b.bi + 1, nj = N ? b.bj : b.bj + 1; opts2.push({ to: city.blockAt(bi, b.bj), node: [ni, nj], ax: "z", dx: W ? -1 : 1, dz: 0 }); }
    if(bj >= 0 && bj < NB){ const ni = W ? b.bi : b.bi + 1, nj = N ? b.bj : b.bj + 1; opts2.push({ to: city.blockAt(b.bi, bj), node: [ni, nj], ax: "x", dx: 0, dz: N ? -1 : 1 }); }
    if(!opts2.length) return;
    const o = opts2[Math.floor(R() * opts2.length)];
    // pedestrians cross a road when its cars have red: the other axis has green long enough
    const other = o.ax === "z" ? "x" : "z";
    if(greenLeft(o.node[0], o.node[1], other, T) < 9) { pd.wait = .5 + R(); return; }
    const g = pd.g, len = RW + 3.8;
    // move onto the zebra line (2.4 m from the crossing edge)
    const [nx, nz] = [X(o.node[0]), X(o.node[1])];
    if(o.ax === "z"){ g.position.z = nz + (N ? HW + 2.4 : -(HW + 2.4)); g.position.x = nx + (W ? HW + 1.9 : -HW - 1.9); }
    else { g.position.x = nx + (W ? HW + 2.4 : -(HW + 2.4)); g.position.z = nz + (N ? HW + 1.9 : -HW - 1.9); }
    g.rotation.y = Math.atan2(o.dx, o.dz); g.position.y = 0;
    const toCorner = { 0: [1, 3], 1: [0, 2], 2: [3, 1], 3: [2, 0] }[corner];
    pd.cross = { dx: o.dx, dz: o.dz, left: len, to: o.to, t2: (o.ax === "z" ? toCorner[0] : toCorner[1]) + .0001 + Math.floor(pd.t / 4) * 4, ax: o.ax };
    pd.justCrossed = true;
  }
  return { peds, update, crossing: () => peds.filter(p => p.cross).map(p => ({ x: p.g.position.x, z: p.g.position.z, ax: p.cross.ax })), dispose: () => peds.forEach(p => scene.remove(p.g)) };
}
