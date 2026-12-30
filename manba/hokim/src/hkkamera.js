// Hokim piyoda bo'lganda (joydagi suhbat, bekatgacha yurish) kamera odamlarni uy, devor yoki daraxt to'sib qo'ymaydigan tomondan ko'rsatadi.
// Atrofdagi uchburchaklar bir marta, bir necha kadrga bo'lib yig'iladi (qotmaslik uchun), keyin tomonlar shu kichik ro'yxatda tekshiriladi.
// Sinovi: test/hokim/kamera.py (hamma joy va darvozalar).
import * as THREE from "three";

// qayerdan qarash mumkin (odamga nisbatan): birinchisi odatiysi, u ochiq bo'lsa, hech narsa o'zgarmaydi
export const EYES = [[.55, 1.35, 1.55], [-.55, 1.35, 1.55], [1.55, 1.35, .55], [-1.55, 1.35, .55], [1.55, 1.35, -.55], [-1.55, 1.35, -.55], [.55, 1.35, -1.55], [-.55, 1.35, -1.55],
  [.4, 1.9, 1], [-.4, 1.9, 1], [1, 1.9, -.4], [-1, 1.9, -.4], [.4, 1.9, -1], [-.4, 1.9, -1], [.1, 2.3, .45]];
const HEAD = .42, FEET = .12;

// roots(): qo'zg'almas narsalar turgan guruhlar (shahar va qarorlar bilan qurilgan binolar)
export function createEye(roots){
  let job = null, cur = EYES[0], at = null; // at: { x, z, k } tekshirilgan joy
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), m = new THREE.Matrix4(), one = new THREE.Matrix4();
  const shown = o => { for(let q = o; q; q = q.parent) if(!q.visible) return false; return true; };
  const solid = q => !(q.transparent && q.opacity < .7);
  // x, z atrofidagi (r) yer ustidagi uchburchaklar
  function* near(x, z, r, out){
    const still = []; for(const q of roots()) q.traverse(o => { if(o.isMesh && [].concat(o.material).some(solid)) still.push(o); });
    let n = 0;
    for(const o of still){
      if(!shown(o)) continue;
      const g = o.geometry, P = g.attributes.position, I = g.index, T = I ? I.count : P.count; if(!g.boundingSphere) g.computeBoundingSphere();
      const B = g.boundingSphere, many = o.isInstancedMesh ? o.count : 1;
      for(let i = 0; i < many; i++){
        if(o.isInstancedMesh){ o.getMatrixAt(i, m); m.premultiply(o.matrixWorld); } else m.copy(o.matrixWorld);
        a.copy(B.center).applyMatrix4(m); const R = B.radius * m.getMaxScaleOnAxis(); if((++n & 255) === 0) yield;
        if(Math.abs(a.x - x) > r + R || Math.abs(a.z - z) > r + R || a.y + R < FEET) continue;
        const plain = m.equals(one);
        for(let k = 0; k < T; k += 3){
          if((++n & 1023) === 0) yield;
          a.fromBufferAttribute(P, I ? I.getX(k) : k); b.fromBufferAttribute(P, I ? I.getX(k + 1) : k + 1); c.fromBufferAttribute(P, I ? I.getX(k + 2) : k + 2);
          if(!plain){ a.applyMatrix4(m); b.applyMatrix4(m); c.applyMatrix4(m); }
          if(Math.max(a.y, b.y, c.y) < FEET || Math.min(a.x, b.x, c.x) > x + r || Math.max(a.x, b.x, c.x) < x - r || Math.min(a.z, b.z, c.z) > z + r || Math.max(a.z, b.z, c.z) < z - r) continue;
          out.push(a.x, a.y, a.z, b.x - a.x, b.y - a.y, b.z - a.z, c.x - a.x, c.y - a.y, c.z - a.z);
        }
      }
    }
  }
  // o nuqtadan p nuqtagacha hech narsa to'smaydimi
  function clear(t, ox, oy, oz, px, py, pz){
    const L = Math.hypot(px - ox, py - oy, pz - oz), dx = (px - ox) / L, dy = (py - oy) / L, dz = (pz - oz) / L, far = L - .1;
    for(let i = 0; i < t.length; i += 9){
      const e1x = t[i + 3], e1y = t[i + 4], e1z = t[i + 5], e2x = t[i + 6], e2y = t[i + 7], e2z = t[i + 8];
      const hx = dy * e2z - dz * e2y, hy = dz * e2x - dx * e2z, hz = dx * e2y - dy * e2x, det = e1x * hx + e1y * hy + e1z * hz; if(Math.abs(det) < 1e-9) continue;
      const sx = ox - t[i], sy = oy - t[i + 1], sz = oz - t[i + 2], u = (sx * hx + sy * hy + sz * hz) / det; if(u < 0 || u > 1) continue;
      const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x, v = (dx * qx + dy * qy + dz * qz) / det; if(v < 0 || u + v > 1) continue;
      const d = (e2x * qx + e2y * qy + e2z * qz) / det; if(d > .02 && d < far) return false;
    }
    return true;
  }
  // baho: boshlar ko'rinishi eng muhim, keyin oyoqlar, keyin ekranning ochiq qismi (odamlar yonidagi sakkizta nuqta); odatiy tomonga ozgina ustunlik
  function rate(t, e, x, z, k, who){
    const ox = x + e[0] * k, oy = e[1] * k, oz = z + e[2] * k, see = (px, py, pz) => clear(t, ox, oy, oz, px, py, pz);
    let s = (see(x, HEAD, z) ? 3 : 0) + (see(x, FEET, z) ? 1 : 0); if(who) s += (see(who[0], HEAD, who[1]) ? 3 : 0) + (see(who[0], FEET, who[1]) ? 1 : 0);
    const L = Math.hypot(e[0], e[2]), rx = e[2] / L, rz = -e[0] / L; // ekranning o'ng tomoni
    for(const w of [-.9, -.45, .45, .9]) for(const h of [.15, .6]) if(see(x + rx * w * k, h, z + rz * w * k)) s += .5;
    return e === EYES[0] ? s + 1.2 : s;
  }
  function choose(t, x, z, k, who){
    let best = EYES[0], bs = -1; for(const e of EYES){ const s = rate(t, e, x, z, k, who); if(s > bs + .01){ bs = s; best = e; } } return best;
  }
  return {
    // har kadrda: odam joyi, suhbatdoshi ([x, z] yoki null), ekran masshtabi; kameraning o'rnini qaytaradi
    at(x, z, who, k, dt){
      const moved = p => !p || Math.hypot(p.x - x, p.z - z) > .7 || p.k !== k || !!p.who !== !!who;
      if(job ? moved(job) : moved(at)){ const out = []; job = { x, z, k, who, out, it: near(x, z, 1.75 * k, out) }; }
      if(job){
        const t0 = performance.now(), ms = Math.max(2, Math.min(10, dt * 120));
        for(;;){ if(job.it.next().done){ cur = choose(job.out, job.x, job.z, k, who); at = { x: job.x, z: job.z, k, who }; job = null; break; } if(performance.now() - t0 > ms) break; }
      }
      return cur;
    },
    reset(){ job = null; at = null; cur = EYES[0]; },
    // sinov uchun: joyni birdaniga tekshiradi
    test(x, z, who, k){ const out = []; for(const _ of near(x, z, 1.75 * k, out)); const e = choose(out, x, z, k, who), f = q => +(rate(out, q, x, z, k, who) - (q === EYES[0] ? 1.2 : 0)).toFixed(1); return { i: EYES.indexOf(e), odatiy: f(EYES[0]), tanlangan: f(e), n: out.length / 9 }; }
  };
}
