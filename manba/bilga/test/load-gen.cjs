// Builds a large realistic store: the sample firms plus N students with work, certificates, notifications and exams.
// node test/load-gen.cjs <server dir> <N> <out.json>   (writes tokens to <out.json>.tokens)
const path = require("path"), crypto = require("crypto"), fs = require("fs");
const DIR = process.argv[2], N = +process.argv[3] || 10000, OUT = process.argv[4];
const D = require(path.resolve(DIR, "data.cjs")), BilgaCore = require(path.resolve(DIR, "core.cjs"));
let store = null; const env = { data: D, demo: true, now: () => Date.now(), rnd: n => crypto.randomBytes(n).toString("hex"), hash: async (p, s) => crypto.createHash("sha256").update(s + p).digest("hex"), load: () => store, save: s => { store = s; } };
(async () => {
 const core = BilgaCore(env); await core.seedDemo({ admin: "admin@bilga.demo", adminPass: "bilga2026", pass: "bilga2026", firms: true });
 const R = core.raw(), salt = "loadtest-salt-01", h = crypto.scryptSync("bilga2026", salt, 32, { N: 16384, r: 8, p: 1 }).toString("hex");
 for (const u of Object.values(R.users)) u.pass = { s: salt, h };   // every account: password bilga2026, real scrypt
 const progs = Object.values(R.programs).filter(p => (p.lvl || "explorer") === "explorer"), DAY = 864e5, now = Date.now(), tokens = [], rnd = n => Math.floor(Math.random() * n);
 for (let i = 0; i < N; i++) {
  const id = "ul" + i, p = progs[rnd(progs.length)], f = p.field, em = `s${i}@load.uz`;
  const u = { id, role: "student", email: em, ism: "Talaba", fam: "No" + i, created: now - rnd(90) * DAY, pass: { s: salt, h }, uni: D.UNIS[rnd(D.UNIS.length)], major: D.MAJORS[rnd(D.MAJORS.length)].n, course: String(1 + rnd(4)), region: D.REGIONS[rnd(D.REGIONS.length)], interests: [f], phone: "", color: D.COLORS[i % D.COLORS.length], motto: "", visible: true, contact: Math.random() < .5, pool: Math.random() < .3, cases: {}, ev: [] };
  for (let k = 0; k < 12; k++) u.ev.push({ at: now - rnd(60) * DAY, type: "task", txt: "Topshiriq bajarildi", link: "", xp: 5 });
  R.users[id] = u; R.emails[em] = id;
  const done = Math.random() < .35, n = done ? p.tasks.length : 1 + rnd(p.tasks.length - 1), start = now - 20 * DAY, ans = {};
  for (let t = 0; t < n; t++) { const q = p.tasks[t].q; ans[t] = q.k === "text" ? { v: "Javob matni ".repeat(30), sc: 60 + rnd(40), st: "reviewed", at: start + t * DAY, rev: { score: 80, rub: [], comment: "Yaxshi", by: "Mentor", at: start + t * DAY + 3600e3 } } : { v: "1", ok: Math.random() < .7, sc: Math.random() < .7 ? 100 : 0, st: "auto", at: start + t * DAY }; }
  const eid = "el" + i; R.enr[eid] = { id: eid, programId: p.id, firmId: p.firmId, uid: id, status: done ? "done" : "active", applied: start, start, ans, invite: null, cert: null };
  if (done) { const cid = "BG-L" + i; R.enr[eid].avg = 80; R.enr[eid].cert = cid; R.certs[cid] = { id: cid, uid: id, kind: "program", ref: p.id, title: p.t, score: 80, firmId: p.firmId, lvl: "explorer", field: p.field, date: now - DAY }; }
  R.notes[id] = Array.from({ length: 5 }, (_, k) => ({ id: "nl" + i + "_" + k, txt: "Mentor topshirig'ingizni baholadi", link: "", at: now - k * DAY, read: k > 1 }));
  if (done && Math.random() < .5) { const rid = "r_" + p.field + "_pro", x = "xl" + i; if (R.rounds[rid]) R.exams[x] = { id: x, uid: id, round: rid, field: p.field, lvl: "pro", route: "explorer", seed: "s" + i, startedAt: now - DAY, endsAt: now - DAY + 2400e3, status: "sent", pledge: true, ans: { n: ["1", "2"], txt: "Tushuntirish ".repeat(30) }, ok: [Math.random() < .6, Math.random() < .6], auto: 50, signals: { blur: 0, paste: 0 }, sentAt: now - DAY + 1800e3 }; }
  const t = crypto.randomBytes(24).toString("hex"); R.sessions[t] = { uid: id, exp: now + 30 * DAY }; tokens.push(t);
 }
 fs.writeFileSync(OUT, JSON.stringify(R)); fs.writeFileSync(OUT + ".tokens", JSON.stringify(tokens));
 console.log("students", N, "enrollments", Object.keys(R.enr).length, "certs", Object.keys(R.certs).length, "exams", Object.keys(R.exams).length, "file MB", (fs.statSync(OUT).size / 1048576).toFixed(1));
})();
