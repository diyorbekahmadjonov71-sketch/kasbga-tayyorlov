const V = {};
V.home = async () => { const [cat, jobs] = await Promise.all([api("catalog"), api("jobs")]);
 const FM = Object.fromEntries(cat.firms.map(f => [f.id, f])), ps = cat.programs.filter(p => FM[p.firmId]);
 const orgs = [...new Map(jobs.map(j => [j.org, j])).values()].slice(0, 10);
 return `
${heroPlain()}
${orgs.length ? `<section class="band tight wall"><div class="wrap"><p>Yosh mutaxassislarni izlayotgan firmalar</p><ul>${orgs.map(j => `<li><a href="#/ishlar?org=${encodeURIComponent(j.org)}"><span class="flg" style="--fc:${esc(j.color)}" aria-hidden="true">${esc(firmInitial({ n: j.org }))}</span>${esc(j.org)}</a></li>`).join("")}</ul></div></section>` : ""}
<section class="band why"><div class="wrap wg">
 <div class="wl"><h2>Tajriba talab qilinadimi? Shu yerda orttiring</h2><p>Ko'p vakansiya ish tajribasini so'raydi. Bilga'da uni o'qish davridayoq orttirasiz.</p>${ME ? `<a class="btn" href="${homeOf(ME)}">Kabinetga o'tish</a>` : `<a class="btn" href="#/royxat">Bepul boshlash</a>`}</div>
 <ul class="wb">
  <li><span class="wi">${IC2.brief}</span><div><b>Haqiqiy ish tajribasi</b><p>Real ish jarayonlari asosidagi vazifalar va haqiqiy muddatlar.</p></div></li>
  <li><span class="wi">${IC.lvl}</span><div><b>Ish beruvchilar so'ragan ko'nikmalar</b><p>Hisob-kitob, tahlil va yozma xulosa: har kuni ishda kerak bo'ladigan ko'nikmalar.</p></div></li>
  <li><span class="wi">${IC2.star}</span><div><b>Mentordan o'rganasiz</b><p>Yozma ishlaringizga mentor izoh yozadi: nimani yaxshilash kerakligini aniq bilasiz.</p></div></li>
  <li><span class="wi">${IC2.up}</span><div><b>Boshqa nomzodlardan ajralib turasiz</b><p>Ish beruvchi diplomingizdan tashqari bajargan ishingizni ham ko'radi.</p></div></li>
 </ul></div></section>
${aboutBlock(true)}
<section class="band" style="background:var(--mist)"><div class="wrap">
 <div class="sec-h"><div><h2 style="margin:0">Amaliyot dasturlari</h2><p class="muted" style="margin:6px 0 0">Tanishuv, real keys va mustaqil loyiha: har bir ishni mentor baholaydi.</p></div>${ps.length ? `<a class="btn" href="#/firmalar">Barcha dasturlar</a>` : ""}</div>
 ${ps.length ? `<div class="pgrid">${ps.slice(0, 6).map(p => progCard(p, FM[p.firmId])).join("")}</div>` : `<div class="empty soon2">Hamkor firmalarning amaliyot dasturlari tez orada shu yerda chiqadi.</div>`}
</div></section>
${homeTiers()}
<section class="band sqb"><div class="wrap">${gameSquad()}</div></section>
`; };

// ---------- home: our game characters standing as a wedge: the highest post in front, the rest behind on both sides ----------
let AVF = 0;
const avaFig = o => {
 const id = "gf" + (AVF++);
 const sk = o.sk || "#d9a77c", hc = o.hc || "#2a211d", out = o.out || "#34495e", ac = o.ac || "#c33";
 const acc = (o.acc || "").split("+");
 let back = "", front = "", extra = "";
 const fringe = `<path d="M39 48c0-14 9-22 21-22s21 8 21 22c-5-7-12-10-21-10s-16 3-21 10z" fill="${hc}"/>`;
 switch(o.hair){
  case "long": back = `<path d="M35 52c-3-21 9-31 25-31s28 10 25 31c1 13 4 24 9 34-11 4-19 2-23-4H49c-4 6-12 8-23 4 5-10 8-21 9-34z" fill="${hc}"/>`; front = fringe; break;
  case "bun": front = fringe + `<circle cx="60" cy="25" r="9" fill="${hc}"/>`; break;
  case "scarf": back = `<path d="M33 58c0-24 12-37 27-37s27 13 27 37c0 12-2 22-6 30H39c-4-8-6-18-6-30z" fill="${hc}"/><path d="M60 21c15 0 27 13 27 37 0 12-2 22-6 30H60z" fill="#000" opacity=".08"/>`; front = `<path d="M38 50c1-16 10-25 22-25s21 9 22 25c-6-8-13-11-22-11s-16 3-22 11z" fill="${hc}"/>`; break;
  case "grey": front = `<path d="M38 54c-2-9 0-16 5-20 1 7 1 13 0 20zM82 54c2-9 0-16-5-20-1 7-1 13 0 20z" fill="${hc}"/><path d="M45 31c5-4 10-5 15-5s10 1 15 5" stroke="${hc}" stroke-width="3" fill="none" stroke-linecap="round"/>`; break;
  case "curly": front = [[42,40],[48,32],[56,28],[64,28],[72,32],[78,40],[40,48],[80,48]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="7.5" fill="${hc}"/>`).join(""); break;
  case "cap": front = `<path d="M39 52c0-5 1-9 3-12h36c2 3 3 7 3 12-3-4-6-6-9-6H48c-3 0-6 2-9 6z" fill="${hc}"/><path d="M37 42c0-13 10-21 23-21s23 8 23 21z" fill="${out}"/><path d="M37 42c0-13 10-21 23-21v21z" fill="#fff" opacity=".08"/><path d="M33 41h54l-5 7H38z" fill="#1c2414"/><circle cx="60" cy="32" r="4.5" fill="${ac}"/>`; break;
  default: front = `<path d="M38 50c-2-16 8-26 22-26s25 9 22 26c-2-7-6-12-10-13-6 4-18 5-28 1-3 3-5 7-6 12z" fill="${hc}"/>`;
 }
 if(acc.includes("tie")) extra += `<path d="M47 87l13 13 13-13-5-3-8 8-8-8z" fill="#fff"/><path d="M57 92h6l2.5 19-5.5 7-5.5-7z" fill="${ac}"/>`;
 if(acc.includes("brooch")) extra += `<path d="M45 88l15 22 15-22-6-3-9 14-9-14z" fill="#fff" opacity=".92"/><circle cx="76" cy="101" r="4" fill="${ac}"/>`;
 if(acc.includes("steth")) extra += `<path d="M47 87l13 17 13-17" stroke="#cfd8dc" stroke-width="2.5" fill="none"/><path d="M46 90c0 17 6 23 14 23M74 90c0 17-6 23-14 23" stroke="${ac}" stroke-width="3" fill="none"/><circle cx="60" cy="113" r="4.5" fill="${ac}"/>`;
 if(acc.includes("badge")) extra += `<path d="M48 87l12 9 12-9" stroke="#2c3a1c" stroke-width="3" fill="none"/><rect x="70" y="99" width="12" height="7" rx="1.5" fill="${ac}"/><rect x="38" y="99" width="12" height="3" rx="1" fill="${ac}"/>`;
 if(acc.includes("folder")) extra += `<rect x="18" y="98" width="30" height="22" rx="2" fill="${ac}" transform="rotate(-8 33 109)"/><rect x="20" y="96" width="12" height="5" rx="1.5" fill="${ac}" transform="rotate(-8 33 109)"/>`;
 if(acc.includes("scarf")) extra += `<path d="M48 85q12 9 24 0l-2 11q-10 6-20 0z" fill="${ac}"/><path d="M66 93l6 16-6 2-3-15z" fill="${ac}"/>`;
 if(acc.includes("apron")) extra += `<path d="M44 97h32v30H44z" fill="${ac}"/><path d="M44 97l-6-9M76 97l6-9" stroke="${ac}" stroke-width="3"/><rect x="53" y="106" width="14" height="8" rx="2" fill="#000" opacity=".12"/>`;
 if(acc.includes("headset")) extra += `<path d="M37 53a23 26 0 0 1 46 0" stroke="#222" stroke-width="4" fill="none"/><rect x="32" y="48" width="9" height="15" rx="4" fill="#222"/><rect x="79" y="48" width="9" height="15" rx="4" fill="#222"/><path d="M84 62q0 11-13 13" stroke="#222" stroke-width="2.2" fill="none"/><circle cx="70" cy="75" r="2.6" fill="${ac}"/><path d="M53 88v12M67 88v12" stroke="${ac}" stroke-width="2.4"/>`;
 const glasses = acc.includes("glasses") ? `<g fill="none" stroke="#1f1f1f" stroke-width="2"><circle cx="52" cy="54" r="6.5"/><circle cx="68" cy="54" r="6.5"/><path d="M58.5 54h3M45.5 53l-5-2M74.5 53l5-2"/></g>` : "";
 const brow = o.hair === "grey" ? "#8a8f94" : (o.hair === "scarf" ? "#3a2a20" : hc);
 const worry = o.mo === "worry";
 const mouth = worry ? `<path d="M54 67q6-4 12 0" stroke="#7a3b2e" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M82 36q5 8 0 11q-5-3 0-11z" fill="#7cc7f0" class="sweat"/>` : `<path d="M54 64.5q6 5 12 0" stroke="#7a3b2e" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 const brows = worry ? `<path d="M47.5 46l9 3M72.5 46l-9 3" stroke="${brow}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` : `<path d="M47.5 47.5q4.5-3 9 0M63.5 47.5q4.5-3 9 0" stroke="${brow}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 return `<svg class="gfig" viewBox="0 0 120 300" aria-hidden="true"><defs><clipPath id="${id}"><rect width="120" height="300" rx="0"/></clipPath></defs><g clip-path="url(#${id})"><rect width="120" height="300" fill="${o.bg || "transparent"}"/>${back}<path d="M14 300V126c2-25 20-40 46-40s44 15 46 40V300z" fill="${out}"/><path d="M60 86c26 0 44 15 46 40V300H60z" fill="#000" opacity=".12"/><rect x="52" y="66" width="16" height="22" rx="6" fill="${sk}"/><rect x="52" y="66" width="16" height="10" fill="#000" opacity=".13"/>${extra}<ellipse cx="60" cy="52" rx="21" ry="24" fill="${sk}"/><path d="M60 28a21 24 0 0 1 0 48z" fill="#000" opacity=".07"/><ellipse cx="38.5" cy="55" rx="3" ry="5" fill="${sk}"/><ellipse cx="81.5" cy="55" rx="3" ry="5" fill="${sk}"/>${front}<g class="eyes"><circle cx="52" cy="54.5" r="2.4" fill="#1d1b1a"/><circle cx="68" cy="54.5" r="2.4" fill="#1d1b1a"/></g>${brows}${mouth}<circle cx="46" cy="61" r="3.6" fill="#e77" opacity=".22"/><circle cx="74" cy="61" r="3.6" fill="#e77" opacity=".22"/>${glasses}</g></svg>`;
};
const RANKS = [["moliya"], ["hokim", "talim"], ["chegarachi", "soliq"], ["bank", "shifokor"], ["oqituvchi", "ypx"]];
const SQ_W = [21, 18, 15.6, 13.6, 12], SQ_H = 0.32;
const gameSquad = () => { let x = 0; const xs = SQ_W.map((w, i) => (x += i ? (SQ_W[i - 1] + w) / 2 * 0.56 : 0));
 const figs = RANKS.flatMap((r, i) => r.map((id, j) => { const g = GB(id); if (!g || !g.av) return ""; const w = SQ_W[i], side = i === 0 ? "c" : j === 0 ? "l" : "r";
  const left = 50 + (side === "l" ? -xs[i] : side === "r" ? xs[i] : 0) - w / 2, top = (0.075 - i * 0.012) / SQ_H * 100;
  return `<a class="sqf s-${side} r${i}" href="${gameUrl(g.id)}" style="left:${left.toFixed(2)}%;top:${top.toFixed(2)}%;width:${w}%;z-index:${10 - i};--c:${g.c}" aria-label="${esc(g.n)}: o'ynash">${avaFig(g.av)}<span class="sqn">${esc(g.n)}${g.big ? `<i>3D</i>` : ""}</span></a>`; })).join("");
 return `<div class="sq-h"><div><h2 style="margin:0">Kasbni avval o'yinda sinab ko'ring</h2></div><a class="btn" href="#/oyinlar">Barcha o'yinlar</a></div><div class="sq">${figs}</div>`; };

// ---------- about us ----------
const videoBox = () => { const v = ABOUT_VIDEO, yt = v && (v.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
 if (yt) return `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${yt}" title="Bilga: biz kimmiz" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" loading="lazy"></iframe></div>`;
 if (v) return `<div class="vid"><video src="${esc(v)}" controls preload="metadata"></video></div>`;
 return `<div class="vid ph" role="img" aria-label="Video tez orada"><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><b>«Biz kimmiz» videosi</b><span>Tez orada shu yerda</span></div>`; };
const BILGA = [["B", "Believe", "Ishon", "O'zingga va kuchingga ishon"], ["I", "Identify", "Aniqla", "O'zingga mos kasbni top"], ["L", "Learn", "O'rgan", "Real vazifalar ustida o'rgan"], ["G", "Grow", "O'sib bor", "Har bir bahodan keyin kuchliroq bo'l"], ["A", "Achieve", "Erish", "Ish beruvchi tanloviga erish"]];
const bilgaWord = () => `<ol class="bw" aria-label="BILGA: Believe, Identify, Learn, Grow, Achieve">${BILGA.map(([l, en, uz, d]) => `<li><span class="bl" aria-hidden="true">${l}</span><b>${en}</b><span class="bu">${uz}</span><span class="bx">${d}</span></li>`).join("")}</ol>`;
const aboutBlock = short => `<section class="band about"><div class="wrap ab">
 <div>${short ? "<h2>Biz haqimizda</h2>" : "<h1>Biz haqimizda</h1>"}<p class="lead">Bilga — yoshlar uchun onlayn amaliyot platformasi.</p>
  <p>Har yili minglab bitiruvchi mehnat bozoriga chiqadi, lekin vakansiyalar ish tajribasini talab qiladi. Biz shu bo'shliqni yopamiz: talaba real ish tajribasini diplom bilan birga qo'lga kiritadi.</p>
  ${short ? `<a class="btn" href="#/biz-haqimizda">Batafsil</a>` : ""}</div>
 <div>${videoBox()}</div>
</div><div class="wrap">${bilgaWord()}</div></section>`;
V.about = () => `${aboutBlock(false)}
<section class="band" style="background:var(--mist)"><div class="wrap">
 <h2>Qanday ishlaymiz</h2>
 <div class="pil">
  <div class="sc2"><span class="wi">${IC2.brief}</span><h3>Amaliyot dasturlari</h3><p>Real ish jarayonlari asosida tuzilgan amaliyot dasturlari va ochiq keyslar. Raqamlar va hujjatlar haqiqiy ishdagidek.</p></div>
  <div class="sc2"><span class="wi">${IC2.star}</span><h3>Mentor tekshiruvi</h3><p>Hisob va qaror topshiriqlari darhol tekshiriladi, yozma ishlarni mentor mezonlar bo'yicha baholab, izoh yozadi.</p></div>
  <div class="sc2"><span class="wi">${IC2.up}</span><h3>Ish beruvchi bilan uchrashuv</h3><p>Sertifikat va natijalar profilda turadi. Qiziqishlaringizga mos vakansiyalar kabinetingizda tavsiya etiladi.</p></div>
 </div>
</div></section>
<section class="band"><div class="wrap ab">
 <div><h2>Nomi haqida</h2><p>«Bilga» qadimgi turkiy tilda «dono, bilimdon» degani. Har bir harfi esa yo'limizdagi bir qadam: <b>Believe</b> (ishon), <b>Identify</b> (aniqla), <b>Learn</b> (o'rgan), <b>Grow</b> (o'sib bor), <b>Achieve</b> (erish).</p></div>
 <div><h2>Hamkorlik</h2><p>Firma, davlat tashkiloti yoki oliy ta'lim muassasasi sifatida dastur joylashtirmoqchi bo'lsangiz yoki bitiruvchilaringizni tayyorlashni xohlasangiz, so'rov qoldiring.</p><a class="btn pri" href="#/royxat/ish-beruvchi">Ish beruvchi sifatida ro'yxatdan o'tish</a></div>
</div></section>`;

// ---------- catalog ----------
let ff = { q: "all", f: "", firm: "", t: "", l: "", r: "" };
const QF = [["all", "Hammasi"], ["new", "Yangi"], ["auto", "Darhol boshlanadi"], ["free", "O'rin ko'p"], ["k1", "1-kursdan"]];
V.firmalar = async () => { if (qs.bosqich && TIERS.some(t => t.id === qs.bosqich)) { ff.t = qs.bosqich; qs.bosqich = ""; } const cat = await api("catalog"), FM = Object.fromEntries(cat.firms.map(f => [f.id, f]));
 const ok = p => { const f = FM[p.firmId]; if (!f) return false;
  if (ff.q === "new" && !isNew(p)) return false; if (ff.q === "auto" && !p.auto) return false; if (ff.q === "free" && p.left < 10) return false; if (ff.q === "k1" && p.min > 1) return false;
  if (ff.f && p.field !== ff.f && !f.fields.includes(ff.f)) return false; if (ff.firm && p.firmId !== ff.firm) return false; if (ff.t && (p.lvl || "explorer") !== ff.t) return false;
  if (ff.l && LVL(p.min) !== ff.l) return false; if (ff.r && f.region !== ff.r) return false; return true; };
 const ps = cat.programs.filter(ok), any = ff.q !== "all" || ff.f || ff.firm || ff.t || ff.l || ff.r;
 const sel = (id, label, opts, v) => `<label class="fs${v ? " on" : ""}"><span>${label}</span><select id="${id}">${opts.map(([k, t]) => `<option value="${esc(k)}"${k === v ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
 return `<section class="band cat"><div class="wrap">
  <h1>Amaliyot dasturlari</h1><p class="lead">Real ish jarayonlari asosidagi dasturlar: masofadan, o'zingizga qulay vaqtda ishlaysiz, mentor baholaydi, natija sertifikat bilan profilingizga yoziladi.${ME && ME.role === "student" ? ` <a href="#/tavsiya">Sizga moslari</a> alohida saralangan.` : ""}</p>
  ${cat.programs.length ? "" : `</div></section><section class="band" style="padding-top:0"><div class="wrap"><div class="empty soon2">Hamkor firmalarning amaliyot dasturlari tez orada shu yerda chiqadi. Hozircha <a href="#/ishlar">ish o'rinlari</a> va <a href="#/bilim">Bilim</a> bo'limi bilan tanishing.</div></div></section>`}${cat.programs.length ? `
  <div class="qf" role="group" aria-label="Tezkor saralash">${QF.map(([k, t]) => `<button class="chip${ff.q === k ? " on" : ""}" data-ff="${k}" aria-pressed="${ff.q === k}">${t}</button>`).join("")}</div>
  <div class="fsel">${sel("ff_f", "Soha", [["", "Hammasi"], ...FIELDS.map(f => [f.id, f.n])], ff.f)}${sel("ff_t", "Bosqich", [["", "Hammasi"], ...TIERS.map(t => [t.id, t.n])], ff.t)}${sel("ff_firm", "Firma", [["", "Hammasi"], ...cat.firms.map(f => [f.id, f.n])], ff.firm)}${sel("ff_l", "Daraja", [["", "Hammasi"], ["Boshlang'ich", "Boshlang'ich"], ["O'rta", "O'rta"], ["Yuqori", "Yuqori"]], ff.l)}${sel("ff_r", "Viloyat", [["", "Hammasi"], ...REGIONS.map(x => [x, x])], ff.r)}${any ? `<button class="lnk" data-a="ffclear">Tozalash</button>` : ""}</div>
 </div></section>
 <section class="band" style="padding-top:0"><div class="wrap">
  <p class="count">${ps.length ? `${ps.length} ta dastur${any ? ` (jami ${cat.programs.length} tadan)` : ""}` : ""}</p>
  <div class="pgrid">${ps.map(p => progCard(p, FM[p.firmId])).join("") || `<div class="empty">Bu tanlov bo'yicha dastur yo'q. <button class="lnk" data-a="ffclear">Saralashni tozalang</button> yoki boshqa sohani tanlang.</div>`}</div>
  <h2 style="margin-top:48px">Firmalar</h2><p class="muted" style="margin-top:-6px">O'quv firmalari: Bilga real ish jarayonlari asosida yaratgan virtual kompaniyalar. Hamkor firmalar qo'shilgani sari ro'yxat kengayadi.</p>
  <div class="fgrid">${cat.firms.map(firmCard).join("")}</div>
 </div></section>` : ""}`; };

V.firma = async id => { const f = await api("firm", { id });
 return `<section class="band fh" style="--fc:${esc(f.color)}"><div class="wrap"><a class="crumb" href="#/firmalar">Dasturlar</a>
  <div class="fhr"><span class="flg big" aria-hidden="true">${esc(firmInitial(f))}</span><div><h1>${esc(f.n)}</h1><ul class="meta"><li>${IC.tag}${esc(f.kind)}</li><li>${IC.pin}${esc(f.region)}</li><li>${IC.seat}${esc(f.size)}</li></ul></div></div>
  <p class="lead">${esc(f.about)}</p>${f.demo ? `<p class="small" style="opacity:.8">O'quv firmasi: Bilga real ish jarayonlari asosida yaratgan virtual kompaniya. Vazifalar haqiqiy ishga yaqin, firma nomi shartli.</p>` : ""}</div></section>
 <section class="band"><div class="wrap"><h2>Amaliyot dasturlari</h2><div class="pgrid">${f.programs.map(p => progCard(p, f)).join("") || `<div class="empty">Firma hozircha dastur e'lon qilmagan.</div>`}</div>
 <h2 style="margin-top:40px">Sohalar</h2><div class="grid">${f.fields.map(x => fieldTile(FB(x))).join("")}</div></div></section>`; };

// ---------- program page ----------
const KIND = { num: ["Hisob", 20], choice: ["Qaror", 15], text: ["Yozma ish", 45] };
V.dastur = async id => { const p = await api("program", { id }), f = p.firm, fl = FB(p.field);
 const back = encodeURIComponent("/dastur/" + p.id);
 let main, note = "";
 if (p.sample) { main = `<span class="btn" aria-disabled="true">Namuna dastur</span>`; note = "Bu namuna dastur: Bilga qanday ishlashini ko'rsatadi, ariza qabul qilinmaydi."; }
 else if (!ME) { main = `<a class="btn pri" href="#/royxat?keyin=${back}">Ro'yxatdan o'tib boshlash</a>`; note = `Hisobingiz bormi? <a href="#/kirish?keyin=${back}">Kiring</a>`; }
 else if (p.sample) { main = `<span class="btn" aria-disabled="true">Namuna dastur</span>`; note = "Bu namuna dastur: Bilga qanday ishlashini ko'rsatadi, ariza qabul qilinmaydi."; }
 else if (ME.role !== "student") { main = `<span class="btn" aria-disabled="true">Talaba hisobi kerak</span>`; note = p.status !== "published" ? stChip(p.status, 1) : "Dasturga talaba hisobi bilan yoziladi."; }
 else if (p.mine && p.mine.status === "pending") { main = `<a class="btn" href="#/kabinet">Ariza ko'rib chiqilmoqda</a>`; note = "Firma qaror qilgach, xabar keladi."; }
 else if (p.mine) { main = `<a class="btn pri" href="#/ish/${p.mine.id}">${p.mine.status === "done" ? "Natijani ko'rish" : "Ishni davom ettirish"}</a>`; note = stChip(p.mine.status); }
 else if (p.lvl && p.lvl !== "explorer" && !p.access) { main = `<a class="btn pri" href="#/kabinet">Mening yo'lim</a>`; note = `Bu ${esc(TB(p.lvl).n)} dasturi: avval shu yo'nalishda ${esc(TB(p.lvl).n)} qabulidan o'ting. <a href="#/bosqichlar">Qoidalar</a>`; }
 else if ((p.need || []).some(r => r.st !== "ok")) { const m = p.need.filter(r => r.st !== "ok"); main = `<a class="btn pri" href="#/sertifikatlarim?cred=${m[0].id}">Sertifikat qo'shish</a>`; note = `Firma talabi: ${m.map(r => esc(r.n)).join(", ")}`; }
 else if (p.left <= 0) { main = `<a class="btn" href="#/tavsiya">Boshqa mos dasturlar</a>`; note = "Bu dasturda bo'sh o'rin qolmagan."; }
 else { main = `<button class="btn pri" data-a="apply" data-id="${p.id}">${p.auto ? "Dasturni boshlash" : "Ariza yuborish"}</button>`; note = p.auto ? "Yozilishingiz bilan birinchi topshiriqlar ochiladi." : "Firma arizangizni ko'rib chiqadi."; }
 const status = p.left <= 0 ? `<span class="nb off">O'rin qolmagan</span>` : `<span class="nb open">Qabul ochiq</span>`;
 return `<section class="band ds" style="--c:${fl.c};--fc:${esc(f.color)}"><div class="wrap">
  <nav class="crumb2" aria-label="Yo'l"><a href="#/firmalar">Dasturlar</a><span aria-hidden="true">/</span><a href="#/firma/${f.id}">${esc(f.n)}</a></nav>
  <div class="dsg"><div>
   <a class="dsf" href="#/firma/${f.id}"><span class="flg" aria-hidden="true">${esc(firmInitial(f))}</span>${esc(f.n)}${f.demo ? `<span class="ofb">O'quv firmasi</span>` : ""}</a>
   <div class="pills" style="margin:14px 0 10px">${status}${isNew(p) ? `<span class="nb">Yangi</span>` : ""}</div>
   <h1>${esc(p.t)}</h1><p class="lead">${esc(p.about)}</p>
   <ul class="ticks col"><li>${IC.check}Masofadan, o'zingizga qulay vaqtda</li><li>${IC.check}Yozma ishlaringizni ${esc(f.n)} mentori baholab, izoh yozadi</li><li>${IC.check}O'rtacha 60% dan yuqori natija sertifikat beradi, firma suhbatga taklif qilishi mumkin</li></ul>
   <div class="acts" id="dsCta">${main}<span class="small muted">${note}</span></div></div>
   <div class="dsa">${cover(p.field, p.id)}<ul class="facts"><li>${IC.tag}<span>Soha</span><b>${esc(fl.n)}</b></li><li>${IC.lvl}<span>Daraja</span><b>${LVL(p.min)}${p.min > 1 ? `, ${p.min}-kursdan` : ""}</b></li><li>${IC.clock}<span>Hajmi</span><b>${p.tasks} ta topshiriq</b></li><li>${IC.seat}<span>O'rinlar</span><b>${p.left} / ${p.seats} bo'sh</b></li>${(p.need || []).length ? `<li>${IC.tag}<span>Firma talabi</span><b>${p.need.map(r => esc(r.n)).join(", ")}</b></li>` : ""}</ul></div>
  </div></div></section>
 <div class="dbar" id="dbar" style="--fc:${esc(f.color)}"><div class="wrap"><div class="dmini"><span class="flg" aria-hidden="true">${esc(firmInitial(f))}</span><b>${esc(p.t)}</b>${main}</div>
  <nav class="tabs2" aria-label="Bo'limlar"><button data-a="jump" data-to="s-umumiy" class="on">Umumiy</button><button data-a="jump" data-to="s-tasks">Topshiriqlar</button><button data-a="jump" data-to="s-firma">Firma haqida</button></nav></div></div>
 <section class="band" id="s-umumiy"><div class="wrap dsb">
  <div><h2>Dastur qanday o'tadi</h2>
   <ol class="wkl">${[...new Set(p.plan.map(t => t.week))].map(w => `<li><b>${w}-bosqich</b><span>${p.plan.filter(t => t.week === w).map(t => esc(t.t)).join(", ")}</span></li>`).join("")}</ol>
   <h3 style="margin-top:26px">Qanday baholanadi</h3><p>Hisob va qaror topshiriqlari yuborilishi bilan tekshiriladi va to'g'ri javob izohi ko'rsatiladi. Yozma ishlarni ${esc(f.n)} mentori mezonlar bo'yicha 0–100 ball bilan baholab, izoh yozadi. Barcha topshiriqlar bo'yicha o'rtacha natija 60% va undan yuqori bo'lsa, sertifikat beriladi.</p>
   <h3 style="margin-top:26px">Kimlar uchun</h3><p>${p.min > 1 ? `${p.min}-kurs va undan yuqori talabalar, magistrantlar va bitiruvchilar.` : "Barcha kurs talabalari, magistrantlar va bitiruvchilar."} Soha bo'yicha tajriba talab qilinmaydi: kerakli ma'lumot har bir topshiriq ichida beriladi.</p>${reqBox(p)}</div>
  <aside class="side">
   <div class="sc2"><h3>Nimalarga erishasiz</h3><ul class="ticks col"><li>${IC.check}Tekshirsa bo'ladigan sertifikat</li><li>${IC.check}Mentorning har bir yozma ishingizga izohi</li><li>${IC.check}Profilingizda ish tajribasi va ko'nikmalar</li><li>${IC.check}Firmadan suhbatga taklif olish imkoni</li></ul></div>
   <div class="sc2"><h3>Ko'nikmalar</h3><div class="sk">${p.skills.map(x => `<span>${esc(x)}</span>`).join("")}</div></div>
  </aside></div></section>
 <section class="band" id="s-tasks" style="background:var(--mist);--c:${fl.c}"><div class="wrap"><h2>Topshiriqlar</h2>${LNOTE}<p class="muted">Keyingi bosqich oldingisi topshirilgach ochiladi.</p>
  <div class="md"><ol class="mdl">${p.plan.map((t, i) => `<li><button data-a="tsel" data-i="${i}" class="${i ? "" : "on"}" aria-pressed="${!i}"><span class="n">${i + 1}</span><span><b>${esc(t.t)}</b><span>${t.week}-bosqich</span></span></button></li>`).join("")}</ol>
  <div class="mdp">${p.plan.map((t, i) => `<div class="mdx" data-i="${i}"${i ? " hidden" : ""}><p class="small muted" style="margin:0 0 6px">${i + 1}-topshiriq, ${t.week}-bosqich</p><h3>${esc(t.t)}</h3><ul class="meta"><li>${IC.clock}${KIND[t.k][1]} daqiqacha</li><li>${IC.tag}${KIND[t.k][0]}</li><li>${IC.check}${t.k === "text" ? "Mentor baholaydi" : "Darhol tekshiriladi"}</li></ul><p>${esc(t.brief || "")}</p></div>`).join("")}</div></div>
 </div></section>
 <section class="band" id="s-firma"><div class="wrap dsb">
  <div><h2>${esc(f.n)}</h2><ul class="meta wide"><li>${IC.tag}${esc(f.kind)}</li><li>${IC.pin}${esc(f.region)}</li></ul><p>${esc(f.about)}</p>${f.demo ? `<p class="small muted">O'quv firmasi: Bilga real ish jarayonlari asosida yaratgan virtual kompaniya. Vazifalar haqiqiy ishga yaqin, firma nomi shartli.</p>` : ""}<a class="btn" href="#/firma/${f.id}">Firmaning boshqa dasturlari</a></div>
  ${fl.games.length ? `<aside class="side"><div class="sc2"><h3>Avval o'yinda sinab ko'ring</h3><div style="display:grid;gap:10px">${fl.games.map(g => { const x = GB(g); return x ? `<a class="cs" style="padding:10px 12px" href="${gameUrl(g)}"><div><b>${esc(x.n)}</b>${x.big ? ` <span class="tag3d">3D</span>` : ""}</div><span class="go">O'ynash</span></a>` : ""; }).join("")}</div></div></aside>` : ""}
 </div></section>`; };

// ---------- open practice cases ----------
let filt = "all";
V.keyslar = () => `<section class="band"><div class="wrap">
 <h1>Ochiq keyslar</h1><p class="muted">Mashq uchun keyslar: platforma jamoasi real muammolar asosida, o'quv raqamlari bilan tayyorlagan. Natija profilingizga yoziladi. Firma bilan ishlash uchun <a href="#/firmalar">dasturlar</a> bo'limiga o'ting.</p>
 <div class="chips" role="group" aria-label="Soha bo'yicha saralash"><button class="chip${filt === "all" ? " on" : ""}" data-f="all">Hammasi</button>${FIELDS.map(f => `<button class="chip${filt === f.id ? " on" : ""}" data-f="${f.id}">${esc(f.n)}</button>`).join("")}</div>
 <div class="cases">${CASES.filter(c => filt === "all" || c.f === filt).map(caseRow).join("")}</div>
</div></section>`;
V.sohalar = () => `<section class="band"><div class="wrap"><h1>Sohalar</h1><p class="muted">Sohani tanlang: unda keyslar, shu sohaga oid kasblar va o'yinlar bor.</p><div class="grid">${FIELDS.map(fieldTile).join("")}</div></div></section>`;
V.soha = async id => { const f = FB(id); if (!FIELDS.includes(f)) return V.nf(); const cat = await api("catalog"), FM = Object.fromEntries(cat.firms.map(x => [x.id, x]));
 const ps = cat.programs.filter(p => p.field === id);
 return `<section class="band fhead" style="--c:${f.c}"><div class="wrap"><a class="crumb" href="#/sohalar">Sohalar</a><h1>${esc(f.n)}</h1><p>${esc(f.d)}</p><div class="pills">${f.jobs.map(j => `<span class="pill">${esc(j)}</span>`).join("")}</div></div></section>
 <section class="band"><div class="wrap"><h2>Firma dasturlari</h2><div class="firms">${ps.map(p => progCard(p, FM[p.firmId])).join("") || `<div class="empty">Bu sohada hozircha firma dasturi yo'q.</div>`}</div></div></section>
 <section class="band" style="background:var(--sf)"><div class="wrap"><h2>Ochiq keyslar</h2><div class="cases">${CASES.filter(c => c.f === id).map(caseRow).join("") || `<div class="empty">Keyslar tayyorlanmoqda.</div>`}</div></div></section>
 ${f.games.length || (f.soon || []).length ? `<section class="band"><div class="wrap"><h2>O'yinda sinab ko'ring</h2><div class="games">${f.games.map(g => gameCard(g)).join("")}${(f.soon || []).map(soonCard).join("")}</div></div></section>` : ""}`; };

V.keys = async id => { const c = CB(id); if (!c) return V.nf(); const f = FB(c.f);
 let cv = null; if (ME && ME.role === "student") cv = await api("caseView", { id });
 const n = c.tasks.length, done = cv ? cv.tasks.filter((t, i) => cv.ans[i] && cv.ans[i].sc != null).length : 0, sc = cv && cv.date ? Object.values(cv.ans).reduce((s, a) => s + a.sc, 0) / n : null;
 const cta = !ME ? `<a class="btn pri" href="#/royxat?keyin=${encodeURIComponent("/keys/" + c.id)}">Boshlash uchun ro'yxatdan o'ting</a><p class="small muted" style="margin-top:10px">Hisobingiz bormi? <a href="#/kirish?keyin=${encodeURIComponent("/keys/" + c.id)}">Kiring</a></p>`
  : ME.role !== "student" ? `<p class="small">Keyslarni talaba hisobi bilan yechish mumkin.</p>`
  : sc != null ? `<p><span class="slab"><b>${Math.round(sc * 100)}%</b></span> Keys bajarilgan</p><div class="acts">${cv.cert ? `<a class="btn pri" href="#/sertifikat/${cv.cert}">Sertifikat</a>` : ""}<a class="btn" href="#/keys/${c.id}/${n + 1}">Natija</a></div>`
  : `<a class="btn pri" href="#/keys/${c.id}/${done ? Math.min(n, done + 1) : 0}">${done ? "Davom ettirish" : "Keysni boshlash"}</a>`;
 return `<section class="band fhead" style="--c:${f.c}"><div class="wrap"><a class="crumb" href="#/soha/${f.id}">${esc(f.n)}</a><h1>${esc(c.t)}</h1><p>${esc(c.sum)}</p><div class="pills"><span class="pill">${esc(c.lvl)}</span><span class="pill">${esc(c.time)}</span><span class="pill">${n} ta topshiriq</span></div></div></section>
 <section class="band"><div class="wrap two">
  <div>${LNOTE}<h2>Vaziyat</h2>${c.intro.map(x => `<p>${esc(x)}</p>`).join("")}
   ${c.real ? `<div class="real"><b>Hayotda</b>${c.real.map(r => `<p>${esc(r.x)} <a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.s)}</a></p>`).join("")}</div>` : ""}
   <h3 style="margin-top:22px">Topshiriqlar</h3><ol class="tl">${c.tasks.map(t => `<li>${esc(t.t)}</li>`).join("")}</ol>
   <h3 style="margin-top:22px">Ko'nikmalar</h3><div class="pills">${c.skills.map(x => `<span class="pill">${esc(x)}</span>`).join("")}</div>
   ${c.note ? `<p class="note" style="margin-top:18px">${esc(c.note)}</p>` : ""}</div>
  <aside><div class="panel">${cta}</div>
   <div class="panel"><h3>Mos kasblar</h3><p class="small" style="margin:0">${esc(c.jobs.join(", "))}</p></div>
   ${f.games.length ? `<div class="panel"><h3>Avval o'yinda sinab ko'ring</h3><div style="display:grid;gap:10px">${f.games.map(g => { const x = GB(g); return x ? `<a class="cs" style="padding:10px 12px" href="${gameUrl(g)}"><div><b>${esc(x.n)}</b>${x.big ? ` <span class="tag3d">3D</span>` : ""}</div><span class="go">O'ynash</span></a>` : ""; }).join("")}</div></div>` : ""}
  </aside></div></section>`; };

// case player: step 0 situation, 1..n tasks, n+1 result
V.play = async (id, st) => { const c = CB(id); if (!c) return V.nf(); if (need("student")) return "";
 const cv = await api("caseView", { id }), n = c.tasks.length; st = Math.max(0, Math.min(n + 1, +st || 0));
 const done = i => cv.ans[i] && cv.ans[i].sc != null;
 const reach = i => i === 0 || (i <= n ? (i === 1 || done(i - 2)) : done(n - 1));
 if (!reach(st)) { st = 0; for (let i = 1; i <= n; i++) if (!done(i - 1)) { st = i; break; } }
 const bar = `<nav class="prog" aria-label="Keys bosqichlari">${[["Vaziyat", 0], ...c.tasks.map((t, i) => [`${i + 1}-topshiriq`, i + 1]), ["Natija", n + 1]].map(([l, i]) => { const cls = i === st ? "on" : (i > 0 && i <= n && done(i - 1)) ? "dn" : ""; return reach(i) ? `<a class="${cls}" href="#/keys/${c.id}/${i}"${i === st ? ` aria-current="step"` : ""}>${l}</a>` : `<span class="muted">${l}</span>`; }).join("")}</nav>`;
 let body;
 if (st === 0) body = `<div class="play"><div><h2>Vaziyat</h2>${c.intro.map(x => `<p>${esc(x)}</p>`).join("")}${c.note ? `<p class="note">${esc(c.note)}</p>` : ""}</div><div class="panel task"><h3>Sizdan nima kutiladi</h3><ol class="tl">${c.tasks.map(t => `<li>${esc(t.t)}</li>`).join("")}</ol><p class="small muted">Hisob va tanlov avtomatik tekshiriladi. Ochiq keysda yozma javobni namuna va mezonlar bilan o'zingiz baholaysiz.</p><div class="acts"><a class="btn pri" href="#/keys/${c.id}/1">1-topshiriqni boshlash</a></div></div></div>`;
 else if (st <= n) { const t = cv.tasks[st - 1];
  body = `<div class="play"><div><h2>${esc(t.t)}</h2><p>${esc(t.brief)}</p>${(t.mat || []).map(mat).join("")}</div><div class="panel task" id="tk">${taskBox(t, cv.ans[st - 1], { kind: "case", id: c.id, i: st - 1, open: true, next: `#/keys/${c.id}/${st + 1}`, nextLabel: st < n ? "Keyingi topshiriq" : "Natijani ko'rish" })}</div></div>`; }
 else { const s = cv.date ? Math.round(Object.values(cv.ans).reduce((x, a) => x + a.sc, 0) / n * 100) : null;
  body = s == null ? `<div class="empty">Natija uchun barcha topshiriqlarni bajaring.</div>` : `<div class="two"><div><p class="muted" style="margin:0">Umumiy natija</p><div class="bignum"><span class="slab">${s}%</span></div>
   <div class="scroll" style="margin-top:18px"><table><thead><tr><th>Topshiriq</th><th>Natija</th></tr></thead><tbody>${c.tasks.map((t, i) => `<tr><td>${esc(t.t)}</td><td>${Math.round(cv.ans[i].sc * 100)}%</td></tr>`).join("")}</tbody></table></div></div>
   <div class="panel">${cv.cert ? `<h3>Sertifikat tayyor</h3><p class="small">Natija profilingizga yozildi.</p><div class="acts"><a class="btn pri" href="#/sertifikat/${cv.cert}">Sertifikatni ochish</a><a class="btn" href="#/profil">Profil</a></div>` : `<h3>Sertifikat uchun 60% kerak</h3><p class="small">Namuna javoblarni ko'rib chiqing va keysni qaytadan yeching.</p><div class="acts"><button class="btn pri" data-a="reset" data-id="${c.id}">Keysni qaytadan boshlash</button></div>`}
   <h3 style="margin-top:18px">Keyingi qadam</h3><p class="small">Shu sohadagi firma bilan haqiqiy dasturga yoziling.</p><div class="acts" style="margin-top:6px"><a class="btn" href="#/soha/${c.f}">${esc(FB(c.f).n)}: firmalar</a></div></div></div>`; }
 return `<section class="band tight"><div class="wrap"><a class="crumb" href="#/keys/${c.id}">${esc(c.t)}</a>${bar}${LNOTE}</div></section><section class="band" style="padding-top:8px"><div class="wrap">${body}</div></section>`; };

V.oyinlar = () => `<section class="band"><div class="wrap"><h1>Kasb o'yinlari</h1><p class="muted">Kasbni ichidan ko'ring: real muammolar, qarorlar va ularning oqibati. Ro'yxatdan o'tish shart emas.</p>
 <h2 style="margin-top:24px">3D karyera o'yinlari</h2><div class="games">${GAMES.filter(g => g.big).map(g => gameCard(g.id)).join("")}</div>
 <h2 style="margin-top:36px">Kasb sinovlari</h2><div class="games">${GAMES.filter(g => !g.big).map(g => gameCard(g.id)).join("")}</div>
 <h2 style="margin-top:36px">Tez orada</h2><div class="games">${Object.keys(SOON).map(soonCard).join("")}</div>
</div></section>`;

// ---------- for firms ----------
V.hamkorlar = () => `<section class="band"><div class="wrap">
 <h1>Hamkorlar uchun</h1><p class="lead">Firmangiz Bilga'da o'z vazifalari asosida amaliyot dasturi ochadi.</p>
 <div class="pil">
  <div class="sc2"><span class="wi">${IC2.brief}</span><h3>Kadrni o'zingiz tayyorlaysiz</h3><p>Yosh mutaxassislar firmangizning real vazifalari ustida ishlab, kasbga sizga kerakli darajada tayyorlanadi.</p></div>
  <div class="sc2"><span class="wi">${IC2.star}</span><h3>Tayyor kadrni ishga olasiz</h3><p>Dasturdan o'tganlar ichidan eng yaxshilarini ish natijasiga qarab tanlaysiz.</p></div>
  <div class="sc2"><span class="wi">${IC2.up}</span><h3>Yoshlarni sohangizga ilhomlantirasiz</h3><p>Talabalar ishingiz bilan yaqindan tanishadi va kelajagini sizning sohangizda ko'radi.</p></div>
 </div>
 <div class="acts" style="margin-top:24px"><a class="btn pri" href="#/royxat/ish-beruvchi">Hamkor bo'lish</a></div>
</div></section>`;

// ---------- certificates ----------
V.tekshir = async id => { const c = id ? await api("verifyCert", { id }) : null;
 return `<section class="band"><div class="wrap"><h1>Sertifikatni tekshirish</h1><p class="muted">Sertifikatdagi raqamni kiriting, masalan BG-1A2B3C4D.</p>
 <form class="form" id="vf" novalidate><div class="numrow"><input type="text" id="v_id" value="${esc(id || "")}" aria-label="Sertifikat raqami" style="max-width:320px"><button class="btn pri" type="submit">Tekshirish</button></div></form>
 ${id ? (c ? `<div class="fb ok" style="max-width:620px"><b>Sertifikat haqiqiy</b>${esc(c.name)}, Bilga ${esc(TB(c.lvl || "explorer").n)}: «${esc(c.title)}», ${c.score}%, ${fd(c.date)}${c.firm ? `. Hamkor firma: ${esc(c.firm)}` : ""}. <a href="#/sertifikat/${esc(c.id)}">Sertifikatni ochish</a></div>` : `<div class="fb no" style="max-width:620px"><b>Bunday raqamli sertifikat topilmadi</b>Raqamni qayta tekshiring.</div>`) : ""}
 </div></section>`; };
V.sertifikat = async id => { const c = await api("verifyCert", { id }); if (!c) return `<section class="band"><div class="wrap"><div class="empty"><p>Bunday sertifikat topilmadi.</p><a class="btn" href="#/tekshir">Raqam bilan tekshirish</a></div></div></section>`;
 const url = location.href.split("#")[0] + "#/tekshir/" + c.id;
 return `<section class="band"><div class="wrap"><div class="cert"><div class="seal">Bilga<br>${c.score}%</div>
  <p class="muted" style="margin:0"><span class="tier t-${esc(c.lvl || "explorer")}">Bilga ${esc(TB(c.lvl || "explorer").n)}</span> ${c.kind === "program" ? "amaliyot sertifikati" : "keys sertifikati"}</p><h1 style="margin-top:8px">${esc(c.name)}</h1>
  <p style="font-size:18px">${c.kind === "program" ? (c.virtual ? `«${esc(c.title)}» amaliyot dasturini Bilga mentorlari nazoratida bajardi.` : `«${esc(c.title)}» amaliyot dasturini ${esc(c.firm)} mentorlari nazoratida bajardi.`) : `«${esc(c.title)}» keysini bajardi.`}</p>
  <div class="stats"><div><b>${c.score}%</b><span class="muted">natija</span></div><div><b>${fd(c.date)}</b><span class="muted">sana</span></div></div>
  <p><b>Raqam:</b> ${esc(c.id)}<br><b>Tekshirish:</b> <a href="#/tekshir/${esc(c.id)}">${esc(url)}</a></p>
 </div><div class="acts noprint" style="justify-content:center"><button class="btn pri" data-a="print">Chop etish yoki PDF</button>${ME && ME.role === "student" ? `<a class="btn" href="#/profil">Profil</a>` : ""}</div></div></section>`; };

// ---------- accounts: a quiet page with the logo on top and one short card ----------
const keyin = () => qs.keyin ? `?keyin=${encodeURIComponent(qs.keyin)}` : "";
const authPage = (title, sub, body, below, top) => `<section class="auth"><div class="aw">
 <a class="brand big" href="#/" aria-label="Bilga bosh sahifasi">${MARK(76)}<span><b>Bilga</b><small>Onlayn amaliyot</small></span></a>
 <div class="acard">${top || ""}<h1>${title}</h1>${sub ? `<p class="muted asub">${sub}</p>` : ""}${body}</div>${below || ""}
 <p class="small aback"><a href="#/">Bosh sahifaga qaytish</a></p></div></section>`;
const pwField = (id, label, ac, v) => `<label><span>${label}</span><div class="pw"><input type="password" id="${id}" autocomplete="${ac}" value="${esc(v || "")}"><button type="button" class="pwb" data-a="pwshow" data-for="${id}" aria-label="Parolni ko'rsatish">Ko'rsatish</button></div></label>`;
V.kirish = () => authPage("Kirish", "Hisobingizga kiring va ishni davom ettiring.", `
 <form class="form" id="log" novalidate>
  <label><span>Email</span><input type="email" id="l_em" autocomplete="username"></label>
  ${pwField("l_pw", "Parol", "current-password")}
  <p class="err" id="er" hidden></p>
  <button class="btn pri wide" type="submit">Kirish</button>
  <p class="small muted" style="margin:0">Parolni unutgan bo'lsangiz, platforma administratoriga yozing: u vaqtinchalik parol beradi.</p>
 </form>`, `<p class="small acen">Hisobingiz yo'qmi? <a href="#/royxat${keyin()}">Ro'yxatdan o'ting</a>. Firma xodimimisiz? <a href="#/firma-royxat">Kod bilan kiring</a></p>
`);

// registration in three short steps; values live in RG until the account is created
let RG = null;
const RG0 = () => ({ step: 1, ism: "", fam: "", email: "", pass: "", uni: "", major: "", course: "1", region: "Toshkent shahri", interests: [], phone: "", contact: false, ok: false });
const RSTEPS = ["Hisob", "O'qish", "Qiziqishlar"];
const collectRG = () => { if (!RG || !document.getElementById("reg")) return; const v = id => { const e = document.getElementById(id); return e ? (e.type === "checkbox" ? e.checked : e.value.trim()) : undefined; };
 const map = { r_ism: "ism", r_fam: "fam", r_em: "email", r_uni: "uni", r_maj: "major", r_kurs: "course", r_vil: "region", r_tel: "phone", r_con: "contact", r_ok: "ok" };
 for (const [id, k] of Object.entries(map)) { const x = v(id); if (x !== undefined) RG[k] = x; }
 const pw = document.getElementById("r_pw"); if (pw) RG.pass = pw.value;
 if (app.querySelector("input[name=r_int]")) RG.interests = checked("r_int"); };
const checkRG = n => {
 if (n === 1) { if (RG.ism.length < 2) return "Ismingizni yozing"; if (RG.fam.length < 2) return "Familiyangizni yozing"; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(RG.email)) return "Email noto'g'ri yozilgan"; if (RG.pass.length < 8) return "Parol kamida 8 belgidan iborat bo'lsin"; }
 if (n === 2) { if (RG.uni.length < 2) return "O'qish joyingizni yozing"; if (RG.major.length < 2) return "Yo'nalishingizni yozing yoki ro'yxatdan tanlang"; }
 if (n === 3 && !RG.ok) return "Davom etish uchun ma'lumotlaringizni qayta ishlashga rozilik bering";
 return ""; };
V.royxat = () => { if (!RG) RG = RG0(); const n = RG.step;
 const bar = `<ol class="steps3" aria-label="Ro'yxatdan o'tish bosqichlari">${RSTEPS.map((t, i) => `<li class="${i + 1 < n ? "dn" : i + 1 === n ? "on" : ""}"${i + 1 === n ? ` aria-current="step"` : ""}><i></i>${t}</li>`).join("")}</ol>`;
 const body = n === 1 ? `
  <div class="row2"><label><span>Ism</span><input type="text" id="r_ism" autocomplete="given-name" value="${esc(RG.ism)}"></label><label><span>Familiya</span><input type="text" id="r_fam" autocomplete="family-name" value="${esc(RG.fam)}"></label></div>
  <label><span>Email</span><input type="email" id="r_em" autocomplete="email" value="${esc(RG.email)}"></label>
  ${pwField("r_pw", `Parol <span class="hint">kamida 8 belgi</span>`, "new-password", RG.pass)}`
 : n === 2 ? `
  <label><span>O'qish joyi <span class="hint">universitet, institut yoki texnikum</span></span><input type="text" id="r_uni" list="unis" autocomplete="organization" value="${esc(RG.uni)}"><datalist id="unis">${UNIS.map(x => `<option value="${esc(x)}">`).join("")}</datalist></label>
  <label><span>Yo'nalish</span><input type="text" id="r_maj" list="majors" placeholder="Ro'yxatdan tanlang yoki yozing" value="${esc(RG.major)}"><datalist id="majors">${MAJORS.map(m => `<option value="${esc(m.n)}">`).join("")}</datalist></label>
  <div class="row2"><label><span>Kurs</span><select id="r_kurs">${COURSES.map(c => `<option value="${c[0]}"${c[0] === RG.course ? " selected" : ""}>${esc(c[1])}</option>`).join("")}</select></label>
  <label><span>Viloyat</span>${regionSelect("r_vil", RG.region)}</label></div>`
 : `
  <div><span class="lbl">Yana qaysi sohalar qiziq <span class="hint">ixtiyoriy</span></span>${fieldChecks("r_int", RG.interests)}</div>
  <label><span>Telefon <span class="hint">ixtiyoriy</span></span><input type="tel" id="r_tel" autocomplete="tel" placeholder="+998" value="${esc(RG.phone)}"></label>
  <label class="chk"><input type="checkbox" id="r_con"${RG.contact ? " checked" : ""}><span>Men qatnashgan dastur firmalari email va telefonimni ko'rib, men bilan bog'lanishi mumkin</span></label>
  <label class="chk"><input type="checkbox" id="r_ok"${RG.ok ? " checked" : ""}><span>Ma'lumotlarim Bilga platformasida saqlanishi va tavsiyalar uchun ishlatilishiga roziman</span></label>`;
 const sub = ["Ikki daqiqa: avval hisob, keyin o'qishingiz.", "Shu ma'lumotga qarab sizga mos firmalarni tanlaymiz.", "Oxirgi qadam: qiziqishlaringiz va rozilik."][n - 1];
 return authPage("Ro'yxatdan o'tish", sub, `${bar}<form class="form" id="reg" novalidate>${body}
  <p class="err" id="er" hidden></p>
  <div class="anav">${n > 1 ? `<button type="button" class="btn" data-a="rgback">Orqaga</button>` : ""}<button class="btn pri" type="submit">${n < 3 ? "Davom etish" : "Ro'yxatdan o'tish"}</button></div></form>`,
  `<p class="small acen">Hisobingiz bormi? <a href="#/kirish${keyin()}">Kiring</a></p>`, n === 1 ? roleSw("s") : ""); };
// sign-up: students and employers apart; employers leave a request and the Bilga team gets in touch
const roleSw = who => `<div class="rsw" role="tablist" aria-label="Kim sifatida"><a role="tab" href="#/royxat" aria-selected="${who === "s"}" class="${who === "s" ? "on" : ""}">Talaba</a><a role="tab" href="#/royxat/ish-beruvchi" aria-selected="${who === "e"}" class="${who === "e" ? "on" : ""}">Ish beruvchi</a></div>`;
V.ishRoyxat = () => `<section class="auth"><div class="aw ew">
 <a class="brand big" href="#/" aria-label="Bilga bosh sahifasi">${MARK(76)}<span><b>Bilga</b><small>Onlayn amaliyot</small></span></a>
 <div class="acard">${roleSw("e")}<h1>Ish beruvchi sifatida ro'yxatdan o'tish</h1><p class="muted asub">So'rov qoldiring: Bilga jamoasi siz bilan bog'lanadi, platformani ko'rsatadi va firmangiz uchun hisob ochib beradi.</p>
  <div class="ewg"><div>
   <ol class="esteps"><li><b>So'rov qoldirasiz</b><span>Firma va aloqa ma'lumotlari.</span></li><li><b>Bilga jamoasi bog'lanadi</b><span>Vazifalaringiz asosida amaliyot dasturini birga tayyorlaymiz.</span></li><li><b>Dasturingiz ishga tushadi</b><span>Talabalar vazifalaringizni bajaradi, siz eng yaxshilarini tanlaysiz.</span></li></ol>
   <div class="econ"><b>Bilga jamoasi bilan bog'lanish</b>${BILGA_EMAIL ? `<a href="mailto:${BILGA_EMAIL}">${BILGA_EMAIL}</a>` : `<span>Email tez orada qo'shiladi</span>`}</div>
  </div><div>
   <form class="form" id="req" novalidate>
  <div class="row2"><label><span>Ism va familiya</span><input type="text" id="p_n" autocomplete="name"></label><label><span>Lavozim</span><input type="text" id="p_pos" autocomplete="organization-title"></label></div>
  <label><span>Tashkilot</span><input type="text" id="p_org" autocomplete="organization"></label>
  <div class="row2"><label><span>Ish emaili</span><input type="email" id="p_em" autocomplete="email"></label><label><span>Telefon <span class="hint">ixtiyoriy</span></span><input type="tel" id="p_tel" autocomplete="tel"></label></div>
  <label><span>Izoh <span class="hint">ixtiyoriy</span></span><textarea id="p_txt" class="sm"></textarea></label>
  <p class="err" id="er" hidden></p><button class="btn pri" type="submit">So'rov yuborish</button>
 </form>
  </div></div>
  <div class="efaq"><h2>Ko'p beriladigan savollar</h2><details class="faq"><summary>Talabalar uchun pullikmi?</summary><p>Yo'q, talabalar uchun Bilga bepul.</p></details>
  <details class="faq"><summary>Dasturni kim tayyorlaydi?</summary><p>Vazifalarni firmangiz beradi, ularni dastur ko'rinishiga keltirishda Bilga jamoasi yordam beradi. Dastur e'lon qilinishidan oldin tekshiriladi.</p></details>
  <details class="faq"><summary>Nomzodlar ma'lumotini qanday ko'raman?</summary><p>Dasturda qatnashgan yoki vakansiyangizga ariza bergan talabaning profili va natijalari kabinetingizda ko'rinadi. Aloqa ma'lumotlari talabaning roziligi bilan beriladi.</p></details>
  <details class="faq"><summary>Hamkorlik shartlari qanday?</summary><p>Shartlar firma ehtiyojiga qarab alohida kelishiladi. So'rov qoldiring, jamoamiz siz bilan bog'lanadi.</p></details></div>
 </div>
 <p class="small acen">Hisobingiz bormi? <a href="#/kirish">Kiring</a></p>
 <p class="small aback"><a href="#/">Bosh sahifaga qaytish</a></p></div></section>`;
V["firma-royxat"] = () => authPage("Firma xodimi sifatida kirish", "Kirish kodi firmangiz Bilga bilan shartnoma tuzgach beriladi. Har bir kod bitta xodim uchun.", `
 <form class="form" id="freg" novalidate>
  <label><span>Kirish kodi</span><input type="text" id="f_code" placeholder="BLG-XXXX-XXXX" autocomplete="off" style="text-transform:uppercase;letter-spacing:.06em"></label>
  <div class="row2"><label><span>Ism</span><input type="text" id="f_ism" autocomplete="given-name"></label><label><span>Familiya</span><input type="text" id="f_fam" autocomplete="family-name"></label></div>
  <label><span>Lavozim</span><input type="text" id="f_pos" placeholder="Masalan, HR menejer"></label>
  <label><span>Ish emaili</span><input type="email" id="f_em" autocomplete="email"></label>
  ${pwField("f_pw", `Parol <span class="hint">kamida 8 belgi</span>`, "new-password")}
  <p class="err" id="er" hidden></p>
  <button class="btn pri wide" type="submit">Ro'yxatdan o'tish</button>
 </form>`, `<p class="small acen">Kodingiz yo'qmi? <a href="#/royxat/ish-beruvchi">Bilga jamoasiga so'rov qoldiring</a></p>`);

V.nf = () => `<section class="band"><div class="wrap"><h1>Sahifa topilmadi</h1><p>Manzil noto'g'ri yoki sahifa o'chirilgan.</p><a class="btn pri" href="#/">Bosh sahifa</a></div></section>`;

// ---------- test accounts: not linked anywhere, for showing the cabinets in the browser-only version ----------
V.sinov = () => !DEMO ? V.nf() : authPage("Sinov hisoblari", "Bu sahifa menyuda yo'q. Platformani talaba, mentor va administrator ko'zi bilan ko'rsatish uchun.", `
 <div style="display:grid;gap:10px;margin-top:14px"><button class="btn" data-a="demo" data-em="talaba@bilga.demo">Talaba: Madina Karimova</button><button class="btn" data-a="demo" data-em="bank@bilga.demo">Mentor: Oltinsoy Bank (o'quv firmasi)</button><button class="btn" data-a="demo" data-em="agro@bilga.demo">Mentor: Yashil Vodiy Agro (o'quv firmasi)</button><button class="btn" data-a="demo" data-em="admin@bilga.demo">Administrator</button></div>
 <p class="small muted" style="margin:14px 0 0">Parol hammasida: ${DEMO_PASS}. Firma kodi bilan ro'yxatdan o'tishni sinash uchun: BLG-MOLI-DEMO. Bu versiyada hisoblar shu brauzerda saqlanadi; haqiqiy foydalanish uchun Bilga serveri ishga tushiriladi.</p>
 <button class="btn sm" style="margin-top:12px" data-a="resetdemo">Boshlang'ich holatga qaytarish</button>`);
