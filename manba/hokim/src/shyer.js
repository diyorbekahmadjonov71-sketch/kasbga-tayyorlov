// Yer, ko'cha, bordyur va yo'l chiziqlari: har 200 metrlik bo'lak bitta chaqiruvda chiziladi.
import * as THREE from "three";
import { Earcut } from "three/src/extras/Earcut.js";
import { YK } from "./shxarita.js";
import { WX } from "./shobhavo.js";

// ---- a growing vertex list: position, normal, kind (4 bytes), place on the road (2 numbers)
export class Mesh3 {
  constructor() { this.p = []; this.n = []; this.k = []; this.t = []; this.i = []; }
  v(x, y, z, nx, ny, nz, k, u = 0, s = 0) { this.p.push(x, y, z); this.n.push(nx * 127, ny * 127, nz * 127, 0); this.k.push(k[0], k[1] || 0, k[2] || 0, k[3] || 0); this.t.push(u, s); return this.p.length / 3 - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  get n3() { return this.p.length / 3; }
  geometry() {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(this.n), 4, true)); g.setAttribute("aK", new THREE.BufferAttribute(new Uint8Array(this.k), 4)); g.setAttribute("aT", new THREE.BufferAttribute(new Float32Array(this.t), 2));
    g.setIndex(new THREE.BufferAttribute(this.n3 > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1)); return g;
  }
}
/** the parts of triangle t = [x, z, ...] that lie outside the convex outlines c (each { p, b }); null when it is not touched */
function cutTri(t, cuts) {
  let L = [t], any = false; for (const { p, b } of cuts) { const N = []; let ar = 0; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) ar += p[j] * p[i + 1] - p[i] * p[j + 1]; const sg = ar > 0 ? 1 : -1;
    for (const q of L) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < q.length; i += 2) { x0 = Math.min(x0, q[i]); x1 = Math.max(x1, q[i]); z0 = Math.min(z0, q[i + 1]); z1 = Math.max(z1, q[i + 1]); } if (x1 < b[0] || x0 > b[1] || z1 < b[2] || z0 > b[3]) { N.push(q); continue; }
      let r = q; const out = []; for (let i = 0; i < p.length && r.length > 4; i += 2) { const j = (i + 2) % p.length, ax = p[i], az = p[i + 1], ex = p[j] - ax, ez = p[j + 1] - az, sd = (x, z) => (ex * (z - az) - ez * (x - ax)) * sg, I = [], O = []; for (let k = 0; k < r.length; k += 2) { const m = (k + 2) % r.length, u = sd(r[k], r[k + 1]), v = sd(r[m], r[m + 1]); if (u >= 0) I.push(r[k], r[k + 1]); if (u <= 0) O.push(r[k], r[k + 1]); if ((u > 0 && v < 0) || (u < 0 && v > 0)) { const f = u / (u - v), X = r[k] + (r[m] - r[k]) * f, Z = r[k + 1] + (r[m + 1] - r[k + 1]) * f; I.push(X, Z); O.push(X, Z); } } if (O.length > 5) out.push(O); r = I; }
      if (r.length > 5) { any = true; N.push(...out); } else N.push(q); } L = N; } return any ? L : null;
}
/** fills polygon rings (local metres) at height y; cuts: convex outlines left open */
export function fill(m, rings, y, k, ox, oz, cuts = null) {
  let n = 0; const f = [], holes = []; rings.forEach((r, i) => { if (i) holes.push(n); for (let j = 0; j < r.length; j++) f.push(r[j]); n += r.length / 2; });
  const tr = Earcut.triangulate(f, holes.length ? holes : null, 2), b = m.n3; for (let j = 0; j < n; j++) m.v(ox + f[j * 2], y, oz + f[j * 2 + 1], 0, 1, 0, k);
  for (let j = 0; j < tr.length; j += 3) { const a = tr[j], c = tr[j + 1], d = tr[j + 2], cr = (f[c * 2] - f[a * 2]) * (f[d * 2 + 1] - f[a * 2 + 1]) - (f[c * 2 + 1] - f[a * 2 + 1]) * (f[d * 2] - f[a * 2]); if (cuts) { const L = cutTri([a, c, d].flatMap((q) => [f[q * 2], f[q * 2 + 1]]), cuts); if (L) { for (const q of L) { const o = m.n3, n2 = q.length / 2; let s = 0; for (let i = 0, g = n2 - 1; i < n2; g = i++) s += q[g * 2] * q[i * 2 + 1] - q[i * 2] * q[g * 2 + 1]; for (let i = 0; i < n2; i++) m.v(ox + q[i * 2], y, oz + q[i * 2 + 1], 0, 1, 0, k); for (let i = 1; i + 1 < n2; i++) s > 0 ? m.tri(o, o + i + 1, o + i) : m.tri(o, o + i, o + i + 1); } continue; } } if (cr > 0) m.tri(b + a, b + d, b + c); else m.tri(b + a, b + c, b + d); }
}

// ---- the shader shared by the ground, the roads and the structures
export const NOISE = `
float hash12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
`;
const VTX = `
attribute vec4 aK; attribute vec2 aT; flat varying vec4 vK; varying vec2 vT; varying vec3 vW;
`;
const FRG = NOISE + `
uniform mediump sampler2DArray tYer; uniform sampler2D tMask; uniform sampler2D tNz; uniform vec4 uTile; uniform float uHi; uniform float uWet; uniform float uSnow; uniform vec3 uMaysa;
flat varying vec4 vK; varying vec2 vT; varying vec3 vW; float gRough; float gPaint;
float ln(float d,float hw,float fw){ return clamp((hw-abs(d))/fw+.5,0.,1.)*min(1.,2.*hw/fw+.15); }
vec3 asf(vec2 p){ vec3 a=texture(tYer,vec3(p*.31,0.)).rgb; vec3 b=texture(tYer,vec3(p.yx*.083+.37,0.)).rgb; return a*.6+b*.4; }
float box2(vec2 p,vec2 c,vec2 h,vec2 fw){ vec2 d=clamp((h-abs(p-c))/fw+.5,0.,1.); return d.x*d.y; }
vec3 ground0(){
  float k=vK.x; vec2 w=vW.xz; vec4 nz=texture2D(tNz,w*.0043); vec4 nf=texture2D(tNz,w*.047); gRough=.93; gPaint=0.;
  if(k<.5){ // blocks, pavements, grass, yards
    vec2 mu=(w-uTile.xy+uTile.w)/(uTile.z+2.*uTile.w); vec3 m; if(uHi>.5){ vec2 px=.75/vec2(textureSize(tMask,0)); m=(texture2D(tMask,mu+px*vec2(1.,.4)).rgb+texture2D(tMask,mu+px*vec2(-1.,-.4)).rgb+texture2D(tMask,mu+px*vec2(-.4,1.)).rgb+texture2D(tMask,mu+px*vec2(.4,-1.)).rgb)*.25; } else m=texture2D(tMask,mu).rgb; float r=(nf.r-.5)*.16;
    float pav=smoothstep(.45,.55,m.r+r*.08), asp=smoothstep(.44,.56,m.g+r*.2), gr=smoothstep(.36,.66,m.b+(nf.g-.5)*.9*(1.-m.b)*step(.05,m.b)+r);
    vec3 so=texture(tYer,vec3(w*.17,3.)).rgb*vec3(.96,.93,.89)*(.68+nz.g*.30);
    vec3 g=texture(tYer,vec3(w*.21,2.)).rgb*.62+texture(tYer,vec3(w.yx*.057,2.)).rgb*.5; g*=vec3(.8,.95,.7)*uMaysa*(.72+nz.r*.52); g=mix(g,so*.8,smoothstep(.62,.85,nf.b)*.5);
    vec3 c=mix(so,g,gr);
    if(pav>.003){ vec3 p=texture(tYer,vec3(w*.36,1.)).rgb*(.8+nz.b*.22)*(.94+nf.r*.12); p=mix(p,vec3(.40,.39,.36)*(.8+nf.r*.3),(1.-smoothstep(.56,.62,m.r))*step(m.g,.2)*.8); c=mix(c,p,pav); }
    if(asp>.003){ vec3 a=asf(w)*(.86+nz.g*.26)*vec3(1.05,1.02,.98); c=mix(c,a,asp); }
    return c;
  }
  if(k<1.5){ // kerb stone, here and there painted black and white
    vec3 c=texture(tYer,vec3(vec2(vT.y,vW.y+w.x*.13)*.5,4.)).rgb*(.72+nf.r*.26); float j=ln(fract(vT.y)-.5,.012,fwidth(vT.y)); c*=1.-j*.35;
    if(vK.y>.5){ float st=smoothstep(-.02,.02,sin(vT.y*3.14159)*.3); c=mix(c,mix(vec3(.09),vec3(.86),st)*(.82+nf.g*.24),.86); } return c;
  }
  if(k>6.5){ vec3 c; if(k<7.5){ c=texture(tYer,vec3(vec2(w.x+w.y,vW.y)*.24,4.)).rgb*(.66+nf.g*.24)*vec3(1.,.985,.95); c*=.82+.18*smoothstep(0.,.8,fract(vW.y*.5)); }
    else if(k<8.5){ vec2 q=vec2(vT.x*1.7,vW.y*3.4); vec2 f=abs(fract(q)-.5); vec2 fw=fwidth(q); float j=max(ln(.5-f.x,.018,fw.x),ln(.5-f.y,.03,fw.y)); c=mix(vec3(.80,.79,.74),vec3(.45),j*.6)*(.86+hash12(floor(q))*.12); float b=step(1.15,vW.y+5.5)*step(vW.y+5.5,1.5); c=mix(c,vec3(.12,.36,.52),b); gRough=.4; }
    else c=mix(vec3(.80),vec3(.72,.10,.08),step(.5,fract(vT.y*.25)))*(.8+nf.r*.3); return c; }
  // roads
  vec3 c=asf(w)*(.80+nz.g*.30); float dust=smoothstep(.55,.95,nz.r); c=mix(c,vec3(.47,.44,.39),dust*.16);
  float cr=abs(texture2D(tNz,w*.0121).a-.5); c*=1.-.24*(1.-smoothstep(0.,.005+fwidth(cr),cr))*smoothstep(.52,.6,nz.b)*smoothstep(.46,.62,nf.r);
  if(k<2.5) return c*(1.-.05*nf.g);
  vec2 fw=max(fwidth(vT),vec2(.004)); float u=vT.x, s=vT.y;
  if(k<3.5){
    float lf=mod(vK.y,8.), lb=floor(vK.y/8.), W=vK.w/8., n=max(1.,lf+lb), lw=W/n, a=u/lw, id=floor(a), f=(a-id-.5)*lw;
    float fl=vK.z, one=mod(fl,2.), nb=mod(floor(fl/2.),2.), na=mod(floor(fl/4.),2.), mk=mod(floor(fl/8.),2.);
    float t=abs(abs(f)-.78); c*=1.-.13*exp(-t*t*11.)*(.6+nf.b*.8); c*=1.-.12*exp(-f*f*9.)*(.5+nf.g)*(1.+nb*step(lb-.5,id)+na*step(id,lb-.5));
    c=mix(c,vec3(.50,.47,.42),.35*(1.-smoothstep(0.,.55,min(u,W-u)))); // dust by the kerb
    vec2 pc=vec2(floor(a*2.)*.5,floor(s/7.3)); float ph=hash12(pc+vec2(vK.w,lf*7.)); if(ph<.07){ vec2 q=vec2(f,mod(s,7.3)-3.65); c*=1.-.24*box2(q,vec2(0.),vec2(lw*.36,1.2+ph*22.),fw); }
    float p=0.; if(mk>.5) for(float i=1.;i<n-.5;i++){ float d=u-i*lw; bool mid=one<.5&&abs(i-lb)<.5; float dash=box2(vec2(0.,mod(s,6.)-1.),vec2(0.),vec2(1.,1.),vec2(1.,fw.y));
      if(mid&&n>3.5) p=max(p,max(ln(d-.16,.07,fw.x),ln(d+.16,.07,fw.x))); else if(mid) p=max(p,ln(d,.065,fw.x)*max(dash,max(na,nb)));
      else p=max(p,ln(d,.06,fw.x)*max(dash,(one>.5||i>lb)?nb:na)); }
    gPaint=p;
  } else if(k<4.5){ float st=ln(mod(u,1.)-.5,.25,fw.x); float e=clamp(min(s,vK.w/8.-s)/fw.y+.5,0.,1.); gPaint=st*e; if(vK.y>.5) c=mix(c,vec3(.80,.60,.10)*(.8+nf.g*.3),e*.8*(.7+nf.r*.4)); }
  else if(k<5.5) gPaint=1.;
  else { // lane arrows: u across from the middle, s forward 0..4
    float b=vK.y, p=0.; vec2 q=vec2(u,s); if(mod(b,2.)>.5) p=max(p,max(box2(q,vec2(0.,1.5),vec2(.075,1.5),fw),clamp((.36-(s-2.9)*.36-abs(u))/fw.x+.5,0.,1.)*step(2.9,s)*step(s,3.9)));
    if(b>1.5){ float sg=mod(floor(b/2.),2.)>.5?-1.:1.; vec2 r=vec2(u*sg,s); p=max(p,box2(r,vec2(0.,.8),vec2(.075,.8),fw)); p=max(p,box2(r,vec2(.22,1.62),vec2(.26,.075),fw)); p=max(p,clamp((.34-(r.x-.42)*.62-abs(r.y-1.62))/fw.y+.5,0.,1.)*step(.42,r.x)*step(r.x,.97)); } gPaint=p; }
  float wear=smoothstep(.12,.5,nf.a*.75+nf.r*.35); gPaint*=.55+.42*wear; c=mix(c,vec3(.84,.84,.80),gPaint); gRough=mix(gRough,.62,gPaint); return c;
}
// weather (shobhavo.js): rain darkens the ground and makes it shine, with puddles on the roads; snow lies on grass and pavements, on the roads it is grey slush with the wheel tracks bare
vec3 ground(){
  vec3 c=ground0(); if(uWet+uSnow<.002) return c;
  float k=vK.x; vec2 w=vW.xz; vec4 nz=texture2D(tNz,w*.0043); vec4 nf=texture2D(tNz,w*.047); float road=step(1.5,k)*step(k,6.5);
  float pud=smoothstep(.52,.68,nz.b*.72+nf.g*.34)*mix(.5,1.,road), wet=uWet*(1.-uSnow*.6);
  c*=1.-wet*mix(.30,.40,road)-wet*pud*.16; gRough=mix(gRough,mix(.40,.07,pud),wet*(1.-gPaint*.4));
  if(uSnow>.002){ float cov=k<.5?.95:k<1.5?.6:road>.5?.42+.3*nf.r:.75;
    if(k>2.5&&k<3.5){ float lf=mod(vK.y,8.), lb=floor(vK.y/8.), W=vK.w/8., lw=W/max(1.,lf+lb), f=(fract(vT.x/lw)-.5)*lw, t=abs(abs(f)-.78); cov*=1.-.8*exp(-t*t*26.); }
    float m=smoothstep(.2,.8,uSnow*cov*1.15+(nz.g-.5)*.45+(nf.r-.5)*.2); vec3 sc=vec3(.86,.89,.93)*(.9+nf.r*.12); if(road>.5) sc=mix(vec3(.50,.51,.53),sc,smoothstep(.3,.8,nf.b+nz.r*.3));
    c=mix(c,sc,m); gRough=mix(gRough,.8,m); }
  return c;
}
`;
export function groundMaterial(tex, hi) {
  const m = hi ? new THREE.MeshStandardMaterial({ roughness: .93, metalness: 0, envMapIntensity: .35 }) : new THREE.MeshLambertMaterial();
  const u = { tYer: { value: tex.yer }, tMask: { value: null }, tNz: { value: tex.nz }, uTile: { value: new THREE.Vector4(0, 0, 200, 3) }, uHi: { value: hi ? 1 : 0 }, uWet: WX.wet, uSnow: WX.snow, uMaysa: WX.grass };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + VTX).replace("#include <project_vertex>", "#include <project_vertex>\n vK=aK; vT=aT; vW=(modelMatrix*vec4(transformed,1.)).xyz; gl_Position.z-=(aK.x>3.5&&aK.x<6.5?4.5e-6:aK.x>2.5&&aK.x<3.5?2.2e-6:aK.x>.5&&aK.x<1.5?1.2e-6:0.)*gl_Position.w;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + FRG).replace("#include <map_fragment>", "diffuseColor.rgb=ground();").replace("#include <roughnessmap_fragment>", "float roughnessFactor=gRough;");
  };
  m.customProgramCacheKey = () => "yer" + hi; m.userData.u = u;
  return m;
}

// ---- masks: what lies on the ground of a tile (red paving, green asphalt, blue grass, black bare soil)
const PX = (z) => (v) => (v + 3) * z;
export function paintMask(cv, M, t, G, size) {
  cv.width = cv.height = size; const c = cv.getContext("2d", { alpha: false, willReadFrequently: false }), z = size / (M.T + 6), q = PX(z);
  c.fillStyle = "#000"; c.fillRect(0, 0, size, size); c.lineJoin = "round"; c.lineCap = "round";
  const path = (rings) => { c.beginPath(); for (const r of rings) { for (let i = 0; i < r.length; i += 2) i ? c.lineTo(q(r[i]), q(r[i + 1])) : c.moveTo(q(r[i]), q(r[i + 1])); c.closePath(); } };
  const base = ["#000094", "#000078", "#000020", "", "#0000e0"];
  for (const g of G.g) { path(g.p); c.fillStyle = base[g.kind]; c.fill("evenodd"); }
  const A = M.areas(t), col = ["#0000ff", "#0000ff", "#0000ff", "#0000c0", "#ff0000", "#ff0000", "#00ff00", "#ff0000", "#000012", "#00005c"]; // 8 bare soil, 9 dry grass (the governor's district)
  for (const a of A) if (a.kind < 5) { path(a.p); c.fillStyle = col[a.kind]; c.fill("evenodd"); }
  // along the kerb: a strip of grass with trees, then the pavement
  const T = M.T, edge = (a, b, i, j) => (a[i] === 0 && a[j] === 0) || (a[i] === T && a[j] === T) || (a[i + 1] === 0 && a[j + 1] === 0) || (a[i + 1] === T && a[j + 1] === T);
  for (const g of G.g) { if (g.kind === 4) continue; c.save(); path(g.p); c.clip("evenodd"); const old = g.kind === 2, far = old ? 3.4 : 5.2, near = old ? 1.1 : 1.9; for (const [w, s] of [[far, old ? "#780000" : "#ff0000"], [near, old ? "#000048" : "#0000d8"]]) { c.strokeStyle = s; c.lineWidth = w * 2 * z; c.beginPath(); for (const r of g.p) for (let i = 0, n = r.length; i < n; i += 2) { const j = (i + 2) % n; if (edge(r, r, i, j)) continue; c.moveTo(q(r[i]), q(r[i + 1])); c.lineTo(q(r[j]), q(r[j + 1])); } c.stroke(); } c.restore(); }
  for (const a of A) if (a.kind >= 5) { path(a.p); c.fillStyle = col[a.kind]; c.fill("evenodd"); }
  const L = M.lanes(t), line = (p) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) i ? c.lineTo(q(p[i]), q(p[i + 1])) : c.moveTo(q(p[i]), q(p[i + 1])); };
  for (const l of L) if (l.type === 4) { line(l.p); c.strokeStyle = "#ff0000"; c.lineWidth = Math.max(1.2, l.w * z); c.stroke(); }
  for (const l of L) if (l.type === 3) { line(l.p); c.strokeStyle = "#ff0000"; c.lineWidth = (l.w + 3) * z; c.stroke(); }
  for (const l of L) if (l.type === 2) { line(l.p); c.strokeStyle = "#ff0000"; c.lineWidth = (l.w + .7) * z; c.stroke(); }
  for (const l of L) if (l.type === 2) { line(l.p); c.strokeStyle = "#00ff00"; c.lineWidth = l.w * z; c.stroke(); }
  return L;
}

// ---- ribbons of road surface along the graph
/** left and right normals at the points of a road so that ribbons do not tear at bends */
export function stations(M, e, s0, s1, step) {
  const S = [], c = e.c; for (let k = 0; k < c.length; k++) if (c[k] > s0 + .3 && c[k] < s1 - .3) S.push(c[k]); S.push(s0, s1); S.sort((a, b) => a - b);
  const out = []; for (let i = 0; i < S.length; i++) { out.push(S[i]); if (i + 1 < S.length) { const n = Math.ceil((S[i + 1] - S[i]) / step); for (let j = 1; j < n; j++) out.push(S[i] + (S[i + 1] - S[i]) * j / n); } }
  const a = {}, b = {}; return out.map((s) => { M.at(e, Math.max(0, s - .4), a); M.at(e, Math.min(e.len, s + .4), b); let dx = a.dx + b.dx, dz = a.dz + b.dz; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const k = 1 / Math.max(.6, dx * b.dx + dz * b.dz); M.at(e, s, a); return { s, x: a.x, z: a.z, dx, dz, nx: -dz * k, nz: dx * k }; });
}
export const flagsOf = (e, s) => (e.one ? 1 : 0) | (s > e.len - e.cb - (e.zb ? 7.2 : 1.2) - 22 ? 2 : 0) | (!e.one && s < e.ca + (e.za ? 7.2 : 1.2) + 22 ? 4 : 0) | (e.cls === 0 || e.w >= 6.5 ? 8 : 0);
export function ribbon(m, M, e, A, B, y = 0) {
  const k = [3, e.lf + e.lb * 8, flagsOf(e, (A.s + B.s) / 2), Math.round(e.w * 8)], h = e.w / 2, ya = y || M.height(e, A.s), yb = y || M.height(e, B.s);
  const a = m.v(A.x - A.nx * h, ya, A.z - A.nz * h, 0, 1, 0, k, 0, A.s), b = m.v(A.x + A.nx * h, ya, A.z + A.nz * h, 0, 1, 0, k, e.w, A.s), c = m.v(B.x + B.nx * h, yb, B.z + B.nz * h, 0, 1, 0, k, e.w, B.s), d = m.v(B.x - B.nx * h, yb, B.z - B.nz * h, 0, 1, 0, k, 0, B.s); m.quad(a, b, c, d);
}
/** a flat painted patch on road e: from s0 to s1 along it, u0 to u1 metres from its left edge */
export function patch(m, M, e, s0, s1, u0, u1, k, mode = 0) {
  const A = M.at(e, s0, {}), B = M.at(e, s1, {}), h = e.w / 2, y = M.height(e, (s0 + s1) / 2), uv = mode === 1 ? [[-(u1 - u0) / 2, 0], [(u1 - u0) / 2, 0], [(u1 - u0) / 2, s1 - s0], [-(u1 - u0) / 2, s1 - s0]] : mode === 2 ? [[(u1 - u0) / 2, s1 - s0], [-(u1 - u0) / 2, s1 - s0], [-(u1 - u0) / 2, 0], [(u1 - u0) / 2, 0]] : [[u0, 0], [u1, 0], [u1, s1 - s0], [u0, s1 - s0]];
  const P = (o, u) => [o.x - o.dz * (u - h), o.z + o.dx * (u - h)], q = [P(A, u0), P(A, u1), P(B, u1), P(B, u0)].map(([x, z], i) => m.v(x, y, z, 0, 1, 0, k, uv[i][0], uv[i][1])); m.quad(q[0], q[1], q[2], q[3]);
}

/** splits all roads into pieces and hands them to the tiles; also zebras, stop lines and arrows */
export function layRoads(M) {
  const L = Array.from({ length: M.NT }, () => ({ rib: [], pat: [] })), add = (x, z, k, v) => { const t = M.tileAt(x, z); if (t >= 0) L[t][k].push(v); };
  for (const e of M.E) {
    if (e.inner) continue; const s0 = e.ca, s1 = e.len - e.cb; if (s1 - s0 < .5) continue; const zs = e.ca + (e.za ? 7.2 : 1.2), ze = e.len - e.cb - (e.zb ? 7.2 : 1.2);
    const st = stations(M, e, s0, s1, 22); for (let i = 1; i < st.length; i++) if (!e.prof || (Math.abs(M.height(e, st[i - 1].s)) < .01 && Math.abs(M.height(e, st[i].s)) < .01)) add((st[i].x + st[i - 1].x) / 2, (st[i].z + st[i - 1].z) / 2, "rib", [e, st[i - 1], st[i]]);
    const lit = (n) => M.N[n].c >= 0 && M.C[M.N[n].c].lit, lw = e.lw, mid = e.lb * lw, o = {}; const put = (s, a) => { M.at(e, s, o); if (!e.prof || Math.abs(M.height(e, s)) < .01) add(o.x, o.z, "pat", [e, ...a]); };
    if (lit(e.b) || e.zb) put(ze, [ze - .2, ze + .2, e.one ? .1 : mid + .12, e.w - .1, [5], 0]);
    if (!e.one && (lit(e.a) || e.za)) put(zs, [zs - .2, zs + .2, .1, mid - .12, [5], 0]);
    const arrows = (n, end) => { const c = lit(end ? e.b : e.a), len = s1 - s0; if (!c || n < 2 || len < 46 || e.cls) return; for (const d of [9, 30]) if (len > d + 30) for (let i = 0; i < n; i++) { const kind = i === 0 ? (n > 2 ? 2 : 3) : i === n - 1 ? 5 : 1, u = end ? mid + (i + .5) * lw : mid - (i + .5) * lw, s = end ? ze - d - 4 : zs + d; put(s, [s, s + 4, u - .7, u + .7, [6, kind], end ? 1 : 2]); } };
    arrows(e.lf, 1); if (!e.one) arrows(e.lb, 0);
  }
  for (const z of M.Z) { const e = M.E[z.e]; if (z.kind) { for (const [d, a, b] of e.one ? [[-1, .1, e.w - .1]] : [[-1, e.lb * e.lw + .1, e.w - .1], [1, .1, e.lb * e.lw - .1]]) { const s = z.s + d * 3.6; add(z.x, z.z, "pat", [e, s - .2, s + .2, a, b, [5], 0]); } } add(z.x, z.z, "pat", [e, z.s - 2, z.s + 2, .15, e.w - .15, [4, z.school ? 1 : 0, 0, 32], 0]); }
  return L;
}

/** ground of one tile: {geo, mask painter} */
export function buildGround(M, t, G, roads, painted) {
  const m = new Mesh3(), ox = M.tileX(t), oz = M.tileZ(t), T = M.T;
  if (G.road) { if (G.r.length) for (const p of G.r) fill(m, p, 0, [2], ox, oz); else { const a = m.v(ox, 0, oz, 0, 1, 0, [2]), b = m.v(ox + T, 0, oz, 0, 1, 0, [2]), c = m.v(ox + T, 0, oz + T, 0, 1, 0, [2]), d = m.v(ox, 0, oz + T, 0, 1, 0, [2]); m.quad(a, d, c, b); } }
  const cuts = M.X.cuts.filter((q) => q.b[1] > ox && q.b[0] < ox + T && q.b[3] > oz && q.b[2] < oz + T).map((q) => ({ p: Array.from(q.p, (v, i) => v - (i % 2 ? oz : ox)), b: [q.b[0] - ox, q.b[1] - ox, q.b[2] - oz, q.b[3] - oz] }));
  for (const g of G.g) fill(m, g.p, YK, [0, g.kind], ox, oz, cuts.length ? cuts : null);
  const inW = (x, z) => { for (const w of G.w) { const r = w[0]; let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i + 1] > z !== r[j + 1] > z && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; if (c) return true; } return false; };
  for (const g of G.g) for (const r of g.p) { let s = 0; for (let i = 0, n = r.length; i < n; i += 2) {
    const j = (i + 2) % n, x0 = r[i], z0 = r[i + 1], x1 = r[j], z1 = r[j + 1], l = Math.hypot(x1 - x0, z1 - z0); if (l < .05) continue;
    if ((x0 === 0 && x1 === 0) || (x0 === T && x1 === T) || (z0 === 0 && z1 === 0) || (z0 === T && z1 === T)) continue;
    const ix = -(z1 - z0) / l, iz = (x1 - x0) / l, X = ox + (x0 + x1) / 2, Z = oz + (z0 + z1) / 2, k = [1, painted(X, Z) ? 1 : 0], wet = G.w.length && inW((x0 + x1) / 2 - ix * .4, (z0 + z1) / 2 - iz * .4), y0 = wet ? -1.9 : 0, kk = wet ? [7] : k, s1 = s + l;
    const a = m.v(ox + x0, y0, oz + z0, -ix, 0, -iz, kk, 0, s), b = m.v(ox + x1, y0, oz + z1, -ix, 0, -iz, kk, 0, s1), c = m.v(ox + x1, YK, oz + z1, -ix, 0, -iz, kk, 0, s1), d = m.v(ox + x0, YK, oz + z0, -ix, 0, -iz, kk, 0, s); m.quad(b, a, d, c);
    const w = .17, e0 = m.v(ox + x0, YK, oz + z0, 0, 1, 0, k, 0, s), e1 = m.v(ox + x1, YK, oz + z1, 0, 1, 0, k, 0, s1), e2 = m.v(ox + x1 + ix * w, YK, oz + z1 + iz * w, 0, 1, 0, k, .2, s1), e3 = m.v(ox + x0 + ix * w, YK, oz + z0 + iz * w, 0, 1, 0, k, .2, s); m.quad(e0, e3, e2, e1); s = s1;
  } }
  for (const [e, a, b] of roads.rib) ribbon(m, M, e, a, b, 1e-9);
  for (const [e, ...a] of roads.pat) patch(m, M, e, ...a);
  return m.geometry();
}
