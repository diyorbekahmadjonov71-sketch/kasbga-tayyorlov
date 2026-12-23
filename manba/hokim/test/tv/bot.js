// Ta'lim vaziri o'yinining o'z oynalari uchun sinov o'yinchisi (umumiy qismi: test/umum/bot.js)
window.BOT_G = "TVG"; BOT.kasb = {
  javob(G) {
    const J = {}, li = G.U.li, c = G.C.CASES[G.D.id], T = (s) => (document.querySelector(".ik-talk " + s) || {}).textContent || ""; if (!c) return J; for (const q of c.qs || []) for (const o of q.o) J[o.t[li].trim()] = o.g; for (const o of c.o || []) J[o.t[li].trim()] = o.g ? 1 : -1;
    if (c.k === "korik") { const p = c.pts.find((x) => x.n[li] === T(".w")); if (p) { J[G.UI.danger[li]] = p.bad ? 1 : -1; J[G.UI.fine[li]] = p.bad ? -1 : 1; } } if (c.k === "saralash") { const x = c.items.find((y) => y.t[li] === T(".s")); if (x) c.box.forEach((b, i) => { J[b[li]] = i === x.g ? 1 : -1; }); } return J;
  },
  panel(el, good, G) {
    const c = G.C.CASES[G.D.id] || {}, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)], ok = q('[data-v="ok"]:not([disabled])');
    if (q(".crd")) { if (ok) { this.t = undefined; ok.click(); return true; } if (this.t === undefined) this.t = good(); const l = this.t ? [0, 1, 2, 3, 4] : [4, 3, 2, 1, 0], i = l.find((k) => q(`[data-i="${k}"]`).getAttribute("aria-pressed") !== "true"); q(`[data-i="${i}"]`).click(); return true; }
    if (q(".dcs")) { const L = c.docs.flatMap((d) => d.f), m = L.findIndex((f, i) => f[2] && q(`[data-i="${i}"]`).getAttribute("aria-pressed") !== "true"); if (m >= 0 && good()) { q(`[data-i="${m}"]`).click(); return true; } (ok || q('[data-i="0"]')).click(); return true; }
    if (q(".pmr")) { if (ok) { this.p = undefined; ok.click(); return true; } if (this.p === undefined) this.p = good() ? [100, 250, 150, 0, 0] : [0, 0, 0, 100, 400]; const v = qa(".pm em").map((e) => +e.textContent), i = this.p.findIndex((x, k) => v[k] < x); q(`[data-p="${i}"]`).click(); return true; }
    return false;
  },
};
