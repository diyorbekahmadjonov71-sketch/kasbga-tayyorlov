// Harakat tekshiruvi (brauzersiz): 15 daqiqalik shahar harakati. Mashinalar bir-biridan o'tib ketmasligi, avtobus faqat
// o'z yo'nalishida yurishi, piyodalar binolarga kirmasligi va hech kim uzoq qotib qolmasligi kerak.
import * as esbuild from "esbuild"; import fs from "fs"; import { pathToFileURL } from "url";
const ctx = new Proxy({}, { get: (t, k) => k in t ? t[k] : k === "measureText" ? () => ({ width: 10 }) : k === "createLinearGradient" || k === "createRadialGradient" ? () => ({ addColorStop(){} }) : () => {}, set: (t, k, v) => (t[k] = v, true) });
globalThis.document = { createElement: () => ({ width: 1, height: 1, getContext: () => ctx, style: {} }), createElementNS: () => ({ style: {} }) };
fs.mkdirSync("build/sim", { recursive: true });
for(const f of ["tkcity.js", "tkgrid.js", "tktraffic.js", "tkdata.js", "tkkit.js", "people.js", "cars.js"]) fs.writeFileSync("build/sim/" + f, fs.readFileSync("src/" + f, "utf8").replace(/from "\.\/kit\.js"/g, 'from "./tkkit.js"'));
fs.writeFileSync("build/sim/in.js", 'export * from "./tkcity.js"; export { THREE } from "./tkkit.js";');
await esbuild.build({ entryPoints: ["build/sim/in.js"], bundle: true, outfile: "build/sim/out.mjs", format: "esm", nodePaths: ["node_modules"], logLevel: "error" });
const { THREE, buildCity, createTraffic, createPeds, HALF, HW, X, P } = await import(pathToFileURL("build/sim/out.mjs"));
const scene = new THREE.Scene(), city = buildCity(scene, {}), tr = createTraffic(scene, city, 34), pe = createPeds(scene, city, 24);
pe.cars = tr.cars; const far = { x: 9e3, z: 9e3, v: 0, h: 0 };
let over = 0, off = 0, busOff = 0, build = 0, jump = 0, red = 0, stuckMax = 0, zebra = 0, hitPed = 0; const seen = new Set(), last = new Map(), still = new Map(); let km = 0;
// solid boxes people must not enter: everything deeper than the pavement
const MIN = +(process.argv[2] || 15), dt = 1 / 30;
for(let q = 0; q < MIN * 60 * 30; q++){
  const T = q * dt; tr.update(dt, T, far, pe); pe.update(dt, T, T, far);
  const cs = tr.cars;
  for(let a = 0; a < cs.length; a++){ const c = cs[a];
    const l = last.get(c); if(l && Math.hypot(c.x - l[0], c.z - l[1]) > 1.2 && Math.hypot(c.x - l[0], c.z - l[1]) < 60) jump++; if(l) km += Math.min(1, Math.hypot(c.x - l[0], c.z - l[1])); last.set(c, [c.x, c.z]);
    still.set(c, c.v < .2 ? (still.get(c) || 0) + dt : 0); if(still.get(c) > stuckMax){ stuckMax = still.get(c); if(process.env.DBG && stuckMax > 70 && !c.rep){ c.rep = 1; for(const o of tr.cars) if(o !== c && Math.hypot(o.x - c.x, o.z - c.z) < 22) console.log("  near car", o.model, o.d, o.line, o.lane, o.off.toFixed(2), o.p.toFixed(1), "v", o.v.toFixed(1), o.turn && [o.turn.kind, o.turn.d0, o.turn.d, o.turn.s.toFixed(1), o.turn.len.toFixed(1)].join(" "), "hold", o.hold, "dwell", o.dwell); for(const p of pe.peds) if(Math.hypot(p.g.position.x - c.x, p.g.position.z - c.z) < 14) console.log("  near ped", (p.g.position.x - c.x).toFixed(1), (p.g.position.z - c.z).toFixed(1), p.cross && [p.cross.dx, p.cross.dz, p.cross.left.toFixed(1), p.cross.halt]); console.log(T.toFixed(0), "off", c.off, "len", c.len, "prev", !!c.prev, "stuck", c.model, c.kind, c.d, c.line, c.lane, c.p.toFixed(1), "plan", c.plan && c.plan.kind, "hold", c.hold, "turn", c.turn && c.turn.kind + c.turn.s.toFixed(1)); } }
    // kerb: all four corners stay on the asphalt
    const s = Math.sin(c.ry), k = Math.cos(c.ry); let out = 0; for(const [u, v] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]){ const x = c.x + s * u * c.len / 2 + k * v * c.wid / 2, z = c.z + k * u * c.len / 2 - s * v * c.wid / 2; if(city.blocks.some(b => x > b.x0 + .25 && x < b.x1 - .25 && z > b.z0 + .25 && z < b.zs - .25)) out = 1; } if(out){ off++; if(process.env.DBG && off % 200 === 1) console.log("kerb", c.model, c.turn && c.turn.kind, c.turn && c.turn.s.toFixed(1)); }
    if(c.loop){ const lp = c.loop, e = 9; const on = (Math.abs(c.z - X(lp.j0)) < e || Math.abs(c.z - X(lp.j1)) < e || Math.abs(c.x - X(lp.i0)) < e || Math.abs(c.x - X(lp.i1)) < e) && c.x > X(lp.i0) - e && c.x < X(lp.i1) + e && c.z > X(lp.j0) - e && c.z < X(lp.j1) + e; if(!on) busOff++; }
    for(let b = a + 1; b < cs.length; b++){ const o = cs[b]; if(Math.abs(o.x - c.x) > 11 || Math.abs(o.z - c.z) > 11) continue; if(tr.hits(c, o, -.05)){ const id = a + ":" + b + ":" + Math.floor(T / 5); if(!seen.has(id)){ seen.add(id); over++; if(process.env.DBG) console.log("overlap", T.toFixed(1), c.model, c.d, c.lane, c.turn && c.turn.kind, c.v.toFixed(1), "|", o.model, o.d, o.lane, o.turn && o.turn.kind, o.v.toFixed(1), c.x.toFixed(0), c.z.toFixed(0)); } } }
  }
  for(const p of pe.peds){ const x = p.g.position.x, z = p.g.position.z; if(!p.cross && city.blocks.some(b => x > b.x0 + 2.75 && x < b.x1 - 2.75 && z > b.z0 + 2.75 && z < b.zs - 2.75)) build++; const l = last.get(p); if(l && Math.hypot(x - l[0], z - l[1]) > .2) jump++; last.set(p, [x, z]);
    if(p.cross) for(const c of cs) if(Math.hypot(c.x - x, c.z - z) < 6){ const dx = x - c.x, dz = z - c.z, s = Math.sin(c.ry), k = Math.cos(c.ry); if(Math.abs(dx * s + dz * k) < c.len / 2 && Math.abs(dx * k - dz * s) < c.wid / 2 + .1){ hitPed++; if(process.env.DBG && hitPed % 10 === 1) console.log('ped', T.toFixed(1), c.model, c.d, c.turn && c.turn.kind, 'v', c.v.toFixed(1), 'pedleft', p.cross.left.toFixed(1), 'len', p.cross.len, 'dir', p.cross.dx, p.cross.dz, 'hold', c.hold); } } }
}
const r = { daqiqa: MIN, mashinalar: tr.cars.length, km: +(km / 1000).toFixed(1), ustma_ust: over, bordyurga_chiqish_kadr: off, avtobus_yolidan_chiqdi: busOff, piyoda_bino_ichida: build, sakrash: jump, piyodaga_tegish_kadr: hitPed, eng_uzun_turish_s: +stuckMax.toFixed(0) };
console.log(r); process.exit(over || busOff || build || jump || hitPed || off || stuckMax > 90 ? 1 : 0);
