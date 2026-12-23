// MyNextJobs menyusi uchun kasb egalarining rasmini chizadigan sahifa: dist/kasbrasm.js va do'kon xodimlari modellari dist/savdo-odam.js
// (o'yinlarga hali ulanmagan, faqat rasm uchun). Chizish: python3 ichki/kasbrasm.py
import * as esbuild from "esbuild";
import fs from "fs";
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/kasbrasm.js"], bundle: true, minify: true, outfile: "dist/kasbrasm.js", format: "iife", logLevel: "warning", target: "es2020" });
const b64 = (f) => fs.readFileSync("assets/" + f).toString("base64");
const savdo = { bin: b64("savdo/savdo.bin") }; for (const n of ["tad", "tadf", "dehqon", "sotuv", "usta"]) if (fs.existsSync(`assets/savdo/o_${n}.webp`)) savdo[n] = "data:image/webp;base64," + b64(`savdo/o_${n}.webp`);
fs.writeFileSync("dist/savdo-odam.js", `window.ShSavdo=${JSON.stringify(savdo)};`);
fs.copyFileSync("test/pages/kasbrasm.html", "dist/kasbrasm.html");
console.log("dist/kasbrasm.js, dist/savdo-odam.js, dist/kasbrasm.html");
