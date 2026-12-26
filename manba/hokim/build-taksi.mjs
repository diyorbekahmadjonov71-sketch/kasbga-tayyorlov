// Taksi o'yini: dist/taksi.js (window.TaksiGame). Shahar fayllari (shahar-*.js) YPX bilan umumiy, build-shahar.mjs yig'adi.
// Bizning matnlardagi ' belgisi ʻ va ʼ ga aylanadi. --faqat: shahar fayllarisiz, --ochiq: siqilmagan.
import * as esbuild from "esbuild";
import fs from "fs";
import path from "path";
const OK = "ʻ", TUT = "ʼ", TEXT = new Set(["taksi.js", "taksidata.js"]);
const uz = { name: "uz", setup(b) {
  b.onLoad({ filter: /src[\\/][a-z]+\.js$/ }, (a) => { if (!TEXT.has(path.basename(a.path))) return; const s = fs.readFileSync(a.path, "utf8").replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK); return { contents: s, loader: "js" }; });
} };
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/taksi.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/taksi.js", format: "iife", loader: { ".css": "text", ".webp": "dataurl" }, plugins: [uz], logLevel: "warning", legalComments: "none", target: "es2020" });
console.log("dist/taksi.js", (fs.statSync("dist/taksi.js").size / 1024).toFixed(0), "KB");
if (!process.argv.includes("--faqat")) await import("./build-shahar.mjs");
