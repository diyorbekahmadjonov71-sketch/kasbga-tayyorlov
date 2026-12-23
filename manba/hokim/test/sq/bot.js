// Soliq inspektori o'yinining o'z oynalari uchun sinov o'yinchisi (umumiy qismi: test/umum/bot.js)
window.BOT_G = "SQG"; BOT.kasb = {
  joy(G) { const c = G.C.CASES[G.D.id]; if (!c || c.k !== "sanoq") return null; const m = G.me, l = G.spots.slice(0, -1); if (!l.length || BOT.sanab) return [G.spots[G.spots.length - 1].x, G.spots[G.spots.length - 1].z]; let b = null, d = 1e9; for (const s of l) { const k = Math.hypot(s.x - m.x, s.z - m.z); if (k < d) { d = k; b = [s.x, s.z]; } } return b; },
  javob(G) {
    const J = {}, li = G.U.li, c = G.C.CASES[G.D.id], T = (s) => (document.querySelector(".ik-talk " + s) || {}).textContent || ""; if (!c) return J; for (const q of c.qs || []) for (const o of q.o) J[o.t[li].trim()] = o.g;
    if (c.k === "royxat") { const x = c.items.find((y) => y.t[li] === T(".s")); if (x) c.box.forEach((b, i) => { J[b[li]] = i === x.g ? 1 : -1; }); } if (c.k === "skaner") { const x = c.items.find((y) => y.t[li] === T(".s")); if (x) { J[G.UI.sell[li]] = x.bad ? -1 : 1; J[G.UI.off[li]] = x.bad ? 1 : -1; } } if (c.k === "sanoq") { J[G.UI.finish[li]] = 1; J[G.UI.more[li]] = 1; } return J;
  },
  panel(el, good, G) {
    const c = G.C.CASES[G.D.id] || {}, q = (s) => el.querySelector(s), ok = q('[data-v="ok"]:not([disabled])');
    if (q(".dcs")) { const L = c.docs.flatMap((d) => d.f), m = L.findIndex((f, i) => f[2] && q(`[data-i="${i}"]`).getAttribute("aria-pressed") !== "true"); if (m >= 0 && good()) { q(`[data-i="${m}"]`).click(); return true; } (ok || q('[data-i="0"]')).click(); return true; }
    if (q(".cnt")) { const n = +q(".cnt em").textContent, i = +(q(".w").textContent.match(/(\d)\/4/) || [0, 1])[1] - 1; if (this.t === undefined || this.i !== i) { this.i = i; this.t = [12, 9, 14, 10][i] - (good() ? 0 : 2); } if (n === this.t) { this.t = undefined; ok.click(); } else q(`[data-i="${n < this.t ? "p" : "m"}"]`).click(); return true; }
    if (q(".pmr")) { if (ok) { this.p = undefined; ok.click(); return true; } if (this.p === undefined) this.p = good() ? c.items.map((x) => x.v) : [0, 0, 0, c.tot]; const v = [...el.querySelectorAll(".pm em")].map((e) => +e.textContent), i = this.p.findIndex((x, k) => v[k] < x); q(`[data-p="${i}"]`).click(); return true; }
    return el.querySelector(".csh") && !el.querySelector("[data-i]");
  },
};
