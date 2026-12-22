// Bilga core: every rule of the platform in one place. The browser demo runs it over localStorage,
// the Node server runs the same code over PostgreSQL or a JSON file. Nothing here touches the DOM or the network.
// The store is tracked: every change marks its record ("collection/id") dirty, so the server saves only what changed.
function BilgaCore(env) {
 const D = env.data;
 const DAY = 864e5;
 class BErr extends Error { constructor(m, code) { super(m); this.code = code || 400; } }
 const fail = (m, c) => { throw new BErr(m, c); };
 const fresh = () => ({ v: 7, users: {}, emails: {}, sessions: {}, firms: {}, programs: {}, enr: {}, certs: {}, notes: {}, reqs: [], jobs: {}, apps: {}, fails: {}, rounds: {}, exams: {}, pinv: {}, xc: {}, ads: {}, xtasks: {} });
 // ---------- change tracking ----------
 const ARR = new Set(["reqs"]), dirty = new Set(), PX = new WeakMap(), RAW = new WeakMap(), CP = new WeakMap(); let gen = 0;
 const mark = t => { dirty.add(t); gen++; };
 const unwrap = v => (v && typeof v === "object" && RAW.get(v)) || v;
 const wrap = (o, tag) => { if (!o || typeof o !== "object") return o; let p = PX.get(o); if (p) return p;
  p = new Proxy(o, { get: (t, k) => wrap(t[k], tag), set: (t, k, v) => { t[k] = unwrap(v); mark(tag); return true; }, deleteProperty: (t, k) => { delete t[k]; mark(tag); return true; } });
  PX.set(o, p); RAW.set(p, o); return p; };
 const coll = (c, o) => { let p = CP.get(o); if (p) return p;
  p = new Proxy(o, { get: (t, id) => wrap(t[id], c + "/" + String(id)), set: (t, id, v) => { t[id] = unwrap(v); mark(c + "/" + String(id)); return true; }, deleteProperty: (t, id) => { delete t[id]; mark(c + "/" + String(id)); return true; } });
  CP.set(o, p); return p; };
 const track = raw => new Proxy(raw, { get: (t, c) => { const v = t[c]; if (!v || typeof v !== "object") return v; return ARR.has(c) ? wrap(v, c + "/*") : coll(c, v); }, set: (t, c, v) => { t[c] = unwrap(v); mark(c + "/*"); return true; } });
 const norm = () => { for (const k of ["jobs", "apps", "rounds", "exams", "pinv", "xc", "ads", "xtasks"]) if (!R[k]) R[k] = {}; };
 let R = env.load() || fresh(), S = track(R); norm();
 const save = () => { const d = new Set(dirty); dirty.clear(); env.save(R, d); };
 // read-only lookups by student and by program, rebuilt only after something changed (records here are raw: never write to them)
 let IX = null;
 const ix = () => { if (IX && IX.gen === gen && IX.R === R) return IX;
  const put = (m, k, v) => { const l = m.get(k); if (l) l.push(v); else m.set(k, [v]); };
  const enrU = new Map(), enrP = new Map(), certU = new Map(), examU = new Map(), xcU = new Map();
  for (const e of Object.values(R.enr)) { put(enrU, e.uid, e); put(enrP, e.programId, e); }
  for (const c of Object.values(R.certs)) put(certU, c.uid, c);
  for (const x of Object.values(R.exams || {})) put(examU, x.uid, x);
  for (const x of Object.values(R.xc || {})) put(xcU, x.uid, x);
  return (IX = { gen, R, enrU, enrP, certU, examU, xcU }); };
 const now = () => env.now();
 const nid = p => p + env.rnd(6);

 // ---------- validation ----------
 const str = (v, max, min, label) => { const s = String(v ?? "").trim().slice(0, max); if (min && s.length < min) fail(`${label}: kamida ${min} belgi kerak`); return s; };
 const email = v => { const e = String(v ?? "").trim().toLowerCase().slice(0, 120); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) fail("Email noto'g'ri yozilgan"); return e; };
 const oneOf = (v, list, label) => { if (!list.includes(v)) fail(`${label} ro'yxatdan tanlanishi kerak`); return v; };
 const fieldIds = D.FIELDS.map(f => f.id);
 const fieldsArr = (a, max) => [...new Set((Array.isArray(a) ? a : []).filter(x => fieldIds.includes(x)))].slice(0, max || 10);
 const int = (v, lo, hi, label) => { const n = Math.round(Number(v)); if (!Number.isFinite(n) || n < lo || n > hi) fail(`${label}: ${lo} dan ${hi} gacha son kiriting`); return n; };
 const courseKeys = D.COURSES.map(c => c[0]);
 const mean = arr => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;
 const clamp = (v, lo, hi) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : lo; };
 const TIER = ["explorer", "pro", "advanced"];
 const tierN = l => (D.TIERS.find(t => t.id === l) || {}).n || l;
 const fieldN = f => (D.FIELDS.find(x => x.id === f) || {}).n || f;

 // ---------- people, sessions, notifications ----------
 const user = uid => S.users[uid];
 const fullName = u => `${u.ism} ${u.fam}`;
 const selfView = u => { const { pass, ...r } = u; const out = { ...r, unread: (S.notes[u.id] || []).filter(n => !n.read).length }; if (u.firmId) out.firm = firmPub(S.firms[u.firmId], true); return out; };
 const card = (u, forFirm) => u ? { id: u.id, ism: u.ism, fam: u.fam, uni: u.uni, major: u.major, course: u.course, region: u.region, color: u.color, motto: u.motto, email: !forFirm || u.contact ? u.email : null, phone: !forFirm || u.contact ? u.phone : null } : { id: null, ism: "O'chirilgan", fam: "foydalanuvchi" };
 const note = (uid, txt, link) => { const l = (S.notes[uid] ||= []); l.unshift({ id: nid("n"), txt, link: link || "", at: now(), read: false }); if (l.length > 100) l.length = 100; };
 const noteRole = (role, txt, link, firmId) => Object.values(S.users).filter(u => u.role === role && (!firmId || u.firmId === firmId)).forEach(u => note(u.id, txt, link));
 const ev = (u, type, txt, link, xp) => { (u.ev ||= []).push({ at: now(), type, txt, link: link || "", xp: xp || 0 }); if (u.ev.length > 600) u.ev.splice(0, u.ev.length - 600); };
 const session = u => { const t = env.rnd(24); S.sessions[t] = { uid: u.id, exp: now() + 30 * DAY }; return t; };
 const auth = t => { const s = t && S.sessions[t]; if (!s) return null; if (s.exp < now() || !S.users[s.uid]) { delete S.sessions[t]; return null; } return S.users[s.uid]; };
 const setPass = async (u, p) => { const s = env.rnd(16); u.pass = { s, h: await env.hash(p, s) }; };
 const passOk = async (u, p) => !!u.pass && (await env.hash(String(p ?? ""), u.pass.s)) === u.pass.h;
 const newUser = async (role, a) => {
  const e = email(a.email); if (S.emails[e]) fail("Bu email bilan hisob allaqachon bor. Kirish sahifasidan foydalaning");
  const pw = String(a.pass ?? ""); if (pw.length < 8) fail("Parol kamida 8 belgidan iborat bo'lsin");
  const u = { id: nid("u"), role, email: e, ism: str(a.ism, 40, 2, "Ism"), fam: str(a.fam, 40, 2, "Familiya"), created: now(), ev: [] };
  await setPass(u, pw); S.users[u.id] = u; S.emails[e] = u.id; return u;
 };

 // ---------- firms and programs ----------
 const firmPub = (f, full) => f ? { id: f.id, n: f.n, fields: f.fields, region: f.region, size: f.size, color: f.color, kind: f.kind, about: f.about, demo: !!f.demo, active: f.active, ...(full ? { contract: f.contract } : {}) } : null;
 const taken = p => (ix().enrP.get(p.id) || []).filter(e => e.status === "active" || e.status === "done").length;
 const progCard = p => ({ id: p.id, firmId: p.firmId, t: p.t, field: p.field, lvl: p.lvl || "explorer", weeks: p.weeks, seats: p.seats, left: Math.max(0, p.seats - taken(p)), min: p.min, about: p.about, skills: p.skills, auto: p.auto, status: p.status, reqs: reqsOf(p), tasks: p.tasks.length, note: p.note || "", created: p.created || 0, mins: p.tasks.reduce((m, t) => m + ({ num: 20, choice: 15, text: 45 }[t.q.k] || 30), 0) });
 const stripQ = (q, reveal) => {
  const base = { k: q.k, p: q.p, unit: q.unit, min: q.min };
  if (q.k === "choice") base.o = q.o.map(o => reveal ? { t: o.t, ok: !!o.ok, w: o.w } : { t: o.t });
  if (reveal) Object.assign(base, q.k === "num" ? { a: q.a, ex: q.ex } : q.k === "text" ? { model: q.model, rub: q.rub } : { ex: q.ex });
  return base;
 };
 const taskPub = (t, reveal) => ({ week: t.week, t: t.t, brief: t.brief, mat: t.mat || [], q: stripQ(t.q, reveal) });
 const cleanTask = (t, i) => {
  const q = t.q || {}, k = oneOf(q.k, ["num", "choice", "text"], `${i + 1}-topshiriq turi`);
  const out = { week: int(t.week, 1, 12, `${i + 1}-topshiriq haftasi`), t: str(t.t, 120, 3, `${i + 1}-topshiriq nomi`), brief: str(t.brief, 3000, 10, `${i + 1}-topshiriq sharti`), mat: [], q: { k, p: str(q.p, 400, 3, `${i + 1}-topshiriq savoli`) } };
  for (const m of (Array.isArray(t.mat) ? t.mat : []).slice(0, 6)) {
   if (m.k === "table") { const h = (m.h || []).slice(0, 8).map(x => str(x, 80)); const r = (m.r || []).slice(0, 40).map(row => (row || []).slice(0, 8).map(x => str(x, 200))); if (h.length && r.length) out.mat.push({ k: "table", cap: str(m.cap, 160), h, r }); }
   else if (m.k === "text") { const x = str(m.x, 4000); if (x) out.mat.push({ k: "text", cap: str(m.cap, 160), x }); }
   else if (m.k === "log" || m.k === "clauses") { const l = (m.l || []).slice(0, 40).map(x => str(x, 400)).filter(Boolean); if (l.length) out.mat.push({ k: m.k, cap: str(m.cap, 160), l }); }
  }
  if (k === "num") { const a = Number(q.a); if (!Number.isFinite(a)) fail(`${i + 1}-topshiriq: to'g'ri javob son bo'lishi kerak`); Object.assign(out.q, { a, tol: Math.abs(Number(q.tol) || 0), unit: str(q.unit, 30), ex: str(q.ex, 2000) }); }
  if (k === "choice") { const o = (q.o || []).slice(0, 6).map(x => ({ t: str(x.t, 300), ok: !!x.ok, w: str(x.w, 600) })).filter(x => x.t); if (o.length < 2) fail(`${i + 1}-topshiriq: kamida 2 ta variant kerak`); if (o.filter(x => x.ok).length !== 1) fail(`${i + 1}-topshiriq: bitta to'g'ri variantni belgilang`); out.q.o = o; out.q.ex = str(q.ex, 1000); }
  if (k === "text") { out.q.min = int(q.min ?? 200, 50, 3000, `${i + 1}-topshiriq minimal hajmi`); out.q.model = str(q.model, 4000); out.q.rub = (q.rub || []).map(x => str(x, 200)).filter(Boolean).slice(0, 8); if (!out.q.rub.length) fail(`${i + 1}-topshiriq: kamida bitta baholash mezoni yozing`); }
  return out;
 };

 // ---------- enrollments ----------
 const unlocked = (p, e) => p.tasks.map(t => p.tasks.every((u, j) => u.week >= t.week || !!e.ans[j]));
 const due = (p, e, i) => (e.start || now()) + 7 * DAY * p.tasks[i].week;
 const enrAvg = (p, e) => { const s = p.tasks.map((t, i) => e.ans[i] && e.ans[i].sc); return s.every(x => x != null) ? Math.round(s.reduce((a, b) => a + b, 0) / s.length) : null; };
 const cert = (u, kind, ref, title, score, firmId, lvl, field) => { let cid; do cid = "BG-" + env.rnd(4).toUpperCase(); while (S.certs[cid]); S.certs[cid] = { id: cid, uid: u.id, kind, ref, title, score, firmId: firmId || null, lvl: lvl || "explorer", field: field || null, date: now() }; return cid; };
 const finishCheck = (e) => {
  const p = S.programs[e.programId], u = user(e.uid); if (!p || !u || e.status !== "active") return;
  const avg = enrAvg(p, e); if (avg == null) return;
  e.status = "done"; e.avg = avg; e.doneAt = now();
  ev(u, "done", `«${p.t}» dasturini yakunladi: ${avg}%`, `#/ish/${e.id}`, 50);
  if (avg >= 60) { e.cert = cert(u, "program", p.id, p.t, avg, p.firmId, p.lvl || "explorer", p.field); ev(u, "cert", `Sertifikat: «${p.t}»`, `#/sertifikat/${e.cert}`, 30); note(u.id, `Tabriklaymiz! «${p.t}» dasturi bo'yicha sertifikat oldingiz (${avg}%)`, `#/sertifikat/${e.cert}`); }
  else note(u.id, `«${p.t}» dasturi yakunlandi: ${avg}%. Sertifikat uchun 60% kerak edi`, `#/ish/${e.id}`);
  noteRole("firm", `${fullName(u)} «${p.t}» dasturini yakunladi: ${avg}%`, `#/boshqaruv/nomzodlar`, p.firmId);
 };
 const enrView = (e, who) => {
  const p = S.programs[e.programId], f = S.firms[p.firmId], ul = unlocked(p, e);
  return { id: e.id, status: e.status, applied: e.applied, start: e.start, avg: enrAvg(p, e), cert: e.cert || null, invite: e.invite || null,
   program: progCard(p), firm: firmPub(f), student: who === "student" ? undefined : card(user(e.uid), who === "firm"),
   tasks: p.tasks.map((t, i) => { const a = e.ans[i]; const reveal = who !== "student" || (a && (a.st === "auto" || a.st === "reviewed")); return { ...taskPub(t, reveal), open: ul[i], due: e.start ? due(p, e, i) : null, ans: a || null }; }) };
 };

 // ---------- profile: XP, level, badges, skills ----------
 const LV = D.LEVELS;
 const profile = (u) => {
  const evs = u.ev || [], xp = evs.reduce((a, x) => a + (x.xp || 0), 0);
  let li = 0; LV.forEach((l, i) => { if (xp >= l[0]) li = i; });
  const mine = ix().enrU.get(u.id) || [];
  const tasks = [];   // {k, sc, field, mat, onTime}
  for (const e of mine) { const p = S.programs[e.programId]; if (!p) continue; p.tasks.forEach((t, i) => { const a = e.ans[i]; if (a) tasks.push({ k: t.q.k, sc: a.sc, field: p.field, mat: (t.mat || []).length > 0, onTime: e.start ? a.at <= due(p, e, i) : true }); }); }
  for (const [cid, c] of Object.entries(u.cases || {})) { const cs = D.CASES.find(x => x.id === cid); if (!cs) continue; cs.tasks.forEach((t, i) => { const a = c.ans[i]; if (a && a.sc != null) tasks.push({ k: t.q.k, sc: Math.round(a.sc * 100), field: cs.f, mat: (t.mat || []).length > 0, onTime: true }); }); }
  const avgOf = arr => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;
  const scored = tasks.filter(t => t.sc != null);
  const fieldsDone = [...new Set(tasks.map(t => t.field))];
  const done = mine.filter(e => e.status === "done"), reviews = [];
  for (const e of mine) { const p = S.programs[e.programId], f = p && S.firms[p.firmId]; if (!p) continue; Object.entries(e.ans).forEach(([i, a]) => { if (a.rev) reviews.push({ virtual: !!(f && f.demo), firm: f ? f.n : "", color: f ? f.color : "#5b6b78", task: p.tasks[i].t, score: a.rev.score, comment: a.rev.comment, at: a.rev.at }); }); }
  const days = [...new Set(evs.filter(x => x.type === "task" || x.type === "case").map(x => Math.floor(x.at / DAY)))].sort((a, b) => a - b);
  let streak = 0, run = 0; days.forEach((d, i) => { run = i && d === days[i - 1] + 1 ? run + 1 : 1; streak = Math.max(streak, run); });
  const caseScores = Object.entries(u.cases || {}).map(([cid, c]) => { const cs = D.CASES.find(x => x.id === cid); if (!cs) return null; const a = cs.tasks.map((t, i) => c.ans[i]); return a.every(x => x && x.sc != null) ? Math.round(a.reduce((s, x) => s + x.sc, 0) / a.length * 100) : null; });
  const badges = {
   qadam: tasks.length > 0, hisob: tasks.filter(t => t.k === "num" && t.sc === 100).length >= 5, yuz: caseScores.includes(100) || done.some(e => e.avg === 100),
   uch: fieldsDone.length >= 3, qabul: mine.some(e => e.status === "active" || e.status === "done"), maqtov: reviews.some(r => r.score >= 90),
   marra: done.length > 0, taklif: mine.some(e => e.invite) || Object.values(S.apps).some(a => a.uid === u.id && (a.status === "suhbat" || a.status === "qabul")), seriya: streak >= 3, oyin: null
  };
  const skills = [
   ["Hisob-kitob", avgOf(scored.filter(t => t.k === "num").map(t => t.sc))],
   ["Qaror qabul qilish", avgOf(scored.filter(t => t.k === "choice").map(t => t.sc))],
   ["Yozma muloqot", avgOf(scored.filter(t => t.k === "text").map(t => t.sc))],
   ["Ma'lumot tahlili", avgOf(scored.filter(t => t.mat).map(t => t.sc))],
   ["Soha kengligi", Math.min(100, fieldsDone.length * 25)],
   ["Intizom", tasks.length ? Math.round(tasks.filter(t => t.onTime).length / tasks.length * 100) : 0]
  ];
  const heat = {}; evs.forEach(x => { const d = Math.floor(x.at / DAY); heat[d] = (heat[d] || 0) + 1; });
  const certs = (ix().certU.get(u.id) || []).map(c => ({ ...c, firm: c.firmId && S.firms[c.firmId] ? S.firms[c.firmId].n : "" }));
  return { xcreds: xcOf(u.id).filter(x => x.status === "ok").map(x => xcPub(x)), tiers: tierSummary(u), xp, level: li, levelName: LV[li][1], next: LV[li + 1] ? LV[li + 1][0] : null, cur: LV[li][0], badges, skills, heat, streak, timeline: evs.slice(-30).reverse(), reviews: reviews.sort((a, b) => b.at - a.at).slice(0, 8),
   stats: { tasks: tasks.length, programs: done.length, certs: certs.length, avg: avgOf(scored.map(t => t.sc)) }, certs,
   work: mine.map(e => { const p = S.programs[e.programId]; return p ? { id: e.id, t: p.t, virtual: !!(S.firms[p.firmId] && S.firms[p.firmId].demo), firm: S.firms[p.firmId] ? S.firms[p.firmId].n : "", color: S.firms[p.firmId] ? S.firms[p.firmId].color : "#5b6b78", status: e.status, avg: enrAvg(p, e), cert: e.cert || null, invite: !!e.invite } : null; }).filter(Boolean),
   cases: D.CASES.map((cs, i) => ({ id: cs.id, t: cs.t, score: caseScores[i] })).filter(x => x.score != null || (u.cases && u.cases[x.id])) };
 };


 // ---------- levels: Explorer (open to all), Pro (entry exam), Advanced (strict selection, defence, limited seats) ----------
 const lvlOf = p => (p && p.lvl) || "explorer";
 // sample firms and their programmes exist to show how Bilga works; only demo accounts and the admin see them in lists
 const seeDemo = a => !!a && (a.role === "admin" || /@bilga\.demo$/i.test(a.email || "") || (a.role === "firm" && !!S.firms[a.firmId] && !!S.firms[a.firmId].demo));
 const listed = (a, f) => !!f && f.active && (!f.demo || seeDemo(a));
 // ---------- external certificates (ACCA, IELTS...): a firm may require them before its Advanced programme; Bilga checks each one ----------
 const CREDS = D.CREDS || [], credOf = id => CREDS.find(c => c.id === id);
 const hostOf = v => { try { const u = new URL(String(v)); return /^https?:$/.test(u.protocol) ? u.hostname.toLowerCase().replace(/^www\./, "") : ""; } catch (e) { return ""; } };
 const domOk = (c, link) => { const h = hostOf(link); return !!h && c.dom.some(d => h === d || h.endsWith("." + d)); };
 const xcOf = uid => ix().xcU.get(uid) || [];
 const credSt = (uid, cid) => { const xs = xcOf(uid).filter(x => x.cred === cid); return xs.some(x => x.status === "ok") ? "ok" : xs.some(x => x.status === "pending") ? "pending" : xs.length ? "rad" : "none"; };
 const reqsOf = p => lvlOf(p) === "advanced" ? (p.reqs || []).filter(credOf) : [];
 const cleanReqs = v => [...new Set((Array.isArray(v) ? v : []).map(String).filter(credOf))].slice(0, 5);
 // automatic pre-check shown to the reviewer: did a QR code give the link, and does the link lead to the issuer's own site
 const autoCheck = (c, x) => { const h = hostOf(x.link), dom = x.link ? domOk(c, x.link) : null;
  return { qr: !!x.qr, dom, msg: !x.link ? "Havola yo'q: raqam bo'yicha qo'lda tekshiriladi" : dom ? `Havola rasmiy saytga olib boradi: ${h}` : `Havola rasmiy saytga olib bormaydi: ${h || "noto'g'ri havola"}` }; };
 const xcPub = (x, full) => { const c = credOf(x.cred) || {}, o = { id: x.id, cred: x.cred, n: c.n || x.cred, org: c.org || "", status: x.status, at: x.at, note: x.note || "", num: x.num || "", link: x.link || "", qr: !!x.qr, auto: x.auto || null }; if (full) o.img = x.img || ""; return o; };
 const adPub = a => ({ id: a.id, n: a.n, city: a.city || "", text: a.text, url: a.url || "", creds: a.creds || [], sample: !!a.sample });
 const certField = c => c.field || (c.kind === "program" ? (S.programs[c.ref] || {}).field : (D.CASES.find(x => x.id === c.ref) || {}).f) || null;
 const certLvl = c => c.lvl || (c.kind === "program" ? lvlOf(S.programs[c.ref]) : "explorer");
 const certsOf = (uid, field, lvl, kind) => (ix().certU.get(uid) || []).filter(c => (!field || certField(c) === field) && (!lvl || certLvl(c) === lvl) && (!kind || c.kind === kind));
 // a student's own work in one field and level: practice tasks, best final project, punctuality
 const fieldWork = (u, field, lvl) => {
  const prac = [], fin = [], on = [];
  for (const e of ix().enrU.get(u.id) || []) { const p = R.programs[e.programId]; if (!p || p.field !== field || lvlOf(p) !== lvl) continue;
   p.tasks.forEach((t, i) => { const a = e.ans[i]; if (!a || a.sc == null) return; const last = i === p.tasks.length - 1 && t.q.k === "text"; (last ? fin : prac).push(a.sc); on.push(e.start ? a.at <= due(p, e, i) : true); }); }
  if (lvl === "explorer") for (const [cid, c] of Object.entries(u.cases || {})) { const cs = D.CASES.find(x => x.id === cid); if (!cs || cs.f !== field) continue; cs.tasks.forEach((t, i) => { const a = c.ans[i]; if (a && a.sc != null && t.q.k !== "text") prac.push(Math.round(a.sc * 100)); }); }
  return { amaliy: mean(prac), loyiha: fin.length ? Math.max(...fin) : 0, all: mean([...prac, ...fin]), intizom: on.length ? Math.round(on.filter(Boolean).length / on.length * 100) : 0, n: prac.length + fin.length };
 };
 const rst = r => r.status === "open" && now() > r.deadline ? "closed" : r.status;
 const roundPub = r => { const o = { id: r.id, field: r.field, fieldN: fieldN(r.field), lvl: r.lvl, deadline: r.deadline, seats: r.seats || null, status: rst(r) }; if (r.lvl === "pro") { const b = bankOf(r.field).length; o.tasks = b ? Math.min(b, BANK_MAX) : 3; o.bank = !!b; } return o; };
 const admitted = (uid, field, lvl) => (ix().examU.get(uid) || []).some(x => x.field === field && x.result === "otdi" && (lvl === "pro" || x.lvl === "advanced") && S.rounds[x.round] && S.rounds[x.round].status === "announced");
 const eligible = (u, field, lvl) => {
  if (lvl === "pro") return certsOf(u.id, field, "explorer", "program").length ? { ok: true, route: "explorer" } : { ok: false, why: "Avval shu yo'nalishda Explorer dasturini sertifikat bilan yakunlang (kamida 60%)" };
  if (certsOf(u.id, field, "pro").length) return { ok: true, route: "pro" };
  if (certsOf(u.id, field, "explorer").length >= 2 && fieldWork(u, field, "explorer").amaliy >= 85) return { ok: true, route: "tezkor" };
  return { ok: false, why: "Advanced uchun shu yo'nalishda Pro sertifikati kerak. Tezkor yo'l: kamida 2 ta Explorer sertifikati va amaliy topshiriqlarda 85% dan yuqori natija" };
 };
 // the exam: every student gets own numbers from a seed, so answers cannot be copied from a friend
 const seeded = seed => { let a = 2166136261; for (const ch of String(seed)) a = Math.imul(a ^ ch.charCodeAt(0), 16777619) >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
 const variant = x => { const rnd = seeded(x.seed), r = (lo, hi, st) => { st = st || 1; return lo + st * Math.floor(rnd() * (Math.floor((hi - lo) / st) + 1)); };
  const g = D.EXAMS[x.field](r), n = x.lvl === "pro" ? 2 : 3;
  return { sit: g.sit, q: g.q.slice(0, n).map(q => ({ ...q, tol: Math.max(0.15, Math.abs(q.a) * 0.01) })), ex: g.ex[x.lvl === "pro" ? 0 : 1] }; };
 const TXT_MIN = { pro: 300, advanced: 600 };
 // ---------- Pro entry exam: tasks from firms Bilga has a contract with (the admin enters them), otherwise Bilga's own generator ----------
 // Admission to Pro is one number: accuracy, the mean score over all tasks; at least RULES.pro.pass percent passes.
 const BANK_MAX = 10, TEXT_MIN = 150;
 const GEN_RUB = "O'z raqamlariga tayanadi\nHisob va mantiq to'g'ri\nYangi shartga moslashtirilgan\nXulosa aniq";
 const bankOf = field => Object.values(S.xtasks || {}).filter(t => t.field === field && t.lvl === "pro" && t.active).sort((a, b) => a.created - b.created);
 const genTasks = x => { const v = variant(x); return [...v.q.map(q => ({ k: "num", p: q.p, a: q.a, tol: q.tol, unit: q.unit })), { k: "text", p: v.ex, min: TXT_MIN.pro, rub: GEN_RUB }]; };
 const numOf = v => { const t = String(v ?? "").replace(/\s/g, "").replace(",", "."); const n = parseFloat(t); return t && Number.isFinite(n) ? n : null; };
 const autoSc = (t, v) => t.k === "num" ? (numOf(v) != null && Math.abs(numOf(v) - t.a) <= t.tol + 1e-9 ? 100 : 0) : t.k === "choice" ? (v !== "" && v != null && Number(v) === t.ok ? 100 : 0) : null;
 const proScores = x => (x.tasks || []).map((t, i) => t.k === "text" ? (x.g && x.g[i] ? x.g[i].sc : (x.sc || [])[i] ?? null) : (x.sc || [])[i] ?? 0);
 const comp = x => {
  if (x.lvl === "pro") { const sc = proScores(x), open = sc.map((v, i) => v == null ? i : -1).filter(i => i >= 0), acc = open.length ? null : mean(sc);
   const low = mean(sc.map(v => v ?? 0));   // a written answer left ungraded (it could not change the outcome) counts as 0
   return { parts: { aniqlik: acc ?? low }, total: acc ?? low, potential: mean(sc.map(v => v ?? 100)), need: open.map(i => "t" + i), pass: acc != null && acc >= D.RULES.pro.pass }; }
  const u = user(x.uid) || { id: x.uid, cases: {} }, RL = D.RULES[x.lvl], p = {};
  if (x.lvl === "pro") { const fw = fieldWork(u, x.field, "explorer"); Object.assign(p, { amaliy: fw.amaliy, loyiha: fw.loyiha, tushuntirish: x.expl ? x.expl.sc : null, mustaqil: x.auto || 0, intizom: fw.intizom }); }
  else Object.assign(p, { pro: x.route === "pro" ? fieldWork(u, x.field, "pro").all : fieldWork(u, x.field, "explorer").amaliy, sinov: x.expl ? Math.round(((x.auto || 0) + x.expl.sc) / 2) : null, portfolio: x.port ? x.port.sc : null, himoya: x.def ? x.def.sc : null });
  const best = {}; for (const [k] of RL.parts) best[k] = p[k] ?? 100; if (x.lvl === "advanced" && p.sinov == null) best.sinov = Math.round(((x.auto || 0) + 100) / 2);
  const tot = v => Math.round(RL.parts.reduce((s, [k, , w]) => s + (v[k] ?? 0) * w, 0) / 100), gates = v => RL.gates.every(([k, m]) => (v[k] ?? 0) >= m);
  const need = x.lvl === "pro" ? (x.expl ? [] : ["expl"]) : ["expl", "port", "def"].filter(k => !x[k]);
  return { parts: p, total: tot(p), potential: gates(best) ? tot(best) : 0, need, pass: gates(p) && tot(p) >= RL.pass };
 };
 const waiting = x => { if (x.status !== "sent" || x.result) return false; const c = comp(x); return c.need.length > 0 && c.potential >= D.RULES[x.lvl].pass; };
 const TIPS = { aniqlik: "Explorer topshiriqlarini va shu yo'nalishdagi ochiq keyslarni qayta ishlang: xato qilgan hisob va yozma javoblaringizni mezonlar bilan solishtiring.", amaliy: "Explorer topshiriqlari va shu yo'nalishdagi ochiq keyslarda aniqlikni oshiring: xato qilgan hisob topshiriqlaringizni qayta ko'rib chiqing.", loyiha: "Explorer dasturining yakuniy loyihasini to'liq bajaring va mentor izohlarini hisobga oling.", tushuntirish: "Tushuntirishda o'z raqamlaringizga tayaning: sabab, hisob va xulosani aniq bog'lang.", mustaqil: "Yangi vaziyatdagi hisob-kitobni mashq qiling: shu yo'nalishdagi keyslarni vaqtni belgilab ishlang.", intizom: "Topshiriqlarni belgilangan muddatda yuboring.", pro: "Pro dasturidagi natijalaringizni mustahkamlang: mentor izohlari bo'yicha ishlang.", sinov: "Kirish sinovidagi hisob va reja qismini mashq qiling.", portfolio: "Portfoliongizga yakunlangan loyihalaringiz va ularning natijalarini qo'shing.", himoya: "Himoyada qaroringizni raqamlar bilan asoslang va savollarga qisqa, aniq javob bering." };
 const feedbackOf = (x, c) => {
  const RL = D.RULES[x.lvl], n = tierN(x.lvl);
  const msg = !c ? "Sinov yakunlanmagan: javoblar yuborilmagan. Keyingi qabul oqimida qayta topshirishingiz mumkin." : x.result === "otdi" ? (x.lvl === "pro" ? "Tabriklaymiz! Endi shu yo'nalishdagi Pro dasturlarida qatnasha olasiz." : "Tabriklaymiz! Siz Advanced dasturiga qabul qilindingiz.") : x.result === "zaxira" ? "Siz o'tish chegarasidan o'tdingiz, lekin o'rinlar to'ldi. Zaxiradasiz: o'rin bo'shasa, birinchi navbatda sizga taklif qilinadi." : (x.lvl === "pro" ? `Bu safar Pro bosqichiga o'tish uchun aniqlik yetmadi: kamida ${RL.pass}% kerak. Keyingi qabul oqimida qayta topshirishingiz mumkin. Quyidagilar ustida ishlang.` : `Bu safar ${n} bosqichiga o'tish uchun ball yetmadi. Keyingi qabul oqimida qayta topshirishingiz mumkin. Quyidagilar ustida ishlang.`);
  const gate = c ? RL.gates.filter(([k, m]) => (c.parts[k] ?? 0) < m).map(([k, m]) => `${RL.parts.find(p => p[0] === k)[1]}: kamida ${m}% kerak, sizda ${c.parts[k] ?? 0}%`) : [];
  const tips = c ? RL.parts.filter(([k]) => c.parts[k] != null && c.parts[k] < 70).map(([k, nm]) => ({ k, n: nm, v: c.parts[k], tip: TIPS[k] })) : [];
  const skipped = c && x.result === "otmadi" ? RL.parts.filter(([k]) => c.parts[k] == null).map(p => p[1]) : [];
  const ung = x.lvl === "pro" && c ? c.need.map(k => Number(k.slice(1)) + 1) : [];
  return { msg, gate, tips, skipped, ung };
 };
 const examCode = x => "N-" + String(x.id).slice(-5).toUpperCase();
 const canGrade = (a, x) => a.role === "admin" || (a.role === "firm" && !!S.firms[a.firmId] && S.firms[a.firmId].active && S.firms[a.firmId].fields.includes(x.field));
 const examView = (x, who) => {
  const r = S.rounds[x.round], shown = r.status === "announced", key = who !== "student" || shown;
  const out = { id: x.id, code: examCode(x), lvl: x.lvl, field: x.field, fieldN: fieldN(x.field), round: roundPub(r), status: x.status, startedAt: x.startedAt, endsAt: x.endsAt, now: now(), late: !!x.late };
  if (x.lvl === "pro") { const sc = proScores(x), ans = x.ans ? x.ans.v : null;
   Object.assign(out, { sit: x.sit || "", tasks: x.tasks.map((t, i) => { const o = { k: t.k, p: t.p, sit: t.sit || "", unit: t.unit || "", opts: t.opts || null, min: t.min || 0, v: ans ? ans[i] : "" };
    if (key && ans) { o.sc = sc[i]; if (t.k === "num") o.a = t.a; if (t.k === "choice") o.ok = t.ok; }
    if (who !== "student") { o.rub = t.rub || ""; o.g = x.g && x.g[i] ? x.g[i] : null; if (who === "admin" && t.firmId) o.firm = S.firms[t.firmId] ? S.firms[t.firmId].n : ""; }
    else if (shown && x.g && x.g[i] && x.g[i].comment) o.comment = x.g[i].comment;
    return o; }) }); }
  else { const v = variant(x); Object.assign(out, { txtMin: TXT_MIN[x.lvl], sit: v.sit, ex: v.ex, txt: x.ans ? x.ans.txt : "", q: v.q.map((q, i) => ({ p: q.p, unit: q.unit, v: x.ans ? x.ans.n[i] : "", ...(key && x.ans ? { a: q.a, ok: !!x.ok[i] } : {}) })) }); }
  if (who !== "student") { const c = comp(x); Object.assign(out, { auto: x.auto ?? null, signals: x.signals || {}, pledge: !!x.pledge, expl: x.expl || null, port: x.port || null, def: x.def || null, need: c.need, potential: c.potential, route: x.route, links: x.links || [], motiv: x.motiv || "", result: x.result || null }); }
  if (who === "admin" || (who === "grader" && x.lvl === "advanced")) out.student = card(user(x.uid), false);
  if ((who === "student" && shown) || who === "admin") Object.assign(out, { result: x.result || null, total: x.total ?? null, parts: x.parts || null, feedback: x.feedback || null, notes: x.lvl === "pro" ? [] : ["expl", "port", "def"].map(k => x[k] && x[k].comment ? { k, sc: x[k].sc, comment: x[k].comment } : null).filter(Boolean) });
  return out;
 };
 const tierPath = (u, f) => {
  const fw = fieldWork(u, f, "explorer");
  const step = lvl => { const x = (ix().examU.get(u.id) || []).filter(e => e.field === f && e.lvl === lvl).sort((a, b) => b.startedAt - a.startedAt)[0], r = Object.values(S.rounds).find(q => q.field === f && q.lvl === lvl && rst(q) === "open"), el = eligible(u, f, lvl);
   return { certs: certsOf(u.id, f, lvl).length, admitted: admitted(u.id, f, lvl), eligible: el.ok, why: el.why || "", route: el.route || "", round: r ? roundPub(r) : null,
    attempt: x ? { id: x.id, status: x.status, result: S.rounds[x.round] && S.rounds[x.round].status === "announced" ? x.result : null, inRound: !!(r && x.round === r.id) } : null }; };
  return { field: f, fieldN: fieldN(f), explorer: { certs: certsOf(u.id, f, "explorer").length, programs: certsOf(u.id, f, "explorer", "program").length, avg: fw.amaliy, tasks: fw.n }, pro: step("pro"), advanced: step("advanced") };
 };
 // highest level per field, for profiles and the talent pool; idx = optional prebuilt lookups for bulk use
 const tierSummary = (u, idx) => {
  const cs = idx ? idx.certs.get(u.id) || [] : certsOf(u.id), xs = idx ? idx.exams.get(u.id) || [] : Object.values(S.exams).filter(x => x.uid === u.id), by = {};
  const up = (f, l, sc) => { if (!f) return; const o = (by[f] ||= { field: f, fieldN: fieldN(f), lvl: "explorer", certs: 0, sc: [], reserve: false }); if (TIER.indexOf(l) > TIER.indexOf(o.lvl)) o.lvl = l; if (sc != null) { o.certs++; o.sc.push(sc); } };
  cs.forEach(c => up(certField(c), certLvl(c), c.score));
  xs.forEach(x => { const r = S.rounds[x.round]; if (!r || r.status !== "announced") return; if (x.result === "otdi") up(x.field, x.lvl); if (x.result === "zaxira" && by[x.field]) by[x.field].reserve = true; });
  return Object.values(by).map(o => ({ field: o.field, fieldN: o.fieldN, lvl: o.lvl, certs: o.certs, avg: mean(o.sc), reserve: o.reserve })).sort((a, b) => TIER.indexOf(b.lvl) - TIER.indexOf(a.lvl) || b.avg - a.avg);
 };
 // ---------- recommendations ----------
 const userFields = u => { const m = D.MAJORS.find(x => x.n === u.major); return [...new Set([...(m ? m.f : []), ...(u.interests || [])])]; };
 const recommend = u => {
  const uf = userFields(u), main = uf[0], course = Number(u.course) || 1, out = [];
  for (const p of Object.values(S.programs)) {
   const f = S.firms[p.firmId]; if (p.status !== "published" || !listed(u, f)) continue;
   let sc = 0; const why = [];
   if (p.field === main) { sc += 60; why.push(["ok", `Yo'nalishingizga mos: ${D.FIELDS.find(x => x.id === p.field).n}`]); }
   else if (uf.includes(p.field)) { sc += 45; why.push(["ok", `Qiziqishingizga mos: ${D.FIELDS.find(x => x.id === p.field).n}`]); }
   else if (f.fields.some(x => uf.includes(x))) { sc += 20; why.push(["ok", "Firma sohangizda ham ishlaydi"]); }
   if (f.region === u.region) { sc += 15; why.push(["ok", "Viloyatingizda"]); }
   const left = Math.max(0, p.seats - taken(p)); if (left > 0) { sc += 10; why.push(["ok", `${left} ta bo'sh o'rin`]); } else why.push(["no", "O'rin qolmagan"]);
   if (course < p.min && course !== 7) { sc -= 35; why.push(["no", `Kamida ${p.min}-kurs talab qilinadi`]); } else sc += 10;
   const lv = lvlOf(p); if (lv !== "explorer") { if (admitted(u.id, p.field, lv)) { sc += 15; why.push(["ok", `Siz ${tierN(lv)} bosqichiga qabul qilingansiz`]); } else { sc -= 40; why.push(["no", `${tierN(lv)} qabulidan o'tish kerak`]); } }
   const mine = (ix().enrU.get(u.id) || []).find(e => e.programId === p.id && e.status !== "left" && e.status !== "rejected");
   out.push({ score: Math.max(0, Math.min(100, sc + 5)), why, program: progCard(p), firm: firmPub(f), mine: mine ? { id: mine.id, status: mine.status } : null });
  }
  return out.sort((a, b) => b.score - a.score);
 };

 // ---------- open cases (platform's own practice cases) ----------
 const caseOf = id => D.CASES.find(c => c.id === id) || fail("Keys topilmadi", 404);
 const caseView = (u, cs) => { const pr = (u.cases || {})[cs.id] || { ans: {} }; return { id: cs.id, ans: pr.ans, date: pr.date || null, cert: pr.cert || null, tasks: cs.tasks.map((t, i) => { const a = pr.ans[i]; const rev = a && (a.sc != null || (t.q.k === "text" && a.sent)); return { t: t.t, brief: t.brief, mat: t.mat || [], q: stripQ(t.q, !!rev) }; }) }; };
 const caseFinish = (u, cs) => { const pr = u.cases[cs.id]; const a = cs.tasks.map((t, i) => pr.ans[i]); if (pr.date || a.some(x => !x || x.sc == null)) return; const s = Math.round(a.reduce((x, y) => x + y.sc, 0) / a.length * 100); pr.date = now(); pr.score = s; ev(u, "case", `«${cs.t}» keysi: ${s}%`, `#/keys/${cs.id}`, 20); if (s >= 60) { pr.cert = cert(u, "case", cs.id, cs.t, s, null, "explorer", cs.f); ev(u, "cert", `Sertifikat: «${cs.t}»`, `#/sertifikat/${pr.cert}`, 30); } };

 // ---------- grading shared by programs and cases ----------
 const grade = (q, v) => {
  if (q.k === "num") { const raw = String(v ?? "").replace(/\s/g, "").replace(",", "."); const n = parseFloat(raw); if (!raw || !Number.isFinite(n)) fail("Javobni son ko'rinishida yozing, masalan 12,5"); const ok = Math.abs(n - q.a) <= (q.tol || 0) + 1e-9; return { v: String(v).trim().slice(0, 40), ok, sc: ok ? 100 : 0, st: "auto" }; }
  if (q.k === "choice") { const j = Number(v); if (!Number.isInteger(j) || !q.o[j]) fail("Variantlardan birini tanlang"); const ok = !!q.o[j].ok; return { v: j, ok, sc: ok ? 100 : 0, st: "auto" }; }
  const t = str(v, 8000); if (t.length < (q.min || 50)) fail(`Javob kamida ${q.min} belgidan iborat bo'lsin`); return { v: t, sc: null, st: "pending" };
 };

 // ---------- jobs: partner firms post vacancies; civil-service vacancies link to the ARGOS portal ----------
 const JKIND = ["ish", "stajirovka"], JFMT = ["ofis", "masofaviy", "aralash"], AST = ["yangi", "korildi", "suhbat", "rad", "qabul"];
 const liveJob = j => j.status === "open" && (j.src !== "firm" || (S.firms[j.firmId] && S.firms[j.firmId].active));
 const prepOf = (j, uid) => { const p = j.programId && S.programs[j.programId]; if (!p || p.status !== "published") return null; const f = S.firms[p.firmId]; if (!listed(uid ? user(uid) : null, f)) return null;
  const e = uid && (ix().enrU.get(uid) || []).filter(x => x.programId === p.id && x.status !== "left" && x.status !== "rejected").sort((a, b) => b.applied - a.applied)[0];
  return { id: p.id, t: p.t, firm: f ? f.n : "", weeks: p.weeks, mine: e ? { id: e.id, status: e.status, avg: enrAvg(p, e), cert: e.cert || null } : null }; };
 const jobPub = (j, uid) => { const f = j.firmId && S.firms[j.firmId];
  return { id: j.id, src: j.src, t: j.t, org: f ? f.n : j.org, color: f ? f.color : "#1f3b8f", firmId: j.firmId || null, kind: j.kind, field: j.field, region: j.region, format: j.format, pay: j.pay || "", about: j.about, reqs: j.reqs || [], url: j.url || "", source: j.src === "firm" ? "Bilga" : (j.source || "ARGOS"), orig: j.orig || "", collected: j.collected || "", deadline: j.deadline || "", status: j.status, created: j.created, prep: prepOf(j, uid) }; };
 const cleanJob = (x, argos) => { const reqs = (Array.isArray(x.reqs) ? x.reqs : String(x.reqs || "").split("\n")).map(r => str(r, 200)).filter(Boolean).slice(0, 10);
  const out = { t: str(x.t, 120, 4, "Lavozim nomi"), kind: oneOf(x.kind, JKIND, "Turi"), format: oneOf(x.format, JFMT, "Ish formati"), field: oneOf(x.field, fieldIds, "Soha"), region: oneOf(x.region, D.REGIONS, "Viloyat"), pay: str(x.pay, 60), about: str(x.about, 2000, 30, "Ish haqida"), reqs, deadline: str(x.deadline, 10) };
  if (argos) { out.pay = ""; out.org = str(x.org, 140, 2, "Tashkilot"); out.url = str(x.url, 300); out.source = str(x.source, 40, 2, "Manba"); out.orig = str(x.orig, 160); out.collected = str(x.collected, 10);
   if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(out.url)) fail("Havola https:// bilan boshlanadigan to'liq manzil bo'lishi kerak"); }
  return out; };
 const jobLift = () => { const A = [], B = []; for (const a of Object.values(S.apps)) { const j = S.jobs[a.jobId]; if (!j || !j.programId) continue; const done = Object.values(S.enr).some(e => e.uid === a.uid && e.programId === j.programId && e.status === "done"); (done ? A : B).push(a.status === "suhbat" || a.status === "qabul"); }
  if (A.length < 20 || B.length < 20) return null; const ra = A.filter(Boolean).length / A.length, rb = B.filter(Boolean).length / B.length; if (!rb || ra <= rb) return null; return { x: Math.round(ra / rb * 10) / 10, n: A.length + B.length }; };
 const appView = (a, forFirm) => { const j = S.jobs[a.jobId], u = user(a.uid); return { id: a.id, jobId: a.jobId, job: j ? j.t : "", status: a.status, note: a.note, at: a.at, student: card(u, forFirm), prep: j ? prepOf(j, a.uid) : null }; };
 const orgOf = j => j.firmId && S.firms[j.firmId] ? S.firms[j.firmId].n : j.org;

 // ---------- the API ----------
 const P = null, ANY = "any";
 const API = {
  // public
  stats: { r: P, fn: () => ({ jobs: Object.values(S.jobs).filter(liveJob).length, invites: Object.values(S.enr).filter(e => e.invite).length + Object.values(S.apps).filter(a => a.status === "suhbat" || a.status === "qabul").length, lift: jobLift(), students: Object.values(S.users).filter(u => u.role === "student").length, firms: Object.values(S.firms).filter(f => f.active).length, programs: Object.values(S.programs).filter(p => p.status === "published").length }) },
  catalog: { r: P, fn: a => ({ firms: Object.values(S.firms).filter(f => listed(a, f)).map(f => ({ ...firmPub(f), programs: Object.values(S.programs).filter(p => p.firmId === f.id && p.status === "published").length })), programs: Object.values(S.programs).filter(p => p.status === "published" && listed(a, S.firms[p.firmId])).map(progCard) }) },
  program: { r: P, fn: (a, x) => { const p = S.programs[x.id]; if (!p || (p.status !== "published" && !(a && (a.role === "admin" || a.firmId === p.firmId)))) fail("Dastur topilmadi", 404); const mine = a && (ix().enrU.get(a.id) || []).find(e => e.programId === p.id && e.status !== "left"); return { ...progCard(p), plan: p.tasks.map(t => ({ week: t.week, t: t.t, k: t.q.k, brief: t.brief.length > 240 ? t.brief.slice(0, 237).replace(/\s+\S*$/, "") + "…" : t.brief })), firm: firmPub(S.firms[p.firmId]), mine: mine ? { id: mine.id, status: mine.status } : null, access: !!a && a.role === "student" && (lvlOf(p) === "explorer" || admitted(a.id, p.field, lvlOf(p))), sample: !!(S.firms[p.firmId] && S.firms[p.firmId].demo) && !seeDemo(a), need: reqsOf(p).map(cid => ({ id: cid, n: credOf(cid).n, org: credOf(cid).org, st: a && a.role === "student" ? credSt(a.id, cid) : null })) }; } },
  firm: { r: P, fn: (a, x) => { const f = S.firms[x.id]; if (!f || !f.active) fail("Firma topilmadi", 404); return { ...firmPub(f), programs: Object.values(S.programs).filter(p => p.firmId === f.id && p.status === "published").map(progCard) }; } },
  verifyCert: { r: P, fn: (a, x) => { const c = S.certs[String(x.id || "").toUpperCase().trim()]; if (!c) return null; const u = user(c.uid); return { id: c.id, name: u ? fullName(u) : "O'chirilgan hisob", title: c.title, kind: c.kind, lvl: certLvl(c), field: certField(c), score: c.score, date: c.date, firm: c.firmId && S.firms[c.firmId] ? S.firms[c.firmId].n : "", virtual: !!(c.firmId && S.firms[c.firmId] && S.firms[c.firmId].demo) }; } },
  partnerRequest: { r: P, w: 1, fn: (a, x) => { if (S.reqs.length > 1000) fail("So'rovlar qabul qilinmayapti, keyinroq urinib ko'ring");
   const want = ["dastur", "vakansiya", "brend"].filter(k => (x.want || []).includes(k));
   const r = { id: nid("q"), name: str(x.name, 80, 3, "Ism va familiya"), org: str(x.org, 120, 2, "Tashkilot nomi"), pos: str(x.pos, 80), email: email(x.email), phone: str(x.phone, 30), want, txt: str(x.txt, 2000), at: now() };
   S.reqs.unshift(r); noteRole("admin", `Yangi hamkorlik so'rovi: ${r.org}`, "#/admin/sorovlar"); return { ok: true }; } },
  register: { r: P, w: 1, fn: async (a, x) => {
   if (!x.consent) fail("Davom etish uchun ma'lumotlaringizni qayta ishlashga rozilik bering");
   const u = await newUser("student", x);
   Object.assign(u, { uni: str(x.uni, 140, 2, "O'qish joyi"), major: str(x.major, 120, 2, "Yo'nalish"), course: oneOf(String(x.course), courseKeys, "Kurs"), region: oneOf(x.region, D.REGIONS, "Viloyat"), interests: fieldsArr(x.interests), phone: str(x.phone, 30), color: D.COLORS[Object.keys(S.users).length % D.COLORS.length], motto: "", visible: true, contact: !!x.contact, cases: {} });
   ev(u, "reg", "Bilga'ga qo'shildi", "#/profil", 0);
   return { token: session(u), user: selfView(u) }; } },
  registerFirm: { r: P, w: 1, fn: async (a, x) => {
   const code = String(x.code || "").trim().toUpperCase(); const f = Object.values(S.firms).find(f => (f.codes || []).some(c => c.code === code && !c.used));
   if (!f) fail("Kirish kodi noto'g'ri yoki ishlatilgan. Kod shartnoma tuzilgach platforma jamoasidan olinadi");
   if (!f.active) fail("Firma shartnomasi faol emas");
   const u = await newUser("firm", x); u.firmId = f.id; u.pos = str(x.pos, 80);
   const c = f.codes.find(c => c.code === code); c.used = true; c.by = u.id; c.at = now();
   noteRole("admin", `${f.n}: yangi xodim ro'yxatdan o'tdi (${u.email})`, "#/admin/firmalar");
   return { token: session(u), user: selfView(u) }; } },
  login: { r: P, w: 1, fn: async (a, x) => {
   const e = String(x.email || "").trim().toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) fail("Email yoki parol noto'g'ri", 401);
   const fl = S.fails[e];
   if (fl && fl.n >= 5 && now() - fl.t < 10 * 60e3) fail("Ko'p noto'g'ri urinish. 10 daqiqadan keyin qayta urinib ko'ring", 429);
   const u = user(S.emails[e]);
   if (!u || !(await passOk(u, x.pass))) { S.fails[e] = { n: fl && now() - fl.t < 10 * 60e3 ? fl.n + 1 : 1, t: now() }; fail("Email yoki parol noto'g'ri", 401); }
   delete S.fails[e]; for (const [t, s] of Object.entries(S.sessions)) if (s.exp < now()) delete S.sessions[t];
   return { token: session(u), user: selfView(u) }; } },
  // any signed-in person
  logout: { r: ANY, w: 1, fn: (a, x, t) => { delete S.sessions[t]; return { ok: true }; } },
  me: { r: ANY, fn: a => selfView(a) },
  notes: { r: ANY, fn: a => S.notes[a.id] || [] },
  readNotes: { r: ANY, w: 1, fn: a => { (S.notes[a.id] || []).forEach(n => { n.read = true; }); return { ok: true }; } },
  updateMe: { r: ANY, w: 1, fn: (a, x) => {
   if (x.ism != null) a.ism = str(x.ism, 40, 2, "Ism"); if (x.fam != null) a.fam = str(x.fam, 40, 2, "Familiya");
   if (a.role === "student") {
    if (x.uni != null) a.uni = str(x.uni, 140, 2, "O'qish joyi"); if (x.major != null) a.major = str(x.major, 120, 2, "Yo'nalish");
    if (x.course != null) a.course = oneOf(String(x.course), courseKeys, "Kurs"); if (x.region != null) a.region = oneOf(x.region, D.REGIONS, "Viloyat");
    if (x.interests != null) a.interests = fieldsArr(x.interests); if (x.phone != null) a.phone = str(x.phone, 30);
    if (x.color != null && D.COLORS.includes(x.color)) a.color = x.color; if (x.motto != null) a.motto = str(x.motto, 120);
    if (x.visible != null) a.visible = !!x.visible; if (x.contact != null) a.contact = !!x.contact; if (x.pool != null) a.pool = !!x.pool;
   } else if (x.pos != null) a.pos = str(x.pos, 80);
   return selfView(a); } },
  changePass: { r: ANY, w: 1, fn: async (a, x) => { if (!(await passOk(a, x.old))) fail("Joriy parol noto'g'ri"); if (String(x.pass || "").length < 8) fail("Yangi parol kamida 8 belgi bo'lsin"); await setPass(a, String(x.pass)); return { ok: true }; } },
  deleteMe: { r: ANY, w: 1, fn: async (a, x) => {
   if (a.role === "admin") fail("Administrator hisobini o'chirib bo'lmaydi"); if (!(await passOk(a, x.pass))) fail("Parol noto'g'ri");
   for (const [k, e] of Object.entries(S.enr)) if (e.uid === a.id) delete S.enr[k];
   for (const [k, c] of Object.entries(S.certs)) if (c.uid === a.id) delete S.certs[k];
   for (const [t, s] of Object.entries(S.sessions)) if (s.uid === a.id) delete S.sessions[t];
   delete S.notes[a.id]; delete S.emails[a.email]; delete S.users[a.id]; return { ok: true }; } },
  studentProfile: { r: ANY, fn: (a, x) => {
   const u = user(x.id); if (!u || u.role !== "student") fail("Talaba topilmadi", 404);
   const linked = a.role === "firm" && ((ix().enrU.get(u.id) || []).some(e => e.firmId === a.firmId) || Object.values(S.apps).some(p => p.uid === u.id && p.firmId === a.firmId));
   if (!(a.id === u.id || a.role === "admin" || linked || (a.role === "firm" && (u.visible || u.pool)))) fail("Talaba profilini yopib qo'ygan", 403);
   return { card: card(u, a.role === "firm"), profile: profile(u) }; } },
  // students
  recommend: { r: ["student"], fn: a => recommend(a) },
  apply: { r: ["student"], w: 1, fn: (a, x) => {
   const p = S.programs[x.id]; const f = p && S.firms[p.firmId]; if (!p || p.status !== "published" || !f || !f.active) fail("Dastur topilmadi", 404);
   if (f.demo && !seeDemo(a)) fail("Bu namuna dastur: ariza qabul qilinmaydi");
   if ((ix().enrU.get(a.id) || []).some(e => e.programId === p.id && ["pending", "active", "done"].includes(e.status))) fail("Siz bu dasturga allaqachon yozilgansiz");
   if (Number(a.course) < p.min && a.course !== "7") fail(`Bu dastur kamida ${p.min}-kurs talabalari uchun`);
   const lv = lvlOf(p); if (lv !== "explorer" && !admitted(a.id, p.field, lv)) fail(`Bu ${tierN(lv)} dasturi: avval «${fieldN(p.field)}» yo'nalishida ${tierN(lv)} qabulidan o'ting`);
   const miss = reqsOf(p).filter(cid => credSt(a.id, cid) !== "ok"); if (miss.length) fail(`Firma talabi: ${miss.map(cid => credOf(cid).n).join(", ")}. Sertifikatni «Sertifikatlarim» bo'limiga qo'shing, Bilga tasdiqlagach ariza bera olasiz`);
   if (taken(p) >= p.seats) fail("Dasturda bo'sh o'rin qolmagan");
   if ((ix().enrU.get(a.id) || []).filter(e => e.status === "active").length >= 3) fail("Bir vaqtda ko'pi bilan 3 ta dasturda qatnashish mumkin");
   const e = { id: nid("e"), programId: p.id, firmId: p.firmId, uid: a.id, status: p.auto ? "active" : "pending", applied: now(), start: p.auto ? now() : null, ans: {}, invite: null, cert: null };
   S.enr[e.id] = e;
   if (p.auto) { ev(a, "join", `«${p.t}» dasturiga qabul qilindi (${f.n})`, `#/ish/${e.id}`, 20); noteRole("firm", `${fullName(a)} «${p.t}» dasturiga qo'shildi`, "#/boshqaruv/nomzodlar", f.id); }
   else noteRole("firm", `${fullName(a)} «${p.t}» dasturiga ariza berdi`, "#/boshqaruv/nomzodlar", f.id);
   return { id: e.id, status: e.status }; } },
  leave: { r: ["student"], w: 1, fn: (a, x) => { const e = S.enr[x.id]; if (!e || e.uid !== a.id) fail("Topilmadi", 404); if (e.status === "done") fail("Yakunlangan dasturdan chiqib bo'lmaydi"); e.status = "left"; return { ok: true }; } },
  myWork: { r: ["student"], fn: a => ({ enrollments: (ix().enrU.get(a.id) || []).filter(e => e.status !== "left").sort((x, y) => y.applied - x.applied).map(e => enrView(e, "student")) }) },
  enrollment: { r: ANY, fn: (a, x) => { const e = S.enr[x.id]; if (!e) fail("Topilmadi", 404); if (a.role === "student" && e.uid === a.id) return enrView(e, "student"); if ((a.role === "firm" && e.firmId === a.firmId) || a.role === "admin") return enrView(e, "firm"); fail("Ruxsat yo'q", 403); } },
  submit: { r: ["student"], w: 1, fn: (a, x) => {
   const e = S.enr[x.id]; if (!e || e.uid !== a.id) fail("Topilmadi", 404); if (e.status !== "active") fail(e.status === "pending" ? "Arizangiz hali ko'rib chiqilmagan" : "Dastur faol emas");
   const p = S.programs[e.programId], i = int(x.i, 0, p.tasks.length - 1, "Topshiriq"); if (!unlocked(p, e)[i]) fail("Bu topshiriq hali ochilmagan: avval oldingi haftani bajaring");
   const prev = e.ans[i]; if (prev && prev.st !== "pending") fail("Bu topshiriq allaqachon baholangan");
   const t = p.tasks[i], g = grade(t.q, x.v); g.at = now(); if (t.q.k === "text") g.ai = ["yoq", "goya", "tahrir", "kop"].includes(x.ai) ? x.ai : ""; e.ans[i] = g;
   if (g.st === "auto") ev(a, "task", `«${t.t}»: ${g.sc}%`, `#/ish/${e.id}`, Math.round(g.sc / 10));
   else { if (!prev) ev(a, "task", `«${t.t}» mentor tekshiruviga yuborildi`, `#/ish/${e.id}`, 2); noteRole("firm", `Tekshirish kerak: ${fullName(a)}, «${t.t}»`, `#/boshqaruv/tekshiruv/${e.id}/${i}`, p.firmId); }
   finishCheck(e); return enrView(e, "student"); } },
  caseView: { r: ["student"], fn: (a, x) => caseView(a, caseOf(x.id)) },
  caseSubmit: { r: ["student"], w: 1, fn: (a, x) => {
   const cs = caseOf(x.id), i = int(x.i, 0, cs.tasks.length - 1, "Topshiriq"), pr = ((a.cases ||= {})[cs.id] ||= { ans: {} });
   if (i > 0 && !(pr.ans[i - 1] && pr.ans[i - 1].sc != null)) fail("Avval oldingi topshiriqni bajaring");
   if (pr.ans[i] && (pr.ans[i].sc != null || pr.ans[i].sent)) fail("Bu topshiriqqa javob berilgan");
   const t = cs.tasks[i], g = grade(t.q, x.v);
   if (g.st === "pending") pr.ans[i] = { v: g.v, sent: true, at: now() };
   else { pr.ans[i] = { v: g.v, ok: g.ok, sc: g.sc / 100, at: now() }; ev(a, "task", `«${t.t}»: ${g.sc}%`, `#/keys/${cs.id}`, Math.round(g.sc / 10)); }
   caseFinish(a, cs); return caseView(a, cs); } },
  caseRate: { r: ["student"], w: 1, fn: (a, x) => {
   const cs = caseOf(x.id), i = int(x.i, 0, cs.tasks.length - 1, "Topshiriq"), pr = (a.cases || {})[cs.id], t = cs.tasks[i];
   if (!pr || !pr.ans[i] || !pr.ans[i].sent || pr.ans[i].sc != null || t.q.k !== "text") fail("Avval javobni yuboring");
   const rub = t.q.rub.map((r, j) => !!(x.rub || [])[j]); pr.ans[i].rub = rub; pr.ans[i].sc = rub.filter(Boolean).length / rub.length;
   ev(a, "task", `«${t.t}»: ${Math.round(pr.ans[i].sc * 100)}% (o'z bahosi)`, `#/keys/${cs.id}`, Math.round(pr.ans[i].sc * 10));
   caseFinish(a, cs); return caseView(a, cs); } },
  caseReset: { r: ["student"], w: 1, fn: (a, x) => { const cs = caseOf(x.id), pr = (a.cases || {})[cs.id]; if (pr && pr.cert) fail("Sertifikat olingan keysni qayta boshlab bo'lmaydi"); if (a.cases) delete a.cases[cs.id]; return caseView(a, cs); } },
  profile: { r: ["student"], fn: a => profile(a) },
  // firms
  firmHome: { r: ["firm"], fn: a => {
   const f = S.firms[a.firmId], progs = Object.values(S.programs).filter(p => p.firmId === f.id), es = Object.values(S.enr).filter(e => e.firmId === f.id);
   const pend = []; es.forEach(e => { const p = S.programs[e.programId]; Object.entries(e.ans).forEach(([i, x]) => { if (x.st === "pending" && e.status === "active") pend.push({ enr: e.id, i: +i, task: p.tasks[i].t, program: p.t, student: card(user(e.uid), true), at: x.at }); }); });
   const done = es.filter(e => e.status === "done");
   return { firm: firmPub(f, true), team: Object.values(S.users).filter(u => u.firmId === f.id).map(u => ({ ism: u.ism, fam: u.fam, pos: u.pos, email: u.email })),
    programs: progs.map(p => ({ ...progCard(p), applicants: es.filter(e => e.programId === p.id && e.status !== "left").length })),
    kpi: { applicants: es.filter(e => e.status !== "left").length, active: es.filter(e => e.status === "active").length, done: done.length, pending: pend.length, avg: done.length ? Math.round(done.reduce((s, e) => s + (e.avg || 0), 0) / done.length) : null, invited: es.filter(e => e.invite).length },
    queue: pend.sort((x, y) => x.at - y.at) }; } },
  firmUpdate: { r: ["firm"], w: 1, fn: (a, x) => { const f = S.firms[a.firmId]; if (x.about != null) f.about = str(x.about, 600, 20, "Firma haqida"); if (x.size != null) f.size = str(x.size, 40); if (x.region != null) f.region = oneOf(x.region, D.REGIONS, "Viloyat"); if (x.color != null && /^#[0-9a-f]{6}$/i.test(x.color)) f.color = x.color; if (x.fields != null) { const fl = fieldsArr(x.fields, 4); if (!fl.length) fail("Kamida bitta soha tanlang"); f.fields = fl; } return firmPub(f, true); } },
  progGet: { r: ["firm", "admin"], fn: (a, x) => { const p = S.programs[x.id]; if (!p || (a.role === "firm" && p.firmId !== a.firmId)) fail("Dastur topilmadi", 404); return { ...p, left: Math.max(0, p.seats - taken(p)), locked: Object.values(S.enr).some(e => e.programId === p.id) }; } },
  progSave: { r: ["firm"], w: 1, fn: (a, x) => {
   const old = x.id ? S.programs[x.id] : null; if (x.id && (!old || old.firmId !== a.firmId)) fail("Dastur topilmadi", 404);
   const locked = old && Object.values(S.enr).some(e => e.programId === old.id);
   const meta = { t: str(x.t, 120, 5, "Dastur nomi"), field: oneOf(x.field, fieldIds, "Soha"), weeks: int(x.weeks, 1, 12, "Davomiyligi (hafta)"), seats: int(x.seats, 1, 500, "O'rinlar soni"), min: int(x.min, 1, 5, "Minimal kurs"), about: str(x.about, 1500, 20, "Dastur haqida"), skills: (x.skills || []).map(s => str(s, 40)).filter(Boolean).slice(0, 6), auto: !!x.auto, lvl: TIER.includes(x.lvl) ? x.lvl : "explorer" }; meta.reqs = meta.lvl === "advanced" ? cleanReqs(x.reqs) : [];
   if (locked) { Object.assign(old, { seats: Math.max(meta.seats, taken(old)), about: meta.about, auto: meta.auto, skills: meta.skills, reqs: lvlOf(old) === "advanced" ? cleanReqs(x.reqs) : [] }); if (!old.lvl) old.lvl = "explorer"; return { id: old.id, status: old.status, locked: true }; }
   const tasks = (Array.isArray(x.tasks) ? x.tasks : []).slice(0, 30).map(cleanTask); if (!tasks.length) fail("Kamida bitta topshiriq qo'shing");
   if (tasks.some(t => t.week > meta.weeks)) fail("Topshiriq haftasi dastur davomiyligidan katta bo'lmasin");
   tasks.sort((p, q) => p.week - q.week);
   const p = old || { id: nid("p"), firmId: a.firmId, created: now() }; Object.assign(p, meta, { tasks, status: "draft", note: "", updated: now() }); S.programs[p.id] = p;
   return { id: p.id, status: p.status }; } },
  progSubmit: { r: ["firm"], w: 1, fn: (a, x) => { const p = S.programs[x.id]; if (!p || p.firmId !== a.firmId) fail("Dastur topilmadi", 404); if (!["draft", "rejected"].includes(p.status)) fail("Dastur allaqachon yuborilgan"); p.status = "pending"; noteRole("admin", `Tekshirish kerak: ${S.firms[p.firmId].n}, «${p.t}»`, "#/admin/moderatsiya"); return { status: p.status }; } },
  progClose: { r: ["firm"], w: 1, fn: (a, x) => { const p = S.programs[x.id]; if (!p || p.firmId !== a.firmId) fail("Dastur topilmadi", 404); p.status = p.status === "closed" ? "published" : "closed"; return { status: p.status }; } },
  firmCandidates: { r: ["firm"], fn: a => Object.values(S.enr).filter(e => e.firmId === a.firmId && e.status !== "left").sort((x, y) => y.applied - x.applied).map(e => { const p = S.programs[e.programId]; return { id: e.id, status: e.status, applied: e.applied, program: p.t, programId: p.id, done: Object.keys(e.ans).length, total: p.tasks.length, avg: enrAvg(p, e), invite: e.invite, student: card(user(e.uid), true) }; }) },
  decide: { r: ["firm"], w: 1, fn: (a, x) => { const e = S.enr[x.id]; if (!e || e.firmId !== a.firmId) fail("Topilmadi", 404); if (e.status !== "pending") fail("Ariza allaqachon ko'rib chiqilgan"); const p = S.programs[e.programId], u = user(e.uid);
   if (x.ok) { if (taken(p) >= p.seats) fail("Bo'sh o'rin qolmagan"); e.status = "active"; e.start = now(); ev(u, "join", `«${p.t}» dasturiga qabul qilindi`, `#/ish/${e.id}`, 20); note(u.id, `Arizangiz qabul qilindi: «${p.t}». Birinchi hafta topshiriqlari ochildi`, `#/ish/${e.id}`); }
   else { e.status = "rejected"; note(u.id, `«${p.t}» dasturi bo'yicha arizangiz bu safar qabul qilinmadi. Boshqa dasturlarni ko'rib chiqing`, "#/kabinet"); }
   return { status: e.status }; } },
  review: { r: ["firm"], w: 1, fn: (a, x) => {
   const e = S.enr[x.id]; if (!e || e.firmId !== a.firmId) fail("Topilmadi", 404); const p = S.programs[e.programId], i = int(x.i, 0, p.tasks.length - 1, "Topshiriq"), ans = e.ans[i];
   if (!ans || ans.st !== "pending") fail("Bu javob tekshirishni kutmayapti");
   const t = p.tasks[i], score = int(x.score, 0, 100, "Baho"), u = user(e.uid);
   ans.sc = score; ans.st = "reviewed"; ans.rev = { score, rub: (t.q.rub || []).map((r, j) => !!(x.rub || [])[j]), comment: str(x.comment, 2000, 0), by: fullName(a), at: now() };
   if (u) { ev(u, "review", `Mentor bahosi: «${t.t}» ${score}%`, `#/ish/${e.id}`, Math.round(score / 10)); note(u.id, `Mentor «${t.t}» topshirig'ingizni baholadi: ${score}%`, `#/ish/${e.id}/${i}`); }
   finishCheck(e); return { ok: true }; } },
  invite: { r: ["firm"], w: 1, fn: (a, x) => { const e = S.enr[x.id]; if (!e || e.firmId !== a.firmId) fail("Topilmadi", 404); if (!["active", "done"].includes(e.status)) fail("Faqat dastur ishtirokchisini taklif qilish mumkin"); const u = user(e.uid), f = S.firms[e.firmId];
   e.invite = { msg: str(x.msg, 1000, 10, "Taklif matni"), at: now(), by: fullName(a), contact: a.email }; ev(u, "invite", `${f.n} suhbatga taklif qildi`, `#/ish/${e.id}`, 100); note(u.id, `${f.n} sizni suhbatga taklif qildi!`, `#/ish/${e.id}`); return { ok: true }; } },
  // administrator
  adminHome: { r: ["admin"], fn: () => { const us = Object.values(S.users); return { users: us.filter(u => u.role === "student").length, firmUsers: us.filter(u => u.role === "firm").length, firms: Object.values(S.firms).length, active: Object.values(S.firms).filter(f => f.active).length, programs: Object.values(S.programs).filter(p => p.status === "published").length, pending: Object.values(S.programs).filter(p => p.status === "pending").length, enr: Object.values(S.enr).filter(e => e.status !== "left").length, done: Object.values(S.enr).filter(e => e.status === "done").length, certs: Object.keys(S.certs).length, reqs: S.reqs.length, rounds: Object.values(S.rounds).filter(r => rst(r) === "open").length, waiting: Object.values(S.exams).filter(waiting).length, xc: Object.values(S.xc).filter(x => x.status === "pending").length, demo: !!env.demo }; } },
  firmsAdmin: { r: ["admin"], fn: () => Object.values(S.firms).map(f => ({ ...firmPub(f, true), codes: f.codes || [], users: Object.values(S.users).filter(u => u.firmId === f.id).length, programs: Object.values(S.programs).filter(p => p.firmId === f.id).length })) },
  firmCreate: { r: ["admin"], w: 1, fn: (a, x) => {
   const fl = fieldsArr(x.fields, 4); if (!fl.length) fail("Kamida bitta soha tanlang");
   const f = { id: nid("f"), n: str(x.n, 120, 2, "Firma nomi"), fields: fl, region: oneOf(x.region, D.REGIONS, "Viloyat"), kind: str(x.kind, 60), size: str(x.size, 40), about: str(x.about, 600), color: /^#[0-9a-f]{6}$/i.test(x.color || "") ? x.color : "#3d5560", active: true, demo: false,
    contract: { no: str(x.no, 40, 1, "Shartnoma raqami"), date: str(x.date, 20, 8, "Shartnoma sanasi"), until: str(x.until, 20, 8, "Amal qilish muddati") }, codes: [], created: now() };
   const code = "BLG-" + env.rnd(2).toUpperCase() + "-" + env.rnd(2).toUpperCase(); f.codes.push({ code, used: false, at: now() }); S.firms[f.id] = f; return { firm: firmPub(f, true), code }; } },
  firmCode: { r: ["admin"], w: 1, fn: (a, x) => { const f = S.firms[x.id]; if (!f) fail("Firma topilmadi", 404); const code = "BLG-" + env.rnd(2).toUpperCase() + "-" + env.rnd(2).toUpperCase(); (f.codes ||= []).push({ code, used: false, at: now() }); return { code }; } },
  firmToggle: { r: ["admin"], w: 1, fn: (a, x) => { const f = S.firms[x.id]; if (!f) fail("Firma topilmadi", 404); f.active = !f.active; return { active: f.active }; } },
  moderation: { r: ["admin"], fn: () => Object.values(S.programs).filter(p => p.status === "pending").map(p => ({ ...p, firm: firmPub(S.firms[p.firmId]) })) },
  moderate: { r: ["admin"], w: 1, fn: (a, x) => { const p = S.programs[x.id]; if (!p || p.status !== "pending") fail("Dastur tekshiruvda emas", 404); p.status = x.ok ? "published" : "rejected"; p.note = str(x.note, 600); noteRole("firm", x.ok ? `«${p.t}» dasturi e'lon qilindi` : `«${p.t}» dasturi qaytarildi: ${p.note || "izohni ko'ring"}`, "#/boshqaruv", p.firmId); return { status: p.status }; } },
  usersAdmin: { r: ["admin"], fn: (a, x) => { const q = String(x.q || "").toLowerCase(); return Object.values(S.users).filter(u => !q || (u.email + " " + u.ism + " " + u.fam).toLowerCase().includes(q)).slice(0, 200).map(u => ({ id: u.id, role: u.role, email: u.email, ism: u.ism, fam: u.fam, uni: u.uni || "", major: u.major || "", firm: u.firmId && S.firms[u.firmId] ? S.firms[u.firmId].n : "", created: u.created })); } },
  userReset: { r: ["admin"], w: 1, fn: async (a, x) => { const u = user(x.id); if (!u) fail("Topilmadi", 404); const p = "B" + env.rnd(5); await setPass(u, p); for (const [t, s] of Object.entries(S.sessions)) if (s.uid === u.id) delete S.sessions[t]; return { pass: p }; } },
  reqsAdmin: { r: ["admin"], fn: () => S.reqs },

  // levels: admission rounds, entry exams, grading, results
  rounds: { r: P, fn: () => Object.values(S.rounds).filter(r => rst(r) === "open").sort((a, b) => a.deadline - b.deadline).map(roundPub) },
  path: { r: ["student"], fn: a => { const fs = [...new Set([...userFields(a), ...certsOf(a.id).map(certField).filter(Boolean)])]; return { fields: fs.map(f => tierPath(a, f)), pool: !!a.pool }; } },
  examStart: { r: ["student"], w: 1, fn: (a, x) => {
   const r = S.rounds[x.round]; if (!r || rst(r) !== "open") fail("Qabul oqimi yopilgan yoki topilmadi", 404);
   if ((ix().examU.get(a.id) || []).some(e => e.round === r.id)) fail("Bu qabul oqimida sinovni allaqachon boshlagansiz");
   if (admitted(a.id, r.field, r.lvl)) fail(`Siz ${tierN(r.lvl)} bosqichiga allaqachon qabul qilingansiz`);
   const el = eligible(a, r.field, r.lvl); if (!el.ok) fail(el.why); if (!x.pledge) fail("Sinov qoidalariga rozilik bering");
   const ex = { id: nid("x"), uid: a.id, round: r.id, field: r.field, lvl: r.lvl, route: el.route, seed: env.rnd(6), startedAt: now(), endsAt: now() + D.RULES[r.lvl].mins * 60e3, status: "started", pledge: true, ans: null };
   if (r.lvl === "pro") { const bank = bankOf(r.field), rnd = seeded(ex.seed + ":t");
    if (bank.length) { const pick = bank.map(t => [rnd(), t]).sort((p, q) => p[0] - q[0]).slice(0, BANK_MAX).map(([, t]) => t);
     ex.tasks = pick.map(t => ({ xt: t.id, firmId: t.firmId, k: t.k, sit: t.sit || "", p: t.p, ...(t.k === "num" ? { a: t.a, tol: t.tol, unit: t.unit || "" } : t.k === "choice" ? { opts: [...t.opts], ok: t.ok } : { min: t.min || TEXT_MIN, rub: t.rub }) })); ex.src = "bank"; }
    else { ex.tasks = genTasks(ex); ex.sit = variant(ex).sit; ex.src = "gen"; } }
   if (r.lvl === "advanced") { ex.motiv = str(x.motiv, 2000, 150, "Motivatsiya xati"); ex.links = (Array.isArray(x.links) ? x.links : []).map(l => str(l, 300)).filter(Boolean).slice(0, 3); if (ex.links.some(l => !/^https:\/\/[^\s/]+\.[a-z]{2,}/i.test(l))) fail("Portfolio havolalari https:// bilan boshlansin"); }
   S.exams[ex.id] = ex; ev(a, "exam", `${tierN(r.lvl)} kirish sinovini boshladi: ${fieldN(r.field)}`, `#/qabul/${ex.id}`, 5);
   return examView(ex, "student"); } },
  examSubmit: { r: ["student"], w: 1, fn: (a, x) => {
   const ex = S.exams[x.id]; if (!ex || ex.uid !== a.id) fail("Topilmadi", 404); if (ex.status !== "started") fail("Sinov javoblari allaqachon yuborilgan");
   const late = now() > ex.endsAt + 120e3;
   if (ex.lvl === "pro") { const ts = ex.tasks, raw = Array.isArray(x.v) ? x.v : [];
    const v = ts.map((t, i) => { const r = raw[i]; if (late) return ""; if (t.k === "num") { const n = numOf(r); return n == null ? "" : String(n).replace(".", ","); }
     if (t.k === "choice") { const n = r === "" || r == null ? NaN : Number(r); return Number.isInteger(n) && n >= 0 && n < t.opts.length ? n : ""; } return str(r, 8000); });
    if (!late && !x.auto) { const k = ts.findIndex((t, i) => t.k === "text" && v[i].length < t.min); if (k >= 0) fail(`${k + 1}-topshiriq: yozma javob kamida ${ts[k].min} belgidan iborat bo'lsin`); }
    ex.ans = { v }; ex.sc = ts.map((t, i) => t.k === "text" ? (v[i] ? null : 0) : autoSc(t, v[i])); ex.g = {};
    const au = ts.map((t, i) => t.k === "text" ? null : ex.sc[i]).filter(n => n != null); ex.auto = au.length ? mean(au) : null;
    ex.signals = { blur: clamp(x.blur, 0, 999), paste: clamp(x.paste, 0, 99999) }; ex.status = "sent"; ex.sentAt = now(); ex.late = late;
    ev(a, "exam", `${tierN(ex.lvl)} kirish sinovi yuborildi: ${fieldN(ex.field)}`, `#/qabul/${ex.id}`, 20);
    return examView(ex, "student"); }
   const v = variant(ex), min = TXT_MIN[ex.lvl];
   const nums = v.q.map((q, i) => { const raw = String((x.n || [])[i] ?? "").replace(/\s/g, "").replace(",", "."); const n = parseFloat(raw); return late || !raw || !Number.isFinite(n) ? null : n; });
   const txt = late ? "" : str(x.txt, 8000);
   if (!late && !x.auto && txt.length < min) fail(`Tushuntirish kamida ${min} belgidan iborat bo'lsin`);
   ex.ans = { n: nums.map(n => n == null ? "" : String(n).replace(".", ",")), txt }; ex.ok = v.q.map((q, i) => nums[i] != null && Math.abs(nums[i] - q.a) <= q.tol + 1e-9);
   ex.auto = Math.round(ex.ok.filter(Boolean).length / v.q.length * 100); ex.signals = { blur: clamp(x.blur, 0, 999), paste: clamp(x.paste, 0, 99999) };
   ex.status = "sent"; ex.sentAt = now(); ex.late = late;
   ev(a, "exam", `${tierN(ex.lvl)} kirish sinovi yuborildi: ${fieldN(ex.field)}`, `#/qabul/${ex.id}`, 20);
   return examView(ex, "student"); } },
  examGet: { r: ANY, fn: (a, x) => { const ex = S.exams[x.id]; if (!ex) fail("Topilmadi", 404);
   if (a.role === "student") { if (ex.uid !== a.id) fail("Ruxsat yo'q", 403); return examView(ex, "student"); }
   if (!canGrade(a, ex)) fail("Ruxsat yo'q", 403); return examView(ex, a.role === "admin" ? "admin" : "grader"); } },
  gradeQueue: { r: ["firm", "admin"], fn: a => Object.values(S.exams).filter(x => canGrade(a, x) && S.rounds[x.round] && S.rounds[x.round].status !== "announced" && waiting(x)).sort((p, q) => S.rounds[p.round].deadline - S.rounds[q.round].deadline || p.sentAt - q.sentAt).slice(0, 500)
   .map(x => { const c = comp(x); return { id: x.id, code: examCode(x), lvl: x.lvl, field: x.field, fieldN: fieldN(x.field), need: c.need, potential: c.potential, auto: x.auto, sentAt: x.sentAt, deadline: S.rounds[x.round].deadline, name: a.role === "admin" || x.lvl === "advanced" ? fullName(user(x.uid) || { ism: "?", fam: "" }) : null }; }) },
  examGrade: { r: ["firm", "admin"], w: 1, fn: (a, x) => {
   const ex = S.exams[x.id]; if (!ex || !canGrade(a, ex)) fail("Topilmadi", 404); if (ex.status !== "sent") fail("Ish hali yuborilmagan"); if (ex.result) fail("Natijalar hisoblangan: baholarni o'zgartirib bo'lmaydi");
   if (ex.lvl === "pro") { const i = /^t\d+$/.test(String(x.part)) ? Number(String(x.part).slice(1)) : -1, t = ex.tasks[i];
    if (!t || t.k !== "text") fail("Baholanadigan qism ro'yxatdan tanlanishi kerak"); if (!ex.ans.v[i]) fail("Bu topshiriqqa javob yozilmagan");
    ex.g[i] = { sc: int(x.score, 0, 100, "Baho"), comment: str(x.comment, 1500), by: fullName(a), at: now() }; return examView(ex, a.role === "admin" ? "admin" : "grader"); }
   const part = oneOf(x.part, ["expl", "port", "def"], "Baholanadigan qism");
   ex[part] = { sc: int(x.score, 0, 100, "Baho"), comment: str(x.comment, 1500), by: fullName(a), at: now() };
   return examView(ex, a.role === "admin" ? "admin" : "grader"); } },
  roundsAdmin: { r: ["admin"], fn: () => Object.values(S.rounds).sort((a, b) => b.created - a.created).map(r => { const xs = Object.values(S.exams).filter(x => x.round === r.id);
   return { ...roundPub(r), created: r.created, n: xs.length, sent: xs.filter(x => x.status === "sent").length, wait: xs.filter(waiting).length, passed: xs.filter(x => x.result === "otdi").length, reserve: xs.filter(x => x.result === "zaxira").length, failed: xs.filter(x => x.result === "otmadi").length }; }) },
  roundView: { r: ["admin"], fn: (a, x) => { const r = S.rounds[x.id]; if (!r) fail("Topilmadi", 404);
   const rows = Object.values(S.exams).filter(e => e.round === r.id).map(e => { const c = e.status === "sent" ? comp(e) : null, u = user(e.uid); return { id: e.id, code: examCode(e), name: u ? fullName(u) : "O'chirilgan", uni: u ? u.uni : "", status: e.status, auto: e.auto ?? null, parts: e.parts || (c && c.parts), total: e.total ?? (c ? c.total : null), potential: c ? c.potential : 0, wait: waiting(e), result: e.result || null, signals: e.signals || {} }; });
   return { round: roundPub(r), raw: r.status, rows: rows.sort((p, q) => (q.total ?? -1) - (p.total ?? -1)) }; } },
  roundCreate: { r: ["admin"], w: 1, fn: (a, x) => {
   const lvl = oneOf(x.lvl, ["pro", "advanced"], "Bosqich"), field = oneOf(x.field, fieldIds, "Yo'nalish"), dl = Date.parse(String(x.deadline || "") + "T23:59:00+05:00");
   if (!Number.isFinite(dl) || dl < now()) fail("Qabul tugash sanasi kelajakdagi sana bo'lsin");
   if (Object.values(S.rounds).some(r => r.field === field && r.lvl === lvl && rst(r) === "open")) fail("Bu yo'nalish va bosqich uchun ochiq qabul oqimi bor");
   const r = { id: nid("r"), field, lvl, deadline: dl, seats: lvl === "advanced" ? int(x.seats, 1, 500, "O'rinlar soni") : null, status: "open", created: now() }; S.rounds[r.id] = r; return roundPub(r); } },
  roundClose: { r: ["admin"], w: 1, fn: (a, x) => { const r = S.rounds[x.id]; if (!r || rst(r) !== "open") fail("Ochiq qabul oqimi topilmadi", 404); r.status = "closed"; r.closedAt = now(); return roundPub(r); } },
  roundCompute: { r: ["admin"], w: 1, fn: (a, x) => {
   const r = S.rounds[x.id]; if (!r) fail("Topilmadi", 404); if (rst(r) === "open") fail("Avval qabulni yoping"); if (r.status === "announced") fail("Natijalar e'lon qilingan");
   const xs = Object.values(S.exams).filter(e => e.round === r.id), w = xs.filter(waiting).length; if (w) fail(`${w} ta ish hali baholanmagan. Avval «Baholash» bo'limida baholang`);
   const scored = xs.map(e => [e, e.status === "sent" ? comp(e) : null]);   // all reads first: the index stays valid
   const pass = scored.filter(([, c]) => c && c.pass).sort((p, q) => q[1].total - p[1].total), seat = new Set(pass.slice(0, r.lvl === "advanced" && r.seats ? r.seats : pass.length).map(([e]) => e.id));
   r.status = "closed";
   for (const [e, c] of scored) { e.parts = c ? c.parts : null; e.total = c ? c.total : 0; e.result = c && c.pass ? (seat.has(e.id) ? "otdi" : "zaxira") : "otmadi"; e.feedback = feedbackOf(e, c); }
   r.status = "graded"; r.gradedAt = now(); return { passed: xs.filter(e => e.result === "otdi").length, reserve: xs.filter(e => e.result === "zaxira").length, failed: xs.filter(e => e.result === "otmadi").length }; } },
  roundAnnounce: { r: ["admin"], w: 1, fn: (a, x) => {
   const r = S.rounds[x.id]; if (!r || r.status !== "graded") fail("Avval natijalarni hisoblang"); r.status = "announced"; r.announcedAt = now(); const n = tierN(r.lvl), f = fieldN(r.field);
   for (const e of Object.values(S.exams)) { if (e.round !== r.id) continue; const u = user(e.uid); if (!u) continue;
    if (e.result === "otdi") { ev(u, "tier", `Bilga ${n} bosqichiga qabul qilindi: ${f}`, `#/qabul/${e.id}`, r.lvl === "pro" ? 80 : 150); note(u.id, `Tabriklaymiz! Siz «${f}» yo'nalishida Bilga ${n} bosqichiga qabul qilindingiz`, `#/qabul/${e.id}`); }
    else if (e.result === "zaxira") note(u.id, `«${f}»: Bilga ${n} saralashidan o'tdingiz, lekin o'rinlar to'lgan. Siz zaxiradasiz`, `#/qabul/${e.id}`);
    else note(u.id, `«${f}»: ${n} kirish sinovi natijasi tayyor. Nimani yaxshilash kerakligini ko'ring`, `#/qabul/${e.id}`); }
   return roundPub(r); } },
  roundPromote: { r: ["admin"], w: 1, fn: (a, x) => { const e = S.exams[x.id]; if (!e || e.result !== "zaxira") fail("Zaxiradagi nomzod topilmadi", 404); const r = S.rounds[e.round];
   e.result = "otdi"; e.feedback = feedbackOf(e, comp(e)); const u = user(e.uid);
   if (u && r.status === "announced") { ev(u, "tier", `Bilga ${tierN(r.lvl)} bosqichiga qabul qilindi: ${fieldN(r.field)}`, `#/qabul/${e.id}`, 150); note(u.id, `O'rin bo'shadi: siz zaxiradan Bilga ${tierN(r.lvl)} bosqichiga qabul qilindingiz`, `#/qabul/${e.id}`); }
   return { ok: true }; } },
  // Pro exam task bank: tasks firms give Bilga under contract, entered by the administrator
  xtasksAdmin: { r: ["admin"], fn: () => ({ ai: env.ai || "", firms: Object.values(S.firms).filter(f => f.active).map(f => ({ id: f.id, n: f.n, demo: !!f.demo, fields: f.fields })),
   list: Object.values(S.xtasks).sort((a, b) => a.field.localeCompare(b.field) || a.created - b.created).map(t => ({ ...t, firm: S.firms[t.firmId] ? S.firms[t.firmId].n : "", used: Object.values(S.exams).filter(e => (e.tasks || []).some(q => q.xt === t.id)).length })) }) },
  xtaskSave: { r: ["admin"], w: 1, fn: (a, x) => {
   const old = x.id ? S.xtasks[x.id] : null; if (x.id && !old) fail("Topilmadi", 404);
   const f = S.firms[x.firmId]; if (!f) fail("Topshiriqni bergan firmani tanlang");
   const k = oneOf(x.k, ["num", "choice", "text"], "Topshiriq turi"), t = { field: oneOf(x.field, fieldIds, "Yo'nalish"), lvl: "pro", firmId: f.id, k, sit: str(x.sit, 2000), p: str(x.p, 600, 10, "Savol") };
   if (k === "num") { const v = numOf(x.a); if (v == null) fail("To'g'ri javobni son bilan yozing"); const tl = x.tol === "" || x.tol == null ? null : numOf(x.tol);
    if (tl != null && (tl < 0 || tl > Math.abs(v) + 1e6)) fail("Qabul qilinadigan farq noto'g'ri"); Object.assign(t, { a: v, tol: tl != null ? tl : Math.max(Math.abs(v) * 0.01, 0.01), unit: str(x.unit, 30) }); }
   else if (k === "choice") { const o = String(x.opts || "").split("\n").map(l => l.trim().slice(0, 200)).filter(Boolean); if (o.length < 2 || o.length > 6) fail("Variantlar 2 tadan 6 tagacha bo'lsin, har qatorda bittadan");
    Object.assign(t, { opts: o, ok: int(x.ok, 1, o.length, "To'g'ri variant raqami") - 1 }); }
   else Object.assign(t, { rub: str(x.rub, 2000, 20, "Baholash mezonlari"), min: int(x.min || TEXT_MIN, 50, 3000, "Javob uzunligi") });
   const it = old || { id: nid("xt"), active: true, created: now() }; for (const z of ["a", "tol", "unit", "opts", "ok", "rub", "min"]) delete it[z]; Object.assign(it, t, { updated: now(), by: fullName(a) }); S.xtasks[it.id] = it;
   return { id: it.id }; } },
  xtaskToggle: { r: ["admin"], w: 1, fn: (a, x) => { const t = S.xtasks[x.id]; if (!t) fail("Topilmadi", 404); t.active = !t.active; return { active: t.active }; } },
  xtaskDel: { r: ["admin"], w: 1, fn: (a, x) => { if (!S.xtasks[x.id]) fail("Topilmadi", 404); delete S.xtasks[x.id]; return { ok: true }; } },
  // talent pool: students who agreed to be found by employers
  pool: { r: ["firm", "admin"], fn: (a, x) => {
   const f = fieldIds.includes(x.field) ? x.field : null, lvl = TIER.includes(x.lvl) ? x.lvl : null, reg = D.REGIONS.includes(x.region) ? x.region : null, q = String(x.q || "").toLowerCase().trim();
   const I = ix(), idx = { certs: I.certU, exams: I.examU };
   const inv = new Set(a.role === "firm" ? Object.values(S.pinv).filter(i => i.firmId === a.firmId).map(i => i.uid) : []), out = [];
   for (const u of Object.values(S.users)) { if (u.role !== "student" || !u.pool || (reg && u.region !== reg)) continue; if (q && !(u.ism + " " + u.fam + " " + (u.uni || "") + " " + (u.major || "")).toLowerCase().includes(q)) continue;
    const t = tierSummary(u, idx), m = t.filter(o => (!f || o.field === f) && (!lvl || TIER.indexOf(o.lvl) >= TIER.indexOf(lvl))); if ((f || lvl) && !m.length) continue; if (!t.length) continue;
    out.push({ ...card(u, true), tiers: t, top: TIER.indexOf(t[0].lvl), certs: t.reduce((s, o) => s + o.certs, 0), invited: inv.has(u.id) }); }
   return out.sort((p, q) => q.top - p.top || q.certs - p.certs).slice(0, 300); } },
  poolInvite: { r: ["firm"], w: 1, fn: (a, x) => {
   const u = user(x.uid), f = S.firms[a.firmId]; if (!u || u.role !== "student" || !u.pool) fail("Talaba topilmadi", 404);
   if (Object.values(S.pinv).some(i => i.uid === u.id && i.firmId === f.id && now() - i.at < 30 * DAY)) fail("Bu talabaga yaqinda taklif yuborgansiz");
   const i = { id: nid("i"), uid: u.id, firmId: f.id, msg: str(x.msg, 1000, 10, "Taklif matni"), by: fullName(a), contact: a.email, at: now() }; S.pinv[i.id] = i;
   ev(u, "invite", `${f.n} iste'dodlar bazasi orqali taklif yubordi`, "#/xabarlar", 60); note(u.id, `${f.n} taklif yubordi: «${i.msg.slice(0, 160)}». Aloqa: ${a.email}`, "#/xabarlar");
   return { ok: true }; } },
  // jobs
  // ---------- knowledge section and external certificates ----------
  creds: { r: P, fn: a => { const progs = Object.values(S.programs).filter(p => p.status === "published" && listed(a, S.firms[p.firmId]) && reqsOf(p).length), ads = Object.values(S.ads).filter(x => x.active);
   return { list: CREDS.map(c => ({ ...c, progs: progs.filter(p => reqsOf(p).includes(c.id)).map(p => ({ id: p.id, t: p.t, firm: S.firms[p.firmId].n, demo: !!S.firms[p.firmId].demo })), ads: ads.filter(x => (x.creds || []).includes(c.id)).map(adPub), st: a && a.role === "student" ? credSt(a.id, c.id) : null })), ads: ads.map(adPub) }; } },
  myCreds: { r: ["student"], fn: a => xcOf(a.id).slice().sort((p, q) => q.at - p.at).map(x => xcPub(x, true)) },
  credAdd: { r: ["student"], w: 1, fn: (a, x) => { const c = credOf(x.cred); if (!c) fail("Sertifikat turini tanlang");
   if (xcOf(a.id).some(y => y.cred === c.id && y.status !== "rad")) fail("Bu sertifikat allaqachon qo'shilgan");
   if (xcOf(a.id).length >= 30) fail("Sertifikatlar soni chegarasiga yetdingiz");
   const num = str(x.num, 60), link = str(x.link, 400); if (!num && !link) fail("Sertifikat raqami yoki tekshirish havolasini yozing");
   if (link && !hostOf(link)) fail("Havola https:// bilan boshlansin");
   let img = ""; if (x.img) { img = String(x.img); if (img.length > 160e3 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(img)) fail("Rasm juda katta yoki formati noto'g'ri"); }
   const it = { id: nid("xc"), uid: a.id, cred: c.id, num, link, qr: !!x.qr && !!link, img, status: "pending", at: now(), note: "" }; it.auto = autoCheck(c, it);
   S.xc[it.id] = it; noteRole("admin", `Sertifikat tekshiruvi: ${fullName(a)}, ${c.n}`, "#/admin/sertifikatlar");
   return xcPub(it, true); } },
  credDel: { r: ["student"], w: 1, fn: (a, x) => { const it = S.xc[x.id]; if (!it || it.uid !== a.id) fail("Topilmadi", 404); delete S.xc[x.id]; return { ok: true }; } },
  credQueue: { r: ["admin"], fn: (a, x) => Object.values(S.xc).filter(y => x.all ? y.status !== "pending" : y.status === "pending").sort((p, q) => x.all ? (q.decided || q.at) - (p.decided || p.at) : p.at - q.at).slice(0, 300).map(y => ({ ...xcPub(y, true), student: card(user(y.uid), false) })) },
  credDecide: { r: ["admin"], w: 1, fn: (a, x) => { const it = S.xc[x.id]; if (!it) fail("Topilmadi", 404); if (it.status !== "pending") fail("Bu sertifikat allaqachon ko'rib chiqilgan");
   const why = str(x.note, 400); if (!x.ok && why.length < 5) fail("Rad etish sababini yozing"); const c = credOf(it.cred) || { n: it.cred };
   Object.assign(it, { status: x.ok ? "ok" : "rad", note: why, by: a.id, decided: now() });
   note(it.uid, x.ok ? `${c.n} sertifikatingiz tasdiqlandi` : `${c.n} sertifikati tasdiqlanmadi: ${why}`, "#/sertifikatlarim"); return xcPub(it, true); } },
  adsAdmin: { r: ["admin"], fn: () => Object.values(S.ads).sort((p, q) => q.at - p.at).map(x => ({ ...adPub(x), active: !!x.active })) },
  adSave: { r: ["admin"], w: 1, fn: (a, x) => { const old = x.id ? S.ads[x.id] : null; if (x.id && !old) fail("Topilmadi", 404);
   const creds = [...new Set((Array.isArray(x.creds) ? x.creds : []).filter(credOf))].slice(0, 8); if (!creds.length) fail("Kamida bitta sertifikatni belgilang");
   const url = str(x.url, 300); if (url && !hostOf(url)) fail("Havola https:// bilan boshlansin");
   const ad = old || { id: nid("ad"), at: now() }; Object.assign(ad, { n: str(x.n, 80, 2, "Markaz nomi"), city: str(x.city, 60), text: str(x.text, 300, 10, "E'lon matni"), url, creds, active: x.active !== false, sample: false }); S.ads[ad.id] = ad; return { ...adPub(ad), active: ad.active }; } },
  adDel: { r: ["admin"], w: 1, fn: (a, x) => { if (!S.ads[x.id]) fail("Topilmadi", 404); delete S.ads[x.id]; return { ok: true }; } },
  jobs: { r: P, fn: a => Object.values(S.jobs).filter(liveJob).sort((x, y) => y.created - x.created).map(j => jobPub(j, a && a.role === "student" ? a.id : null)) },
  job: { r: P, fn: (a, x) => { const j = S.jobs[x.id]; if (!j || (!liveJob(j) && !(a && (a.role === "admin" || a.firmId === j.firmId)))) fail("Vakansiya topilmadi yoki yopilgan", 404);
   const out = jobPub(j, a && a.role === "student" ? a.id : null); if (a && a.role === "student") { const m = Object.values(S.apps).find(p => p.jobId === j.id && p.uid === a.id); out.mine = m ? { id: m.id, status: m.status, at: m.at } : null; } return out; } },
  jobApply: { r: ["student"], w: 1, fn: (a, x) => { const j = S.jobs[x.id]; if (!j || !liveJob(j)) fail("Vakansiya topilmadi yoki yopilgan", 404); if (j.src !== "firm") fail("Bu vakansiyaga ariza manba saytida beriladi");
   if (Object.values(S.apps).some(p => p.jobId === j.id && p.uid === a.id)) fail("Bu vakansiyaga ariza yuborgansiz");
   const ap = { id: nid("a"), jobId: j.id, firmId: j.firmId, uid: a.id, note: str(x.note, 1000), at: now(), status: "yangi" }; S.apps[ap.id] = ap;
   ev(a, "apply", `«${j.t}» vakansiyasiga ariza yubordi`, `#/vakansiya/${j.id}`, 5);
   noteRole("firm", `Yangi ariza: ${fullName(a)}, «${j.t}»`, `#/boshqaruv/arizalar/${j.id}`, j.firmId); return { id: ap.id, status: ap.status }; } },
  myApps: { r: ["student"], fn: a => Object.values(S.apps).filter(p => p.uid === a.id).sort((x, y) => y.at - x.at).map(p => { const j = S.jobs[p.jobId]; return { id: p.id, status: p.status, at: p.at, job: j ? jobPub(j, a.id) : null }; }).filter(p => p.job) },
  firmJobs: { r: ["firm"], fn: a => Object.values(S.jobs).filter(j => j.firmId === a.firmId).sort((x, y) => y.created - x.created).map(j => { const ap = Object.values(S.apps).filter(p => p.jobId === j.id); return { ...jobPub(j), apps: ap.length, fresh: ap.filter(p => p.status === "yangi").length }; }) },
  jobGet: { r: ["firm", "admin"], fn: (a, x) => { const j = S.jobs[x.id]; if (!j || (a.role === "firm" && j.firmId !== a.firmId)) fail("Vakansiya topilmadi", 404); return { ...j }; } },
  jobSave: { r: ["firm"], w: 1, fn: (a, x) => { const old = x.id ? S.jobs[x.id] : null; if (x.id && (!old || old.firmId !== a.firmId)) fail("Vakansiya topilmadi", 404);
   const d = cleanJob(x, false); const pid = x.programId ? String(x.programId) : ""; if (pid && (!S.programs[pid] || S.programs[pid].firmId !== a.firmId)) fail("Tayyorlov dasturi firmangizniki bo'lishi kerak");
   const j = old || { id: nid("j"), src: "firm", firmId: a.firmId, created: now(), status: "open" }; Object.assign(j, d, { programId: pid || null, updated: now() }); S.jobs[j.id] = j; return { id: j.id }; } },
  jobToggle: { r: ["firm", "admin"], w: 1, fn: (a, x) => { const j = S.jobs[x.id]; if (!j || (a.role === "firm" && j.firmId !== a.firmId)) fail("Vakansiya topilmadi", 404); j.status = j.status === "open" ? "closed" : "open"; return { status: j.status }; } },
  jobApps: { r: ["firm"], fn: (a, x) => { const j = S.jobs[x.id]; if (!j || j.firmId !== a.firmId) fail("Vakansiya topilmadi", 404);
   const list = Object.values(S.apps).filter(p => p.jobId === j.id).map(p => appView(p, false)); // applying shares contact details with that employer
   const rank = v => (v.prep && v.prep.mine && v.prep.mine.status === "done" ? 1000 + (v.prep.mine.avg || 0) : v.prep && v.prep.mine ? 500 : 0);
   return { job: jobPub(j), apps: list.sort((p, q) => rank(q) - rank(p) || p.at - q.at) }; } },
  appSet: { r: ["firm"], w: 1, fn: (a, x) => { const p = S.apps[x.id]; if (!p || p.firmId !== a.firmId) fail("Ariza topilmadi", 404); const st = oneOf(x.status, AST.slice(1), "Holat"), j = S.jobs[p.jobId], u = user(p.uid), was = p.status, org = orgOf(j);
   p.status = st; p.by = fullName(a); p.upd = now();
   if (u && st !== was) { const msg = { korildi: `${org}: «${j.t}» bo'yicha arizangiz ko'rib chiqildi`, suhbat: `${org} sizni «${j.t}» lavozimi bo'yicha suhbatga chaqirdi. Aloqa: ${a.email}`, rad: `«${j.t}» bo'yicha arizangiz bu safar qabul qilinmadi`, qabul: `Tabriklaymiz! ${org} sizni «${j.t}» lavozimiga qabul qildi` }[st];
    note(u.id, msg, `#/vakansiya/${j.id}`); if (st === "suhbat" && was !== "qabul") ev(u, "invite", `${org} suhbatga chaqirdi: «${j.t}»`, `#/vakansiya/${j.id}`, 100); if (st === "qabul") ev(u, "hired", `Ishga qabul qilindi: «${j.t}»`, `#/vakansiya/${j.id}`, 150); }
   return { status: p.status }; } },
  extSave: { r: ["admin"], w: 1, fn: (a, x) => { const old = x.id ? S.jobs[x.id] : null; if (x.id && (!old || old.src === "firm")) fail("Vakansiya topilmadi", 404);
   const d = cleanJob(x, true); const pid = x.programId ? String(x.programId) : ""; if (pid && !S.programs[pid]) fail("Tayyorlov dasturi topilmadi");
   const j = old || { id: nid("j"), src: "tashqi", firmId: null, created: now(), status: "open" }; Object.assign(j, d, { programId: pid || null, updated: now() }); S.jobs[j.id] = j; return { id: j.id }; } },
  jobsAdmin: { r: ["admin"], fn: () => Object.values(S.jobs).sort((x, y) => y.created - x.created).map(j => ({ ...jobPub(j), apps: Object.values(S.apps).filter(p => p.jobId === j.id).length })) }
 };

 async function call(token, method, args) {
  const m = Object.prototype.hasOwnProperty.call(API, method) ? API[method] : null; if (!m) fail("Noma'lum amal", 404);
  const actor = auth(token);
  if (m.r !== null && !actor) fail("Avval tizimga kiring", 401);
  if (Array.isArray(m.r) && !m.r.includes(actor.role)) fail("Bu amal uchun ruxsat yo'q", 403);
  const a2 = args && typeof args === "object" ? args : {};
  let out;
  if (m.w) out = await m.fn(actor, a2, token);
  else { const keep = S; S = R; try { out = m.fn(actor, a2, token); } finally { S = keep; } if (out && typeof out.then === "function") out = await out; }
  if (m.w || dirty.size) save();
  return out;
 }

 // ---------- AI check of written Pro answers: the server calls these when an AI key is set (never in the browser) ----------
 // Only answers that can still change the outcome are sent; after 3 failed tries an answer stays in the human grading queue.
 const aiPending = max => { const out = [];
  for (const x of Object.values(R.exams)) { if (x.lvl !== "pro" || !x.tasks || !waiting(x)) continue; const r = R.rounds[x.round]; if (!r || r.status === "announced") continue;
   x.tasks.forEach((t, i) => { if (t.k !== "text" || (x.g && x.g[i]) || x.sc[i] != null || ((x.aiTry || {})[i] || 0) >= 3) return;
    out.push({ id: x.id, i, field: fieldN(x.field), sit: t.sit || x.sit || "", p: t.p, rub: t.rub || "", min: t.min || 0, ans: x.ans.v[i] }); });
   if (out.length >= max) break; }
  return out.slice(0, max); };
 const aiSet = (id, i, res) => { const x = S.exams[id]; if (!x || x.result || !x.tasks || !x.tasks[i] || x.tasks[i].k !== "text" || (x.g && x.g[i])) return false;
  if (res && Number.isFinite(res.sc)) { if (!x.g) x.g = {}; x.g[i] = { sc: clamp(res.sc, 0, 100), comment: str(res.comment, 1500), by: "AI", ai: true, model: str(res.model, 60), at: now() }; }
  else { if (!x.aiTry) x.aiTry = {}; x.aiTry[i] = ((x.aiTry || {})[i] || 0) + 1; }
  save(); return true; };

 // ---------- sample data: fictional partner firms, demo accounts, a student with some history ----------
 function seedJobs() {
  (D.SEED_JOBS || []).forEach((dj, n) => { const id = "x_" + (n + 1); if (S.jobs[id]) return;
   S.jobs[id] = { id, src: "tashqi", source: "hh.uz", firmId: null, org: dj.org, t: dj.t, orig: dj.orig || "", kind: dj.kind, format: dj.format, field: dj.field, region: dj.region || "Toshkent shahri", pay: dj.pay || "", about: dj.about, reqs: [], programId: dj.prog && S.programs[dj.prog] ? dj.prog : null, url: dj.url, collected: "2026-12-17", deadline: "", status: "open", created: now() - (n + 1) * 3600e3 }; });
 }
 // sample Pro and Advanced programs and open admission rounds (only where the sample firms exist)
 function seedTiers() {
  if (!S.firms.f_bank || !S.firms.f_bank.demo) return;
  for (const tp of D.TIER_PROGS || []) { const f = S.firms[tp.firm]; if (!f || S.programs[tp.id]) continue;
   S.programs[tp.id] = { id: tp.id, firmId: f.id, t: tp.t, field: f.fields[0], lvl: tp.lvl, weeks: 2, seats: tp.seats, min: tp.min, about: tp.about, skills: tp.skills, reqs: tp.reqs || [], auto: true, status: "published", tasks: tp.tasks.map(t => ({ mat: [], ...t })), created: now() - 20 * DAY, updated: now() - 20 * DAY }; }
  const dl = now() + 60 * DAY;
  for (const f of fieldIds) if (!Object.values(S.rounds).some(r => r.field === f && r.lvl === "pro")) S.rounds["r_" + f + "_pro"] = { id: "r_" + f + "_pro", field: f, lvl: "pro", deadline: dl, seats: null, status: "open", created: now() };
  for (const f of ["bank", "it"]) if (!Object.values(S.rounds).some(r => r.field === f && r.lvl === "advanced")) S.rounds["r_" + f + "_adv"] = { id: "r_" + f + "_adv", field: f, lvl: "advanced", deadline: dl, seats: 5, status: "open", created: now() };
 }
 // sample advertising slots and a few external certificates (only where the sample firms exist)
 function seedCreds() {
  if (!S.firms.f_bank || !S.firms.f_bank.demo) return;
  const pa = S.programs.p_bank_adv; if (pa && !pa.reqs) pa.reqs = ["acca_bt", "acca_ma"];
  if (!Object.keys(S.ads).length) for (const ad of D.ADS_DEMO || []) S.ads[ad.id] = { ...ad, active: true, sample: true, at: now() };
  if (Object.keys(S.xc).length) return;
  const by = em => user(S.emails[em]);
  const add = (u, cred, num, link, qr, status, days) => { if (!u) return; const it = { id: nid("xc"), uid: u.id, cred, num, link, qr, img: "", status, at: now() - days * DAY, note: "" }; it.auto = autoCheck(credOf(cred), it); if (status !== "pending") it.decided = it.at + DAY; S.xc[it.id] = it; };
  add(by("talaba@bilga.demo"), "acca_bt", "ACCA 2918374", "", false, "ok", 9);
  add(by("sardor@bilga.demo"), "acca_bt", "ACCA 3047719", "https://www.accaglobal.com/", true, "pending", 1);
  add(by("nilufar@bilga.demo"), "ielts", "TRF 26UZ0000000", "", false, "pending", 2);
 }
 // older stores: drop the made-up sample vacancies (and applications to them), add the real ones once; then levels
 function upgrade() { const v = S.v || 1; if (v >= 7) return;
  if (v < 3) { for (const [k, j] of Object.entries(S.jobs)) if (j.demo) { delete S.jobs[k]; for (const [q, p] of Object.entries(S.apps)) if (p.jobId === k) delete S.apps[q]; } seedJobs(); }
  if (v < 4) for (const j of Object.values(S.jobs)) if (j.src !== "firm") j.pay = "";
  if (v < 5) { seedTiers(); for (const c of Object.values(S.certs)) { if (!c.lvl) c.lvl = certLvl(c); if (!c.field) c.field = certField(c); } }
  if (v < 6) seedCreds();
  if (v < 7) { if (!R.xtasks) S.xtasks = {};
   for (const ex of Object.values(S.exams)) { if (ex.lvl !== "pro" || ex.tasks) continue; const ts = genTasks(ex), n = ts.length - 1; ex.tasks = ts; ex.sit = variant(ex).sit; ex.src = "gen";
    if (ex.ans) { const txt = ex.ans.txt || ""; ex.ans = { v: [...(ex.ans.n || []), txt] }; ex.sc = [...(ex.ok || []).map(b => b ? 100 : 0), txt ? null : 0]; ex.g = ex.expl ? { [n]: ex.expl } : {}; } } }
  S.v = 7; save(); }
 async function seedDemo(opts) {
  R = fresh(); S = track(R); dirty.add("*");
  const mk = async (role, em, ism, fam, extra, pw) => { const u = { id: nid("u"), role, email: em, ism, fam, created: now() - 30 * DAY, ev: [], ...extra }; await setPass(u, pw || opts.pass); S.users[u.id] = u; S.emails[em] = u.id; return u; };
  if (opts.admin) await mk("admin", opts.admin, "Platforma", "administratori", {}, opts.adminPass);
  if (!opts.firms) { seedJobs(); save(); return; }
  for (const df of D.DEMO_FIRMS) {
   const f = { id: df.id, n: df.n, fields: df.fields, region: df.region, kind: df.kind, size: df.size, about: df.about, color: df.color, active: true, demo: true, contract: { no: "Namuna", date: "2026-12-01", until: "2027-12-01" }, codes: [{ code: "BLG-" + df.id.slice(2, 6).toUpperCase() + "-DEMO", used: false, at: now() }], created: now() - 40 * DAY };
   S.firms[f.id] = f;
   const cs = D.CASES.find(c => c.id === df.case), pg = df.prog;
   const tasks = [{ week: 1, ...D.MOTIV }, ...cs.tasks.map(t => ({ week: 2, ...t })), { week: 3, t: pg.fin.t, brief: pg.fin.brief, mat: [], q: { k: "text", p: "Loyiha matni", min: 250, model: pg.fin.model, rub: pg.fin.rub } }];
   S.programs["p_" + df.id.slice(2)] = { id: "p_" + df.id.slice(2), firmId: f.id, t: pg.t, field: df.fields[0], weeks: 3, seats: pg.seats, min: pg.min, about: pg.about, skills: pg.skills, auto: true, status: "published", tasks, created: now() - 35 * DAY, updated: now() - 35 * DAY };
   await mk("firm", df.id.slice(2) + "@bilga.demo", "Mentor", df.n.split(" ")[0], { firmId: f.id, pos: "Amaliyot rahbari" });
  }
  seedJobs(); seedTiers();
  // a sample student whose history makes the profile come alive
  const st = await mk("student", "talaba@bilga.demo", "Madina", "Karimova", { uni: "Toshkent davlat iqtisodiyot universiteti", major: "Bank ishi va audit", course: "3", region: "Toshkent shahri", interests: ["it"], phone: "", color: "#3949ab", motto: "Raqamlar ortidagi odamlarni ko'raman", visible: true, contact: true, cases: {} });
  const realNow = env.now; let t0 = realNow() - 26 * DAY; env.now = () => t0;
  try {
   ev(st, "reg", "Bilga'ga qo'shildi", "#/profil", 0);
   const tok = session(st);
   t0 += DAY; const cs = D.CASES.find(c => c.id === "kofe");
   await call(tok, "caseSubmit", { id: "kofe", i: 0, v: "66,7" }); t0 += 3600e3;
   await call(tok, "caseSubmit", { id: "kofe", i: 1, v: 0 }); t0 += 3600e3;
   await call(tok, "caseSubmit", { id: "kofe", i: 2, v: cs.tasks[2].q.model }); await call(tok, "caseRate", { id: "kofe", i: 2, rub: [1, 1, 1, 1, 0, 1] });
   t0 += 2 * DAY; const e = await call(tok, "apply", { id: "p_bank" });
   const p = S.programs.p_bank, fu = Object.values(S.users).find(u => u.firmId === "f_bank"), ftok = session(fu);
   t0 += DAY; await call(tok, "submit", { id: e.id, i: 0, v: D.MOTIV.q.model });
   t0 += DAY; await call(ftok, "review", { id: e.id, i: 0, score: 92, rub: [1, 1, 1, 1], comment: "Juda yaxshi boshlanish: motivatsiyangiz aniq, kurs ishingizdan misol keltirgansiz. Keyingi haftada hisob-kitobga e'tibor bering." });
   t0 += DAY; await call(tok, "submit", { id: e.id, i: 1, v: "19,2" }); t0 += DAY;
   await call(tok, "submit", { id: e.id, i: 2, v: 1 }); t0 += DAY;
   await call(tok, "submit", { id: e.id, i: 3, v: p.tasks[3].q.model });
   t0 += DAY; await call(ftok, "review", { id: e.id, i: 3, score: 85, rub: [1, 1, 1, 1, 0, 1], comment: "Xulosa aniq va raqamlar to'g'ri. Naqd tushum xavfini yaxshi ko'rsatgansiz, monitoringni ham aniqroq yozing." });
   t0 += DAY; await call(tok, "submit", { id: e.id, i: 4, v: p.tasks[4].q.model });
   t0 += DAY; await call(ftok, "review", { id: e.id, i: 4, score: 88, rub: p.tasks[4].q.rub.map(() => 1), comment: "Loyiha puxta: maqsad, raqamlar va xavflar aniq. Taqdimotda xulosani boshida ayting." });
   delete S.sessions[tok]; delete S.sessions[ftok];
   for (const [ism, fam, uni, good] of [["Sardor", "Aliyev", "Toshkent moliya instituti", 2], ["Nilufar", "Rashidova", "Samarqand iqtisodiyot va servis instituti", 1]]) {
    t0 = realNow() - 12 * DAY; const s2 = await mk("student", ism.toLowerCase() + "@bilga.demo", ism, fam, { uni, major: "Bank ishi va audit", course: "4", region: "Toshkent shahri", interests: [], phone: "", color: D.COLORS[2 + good], motto: "", visible: true, contact: false, cases: {} });
    const tk = session(s2), e2 = await call(tk, "apply", { id: "p_bank" }), ft = session(fu);
    for (let i = 0; i < p.tasks.length; i++) { t0 += DAY / 2; const q = p.tasks[i].q; await call(tk, "submit", { id: e2.id, i, v: q.k === "num" ? String(q.a) : q.k === "choice" ? q.o.findIndex(o => o.ok) : q.model }); if (q.k === "text") await call(ft, "review", { id: e2.id, i, score: 70 + good * 10, rub: q.rub.map(() => 1), comment: "Yaxshi ish." }); }
    t0 += DAY; const x2 = await call(tk, "examStart", { round: "r_bank_pro", pledge: true }), ex = S.exams[x2.id], vq = variant(ex).q;
    t0 += 30 * 60e3; await call(tk, "examSubmit", { id: x2.id, v: [...vq.map((q, i) => i < good ? String(q.a).replace(".", ",") : "1"), `Daromad kamaysa, qarz yuki ko'tariladi. Mening hisobimda yangi to'lov bilan qarz yuki ${String(vq[0].a).replace(".", ",")}% edi; daromad kamayganda bu ko'rsatkich bank chegarasi bo'lgan 50% ga yaqinlashadi yoki undan oshadi. Shuning uchun kredit summasini kamaytirish yoki muddatini uzaytirish, qo'shimcha garov so'rash kerak. Qaror: daromad pasayishi tasdiqlansa, oylik to'lovni chegaraga mos qilib qayta hisoblayman va mijozga shu variantni taklif qilaman.`], blur: good === 1 ? 3 : 0, paste: 0 });
    delete S.sessions[tk]; delete S.sessions[ft]; }
  } finally { env.now = realNow; }
  seedCreds(); save();
 }

 return { call, seedDemo, upgrade, empty: () => Object.keys(R.users).length === 0, reload: () => { R = env.load() || fresh(); S = track(R); dirty.clear(); norm(); }, raw: () => R, keyOf: id => R.exams[id].tasks ? R.exams[id].tasks.map(t => t.k === "num" ? t.a : t.k === "choice" ? t.ok : null) : variant(R.exams[id]).q.map(q => q.a), aiPending, aiSet,
  // test helper: true if no tracking proxy leaked into the stored data
  clean: () => { const seen = new Set(), walk = o => { if (!o || typeof o !== "object" || seen.has(o)) return true; if (RAW.has(o)) return false; seen.add(o); return Object.values(o).every(walk); }; return walk(R); }, BErr };
}
if (typeof module !== "undefined") module.exports = BilgaCore;
