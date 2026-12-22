// ---------- platform administrator ----------
let lastCode = null, userQ = "", argosEdit = null;
const taskPreview = (t, i) => { const q = t.q;
 return `<div class="panel" style="padding:14px"><p class="small muted" style="margin:0">${t.week}-hafta, ${i + 1}-topshiriq, ${q.k === "num" ? "hisob" : q.k === "choice" ? "qaror" : "yozma ish"}</p><h3 style="margin:4px 0 6px">${esc(t.t)}</h3><p class="small" style="white-space:pre-wrap">${esc(t.brief)}</p>${(t.mat || []).map(mat).join("")}
  <p class="small" style="margin:0"><b>Savol:</b> ${esc(q.p)}</p>
  ${q.k === "num" ? `<p class="small" style="margin:4px 0 0"><b>Javob:</b> ${fmtN(q.a)} ${esc(q.unit || "")}${q.tol ? `, xato ±${fmtN(q.tol)}` : ""}</p>` : ""}
  ${q.k === "choice" ? `<ol class="small" style="margin:6px 0 0">${q.o.map(o => `<li>${o.ok ? "<b>" : ""}${esc(o.t)}${o.ok ? " (to'g'ri)</b>" : ""}</li>`).join("")}</ol>` : ""}
  ${q.k === "text" ? `<p class="small" style="margin:4px 0 0"><b>Mezonlar:</b> ${q.rub.map(esc).join("; ")}</p>${q.model ? `<details><summary class="small" style="cursor:pointer">Namuna javob</summary><div class="model small">${esc(q.model)}</div></details>` : ""}` : ""}</div>`; };

V.admin = async (sub, a) => { if (need("admin")) return ""; if (sub === "qabul") return adminRounds(a); if (sub === "topshiriqlar") return adminXTasks();
 const top = (t, s) => `<section class="band tight" style="background:var(--sf)"><div class="wrap"><h1 style="font-size:clamp(26px,3.6vw,38px);margin:0">${esc(t)}</h1>${s ? `<p class="muted" style="margin:6px 0 0">${s}</p>` : ""}</div></section>`;
 if (sub === "firmalar") { const fs = await api("firmsAdmin");
  return top("Hamkor firmalar", "Shartnoma tuzilgan firmani qo'shing: tizim firma xodimlari uchun kirish kodini beradi.") + `<section class="band tight"><div class="wrap two"><div>
   ${lastCode ? `<div class="fb ok" style="margin:0 0 18px"><b>${esc(lastCode.n)}: kirish kodi</b><span class="code-big" style="margin:8px 0">${esc(lastCode.code)}</span><br>Kodni firma xodimiga yuboring. U <b>${esc(location.href.split("#")[0])}#/firma-royxat</b> sahifasida shu kod bilan ro'yxatdan o'tadi. Kod bir marta ishlatiladi.</div>` : ""}
   <div class="scroll"><table class="stack"><thead><tr><th>Firma</th><th>Shartnoma</th><th>Xodim / dastur</th><th>Bo'sh kodlar</th><th></th></tr></thead><tbody>${fs.map(f => `<tr><td><a href="#/firma/${f.id}"><b>${esc(f.n)}</b></a><div class="small muted">${f.fields.map(x => esc(FB(x).n)).join(", ")}, ${esc(f.region)}</div>${f.active ? "" : ` <span class="st bad">Faol emas</span>`}</td><td class="small">${esc(f.contract.no)}<br>${esc(f.contract.until)} gacha</td><td>${f.users} / ${f.programs}</td><td class="small">${f.codes.filter(c => !c.used).map(c => `<code>${esc(c.code)}</code>`).join("<br>") || "–"}</td><td><div class="pills"><button class="btn sm" data-a="fcode" data-id="${f.id}" data-n="${esc(f.n)}">Yangi kod</button><button class="btn sm${f.active ? " bad" : ""}" data-a="ftoggle" data-id="${f.id}">${f.active ? "To'xtatish" : "Faollashtirish"}</button></div></td></tr>`).join("")}</tbody></table></div></div>
   <aside><div class="panel"><h3>Yangi hamkor firma</h3><form class="form" id="fnew" novalidate>
    <label><span>Firma nomi</span><input type="text" id="n_n"></label>
    <div class="row2"><label><span>Turi</span><input type="text" id="n_k" placeholder="Bank, davlat tashkiloti"></label><label><span>Hajmi</span><input type="text" id="n_s" placeholder="200 xodim"></label></div>
    <label><span>Viloyat</span>${regionSelect("n_r", "Toshkent shahri")}</label>
    <div><span class="lbl">Sohalar <span class="hint">4 tagacha</span></span>${fieldChecks("n_f", [], 4)}</div>
    <label><span>Qisqa tavsif</span><textarea id="n_a" class="sm"></textarea></label>
    <label><span>Shartnoma raqami</span><input type="text" id="n_no"></label>
    <div class="row2"><label><span>Sana</span><input type="date" id="n_d"></label><label><span>Amal qiladi</span><input type="date" id="n_u"></label></div>
    <p class="err" id="er" hidden></p><button class="btn pri" type="submit">Firmani qo'shish va kod olish</button></form></div></aside>
  </div></section>`; }
 if (sub === "moderatsiya") { const ps = await api("moderation");
  return top("Moderatsiya", "Firmalar yuborgan dasturlar. E'lon qilishdan oldin topshiriq, javob va mezonlarni tekshiring.") + `<section class="band tight"><div class="wrap">${ps.length ? ps.map(p => `<div class="panel" style="margin-bottom:18px"><div class="sec-h" style="margin:0 0 10px"><div style="display:flex;gap:12px;align-items:center">${firmLogo(p.firm)}<div><h2 style="margin:0;font-size:22px">${esc(p.t)}</h2><p class="small muted" style="margin:0">${esc(p.firm.n)}, ${esc(FB(p.field).n)}, ${p.weeks} hafta, ${p.seats} o'rin, ${p.min}-kursdan, ${p.auto ? "avtomatik qabul" : "ariza orqali"}</p></div></div></div>
   <p>${esc(p.about)}</p><details><summary style="cursor:pointer;font-weight:700">${p.tasks.length} ta topshiriqni ko'rish</summary><div style="display:grid;gap:10px;margin-top:10px">${p.tasks.map(taskPreview).join("")}</div></details>
   <form class="form wide" data-mod="${p.id}" style="margin-top:14px" novalidate><label><span>Firmaga izoh <span class="hint">qaytarilsa majburiy emas, lekin foydali</span></span><input type="text" data-note></label><div class="pills"><button class="btn ok" type="submit" data-ok="1">E'lon qilish</button><button class="btn bad" type="submit" data-ok="">Qaytarish</button></div></form></div>`).join("") : `<div class="empty">Tekshiruvni kutayotgan dastur yo'q.</div>`}</div></section>`; }
 if (sub === "foydalanuvchilar") { const us = await api("usersAdmin", { q: userQ });
  return top("Foydalanuvchilar", "Parolni unutganlarga vaqtinchalik parol bering.") + `<section class="band tight"><div class="wrap">
   <form id="usq" class="numrow" style="max-width:520px;margin-bottom:16px" novalidate><input type="search" id="u_q" value="${esc(userQ)}" placeholder="Ism yoki email" aria-label="Qidirish"><button class="btn" type="submit">Qidirish</button></form>
   <div class="scroll"><table class="stack"><thead><tr><th>Foydalanuvchi</th><th>Rol</th><th>Ma'lumot</th><th>Ro'yxatdan o'tgan</th><th></th></tr></thead><tbody>${us.map(u => `<tr><td><b>${esc(u.ism)} ${esc(u.fam)}</b><div class="small muted">${esc(u.email)}</div></td><td>${esc(roleName(u.role))}</td><td class="small">${u.role === "student" ? `${esc(u.uni)}, ${esc(u.major)}` : esc(u.firm)}</td><td>${fd(u.created)}</td><td><div class="pills">${u.role === "student" ? `<a class="btn sm" href="#/talaba/${u.id}">Profil</a>` : ""}<button class="btn sm" data-a="ureset" data-id="${u.id}" data-n="${esc(u.ism)} ${esc(u.fam)}">Parolni tiklash</button></div></td></tr>`).join("")}</tbody></table></div></div></section>`; }
 if (sub === "ishlar") { const [js, cat] = await Promise.all([api("jobsAdmin"), api("catalog")]), FM = Object.fromEntries(cat.firms.map(f => [f.id, f]));
  return top("Ishlar", "Hamkor firmalar e'lonlari va tashqi manbalardagi vakansiyalar.") + `<section class="band tight"><div class="wrap two"><div>
   <div class="scroll"><table class="stack"><thead><tr><th>Vakansiya</th><th>Manba</th><th>Arizalar</th><th>Holat</th><th></th></tr></thead><tbody>${js.map(j => `<tr><td><a href="#/vakansiya/${j.id}"><b>${esc(j.t)}</b></a><div class="small muted">${esc(j.org)}, ${esc(j.region)}</div></td><td>${j.src === "firm" ? "Hamkor firma" : esc(j.source)}</td><td>${j.src === "firm" ? j.apps : "–"}</td><td>${j.status === "open" ? `<span class="st published">Ochiq</span>` : `<span class="st">Yopiq</span>`}</td><td><div class="pills">${j.src !== "firm" ? `<button class="btn sm" data-a="aedit" data-id="${j.id}">Tahrirlash</button>` : ""}<button class="btn sm" data-a="jtoggle" data-id="${j.id}">${j.status === "open" ? "Yopish" : "Ochish"}</button></div></td></tr>`).join("")}</tbody></table></div></div>
   <aside><div class="panel"><h3>${argosEdit && argosEdit.id ? "Tashqi vakansiyani tahrirlash" : "Tashqi vakansiya qo'shish"}</h3><p class="small muted">hh.uz, firma sayti yoki boshqa manbadagi e'lonni havolasi bilan qo'shing va tayyorlov dasturiga bog'lang. Talaba ariza berish uchun manbaga o'tadi. Matnni nusxalamang: qisqa tavsifni o'zingiz yozing.</p>${jobForm(argosEdit || { field: "davlat", region: "Toshkent shahri", kind: "ish", format: "ofis" }, cat.programs.map(p => ({ id: p.id, t: p.t, firm: FM[p.firmId] ? FM[p.firmId].n : "" })), true)}</div></aside>
  </div></section>`; }
 if (sub === "sorovlar") { const rs = await api("reqsAdmin");
  return top("Hamkorlik so'rovlari", "Firmalar «Firmalar uchun» sahifasidan yuborgan so'rovlar.") + `<section class="band tight"><div class="wrap">${rs.length ? `<div class="cases">${rs.map(r => `<div class="cs"><div><h3>${esc(r.org)}</h3><p class="small" style="margin:0 0 6px">${esc(r.name || "")}${r.pos ? `, ${esc(r.pos)}` : ""}. ${r.email ? `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>` : esc(r.contact || "")}${r.phone ? `, ${esc(r.phone)}` : ""}</p>${r.txt ? `<p style="white-space:pre-wrap">${esc(r.txt)}</p>` : ""}</div><div class="pills">${(r.want || []).map(k => `<span class="pill">${esc({ dastur: "Amaliyot dasturi", vakansiya: "Vakansiya", brend: "Brend" }[k])}</span>`).join("")}${r.field ? `<span class="pill">${esc(FB(r.field).n)}</span>` : ""}<span class="pill">${fd(r.at)}</span></div></div>`).join("")}</div>` : `<div class="empty">So'rov yo'q.</div>`}</div></section>`; }
 const s = await api("adminHome");
 return top("Platforma boshqaruvi", "") + `<section class="band tight"><div class="wrap">
  <div class="kpis"><div class="kpi"><b>${s.users}</b><span>talaba</span></div><div class="kpi"><b>${s.active} / ${s.firms}</b><span>faol hamkor firma</span></div><div class="kpi"><b>${s.programs}</b><span>e'lon qilingan dastur</span></div><div class="kpi"><b>${s.enr}</b><span>dasturga yozilish</span></div><div class="kpi"><b>${s.done}</b><span>yakunlangan</span></div><div class="kpi"><b>${s.certs}</b><span>sertifikat</span></div></div>
  <div class="cases" style="margin-top:18px">
   <a class="cs" href="#/admin/qabul"><div><h3>Qabul oqimlari</h3><p>Pro va Advanced saralashi: baholash, hisoblash, e'lon qilish</p></div><span class="${s.waiting ? "st pending" : "pill"}">${s.rounds} ta ochiq${s.waiting ? `, ${s.waiting} ta baholash kutmoqda` : ""}</span></a>
   <a class="cs" href="#/admin/sertifikatlar"><div><h3>Sertifikat tekshiruvi</h3><p>Talabalar qo'shgan ACCA, IELTS kabi tashqi sertifikatlar</p></div><span class="${s.xc ? "st pending" : "pill"}">${s.xc ? `${s.xc} ta kutmoqda` : "Navbat bo'sh"}</span></a>
   <a class="cs" href="#/admin/moderatsiya"><div><h3>Moderatsiya</h3><p>Firmalar yuborgan dasturlarni tekshirish</p></div><span class="${s.pending ? "st pending" : "pill"}">${s.pending} ta kutmoqda</span></a>
   <a class="cs" href="#/admin/firmalar"><div><h3>Hamkor firmalar va kirish kodlari</h3><p>Shartnoma tuzilgan firmani qo'shish, kod berish, to'xtatish</p></div><span class="pill">${s.firms} ta firma, ${s.firmUsers} ta xodim</span></a>
   <a class="cs" href="#/admin/sorovlar"><div><h3>Hamkorlik so'rovlari</h3><p>Yangi firmalar bilan bog'lanish</p></div><span class="pill">${s.reqs} ta</span></a>
   <a class="cs" href="#/admin/foydalanuvchilar"><div><h3>Foydalanuvchilar</h3><p>Qidirish va parolni tiklash</p></div><span class="go">Ochish</span></a>
  </div></div></section>`; };

// ---------- router ----------
let qs = {}, curNav = "", seq = 0;
const ROUTES = {
 "": () => V.home(), firmalar: () => V.firmalar(), firma: s => s[1] ? V.firma(s[1]) : V.nf(), dastur: s => V.dastur(s[1]), keyslar: () => V.keyslar(), sohalar: () => V.sohalar(), soha: s => V.soha(s[1]),
 keys: s => s[2] != null ? V.play(s[1], s[2]) : V.keys(s[1]), oyinlar: () => V.oyinlar(), hamkorlar: () => V.hamkorlar(), tekshir: s => V.tekshir(s[1]), sertifikat: s => V.sertifikat(s[1]),
 kirish: () => V.kirish(), royxat: s => s[1] === "ish-beruvchi" ? V.ishRoyxat() : V.royxat(), "firma-royxat": () => V["firma-royxat"](), kabinet: () => V.kabinet(), tavsiya: () => V.tavsiya(), ish: s => V.ish(s[1], s[2]),
 profil: () => V.profil(), "biz-haqimizda": () => V.about(), sinov: () => V.sinov(), ishlar: () => V.ishlar(), vakansiya: s => V.vakansiya(s[1]), talaba: s => V.talaba(s[1]), xabarlar: () => V.xabarlar(), sozlamalar: () => V.sozlamalar(), boshqaruv: s => V.boshqaruv(s[1], s[2], s[3]), admin: s => V.admin(s[1], s[2])
};
const navOf = s => { const a = s[0] || ""; if (a === "biz-haqimizda") return "about"; if (a === "sertifikatlarim") return "bilim"; if (a === "admin" && s[1] === "reklama") return "sertifikatlar"; if (a === "vakansiya") return "ishlar"; if (a === "hamkorlar" || (a === "royxat" && s[1] === "ish-beruvchi")) return "hamkorlar"; if (a === "boshqaruv" && ["ishlar", "vakansiya", "arizalar"].includes(s[1])) return "fishlar"; if (a === "admin" && s[1] === "ishlar") return "aishlar"; if (a === "keys" || a === "soha" || a === "sohalar") return "keyslar"; if (a === "dastur" || a === "firma") return "firmalar";
 if (a === "boshqaruv") return s[1] === "dastur" ? (s[2] === "yangi" ? "dastur" : "boshqaruv") : s[1] || "boshqaruv"; if (a === "admin") return s[1] === "firmalar" ? "afirmalar" : s[1] === "topshiriqlar" ? "qabul" : s[1] || "admin"; if (a === "baholash") return ME && ME.role === "admin" ? "qabul" : "tekshiruv"; if (a === "qabul") return "kabinet"; return a; };
const route = async () => {
 const my = ++seq, h = decodeURIComponent(location.hash.replace(/^#/, "")) || "/", [path, q] = h.split("?");
 qs = Object.fromEntries(new URLSearchParams(q || ""));
 const s = path.split("/").filter(Boolean);
 if (!/^(boshqaruv)$/.test(s[0] || "") || s[1] !== "dastur") ED = null;
 try {
  await ready;
  const r = Object.prototype.hasOwnProperty.call(ROUTES, s[0] || "") ? ROUTES[s[0] || ""] : null;
  if (TOK) { try { ME = await api("me"); } catch (e) { ME = null; } } else ME = null;
  if (my !== seq) return;
  curNav = navOf(s); header(curNav); document.body.classList.toggle("focus", ["kirish", "royxat", "firma-royxat", "sinov"].includes(s[0] || ""));
  const html = r ? await r(s) : V.nf();
  if (my !== seq || html === "") return;
  app.innerHTML = html; afterRender();
 } catch (e) {
  if (my !== seq) return;
  app.innerHTML = `<section class="band"><div class="wrap"><h1>${e.code === 404 ? "Topilmadi" : e.code === 403 ? "Ruxsat yo'q" : "Xatolik"}</h1><p>${esc(e.message)}</p><div class="acts"><a class="btn pri" href="#/">Bosh sahifa</a><button class="btn" data-a="retry">Qayta urinish</button></div></div></section>`;
 }
 const t = app.querySelector("h1"); document.title = (t && s.length ? t.textContent + ": " : "") + "Bilga";
 if (!qs.keep) window.scrollTo(0, 0);
};
window.addEventListener("hashchange", route);
// page behaviours that need the rendered DOM: the program page's sticky bar and section tabs
let obs = [];
const setHH = () => document.documentElement.style.setProperty("--hh", document.querySelector(".top").offsetHeight + "px");
window.addEventListener("resize", setHH);
const afterRender = () => { obs.forEach(o => o.disconnect()); obs = []; setHH();
 if (qs.to) { const el = document.getElementById(qs.to); if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 0); }
 const cta = document.getElementById("dsCta"), bar = document.getElementById("dbar"); if (!cta || !bar || !("IntersectionObserver" in window)) return;
 const o1 = new IntersectionObserver(([en]) => bar.classList.toggle("stuck", !en.isIntersecting && en.boundingClientRect.top < 0)); o1.observe(cta);
 const tabs = [...bar.querySelectorAll(".tabs2 button")];
 const o2 = new IntersectionObserver(es => { es.forEach(en => { if (en.isIntersecting) tabs.forEach(t => t.classList.toggle("on", t.dataset.to === en.target.id)); }); }, { rootMargin: "-45% 0px -50% 0px" });
 ["s-umumiy", "s-tasks", "s-firma"].forEach(id => { const el = document.getElementById(id); if (el) o2.observe(el); }); obs = [o1, o2]; };
const showReg = () => { app.innerHTML = V.royxat(); afterRender(); const f = app.querySelector("#reg input, #reg select"); if (f) f.focus(); };
const refresh = () => { const y = window.scrollY; route().then(() => window.scrollTo(0, y)); };
const signedIn = (r, fallback) => { setTok(r.token); ME = r.user; go("#" + (qs.keyin || fallback || homeOf(r.user).slice(1))); };

// ---------- actions ----------
app.addEventListener("click", async e => {
 const ch = e.target.closest(".chip");
 if (ch) { if (ch.dataset.f) { filt = ch.dataset.f; return refresh(); } if (ch.dataset.ff) { ff.q = ch.dataset.ff; return refresh(); } if (ch.dataset.cf) { candF = ch.dataset.cf; return refresh(); } if (ch.dataset.jk) { const x = ch.dataset.jk; jf.k = jf.k.includes(x) ? jf.k.filter(y => y !== x) : [...jf.k, x]; return refresh(); } }
 const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a, id = b.dataset.id;
 const run = async (fn, msg) => { busy(b, true); try { const r = await fn(); if (msg) toast(msg); return r; } catch (er) { setErr(er.message); busy(b, false); throw er; } };
 try {
  if (a === "print") return window.print();
  if (a === "retry") return route();
  if (a === "rgback") { collectRG(); RG.step = Math.max(1, RG.step - 1); return showReg(); }
  if (a === "pwshow") { const i = document.getElementById(b.dataset.for), show = i.type === "password"; i.type = show ? "text" : "password"; b.textContent = show ? "Yashirish" : "Ko'rsatish"; b.setAttribute("aria-label", show ? "Parolni yashirish" : "Parolni ko'rsatish"); return; }
  if (a === "jfclear") { jf.t = "all"; jf.r = ""; jf.org = ""; return go("#/ishlar"); }
  if (a === "jtoggle") { const r = await run(() => api("jobToggle", { id })); toast(r.status === "open" ? "Vakansiya ochildi" : "Vakansiya yopildi"); return refresh(); }
  if (a === "appset") { const r = await run(() => api("appSet", { id, status: b.dataset.st })); toast({ korildi: "Belgilandi: ko'rib chiqildi", suhbat: "Talabaga suhbat taklifi yuborildi", rad: "Ariza rad etildi", qabul: "Talaba ishga qabul qilindi" }[r.status]); return refresh(); }
  if (a === "aedit") { argosEdit = await api("jobGet", { id }); return refresh(); }
  if (a === "ffclear") { ff = { q: "all", f: "", firm: "", t: "", l: "", r: "" }; return refresh(); }
  if (a === "jump") { const t = document.getElementById(b.dataset.to); if (t) t.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
  if (a === "tsel") { app.querySelectorAll(".mdl button").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); app.querySelectorAll(".mdx").forEach(x => { x.hidden = x.dataset.i !== b.dataset.i; }); return; }
  if (a === "out") { await api("logout").catch(() => {}); setTok(null); ME = null; document.getElementById("toast").hidden = true; return go("#/"); }
  if (a === "demo") { const r = await run(() => api("login", { email: b.dataset.em, pass: DEMO_PASS })); return signedIn(r); }
  if (a === "resetdemo") { if (!confirm("Namuna ma'lumotlari boshlang'ich holatga qaytadi. Davom etasizmi?")) return; busy(b, true); localStorage.removeItem(SK); setTok(null); ME = null; await CORE.seedDemo({ pass: DEMO_PASS, admin: "admin@bilga.demo", firms: true }); toast("Boshlang'ich holat tiklandi"); return go("#/sinov"); }
  if (a === "apply") { const r = await run(() => api("apply", { id })); toast(r.status === "active" ? "Dastur boshlandi: 1-bosqich topshiriqlari ochildi" : "Ariza yuborildi"); return go(r.status === "active" ? `#/ish/${r.id}/0` : "#/kabinet"); }
  if (a === "leave") { if (!confirm("Dasturdan chiqasizmi? Yuborilgan javoblar saqlanadi, lekin davom ettirib bo'lmaydi.")) return; await run(() => api("leave", { id }), "Dasturdan chiqdingiz"); return go("#/kabinet"); }
  if (a === "reset") { await run(() => api("caseReset", { id })); return go(`#/keys/${id}/1`); }
  if (a === "answer" || a === "rate") {
   const k = b.dataset.k, i = +b.dataset.i, inp = document.getElementById("ans"), r = app.querySelector("input[name=op]:checked");
   let v; if (a === "answer") { if (r) v = +r.value; else if (inp) v = inp.value; else return setErr("Variantlardan birini tanlang"); }
   if (a === "rate") { await run(() => api("caseRate", { id, i, rub: [...app.querySelectorAll("[data-r]")].map(x => x.checked) })); return refresh(); }
   const res = await run(() => api(k === "case" ? "caseSubmit" : "submit", { id, i, v, ai: val("aiu") }));
   try { localStorage.removeItem(`bilga-draft:${k}:${id}:${i}`); } catch (er) {}
   if (k === "prog" && res.status === "done") toast(res.cert ? "Dastur yakunlandi! Sertifikat tayyor" : "Dastur yakunlandi");
   else if (k === "prog" && typeof v === "string" && res.tasks[i].q.k === "text") toast("Javob mentorga yuborildi");
   return refresh();
  }
  // firm
  if (a === "decide") { await run(() => api("decide", { id, ok: !!b.dataset.ok }), b.dataset.ok ? "Talaba qabul qilindi" : "Ariza rad etildi"); return refresh(); }
  if (a === "psubmit") { await run(() => api("progSubmit", { id }), "Dastur moderatsiyaga yuborildi"); return refresh(); }
  if (a === "pclose") { const r = await run(() => api("progClose", { id })); toast(r.status === "closed" ? "Qabul yopildi" : "Qabul qayta ochildi"); return refresh(); }
  if (["tadd", "tdel", "tup", "tdown", "tpl", "oadd", "odel", "madd", "mdel"].includes(a)) { collectEd(); const ti = +b.dataset.ti, T = ED.tasks;
   if (a === "tadd") T.push(blankTask(Math.min(+ED.weeks || 1, (T[T.length - 1] || {}).week || 1), "text"));
   if (a === "tdel") { if (!confirm("Topshiriq o'chirilsinmi?")) return; T.splice(ti, 1); }
   if (a === "tup" && ti > 0) [T[ti - 1], T[ti]] = [T[ti], T[ti - 1]];
   if (a === "tdown" && ti < T.length - 1) [T[ti + 1], T[ti]] = [T[ti], T[ti + 1]];
   if (a === "tpl") { if (T.length && !confirm("Joriy topshiriqlar namuna bilan almashtiriladi. Davom etasizmi?")) return; ED.tasks = fromTemplate(ED.field, ME.firm); ED.weeks = Math.max(+ED.weeks || 0, 3); }
   if (a === "oadd") T[ti].q.o.push({ t: "", ok: false, w: "" });
   if (a === "odel") { const o = T[ti].q.o; if (o.length > 2) o.splice(+b.dataset.oi, 1); if (!o.some(x => x.ok)) o[0].ok = true; }
   if (a === "madd") T[ti].mat.push(b.dataset.k === "table" ? { k: "table", cap: "", h: [], r: [] } : { k: "text", cap: "", x: "" });
   if (a === "mdel") T[ti].mat.splice(+b.dataset.mi, 1);
   const y = window.scrollY; app.innerHTML = await firmEditor(ED._for); window.scrollTo(0, y); return; }
  // admin
  if (a === "fcode") { const r = await run(() => api("firmCode", { id })); lastCode = { n: b.dataset.n, code: r.code }; return refresh(); }
  if (a === "ftoggle") { await run(() => api("firmToggle", { id })); return refresh(); }
  if (a === "ureset") { if (!confirm(`${b.dataset.n} uchun vaqtinchalik parol yaratilsinmi? Eski parol ishlamay qoladi.`)) return; const r = await run(() => api("userReset", { id })); busy(b, false); b.outerHTML = `<span class="code-big" style="font-size:18px;padding:6px 10px">${esc(r.pass)}</span>`; return; }
 } catch (er) { /* message already shown */ }
});
app.addEventListener("change", e => {
 if (e.target.name === "op") app.querySelectorAll("label.opt").forEach(l => l.classList.toggle("sel", l.contains(e.target)));
 if (e.target.dataset.max) { const all = app.querySelectorAll(`input[name=${e.target.name}]:checked`); if (all.length > +e.target.dataset.max) { e.target.checked = false; toast(`Ko'pi bilan ${e.target.dataset.max} ta soha tanlang`); } }
 if (/^ff_/.test(e.target.id)) { ff[e.target.id.slice(3)] = e.target.value; refresh(); }
 if (/^jf_/.test(e.target.id)) { jf[e.target.id.slice(3)] = e.target.value; refresh(); }
 if (e.target.dataset.f === "qk") { collectEd(); const y = window.scrollY; firmEditor(ED._for).then(h => { app.innerHTML = h; window.scrollTo(0, y); }); }
 if (e.target.dataset.r != null && document.getElementById("rv_sc")) { const all = [...app.querySelectorAll("#rev [data-r]")]; document.getElementById("rv_sc").value = Math.round(all.filter(x => x.checked).length / all.length * 100); }
});
app.addEventListener("input", e => {
 const t = e.target; if (t.id !== "ans" || t.tagName !== "TEXTAREA") return;
 const n = t.value.trim().length, min = +t.dataset.min; try { localStorage.setItem("bilga-draft:" + t.dataset.draft, t.value); } catch (er) {}
 document.getElementById("cnt").textContent = `${n} / ${min} belgidan kam emas`; document.getElementById("send").disabled = n < min;
});
app.addEventListener("submit", async e => {
 e.preventDefault(); const f = e.target, id = f.id, b = e.submitter || f.querySelector("button[type=submit]");
 const run = async (fn, errId) => { setErr("", errId); busy(b, true); try { return await fn(); } catch (er) { setErr(er.message, errId); throw er; } finally { if (document.body.contains(b)) busy(b, false); } };
 try {
  if (id === "log") return signedIn(await run(() => api("login", { email: val("l_em"), pass: document.getElementById("l_pw").value })));
  if (id === "reg") { collectRG(); const n = RG.step, bad = checkRG(n); if (bad) return setErr(bad);
   if (n < 3) { RG.step++; return showReg(); }
   const r = await run(() => api("register", { ism: RG.ism, fam: RG.fam, email: RG.email, uni: RG.uni, major: RG.major, course: RG.course, region: RG.region, interests: RG.interests, phone: RG.phone, pass: RG.pass, contact: RG.contact, consent: RG.ok }));
   if (r.user) { RG = null; setTok(r.token); ME = r.user; return go(qs.keyin ? "#" + qs.keyin : "#/tavsiya?yangi=1"); } }
  if (id === "freg") return signedIn(await run(() => api("registerFirm", { code: val("f_code"), ism: val("f_ism"), fam: val("f_fam"), pos: val("f_pos"), email: val("f_em"), pass: document.getElementById("f_pw").value })), "/boshqaruv");
  if (id === "req") { await run(() => api("partnerRequest", { name: val("p_n"), pos: val("p_pos"), org: val("p_org"), email: val("p_em"), phone: val("p_tel"), want: checked("p_w"), txt: val("p_txt") })); f.outerHTML = `<div class="fb ok"><b>So'rov yuborildi</b>Jamoamiz siz bilan bog'lanib, platformani ko'rsatadi va keyingi qadamlarni kelishadi.</div>`; return; }
  if (id === "vf") return go(`#/tekshir/${encodeURIComponent(val("v_id").toUpperCase())}`);
  if (id === "me") { const st = ME.role === "student", c = app.querySelector("input[name=s_col]:checked");
   ME = { ...ME, ...(await run(() => api("updateMe", st ? { ism: val("s_ism"), fam: val("s_fam"), uni: val("s_uni"), major: val("s_maj"), course: val("s_kurs"), region: val("s_vil"), interests: checked("s_int"), phone: val("s_tel"), color: c ? c.value : undefined, motto: val("s_mot"), visible: val("s_vis"), contact: val("s_con"), pool: val("s_pool") } : { ism: val("s_ism"), fam: val("s_fam"), pos: val("s_pos") }))) };
   header(curNav); return toast("Saqlandi"); }
  if (id === "pw") { await run(() => api("changePass", { old: document.getElementById("pw_o").value, pass: document.getElementById("pw_n").value }), "er2"); f.reset(); return toast("Parol yangilandi"); }
  if (id === "del") { if (!confirm("Hisobingiz butunlay o'chiriladi. Ishonchingiz komilmi?")) return; await run(() => api("deleteMe", { pass: document.getElementById("del_p").value }), "er3"); setTok(null); ME = null; toast("Hisob o'chirildi"); return go("#/"); }
  // firm
  if (id === "rev") { await run(() => api("review", { id: f.dataset.id, i: +f.dataset.i, score: val("rv_sc"), rub: [...f.querySelectorAll("[data-r]")].map(x => x.checked), comment: val("rv_c") })); toast("Baho yuborildi");
   const h = await api("firmHome"); return go(h.queue.length ? `#/boshqaruv/tekshiruv/${h.queue[0].enr}/${h.queue[0].i}` : "#/boshqaruv/tekshiruv"); }
  if (id === "inv") { await run(() => api("invite", { id: f.dataset.id, msg: val("inv_m") })); toast("Taklif yuborildi"); return refresh(); }
  if (id === "fprof") { await run(() => api("firmUpdate", { about: val("fp_a"), region: val("fp_r"), size: val("fp_s"), fields: checked("fp_f"), color: val("fp_c") })); toast("Firma profili saqlandi"); return refresh(); }
  if (id === "ed") { collectEd(); const r = await run(() => api("progSave", { id: ED.id, t: ED.t, field: ED.field, lvl: ED.lvl, weeks: ED.weeks, seats: ED.seats, min: ED.min, about: ED.about, skills: ED.skills, auto: ED.auto, tasks: ED.tasks }));
   ED = null; toast(r.locked ? "Saqlandi" : "Dastur saqlandi. Endi uni moderatsiyaga yuboring"); return go("#/boshqaruv"); }
  // admin
  if (id === "fnew") { const r = await run(() => api("firmCreate", { n: val("n_n"), kind: val("n_k"), size: val("n_s"), region: val("n_r"), fields: checked("n_f"), about: val("n_a"), no: val("n_no"), date: val("n_d"), until: val("n_u") })); lastCode = { n: r.firm.n, code: r.code }; return refresh(); }
  if (f.dataset.mod) { await run(() => api("moderate", { id: f.dataset.mod, ok: !!b.dataset.ok, note: f.querySelector("[data-note]").value })); toast(b.dataset.ok ? "Dastur e'lon qilindi" : "Dastur firmaga qaytarildi"); return refresh(); }
  if (id === "japp") { await run(() => api("jobApply", { id: f.dataset.id, note: val("ja_n") })); toast("Ariza yuborildi"); return refresh(); }
  if (id === "jedit" || id === "jargos") { const d = { id: f.dataset.id || undefined, t: val("jb_t"), kind: val("jb_k"), format: val("jb_fm"), field: val("jb_f"), region: val("jb_r"), pay: val("jb_p"), deadline: val("jb_d"), about: val("jb_a"), reqs: val("jb_q"), programId: val("jb_pr") };
   if (id === "jargos") { Object.assign(d, { org: val("jb_org"), url: val("jb_u"), source: val("jb_src"), orig: val("jb_o"), collected: val("jb_c") }); await run(() => api("extSave", d)); argosEdit = null; toast("Vakansiya saqlandi"); return refresh(); }
   await run(() => api("jobSave", d)); toast("Vakansiya saqlandi"); return go("#/boshqaruv/ishlar"); }
  if (id === "usq") { userQ = val("u_q"); return refresh(); }
 } catch (er) { /* shown in the form */ }
});
route();
