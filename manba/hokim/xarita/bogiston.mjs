// Bog'iston tumani xaritasining xomashyosi: map.js (yo'llar, chiroqlar, bekatlar) va hkreja.js (binolar, suv, yo'laklar) dan bitta JSON chiqaradi, bogiston.py o'qiydi.
//   node xarita/bogiston.mjs | python3 xarita/bogiston.py assets/hokim/bogiston.bin
import { ROADS, LIGHTS, STOPS } from "../src/map.js";
import { K, BINO, UYLAR, SUV, KOPRIK, YOLAK, box } from "../src/hkreja.js";
const m = (v) => Math.round(v * K * 1000) / 1000;
process.stdout.write(JSON.stringify({
  yol: ROADS.map((r) => ({ id: r.id, a: r.a.map(m), b: r.b.map(m), hw: r.hw > .6 ? 8 : 3.6, lane: r.kind === "lane" })),
  chiroq: LIGHTS.map((l) => [m(l.x), m(l.z)]), bekat: STOPS.map((s) => [m(s.bx), m(s.bz), s.road, s.nx, s.nz]),
  bino: [...BINO.map(([b, k, h, s]) => ({ p: box(...b), k, h, s })), ...UYLAR.map(([p, h, k]) => ({ p, k, h, s: 0 }))], suv: SUV, koprik: KOPRIK, yolak: YOLAK,
}));
