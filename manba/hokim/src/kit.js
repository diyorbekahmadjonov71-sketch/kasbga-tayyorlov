// Shared 3D helpers of the rooms (office, home, ministry): materials, batching of static geometry, text textures.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export { THREE };

// ---------- materials ----------
const matCache = new Map();
export function mat(color, o = {}){
  const key = color + JSON.stringify(o);
  if(matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, roughness: o.r ?? .85, metalness: o.m ?? 0, emissive: o.e || "#000000", emissiveIntensity: o.ei ?? 1, transparent: !!o.op, opacity: o.op ?? 1, flatShading: !!o.flat });
  matCache.set(key, m);
  return m;
}

// ---------- geometry helpers ----------
const rbCache = new Map();
export function rbox(w, h, d, r = .04){
  const k = [w, h, d, r].join(",");
  if(!rbCache.has(k)) rbCache.set(k, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)));
  return rbCache.get(k);
}
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, s = 12) => new THREE.CylinderGeometry(rt, rb, h, s);
export const sph = (r, ws = 12, hs = 10, ...a) => new THREE.SphereGeometry(r, ws, hs, ...a);
export const cone = (r, h, s = 8) => new THREE.ConeGeometry(r, h, s);

// ---------- static batcher: merges transformed geometry per material ----------
export class Batcher {
  constructor(){ this.groups = new Map(); }
  add(geo, material, x = 0, y = 0, z = 0, ry = 0, sx = 1, sy = 1, sz = 1){
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(sx, sy, sz));
    this.addM(geo, material, m);
  }
  addM(geo, material, matrix){
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(matrix);
    for(const a of Object.keys(g.attributes)) if(!["position", "normal", "uv"].includes(a)) g.deleteAttribute(a);
    if(!g.attributes.uv){ g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); }
    if(!this.groups.has(material)) this.groups.set(material, []);
    this.groups.get(material).push(g);
  }
  build(parent, { cast = true, receive = true } = {}){
    const meshes = [];
    for(const [material, list] of this.groups){
      const merged = mergeGeometries(list, false);
      if(!merged) continue;
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = cast; mesh.receiveShadow = receive;
      parent.add(mesh); meshes.push(mesh);
      list.forEach(g => g.dispose());
    }
    this.groups.clear();
    return meshes;
  }
}

// ---------- canvas text textures ----------
export function textTex(lines, o = {}){
  const W = o.w || 512, H = o.h || 160;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d");
  x.fillStyle = o.bg || "#ffffff"; x.fillRect(0, 0, W, H);
  if(o.border){ x.strokeStyle = o.border; x.lineWidth = 12; x.strokeRect(6, 6, W - 12, H - 12); }
  x.fillStyle = o.fg || "#10242a"; x.textAlign = "center"; x.textBaseline = "middle";
  const arr = Array.isArray(lines) ? lines : [lines];
  let fs = o.fs || Math.floor(H / (arr.length + .4) * .78);
  x.font = `800 ${fs}px Rubik, Inter, sans-serif`;
  const maxw = Math.max(...arr.map(l => x.measureText(l).width));
  if(maxw > W * .9){ fs = Math.floor(fs * W * .9 / maxw); x.font = `800 ${fs}px Rubik, Inter, sans-serif`; }
  arr.forEach((l, i) => x.fillText(l, W / 2, H / 2 + (i - (arr.length - 1) / 2) * fs * 1.12));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
export function stripeTex(c1, c2, n = 8, vertical = false){
  const c = document.createElement("canvas"); c.width = 64; c.height = 64;
  const x = c.getContext("2d");
  for(let i = 0; i < n; i++){ x.fillStyle = i % 2 ? c2 : c1; if(vertical) x.fillRect(i * 64 / n, 0, 64 / n + 1, 64); else x.fillRect(0, i * 64 / n, 64, 64 / n + 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter;
  return t;
}
export function flagTex(){
  const c = document.createElement("canvas"); c.width = 240; c.height = 120;
  const x = c.getContext("2d");
  x.fillStyle = "#1eb5e8"; x.fillRect(0, 0, 240, 40);
  x.fillStyle = "#ffffff"; x.fillRect(0, 40, 240, 40);
  x.fillStyle = "#1eb53a"; x.fillRect(0, 80, 240, 40);
  x.fillStyle = "#ce1126"; x.fillRect(0, 38, 240, 3); x.fillRect(0, 79, 240, 3);
  x.fillStyle = "#ffffff"; x.beginPath(); x.arc(30, 20, 12, 0, 7); x.fill();
  x.fillStyle = "#1eb5e8"; x.beginPath(); x.arc(35, 20, 11, 0, 7); x.fill();
  x.fillStyle = "#ffffff";
  for(let r = 0; r < 3; r++) for(let i = 0; i < 4; i++){ x.beginPath(); x.arc(52 + i * 9, 10 + r * 9, 2, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// seeded random
export function rng(seed){ let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
export const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
/** what stays between two openings of the game (yop.js) */
export const kitKept = () => [matCache, rbCache];
