// Bank kredit mutaxassisi o'yinining o'z oynalari uchun sinov o'yinchisi (umumiy qismi: test/umum/bot.js)
window.BOT_G = "BKG"; BOT.kasb = {
  javob(G) {
    const J = {}, li = G.U.li, c = G.C.CASES[G.D.id], T = (s) => ((document.querySelector(".ik-talk " + s) || {}).textContent || "").trim(); if (!c) return J; for (const q of c.qs || []) for (const o of q.o) J[o.t[li].trim()] = o.g;
    if (c.k === "yuz") { const x = c.items.find((y) => y.t[li] === T(".s")); if (x) c.box.forEach((b, i) => { J[b[li]] = i === x.g ? 1 : -1; }); } if (c.k === "seriya") { const x = c.items.find((y) => y.n[li] === T(".w")); if (x) { J[G.UI.same[li]] = x.r ? -1 : 1; J[G.UI.diff[li]] = x.r ? 1 : -1; } } return J;
  },
  /** one window keeps one plan: right or wrong is decided when it opens */
  reja(k, good, f) { const id = k + BOT.log.length; if (this.id !== k) { this.id = k; this.p = f(good()); } return this.p; }, tamom() { this.id = null; },
  panel(el, good, G) {
    const c = G.C.CASES[G.D.id] || {}, q = (s) => el.querySelector(s), ok = q('[data-v="ok"]:not([disabled])'), on = (i) => q(`[data-i="${i}"]`).getAttribute("aria-pressed") === "true", done = () => { this.tamom(); ok.click(); return true; }, toggle = (k, want) => { const p = this.reja(k + G.D.id, good, want), n = el.querySelectorAll("[data-i]").length; for (let i = 0; i < n; i++) if (on(i) !== p.includes(i)) { q(`[data-i="${i}"]`).click(); return true; } return done(); };
    if (q(".dcs")) { const L = c.docs.flatMap((d) => d.f); return toggle("h", (g) => (g ? L.map((f, i) => (f[2] ? i : -1)).filter((i) => i >= 0) : [0])); }
    if (q(".tx")) return toggle("t", (g) => (g ? c.kun.map((v, i) => (v > c.chegara ? i : -1)).filter((i) => i >= 0) : [2, 4])); if (q(".qm")) return toggle("q", (g) => (g ? c.items.map((x, i) => (x.ok ? i : -1)).filter((i) => i >= 0) : [1, 3]));
    if (q(".kl")) { const [i, j] = this.reja("k", good, (g) => (g ? [c.summa.indexOf(c.eng[0]), c.muddat.indexOf(c.eng[1])] : [7, 0])); for (const [k, v] of [["s", i], ["n", j]]) { const r = q(`[data-r="${k}"]`); if (+r.value !== v) { r.value = v; r.dispatchEvent(new Event("input", { bubbles: true })); return true; } } return done(); }
    if (q(".sp")) { const b = [...el.querySelectorAll("[data-i]:not([disabled])")], g = good(), f = b.find((x) => !!c.spots[+x.dataset.i].bad === g) || b[0]; f.click(); return true; }
    if (q(".sn")) { const s = G.savdo, k = this.reja("s", good, (g) => (g ? 1 : 0)); if (s && k && s.n < s.paid) q('[data-q="p"]').click(); return true; } if (this.id === "s") this.tamom();
    if (q(".bq")) { const p = this.reja("b", good, (g) => c.items.map((x) => (g ? x.g : (x.g + 1) % 3))); for (let i = 0; i < p.length; i++) if (!on(i * 3 + p[i])) { q(`[data-i="${i * 3 + p[i]}"]`).click(); return true; } return done(); }
    return false;
  },
};
