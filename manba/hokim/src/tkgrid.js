// The street grid shared by the city, the traffic and the pedestrians. Metres; x runs east, z runs south.
export const NB = 7, P = 84, RW = 14, HW = RW / 2, CURB = .15;
export const X = i => (i - NB / 2) * P;
export const HALF = NB * P / 2;

// ---------- traffic lights: every crossing runs a 30 s cycle, neighbours offset by half ----------
// OVER holds crossings that an officer directs by hand: { axis: "x" | "z" | null (all stop) }
export const OVER = new Map();
const phase = (i, j, T) => ((T + ((i + j) % 2) * 15) % 30 + 30) % 30;
export function lightOf(i, j, axis, T){
  const o = OVER.get(i + "," + j); if(o) return o.axis === axis ? "g" : "r";
  const tt = phase(i, j, T);
  if(axis === "z") return tt < 13 ? "g" : tt < 15 ? "y" : "r";
  return tt < 15 ? "r" : tt < 28 ? "g" : "y";
}
// seconds of green left for traffic on an axis (0 when not green)
export function greenLeft(i, j, axis, T){
  if(OVER.has(i + "," + j)) return 0;
  const tt = phase(i, j, T);
  if(axis === "z") return tt < 13 ? 13 - tt : 0;
  return tt >= 15 && tt < 28 ? 28 - tt : 0;
}
