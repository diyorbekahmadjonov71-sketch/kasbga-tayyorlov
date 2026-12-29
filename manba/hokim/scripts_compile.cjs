// Concatenate story files, convert Uzbek apostrophes, compile ink to JSON.
const fs = require("fs"), path = require("path");
const { Compiler, CompilerOptions } = require("inkjs/full");
const dir = process.argv[2] || "story"; const OUT = process.argv[3] || "story";
let src = fs.readdirSync(dir).filter(f => f.endsWith(".ink")).sort().map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n\n");
const OK = "ʻ", TUT = "ʼ";
// only convert inside prose; ink code never uses single quotes
const fix = s => s.replace(/([oOgG])'(?=[A-Za-z])/g, "$1" + OK).replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1" + TUT).replace(/([gG])'(?=[\s,.;:!?»"\)\]|}]|$)/g, "$1" + OK);
// a story with a til/ folder: marks go in the place of its texts, the texts in three languages go to build/<name>til.json
if(fs.existsSync(path.join(dir, "til"))){
  const { table, marked } = require("./til.cjs"); const r = marked(src, table(path.join(dir, "til")), (s, i) => i === 2 ? s.replace(/'/g, "’") : i ? s : fix(s));
  if(r.miss.length){ console.log(`TARJIMASI YO'Q (${dir}/til/*.txt ga uch qator qilib qo'shing: o'zbekcha, ruscha, inglizcha):\n  ` + r.miss.join("\n  ")); process.exit(1); }
  if(r.extra.length) console.log("hikoyada endi yo'q matnlar (til/*.txt dan o'chirsa bo'ladi):\n  " + r.extra.join("\n  "));
  src = r.src; fs.mkdirSync("build", { recursive: true }); fs.writeFileSync("build/" + OUT + "til.json", JSON.stringify(r.T)); console.log(Object.keys(r.T).length, "matn, uch tilda");
}
src = fix(src);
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
