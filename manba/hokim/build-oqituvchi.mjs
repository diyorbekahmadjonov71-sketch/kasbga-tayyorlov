// O'qituvchi o'yini: dist/oqituvchi.js (window.OqituvchiGame), xonasi, hovlisi va odamlari: oqituvchi-xona.js, oqituvchi-hovli.js, oqituvchi-odam.js; kasb-odam.js: boshqa kasblar bilan umumiy kattalar. Shahar odamlari va uy (shahar-odam.js, shahar-uy.js) umumiy, build-shahar.mjs yig'adi.
// Bizning matnlardagi ' belgisi ʻ va ʼ ga aylanadi. --faqat: faqat oqituvchi.js, --ochiq: siqilmagan.
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
import { faces } from "./yuz.mjs";
const OK = "ʻ", TUT = "ʼ", TEXT = new Set(["oqdata.js", "oqdata2.js", "oqhome.js", "shhafta.js"]), KB = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
const uz = { name: "uz", setup(b) {
  b.onLoad({ filter: /src[\\/][a-z0-9]+\.js$/ }, (a) => { if (!TEXT.has(path.basename(a.path))) return; const s = fs.readFileSync(a.path, "utf8").replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK); return { contents: s, loader: "js" }; });
} };
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/oqituvchi.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/oqituvchi.js", format: "iife", loader: { ".css": "text" }, plugins: [uz], logLevel: "warning", legalComments: "none", target: "es2020" });
console.log("dist/oqituvchi.js", KB("dist/oqituvchi.js"));
if (!process.argv.includes("--faqat")) {
  const b64 = (f) => fs.readFileSync("assets/" + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f), put = (file, name, o) => { fs.writeFileSync(`dist/${file}.js`, `window.${name}=${JSON.stringify(o)};`); console.log(`dist/${file}.js`, KB(`dist/${file}.js`)); }, pics = (d, l, p = "") => Object.fromEntries(l.map((n) => [n, img(`${d}/${p}${n}.webp`)]));
  put("oqituvchi-xona", "ShMaktab", { ...pics("klinika", ["pol", "shift", "yog", "eshik", "tashqi"]), ...pics("maktab", ["parket", "kitob", "yorug"]), ficus: img("shahar/u_ficus.webp"), uchlar: b64("maktab/yorug.bin") });
  if (fs.existsSync("assets/maktab/hyorug.bin")) put("oqituvchi-hovli", "ShHovli", { ...pics("shahar", ["daraxt_s", "buta", "yolak", "asfalt", "maysa", "osmon_s"]), yorug: img("maktab/hyorug.webp"), uchlar: b64("maktab/hyorug.bin") });
  if (fs.existsSync("assets/maktab/oqituvchi.bin")) put("oqituvchi-odam", "ShOqituvchi", { bin: b64("maktab/oqituvchi.bin"), ...pics("maktab", ["oqi", "oqif", "ob1", "ob2", "ob3", "qz1", "qz2", "qz3"], "o_"), ...faces(["oqi", "oqif", "ob1", "ob2", "ob3", "qz1", "qz2", "qz3"]) });
  put("kasb-odam", "ShKasb", { bin: b64("kasb/kasb.bin"), ...pics("kasb", ["ota", "ayol"], "o_"), ...faces(["ota", "ayol"]) });
  if (!fs.existsSync("dist/shahar-odam.js") || !fs.existsSync("dist/shahar-uy.js")) await import("./build-shahar.mjs");
}
