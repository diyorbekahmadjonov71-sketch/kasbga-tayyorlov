// Build only the YPX game into dist/ypx.js (window.YpxGame). Uzbek apostrophes in our own strings become ʻ and ʼ.
import * as esbuild from "esbuild";
import fs from "fs";
const OK = "ʻ", TUT = "ʼ";
fs.rmSync("build/yp", { recursive: true, force: true }); fs.mkdirSync("build/yp", { recursive: true });
for(const f of ["ypx.js", "tkcity.js", "tkgrid.js", "tktraffic.js", "tkcar.js", "ypxcar.js", "tkdata.js", "ypxdata.js", "ypxhome.js", "home.js", "tkkit.js", "people.js", "cars.js", "vstage.js", "style.css", "tkui.css"]){
  let s = fs.readFileSync("src/" + f, "utf8");
  if(["ypx.js", "tkcity.js", "tkdata.js", "ypxdata.js", "ypxhome.js", "ypxcar.js", "tkcar.js"].includes(f)) s = s.replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK);
  s = s.replace(/from "\.\/kit\.js"/g, "from \"./tkkit.js\"");
  fs.writeFileSync("build/yp/" + f, s);
}
await esbuild.build({ entryPoints: ["build/yp/ypx.js"], bundle: true, minify: true, outfile: "dist/ypx.js", format: "iife", loader: { ".css": "text" }, logLevel: "warning", nodePaths: ["node_modules"], legalComments: "none", target: "es2020" });
console.log("dist/ypx.js", (fs.statSync("dist/ypx.js").size / 1024).toFixed(0), "KB");
