// ---------- student: dashboard, recommendations, program workspace ----------
const recCard = r => progCard(r.program, r.firm, `<div class="sec-h" style="margin:0;align-items:center">${matchBar(r.score)}${r.mine ? stChip(r.mine.status) : ""}</div><div class="why2">${r.why.map(w => `<span class="${w[0] === "no" ? "no" : ""}">${esc(w[1])}</span>`).join("")}</div>`);
const enrCard = e => { const n = e.tasks.length, sent = e.tasks.filter(t => t.ans).length, nx = e.tasks.findIndex(t => t.open && !t.ans);
 return `<a class="cs" href="#/ish/${e.id}" style="--c:${esc(e.firm.color)}"><div><span class="tab">${esc(e.firm.n)}</span><h3>${esc(e.program.t)}</h3>
  <div class="bar" style="margin:8px 0 6px;max-width:420px"><i style="width:${Math.round(sent / n * 100)}%"></i></div>
  <p>${sent} / ${n} topshiriq yuborildi${e.status === "active" && nx >= 0 ? `. Keyingisi: ${esc(e.tasks[nx].t)}, ${left(e.tasks[nx].due)}` : ""}${e.status === "pending" ? ". Firma arizangizni ko'rib chiqmoqda" : ""}</p></div>
  <div class="pills">${stChip(e.status)}${e.avg != null ? `<span class="pill">${e.avg}%</span>` : ""}${e.invite ? `<span class="pill" style="background:var(--ok);color:#fff">Suhbatga taklif</span>` : ""}</div></a>`; };

V.kabinet = async () => { if (need("student")) return "";
 const [w, rec, pr, apps, jobs, path] = await Promise.all([api("myWork"), api("recommend"), api("profile"), api("myApps"), api("jobs"), api("path")]);
 const act = w.enrollments.filter(e => e.status === "active" || e.status === "pending"), fin = w.enrollments.filter(e => e.status === "done"), rej = w.enrollments.filter(e => e.status === "rejected");
 const recs = rec.filter(r => !r.mine).slice(0, 3), pct = pr.next ? Math.round((pr.xp - pr.cur) / (pr.next - pr.cur) * 100) : 100;
 const tried = new Set(pr.cases.map(x => x.id)), myF = new Set(rec.slice(0, 4).map(r => r.program.field));
 const cs = CASES.filter(c => !tried.has(c.id)).sort((a, b) => myF.has(b.f) - myF.has(a.f)).slice(0, 3);
 return `<section class="band tight"><div class="wrap">
  <div class="sec-h"><div><h1 style="margin:0">Salom, ${esc(ME.ism)}</h1><p class="muted" style="margin:6px 0 0">${esc(ME.major)}, ${esc(courseName(ME.course))}. ${esc(ME.uni)}</p></div>
  <a class="cs" href="#/profil" style="min-width:min(100%,320px);padding:12px 16px"><div><b>${esc(pr.levelName)}</b> <span class="muted small">${pr.xp} XP</span><div class="xp" style="margin:6px 0 0"><div class="tr" style="height:10px"><i style="width:${pct}%"></i></div></div></div><span class="go">Profil</span></a></div>
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap">
  <h2>Joriy ishlarim</h2>
  ${act.length ? `<div class="cases">${act.map(enrCard).join("")}</div>` : `<div class="empty"><p style="margin:0 0 10px">Hali birorta firma dasturida qatnashmayapsiz. Quyidagi tavsiyalardan birini tanlang: yozilishingiz bilan birinchi topshiriqlar ochiladi.</p><a class="btn pri" href="#/tavsiya">Menga mos dasturlar</a></div>`}
  ${rej.length ? `<p class="small muted" style="margin-top:10px">Qabul qilinmagan arizalar: ${rej.map(e => esc(e.program.t)).join(", ")}</p>` : ""}
  ${pathBlock(path)}
  <a class="cs" href="#/sertifikatlarim" style="margin-top:18px"><div><h3 style="font-size:17px">Tashqi sertifikatlar</h3><p class="small" style="margin:4px 0 0">ACCA, IELTS kabi sertifikatlaringizni qo'shing: ba'zi firmalar Advanced'dan oldin talab qiladi.</p></div><span class="pill">${(pr.xcreds || []).length} ta tasdiqlangan</span></a>
  <div class="sec-h" style="margin-top:36px"><div><h2 style="margin:0">Sizga mos firmalar</h2><p class="muted" style="margin:6px 0 0">Yo'nalishingiz, qiziqishlaringiz, kursingiz va viloyatingiz bo'yicha saralangan.</p></div><a class="btn" href="#/tavsiya">Barcha tavsiyalar</a></div>
  <div class="firms">${recs.map(recCard).join("") || `<div class="empty">Yangi tavsiyalar yo'q. <a href="#/sozlamalar">Qiziqishlaringizni</a> kengaytirib ko'ring.</div>`}</div>
  ${apps.length ? `<h2 style="margin-top:36px">Arizalarim</h2><div class="cases">${apps.map(a => `<a class="cs" href="#/vakansiya/${a.job.id}"><div><b>${esc(a.job.t)}</b><p class="small">${esc(a.job.org)}, ${fd(a.at)}</p></div><div class="pills">${appChip(a.status)}</div></a>`).join("")}</div>` : ""}
  <div class="sec-h" style="margin-top:36px"><div><h2 style="margin:0">Sizga mos ishlar</h2><p class="muted" style="margin:6px 0 0">Yo'nalishingiz va qiziqishlaringiz bo'yicha tanlandi.</p></div><a class="btn" href="#/ishlar">Hammasini ko'rish</a></div>
  <div class="jlist">${jobs.filter(j => !apps.some(a => a.job.id === j.id) && myFields().includes(j.field)).sort((a, b) => jobScore(b) - jobScore(a) || b.created - a.created).slice(0, 3).map(jobRow).join("") || `<div class="empty">Qiziqishlaringizga mos vakansiya hozircha yo'q. <a href="#/sozlamalar">Qiziqishlarni o'zgartirish</a></div>`}</div>
  ${fin.length ? `<h2 style="margin-top:36px">Yakunlangan dasturlar</h2><div class="cases">${fin.map(enrCard).join("")}</div>` : ""}
  <div class="sec-h" style="margin-top:36px"><h2 style="margin:0">Qo'lni mashq qiling</h2><a class="btn" href="#/keyslar">Barcha keyslar</a></div>
  <div class="cases">${cs.map(caseRow).join("")}</div>
 </div></section>`; };

V.tavsiya = async () => { if (need("student")) return "";
 const rec = await api("recommend"), fresh = qs.yangi === "1", top = rec.filter(r => r.score >= 50).length;
 return `<section class="band tight"><div class="wrap">
  ${fresh ? `<div class="fb ok" style="max-width:760px;margin:0 0 18px"><b>Xush kelibsiz, ${esc(ME.ism)}!</b>«${esc(ME.major)}» yo'nalishi bo'yicha ${top} ta mos dastur topildi. Birini tanlang: yozilgach, firma bilan ish boshlanadi.</div>` : ""}
  <h1>Menga mos dasturlar</h1><p class="muted">Moslik foizi yo'nalishingiz, qiziqishlaringiz (${(ME.interests || []).map(x => esc(FB(x).n)).join(", ") || "tanlanmagan"}), kursingiz, viloyatingiz va bo'sh o'rinlarga qarab hisoblanadi. <a href="#/sozlamalar">Ma'lumotlarni o'zgartirish</a></p>
  <div class="firms">${rec.map(recCard).join("") || `<div class="empty">Hozircha e'lon qilingan dastur yo'q.</div>`}</div>
  ${extBlock(extFor(myFields()).length ? extFor(myFields()) : EXT_PROGS, true)}
 </div></section>`; };

V.ish = async (id, i) => { if (need("student")) return ""; const e = await api("enrollment", { id }), p = e.program, f = e.firm, n = e.tasks.length;
 const head = `<section class="band fhead tight" style="--c:${esc(f.color)}"><div class="wrap"><a class="crumb" href="${i != null ? `#/ish/${e.id}` : "#/kabinet"}">${i != null ? esc(p.t) : "Kabinet"}</a><h1 style="font-size:clamp(26px,3.6vw,38px)">${esc(p.t)}</h1><div class="pills"><span class="pill">${esc(f.n)}</span>${e.start ? `<span class="pill">Boshlangan: ${fd(e.start)}</span>` : ""}</div>${LNOTE}</div></section>`;
 if (i != null) { const k = Math.max(0, Math.min(n - 1, +i || 0)), t = e.tasks[k];
  let nx = null; for (let j = k + 1; j < n; j++) if (e.tasks[j].open && !e.tasks[j].ans) { nx = j; break; }
  const ctx = { kind: "prog", id: e.id, i: k, open: t.open && e.status === "active", next: nx != null ? `#/ish/${e.id}/${nx}` : `#/ish/${e.id}`, nextLabel: nx != null ? "Keyingi topshiriq" : "Dastur sahifasiga" };
  const pager = `<nav class="prog" aria-label="Topshiriqlar">${e.tasks.map((x, j) => x.open ? `<a class="${j === k ? "on" : x.ans ? "dn" : ""}" href="#/ish/${e.id}/${j}"${j === k ? ` aria-current="step"` : ""}>${j + 1}</a>` : `<span class="muted">${j + 1}</span>`).join("")}</nav>`;
  return head + `<section class="band tight"><div class="wrap">${pager}</div></section><section class="band" style="padding-top:0"><div class="wrap"><div class="play"><div><p class="muted small" style="margin:0 0 6px">${t.week}-bosqich${t.due ? `, muddat ${fd(t.due)} (${left(t.due)})` : ""}</p><h2>${esc(t.t)}</h2><p style="white-space:pre-wrap">${esc(t.brief)}</p>${(t.mat || []).map(mat).join("")}</div><div class="panel task" id="tk">${e.status === "pending" ? `<div class="fb wait"><b>Ariza ko'rib chiqilmoqda</b>Firma qabul qilgach, topshiriqlar ochiladi.</div>` : taskBox(t, t.ans, ctx)}</div></div></div></section>`; }
 const sent = e.tasks.filter(t => t.ans).length, weeks = [...new Set(e.tasks.map(t => t.week))];
 const dot = t => !t.ans ? `<span class="dot" aria-hidden="true"></span>` : t.ans.st === "pending" ? `<span class="dot wait" aria-hidden="true">…</span>` : `<span class="dot ok" aria-hidden="true">✓</span>`;
 const lab = t => !t.open ? "Yopiq" : !t.ans ? (t.due ? left(t.due) : "Ochiq") : t.ans.st === "pending" ? "Mentor tekshiruvida" : `${t.ans.sc}%`;
 return head + `<section class="band"><div class="wrap two"><div>
  ${e.invite ? `<div class="invite" style="margin-bottom:18px"><h3 style="margin:0 0 6px">${esc(f.n)} sizni suhbatga taklif qildi</h3><p style="white-space:pre-wrap;margin:0 0 6px">${esc(e.invite.msg)}</p><p class="small muted" style="margin:0">${esc(e.invite.by)}, ${fd(e.invite.at)}. Aloqa: <a href="mailto:${esc(e.invite.contact)}">${esc(e.invite.contact)}</a></p></div>` : ""}
  <h2>Topshiriqlar</h2><div class="weeks">${weeks.map(w => { const ts = e.tasks.map((t, j) => [t, j]).filter(x => x[0].week === w), open = ts.some(x => x[0].open);
   return `<div class="wk${open ? "" : " locked"}"><header><span>${w}-bosqich</span><span class="small muted">${open ? (ts[0][0].due ? `muddat ${fd(ts[0][0].due)}` : "") : "Oldingi bosqich topshiriqlarini yuboring"}</span></header>${ts.map(([t, j]) => t.open && e.status !== "pending" ? `<a class="ti" href="#/ish/${e.id}/${j}">${dot(t)}<span>${esc(t.t)}</span><span class="small muted">${lab(t)}</span></a>` : `<div class="ti">${dot(t)}<span>${esc(t.t)}</span><span class="small muted">${lab(t)}</span></div>`).join("")}</div>`; }).join("")}</div></div>
  <aside><div class="panel"><p class="muted small" style="margin:0">Holat</p><p style="margin:4px 0 10px">${stChip(e.status)}</p>
   <div class="bar" style="--c:${esc(f.color)}"><i style="width:${Math.round(sent / n * 100)}%"></i></div><p class="small" style="margin:6px 0 0">${sent} / ${n} topshiriq yuborildi${e.avg != null ? `. O'rtacha natija: <b>${e.avg}%</b>` : ""}</p>
   ${e.status === "active" ? (() => { const nx = e.tasks.findIndex(t => t.open && !t.ans); return nx >= 0 ? `<div class="acts"><a class="btn pri" href="#/ish/${e.id}/${nx}">Keyingi topshiriq</a></div>` : `<p class="small" style="margin-top:12px">Barcha ochiq topshiriqlar yuborildi. Mentor bahosini kuting.</p>`; })() : ""}
   ${e.status === "pending" ? `<p class="small" style="margin-top:12px">Firma arizangizni ko'rib chiqmoqda. Qaror bo'yicha xabar keladi.</p>` : ""}
   ${e.cert ? `<div class="acts"><a class="btn pri" href="#/sertifikat/${e.cert}">Sertifikat</a></div>` : ""}
   ${e.status === "done" && !e.cert ? `<p class="small" style="margin-top:12px">Sertifikat uchun o'rtacha 60% kerak edi. Boshqa dasturda yana urinib ko'ring.</p>` : ""}</div>
   <div class="panel"><div style="display:flex;gap:12px;align-items:center;margin-bottom:8px">${firmLogo(f)}<div><b>${esc(f.n)}</b><div class="small muted">${esc(f.kind)}</div></div></div><p class="small" style="margin:0">${esc(f.about)}</p></div>
   ${e.status === "active" || e.status === "pending" ? `<div class="panel"><p class="small" style="margin:0 0 10px">Dasturni davom ettira olmasangiz, joyingizni boshqa talabaga bo'shating.</p><button class="btn sm bad" data-a="leave" data-id="${e.id}">Dasturdan chiqish</button></div>` : ""}
  </aside></div></section>`; };

// ---------- the profile ----------
const ICON = {
 qadam: `<path d="M5 20V4m0 0h11l-2 4 2 4H5"/>`, hisob: `<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2m4 0h2M8 16h2m4 0h2"/>`, yuz: `<path d="M4 9v8M8 9h3v8H8zM14 9h3v8h-3z"/>`,
 uch: `<circle cx="7" cy="16" r="3"/><circle cx="17" cy="16" r="3"/><circle cx="12" cy="7" r="3"/>`, qabul: `<path d="M3 12l5-4 4 3 4-3 5 4-6 5-3-2-3 2z"/>`, maqtov: `<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.3 6.6 19.2l1.3-6-4.5-4 6-.6z"/>`,
 marra: `<path d="M5 21V4h12l-1.5 3L17 10H5"/><path d="M9 4v6M13 4v6"/>`, taklif: `<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 8l9 6 9-6"/>`, seriya: `<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z"/>`,
 oyin: `<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4M15 12h.01M17 14h.01"/>`
};
const radar = sk => { const cx = 260, cy = 135, R = 96, N = sk.length, pt = (i, r) => [cx + r * Math.sin(2 * Math.PI * i / N), cy - r * Math.cos(2 * Math.PI * i / N)];
 const poly = r => sk.map((s, i) => pt(i, r).map(x => x.toFixed(1)).join(",")).join(" ");
 return `<svg class="radar" viewBox="0 0 520 272" role="img" aria-label="Ko'nikmalar: ${sk.map(s => `${esc(s[0])} ${s[1]}%`).join(", ")}">
  ${[.25, .5, .75, 1].map(k => `<polygon points="${poly(R * k)}" fill="none" stroke="var(--ln)"/>`).join("")}
  ${sk.map((s, i) => { const [x, y] = pt(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--ln)"/>`; }).join("")}
  <polygon points="${sk.map((s, i) => pt(i, R * Math.max(4, s[1]) / 100).map(x => x.toFixed(1)).join(",")).join(" ")}" fill="color-mix(in srgb,#2ec4b6 34%,transparent)" stroke="#5fe0cf" stroke-width="2.5" stroke-linejoin="round"/>
  ${sk.map((s, i) => { const [x, y] = pt(i, R + 16), a = Math.abs(x - cx) < 8 ? "middle" : x > cx ? "start" : "end"; return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${a}">${esc(s[0])} <tspan font-weight="800" fill="var(--ink)">${s[1]}</tspan></text>`; }).join("")}
 </svg>`; };
const heatmap = h => { const DAY = 864e5, today = Math.floor(Date.now() / DAY), wd = (new Date().getUTCDay() + 6) % 7, start = today - 15 * 7 - wd; let cells = "", total = 0;
 for (let d = start; d <= today; d++) { const n = h[d] || 0; total += n; cells += `<i class="${n ? "l" + Math.min(4, n) : ""}" title="${fd(d * DAY)}: ${n} ta harakat"></i>`; }
 return `<div class="heat" role="img" aria-label="Oxirgi 16 haftadagi faollik: ${total} ta harakat">${cells}</div>`; };
const profileView = (c, pr, own, top) => {
 const pct = pr.next ? Math.round((pr.xp - pr.cur) / (pr.next - pr.cur) * 100) : 100, b = { ...pr.badges };
 if (own) b.oyin = gameResults().length > 0;
 const got = BADGES.filter(x => b[x.id]).length, gr = own ? gameResults() : [];
 return `<div class="pdark">${top || ""}<section class="band pd1"><div class="wrap prof">
  <div><div class="pass" style="--c:${esc(c.color || "#3949ab")}"><div class="band2"><span class="slot" aria-hidden="true"></span><div class="org"><span>Bilga</span><span>Talaba guvohnomasi</span></div></div>
   <div class="face" aria-hidden="true">${esc(initials(c.ism, c.fam))}</div>
   <div class="body"><h1>${esc(c.ism)} ${esc(c.fam)}</h1><span class="lv">${pr.level + 1}-daraja: ${esc(pr.levelName)}</span>
    ${c.motto ? `<p class="motto">«${esc(c.motto)}»</p>` : own ? `<p class="motto"><a href="#/sozlamalar">Shioringizni yozing</a></p>` : ""}
    <dl><dt>O'qish</dt><dd>${esc(c.uni)}</dd><dt>Yo'nalish</dt><dd>${esc(c.major)}</dd><dt>Kurs</dt><dd>${esc(courseName(c.course))}</dd><dt>Viloyat</dt><dd>${esc(c.region)}</dd>${c.email ? `<dt>Aloqa</dt><dd style="overflow-wrap:anywhere">${esc(c.email)}${c.phone ? `, ${esc(c.phone)}` : ""}</dd>` : ""}</dl>
    <div class="code"><span>ID ${esc(String(c.id || "").slice(1, 9).toUpperCase())}</span><span>${pr.stats.certs} sertifikat</span></div></div></div>
   ${(pr.tiers || []).length ? `<div class="ptiers"><span class="small">Bilga bosqichlari</span><div class="pills">${pr.tiers.slice(0, 4).map(t => tierChip(t.lvl, t.fieldN + (t.reserve ? ", Advanced zaxirasi" : ""))).join("")}</div></div>` : ""}
   ${own ? `<div class="acts noprint"><a class="btn" href="#/sozlamalar">Profilni tahrirlash</a><button class="btn" data-a="print">Rezyume sifatida chop etish</button></div>` : ""}</div>
  <div>
   <div class="xp"><div class="lb" style="margin:0 0 6px"><b>${pr.xp} XP</b><span class="muted">${pr.next ? `${pr.next - pr.xp} XP qoldi: ${esc((LEVELS[pr.level + 1] || [])[1] || "")}` : "Eng yuqori daraja"}</span></div><div class="tr"><i style="width:${pct}%"></i></div></div>
   <div class="kpis"><div class="kpi"><b>${pr.stats.programs}</b><span>firma dasturi yakunlangan</span></div><div class="kpi"><b>${pr.stats.tasks}</b><span>topshiriq bajarilgan</span></div><div class="kpi"><b>${pr.stats.avg ? pr.stats.avg + "%" : "–"}</b><span>o'rtacha natija</span></div><div class="kpi"><b>${pr.streak}</b><span>kunlik eng uzun seriya</span></div></div>
   <h2 style="margin-top:26px">Nishonlar <span class="muted" style="font-size:.6em">${got} / ${BADGES.length}</span></h2>
   <div class="badges">${BADGES.map(x => `<div class="bd${b[x.id] ? "" : " off"}" style="--c:${x.c}"><div class="disc"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[x.id] || ""}</svg></div><b>${esc(x.n)}</b><span>${esc(x.d)}</span></div>`).join("")}</div>
  </div></div></section>
 <section class="band pd2"><div class="wrap two eq">
  <div><h2>Ko'nikmalar</h2><p class="small muted">Bajarilgan topshiriqlar bo'yicha avtomatik hisoblanadi.</p>${radar(pr.skills)}</div>
  <div><h2>Faollik</h2><p class="small muted">Oxirgi 16 hafta. Har bir katak bir kun.</p>${heatmap(pr.heat)}
   <h3 style="margin-top:22px">So'nggi harakatlar</h3>${pr.timeline.length ? `<ul class="feed">${pr.timeline.slice(0, 8).map(x => `<li><time>${ago(x.at)}</time><span>${x.link && own ? `<a href="${esc(x.link)}">${esc(x.txt)}</a>` : esc(x.txt)}</span><span class="xpg">${x.xp ? "+" + x.xp + " XP" : ""}</span></li>`).join("")}</ul>` : `<p class="muted">Hali harakat yo'q.</p>`}</div>
 </div></section>
 <section class="band pd3"><div class="wrap two">
  <div><h2>Ish tajribasi</h2>${pr.work.length ? `<div class="cases">${pr.work.map(w => `<${own ? `a href="#/ish/${w.id}"` : "div"} class="cs" style="--c:${esc(w.color)}"><div><span class="tab">${esc(w.firm)}${w.virtual ? ", o'quv firmasi" : ""}</span><h3>${esc(w.t)}</h3></div><div class="pills">${stChip(w.status)}${w.avg != null ? `<span class="pill">${w.avg}%</span>` : ""}${w.invite ? `<span class="pill" style="background:var(--ok);color:#fff">Suhbatga taklif</span>` : ""}${w.cert ? `<span class="pill">Sertifikat</span>` : ""}</div></${own ? "a" : "div"}>`).join("")}</div>` : `<div class="empty">${own ? `Firma dasturlari shu yerda ko'rinadi. <a href="#/tavsiya">Menga mos dasturlar</a>` : "Hali firma dasturi yo'q."}</div>`}
   <h2 style="margin-top:30px">Mentorlar fikri</h2>${pr.reviews.length ? pr.reviews.map(r => `<blockquote class="quote" style="--c:${esc(r.color)}"><p>${esc(r.comment || "Izohsiz baho")}</p><footer>${esc(r.firm)}${r.virtual ? " (o'quv firmasi)" : ""} mentori, «${esc(r.task)}», ${r.score}%</footer></blockquote>`).join("") : `<p class="muted">Mentor bahosi yozma topshiriqdan keyin shu yerda chiqadi.</p>`}</div>
  <div><h2>Sertifikatlar</h2>${pr.certs.length ? `<div class="cases">${pr.certs.map(x => `<a class="cs" href="#/sertifikat/${esc(x.id)}"><div>${tierChip(x.lvl || "explorer")}<h3 style="font-size:16px;margin-top:6px">${esc(x.title)}</h3><p class="small">${x.firm ? esc(x.firm) + ", " : ""}${fd(x.date)}, ${esc(x.id)}</p></div><span class="slab">${x.score}%</span></a>`).join("")}</div>` : `<p class="muted">Hali sertifikat yo'q.</p>`}
   ${(pr.xcreds || []).length || own ? `<h2 style="margin-top:30px">Tashqi sertifikatlar</h2>${(pr.xcreds || []).length ? `<div class="pills">${pr.xcreds.map(x => `<span class="xpill">${esc(x.n)}<span>Bilga tasdiqlagan</span></span>`).join("")}</div>` : `<p class="muted">Yo'q.</p>`}${own ? `<p class="small" style="margin:8px 0 0"><a href="#/sertifikatlarim">Sertifikatlarim</a></p>` : ""}` : ""}
   <h2 style="margin-top:30px">Ochiq keyslar</h2>${pr.cases.length ? `<div class="scroll"><table><thead><tr><th>Keys</th><th>Natija</th></tr></thead><tbody>${pr.cases.map(x => `<tr><td>${own ? `<a href="#/keys/${x.id}">${esc(x.t)}</a>` : esc(x.t)}</td><td>${x.score != null ? x.score + "%" : "Jarayonda"}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${own ? `<a href="#/keyslar">Keyslar</a> bilan mashq qiling.` : "Yo'q."}</p>`}
   ${own ? `<h2 style="margin-top:30px">Kasb o'yinlari</h2>${gr.length ? `<div class="scroll"><table><thead><tr><th>O'yin</th><th>Eng yaxshi ball</th><th>Yulduz</th></tr></thead><tbody>${gr.map(x => `<tr><td>${esc(x.g.n)}</td><td>${esc(x.b.sc)}</td><td>${"★".repeat(+x.b.st || 0)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">Bu brauzerda hali o'yin yakunlanmagan. <a href="#/oyinlar">O'yinlar</a></p>`}` : ""}</div>
 </div></section></div>`; };
V.profil = async () => { if (need("student")) return ""; const [pr, rec] = await Promise.all([api("profile"), api("recommend")]), ext = extFor(myFields());
 return profileView(ME, pr, true) + `<section class="band noprint"><div class="wrap"><div class="sec-h"><div><h2 style="margin:0">Menga mos dasturlar</h2><p class="muted" style="margin:6px 0 0">Yo'nalishingiz va qiziqishlaringiz bo'yicha tanlandi.</p></div>${rec.length ? `<a class="btn" href="#/tavsiya">Hammasini ko'rish</a>` : ""}</div>
  ${rec.length ? `<div class="firms">${rec.slice(0, 3).map(recCard).join("")}</div>` : ""}${extBlock(rec.length ? ext : ext.length ? ext : EXT_PROGS, rec.length)}</div></section>`; };
V.talaba = async id => { if (need(["firm", "admin"])) return ""; const r = await api("studentProfile", { id }); return profileView(r.card, r.profile, false, `<div class="pdbar noprint"><a class="crumb" href="${ME.role === "firm" ? "#/boshqaruv/nomzodlar" : "#/admin/foydalanuvchilar"}">Nomzodlarga qaytish</a></div>`); };

// ---------- everyone: notifications, settings ----------
V.xabarlar = async () => { if (need()) return ""; const ns = await api("notes");
 setTimeout(() => { if (ns.some(n => !n.read)) api("readNotes").then(() => { ME.unread = 0; header(curNav); }).catch(() => {}); }, 600);
 return `<section class="band"><div class="wrap" style="max-width:820px"><h1>Xabarlar</h1>${ns.length ? `<ul class="notes">${ns.map(n => `<li><a href="${esc(n.link || "#/")}" class="${n.read ? "" : "new"}"><b style="display:block">${esc(n.txt)}</b><span class="small muted">${ago(n.at)}</span></a></li>`).join("")}</ul>` : `<div class="empty">Hozircha xabar yo'q. Ariza, mentor bahosi va takliflar haqida shu yerda xabar beramiz.</div>`}</div></section>`; };

V.sozlamalar = () => { if (need()) return ""; const u = ME, st = u.role === "student";
 return `<section class="band"><div class="wrap two"><div><h1>Sozlamalar</h1>
  <form class="form" id="me" novalidate><h2 style="margin:0">Shaxsiy ma'lumotlar</h2>
   <div class="row2"><label><span>Ism</span><input type="text" id="s_ism" value="${esc(u.ism)}"></label><label><span>Familiya</span><input type="text" id="s_fam" value="${esc(u.fam)}"></label></div>
   ${st ? `<label><span>O'qish joyi</span><input type="text" id="s_uni" list="unis" value="${esc(u.uni)}"><datalist id="unis">${UNIS.map(x => `<option value="${esc(x)}">`).join("")}</datalist></label>
   <div class="row2"><label><span>Yo'nalish</span><input type="text" id="s_maj" list="majors" value="${esc(u.major)}"><datalist id="majors">${MAJORS.map(m => `<option value="${esc(m.n)}">`).join("")}</datalist></label>
   <label><span>Kurs</span><select id="s_kurs">${COURSES.map(c => `<option value="${c[0]}"${c[0] === u.course ? " selected" : ""}>${esc(c[1])}</option>`).join("")}</select></label></div>
   <label><span>Viloyat</span>${regionSelect("s_vil", u.region)}</label>
   <div><span class="lbl">Qiziq sohalar</span>${fieldChecks("s_int", u.interests)}</div>
   <label><span>Telefon</span><input type="tel" id="s_tel" value="${esc(u.phone)}"></label>
   <h2 style="margin:10px 0 0">Profil ko'rinishi</h2>
   <div><span class="lbl">Guvohnoma rangi</span><div class="sw" role="radiogroup" aria-label="Guvohnoma rangi">${COLORS.map(c => `<label style="--c:${c}" title="${c}"><input type="radio" name="s_col" value="${c}"${c === u.color ? " checked" : ""} aria-label="Rang ${c}"></label>`).join("")}</div></div>
   <label><span>Shior <span class="hint">profilingizda qo'shtirnoq ichida chiqadi, 120 belgigacha</span></span><input type="text" id="s_mot" maxlength="120" value="${esc(u.motto)}" placeholder="Masalan: Raqamlar ortidagi odamlarni ko'raman"></label>
   <label class="chk"><input type="checkbox" id="s_vis"${u.visible ? " checked" : ""}><span>Hamkor firmalar profilimni ko'ra oladi (talent qidiruvi)</span></label>
   <label class="chk"><input type="checkbox" id="s_con"${u.contact ? " checked" : ""}><span>Firmalar email va telefonimni ko'rib, bog'lana oladi</span></label>
   <label class="chk"><input type="checkbox" id="s_pool"${u.pool ? " checked" : ""}><span>Iste'dodlar bazasida ko'rinaman: ish beruvchilar meni yo'nalish va bosqich bo'yicha topib, taklif yubora oladi</span></label>` :
   `<label><span>Lavozim</span><input type="text" id="s_pos" value="${esc(u.pos || "")}"></label>`}
   <p class="err" id="er" hidden></p><div class="acts" style="margin:0"><button class="btn pri" type="submit">Saqlash</button></div>
  </form></div>
  <aside><div class="panel"><h3>Hisob</h3><p class="small" style="margin:0 0 4px">${esc(u.email)}</p><p class="small muted">${esc(roleName(u.role))}${u.firm ? `, ${esc(u.firm.n)}` : ""}. Ro'yxatdan o'tgan: ${fd(u.created)}</p><button class="btn" data-a="out">Chiqish</button></div>
   <div class="panel"><h3>Parolni o'zgartirish</h3><form class="form" id="pw" novalidate><label><span>Joriy parol</span><input type="password" id="pw_o" autocomplete="current-password"></label><label><span>Yangi parol</span><input type="password" id="pw_n" autocomplete="new-password"></label><p class="err" id="er2" hidden></p><button class="btn" type="submit">Parolni yangilash</button></form></div>
   ${u.role !== "admin" ? `<div class="panel"><h3>Hisobni o'chirish</h3><p class="small">${st ? "Profil, ishlar va sertifikatlar butunlay o'chadi." : "Firma hisobingiz o'chadi, firma ma'lumotlari qoladi."} Buni qaytarib bo'lmaydi.</p><form class="form" id="del" novalidate><label><span>Tasdiqlash uchun parol</span><input type="password" id="del_p" autocomplete="current-password"></label><p class="err" id="er3" hidden></p><button class="btn bad" type="submit">Hisobni o'chirish</button></form></div>` : ""}

  </aside></div></section>`; };
