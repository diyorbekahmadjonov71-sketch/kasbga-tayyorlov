// Soliq inspektori o'yini: dist/soliq.js (window.SoliqGame), xonalari soliq-xona.js, dokon-xona.js, sex-xona.js, savdo odamlari savdo-odam.js, bir xil gavdali odamlarning boshqa libos va yuzlari kiyim-odam.js (assets/kiyim, ichki/kiyim.py yasaydi). Umumiylari boshqa o'yinlardan: kasb-odam.js, oqituvchi-odam.js (o'quvchilar), idora-odam.js, shahar-odam.js, shahar-uy.js.
// Bizning matnlardagi ' belgisi ʻ va ʼ ga aylanadi. --faqat: faqat soliq.js, --ochiq: siqilmagan.
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
import { faces } from "./yuz.mjs";
const OK = "ʻ", TUT = "ʼ", TEXT = new Set(["soldata.js", "soldata2.js", "solhome.js", "shhafta.js"]), KB = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
const uz = { name: "uz", setup(b) {
  b.onLoad({ filter: /src[\\/][a-z0-9]+\.js$/ }, (a) => { if (!TEXT.has(path.basename(a.path))) return; const s = fs.readFileSync(a.path, "utf8").replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK); return { contents: s, loader: "js" }; });
} };
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/soliq.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/soliq.js", format: "iife", loader: { ".css": "text" }, plugins: [uz], logLevel: "warning", legalComments: "none", target: "es2020" });
console.log("dist/soliq.js", KB("dist/soliq.js"));
if (!process.argv.includes("--faqat")) {
  const b64 = (f) => fs.readFileSync("assets/" + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f), put = (file, name, o) => { fs.writeFileSync(`dist/${file}.js`, `window.${name}=${JSON.stringify(o)};`); console.log(`dist/${file}.js`, KB(`dist/${file}.js`)); }, pics = (d, l, p = "", q = p) => Object.fromEntries(l.map((n) => [q + n, img(`${d}/${p}${n}.webp`)])), light = (d) => ({ yorug: img(d + "/yorug.webp"), uchlar: b64(d + "/yorug.bin") });
  put("soliq-xona", "ShSoliq", { ...pics("klinika", ["pol", "shift", "yog", "eshik", "tashqi"]), ...pics("maktab", ["parket", "kitob"]), ficus: img("shahar/u_ficus.webp"), ...light("soliq") });
  put("dokon-xona", "ShDokon", light("dokon")); put("sex-xona", "ShSex", light("sex"));
  put("savdo-odam", "ShSavdo", { bin: b64("savdo/savdo.bin"), ...pics("savdo", ["tad", "tadf", "dehqon", "sotuv", "usta"], "o_", ""), ...faces(["tad", "tadf", "dehqon", "sotuv", "usta"]) });
  { const L = ["yigit2", "yigit3", "man2", "man3", "man4", "usta2", "opa2", "opa3", "qiz2", "ayol2", "ayol3", "man5"]; put("kiyim-odam", "ShKiyim", { ...pics("kiyim", L), ...faces(L) }); }
  if (!fs.existsSync("dist/idora-odam.js")) await import("./build-talim.mjs");
  if (!fs.existsSync("dist/kasb-odam.js") || !fs.existsSync("dist/oqituvchi-odam.js")) await import("./build-oqituvchi.mjs");
  if (!fs.existsSync("dist/shahar-odam.js") || !fs.existsSync("dist/shahar-uy.js")) await import("./build-shahar.mjs");
}
