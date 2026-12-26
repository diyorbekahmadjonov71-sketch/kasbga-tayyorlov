// O'yin yopilganda uning chizuvchisi (WebGL) xotiradan to'liq chiqishi uchun. three.js har bir shakl, material va rasmga «dispose» tinglovchisini
// qo'yadi; o'yindan o'yinga saqlanadiganlar (modul darajasidagi keshlar, three'ning Sprite shakli) shu tinglovchi orqali yopilgan o'yinni ushlab qolardi:
// har ochib-yopishda 7–33 MB ish xotirasi va o'nlab MB rasm. letGo(kesh, ...) ularni bo'shatadi, keyingi o'yinda videoxotiraga qayta yuklanadi.
import * as THREE from "three";
const drop = (v, seen) => {
  if (!v || typeof v !== "object" || seen.has(v) || ArrayBuffer.isView(v)) return; seen.add(v);
  if (v.isBufferGeometry || v.isTexture) { v.dispose(); return; }
  if (v.isMaterial) { for (const k in v) if (v[k] && v[k].isTexture) drop(v[k], seen); for (const k in v.uniforms || {}) { const u = v.uniforms[k] && v.uniforms[k].value; if (u && u.isTexture) drop(u, seen); } v.dispose(); return; }
  if (v.isObject3D) { v.traverse((o) => { drop(o.geometry, seen); for (const m of [].concat(o.material || [])) drop(m, seen); }); return; }
  if (v instanceof Map || v instanceof Set || Array.isArray(v)) { v.forEach((x) => drop(x, seen)); return; }
  if (Object.getPrototypeOf(v) === Object.prototype) for (const k in v) drop(v[k], seen);
};
export function letGo(...kept) { const seen = new Set(); drop(new THREE.Sprite().geometry, seen); for (const v of kept) drop(v, seen); }
