// Tadbirkor (kafe) o'yinining o'z oynalari uchun sinov o'yinchisi (umumiy qismi: test/umum/bot.js)
window.BOT_G = "KFG"; BOT.kasb = {
  javob(G) {
    const J = {}, li = G.U.li, c = G.C.CASES[G.D.id], T = (s) => ((document.querySelector(".ik-talk " + s) || {}).textContent || "").trim(); if (!c) return J; for (const q of c.qs || []) for (const o of q.o) J[o.t[li].trim()] = o.g; for (const q of c.steps || []) if (q.q[li].trim() === T(".s")) for (const o of q.o) J[o.t[li].trim()] = o.g ? 1 : -1; // "185 ta" is right in one question and wrong in the next
    if (c.k === "korik") { const x = c.items.find((y) => y.t[li] === T(".s")); if (x) c.box.forEach((b, i) => { J[b[li]] = i === (x.bad ? 1 : 0) ? 1 : -1; }); } if (c.k === "xavf") { const x = c.items.find((y) => y.t[li] === T(".s")); if (x) { const rest = this.xb && !x.v || !this.xb || c.items.some((y, i) => !y.v && G.xavf && G.xavf[i] < 2); J[c.fix[li]] = !rest || x.v ? 1 : -1; J[c.leave[li]] = !rest ? 1 : x.v ? -1 : 1; if (this.xb && !x.v) { J[c.fix[li]] = -1; J[c.leave[li]] = 1; } } } return J;
  },
  /** one window keeps one plan: right or wrong is decided when it opens */
  reja(k, good, f) { if (this.id !== k) { this.id = k; this.p = f(good()); } return this.p; }, tamom() { this.id = null; },
  /** where to walk: in the kitchen to what is still wrong, at lunch to the table that ordered the dish */
  joy(G) {
    const near = (l) => l.sort((a, b) => Math.hypot(a.x - G.me.x, a.z - G.me.z) - Math.hypot(b.x - G.me.x, b.z - G.me.z))[0], only = (s) => { if (!s) return null; if (G.spots.length !== 1 || G.spots[0] !== s) G.U.act(null); G.spots = [s]; return [s.x, s.z]; }, good = () => Math.random() < (BOT.yaxshi ?? 1);
    if (G.xizmat && G.spots.length) { const X = G.xizmat, li = G.U.li; if (!X.busy) return only(near([...G.spots])); const want = X.busy.o.s + 1, key = X.busy.o.k + X.busy.o.s; if (this.lk !== key) { this.lk = key; this.lg = good(); } const A = (this.sp && this.sp.includes(G.spots[0]) ? this.sp : (this.sp = G.spots)), s = A.filter((q) => new RegExp(`: (?:Стол |Table )?${want}(?:-|$)`).test(q.label[li])), n = A.filter((q) => !s.includes(q)); if (this.lg || !n.length) return only(s[0]); this.lg = true; return only(n[0]); }
    if (G.xavf && G.spots.length) { if (this.xk !== G.xavf) { this.xk = G.xavf; this.xb = !good(); } const I = G.C.CASES.xavf.items, li = G.U.li, s = G.spots.filter((q) => { const x = I.find((y) => q.label[li].endsWith(y.n[li])); return x && (this.xb ? !x.v : x.v); }); return only(near(s.length ? s : [...G.spots])); }
    return null;
  },
  panel(el, good, G) {
    const c = G.C.CASES[G.D.id] || {}, q = (s) => el.querySelector(s), ok = q('[data-v="ok"]:not([disabled])'), on = (i) => q(`[data-i="${i}"]`).getAttribute("aria-pressed") === "true", done = () => { this.tamom(); ok.click(); return true; }, toggle = (k, want) => { const p = this.reja(k + G.D.id, good, want), n = el.querySelectorAll("[data-i]").length; for (let i = 0; i < n; i++) if (on(i) && !p.includes(i)) { q(`[data-i="${i}"]`).click(); return true; } for (let i = 0; i < n; i++) if (!on(i) && p.includes(i)) { q(`[data-i="${i}"]`).click(); return true; } return done(); };
    if (q(".dcs")) { const L = c.docs.flatMap((d) => d.f); return toggle("h", (g) => (g ? L.map((f, i) => (f[2] ? i : -1)).filter((i) => i >= 0) : [0])); }
    if (q(".zl")) return toggle("z", (g) => (g ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [0, 1, 2, 3, 4, 5, 9, 10, 11]));
    if (q(".kl")) { const [i, j] = this.reja("k", good, (g) => (g ? [c.narx.indexOf(c.eng[0]), c.gramm.indexOf(c.eng[1])] : [0, 3])); for (const [k, v] of [["n", i], ["g", j]]) { const r = q(`[data-r="${k}"]`); if (+r.value !== v) { r.value = v; r.dispatchEvent(new Event("input", { bubbles: true })); return true; } } return done(); }
    if (q(".sp")) { const b = [...el.querySelectorAll("[data-i]:not([disabled])")], g = good(), f = b.find((x) => !!c.spots[+x.dataset.i].bad === g) || b[0]; f.click(); return true; }
    if (q(".bq")) { const n = c.box.length, p = this.reja("b" + G.D.id, good, (g) => c.items.map((x) => (g ? x.g : n === 3 ? [2, 2, 1, 1, 0, 0][c.items.indexOf(x)] : 1 - x.g))); for (let i = 0; i < p.length; i++) if (!on(i * n + p[i])) { q(`[data-i="${i * n + p[i]}"]`).click(); return true; } return done(); }
    return false;
  },
};
