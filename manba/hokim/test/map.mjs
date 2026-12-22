// Checks the district plan: no house on a road or on another house, every place reachable by road.
import { ROADS, HOUSES, MAHALLAS, PLACES, GRAPH, route, driveRoute, onRoad, parkFor, siteFor, STOPS, nearestRoad, BARRIERS, crossesBarrier } from "../src/map.js";
const errs = [];
const ov = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
const rr = r => { const x0 = Math.min(r.a[0], r.b[0]), x1 = Math.max(r.a[0], r.b[0]), z0 = Math.min(r.a[1], r.b[1]), z1 = Math.max(r.a[1], r.b[1]); return [x0 - r.hw, z0 - r.hw, x1 + r.hw, z1 + r.hw]; };
HOUSES.forEach((h, i) => { for(const r of ROADS) if(ov(h.rect, rr(r))) errs.push(`house ${i} ${h.mah} on road ${r.id}`); HOUSES.forEach((g, j) => { if(j > i && ov([h.rect[0] + .05, h.rect[1] + .05, h.rect[2] - .05, h.rect[3] - .05], g.rect)) errs.push(`house ${i} overlaps ${j}`); }); });
const per = {}; HOUSES.forEach(h => per[h.mah] = (per[h.mah] || 0) + 1);
MAHALLAS.forEach(m => { if(!(per[m.id] >= 6)) errs.push(`mahalla ${m.id} has ${per[m.id] || 0} houses`); });
// graph connectivity
const seen = new Set([0]); const q = [0]; while(q.length){ const u = q.shift(); for(const v of GRAPH[u].adj) if(!seen.has(v)){ seen.add(v); q.push(v); } }
if(seen.size !== GRAPH.length) errs.push(`graph: ${GRAPH.length - seen.size} of ${GRAPH.length} nodes unreachable`);
const start = PLACES.hokimiyat.at;
const sites = [...Object.keys(PLACES).map(k => siteFor(k, k)), ...MAHALLAS.map(m => siteFor("x" + m.id, m.id))];
for(const s of sites){
  if(onRoad(s.x, s.z)) errs.push(`site ${s.name} stands on the road`);
  if(HOUSES.some(h => s.x > h.rect[0] && s.x < h.rect[2] && s.z > h.rect[1] && s.z < h.rect[3])) errs.push(`site ${s.name} inside a house`);
  const p = s.park; if(!onRoad(p.x, p.z, .1)) errs.push(`park for ${s.name} off road`);
  const r = route(start[0], start[1], p.x, p.z); if(!r) errs.push(`no route to ${s.name}`);
  const d = driveRoute(siteFor("start", "hokimiyat").park, p); if(!d) errs.push(`no legal drive to ${s.name}`);
  else { const pts = [[siteFor("start", "hokimiyat").park.x, siteFor("start", "hokimiyat").park.z], ...d.nodes.map(i => [GRAPH[i].x, GRAPH[i].z])]; }
}
// parking places must not be across a barrier from their place
for(const s of sites) if(crossesBarrier(s.park.x, s.park.z, s.x, s.z)) errs.push(`barrier between ${s.name} and its parking`);
console.log("barriers", BARRIERS.length);
console.log("houses", HOUSES.length, JSON.stringify(per), "nodes", GRAPH.length, "stops", STOPS.length);
console.log(errs.length ? errs.slice(0, 30).join("\n") : "map ok");
