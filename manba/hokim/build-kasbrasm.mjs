// MyNextJobs menyusi uchun kasb egalarining rasmini chizadigan sahifa: dist/kasbrasm.js. Odamlar o'yinlarning o'z fayllaridan (dist/*-odam.js) olinadi.
// Chizish: python3 ichki/kasbrasm.py
import * as esbuild from "esbuild";
import fs from "fs";
fs.mkdirSync("dist", { recursive: true });
await esbuild.build({ entryPoints: ["src/kasbrasm.js"], bundle: true, minify: true, outfile: "dist/kasbrasm.js", format: "iife", logLevel: "warning", target: "es2020" });
if (!fs.existsSync("dist/savdo-odam.js")) await import("./build-soliq.mjs"); // the shop people come from the tax game's build (with their sharp faces)
fs.copyFileSync("test/pages/kasbrasm.html", "dist/kasbrasm.html");
console.log("dist/kasbrasm.js, dist/kasbrasm.html");
