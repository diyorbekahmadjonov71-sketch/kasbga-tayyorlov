// Hamma 3D o'yinlarning boshlash oynasi: o'yin ochilgan zahoti chiqadi, o'yinchi o'qib, til va qahramonni tanlab turganda fayllar yuklanadi.
// «Yangi hafta» oldindan bosilsa, eslab qolinadi va hammasi tayyor bo'lishi bilan o'yin o'zi boshlanadi. Yuklanayotganda oynada .yuk klassi turadi.
const NAMES = ["Oʻzbekcha", "Русский", "English"], CLS = { ik: ["lang", "ik-load", "ik-ph"], yp: ["yp-lang", "yp-load", "yp-ph"], hk: ["", "hk-load", "hk-ph"] };
/**
 * ov: the layer of the windows; t_: a text in the chosen language, ready for html; feat: [[title, text]…]; load: "Loading…"; note: true shows UI.note; skin: "ik" (rooms) or "yp" (city)
 * can: the day a saved week can go on from (0 = none); at: the same when the week was left in the middle of a day (0 = day 1 too, null = none); cont: the words of the "go on" button if they are not "Resume (Day N)"; contFirst: that button is the main one (Enter must not wipe a saved week)
 * extra: more buttons [{ v, t }] before «Exit» (go() then gives v; v must not start with l, g or o, those are the language, hero and option buttons); opts: switches [{ v, t, get, set }] above the buttons (v starts with o); lang: { get, set } or nothing for a game in one language; redraw(): the bars above in the new language; wake(): a touch may switch the sound on; leave(): the player went away before the game was ready
 */
export function createStart({ ov, t_, UI, feat, load, note = false, skin = "ik", can = 0, at = null, cont = "", contFirst = true, ayol = false, lang = null, redraw = () => {}, wake = () => {}, leave, extra = [], opts = [] }) {
  const has = at !== null || !!can, day = at !== null ? at : can; // a saved week: from the start of day `can`, or from the middle of day `at`
  const st = { ayol, gone: false }, faces = [], [LANG, LOAD, PH] = CLS[skin]; let part = 0, early = null, ready = false, done = null, onFace = () => {};
  const pct = () => `${t_(load)} ${Math.round(part * 100)}%`, face = (i) => (faces[i] ? `<img alt="" src="${faces[i]}">` : `<i class="${PH}"></i>`), $ = (s) => ov.querySelector(s);
  const draw = () => {
    const off = early ? " disabled" : "", w0 = $(".md.start"), y = w0 ? w0.scrollTop : 0; ov.hidden = false;
    ov.innerHTML = `<div class="md start${ready ? "" : " yuk"}"${w0 ? ' style="animation:none"' : ""}><div class="yr">${t_(UI.sub)}</div><h2>${t_(UI.title)}</h2>${lang ? `<div class="${LANG}" role="group" aria-label="Til / Язык / Language">${NAMES.map((n, i) => `<button data-v="l${i}" aria-pressed="${i === lang.get()}">${n}</button>`).join("")}</div>` : ""}${opts.length ? `<div class="opts">${opts.map((o) => `<button class="opt" data-v="${o.v}" aria-pressed="${!!o.get()}">${t_(o.t)}</button>`).join("")}</div>` : ""}<p class="lead">${t_(UI.lead)}</p><div class="feat">${feat.map(([a, b]) => `<div><b>${t_(a)}</b>${t_(b)}</div>`).join("")}</div><p class="sub">${t_(UI.choose)}</p><div class="gsel"><button data-v="gm" data-g="m" aria-pressed="${!st.ayol}">${face(0)}${t_(UI.male)}</button><button data-v="gf" data-g="f" aria-pressed="${!!st.ayol}">${face(1)}${t_(UI.female)}</button></div>${note ? `<p class="sub">${t_(UI.note)}</p>` : ""}<div class="acts">${ready ? "" : `<div class="${LOAD}" role="progressbar" aria-label="${t_(load)}"><u style="width:${Math.max(3, Math.round(part * 100))}%"></u></div>`}${has ? `<button class="mbtn${contFirst ? " pri" : ""}" data-v="cont"${off}>${early === "cont" ? pct() : cont || `${t_(UI.cont)} (${lang.get() === 2 ? "Day " + (day + 1) : day + 1 + t_(UI.day)})`}</button>` : ""}<button class="mbtn${has && contFirst ? "" : " pri"}" data-v="new"${off}>${early === "new" ? pct() : t_(has && UI.anew ? UI.anew : UI.fresh)}</button>${extra.map((x) => `<button class="mbtn" data-v="${x.v}"${off}>${early === x.v ? pct() : t_(x.t)}</button>`).join("")}<button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div></div>`; $(".md.start").scrollTop = y;
    ov.querySelectorAll("[data-v]").forEach((b) => { b.onclick = () => {
      const v = b.dataset.v; wake(); if (v[0] === "l") { lang.set(+v[1]); redraw(); return draw(); } if (v[0] === "g") { st.ayol = v === "gf"; onFace(); return draw(); } if (v[0] === "o") { const o = opts.find((x) => x.v === v); if (o) o.set(!o.get()); return draw(); }
      if (ready) { const f = done; done = null; return f && f(v); } if (v === "exit") { st.gone = true; return leave(); } early = v; draw();
    }; });
  };
  draw();
  return {
    st, get early() { return early; }, /** the player came back from a window the start screen opened (the group lobby): choose again */ back() { early = null; }, /** 0…1 */ prog(v) { part = v; if (ready || st.gone) return; const u = $(`.${LOAD} u`), b = early && $(`[data-v="${early}"]`); if (u) u.style.width = Math.max(3, Math.round(v * 100)) + "%"; if (b) b.textContent = pct(); },
    /** everything is ready: gives "new", "cont" or "exit". on(): the chosen player's picture for the bar above */
    go(pics, on = () => {}) { faces.push(...pics); onFace = on; on(); ready = true; if (early) return Promise.resolve(early); draw(); const f = matchMedia("(pointer: coarse)").matches ? null : $(".mbtn.pri"); if (f) f.focus({ preventScroll: true }); return new Promise((r) => { done = r; }); },
  };
}
