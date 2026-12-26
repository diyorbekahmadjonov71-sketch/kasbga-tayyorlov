// People (v3): human proportions, big expressive eyes, long hair, Uzbek clothes (atlas ko'ylak and lozim, ro'mol, do'ppi, chopon), suits.
import { THREE, rbox, sph, cyl, mat, textTex, rng } from "./kit.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// merge the plain meshes directly under a group by material (fewer draw calls; joints stay separate)
function compact(grp){
  const by = new Map();
  for(const m of grp.children) if(m.isMesh && !m.userData.keep && m.visible){ m.updateMatrix(); const k = m.material.uuid; if(!by.has(k)) by.set(k, []); by.get(k).push(m); }
  for(const list of by.values()){
    if(list.length < 2) continue;
    const geos = list.map(m => { let g = m.geometry.index ? m.geometry.clone() : m.geometry.clone(); g = g.index ? g : g; g.applyMatrix4(m.matrix); for(const n of Object.keys(g.attributes)) if(n !== "position" && n !== "normal" && n !== "uv") g.deleteAttribute(n); if(!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g.index ? g.toNonIndexed() : g; });
    const merged = mergeGeometries(geos, false); if(!merged) continue;
    const mm = new THREE.Mesh(merged, list[0].material); mm.castShadow = true;
    list.forEach(m => grp.remove(m)); grp.add(mm);
  }
}

const SKIN = ["#f6d9c0", "#efc9a8", "#e3b48e", "#d2a07a", "#b98763", "#9c6c4b"];
const SHIRT = ["#2f6f8f", "#c0504d", "#3f8f6b", "#d9a43b", "#6b5b95", "#e07a5f", "#4a7fb5", "#8d6e63", "#f2efe6", "#2d3a4a"];
const DRESS = ["#e2662f", "#11867f", "#d43d5a", "#7a3fb0", "#e0a020", "#2e6fb5", "#c2367a", "#2f9a5c"];
const PANTS = ["#2f3542", "#3b3b58", "#4b3f35", "#22313f", "#5b5f66"];
const SCARF = ["#c0504d", "#e7b84b", "#5aa9a1", "#8e5ea2", "#e98f7a", "#f4f1e8", "#3f6fb5"];
const HAIR = ["#2b1a10", "#3b2414", "#4a2e1a", "#5a3a22", "#1d1612"];
const EYES = ["#4a2c17", "#5a3a22", "#3b2414", "#6b4a2a", "#2f6f6a", "#3f7a5a"];

export function personSpec(seed, o = {}){
  const r = rng(seed * 7919 + 13);
  const pick = a => a[Math.floor(r() * a.length)];
  const female = o.female ?? r() < .5;
  const age = o.age || (r() < .2 ? "old" : r() < .35 ? "young" : "adult");
  const hat = "hat" in o ? o.hat : (female ? "none" : (age === "old" ? (r() < .75 ? "doppi" : "none") : (r() < .22 ? "doppi" : r() < .15 ? "cap" : "none")));
  const dress = o.dress || (o.suit ? "suit" : female ? (age === "old" ? "atlas" : r() < .62 ? "atlas" : "modern") : (age === "old" && r() < .6 ? "chopon" : "shirt"));
  return {
    seed, female, age, dress,
    skin: o.skin || pick(SKIN), shirt: o.shirt || (female && dress === "atlas" ? pick(DRESS) : pick(SHIRT)), pants: o.pants || pick(PANTS),
    hair: o.hair || (age === "old" ? "#c9c9c9" : pick(HAIR)), eye: o.eye || pick(EYES),
    hat, scarf: "scarf" in o ? o.scarf : (female && (age === "old" || r() < .4) ? pick(SCARF) : null),
    suit: !!o.suit, tie: o.tie || null, glasses: !!o.glasses, uniform: o.uniform || null, rank: o.rank || 0, capBand: o.capBand || null,
    beard: "beard" in o ? o.beard : (!female && age === "old" && r() < .55),
    moustache: "moustache" in o ? o.moustache : (!female && age !== "young" && r() < .25),
    vest: o.vest || null, reflect: o.reflect || null, baton: !!o.baton, h: o.h || 0, style: o.style ?? Math.floor(r() * 3), pat: o.pat ?? Math.floor(r() * 4)
  };
}

// ---------- fabric textures (made once, shared) ----------
const TEX = {};
function canvasTexture(key, w, h, draw, rep){
  if(TEX[key]) return TEX[key];
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; if(rep) t.repeat.set(rep[0], rep[1]); t.anisotropy = 4;
  return (TEX[key] = t);
}
const shade = (hex, k) => { const c = new THREE.Color(hex); const h = { h: 0, s: 0, l: 0 }; c.getHSL(h); c.setHSL(h.h, Math.min(1, h.s * 1.05), Math.max(0, Math.min(1, h.l * k))); return "#" + c.getHexString(); };
// atlas (ikat): soft vertical flames and lozenges in the dress colour with two accents
function atlasTex(base, pat){
  return canvasTexture("atlas" + base + pat, 128, 256, (x, w, h) => {
    const acc = ["#f7d24a", "#ffffff", "#2a2a6a", "#c8f0e8"][pat % 4], acc2 = ["#7a1a1a", "#1d5f8a", "#e2552f", "#5a2a7a"][pat % 4];
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for(let col = 0; col < 4; col++){
      const cx = col * 32 + 16;
      for(let row = -1; row < 6; row++){
        const cy = row * 48 + (col % 2) * 24;
        x.fillStyle = acc; x.globalAlpha = .9; x.beginPath(); x.moveTo(cx, cy - 22); x.quadraticCurveTo(cx + 12, cy, cx, cy + 22); x.quadraticCurveTo(cx - 12, cy, cx, cy - 22); x.fill();
        x.fillStyle = acc2; x.globalAlpha = .95; x.beginPath(); x.moveTo(cx, cy - 11); x.quadraticCurveTo(cx + 6, cy, cx, cy + 11); x.quadraticCurveTo(cx - 6, cy, cx, cy - 11); x.fill();
      }
      x.globalAlpha = .35; x.fillStyle = shade(base, .7); x.fillRect(col * 32 + 30, 0, 3, h);
    }
    x.globalAlpha = 1;
  }, [2, 1.5]);
}
// embroidered band for collars, cuffs and hems
function bandTex(base){
  return canvasTexture("band" + base, 256, 32, (x, w, h) => {
    x.fillStyle = shade(base, .55); x.fillRect(0, 0, w, h);
    x.fillStyle = "#f7d24a"; x.fillRect(0, 2, w, 2); x.fillRect(0, h - 4, w, 2);
    for(let i = 0; i < 16; i++){ const cx = i * 16 + 8; x.fillStyle = i % 2 ? "#f2efe6" : "#e2552f"; x.beginPath(); x.moveTo(cx, 8); x.lineTo(cx + 6, 16); x.lineTo(cx, 24); x.lineTo(cx - 6, 16); x.fill(); x.fillStyle = "#2a8a6a"; x.fillRect(cx - 1, 14, 2, 4); }
  }, [3, 1]);
}
// do'ppi: black with white peppers (qalampir)
function doppiTex(){
  return canvasTexture("doppi", 128, 64, (x, w, h) => {
    x.fillStyle = "#121418"; x.fillRect(0, 0, w, h); x.fillStyle = "#f2efe6";
    for(let i = 0; i < 4; i++){ const cx = i * 32 + 16; x.beginPath(); x.ellipse(cx, 34, 8, 14, .3, 0, 7); x.fill(); x.fillStyle = "#121418"; x.beginPath(); x.ellipse(cx + 2, 36, 4, 8, .3, 0, 7); x.fill(); x.fillStyle = "#f2efe6"; }
    x.fillRect(0, h - 6, w, 3);
  });
}
// chopon: coloured stripes
function choponTex(seed){
  const pal = [["#1f2f6b", "#2f6b4a", "#7a2a5a"], ["#3a2a6a", "#1f5a6b", "#6b1f2f"], ["#2b4a2b", "#5a2a6b", "#1f3a6b"]][seed % 3];
  return canvasTexture("chopon" + (seed % 3), 64, 64, (x, w, h) => { for(let i = 0; i < 16; i++){ x.fillStyle = pal[i % 3]; x.fillRect(i * 4, 0, 4, h); } x.fillStyle = "rgba(255,255,255,.15)"; for(let i = 0; i < 16; i += 3) x.fillRect(i * 4 + 1, 0, 1, h); }, [4, 1]);
}
// ro'mol with a printed border
function scarfTex(base){
  return canvasTexture("scarf" + base, 128, 128, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    x.fillStyle = "rgba(255,255,255,.35)"; for(let i = 0; i < 40; i++){ x.beginPath(); x.arc((i * 37) % w, (i * 53) % h, 3, 0, 7); x.fill(); }
    x.fillStyle = "rgba(0,0,0,.12)"; for(let i = 0; i < 20; i++){ x.beginPath(); x.arc((i * 71 + 20) % w, (i * 29 + 60) % h, 5, 0, 7); x.fill(); }
  }, [2, 2]);
}
// painted eye: white with a gradient iris, pupil and two highlights, centred on the sphere's front
function eyeTex(c){
  return canvasTexture("eye" + c, 256, 128, (x, w, h) => {
    x.fillStyle = "#fbfbfb"; x.fillRect(0, 0, w, h);
    const cx = 64, cy = 64, R0 = 38;
    const gr = x.createRadialGradient(cx, cy - 4, 2, cx, cy, R0); gr.addColorStop(0, shade(c, 1.6)); gr.addColorStop(.55, c); gr.addColorStop(1, shade(c, .55));
    x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, R0, 0, 7); x.fill();
    x.strokeStyle = shade(c, .35); x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, R0 - 1, 0, 7); x.stroke();
    x.fillStyle = "#0b0806"; x.beginPath(); x.arc(cx, cy, 15, 0, 7); x.fill();
    x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx + 13, cy - 13, 8, 0, 7); x.fill(); x.beginPath(); x.arc(cx - 11, cy + 12, 4, 0, 7); x.fill();
  });
}
const tmat = (key, make) => TEX["m" + key] || (TEX["m" + key] = make());
const texMat = (key, tex, o = {}) => tmat(key, () => new THREE.MeshStandardMaterial({ map: tex, roughness: o.r ?? .8, metalness: o.m ?? 0 }));

const capsule = (r, l, s = 8) => new THREE.CapsuleGeometry(r, l, 4, s);
// a sphere band from angle th0 to th1 (from the top), open at the front by +-open radians (so the face shows)
const GEO = {};
// egg head: the lower half narrows to a soft chin
function headGeo(){
  if(GEO.head) return GEO.head;
  const g = new THREE.SphereGeometry(.205, 28, 22); const p = g.attributes.position;
  for(let i = 0; i < p.count; i++){ const y = p.getY(i); if(y < 0){ const k = -y / .205; p.setX(i, p.getX(i) * (1 - .2 * k * k)); p.setZ(i, p.getZ(i) * (1 - .08 * k * k) + .012 * k); } }
  g.computeVertexNormals(); return (GEO.head = g);
}
// torso: wider at the shoulders for men, a waist for women
function torsoGeo(f){
  const k = f ? "tf" : "tm"; if(GEO[k]) return GEO[k];
  const pts = (f ? [[.0, -.02], [.15, 0], [.165, .06], [.14, .17], [.15, .3], [.17, .4], [.165, .47], [.12, .53], [.05, .57], [0, .575]] : [[0, -.02], [.17, 0], [.18, .08], [.185, .22], [.2, .36], [.215, .45], [.19, .52], [.11, .565], [0, .575]]).map(([x, y]) => new THREE.Vector2(x, y));
  const g = new THREE.LatheGeometry(pts, 20); g.scale(1, 1, f ? .72 : .66); return (GEO[k] = g);
}
const seg = (r, th0, th1, open = 0) => new THREE.SphereGeometry(r, 22, 12, Math.PI / 2 + open, Math.PI * 2 - 2 * open, th0, th1 - th0);

// ---------- face ----------
function buildFace(f, s, mood){
  const y = 1.63, z = .19;
  const big = s.age === "young" ? 1.12 : 1;
  const lashM = mat("#1a120c", { r: .5 });
  for(const sx of [-1, 1]){
    const g = new THREE.Group(); g.position.set(sx * .082, y, z); f.add(g);
    const e = .044 * big;
    const w = new THREE.Mesh(sph(e, 20, 14), texMat("eye" + s.eye, eyeTex(s.eye), { r: .25 })); w.scale.set(1, mood === "angry" ? .74 : 1.16, .5); g.add(w);
    // upper lid line; women get lashes
    const lid = new THREE.Mesh(new THREE.TorusGeometry(e, s.female ? .0055 : .0035, 5, 16, Math.PI), lashM); lid.position.set(0, .003, .008); lid.scale.set(1.05, 1.2, 1); g.add(lid);
    if(s.female) for(const k of [-1, 0, 1]){ const l = new THREE.Mesh(capsule(.003, .013, 4), lashM); l.position.set(sx * (.012 + k * .014) + sx * .012, e * 1.2 + .004, .012); l.rotation.z = -sx * (.5 + k * .25); g.add(l); }
    compact(g); g.userData.eye = true;
    // brow
    const bc = s.age === "old" ? "#bdbdbd" : shade(s.hair === "#c9c9c9" ? "#8a8a8a" : s.hair, .9);
    const br = new THREE.Mesh(capsule(s.female ? .0065 : .011, s.female ? .05 : .055, 6), mat(bc));
    br.rotation.z = Math.PI / 2 + (mood === "angry" ? -.45 : mood === "worried" ? .4 : -.08) * sx;
    br.position.set(sx * .085, y + .072 + (mood === "worried" ? .01 : 0), z + .006); f.add(br);
  }
  // nose
  const nose = new THREE.Mesh(sph(.022, 10, 8), mat(shade(s.skin, .97))); nose.position.set(0, y - .055, z + .02); nose.scale.set(1, 1.1, 1); f.add(nose);
  // cheeks
  const blush = tmat("blush", () => new THREE.MeshStandardMaterial({ color: "#ef8f80", transparent: true, opacity: .3, roughness: 1 }));
  for(const sx of [-1, 1]){ const c = new THREE.Mesh(sph(.03, 8, 6), blush); c.position.set(sx * .12, y - .06, z - .02); c.scale.set(1.2, .7, .4); f.add(c); }
  // mouth: lips for women, a smile by default
  const lip = mat(s.female ? "#c4525a" : "#9a4a42");
  let closed;
  if(mood === "happy"){ closed = new THREE.Mesh(new THREE.TorusGeometry(.04, .011, 6, 14, Math.PI), lip); closed.rotation.z = Math.PI; closed.position.set(0, y - .1, z + .004); }
  else if(mood === "angry" || mood === "worried" || mood === "sad"){ closed = new THREE.Mesh(new THREE.TorusGeometry(.034, .009, 6, 14, Math.PI), lip); closed.position.set(0, y - .128, z + .004); }
  else { closed = new THREE.Mesh(new THREE.TorusGeometry(.04, .008, 6, 14, Math.PI * .7), lip); closed.rotation.z = Math.PI + Math.PI * .15; closed.position.set(0, y - .102, z + .004); }
  f.add(closed);
  const open = new THREE.Mesh(sph(.03, 10, 8), mat("#5a1f1b")); open.scale.set(1.1, .75, .4); open.position.set(0, y - .11, z); open.visible = false; f.add(open);
  closed.userData.keep = open.userData.keep = true;
  if(s.glasses){
    const gm = mat("#1e1e22", { m: .3, r: .4 });
    for(const sx of [-1, 1]){ const r = new THREE.Mesh(new THREE.TorusGeometry(.055, .008, 6, 18), gm); r.position.set(sx * .082, y, z + .028); f.add(r); }
    const b = new THREE.Mesh(capsule(.005, .04, 4), gm); b.rotation.z = Math.PI / 2; b.position.set(0, y + .005, z + .032); f.add(b);
  }
  compact(f);
  return { closed, open };
}

// ---------- body ----------
export function makePerson(spec, mood = "calm"){
  const s = spec; const g = new THREE.Group();
  const ks = s.h || (s.age === "child" ? .62 : s.age === "young" ? .95 : 1);
  const body = new THREE.Group(); body.scale.setScalar(ks); g.add(body);
  const skin = mat(s.skin, { r: .6 });
  const atlas = s.female && s.dress === "atlas";
  const topM = s.uniform ? mat(s.uniform, { r: .75 }) : s.suit ? mat("#26303c", { r: .6 }) : atlas ? texMat("a" + s.shirt + s.pat, atlasTex(s.shirt, s.pat)) : s.dress === "chopon" ? texMat("ch" + s.seed % 3, choponTex(s.seed)) : mat(s.shirt);
  const lowM = s.uniform ? mat(shade(s.uniform, .82), { r: .8 }) : s.suit ? mat("#1f2731") : atlas ? texMat("l" + s.shirt + s.pat, atlasTex(shade(s.shirt, .8), (s.pat + 1) % 4)) : s.female ? mat(shade(s.shirt, .7)) : mat(s.pants);
  const band = atlas ? texMat("b" + s.shirt, bandTex(s.shirt)) : null;
  const slim = s.female ? .86 : 1;
  // hips: everything above hangs from here (sitting lowers it)
  const hips = new THREE.Group(); hips.position.y = .9; body.add(hips);
  const legs = [];
  for(const sx of [-1, 1]){
    const hip = new THREE.Group(); hip.position.set(sx * (s.female ? .08 : .095), 0, 0); hips.add(hip);
    const legR = s.female ? .068 * slim : .078;
    const thigh = new THREE.Mesh(capsule(legR, .32), lowM); thigh.position.y = -.21; hip.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -.44; hip.add(knee);
    const kj = new THREE.Mesh(sph(legR * .9, 10, 8), lowM); knee.add(kj);
    const shin = new THREE.Mesh(capsule(legR * .86, .3), lowM); shin.position.y = -.19; knee.add(shin);
    if(band){ const cuff = new THREE.Mesh(cyl(.066, .07, .07, 12), band); cuff.position.y = -.34; knee.add(cuff); }
    const shoe = new THREE.Mesh(rbox(.11 * slim + .02, .07, .23, .035), mat(s.female ? (atlas ? "#7a2a2a" : "#3a2a2a") : "#1d1d20", { r: .45 })); shoe.position.set(0, -.41, .045); knee.add(shoe);
    legs.push({ hip, knee });
  }
  if(!(s.female && !s.suit && !s.uniform)){ const pel = new THREE.Mesh(capsule(.1, .15, 10), lowM); pel.rotation.z = Math.PI / 2; pel.scale.set(1, 1, .68); pel.position.y = -.05; hips.add(pel); }
  // the lower part of a dress, robe or tunic (hidden while sitting)
  let skirt = null;
  if(s.female && !s.suit && !s.uniform){
    skirt = new THREE.Group(); hips.add(skirt);
    const sk = new THREE.Mesh(cyl(.17, .27, atlas ? .52 : .6, 18, 1, true), topM); sk.material.side = THREE.DoubleSide; sk.position.y = atlas ? -.2 : -.24; skirt.add(sk);
    if(band){ const hem = new THREE.Mesh(cyl(.272, .275, .05, 18, 1, true), band); hem.material.side = THREE.DoubleSide; hem.position.y = -.44; skirt.add(hem); }
  } else if(s.dress === "chopon"){
    skirt = new THREE.Group(); hips.add(skirt);
    const sk = new THREE.Mesh(cyl(.2, .28, .7, 16, 1, true), topM); sk.material.side = THREE.DoubleSide; sk.position.y = -.3; skirt.add(sk);
  }
  // torso
  const chest = new THREE.Group(); chest.position.y = .04; hips.add(chest);
  const torso = new THREE.Mesh(torsoGeo(s.female), topM); torso.position.y = -.02; chest.add(torso);
  if(s.uniform){
    // a service uniform: shirt and tie at the collar, shoulder boards, a belt, a sleeve patch and breast pockets
    const shirtV = new THREE.Mesh(rbox(.11, .2, .02, .01), mat(shade(s.uniform, 1.45))); shirtV.position.set(0, .44, .135); chest.add(shirtV);
    const tie = new THREE.Mesh(rbox(.04, .17, .02, .01), mat(shade(s.uniform, .55))); tie.position.set(0, .39, .148); chest.add(tie);
    for(const sx of [-1, 1]){
      const sb = new THREE.Mesh(rbox(.09, .02, .16, .008), mat(shade(s.uniform, .7))); sb.position.set(sx * .17, .54, 0); chest.add(sb);
      for(let k = 0; k < Math.min(4, s.rank || 1); k++){ const st = new THREE.Mesh(sph(.012, 5, 4), mat("#e2b33c", { m: .6, r: .35 })); st.position.set(sx * .17, .555, -.04 + k * .035); chest.add(st); }
      const pk = new THREE.Mesh(rbox(.08, .07, .015, .008), mat(shade(s.uniform, .9))); pk.position.set(sx * .085, .33, .14); chest.add(pk);
    }
    const belt = new THREE.Mesh(cyl(.2, .2, .045, 14), mat("#1d1a16", { r: .4 })); belt.position.y = -.01; chest.add(belt);
    if(s.reflect){ const rm = mat(s.reflect, { r: .35, e: s.reflect, ei: .12 }), wm = mat("#e9eef0", { r: .3 }); const b1 = new THREE.Mesh(cyl(s.female ? .172 : .208, s.female ? .165 : .2, .05, 20), rm); b1.scale.z = s.female ? .76 : .7; b1.position.y = .26; chest.add(b1); const b2 = new THREE.Mesh(cyl(s.female ? .174 : .21, s.female ? .172 : .208, .016, 20), wm); b2.scale.z = s.female ? .77 : .71; b2.position.y = .293; chest.add(b2); }
    const buckle = new THREE.Mesh(rbox(.05, .04, .015, .006), mat("#c9a040", { m: .7, r: .3 })); buckle.position.set(0, -.01, .2); chest.add(buckle);
  } else if(s.suit){
    const shirtV = new THREE.Mesh(rbox(.12, .26, .02, .01), mat("#f5f5f2")); shirtV.position.set(0, .41, .135); chest.add(shirtV);
    if(!s.female){ const tie = new THREE.Mesh(rbox(.045, .24, .02, .012), mat(s.tie || "#8a1c1c")); tie.position.set(0, .35, .148); chest.add(tie); }
    for(const sx of [-1, 1]){ const lap = new THREE.Mesh(rbox(.065, .24, .02, .01), mat("#1b232c")); lap.position.set(sx * .075, .4, .14); lap.rotation.z = sx * .35; chest.add(lap); }
    for(const k of [0, 1]){ const btn = new THREE.Mesh(sph(.012, 6, 5), mat("#11161c")); btn.position.set(0, .2 - k * .09, .14); chest.add(btn); }
  } else if(atlas){
    const col = new THREE.Mesh(new THREE.TorusGeometry(.075, .018, 6, 16), band); col.rotation.x = Math.PI / 2; col.position.y = .53; chest.add(col);
  } else if(s.dress === "chopon"){
    const sash = new THREE.Mesh(cyl(.2, .2, .07, 14), mat("#c9a040")); sash.position.y = .08; chest.add(sash);
    for(const sx of [-1, 1]){ const fr = new THREE.Mesh(rbox(.04, .4, .02, .01), mat("#1a1a3a")); fr.position.set(sx * .05, .3, .135); fr.rotation.z = sx * .18; chest.add(fr); }
  } else {
    const col = new THREE.Mesh(new THREE.TorusGeometry(.08, .02, 6, 14), mat(s.shirt === "#f2efe6" ? "#ddd8cc" : "#f2efe6")); col.rotation.x = Math.PI / 2; col.position.y = .53; chest.add(col);
    if(!s.female){ const belt = new THREE.Mesh(cyl(.2, .2, .04, 14), mat("#2a1d14")); belt.position.y = -.01; chest.add(belt); }
  }
  if(s.vest){ const v = new THREE.Mesh(capsule(.19, .26, 12), mat(s.vest)); v.scale.set(1.1, .9, .74); v.position.y = .25; chest.add(v); }
  // arms with elbow and a hand with a thumb
  const arms = [];
  for(const sx of [-1, 1]){
    const sh = new THREE.Group(); sh.position.set(sx * (s.female ? .2 : .245), .46, 0); chest.add(sh);
    const up = new THREE.Mesh(capsule(.052 * slim, .22), topM); up.position.y = -.14; sh.add(up);
    const sj = new THREE.Mesh(sph(.056 * slim, 10, 8), topM); sj.position.set(-sx * .012, -.02, 0); sh.add(sj);
    const el = new THREE.Group(); el.position.y = -.3; sh.add(el);
    const ej = new THREE.Mesh(sph(.046 * slim, 10, 8), topM); el.add(ej);
    const fo = new THREE.Mesh(capsule(.046 * slim, .19), topM); fo.position.y = -.12; el.add(fo);
    if(band){ const cuff = new THREE.Mesh(cyl(.052, .052, .05, 12), band); cuff.position.y = -.21; el.add(cuff); }
    const hand = new THREE.Mesh(sph(.046, 10, 8), skin); hand.scale.set(.85, 1.15, .7); hand.position.y = -.27; el.add(hand);
    const th = new THREE.Mesh(capsule(.014, .03, 4), skin); th.position.set(-sx * .03, -.25, .02); th.rotation.z = sx * .7; el.add(th);
    if(s.reflect){ const c = new THREE.Mesh(cyl(.05, .05, .035, 12), mat(s.reflect, { r: .35, e: s.reflect, ei: .12 })); c.position.y = -.17; el.add(c); }
    if(s.baton && sx < 0){ const bt = new THREE.Mesh(cyl(.016, .02, .36, 8), mat("#ff5a2a", { r: .4, e: "#ff4a1a", ei: .5 })); bt.position.set(0, -.36, .1); bt.rotation.x = 1.15; el.add(bt); const hd = new THREE.Mesh(cyl(.021, .021, .1, 8), mat("#1a1c20")); hd.position.set(0, -.28, -.02); hd.rotation.x = 1.15; el.add(hd); }
    sh.rotation.z = sx * .08;
    arms.push({ sh, el });
  }
  // head: children of headRoot use standing heights, head centre ~1.63
  const headPivot = new THREE.Group(); headPivot.position.y = .62; chest.add(headPivot);
  const headRoot = new THREE.Group(); headRoot.position.y = -1.56; headPivot.add(headRoot);
  const neck = new THREE.Mesh(cyl(.05, .06, .16, 10), skin); neck.position.y = 1.46; headRoot.add(neck);
  const hd = new THREE.Mesh(headGeo(), skin); hd.scale.set(1, 1.1, 1); hd.position.y = 1.63; headRoot.add(hd);
  for(const sx of [-1, 1]){ const ear = new THREE.Mesh(sph(.042, 8, 6), skin); ear.scale.set(.45, 1, .8); ear.position.set(sx * .2, 1.62, 0); headRoot.add(ear); }
  const hairM = mat(s.hair, { r: .55 });
  const longHair = s.female && !(s.scarf && s.age === "old");
  if(longHair){
    // parted in the middle, falling to the back and over the shoulders
    const capH = new THREE.Mesh(seg(.222, 0, Math.PI * .36), hairM); capH.scale.set(1, 1.1, 1.04); capH.position.set(0, 1.635, -.004); headRoot.add(capH);
    const sideH = new THREE.Mesh(seg(.226, Math.PI * .3, Math.PI * .78, 1.05), hairM); sideH.scale.set(1, 1.1, 1.04); sideH.position.set(0, 1.635, -.01); headRoot.add(sideH);
    const part = new THREE.Mesh(capsule(.006, .14, 4), mat(shade(s.hair, .6))); part.rotation.x = Math.PI / 2; part.position.set(0, 1.875, .02); headRoot.add(part);
    const len = s.age === "old" ? .3 : .52;
    if(!s.scarf){
    const cur = new THREE.Mesh(new THREE.CylinderGeometry(.212, .24, len, 22, 1, true, 1.15, Math.PI * 2 - 2.3), hairM); cur.material.side = THREE.DoubleSide; cur.scale.set(1, 1, .82); cur.position.set(0, 1.6 - len / 2, -.03); headRoot.add(cur);
    const tip = new THREE.Mesh(new THREE.TorusGeometry(.225, .03, 6, 22, Math.PI * 2 - 2.3), hairM); tip.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 1.15); tip.scale.set(1.06, .86, 1); tip.position.set(0, 1.6 - len, -.03); headRoot.add(tip);
    for(const sx of [-1, 1]){ const fr = new THREE.Mesh(capsule(.05, .3, 8), hairM); fr.scale.set(1.25, 1, .6); fr.position.set(sx * .19, 1.42, .06); fr.rotation.z = sx * .1; headRoot.add(fr); }
    }
    if(s.style === 1 && s.age !== "young"){ const bun = new THREE.Mesh(sph(.09, 10, 8), hairM); bun.position.set(0, 1.72, -.18); headRoot.add(bun); }
    if(!s.scarf) for(const sx of [-1, 1]){ const er = new THREE.Mesh(sph(.02, 6, 5), mat(["#e2552f", "#e9c46a", "#2a9a7a"][s.pat % 3], { m: .3, r: .4 })); er.position.set(sx * .205, 1.55, .02); headRoot.add(er); const er2 = new THREE.Mesh(sph(.012, 5, 4), mat("#e9c46a", { m: .6 })); er2.position.set(sx * .205, 1.52, .02); headRoot.add(er2); }
  } else if(!s.female){
    if(s.age === "old" && s.hat !== "doppi"){
      for(const sx of [-1, 1]){ const side = new THREE.Mesh(sph(.11, 8, 6), hairM); side.scale.set(.6, .8, 1); side.position.set(sx * .18, 1.64, -.04); headRoot.add(side); }
    } else {
      const cap = new THREE.Mesh(seg(.222, 0, Math.PI * .36), hairM); cap.scale.set(1.03, 1.17, 1.05); cap.rotation.x = .1; cap.position.set(0, 1.632, -.012); headRoot.add(cap);
      const sideH = new THREE.Mesh(seg(.224, Math.PI * .26, Math.PI * .56, 1.45), hairM); sideH.scale.set(1, 1.1, 1.03); sideH.position.set(0, 1.636, -.008); headRoot.add(sideH);
    }
  }
  if(s.scarf){
    // ro'mol: over the head, framing the face, tied behind; front hair shows
    const scM = texMat("s" + s.scarf, scarfTex(s.scarf));
    const sc = new THREE.Mesh(seg(.238, 0, Math.PI * .34), scM); sc.position.set(0, 1.645, -.02); sc.scale.set(1.02, 1.1, 1.05); headRoot.add(sc);
    const scS = new THREE.Mesh(seg(.242, Math.PI * .28, Math.PI * .82, 1.15), scM); scS.position.set(0, 1.645, -.025); scS.scale.set(1.02, 1.1, 1.05); headRoot.add(scS);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(.2, .27, .36, 18, 1, true, .95, Math.PI * 2 - 1.9), scM); drape.material.side = THREE.DoubleSide; drape.position.set(0, 1.42, -.06); headRoot.add(drape);
    const knot = new THREE.Mesh(sph(.06, 8, 6), scM); knot.position.set(0, 1.48, -.22); headRoot.add(knot);
  }
  if(s.hat === "doppi"){
    const dm = texMat("doppi", doppiTex());
    const d = new THREE.Mesh(cyl(.19, .21, .12, 4, 1, false), dm); d.rotation.y = Math.PI / 4; d.position.set(0, 1.85, -.01); headRoot.add(d);
    const tp = new THREE.Mesh(cyl(.13, .19, .02, 4), mat("#121418")); tp.rotation.y = Math.PI / 4; tp.position.set(0, 1.92, -.01); headRoot.add(tp);
  } else if(s.hat === "furaj"){
    // a peaked service cap: crown, coloured band, black visor and a gold badge
    const col = s.uniform || "#4b5a2c";
    const crown = new THREE.Mesh(cyl(.25, .2, .1, 20), mat(col, { r: .7 })); crown.position.set(0, 1.86, -.02); crown.scale.set(1, 1, 1.08); headRoot.add(crown);
    const bnd = new THREE.Mesh(cyl(.205, .205, .065, 20), mat(s.capBand || "#1f6b3a", { r: .6 })); bnd.position.set(0, 1.79, -.01); headRoot.add(bnd);
    const vis = new THREE.Mesh(sph(.2, 14, 6, 0, Math.PI * 2, 0, Math.PI * .22), mat("#121418", { r: .2 })); vis.scale.set(1, .35, 1.1); vis.position.set(0, 1.77, .1); headRoot.add(vis);
    const bdg = new THREE.Mesh(sph(.028, 8, 6), mat("#e2b33c", { m: .7, r: .3 })); bdg.scale.z = .4; bdg.position.set(0, 1.83, .21); headRoot.add(bdg);
  } else if(s.hat === "cap"){
    const c = new THREE.Mesh(sph(.225, 14, 10, 0, Math.PI * 2, 0, Math.PI * .5), mat("#2b4b6f")); c.position.set(0, 1.68, 0); headRoot.add(c);
    const v = new THREE.Mesh(rbox(.24, .022, .15, .01), mat("#2b4b6f")); v.position.set(0, 1.72, .23); headRoot.add(v);
  }
  if(s.beard){ const b = new THREE.Mesh(sph(.14, 12, 8), mat(s.age === "old" ? "#d8d8d8" : s.hair)); b.scale.set(1.05, .8, .7); b.position.set(0, 1.47, .1); headRoot.add(b); }
  if(s.moustache || s.beard){ const m2 = new THREE.Mesh(capsule(.014, .07, 5), mat(s.age === "old" ? "#d8d8d8" : s.hair)); m2.rotation.z = Math.PI / 2; m2.position.set(0, 1.565, .2); headRoot.add(m2); }
  const face = new THREE.Group(); headRoot.add(face);
  const mouth = buildFace(face, s, mood);
  const topA = new THREE.Object3D(); topA.position.y = 1.98; headRoot.add(topA);
  g.userData = { ks, hips, chest, legs, arms, head: headPivot, face, mouth, top: topA, spec: s, mood, phase: Math.random() * 6.28, anim: "idle", pose: "stand", talking: false, baseY: 0, skirt };
  [headRoot, chest, ...legs.flatMap(l => [l.hip, l.knee]), ...arms.flatMap(a => [a.sh, a.el])].forEach(compact);
  if(skirt) compact(skirt);
  g.traverse(m => { if(m.isMesh) m.castShadow = true; });
  face.traverse(m => { if(m.isMesh) m.castShadow = false; });
  return g;
}

export function setMood(p, mood){
  const u = p.userData; if(u.mood === mood) return;
  const root = u.face.parent; root.remove(u.face);
  const f = new THREE.Group(); root.add(f); u.face = f; u.mouth = buildFace(f, u.spec, mood); u.mood = mood;
  f.traverse(m => { if(m.isMesh) m.castShadow = false; });
}
export function setTalking(p, on){ p.userData.talking = !!on; }
// an umbrella held over the head (rain); the right arm is posed to hold it
const UMB = ["#1d1f24", "#1f3a6b", "#a32b2b", "#2f6b4a", "#6b3f8e", "#c46a1a"];
export function setUmbrella(p, on, col){
  const u = p.userData;
  if(!on){ if(u.umb){ u.chest.remove(u.umb); u.umb = null; } return; }
  if(u.umb) return;
  const g = new THREE.Group(), c = col || UMB[(u.spec.seed || 0) % UMB.length];
  const cm = tmat("umb" + c, () => new THREE.MeshStandardMaterial({ color: c, roughness: .55, side: THREE.DoubleSide }));
  const dome = new THREE.Mesh(new THREE.SphereGeometry(.55, 16, 5, 0, Math.PI * 2, 0, Math.PI * .34), cm); dome.scale.y = .6; dome.position.y = .7; g.add(dome);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.482, .01, 4, 16), tmat("umbr", () => mat("#2a2a2a"))); rim.rotation.x = Math.PI / 2; rim.position.y = .859; g.add(rim);
  const shaft = new THREE.Mesh(cyl(.014, .014, .8, 6), tmat("umbs", () => mat("#3a3a3a", { m: .5 }))); shaft.position.y = .38; g.add(shaft);
  const tip = new THREE.Mesh(sph(.022, 6, 5), tmat("umbs", () => mat("#3a3a3a", { m: .5 }))); tip.position.y = 1.03; g.add(tip);
  g.position.set(.18, .05, .18); g.traverse(m => { if(m.isMesh) m.castShadow = true; });
  u.chest.add(g); u.umb = g;
}
export function setPose(p, pose){ p.userData.pose = pose; }

export function addSign(p, text, color = "#c0392b"){
  const t = textTex(text, { w: 384, h: 160, fg: color, bg: "#fffaf0", border: color });
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.15, .48, .04), [mat("#e8dcc4"), mat("#e8dcc4"), mat("#e8dcc4"), mat("#e8dcc4"), new THREE.MeshStandardMaterial({ map: t, roughness: .8 }), mat("#e8dcc4")]);
  board.position.set(0, 2.6, .1);
  const stick = new THREE.Mesh(new THREE.BoxGeometry(.05, 1.1, .05), mat("#8b5a2b")); stick.position.set(.0, 2.0, .08);
  p.add(board); p.add(stick); p.userData.sign = true;
}

// per-frame animation
export function animPerson(p, t, dt){
  const u = p.userData; const ph = u.phase; const L = u.legs, A = u.arms;
  const sitting = u.pose === "sit";
  for(const l of L){ l.hip.rotation.set(0, 0, 0); l.knee.rotation.set(0, 0, 0); }
  A[0].sh.rotation.set(0, 0, -.08); A[1].sh.rotation.set(0, 0, .08); A[0].el.rotation.set(0, 0, 0); A[1].el.rotation.set(0, 0, 0);
  u.chest.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0);
  u.hips.position.y = .9;
  if(u.skirt) u.skirt.visible = !sitting;
  if(sitting){
    u.hips.position.y = .5 / (u.ks || 1) + ((u.ks || 1) < .8 ? .24 : 0);
    for(const l of L){ l.hip.rotation.x = -1.5; l.knee.rotation.x = 1.5; }
    A[0].sh.rotation.x = -.45; A[1].sh.rotation.x = -.45; A[0].el.rotation.x = -.9; A[1].el.rotation.x = -.9;
    u.chest.rotation.x = .04 + Math.sin(t * 1.6 + ph) * .012;
  }
  const a = u.anim;
  if(a === "walk"){
    const s = Math.sin(t * 7 + ph) * .5;
    L[0].hip.rotation.x = s; L[1].hip.rotation.x = -s; L[0].knee.rotation.x = Math.max(0, -s) * .8; L[1].knee.rotation.x = Math.max(0, s) * .8;
    A[0].sh.rotation.x = -s * .65; if(!u.sign) A[1].sh.rotation.x = s * .65;
    u.hips.position.y = .9 + Math.abs(Math.sin(t * 7 + ph)) * .025;
    if(u.skirt) u.skirt.rotation.z = Math.sin(t * 7 + ph) * .03;
  } else if(a === "happy"){
    const j = Math.max(0, Math.sin(t * 6 + ph));
    u.hips.position.y = .9 + j * .22;
    A[0].sh.rotation.x = -2.8; A[0].sh.rotation.z = -.4; if(!u.sign){ A[1].sh.rotation.x = -2.8; A[1].sh.rotation.z = .4; }
  } else if(a === "angry"){
    A[0].sh.rotation.x = -2.5 + Math.sin(t * 9 + ph) * .4; A[0].el.rotation.x = -.6;
    if(u.sign){ A[1].sh.rotation.x = -2.7; }
    u.head.rotation.z = Math.sin(t * 9 + ph) * .05;
  } else if(a === "phone"){
    A[0].sh.rotation.x = -1.2; A[0].sh.rotation.z = -.5; A[0].el.rotation.x = -2.1;
  } else if(!sitting){
    u.chest.rotation.x = Math.sin(t * 1.6 + ph) * .012;
    if(u.sign) A[1].sh.rotation.x = -2.7;
  }
  if(u.sign && a !== "angry" && a !== "happy") A[1].sh.rotation.x = -2.7;
  if(u.talking){
    u.head.rotation.x = Math.sin(t * 5 + ph) * .05; u.head.rotation.y = Math.sin(t * 1.7 + ph) * .12;
    if(a !== "phone"){ A[1].el.rotation.x += -.5 - Math.sin(t * 3.2 + ph) * .35; A[1].sh.rotation.x += -.25; }
    const open = Math.sin(t * 18 + ph) > -.1;
    u.mouth.open.visible = open; u.mouth.closed.visible = !open;
  } else {
    u.head.rotation.y += Math.sin(t * .6 + ph) * .12; u.mouth.open.visible = false; u.mouth.closed.visible = true;
  }
  if(u.umb && !sitting){ A[1].sh.rotation.set(-.55, 0, .05); A[1].el.rotation.set(-1.15, 0, 0); }
  const bl = ((t + ph) % 4.2) < .12;
  u.face.children.forEach(c => { if(c.userData.eye) c.scale.y = bl ? .1 : 1; });
}
export const peopleKept = () => [TEX, GEO]; // yop.js
