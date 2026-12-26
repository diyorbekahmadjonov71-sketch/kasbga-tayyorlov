// Guruh bilan o'ynash (hozircha taksi): 2–5 kishi bitta kod bilan bitta xonaga kiradi, har kim o'z mashinasini haydaydi,
// ekran chetida jonli reyting turadi: taxallus, sof daromad, buyurtmalar. Boshlovchi kunni tanlab «Boshlash» ni bosadi, hamma o'sha kunni o'ynaydi.
// Ma'lumot Firebase Realtime Database'da: REST va EventSource orqali, kutubxonasiz. Kirish anonim (Firebase Authentication, «Anonymous»).
// Sozlamasi oyinlar/firebase.json da (manba/hokim/firebase.json): { apiKey, databaseURL }. Bo'sh bo'lsa, guruh o'yini «sozlanmagan» deydi.
// Sinovda ?guruh=local: bir brauzerdagi oynalar BroadcastChannel orqali bir-birini ko'radi (Firebase kerak emas).
// Ma'lumot tuzilishi va qoidalar: HOLAT.md dagi «Guruh bilan o'ynash» bo'limida. O'yinchidan faqat taxallus olinadi.

export const GR = {
  btn: ["Guruh bilan o'ynash", "Играть группой", "Play as a group"],
  title: ["Guruh bilan o'ynash", "Игра группой", "Play as a group"],
  lead: ["2–5 kishi bitta kod bilan kiradi va bir xil kunni o'ynaydi. Har kim o'z mashinasini haydaydi, ekranda kim qancha ishlayotgani ko'rinib turadi.", "От 2 до 5 человек входят по одному коду и играют один и тот же день. Каждый ведёт свою машину, на экране видно, кто сколько зарабатывает.", "2–5 people join with one code and play the same day. Everyone drives their own car, and the screen shows how much each one is earning."],
  name: ["Taxallusingiz", "Ваш никнейм", "Your nickname"],
  nameHint: ["Boshqa o'yinchilarga ko'rinadi. Ism-familiya yoki telefon raqamini yozmang.", "Его увидят другие игроки. Не пишите имя и фамилию или номер телефона.", "Other players will see it. Do not use your full name or phone number."],
  code: ["Guruh kodi", "Код группы", "Group code"],
  codeHint: ["Do'stingiz guruh ochgan bo'lsa, uning kodini yozing.", "Если друг уже открыл группу, введите её код.", "If a friend has opened a group, enter its code."],
  make: ["Yangi guruh ochish", "Открыть новую группу", "Open a new group"],
  join: ["Qo'shilish", "Присоединиться", "Join"],
  back: ["Orqaga", "Назад", "Back"],
  noName: ["Taxallus yozing (1–16 belgi).", "Введите никнейм (1–16 символов).", "Enter a nickname (1–16 characters)."],
  noCode: ["Kod 5 belgidan iborat: harflar va raqamlar.", "Код состоит из 5 символов: буквы и цифры.", "The code has 5 characters: letters and digits."],
  noRoom: ["Bunday guruh topilmadi. Kodni tekshiring.", "Такая группа не найдена. Проверьте код.", "No such group. Check the code."],
  other: ["Bu kod boshqa o'yin uchun ochilgan.", "Этот код открыт для другой игры.", "This code was opened for another game."],
  full: ["Guruh to'la: 5 kishi kirgan.", "Группа заполнена: уже 5 человек.", "The group is full: 5 people are in."],
  off: ["Guruh o'yini hali sozlanmagan.", "Игра группой ещё не настроена.", "Group play is not set up yet."],
  net: ["Guruh serveriga ulanib bo'lmadi. Internetni tekshirib, yana urinib ko'ring.", "Не удалось подключиться к серверу групп. Проверьте интернет и попробуйте ещё раз.", "Could not reach the group server. Check the internet and try again."],
  wait: ["Ulanmoqda…", "Подключение…", "Connecting…"],
  room: ["Guruh kodi", "Код группы", "Group code"],
  tell: ["Do'stlaringizga shu kodni ayting: ular «Guruh bilan o'ynash» da kodni yozib kiradi.", "Скажите этот код друзьям: они введут его в «Играть группой».", "Give this code to your friends: they enter it under «Play as a group»."],
  players: ["O'yinchilar", "Игроки", "Players"],
  you: ["siz", "вы", "you"],
  host: ["boshlovchi", "ведущий", "host"],
  day: ["Qaysi kun o'ynaladi", "Какой день играем", "Which day to play"],
  start: ["Boshlash", "Начать", "Start"],
  waitHost: ["Boshlovchi kunni tanlab, «Boshlash» ni bosishini kuting.", "Подождите, пока ведущий выберет день и нажмёт «Начать».", "Wait for the host to choose the day and press «Start»."],
  leave: ["Chiqish", "Выйти", "Leave"],
  board: ["Guruh", "Группа", "Group"],
  net0: ["sof", "чистыми", "net"],
  trips: ["buyurtma", "заказов", "orders"],
  done: ["tugatdi", "закончил", "finished"],
  gone: ["uzildi", "отключился", "disconnected"],
  res: ["Guruh natijasi", "Итоги группы", "Group results"],
  resT: ["Kim qancha ishladi", "Кто сколько заработал", "Who earned how much"],
  still: ["Hali haydayotganlar bor: natija yangilanib turadi.", "Кто-то ещё за рулём: итоги обновляются.", "Some players are still driving: the results keep updating."],
  win: ["g'olib", "победитель", "winner"],
  drv: ["haydayapti", "в пути", "driving"],
  som: ["so'm", "сум", "soum"],
};

const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", MAX = 5, NKEY = "mnj-taxallus", AKEY = "mnj-guruh-v1";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const clean = (s) => String(s || "").replace(/[<>"'`\\\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim().slice(0, 16);
const newCode = () => Array.from({ length: 5 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join("");
/** a tree path "/p/uid" set to v (null deletes) */
function setPath(tree, path, v) {
  const k = path.split("/").filter(Boolean); if (!k.length) return v && typeof v === "object" ? JSON.parse(JSON.stringify(v)) : {};
  let o = tree; for (let i = 0; i < k.length - 1; i++) { if (!o[k[i]] || typeof o[k[i]] !== "object") o[k[i]] = {}; o = o[k[i]]; }
  const last = k[k.length - 1]; if (v === null) delete o[last]; else o[last] = JSON.parse(JSON.stringify(v)); return tree;
}

/** the link to the rooms: Firebase (REST) or, in tests, the tabs of one browser. Throws "off" if Firebase is not set up, "net" if it cannot be reached */
export async function openNet({ local = false, base = document.baseURI, signal } = {}) {
  const subs = new Set(); let tree = {}, code = "", stop = () => {};
  const emit = () => { for (const f of subs) try { f(tree); } catch (e) {} };
  if (local) {
    const KEY = "mnj-guruh-local", bc = new BroadcastChannel("mnj-guruh"), uid = sessionStorage.getItem("mnj-guruh-uid") || "u" + Math.random().toString(36).slice(2, 10);
    sessionStorage.setItem("mnj-guruh-uid", uid);
    const all = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
    const read = () => { tree = (all().xona || {})[code] || {}; emit(); };
    const write = (path, v) => { const a = all(); a.xona = a.xona || {}; a.xona[code] = setPath(a.xona[code] || {}, path, v); localStorage.setItem(KEY, JSON.stringify(a)); bc.postMessage(code); read(); };
    bc.onmessage = (e) => { if (e.data === code) read(); }; const iv = setInterval(() => { if (code) read(); }, 700); // a tab in the background may miss a message: look again now and then
    return {
      uid, get code() { return code; },
      async peek(c) { return (all().xona || {})[c] || null; },
      use(c) { code = c; },
      async listen(c) { code = c; read(); },
      async meta(m) { const s = m.s && typeof m.s === "object" ? Date.now() : m.s; write("/m", { ...m, s, h: uid, t: Date.now() }); return true; },
      async me(p) { write("/p/" + uid, { ...p, t: Date.now() }); },
      on(f) { subs.add(f); try { f(tree); } catch (e) {} return () => subs.delete(f); },
      now: () => Date.now(),
      close() { subs.clear(); clearInterval(iv); try { bc.close(); } catch (e) {} },
    };
  }
  let cfg = null; try { const r = await fetch(new URL("firebase.json", base), { cache: "no-cache", signal }); if (r.ok) cfg = await r.json(); } catch (e) {}
  if (!cfg || !cfg.apiKey || !cfg.databaseURL) throw new Error("off");
  const DB = String(cfg.databaseURL).replace(/\/+$/, ""), KEYQ = "?key=" + encodeURIComponent(cfg.apiKey);
  let tok = "", exp = 0, uid = "", skew = 0;
  const post = async (url, body, form) => { const r = await fetch(url, { method: "POST", headers: { "Content-Type": form ? "application/x-www-form-urlencoded" : "application/json" }, body: form ? body : JSON.stringify(body), signal }); if (!r.ok) throw new Error("net"); return r.json(); };
  const auth = async () => {
    if (tok && Date.now() < exp - 300000) return tok; let s = null; try { s = JSON.parse(localStorage.getItem(AKEY)); } catch (e) {}
    try {
      if (s && s.rt) { const j = await post("https://securetoken.googleapis.com/v1/token" + KEYQ, "grant_type=refresh_token&refresh_token=" + encodeURIComponent(s.rt), true); tok = j.id_token; uid = j.user_id; exp = Date.now() + (+j.expires_in || 3600) * 1000; localStorage.setItem(AKEY, JSON.stringify({ rt: j.refresh_token, uid })); return tok; }
    } catch (e) { if (signal && signal.aborted) throw e; }
    const j = await post("https://identitytoolkit.googleapis.com/v1/accounts:signUp" + KEYQ, { returnSecureToken: true }); tok = j.idToken; uid = j.localId; exp = Date.now() + (+j.expiresIn || 3600) * 1000;
    try { localStorage.setItem(AKEY, JSON.stringify({ rt: j.refreshToken, uid })); } catch (e) {} return tok;
  };
  try { await auth(); } catch (e) { throw new Error(signal && signal.aborted ? "gone" : "net"); }
  const url = (p) => `${DB}/xona/${code}${p}.json?auth=${encodeURIComponent(tok)}`;
  const put = async (p, v) => { await auth(); const r = await fetch(url(p), { method: "PUT", body: JSON.stringify(v), signal }); if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? "deny" : "net"); return r.json(); };
  let es = null, again = 0, dead = false;
  const open = async () => {
    if (dead) return; try { await auth(); } catch (e) { again = setTimeout(open, 4000); return; } if (es) es.close();
    es = new EventSource(url("")); const on = (ev) => { try { const j = JSON.parse(ev.data); if (!j) return; if (ev.type === "put") tree = j.path === "/" ? (j.data || {}) : setPath(tree, j.path, j.data); else for (const k in j.data || {}) tree = setPath(tree, (j.path === "/" ? "" : j.path) + "/" + k, j.data[k]); emit(); } catch (e) {} };
    es.addEventListener("put", on); es.addEventListener("patch", on);
    const re = () => { if (es) es.close(); es = null; clearTimeout(again); again = setTimeout(open, 1500); }; es.addEventListener("auth_revoked", () => { exp = 0; re(); }); es.addEventListener("cancel", re); es.onerror = () => { if (es && es.readyState === 2) re(); };
  };
  stop = () => { dead = true; clearTimeout(again); if (es) es.close(); es = null; };
  if (signal) signal.addEventListener("abort", stop);
  return {
    get uid() { return uid; }, get code() { return code; },
    async peek(c) { await auth(); const r = await fetch(`${DB}/xona/${c}.json?auth=${encodeURIComponent(tok)}`, { signal }); if (!r.ok) throw new Error("net"); return r.json(); },
    warm() { this.peek("WARM2").catch(() => {}); }, // opens the connection to the database early
    use(c) { code = c; },
    async listen(c) { code = c; tree = {}; await open(); },
    async meta(m) { try { const v = await put("/m", { ...m, h: uid, t: { ".sv": "timestamp" } }); if (v && v.t) skew = v.t - Date.now(); return true; } catch (e) { if (e.message === "deny") return false; throw e; } },
    async me(p) { const v = await put("/p/" + uid, { ...p, t: { ".sv": "timestamp" } }); if (v && v.t) skew = v.t - Date.now(); },
    on(f) { subs.add(f); try { f(tree); } catch (e) {} return () => subs.delete(f); },
    now: () => Date.now() + skew,
    close() { subs.clear(); stop(); },
  };
}

const CSS = `.gr-f{display:grid;gap:4px;margin:10px 0}.gr-f label{font:700 13.5px Rubik,sans-serif}.gr-f input{min-height:46px;padding:8px 12px;border-radius:12px;border:2px solid #cfd6de;font:600 17px Rubik,sans-serif;background:#fff;color:#14202b;width:100%;box-sizing:border-box}.gr-f input:focus{outline:none;border-color:#20232a}
.gr-f small{color:#5b6672;font-size:12.5px}.gr-err{color:#b3261e;font-size:13.5px;min-height:18px;margin:2px 0 0}.gr-code{font:800 40px/1 Rubik,sans-serif;letter-spacing:.14em;margin:4px 0 6px}
.gr-pl{list-style:none;margin:8px 0;padding:0;display:grid;gap:6px}.gr-pl li{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:12px;background:#f1f3f5;font:600 15px Rubik,sans-serif}.gr-pl li.me{background:#fff3c4}.gr-pl small{margin-left:auto;color:#5b6672;font-weight:600}
.gr-days{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.gr-days button{min-height:40px;padding:6px 12px;border-radius:11px;border:2px solid #cfd6de;background:#fff;font:700 13.5px Rubik,sans-serif;color:#14202b}.gr-days button[aria-pressed=true]{background:#20232a;border-color:#20232a;color:#fff}
.gr-b{position:absolute;left:10px;top:calc(var(--topH,64px) + 10px);z-index:6;width:228px;background:rgba(14,20,30,.82);color:#fff;border-radius:14px;padding:8px 10px 6px;font:600 13px/1.25 Rubik,sans-serif;pointer-events:none;box-shadow:0 10px 26px -14px rgba(0,0,0,.7)}
.gr-b h4{margin:0 0 4px;font:800 12px Rubik,sans-serif;color:#ffd84d;display:flex;justify-content:space-between}.gr-b ol{list-style:none;margin:0;padding:0;display:grid;gap:3px}.gr-b li{display:grid;grid-template-columns:16px minmax(0,1fr) auto;gap:6px;align-items:baseline;padding:2px 0}
.gr-b li b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gr-b li i{font-style:normal;color:#b9c6d6;font-size:11.5px;grid-column:2/4}.gr-b li.me b{color:#ffd84d}.gr-b li.x{opacity:.5}.gr-b em{font-style:normal;font-variant-numeric:tabular-nums}
.gr-r{width:100%;border-collapse:collapse;margin:8px 0}.gr-r td{padding:8px 6px;border-bottom:1px solid #e3e7eb;font:600 15px Rubik,sans-serif}.gr-r td:last-child{text-align:right;white-space:nowrap}.gr-r tr.me td{background:#fff3c4}.gr-r small{color:#5b6672}
@media (max-width:760px),(max-height:520px){.gr-b{width:150px;padding:5px 7px 3px;font-size:11px}.gr-b h4{font-size:10.5px}.gr-b ol{gap:1px}.gr-b li{padding:0;gap:4px}.gr-b li i{display:none}}
@media (max-height:520px){.gr-b{left:auto;right:8px;top:calc(var(--topH,52px) + 146px)}}
@media (max-width:520px){.gr-b{left:auto;right:6px;top:calc(var(--topH,64px) + 8px);width:126px}}`;
let cssOn = false; const css = () => { if (cssOn || typeof document === "undefined") return; cssOn = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); };
/** the players in order: most money first */
export const ranked = (tree) => Object.entries((tree && tree.p) || {}).map(([id, p]) => ({ id, ...p })).sort((a, b) => (b.g || 0) - (a.g || 0) || (b.k || 0) - (a.k || 0));

/**
 * the two windows before the game: nickname and code, then the room (players, the host chooses the day and starts).
 * modal(html, cls) shows a window and returns it; t_: a text in the chosen language; days: the day names; game: "taksi"; local: tests.
 * Gives { net, code, day } when the host has started, or null.
 */
export async function lobby({ modal, closeModal, t_, days, game, local = false, signal, fast = false }) {
  css(); let net = null, err = "", name = clean(localStorage.getItem(NKEY) || ""), code = "", netP = null;
  // the link is made while the player types: the first answer from a new database can take seconds
  const getNet = () => netP || (netP = openNet({ local, signal }).then((n) => { if (n.warm) n.warm(); return n; }, (e) => { netP = null; throw e; }));
  getNet().catch(() => {});
  for (;;) {
    const md = modal(`<div class="yr">${esc(t_(GR.board)).toUpperCase()}</div><h2>${esc(t_(GR.title))}</h2><p>${esc(t_(GR.lead))}</p>
      <div class="gr-f"><label for="gr-n">${esc(t_(GR.name))}</label><input id="gr-n" maxlength="16" autocomplete="off" spellcheck="false" value="${esc(name)}" aria-describedby="gr-e"><small>${esc(t_(GR.nameHint))}</small></div>
      <div class="gr-f"><label for="gr-c">${esc(t_(GR.code))}</label><input id="gr-c" maxlength="5" autocomplete="off" spellcheck="false" autocapitalize="characters" value="${esc(code)}" aria-describedby="gr-e"><small>${esc(t_(GR.codeHint))}</small></div>
      <p class="gr-err" id="gr-e" aria-live="polite">${esc(err)}</p>
      <div class="acts"><button class="mbtn pri" data-v="make">${esc(t_(GR.make))}</button><button class="mbtn" data-v="join">${esc(t_(GR.join))}</button><button class="mbtn" data-v="back">${esc(t_(GR.back))}</button></div>`);
    const nI = md.querySelector("#gr-n"), cI = md.querySelector("#gr-c"), eP = md.querySelector("#gr-e"); if (!fast && !name) nI.focus({ preventScroll: true });
    [nI, cI].forEach((i) => (i.oninput = () => { eP.textContent = ""; }));
    const v = await new Promise((r) => md.querySelectorAll("[data-v]").forEach((b) => (b.onclick = () => r(b.dataset.v))));
    if (v === "back") { if (net) net.close(); else if (netP) netP.then((n) => n.close(), () => {}); closeModal(); return null; }
    name = clean(nI.value); code = cI.value.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/[O0]/g, "Q").replace(/[I1]/g, "J").slice(0, 5);
    if (!name) { err = t_(GR.noName); continue; } if (v === "join" && !/^[A-Z2-9]{5}$/.test(code)) { err = t_(GR.noCode); continue; }
    try { localStorage.setItem(NKEY, name); } catch (e) {}
    md.querySelectorAll("button").forEach((b) => (b.disabled = true)); eP.textContent = t_(GR.wait);
    try {
      if (!net) net = await getNet();
      if (v === "make") { let ok = false; for (let i = 0; i < 6 && !ok; i++) { code = newCode(); const was = await net.peek(code); if (was) continue; net.use(code); ok = await net.meta({ o: game, d: 0, s: 0 }); } if (!ok) throw new Error("net"); }
      else { const was = await net.peek(code); if (!was || !was.m) { err = t_(GR.noRoom); continue; } if (was.m.o !== game) { err = t_(GR.other); continue; } const n = Object.keys(was.p || {}).filter((k) => k !== net.uid).length; if (n >= MAX) { err = t_(GR.full); continue; } }
      await net.listen(code); await net.me({ n: name, g: 0, k: 0, f: false });
    } catch (e) { err = t_(e.message === "off" ? GR.off : GR.net); if (net) { net.close(); net = null; } netP = null; continue; }
    // the room: everyone sees who is in; the host picks the day and starts
    const r = await new Promise((res) => {
      const md2 = modal(`<div class="yr">${esc(t_(GR.board)).toUpperCase()}</div><h2>${esc(t_(GR.room))}</h2><div class="gr-code" aria-label="${esc(t_(GR.room))}">${esc(code)}</div><p>${esc(t_(GR.tell))}</p>
        <b>${esc(t_(GR.players))}</b><ul class="gr-pl" aria-live="polite"></ul><div class="gr-host"></div><div class="acts"><button class="mbtn" data-v="leave">${esc(t_(GR.leave))}</button></div>`); // the host's «Start» goes into the same row as «Leave»: on a phone held sideways that row stays at the bottom of the window
      let day = 0, host = false, off = null, gone = false;
      // the first draw runs inside net.on(), before off exists: a player who joins after the host has started goes straight in
      const go = (v) => { if (gone) return; gone = true; if (off) off(); res(v); };
      md2.querySelector("[data-v=leave]").onclick = () => go(null);
      const draw = (tree) => {
        if (gone) return; const m = (tree && tree.m) || {}; host = m.h === net.uid; if (m.s > 0) return go({ net, code, day: m.d || 0, name });
        md2.querySelector(".gr-pl").innerHTML = ranked(tree).slice(0, MAX).map((p) => `<li class="${p.id === net.uid ? "me" : ""}">${esc(clean(p.n))}<small>${[p.id === m.h ? t_(GR.host) : "", p.id === net.uid ? t_(GR.you) : ""].filter(Boolean).map(esc).join(" · ")}</small></li>`).join("");
        const H = md2.querySelector(".gr-host"); if (host && !H.dataset.on) { H.dataset.on = 1; day = m.d || 0;
          H.innerHTML = `<b>${esc(t_(GR.day))}</b><div class="gr-days" role="group">${days.map((d, i) => `<button data-d="${i}" aria-pressed="${i === day}">${esc(d)}</button>`).join("")}</div>`;
          md2.querySelector(".acts").insertAdjacentHTML("afterbegin", `<button class="mbtn pri" data-s="1">${esc(t_(GR.start))}</button>`);
          H.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { day = +b.dataset.d; H.querySelectorAll("[data-d]").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.d === day))); }));
          md2.querySelector("[data-s]").onclick = async (e) => { e.target.disabled = true; try { await net.meta({ o: game, d: day, s: { ".sv": "timestamp" } }); } catch (q) { e.target.disabled = false; } };
        } else if (!host && !H.dataset.w) { H.dataset.w = 1; H.innerHTML = `<p class="sub">${esc(t_(GR.waitHost))}</p>`; }
      };
      try { off = net.on(draw); } catch (e) { off = null; } if (gone && off) off();
    });
    if (r) { closeModal(); return r; }
    net.close(); net = null; netP = null; err = "";
  }
}

/** the board in the corner during the game: root gets it; returns { update(), remove() } */
export function createBoard(root, t_, net) {
  css(); const el = document.createElement("div"); el.className = "gr-b"; el.setAttribute("aria-live", "off"); root.appendChild(el);
  const fmt = (n) => Math.round(n).toLocaleString("ru-RU");
  let last = {}; const draw = (tree) => { if (tree) last = tree; const now = net.now(), list = ranked(last).slice(0, MAX);
    el.innerHTML = `<h4><span>${esc(t_(GR.board))} · ${esc(net.code)}</span></h4><ol>${list.map((p, i) => { const gone = !p.f && p.t && now - p.t > 90000; return `<li class="${p.id === net.uid ? "me" : ""}${gone ? " x" : ""}"><span>${i + 1}</span><b>${esc(clean(p.n))}</b><em>${fmt(p.g || 0)}</em><i>${p.k || 0} ${esc(t_(GR.trips))}${p.f ? " · " + esc(t_(GR.done)) : gone ? " · " + esc(t_(GR.gone)) : ""}</i></li>`; }).join("")}</ol>`; };
  const off = net.on(draw), iv = setInterval(() => draw(), 15000); // now and then: who has gone quiet
  return { remove() { off(); clearInterval(iv); el.remove(); } };
}

/** the window at the end of the day: everyone's money, live until all have finished. Gives when the player closes it */
export function results({ modal, t_, net, mine }) {
  css(); const fmt = (n) => Math.round(n).toLocaleString("ru-RU");
  return new Promise((res) => {
    const md = modal(`<div class="yr">${esc(t_(GR.res)).toUpperCase()} · ${esc(net.code)}</div><h2>${esc(t_(GR.resT))}</h2><table class="gr-r"></table><p class="sub gr-st"></p><div class="acts"><button class="mbtn pri" data-v="exit">${esc(t_(GR.leave))}</button></div>`, "resm");
    const draw = (tree) => { const now = net.now(), list = ranked(tree), live = list.some((p) => !p.f && p.t && now - p.t < 90000);
      md.querySelector(".gr-r").innerHTML = list.map((p, i) => `<tr class="${p.id === net.uid ? "me" : ""}"><td>${i + 1}. ${esc(clean(p.n))}${p.id === net.uid ? ` <small>(${esc(t_(GR.you))})</small>` : ""}${i === 0 && !live ? ` <small>· ${esc(t_(GR.win))}</small>` : ""}<br><small>${p.k || 0} ${esc(t_(GR.trips))}${p.f ? "" : " · " + esc(t_(now - (p.t || 0) > 90000 ? GR.gone : GR.drv))}</small></td><td>${fmt(p.g || 0)} ${esc(t_(GR.som))}</td></tr>`).join("");
      md.querySelector(".gr-st").textContent = live ? t_(GR.still) : "";
    };
    const off = net.on(draw); md.querySelector("[data-v=exit]").onclick = () => { off(); res(); };
  });
}
