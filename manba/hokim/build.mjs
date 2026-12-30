// Build: compile ink -> json, bundle game into dist/hokim.js (IIFE, exposes window.HokimGame)
import * as esbuild from "esbuild";
import { execSync } from "child_process";
import fs from "fs";
execSync("node scripts_compile.cjs story story", { stdio: "inherit" });
execSync("node scripts_compile.cjs vstory vstory", { stdio: "inherit" });
execSync("node scripts_compile.cjs cstory cstory", { stdio: "inherit" });
// who speaks in each minister knot: everyone in a discussion walks in together at its start
{ const cast = {}; for(const f of fs.readdirSync("vstory").filter(f => f.endsWith(".ink")).sort()){ let k = null; for(const ln of fs.readFileSync("vstory/" + f, "utf8").split("\n")){ const m = ln.match(/^===\s*(\w+)\s*===/); if(m){ k = m[1]; cast[k] = []; continue; } if(/^===\s*function/.test(ln)){ k = null; continue; } if(!k) continue; for(const w of ln.matchAll(/#who:(\w+)/g)) if(!cast[k].includes(w[1])) cast[k].push(w[1]); } } fs.writeFileSync("build/vcast.json", JSON.stringify(cast)); }
{ const cast = {}; for(const f of fs.readdirSync("cstory").filter(f => f.endsWith(".ink")).sort()){ let k = null; for(const ln of fs.readFileSync("cstory/" + f, "utf8").split("\n")){ const m = ln.match(/^===\s*(\w+)\s*===/); if(m){ k = m[1]; cast[k] = []; continue; } if(/^===\s*function/.test(ln)){ k = null; continue; } if(!k) continue; for(const w of ln.matchAll(/#who:(\w+)/g)) if(!cast[k].includes(w[1])) cast[k].push(w[1]); } } fs.writeFileSync("build/ccast.json", JSON.stringify(cast)); }
// convert apostrophes in our own source (data.js, game.js strings) into a temp copy
fs.rmSync("build/src", { recursive: true, force: true }); fs.mkdirSync("build/src", { recursive: true });
const OK = "ʻ", TUT = "ʼ";
for(const f of fs.readdirSync("src", { withFileTypes: true }).filter(q => q.isFile()).map(q => q.name)){
  let s = fs.readFileSync("src/" + f, "utf8");
  if(["data.js", "game.js", "office.js", "hot.js", "vdata.js", "vgame.js", "ministry.js", "trip.js", "chpost.js", "chuy.js", "cdata.js", "cgame.js", "ctil.js", "htil.js"].includes(f)){
    s = s.replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1" + OK);
  }
  if(f === "ctil.js" || f === "htil.js") s = s.replace(/([gG])'(?=\|)/g, "$1" + OK); // end of an Uzbek word before the next language
  if(f === "world.js") s = s.replace(/BOG'ISTON/g, "BOG" + OK + "ISTON").replace(/G'ISHT/g, "G" + OK + "ISHT").replace(/BOG'CHA/g, "BOG" + OK + "CHA").replace(/name: "([^"]*)"/g, (m, t) => 'name: "' + t.replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT) + '"');
  s = s.replace("../build/story.json", "../story.json").replace("../build/vstory.json", "../vstory.json").replace("../build/vcast.json", "../vcast.json").replace("../build/cstory.json", "../cstory.json").replace("../build/ccast.json", "../ccast.json").replace("../build/cstorytil.json", "../cstorytil.json").replace("../build/storytil.json", "../storytil.json");
  s = s.replace(/from "\.\.\/assets\//g, 'from "../../assets/'); // pictures and the map of the district (hkshahar.js)
  fs.writeFileSync("build/src/" + f, s);
}
fs.cpSync("src/obida", "build/src/obida", { recursive: true }); // tools and materials for the buildings made by hand (hkbino.js)
const only = process.argv.includes("--chegara"); // only the border guard game
if(!only) await esbuild.build({ entryPoints: ["build/src/game.js"], bundle: true, minify: true, charset: "utf8", outfile: "dist/hokim.js", format: "iife", loader: { ".bin": "base64", ".png": "dataurl", ".webp": "dataurl", ".css": "text", ".json": "text" }, logLevel: "warning", nodePaths: ["node_modules"], legalComments: "none", target: "es2020" });
if(!only) await esbuild.build({ entryPoints: ["build/src/vgame.js"], bundle: true, minify: true, outfile: "dist/vazir.js", format: "iife", loader: { ".bin": "base64", ".png": "dataurl", ".webp": "dataurl", ".css": "text", ".json": "text" }, logLevel: "warning", nodePaths: ["node_modules"], legalComments: "none", target: "es2020" });
await esbuild.build({ entryPoints: ["build/src/cgame.js"], bundle: true, minify: true, charset: "utf8", outfile: "dist/chegara.js", format: "iife", loader: { ".bin": "base64", ".png": "dataurl", ".webp": "dataurl", ".css": "text", ".json": "text" }, logLevel: "warning", nodePaths: ["node_modules"], legalComments: "none", target: "es2020" });
console.log("dist/vazir.js", (fs.statSync("dist/vazir.js").size / 1024).toFixed(0), "KB");
const sz = fs.statSync("dist/hokim.js").size;
console.log("dist/hokim.js", (sz / 1024).toFixed(0), "KB");
console.log("dist/chegara.js", (fs.statSync("dist/chegara.js").size / 1024).toFixed(0), "KB");
