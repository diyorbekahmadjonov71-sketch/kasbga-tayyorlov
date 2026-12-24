// Sudya o'yinining o'z oynalari uchun sinov o'yinchisi (umumiy qismi: test/umum/bot.js)
window.BOT_G = "SDG"; BOT.kasb = {
  javob(G) { const J = {}, li = G.U.li, c = G.C.CASES[G.D.id], put = (l) => { for (const x of l || []) if (x && x.t) J[x.t[li].trim()] = x.g ? (x.g > 0 ? 1 : x.g) : -1; }; if (!c) return J; for (const x of c.items || []) put(x.o); for (const x of c.lines || []) put(x.o); for (const r of c.rounds || []) for (const x of r) J[x.t[li].trim()] = x.g; if (c.no) for (const x of c.no) J[x.t[li].trim()] = x.g; return J; },
  /** one window keeps one plan: right or wrong is decided when it opens */
  reja(k, good, f) { if (this.id !== k) { this.id = k; this.p = f(good()); } return this.p; }, tamom() { this.id = null; },
  joy() { return null; },
  panel(el, good, G) {
    const c = G.C.CASES[G.D.id] || {}, li = G.U.li, q = (s) => el.querySelector(s), ok = q('[data-v="ok"]:not([disabled])'), on = (i) => q(`[data-i="${i}"]`).getAttribute("aria-pressed") === "true", done = () => { this.tamom(); ok.click(); return true; };
    if (q('[data-v="d"]')) { const g = this.reja("t" + G.D.id, good, (v) => v), l = [...el.querySelectorAll("[data-i]:not([disabled])")].filter((b) => !(c.q[+b.dataset.i] || {}).bad); if ((g && l.length) || q('[data-v="d"]').disabled) { l[0].click(); return true; } this.tamom(); q('[data-v="d"]').click(); return true; }
    if (q(".dcs")) { const L = c.docs.flatMap((d) => d.f), p = this.reja("h" + G.D.id, good, (g) => (g ? L.map((f, i) => (f[2] ? i : -1)).filter((i) => i >= 0) : [L.findIndex((f) => !f[2])])); for (let i = 0; i < L.length; i++) if (on(i) !== p.includes(i)) { q(`[data-i="${i}"]`).click(); return true; } return done(); }
    if (q(".qut")) { const t = q(".krt b").textContent.trim(), x = c.items.find((y) => y.n[li].trim() === t), n = c.box.length; q(`[data-i="${good() ? x.b : (x.b + 1) % n}"]`).click(); return true; }
    if (q(".klr")) { const p = this.reja("k" + G.D.id, good, (g) => (g ? [1, 1, 1, 0] : [3, 0, 0, 1])); for (let i = 0; i < 4; i++) if (!on(`${i}-${p[i]}`)) { q(`[data-i="${i}-${p[i]}"]`).click(); return true; } ok.click(); return true; }
    return false;
  },
};
