// The patrol car: a fastback saloon in the YPX livery, with a full cabin (wheel, live instruments, map screen, radio,
// mirror, seats, door that opens). Same interface as createCar in tkcar.js. Metres; +z is forward, +x is the driver's side.
// No maker's badge: the shape and the livery follow the real patrol cars, the emblem is a plain round sign.
import { THREE, Batcher, rbox, box, cyl, sph, mat, textTex } from "./tkkit.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { personSpec, makePerson, animPerson, setPose } from "./people.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// a smooth curve through [t, value] points
const curve = pts => t => { let i = 0; while(i < pts.length - 2 && (pts[0][0] < pts[1][0] ? t > pts[i + 1][0] : t < pts[i + 1][0])) i++; const a = pts[i], b = pts[i + 1], k = clamp((t - a[0]) / (b[0] - a[0]), 0, 1), p = pts[i - 1] || a, n = pts[i + 2] || b, h = b[0] - a[0];
  const m0 = i ? (b[1] - p[1]) / (b[0] - p[0]) * h : (b[1] - a[1]), m1 = pts[i + 2] ? (n[1] - a[1]) / (n[0] - a[0]) * h : (b[1] - a[1]), k2 = k * k, k3 = k2 * k; return a[1] * (2 * k3 - 3 * k2 + 1) + m0 * (k3 - 2 * k2 + k) + b[1] * (3 * k2 - 2 * k3) + m1 * (k3 - k2); };

const ZF = 1.45, ZR = -1.38, RW = .335, RA = .374, SEAM = -.36, HINGE = .98; // wheels, arches, the driver's door
const M = {};
function mats(){
  if(M.body) return M;
  const std = o => new THREE.MeshStandardMaterial(o);
  M.body = new THREE.MeshPhysicalMaterial({ color: "#f4f5f6", roughness: .32, metalness: .05, clearcoat: .8, clearcoatRoughness: .12 });
  M.glass = std({ color: "#0d1418", roughness: .05, metalness: .5, transparent: true, opacity: .78, depthWrite: false });
  M.black = std({ color: "#0c0d0f", roughness: .35 }); M.matte = std({ color: "#141518", roughness: .85, side: THREE.DoubleSide }); M.chrome = std({ color: "#e4e8ec", roughness: .12, metalness: 1 });
  M.tyre = std({ color: "#0b0b0d", roughness: .9 }); M.rim = std({ color: "#aab1b9", roughness: .28, metalness: .9 }); M.disc = std({ color: "#6b7077", roughness: .4, metalness: .8 });
  // the cabin
  M.dash = std({ color: "#25272b", roughness: .82 }); M.dash2 = std({ color: "#3a3d42", roughness: .7 }); M.soft = std({ color: "#8a8073", roughness: .75 }); M.seat = std({ color: "#24252a", roughness: .8 }); M.seatIn = std({ color: "#5b564f", roughness: .95 });
  M.roofIn = std({ color: "#b9b6ae", roughness: .95 }); M.pillar = std({ color: "#a5a29a", roughness: .9 }); M.piano = std({ color: "#08090a", roughness: .12, metalness: .2 }); M.silver = std({ color: "#b9bec4", roughness: .3, metalness: .85 }); M.leather = std({ color: "#17181a", roughness: .55 }); M.stitch = std({ color: "#8d9096", roughness: .8 });
  M.vent = std({ color: "#0a0b0c", roughness: .6 }); M.red = std({ color: "#c8261e", roughness: .4, emissive: "#c8261e", emissiveIntensity: .35 }); M.blue = std({ color: "#1f5fd0", roughness: .4, emissive: "#1f5fd0", emissiveIntensity: .5 }); M.white = std({ color: "#e9edf0", roughness: .5, emissive: "#e9edf0", emissiveIntensity: .15 });
  return M;
}

// ---------- the outer skin ----------
// half of the plan outline: [arc parameter, x, z] from the middle of the nose round the side to the middle of the tail
const PLAN = [[0, 2.465], [.2, 2.46], [.4, 2.435], [.58, 2.39], [.72, 2.32], [.82, 2.215], [.875, 2.06], [.905, 1.85], [.922, 1.45], [.925, .9], [.925, 0], [.922, -.9], [.915, -1.4], [.895, -1.85], [.86, -2.12], [.78, -2.31], [.62, -2.4], [.4, -2.445], [.2, -2.46], [0, -2.465]];
const OUT = (() => { const c = new THREE.CatmullRomCurve3(PLAN.map(([x, z]) => V(x, 0, z)), false, "centripetal"), L = c.getLength(); return { L, at(a){ const p = c.getPointAt(clamp(a / L, 0, 1)), t = c.getTangentAt(clamp(a / L, 0, 1)); return { x: p.x, z: p.z, nx: -t.z, nz: t.x }; } }; })();
const topY = curve([[2.47, .735], [2.3, .765], [1.95, .845], [1.45, .915], [1.02, .955], [.3, .975], [-.6, 1.0], [-1.3, 1.035], [-1.9, 1.065], [-2.3, 1.06], [-2.47, 1.045]]);
const sill = curve([[2.47, .2], [2, .2], [1, .215], [-1, .215], [-2, .24], [-2.47, .27]]);
const inset = curve([[.18, .075], [.27, .03], [.42, .004], [.58, 0], [.7, .006], [.78, .012], [.84, .03], [1.1, .075]]);
const arch = z => { let y = 0; for(const c of [ZF, ZR]){ const d = Math.abs(z - c); if(d < RA) y = Math.max(y, .33 + Math.sqrt(RA * RA - d * d)); } return y; };
// a point of the side skin: a = arc length from the nose, y = height, side = 1 (driver) or -1, off = outwards
function skin(a, y, side, off = 0){ const p = OUT.at(a), end = clamp((Math.abs(p.z) - 2.0) / .4, 0, 1), i = inset(y) * (1 + end * .7) - off; return [side * (p.x - Math.abs(p.nx) * i), y, p.z - (p.nz) * i]; }
const roofY = curve([[1.08, .958], [.82, 1.09], [.52, 1.245], [.24, 1.365], [-.06, 1.425], [-.45, 1.45], [-.85, 1.432], [-1.2, 1.365], [-1.55, 1.25], [-1.85, 1.125], [-2.02, 1.066]]);
const beltW = curve([[1.08, .79], [.6, .845], [0, .856], [-.8, .85], [-1.4, .82], [-2.02, .73]]);
// the cabin's outer shape: u 0..1 from the belt up the side window, 1..2 over the roof to the middle
function house(z, u, side, off = 0){
  const yb = topY(z) - .004, H = Math.max(.002, roofY(z) - yb), wb = beltW(z), k = Math.min(1, H / .4), wr = wb - (wb - .575) * k, ye = yb + H * .84;
  let x, y; if(u <= 1){ x = wb + (wr - wb) * (u + .14 * Math.sin(u * Math.PI) * -k); y = yb + (ye - yb) * u; x += off * .8; y += off * .35 * u; } else { const t = u - 1, q = Math.cos(t * Math.PI / 2); x = (wr + off * .8) * q; y = ye + (yb + H - ye) * Math.pow(1 - Math.pow(q, 2.6), .8) + off * (.35 + .65 * t); }
  return [side * x, y, z];
}
// a grid of points turned into geometry; cell(i, j) picks the bucket of each quad
function grid(us, vs, fn, cell, out, flip = false, uv = null){
  const pos = [], uvs = [], idx = new Map(), W = vs.length;
  for(const u of us) for(const v of vs){ pos.push(...fn(u, v)); if(uv) uvs.push(...uv(u, v)); else uvs.push(0, 0); }
  for(let i = 0; i < us.length - 1; i++) for(let j = 0; j < W - 1; j++){ const k = cell((us[i] + us[i + 1]) / 2, (vs[j] + vs[j + 1]) / 2, i, j); if(!k) continue; if(!idx.has(k)) idx.set(k, []); const a = i * W + j, b = a + 1, c = a + W, d = c + 1; idx.get(k).push(...(flip ? [a, b, c, b, d, c] : [a, c, b, b, c, d])); }
  const all = new THREE.BufferGeometry(); all.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); all.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); all.setIndex([...idx.values()].flat()); all.computeVertexNormals();
  for(const [k, ix] of idx){ const g = new THREE.BufferGeometry(); for(const n of ["position", "normal", "uv"]) g.setAttribute(n, all.attributes[n].clone()); g.setIndex(ix); if(!out[k]) out[k] = []; out[k].push(g); }
}
const lin = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

// ---------- pictures: livery, bonnet, instruments ----------
const BLUE = "#1d6fd6", GREEN = "#35b44a", REDC = "#d8252b";
const tex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function sign(x, cx, cy, r){ x.save(); x.translate(cx, cy); const c = (R, f) => { x.fillStyle = f; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill(); }; c(r, "#c9a23a"); c(r * .93, "#1f7a45"); c(r * .68, "#c9a23a"); c(r * .63, "#f3efe0"); x.fillStyle = "#1b2a4a"; x.font = `800 ${r * .5}px Rubik, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("YPX", 0, r * .03); x.fillStyle = "#f3efe0"; for(let k = 0; k < 24; k++){ x.save(); x.rotate(k / 24 * Math.PI * 2); x.fillRect(-r * .018, -r * .87, r * .036, r * .12); x.restore(); } x.restore(); }
const LZ0 = 1.06, LZ1 = -2.28, LY0 = .2, LY1 = 1.06; // the part of the side that carries the livery
function livery(side, unit){
  return tex(2048, 528, (x, w, h) => {
    const X = z => (side > 0 ? (LZ0 - z) : (z - LZ1)) / (LZ0 - LZ1) * w, Y = y => (LY1 - y) / (LY1 - LY0) * h, poly = (c, pts) => { x.fillStyle = c; x.beginPath(); pts.forEach(([z, y], i) => i ? x.lineTo(X(z), Y(y)) : x.moveTo(X(z), Y(y))); x.closePath(); x.fill(); };
    const text = (s, z, y, size, c, f = "900") => { x.save(); x.translate(X(z), Y(y)); x.transform(1, 0, -.12, 1, 0, 0); x.fillStyle = c; x.font = `${f} ${size / (LY1 - LY0) * h}px Rubik, Inter, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, 0, 0); x.restore(); };
    poly(BLUE, [[1.06, .335], [-1.0, .39], [-1.0, .29], [1.06, .275]]);                                   // the wide band low on the doors
    poly(BLUE, [[-1.8, .5], [-2.28, .54], [-2.28, .4], [-1.8, .4]]);
    poly(REDC, [[1.06, .69], [-.62, .735], [-.62, .712], [1.06, .667]]); poly(BLUE, [[1.06, .652], [-.66, .697], [-.66, .672], [1.06, .63]]);
    poly(BLUE, [[-.62, .9], [-1.62, .96], [-1.8, .72], [-.86, .66]]);                                     // the YPX block over the rear door
    poly(GREEN, [[-.3, .54], [-.98, .575], [-1.02, .5], [-.36, .47]]);
    text("YPX", -1.2, .81, .19, "#ffffff"); text("YO'L PATRUL XIZMATI".replace("'", "ʻ"), .1, .785, .074, "#14161a"); text(unit, .52, .5, .11, BLUE);
    sign(x, X(.82), Y(.75), .088 / (LY1 - LY0) * h);
  });
}
const bonnetTex = () => tex(1024, 768, (x, w, h) => { // x across (driver's side on the left as seen from the front), y from the windscreen to the nose
  for(const s of [0, 1]){ x.save(); if(s){ x.translate(w, 0); x.scale(-1, 1); } x.fillStyle = BLUE; x.beginPath(); x.moveTo(w * .02, h * .02); x.lineTo(w * .1, h * .02); x.lineTo(w * .3, h * .74); x.lineTo(w * .16, h * .8); x.closePath(); x.fill(); x.restore(); } sign(x, w / 2, h * .46, h * .15); });

export function createPatrol(scene, driverSpec, opts = {}){
  const K = mats(), low = !!opts.lowPower, g = new THREE.Group(); scene.add(g);
  const door = new THREE.Group(); door.position.set(.88, 0, HINGE); g.add(door);
  const addTo = (parent, buckets, matOf, px = 0, pz = 0) => { for(const k in buckets){ const geo = buckets[k].length > 1 ? mergeGeometries(buckets[k], false) : buckets[k][0]; if(px || pz) geo.translate(-px, 0, -pz); const m = new THREE.Mesh(geo, matOf[k] || K[k]); m.receiveShadow = true; if(k === "glass") m.renderOrder = 2; parent.add(m); } };
  // columns along the side: dense in the wheel arches, with a double column at each arch edge
  const as = (() => { const L = OUT.L, s = new Set(); const zToA = z => { let lo = .9, hi = L - .9; for(let k = 0; k < 30; k++){ const m = (lo + hi) / 2; if(OUT.at(m).z > z) lo = m; else hi = m; } return lo; };
    for(let i = 0; i <= 14; i++) s.add(i / 14 * 1.02); for(let i = 0; i <= 12; i++) s.add(L - i / 12 * 1.0);
    for(const c of [ZF, ZR]) for(let k = 0; k <= 22; k++){ const z = c + RA * Math.cos(k / 22 * Math.PI); s.add(zToA(z)); } for(const c of [ZF, ZR]) for(const e of [-1, 1]) s.add(zToA(c + e * (RA + .004)));
    for(const z of [HINGE, .7, .45, .2, -.1, SEAM, -.55, -.8, -.94]) s.add(zToA(z)); return [...s].sort((a, b) => a - b); })();
  const vs = [0, .06, .14, .25, .37, .5, .62, .72, .8, .87, .94, 1], zOf = a => OUT.at(a).z;
  const sideP = (side, off) => (a, v) => { const z = zOf(a), lo = Math.max(sill(z), arch(z)); return skin(a, lo + (topY(z) - lo) * v, side, off); };
  const inDoor = z => z < HINGE && z > SEAM;
  { const B = {}, D = {};
    for(const side of [1, -1]){ const f = side < 0;
      grid(as, vs, sideP(side, 0), a => side > 0 && inDoor(zOf(a)) ? null : "body", B, f); if(side > 0) grid(as, vs, sideP(side, 0), a => inDoor(zOf(a)) ? "body" : null, D, f); }
    // bonnet and boot lid: from one edge of the skin to the other
    const across = lin(-1, 1, 20), aAt = z => { let lo = .9, hi = OUT.L - .9; for(let k = 0; k < 30; k++){ const m = (lo + hi) / 2; if(zOf(m) > z) lo = m; else hi = m; } return lo; };
    const lid = (al, crown, key, fl, uv, off = 0) => grid(al, across, (a, q) => { const p = skin(a, topY(zOf(a)), 1); return [p[0] * q, p[1] + crown(p[2]) * (1 - Math.pow(Math.abs(q), 2.4)) + off, p[2]]; }, key, B, fl, uv);
    const cr = z => .05 * clamp((2.45 - z) / .5, 0, 1), zz = a => skin(a, topY(zOf(a)), 1)[2];
    lid(lin(0, aAt(1.0), 34), cr, () => "body", true); lid(lin(.75, aAt(1.04), 26), cr, () => "bonnet", true, (a, q) => [.5 + q * .5, (2.22 - zz(a)) / 1.18], .004); lid(lin(aAt(-1.86), OUT.L, 22), z => .012, () => "body", true);
    // the cabin's outside
    const zs = [1.08, 1.02, .94, .84, .72, .6, .48, .36, .24, .12, 0, -.12, -.24, -.33, -.39, -.5, -.65, -.8, -.95, -1.06, -1.16, -1.28, -1.4, -1.52, -1.64, -1.76, -1.88, -1.98, -2.02], us = [0, .05, .2, .4, .6, .78, .92, 1, 1.12, 1.24, 1.4, 1.6, 1.8, 2];
    const cell = (z, u) => { const H = roofY(z) - topY(z);
      if(u > 1.12) return z > .24 || z < -1.06 ? "glass" : "body"; if(u > .92) return "body"; if(H < .11 || z < -1.64) return "body"; if(u < .05) return "chrome"; if(z < -.33 && z > -.39) return "black"; return u > .92 ? "body" : "glass"; };
    for(const side of [1, -1]){ const f = side < 0; grid(zs, us, (z, u) => house(z, u, side), (z, u) => side > 0 && inDoor(z) && u < .92 && z < .9 ? null : cell(z, u), B, f); if(side > 0) grid(zs, us, (z, u) => house(z, u, side), (z, u) => inDoor(z) && u < .92 && z < .9 ? cell(z, u) : null, D, f); }
    const btex = new THREE.MeshStandardMaterial({ map: bonnetTex(), transparent: true, roughness: .35, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    addTo(g, B, { bonnet: btex }); addTo(door, D, {}, .88, HINGE);
    // the livery is a second skin a few millimetres out
    for(const side of [1, -1]){ const lm = new THREE.MeshStandardMaterial({ map: livery(side, opts.unit || "104"), transparent: true, roughness: .4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), uv = (a, v) => { const z = zOf(a), lo = Math.max(sill(z), arch(z)), y = lo + (topY(z) - lo) * v; return [(side > 0 ? LZ0 - z : z - LZ1) / (LZ0 - LZ1), (y - LY0) / (LY1 - LY0)]; };
      const on = a => zOf(a) < LZ0 && zOf(a) > LZ1, L1 = {}, L2 = {}; grid(as, vs, sideP(side, .004), a => on(a) && !(side > 0 && inDoor(zOf(a))) ? "l" : null, L1, side < 0, uv); addTo(g, L1, { l: lm }); if(side > 0){ grid(as, vs, sideP(side, .004), a => on(a) && inDoor(zOf(a)) ? "l" : null, L2, false, uv); addTo(door, L2, { l: lm }, .88, HINGE); } }
  }
  // patches that follow the skin: a from..to along the outline (from the nose, or from the tail when rear), y between two curves
  const P = {}, patch = (key, a0, a1, y0, y1, o = {}) => { for(const side of o.one ? [o.one] : [1, -1]) grid(lin(a0, a1, o.n || 14), lin(0, 1, o.m || 3), (a, v) => { const y = y0(a) + (y1(a) - y0(a)) * v; return skin(o.rear ? OUT.L - a : a, y, side, o.off ?? .006); }, () => key, P, (side < 0) !== !!o.rear); };
  const c = y => () => y, seg = (...p) => curve(p);
  patch("matte", 0, .7, seg([0, .27], [.44, .27], [.7, .47]), seg([0, .59], [.52, .59], [.7, .5]), { off: .004, n: 18 });       // the big lower grille
  for(const y of [.32, .37, .42, .47, .52, .565]) patch("chromeD", 0, .43 + (y - .3) * .75, c(y - .004), c(y + .004), { off: .012, m: 1 });
  patch("chrome", 0, .7, seg([0, .592], [.52, .592], [.7, .502]), seg([0, .604], [.52, .604], [.715, .514]), { off: .012, m: 1, n: 18 }); patch("chrome", 0, .7, seg([0, .262], [.44, .262], [.7, .462]), seg([0, .272], [.44, .272], [.715, .474]), { off: .012, m: 1, n: 18 });
  patch("matte", 0, .56, c(.65), seg([0, .705], [.56, .712]), { off: .004 }); patch("chrome", 0, .6, c(.643), c(.652), { off: .013, m: 1 }); patch("chromeD", 0, .55, c(.677), c(.683), { off: .012, m: 1 });
  patch("black", .5, 1.2, seg([.5, .655], [.8, .675], [1.2, .765]), seg([.5, .712], [.8, .755], [1.2, .815]), { off: .005, n: 18 });  // lamp housings, swept back
  patch("head", .54, .86, seg([.54, .672], [.86, .7]), seg([.54, .7], [.86, .748]), { off: .013 }); patch("drl", .52, 1.17, seg([.52, .704], [.8, .748], [1.17, .806]), seg([.52, .713], [.8, .757], [1.17, .814]), { off: .015, m: 1, n: 18 });
  patch("matte", .78, 1.0, seg([.78, .33], [1.0, .38]), seg([.78, .455], [1.0, .488]), { off: .004 }); patch("drl", .76, 1.0, seg([.76, .455], [1.0, .486]), seg([.76, .468], [1.0, .5]), { off: .012, m: 1 });
  patch("matte", 0, 1.15, c(.2), seg([0, .235], [1.15, .245]), { off: .006 });
  // the tail
  patch("black", .3, 1.12, seg([.3, .845], [1.12, .83]), seg([.3, .935], [.7, .955], [1.12, .925]), { rear: 1, off: .005, n: 18 }); patch("tail", .34, 1.08, seg([.34, .858], [1.08, .845]), seg([.34, .885], [1.08, .872]), { rear: 1, off: .013, n: 18 }); patch("tail", .5, 1.08, seg([.5, .905], [1.08, .9]), seg([.5, .935], [1.08, .912]), { rear: 1, off: .013, n: 18 });
  patch("chrome", 0, .3, c(.862), c(.876), { rear: 1, off: .01, m: 1 }); patch("matte", 0, 1.0, c(.27), seg([0, .4], [.7, .4], [1.0, .33]), { rear: 1, off: .005 }); patch("chrome", .46, .64, c(.3), c(.345), { rear: 1, off: .012 }); patch("tail", .52, .7, c(.44), c(.462), { rear: 1, off: .01 });
  // door gaps, handles, the bonnet line
  const aOf = z => { let lo = .9, hi = OUT.L - .9; for(let k = 0; k < 30; k++){ const m = (lo + hi) / 2; if(zOf(m) > z) lo = m; else hi = m; } return lo; };
  for(const [z, one] of [[HINGE, 0], [SEAM, 0], [-1.13, 0]]) patch("black", aOf(z) - .003, aOf(z) + .003, z === -1.13 ? c(.7) : () => sill(z) + .06, () => topY(z) - .002, { off: .0055, n: 1, m: 8, one });
  patch("black", aOf(.9), aOf(-.95), z => .28, z => .284, { off: .0055, m: 1 });
  const headM = new THREE.MeshStandardMaterial({ color: "#f4f8ff", emissive: "#eaf2ff", emissiveIntensity: .35, roughness: .1, metalness: .3 }), drlM = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#f2f7ff", emissiveIntensity: 1.1, roughness: .2 }), tailM = new THREE.MeshStandardMaterial({ color: "#9a1712", emissive: "#ff2418", emissiveIntensity: .5, roughness: .25 });
  addTo(g, P, { head: headM, drl: drlM, tail: tailM, chromeD: K.disc });
  const B = new Batcher(), BD = new Batcher(); // fixed parts; parts of the driver's door
  for(const z of [-.2, -1.0]) for(const s of [1, -1]){ const b = s > 0 && z === -.2 ? BD : B, ox = b === BD ? .88 : 0, oz = b === BD ? HINGE : 0; b.add(rbox(.03, .028, .2, .012), K.body, s * .93 - ox, .9, z - oz); b.add(rbox(.02, .008, .19, .004), K.chrome, s * .94 - ox, .911, z - oz); }
  for(const s of [1, -1]){ const b = s > 0 ? BD : B, ox = s > 0 ? .88 : 0, oz = s > 0 ? HINGE : 0; b.add(rbox(.16, .03, .06, .012), K.black, s * .89 - ox, .985, .76 - oz); b.add(rbox(.2, .13, .09, .04), K.body, s * 1.0 - ox, 1.03, .78 - oz); b.add(box(.165, .095, .006), K.chrome, s * 1.0 - ox, 1.03, .732 - oz); b.add(rbox(.12, .012, .02, .005), K.white, s * 1.0 - ox, 1.045, .826 - oz); }
  // the light bar, the aerial, wipers, plates, the floor
  for(const x of [-.46, .46]) B.add(rbox(.05, .07, .12, .02), K.black, x, 1.455, -.2);
  B.add(rbox(1.16, .035, .25, .015), K.black, 0, 1.495, -.2); B.add(rbox(.12, .07, .2, .02), K.black, 0, 1.535, -.2); B.add(rbox(.05, .05, .16, .02), K.body, 0, 1.4, -1.05);
  for(const x of [-.2, .36]){ const m = new THREE.Matrix4().compose(V(x, 1.005, .97), new THREE.Quaternion().setFromEuler(new THREE.Euler(-.5, 0, .06)), V(1, 1, 1)); B.addM(box(.56, .012, .016), K.black, m); }
  B.add(box(1.5, .06, 4.2), K.matte, 0, .2, 0); for(const z of [ZF, ZR]) for(const s of [1, -1]) B.add(cyl(RA - .004, RA - .004, .34, 20).rotateZ(Math.PI / 2), K.matte, s * .66, .33, z);
  const plate = new THREE.MeshStandardMaterial({ map: textTex(opts.plate || "01 001 YPX", { w: 512, h: 112, fg: "#111", bg: "#ffffff", border: "#111" }), roughness: .5 });
  for(const [z, y, ry] of [[2.485, .43, 0], [-2.482, .68, Math.PI]]){ const p = new THREE.Mesh(new THREE.PlaneGeometry(.52, .112), plate); p.position.set(0, y, z); p.rotation.y = ry; g.add(p); B.add(rbox(.55, .135, .02, .008), K.black, 0, y, z + (z > 0 ? -.013 : .013)); }
  const lit = col => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .25, roughness: .15, transparent: true, opacity: .94 });
  const bar = [[lit("#1f4dff"), -1], [lit("#e8222a"), 1]].map(([m, s]) => { const l = new THREE.Mesh(rbox(.5, .075, .23, .03), m); l.position.set(s * .315, 1.548, -.2); g.add(l); return m; }); // blue on the right, red on the left
  const barL = new THREE.PointLight("#5a7cff", 0, 18, 1.5); barL.position.set(0, 2, -.2); g.add(barL);

  // ---------- wheels ----------
  const wheels = [], spokes = (() => { const b = []; for(let k = 0; k < 10; k++){ const a = k / 10 * Math.PI * 2 + (k % 2 ? .1 : -.1), m = new THREE.Matrix4().makeRotationX(a).multiply(new THREE.Matrix4().makeTranslation(.085, .13, 0)); const q = new THREE.BoxGeometry(.03, .2, .034).toNonIndexed(); q.applyMatrix4(m); b.push(q); } b.push(new THREE.TorusGeometry(.232, .014, 8, 36).rotateY(Math.PI / 2).translate(.092, 0, 0).toNonIndexed(), cyl(.05, .055, .035, 14).rotateZ(Math.PI / 2).translate(.09, 0, 0).toNonIndexed()); return mergeGeometries(b, false); })();
  const tyreG = (() => { const p = [[.225, -.1], [.32, -.112], [RW, -.09], [RW, .09], [.32, .112], [.225, .1]].map(([r, y]) => new THREE.Vector2(r, y)); return new THREE.LatheGeometry(p, 32).rotateZ(Math.PI / 2); })();
  for(const [x, z, front] of [[.8, ZF, 1], [-.8, ZF, 1], [.8, ZR, 0], [-.8, ZR, 0]]){ const pivot = new THREE.Group(); pivot.position.set(x, RW, z); g.add(pivot); const spin = new THREE.Group(); pivot.add(spin); const s = Math.sign(x), t = new THREE.Mesh(tyreG, K.tyre), r = new THREE.Mesh(spokes, K.rim), d = new THREE.Mesh(cyl(.21, .21, .03, 24).rotateZ(Math.PI / 2), K.disc); r.rotation.y = s > 0 ? 0 : Math.PI; d.position.x = s * .02; spin.add(t, r, d); wheels.push({ pivot, spin, front }); }

  // ---------- the cabin ----------
  const cab = new THREE.Group(); g.add(cab); const C = new Batcher(), S0 = new Batcher(), CD = new Batcher();
  const ext = (pts, w, bev = .012) => { const sh = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))), geo = new THREE.ExtrudeGeometry(sh, { depth: w - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, steps: 1 }); geo.translate(0, 0, -(w - 2 * bev) / 2); geo.rotateY(-Math.PI / 2); return geo; };
  const at = (b, geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => b.addM(geo, m, new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1)));
  // dashboard: a padded top that leans to the windscreen, a lighter band, the lower part
  C.add(ext([[1.07, .93], [.86, .948], [.66, .925], [.6, .895], [.6, .86], [1.07, .8]], 1.6), K.dash); C.add(ext([[1.0, .86], [.585, .858], [.565, .8], [.59, .745], [1.0, .74]], 1.58), K.soft); C.add(ext([[1.0, .75], [.6, .74], [.61, .62], [.7, .48], [1.0, .46]], 1.56), K.dash2);
  at(C, box(1.56, .004, .004), K.stitch, 0, .866, .581); at(C, rbox(.62, .014, .012, .005), K.silver, -.44, .79, .562); at(C, rbox(.2, .014, .012, .005), K.silver, .69, .79, .566); at(C, rbox(.42, .13, .02, .02), K.dash, -.43, .67, .6, .1); at(C, rbox(.1, .018, .012, .006), K.silver, -.43, .715, .588);
  // the hood over the instruments
  { const o = new THREE.Shape(); o.moveTo(-.215, 0); o.bezierCurveTo(-.215, .13, -.12, .165, 0, .165); o.bezierCurveTo(.12, .165, .215, .13, .215, 0); o.lineTo(.195, 0); o.bezierCurveTo(.19, .115, .11, .148, 0, .148); o.bezierCurveTo(-.11, .148, -.19, .115, -.195, 0); o.closePath(); const e = new THREE.ExtrudeGeometry(o, { depth: .135, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2, curveSegments: 18 }); at(C, e, K.dash, .37, .826, .44, .06); at(C, box(.4, .16, .01), K.piano, .37, .872, .556, .2); }
  // the middle: screen, vents, climate, console, gear lever, radio and siren box
  at(C, rbox(.27, .165, .03, .014), K.piano, 0, .955, .6, .2); at(C, ext([[.62, .86], [.56, .85], [.55, .74], [.62, .6], [.7, .6]], .36), K.dash, 0, 0, 0);
  for(const x of [-.165, .165, -.71, .71]){ at(C, rbox(.07, .1, .02, .014), K.vent, x, .9 - (Math.abs(x) > .5 ? .025 : .01), .588, .2); for(let k = -2; k <= 2; k++) at(C, box(.06, .004, .014), K.dash2, x, .9 - (Math.abs(x) > .5 ? .025 : .01) + k * .017, .578, .5); at(C, new THREE.TorusGeometry(.045, .003, 6, 24), K.silver, x, .9 - (Math.abs(x) > .5 ? .025 : .01), .577, .2); }
  for(const x of [-.105, .105]){ at(C, cyl(.028, .031, .03, 24), K.piano, x, .79, .54, Math.PI / 2 + .1); at(C, new THREE.TorusGeometry(.029, .0035, 6, 24), K.silver, x, .79, .525, .1); }
  for(let k = 0; k < 6; k++) at(C, rbox(.021, .013, .008, .003), K.dash2, -.0625 + k * .025, .8, .548, .1); at(C, rbox(.1, .018, .006, .004), K.piano, 0, .775, .549, .1); at(C, rbox(.024, .014, .01, .004), K.red, 0, .83, .548, .1);
  at(C, rbox(.19, .062, .05, .01), K.black, 0, .69, .575, .2); for(let k = 0; k < 5; k++) at(C, rbox(.024, .02, .01, .004), [K.blue, K.red, K.white, K.dash2, K.dash2][k], -.064 + k * .032, .7, .546, .2); at(C, box(.15, .006, .004), K.blue, 0, .677, .548, .2);
  C.add(ext([[.72, .6], [.5, .58], [.28, .515], [-.2, .505], [-.2, .25], [.72, .25]], .25), K.dash2); C.add(rbox(.2, .012, .38, .005), K.piano, 0, .522, .1); C.add(rbox(.24, .1, .34, .03), K.leather, 0, .555, -.3); C.add(cyl(.036, .046, .05, 16), K.leather, 0, .545, .2); C.add(cyl(.009, .009, .1, 8), K.silver, 0, .6, .2); C.add(rbox(.052, .062, .075, .02), K.leather, 0, .665, .195); C.add(rbox(.02, .006, .05, .003), K.silver, 0, .698, .195);
  for(const z of [.03, -.06]){ C.add(new THREE.TorusGeometry(.038, .004, 6, 24).rotateX(Math.PI / 2), K.silver, 0, .53, z); C.add(cyl(.036, .036, .004, 20), K.vent, 0, .529, z); }
  // the radio handset on its hook with a coiled lead
  at(C, rbox(.05, .085, .03, .012), K.black, -.17, .72, .55, .15, 0, .1); for(let k = 0; k < 3; k++) at(C, box(.03, .003, .002), K.dash2, -.17, .735 - k * .009, .533, .15); { const pts = []; for(let k = 0; k <= 90; k++){ const u = k / 90, a = u * 46; pts.push(V(-.17 + u * .07 + Math.cos(a) * .008, .675 - Math.sin(u * Math.PI) * .09 - u * .02, .55 + Math.sin(a) * .008)); } C.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), low ? 90 : 180, .0028, 4), K.black); }
  // pedals, column, stalks
  at(C, rbox(.05, .1, .012, .005), K.silver, .27, .34, .74, .5); at(C, rbox(.09, .06, .012, .005), K.silver, .38, .36, .72, .5); at(C, cyl(.04, .05, .22, 14), K.dash, .37, .765, .455, Math.PI / 2 - .42); at(C, rbox(.13, .016, .02, .007), K.dash, .5, .815, .4, 0, 0, .12); at(C, rbox(.13, .016, .02, .007), K.dash, .24, .815, .4, 0, 0, -.12);
  // roof lining, visors, pillars, mirror mount, the camera behind the mirror
  { const R = {}; for(const side of [1, -1]) grid(lin(.27, -1.3, 14), lin(.96, 2, 9), (z, u) => house(z, u, side, -.03), () => "roofIn", R, side > 0); addTo(cab, R, {}); }
  for(const x of [-.35, .35]){ at(C, rbox(.42, .016, .15, .007), K.pillar, x, 1.338, .17, .32); }
  for(const s of [1, -1]){ const a = V(s * .715, .955, .985), b = V(s * .52, 1.325, .27), m = a.clone().add(b).multiplyScalar(.5), q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), b.clone().sub(a).normalize()); C.addM(rbox(.05, .055, a.distanceTo(b), .018), K.pillar, new THREE.Matrix4().compose(m, q, V(1, 1, 1))); at(C, rbox(.04, .4, .09, .015), K.pillar, s * .7, 1.14, -.36, 0, 0, s * .46); }
  at(C, cyl(.007, .007, .07, 8), K.black, 0, 1.345, .33, .5); at(C, rbox(.26, .075, .03, .02), K.black, 0, 1.292, .3, -.1); at(C, rbox(.06, .035, .05, .012), K.black, -.0, 1.35, .42); at(C, cyl(.009, .009, .012, 12), K.piano, 0, 1.345, .45, Math.PI / 2);
  // seats
  const seat = (b, x, z) => { at(b, rbox(.36, .13, .5, .05), K.seatIn, x, .46, z + .02, -.1); for(const s of [-1, 1]){ at(b, rbox(.09, .16, .48, .045), K.seat, x + s * .2, .475, z + .02, -.1); at(b, rbox(.085, .56, .15, .045), K.seat, x + s * .195, .78, z - .27, -.2); } at(b, rbox(.34, .62, .12, .05), K.seatIn, x, .79, z - .29, -.2); at(b, rbox(.26, .17, .1, .045), K.seat, x, 1.18, z - .37, -.16); for(const s of [-.05, .05]) at(b, cyl(.007, .007, .1, 6), K.silver, x + s, 1.08, z - .35, -.16); };
  seat(S0, -.37, -.12); seat(S0, .37, -.12); at(S0, rbox(1.36, .16, .5, .06), K.seat, 0, .46, -.98); at(S0, rbox(1.36, .6, .14, .06), K.seatIn, 0, .78, -1.27, -.3); for(const x of [-.42, .42]) at(S0, rbox(.26, .13, .09, .04), K.seat, x, 1.08, -1.37, -.2); S0.add(box(1.5, .02, 2.6), K.matte, 0, .255, -.25);
  // door cards: the driver's one swings with the door
  for(const s of [1, -1]){ const b = s > 0 ? CD : C, ox = s > 0 ? .88 : 0, oz = s > 0 ? HINGE : 0, q = (geo, m, x, y, z, rx = 0) => at(b, geo, m, s * x - ox, y, z - oz, rx); q(rbox(.05, .52, 1.26, .02), K.dash2, .835, .69, .3); q(rbox(.06, .16, 1.2, .025), K.soft, .825, .84, .3); q(rbox(.1, .055, .56, .022), K.leather, .79, .72, .12); q(rbox(.03, .03, .12, .01), K.chrome, .79, .85, .52); q(rbox(.05, .012, .15, .005), K.piano, .78, .752, .26); for(let k = 0; k < 4; k++) q(rbox(.014, .008, .022, .003), K.dash2, .77 + (k % 2) * .022, .76, .225 + Math.floor(k / 2) * .04); q(cyl(.085, .085, .012, 24).rotateZ(Math.PI / 2), K.vent, .806, .5, .62); q(rbox(.05, .06, .4, .02), K.dash, .8, .42, .35); }
  C.build(cab); S0.build(g); CD.build(door); B.build(g); BD.build(door);
  // instruments: two dials and a small display, drawn live
  const clC = document.createElement("canvas"); clC.width = 768; clC.height = 288; const cx = clC.getContext("2d"), clT = new THREE.CanvasTexture(clC); clT.colorSpace = THREE.SRGBColorSpace; clT.anisotropy = 4;
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(.375, .14), new THREE.MeshBasicMaterial({ map: clT, toneMapped: false })); m.position.set(.37, .874, .546); m.rotation.set(.2, Math.PI, 0); cab.add(m); }
  function dial(x0, val, max, step, label, red){
    const R = 118, y0 = 150, A = v => (135 + v / max * 270) * Math.PI / 180; cx.lineCap = "butt"; const gr = cx.createRadialGradient(x0, y0, 20, x0, y0, R); gr.addColorStop(0, "#101a2a"); gr.addColorStop(.8, "#080b12"); gr.addColorStop(1, "#1b2738"); cx.fillStyle = gr; cx.beginPath(); cx.arc(x0, y0, R, 0, 7); cx.fill();
    cx.strokeStyle = "#7db4ff"; cx.lineWidth = 3; cx.beginPath(); cx.arc(x0, y0, R - 2, A(0), A(max)); cx.stroke(); if(red){ cx.strokeStyle = "#ff3b30"; cx.lineWidth = 7; cx.beginPath(); cx.arc(x0, y0, R - 8, A(red), A(max)); cx.stroke(); }
    cx.fillStyle = "#e8f0fa"; cx.font = "600 19px Inter, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; for(let v = 0; v <= max + .01; v += step / 2){ const big = Math.round(v / step * 2) % 2 === 0, a = A(v), c1 = Math.cos(a), s1 = Math.sin(a); cx.strokeStyle = "#dfe9f5"; cx.lineWidth = big ? 4 : 2; cx.beginPath(); cx.moveTo(x0 + c1 * (R - 6), y0 + s1 * (R - 6)); cx.lineTo(x0 + c1 * (R - (big ? 22 : 15)), y0 + s1 * (R - (big ? 22 : 15))); cx.stroke(); if(big) cx.fillText(String(v), x0 + c1 * (R - 39), y0 + s1 * (R - 39)); }
    cx.font = "500 15px Inter, sans-serif"; cx.fillStyle = "#8fa3ba"; cx.fillText(label, x0, y0 + 62); const a = A(clamp(val, 0, max)); cx.strokeStyle = "#ff5a2a"; cx.lineWidth = 6; cx.lineCap = "round"; cx.beginPath(); cx.moveTo(x0 - Math.cos(a) * 18, y0 - Math.sin(a) * 18); cx.lineTo(x0 + Math.cos(a) * (R - 24), y0 + Math.sin(a) * (R - 24)); cx.stroke(); cx.fillStyle = "#1c232d"; cx.beginPath(); cx.arc(x0, y0, 17, 0, 7); cx.fill(); cx.strokeStyle = "#667488"; cx.lineWidth = 2; cx.stroke();
  }
  function gauges(o){
    cx.fillStyle = "#04060a"; cx.fillRect(0, 0, 768, 288); const k = Math.abs(o.kmh || 0); dial(138, .8 + (k % 42) / 42 * 2.1 + (o.gas ? .5 : 0), 8, 1, "x1000", 6.5); dial(630, k, 240, 40, o.unit || "km/h", 0);
    cx.fillStyle = "#0b111b"; cx.fillRect(272, 42, 224, 204); cx.strokeStyle = "#26364a"; cx.lineWidth = 2; cx.strokeRect(272, 42, 224, 204); cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = "#ffffff"; cx.font = "800 74px Rubik, sans-serif"; cx.fillText(String(Math.round(k)), 384, 112); cx.font = "500 18px Inter, sans-serif"; cx.fillStyle = "#8fa3ba"; cx.fillText(o.unit || "km/h", 384, 160);
    cx.font = "700 24px Rubik, sans-serif"; "PRND".split("").forEach((q, i) => { const on = q === (o.v < -.2 ? "R" : k < .5 && !o.gas ? "P" : "D"); cx.fillStyle = on ? "#7ee0a0" : "#445366"; cx.fillText(q, 327 + i * 38, 206); });
    if(o.siren){ cx.fillStyle = Math.floor(o.t * 5) % 2 ? "#2f6bff" : "#ff3b30"; cx.beginPath(); cx.arc(384, 24, 11, 0, 7); cx.fill(); } if(o.limit){ cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(470, 68, 19, 0, 7); cx.fill(); cx.strokeStyle = "#e0282a"; cx.lineWidth = 5; cx.stroke(); cx.fillStyle = "#111"; cx.font = "700 17px Rubik, sans-serif"; cx.fillText(String(o.limit), 470, 69); } clT.needsUpdate = true;
  }
  gauges({ kmh: 0, v: 0 });
  // the screen in the middle shows the game's own map; the mirror shows what is behind
  const scrM = new THREE.MeshBasicMaterial({ color: "#0b1420", toneMapped: false }), scr = new THREE.Mesh(new THREE.PlaneGeometry(.235, .135), scrM); scr.position.set(0, .957, .5835); scr.rotation.set(.2, Math.PI, 0); cab.add(scr); let scrT = null;
  const rt = low ? null : new THREE.WebGLRenderTarget(320, 92), mirM = rt ? new THREE.MeshBasicMaterial({ map: rt.texture }) : new THREE.MeshStandardMaterial({ color: "#9fb4c4", roughness: .05, metalness: 1 }), mir = new THREE.Mesh(new THREE.PlaneGeometry(.235, .058), mirM); mir.position.set(0, 1.292, .283); mir.rotation.set(-.1, Math.PI, -0); if(rt) mir.scale.x = -1, mirM.side = THREE.DoubleSide; cab.add(mir);
  const back = new THREE.PerspectiveCamera(24, 3.5, 1.4, 260); back.position.set(0, 1.25, -1.9); back.rotation.y = 0; g.add(back); let mirK = 0;

  // ---------- the steering wheel: leather rim, three spokes, buttons, a pad; the hands hold it ----------
  const tilt = new THREE.Group(); tilt.position.set(.37, .83, .335); tilt.rotation.x = .42; g.add(tilt); const wheel = new THREE.Group(); tilt.add(wheel); // local -z looks at the driver
  { const w = new Batcher(), R = .183; w.add(new THREE.TorusGeometry(R, .0165, 14, 56), K.leather); for(const a of [.25, Math.PI - .25]) w.addM(new THREE.TorusGeometry(R, .0185, 14, 14, .7), K.leather, new THREE.Matrix4().makeRotationZ(a - .35)); w.add(new THREE.TorusGeometry(R - .0165, .0014, 4, 56), K.stitch);
    const pad = new THREE.Shape(); pad.moveTo(-.075, .042); pad.quadraticCurveTo(0, .062, .075, .042); pad.lineTo(.066, -.03); pad.quadraticCurveTo(0, -.085, -.066, -.03); pad.closePath(); const pg = new THREE.ExtrudeGeometry(pad, { depth: .026, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 4, curveSegments: 14 }); pg.translate(0, 0, -.03); w.add(pg, K.dash);
    for(const s of [-1, 1]){ at(w, rbox(.1, .046, .016, .007), K.dash2, s * .125, .008, -.002, 0, 0, s * .06); at(w, rbox(.052, .034, .008, .004), K.piano, s * .108, .01, -.013); for(let k = 0; k < 3; k++) at(w, rbox(.012, .009, .005, .002), K.white, s * .108 + (k - 1) * .015, .01, -.018); at(w, rbox(.012, .1, .012, .004), K.silver, s * .042, -.115, -.004, 0, 0, s * -.24); } at(w, rbox(.075, .016, .014, .005), K.dash2, 0, -.165, 0);
    w.add(cyl(.0195, .0195, .006, 24).rotateX(Math.PI / 2), K.silver, 0, .004, -.041); w.add(cyl(.0155, .0155, .007, 24).rotateX(Math.PI / 2), K.blue, 0, .004, -.0415); w.build(wheel); }
  const arms = new THREE.Group(); arms.visible = false; g.add(arms); const hands = [];
  function buildArms(sp){
    for(const h of hands) wheel.remove(h.hand); hands.length = 0; while(arms.children.length) arms.remove(arms.children[0]); const skinM = mat(sp.skin, { r: .7 }), slv = mat(sp.uniform || sp.shirt, { r: .85 }), rf = mat("#c9e265", { r: .35, e: "#c9e265", ei: .12 });
    for(const s of [-1, 1]){ const hand = new THREE.Group(), b = new Batcher(), a = .2; hand.position.set(s * .183 * Math.cos(a), .183 * Math.sin(a), 0); hand.rotation.z = s * a; for(let k = 0; k < 4; k++) b.add(new THREE.TorusGeometry(.0265, .0098, 7, 12, 4.4).rotateX(Math.PI / 2).rotateY(s > 0 ? 2.2 : 1.5), skinM, 0, .031 - k * .0195, 0); at(b, sph(.036, 14, 10).scale(.75, 1.15, .62), skinM, s * .02, -.004, -.03); at(b, new THREE.CapsuleGeometry(.0098, .034, 4, 8), skinM, s * -.012, .046, -.022, 0, 0, s * .55); at(b, cyl(.027, .03, .03, 12), slv, s * .034, -.028, -.055, 1.1, 0, s * .4); b.build(hand); wheel.add(hand); hand.visible = false;
      const seg2 = (r0, r1, m, l) => { const q = new THREE.Mesh(cyl(r0, r1, 1, 14).translate(0, .5, 0).rotateX(Math.PI / 2), m); arms.add(q); return q; }; hands.push({ s, hand, fore: seg2(.042, .028, slv), up: seg2(.055, .045, slv), el: arms.add(new THREE.Mesh(sph(.046, 12, 10), slv)).children[arms.children.length - 1], cuff: seg2(.0385, .0365, rf) }); }
  }
  const p1 = V(0, 0, 0), p2 = V(0, 0, 0), p3 = V(0, 0, 0);
  function poseArms(){ wheel.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(); for(const h of hands){ p1.set(h.s * .036, -.03, -.06); h.hand.localToWorld(p1); p1.applyMatrix4(inv); p2.set(.37 - h.s * .25, .74, -.36); p3.copy(p1).add(p2).multiplyScalar(.5); p3.y -= .13; p3.x -= h.s * .09; const put = (m, a, b) => { m.position.copy(a); m.scale.set(1, 1, a.distanceTo(b)); m.lookAt(g.localToWorld(b.clone())); }; put(h.up, p2, p3); put(h.fore, p3, p1); h.el.position.copy(p3); const c0 = p3.clone().lerp(p1, .62), c1 = p3.clone().lerp(p1, .74); put(h.cuff, c0, c1); } }

  // ---------- people ----------
  const S = .8, DP = [.37, .1, -.14]; let spec, driver, walker;
  function setDriver(sp){ if(driver){ g.remove(driver); scene.remove(walker); } spec = personSpec(sp.seed || 21, sp); driver = makePerson(spec, "calm"); driver.scale.setScalar(S); setPose(driver, "sit"); driver.position.set(...DP); g.add(driver); walker = makePerson(spec, "calm"); walker.scale.setScalar(.86); walker.visible = false; scene.add(walker); buildArms(spec); api.driver = driver; api.walker = walker; api.setCabin(cabin); }
  const spot = new THREE.SpotLight("#eef4ff", 0, 50, .55, .5, 1.2); spot.position.set(0, .75, 2.3); const tgt = new THREE.Object3D(); tgt.position.set(0, 0, 14); spot.target = tgt; g.add(spot); g.add(tgt);
  const cabL = new THREE.PointLight("#cfe0ff", 0, 2.2, 1.6); cabL.position.set(.1, 1.2, .1); cab.add(cabL); let nightK = 0;
  g.traverse(m => { if(m.isMesh){ m.geometry.computeBoundingSphere(); m.castShadow = m.material !== K.glass && !m.material.transparent && m.geometry.boundingSphere.radius > .45; } }); cab.traverse(m => { if(m.isMesh) m.castShadow = false; });
  let steerA = 0, roll = 0, cabin = false;
  const api = {
    setBar(on, t){ const q = t * 2.4 % 1, k = q < .5 ? 0 : 1, f = on && (q * 2 % 1) * 5 % 2 < 1.1 ? 1 : 0; bar.forEach((m, j) => m.emissiveIntensity = on ? (j === k ? f * 5.5 : .25) : .25); barL.intensity = on ? f * (cabin ? 5 : 14) : 0; barL.color.set(k ? "#ff3a3a" : "#3a66ff"); },
    group: g, door, wheel, spot, bag: new THREE.Group(),
    // the wheel turns about two and a quarter times the angle of the front wheels; the hands go with it
    setSteer(a){ steerA = a; for(const w of wheels) if(w.front) w.pivot.rotation.y = a * .5; wheel.rotation.z = -a * 2.1; if(cabin) poseArms(); },
    roll(d){ roll += d / RW; for(const w of wheels) w.spin.rotation.x = roll; },
    setBrake(on){ tailM.emissiveIntensity = on ? 2.8 : .5; }, setNight(k){ nightK = k; headM.emissiveIntensity = .35 + k * 3; drlM.emissiveIntensity = 1.1 + k * 1.5; spot.intensity = opts.lamps === false ? 0 : k * 60; cabL.intensity = cabin ? .25 + k * .25 : 0; },
    setDoor(u){ door.rotation.y = -1.12 * u; }, setGlass(){}, setDriverVisible(on){ driver.visible = on && !cabin; },
    // the view from the driver's seat: own arms instead of the body, everything inside is drawn
    setCabin(on){ cabin = on; cab.visible = on || !low; arms.visible = on; for(const h of hands) h.hand.visible = on; if(driver) driver.visible = !on; cabL.intensity = on ? .25 + nightK * .25 : 0; if(on) poseArms(); }, get cabin(){ return cabin; },
    eye(){ return V(.37, 1.165, -.13); }, setScreen(canvas){ scrT = new THREE.CanvasTexture(canvas); scrT.colorSpace = THREE.SRGBColorSpace; const r = canvas.height / canvas.width * (.235 / .135); scrT.repeat.set(1, 1 / r); scrT.offset.y = (1 - 1 / r) / 2; scrM.map = scrT; scrM.color.set("#ffffff"); scrM.needsUpdate = true; }, focusScreen(v){ if(scrT) scrT.offset.y = clamp(v, 0, 1 - scrT.repeat.y); },
    gauges(o){ gauges(o); if(scrT) scrT.needsUpdate = true; },
    // the rear-view mirror is redrawn every few frames
    mirror(renderer){ if(!rt || !cabin || (mirK = (mirK + 1) % 3)) return; const hide = [driver, cab, arms, ...hands.map(h => h.hand)].map(o => [o, o.visible]); hide.forEach(([o]) => o.visible = false); const au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(rt); renderer.render(scene, back); renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = au; hide.forEach(([o, v]) => o.visible = v); },
    seatPassenger(){}, clearPassenger(){}, pax: null, setDriver,
    // stepping out and in: from the seat through the open door to the road beside the car
    stepOut(u){ g.updateMatrixWorld(true); const e = Math.min(1, u / .62), k = e * e * (3 - 2 * e), r = clamp((u - .62) / .38, 0, 1), p = V(.37 + k * .86 + r * .12, (1 - k) * .1 + (r > 0 ? -.3 * (1 - r) * (1 - r) : 0), -.14 + k * .12).applyMatrix4(g.matrixWorld); walker.position.set(p.x, p.y, p.z); walker.rotation.y = g.rotation.y + Math.min(1, u * 1.9) * Math.PI / 2; setPose(walker, r > 0 ? "stand" : "sit"); walker.userData.anim = "idle"; },
    anim(t, dt, o = {}){ if(!driver.visible) return; animPerson(driver, t, dt); const u = driver.userData, A = u.arms; for(const k of [0, 1]){ A[k].sh.rotation.x = -1.12; A[k].el.rotation.x = -.5; A[k].sh.rotation.z = (k ? -1 : 1) * (.26 - steerA * .35 * (k ? -1 : 1)); } u.head.rotation.y = o.look || Math.sin(t * .4) * .08; },
    world(x, y, z){ return V(x, y, z).applyMatrix4(g.matrixWorld); }, dispose(){ scene.remove(g); scene.remove(walker); if(rt) rt.dispose(); }
  };
  setDriver(driverSpec); return api;
}
