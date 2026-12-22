// ---------- firm cabinet ----------
const firmHead = (f, title, sub) => `<section class="band fhead tight" style="--c:${esc(f.color)}"><div class="wrap"><a class="crumb" href="#/boshqaruv">${esc(f.n)}</a><h1 style="font-size:clamp(26px,3.6vw,38px)">${esc(title)}</h1>${sub ? `<p style="margin:0">${sub}</p>` : ""}</div></section>`;
const stuLine = s => `<a href="#/talaba/${esc(s.id)}"><b>${esc(s.ism)} ${esc(s.fam)}</b></a><div class="small muted">${esc(s.uni || "")}${s.major ? `, ${esc(s.major)}` : ""}${s.course ? `, ${esc(courseName(s.course))}` : ""}</div>`;

V.boshqaruv = async (sub, a, b) => { if (need("firm")) return "";
 if (sub === "nomzodlar") return firmCands();
 if (sub === "tekshiruv" && a) return firmReview(a, b);
 if (sub === "tekshiruv") return firmQueue();
 if (sub === "dastur") return firmEditor(a);
 if (sub === "ish") return firmEnr(a);
 if (sub === "firma") return firmProfile();
 if (sub === "bazasi") return firmPool();
 if (sub === "ishlar") return firmJobsView();
 if (sub === "vakansiya") return firmJobEditor(a);
 if (sub === "arizalar") return firmJobApps(a);
 const h = await api("firmHome"), f = h.firm, k = h.kpi;
 return `<section class="band fhead tight" style="--c:${esc(f.color)}"><div class="wrap"><div class="sec-h" style="margin:0"><div><h1 style="font-size:clamp(26px,3.6vw,40px)">${esc(f.n)}</h1><p style="margin:0">Shartnoma ${esc(f.contract.no)}, ${esc(f.contract.until)} gacha amal qiladi${f.active ? "" : ". Hozir faol emas"}</p></div><a class="btn" style="border-color:#fff;color:#fff" href="#/firma/${f.id}">Firma sahifasi</a></div></div></section>
 <section class="band tight"><div class="wrap">
  <div class="kpis"><div class="kpi"><b>${k.applicants}</b><span>nomzod</span></div><div class="kpi"><b>${k.active}</b><span>hozir ishlayapti</span></div><div class="kpi"><b>${k.done}</b><span>yakunlagan</span></div><div class="kpi"><b>${k.pending}</b><span>tekshirish kutmoqda</span></div><div class="kpi"><b>${k.avg != null ? k.avg + "%" : "–"}</b><span>o'rtacha natija</span></div><div class="kpi"><b>${k.invited}</b><span>suhbatga taklif qilingan</span></div></div>
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap two"><div>
  <div class="sec-h"><h2 style="margin:0">Tekshirish navbati</h2><a class="btn sm" href="#/boshqaruv/tekshiruv">Hammasi</a></div>
  ${h.queue.length ? `<div class="cases">${h.queue.slice(0, 5).map(q => `<a class="cs" href="#/boshqaruv/tekshiruv/${q.enr}/${q.i}"><div><b>${esc(q.student.ism)} ${esc(q.student.fam)}</b><p>${esc(q.task)}, «${esc(q.program)}»</p></div><span class="go">${ago(q.at)}</span></a>`).join("")}</div>` : `<div class="empty">Tekshiriladigan javob yo'q.</div>`}
  <div class="sec-h" style="margin-top:32px"><h2 style="margin:0">Dasturlar</h2><a class="btn pri sm" href="#/boshqaruv/dastur/yangi">Yangi dastur</a></div>
  ${h.programs.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Dastur</th><th>Holat</th><th>Nomzodlar</th><th>O'rinlar</th><th></th></tr></thead><tbody>${h.programs.map(p => `<tr><td><b>${esc(p.t)}</b><div class="small muted">${esc(FB(p.field).n)}, ${p.weeks} hafta${p.note ? `. Izoh: ${esc(p.note)}` : ""}</div></td><td>${stChip(p.status, 1)}</td><td>${p.applicants}</td><td>${p.left} / ${p.seats}</td><td><div class="pills"><a class="btn sm" href="#/boshqaruv/dastur/${p.id}">Tahrirlash</a>${["draft", "rejected"].includes(p.status) ? `<button class="btn sm pri" data-a="psubmit" data-id="${p.id}">Moderatsiyaga yuborish</button>` : ""}${["published", "closed"].includes(p.status) ? `<button class="btn sm" data-a="pclose" data-id="${p.id}">${p.status === "closed" ? "Qayta ochish" : "Qabulni yopish"}</button>` : ""}</div></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Hali dastur yo'q. Tayyor namuna asosida 5 daqiqada dastur tuzing.</div>`}
 </div><aside>
  <div class="panel"><h3>Ish tartibi</h3><ol class="tl small"><li>Dastur tuzasiz va moderatsiyaga yuborasiz</li><li>Administrator tekshirib e'lon qiladi</li><li>Mos talabalarga dastur tavsiya qilinadi</li><li>Yozma javoblarni baholaysiz, hisob va tanlov avtomatik</li><li>Eng yaxshilarini suhbatga taklif qilasiz</li></ol></div>
  <div class="panel"><h3>Jamoa</h3>${h.team.map(t => `<p class="small" style="margin:0 0 6px"><b>${esc(t.ism)} ${esc(t.fam)}</b>${t.pos ? `, ${esc(t.pos)}` : ""}<br><span class="muted">${esc(t.email)}</span></p>`).join("")}<p class="small muted" style="margin:8px 0 0">Yangi xodim qo'shish uchun platforma jamoasidan qo'shimcha kirish kodi so'rang.</p></div>
 </aside></div></section>`; };

let candF = "all";
const firmCands = async () => { const [h, cs] = await Promise.all([api("firmHome"), api("firmCandidates")]), f = h.firm;
 const list = cs.filter(c => candF === "all" || c.status === candF), cnt = s => cs.filter(c => c.status === s).length;
 return firmHead(f, "Nomzodlar", `${cs.length} ta ariza va ishtirokchi`) + `<section class="band tight"><div class="wrap">
  <div class="chips" role="group" aria-label="Holat bo'yicha">${[["all", "Hammasi", cs.length], ["pending", "Yangi arizalar", cnt("pending")], ["active", "Ishlayapti", cnt("active")], ["done", "Yakunlagan", cnt("done")], ["rejected", "Rad etilgan", cnt("rejected")]].map(([k, t, n]) => `<button class="chip${candF === k ? " on" : ""}" data-cf="${k}">${t} ${n}</button>`).join("")}</div>
  ${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Talaba</th><th>Dastur</th><th>Jarayon</th><th>Natija</th><th>Holat</th><th></th></tr></thead><tbody>${list.map(c => `<tr><td>${stuLine(c.student)}${c.student.email ? `<div class="small"><a href="mailto:${esc(c.student.email)}">${esc(c.student.email)}</a></div>` : ""}</td><td>${esc(c.program)}<div class="small muted">${fd(c.applied)}</div></td><td>${c.done} / ${c.total}</td><td>${c.avg != null ? `<b>${c.avg}%</b>` : "–"}</td><td>${stChip(c.status)}${c.invite ? ` <span class="st ok">Taklif yuborilgan</span>` : ""}</td>
   <td><div class="pills">${c.status === "pending" ? `<button class="btn sm ok" data-a="decide" data-ok="1" data-id="${c.id}">Qabul qilish</button><button class="btn sm" data-a="decide" data-ok="" data-id="${c.id}">Rad etish</button>` : `<a class="btn sm" href="#/boshqaruv/ish/${c.id}">Ishini ko'rish</a>`}</div></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Bu bo'limda nomzod yo'q.</div>`}
 </div></section>`; };

const firmQueue = async () => { const [h, xq] = await Promise.all([api("firmHome"), api("gradeQueue")]);
 return firmHead(h.firm, "Tekshiruv", "Yozma javoblar kelgan tartibda. Talabalar har bir bahoni va izohingizni ko'radi.") + `<section class="band tight"><div class="wrap">
  <a class="cs" href="#/baholash" style="margin-bottom:18px"><div><h3>Kirish sinovlari</h3><p>Pro va Advanced qabuliga nomzodlar ishlari: yo'nalishingiz bo'yicha, nomsiz baholanadi</p></div><span class="${xq.length ? "st pending" : "pill"}">${xq.length} ta kutmoqda</span></a>
  ${h.queue.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Talaba</th><th>Topshiriq</th><th>Yuborilgan</th><th></th></tr></thead><tbody>${h.queue.map(q => `<tr><td>${stuLine(q.student)}</td><td>${esc(q.task)}<div class="small muted">${esc(q.program)}</div></td><td>${ago(q.at)}</td><td><a class="btn sm pri" href="#/boshqaruv/tekshiruv/${q.enr}/${q.i}">Tekshirish</a></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Hamma javoblar tekshirilgan.</div>`}
 </div></section>`; };

const firmReview = async (id, i) => { const [e, h] = await Promise.all([api("enrollment", { id }), api("firmHome")]), k = +i || 0, t = e.tasks[k], a = t && t.ans;
 if (!t) return V.nf();
 const s = e.student, q = t.q, done = !a || a.st !== "pending";
 return firmHead(h.firm, "Javobni baholash", `${esc(s.ism)} ${esc(s.fam)}, «${esc(e.program.t)}»`) + `<section class="band tight"><div class="wrap play">
  <div><p class="muted small" style="margin:0 0 6px">${t.week}-hafta, ${k + 1}-topshiriq</p><h2>${esc(t.t)}</h2><p style="white-space:pre-wrap">${esc(t.brief)}</p>${(t.mat || []).map(mat).join("")}
   <h3 style="margin-top:20px">Talaba javobi</h3>${a ? `<div class="model" style="background:var(--bg);border:2px solid var(--ink)">${esc(a.v)}</div><p class="small muted">${fdt(a.at)}, ${String(a.v).length} belgi${a.ai != null && q.k === "text" ? `. Sun'iy intellekt: <b>${esc({ yoq: "foydalanmagan", goya: "g'oya va reja uchun", tahrir: "matnni tahrirlash uchun", kop: "javobning katta qismi AI bilan" }[a.ai] || "belgilanmagan")}</b>` : ""}</p>` : `<p class="muted">Javob hali yuborilmagan.</p>`}
   ${q.model ? `<details><summary class="small" style="cursor:pointer;font-weight:700">Namuna javob</summary><div class="model">${esc(q.model)}</div></details>` : ""}</div>
  <div class="panel task">${!a ? `<p>Javob yo'q.</p>` : done ? `<div class="fb ok"><b>Baholangan: ${a.sc}%</b>${a.rev ? esc(a.rev.by) + ", " + fd(a.rev.at) : ""}</div>${a.rev && a.rev.comment ? `<div class="quote" style="--c:var(--ok);margin-top:12px"><p>${esc(a.rev.comment)}</p></div>` : ""}` :
   `<form id="rev" data-id="${e.id}" data-i="${k}" novalidate><h3>Mezonlar</h3><div class="rub">${(q.rub || []).map((r, j) => `<label><input type="checkbox" data-r="${j}"><span>${esc(r)}</span></label>`).join("")}</div>
    <label style="display:block;margin-top:10px"><span class="lbl">Baho, 0–100 <span class="hint">mezonlardan avtomatik, o'zgartirish mumkin</span></span><input type="number" id="rv_sc" min="0" max="100" value="0" style="max-width:140px"></label>
    <label style="display:block;margin-top:12px"><span class="lbl">Talabaga izoh</span><textarea id="rv_c" class="sm" placeholder="Nima yaxshi chiqdi va nimani yaxshilash kerak"></textarea></label>
    <p class="err" id="er" hidden></p><div class="acts"><button class="btn pri" type="submit">Bahoni yuborish</button></div></form>`}
   <p class="small" style="margin-top:16px"><a href="#/boshqaruv/ish/${e.id}">Talabaning barcha ishlari</a></p></div>
 </div></section>`; };

const firmEnr = async id => { const [e, h] = await Promise.all([api("enrollment", { id }), api("firmHome")]), s = e.student;
 return firmHead(h.firm, `${s.ism} ${s.fam}`, `«${esc(e.program.t)}», ${ST[e.status] ? ST[e.status][0].toLowerCase() : ""}`) + `<section class="band tight"><div class="wrap two"><div>
  <div class="scroll"><table class="stack"><thead><tr><th>Topshiriq</th><th>Hafta</th><th>Javob</th><th>Natija</th></tr></thead><tbody>${e.tasks.map((t, j) => `<tr><td>${esc(t.t)}</td><td>${t.week}</td><td>${t.ans ? (t.q.k === "text" ? `<span class="small">${esc(String(t.ans.v).slice(0, 140))}${String(t.ans.v).length > 140 ? "…" : ""}</span>` : t.q.k === "choice" ? esc((t.q.o[t.ans.v] || {}).t || "") : esc(t.ans.v)) : `<span class="muted">Yuborilmagan</span>`}</td><td>${!t.ans ? "–" : t.ans.st === "pending" ? `<a class="btn sm pri" href="#/boshqaruv/tekshiruv/${e.id}/${j}">Tekshirish</a>` : `<b>${t.ans.sc}%</b>${t.q.k === "text" ? ` <a class="small" href="#/boshqaruv/tekshiruv/${e.id}/${j}">batafsil</a>` : ""}`}</td></tr>`).join("")}</tbody></table></div>
  </div><aside>
  <div class="panel">${stuLine(s)}${s.email ? `<p class="small" style="margin:6px 0 0"><a href="mailto:${esc(s.email)}">${esc(s.email)}</a>${s.phone ? `, ${esc(s.phone)}` : ""}</p>` : `<p class="small muted" style="margin:6px 0 0">Talaba aloqa ma'lumotini ochmagan. Taklif platforma orqali yetkaziladi.</p>`}
   <p style="margin:12px 0 0">${stChip(e.status)} ${e.avg != null ? `<b>${e.avg}%</b>` : ""}</p><div class="acts"><a class="btn sm" href="#/talaba/${esc(s.id)}">Profil</a></div></div>
  <div class="panel">${e.invite ? `<h3>Taklif yuborilgan</h3><p class="small" style="white-space:pre-wrap">${esc(e.invite.msg)}</p><p class="small muted" style="margin:0">${esc(e.invite.by)}, ${fd(e.invite.at)}</p>` : ["active", "done"].includes(e.status) ? `<h3>Suhbatga taklif qilish</h3><form id="inv" data-id="${e.id}" class="form" novalidate><textarea id="inv_m" class="sm" placeholder="Sana, vaqt, manzil yoki onlayn havola">Assalomu alaykum, ${esc(s.ism)}! Dasturdagi ishingiz bizga yoqdi. Sizni ${esc(h.firm.n)}ga suhbatga taklif qilamiz. Qulay vaqtingizni javob xatida yozing.</textarea><p class="err" id="er" hidden></p><button class="btn ok" type="submit">Taklif yuborish</button></form>` : `<p class="small muted" style="margin:0">Taklif faqat dastur ishtirokchisiga yuboriladi.</p>`}</div>
 </aside></div></section>`; };

const firmProfile = async () => { const h = await api("firmHome"), f = h.firm;
 return firmHead(f, "Firma profili", "Talabalar firma sahifasida va tavsiyalarda shu ma'lumotni ko'radi.") + `<section class="band tight"><div class="wrap two"><form class="form" id="fprof" novalidate>
  <label><span>Firma haqida</span><textarea id="fp_a" class="sm" style="min-height:130px">${esc(f.about)}</textarea></label>
  <div class="row2"><label><span>Viloyat</span>${regionSelect("fp_r", f.region)}</label><label><span>Hajmi</span><input type="text" id="fp_s" value="${esc(f.size)}" placeholder="Masalan, 120 xodim"></label></div>
  <div><span class="lbl">Sohalar <span class="hint">4 tagacha, tavsiyalarga ta'sir qiladi</span></span>${fieldChecks("fp_f", f.fields, 4)}</div>
  <label><span>Firma rangi</span><input type="color" id="fp_c" value="${esc(f.color)}" style="width:80px;height:44px;border:0;background:none;padding:0"></label>
  <p class="err" id="er" hidden></p><div class="acts" style="margin:0"><button class="btn pri" type="submit">Saqlash</button></div></form>
  <aside><div class="panel"><h3>Shartnoma</h3><p class="small" style="margin:0">Raqam: ${esc(f.contract.no)}<br>Sana: ${esc(f.contract.date)}<br>Amal qiladi: ${esc(f.contract.until)} gacha</p></div></aside></div></section>`; };

// ---------- program editor ----------
let ED = null;
const blankTask = (week, k) => ({ week: week || 1, t: "", brief: "", mat: [], q: k === "num" ? { k, p: "", a: "", tol: 0, unit: "", ex: "" } : k === "choice" ? { k, p: "", o: [{ t: "", ok: true, w: "" }, { t: "", ok: false, w: "" }], ex: "" } : { k: "text", p: "", min: 200, model: "", rub: [""] } });
const fromTemplate = (field, firm) => { const cs = CASES.find(c => c.f === field) || CASES[0];
 return [{ week: 1, ...JSON.parse(JSON.stringify(MOTIV)) }, ...cs.tasks.map(t => ({ week: 2, ...JSON.parse(JSON.stringify(t)) })),
  { week: 3, t: "Mustaqil loyiha", brief: `${firm.n} faoliyatidagi bitta real muammoni tanlang va uni hal qilish taklifini yozing: muammo, raqamlar bilan asos, yechim, xarajat va xavf.`, mat: [], q: { k: "text", p: "Loyiha matni", min: 300, model: "", rub: ["Muammo aniq va firmaga tegishli", "Raqamlar bilan asoslangan", "Yechim amalga oshiriladigan", "Xarajat va xavf ko'rsatilgan"] } }]; };
const matEd = (m, ti, mi) => m.k === "table" ? `<div class="panel" style="padding:12px"><div class="sec-h" style="margin:0 0 8px"><b>Jadval</b><button type="button" class="btn sm" data-a="mdel" data-ti="${ti}" data-mi="${mi}">Olib tashlash</button></div><input type="text" data-m="cap" placeholder="Sarlavha" value="${esc(m.cap || "")}"><textarea class="sm" data-m="grid" style="margin-top:8px;font-family:ui-monospace,monospace" placeholder="Birinchi qator ustun nomlari. Kataklarni ; bilan ajrating">${esc([m.h, ...(m.r || [])].map(r => (r || []).join("; ")).join("\n"))}</textarea></div>`
 : m.k === "text" ? `<div class="panel" style="padding:12px"><div class="sec-h" style="margin:0 0 8px"><b>Hujjat matni</b><button type="button" class="btn sm" data-a="mdel" data-ti="${ti}" data-mi="${mi}">Olib tashlash</button></div><input type="text" data-m="cap" placeholder="Sarlavha" value="${esc(m.cap || "")}"><textarea class="sm" data-m="x" style="margin-top:8px">${esc(m.x || "")}</textarea></div>`
 : `<div class="panel" style="padding:12px"><div class="sec-h" style="margin:0 0 8px"><b>${m.k === "log" ? "Jurnal" : "Bandlar ro'yxati"}</b><button type="button" class="btn sm" data-a="mdel" data-ti="${ti}" data-mi="${mi}">Olib tashlash</button></div><input type="text" data-m="cap" placeholder="Sarlavha" value="${esc(m.cap || "")}"><textarea class="sm" data-m="l" style="margin-top:8px" placeholder="Har bir qator alohida">${esc((m.l || []).join("\n"))}</textarea></div>`;
const taskEd = (t, i, n, locked) => { const q = t.q;
 return `<fieldset class="tk" data-ti="${i}"${locked ? " disabled" : ""}><legend>${i + 1}-topshiriq</legend>
  <div class="row3"><label><span class="lbl">Hafta</span><input type="number" data-f="week" min="1" max="12" value="${t.week}"></label><label style="grid-column:span 2"><span class="lbl">Turi</span><select data-f="qk"><option value="num"${q.k === "num" ? " selected" : ""}>Hisob: javob son</option><option value="choice"${q.k === "choice" ? " selected" : ""}>Qaror: variant tanlash</option><option value="text"${q.k === "text" ? " selected" : ""}>Yozma ish: mentor baholaydi</option></select></label></div>
  <label><span class="lbl">Nomi</span><input type="text" data-f="t" value="${esc(t.t)}" placeholder="Masalan, Kredit yukini hisoblang"></label>
  <label><span class="lbl">Shart</span><textarea class="sm" data-f="brief" placeholder="Vaziyat va nima qilish kerakligi">${esc(t.brief)}</textarea></label>
  <div><span class="lbl">Materiallar</span><div style="display:grid;gap:10px" data-mats>${(t.mat || []).map((m, mi) => `<div data-mi="${mi}" data-mk="${m.k}">${matEd(m, i, mi)}</div>`).join("")}</div>
   <div class="pills" style="margin-top:8px"><button type="button" class="btn sm" data-a="madd" data-k="table" data-ti="${i}">Jadval qo'shish</button><button type="button" class="btn sm" data-a="madd" data-k="text" data-ti="${i}">Hujjat matni qo'shish</button></div></div>
  <label><span class="lbl">Savol</span><input type="text" data-f="qp" value="${esc(q.p)}"></label>
  ${q.k === "num" ? `<div class="row3"><label><span class="lbl">To'g'ri javob</span><input type="text" inputmode="decimal" data-f="a" value="${esc(q.a)}"></label><label><span class="lbl">Ruxsat etilgan xato</span><input type="text" inputmode="decimal" data-f="tol" value="${esc(q.tol || 0)}"></label><label><span class="lbl">Birlik</span><input type="text" data-f="unit" value="${esc(q.unit || "")}" placeholder="mln so'm, %"></label></div><label><span class="lbl">Yechim izohi <span class="hint">javobdan keyin ko'rinadi</span></span><textarea class="sm" data-f="ex">${esc(q.ex || "")}</textarea></label>`
  : q.k === "choice" ? `<div><span class="lbl">Variantlar <span class="hint">to'g'risini belgilang; izoh javobdan keyin ko'rinadi</span></span><div class="opts">${q.o.map((o, j) => `<div class="optrow" data-oi="${j}"><input type="radio" name="ok${i}" value="${j}"${o.ok ? " checked" : ""} aria-label="To'g'ri variant"><input type="text" data-o="t" value="${esc(o.t)}" placeholder="Variant matni"><input type="text" class="w" data-o="w" value="${esc(o.w || "")}" placeholder="Nega to'g'ri yoki noto'g'ri"><button type="button" class="btn sm" data-a="odel" data-ti="${i}" data-oi="${j}" aria-label="Variantni o'chirish">×</button></div>`).join("")}</div><button type="button" class="btn sm" style="margin-top:8px" data-a="oadd" data-ti="${i}">Variant qo'shish</button></div>`
  : `<div class="row3"><label><span class="lbl">Kamida belgi</span><input type="number" data-f="min" min="50" max="3000" value="${q.min || 200}"></label></div><label><span class="lbl">Baholash mezonlari <span class="hint">har qatorda bittadan</span></span><textarea class="sm" data-f="rub">${esc((q.rub || []).join("\n"))}</textarea></label><label><span class="lbl">Namuna javob <span class="hint">mentor uchun, talabaga baholangandan keyin ko'rinadi</span></span><textarea class="sm" data-f="model">${esc(q.model || "")}</textarea></label>`}
  <div class="bar2"><button type="button" class="btn sm" data-a="tup" data-ti="${i}"${i === 0 ? " disabled" : ""}>Yuqoriga</button><button type="button" class="btn sm" data-a="tdown" data-ti="${i}"${i === n - 1 ? " disabled" : ""}>Pastga</button><button type="button" class="btn sm bad" data-a="tdel" data-ti="${i}">O'chirish</button></div>
 </fieldset>`; };
const collectEd = () => { if (!ED || !document.getElementById("ed")) return;
 const g = id => (document.getElementById(id) || {}).value;
 Object.assign(ED, { t: g("e_t"), field: g("e_f"), weeks: g("e_w"), seats: g("e_s"), min: g("e_m"), about: g("e_a"), skills: g("e_sk").split(",").map(s => s.trim()).filter(Boolean), auto: document.getElementById("e_auto").checked, lvl: g("e_lv") || ED.lvl || "explorer", reqs: [...document.querySelectorAll("#e_req input:checked")].map(i => i.value) });
 if (ED.locked) return;
 ED.tasks = [...app.querySelectorAll("fieldset.tk")].map((fs, i) => { const f = k => { const e = fs.querySelector(`[data-f=${k}]`); return e ? e.value : ""; }, k = f("qk"), old = ED.tasks[i] || blankTask();
  const t = { week: +f("week") || 1, t: f("t").trim(), brief: f("brief").trim(), mat: [...fs.querySelectorAll("[data-mats]>[data-mi]")].map(d => { const k2 = d.dataset.mk, v = s => (d.querySelector(`[data-m=${s}]`) || {}).value || "";
   if (k2 === "table") { const rows = v("grid").split("\n").map(r => r.split(";").map(x => x.trim())).filter(r => r.some(Boolean)); return { k: "table", cap: v("cap"), h: rows[0] || [], r: rows.slice(1) }; }
   if (k2 === "text") return { k: "text", cap: v("cap"), x: v("x") };
   return { k: k2, cap: v("cap"), l: v("l").split("\n").map(x => x.trim()).filter(Boolean) }; }), q: { k, p: f("qp").trim() } };
  if (k !== old.q.k) { Object.assign(t.q, blankTask(1, k).q, { p: t.q.p }); return t; }
  if (k === "num") Object.assign(t.q, { a: f("a").replace(",", "."), tol: f("tol").replace(",", "."), unit: f("unit").trim(), ex: f("ex").trim() });
  if (k === "choice") { const ok = fs.querySelector(`input[name=ok${i}]:checked`); t.q.o = [...fs.querySelectorAll(".optrow")].map((r, j) => ({ t: r.querySelector("[data-o=t]").value.trim(), w: r.querySelector("[data-o=w]").value.trim(), ok: ok ? +ok.value === j : j === 0 })); t.q.ex = old.q.ex || ""; }
  if (k === "text") Object.assign(t.q, { min: +f("min") || 200, rub: f("rub").split("\n").map(x => x.trim()).filter(Boolean), model: f("model").trim() });
  return t; });
};
const firmEditor = async id => { const h = await api("firmHome"), f = h.firm;
 if (!ED || ED._for !== (id || "yangi")) {
  if (id && id !== "yangi") { const p = await api("progGet", { id }); ED = { ...p, _for: id }; }
  else ED = { _for: "yangi", t: "", field: f.fields[0], lvl: "explorer", weeks: 3, seats: 10, min: 1, about: "", skills: [], auto: true, tasks: [] };
 }
 const e = ED, locked = !!e.locked;
 return firmHead(f, e.id ? "Dasturni tahrirlash" : "Yangi dastur", e.id ? `${stChip(e.status, 1)}${e.note ? ` Administrator izohi: ${esc(e.note)}` : ""}` : "Saqlangach, moderatsiyaga yuboring: administrator tekshirib e'lon qiladi.") + `<section class="band tight"><div class="wrap">
  <form class="form wide" id="ed" novalidate>
   ${locked ? `<div class="note">Dasturga talabalar yozilgan: topshiriqlarni o'zgartirib bo'lmaydi, faqat tavsif, o'rinlar soni va qabul tartibi o'zgaradi. Yangi topshiriqlar uchun yangi dastur tuzing.</div>` : e.status === "published" ? `<div class="note">E'lon qilingan dasturni saqlasangiz, u qayta moderatsiyaga tushadi.</div>` : ""}
   <div class="two wide1"><div style="display:grid;gap:14px">
    <label><span>Dastur nomi</span><input type="text" id="e_t" value="${esc(e.t)}" placeholder="Masalan, Kredit tahlilchisi amaliyoti"${locked ? " disabled" : ""}></label>
    <label><span>Tavsif <span class="hint">talaba nimani o'rganadi, qanday ishlaydi</span></span><textarea id="e_a" class="sm" style="min-height:120px">${esc(e.about)}</textarea></label>
    <label><span>Ko'nikmalar <span class="hint">vergul bilan, 6 tagacha</span></span><input type="text" id="e_sk" value="${esc((e.skills || []).join(", "))}"></label></div>
   <div style="display:grid;gap:14px;align-content:start">
    <div class="row2"><label><span>Soha</span>${fieldSelect("e_f", e.field).replace("<select", locked ? "<select disabled" : "<select")}</label><label><span>Bosqich</span><select id="e_lv"${locked ? " disabled" : ""}>${TIERS.map(t => `<option value="${t.id}"${(e.lvl || "explorer") === t.id ? " selected" : ""}>${esc(t.n)}</option>`).join("")}</select></label></div>
    <p class="small muted" style="margin:-6px 0 0">Pro va Advanced dasturlariga faqat shu yo'nalishda Bilga qabulidan o'tgan talabalar yoziladi.</p>
    <fieldset class="xcf" id="e_req"${(e.lvl || "explorer") === "advanced" ? "" : " hidden"}><legend>Firma talabi <span class="hint">Advanced'ga ariza berishdan oldin tasdiqlangan bo'lishi kerak, ixtiyoriy</span></legend>${CREDS.map(c => `<label class="chk"><input type="checkbox" value="${c.id}"${(e.reqs || []).includes(c.id) ? " checked" : ""}><span>${esc(c.n)}</span></label>`).join("")}<a class="small" href="#/bilim" target="_blank" rel="noopener">Sertifikatlar haqida</a></fieldset>
    <div class="row3"><label><span>Hafta</span><input type="number" id="e_w" min="1" max="12" value="${e.weeks}"${locked ? " disabled" : ""}></label><label><span>O'rinlar</span><input type="number" id="e_s" min="1" max="500" value="${e.seats}"></label><label><span>Kursdan</span><input type="number" id="e_m" min="1" max="5" value="${e.min}"${locked ? " disabled" : ""}></label></div>
    <label class="chk"><input type="checkbox" id="e_auto"${e.auto ? " checked" : ""}><span>Avtomatik qabul: talaba yozilishi bilan boshlaydi. Belgilanmasa, har bir arizani o'zingiz tasdiqlaysiz</span></label>
   </div></div>
   <div class="sec-h" style="margin:14px 0 0"><h2 style="margin:0">Topshiriqlar <span class="muted" style="font-size:.6em">${e.tasks.length}</span></h2>${locked ? "" : `<div class="pills"><button type="button" class="btn sm" data-a="tpl">Namuna asosida to'ldirish</button><button type="button" class="btn sm pri" data-a="tadd">Topshiriq qo'shish</button></div>`}</div>
   <div>${e.tasks.map((t, i) => taskEd(t, i, e.tasks.length, locked)).join("") || `<div class="empty">Topshiriq yo'q. «Namuna asosida to'ldirish» tanlangan soha bo'yicha 3 haftalik tayyor reja qo'yadi: tanishuv xati, soha keysi va mustaqil loyiha. Keyin o'zingizga moslab o'zgartirasiz.</div>`}</div>
   <p class="err" id="er" hidden></p>
   <div class="acts"><button class="btn pri" type="submit">Saqlash</button>${e.id ? `<a class="btn" href="#/dastur/${e.id}">Sahifasini ko'rish</a>` : ""}<a class="btn" href="#/boshqaruv">Bekor qilish</a></div>
  </form></div></section>`; };

// ---------- vacancies ----------
const firmJobsView = async () => { const [h, js] = await Promise.all([api("firmHome"), api("firmJobs")]);
 return firmHead(h.firm, "Vakansiyalar", "Ish va stajirovka e'lonlari. Talabalar ariza bilan birga profilini va dastur natijasini yuboradi.") + `<section class="band tight"><div class="wrap">
  <div class="sec-h"><p class="muted" style="margin:0">Vakansiyani dasturingizga bog'lang: shu dasturni tugatganlar arizalar ro'yxatida birinchi turadi.</p><a class="btn pri" href="#/boshqaruv/vakansiya/yangi">Yangi vakansiya</a></div>
  ${js.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Lavozim</th><th>Holat</th><th>Arizalar</th><th>Tayyorlov dasturi</th><th></th></tr></thead><tbody>${js.map(j => `<tr><td><b>${esc(j.t)}</b><div class="small muted">${KINDN[j.kind]}, ${(FMTN[j.format] || "").toLowerCase()}, ${esc(j.region)}</div></td><td>${j.status === "open" ? `<span class="st published">Ochiq</span>` : `<span class="st">Yopiq</span>`}</td><td>${j.apps}${j.fresh ? ` <span class="st pending">${j.fresh} yangi</span>` : ""}</td><td class="small">${j.prep ? esc(j.prep.t) : "–"}</td><td><div class="pills"><a class="btn sm pri" href="#/boshqaruv/arizalar/${j.id}">Arizalar</a><a class="btn sm" href="#/boshqaruv/vakansiya/${j.id}">Tahrirlash</a><button class="btn sm" data-a="jtoggle" data-id="${j.id}">${j.status === "open" ? "Yopish" : "Qayta ochish"}</button></div></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Hali vakansiya yo'q.</div>`}
 </div></section>`; };
const jobForm = (j, progs, argos) => `<form class="form wide" id="${argos ? "jargos" : "jedit"}" data-id="${esc(j.id || "")}" novalidate>
  ${argos ? `<div class="row2"><label><span>Ish beruvchi</span><input type="text" id="jb_org" value="${esc(j.org || "")}"></label><label><span>Manba</span><input type="text" id="jb_src" list="srcs" value="${esc(j.source || "hh.uz")}"><datalist id="srcs"><option value="hh.uz"><option value="vacancy.gov.uz"><option value="Firma sayti"></datalist></label></div>
  <label><span>Manbadagi nomi <span class="hint">asl tilida, ixtiyoriy</span></span><input type="text" id="jb_o" value="${esc(j.orig || "")}"></label>` : ""}
  <label><span>Lavozim nomi</span><input type="text" id="jb_t" value="${esc(j.t || "")}"></label>
  <div class="row3"><label><span>Turi</span><select id="jb_k">${Object.entries(KINDN).map(([k, t]) => `<option value="${k}"${j.kind === k ? " selected" : ""}>${t}</option>`).join("")}</select></label><label><span>Format</span><select id="jb_fm">${Object.entries(FMTN).map(([k, t]) => `<option value="${k}"${j.format === k ? " selected" : ""}>${t}</option>`).join("")}</select></label><label><span>Soha</span>${fieldSelect("jb_f", j.field)}</label></div>
  <div class="${argos ? "row2" : "row3"}"><label><span>Viloyat</span>${regionSelect("jb_r", j.region)}</label>${argos ? "" : `<label><span>Maosh <span class="hint">ixtiyoriy</span></span><input type="text" id="jb_p" value="${esc(j.pay || "")}" placeholder="5–7 mln so'm"></label>`}<label><span>Ariza muddati</span><input type="date" id="jb_d" value="${esc(j.deadline || "")}"></label></div>
  ${argos ? `<div class="row2"><label><span>E'lon havolasi</span><input type="url" id="jb_u" value="${esc(j.url || "")}" placeholder="https://..."></label><label><span>Qachon olingan</span><input type="date" id="jb_c" value="${esc(j.collected || "")}"></label></div>` : ""}
  <label><span>Ish haqida</span><textarea id="jb_a" class="sm" style="min-height:130px">${esc(j.about || "")}</textarea></label>
  <label><span>Talablar <span class="hint">har qatorda bittadan</span></span><textarea id="jb_q" class="sm">${esc((j.reqs || []).join("\n"))}</textarea></label>
  <label><span>Tayyorlov dasturi</span><select id="jb_pr"><option value="">Bog'lanmagan</option>${progs.map(p => `<option value="${p.id}"${j.programId === p.id ? " selected" : ""}>${esc(p.t)}${p.firm ? `, ${esc(p.firm)}` : ""}</option>`).join("")}</select></label>
  <p class="err" id="er" hidden></p><div class="acts" style="margin:0"><button class="btn pri" type="submit">Saqlash</button><a class="btn" href="${argos ? "#/admin/ishlar" : "#/boshqaruv/ishlar"}">Bekor qilish</a></div></form>`;
const firmJobEditor = async id => { const h = await api("firmHome"), f = h.firm;
 const j = id && id !== "yangi" ? await api("jobGet", { id }) : { field: f.fields[0], region: f.region, kind: "ish", format: "ofis" };
 return firmHead(f, j.id ? "Vakansiyani tahrirlash" : "Yangi vakansiya", "Saqlangach darhol e'lon qilinadi.") + `<section class="band tight"><div class="wrap" style="max-width:900px;margin:0">${jobForm(j, h.programs.filter(p => p.status === "published"), false)}</div></section>`; };
const firmJobApps = async id => { const [h, r] = await Promise.all([api("firmHome"), api("jobApps", { id })]), j = r.job;
 return firmHead(h.firm, j.t, `${r.apps.length} ta ariza. Tayyorlov dasturini tugatganlar birinchi turadi.`) + `<section class="band tight"><div class="wrap">
  ${r.apps.length ? `<div class="cases">${r.apps.map(a => { const pm = a.prep && a.prep.mine;
   return `<div class="cs ap"><div>${stuLine(a.student)}${a.student.email ? `<div class="small"><a href="mailto:${esc(a.student.email)}">${esc(a.student.email)}</a>${a.student.phone ? `, ${esc(a.student.phone)}` : ""}</div>` : ""}
    ${a.note ? `<p class="small" style="margin:8px 0 0;white-space:pre-wrap">«${esc(a.note)}»</p>` : ""}
    <p class="small muted" style="margin:6px 0 0">${ago(a.at)}. Tayyorlov dasturi: ${!a.prep ? "bog'lanmagan" : !pm ? "bajarmagan" : pm.status === "done" ? `<b class="okc">${pm.avg}% bilan bajargan</b>${pm.cert ? ` (<a href="#/sertifikat/${pm.cert}">sertifikat</a>)` : ""}` : "jarayonda"}</p></div>
    <div><p style="margin:0 0 8px;text-align:right">${appChip(a.status)}</p><div class="pills" style="justify-content:flex-end"><a class="btn sm" href="#/talaba/${esc(a.student.id)}">Profil</a>${a.status === "yangi" ? `<button class="btn sm" data-a="appset" data-st="korildi" data-id="${a.id}">Ko'rib chiqildi</button>` : ""}${["yangi", "korildi"].includes(a.status) ? `<button class="btn sm ok" data-a="appset" data-st="suhbat" data-id="${a.id}">Suhbatga chaqirish</button><button class="btn sm" data-a="appset" data-st="rad" data-id="${a.id}">Rad etish</button>` : ""}${a.status === "suhbat" ? `<button class="btn sm ok" data-a="appset" data-st="qabul" data-id="${a.id}">Ishga qabul qilish</button><button class="btn sm" data-a="appset" data-st="rad" data-id="${a.id}">Rad etish</button>` : ""}</div></div></div>`; }).join("")}</div>` : `<div class="empty">Hali ariza yo'q.</div>`}
  <p class="small" style="margin-top:16px"><a href="#/boshqaruv/ishlar">Barcha vakansiyalar</a></p>
 </div></section>`; };
