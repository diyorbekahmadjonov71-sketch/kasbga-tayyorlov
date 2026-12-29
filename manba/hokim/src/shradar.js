// Haydovchiga yordam (taksi va YPX): burilish chirog'i (povorotnik) va antiradar.
// blinkLamps — mashina modelining to'rt burchagidagi sariq chiroqlar; ular d.tl (0 o'chiq, 1 chap, 2 o'ng) va d.tlOn (yonib-o'chish holati) ga qaraydi.
// createBlink — o'yindagi povorotnik: tugmalar, chiqillash, burilish tugagach o'zi o'chadi.
// createRadar — oldindagi kamera (svetoforli chorraha) va unga qolgan masofa, yaqinlashganda signal beradi; xaritaga kameralarni qo'yadi.
import * as THREE from "three";

/** amber lamps on the car's corners: each lens sits on the body where a ray from outside first meets it (x, y given for the left side, +x) */
export function blinkLamps(g, meshes, { f = [.7, .7], r = [.68, .86], L, hi = true, glow } = {}) {
  // the lens is seen only while it is lit (the car's own picture keeps its lamps the rest of the time); always drawn, so no new program when it lights
  const mat = [1, 2].map(() => (hi ? new THREE.MeshStandardMaterial({ color: "#ffb02e", emissive: "#ff9a12", emissiveIntensity: 2.2, roughness: .3, transparent: true, opacity: 0, depthWrite: false }) : new THREE.MeshLambertMaterial({ color: "#ffb02e", emissive: "#ff9a12", transparent: true, opacity: 0, depthWrite: false })));
  const halo = [1, 2].map(() => new THREE.SpriteMaterial({ map: glow, color: "#ffa21a", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  g.updateMatrixWorld(true); const ray = new THREE.Raycaster(), o = new THREE.Vector3(), dir = new THREE.Vector3(), n = new THREE.Vector3(), list = [];
  // an oval lens a little proud of the body
  const oval = (w, h) => new THREE.CylinderGeometry(.5, .5, .02, 18).rotateX(Math.PI / 2).scale(w, h, 1).translate(0, 0, .006), geo = [oval(.15, .065), oval(.13, .06)];
  for (const [k, [x, y]] of [[0, f], [1, r]]) for (const sd of [1, -1]) {
    const fw = k ? 1 : -1; o.set(sd * x, y, -fw * (L / 2 + 1)); dir.set(0, 0, fw); ray.set(o, dir); ray.far = L / 2 + 2;
    const h = ray.intersectObjects(meshes, false)[0], p = h ? h.point.clone() : new THREE.Vector3(sd * x, y, -fw * L / 2);
    if (h && h.face) n.copy(h.face.normal).transformDirection(h.object.matrixWorld); else n.set(0, 0, -fw);
    const m = new THREE.Mesh(geo[k], mat[sd > 0 ? 0 : 1]); m.position.copy(p); m.lookAt(p.clone().add(n)); m.renderOrder = 2; g.add(m); list.push(m);
    const s = new THREE.Sprite(halo[sd > 0 ? 0 : 1]); s.position.copy(p).addScaledVector(n, .06); s.scale.set(k ? .55 : .65, k ? .55 : .65, 1); g.add(s); list.push(s);
  }
  return { list, set(d, nt = 0) { const tl = d.tl || 0, on = !!d.tlOn; for (let i = 0; i < 2; i++) { const a = (tl === i + 1 || tl === 3) && on; mat[i].opacity = a ? 1 : 0; halo[i].opacity = a ? .75 + nt * .25 : 0; } } };
}

/** headlights by the driver's switch (d.lamp: 0 auto, 1 on, 2 off): how bright the lamps look, and how much they light the road */
export const lampK = (d, nt) => (d.lamp === 2 ? 0 : d.lamp === 1 ? Math.max(nt, .45) : nt);
export const beamK = (d, nt) => (d.lamp === 2 ? 0 : d.lamp === 1 ? Math.max(nt, .1) : nt);

/** pictures of the driver's buttons: the arrow of a real dashboard's turn signal (not the steering arrows of a phone) and the horn */
const ARROW = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"${k === 2 ? ' style="transform:scaleX(-1)"' : ""}><path d="M11 3.2 2.2 12 11 20.8V16h10.6V8H11z" fill="currentColor"/></svg>`;
const HORN = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.4 8.2v5.2M2.4 10.8h7.2L16.4 6v9.6l-6.8-4.8z" fill="currentColor"/><path d="M5.6 11v3.2a3 3 0 0 0 3 3h.8a3 3 0 0 0 3-3V13M19.2 8.6a3.8 3.8 0 0 1 0 4.4M21.6 6.6a7 7 0 0 1 0 8.4"/></svg>`;
/** the game's turn signal: keys and two buttons by the speedometer, a click while it blinks, off by itself once the turn is made */
export function createBlink({ dash, spd, snd, label }) {
  const mk = (k) => { const b = document.createElement("button"); b.className = "tk-tl"; b.dataset.tl = k; b.type = "button"; b.innerHTML = ARROW(k) + `<kbd>${k === 1 ? "&lt;" : "&gt;"}</kbd>`; b.setAttribute("aria-pressed", "false"); return b; };
  const bl = mk(1), br = mk(2); dash.insertBefore(bl, spd); spd.after(br);
  const B = { side: 0, on: false, t: 0, h0: 0, turned: 0, car: null,
    set(k) { B.side = B.side === k ? 0 : k; B.t = 0; B.on = !!B.side; B.turned = 0; if (B.car) B.h0 = B.car.h; if (B.side) snd.tick && snd.tick(true); B.draw(); },
    off() { if (B.side) { B.side = 0; B.on = false; B.draw(); } if (B.car) { B.car.tl = 0; B.car.tlOn = false; } },
    tick(dt, car) { B.car = car; car.tl = B.side; car.tlOn = B.on; if (!B.side) return;
      // turned through most of a corner the signalled way, and the wheel is straight again: off, as the stalk springs back
      let dh = car.h - B.h0; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); B.turned = Math.max(B.turned, B.side === 1 ? dh : -dh);
      if (B.side < 3 && B.turned > .9 && Math.abs(car.steer || 0) < .06) return B.off(); // the hazard lights (3) stay until switched off
      if ((B.t += dt) >= .38) { B.t = 0; B.on = !B.on; if (snd.tick) snd.tick(B.on); B.draw(); } car.tlOn = B.on; },
    draw() { for (const [b, k] of [[bl, 1], [br, 2]]) { b.classList.toggle("on", (B.side === k || B.side === 3) && B.on); b.setAttribute("aria-pressed", String(B.side === k || B.side === 3)); } if (B.onDraw) B.onDraw(); },
    labels() { bl.setAttribute("aria-label", label(1)); br.setAttribute("aria-label", label(2)); bl.title = label(1); br.title = label(2); } };
  for (const [b, k] of [[bl, 1], [br, 2]]) b.addEventListener("click", (e) => { e.preventDefault(); B.set(k); });
  return B;
}

/** words of the driver's other buttons, in the three languages of the games */
export const AID = {
  more: ["Boshqa tugmalar", "Другие кнопки", "More buttons"], haz: ["Avariya chirog'i", "Аварийка", "Hazard lights"], horn: ["Signal (bosib turing)", "Сигнал (удерживайте)", "Horn (hold)"],
  how: ["Burilishdan oldin povorotnik: spidometr yonidagi yashil strelkalar. Yonida signal tugmasi.", "Перед поворотом включайте поворотник: зелёные стрелки у спидометра. Рядом кнопка сигнала.", "Signal before you turn: the green arrows by the speedometer. The horn button is next to them."],
  howK: ["Burilishdan oldin povorotnik: chapga < (vergul), o'ngga > (nuqta) tugmasi. Signal: H.", "Перед поворотом включайте поворотник: влево < (клавиша Б), вправо > (клавиша Ю). Сигнал: H.", "Signal before you turn: < (comma) left, > (full stop) right. Horn: H."],
  lamp: [["Faralar: avto", "Фары: авто", "Lights: auto"], ["Faralar: yoqiq", "Фары: включены", "Lights: on"], ["Faralar: o'chiq", "Фары: выключены", "Lights: off"]],
  cruise: ["Kruiz-kontrol", "Круиз-контроль", "Cruise control"], cruiseS: ["Kruiz", "Круиз", "Cruise"], cruiseOff: ["Kruiz o'chdi", "Круиз выключен", "Cruise off"], cruiseLow: ["Kruiz 20 km/soatdan tez yurganda yoqiladi", "Круиз включается на скорости от 20 км/ч", "Cruise works from 20 km/h"],
  road: ["Yo'lga qaytish", "Вернуться на дорогу", "Back to the road"], roadStop: ["Avval to'xtang", "Сначала остановитесь", "Stop first"], kmh: ["km/soat", "км/ч", "km/h"],
};

/** the driver's other controls: hazard lights, headlights (auto, on, off), horn, cruise control and back to the road.
 *  The horn has its own button beside the turn signals (held = it sounds); a «⋯» button opens the rest (on a phone the only way); keys: / hazard, F lights, H horn (held), I cruise, T back to the road. */
export function createAids({ dash, lim, snd, t_, blink, toRoad, toast = () => {}, focus = () => {} }) {
  const el = (tag, cls, html = "") => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
  const cr = el("div", "tk-cr"), more = el("button", "tk-more", "⋯"), hn = el("button", "tk-tl tk-hn", HORN + "<kbd>H</kbd>"), pan = el("div", "tk-aids"); hn.type = "button"; cr.hidden = true; pan.hidden = true; more.type = "button"; more.setAttribute("aria-expanded", "false");
  pan.innerHTML = ["haz", "lamp", "cruise", "road"].map((a) => `<button type="button" data-a="${a}"><i></i><span></span><kbd>${{ haz: "/", lamp: "F", cruise: "I", road: "T" }[a]}</kbd></button>`).join("");
  lim.after(cr); lim.before(hn, more); dash.append(pan); // the horn and «⋯» beside the turn signals, before the limit sign
  const A = { lamp: 0, cruise: 0, hornT: 0, hornOn: false, held: false, car: null,
    /** a line for the card before the first drive: where the turn signals and the horn are */
    how: (touch) => t_(touch ? AID.how : AID.howK),
    /** the three buttons glow for a few seconds, so that a new player sees them */
    show(on = true) { for (const b of dash.querySelectorAll(".tk-tl")) b.classList.toggle("new", on); },
    hazard() { blink.set(3); A.draw(); },
    lights() { A.lamp = (A.lamp + 1) % 3; A.draw(); toast(t_(AID.lamp[A.lamp])); },
    honk(s = .45) { A.hornT = Math.max(A.hornT, s); },
    /** on at the speed he drives now; brake or a second press switches it off */
    cruiseSet(kmh) { if (A.cruise) { A.cruise = 0; toast(t_(AID.cruiseOff)); } else if (kmh >= 20) A.cruise = Math.min(120, Math.round(kmh)); else toast(t_(AID.cruiseLow)); A.draw(); },
    road(kmh) { if (kmh > 8) return toast(t_(AID.roadStop)); toRoad(); },
    /** the pedals as cruise control holds the speed; gas pressed: he drives faster for a while, as in a real car */
    apply(inp, kmh) { if (!A.cruise || !inp) return; if (inp.brake > 0 || inp.hand > 0 || kmh < 12) { A.cruise = 0; A.draw(); return; } if (!inp.gas) inp.gas = Math.max(0, Math.min(1, (A.cruise - kmh) * .14 + .18 * (kmh < A.cruise + 1))); },
    /** every frame: lamps and horn for the car model and the sound; held: H or the button */
    tick(dt, car, held) { A.car = car; car.lamp = A.lamp; A.hornT = Math.max(0, A.hornT - dt); const on = !!held || A.held || A.hornT > 0; if (on !== A.hornOn) { A.hornOn = on; hn.classList.toggle("on", on); if (snd.horn) snd.horn(on); } },
    off() { A.cruise = 0; A.hornT = 0; A.held = false; if (A.hornOn && snd.horn) snd.horn(false); A.hornOn = false; hn.classList.remove("on"); A.draw(); },
    draw() { cr.hidden = !A.cruise; cr.textContent = A.cruise ? `${t_(AID.cruiseS)} ${A.cruise}` : ""; const b = (a) => pan.querySelector(`[data-a="${a}"]`);
      b("haz").setAttribute("aria-pressed", String(blink.side === 3)); b("lamp").dataset.m = A.lamp; b("lamp").querySelector("span").textContent = t_(AID.lamp[A.lamp]); b("cruise").setAttribute("aria-pressed", String(!!A.cruise)); },
    labels() { more.title = t_(AID.more); more.setAttribute("aria-label", t_(AID.more)); hn.title = t_(AID.horn); hn.setAttribute("aria-label", t_(AID.horn)); for (const a of ["haz", "cruise", "road"]) pan.querySelector(`[data-a="${a}"] span`).textContent = t_(AID[a]); A.draw(); },
    open(v = pan.hidden) { pan.hidden = !v; more.setAttribute("aria-expanded", String(v)); } };
  blink.onDraw = () => { const b = pan.querySelector('[data-a="haz"]'); if (b) b.setAttribute("aria-pressed", String(blink.side === 3)); };
  more.addEventListener("click", (e) => { e.preventDefault(); A.open(); });
  hn.addEventListener("pointerdown", (e) => { e.preventDefault(); A.held = true; A.honk(.25); try { hn.setPointerCapture(e.pointerId); } catch (q) {} }); // a short tap sounds too
  for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) hn.addEventListener(n, () => { A.held = false; }); hn.addEventListener("click", (e) => { e.preventDefault(); if (!e.detail) A.honk(); focus(); }); // e.detail 0: Enter or Space on the button
  pan.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (!b) return; e.preventDefault(); const a = b.dataset.a, kmh = A.car ? Math.abs(A.car.u) * 3.6 : 0;
    if (a === "haz") A.hazard(); if (a === "lamp") A.lights(); if (a === "cruise") A.cruiseSet(kmh); if (a === "road") A.road(kmh); A.open(false); focus(); });
  return A;
}

/** the speed limit of a street in the game: lanes of the quarters 30, streets with three lanes a side 70, the others 60 */
export const limitOf = (e) => (e.cls ? 30 : e.lf >= 3 && e.w > 9.5 ? 70 : 60);

/** stop lines at crossings with lights: the one the car drives up to (app: { w, left }) and the moment it goes over it (pass: w).
 * Only the street he is really on counts: not the one above a tunnel or under a bridge, nor a parallel or a crossing one; who turned off before the line has not passed it */
export function createLines(M) {
  const o = {}; let w = null, left = 0, at = 0, lastC = null, lastT = -9;
  const place = (q, car) => { M.at(q.e, q.s, o); const x = o.x - car.x, z = o.z - car.z; return [x * q.dx + z * q.dz, Math.abs(z * q.dx - x * q.dz)]; }; // metres left to the line, metres aside from the middle of the street
  return {
    step(car, here, t) {
      let app = null, pass = null;
      if (here && !here.e.inner && Math.abs(here.side) < here.e.w / 2 + .8) {
        M.at(here.e, here.s, o); const al = o.dx * Math.sin(car.h) + o.dz * Math.cos(car.h), d = here.e.one ? 1 : al >= 0 ? 1 : -1, n = M.N[d > 0 ? here.e.b : here.e.a], j = n.c >= 0 ? M.C[n.c] : null;
        if (al * d > .5 && j && j.lit) { const q = j.app.find((v) => v.e === here.e && v.dir === d); if (q) app = { w: q, left: (q.s - here.s) * d }; }
      }
      if (w) { let [l, s] = place(w, car); if (app && app.w === w) { l = app.left; s = 0; } /* on that very street: along it, it may bend at the line */ if (left > .5 && l <= .5) { if (left < 14 && s < w.e.w / 2 + 1.5 && car.u > 2) pass = w; w = null; } else if (t - at > 6) w = null; else left = l; }
      if (app && app.left > .5) { if (app.w !== w) { w = app.w; left = app.left; } at = t; }
      if (pass) { if (pass.c === lastC && t - lastT < 5) pass = null; else { lastC = pass.c; lastT = t; } } // two ways that join at the lights have two lines: once is enough
      return { app, pass };
    }
  };
}

/** the anti-radar: the nearest camera ahead (every crossing with lights has one), how far it is, a beep that quickens as it nears */
export function createRadar({ M, el, snd, label, far = (d) => `${Math.round(d / 10) * 10} m` }) {
  const cams = M.C.filter((c) => c.lit).map((c) => ({ x: c.cx, z: c.cz, r: c.r || 12, c }));
  const R = { cam: null, d: 0, t: 0, beep: 0, over: false, shown: "",
    /** app: the stop line he is driving up to now ({ w, left }), when he is on its street; quiet: no sound (the siren is on, or a scene) */
    update(dt, car, kmh, lim, app, quiet) {
      if ((R.t -= dt) <= 0) { R.t = .25; R.find(car, app); }
      R.over = !!R.cam && kmh > lim + 10; const txt = R.cam ? `${label()} · ${far(Math.max(0, R.d))}` : "";
      if (txt !== R.shown) { R.shown = txt; el.hidden = !txt; el.querySelector("b").textContent = txt; } el.classList.toggle("over", R.over); el.classList.toggle("near", !!R.cam && R.d < 150);
      if (!R.cam || quiet || !snd.chirp) { R.beep = 0; return; }
      // a beep when a camera comes in sight, then quicker ones over the last 300 m; fast and high when he is over the limit
      const gap = R.over ? .32 : R.d < 300 ? .5 + R.d / 300 * 1.3 : 0; if (R.cam !== R.last) { R.last = R.cam; R.beep = gap || 9; snd.chirp(R.over ? 2 : 0); return; }
      if (gap && (R.beep -= dt) <= 0) { R.beep = gap; snd.chirp(R.over ? 2 : 1); } else if (!gap) R.beep = Math.min(R.beep, .5);
    },
    find(car, app) {
      if (app && app.w && app.w.c && app.w.c.lit && app.left > 0) { R.cam = app.w.c; R.d = app.left; return; }
      const s = Math.sin(car.h), c = Math.cos(car.h); let best = null, bd = 650;
      if (Math.abs(car.y || 0) < 2.6) for (const q of cams) { /* in a tunnel or on a bridge the cameras of the street above or below are not his */ const dx = q.x - car.x, dz = q.z - car.z; if (Math.abs(dx) > 650 || Math.abs(dz) > 650) continue; const f = dx * s + dz * c, sd = Math.abs(dx * c - dz * s); if (f < q.r + 4 || sd > 14 + f * .18) continue; const d = f - q.r; if (d < bd) { bd = d; best = q.c; } }
      R.cam = best; R.d = bd; if (!best) R.last = null;
    },
    /** cameras near him for the small map: the same plate as the sign on the road, red for the one he is coming to */
    dots(car, out, r = 420) { for (const q of cams) if (q.c !== R.cam && Math.abs(q.x - car.x) < r && Math.abs(q.z - car.z) < r) out.push({ x: q.x, z: q.z, cam: true }); if (R.cam) out.push({ x: R.cam.cx, z: R.cam.cz, cam: true, hot: true }); },
    reset() { R.cam = R.last = null; R.shown = ""; el.hidden = true; } };
  return R;
}
