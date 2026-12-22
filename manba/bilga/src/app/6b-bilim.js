// ---------- Knowledge section, external certificates (ACCA, IELTS...), Bilga review, advertising slots ----------
const XST = { ok: ["Tasdiqlangan", "ok"], pending: ["Tekshirilmoqda", "wait"], rad: ["Rad etildi", "bad"], none: ["Qo'shilmagan", ""] };
const xst = st => { const [t, c] = XST[st] || XST.none; return `<span class="st ${c}">${esc(t)}</span>`; };
const credName = id => { const c = CREDS.find(x => x.id === id); return c ? c.n : id; };
const credOptions = sel => [["Moliya va buxgalteriya", ["acca_bt", "acca_ma", "acca_fa", "dipifr", "cfa1"]], ["Til", ["ielts"]], ["IT", ["aws_ccp"]]]
 .map(([g, ids]) => `<optgroup label="${esc(g)}">${ids.filter(id => CREDS.some(c => c.id === id)).map(id => `<option value="${id}"${id === sel ? " selected" : ""}>${esc(credName(id))}</option>`).join("")}</optgroup>`).join("");
const hostTxt = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
const adCard = a => `<div class="kad"><span class="adl">${a.sample ? "Reklama namunasi" : "Reklama"}</span><b>${esc(a.n)}</b>${a.city ? `<span class="muted">, ${esc(a.city)}</span>` : ""}<p>${esc(a.text)}</p>${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener sponsored">${esc(hostTxt(a.url))}</a>` : ""}</div>`;

// ---------- public: Knowledge ----------
V.bilim = async () => { const k = await api("creds"), f = qs.soha || "";
 const fs = FIELDS.filter(x => k.list.some(c => c.fields.includes(x.id)));
 const list = k.list.filter(c => !f || !c.fields.length || c.fields.includes(f));
 const mine = ME && ME.role === "student";
 return `<section class="band tight"><div class="wrap"><h1>Bilim</h1><p class="lead" style="max-width:60ch">Firmalar talab qiladigan sertifikatlar, ularni qanday tasdiqlash va qayerda tayyorlanish mumkinligi.</p>
  <div class="kchips"><a class="kchip${f ? "" : " on"}" href="#/bilim">Hammasi</a>${fs.map(x => `<a class="kchip${f === x.id ? " on" : ""}" href="#/bilim?soha=${x.id}">${esc(x.n)}</a>`).join("")}</div>
  ${ME && ME.role === "admin" ? `<div class="acts" style="margin-top:14px"><a class="btn sm" href="#/admin/reklama">Reklamalarni boshqarish</a><a class="btn sm" href="#/admin/sertifikatlar">Sertifikat tekshiruvi</a></div>` : ""}</div></section>
 <section class="band" style="padding-top:8px"><div class="wrap"><div class="kgrid">${list.map(c => `<article class="kc" id="k-${c.id}">
  <header><div><h2>${esc(c.n)}</h2><p class="small muted" style="margin:4px 0 0">${esc(c.full)}, ${esc(c.org)}</p></div>${mine ? xst(c.st) : ""}</header>
  <p style="margin:0">${esc(c.d)}</p>
  <dl><dt>Kim talab qiladi</dt><dd>${c.progs.length ? c.progs.map(p => `<a href="#/dastur/${p.id}">${esc(p.firm)}: ${esc(p.t)}</a>`).join("<br>") : "Hozircha Bilga dasturlarida talab qilinmagan"}</dd>
   <dt>Qanday tasdiqlanadi</dt><dd>${esc(c.how)}</dd></dl>
  <div class="acts" style="margin:0"><a class="btn sm" href="${esc(c.url)}" target="_blank" rel="noopener">Rasmiy sayt</a>${mine && c.st !== "ok" && c.st !== "pending" ? `<a class="btn sm pri" href="#/sertifikatlarim?cred=${c.id}">Menda bor: qo'shish</a>` : ""}</div>
  ${c.ads.map(adCard).join("")}</article>`).join("")}</div></div></section>`; };

// ---------- student: my external certificates ----------
let xcImg = "", xcQr = false;
V.sertifikatlarim = async () => { if (need("student")) return ""; xcImg = ""; xcQr = false;
 const xs = await api("myCreds");
 return `<section class="band tight"><div class="wrap"><h1>Sertifikatlarim</h1><p class="lead" style="max-width:62ch">ACCA, IELTS kabi tashqi sertifikatlaringiz. Bilga tekshirib tasdiqlagach, ular firma talablarida hisobga olinadi va profilingizda ko'rinadi.</p></div></section>
 <section class="band" style="padding-top:0"><div class="wrap two" style="align-items:start"><div>
  ${xs.length ? `<div class="xcl">${xs.map(x => `<div class="xci"><div><b>${esc(x.n)}</b> ${xst(x.status)}<div class="small muted">${x.num ? esc(x.num) : ""}${x.num && x.link ? ", " : ""}${x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener">${esc(hostTxt(x.link))}</a>` : ""}${x.qr ? ", QR koddan" : ""}</div>${x.status === "rad" && x.note ? `<p class="small" style="margin:6px 0 0">Sabab: ${esc(x.note)}</p>` : ""}</div><button class="btn sm" data-a="xcdel" data-id="${x.id}">O'chirish</button></div>`).join("")}</div>`
   : `<div class="empty">Hali sertifikat qo'shmadingiz. Qaysi sertifikatlar kerakligini <a href="#/bilim">Bilim</a> bo'limida ko'ring.</div>`}
 </div>
 <aside><div class="panel"><h3 style="margin-top:0">Sertifikat qo'shish</h3><form class="form" id="xcadd" novalidate>
  <label><span>Sertifikat</span><select id="xc_c">${credOptions(qs.cred || "")}</select></label>
  <label><span>Sertifikat rasmi <span class="hint">ixtiyoriy; QR kod bo'lsa, havola o'zi o'qiladi</span></span><input type="file" id="xc_f" accept="image/*"></label>
  <p class="small" id="xc_qs" hidden></p><img id="xc_pv" class="xthumb" alt="" hidden>
  <label><span>Tekshirish havolasi <span class="hint">masalan, Credly yoki rasmiy sayt</span></span><input type="text" id="xc_l" placeholder="https://" inputmode="url" autocomplete="off"></label>
  <label><span>Sertifikat yoki ro'yxat raqami</span><input type="text" id="xc_n" maxlength="60"></label>
  <p class="err" data-er hidden></p>
  <button class="btn pri" type="submit">Tekshiruvga yuborish</button>
  <p class="small muted" style="margin:0">Bilga havola rasmiy saytga olib borishini va ma'lumotlar mosligini tekshiradi. Natija haqida xabar keladi.</p>
 </form></div></aside></div></section>`; };

// QR: the browser's own detector where there is one, otherwise jsQR loaded on demand
let jsqrP = null;
const loadJsQR = () => jsqrP || (jsqrP = new Promise((ok, no) => { const s = document.createElement("script"); s.src = "lib/jsqr.js"; s.onload = () => ok(window.jsQR); s.onerror = () => { jsqrP = null; no(new Error("QR o'quvchi yuklanmadi")); }; document.head.appendChild(s); }));
const readQR = async cv => {
 if ("BarcodeDetector" in window) { try { const d = new window.BarcodeDetector({ formats: ["qr_code"] }), r = await d.detect(cv); if (r.length) return r[0].rawValue; } catch (e) { /* fall back to jsQR */ } }
 const jsQR = await loadJsQR(), ctx = cv.getContext("2d"), im = ctx.getImageData(0, 0, cv.width, cv.height), r = jsQR(im.data, cv.width, cv.height, { inversionAttempts: "attemptBoth" });
 return r ? r.data : "";
};
const pickCert = async file => {
 const qsEl = document.getElementById("xc_qs"), pv = document.getElementById("xc_pv"), say = (t, ok) => { qsEl.textContent = t; qsEl.hidden = false; qsEl.className = "small" + (ok ? " okc" : ""); };
 xcImg = ""; xcQr = false; pv.hidden = true; if (!file) { qsEl.hidden = true; return; }
 if (!/^image\//.test(file.type)) { say("Faqat rasm (JPG, PNG). PDF bo'lsa, havolani o'zingiz yozing"); return; }
 say("Rasm o'qilmoqda...");
 try {
  const bm = await createImageBitmap(file), sc = Math.min(1, 1600 / Math.max(bm.width, bm.height)), cv = document.createElement("canvas");
  cv.width = Math.round(bm.width * sc); cv.height = Math.round(bm.height * sc); cv.getContext("2d").drawImage(bm, 0, 0, cv.width, cv.height);
  const t = document.createElement("canvas"), ts = Math.min(1, 640 / Math.max(cv.width, cv.height)); t.width = Math.round(cv.width * ts); t.height = Math.round(cv.height * ts); t.getContext("2d").drawImage(cv, 0, 0, t.width, t.height);
  for (const q of [0.62, 0.45, 0.3]) { xcImg = t.toDataURL("image/jpeg", q); if (xcImg.length < 150e3) break; }
  pv.src = xcImg; pv.hidden = false;
  const txt = await readQR(cv);
  if (/^https?:\/\//i.test(txt)) { document.getElementById("xc_l").value = txt; xcQr = true; say(`QR kod o'qildi: ${hostTxt(txt)}`, true); }
  else if (txt) say("QR kodda havola yo'q. Raqamni yozing");
  else say("QR kod topilmadi. Havola yoki raqamni o'zingiz yozing");
 } catch (e) { say(e.message || "Rasmni o'qib bo'lmadi"); }
};

// ---------- admin: certificate review and advertising ----------
const adminCreds = async () => { const all = qs.hammasi === "1", xs = await api("credQueue", { all });
 const top = `<section class="band tight" style="background:var(--sf)"><div class="wrap"><h1 style="font-size:clamp(26px,3.6vw,38px);margin:0">Sertifikat tekshiruvi</h1><p class="muted" style="margin:6px 0 0">Talabalar qo'shgan tashqi sertifikatlar. Tasdiqlanganlari firma talablarida hisobga olinadi.</p>
  <div class="kchips"><a class="kchip${all ? "" : " on"}" href="#/admin/sertifikatlar">Kutilmoqda</a><a class="kchip${all ? " on" : ""}" href="#/admin/sertifikatlar?hammasi=1">Ko'rib chiqilgan</a><a class="kchip" href="#/admin/reklama">Reklama</a></div></div></section>`;
 return top + `<section class="band tight"><div class="wrap">${xs.length ? `<div class="xcq">${xs.map(x => `<article class="panel xcr">
  <div class="xcr-h"><div><b>${esc(x.n)}</b> ${xst(x.status)}<div class="small"><a href="#/talaba/${x.student.id}">${esc(x.student.ism)} ${esc(x.student.fam)}</a>, ${esc(x.student.uni || "")}</div></div><span class="small muted">${ago(x.at)}</span></div>
  <dl class="xcd"><dt>Raqam</dt><dd>${esc(x.num) || "—"}</dd><dt>Havola</dt><dd>${x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener noreferrer">${esc(x.link)}</a>` : "—"}</dd>
   <dt>Avtomatik tekshiruv</dt><dd>${x.auto ? `${x.auto.qr ? "Havola QR koddan o'qilgan. " : ""}<span class="${x.auto.dom === false ? "badc" : x.auto.dom ? "okc" : ""}">${esc(x.auto.msg)}</span>` : "—"}</dd></dl>
  ${x.img ? `<details><summary>Sertifikat rasmi</summary><img class="xthumb" src="${x.img}" alt="Talaba yuklagan sertifikat rasmi"></details>` : ""}
  ${x.status === "pending" ? `<form class="xcdec" data-xc="${x.id}"><input type="text" data-xn placeholder="Izoh (rad etilsa, majburiy)" maxlength="400"><p class="err" data-er hidden></p><div class="acts" style="margin:8px 0 0"><button class="btn pri sm" type="submit" value="ok">Tasdiqlash</button><button class="btn sm bad" type="submit" value="no">Rad etish</button></div></form>` : x.note ? `<p class="small">Izoh: ${esc(x.note)}</p>` : ""}
 </article>`).join("")}</div>` : `<div class="empty">${all ? "Hali ko'rib chiqilgan sertifikat yo'q." : "Tekshiruvni kutayotgan sertifikat yo'q."}</div>`}</div></section>`; };

let adEdit = null;
const adminAds = async () => { const ads = await api("adsAdmin"), e = adEdit ? ads.find(a => a.id === adEdit) || null : null;
 return `<section class="band tight" style="background:var(--sf)"><div class="wrap"><h1 style="font-size:clamp(26px,3.6vw,38px);margin:0">Bilim bo'limidagi reklama</h1><p class="muted" style="margin:6px 0 0">O'quv markazlari e'lonlari tegishli sertifikat kartasida «Reklama» belgisi bilan chiqadi.</p>
  <div class="kchips"><a class="kchip" href="#/admin/sertifikatlar">Sertifikat tekshiruvi</a><a class="kchip on" href="#/admin/reklama">Reklama</a><a class="kchip" href="#/bilim">Bilim sahifasi</a></div></div></section>
 <section class="band tight"><div class="wrap two" style="align-items:start"><div>${ads.length ? `<div class="xcl">${ads.map(a => `<div class="xci"><div><b>${esc(a.n)}</b>${a.city ? `<span class="muted">, ${esc(a.city)}</span>` : ""} ${a.active ? `<span class="st ok">Faol</span>` : `<span class="st">O'chirilgan</span>`}${a.sample ? ` <span class="st wait">Namuna</span>` : ""}<div class="small muted">${a.creds.map(credName).map(esc).join(", ")}</div><p class="small" style="margin:6px 0 0">${esc(a.text)}</p></div><div class="acts" style="margin:0"><button class="btn sm" data-a="adedit" data-id="${a.id}">Tahrirlash</button><button class="btn sm bad" data-a="addel" data-id="${a.id}">O'chirish</button></div></div>`).join("")}</div>` : `<div class="empty">Hali e'lon yo'q.</div>`}</div>
 <aside><div class="panel"><h3 style="margin-top:0">${e ? "E'lonni tahrirlash" : "Yangi e'lon"}</h3><form class="form" id="adf" data-id="${e ? e.id : ""}" novalidate>
  <label><span>Markaz nomi</span><input type="text" id="ad_n" maxlength="80" value="${esc(e ? e.n : "")}"></label>
  <label><span>Shahar</span><input type="text" id="ad_c" maxlength="60" value="${esc(e ? e.city : "")}"></label>
  <label><span>E'lon matni</span><textarea id="ad_t" class="sm" maxlength="300">${esc(e ? e.text : "")}</textarea></label>
  <label><span>Havola</span><input type="text" id="ad_u" inputmode="url" placeholder="https://" value="${esc(e ? e.url : "")}"></label>
  <fieldset class="xcf"><legend>Qaysi sertifikatlar kartasida chiqadi</legend>${CREDS.map(c => `<label class="chk"><input type="checkbox" value="${c.id}"${e && e.creds.includes(c.id) ? " checked" : ""}><span>${esc(c.n)}</span></label>`).join("")}</fieldset>
  <label class="chk"><input type="checkbox" id="ad_a"${!e || e.active ? " checked" : ""}><span>Faol</span></label>
  <p class="err" data-er hidden></p>
  <div class="acts" style="margin:0"><button class="btn pri" type="submit">Saqlash</button>${e ? `<button class="btn" type="button" data-a="adnew">Bekor qilish</button>` : ""}</div>
 </form></div></aside></div></section>`; };

{ const base = V.admin; V.admin = async (sub, a) => { if (sub === "sertifikatlar" || sub === "reklama") { if (need("admin")) return ""; return sub === "reklama" ? adminAds() : adminCreds(); } return base(sub, a); }; }
Object.assign(ROUTES, { bilim: () => V.bilim(), sertifikatlarim: () => V.sertifikatlarim() });

// requirement block on an Advanced programme page
const reqBox = p => !(p.need || []).length ? "" : `<div class="reqbox"><h3 style="margin:0">Firma talabi</h3><p class="small" style="margin:6px 0 0">Bu Advanced dasturiga ariza berish uchun quyidagi sertifikatlar Bilga tomonidan tasdiqlangan bo'lishi kerak.</p>
 <ul>${p.need.map(r => `<li><span><b>${esc(r.n)}</b> <span class="muted small">${esc(r.org)}</span></span>${r.st ? xst(r.st) : ""}</li>`).join("")}</ul>
 <div class="acts" style="margin:0">${ME && ME.role === "student" && p.need.some(r => r.st !== "ok") ? `<a class="btn sm pri" href="#/sertifikatlarim?cred=${p.need.find(r => r.st !== "ok").id}">Sertifikat qo'shish</a>` : ""}<a class="btn sm" href="#/bilim">Bilim bo'limi</a></div></div>`;

app.addEventListener("click", async e => {
 const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a, id = b.dataset.id;
 if (!["xcdel", "adedit", "addel", "adnew"].includes(a)) return;
 if (a === "adedit") { adEdit = id; return refresh(); }
 if (a === "adnew") { adEdit = null; return refresh(); }
 if (!confirm(a === "xcdel" ? "Sertifikat ro'yxatdan o'chirilsinmi?" : "E'lon o'chirilsinmi?")) return;
 busy(b, true);
 try { await api(a === "xcdel" ? "credDel" : "adDel", { id }); if (a === "addel" && adEdit === id) adEdit = null; toast(a === "xcdel" ? "Sertifikat o'chirildi" : "E'lon o'chirildi"); refresh(); }
 catch (er) { toast(er.message); busy(b, false); }
});
app.addEventListener("change", e => { if (e.target.id === "xc_f") pickCert(e.target.files[0]); if (e.target.id === "e_lv") { const r = document.getElementById("e_req"); if (r) r.hidden = e.target.value !== "advanced"; } });
app.addEventListener("input", e => { if (e.target.id === "xc_l") xcQr = false; });
app.addEventListener("submit", async e => {
 const f = e.target; if (!["xcadd", "adf"].includes(f.id) && !f.dataset.xc) return;
 e.preventDefault(); e.stopImmediatePropagation();
 const b = e.submitter || f.querySelector("button[type=submit]"), er = f.querySelector("[data-er]"), err = m => { er.textContent = m; er.hidden = !m; };
 err(""); busy(b, true);
 try {
  if (f.id === "xcadd") { await api("credAdd", { cred: val("xc_c"), num: val("xc_n"), link: val("xc_l"), qr: xcQr, img: xcImg }); toast("Sertifikat tekshiruvga yuborildi"); return go("#/sertifikatlarim"); }
  if (f.id === "adf") { await api("adSave", { id: f.dataset.id || undefined, n: val("ad_n"), city: val("ad_c"), text: val("ad_t"), url: val("ad_u"), active: val("ad_a"), creds: [...f.querySelectorAll(".xcf input:checked")].map(i => i.value) }); adEdit = null; toast("E'lon saqlandi"); return refresh(); }
  if (f.dataset.xc) { const okv = b && b.value === "ok"; await api("credDecide", { id: f.dataset.xc, ok: okv, note: f.querySelector("[data-xn]").value }); toast(okv ? "Sertifikat tasdiqlandi" : "Sertifikat rad etildi"); return refresh(); }
 } catch (x) { err(x.message); busy(b, false); }
}, true);
