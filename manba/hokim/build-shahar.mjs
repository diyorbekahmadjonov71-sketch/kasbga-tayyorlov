// Shahar fayllari: xarita va teksturalar (script tegi bilan yuklanadi). dist/shahar-xarita.js, shahar-rasm.js, shahar-rasm-s.js
import fs from "fs";
const A = "assets/shahar/", b64 = (f) => fs.readFileSync(A + f).toString("base64"), img = (f) => "data:image/webp;base64," + b64(f);
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/shahar-xarita.js", `/* © OpenStreetMap contributors, ODbL */window.ShXarita="${b64("xarita.bin")}";`);
const pack = (s) => { const o = {}; for (let i = 0; i < 11; i++) o["fasad" + i] = img(`fasad${i}${s}.webp`); for (const k of ["oyna", "asfalt", "yolak", "maysa", "tuproq", "bordyur", "plita", "barg", "buta"]) o[k] = img(k + ".webp"); for (const k of ["daraxt", "osmon", "shom"]) o[k] = img(k + s + ".webp"); return o; };
for (const [n, s] of [["shahar-rasm", ""], ["shahar-rasm-s", "_s"]]) fs.writeFileSync(`dist/${n}.js`, `window.ShRasm=${JSON.stringify(pack(s))};`);
const bin = (f, l) => JSON.stringify({ bin: b64(f + ".bin"), ...Object.fromEntries(l.map((n) => [n, img({ odam: "o_", mashina: "m_", patrul: "p_" }[f] + n + ".webp")])) }), cars = ["cobalt", "gentra", "spark", "damas", "tracker", "vaz", "bus", "truck", "ambu"];
fs.writeFileSync("dist/shahar-mashina.js", `window.ShMashina=${bin("mashina", cars)};`);
fs.writeFileSync("dist/shahar-odam.js", `window.ShOdam=${bin("odam", ["ypx", "ypxf", "man", "biz", "qiz", "opa", "bobo", "yigit", "bola", "qizcha"])};`);
fs.writeFileSync("dist/shahar-patrul.js", `window.ShPatrul=${bin("patrul", ["patrul", "panel", "rul", "eshik", "orindiq", "qol"])};`);
for (const f of ["shahar-patrul", "shahar-mashina", "shahar-odam", "shahar-xarita", "shahar-rasm", "shahar-rasm-s"]) console.log(f, (fs.statSync(`dist/${f}.js`).size / 1024).toFixed(0), "KB");
