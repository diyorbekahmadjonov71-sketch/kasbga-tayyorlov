// Build only the taxi game into dist/taksi.js (window.TaksiGame). Uzbek apostrophes in our own strings become ʻ and ʼ.
import * as esbuild from "esbuild";
import fs from "fs";
const OK = "ʻ", TUT = "ʼ";
fs.rmSync("build/tk", { recursive: true, force: true }); fs.mkdirSync("build/tk", { recursive: true });
for(const f of ["taksi.js", "tkcity.js", "tkgrid.js", "tktraffic.js", "tkcar.js", "tkdata.js", "tkkit.js", "people.js", "cars.js", "vstage.js", "style.css", "tkui.css"]){
  let s = fs.readFileSync("src/" + f, "utf8");
  if(["taksi.js", "tkcity.js", "tkdata.js", "tkcar.js"].includes(f)) s = s.replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK);
  s = s.replace(/from "\.\/kit\.js"/g, "from \"./tkkit.js\"");
  fs.writeFileSync("build/tk/" + f, s);
}
await esbuild.build({ entryPoints: ["build/tk/taksi.js"], bundle: true, minify: true, outfile: "dist/taksi.js", format: "iife", loader: { ".css": "text" }, logLevel: "warning", nodePaths: ["node_modules"], legalComments: "none", target: "es2020" });
console.log("dist/taksi.js", (fs.statSync("dist/taksi.js").size / 1024).toFixed(0), "KB");
