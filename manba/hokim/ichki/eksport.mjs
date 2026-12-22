// Xonaning shaklini yorug'lik hisoblagichga beradi: node ichki/eksport.mjs <xona> <chiqish.bin>    (xona: klinika)
import * as esbuild from "esbuild"; import fs from "fs"; import path from "path"; import { pathToFileURL } from "url";
const [name, out] = process.argv.slice(2), ROOMS = { klinika: ["shklinika.js", "buildClinic"] }, [file, fn] = ROOMS[name], tmp = path.resolve("ichki/.tmp.mjs");
await esbuild.build({ stdin: { contents: `export * from "./shichki.js"; export { ${fn} as build, MATS, SUN } from "./${file}";`, resolveDir: path.resolve("src") }, bundle: true, format: "esm", platform: "node", outfile: tmp, logLevel: "error" });
const M = await import(pathToFileURL(tmp)); fs.unlinkSync(tmp); const K = M.createKit(M.MATS); M.build(K); const l = M.exportKit(K), S = M.SUN, n = Math.hypot(...S.d), sun = new Float32Array([...S.d.map((v) => v / n), ...S.e, ...S.sky, ...S.ground]);
fs.writeFileSync(out, Buffer.concat([l[0], sun, ...l.slice(1)].map((a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength)))); const h = l[0]; console.log(`uchburchak ${h[0]}, chiroq ${h[1]}, deraza ${h[2]}, to'rtburchak ${h[3]}, uch ${h[4]}, rasm ${h[5]}x${h[6]}`);
