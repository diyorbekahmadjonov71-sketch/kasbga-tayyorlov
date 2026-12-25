// Shifokor o'yini: dist/shifokor.js (window.ShifokorGame), xonalari va odamlari: shifokor-xona.js, shifokor-mahalla.js, shifokor-odam.js. Shahar odamlari va uy (shahar-odam.js, shahar-uy.js) umumiy, build-shahar.mjs yig'adi.
// Bizning matnlardagi ' belgisi ʻ va ʼ ga aylanadi. --faqat: faqat shifokor.js, --ochiq: siqilmagan.
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
import { faces } from "./yuz.mjs";
const OK = "ʻ", TUT = "ʼ", TEXT = new Set(["shifdata.js", "shifdata2.js", "shifhome.js"]), KB = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
const uz = { name: "uz", setup(b) {
  b.onLoad({ filter: /src[\\/][a-z0-9]+\.js$/ }, (a) => { if (!TEXT.has(path.basename(a.path))) return; const s = fs.readFileSync(a.path, "utf8").replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK); return { contents: s, loader: "js" }; });
} };
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/shifokor.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/shifokor.js", format: "iife", loader: { ".css": "text" }, plugins: [uz], logLevel: "warning", legalComments: "none", target: "es2020" });
console.log("dist/shifokor.js", KB("dist/shifokor.js"));
if (!process.argv.includes("--faqat")) {
  const b64 = (f) => fs.readFileSync("assets/" + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f), put = (file, name, o) => { fs.writeFileSync(`dist/${file}.js`, `window.${name}=${JSON.stringify(o)};`); console.log(`dist/${file}.js`, KB(`dist/${file}.js`)); }, pics = (d, l, p = "") => Object.fromEntries(l.map((n) => [n, img(`${d}/${p}${n}.webp`)]));
  put("shifokor-xona", "ShKlinika", { ...pics("klinika", ["pol", "shift", "yog", "eshik", "papka", "tashqi", "yorug"]), ficus: img("shahar/u_ficus.webp"), uchlar: b64("klinika/yorug.bin") });
  put("shifokor-mahalla", "ShMahalla", { ...pics("mahalla", ["xpol", "x_gilam", "x_tul", "x_suzani", "adras", "adras2", "das", "lagan", "yorug"]), uchlar: b64("mahalla/yorug.bin") });
  put("shifokor-odam", "ShShifokor", { bin: b64("klinika/shifokor.bin"), ...pics("klinika", ["dok", "dokf", "ham", "tez", "hom"], "o_"), ...faces(["dok", "dokf", "ham", "tez", "hom"]) });
  if (!fs.existsSync("dist/shahar-odam.js") || !fs.existsSync("dist/shahar-uy.js")) await import("./build-shahar.mjs");
}
