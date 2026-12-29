// The plan of Bog'iston district, shared by the 3D world and the game: roads, mahallas, houses along the streets,
// public places, where the car parks for each place, the road graph for the navigator, traffic lights and bus stops.
// Pure data and geometry (no three.js), so the tests can check that no house stands on a road.
export const MAIN = 1.0, LANE = .45;
// each direction of a main road: a general lane next to the barrier and a bus lane at the kerb
export const CAR_LANE = .32, BUS_LANE = .8, BUS_EDGE = .6;
const rd = (id, a, b, hw = MAIN, kind = "main") => ({ id, a, b, hw, kind });
// main roads (two lanes, right-hand traffic) and mahalla streets (narrow)
export const ROADS = [
  rd("av", [-40, 0], [46, 0]),
  rd("w6", [-6, -9], [-6, 9], MAIN, "grid"), rd("e6", [6, -9], [6, 9], MAIN, "grid"),
  rd("rn", [-6, 9], [6, 9], MAIN, "grid"), rd("rs", [-6, -9], [6, -9], MAIN, "grid"),
  rd("n0", [0, 9], [0, 34]), rd("s0", [0, -9], [0, -34]),
  rd("w1", [-20, -30], [-20, 30]), rd("n1", [-34, 18], [20, 18]), rd("e2", [36, -30], [36, 30]), rd("s1", [-34, -26], [20, -26]),
  rd("sz", [-20, -4], [-6, -4], LANE, "lane"), rd("w2", [-34, -16], [-34, 30], LANE, "lane"),
  // mahalla streets
  rd("l_nb1", [-20, 4.2], [-6, 4.2], LANE, "lane"), rd("l_nb2", [-20, 8.4], [-6, 8.4], LANE, "lane"),
  rd("l_n12", [-20, 12.6], [20, 12.6], LANE, "lane"),
  rd("l_sk", [6, 6.4], [20.6, 6.4], LANE, "lane"),
  rd("l_oq", [17, 0], [17, -12.4], LANE, "lane"), rd("l_dy", [17, -6.2], [21, -6.2], LANE, "lane"),
  rd("l_gu1", [-34, 4.6], [-20, 4.6], LANE, "lane"), rd("l_gu2", [-34, 10.4], [-20, 10.4], LANE, "lane"),
  rd("l_do1", [-34, -4.6], [-20, -4.6], LANE, "lane"), rd("l_do2", [-34, -10.4], [-20, -10.4], LANE, "lane"),
  rd("l_yh1", [28, 5], [45.5, 5], LANE, "lane"), rd("l_yh2", [28, 10.8], [45.5, 10.8], LANE, "lane"),
  rd("l_ol1", [28, 20.8], [45.5, 20.8], LANE, "lane"), rd("l_ol2", [28, 26.6], [45.5, 26.6], LANE, "lane"),
  rd("l_qs1", [28, -5], [45.5, -5], LANE, "lane"), rd("l_qs2", [28, -10.8], [45.5, -10.8], LANE, "lane"),
  rd("l_ti1", [28, -20.8], [45.5, -20.8], LANE, "lane"), rd("l_ti2", [28, -26.6], [45.5, -26.6], LANE, "lane"),
  rd("l_pb", [-34, -29.6], [20.5, -29.6], LANE, "lane"),
  rd("l_yk1", [-34, 22.4], [21, 22.4], LANE, "lane"), rd("l_yk2", [-34, 28.2], [21, 28.2], LANE, "lane")
];
export const road = id => ROADS.find(r => r.id === id);
// bridges over the river and the canal (drawn by the world, roads pass over them)
export const BRIDGES = [{ x: 24.5, z: 0, along: "x", len: 4.6, w: 2.5 }, { x: 0, z: -13.6, along: "z", len: 1.6, w: 2.3 }, { x: -20, z: -13.6, along: "z", len: 1.6, w: 2.3 }];
// mahallas: name, area and which main road they also face
export const MAHALLAS = [
  { id: "navbahor", n: "Navbahor", r: [-19.5, 1.0, -6.5, 10.6] },
  { id: "bogishamol", n: "Bog'ishamol", r: [-19.5, 10.6, -6.5, 17.5], front: [["n1", -1]] },
  { id: "mustaqillik", n: "Mustaqillik", r: [-6.5, 9.6, 6.5, 17.5], front: [["n1", -1]] },
  { id: "chinor", n: "Chinor", r: [6.5, 9.6, 20.6, 17.5], front: [["n1", -1]] },
  { id: "shorkol", n: "Sho'rko'l", r: [6.5, 1.0, 20.6, 9.6], front: [["av", 1]] },
  { id: "oqsoy", n: "Oqsoy", r: [14, -12.6, 20.6, -1.0], front: [["av", -1]] },
  { id: "guliston", n: "Guliston", r: [-33.6, 1.0, -20.5, 17.5], front: [["n1", -1], ["av", 1]] },
  { id: "dostlik", n: "Do'stlik", r: [-33.6, -12.6, -20.5, -1.0], front: [["av", -1]] },
  { id: "yangihayot", n: "Yangihayot", r: [28.2, 1.0, 45.6, 14], front: [["av", 1]] },
  { id: "olmazor", n: "Olmazor", r: [28.2, 14, 45.6, 29.5] },
  { id: "qorasuv", n: "Qorasuv", r: [28.2, -14, 45.6, -1.0], front: [["av", -1]] },
  { id: "tinchlik", n: "Tinchlik", r: [28.2, -29.5, 45.6, -14] },
  { id: "paxtakor", n: "Paxtakor", r: [-33.6, -33.6, -.6, -26.6] },
  { id: "bunyodkor", n: "Bunyodkor", r: [.6, -33.6, 20.6, -26.6] },
  { id: "yangiobod", n: "Yangiobod", r: [-33.6, 18.6, -.6, 33], front: [["n1", 1]] },
  { id: "kokterak", n: "Ko'kterak", r: [.6, 18.6, 21, 33], front: [["n1", 1]] }
];
export const MAH = Object.fromEntries(MAHALLAS.map(m => [m.id, m]));
const inRect = (r, x, z) => x >= r[0] && x <= r[2] && z >= r[1] && z <= r[3];
export const mahallaAt = (x, z) => MAHALLAS.find(m => inRect(m.r, x, z)) || null;
// areas kept free of houses: apartment blocks, building sites, the brick works
export const RESERVED = [
  [-10.9, -2.4, -7.5, 2.4], [7.5, 1.2, 8.5, 2.4], [11.5, 1.2, 12.5, 2.4], [11.8, -2.4, 12.8, -1.2],
  [8.2, 2.4, 10.8, 5.75], [16.6, 7.3, 19.4, 9.9], [11, 1.4, 13, 3.2], [-32.5, 27, -23, 33.6], [20.3, -8.2, 22.4, -4.8],
  [1.2, 13.2, 5.8, 16.3] // the apartment block where the hokim lives first
];
export const KILN = { x: -27.5, z: 30.6 };
// the five-storey block in Mustaqillik (first home), entrance towards the street
export const DOM = { x: 3.5, z: 14.6, w: 3.6, d: 1.3 };
export const MY_HOUSE = { x: -10.5, z: 8.4 + LANE + 1.15, ry: Math.PI };

// ---------- geometry helpers ----------
const segInfo = r => { const dx = r.b[0] - r.a[0], dz = r.b[1] - r.a[1], L = Math.hypot(dx, dz); return { L, ux: dx / L, uz: dz / L }; };
// distance of a point to a road's centre line, the position along it and the side
export function project(r, x, z){
  const { L, ux, uz } = segInfo(r); const px = x - r.a[0], pz = z - r.a[1];
  const t = Math.max(0, Math.min(L, px * ux + pz * uz)); const fx = r.a[0] + ux * t, fz = r.a[1] + uz * t;
  return { t, L, fx, fz, d: Math.hypot(x - fx, z - fz), ux, uz };
}
// is the point on the drivable surface (with an inner margin)
export function onRoad(x, z, pad = 0){
  for(const r of ROADS){
    const { L, ux, uz } = segInfo(r); const px = x - r.a[0], pz = z - r.a[1];
    const t = px * ux + pz * uz, n = Math.abs(-px * uz + pz * ux), h = r.hw - pad;
    if(t >= -r.hw && t <= L + r.hw && n <= h) return r;
  }
  for(const b of BRIDGES) if(b.along === "x" ? Math.abs(x - b.x) <= b.len / 2 && Math.abs(z - b.z) <= MAIN - pad : Math.abs(z - b.z) <= b.len / 2 && Math.abs(x - b.x) <= MAIN - pad) return true;
  return null;
}
export function nearestRoad(x, z, kinds){
  let best = null;
  for(const r of ROADS){ if(kinds && !kinds.includes(r.kind)) continue; const p = project(r, x, z); if(!best || p.d < best.d) best = { ...p, r }; }
  return best;
}
const rectRoad = (r, m) => { const x0 = Math.min(r.a[0], r.b[0]), x1 = Math.max(r.a[0], r.b[0]), z0 = Math.min(r.a[1], r.b[1]), z1 = Math.max(r.a[1], r.b[1]); return [x0 - r.hw - m, z0 - r.hw - m, x1 + r.hw + m, z1 + r.hw + m]; };
const overlap = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
export const ROAD_RECTS = ROADS.map(r => rectRoad(r, 0));
export function blocked(rect, m = .06){
  if(ROADS.some(r => overlap(rect, rectRoad(r, m)))) return true;
  if(RESERVED.some(q => overlap(rect, q))) return true;
  return false;
}

// ---------- houses along the streets ----------
function mulberry(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ALONG = .74, FRONT = .85, BACK = .4, STEP = 1.52;
function houseRect(x, z, fx, fz){
  // axis-aligned: front vector is one of the four directions
  if(Math.abs(fx) > .5) return fx > 0 ? [x - BACK, z - ALONG, x + FRONT, z + ALONG] : [x - FRONT, z - ALONG, x + BACK, z + ALONG];
  return fz > 0 ? [x - ALONG, z - BACK, x + ALONG, z + FRONT] : [x - ALONG, z - FRONT, x + ALONG, z + BACK];
}
function buildHouses(){
  const out = [], rects = [], rr = mulberry(20270101);
  const put = (h) => { out.push(h); rects.push(h.rect); };
  // the hokim's own house in Navbahor (bigger, blue roof), facing the street
  { const h = MY_HOUSE; const fx = Math.sin(h.ry), fz = Math.cos(h.ry); put({ ...h, w: 1.0, d: .76, wall: 2, roof: -1, tree: true, mah: "navbahor", fx, fz, me: true, rect: houseRect(h.x, h.z, fx, fz), road: "l_nb2", gate: [h.x, 8.4 + LANE + .16] }); }
  const rows = [];
  for(const r of ROADS) if(r.kind === "lane") for(const side of [1, -1]) rows.push({ r, side, off: r.hw + 1.15, only: null });
  for(const m of MAHALLAS) for(const [rid, side] of m.front || []) rows.push({ r: road(rid), side, off: MAIN + 1.15, only: m.id });
  for(const row of rows){
    const { r, side, off } = row; const { L, ux, uz } = segInfo(r);
    const nx = -uz * side, nz = ux * side; // from the street towards the houses
    for(let t = .9; t <= L - .9; t += STEP){
      const tt = t + (rr() - .5) * .08;
      const x = r.a[0] + ux * tt + nx * off, z = r.a[1] + uz * tt + nz * off;
      const m = mahallaAt(x, z); if(!m || (row.only && m.id !== row.only)) continue;
      const fx = -nx, fz = -nz; const rect = houseRect(x, z, fx, fz);
      if(blocked(rect) || rects.some(q => overlap(rect, [q[0] + .03, q[1] + .03, q[2] - .03, q[3] - .03]))) continue;
      if(rr() < .06) continue; // an empty plot here and there
      put({ x, z, ry: Math.atan2(fx, fz), fx, fz, w: .78 + rr() * .2, d: .62 + rr() * .14, wall: Math.floor(rr() * 4), roof: Math.floor(rr() * 5), tree: rr() < .7, mah: m.id, rect, road: r.id,
        gate: [x - nx * (off - r.hw - .16), z - nz * (off - r.hw - .16)] });
    }
  }
  return out;
}
export const HOUSES = buildHouses();

// ---------- public places (where a person stands, next to a road) ----------
const S_AV = MAIN + .16;
export const PLACES = {
  hokimiyat: { n: "Tuman hokimligi", at: [.9, -S_AV] },
  markaz: { n: "Markaziy ko'cha", at: [-1.0, S_AV] },
  dokon: { n: "Markaziy ko'cha, do'konlar", at: [-4.0, -S_AV] },
  dokon2: { n: "Markaziy ko'cha, do'konlar", at: [4.4, -S_AV] },
  bank: { n: "Markaziy ko'cha", at: [9.2, S_AV] },
  maktab: { n: "14-maktab", at: [-3.4, S_AV] },
  chorraha: { n: "Maktab oldidagi chorraha", at: [-4.5, S_AV] },
  poli: { n: "Tuman poliklinikasi", at: [3.0, S_AV] },
  bozor: { n: "Markaziy bozor", at: [-3.8, -9 + S_AV] },
  park: { n: "Istiqlol bog'i", at: [10.2, -S_AV] },
  bogcha: { n: "Bog'cha uchun yer", at: [9.5, 6.4 - LANE - .16] },
  sanoat: { n: "Sanoat zonasi", at: [-12.8, -4 - LANE - .16] },
  zavod: { n: "G'isht zavodi", at: [-27.5, 28.2 + LANE + .16] },
  dala: { n: "Fermer dalalari", at: [-S_AV, -18.5] },
  dala2: { n: "Fermer dalalari", at: [S_AV, -22.5] },
  kanal: { n: "Kanal bo'yi", at: [-S_AV, -12.4] },
  yangi_bozor: { n: "Yangi dehqon bozori", at: [-16.4, -S_AV] },
  shifoxona: { n: "Tuman ko'p tarmoqli shifoxonasi", at: [-20 + S_AV, -10.4] },
  lunapark: { n: "Lunapark", at: [S_AV, -17.6] },
  oybarchin: { n: "«Oybarchin» muz saroyi", at: [-S_AV, -15.85] },
  koprik: { n: "Daryo ko'prigi", at: [23.4, S_AV] },
  daryo: { n: "Daryo bo'yi", at: [20.4, -6.2 + LANE + .16] },
  sharqyol: { n: "Sharqiy yo'l", at: [15.2, S_AV] },
  bekat: { n: "Avtobus bekati", at: [-16, -S_AV] }
};
// where the car stands for a person at (x, z): on the nearest road, at its edge on that side, facing the traffic of that side
export function parkFor(x, z){
  const n = nearestRoad(x, z, ["main", "grid", "lane"]); const r = n.r;
  const sx = x - n.fx, sz = z - n.fz; // side vector
  // heading f such that its right side (-fz, fx) points to the person
  let fx = n.ux, fz = n.uz; if(-fz * sx + fx * sz < 0){ fx = -fx; fz = -fz; }
  const off = r.hw - (r.hw > .6 ? .14 : .12); const l = Math.hypot(sx, sz) || 1;
  return { x: n.fx + sx / l * off, z: n.fz + sz / l * off, ry: Math.atan2(fx, fz), road: r.id };
}
// stable small hash for picking a house
const hash = s => { let h = 2166136261; for(const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
// a place for a spot: a public place, or the gate of a house in a mahalla
export function siteFor(key, loc){
  if(PLACES[loc]){ const p = PLACES[loc]; return { x: p.at[0], z: p.at[1], name: p.n, mah: (mahallaAt(...p.at) || {}).id || null, park: parkFor(...p.at) }; }
  const m = MAH[loc] || MAH.navbahor;
  const hs = HOUSES.filter(h => h.mah === m.id && !h.me);
  const h = hs[hash(key) % hs.length];
  return { x: h.gate[0], z: h.gate[1], name: m.n + " mahallasi", nm: ["{0} mahallasi", m.n], mah: m.id, house: h, park: parkFor(h.gate[0], h.gate[1]) };
}

// ---------- road graph for the navigator, the bus and traffic ----------
function buildGraph(){
  const pts = [];
  const find = (x, z) => { for(let i = 0; i < pts.length; i++) if(Math.hypot(pts[i].x - x, pts[i].z - z) < .3) return i; pts.push({ x, z, adj: new Set(), main: false }); return pts.length - 1; };
  const lists = ROADS.map(r => { const { L, ux, uz } = segInfo(r); const ts = []; for(let t = 0; t < L; t += 1) ts.push(t); ts.push(L); return { r, L, ux, uz, ts }; });
  // crossings and T-junctions: add the meeting point to both roads
  for(const A of lists) for(const B of lists){
    if(A === B) continue;
    for(const end of [B.r.a, B.r.b]){ const p = project(A.r, end[0], end[1]); if(p.d < .35 && p.t > .01 && p.t < A.L - .01) A.ts.push(p.t); }
    // perpendicular crossings
    if(Math.abs(A.ux * B.uz - A.uz * B.ux) > .9){
      const ax = Math.abs(A.ux) > .5; const cx = ax ? B.r.a[0] : A.r.a[0], cz = ax ? A.r.a[1] : B.r.a[1];
      const pa = project(A.r, cx, cz), pb = project(B.r, cx, cz); if(pa.d < .05 && pb.d < .05){ A.ts.push(pa.t); }
    }
  }
  for(const l of lists){
    const ts = [...new Set(l.ts.map(t => Math.round(t * 1000) / 1000))].sort((a, b) => a - b);
    let prev = -1; const on = ROAD_NODES[l.r.id] = [];
    for(const t of ts){ const i = find(l.r.a[0] + l.ux * t, l.r.a[1] + l.uz * t); if(l.r.kind !== "lane") pts[i].main = true; if(prev >= 0 && prev !== i){ pts[i].adj.add(prev); pts[prev].adj.add(i); } if(prev !== i) on.push({ i, t }); prev = i; }
  }
  return pts.map(p => ({ x: p.x, z: p.z, main: p.main, adj: [...p.adj] }));
}
export const ROAD_NODES = {};
export const GRAPH = buildGraph();
export function nearestNode(x, z, mainOnly = false){ let bi = 0, bd = 1e9; GRAPH.forEach((q, i) => { if(mainOnly && !q.main) return; const d = Math.hypot(q.x - x, q.z - z); if(d < bd){ bd = d; bi = i; } }); return bi; }
// shortest path between two points along the roads; avoid = set of node ids to skip
export function route(x0, z0, x1, z1, avoid = null, mainOnly = false){
  const s = nearestNode(x0, z0, mainOnly), e = nearestNode(x1, z1, mainOnly);
  const dist = new Float64Array(GRAPH.length).fill(Infinity), prev = new Int32Array(GRAPH.length).fill(-1), done = new Uint8Array(GRAPH.length);
  dist[s] = 0;
  for(let it = 0; it < GRAPH.length; it++){
    let u = -1, best = Infinity; for(let i = 0; i < GRAPH.length; i++) if(!done[i] && dist[i] < best){ best = dist[i]; u = i; }
    if(u < 0 || u === e) break; done[u] = 1;
    for(const v of GRAPH[u].adj){ if(avoid && avoid.has(v) && v !== e) continue; if(mainOnly && !GRAPH[v].main) continue; const w = Math.hypot(GRAPH[u].x - GRAPH[v].x, GRAPH[u].z - GRAPH[v].z); if(dist[u] + w < dist[v]){ dist[v] = dist[u] + w; prev[v] = u; } }
  }
  if(!isFinite(dist[e])) return null;
  const out = []; for(let c = e; c >= 0; c = prev[c]) out.unshift(c);
  return { nodes: out, len: dist[e] };
}

// ---------- traffic lights and bus stops ----------
export const LIGHTS = [[-6, 0], [6, 0], [-20, 0], [0, 18], [-20, 18], [36, 0]].map(([x, z], i) => ({ x, z, off: i * 3.1 }));
export const LIGHT_T = { green: 9, yellow: 2 }; // seconds per axis
export function lightState(L, t){
  const P = 2 * (LIGHT_T.green + LIGHT_T.yellow); const k = ((t + L.off) % P + P) % P; const half = LIGHT_T.green + LIGHT_T.yellow;
  const x = k < LIGHT_T.green ? "g" : k < half ? "y" : "r"; const z = k < half ? "r" : k < half + LIGHT_T.green ? "g" : "y";
  return { x, z };
}
// stops on main roads (both sides), away from crossings
function buildStops(){
  const out = [];
  for(const r of ROADS){
    if(r.kind === "lane") continue; const { L, ux, uz } = segInfo(r);
    for(let t = 4; t < L - 3; t += 9){
      let x = r.a[0] + ux * t, z = r.a[1] + uz * t;
      if(LIGHTS.some(l => Math.hypot(l.x - x, l.z - z) < 2.2) || Math.abs(x - 24.5) < 3.5 && Math.abs(z) < 1) continue;
      if(r.kind === "grid" && (t < 2.5 || t > L - 2.5)) continue;
      for(const side of [1, -1]){
        const sx = -uz * side, sz = ux * side;
        if(r.id === "av" && Math.abs(r.a[0] + ux * t) < .1) x = sz < 0 ? 1.75 : 0; // beside the fountain in front of the hokimiyat, not on it
        // buses on this side drive with the kerb on their right: heading f with right(f) = side vector
        const fx = sz, fz = -sx;
        if(r.kind === "grid" && Math.abs(x + sx) < 6.5 && Math.abs(z + sz) < 9.5) continue; // not inside the centre block
        // the shelter needs a clear strip: no side street, no other road and no yard where it would stand
        let clear = true;
        for(let a = -.95; a <= .95 && clear; a += .19) for(const o of [.15, .45, .8]){ const px = x + ux * a + sx * (MAIN + o), pz = z + uz * a + sz * (MAIN + o); if(onRoad(px, pz, .03)) clear = false; }
        const q = [Math.min(x + ux * -.6 + sx * (MAIN + .12), x + ux * .6 + sx * (MAIN + .6)), Math.min(z + uz * -.6 + sz * (MAIN + .12), z + uz * .6 + sz * (MAIN + .6)), Math.max(x + ux * -.6 + sx * (MAIN + .12), x + ux * .6 + sx * (MAIN + .6)), Math.max(z + uz * -.6 + sz * (MAIN + .12), z + uz * .6 + sz * (MAIN + .6))];
        if(clear && HOUSES.some(h => h.rect[0] < q[2] && h.rect[2] > q[0] && h.rect[1] < q[3] && h.rect[3] > q[1])) clear = false;
        if(!clear) continue;
        out.push({ x: x + sx * (MAIN + .22), z: z + sz * (MAIN + .22), road: r.id, ry: Math.atan2(-sx, -sz), bx: x + sx * BUS_LANE, bz: z + sz * BUS_LANE, bry: Math.atan2(fx, fz), nx: sx, nz: sz });
      }
    }
  }
  return out;
}
export const STOPS = buildStops();

// ---------- median barriers on the main roads (gaps at junctions, U-turn openings, road ends) ----------
function buildBarriers(){
  const out = [], gaps = {};
  for(const A of ROADS){
    if(A.kind === "lane") continue;
    const { L, ux, uz } = segInfo(A); const G = [];
    for(const B of ROADS){
      if(B === A) continue;
      for(const end of [B.a, B.b]){ const p = project(A, end[0], end[1]); if(p.d < .4) G.push([p.t, B.hw + .42]); }
      if(Math.abs(ux * (B.b[1] - B.a[1]) - uz * (B.b[0] - B.a[0])) > .5){
        const ax = Math.abs(ux) > .5; const cx = ax ? B.a[0] : A.a[0], cz = ax ? A.a[1] : B.a[1];
        const pa = project(A, cx, cz), pb = project(B, cx, cz); if(pa.d < .05 && pb.d < .05) G.push([pa.t, B.hw + .42]);
      }
    }
    // own ends: a junction if another road is there, otherwise a turning place at the end
    for(const [t, P] of [[0, A.a], [L, A.b]]){ if(!ROADS.some(B => B !== A && project(B, P[0], P[1]).d < .4)) G.push([t, 1.5]); }
    // openings for U-turns on long stretches
    const js = G.map(g => g[0]).sort((a, b) => a - b); const all = [0, ...js, L];
    for(let i = 1; i < all.length; i++){ const a = all[i - 1], b = all[i]; if(b - a > 15){ const n = Math.floor((b - a) / 10); for(let k = 1; k <= n; k++) G.push([a + (b - a) * k / (n + 1), .9, "u"]); } }
    G.sort((a, b) => a[0] - b[0]); gaps[A.id] = G;
    let cur = 0;
    for(const [t, h] of G){ const t0 = Math.max(0, t - h); if(t0 > cur + .2) out.push(piece(A, cur, t0)); cur = Math.max(cur, t + h); }
    if(L > cur + .2) out.push(piece(A, cur, L));
  }
  return { out, gaps };
}
function piece(r, t0, t1){ const { ux, uz } = segInfo(r); return { road: r.id, t0, t1, x0: r.a[0] + ux * t0, z0: r.a[1] + uz * t0, x1: r.a[0] + ux * t1, z1: r.a[1] + uz * t1, ux, uz }; }
const BB = buildBarriers();
export const BARRIERS = BB.out, GAPS = BB.gaps;
// U-turn openings (for the world to mark)
export const UTURNS = Object.entries(BB.gaps).flatMap(([id, G]) => G.filter(g => g[2] === "u").map(g => { const r = road(id), { ux, uz } = segInfo(r); return { x: r.a[0] + ux * g[0], z: r.a[1] + uz * g[0], road: id }; }));
const underBarrier = (rid, t) => BARRIERS.some(b => b.road === rid && t > b.t0 - .05 && t < b.t1 + .05);
// where a car may turn back: mahalla streets anywhere, main roads only in a gap
export const TURN = new Uint8Array(GRAPH.length).fill(1);
for(const r of ROADS){ if(r.kind === "lane") continue; for(const n of ROAD_NODES[r.id]) if(underBarrier(r.id, n.t)) TURN[n.i] = 0; }
// does the move from (x0,z0) to (x1,z1) cross a barrier
export function crossesBarrier(x0, z0, x1, z1){
  for(const b of BARRIERS){
    const L = b.t1 - b.t0;
    const s0 = (x0 - b.x0) * -b.uz + (z0 - b.z0) * b.ux, s1 = (x1 - b.x0) * -b.uz + (z1 - b.z0) * b.ux;
    if(Math.abs(s0) > 1.2 && Math.abs(s1) > 1.2) continue;
    if((s0 > .035 && s1 > .035) || (s0 < -.035 && s1 < -.035)) continue;
    const t1 = (x1 - b.x0) * b.ux + (z1 - b.z0) * b.uz, t0 = (x0 - b.x0) * b.ux + (z0 - b.z0) * b.uz;
    if((t1 >= -.02 && t1 <= L + .02) || (t0 >= -.02 && t0 <= L + .02)) return true;
  }
  return false;
}
// the right-hand lane offset of a road
export const laneOff = r => r.hw > .6 ? CAR_LANE : .19;
// the road a pose is on: the nearest road whose direction fits the heading best
function roadOfPose(x, z, ry){
  const fx = Math.sin(ry), fz = Math.cos(ry); let best = null;
  for(const r of ROADS){ const p = project(r, x, z); if(p.d > r.hw + .15) continue; const al = Math.abs(fx * p.ux + fz * p.uz); const sc = p.d - al * .6; if(!best || sc < best.sc) best = { ...p, r, sc }; }
  return best || { ...nearestRoad(x, z), sc: 0 };
}
function aroundT(rid, t, dir){
  const N = ROAD_NODES[rid]; let a = null, b = null;
  if(dir > 0){ for(const n of N){ if(n.t > t + .02){ a = n; break; } b = n; } }
  else { for(let k = N.length - 1; k >= 0; k--){ const n = N[k]; if(n.t < t - .02){ a = n; break; } b = n; } }
  return { ahead: a, behind: b };
}
// the road nodes just behind and just ahead of a bus stop, as the bus drives, and all the nodes from one stop to the next on the same stretch
export function stopNodes(b){ const r = road(b.road), p = project(r, b.bx, b.bz), dir = Math.sin(b.bry) * p.ux + Math.cos(b.bry) * p.uz >= 0 ? 1 : -1; const A = aroundT(r.id, p.t, dir), B = aroundT(r.id, p.t, -dir); return { ahead: A.ahead.i, behind: B.ahead.i, t: p.t, dir }; }
export function nodesAlong(b1, b2){ const p = stopNodes(b1), q = stopNodes(b2), N = ROAD_NODES[b1.road].filter(n => (n.t - p.t) * p.dir > .02 && (q.t - n.t) * p.dir > .02).map(n => n.i); return p.dir > 0 ? N : N.reverse(); }
// the node next to node i on road rid, in direction dir
const beside = (rid, i, dir) => { const N = ROAD_NODES[rid], k = N.findIndex(n => n.i === i) + dir; return N[k] ? N[k].i : -1; };
// shortest legal drive: keeps to the side of the barrier, turns back only where allowed, ends driving towards the parking place
export function driveRoute(st, park, avoid = null, uturn = 1.5){
  const N = GRAPH.length;
  const s0 = roadOfPose(st.x, st.z, st.ry); const dir = Math.sin(st.ry) * s0.ux + Math.cos(st.ry) * s0.uz >= 0 ? 1 : -1;
  const A = aroundT(s0.r.id, s0.t, dir); const starts = [];
  if(A.ahead) starts.push([A.ahead.i, beside(s0.r.id, A.ahead.i, -dir), Math.hypot(GRAPH[A.ahead.i].x - st.x, GRAPH[A.ahead.i].z - st.z)]);
  if(s0.r.kind === "lane" || !A.ahead){ const B = aroundT(s0.r.id, s0.t, -dir); if(B.ahead) starts.push([B.ahead.i, beside(s0.r.id, B.ahead.i, dir), Math.hypot(GRAPH[B.ahead.i].x - st.x, GRAPH[B.ahead.i].z - st.z) + .8]); }
  const pr = road(park.road) || nearestRoad(park.x, park.z).r; const pp = project(pr, park.x, park.z);
  const pdir = Math.sin(park.ry) * pp.ux + Math.cos(park.ry) * pp.uz >= 0 ? 1 : -1;
  const goals = []; const P1 = aroundT(pr.id, pp.t, -pdir); // node behind the parking place, looking along the park heading
  const Pa = aroundT(pr.id, pp.t, pdir);
  if(P1.ahead) goals.push([P1.ahead.i, Pa.ahead ? beside(pr.id, P1.ahead.i, pdir) : -2]); // never arriving from the far side
  if(pr.kind === "lane" && Pa.ahead) goals.push([Pa.ahead.i, P1.ahead ? beside(pr.id, Pa.ahead.i, -pdir) : -2]);
  // start and target on the same stretch, already in the right direction
  if(s0.r.id === pr.id && dir === pdir && (pp.t - s0.t) * dir > 0 && (pp.t - s0.t) * dir < 6) return { nodes: [], len: Math.abs(pp.t - s0.t) };
  const dist = new Map(), back = new Map(); const heap = [];
  const push = (c, u, p) => { heap.push([c, u, p]); let i = heap.length - 1; while(i > 0){ const j = (i - 1) >> 1; if(heap[j][0] <= heap[i][0]) break; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j; } };
  const pop = () => { const top = heap[0]; const last = heap.pop(); if(heap.length){ heap[0] = last; let i = 0; for(;;){ const l = 2 * i + 1, r = l + 1; let m = i; if(l < heap.length && heap[l][0] < heap[m][0]) m = l; if(r < heap.length && heap[r][0] < heap[m][0]) m = r; if(m === i) break; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; } } return top; };
  for(const [u, p, c] of starts){ const k = u * N + p + 1; if(!(dist.get(k) <= c)){ dist.set(k, c); back.set(k, null); push(c, u, p); } }
  let found = null;
  while(heap.length){
    const [c, u, p] = pop(); const k = u * N + p + 1; if(dist.get(k) < c) continue;
    if(goals.some(([g, nf]) => g === u && p !== nf)){ found = k; break; }
    for(const v of GRAPH[u].adj){
      if(v === p && !TURN[u]) continue; if(avoid && avoid.has(v)) continue;
      const nc = c + Math.hypot(GRAPH[u].x - GRAPH[v].x, GRAPH[u].z - GRAPH[v].z) + (v === p ? uturn : 0); const k2 = v * N + u + 1;
      if(!(dist.get(k2) <= nc)){ dist.set(k2, nc); back.set(k2, k); push(nc, v, u); }
    }
  }
  if(found === null) return null;
  return { nodes: decode(found, back, N), len: dist.get(found) };
}
function decode(found, back, N){
  const out = []; for(let k = found; k !== null && k !== undefined; k = back.get(k)){ const p = (k % N) - 1, u = (k - (p + 1)) / N; out.unshift(u); }
  return out;
}

// the hokim's home: the flat in the block, or the house with a yard in Navbahor
export function homeSite(kind){
  if(kind === "hovli"){ const g = [MY_HOUSE.x, 8.4 + LANE + .16]; return { x: g[0], z: g[1], name: "Uyingiz (hovli)", park: parkFor(g[0], g[1]) }; }
  // the block has its own car park in front: the car turns in from the street, the hokim walks to the entrance
  const g = [DOM.x, 12.6 + LANE + .16]; return { x: DOM.x, z: DOM.z - DOM.d / 2 - .06, name: "Uyingiz (kvartira)", park: parkFor(g[0], g[1]), lot: { x: DOM.x - .6, z: 13.5, ry: 0 } };
}
