// Sudya o'yini: dist/sudya.js (window.SudyaGame), sud binosining rasmlari va yorug'ligi sud-xona.js, sud odamlari (advokat, prokuror, sudya) sud-odam.js. Umumiylari boshqa o'yinlardan: kasb-odam.js (o'qituvchi), idora-odam.js, savdo-odam.js, kiyim-odam.js (soliq), shahar-odam.js, shahar-uy.js.
// Bizning matnlardagi ' belgisi ʻ va ʼ ga aylanadi. --faqat: faqat sudya.js, --ochiq: siqilmagan.
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
import { faces } from "./yuz.mjs";
const OK = "ʻ", TUT = "ʼ", TEXT = new Set(["sddata.js", "sddata2.js", "sdhome.js", "shhafta.js"]), KB = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
const uz = { name: "uz", setup(b) {
  b.onLoad({ filter: /src[\\/][a-z0-9]+\.js$/ }, (a) => { if (!TEXT.has(path.basename(a.path))) return; const s = fs.readFileSync(a.path, "utf8").replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK); return { contents: s, loader: "js" }; });
} };
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/sudya.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/sudya.js", format: "iife", loader: { ".css": "text" }, plugins: [uz], logLevel: "warning", legalComments: "none", target: "es2020" });
console.log("dist/sudya.js", KB("dist/sudya.js"));
if (!process.argv.includes("--faqat")) {
  const b64 = (f) => fs.readFileSync("assets/" + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f), pics = (d, l, p = "") => Object.fromEntries(l.map((n) => [n, img(`${d}/${p}${n}.webp`)]));
  fs.writeFileSync("dist/sud-xona.js", `window.ShSudXona=${JSON.stringify({ ...pics("klinika", ["pol", "shift", "yog", "eshik", "tashqi"]), ...pics("maktab", ["parket", "kitob"]), ficus: img("shahar/u_ficus.webp"), yorug: img("sud/yorug.webp"), uchlar: b64("sud/yorug.bin") })};`); console.log("dist/sud-xona.js", KB("dist/sud-xona.js"));
  fs.writeFileSync("dist/sud-odam.js", `window.ShSud=${JSON.stringify({ bin: b64("sud/sud.bin"), ...pics("sud", ["yurist", "yuristf", "prok", "sud", "sudf"], "o_"), ...faces(["yurist", "yuristf", "prok", "sud", "sudf"]) })};`); console.log("dist/sud-odam.js", KB("dist/sud-odam.js"));
  if (!["kiyim-odam", "savdo-odam", "idora-odam"].every((f) => fs.existsSync(`dist/${f}.js`))) await import("./build-soliq.mjs");
  if (!fs.existsSync("dist/kasb-odam.js")) await import("./build-oqituvchi.mjs");
  if (!fs.existsSync("dist/shahar-odam.js") || !fs.existsSync("dist/shahar-uy.js")) await import("./build-shahar.mjs");
}
