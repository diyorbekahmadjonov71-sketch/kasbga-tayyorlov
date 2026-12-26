// Tadbirkor (kafe) o'yini: dist/tadbirkor.js (window.TadbirkorGame), kafe xonasining ikki holati kafe-xona.js, kafe odamlarining kiyimi kafe-odam.js. Umumiylari boshqa o'yinlardan: kasb-odam.js (o'qituvchi), idora-odam.js, savdo-odam.js (soliq), bank-xona.js (bank), shahar-odam.js, shahar-uy.js.
// Bizning matnlardagi ' belgisi ʻ va ʼ ga aylanadi. --faqat: faqat tadbirkor.js, --ochiq: siqilmagan.
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
import { faces } from "./yuz.mjs";
const OK = "ʻ", TUT = "ʼ", TEXT = new Set(["kfdata.js", "kfdata2.js", "kfhome.js", "shhafta.js"]), KB = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
const uz = { name: "uz", setup(b) {
  b.onLoad({ filter: /src[\\/][a-z0-9]+\.js$/ }, (a) => { if (!TEXT.has(path.basename(a.path))) return; const s = fs.readFileSync(a.path, "utf8").replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK); return { contents: s, loader: "js" }; });
} };
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/tadbirkor.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/tadbirkor.js", format: "iife", loader: { ".css": "text" }, plugins: [uz], logLevel: "warning", legalComments: "none", target: "es2020" });
console.log("dist/tadbirkor.js", KB("dist/tadbirkor.js"));
if (!process.argv.includes("--faqat")) {
  const b64 = (f) => fs.readFileSync("assets/" + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f), pics = (d, l) => Object.fromEntries(l.map((n) => [n, img(`${d}/${n}.webp`)]));
  fs.writeFileSync("dist/kafe-xona.js", `window.ShKafe=${JSON.stringify({ ...pics("klinika", ["pol", "shift", "yog", "eshik", "tashqi"]), ...pics("maktab", ["parket"]), ...pics("mahalla", ["x_suzani", "lagan"]), ficus: img("shahar/u_ficus.webp"), yorug: img("kafe/yorug.webp"), uchlar: b64("kafe/yorug.bin") })};window.ShKafe0=${JSON.stringify({ yorug: img("kafe/yorug0.webp"), uchlar: b64("kafe/yorug0.bin") })};`); console.log("dist/kafe-xona.js", KB("dist/kafe-xona.js"));
  fs.writeFileSync("dist/kafe-odam.js", `window.ShKafeOdam=${JSON.stringify({ ...pics("kiyim", ["man2", "man4", "qiz2", "yigit2", "usta2", "ayol3", "opa2"]), ...pics("kafe", ["oshpaz", "oshpaz2", "oshpaz3", "ofits", "ofits2"]), ...faces(["man2", "man4", "qiz2", "yigit2", "usta2", "ayol3", "opa2", "oshpaz", "oshpaz2", "oshpaz3", "ofits", "ofits2"]) })};`); console.log("dist/kafe-odam.js", KB("dist/kafe-odam.js"));
  if (!["bank-xona", "savdo-odam", "idora-odam"].every((f) => fs.existsSync(`dist/${f}.js`))) await import("./build-bank.mjs");
  if (!fs.existsSync("dist/kasb-odam.js")) await import("./build-oqituvchi.mjs");
  if (!fs.existsSync("dist/shahar-odam.js") || !fs.existsSync("dist/shahar-uy.js")) await import("./build-shahar.mjs");
}
