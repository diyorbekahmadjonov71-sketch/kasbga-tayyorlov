// Bank kredit mutaxassisi o'yini: dist/bank.js (window.BankGame), filial xonasi bank-xona.js. Umumiylari boshqa o'yinlardan: dokon-xona.js, sex-xona.js, savdo-odam.js, kiyim-odam.js (soliq), shifokor-mahalla.js (shifokor), kasb-odam.js, oqituvchi-odam.js, idora-odam.js, shahar-odam.js, shahar-uy.js.
// Bizning matnlardagi ' belgisi ʻ va ʼ ga aylanadi. --faqat: faqat bank.js, --ochiq: siqilmagan.
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
const OK = "ʻ", TUT = "ʼ", TEXT = new Set(["bkdata.js", "bkdata2.js", "bkhome.js", "shhafta.js"]), KB = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
const uz = { name: "uz", setup(b) {
  b.onLoad({ filter: /src[\\/][a-z0-9]+\.js$/ }, (a) => { if (!TEXT.has(path.basename(a.path))) return; const s = fs.readFileSync(a.path, "utf8").replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK); return { contents: s, loader: "js" }; });
} };
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/bank.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/bank.js", format: "iife", loader: { ".css": "text" }, plugins: [uz], logLevel: "warning", legalComments: "none", target: "es2020" });
console.log("dist/bank.js", KB("dist/bank.js"));
if (!process.argv.includes("--faqat")) {
  const b64 = (f) => fs.readFileSync("assets/" + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f), pics = (d, l) => Object.fromEntries(l.map((n) => [n, img(`${d}/${n}.webp`)]));
  fs.writeFileSync("dist/bank-xona.js", `window.ShBank=${JSON.stringify({ ...pics("klinika", ["pol", "shift", "yog", "eshik", "tashqi"]), ...pics("maktab", ["parket", "kitob"]), ficus: img("shahar/u_ficus.webp"), yorug: img("bank/yorug.webp"), uchlar: b64("bank/yorug.bin") })};`); console.log("dist/bank-xona.js", KB("dist/bank-xona.js"));
  if (!["dokon-xona", "sex-xona", "savdo-odam", "kiyim-odam", "idora-odam"].every((f) => fs.existsSync(`dist/${f}.js`))) await import("./build-soliq.mjs");
  if (!fs.existsSync("dist/shifokor-mahalla.js")) await import("./build-shifokor.mjs");
  if (!fs.existsSync("dist/kasb-odam.js") || !fs.existsSync("dist/oqituvchi-odam.js")) await import("./build-oqituvchi.mjs");
  if (!fs.existsSync("dist/shahar-odam.js") || !fs.existsSync("dist/shahar-uy.js")) await import("./build-shahar.mjs");
}
