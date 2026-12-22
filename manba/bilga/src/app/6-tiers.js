// ---------- levels: Explorer, Pro, Advanced; admission rounds, entry exams, grading, talent pool ----------
const TB = id => TIERS.find(t => t.id === id) || TIERS[0];
const tierChip = (id, extra) => `<span class="tier t-${esc(id)}">${esc(TB(id).n)}${extra ? ` <span>${esc(extra)}</span>` : ""}</span>`;
const pctBar = (v, w) => `<span class="pbar"><i style="width:${Math.max(0, Math.min(100, v || 0))}%"></i></span>`;
const PART_N = Object.fromEntries([...RULES.pro.parts, ...RULES.advanced.parts].map(p => [p[0], p[1]]));
const NEED_N = { expl: "Tushuntirish", port: "Portfolio", def: "Himoya" };
const RES = { otdi: ["Qabul qilindingiz", "ok"], zaxira: ["Zaxiradasiz", "wait"], otmadi: ["Bu safar o'tmadingiz", "no"] };

// the staircase used on the home page and on the rules page
const tierLadder = short => `<ol class="tl3${short ? " short" : ""}">${TIERS.map((t, i) => `<li class="t-${t.id}" style="--i:${i}"><span class="tier t-${t.id}">${esc(t.n)}</span><b>${esc(t.uz)}</b><span class="en">${esc(t.en)}</span>
 ${short ? `<details class="tdet"><summary>Batafsil</summary>` : ""}<p>${esc([
  "Hamma uchun ochiq. Kasbni real vazifalarda sinab ko'rasiz, birinchi loyihangizni qilasiz va sertifikat olasiz.",
  "Explorer sertifikati va kirish imtihoni asosida. Firma mentori bilan murakkabroq vazifalar, professional portfolio.",
  "Qat'iy saralash: kuchli sinov, portfolio tahlili va himoya. O'rinlar cheklangan, ish beruvchilar uchun eng tayyor nomzodlar."][i])}</p>
 <span class="small muted">${esc(t.entry)}</span>${short ? "</details>" : ""}</li>`).join("")}</ol>`;
const homeTiers = () => `<section class="band"><div class="wrap">
 <div class="sec-h"><div><h2 style="margin:0">Avval yo'l top, keyin yo'l qoldir</h2><p class="muted" style="margin:6px 0 0">Uch bosqich, har birining o'z sertifikati bor.</p></div><a class="btn" href="#/bosqichlar">Baholash tartibi</a></div>
 ${tierLadder(true)}</div></section>`;

// ---------- public: rules of selection and evaluation ----------
const weightRows = l => `<ul class="wts">${RULES[l].parts.map(([k, n, w]) => `<li><span>${esc(n)}</span><span class="pbar"><i style="width:${w * 2.5}%"></i></span><b>${w}%</b></li>`).join("")}</ul>`;
V.bosqichlar = () => `<section class="band tight"><div class="wrap"><h1>Bosqichlar va baholash tartibi</h1><p class="lead" style="max-width:60ch">Bilga'da hamma boshlay oladi. Pro va Advanced bosqichlari esa faqat natija bilan ochiladi: shunda har bir sertifikatning qadri bor.</p>
 ${tierLadder()}</div></section>
<section class="band" style="background:var(--mist)"><div class="wrap ab" style="align-items:start">
 <div><h2>Pro bosqichiga o'tish</h2><p>Kirish sharti: shu yo'nalishda kamida bitta Explorer dasturini sertifikat bilan yakunlash. Keyin qabul oqimida kirish imtihonini topshirasiz.</p>
  <p>Imtihon topshiriqlari Bilga shartnoma tuzgan firmalarning real ish vazifalaridan olinadi. Bunday topshiriqlar hali kiritilmagan yo'nalishlarda Bilga jamoasi tuzgan topshiriqlar beriladi.</p>
  <p>Natija bitta ko'rsatkich: aniqlik foizi, ya'ni barcha topshiriqlar bo'yicha o'rtacha natija. Aniqlik kamida ${RULES.pro.pass}% bo'lsa, Pro bosqichiga o'tasiz.</p></div>
 <div><h2>Advanced bosqichiga o'tish</h2><p>Kirish sharti: shu yo'nalishda Pro sertifikati. Tezkor yo'l: kamida 2 ta Explorer sertifikati va amaliy topshiriqlarda 85% dan yuqori natija. Ball tarkibi:</p>${weightRows("advanced")}
  <p class="small">O'tish uchun jami kamida <b>${RULES.advanced.pass} ball</b>, ${RULES.advanced.gates.map(([k, m]) => `«${esc(PART_N[k])}» kamida ${m}%`).join(" va ")}. O'rinlar cheklangan: chegaradan o'tganlar ball bo'yicha joylashadi, o'rin yetmaganlar zaxiraga yoziladi va o'rin bo'shasa birinchi taklif oladi.</p></div>
</div></section>
<section class="band"><div class="wrap ab" style="align-items:start">
 <div><h2>Kirish sinovi qanday o'tadi</h2><ul class="ticks col">
  <li>${IC.check}Hisob va test javoblari avtomatik tekshiriladi: to'g'ri javob 100%, noto'g'ri javob 0%.</li>
  <li>${IC.check}Yozma javoblarni AI yoki mentor baholash mezonlari asosida 0 dan 100% gacha baholaydi. Nomzod nomi ko'rinmaydi, faqat shifr.</li>
  <li>${IC.check}Bilga jamoasi tuzgan topshiriqlarda har bir talaba o'z raqamlari bilan ishlaydi: do'stingizning javobi sizga to'g'ri kelmaydi.</li>
  <li>${IC.check}Vaqt cheklangan: Pro imtihoni ${RULES.pro.mins} daqiqa, Advanced sinovi ${RULES.advanced.mins} daqiqa.</li>
  <li>${IC.check}Advanced nomzodlari mentor bilan jonli himoyadan o'tadi.</li>
  <li>${IC.check}Har qabul oqimida bitta urinish. Natijalar qabul yopilgach, hammaga bir vaqtda e'lon qilinadi.</li></ul></div>
 <div><h2>Sun'iy intellekt va halollik</h2>
  <p>AI kelajakdagi ishning bir qismi, shuning uchun Explorer topshiriqlarida undan yordamchi sifatida foydalanish taqiqlanmaydi: yozma javobda qanday foydalanganingizni belgilaysiz va mentor buni hisobga oladi.</p>
  <p>Kirish sinovida talabalar AI'dan foydalanmaydi. Biz AI-detektorlarga ishonmaymiz: ular xato qiladi. O'rniga bilimni tekshiradigan sinov tuzamiz: shaxsiy raqamlar, vaqt chegarasi, yangi shartga tushuntirish va himoya.</p>
  <p class="small muted">Sinov paytida sahifadan chiqishlar va matn joylashtirish soni yoziladi. Bu faqat baholovchi uchun qo'shimcha signal: hech kim faqat shu signal sababli ayblanmaydi.</p></div>
</div></section>
<section class="band" style="background:var(--mist)"><div class="wrap ab" style="align-items:start">
 <div><h2>Natija va qayta topshirish</h2><p>Har bir nomzod ball tarkibini va nimani yaxshilash kerakligini ko'radi. O'tolmaganlar keyingi qabul oqimida qayta topshiradi, Advanced'ga o'tolmaganlar Pro darajasida rivojlanishni davom ettiradi.</p>
  <p>Hech kim yo'qolib ketmaydi: istagan talaba <b>iste'dodlar bazasiga</b> qo'shilishi mumkin. Ish beruvchilar u yerda yo'nalish va bosqich bo'yicha nomzod qidiradi va taklif yuboradi.</p></div>
 <div><h2>Sertifikatlar</h2><ul class="ticks col">
  <li>${IC.check}<span><b>Bilga Explorer sertifikati</b>: kasbiy izlanish va boshlang'ich amaliy topshiriqlarni bajargani.</span></li>
  <li>${IC.check}<span><b>Bilga Pro sertifikati</b>: kasbiy topshiriqlar bo'yicha saralash va baholashdan o'tgani.</span></li>
  <li>${IC.check}<span><b>Bilga Advanced sertifikati</b>: Advanced dasturini barcha bosqichlari bilan yakunlagani.</span></li></ul>
  <p class="small muted">Har bir sertifikatni raqami bo'yicha tekshirish mumkin. O'quv firmasi dasturi sertifikati talabani firmaning rasmiy xodimi yoki stajyori deb ko'rsatmaydi.</p>
  <div class="acts"><a class="btn pri" href="${ME ? "#/kabinet" : "#/royxat"}">${ME ? "Mening yo'lim" : "Explorer'dan boshlash"}</a><a class="btn" href="#/tekshir">Sertifikatni tekshirish</a></div></div>
</div></section>`;

// ---------- student: my path through the levels ----------
const stepCell = (f, lvl) => {
 const s = f[lvl], r = s.round, at = s.attempt, n = TB(lvl).n;
 if (s.admitted) return ["done", `Qabul qilingansiz${s.certs ? `, ${s.certs} ta sertifikat` : ""}`, `<a class="btn sm" href="#/firmalar?bosqich=${lvl}">${n} dasturlari</a>`];
 if (at && at.status === "started" && at.inRound) return ["cur", "Sinov boshlangan", `<a class="btn pri sm" href="#/qabul/${at.id}">Davom ettirish</a>`];
 if (at && at.status === "sent" && !at.result) return ["cur", "Javoblar yuborilgan: natija qabul yopilgach e'lon qilinadi", `<a class="btn sm" href="#/qabul/${at.id}">Ko'rish</a>`];
 if (at && at.result === "zaxira") return ["cur", "Zaxiradasiz: o'rin bo'shasa birinchi taklif sizga", `<a class="btn sm" href="#/qabul/${at.id}">Natija</a>`];
 const retry = at && at.result === "otmadi";
 if (s.eligible && r && !(at && at.inRound)) return ["cur", `${retry ? "Oldingi urinish: o'tmadingiz. " : ""}Qabul ${fd(r.deadline)} gacha ochiq`, `${retry ? `<a class="btn sm" href="#/qabul/${at.id}">Natija</a>` : ""}<a class="btn pri sm" href="#/qabul/boshlash/${r.id}">${retry ? "Qayta topshirish" : "Kirish sinovi"}</a>`];
 if (s.eligible) return ["cur", retry ? "O'tmadingiz: keyingi qabul oqimini kuting" : "Keyingi qabul oqimi e'lon qilinadi", retry ? `<a class="btn sm" href="#/qabul/${at.id}">Natija</a>` : ""];
 return ["lock", s.why, ""];
};
const pathBlock = p => {
 if (!p.fields.length) return "";
 return `<div class="sec-h" style="margin-top:36px"><div><h2 style="margin:0">Mening yo'lim</h2><p class="muted" style="margin:6px 0 0">Explorer, Pro va Advanced: har bir bosqich natija bilan ochiladi.</p></div><a class="btn" href="#/bosqichlar">Qoidalar</a></div>
 <div class="paths">${p.fields.slice(0, 3).map(f => { const ex = f.explorer;
  const c1 = ex.programs ? ["done", `${ex.certs} ta sertifikat, amaliy natija ${ex.avg}%`, ""] : ["cur", ex.tasks ? `Amaliy natija ${ex.avg}%. Pro uchun Explorer dasturini sertifikat bilan yakunlang` : "Kasbni sinab ko'ring: dastur yoki ochiq keys bilan boshlang", `<a class="btn pri sm" href="#/soha/${f.field}">Boshlash</a>`];
  const cells = [["explorer", c1], ["pro", stepCell(f, "pro")], ["advanced", stepCell(f, "advanced")]];
  return `<div class="path"><h3>${esc(f.fieldN)}</h3><ol class="lad3">${cells.map(([l, [st, t, b]]) => `<li class="${st}"><span class="tier t-${l}">${esc(TB(l).n)}</span><p>${esc(t)}</p>${b}</li>`).join("")}</ol></div>`; }).join("")}</div>
 <label class="poolask"><input type="checkbox" id="poolq"${p.pool ? " checked" : ""}><span><b>Iste'dodlar bazasida ko'rinish</b><br><span class="small muted">Ish beruvchilar sizni yo'nalish va bosqich bo'yicha topib, taklif yubora oladi. Aloqa ma'lumotlaringiz faqat sozlamalarda ruxsat bersangiz ko'rinadi.</span></span></label>`; };

// ---------- the entry exam ----------
const EXK = id => "bilga-exam:" + id;
const exLoad = id => { try { return JSON.parse(localStorage.getItem(EXK(id))) || {}; } catch (e) { return {}; } };
const exSave = (id, o) => { try { localStorage.setItem(EXK(id), JSON.stringify(o)); } catch (e) {} };
let EXS = null, exTimer = 0;
V.qabul = async (a, b) => { if (need("student")) return ""; return a === "boshlash" ? examStartView(b) : examView(a); };
const examStartView = async rid => {
 const [rs, p] = await Promise.all([api("rounds"), api("path")]), r = rs.find(x => x.id === rid);
 if (!r) return `<section class="band"><div class="wrap"><div class="empty"><p>Bu qabul oqimi yopilgan yoki topilmadi.</p><a class="btn" href="#/kabinet">Kabinet</a></div></div></section>`;
 const f = p.fields.find(x => x.field === r.field), s = f ? f[r.lvl] : null, adv = r.lvl === "advanced";
 const block = !s ? "Bu yo'nalish profilingizda yo'q: sozlamalarda qiziqishlaringizga qo'shing." : s.admitted ? "Siz bu bosqichga allaqachon qabul qilingansiz." : s.attempt && s.attempt.inRound ? "Bu qabul oqimida sinovni allaqachon boshlagansiz." : !s.eligible ? s.why : "";
 return `<section class="band tight"><div class="wrap"><a class="crumb" href="#/kabinet">Kabinet</a><h1>${esc(TB(r.lvl).n)} kirish sinovi: ${esc(r.fieldN)}</h1><p class="muted">Qabul ${fd(r.deadline)} gacha ochiq${r.seats ? `, ${r.seats} ta o'rin` : ""}.</p></div></section>
 <section class="band" style="padding-top:0"><div class="wrap two"><div>
  ${block ? `<div class="fb no"><b>Hozir boshlab bo'lmaydi</b>${esc(block)}</div><div class="acts"><a class="btn" href="#/bosqichlar">Qoidalar</a><a class="btn pri" href="#/kabinet">Kabinet</a></div>` : `
  <form class="form wide" id="xstart" data-id="${esc(r.id)}" novalidate>
   <div class="panel"><h3>Sinov qoidalari</h3><ul class="ticks col small">
    <li>${IC.check}Vaqt: ${RULES[r.lvl].mins} daqiqa. Taymer boshlash tugmasini bosganingizda ishga tushadi va to'xtamaydi.</li>
    <li>${IC.check}${adv ? "3 ta hisob savoli va reja yozish. Raqamlar faqat sizga tegishli." : r.bank ? `${r.tasks} ta topshiriq: Bilga shartnoma tuzgan firmalarning real ish vazifalari.` : `${r.tasks} ta topshiriq: 2 ta hisob savoli va yozma tushuntirish. Raqamlar faqat sizga tegishli.`}</li>
    <li>${IC.check}${adv ? "Tushuntirish kamida 600 belgi." : "Yozma javobning eng kam uzunligi har bir topshiriqda ko'rsatilgan."} Vaqt tugasa, yozganlaringiz o'zi yuboriladi.</li>
    <li>${IC.check}AI, boshqa odam yordami va tayyor javoblardan foydalanilmaydi. Sahifadan chiqishlar va matn joylashtirish soni yoziladi.</li>
    <li>${IC.check}Bu qabul oqimida bitta urinish. Natija qabul yopilgach e'lon qilinadi.</li></ul></div>
   ${adv ? `<label><span>Motivatsiya xati <span class="hint">kamida 150 belgi</span></span><textarea id="xs_m" placeholder="Nega Advanced dasturiga kirmoqchisiz, qaysi natijalaringiz bilan faxrlanasiz?"></textarea></label>
   <label><span>Portfolio havolalari <span class="hint">ixtiyoriy, har qatorda bittadan, 3 tagacha</span></span><textarea id="xs_l" class="sm" placeholder="https://..."></textarea></label>
   <p class="small muted" style="margin:0">Advanced arizasi bilan ismingiz va aloqa ma'lumotlaringiz baholovchi mentorlarga ochiladi: himoya suhbati uchun kerak.</p>` : ""}
   <label class="chk"><input type="checkbox" id="xs_ok"><span>Sinovni o'zim, AI va boshqalar yordamisiz bajaraman</span></label>
   <p class="err" id="er" hidden></p><button class="btn pri" type="submit">Sinovni boshlash</button></form>`}
 </div><aside><div class="panel">${adv ? `<h3>Ball qanday hisoblanadi</h3>${weightRows(r.lvl)}<p class="small muted" style="margin:10px 0 0">O'tish chegarasi: ${RULES[r.lvl].pass} ball.</p>` : proRule()}</div></aside></div></section>`; };
const proRule = () => `<h3>Natija qanday hisoblanadi</h3><p class="small">Aniqlik foizi: barcha topshiriqlar bo'yicha o'rtacha natija. Hisob va test javoblari avtomatik tekshiriladi, yozma javoblar mezonlar bo'yicha baholanadi.</p><p class="small muted" style="margin:0">O'tish chegarasi: ${RULES.pro.pass}%.</p>`;

const KN = { num: "hisob", choice: "test", text: "yozma" };
const ansOf = t => t.k === "choice" ? (t.v === "" || t.v == null ? "" : esc(t.opts[t.v] || "")) : t.k === "num" ? (t.v ? `${esc(t.v)} ${esc(t.unit)}` : "") : "";
const proAnswers = (x, h) => `<h2 style="margin-top:32px">${h || "Javoblaringiz"}</h2><div class="panel">${x.sit ? `<p style="margin:0 0 12px">${esc(x.sit)}</p>` : ""}${x.tasks.map((t, i) => {
  const a = t.k === "text" ? (t.v ? `<span style="white-space:pre-wrap">${esc(t.v)}</span>` : "") : ansOf(t), has = t.sc !== undefined;
  const mark = !has ? "" : t.k === "text" ? ` <span class="st${t.sc == null ? "" : t.sc >= 70 ? " done" : " pending"}">${t.sc == null ? (x.result ? "baholanmadi" : "baholash kutilmoqda") : t.sc + "%"}</span>` : t.sc === 100 ? ` <span class="st done">to'g'ri</span>` : ` <span class="st rejected">to'g'ri javob: ${t.k === "num" ? `${fmtN(t.a)} ${esc(t.unit)}` : esc(t.opts[t.ok])}</span>`;
  return `<div class="xa"><p class="small muted" style="margin:0">${i + 1}-topshiriq, ${KN[t.k]}</p>${t.sit ? `<p class="small" style="margin:2px 0 0">${esc(t.sit)}</p>` : ""}<p class="small" style="margin:2px 0 0"><b>${esc(t.p)}</b></p><p style="margin:4px 0 0">${a || "<span class=\u0027muted\u0027>javob yo'q</span>"}${mark}</p>${t.comment ? `<p class="small muted" style="margin:4px 0 0">Izoh: ${esc(t.comment)}</p>` : ""}</div>`; }).join("")}</div>`;
const proTaskIn = (t, i, v) => `<div class="eq"><span class="small muted">${i + 1}-topshiriq</span>${t.sit ? `<p class="small" style="margin:0">${esc(t.sit)}</p>` : ""}<b>${esc(t.p)}</b>
 ${t.k === "num" ? `<span class="numrow"><input type="text" inputmode="decimal" id="xv${i}" value="${esc(v ?? "")}" autocomplete="off" aria-label="${i + 1}-topshiriq javobi"><span class="muted">${esc(t.unit)}</span></span>`
 : t.k === "choice" ? `<div role="radiogroup" aria-label="${i + 1}-topshiriq javobi">${t.opts.map((o, j) => `<label class="opt${String(v) === String(j) ? " sel" : ""}"><input type="radio" name="xv${i}" value="${j}"${String(v) === String(j) ? " checked" : ""}><span>${esc(o)}</span></label>`).join("")}</div>`
 : `<textarea id="xv${i}" data-min="${t.min}" spellcheck="true" aria-label="${i + 1}-topshiriq javobi">${esc(v || "")}</textarea><span class="small muted" id="xc${i}">${String(v || "").trim().length} / ${t.min} belgidan kam emas</span>`}</div>`;
const proExamView = (x, head) => {
 const RL = RULES.pro;
 if (x.status === "started") {
  const d = exLoad(x.id); EXS = { id: x.id, blur: d.blur || 0, paste: d.paste || 0, v: Array.isArray(d.v) ? d.v : [] }; exSave(x.id, EXS);
  setTimeout(examTick, 0); exTimer = setInterval(examTick, 1000);
  return head + `<section class="band" style="padding-top:0"><div class="wrap two"><form class="form wide exam" id="exam" data-id="${esc(x.id)}" data-pro="1" data-n="${x.tasks.length}" data-end="${x.endsAt}" data-skew="${x.now - Date.now()}" novalidate>
   <div class="tmr" id="tmr" role="timer" aria-live="off"></div>
   ${x.sit ? `<div class="panel"><h3>Vaziyat</h3><p style="margin:0">${esc(x.sit)}</p></div>` : ""}
   ${x.tasks.map((t, i) => proTaskIn(t, i, EXS.v[i])).join("")}
   <p class="err" id="er" hidden></p><button class="btn pri" type="submit">Javoblarni yuborish</button>
  </form><aside><div class="panel"><h3>Eslatma</h3><p class="small">Javoblaringiz shu brauzerda avtomatik saqlanib boradi: sahifa yangilansa ham yo'qolmaydi. Vaqt tugasa, yozilganlar o'zi yuboriladi.</p><p class="small muted" style="margin:0">Sonlarni vergul yoki nuqta bilan yozishingiz mumkin: 12,5 yoki 12.5.</p></div><div class="panel">${proRule()}</div></aside></div></section>`; }
 if (!x.result) return head + `<section class="band" style="padding-top:0"><div class="wrap two"><div><div class="fb ok"><b>Javoblaringiz qabul qilindi</b>${x.late ? "Vaqt tugaganidan keyin yuborilgani uchun javoblar hisobga olinmadi. " : ""}Hisob va test javoblari tekshirildi, yozma javoblar mezonlar bo'yicha baholanadi. Qabul ${fd(x.round.deadline)} da yopiladi, natijalar hamma nomzodlarga bir vaqtda e'lon qilinadi va sizga xabar keladi.</div>${proAnswers(x)}</div>
  <aside><div class="panel">${proRule()}</div></aside></div></section>`;
 const [rt] = RES[x.result] || [""], fb = x.feedback || {};
 return head + `<section class="band tight res res-${esc(x.result)}"><div class="wrap"><div class="resbox"><div><span class="tier t-pro">${esc(TB("pro").n)}</span><h2>${esc(rt)}</h2><p>${esc(fb.msg || "")}</p></div><div class="big"><b>${x.total ?? 0}%</b><span>aniqlik, chegara ${RL.pass}%</span></div></div></div></section>
 <section class="band" style="padding-top:24px"><div class="wrap two"><div>
  <h2>Topshiriqlar bo'yicha natija</h2><ul class="wts">${x.tasks.map((t, i) => `<li><span>${i + 1}-topshiriq <span class="muted small">${KN[t.k]}</span></span>${pctBar(t.sc)}<b>${t.sc == null ? "–" : t.sc + "%"}</b></li>`).join("")}</ul>
  ${(fb.ung || []).length ? `<p class="small muted">${fb.ung.map(n => `${n}-topshiriq`).join(", ")}: yozma javob baholanmadi, chunki qolgan natijalar bilan ${RL.pass}% ga yetib bo'lmas edi. Aniqlikda 0 deb hisoblandi.</p>` : ""}
  ${(fb.tips || []).length ? `<h2 style="margin-top:28px">Nimani yaxshilash kerak</h2><div class="cases">${fb.tips.map(t => `<div class="cs" style="display:block"><b>${esc(t.n)}: ${t.v}%</b><p class="small" style="margin:4px 0 0">${esc(t.tip)}</p></div>`).join("")}</div>` : ""}
  ${proAnswers(x)}
 </div><aside><div class="panel"><h3>Keyingi qadam</h3>${x.result === "otdi" ? `<p class="small">Pro dasturlariga yozilishingiz mumkin. Ularni yakunlasangiz, Advanced qabuliga yo'l ochiladi.</p><a class="btn pri" href="#/firmalar?bosqich=pro">${esc(TB("pro").n)} dasturlari</a>`
  : `<p class="small">Shu yo'nalishdagi keyslar va Explorer topshiriqlarini mashq qiling. Keyingi qabul oqimida qayta topshirasiz.</p><a class="btn pri" href="#/soha/${esc(x.field)}">Mashq qilish</a>`}
  <p class="small muted" style="margin:14px 0 0">Iste'dodlar bazasiga qo'shilsangiz, ish beruvchilar sizni bosqich va yo'nalish bo'yicha topa oladi.</p><a class="btn sm" href="#/sozlamalar">Sozlamalar</a></div></aside></div></section>`; };
const examView = async id => {
 const x = await api("examGet", { id }); clearInterval(exTimer);
 const head = `<section class="band tight"><div class="wrap"><a class="crumb" href="#/kabinet">Kabinet</a><h1>${esc(TB(x.lvl).n)} kirish sinovi: ${esc(x.fieldN)}</h1><p class="muted">Shaxsiy variant <span class="notr">${esc(x.code)}</span>. Qabul ${fd(x.round.deadline)} gacha.</p>${LNOTE}</div></section>`;
 if (x.lvl === "pro") return proExamView(x, head);
 if (x.status === "started") {
  const d = exLoad(x.id); EXS = { id: x.id, blur: d.blur || 0, paste: d.paste || 0, n: d.n || [], txt: d.txt || "" }; exSave(x.id, EXS);
  setTimeout(examTick, 0); exTimer = setInterval(examTick, 1000);
  return head + `<section class="band" style="padding-top:0"><div class="wrap two"><form class="form wide exam" id="exam" data-id="${esc(x.id)}" data-end="${x.endsAt}" data-skew="${x.now - Date.now()}" novalidate>
   <div class="tmr" id="tmr" role="timer" aria-live="off"></div>
   <div class="panel"><h3>Vaziyat</h3><p style="margin:0">${esc(x.sit)}</p></div>
   ${x.q.map((q, i) => `<label class="eq"><span class="small muted">${i + 1}-savol</span><b>${esc(q.p)}</b><span class="numrow"><input type="text" inputmode="decimal" id="xn${i}" value="${esc(EXS.n[i] || "")}" autocomplete="off"><span class="muted">${esc(q.unit)}</span></span></label>`).join("")}
   <label class="eq"><span class="small muted">${x.q.length + 1}-savol</span><b>${esc(x.ex)}</b><textarea id="xtxt" data-min="${x.txtMin}" spellcheck="true">${esc(EXS.txt)}</textarea><span class="small muted" id="xcnt">${EXS.txt.trim().length} / ${x.txtMin} belgidan kam emas</span></label>
   <p class="err" id="er" hidden></p><button class="btn pri" type="submit">Javoblarni yuborish</button>
  </form><aside><div class="panel"><h3>Eslatma</h3><p class="small">Javoblaringiz shu brauzerda avtomatik saqlanib boradi: sahifa yangilansa ham yo'qolmaydi. Vaqt tugasa, yozilganlar o'zi yuboriladi.</p><p class="small muted" style="margin:0">Sonlarni vergul yoki nuqta bilan yozishingiz mumkin: 12,5 yoki 12.5.</p></div></aside></div></section>`; }
 const key = x.q.some(q => q.a != null);
 const answers = `<h2 style="margin-top:32px">Javoblaringiz</h2><div class="panel"><p style="margin:0 0 12px">${esc(x.sit)}</p>${x.q.map((q, i) => `<div class="xa"><p class="small" style="margin:0"><b>${i + 1}. ${esc(q.p)}</b></p><p style="margin:4px 0 0">${q.v ? esc(q.v) : "<span class=\u0027muted\u0027>javob yo'q</span>"} ${esc(q.unit)}${key ? (q.ok ? ` <span class="st done">to'g'ri</span>` : ` <span class="st rejected">to'g'ri javob: ${fmtN(q.a)}</span>`) : ""}</p></div>`).join("")}
  <div class="xa"><p class="small" style="margin:0"><b>${esc(x.ex)}</b></p><p class="small" style="white-space:pre-wrap;margin:4px 0 0">${esc(x.txt) || "<span class=\u0027muted\u0027>javob yo'q</span>"}</p></div></div>`;
 if (!x.result) return head + `<section class="band" style="padding-top:0"><div class="wrap two"><div><div class="fb ok"><b>Javoblaringiz qabul qilindi</b>${x.late ? "Vaqt tugaganidan keyin yuborilgani uchun javoblar hisobga olinmadi. " : ""}Qabul ${fd(x.round.deadline)} da yopiladi. Mentorlar tushuntirishlarni baholagach, natijalar hamma nomzodlarga bir vaqtda e'lon qilinadi va sizga xabar keladi.</div>${answers}</div>
  <aside><div class="panel"><h3>Ball qanday hisoblanadi</h3>${weightRows(x.lvl)}</div></aside></div></section>`;
 const [rt, rc] = RES[x.result] || ["", ""], RL = RULES[x.lvl], fb = x.feedback || {};
 return head + `<section class="band tight res res-${esc(x.result)}"><div class="wrap"><div class="resbox"><div><span class="tier t-${esc(x.lvl)}">${esc(TB(x.lvl).n)}</span><h2>${esc(rt)}</h2><p>${esc(fb.msg || "")}</p></div><div class="big"><b>${x.total ?? 0}</b><span>ball, chegara ${RL.pass}</span></div></div></div></section>
 <section class="band" style="padding-top:24px"><div class="wrap two"><div>
  <h2>Ball tarkibi</h2><ul class="wts">${RL.parts.map(([k, n, w]) => { const v = x.parts ? x.parts[k] : null; const g = RL.gates.find(z => z[0] === k); return `<li><span>${esc(n)} <span class="muted small">${w}%${g ? `, kamida ${g[1]}%` : ""}</span></span>${pctBar(v)}<b>${v == null ? "–" : v + "%"}</b></li>`; }).join("")}</ul>
  ${(fb.gate || []).length ? `<div class="fb no" style="margin-top:16px"><b>Majburiy chegara bajarilmadi</b>${fb.gate.map(esc).join("<br>")}</div>` : ""}
  ${(fb.skipped || []).length ? `<p class="small muted">${fb.skipped.map(esc).join(", ")}: majburiy chegara bajarilmagani uchun baholanmadi.</p>` : ""}
  ${(fb.tips || []).length ? `<h2 style="margin-top:28px">Nimani yaxshilash kerak</h2><div class="cases">${fb.tips.map(t => `<div class="cs" style="display:block"><b>${esc(t.n)}: ${t.v}%</b><p class="small" style="margin:4px 0 0">${esc(t.tip)}</p></div>`).join("")}</div>` : ""}
  ${(x.notes || []).length ? `<h2 style="margin-top:28px">Mentor izohlari</h2>${x.notes.map(n => `<div class="quote" style="--c:var(--ok);margin-bottom:12px"><p>${esc(n.comment)}</p><footer>${esc(NEED_N[n.k])}: ${n.sc}%</footer></div>`).join("")}` : ""}
  ${answers}
 </div><aside><div class="panel"><h3>Keyingi qadam</h3>${x.result === "otdi" ? `<p class="small">${x.lvl === "pro" ? "Pro dasturlariga yozilishingiz mumkin. Ularni yakunlasangiz, Advanced qabuliga yo'l ochiladi." : "Advanced dasturini boshlang: firma mentori bilan ishlaysiz."}</p><a class="btn pri" href="#/firmalar?bosqich=${esc(x.lvl)}">${esc(TB(x.lvl).n)} dasturlari</a>`
  : `<p class="small">Shu yo'nalishdagi keyslar va Explorer topshiriqlarini mashq qiling. Keyingi qabul oqimida qayta topshirasiz.</p><a class="btn pri" href="#/soha/${esc(x.field)}">Mashq qilish</a>`}
  <p class="small muted" style="margin:14px 0 0">Iste'dodlar bazasiga qo'shilsangiz, ish beruvchilar sizni bosqich va yo'nalish bo'yicha topa oladi.</p><a class="btn sm" href="#/sozlamalar">Sozlamalar</a></div></aside></div></section>`; };
const examTick = () => {
 const f = document.getElementById("exam"), t = document.getElementById("tmr"); if (!f || !t) { clearInterval(exTimer); return; }
 const ms = +f.dataset.end - (Date.now() + +f.dataset.skew), s = Math.max(0, Math.floor(ms / 1000));
 t.innerHTML = `<b>${pad(Math.floor(s / 60))}:${pad(s % 60)}</b><span>${s > 300 ? "qoldi" : "qoldi: javoblarni yuborishga tayyorlaning"}</span>`; t.classList.toggle("low", s <= 300);
 if (s <= 0 && !f.dataset.sent) { f.dataset.sent = 1; clearInterval(exTimer); examSend(f, true); }
};
const examCollect = f => { if (f.dataset.pro) { const v = []; for (let i = 0; i < +f.dataset.n; i++) { const r = f.querySelector(`input[name=xv${i}]:checked`), el = document.getElementById("xv" + i); v.push(r ? r.value : el ? el.value : ""); } if (EXS) { EXS.v = v; exSave(EXS.id, EXS); } return { v }; }
 const n = [...f.querySelectorAll("[id^=xn]")].map(i => i.value.trim()), txt = document.getElementById("xtxt").value; if (EXS) { EXS.n = n; EXS.txt = txt; exSave(EXS.id, EXS); } return { n, txt }; };
const examSend = async (f, auto) => { const id = f.dataset.id, d = examCollect(f), b = f.querySelector("button[type=submit]"); busy(b, true); setErr("");
 try { await api("examSubmit", { id, v: d.v, n: d.n, txt: d.txt, auto: !!auto, blur: EXS ? EXS.blur : 0, paste: EXS ? EXS.paste : 0 }); try { localStorage.removeItem(EXK(id)); } catch (e) {} EXS = null; toast(auto ? "Vaqt tugadi: javoblar yuborildi" : "Javoblar yuborildi"); refresh(); }
 catch (er) { setErr(er.message); busy(b, false); delete f.dataset.sent; } };
document.addEventListener("visibilitychange", () => { if (document.hidden && EXS && document.getElementById("exam")) { EXS.blur++; exSave(EXS.id, EXS); } });
app.addEventListener("paste", e => { if (EXS && e.target.closest && e.target.closest("#exam")) { const t = e.clipboardData ? e.clipboardData.getData("text") : ""; EXS.paste += Math.max(1, t.length); exSave(EXS.id, EXS); } });
app.addEventListener("input", e => { const f = e.target.closest && e.target.closest("#exam"); if (!f) return; examCollect(f);
 if (e.target.id === "xtxt") { const n = e.target.value.trim().length; document.getElementById("xcnt").textContent = `${n} / ${e.target.dataset.min} belgidan kam emas`; }
 if (e.target.tagName === "TEXTAREA" && /^xv\d+$/.test(e.target.id)) { const c = document.getElementById("xc" + e.target.id.slice(2)); if (c) c.textContent = `${e.target.value.trim().length} / ${e.target.dataset.min} belgidan kam emas`; } });

// ---------- grading: firm mentors in the field and the administrator ----------
V.baholash = async id => { if (need(["firm", "admin"])) return ""; return id ? gradeView(id) : gradeList(); };
const gradeTop = (t, s) => `<section class="band tight" style="background:var(--sf)"><div class="wrap"><a class="crumb" href="${ME.role === "admin" ? "#/admin/qabul" : "#/boshqaruv/tekshiruv"}">${ME.role === "admin" ? "Qabul" : "Tekshiruv"}</a><h1 style="font-size:clamp(26px,3.6vw,38px);margin:0">${esc(t)}</h1>${s ? `<p class="muted" style="margin:6px 0 0">${s}</p>` : ""}</div></section>`;
const gradeList = async () => { const q = await api("gradeQueue");
 return gradeTop("Kirish sinovlarini baholash", "Faqat o'tish imkoni qolgan nomzodlar navbatga tushadi. Pro ishlari nomsiz, shifr bo'yicha baholanadi; AI kaliti ulangan bo'lsa, yozma javoblarni avval AI baholaydi.") + `<section class="band tight"><div class="wrap">
  ${q.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Nomzod</th><th>Bosqich</th><th>Baholanadi</th><th>Hisob qismi</th><th>Yuborilgan</th><th></th></tr></thead><tbody>${q.map(x => `<tr><td><b>${esc(x.name || x.code)}</b>${x.name ? `<div class="small muted">${esc(x.code)}</div>` : ""}</td><td>${tierChip(x.lvl)}<div class="small muted">${esc(x.fieldN)}</div></td><td>${x.need.map(k => esc(NEED_N[k] || `${+k.slice(1) + 1}-topshiriq`)).join(", ")}</td><td>${x.auto == null ? "–" : x.auto + "%"}</td><td>${fdt(x.sentAt)}</td><td><a class="btn pri sm" href="#/baholash/${x.id}">Baholash</a></td></tr>`).join("")}</tbody></table></div>`
   : `<div class="empty">Baholanadigan ish yo'q.</div>`}</div></section>`; };
const RUBX = { expl: ["O'z raqamlariga tayanadi", "Hisob va mantiq to'g'ri", "Yangi shartga moslashtirilgan", "Xulosa aniq"], port: ["Loyihalar yakunlangan", "Natijalar raqamda ko'rsatilgan", "Yo'nalishga mos"], def: ["Qarorini asoslay oladi", "Savollarga aniq javob beradi", "Xavflarni ko'radi", "Kasbiy muloqot"] };
const proGrade = x => { const who = x.student ? `${x.student.ism} ${x.student.fam}` : x.code, sg = x.signals || {};
 return gradeTop(`${who}: ${TB("pro").n} kirish imtihoni`, `${esc(x.fieldN)}.${x.auto == null ? "" : ` Hisob va test qismi ${x.auto}%.`} ${x.result ? "Natija hisoblangan." : `Aniqlik ${x.potential}% gacha bo'lishi mumkin.`}`) + `<section class="band tight"><div class="wrap two"><div>
  ${x.student ? `<div class="panel"><h3>Nomzod</h3>${stuLine(x.student)}${x.student.email ? `<p class="small" style="margin:6px 0 0">${esc(x.student.email)}${x.student.phone ? `, ${esc(x.student.phone)}` : ""}</p>` : ""}</div>` : ""}
  ${proAnswers(x, "Topshiriqlar va javoblar")}
  <div class="panel"><h3>Qo'shimcha signallar</h3><p class="small" style="margin:0">Sahifadan chiqish: <b>${sg.blur || 0}</b> marta. Joylashtirilgan matn: <b>${sg.paste || 0}</b> belgi. Halollik va'dasi: ${x.pledge ? "berilgan" : "yo'q"}.</p><p class="small muted" style="margin:6px 0 0">Signallar o'zi ayb emas: javob sifatiga qarab baholang.</p></div>
 </div><aside>${x.tasks.map((t, i) => { if (t.k !== "text") return ""; const g = t.g, rub = (t.rub || "").split("\n").map(r => r.trim()).filter(Boolean);
  return `<div class="panel"><h3>${i + 1}-topshiriq, yozma${t.firm ? ` <span class="small muted">${esc(t.firm)}</span>` : ""}</h3>
   ${g ? `<p style="margin:0"><b>${g.sc}%</b>, ${g.ai ? "AI bahosi" : esc(g.by)}</p>${g.comment ? `<p class="small" style="margin:6px 0 0">${esc(g.comment)}</p>` : ""}` : ""}
   ${!t.v ? `<p class="small muted" style="margin:0">Javob yozilmagan: 0%.</p>` : x.result ? (g ? "" : `<p class="small muted">Baholanmagan.</p>`) : `
   <form class="form" data-grade="${esc(x.id)}" data-part="t${i}" novalidate>${rub.length > 1 ? `<div class="rub">${rub.map((r, j) => `<label><input type="checkbox" data-gr="${j}"><span>${esc(r)}</span></label>`).join("")}</div>` : rub.length ? `<p class="small" style="margin:0"><b>Mezon:</b> ${esc(rub[0])}</p>` : ""}
    <label><span>Baho, %</span><input type="number" min="0" max="100" data-sc value="${g ? g.sc : ""}"></label><label><span>Nomzodga izoh <span class="hint">natija bilan ko'rsatiladi</span></span><textarea class="sm" data-cm>${g ? esc(g.comment || "") : ""}</textarea></label>
    <p class="err" data-er hidden></p><button class="btn pri" type="submit">${g ? "Bahoni o'zgartirish" : "Bahoni saqlash"}</button></form>`}</div>`; }).join("")}</aside></div></section>`; };
const gradeView = async id => { const x = await api("examGet", { id }), adv = x.lvl === "advanced", parts = adv ? ["expl", "port", "def"] : ["expl"]; if (x.lvl === "pro") return proGrade(x);
 const sg = x.signals || {}, who = x.student ? `${x.student.ism} ${x.student.fam}` : x.code;
 return gradeTop(`${who}: ${TB(x.lvl).n} kirish sinovi`, `${esc(x.fieldN)}. Hisob qismi ${x.auto}%. ${x.result ? "Natija hisoblangan." : `O'tish imkoniyati: ${x.potential} ballgacha.`}`) + `<section class="band tight"><div class="wrap two"><div>
  ${x.student ? `<div class="panel"><h3>Nomzod</h3>${stuLine(x.student)}${x.student.email ? `<p class="small" style="margin:6px 0 0">${esc(x.student.email)}${x.student.phone ? `, ${esc(x.student.phone)}` : ""}</p>` : ""}${x.motiv ? `<p class="small" style="white-space:pre-wrap;margin:10px 0 0"><b>Motivatsiya:</b> ${esc(x.motiv)}</p>` : ""}${(x.links || []).length ? `<p class="small" style="margin:8px 0 0"><b>Portfolio:</b> ${x.links.map(l => `<a href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a>`).join(", ")}</p>` : ""}</div>` : ""}
  <div class="panel"><h3>Shaxsiy variant</h3><p>${esc(x.sit)}</p>${x.q.map((q, i) => `<div class="xa"><p class="small" style="margin:0"><b>${i + 1}. ${esc(q.p)}</b></p><p style="margin:4px 0 0">${q.v ? esc(q.v) : "<span class=\u0027muted\u0027>javob yo'q</span>"} ${esc(q.unit)} ${q.ok ? `<span class="st done">to'g'ri</span>` : `<span class="st rejected">to'g'ri javob: ${fmtN(q.a)}</span>`}</p></div>`).join("")}</div>
  <div class="panel"><h3>${adv ? "Reja" : "Tushuntirish"}</h3><p class="small muted" style="margin:0 0 6px">${esc(x.ex)}</p><p style="white-space:pre-wrap;margin:0">${esc(x.txt) || "<span class=\u0027muted\u0027>javob yo'q</span>"}</p></div>
  <div class="panel"><h3>Qo'shimcha signallar</h3><p class="small" style="margin:0">Sahifadan chiqish: <b>${sg.blur || 0}</b> marta. Joylashtirilgan matn: <b>${sg.paste || 0}</b> belgi. Halollik va'dasi: ${x.pledge ? "berilgan" : "yo'q"}.</p><p class="small muted" style="margin:6px 0 0">Signallar o'zi ayb emas: javob sifatiga qarab baholang, shubha bo'lsa nomzod himoyada tushuntiradi.</p></div>
 </div><aside>${parts.map(k => { const g = x[k]; return `<div class="panel"><h3>${esc(NEED_N[k])}${k === "def" ? " (jonli suhbat)" : ""}</h3>${g ? `<p style="margin:0"><b>${g.sc}%</b>, ${esc(g.by)}</p>${g.comment ? `<p class="small" style="margin:6px 0 0">${esc(g.comment)}</p>` : ""}` : x.result ? `<p class="small muted">Baholanmagan.</p>` : `
  <form class="form" data-grade="${esc(x.id)}" data-part="${k}" novalidate><div class="rub">${RUBX[k].map((r, j) => `<label><input type="checkbox" data-gr="${j}"><span>${esc(r)}</span></label>`).join("")}</div>
   <label><span>Baho, %</span><input type="number" min="0" max="100" data-sc></label><label><span>Nomzodga izoh <span class="hint">natija bilan ko'rsatiladi</span></span><textarea class="sm" data-cm></textarea></label>
   <p class="err" data-er hidden></p><button class="btn pri" type="submit">Bahoni saqlash</button></form>`}</div>`; }).join("")}</aside></div></section>`; };

// ---------- administrator: admission rounds ----------
const RST = { open: ["Qabul ochiq", "active"], closed: ["Yopilgan, baholanmoqda", "pending"], graded: ["Hisoblangan, e'lon kutilmoqda", "pending"], announced: ["E'lon qilingan", "done"] };
const rChip = s => `<span class="st ${RST[s] ? RST[s][1] : ""}">${esc(RST[s] ? RST[s][0] : s)}</span>`;
const adminRounds = async id => {
 const top = (t, s) => `<section class="band tight" style="background:var(--sf)"><div class="wrap">${id ? `<a class="crumb" href="#/admin/qabul">Qabul oqimlari</a>` : ""}<h1 style="font-size:clamp(26px,3.6vw,38px);margin:0">${esc(t)}</h1>${s ? `<p class="muted" style="margin:6px 0 0">${s}</p>` : ""}</div></section>`;
 if (id) { const v = await api("roundView", { id }), r = v.round, st = v.raw === "open" && r.status === "closed" ? "closed" : v.raw, wait = v.rows.filter(x => x.wait).length, RL = RULES[r.lvl];
  const act = st === "open" ? `<button class="btn" data-a="rclose" data-id="${r.id}">Qabulni hozir yopish</button>`
   : st === "closed" ? (wait ? `<div class="fb wait" style="margin:0"><b>${wait} ta ish baholanmagan</b>Natijani hisoblashdan oldin ularni baholang. <a href="#/baholash">Baholash</a></div>` : `<button class="btn pri" data-a="rcomp" data-id="${r.id}">Natijalarni hisoblash</button>`)
   : st === "graded" ? `<button class="btn pri" data-a="rann" data-id="${r.id}">Natijalarni e'lon qilish</button><span class="small muted">E'lon qilingach, har bir nomzodga xabar boradi.</span>` : "";
  return top(`${TB(r.lvl).n}: ${r.fieldN}`, `${rChip(st)} Qabul ${fd(r.deadline)} gacha${r.seats ? `, ${r.seats} ta o'rin` : ""}. O'tish chegarasi ${RL.pass}${r.lvl === "pro" ? "%" : " ball"}.`) + `<section class="band tight"><div class="wrap">
   <div class="acts" style="margin:0 0 18px;align-items:center">${act}</div>
   ${v.rows.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Nomzod</th><th>Holat</th>${RL.parts.map(p => `<th title="${esc(p[1])}">${esc(p[1].split(" ")[0])}</th>`).join("")}<th>Jami</th><th>Natija</th><th></th></tr></thead><tbody>${v.rows.map(x => `<tr><td><b>${esc(x.name)}</b><div class="small muted">${esc(x.code)}${x.uni ? `, ${esc(x.uni)}` : ""}</div></td>
    <td>${x.status === "sent" ? (x.wait ? `<span class="st pending">baholash kutilmoqda</span>` : `<span class="st">yuborilgan</span>`) : `<span class="st">yakunlanmagan</span>`}${(x.signals.blur || x.signals.paste) ? `<div class="small muted">signal: ${x.signals.blur || 0} / ${x.signals.paste || 0}</div>` : ""}</td>
    ${RL.parts.map(p => `<td>${x.parts && x.parts[p[0]] != null ? x.parts[p[0]] : "–"}</td>`).join("")}<td><b>${x.total ?? "–"}</b></td><td>${x.result ? `<span class="st ${RES[x.result][1] === "ok" ? "done" : RES[x.result][1] === "wait" ? "pending" : "rejected"}">${esc({ otdi: "o'tdi", zaxira: "zaxira", otmadi: "o'tmadi" }[x.result])}</span>` : "–"}</td>
    <td>${x.result === "zaxira" ? `<button class="btn sm" data-a="rprom" data-id="${x.id}">Zaxiradan qabul</button>` : x.status === "sent" ? `<a class="btn sm" href="#/baholash/${x.id}">Ish</a>` : ""}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Bu oqimda hali nomzod yo'q.</div>`}
  </div></section>`; }
 const rs = await api("roundsAdmin");
 return top("Qabul oqimlari", "Pro va Advanced bosqichlariga saralash. Oqim muddati tugagach yoki qo'lda yopilgach, ishlar baholanadi va natijalar bir vaqtda e'lon qilinadi.") + `<section class="band tight"><div class="wrap two"><div>
  ${rs.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Yo'nalish</th><th>Muddat</th><th>Holat</th><th>Nomzodlar</th><th>Natija</th><th></th></tr></thead><tbody>${rs.map(r => `<tr><td>${tierChip(r.lvl)}<div><b>${esc(r.fieldN)}</b></div></td><td>${fd(r.deadline)}${r.seats ? `<div class="small muted">${r.seats} ta o'rin</div>` : ""}</td><td>${rChip(r.status)}</td><td>${r.n} boshlagan, ${r.sent} yuborgan${r.wait ? `<div class="small"><a href="#/baholash">${r.wait} ta baholash kutmoqda</a></div>` : ""}</td><td>${r.passed + r.reserve + r.failed ? `${r.passed} o'tdi${r.reserve ? `, ${r.reserve} zaxira` : ""}, ${r.failed} o'tmadi` : "–"}</td><td><a class="btn sm" href="#/admin/qabul/${r.id}">Ochish</a></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Hali qabul oqimi ochilmagan.</div>`}
 </div><aside><div class="panel"><h3>Yangi qabul oqimi</h3><form class="form" id="rnew" novalidate>
  <label><span>Yo'nalish</span>${fieldSelect("rn_f", "iqtisod")}</label>
  <label><span>Bosqich</span><select id="rn_l"><option value="pro">Pro</option><option value="advanced">Advanced</option></select></label>
  <div class="row2"><label><span>Qabul tugaydi</span><input type="date" id="rn_d"></label><label><span>O'rinlar <span class="hint">Advanced</span></span><input type="number" id="rn_s" min="1" value="10"></label></div>
  <p class="err" id="er" hidden></p><button class="btn pri" type="submit">Oqimni ochish</button></form></div>
  <div class="panel"><h3>Pro imtihoni topshiriqlari</h3><p class="small" style="margin:0">Firmalardan shartnoma bo'yicha olingan vazifalar. Yo'nalishda faol topshiriq bo'lsa, imtihon shulardan tuziladi, bo'lmasa Bilga topshiriqlari beriladi.</p><div class="acts"><a class="btn sm" href="#/admin/topshiriqlar">Topshiriqlar</a></div></div>
  <div class="panel"><h3>Navbat</h3><p class="small" style="margin:0">Pro ishlarini shu yo'nalishdagi hamkor firmalar mentorlari ham baholaydi. Yuk taqsimlanadi, nomzodlar nomsiz ko'rinadi.</p><div class="acts"><a class="btn sm" href="#/baholash">Baholash navbati</a></div></div></aside></div></section>`; };

// ---------- administrator: Pro exam tasks from firms ----------
let xtEdit = null;
const XK_N = { num: "Hisob-kitob", choice: "Test", text: "Yozma" };
const adminXTasks = async () => { const d = await api("xtasksAdmin"), ed = xtEdit ? d.list.find(t => t.id === xtEdit) || null : null, k = ed ? ed.k : "num", v = n => esc(ed && ed[n] != null ? ed[n] : "");
 const top = `<section class="band tight" style="background:var(--sf)"><div class="wrap"><a class="crumb" href="#/admin/qabul">Qabul oqimlari</a><h1 style="font-size:clamp(26px,3.6vw,38px);margin:0">Pro imtihoni topshiriqlari</h1><p class="muted" style="margin:6px 0 0">Firmalar shartnoma bo'yicha bergan vazifalar. Talaba imtihonni boshlaganda shu yo'nalishning faol topshiriqlari (10 tagacha) aralash tartibda beriladi.</p></div></section>`;
 const sum = t => t.k === "num" ? `Javob: ${fmtN(t.a)} ${esc(t.unit || "")}, ±${fmtN(t.tol)}` : t.k === "choice" ? `To'g'ri: ${esc(t.opts[t.ok])}` : `Mezonlar: ${esc((t.rub || "").split("\n").filter(Boolean).join("; "))}`;
 return top + `<section class="band tight"><div class="wrap two"><div>
  <div class="fb ${d.ai ? "ok" : "wait"}" style="margin:0 0 18px"><b>${d.ai ? "AI tekshiruvi ulangan" : "AI kaliti ulanmagan"}</b>${d.ai ? `Yozma javoblarni AI (${esc(d.ai)}) baholaydi, siz va firma mentorlari bahoni o'zgartira olasiz.` : "Yozma javoblarni siz yoki shu yo'nalishdagi firma mentorlari «Baholash» navbatida baholaysiz. Kalit serverga ANTHROPIC_API_KEY sifatida beriladi."}</div>
  ${d.list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Yo'nalish</th><th>Topshiriq</th><th>Holat</th></tr></thead><tbody>${d.list.map(t => `<tr><td><b>${esc(FB(t.field).n)}</b><div class="small muted">${esc(t.firm)}</div></td>
   <td><span class="small muted">${esc(XK_N[t.k])}</span><div><b>${esc(t.p)}</b></div><div class="small muted">${sum(t)}</div>
    <div class="acts" style="margin:8px 0 0"><button class="btn sm" data-a="xtedit" data-id="${t.id}">Tahrirlash</button><button class="btn sm" data-a="xttog" data-id="${t.id}">${t.active ? "To'xtatish" : "Faollashtirish"}</button>${t.used ? "" : `<button class="btn sm" data-a="xtdel" data-id="${t.id}">O'chirish</button>`}</div></td>
   <td>${t.active ? `<span class="st active">faol</span>` : `<span class="st">to'xtatilgan</span>`}<div class="small muted">${t.used} ta imtihonda</div></td></tr>`).join("")}</tbody></table></div>`
   : `<div class="empty">Hali topshiriq yo'q. Hozir Pro imtihonida Bilga jamoasi tuzgan topshiriqlar beriladi.</div>`}
 </div><aside><div class="panel" id="xtbox"><h3>${ed ? "Topshiriqni tahrirlash" : "Yangi topshiriq"}</h3>${d.firms.length ? `<form class="form" id="xtform" data-id="${ed ? ed.id : ""}" novalidate>
  <label><span>Yo'nalish</span>${fieldSelect("xt_f", ed ? ed.field : "iqtisod")}</label>
  <label><span>Topshiriqni bergan firma</span><select id="xt_firm">${d.firms.map(f => `<option value="${f.id}"${ed && ed.firmId === f.id ? " selected" : ""}>${esc(f.n)}${f.demo ? " (o'quv firmasi)" : ""}</option>`).join("")}</select></label>
  <label><span>Turi</span><select id="xt_k">${Object.entries(XK_N).map(([key, n]) => `<option value="${key}"${key === k ? " selected" : ""}>${n}</option>`).join("")}</select></label>
  <label><span>Vaziyat <span class="hint">ixtiyoriy</span></span><textarea class="sm" id="xt_sit">${v("sit")}</textarea></label>
  <label><span>Savol</span><textarea class="sm" id="xt_p">${v("p")}</textarea></label>
  <div data-xk="num"${k === "num" ? "" : " hidden"}><div class="row2"><label><span>To'g'ri javob</span><input type="text" inputmode="decimal" id="xt_a" value="${ed && ed.k === "num" ? fmtN(ed.a) : ""}"></label><label><span>Birlik</span><input type="text" id="xt_u" value="${v("unit")}"></label></div>
   <label><span>Qabul qilinadigan farq (±) <span class="hint">bo'sh qolsa, javobning 1%</span></span><input type="text" inputmode="decimal" id="xt_tol" value="${ed && ed.k === "num" ? fmtN(ed.tol) : ""}"></label></div>
  <div data-xk="choice"${k === "choice" ? "" : " hidden"}><label><span>Variantlar <span class="hint">har qatorda bittadan, 2–6 ta</span></span><textarea class="sm" id="xt_o">${ed && ed.k === "choice" ? esc(ed.opts.join("\n")) : ""}</textarea></label>
   <label><span>To'g'ri variant raqami</span><input type="number" min="1" max="6" id="xt_ok" value="${ed && ed.k === "choice" ? ed.ok + 1 : ""}"></label></div>
  <div data-xk="text"${k === "text" ? "" : " hidden"}><label><span>Baholash mezonlari <span class="hint">har qatorda bittadan: AI va mentor shular bo'yicha baholaydi</span></span><textarea id="xt_rub">${v("rub")}</textarea></label>
   <label><span>Javob kamida, belgi</span><input type="number" min="50" max="3000" id="xt_min" value="${ed && ed.k === "text" ? ed.min : 150}"></label></div>
  <p class="err" id="er" hidden></p><div class="acts" style="margin:0"><button class="btn pri" type="submit">${ed ? "Saqlash" : "Qo'shish"}</button>${ed ? `<button class="btn" type="button" data-a="xtnew">Bekor qilish</button>` : ""}</div>
  ${ed && ed.used ? `<p class="small muted" style="margin:0">O'zgarish faqat yangi boshlangan imtihonlarga ta'sir qiladi.</p>` : ""}</form>` : `<p class="small" style="margin:0">Avval «Hamkor firmalar» bo'limida shartnoma tuzilgan firmani qo'shing.</p><div class="acts"><a class="btn sm" href="#/admin/firmalar">Hamkor firmalar</a></div>`}</div></aside></div></section>`; };

// ---------- firm: talent pool ----------
let poolF = { field: "", lvl: "", region: "", q: "" }, poolInv = null;
const firmPool = async () => { const [h, list] = await Promise.all([api("firmHome"), api("pool", poolF)]), f = h.firm;
 const sel2 = (id, label, opts, v) => `<label><span class="small muted">${label}</span><select id="${id}">${opts.map(([k, t]) => `<option value="${k}"${k === v ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
 return firmHead(f, "Iste'dodlar bazasi", "Bazaga o'z roziligi bilan qo'shilgan talabalar. Bosqich va yo'nalish Bilga natijalari asosida.") + `<section class="band tight"><div class="wrap">
  <form class="fsel" id="poolf" novalidate>${sel2("pl_field", "Yo'nalish", [["", "Hammasi"], ...FIELDS.map(x => [x.id, x.n])], poolF.field)}${sel2("pl_lvl", "Bosqich kamida", [["", "Har qanday"], ...TIERS.map(t => [t.id, t.n])], poolF.lvl)}${sel2("pl_region", "Viloyat", [["", "Hammasi"], ...REGIONS.map(r => [r, r])], poolF.region)}
   <label><span class="small muted">Qidirish</span><input type="search" id="pl_q" value="${esc(poolF.q)}" placeholder="Ism, OTM yoki yo'nalish"></label><button class="btn" type="submit">Qidirish</button></form>
  <p class="small muted">${list.length} ta talaba topildi.</p>
  <div class="pool">${list.map(s => `<div class="pcand"><div class="sec-h" style="margin:0;align-items:flex-start"><div style="display:flex;gap:12px;align-items:center"><span class="ava" style="--c:${esc(s.color || "#3949ab")}" aria-hidden="true">${esc(initials(s.ism, s.fam))}</span><div><a href="#/talaba/${esc(s.id)}"><b>${esc(s.ism)} ${esc(s.fam)}</b></a><div class="small muted">${esc(s.major || "")}, ${esc(courseName(s.course))}. ${esc(s.uni || "")}, ${esc(s.region || "")}</div></div></div><span class="small muted">${s.certs} ta sertifikat</span></div>
   <div class="pills" style="margin-top:10px">${s.tiers.slice(0, 4).map(t => tierChip(t.lvl, `${t.fieldN}${t.avg ? `, ${t.avg}%` : ""}${t.reserve ? ", Advanced zaxirasi" : ""}`)).join("")}</div>
   ${s.invited ? `<p class="small muted" style="margin:10px 0 0">Taklif yuborilgan</p>` : poolInv === s.id ? `<form class="form" data-pinv="${esc(s.id)}" style="margin-top:10px" novalidate><label><span>Taklif matni</span><textarea class="sm" data-pm>Assalomu alaykum! ${esc(f.n)} jamoasi Bilga'dagi natijalaringiz bilan tanishdi. Suhbatga taklif qilamiz.</textarea></label><p class="err" data-er hidden></p><button class="btn pri sm" type="submit">Yuborish</button></form>` : `<div class="acts" style="margin-top:10px"><a class="btn sm" href="#/talaba/${esc(s.id)}">Profil</a><button class="btn pri sm" data-a="pinv" data-id="${esc(s.id)}">Taklif yuborish</button></div>`}</div>`).join("") || `<div class="empty">Shartlarga mos talaba topilmadi.</div>`}</div>
 </div></section>`; };

// ---------- wiring ----------
Object.assign(ROUTES, { bosqichlar: () => V.bosqichlar(), qabul: s => V.qabul(s[1], s[2]), baholash: s => V.baholash(s[1]) });
app.addEventListener("click", async e => {
 const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a, id = b.dataset.id;
 if (!["rclose", "rcomp", "rann", "rprom", "pinv", "xtedit", "xtnew", "xttog", "xtdel"].includes(a)) return;
 if (a === "pinv") { poolInv = id; return refresh(); }
 if (a === "xtedit" || a === "xtnew") { xtEdit = a === "xtedit" ? id : null; await refresh(); const bx = document.getElementById("xtbox"); if (bx && a === "xtedit") bx.scrollIntoView({ block: "start" }); return; }
 if (a === "xttog" || a === "xtdel") { if (a === "xtdel" && !confirm("Topshiriq o'chirilsinmi?")) return; busy(b, true);
  try { await api(a === "xttog" ? "xtaskToggle" : "xtaskDel", { id }); if (a === "xtdel" && xtEdit === id) xtEdit = null; toast(a === "xtdel" ? "Topshiriq o'chirildi" : "Saqlandi"); refresh(); } catch (er) { toast(er.message); busy(b, false); } return; }
 const msg = { rclose: "Qabul yopilsinmi? Yangi nomzodlar sinovni boshlay olmaydi.", rann: "Natijalar barcha nomzodlarga e'lon qilinsinmi? Keyin baholarni o'zgartirib bo'lmaydi.", rprom: "Nomzod zaxiradan qabul qilinsinmi?" }[a];
 if (msg && !confirm(msg)) return;
 busy(b, true);
 try { const r = await api({ rclose: "roundClose", rcomp: "roundCompute", rann: "roundAnnounce", rprom: "roundPromote" }[a], { id });
  toast(a === "rcomp" ? `Hisoblandi: ${r.passed} o'tdi${r.reserve ? `, ${r.reserve} zaxira` : ""}, ${r.failed} o'tmadi` : a === "rann" ? "Natijalar e'lon qilindi" : a === "rclose" ? "Qabul yopildi" : "Nomzod qabul qilindi"); refresh(); }
 catch (er) { toast(er.message); busy(b, false); }
});
app.addEventListener("change", async e => {
 if (e.target.id === "poolq") { try { ME = { ...ME, ...(await api("updateMe", { pool: e.target.checked })) }; toast(e.target.checked ? "Iste'dodlar bazasiga qo'shildingiz" : "Iste'dodlar bazasidan chiqdingiz"); } catch (er) { toast(er.message); e.target.checked = !e.target.checked; } }
 if (e.target.type === "radio" && /^xv\d+$/.test(e.target.name)) e.target.closest("[role=radiogroup]").querySelectorAll("label.opt").forEach(l => l.classList.toggle("sel", l.contains(e.target)));
 if (e.target.id === "xt_k") document.querySelectorAll("[data-xk]").forEach(x => { x.hidden = x.dataset.xk !== e.target.value; });
 if (e.target.dataset.gr != null) { const f = e.target.closest("form"), all = [...f.querySelectorAll("[data-gr]")]; f.querySelector("[data-sc]").value = Math.round(all.filter(x => x.checked).length / all.length * 100); }
});
app.addEventListener("submit", async e => {
 const f = e.target, b = e.submitter || f.querySelector("button[type=submit]");
 if (!["xstart", "exam", "rnew", "poolf", "xtform"].includes(f.id) && !f.dataset.grade && !f.dataset.pinv) return;
 e.preventDefault(); e.stopImmediatePropagation();
 const err = m => { const el = f.querySelector("[data-er]") || document.getElementById("er"); if (el) { el.textContent = m; el.hidden = !m; } };
 const run = async fn => { err(""); busy(b, true); try { return await fn(); } catch (er) { err(er.message); busy(b, false); throw er; } };
 try {
  if (f.id === "exam") { if (!confirm("Javoblar yuborilsinmi? Keyin o'zgartirib bo'lmaydi.")) return; f.dataset.sent = 1; return examSend(f, false); }
  if (f.id === "xstart") { const x = await run(() => api("examStart", { round: f.dataset.id, pledge: val("xs_ok"), motiv: val("xs_m"), links: val("xs_l").split("\n").map(s => s.trim()).filter(Boolean) })); return go(`#/qabul/${x.id}`); }
  if (f.id === "rnew") { await run(() => api("roundCreate", { field: val("rn_f"), lvl: val("rn_l"), deadline: val("rn_d"), seats: val("rn_s") })); toast("Qabul oqimi ochildi"); return refresh(); }
  if (f.id === "xtform") { await run(() => api("xtaskSave", { id: f.dataset.id || undefined, field: val("xt_f"), firmId: val("xt_firm"), k: val("xt_k"), sit: val("xt_sit"), p: val("xt_p"), a: val("xt_a"), unit: val("xt_u"), tol: val("xt_tol"), opts: val("xt_o"), ok: val("xt_ok"), rub: val("xt_rub"), min: val("xt_min") })); xtEdit = null; toast("Topshiriq saqlandi"); return refresh(); }
  if (f.id === "poolf") { poolF = { field: val("pl_field"), lvl: val("pl_lvl"), region: val("pl_region"), q: val("pl_q") }; return refresh(); }
  if (f.dataset.grade) { await run(() => api("examGrade", { id: f.dataset.grade, part: f.dataset.part, score: f.querySelector("[data-sc]").value, comment: f.querySelector("[data-cm]").value })); toast("Baho saqlandi");
   const q = await api("gradeQueue"), nx = q.find(x => x.id !== f.dataset.grade); return go(q.some(x => x.id === f.dataset.grade) ? `#/baholash/${f.dataset.grade}` : nx ? `#/baholash/${nx.id}` : "#/baholash"); }
  if (f.dataset.pinv) { await run(() => api("poolInvite", { uid: f.dataset.pinv, msg: f.querySelector("[data-pm]").value })); poolInv = null; toast("Taklif yuborildi"); return refresh(); }
 } catch (er) { /* shown in the form */ }
}, true);
