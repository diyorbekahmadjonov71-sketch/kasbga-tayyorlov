// AI check end-to-end: with ANTHROPIC_API_KEY the server sends the waiting written Pro answer to a mock AI endpoint and stores the grade.
// Run after the build: node manba/bilga/test/ai-test.mjs <site dir with server/>
import { spawn } from "node:child_process"; import http from "node:http"; import fs from "node:fs";
const DIR = process.argv[2], PORT = 8093, U = `http://localhost:${PORT}`; let seen = null;
const mock = http.createServer((q, r) => { let b = ""; q.on("data", c => b += c); q.on("end", () => { seen = { key: q.headers["x-api-key"], ver: q.headers["anthropic-version"], body: JSON.parse(b) };
 r.writeHead(200, { "content-type": "application/json" }); r.end(JSON.stringify({ content: [{ type: "text", text: 'Natija: {"ball": 77, "izoh": "Hisobga tayangan, xulosa aniq."}' }] })); }); }).listen(8094);
fs.rmSync("/tmp/ai-data", { recursive: true, force: true });
const p = spawn("node", [DIR + "/server/server.mjs"], { env: { ...process.env, PORT, DATA_FILE: "/tmp/ai-data/b.json", ADMIN_EMAIL: "boss@bilga.uz", ADMIN_PASSWORD: "juda-uzun-parol-1", DEMO: "1", ANTHROPIC_API_KEY: "test-key", AI_URL: "http://localhost:8094/v1/messages" } });
let out = ""; p.stdout.on("data", d => out += d); p.stderr.on("data", d => out += d);
const ok = (l, c, x) => console.log(c ? "✓" : "✗ FAIL", l, x !== undefined ? JSON.stringify(x).slice(0, 200) : "");
const call = async (m, a, t) => (await (await fetch(`${U}/api/${m}`, { method: "POST", headers: { "Content-Type": "application/json", ...(t ? { Authorization: "Bearer " + t } : {}) }, body: JSON.stringify(a || {}) })).json());
await new Promise(r => setTimeout(r, 6500));
ok("server says AI is on", /AI tekshiruvi yoqilgan: claude-sonnet-5-5/.test(out), out.split("\n").filter(Boolean).slice(-3));
ok("mock got key, version, model and the answer in tags", seen && seen.key === "test-key" && seen.ver === "2023-06-01" && seen.body.model === "claude-sonnet-5-5" && /<javob>[\s\S]+<\/javob>/.test(seen.body.messages[0].content) && /ko'rsatma/.test(seen.body.system), seen && seen.body.messages[0].content.slice(0, 120));
const A = (await call("login", { email: "boss@bilga.uz", pass: "juda-uzun-parol-1" })).data.token;
const xa = await call("xtasksAdmin", {}, A); ok("admin sees AI model", xa.data.ai === "claude-sonnet-5-5");
const rv = await call("roundView", { id: "r_bank_pro" }, A), row = rv.data.rows.find(r => r.potential === 100 || r.name.startsWith("Sardor"));
const g = await call("examGet", { id: row.id }, A), t = g.data.tasks.find(x => x.k === "text");
ok("AI grade stored on the written task", t.g && t.g.by === "AI" && t.g.sc === 77 && t.g.comment.startsWith("Hisobga"), t.g);
ok("grading queue empty", (await call("gradeQueue", {}, A)).data.length === 0);
p.kill(); mock.close(); process.exit(0);
