// Concatenate story files, convert Uzbek apostrophes, compile ink to JSON.
const fs = require("fs"), path = require("path");
const { Compiler, CompilerOptions } = require("inkjs/full");
const dir = process.argv[2] || "story"; const OUT = process.argv[3] || "story";
let src = fs.readdirSync(dir).filter(f => f.endsWith(".ink")).sort().map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n\n");
const OK = "ʻ", TUT = "ʼ";
// only convert inside prose; ink code never uses single quotes
src = src.replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]|}])/g, "$1" + OK);
const left = (src.match(/'/g) || []).length;
fs.mkdirSync("build", { recursive: true });
fs.writeFileSync("build/" + OUT + ".ink", src);
const errs = [];
const opts = new CompilerOptions(null, [], false, (msg, type) => { errs.push(msg); });
const c = new Compiler(src, opts);
let story;
try { story = c.Compile(); } catch(e){ console.log("THROW", e.message); }
if(errs.length){ console.log(errs.join("\n")); }
if(!story){ console.log("FAILED"); process.exit(1); }
fs.writeFileSync("build/" + OUT + ".json", story.ToJson());
console.log("ok, json bytes", fs.statSync("build/" + OUT + ".json").size, "remaining ascii apostrophes", left);
