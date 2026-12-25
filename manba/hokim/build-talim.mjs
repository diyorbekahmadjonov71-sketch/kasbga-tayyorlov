// Ta'lim vaziri o'yini: dist/talim.js (window.TalimGame), vazirlik xonalari talim-xona.js, bog'cha talim-bogcha.js, vazir modellari talim-odam.js. Maktab sahnalari o'qituvchi o'yinining fayllaridan (oqituvchi-xona.js, oqituvchi-hovli.js, oqituvchi-odam.js), umumiy kattalar kasb-odam.js, idora xodimlari idora-odam.js, shahar odamlari va uy shahar-odam.js, shahar-uy.js.
// Bizning matnlardagi ' belgisi ʻ va ʼ ga aylanadi. --faqat: faqat talim.js, --ochiq: siqilmagan.
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
import { faces } from "./yuz.mjs";
const OK = "ʻ", TUT = "ʼ", TEXT = new Set(["tvdata.js", "tvdata2.js", "tvhome.js", "shhafta.js"]), KB = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
const uz = { name: "uz", setup(b) {
  b.onLoad({ filter: /src[\\/][a-z0-9]+\.js$/ }, (a) => { if (!TEXT.has(path.basename(a.path))) return; const s = fs.readFileSync(a.path, "utf8").replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK); return { contents: s, loader: "js" }; });
} };
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/talim.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/talim.js", format: "iife", loader: { ".css": "text" }, plugins: [uz], logLevel: "warning", legalComments: "none", target: "es2020" });
console.log("dist/talim.js", KB("dist/talim.js"));
if (!process.argv.includes("--faqat")) {
  const b64 = (f) => fs.readFileSync("assets/" + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f), put = (file, name, o) => { fs.writeFileSync(`dist/${file}.js`, `window.${name}=${JSON.stringify(o)};`); console.log(`dist/${file}.js`, KB(`dist/${file}.js`)); }, pics = (d, l, p = "", q = p) => Object.fromEntries(l.map((n) => [q + n, img(`${d}/${p}${n}.webp`)]));
  put("talim-xona", "ShVazir", { ...pics("klinika", ["pol", "shift", "yog", "eshik", "tashqi"]), ...pics("maktab", ["parket", "kitob"]), ficus: img("shahar/u_ficus.webp"), ...pics("vazirlik", ["shift", "qozon", "hojat", "zal", "fasad"], "s_"), yorug: img("vazirlik/yorug.webp"), uchlar: b64("vazirlik/yorug.bin") });
  put("talim-bogcha", "ShBogcha", { yorug: img("bogcha/yorug.webp"), uchlar: b64("bogcha/yorug.bin") });
  put("talim-odam", "ShTalim", { bin: b64("vazirlik/talim.bin"), ...pics("vazirlik", ["vaz", "vazf"].filter((n) => fs.existsSync(`assets/vazirlik/o_${n}.webp`)), "o_", ""), ...faces(["vaz", "vazf"]) });
  put("idora-odam", "ShIdora", { bin: b64("idora/idora.bin"), ...pics("idora", ["bank", "bankf", "sol", "solf"].filter((n) => fs.existsSync(`assets/idora/o_${n}.webp`)), "o_", ""), ...faces(["bank", "bankf", "sol", "solf"]) });
  if (!fs.existsSync("dist/kasb-odam.js") || !fs.existsSync("dist/oqituvchi-xona.js") || !fs.existsSync("dist/oqituvchi-odam.js")) await import("./build-oqituvchi.mjs");
  if (!fs.existsSync("dist/shahar-odam.js") || !fs.existsSync("dist/shahar-uy.js")) await import("./build-shahar.mjs");
}
