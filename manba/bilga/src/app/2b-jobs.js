// ---------- jobs: partner firms' vacancies applied for on Bilga; outside vacancies (hh.uz, ARGOS, company sites) link to their source ----------
const KINDN = { ish: "Doimiy ish", stajirovka: "Stajirovka" }, FMTN = { ofis: "Ofisda", masofaviy: "Masofaviy", aralash: "Aralash" };
const AST = { yangi: ["Yuborildi", ""], korildi: ["Ko'rib chiqildi", "active"], suhbat: ["Suhbatga chaqirildi", "done"], rad: ["Qabul qilinmadi", "rejected"], qabul: ["Ishga qabul qilindi", "done"] };
const appChip = s => `<span class="st ${AST[s] ? AST[s][1] : ""}">${esc(AST[s] ? AST[s][0] : s)}</span>`;
const IC2 = {
 brief: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="7" width="17" height="12" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12h17"/></svg>`,
 coin: `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/></svg>`,
 up: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l6-6 4 4 6-7"/><path d="M14 8h6v6"/></svg>`,
 star: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.3 6.6 19.2l1.3-6-4.5-4 6-.6z"/></svg>`,
 out: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>`
};
const myFields = () => { if (!ME || ME.role !== "student") return []; const m = MAJORS.find(x => x.n === ME.major); return [...new Set([...(m ? m.f : []), ...(ME.interests || [])])]; };
const jobScore = j => { const f = myFields(); return (f[0] === j.field ? 3 : f.includes(j.field) ? 2 : 0) + (ME && ME.region === j.region ? 1 : 0); };
const isExt = j => j.src !== "firm";
const srcChip = j => j.src === "firm" ? `<span class="srcb">Bilga orqali ariza</span>` : `<span class="srcb ext">${esc(j.source)}</span>`;
const jobRow = j => { const done = j.prep && j.prep.mine && j.prep.mine.status === "done";
 return `<a class="jr" href="#/vakansiya/${j.id}"><span class="flg" style="--fc:${esc(j.color)}" aria-hidden="true">${esc(firmInitial({ n: j.org }))}</span>
  <div class="jb"><p class="pf">${esc(j.org)} ${srcChip(j)}</p><h3>${esc(j.t)}</h3>
  <ul class="meta"><li>${IC.pin}${esc(j.region)}</li><li>${IC2.brief}${KINDN[j.kind] || ""}, ${(FMTN[j.format] || "").toLowerCase()}</li>${j.pay && !isExt(j) ? `<li>${IC2.coin}${esc(j.pay)}</li>` : ""}</ul></div>
  <div class="jp">${j.prep ? `<span class="prep${done ? " ok" : ""}">${done ? `${IC.check}Tayyorlov dasturi bajarilgan` : `Tayyorlov: ${esc(j.prep.t)}`}</span>` : ""}</div></a>`; };

// jobs are recommended by interest: students start from their major and interests, guests pick fields themselves
let jf = { k: null, who: "", t: "all", r: "", org: "" };
const JTYPE = [["all", "Hammasi"], ["staj", "Stajirovka"], ["ish", "Doimiy ish"], ["remote", "Masofaviy"], ["bilga", "Bilga orqali ariza"]];
const jfReset = () => { jf = { k: myFields(), who: ME ? ME.id : "", t: "all", r: "", org: "" }; };
V.ishlar = async () => { const all = await api("jobs"); if (jf.k == null || jf.who !== (ME ? ME.id : "")) jfReset(); jf.org = qs.org || "";
 const k = jf.k, byK = !jf.org && k.length;
 const ok = j => !(jf.t === "staj" && j.kind !== "stajirovka") && !(jf.t === "ish" && j.kind !== "ish") && !(jf.t === "remote" && j.format === "ofis") && !(jf.t === "bilga" && j.src !== "firm") && !(jf.r && j.region !== jf.r) && !(jf.org && j.org !== jf.org) && !(byK && !k.includes(j.field));
 const sc = j => (k[0] === j.field ? 2 : k.includes(j.field) ? 1 : 0) + (ME && ME.region === j.region ? 1 : 0);
 const list = all.filter(ok).sort((a, b) => sc(b) - sc(a) || b.created - a.created), mine = ME && ME.role === "student";
 const sel = (id, label, opts, v) => `<label class="fs${v && v !== "all" ? " on" : ""}"><span>${label}</span><select id="${id}">${opts.map(([x, t]) => `<option value="${esc(x)}"${x === v ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
 return `<section class="band cat jhead"><div class="wrap">
  <h1>Sizga mos ishlar</h1><p class="lead">${mine ? "Yo'nalishingiz va qiziqishlaringiz bo'yicha tanlandi. Sohalarni o'zgartirib ko'rishingiz mumkin." : "Qiziqqan sohalaringizni tanlang: shu sohalardagi stajirovka va ish o'rinlari tavsiya etiladi."}</p>
  <div class="qf" role="group" aria-label="Qiziqqan sohalar">${FIELDS.map(f => `<button class="chip${k.includes(f.id) ? " on" : ""}" data-jk="${f.id}" aria-pressed="${k.includes(f.id)}">${esc(f.n)}</button>`).join("")}</div>
  <div class="fsel">${sel("jf_t", "Turi", JTYPE, jf.t)}${sel("jf_r", "Viloyat", [["", "Hammasi"], ...REGIONS.map(x => [x, x])], jf.r)}${jf.org ? `<span class="fs on"><span>Firma</span><b style="padding:9px 6px">${esc(jf.org)}</b></span>` : ""}${jf.t !== "all" || jf.r || jf.org ? `<button class="lnk" data-a="jfclear">Tozalash</button>` : ""}</div>
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap two wide1"><div>
  <p class="count">${byK ? `${list.length} ta mos vakansiya` : `${list.length} ta vakansiya`}</p>
  <div class="jlist">${list.map(jobRow).join("") || `<div class="empty">${byK ? "Tanlangan sohalarda hozircha vakansiya yo'q. Boshqa sohani ham tanlab ko'ring." : "Bu tanlov bo'yicha vakansiya yo'q."}</div>`}</div>
  <p class="small muted" style="margin-top:14px">Tashqi saytlardan olingan e'lonlar o'sha sayt havolasi bilan beriladi, ariza ham o'sha yerda topshiriladi. E'lon yopilgan bo'lishi mumkin: sanasi har bir e'londa ko'rsatilgan.</p></div>
  <aside class="side">
   <div class="sc2"><h3>Davlat xizmatida ishlash</h3><p class="small">Davlat fuqarolik xizmatidagi bo'sh lavozimlar yagona ochiq portalda e'lon qilinadi va tanlov o'sha yerda o'tadi.</p><a class="btn wide" href="https://vacancy.gov.uz/" target="_blank" rel="noopener">vacancy.gov.uz portali ${IC2.out}</a><p class="small muted" style="margin:10px 0 0">Bilga'dagi «Hududiy rivojlanish» va «Budjet tahlili» dasturlari davlat organlaridagi ishga yaqin vazifalar bilan tayyorlaydi.</p></div>
   <div class="sc2"><h3>Ish beruvchimisiz?</h3><p class="small">Vakansiyangizni Bilga'ga joylang: nomzodlar ariza bilan birga dastur natijasini yuboradi.</p><a class="btn wide" href="#/hamkorlar">Vakansiya joylash</a></div>
  </aside>
 </div></section>`; };

V.vakansiya = async id => { const j = await api("job", { id }), p = j.prep, done = p && p.mine && p.mine.status === "done", ext = isExt(j);
 const when = j.collected ? j.collected.split("-").reverse().join(".") : "";
 let cta;
 if (ext) cta = `<a class="btn pri wide" href="${esc(j.url)}" target="_blank" rel="noopener">${esc(j.source)} saytida ariza berish ${IC2.out}</a><p class="small muted" style="margin:10px 0 0">E'lon ${esc(j.source)} saytidan olingan${when ? `, ${when} holatiga` : ""}. To'liq shartlar va ariza o'sha yerda.</p>`;
 else if (!ME) cta = `<a class="btn pri wide" href="#/royxat?keyin=${encodeURIComponent("/vakansiya/" + j.id)}">Ariza uchun ro'yxatdan o'ting</a><p class="small muted acen">Hisobingiz bormi? <a href="#/kirish?keyin=${encodeURIComponent("/vakansiya/" + j.id)}">Kiring</a></p>`;
 else if (ME.role !== "student") cta = `<p class="small" style="margin:0">Vakansiyaga talaba hisobi bilan ariza beriladi.</p>`;
 else if (j.mine) cta = `<p style="margin:0 0 6px">${appChip(j.mine.status)}</p><p class="small muted" style="margin:0">Ariza ${fd(j.mine.at)} da yuborilgan. Holat o'zgarsa, xabar keladi.</p>`;
 else cta = `<form id="japp" data-id="${j.id}" class="form" novalidate><label><span>Firmaga qisqa xat <span class="hint">ixtiyoriy</span></span><textarea id="ja_n" class="sm" maxlength="1000" placeholder="Nega aynan shu ish sizni qiziqtiradi"></textarea></label><p class="err" id="er" hidden></p><button class="btn pri wide" type="submit">Ariza yuborish</button><p class="small muted" style="margin:0">Firma profilingizni, aloqa ma'lumotlaringizni${p ? " va dastur natijangizni" : ""} ko'radi.</p></form>`;
 const prep = !p ? "" : `<div class="sc2 prepbox"><h3>${done ? "Siz tayyorsiz" : "Avval tayyorlaning"}</h3>
  <a class="cs" href="#/dastur/${p.id}" style="padding:12px 14px"><div><b>${esc(p.t)}</b><p class="small">Mentor bilan, masofadan</p></div><span class="go">${done ? `${p.mine.avg}%` : p.mine ? "Davom ettirish" : "Ko'rish"}</span></a>
  <p class="small" style="margin:10px 0 0">${done ? `Dasturni ${p.mine.avg}% bilan bajargansiz. Sertifikatingizni arizaga ilova qiling.` : ext ? "Shu lavozimdagi ishga yaqin vazifalar. Sertifikatni arizangizga ilova qilishingiz mumkin." : "Shu dasturni tugatganlarning arizasi firmaga birinchi ko'rsatiladi."}</p></div>`;
 return `<section class="band ds" style="--fc:${esc(j.color)};--c:${esc(FB(j.field).c)}"><div class="wrap">
  <nav class="crumb2" aria-label="Yo'l"><a href="#/ishlar">Ishlar</a><span aria-hidden="true">/</span><span>${esc(j.org)}</span></nav>
  <div class="dsf" style="pointer-events:none"><span class="flg" aria-hidden="true">${esc(firmInitial({ n: j.org }))}</span>${esc(j.org)}</div>
  <div class="pills" style="margin:14px 0 10px">${ext ? `<span class="nb off">${esc(j.source)} e'loni</span>` : `<span class="nb open">Bilga orqali ariza</span>`}</div>
  <h1>${esc(j.t)}</h1>${j.orig && j.orig !== j.t ? `<p class="muted" style="margin:-4px 0 8px">Manbadagi nomi: ${esc(j.orig)}</p>` : ""}
  <ul class="meta wide"><li>${IC.pin}${esc(j.region)}</li><li>${IC2.brief}${KINDN[j.kind] || ""}, ${(FMTN[j.format] || "").toLowerCase()}</li>${j.pay && !ext ? `<li>${IC2.coin}${esc(j.pay)}</li>` : ""}<li>${IC.tag}${esc(FB(j.field).n)}</li>${j.deadline ? `<li>${IC.clock}${esc(j.deadline.split("-").reverse().join("."))} gacha</li>` : ""}</ul>
 </div></section>
 <section class="band"><div class="wrap dsb">
  <div><h2>Ish haqida</h2><p style="white-space:pre-wrap">${esc(j.about)}</p>
   ${j.reqs.length ? `<h3 style="margin-top:24px">Talablar</h3><ul class="ticks col">${j.reqs.map(r => `<li>${IC.check}${esc(r)}</li>`).join("")}</ul>` : ""}
   <h3 style="margin-top:24px">Qanday topshiriladi</h3><p>${ext ? `Bu e'lon ${esc(j.source)} saytida joylashgan. Talablar, ish sharoiti va ariza o'sha sahifada. Bilga sizga shu ishga mos amaliyot dasturi bilan oldindan tayyorlanishga yordam beradi.` : `Ariza Bilga orqali to'g'ridan-to'g'ri ${esc(j.org)}ga boradi. Firma arizani ko'rib chiqqach, holat o'zgargani haqida xabar olasiz: ko'rib chiqildi, suhbatga chaqirildi yoki qabul qilindi.`}</p></div>
  <aside class="side"><div class="sc2">${cta}</div>${prep}</aside>
 </div></section>`; };
