// Shared 3D helpers: materials, batching of static geometry, Kenney model instancing, text textures.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import CM from "../assets/colormap.png";
import CMR from "../assets/colormap-race.png";

export { THREE };

const MODELS = {
  "building-small-a": require("../assets/building-small-a.glb"),
  "building-small-b": require("../assets/building-small-b.glb"),
  "building-small-c": require("../assets/building-small-c.glb"),
  "building-small-d": require("../assets/building-small-d.glb"),
  "building-garage": require("../assets/building-garage.glb"),
  "grass": require("../assets/grass.glb"),
  "grass-trees": require("../assets/grass-trees.glb"),
  "grass-trees-tall": require("../assets/grass-trees-tall.glb"),
  "pavement": require("../assets/pavement.glb"),
  "pavement-fountain": require("../assets/pavement-fountain.glb"),
  "road-straight": require("../assets/road-straight.glb"),
  "road-straight-lightposts": require("../assets/road-straight-lightposts.glb"),
  "road-corner": require("../assets/road-corner.glb"),
  "road-intersection": require("../assets/road-intersection.glb"),
  "road-split": require("../assets/road-split.glb"),
  "vehicle-truck-red": require("../assets/vehicle-truck-red.glb"),
  "vehicle-truck-yellow": require("../assets/vehicle-truck-yellow.glb"),
  "vehicle-truck-green": require("../assets/vehicle-truck-green.glb"),
  "cloud": require("../assets/cloud.glb"),
  "coin": require("../assets/coin.glb")
};

const b64 = s => { const bin = atob(s); const u = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };

// Loads every Kenney model once; returns {name: [{geo, mat}]} with geometry already in model space.
function imgTex(url){
  return new Promise(res => {
    const img = new Image();
    img.onload = () => { const t = new THREE.Texture(img); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; res(t); };
    img.onerror = () => res(null);
    img.src = url;
  });
}
export async function loadModels(){
  const out = {};
  // textures come from data: URLs through <img> (allowed by the page's CSP); the GLBs carry no image references
  const [tCity, tRace] = await Promise.all([imgTex(CM), imgTex(CMR)]);
  await Promise.all(Object.keys(MODELS).map(n => new Promise(res => {
    new GLTFLoader().parse(b64(MODELS[n]), "", g => {
      const parts = [];
      g.scene.updateMatrixWorld(true);
      g.scene.traverse(m => {
        if(m.isMesh){
          const geo = m.geometry.clone(); geo.applyMatrix4(m.matrixWorld);
          const mt = m.material;
          if(mt.userData && mt.userData.cm){ mt.map = n.startsWith("vehicle") ? tRace : tCity; mt.needsUpdate = true; }
          parts.push({ geo, mat: mt });
        }
      });
      out[n] = parts; res();
    }, () => { out[n] = []; res(); });
  })));
  return out;
}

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

// ---------- instancing of Kenney models ----------
export class Instancer {
  constructor(models){ this.models = models; this.items = new Map(); }
  add(name, x, y, z, ry = 0, s = 1){
    if(!this.items.has(name)) this.items.set(name, []);
    this.items.get(name).push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s)));
  }
  build(parent){
    for(const [name, mats] of this.items){
      for(const part of (this.models[name] || [])){
        const im = new THREE.InstancedMesh(part.geo, part.mat, mats.length);
        mats.forEach((m, i) => im.setMatrixAt(i, m));
        im.castShadow = true; im.receiveShadow = true;
        im.instanceMatrix.needsUpdate = true;
        im.computeBoundingSphere();
        parent.add(im);
      }
    }
    this.items.clear();
  }
}
export function modelGroup(models, name, s = 1){
  const g = new THREE.Group();
  for(const part of (models[name] || [])){ const m = new THREE.Mesh(part.geo, part.mat); m.castShadow = m.receiveShadow = true; g.add(m); }
  g.scale.setScalar(s);
  return g;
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
