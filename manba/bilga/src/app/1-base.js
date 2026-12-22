// ---------- connection: real server when the page carries a bilga-api tag, otherwise a demo in this browser ----------
const API_URL = (document.querySelector("meta[name=bilga-api]") || {}).content || "";
const DEMO = !API_URL;
const DEMO_PASS = "bilga2026";
const SK = "bilga-v5", TK = "bilga-token";
try { localStorage.removeItem("bilga-v2"); } catch (e) {}
let TOK = null; try { TOK = localStorage.getItem(TK); } catch (e) {}
let CORE = null;
const hexRnd = n => { const b = new Uint8Array(n); crypto.getRandomValues(b); return [...b].map(x => x.toString(16).padStart(2, "0")).join(""); };
const pbkdf2 = async (p, s) => {
 try { const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(p), "PBKDF2", false, ["deriveBits"]);
  const b = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(s), iterations: 60000, hash: "SHA-256" }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
 catch (e) { let h = 2166136261; for (const ch of s + ":" + p) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return "f" + h.toString(16); }
};
// contact address of the Bilga team, shown on the employer sign-up page; empty until the team has one
const BILGA_EMAIL = "";
const demoEnv = () => ({ data: { CREDS, ADS_DEMO, TIERS, RULES, EXAMS, TIER_PROGS, FIELDS, GAMES, SOON, CASES, REGIONS, UNIS, MAJORS, COURSES, LEVELS, BADGES, COLORS, MOTIV, DEMO_FIRMS, SEED_JOBS }, demo: true,
 now: () => Date.now(), rnd: hexRnd, hash: pbkdf2,
 load: () => { try { return JSON.parse(localStorage.getItem(SK)); } catch (e) { return null; } },
 save: s => { try { localStorage.setItem(SK, JSON.stringify(s)); } catch (e) { toast("Brauzer xotirasi to'ldi: ma'lumot saqlanmadi"); } } });
const ready = (async () => {
 if (!DEMO) return;
 CORE = BilgaCore(demoEnv());
 if (CORE.empty()) await CORE.seedDemo({ pass: DEMO_PASS, admin: "admin@bilga.demo", firms: true }); else CORE.upgrade();
})();
const api = async (m, a) => {
 await ready;
 if (DEMO) { try { return await CORE.call(TOK, m, a || {}); } catch (e) { if (e.code === 401 && TOK && m !== "login") setTok(null); throw e; } }
 const r = await fetch(API_URL + m, { method: "POST", headers: { "Content-Type": "application/json", ...(TOK ? { Authorization: "Bearer " + TOK } : {}) }, body: JSON.stringify(a || {}) });
 let j; try { j = await r.json(); } catch (e) { throw Object.assign(new Error("Server javob bermadi. Internetni tekshirib, qayta urinib ko'ring"), { code: r.status }); }
 if (!j.ok) { if (r.status === 401 && TOK && m !== "login") setTok(null); throw Object.assign(new Error(j.error), { code: r.status }); }
 return j.data;
};
const setTok = t => { TOK = t; try { t ? localStorage.setItem(TK, t) : localStorage.removeItem(TK); } catch (e) {} };

// ---------- the logo: a B made of two interlocking ribbons; gradients live in the sprite at the top of the page ----------
const MARK = n => `<svg class="mark" width="${n}" height="${n}" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-width="12"><path stroke="url(#lgB)" d="M24 8V30C24 36 27 39 33 42L59 55C69 60 76 64 76 72C76 80 69 86 59 86H18"/><path stroke="url(#lgT)" d="M24 92V70C24 64 27 61 33 58L59 45C68 40 73 36 73 29C73 21 67 14 57 14H18"/></g></svg>`;
// the "Biz kimmiz" video: put a YouTube link or an .mp4 address here when it is ready
const ABOUT_VIDEO = "";
// shown only in Russian and English: case and task texts are written in Uzbek
const LNOTE = `<p class="small langnote">Topshiriq matnlari hozircha o'zbek tilida.</p>`;
// ---------- small helpers ----------
const app = document.getElementById("app");
const esc = s => String(s ?? "").replace(/[&<>"\u0027]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "\u0027": "&#39;" }[c]));
const FB = id => FIELDS.find(f => f.id === id) || { id, n: id, c: "#5b6b78", jobs: [], games: [] };
const CB = id => CASES.find(c => c.id === id);
const GB = id => GAMES.find(g => g.id === id);
const gameUrl = id => `oyinlar/index.html#p&kasb=${id}`;
const fmtN = x => String(Math.round(x * 100) / 100).replace(".", ",");
const pad = n => String(n).padStart(2, "0");
const fd = t => { if (!t) return ""; const d = new Date(t); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`; };
const fdt = t => { const d = new Date(t); return `${fd(t)}, ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const ago = t => { const m = Math.round((Date.now() - t) / 60000); if (m < 1) return "hozirgina"; if (m < 60) return `${m} daqiqa oldin`; const h = Math.round(m / 60); if (h < 24) return `${h} soat oldin`; const d = Math.round(h / 24); return d < 30 ? `${d} kun oldin` : fd(t); };
const left = t => { const d = Math.ceil((t - Date.now()) / 864e5); return d < 0 ? `${-d} kun kechikdi` : d === 0 ? "bugun" : `${d} kun qoldi`; };
const initials = (a, b) => ((a || "?")[0] + (b || "")[0] || "").toUpperCase();
const courseName = k => (COURSES.find(c => c[0] === String(k)) || [, ""])[1];
const ST = { pending: ["Kutilmoqda", "pending"], active: ["Jarayonda", "active"], done: ["Yakunlangan", "done"], rejected: ["Qabul qilinmadi", "rejected"], left: ["Chiqib ketgan", ""], draft: ["Qoralama", ""], published: ["E'lon qilingan", "published"], closed: ["Yopilgan", ""] };
const PST = { pending: ["Tekshiruvda", "pending"], rejected: ["Qaytarilgan", "rejected"] };
const stChip = (s, prog) => { const x = (prog && PST[s]) || ST[s] || [s, ""]; return `<span class="st ${x[1]}">${esc(x[0])}</span>`; };
let toastT = 0;
const toast = m => { const t = document.getElementById("toast"); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3800); };
const go = h => { if (location.hash === h) route(); else location.hash = h; };
const need = (role, back) => { if (!ME) { go(`#/kirish?keyin=${encodeURIComponent(back || location.hash.slice(1))}`); return true; } if (role && ME.role !== role && !(Array.isArray(role) && role.includes(ME.role))) { app.innerHTML = noAccess(); return true; } return false; };
const noAccess = () => `<section class="band"><div class="wrap"><h1>Bu sahifa boshqa hisob uchun</h1><p>Siz ${ME ? esc(roleName(ME.role)) : "mehmon"} sifatida kirgansiz. Bu bo'lim boshqa turdagi hisob uchun ochiq.</p><div class="acts"><a class="btn pri" href="${ME ? homeOf(ME) : "#/"}">Mening sahifam</a></div></div></section>`;
const roleName = r => ({ student: "talaba", firm: "firma xodimi", admin: "administrator" }[r] || r);
const homeOf = u => u.role === "firm" ? "#/boshqaruv" : u.role === "admin" ? "#/admin" : "#/kabinet";
const busy = (b, on) => { if (!b) return; if (on) { b.dataset.t = b.innerHTML; b.disabled = true; b.innerHTML = `<span class="spin"></span>${b.textContent}`; } else { b.disabled = false; if (b.dataset.t) b.innerHTML = b.dataset.t; } };
const setErr = (m, id) => { const e = document.getElementById(id || "er"); if (e) { e.textContent = m || ""; e.hidden = !m; if (m) e.scrollIntoView({ block: "nearest" }); } else if (m) toast(m); };
const val = id => { const e = document.getElementById(id); return e ? (e.type === "checkbox" ? e.checked : e.value.trim()) : ""; };
const checked = name => [...app.querySelectorAll(`input[name=${name}]:checked`)].map(x => x.value);

// ---------- shared pieces ----------
const mat = m => {
 if (m.k === "table") { const st = m.h.length > 3 ? " stack" : ""; return `<div class="mat">${m.cap ? `<div class="cap">${esc(m.cap)}</div>` : ""}<div class="scroll"><table class="${st}"><thead><tr>${m.h.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${m.r.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`; }
 if (m.k === "log") return `<div class="mat">${m.cap ? `<div class="cap">${esc(m.cap)}</div>` : ""}<pre class="log">${esc(m.l.join("\n"))}</pre></div>`;
 if (m.k === "clauses") return `<div class="mat">${m.cap ? `<div class="cap">${esc(m.cap)}</div>` : ""}<ol class="cl">${m.l.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>`;
 if (m.k === "text") return `<div class="mat">${m.cap ? `<div class="cap">${esc(m.cap)}</div>` : ""}<p class="tx">${esc(m.x)}</p></div>`;
 return "";
};
const firmLogo = f => `<span class="logo-f" style="--c:${esc(f.color)}" aria-hidden="true">${esc(firmInitial(f))}</span>`;
const matchBar = s => `<span class="match" title="Moslik"><i style="--m:${s}%"></i>${s}% mos</span>`;
// ---------- program cards: an illustrated cover per field, the firm badge, and the three facts people compare ----------
const LVL = m => m >= 4 ? "Yuqori" : m >= 2 ? "O'rta" : "Boshlang'ich";
const hours = m => m < 90 ? `${Math.round(m / 5) * 5} daqiqa` : `${Math.round(m / 60)} soat ish`;
const IC = {
 tag: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/></svg>`,
 lvl: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19v-4M12 19V10M19 19V5"/></svg>`,
 clock: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>`,
 pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
 seat: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3.4 2.8-5.2 5.5-5.2s4.9 1.8 5.5 5.2"/><path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.3c1.6.7 2.7 2.3 3 4.7"/></svg>`,
 check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>`
};
const hashN = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const ART = {
 iqtisod: `<path d="M226 142h150" stroke-width="4"/><rect x="238" y="102" width="22" height="40" rx="3" class="f"/><rect x="270" y="78" width="22" height="64" rx="3" class="f"/><rect x="302" y="90" width="22" height="52" rx="3" class="f"/><rect x="334" y="54" width="22" height="88" rx="3" class="f"/><path d="M236 88l34-22 32 12 42-38" stroke-width="5"/><circle cx="344" cy="40" r="7" class="f"/>`,
 bank: `<ellipse cx="300" cy="134" rx="46" ry="12" class="f"/><path d="M254 134v-12M346 134v-12"/><ellipse cx="300" cy="118" rx="46" ry="12" class="f o"/><ellipse cx="300" cy="102" rx="46" ry="12" class="f"/><ellipse cx="300" cy="86" rx="46" ry="12" class="f o"/><g transform="rotate(-14 236 70)"><rect x="196" y="44" width="86" height="54" rx="8" class="f"/><path d="M196 60h86" stroke-width="8" class="cut"/></g>`,
 davlat: `<path d="M226 66l74-34 74 34z" class="f"/><rect x="232" y="66" width="136" height="9" class="f"/><g class="f"><rect x="240" y="80" width="12" height="50" rx="2"/><rect x="266" y="80" width="12" height="50" rx="2"/><rect x="294" y="80" width="12" height="50" rx="2"/><rect x="322" y="80" width="12" height="50" rx="2"/><rect x="348" y="80" width="12" height="50" rx="2"/></g><rect x="226" y="132" width="148" height="9" class="f"/><rect x="216" y="142" width="168" height="9" class="f o"/>`,
 talim: `<path d="M300 58c-22-12-48-14-74-8v86c26-6 52-4 74 8z" class="f"/><path d="M300 58c22-12 48-14 74-8v86c-26-6-52-4-74 8z" class="f o"/><path d="M240 76c16-3 32-2 46 4M240 94c16-3 32-2 46 4M240 112c16-3 32-2 46 4" class="cut"/><g transform="rotate(38 352 50)"><rect x="344" y="10" width="14" height="70" rx="3" class="f"/><path d="M344 80l7 14 7-14z" class="f"/></g>`,
 sogliq: `<path d="M282 46h36v32h32v36h-32v32h-36v-32h-32V78h32z" class="f"/><path d="M196 104h44l10-22 14 44 12-30 8 8h96" stroke-width="5"/>`,
 it: `<rect x="222" y="34" width="156" height="112" rx="10" class="f"/><path d="M222 56h156" class="cut" stroke-width="3"/><circle cx="236" cy="45" r="4" class="cut2"/><circle cx="249" cy="45" r="4" class="cut2"/><circle cx="262" cy="45" r="4" class="cut2"/><path d="M266 82l-18 18 18 18M334 82l18 18-18 18M310 74l-20 52" class="cut" stroke-width="6"/>`,
 logistika: `<path d="M196 150c40-30 70 6 104-14s48-50 86-44" stroke-dasharray="2 12" stroke-width="5"/><rect x="226" y="80" width="86" height="46" rx="5" class="f"/><path d="M312 92h30l18 20v14h-48z" class="f o"/><circle cx="250" cy="130" r="11" class="f"/><circle cx="336" cy="130" r="11" class="f"/><path d="M372 70c0-12 9-20 20-20s20 8 20 20c0 16-20 32-20 32s-20-16-20-32z" class="f" transform="translate(-30 -30)"/>`,
 biznes: `<rect x="232" y="78" width="136" height="70" rx="4" class="f"/><path d="M226 52h148l10 26H216z" class="f o"/><path d="M216 78c0 10 16 10 16 0 0 10 17 10 17 0 0 10 17 10 17 0 0 10 17 10 17 0 0 10 17 10 17 0 0 10 17 10 17 0 0 10 17 10 17 0 0 10 17 10 17 0z" class="f"/><rect x="250" y="100" width="34" height="48" rx="3" class="cut2"/><rect x="298" y="100" width="56" height="30" rx="3" class="cut2"/>`,
 huquq: `<path d="M300 40v104M262 148h76M236 64h128" stroke-width="7"/><circle cx="300" cy="38" r="8" class="f"/><path d="M236 64l-20 46M236 64l20 46M364 64l-20 46M364 64l20 46" stroke-width="3"/><path d="M210 110h52a26 16 0 0 1-52 0zM338 110h52a26 16 0 0 1-52 0z" class="f"/>`,
 agro: `<circle cx="346" cy="48" r="22" class="f o"/><path d="M180 150c50-34 140-40 230-26M196 168c60-30 140-32 220-18M214 186c60-24 130-24 200-12" stroke-width="5"/><path d="M276 132V86" stroke-width="5"/><path d="M276 104c-4-18-20-26-36-24 2 18 18 26 36 24zM276 92c4-18 20-26 36-24-2 18-18 26-36 24z" class="f"/>`
};
const cover = (fid, seed) => { const fl = FB(fid), h = hashN(seed || fid), dx = (h % 5) * 14, rot = (h % 7) - 3;
 return `<svg class="art2" viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--c:${fl.c}">
  <rect width="400" height="170" fill="var(--c)"/><circle cx="${40 + dx}" cy="${30 + (h % 40)}" r="${70 + (h % 30)}" fill="#fff" opacity=".08"/><circle cx="${150 + dx * 2}" cy="190" r="70" fill="#000" opacity=".07"/>
  <g fill="#fff" opacity=".22">${Array.from({ length: 24 }, (_, i) => `<circle cx="${24 + (i % 6) * 20}" cy="${24 + Math.floor(i / 6) * 20 + (h % 3) * 8}" r="2.2"/>`).join("")}</g>
  <g class="mt" transform="rotate(${rot} 300 95) translate(${(h % 3) * 6 - 6} 0)">${ART[fid] || ART.biznes}</g></svg>`; };
const isNew = p => p.created && Date.now() - p.created < 14 * 864e5;
const progCard = (p, f, extra) => { const fl = FB(p.field);
 const badge = isNew(p) ? `<span class="nb">Yangi</span>` : p.left <= 0 ? `<span class="nb off">O'rin qolmagan</span>` : p.left <= 3 ? `<span class="nb hot">${p.left} ta o'rin qoldi</span>` : "";
 return `<a class="pc" href="#/dastur/${p.id}" style="--c:${fl.c};--fc:${esc(f.color)}"><div class="cv">${cover(p.field, p.id)}${badge}</div><span class="flg" aria-hidden="true">${esc(firmInitial(f))}</span>
  <div class="pb"><p class="pf">${esc(f.n)}</p><h3>${esc(p.t)}</h3><span class="tier t-${esc(p.lvl || "explorer")}">${esc((TIERS.find(t => t.id === (p.lvl || "explorer")) || TIERS[0]).n)}</span>
  <ul class="meta"><li>${IC.tag}${esc(fl.n)}</li><li>${IC.lvl}${LVL(p.min)}</li><li>${IC.clock}${p.tasks} ta topshiriq</li></ul>${extra || ""}</div></a>`; };
const extCard = x => { const fl = FB(x.f);
 return `<a class="pc" href="${esc(x.url)}" target="_blank" rel="noopener" style="--c:${fl.c};--fc:#56636b"><div class="cv">${cover(x.f, x.id)}<span class="nb">Forage</span></div><span class="flg" aria-hidden="true">${esc(x.org[0])}</span>
  <div class="pb"><p class="pf">${esc(x.org)}</p><h3>${esc(x.t)}</h3><p class="small" style="margin:6px 0 0">${esc(x.d)}</p>
  <ul class="meta"><li>${IC.tag}${esc(fl.n)}</li><li>Bepul</li><li>Ingliz tilida</li></ul></div></a>`; };
const extFor = fs => EXT_PROGS.filter(x => !fs || !fs.length || fs.includes(x.f));
const extNote = () => `<p class="muted small" style="margin:12px 0 0">Bu dasturlarni kompaniyalarning o'zi Forage saytida ochgan: bepul, ingliz tilida, o'zingizga qulay vaqtda bajariladi, oxirida kompaniya nomidan sertifikat beriladi. Bilga bu kompaniyalarning hamkori emas. Ro'yxat ${EXT_CHECKED} da tekshirilgan.</p>`;
const extBlock = (list, h2) => list.length ? `<h2${h2 ? ` style="margin-top:48px"` : ""}>Boshqa saytlardagi bepul dasturlar</h2><div class="pgrid">${list.map(extCard).join("")}</div>${extNote()}` : "";
const firmInitial = f => (f.n || "?").replace(/^[^A-Za-zА-Яа-яʻʼ]+/, "")[0] || "?";
const firmCard = f => `<a class="fcard" href="#/firma/${f.id}"><span class="flg" style="--fc:${esc(f.color)}" aria-hidden="true">${esc(firmInitial(f))}</span><div><h3>${esc(f.n)}</h3><p>${esc(f.kind)}, ${esc(f.region)}</p>${f.programs != null ? `<span class="fcn">${f.programs} ta dastur</span>` : ""}</div></a>`;
const caseRow = c => { const f = FB(c.f); return `<a class="cs" href="#/keys/${c.id}" style="--c:${f.c}"><div><span class="tab">${esc(f.n)}</span><h3>${esc(c.t)}</h3><p>${esc(c.sum)}</p></div><div class="pills"><span class="pill">${esc(c.lvl)}</span><span class="pill">${esc(c.time)}</span><span class="pill">${c.tasks.length} ta topshiriq</span></div></a>`; };
const gameCard = (id, wide) => { const g = GB(id); if (!g) return ""; return `<div class="gm${g.big && wide !== false ? " big" : ""}" style="--c:${g.c}"><div class="av" aria-hidden="true">${esc(g.n[0])}</div>${g.big ? `<span class="tag3d">3D</span>` : ""}<h3 style="margin:0">${esc(g.n)}</h3><p>${esc(g.d)}</p><a class="btn" href="${gameUrl(g.id)}">O'ynash</a></div>`; };
const soonCard = k => `<div class="gm soon"><div class="av" style="--c:var(--sl)" aria-hidden="true">${esc(SOON[k][0])}</div><h3 style="margin:0">${esc(SOON[k])}</h3><p class="muted">Bu kasb o'yini tayyorlanmoqda.</p></div>`;
const fieldTile = f => { const n = CASES.filter(c => c.f === f.id).length; return `<a class="fld" href="#/soha/${f.id}" style="--c:${f.c}"><div><h3>${esc(f.n)}</h3><span>${esc(f.jobs.join(", "))}</span></div><span>${n} ta keys, ${f.games.length} ta o'yin</span></a>`; };
const gameResults = () => { try { const g = JSON.parse(localStorage.getItem("kasb-sinovi-v1")) || {}; return Object.entries(g.best || {}).map(([id, b]) => ({ g: GB(id), b })).filter(x => x.g); } catch (e) { return []; } };
const fieldChecks = (name, sel, max) => `<div class="tick" role="group">${FIELDS.map(f => `<label><input type="checkbox" name="${name}" value="${f.id}"${(sel || []).includes(f.id) ? " checked" : ""}${max ? ` data-max="${max}"` : ""}>${esc(f.n)}</label>`).join("")}</div>`;
const regionSelect = (id, v) => `<select id="${id}">${REGIONS.map(x => `<option${x === v ? " selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
const fieldSelect = (id, v) => `<select id="${id}">${FIELDS.map(f => `<option value="${f.id}"${f.id === v ? " selected" : ""}>${esc(f.n)}</option>`).join("")}</select>`;

// ---------- the task box, shared by open cases and firm programs ----------
// ctx: { kind: "case" | "prog", id, i, next, nextLabel, open, due }
const taskBox = (t, a, ctx) => { const q = t.q, d = `data-k="${ctx.kind}" data-id="${ctx.id}" data-i="${ctx.i}"`;
 const next = ctx.next ? `<div class="acts"><a class="btn pri" href="${ctx.next}">${esc(ctx.nextLabel || "Keyingi topshiriq")}</a></div>` : "";
 if (!ctx.open) return `<h3>${esc(q.p)}</h3><div class="fb wait"><b>Topshiriq hali yopiq</b>Avval oldingi bosqich topshiriqlarini yuboring.</div>`;
 const graded = a && (a.st === "auto" || a.st === "reviewed" || (ctx.kind === "case" && a.sc != null));
 if (q.k === "num") return `<h3>${esc(q.p)}</h3><div class="numrow"><input type="text" inputmode="decimal" id="ans" aria-label="Javob" value="${esc(a ? a.v : "")}"${graded ? " disabled" : ""}><span class="muted">${esc(q.unit)}</span></div>
  ${!graded ? `<p class="err" id="er" hidden></p><div class="acts"><button class="btn pri" data-a="answer" ${d}>Javobni tekshirish</button></div>` : `<div class="fb ${a.ok ? "ok" : "no"}"><b>${a.ok ? "To'g'ri" : `Noto'g'ri. To'g'ri javob: ${fmtN(q.a)} ${esc(q.unit)}`}</b>${esc(q.ex || "")}</div>${next}`}`;
 if (q.k === "choice") return `<h3>${esc(q.p)}</h3><div role="radiogroup" aria-label="${esc(q.p)}">${q.o.map((o, j) => { const cls = !graded ? (a && a.v === j ? " sel" : "") : (o.ok ? " ok" : a.v === j ? " no" : ""); return `<label class="opt${cls}"><input type="radio" name="op" value="${j}"${a && a.v === j ? " checked" : ""}${graded ? " disabled" : ""}><span>${esc(o.t)}${graded && (o.ok || a.v === j) && o.w ? `<span class="why" style="display:block">${esc(o.w)}</span>` : ""}</span></label>`; }).join("")}</div>
  ${!graded ? `<p class="err" id="er" hidden></p><div class="acts"><button class="btn pri" data-a="answer" ${d}>Tanlovni tekshirish</button></div>` : `<div class="fb ${a.ok ? "ok" : "no"}"><b>${a.ok ? "To'g'ri tanlov" : "Bu eng yaxshi variant emas"}</b>${esc(q.ex || "Har bir variant nega to'g'ri yoki noto'g'ri ekanini yuqorida o'qing.")}</div>${next}`}`;
 // written answer
 const draftKey = `${ctx.kind}:${ctx.id}:${ctx.i}`; let draft = ""; try { draft = localStorage.getItem("bilga-draft:" + draftKey) || ""; } catch (e) {}
 const editor = (v, label) => `<h3>${esc(q.p)}</h3><textarea id="ans" data-draft="${esc(draftKey)}" data-min="${q.min}" aria-label="${esc(q.p)}" placeholder="Javobingizni shu yerga yozing">${esc(v)}</textarea><p class="small muted" id="cnt">${v.trim().length} / ${q.min} belgidan kam emas</p>${ctx.kind === "prog" ? `<label class="aid"><span class="small"><b>Sun'iy intellektdan foydalandingizmi?</b> Halol javob baholashga zarar qilmaydi: mentor buni hisobga oladi.</span><select id="aiu"><option value="yoq">Foydalanmadim</option><option value="goya">G'oya va reja uchun</option><option value="tahrir">Matnni tahrirlash uchun</option><option value="kop">Javobning katta qismi AI bilan yozildi</option></select></label>` : ""}<p class="err" id="er" hidden></p><div class="acts"><button class="btn pri" id="send" data-a="answer" ${d}${v.trim().length < q.min ? " disabled" : ""}>${label}</button></div>`;
 if (ctx.kind === "case") {
  if (!a || !a.sent) return editor(draft || "", "Javobni yuborish");
  return `<h3>Javobingizni namuna bilan solishtiring</h3><details><summary class="small" style="cursor:pointer;font-weight:700">Sizning javobingiz</summary><p class="small" style="white-space:pre-wrap">${esc(a.v)}</p></details><div class="model"><b>Namuna javob</b><br>${esc(q.model)}</div>
   <p class="small"><b>Javobingizda bor bo'lgan mezonlarni belgilang</b></p><div class="rub">${q.rub.map((r, j) => `<label><input type="checkbox" data-r="${j}"${(a.rub || [])[j] ? " checked" : ""}${a.sc != null ? " disabled" : ""}><span>${esc(r)}</span></label>`).join("")}</div>
   ${a.sc == null ? `<div class="acts"><button class="btn pri" data-a="rate" ${d}>Bahoni saqlash</button></div>` : `<div class="fb ok"><b>Baho: ${Math.round(a.sc * 100)}%</b>Firma dasturlarida yozma javobni firma mentori baholaydi.</div>${next}`}`;
 }
 if (!a) return editor(draft || "", "Mentorga yuborish");
 if (a.st === "pending") return `<div class="fb wait"><b>Mentor tekshiruvida</b>Javobingiz ${fdt(a.at)} da yuborildi. Mentor baholagach, xabar keladi. Baholanguncha javobni tahrirlashingiz mumkin.</div>
  <details style="margin-top:12px"><summary class="small" style="cursor:pointer;font-weight:700">Javobni tahrirlash</summary><div style="margin-top:10px">${editor(a.v, "Yangilangan javobni yuborish")}</div></details>`;
 const r = a.rev || {};
 return `<div class="fb ${a.sc >= 60 ? "ok" : "no"}"><b>Mentor bahosi: ${a.sc}%</b>${r.by ? `${esc(r.by)}, ${fd(r.at)}` : ""}</div>
  ${r.comment ? `<div class="quote" style="--c:var(--ok);margin-top:12px"><p>${esc(r.comment)}</p><footer>Mentor izohi</footer></div>` : ""}
  ${(q.rub || []).length ? `<p class="small" style="margin-top:12px"><b>Baholash mezonlari</b></p><div class="rub">${q.rub.map((x, j) => `<label><span class="${(r.rub || [])[j] ? "yes" : "no"}">${(r.rub || [])[j] ? "✓" : "–"}</span><span>${esc(x)}</span></label>`).join("")}</div>` : ""}
  <details><summary class="small" style="cursor:pointer;font-weight:700">Sizning javobingiz</summary><p class="small" style="white-space:pre-wrap">${esc(a.v)}</p></details>
  ${q.model ? `<details><summary class="small" style="cursor:pointer;font-weight:700">Namuna javob</summary><div class="model">${esc(q.model)}</div></details>` : ""}${next}`;
};

// ---------- header ----------
let ME = null;
const NAV = {
 guest: [["#/", "Dashboard", "kabinet"], ["#/firmalar", "Dasturlar", "firmalar"], ["#/bilim", "Bilim", "bilim"], ["#/hamkorlar", "Hamkorlar uchun", "hamkorlar"], ["#/biz-haqimizda", "Biz haqimizda", "about"]],
 student: [["#/kabinet", "Dashboard", "kabinet"], ["#/firmalar", "Dasturlar", "firmalar"], ["#/keyslar", "Keyslar", "keyslar"], ["#/bilim", "Bilim", "bilim"], ["#/oyinlar", "O'yinlar", "oyinlar"]],
 firm: [["#/boshqaruv", "Boshqaruv", "boshqaruv"], ["#/boshqaruv/nomzodlar", "Nomzodlar", "nomzodlar"], ["#/boshqaruv/tekshiruv", "Tekshiruv", "tekshiruv"], ["#/boshqaruv/ishlar", "Vakansiyalar", "fishlar"], ["#/boshqaruv/bazasi", "Iste'dodlar", "bazasi"], ["#/boshqaruv/firma", "Firma profili", "firma"]],
 admin: [["#/admin", "Umumiy", "admin"], ["#/admin/firmalar", "Firmalar", "afirmalar"], ["#/admin/moderatsiya", "Moderatsiya", "moderatsiya"], ["#/admin/qabul", "Qabul", "qabul"], ["#/admin/ishlar", "Ishlar", "aishlar"], ["#/admin/sertifikatlar", "Sertifikatlar", "sertifikatlar"], ["#/admin/foydalanuvchilar", "Foydalanuvchilar", "foydalanuvchilar"], ["#/admin/sorovlar", "So'rovlar", "sorovlar"]]
};
const BELL = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>`;
const header = nav => {
 const k = ME ? ME.role : "guest";
 document.getElementById("nav").innerHTML = NAV[k].map(([h, t, n]) => `<a href="${h}"${n === nav ? ` class="on" aria-current="page"` : ""}>${esc(t)}</a>`).join("");
 document.getElementById("who").innerHTML = ME
  ? `<a class="bell" href="#/xabarlar" aria-label="Xabarlar${ME.unread ? `, ${ME.unread} ta yangi` : ""}">${BELL}${ME.unread ? `<b>${ME.unread > 9 ? "9+" : ME.unread}</b>` : ""}</a><a class="ava" href="${ME.role === "student" ? "#/profil" : "#/sozlamalar"}" style="--c:${esc(ME.color || (ME.firm ? ME.firm.color : "#3d5560"))}" title="${esc(ME.ism)} ${esc(ME.fam)}" aria-label="Profil: ${esc(ME.ism)} ${esc(ME.fam)}">${esc(initials(ME.ism, ME.fam))}</a>`
  : `<a class="btn sm" href="#/kirish">Kirish</a><a class="btn pri sm" href="#/royxat">Ro'yxatdan o'tish</a>`;
};
