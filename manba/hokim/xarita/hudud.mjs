// toshkent-gta/tools/build-map.mjs ni boshqa hudud uchun ishga tushiradi: markaz va o'lchov o'sha, faqat chegarasi boshqa (metr).
//   node hudud.mjs <build-map.mjs> <osm-raw.json> <chiqish.json> <x0> <z0> <x1> <z1>
import fs from "node:fs"; import path from "node:path"; import { spawnSync } from "node:child_process";
const [, , src, raw, out, ...b] = process.argv, [x0, z0, x1, z1] = b.map(Number), s = fs.readFileSync(src, "utf8"), a = "const play = { minX: toX(PLAY.minLon), maxX: toX(PLAY.maxLon), minZ: toZ(PLAY.maxLat), maxZ: toZ(PLAY.minLat) };";
if (!(x1 > x0 && z1 > z0) || s.split(a).length !== 2) { console.error("hudud yoki build-map.mjs kutilganidek emas"); process.exit(1); }
const t = path.join(path.dirname(path.resolve(out)), "build-map-hudud.mjs"); fs.writeFileSync(t, s.replace(a, `const play = { minX: ${x0}, maxX: ${x1}, minZ: ${z0}, maxZ: ${z1} };`));
const r = spawnSync(process.execPath, [t, raw, out], { stdio: "inherit" }); fs.unlinkSync(t); process.exit(r.status);
