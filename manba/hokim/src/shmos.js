// Suyaklarni moslash. Har bir model boshqacha holatda yasalgan: birining qoʻli 10 gradus, boshqasiniki 30 gradus ochiq, kafti oldinga yoki songa qaragan, tovoni tashqariga burilgan.
// Bir modelda yozilgan harakatning burchaklari boshqasiga oʻzicha koʻchirilsa, yelka, tizza va oyoqlar 20–40 gradusga qiyshayadi. Shuning uchun har model uchun «tik turish» holati (K) topiladi:
// qoʻllar yonda, kaftlar songa qaragan, oyoqlar tik, tovonlar yerda. Harakat shu holatdan burilish sifatida oʻtkaziladi.
import * as THREE from "three";
const V = THREE.Vector3, Q = THREE.Quaternion, DOWN = new V(0, -1, 0), AX = new V(1, 0, 0), AY = new V(0, 1, 0), AZ = new V(0, 0, 1), rad = Math.PI / 180;
const turn = (ax, a) => new Q().setFromAxisAngle(ax, a), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
/** the longest direction of points in a plane (2D), as an angle */
const longest = (p) => { let n = p.length, a = 0, b = 0, xx = 0, xy = 0, yy = 0; for (const [x, y] of p) { a += x; b += y; } a /= n; b /= n; for (const [x, y] of p) { xx += (x - a) ** 2; xy += (x - a) * (y - b); yy += (y - b) ** 2; } return .5 * Math.atan2(2 * xy, xx - yy); };

/** the neutral stand of one model: K = world turn of every joint, soles = what touches the ground, leg = height of the hip joints */
export function neutral(m, names, par) {
  if (m.neutral) return m.neutral; const J = Object.fromEntries(names.map((n, i) => [n, i])), nb = names.length, W = [], X = [];
  for (let j = 0; j < nb; j++) { const r = m.rest[j]; if (par[j] < 0) { W.push(r.q.clone()); X.push(r.t.clone()); } else { W.push(W[par[j]].clone().multiply(r.q)); X.push(r.t.clone().applyQuaternion(W[par[j]]).add(X[par[j]])); } }
  const g = m.geo.attributes, P = g.position, aJ = g.aJ, aW = g.aW, N = P.count, w = (i, L) => { let s = 0; for (let c = 0; c < 3; c++) if (L.includes(aJ.getComponent(i, c))) s += aW.getComponent(i, c); return s; }, K = W.map((q) => q.clone()), K0 = W.map((q) => q.clone()), soles = [];
  const armJ = ["Left", "Right"].flatMap((s) => [J[s + "Arm"], J[s + "ForeArm"], J[s + "Hand"]]), arm = new Float32Array(N); for (let i = 0; i < N; i++) arm[i] = w(i, armJ);
  for (const [s, k] of [["Left", 1], ["Right", -1]]) {
    const A = J[s + "Arm"], F = J[s + "ForeArm"], H = J[s + "Hand"], a = X[A], b = X[F], c = X[H], l1 = a.distanceTo(b), l2 = b.distanceTo(c), L = l1 + l2;
    // the hand: where the fingers point and how far the palm is turned (0 = to the thigh, 90 = forward)
    const hand = []; for (let i = 0; i < N; i++) if (w(i, [H]) > .5) hand.push(new V().fromBufferAttribute(P, i).sub(c)); hand.sort((p, q) => q.lengthSq() - p.lengthSq()); const f = new V(); for (let i = 0; i < Math.max(4, hand.length / 5 | 0); i++) f.add(hand[i]); f.normalize();
    const dn = new Q().setFromUnitVectors(f, DOWN), len = Math.max(...hand.map((p) => p.dot(f))), fl = hand.filter((p) => p.dot(f) > .15 * len).map((p) => { const q = p.clone().applyQuaternion(dn); return [q.z, q.x * k]; }); let pa = longest(fl); while (pa < -60 * rad) pa += Math.PI; while (pa > 120 * rad) pa -= Math.PI; const tw = k * (-12 * rad - pa);
    // how far the arm must hang from the side: half width of the body at the elbow and at the hand
    const side = (y0, y1) => { const q = []; for (let i = 0; i < N; i++) { const y = P.getY(i); if (y < y0 || y > y1 || arm[i] > .25 || Math.abs(P.getZ(i) - a.z) > .12) continue; q.push(k * P.getX(i)); } q.sort((p, r) => p - r); return q.length ? q[Math.min(q.length - 1, q.length * .97 | 0)] : 0; };
    const r1 = .05 * m.h / 1.72, x0 = k * a.x, at = (t) => side(a.y - t * L - .035, a.y - t * L + .035); let u1 = 7 * rad; for (const t of [.42, .5, .58]) u1 = Math.max(u1, Math.asin(clamp((at(t) + r1 - x0) / (t * L), -1, .5))); u1 = Math.min(u1, 21 * rad); const xe = x0 + l1 * Math.sin(u1); let u2 = 1.5 * rad; for (const t of [.72, .84, .95, 1.05]) u2 = Math.max(u2, Math.asin(clamp((at(t) + r1 * .72 - xe) / (t * L - l1 * Math.cos(u1)), -1, .5))); u2 = Math.min(u2, u1);
    const da = b.clone().sub(a).normalize(), df = c.clone().sub(b).normalize();
    const qa = new Q().setFromUnitVectors(da, DOWN), qf = new Q().setFromUnitVectors(df, DOWN); K0[A] = turn(AZ, k * u1).multiply(qa).multiply(W[A]); K0[F] = turn(AZ, k * u2).multiply(qf).multiply(W[F]); K0[H] = turn(AZ, k * u2).multiply(dn).multiply(W[H]);
    K[A] = turn(AZ, k * u1).multiply(turn(AY, tw * .2)).multiply(new Q().setFromUnitVectors(da, DOWN)).multiply(W[A]); K[F] = turn(AZ, k * u2).multiply(turn(AY, tw * .62)).multiply(new Q().setFromUnitVectors(df, DOWN)).multiply(W[F]); K[H] = turn(AZ, k * u2).multiply(turn(AY, tw)).multiply(dn).multiply(W[H]);
    // the leg: upright, the ankle right under the hip, the foot straight ahead
    const U = J[s + "UpLeg"], G = J[s + "Leg"], O = J[s + "Foot"], T = J[s + "ToeBase"], up = new Q().setFromUnitVectors(X[O].clone().sub(X[U]).normalize(), DOWN); K[U] = up.clone().multiply(W[U]); K[G] = up.clone().multiply(W[G]); K0[U] = K[U].clone(); K0[G] = K[G].clone();
    const foot = []; for (let i = 0; i < N; i++) if (P.getY(i) < .07 && w(i, [O, T]) > .6) foot.push([P.getZ(i), k * P.getX(i)]); let ya = longest(foot); if (ya > Math.PI / 2) ya -= Math.PI; if (ya < -Math.PI / 2) ya += Math.PI; ya = clamp(ya, -10 * rad, 30 * rad); const fw = turn(AY, -k * ya); K[O] = fw.clone().multiply(W[O]); K[T] = fw.clone().multiply(W[T]); K0[O] = K[O].clone(); K0[T] = K[T].clone();
    const cx = foot.reduce((q, p) => q + p[1], 0) / foot.length * k, cz = foot.reduce((q, p) => q + p[0], 0) / foot.length, al = foot.map((p) => (p[0] - cz) * Math.cos(ya) + (p[1] - k * cx) * Math.sin(ya)), lo = Math.min(...al) + .012, hi = Math.max(...al) - .012, pt = (d) => new V(cx + k * Math.sin(ya) * d, 0, cz + Math.cos(ya) * d), iO = W[O].clone().invert(), iT = W[T].clone().invert(), bd = lo + (hi - lo) * .68;
    for (const [d, j, q] of [[lo, O, iO], [bd, O, iO], [hi, T, iT]]) soles.push({ j, p: pt(d).sub(X[j]).applyQuaternion(q), side: s, ball: d === bd });
  }
  return m.neutral = { K, K0, W, X, soles, leg: (X[J.LeftUpLeg].y + X[J.RightUpLeg].y) / 2 };
}

const worldOf = (q, f, par) => { const w = [], l = new Q(), nb = par.length; for (let j = 0; j < nb; j++) { l.fromArray(q, (f * nb + j) * 4).normalize(); w.push(par[j] < 0 ? l.clone() : w[par[j]].clone().multiply(l)); } return w; };
const write = (w, q, f, par) => { const l = new Q(), nb = par.length; for (let j = 0; j < nb; j++) (par[j] < 0 ? l.copy(w[j]) : l.copy(w[par[j]]).invert().multiply(w[j])).normalize().toArray(q, (f * nb + j) * 4); };
/**
 * A clip recorded on one of the models (N: its neutral stand) written as turns from the neutral stand. The collarbones of these recordings stay raised all the time, which makes the shoulders look hunched:
 * only their movement about the usual place is kept
 */
export function tidy(k, name, N, par, J) {
  const nb = par.length, n = k.n, iR = N.K0.map((q) => q.clone().invert()), W = [], q = new Float32Array(n * nb * 4), hp = new Float32Array(n * 3), S = J.Spine;
  for (let f = 0; f < n; f++) W.push(worldOf(k.q, f, par).map((w, j) => w.multiply(iR[j])));
  for (const [s, g] of [["Left", 1], ["Right", -1]]) { const j = J[s + "Shoulder"], C = W.map((w) => w[S].clone().invert().multiply(w[j])), i = (name === "yelka" ? C[0].clone() : middle(C)).invert(), d = turn(AZ, -g * 1.5 * rad); W.forEach((w, f) => w[j].copy(w[S]).multiply(d).multiply(power(i.clone().multiply(C[f]), .75))); }
  for (let f = 0; f < n; f++) { write(W[f], q, f, par); for (let c = 0; c < 3; c++) hp[f * 3 + c] = k.hp[f * 3 + c] / N.leg; }
  return { name, n, fps: k.fps, hy: 1, kan: 1, g: k.g, q, hp };
}
/** speaking and showing something with the hands while standing: the feet and the hips stay as in the quiet stand st, the body turns about its own middle position */
export function planted(k, st, par, J, w = .75) {
  const nb = par.length, n = k.n, B = worldOf(st.q, Math.floor(st.n * .3), par), q = new Float32Array(n * nb * 4), hp = new Float32Array(n * 3), W = [], f0 = Math.floor(st.n * .3), TR = [J.Spine02, J.Spine01, J.Spine], HD = [J.neck, J.Head, J.head_end, J.headfront]; for (let f = 0; f < n; f++) W.push(worldOf(k.q, f, par));
  const M = W[0].map((_, j) => middle(W.map((x) => x[j])).invert());
  for (let f = 0; f < n; f++) { const o = B.map((x) => x.clone()), x = W[f], back = x[J.Spine].clone().invert(); for (const j of [...TR, ...HD]) o[j].multiply(power(M[j].clone().multiply(x[j]), HD.includes(j) ? .8 : w)); for (let j = J.LeftShoulder; j <= J.RightHand; j++) o[j].copy(o[J.Spine]).multiply(back).multiply(x[j]); write(o, q, f, par); for (let c = 0; c < 3; c++) hp[f * 3 + c] = st.hp[f0 * 3 + c]; }
  return { ...k, q, hp, g: 1 };
}

/** how long the steps are at each speed, compared with the recorded walk */
export const STEPS = [.60, .70, .81, .92, 1.04, 1.17, 1.32];
const power = (q, a) => { if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); const s = Math.hypot(q.x, q.y, q.z); if (s < 1e-6) return q; const h = Math.atan2(s, q.w) * a, k = Math.sin(h) / s; return q.set(q.x * k, q.y * k, q.z * k, Math.cos(h)); };
const middle = (L) => { const m = new Q(0, 0, 0, 0), f = L[0]; for (const q of L) { const s = q.dot(f) < 0 ? -1 : 1; m.x += q.x * s; m.y += q.y * s; m.z += q.z * s; m.w += q.w * s; } return m.normalize(); };
const L1 = .50, L2 = .41, AN = .09, HX = .085, FLAT = [-.07, .13, .21]; // a leg of length 1: thigh, shin, height of the ankle; half the distance of the hip joints; heel, ball and toes from the ankle
const yawOf = (d) => { const z = AZ.clone().applyQuaternion(d); return turn(AY, Math.atan2(z.x, z.z)); };
/** heel, ball and tip of the toes seen from the ankle, for a foot turned by o and toes turned by b */
const solesOf = (o, b) => { const m = new V(0, -AN, FLAT[1]).applyQuaternion(o); return [new V(0, -AN, FLAT[0]).applyQuaternion(o), m, new V(0, 0, FLAT[2] - FLAT[1]).applyQuaternion(b).add(m)]; };
/** which part of the sole carries (weights by height), and the place of the ankle if the foot stood flat on the same spot: while the foot stands, that place does not move */
const spotOf = (ank, so, y) => { const lo = Math.min(so[0].y, so[1].y, so[2].y), w = so.map((v) => Math.exp(-(v.y - lo) / .006)), k = w[0] + w[1] + w[2], at = new V(); so.forEach((v, i) => { w[i] /= k; at.addScaledVector(v, w[i]).addScaledVector(new V(0, 0, FLAT[i]).applyQuaternion(y), -w[i]); }); at.add(ank); at.y = ank.y + lo; return { w, at }; };
/**
 * The same walk at several speeds. People who walk slower take shorter steps and fewer of them; both change alike, so the number of steps grows with the length of a step.
 * The path of the foot is made shorter, it is still lifted, and the knee follows from it. speed: how many leg lengths a second the ground moves back under the standing foot
 */
export function levels(clips, name, c, par, J) {
  const nb = par.length, n = c.n, W = [], S2 = ["Left", "Right"];
  for (let f = 0; f < n; f++) W.push(worldOf(c.q, f, par));
  const M = par.map((_, j) => middle(W.map((w) => w[j]))), iM = M.map((q) => q.clone().invert()), LEG = S2.flatMap((s) => ["UpLeg", "Leg", "Foot", "ToeBase"].map((x) => J[s + x])), ARM = ["Arm", "ForeArm", "Hand"].flatMap((x) => S2.map((s) => J[s + x]));
  // the recorded walk: the spot of each foot seen from the hips, how high the hips are, how high each foot is lifted
  const R = W.map((w, f) => { const e = S2.map((s, k) => { const p = new V(k ? -HX : HX, 0, 0).applyQuaternion(w[0]).add(new V(0, -L1, 0).applyQuaternion(w[J[s + "UpLeg"]])).add(new V(0, -L2, 0).applyQuaternion(w[J[s + "Leg"]])); p.x += c.hp[f * 3]; p.z += c.hp[f * 3 + 2]; return spotOf(p, solesOf(w[J[s + "Foot"]], w[J[s + "ToeBase"]]), yawOf(w[J[s + "Foot"]])); }), H = -Math.min(e[0].at.y, e[1].at.y); return { e, H, up: e.map((q) => q.at.y + H) }; });
  const v1 = c.speed, top = .995;
  STEPS.forEach((a, i) => {
    const q = new Float32Array(n * nb * 4), hp = new Float32Array(c.hp.length), tilt = turn(AX, (a - 1) * 5 * rad);
    for (let f = 0; f < n; f++) {
      const r = R[f], w = W[f].map((d, j) => { if (LEG.includes(j)) return d.clone(); const e = M[j].clone().multiply(power(iM[j].clone().multiply(d), ARM.includes(j) ? a ** 1.35 : a)); return j ? e.premultiply(tilt) : e; });
      for (const s of S2) for (const x of ["Foot", "ToeBase"]) { const d = w[J[s + x]], y = yawOf(d); w[J[s + x]] = y.clone().multiply(power(y.clone().invert().multiply(d), a)); }
      // steps a times as long, the foot lifted a little less: the ankles seen from the hip joints
      let H = top - (top - r.H) * a * a; const to = S2.map((s, k) => {
        const { w: e, at } = r.e[k], y = yawOf(w[J[s + "Foot"]]), so = solesOf(w[J[s + "Foot"]], w[J[s + "ToeBase"]]), p = new V(at.x, r.up[k] * (.45 + .55 * a) - Math.min(so[0].y, so[1].y, so[2].y), at.z * a); so.forEach((v, i) => { const q = new V(0, 0, FLAT[i]).applyQuaternion(y); p.x += e[i] * (q.x - v.x); p.z += e[i] * (q.z - v.z); });
        p.sub(new V(k ? -HX : HX, 0, 0).applyQuaternion(w[0])); p.x -= c.hp[f * 3]; H = Math.min(H, p.y + Math.sqrt(Math.max(.01, (.998 * (L1 + L2)) ** 2 - p.x * p.x - p.z * p.z))); return p;
      });
      S2.forEach((s, k) => {
        const d = to[k]; d.y -= H; const D = clamp(d.length(), .3, .9988 * (L1 + L2)), u = d.clone().normalize(), t = W[f][J[s + "UpLeg"]], g = W[f][J[s + "Leg"]], fw = AZ.clone().applyQuaternion(t); fw.addScaledVector(u, -fw.dot(u)).normalize();
        const x = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - x * x)), kn = u.clone().multiplyScalar(x).addScaledVector(fw, h), sh = u.clone().multiplyScalar(D).sub(kn);
        for (const [j, o, v] of [[J[s + "UpLeg"], t, kn], [J[s + "Leg"], g, sh]]) w[j] = new Q().setFromUnitVectors(DOWN.clone().applyQuaternion(o), v.normalize()).multiply(o);
      });
      write(w, q, f, par); hp[f * 3] = c.hp[f * 3]; hp[f * 3 + 1] = H - 1; hp[f * 3 + 2] = 0;
    }
    clips[name + ":" + i] = { ...c, name: name + ":" + i, q, hp, walk: 1, fps: c.fps * a, speed: v1 * a * a };
  });
}

/**
 * Carries a clip (turns from the neutral stand) to a body. Returns the local turns of all joints and the place of the hips for every frame.
 * The legs are solved anew: the heel, the ball and the toes come exactly where they are in the clip (measured in leg lengths), whatever the proportions of this body are, and the lowest sole stands on the ground
 */
export function carry(k, m, N, par, J, ground) {
  const nb = par.length, n = k.n, q = new Float32Array(n * nb * 4), hip = new Float32Array(n * 3), rest = m.rest, y0 = rest[0].t.y, low = new Float32Array(n), S2 = ["Left", "Right"];
  const legs = S2.map((s, i) => { const u = J[s + "UpLeg"], g = J[s + "Leg"], o = J[s + "Foot"], b = J[s + "ToeBase"], so = N.soles.filter((x) => x.side === s), h0 = rest[u].t.clone().applyQuaternion(N.K[0]); const heel = so[0].p, ball = so[1].p, tip = so[2].p, ft = N.K[o], flat = [heel.clone().applyQuaternion(ft), ball.clone().applyQuaternion(ft), tip.clone().applyQuaternion(N.K[b]).add(rest[b].t.clone().applyQuaternion(ft))]; return { u, g, o, b, h0, k: i ? -1 : 1, heel, ball, tip, flat }; }), r = N.leg, w0 = new V();
  for (let f = 0; f < n; f++) {
    const D = worldOf(k.q, f, par), w = D.map((d, j) => d.clone().multiply(N.K[j])); w0.set(k.hp[f * 3] * r, y0 + k.hp[f * 3 + 1] * r, k.hp[f * 3 + 2] * r); let lo = 9;
    if (ground) {
      const feet = legs.map((l) => {
        const ank = new V(l.k * HX, 0, 0).applyQuaternion(D[0]).add(new V(0, -L1, 0).applyQuaternion(D[l.u])).add(new V(0, -L2, 0).applyQuaternion(D[l.g])), y = yawOf(D[l.o]), so = solesOf(D[l.o], D[l.b]), { w: e, at } = spotOf(ank, so, y), lift = so.map((v) => (v.y + ank.y) * r);
        const t = [l.heel.clone().applyQuaternion(w[l.o]), l.ball.clone().applyQuaternion(w[l.o]), l.tip.clone().applyQuaternion(w[l.b]).add(rest[l.b].t.clone().applyQuaternion(w[l.o]))], to = new V(at.x * r, 0, at.z * r); t.forEach((v, i) => { const q = l.flat[i].clone().applyQuaternion(y); to.x += e[i] * (q.x - v.x); to.z += e[i] * (q.z - v.z); to.y += e[i] * (lift[i] - v.y); });
        const hj = rest[l.u].t.clone().applyQuaternion(w[0]); to.x -= hj.x; to.y -= hj.y - l.h0.y; to.z -= hj.z - l.h0.z; return { l, to, t, hj };
      });
      for (const { l, to, t, hj } of feet) {
        // the knee opens or closes until the ankle is as far as it has to be, then the whole leg turns to it
        const a = rest[l.g].t.clone().applyQuaternion(w[l.u]), b = rest[l.o].t.clone().applyQuaternion(w[l.g]), ax = AX.clone().applyQuaternion(D[l.u]), al = a.dot(ax), bl = b.dot(ax), ap = a.clone().addScaledVector(ax, -al), bp = b.clone().addScaledVector(ax, -bl), A = ap.dot(bp), B = ax.dot(bp.clone().cross(ap)), C = (to.lengthSq() - a.lengthSq() - b.lengthSq()) / 2 - al * bl, h = Math.hypot(A, B), R = turn(ax, wrapA(Math.atan2(B, A) + Math.acos(clamp(C / h, -1, 1)))); // the knee only bends forwards
        w[l.g].premultiply(R); b.applyQuaternion(R); const at = a.add(b), Z = new Q().setFromUnitVectors(at.clone().normalize(), to.clone().normalize()); w[l.u].premultiply(Z); w[l.g].premultiply(Z); at.applyQuaternion(Z); for (const v of t) lo = Math.min(lo, hj.y + at.y + v.y);
      }
    }
    low[f] = lo; write(w, q, f, par); w0.toArray(hip, f * 3);
  }
  if (ground === 2) { let m2 = 9; for (let f = 0; f < n; f++) m2 = Math.min(m2, hip[f * 3 + 1] + low[f]); for (let f = 0; f < n; f++) hip[f * 3 + 1] -= m2; } else if (ground) for (let f = 0; f < n; f++) hip[f * 3 + 1] = -low[f];
  return { q, hip };
}
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
