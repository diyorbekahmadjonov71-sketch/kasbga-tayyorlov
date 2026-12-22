// Strip external texture references from GLBs so the loader never fetches; mark textured materials in extras.
const fs = require("fs"), path = require("path");
fs.mkdirSync("build/glb", { recursive: true });
for(const f of fs.readdirSync("assets").filter(f => f.endsWith(".glb"))){
  const b = fs.readFileSync(path.join("assets", f));
  const jl = b.readUInt32LE(12); const j = JSON.parse(b.slice(20, 20 + jl).toString("utf8"));
  const rest = b.slice(20 + jl); // BIN chunk(s)
  (j.materials || []).forEach(m => { const p = m.pbrMetallicRoughness || {}; if(p.baseColorTexture){ delete p.baseColorTexture; m.extras = Object.assign({}, m.extras, { cm: 1 }); } });
  delete j.images; delete j.textures; delete j.samplers;
  if(j.extensionsUsed) j.extensionsUsed = j.extensionsUsed.filter(e => e !== "KHR_texture_transform");
  let js = Buffer.from(JSON.stringify(j), "utf8"); const pad = (4 - js.length % 4) % 4; js = Buffer.concat([js, Buffer.alloc(pad, 0x20)]);
  const head = Buffer.alloc(12); head.writeUInt32LE(0x46546C67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + js.length + rest.length, 8);
  const ch = Buffer.alloc(8); ch.writeUInt32LE(js.length, 0); ch.writeUInt32LE(0x4E4F534A, 4);
  fs.writeFileSync(path.join("build/glb", f), Buffer.concat([head, ch, js, rest]));
}
console.log("glb stripped");
