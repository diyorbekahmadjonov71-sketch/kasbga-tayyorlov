// Toshkentning taniqli joylari shahar-obida.js da (src/obida): bu yerda ular shaharga ulanadi, haykal qo'yiladi. Ayrim binolarning asosi OSM'da qismlari bilan ikki marta berilgan: ustki asoslari chizilmaydi (shtashqi.json).
import * as THREE from "three";
import { WX } from "./shobhavo.js";
import OUT from "./shtashqi.json"; // outlines whose own parts are drawn anyway: [x, z, area]

/** the famous places built in detail: a file of its own, shahar-obida.js (src/obida) */
const OBIDA = () => (typeof window === "undefined" ? null : window.ShObida);
/** before anything is built: which buildings look different, which are only outlines. A building is named by the middle of its outline and its area (M.build) */
export function prepareJoy(M) { const B = M.B; B.hid = new Uint8Array(B.n); const hide = (...l) => l.forEach((i) => { B.hid[i] = 1; }); for (const c of OUT) hide(...M.build(...c)); if (OBIDA()) OBIDA().prepare(M, hide); }
/** the middle of the Amir Temur square: the horseman stands here */
export const SQUARE = { x: 1487, z: 1479 };
export function createJoy(S, hi) { S.pedestal = { x: SQUARE.x, y: 4.62, z: SQUARE.z, h: 1.2 }; S.joy = []; const ob = OBIDA() ? OBIDA().create({ THREE, S, WX, hi }) : null; S.joyLook = (x, z, t = 0) => { if (ob) ob.look(x, z, t); for (const m of S.joy) m.visible = (m.position.x - x) ** 2 + (m.position.z - z) ** 2 < m.userData.r ** 2; }; }
/** the horseman on the pedestal; his model comes with the later files */
export function addStatue(S, st, hi) { const m = new THREE.Mesh(st.geo, hi ? new THREE.MeshStandardMaterial({ map: st.map, roughness: .5, metalness: .25, envMapIntensity: .9 }) : new THREE.MeshLambertMaterial({ map: st.map })), P = S.pedestal; m.position.set(P.x, P.y, P.z); m.rotation.y = P.h; m.scale.setScalar(1.3); m.castShadow = true; m.userData.r = 260; m.updateMatrix(); m.matrixAutoUpdate = false; st.geo.computeBoundingSphere(); S.scene.add(m); S.joy.push(m); }
/** trees and small things keep away from these places (before the tiles are built) */
export function blockJoy(S) { S.block(SQUARE.x, SQUARE.z, 15); }
