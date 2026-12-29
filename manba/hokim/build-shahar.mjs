// Shahar fayllari: xarita, teksturalar va modellar (script tegi bilan yuklanadi, har biri 1,5 MB dan kichik). Bir xil nomdagi fayllar bitta obyektga yig'iladi.
import fs from "fs";
import { faces } from "./yuz.mjs";
const A = "assets/shahar/", b64 = (f) => fs.readFileSync(A + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f), out = [];
fs.mkdirSync("dist", { recursive: true });
// the famous places: code, not data; THREE comes from the game. --obida: only this file
{ const { build } = await import("esbuild"); await build({ entryPoints: ["src/obida/index.js"], bundle: true, minify: !process.argv.includes("--ochiq"), outfile: "dist/shahar-obida.js", format: "iife", loader: { ".webp": "dataurl" }, logLevel: "warning", legalComments: "none", target: "es2020" }); out.push("shahar-obida"); if (process.argv.includes("--obida")) { console.log("shahar-obida", (fs.statSync("dist/shahar-obida.js").size / 1024).toFixed(0), "KB"); process.exit(0); } }
const put = (file, name, o) => { fs.writeFileSync(`dist/${file}.js`, `window.${name}=Object.assign(window.${name}||{},${JSON.stringify(o)});`); out.push(file); }, pics = (pre, l, s = "") => Object.fromEntries(l.map((n) => [n, img(pre + n + s + ".webp")]));
fs.writeFileSync("dist/shahar-xarita.js", `/* © OpenStreetMap contributors, ODbL */window.ShXarita="${b64("xarita.bin")}";`); out.push("shahar-xarita");
const F = Array.from({ length: 11 }, (_, i) => "fasad" + i), SKY = ["daraxt", "osmon", "shom"];
put("shahar-rasm", "ShRasm", pics("", ["oyna", "asfalt", "yolak", "maysa", "tuproq", "bordyur", "plita", "barg", "buta"]));
put("shahar-rasm-k1", "ShRasm", { ...pics("", F.slice(0, 6)), ...pics("", SKY) }); put("shahar-rasm-k2", "ShRasm", pics("", F.slice(6))); put("shahar-rasm-s", "ShRasm", { ...pics("", F, "_s"), ...pics("", SKY, "_s") });
put("shahar-mashina", "ShMashina", { bin: b64("mashina.bin") }); put("shahar-mashina2", "ShMashina", pics("m_", ["cobalt", "gentra", "spark", "damas", "tracker", "vaz", "bus", "truck", "ambu"]));
put("shahar-odam", "ShOdam", { bin: b64("odam.bin"), har: b64("harakat.bin"), ...pics("o_", ["ypx", "ypxf", "man", "biz", "qiz", "opa", "bobo", "yigit", "bola", "qizcha"]), ...faces(["ypx", "ypxf", "man", "biz", "qiz", "opa", "bobo", "yigit", "bola", "qizcha"]) });
put("shahar-patrul", "ShPatrul", { bin: b64("patrul.bin"), ...pics("p_", ["patrul", "panel", "rul", "eshik", "orindiq", "qol", "haykal"]) });
const uy = (l) => l.filter((n) => fs.existsSync(A + "u_" + n + ".webp")); // the inspector's home, loaded at the end of the first shift
put("shahar-uy", "ShUy", { bin: b64("uy.bin"), ...pics("u_", uy(["gilam", "pol", "deraza", "stenka", "suzani", "ficus", "kursi", "palov", "choy", "meva"])) });
for (const f of fs.readdirSync("dist")) if (/^shahar-.*\.js$/.test(f) && !out.includes(f.slice(0, -3))) fs.unlinkSync("dist/" + f); // files of an older build
for (const f of out) { const k = fs.statSync(`dist/${f}.js`).size / 1024; console.log(f, k.toFixed(0), "KB", k > 1536 ? "  <-- 1,5 MB dan katta!" : ""); }
