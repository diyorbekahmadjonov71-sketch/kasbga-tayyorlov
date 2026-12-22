// Load test: many concurrent signed-in students and a few firm/admin users against a running server.
// node test/load.mjs <url> <tokens.json> <concurrency> <seconds>
import fs from "node:fs";
const [U, TF, C = "200", SEC = "20"] = process.argv.slice(2), tokens = JSON.parse(fs.readFileSync(TF, "utf8")), end = Date.now() + +SEC * 1000;
const MIX = [["me", 20], ["path", 10], ["myWork", 12], ["catalog", 12], ["program", 8, () => ({ id: ["p_bank", "p_it", "p_moliya", "p_agro"][Math.floor(Math.random() * 4)] })], ["jobs", 8], ["notes", 10], ["profile", 8], ["recommend", 5], ["updateMe", 4, () => ({ motto: "Shior " + Math.random().toString(36).slice(2, 8) })], ["readNotes", 3]];
const total = MIX.reduce((s, m) => s + m[1], 0), pick = () => { let r = Math.random() * total; for (const m of MIX) { r -= m[1]; if (r <= 0) return m; } return MIX[0]; };
const lat = [], per = {}; let errs = 0, n = 0;
const one = async () => { const [m, , a] = pick(), t = tokens[Math.floor(Math.random() * tokens.length)], t0 = performance.now();
 try { const r = await fetch(`${U}/api/${m}`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + t }, body: JSON.stringify(a ? a() : {}) }); await r.arrayBuffer(); if (r.status !== 200) errs++; }
 catch (e) { errs++; } const d = performance.now() - t0; lat.push(d); (per[m] ||= []).push(d); n++; };
const worker = async () => { while (Date.now() < end) await one(); };
const t0 = Date.now(); await Promise.all(Array.from({ length: +C }, worker)); const secs = (Date.now() - t0) / 1000;
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(s.length * p))].toFixed(0); };
console.log(JSON.stringify({ concurrency: +C, seconds: +secs.toFixed(1), requests: n, rps: Math.round(n / secs), p50: +q(lat, .5), p95: +q(lat, .95), p99: +q(lat, .99), errors: errs }));
console.log(Object.entries(per).map(([m, a]) => `${m}: p50 ${q(a, .5)} ms, p95 ${q(a, .95)} ms`).join(" | "));
const h = await (await fetch(U + "/api/health")).json(); console.log("server memory MB", h.memoryMB, "saves", h.saves, "pending", h.pendingWrites);
