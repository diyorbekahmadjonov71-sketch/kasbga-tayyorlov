// Yo'l topish: har bir bekatdan har biriga va bekatdan har bir mahallaga. To'siq bor joyda qayrilish yoki to'siqni kesib o'tish bo'lmasligi kerak.
// node test/hokim/yol.mjs
import { build } from "esbuild";
await build({ entryPoints: ["src/map.js"], bundle: true, format: "esm", outfile: "/tmp/hokim-map.mjs", logLevel: "error" });
const M = await import("/tmp/hokim-map.mjs?" + Date.now()); const G = M.GRAPH;
let n = 0, none = 0, bad = 0; const ex = [];
const lane = new Set(G.map((q, i) => q.main ? -1 : i).filter(i => i >= 0));
const check = (a, b, avoid, u) => { n++; const r = M.driveRoute(a, b, avoid, u); if(!r){ none++; return; } const N = r.nodes; for(let i = 0; i < N.length; i++){ if(i > 1 && N[i] === N[i - 2] && !M.TURN[N[i - 1]]){ bad++; ex.push(["qayrilish", G[N[i - 1]].x, G[N[i - 1]].z]); } }
  if(N.length){ const l = G[N[N.length - 1]], dx = b.x - l.x, dz = b.z - l.z; if(dx * Math.sin(b.ry) + dz * Math.cos(b.ry) < -.05 && !lane.has(N[N.length - 1])){ bad++; ex.push(["teskari kelish", b.x, b.z]); } const p = N.length > 1 && G[N[N.length - 2]]; if(p && avoid && p.x === undefined) bad++; if(p && avoid && (l.x - p.x) * Math.sin(b.ry) + (l.z - p.z) * Math.cos(b.ry) < -.5 && !M.TURN[N[N.length - 1]]){ bad++; ex.push(["teskari kirish", l.x, l.z]); } } };
const st = b => ({ x: b.bx, z: b.bz, ry: b.bry, road: b.road });
for(const a of M.STOPS) for(const b of M.STOPS) if(a !== b) check(st(a), st(b), lane, 80);
for(const a of M.STOPS) for(const m of [...M.MAHALLAS.map(q => q.id), ...Object.keys(M.PLACES)]) check(st(a), M.siteFor("s", m).park, null, 1.5);
console.log({ yollar: n, topilmadi: none, xato: bad }, ex.slice(0, 6)); process.exit(bad || none ? 1 : 0);
