// Ob-havo (taksi va YPX): yomg'ir va qor; Toshkent ob-havosi tanlansa bulut va tuman ham.
// Tomchi va qor parchalari kamera atrofidagi qutida turadi va videokartaning o'zida harakatlanadi (har kadrda protsessor hech narsa hisoblamaydi).
// WX dagi umumiy qiymatlarni yer (shyer.js), osmon (shosmon.js), daraxtlar (shdaraxt.js) va kabina oynasi (shkabina.js) o'qiydi:
// ular materiallar yaratilganda ulanadi, shuning uchun ob-havo almashganda shader qayta tuzilmaydi (o'yin qotmaydi).
// Har o'yin to'plamida modulning o'z nusxasi bor; createWeather qiymatlarni nolga qaytaradi (oldingi o'yindan hech narsa qolmaydi).
import * as THREE from "three";

export const WX = {
  kind: "",
  rain: { value: 0 }, // tomchilar, oynadagi tomchilar, ho'l yo'l: 0..1
  snow: { value: 0 }, // qor parchalari va yerdagi qor: 0..1
  wet: { value: 0 }, // yo'l qanchalik ho'l (qorda ham biroz)
  ov: 0, // osmon qanchalik bulutli
  time: { value: 0 }, // o'yin vaqti, soniya (pauzada to'xtaydi)
  light: { value: 1 }, // kunduz 1, tunda kamroq: tomchi va parchalarning yorqinligi
  wipe: { value: 1.6 }, // oyna tozalagichining bir borib-kelish vaqti, soniya
  grass: { value: new THREE.Vector3(1, 1, 1) }, // maysaning rangi: hokim o'yinidagi fasllar (hkshahar.js), boshqa o'yinlarda o'zgarmaydi
};
/** turi bo'yicha: osmon, tuman, tutilish (1 — quruq yo'l), shahar mashinalarining tezligi */
const KIND = {
  "": { rain: 0, snow: 0, wet: 0, ov: 0, fog: 0, mu: 1, slow: 1, wipe: 1.6 },
  rain: { rain: 1, snow: 0, wet: 1, ov: .9, fog: 1.6, mu: .72, slow: .9, wipe: 1.25 },
  snow: { rain: 0, snow: 1, wet: .35, ov: .82, fog: 2.4, mu: .45, slow: .74, wipe: 1.9 },
  cloud: { rain: 0, snow: 0, wet: 0, ov: .62, fog: 1.25, mu: 1, slow: 1, wipe: 1.6 }, // Toshkent ob-havosi (shvaqt.js): bulutli
  fog: { rain: 0, snow: 0, wet: .15, ov: .75, fog: 3.2, mu: .95, slow: .88, wipe: 1.6 }, // tuman
};

const RAIN_V = `attribute vec4 a; attribute float e; uniform vec3 uCam; uniform vec3 uBox; uniform float uT; uniform vec2 uWind; varying float vA;
void main(){ float sp=9.5*(.8+.4*a.w); vec3 p=a.xyz*uBox; p.y-=uT*sp; p.xz+=uWind*uT*(sp/9.5);
  vec3 o=uCam-uBox*vec3(.5,.4,.5); p=o+mod(p-o,uBox); p-=vec3(uWind.x,-sp,uWind.y)*.042*e;
  float d=distance(p,uCam); vA=(.55+.45*a.w)*smoothstep(.8,2.,d)*(1.-smoothstep(uBox.x*.36,uBox.x*.5,d));
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const RAIN_F = `uniform float uL; varying float vA; void main(){ gl_FragColor=vec4(vec3(.80,.84,.90)*uL,vA*.6);
  #include <colorspace_fragment>
}`;
const SNOW_V = `attribute vec4 a; uniform vec3 uCam; uniform vec3 uBox; uniform float uT; uniform vec2 uWind; uniform float uPx; varying float vA;
void main(){ float sp=1.05*(.7+.6*a.w); vec3 p=a.xyz*uBox; p.y-=uT*sp; p.xz+=uWind*uT*.35; p.x+=sin(uT*1.3+a.w*40.)*.55; p.z+=cos(uT*1.05+a.x*61.)*.55;
  vec3 o=uCam-uBox*vec3(.5,.4,.5); p=o+mod(p-o,uBox); float d=distance(p,uCam);
  vA=smoothstep(.6,1.6,d)*(1.-smoothstep(uBox.x*.34,uBox.x*.5,d)); vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q;
  gl_PointSize=clamp(uPx*(.05+.05*a.w)/max(.5,-q.z),2.5,64.); }`;
const SNOW_F = `uniform float uL; varying float vA; void main(){ float r=length(gl_PointCoord-.5); float k=smoothstep(.5,.12,r); if(k<.01) discard; gl_FragColor=vec4(vec3(.95,.97,1.)*uL,k*vA*.92);
  #include <colorspace_fragment>
}`;

/** n tomchi (har biri ikki uchli chiziq) yoki n parcha (nuqta) */
function cloud(n, line, rnd) {
  const g = new THREE.BufferGeometry(), k = line ? 2 : 1, a = new Float32Array(n * k * 4), p = new Float32Array(n * k * 3), e = new Float32Array(n * k);
  for (let i = 0; i < n; i++) { const r = [rnd(), rnd(), rnd(), rnd()]; for (let j = 0; j < k; j++) { a.set(r, (i * k + j) * 4); e[i * k + j] = j; } }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("a", new THREE.BufferAttribute(a, 4)); if (line) g.setAttribute("e", new THREE.BufferAttribute(e, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e7); return g;
}

/**
 * W: createWorld natijasi. q: sifat (QUALITY). Qaytaradi: set(tur, darhol), update(kamera, dt, o'yin vaqti, renderer), drive va harakat uchun koeffitsientlar.
 * Tur: "" (ochiq), "rain", "snow".
 */
export function createWeather(W, scene, q) {
  WX.kind = ""; WX.rain.value = WX.snow.value = WX.wet.value = WX.ov = 0; WX.time.value = 0; WX.light.value = 1;
  let s = 1234567; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const nR = q.name === "high" ? 30000 : q.name === "mid" ? 18000 : 9000, nS = q.name === "high" ? 14000 : q.name === "mid" ? 9000 : 4500;
  const U = { uCam: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3(44, 24, 44) }, uT: WX.time, uWind: { value: new THREE.Vector2(1.1, .5) }, uL: WX.light, uPx: { value: 600 } };
  const mat = (v, f, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: v, fragmentShader: f, transparent: true, depthWrite: false, fog: false });
  const U2 = { ...U, uBox: { value: new THREE.Vector3(30, 18, 30) } }, rain = new THREE.LineSegments(cloud(nR, true, rnd), mat(RAIN_V, RAIN_F, U)), snow = new THREE.Points(cloud(nS, false, rnd), mat(SNOW_V, SNOW_F, U2)); // snow falls slowly: a smaller box keeps it thick near the eye
  for (const m of [rain, snow]) { m.frustumCulled = false; m.renderOrder = 8; m.geometry.setDrawRange(0, 0); scene.add(m); }
  const cur = { ...KIND[""] }, aim = { ...KIND[""] };
  const apply = () => {
    WX.rain.value = cur.rain; WX.snow.value = cur.snow; WX.wet.value = cur.wet; WX.ov = cur.ov; WX.fog = cur.fog; WX.wipe.value = cur.wipe;
    rain.geometry.setDrawRange(0, Math.round(nR * cur.rain) * 2); snow.geometry.setDrawRange(0, Math.round(nS * cur.snow));
    if (W.drive) W.drive.mu = cur.mu; if (W.traffic) W.traffic.wx = cur.slow;
  };
  const X = {
    get kind() { return WX.kind; },
    get rain() { return WX.rain.value; },
    /** ob-havoni almashtiradi; now: darhol (kun boshida, parda ortida), aks holda bir necha soniyada */
    set(kind = "", now = true) { kind = KIND[kind] ? kind : ""; WX.kind = kind; Object.assign(aim, KIND[kind]); if (now) { Object.assign(cur, aim); apply(); if (W.hour != null) W.setTime(W.hour); } },
    /** har kadrda: kamera, kadr vaqti (soniya) */
    update(cam, dt, t, renderer) {
      WX.time.value = (WX.time.value + Math.min(dt, .1)) % 3000; U.uCam.value.copy(cam.position); /* its own clock: it stands still in the pause and stays small for the card */ WX.light.value = 1 - (W.env.night.value || 0) * .72;
      if (renderer) { const h = renderer.getDrawingBufferSize(tmp).y; U.uPx.value = h * cam.projectionMatrix.elements[5] * .5; }
      let moved = false; for (const k in aim) { const d = aim[k] - cur[k]; if (Math.abs(d) > 1e-4) { cur[k] += d * Math.min(1, dt * .5); moved = true; } else cur[k] = aim[k]; }
      if (moved) { apply(); if (W.hour != null) W.setTime(W.hour); }
    },
    /** chiqishda: sahnadan olib tashlanadi */
    dispose() { for (const m of [rain, snow]) { scene.remove(m); m.geometry.dispose(); m.material.dispose(); } WX.kind = ""; WX.rain.value = WX.snow.value = WX.wet.value = WX.ov = 0; },
  };
  const tmp = new THREE.Vector2();
  return X;
}

/** kabinadagi old oyna ustidagi qatlam: tomchilar (qorda parchalar) va ikkita tozalagich. geo: oynaning o'zi (uv: chapdan o'ngga, pastdan tepaga) */
export function windscreenRain(geo) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uR: WX.rain, uS: WX.snow, uT: WX.time, uL: WX.light, uP: WX.wipe },
    vertexShader: `uniform float uR; uniform float uS; varying vec2 vU; void main(){ vU=uv; gl_Position=(uR+uS)<.002?vec4(0.):projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float uR; uniform float uS; uniform float uT; uniform float uL; uniform float uP; varying vec2 vU;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float since(vec2 p,vec2 c,float L,float a0,float a1,float ph){ vec2 d=p-c; float r=length(d); if(r>L||r<.05) return -1.; float f=clamp((atan(d.y,d.x)-a0)/(a1-a0),0.,1.);
  float s1=acos(1.-2.*f)/6.2832, s2=1.-s1, s=fract(uT/uP+ph); return (s>=s2?s-s2:s>=s1?s-s1:s+1.-s2)*uP; }
float blade(vec2 p,vec2 c,float L,float a0,float a1,float ph){ float s=fract(uT/uP+ph), a=a0+(a1-a0)*.5*(1.-cos(6.2832*s)); vec2 u=vec2(cos(a),sin(a)); float t=clamp(dot(p-c,u),.06,L); return 1.-smoothstep(.004,.008,length(p-c-u*t)); }
void main(){
  vec2 p=vec2((vU.x-.5)*1.45,vU.y*.92); float k=max(uR,uS); vec2 cA=vec2(-.34,.0), cB=vec2(.26,.0); float L=.62, a0=.18, a1=2.75;
  vec4 col=vec4(0.); float cs=.034; vec2 id=floor(p/cs); float r0=h1(id);
  if(r0<k*.82){ vec2 o=(vec2(h1(id+3.1),h1(id+7.7))*.6+.2)*cs, d=p-(id*cs+o); float rad=cs*(.10+.22*h1(id+1.3));
    float gA=since(id*cs+o,cA,L,a0,a1,0.), gB=since(id*cs+o,cB,L,a0,a1,.04), age=gA<0.?gB:gB<0.?gA:min(gA,gB); if(age<0.) age=fract(uT/5.+r0*13.)*5.;
    float due=h1(id+9.2)*uP*(uS>.5?1.6:1.); if(age>due){ float dr=length(d)/rad; if(dr<1.){
      if(uS>uR){ col=vec4(vec3(.93,.95,.98)*uL,smoothstep(1.,.45,dr)*.85); }
      else { float rim=smoothstep(.55,1.,dr)*(1.-smoothstep(.9,1.,dr)); float hl=smoothstep(.35,0.,length(d/rad-vec2(-.35,.4))); col=vec4(mix(vec3(.30,.34,.38),vec3(.92,.95,1.),hl)*uL,(.08+rim*.26+hl*.34)*smoothstep(1.,.86,dr)); } } } }
  float b=max(blade(p,cA,L,a0,a1,0.),blade(p,cB,L,a0,a1,.04)); col=mix(col,vec4(vec3(.05,.055,.06),.96),b);
  if(col.a<.01) discard; gl_FragColor=col;
  #include <colorspace_fragment>
}` });
  const w = new THREE.Mesh(geo, m); w.renderOrder = 6; w.frustumCulled = false; return w;
}

/** daraxt barglari va kartochkalari qorda biroz oqaradi. fn: materialning o'z onBeforeCompile'i; natijani materialga bering: m.onBeforeCompile = snowy(m, fn)
 * (shchiroq.js hamma materiallarning onBeforeCompile'ini o'raydi, shuning uchun eski qiymatni o'qib bo'lmaydi: o'zingiz bering) */
export function snowy(mat, fn) {
  mat.customProgramCacheKey = () => String(fn) + "qor";
  return (sh, r) => { fn(sh, r); sh.uniforms.uSnow = WX.snow; sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uSnow;").replace("#include <opaque_fragment>", "outgoingLight=mix(outgoingLight,dot(outgoingLight,vec3(.3,.59,.11))*vec3(1.04,1.08,1.14)*1.45,uSnow*.42);\n#include <opaque_fragment>"); };
}
