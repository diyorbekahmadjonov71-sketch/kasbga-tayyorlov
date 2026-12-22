// Core-only check of the level system: seed, grade, compute, announce, Pro access, talent pool, change tracking.
const BilgaCore = require("../src/core.js"), D = require("../src/data.js"), crypto = require("crypto");
let store = null, saves = 0, lastDirty = null;
const env = { data: D, demo: true, now: () => Date.now(), rnd: n => crypto.randomBytes(n).toString("hex"), hash: async (p, s) => crypto.createHash("sha256").update(s + p).digest("hex"),
 load: () => store ? JSON.parse(store) : null, save: (s, d) => { store = JSON.stringify(s); saves++; lastDirty = d; } };
const ok = (name, cond, extra) => { console.log((cond ? "✓ " : "✗ FAIL ") + name, extra === undefined ? "" : JSON.stringify(extra)); if (!cond) process.exitCode = 1; };
(async () => {
 const t0 = Date.now(); const core = BilgaCore(env); await core.seedDemo({ admin: "admin@bilga.demo", adminPass: "bilga2026", pass: "bilga2026", firms: true });
 console.log("seed ms", Date.now() - t0);
 const login = async e => (await core.call(null, "login", { email: e, pass: "bilga2026" })).token;
 const adm = await login("admin@bilga.demo"), bank = await login("bank@bilga.demo"), mad = await login("talaba@bilga.demo"), it = await login("it@bilga.demo"), agro = await login("agro@bilga.demo");
 ok("store clean after seed", core.clean());
 const rounds = await core.call(null, "rounds"); ok("open rounds", rounds.length === 12, rounds.length);
 const q = await core.call(bank, "gradeQueue"); ok("bank queue has 2 blind items", q.length === 2 && q.every(x => x.name === null), q.map(x => [x.code, x.potential]));
 ok("agro firm sees no bank exams", (await core.call(agro, "gradeQueue")).length === 0);
 const g = await core.call(bank, "examGet", { id: q[0].id }); ok("grader view hides student", !g.student && g.q.every(x => x.a != null), g.signals);
 // Madina: path and exam
 const path = await core.call(mad, "path"); const bp = path.fields.find(f => f.field === "bank"); ok("Madina eligible for bank Pro", bp.pro.eligible && bp.pro.round && !bp.advanced.eligible, bp.pro);
 let e = null; try { await core.call(mad, "apply", { id: "p_bank_pro" }); } catch (x) { e = x.message; } ok("Pro program locked", /qabulidan/.test(e || ""), e);
 try { await core.call(mad, "examStart", { round: "r_bank_pro" }); e = null; } catch (x) { e = x.message; } ok("pledge needed", /rozilik/.test(e || ""));
 const ex = await core.call(mad, "examStart", { round: "r_bank_pro", pledge: true }); ok("exam started, no answers shown", ex.q.length === 2 && ex.q.every(x => x.a === undefined) && ex.endsAt - ex.startedAt === 40 * 60e3);
 try { await core.call(mad, "examSubmit", { id: ex.id, n: ["1", "2"], txt: "qisqa" }); e = null; } catch (x) { e = x.message; } ok("short explanation refused", /300/.test(e || ""));
 const raw = core.raw().exams[ex.id];  // compute right answers the way the server would
 const sent = await core.call(mad, "examSubmit", { id: ex.id, n: ["999", "998"], txt: "x".repeat(320) }); ok("sent, still no key", sent.status === "sent" && sent.q.every(x => x.a === undefined));
 ok("Madina not in queue (cannot pass with 0 on new task)", !(await core.call(bank, "gradeQueue")).some(x => x.id === ex.id));
 try { await core.call(mad, "examStart", { round: "r_bank_pro", pledge: true }); e = null; } catch (x) { e = x.message; } ok("one attempt per round", /allaqachon/.test(e || ""));
 // grade both waiting candidates
 for (const it2 of q) await core.call(bank, "examGrade", { id: it2.id, part: "expl", score: 80, comment: "O'z raqamlaringizga tayangansiz." });
 ok("queue empty after grading", (await core.call(bank, "gradeQueue")).length === 0);
 try { await core.call(adm, "roundCompute", { id: "r_bank_pro" }); e = null; } catch (x) { e = x.message; } ok("compute needs closed round", /yoping/.test(e || ""));
 await core.call(adm, "roundClose", { id: "r_bank_pro" });
 const res = await core.call(adm, "roundCompute", { id: "r_bank_pro" }); ok("computed", res.passed === 2 && res.failed === 1, res);
 const mv = await core.call(mad, "examGet", { id: ex.id }); ok("result hidden before announce", mv.result === undefined || mv.result === null);
 const rv = await core.call(adm, "roundView", { id: "r_bank_pro" }); ok("admin sees ranking", rv.rows.length === 3 && rv.rows[0].total >= rv.rows[1].total, rv.rows.map(r => [r.name, r.total, r.result]));
 await core.call(adm, "roundAnnounce", { id: "r_bank_pro" });
 const mv2 = await core.call(mad, "examGet", { id: ex.id }); ok("Madina sees failure with tips", mv2.result === "otmadi" && mv2.feedback.tips.length > 0 && mv2.q.every(x => x.a != null), mv2.feedback.tips.map(t => t.k));
 const sard = await login("sardor@bilga.demo"); const sp = await core.call(sard, "path"); ok("Sardor admitted to Pro", sp.fields.find(f => f.field === "bank").pro.admitted);
 const ap = await core.call(sard, "apply", { id: "p_bank_pro" }); ok("Sardor joins Pro program", ap.status === "active");
 const notes = await core.call(sard, "notes"); ok("Sardor notified", /Pro bosqichiga/.test(notes[0].txt), notes[0].txt);
 // Advanced: Sardor not yet eligible (needs Pro certificate)
 ok("Advanced not yet", !sp.fields.find(f => f.field === "bank").advanced.eligible);
 // finish Pro program with model answers and a review, then Advanced exam with defence
 const prog = core.raw().programs.p_bank_pro;
 for (let i = 0; i < prog.tasks.length; i++) { const qq = prog.tasks[i].q; await core.call(sard, "submit", { id: ap.id, i, v: qq.k === "num" ? String(qq.a) : qq.k === "choice" ? qq.o.findIndex(o => o.ok) : qq.model }); if (qq.k === "text") await core.call(bank, "review", { id: ap.id, i, score: 90, rub: [1, 1, 1, 1] }); }
 const certs = (await core.call(sard, "profile")).certs; ok("Pro certificate", certs.some(c => c.lvl === "pro"), certs.map(c => c.lvl));
 let ax; try { await core.call(sard, "examStart", { round: "r_bank_adv", pledge: true, motiv: "qisqa" }); } catch (x) { e = x.message; } ok("Advanced needs motivation", /Motivatsiya/.test(e || ""));
 ax = await core.call(sard, "examStart", { round: "r_bank_adv", pledge: true, motiv: "Men bank risklarini chuqur o'rganmoqchiman. ".repeat(5), links: ["https://github.com/sardor"] });
 const key = core.keyOf(ax.id).map(String);
 await core.call(sard, "examSubmit", { id: ax.id, n: key, txt: "Reja: ".repeat(110) });
 const gq = await core.call(bank, "gradeQueue"); const ag = gq.find(x => x.id === ax.id); ok("Advanced shows name to grader, needs 3 parts", ag && ag.name && ag.need.length === 3, ag);
 ok("Advanced grader sees contact", !!(await core.call(bank, "examGet", { id: ax.id })).student.email);
 for (const [part, sc] of [["expl", 90], ["port", 80], ["def", 85]]) await core.call(bank, "examGrade", { id: ax.id, part, score: sc, comment: "ok" });
 await core.call(adm, "roundClose", { id: "r_bank_adv" }); const ar = await core.call(adm, "roundCompute", { id: "r_bank_adv" }); await core.call(adm, "roundAnnounce", { id: "r_bank_adv" });
 const av = await core.call(sard, "examGet", { id: ax.id }); ok("Advanced passed with 4 parts", av.result === "otdi" && Object.keys(av.parts).length === 4, [av.total, av.parts]);
 const mv3 = await core.call(mad, "examGet", { id: ex.id }); ok("Madina told which gate failed", mv3.feedback.gate.length === 1 && mv3.feedback.skipped.length === 1, mv3.feedback);
 // talent pool
 await core.call(sard, "updateMe", { pool: true });
 const pool = await core.call(bank, "pool", { field: "bank", lvl: "pro" }); ok("pool finds Sardor at Advanced", pool.length === 1 && pool[0].tiers[0].lvl === "advanced" && pool[0].email === null, pool.map(p => [p.ism, p.tiers[0].lvl]));
 await core.call(bank, "poolInvite", { uid: pool[0].id, msg: "Bizning risk bo'limimizda suhbatga taklif qilamiz." });
 try { await core.call(bank, "poolInvite", { uid: pool[0].id, msg: "Yana bir bor taklif qilamiz, iltimos." }); e = null; } catch (x) { e = x.message; } ok("no repeat invites", /yaqinda/.test(e || ""));
 // change tracking: one write marks only touched records
 await core.call(mad, "updateMe", { motto: "Yangi shior" }); ok("tracking: users record only", [...lastDirty].every(t => t.startsWith("users/")), [...lastDirty]);
 // external certificates: firm requirement before an Advanced programme, Bilga review, knowledge section
 const gk = await core.call(null, "creds"), gc = await core.call(null, "catalog");
 ok("guests see no sample programmes", gc.programs.length === 0 && gc.firms.length === 0 && gk.list.every(c => !c.progs.length), [gc.programs.length, gc.firms.length]);
 const kn = await core.call(mad, "creds"); const bt = kn.list.find(c => c.id === "acca_bt");
 ok("knowledge: catalog, firm requirement and sample ads", kn.list.length === 7 && bt.progs.some(p => p.id === "p_bank_adv") && bt.ads.length === 1 && kn.ads.every(a => a.sample), bt.progs);
 const pv = await core.call(mad, "program", { id: "p_bank_adv" }); ok("program shows requirement status", pv.need.length === 2 && pv.need[0].st === "ok" && pv.need[1].st === "none", pv.need);
 const sar = await login("sardor@bilga.demo"); const sq = await core.call(adm, "credQueue"); ok("admin queue: 2 pending with auto-check", sq.length === 2 && sq.some(x => x.auto && x.auto.qr && x.auto.dom === true), sq.map(x => [x.n, x.auto && x.auto.msg]));
 let ce = null; try { await core.call(mad, "credAdd", { cred: "acca_ma", link: "javascript:alert(1)" }); } catch (x) { ce = x.message; } ok("bad link refused", /https/.test(ce || ""), ce);
 const add = await core.call(mad, "credAdd", { cred: "acca_ma", num: "ACCA 2918374", link: "https://example.com/fake", qr: true }); ok("foreign domain flagged", add.status === "pending" && add.auto.dom === false, add.auto);
 ce = null; try { await core.call(mad, "credAdd", { cred: "acca_ma", num: "x" }); } catch (x) { ce = x.message; } ok("no duplicate while pending", /allaqachon/.test(ce || ""), ce);
 ce = null; try { await core.call(adm, "credDecide", { id: add.id, ok: false, note: "" }); } catch (x) { ce = x.message; } ok("reject needs a reason", /sababini/.test(ce || ""), ce);
 await core.call(adm, "credDecide", { id: add.id, ok: true }); const pv2 = await core.call(mad, "program", { id: "p_bank_adv" }); ok("approved after review", pv2.need.every(n => n.st === "ok"), pv2.need);
 const prof = await core.call(mad, "profile"); ok("profile lists approved certificates", prof.xcreds.length === 2, prof.xcreds.map(x => x.n));
 ce = null; try { await core.call(sar, "apply", { id: "p_bank_adv" }); } catch (x) { ce = x.message; } ok("apply blocked by level or requirement", /qabulidan|Firma talabi/.test(ce || ""), ce);
 const fs2 = await core.call(bank, "progGet", { id: "p_bank_adv" }); await core.call(bank, "progSave", { ...fs2, reqs: ["acca_bt", "nope", "ielts"] }); ok("firm edits requirement (unknown ids dropped)", JSON.stringify(core.raw().programs.p_bank_adv.reqs) === JSON.stringify(["acca_bt", "ielts"]), core.raw().programs.p_bank_adv.reqs);
 await core.call(adm, "adSave", { n: "Test markaz", text: "ACCA bo'yicha kurslar", url: "https://example.uz", creds: ["acca_bt"] }); ok("admin adds an ad", (await core.call(null, "creds")).ads.length === 3);
 const real = (await core.call(null, "register", { email: "real@example.uz", pass: "uzun-parol-123", ism: "Real", fam: "Talaba", uni: "TDIU", major: "Iqtisodiyot", course: "2", region: "Toshkent shahri", interests: ["bank"], consent: true })).token;
 let se = null; try { await core.call(real, "apply", { id: "p_bank" }); } catch (x) { se = x.message; } ok("real account cannot join a sample programme", /namuna/.test(se || ""), se);
 ok("real account sees an empty catalog", (await core.call(real, "catalog")).programs.length === 0 && (await core.call(real, "program", { id: "p_bank" })).sample === true);
 ok("store clean at end", core.clean());
 // reload from saved JSON keeps everything
 const before = JSON.stringify(core.raw()); core.reload(); ok("reload equal", JSON.stringify(core.raw()) === before);
 // upgrade from a v4 store
 const old = JSON.parse(store); old.v = 4; delete old.xc; delete old.ads; delete old.programs.p_bank_adv; delete old.rounds; delete old.exams; delete old.pinv; for (const k of Object.keys(old.programs)) delete old.programs[k].lvl; for (const c of Object.values(old.certs)) { delete c.lvl; delete c.field; }
 store = JSON.stringify(old); core.reload(); core.upgrade(); const up = core.raw(); ok("upgrade v4→v6", up.v === 6 && Object.keys(up.ads).length === 2 && up.programs.p_bank_adv.reqs.length === 2 && Object.keys(up.xc).length === 3 && Object.keys(up.rounds).length === 12 && up.programs.p_bank_pro && Object.values(up.certs).every(c => c.lvl && c.field));
})().catch(e => { console.error(e); process.exit(1); });
