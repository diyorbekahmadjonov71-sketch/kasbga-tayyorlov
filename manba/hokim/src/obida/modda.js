// Taniqli joylarning moddalari: bitta shader, modda raqami nuqtadagi aM.x da. Naqshlar metrda hisoblanadi, uzoqda o'chib ketmasdan tekislanadi.
// 0 bo'yoq/suvoq, 1 qovurg'ali metall (a: qadam, 2 sm), 2 oyna devor (a, b: katak, 5 sm; c: rom, toq son bo'lsa ichi bir tekis yoritilgan zal), 3 g'isht, 4 tosh plita (a, b: 5 sm; c: silliqlik), 5 yotiq panjara (a: sm), 6 yog'och taxta (a: sm),
// 7 yer rasmi (a: qatlam, b: 1 metrga necha marta, 0.01), 8 o'rindiqlar, 9 maydon maysasi, 10 yugurish yo'lagi, 11 chiroq (a: kuchi), 12 xona derazasi (a, b: katak; c: parda), 13 kechasi yonadigan qobiq, 14 tik panjara (a: sm), 15 beton, 16 mato tom (a: 1 bo'lsa kechasi oq-binafsha), 17 zina yuzi, 18 to'q plitka orasida oq kvadratlar, 19 hovuz suvi, 20 Chorsu gumbazi, 21 o'yma naqsh (a: dm), 22 meva uyumi yoki gullar (a: sm; 10 bo'lsa gul: qorda quriydi), 23 kesma metall qobiq (a: dm), 24 marmardagi naqsh (a: dm), 25 tosh panjara (a: dm), 26 yulduzli koshin (a: dm), 27 sirli g'ishtli naqsh (a: 0,7 sm), 28 koshinli gumbaz tangachalari (a: dm). Raqamga 100 qo'shilgan bo'lsa, kechasi pastdan yoritiladi (0 da a: kechasi yonib turgan devor)
/** seconds, for water */
export const uT = { value: 0 };
export const NOISE = `float hash12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }`;
const HEAD = `
varying vec3 vCl; varying float vAo; flat varying vec4 vMm; varying vec2 vUu; varying vec3 vWp;
`;
const FRAG = NOISE + `
uniform sampler2D tNz; uniform sampler2D tSky; uniform mediump sampler2DArray tYer; uniform float uNight; uniform float uSkyK; uniform float uSnow; uniform float uWet; uniform float uT; uniform vec3 uGlow;
float gR; float gM; float gG; vec3 gL; vec2 gB; float gT;
float ln2(float d,float hw,float fw){ return clamp((hw-abs(d))/fw+.5,0.,1.)*min(1.,2.*hw/fw+.12); }
vec3 obida(){
  float id=vMm.x, lit=step(99.5,id); id-=lit*100.; vec2 u=vUu, fw=max(fwidth(vUu),vec2(.0004)); vec3 c=pow(vCl,vec3(2.2)); gR=.86; gM=0.; gG=0.; gL=vec3(0.); gB=vec2(0.); gT=0.;
  vec4 n1=texture2D(tNz,vec2(vWp.x+vWp.z,vWp.y*1.3)*.047), n2=texture2D(tNz,vWp.xz*.0131+vWp.y*.009), n3=texture2D(tNz,vec2((vWp.x-vWp.z)*.31,vWp.y*.043));
  float dirt=(.9+.2*n1.r)*(.93+.14*n2.g), run=smoothstep(.55,.95,n3.r);
  if(id<.5){ c*=dirt; c*=1.-run*.09; if(vMm.y>.5) gL=c*vec3(1.,.80,.52)*vMm.y*.011*uNight; }
  else if(id<1.5||(id>12.5&&id<13.5)){ // ribbed metal: flat pans between standing seams
    float s=vMm.y*.02, k=clamp(1.45-fw.x/s*1.7,0.,1.), x=fract(u.x/s)-.5, d=(.5-abs(x))*s, w=min(.10,s*.13); float seam=1.-smoothstep(w*.3,w,d), pan=hash12(vec2(floor(u.x/s),3.)); gB.x=-sin(x*6.2832)*k*.42;
    c*=mix(.90,1.-.42*seam,k)*(.96+.07*pan)*(.95+.10*n2.r)*(1.-run*.05); gR=.42+.10*n1.g; gM=.55; if(id>5.){ float b=.80+.35*n2.b+.10*sin(u.x*.21); gL=uGlow*b*uNight*mix(1.,.72+.28*(1.-seam),k); } }
  else if(id<2.5){ // curtain wall
    vec2 g=vMm.yz*.05, q=u/g, i=floor(q), f=(q-i-.5)*g; float fr=1.-(1.-ln2(abs(f.x)-g.x*.5,.032,fw.x))*(1.-ln2(abs(f.y)-g.y*.5,.032,fw.y)), h=hash12(i+7.3), h2=hash12(i.yx*1.7+3.1); vec3 fc=vec3(vMm.w/255.); fc*=fc;
    gG=1.-fr; gR=mix(.08,.5,fr); c=mix(c*(.62+.55*h),fc,fr); float on=step(1.-uNight*.42,h2); gL=mix(vec3(1.,.76,.46),vec3(.88,.94,1.),step(.6,h))*gG*on*uNight*(.35+.65*h)*(.5+.5*smoothstep(-.5,.5,f.y/g.y)); if(mod(vMm.w,2.)>.5){ vec4 z=texture2D(tNz,vec2(u.x*.021,u.y*.06+.3)); gL=vec3(1.,.80,.55)*gG*uNight*(.16+.62*z.r*smoothstep(.0,1.,fract(u.y/4.4)+.25))*(.85+.3*h); } }
  else if(id<3.5){ // brick, running bond
    vec2 b=vec2(.255,.0775); float r=floor(u.y/b.y); vec2 q=vec2(u.x/b.x+.5*mod(r,2.),u.y/b.y), i=floor(q), f=(q-i-.5)*b; float k=clamp(1.3-fw.y/b.y*2.3,0.,1.), mo=max(ln2(abs(f.x)-b.x*.5,.0055,fw.x),ln2(abs(f.y)-b.y*.5,.0055,fw.y)), h=hash12(i), h2=hash12(i+91.7), t=vMm.y/255.;
    vec3 bc=c*(1.+(h-.5)*mix(.22,.62,t)); bc=mix(bc,bc*vec3(1.10,.97,.80),h2*.7); bc=mix(bc,bc*vec3(.66,.60,.58),step(.90,h2)*.75*t); bc*=.93+.16*texture2D(tNz,u*1.7).r; vec3 mc=mix(c,vec3(.56,.53,.47),.55)*.86; c=mix(mix(c*.985,mc,.12),mix(bc,mc,mo),k); gB=vec2(sign(f.x)*smoothstep(b.x*.5-.016,b.x*.5-.004,abs(f.x)),sign(f.y)*smoothstep(b.y*.5-.014,b.y*.5-.003,abs(f.y)))*k*k*.55; c*=dirt*(1.-run*.10); gR=.93; }
  else if(id<4.5){ // stone slabs
    vec2 g=vMm.yz*.05; float r=floor(u.y/g.y); vec2 q=vec2(u.x/g.x+.5*mod(r,2.)*step(vMm.w,127.),u.y/g.y), i=floor(q), f=(q-i-.5)*g; float jo=max(ln2(abs(f.x)-g.x*.5,.004,fw.x),ln2(abs(f.y)-g.y*.5,.004,fw.y)), h=hash12(i+3.7), sp=texture2D(tNz,u*3.1).r, s2=texture2D(tNz,u*.83+h).g; float po=mod(vMm.w,128.)/127.; float lt=smoothstep(.55,.85,c.g); c*=mix(.90,.97,lt)+mix(.18,.05,lt)*h; c*=mix(.84+.22*sp+.12*s2,.93+.06*sp+.05*s2,lt); c*=1.-jo*.45; c*=dirt; gR=mix(.85,.22,po); gG=po*.45*(1.-jo); gT=1.; }
  else if(id<5.5){ float s=vMm.y*.01, x=fract(u.y/s), k=clamp(1.4-fw.y/s*1.5,0.,1.); float sh=smoothstep(.0,.62,x)*(1.-smoothstep(.86,1.,x)); c*=mix(.52,.22+.95*sh,k)*(.93+.14*n2.r); gB.y=(x-.4)*k*.6; gR=.5; gM=.35; }
  else if(id<6.5){ float s=vMm.y*.01, i=floor(u.x/s), x=fract(u.x/s)-.5, k=clamp(1.4-fw.x/s*1.5,0.,1.), h=hash12(vec2(i,floor(u.y/2.7+hash12(vec2(i,3.))*9.))); float g=texture2D(tNz,vec2(u.x*2.3+h*9.,u.y*.17)).r; c*=(.72+.5*h)*(.76+.44*g); c*=1.-ln2(abs(x)*s-s*.5,.008,fw.x)*.75*k; gB.x=x*.35*k; gR=.62; }
  else if(id<7.5){ float s=vMm.z*.01; vec3 a=texture(tYer,vec3(u*s,vMm.y)).rgb; if(vMm.y<.5) a=a*.6+texture(tYer,vec3(u.yx*s*.27+.37,0.)).rgb*.4; if(vMm.y>1.5&&vMm.y<2.5) a=a*.62+texture(tYer,vec3(u.yx*s*.27,2.)).rgb*.5; c*=a*(.82+.30*n2.g); gR=.92; gT=1.; }
  else if(id<8.5){ // rows of seats: v counts rows, u in metres; the colour of the block comes with the point
    float r=floor(u.y), y=u.y-r, s=.5, i=floor(u.x/s), x=(fract(u.x/s)-.5)*s, k=clamp(1.3-fw.x/s*1.4,0.,1.)*clamp(1.4-fw.y*1.5,0.,1.); float seat=(1.-smoothstep(.19,.215,abs(x)))*smoothstep(.12,.17,y)*(1.-smoothstep(.70,.76,y)), h=hash12(vec2(i,r)); vec3 conc=vec3(.43,.42,.40)*(.85+.25*n1.r), sc=c*(.80+.34*h)*(.72+.55*smoothstep(.15,.7,y)); if(vMm.y>.5) sc=c; c=mix(mix(conc,sc,.70)*.92,mix(conc*(.75+.35*step(y,.12)),sc,seat),k); gR=.55; }
  else if(id<9.5){ float st=step(.5,fract(u.x/11.)); c=texture(tYer,vec3(u*.21,2.)).rgb*.62+texture(tYer,vec3(u.yx*.057,2.)).rgb*.5; c*=mix(vec3(.62,1.02,.40),vec3(.80,1.22,.52),st)*(.86+.2*n2.r); vec2 e=abs(u), H=vMm.yz*.5; float l=0.; float a=1.; // half the length and half the width of the pitch come in half metres
    vec2 q=H-e; float f=max(fw.x,fw.y); float in1=step(-.06,q.x)*step(-.06,q.y); l=max(l,ln2(q.x,.06,f)*in1); l=max(l,ln2(q.y,.06,f)*in1); l=max(l,ln2(u.x,.06,f)*in1); l=max(l,ln2(length(u)-9.15,.06,f)); l=max(l,ln2(length(u),.13,f));
    for(int z=0;z<2;z++){ vec2 b=z==0?vec2(16.5,20.16):vec2(5.5,9.16); vec2 d=vec2(q.x-b.x,e.y-b.y); l=max(l,ln2(d.x,.06,f)*step(d.y,.06)*in1); l=max(l,ln2(d.y,.06,f)*step(d.x,.06)*in1); } l=max(l,ln2(length(vec2(q.x-11.,u.y))-9.15,.06,f)*step(16.5,q.x)); l=max(l,ln2(length(vec2(q.x-11.,u.y)),.13,f)); c=mix(c,vec3(.86,.88,.84),l*.9); gR=.95; gT=1.; }
  else if(id<10.5){ float w=1.22, i=floor(u.y/w), d=(u.y/w-i)*w; float l=max(ln2(d,.025,fw.y),ln2(d-w,.025,fw.y)); c*=(.88+.2*texture2D(tNz,u*.9).r)*(.9+.2*n2.g); c=mix(c,vec3(.85),l*.85); gR=.9; gT=1.; }
  else if(id<11.5){ gL=c*vMm.y*.04*uNight; c*=.9; gR=.4; }
  else if(id<12.5){ // window of a room: dark glass, a curtain on one side, now and then a lamp
    vec2 g=max(vMm.yz,1.)*.05, i=floor(u/g), f=u/g-i; float h=hash12(i+floor(vWp.xz*.13)*.37+1.3), h2=hash12(i.yx+5.1+floor(vWp.xz*.13)); float cu=smoothstep(.02,.0,f.x-.30*h2)+smoothstep(.98,1.,f.x+.30*fract(h2*7.)); float fold=.80+.20*sin(u.x*38.+h*9.); vec3 room=c*(.45+.5*h), cur=mix(vec3(.62,.60,.55),vec3(.46,.43,.40),h)*fold*(vMm.w/255.); c=mix(room,cur,clamp(cu,0.,1.)*.85); gG=.62; gR=.08; float on=step(1.-uNight*.55,h); gL=mix(vec3(1.,.70,.38),vec3(1.,.86,.66),h2)*on*uNight*(.30+.55*h2)*(cu>.5?.75*fold:1.); }
  else if(id<14.5){ float s=vMm.y*.01, x=fract(u.x/s)-.5, k=clamp(1.4-fw.x/s*1.5,0.,1.); float fin=smoothstep(.30,.24,abs(x)); c*=mix(.62,mix(.13,1.,fin),k)*(.93+.14*n2.r); gB.x=x*fin*k*1.2; gR=.5; gM=.3; }
  else if(id<15.5){ float p=texture2D(tNz,u*.55).r, q=texture2D(tNz,u*2.9).g; c*=(.78+.26*p)*(.88+.2*q)*(1.-run*.22); gR=.94; }
  else if(id<16.5){ c*=.93+.10*n2.r; c*=1.-run*.05; gR=.62; gL=(vMm.y>.5?mix(vec3(.80,.86,1.),vec3(.40,.27,1.),smoothstep(15.5,21.,vWp.y))*.62:uGlow*.55)*uNight*(.75+.35*n2.g); }
  else if(id>27.5){ // scales of a tiled dome: rhombs in rows (a: size, dm)
    float s=vMm.y*.1, aa=max(fw.x,fw.y)/s; vec2 q=u/s; float a=q.x+q.y, b=q.x-q.y; vec2 i=floor(vec2(a,b)), f=fract(vec2(a,b)); float h=hash12(i), e=min(min(f.x,f.y),min(1.-f.x,1.-f.y)), k=clamp(1.5-aa*3.,0.,1.); c*=mix(1.,(.74+.42*h)*mix(.55,1.,smoothstep(.0,.10,e))*(.82+.36*f.x),k)*dirt; gR=.34; gG=.14; }
  else if(id>26.5){ // brick with figures of glazed brick: stepped rhombs (a: size of a brick figure, 0.7 cm)
    float s=vMm.y*.007, aa=max(fw.x,fw.y)/s; vec2 i=floor(u/s), f=abs(fract(u/s)-.5); float a=mod(i.x+i.y,16.), b=mod(i.x-i.y,16.), k=clamp(1.7-aa*2.6,0.,1.), h=hash12(i); vec3 br=c*(.70+.34*h)*dirt, tq=vec3(.05,.30,.34), dk=vec3(.03,.04,.09), wh=vec3(.50,.50,.47);
    float ln=step(a,.5)+step(b,.5), l2=step(abs(a-4.),.5)*step(4.,b)*step(b,12.)+step(abs(b-4.),.5)*step(4.,a)*step(a,12.)+step(abs(a-12.),.5)*step(4.,b)*step(b,12.)+step(abs(b-12.),.5)*step(4.,a)*step(a,12.), l3=step(abs(a-8.),1.5)*step(abs(b-8.),1.5); vec3 o=br; o=mix(o,tq*(.8+.5*h),clamp(l2,0.,1.)); o=mix(o,dk,l3); o=mix(o,mix(dk,wh,step(.5,fract((i.x+i.y*2.)*.5))),clamp(ln,0.,1.)); o*=1.-.30*smoothstep(.40,.48,max(f.x,f.y))*k; c=mix(mix(br,tq*1.6,.22),o,k); gR=.7; gG=.03*l2; }
  else if(id>25.5){ // glazed tiles: eight-pointed stars and crosses in blue, white lines between (a: size of a star, dm)
    float s=vMm.y*.1, aa=max(fw.x,fw.y)/s; vec2 q=fract(u/s)-.5, p=abs(q); float d=min(max(p.x,p.y)-.335,(p.x+p.y)*.7071-.335), k=clamp(1.6-aa*4.5,0.,1.), h=hash12(floor(u/s)), in2=min(max(p.x,p.y)-.13,(p.x+p.y)*.7071-.13), li=ln2(d,.028,aa); vec2 z=abs(fract(u/s+.5)-.5); float cr=min(max(z.x,z.y)-.09,(z.x+z.y)*.7071-.09);
    vec3 dk=vec3(.045,.10,.30), wh=vec3(.70,.74,.76), o=mix(c*.8,c*(.92+.3*h),step(d,0.)); o=mix(o,dk,1.-smoothstep(-aa,aa,-d-.02)*1.); o=mix(o,wh,1.-smoothstep(-aa,aa,in2)); o=mix(o,vec3(.10,.42,.46),1.-smoothstep(-aa,aa,cr)); o=mix(o,wh,li*.9); c=mix(mix(c,mix(dk,wh,.42),.42),o,k)*dirt; gR=.32; gG=.10; }
  else if(id>24.5){ // stone lattice over dark glass (a: size of a figure, dm)
    float s=vMm.y*.1, aa=max(fw.x,fw.y)/s; vec2 q=fract(u/s)-.5, z=fract(u/s+.5)-.5; float l=max(max(ln2(length(q)-.36,.055,aa),ln2(length(z)-.36,.055,aa)),max(ln2(abs(q.x)-abs(q.y),.05,aa),0.)), k=clamp(1.5-aa*7.,0.,1.); vec3 st=vec3(.52,.58,.68); c=mix(mix(vec3(.05,.07,.12),st,.45),mix(vec3(.02,.028,.05),st*dirt,l),k); gL=vec3(1.,.80,.5)*uNight*.10*(1.-l*k); }
  else if(id>23.5){ // painted ornament on marble: rings that pass over each other, eight-leaved flowers (a: size of a figure, dm)
    float s=vMm.y*.1, aa=max(fw.x,fw.y)/s; vec2 q=fract(u/s)-.5, z=fract(u/s+.5)-.5; float a1=length(q), a2=length(z), t1=atan(q.y,q.x), t2=atan(z.y,z.x), k=clamp(1.6-aa*5.,0.,1.), l=max(ln2(a1-.37,.030,aa),ln2(a2-.37,.030,aa)); l=max(l,ln2(a1-.23-.035*cos(t1*8.),.022,aa)); l=max(l,ln2(a2-.23-.035*cos(t2*8.),.022,aa)); float f1=1.-smoothstep(-aa,aa,a1-.12-.035*cos(t1*8.)), f2=1.-smoothstep(-aa,aa,a2-.10-.03*cos(t2*6.)); vec3 bl=vec3(.055,.10,.24), tq=vec3(.05,.33,.42), b=c*dirt; vec3 o=mix(b,bl,l*.85); o=mix(o,tq,f1*.9); o=mix(o,bl,f2*.85); c=mix(mix(b,mix(bl,tq,.35),.40),o,k); gR=.4; gG=.06; }
  else if(id>22.5){ // skin of cut metal: a net of triangles with openings between (a: size of a cell, dm)
    float s=vMm.y*.1, aa=max(fw.x,fw.y); vec2 q=u/s; mat2 k2=mat2(1.,0.,-.57735,1.1547); vec2 t=k2*q, i=floor(t), f=t-i; float up=step(f.x+f.y,1.), h=hash12(i*2.+up), e=up>.5?min(min(f.x,f.y),1.-f.x-f.y):min(min(1.-f.x,1.-f.y),f.x+f.y-1.); float w=mix(.05,.20,h), k=clamp(1.5-aa/s*3.2,0.,1.), o=smoothstep(w-aa/s,w+aa/s,e)*step(.16,hash12(i+up*7.3+3.1)); c=mix(c*dirt,vec3(.018,.024,.032),mix(.42,o,k)); gG=o*k*.35; gR=mix(.5,.15,o); gM=.35*(1.-o); gL=vec3(1.,.82,.58)*uNight*mix(.10,o*.30,k)*step(.35,hash12(floor(i*.25))); }
  else if(id>21.5&&id<22.5){ // heaps of fruit: round things side by side (a: size, cm)
    float s=vMm.y*.01; vec2 q=u/s; q.x+=.5*mod(floor(q.y),2.); vec2 i=floor(q), f=q-i-.5; float r=length(f), h=hash12(i+floor(vWp.xz*3.)); c*=(.62+.6*h)*mix(1.,1.15-1.5*r*r,.8); if(abs(vMm.y-10.)<.5) c=mix(c,vec3(.30,.24,.17)*(.55+.6*h),smoothstep(.1,.45,uSnow)); /* 10: flowers, withered under snow */ gB=-f*.9; gR=.5; }
  else if(id>19.5&&id<20.5){ // the mosaic of the Chorsu dome: x across one of the 32 fields (0 at the metal rib), m metres up along the dome
    vec2 e=vWp.xz-vec2(-2251.4,-252.7); float r=length(e), m=vWp.y<4.8?(vWp.y-4.8):57.5*(.8961-asin(min(.999,r/57.5))), sec=.19635*r, q=abs(fract(u.x+.5)-.5), x=q*sec, ax=(.5-q)*sec, t=q*2., aa=max(max(fwidth(m),fwidth(x)),.01);
    vec3 T=vec3(.135,.44,.41), L=vec3(.37,.66,.54), V=vec3(.165,.185,.40); vec4 z1=texture2D(tNz,vec2(u.x*.7,m*.05)); T*=.80+.45*z1.r; c=mix(T,L*.95,.30*z1.g);
    float b=3.+4.9*pow(smoothstep(.04,.95,t),.75)+.42*sin(t*9.4), g=b+1.5+2.3*smoothstep(.0,.42,t)*(1.-smoothstep(.55,.95,t))+.35*sin(t*12.6+1.); 
    #define S20(a) smoothstep(-aa,aa,a)
    float cl=S20(g-m)*S20(m-b); float cu=length(vec2((ax-.95)*1.05,(m-b-2.7))); cl=max(cl,S20(1.15-cu)*S20(cu-.42)); // the cloud with its curl
    float st=S20(.17-abs(x-(.62+.10*smoothstep(12.,7.,m)*8.*max(0.,.18-t*.2))))*S20(m-6.); cl=max(cl,st*S20(46.-m)); // two pale lines along the rib
    float fl=length(vec2(ax/.95,(m-12.6)/.85)), lob=1.+.10*cos(atan(m-12.6,ax)*6.); cl=max(cl,S20(1.25*lob-fl)); float dr=length(vec2(ax/.42,(m-12.6)/.52)); // the flower between the ribs
    float tw=mix(.52,.16,smoothstep(15.,40.,m))*sec/8., ta=S20(m-15.-.5*(1.-ax/max(tw,.05)))*S20(41.-m); cl=max(cl,ta*S20(tw+.17-ax)*S20(ax-tw)); float vi=max(S20(1.-dr),ta*S20(tw-ax));
    vi=max(vi,S20(b-m)); vi=max(vi,S20(.62-x*1.5-abs(m-5.2)*.75)); c=mix(c,L,cl); c=mix(c,V,vi); c=mix(c,L,S20(.11-abs(m-b+1.05))*.9);
    vec2 k=vec2(u.x*sec/.11,m/.11), ki=floor(k); float f2=clamp(1.4-aa/.11*1.2,0.,1.), h=hash12(ki); c*=mix(1.,.72+.5*h,mix(.35,1.,f2)); vec2 kf=abs(fract(k)-.5); c*=1.-.35*f2*smoothstep(.40,.48,max(kf.x,kf.y)); c*=1.-.10*ln2(fract(m/1.25)*1.25-.02,.03,aa); c*=(.88+.2*n2.r)*(1.-run*.06); gR=.42; gG=.10; }
  else if(id>20.5){ // carved plaster: stars in circles, cut a finger deep (a: size of one figure, dm)
    float s=vMm.y*.1; vec2 q=(fract(u/s)-.5)*2.; float r=length(q), t=atan(q.y,q.x), k=clamp(1.5-fw.x/s*9.,0.,1.), st=cos(t*8.)*.10+.46, l=max(ln2(r-st,.05,fw.x/s*2.),max(ln2(r-.86,.05,fw.x/s*2.),ln2(r-.2,.05,fw.x/s*2.))), e=ln2(abs(q.x)-abs(q.y),.07,fw.x/s*2.)*step(.86,r); float h=max(l,e); c*=dirt*mix(.86,.66+.42*h,k); gB=q*(h-.5)*k*.5; }
  else if(id>18.5&&id<19.5){ // water of a pool: small waves that move, the sky in it
    float a=texture2D(tNz,vWp.xz*.13+vec2(uT*.021,uT*.013)).r, b=texture2D(tNz,vWp.xz*.31-vec2(uT*.017,-uT*.029)).g, d=texture2D(tNz,vWp.xz*.77+vec2(-uT*.05,uT*.041)).r; gB=(vec2(a+d*.6,b+a*.6)-.8)*.12; c*=.60+.14*a+.08*b; gR=.10; gG=.62; }
  else if(id>17.5){ vec2 i=floor(u/.5), f=(u/.5-i-.5)*.5; float w=mod(i.x+i.y,2.)*step(.5,mod(i.y,2.)+mod(i.x,2.)*.6), k=clamp(1.4-fw.y*2.,0.,1.); float sq=ln2(max(abs(f.x),abs(f.y)),.17,max(fw.x,fw.y))*w, jo=max(ln2(abs(f.x)-.25,.004,fw.x),ln2(abs(f.y)-.25,.004,fw.y)); c*=(.8+.3*hash12(i))*(.85+.25*texture2D(tNz,u*2.1).r); c=mix(c,vec3(.72,.71,.67),mix(.10,sq,k)); c*=1.-jo*.35*k; gR=.8; gT=1.; }
  else { float s=vMm.y*.01, y=fract(u.y/s), k=clamp(1.4-fw.y/s*1.5,0.,1.); c*=(.86+.2*texture2D(tNz,u*1.3).r)*mix(.90,1.-.42*smoothstep(.86,1.,y)+.10*smoothstep(.10,.0,y),k); gR=.85; gT=1.; }
  if(lit>.5) gL+=c*vec3(1.,.83,.60)*uNight*(.07+.34*exp(-max(vWp.y,0.)*.10))*(.8+.4*n2.b); // floodlights at its foot
  return c;
}
`;
const BUMP = `
 { vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); if(abs(gB.x)+abs(gB.y)>.001){ vec3 q0=dFdx(-vViewPosition), q1=dFdy(-vViewPosition); vec2 s0=dFdx(vUu), s1=dFdy(vUu); vec3 a=q0*s1.y-q1*s0.y, b=q1*s0.x-q0*s1.x; float d=sign(s0.x*s1.y-s1.x*s0.y); a*=d; b*=d; normal=normalize(normal+gB.x*normalize(a+1e-7)+gB.y*normalize(b+1e-7)); }
   float up=smoothstep(.35,.75,wn.y); float sn=uSnow*up; if(sn>.01){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.93),smoothstep(.15,.7,sn+(texture2D(tNz,vWp.xz*.05).r-.5)*.3)); gG*=1.-sn; }
   if(uWet>.01){ diffuseColor.rgb*=1.-uWet*(.12+.20*up)*(1.-uSnow*.6)*(1.-gG); } }
`;
const OUT = `
 { vec3 vv=normalize(vWp-cameraPosition), nn=normalize((vec4(normal,0.)*viewMatrix).xyz); if(gG>.01){ vec3 rr=reflect(vv,nn); float fr=.26+.70*pow(1.-max(0.,dot(-vv,nn)),3.); rr.xz+=(texture2D(tNz,vWp.xz*.11+vWp.y*.13).rg-.5)*.025; float az=atan(rr.x,rr.z)*.15915+.5; vec3 sk=texture2D(tSky,vec2(az,clamp(rr.y*.98,.02,.98))).rgb*uSkyK; float hz=.05+.13*texture2D(tNz,vec2(az*3.1,.37)).r+.05*texture2D(tNz,vec2(az*17.,.71)).g; float city=smoothstep(hz+.02,hz-.01,rr.y); vec3 gc=mix(vec3(.10,.13,.08),vec3(.30,.28,.25),texture2D(tNz,vec2(az*9.,.13)).b)*uSkyK*(1.-uNight*.8); sk=mix(sk,gc,city); if(rr.y<0.) sk=mix(sk,vec3(.26,.25,.23)*uSkyK*(1.-uNight*.8),smoothstep(0.,-.12,rr.y)); outgoingLight=mix(outgoingLight,outgoingLight*.5+sk*.95,gG*fr); }
   outgoingLight+=gL; }
#include <opaque_fragment>`;

/** lit: how strong the light at the foot of the walls is at night (materials with +100) */
export function obidaMaterial(T, { tex, env, WX, hi, lit = 1 }) {
  const m = hi ? new T.MeshStandardMaterial({ roughness: .85, metalness: 0, envMapIntensity: .75 }) : new T.MeshLambertMaterial();
  const u = { tNz: { value: tex.nz }, tSky: { value: env.sky }, tYer: { value: tex.yer }, uNight: env.night, uSkyK: env.skyK, uSnow: WX.snow, uWet: WX.wet, uGlow: { value: new T.Vector3(1.0, .80, .92) }, uT };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aC; attribute vec4 aM;" + HEAD).replace("#include <begin_vertex>", "#include <begin_vertex>\n vCl=aC.rgb; vAo=aC.a; vMm=aM; vUu=uv; vWp=(modelMatrix*vec4(position,1.)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + HEAD + FRAG).replace("#include <map_fragment>", "diffuseColor.rgb=obida();").replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(gR,gR*.55,uWet*gT);").replace("#include <metalnessmap_fragment>", "float metalnessFactor=gM;").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + BUMP).replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse*=vAo; reflectedLight.directDiffuse*=.62+.38*vAo;" + (hi ? " reflectedLight.indirectSpecular*=vAo;" : "")).replace("#include <opaque_fragment>", OUT);
    if (lit !== 1) s.fragmentShader = s.fragmentShader.replace("uNight*(.07+.34*exp(", "uNight*" + lit.toFixed(2) + "*(.07+.34*exp(");
  };
  m.customProgramCacheKey = () => "obida" + hi + (lit !== 1 ? lit : ""); m.userData.u = u; return m;
}

/** see-through things: railings, metal fences, glass railings. aF: step of the bars, half their width, height, kind (0 bars and two rails, 1 net, 2 glass pane with a handrail, 3 bars without rails, 4 a jet of water) */
export class Panjara {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.f = []; this.i = []; }
  /** line of world points [x, y, z] (the foot of the fence), h high */
  line(P, h, col, { step = .12, w = .010, kind = 0 } = {}) { const c = [1, 3, 5].map((k) => parseInt(col.slice(k, k + 2), 16)); let u = 0; for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1e-3, nx = (b[2] - a[2]) / l, nz = -(b[0] - a[0]) / l, o = this.p.length / 3; for (const [q, uu, y] of [[a, u, 0], [b, u + l, 0], [b, u + l, h], [a, u, h]]) { this.p.push(q[0], q[1] + y, q[2]); this.n.push(nx, 0, nz); this.u.push(uu, y); this.c.push(c[0], c[1], c[2], 255); this.f.push(step, w, h, kind); } this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); u += l; } return this; }
  /** a jet that rises and falls: two or three crossed strips along the way P = [[x, y, z], ...], half width from w0 to w1; u runs across it from -1 to 1, v along it in metres */
  jet(P, w0, w1, a = .8, col = "#eef6f8") { const c = [1, 3, 5].map((k) => parseInt(col.slice(k, k + 2), 16)), n = P.length, L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2])); const dx = P[n - 1][0] - P[0][0], dz = P[n - 1][2] - P[0][2], l = Math.hypot(dx, dz), S = l < .05 ? [[1, 0, 0], [0, 0, 1], [.7, 0, .7]] : [[-dz / l, 0, dx / l], [0, 1, 0]]; for (const s of S) { const o = this.p.length / 3; for (let i = 0; i < n; i++) { const w = w0 + (w1 - w0) * L[i] / L[n - 1]; for (const q of [-1, 1]) { this.p.push(P[i][0] + s[0] * w * q, P[i][1] + s[1] * w * q, P[i][2] + s[2] * w * q); this.n.push(0, 1, 0); this.u.push(q, L[i]); this.c.push(c[0], c[1], c[2], Math.round(a * 255)); this.f.push(w, 0, L[n - 1], 4); } } for (let i = 0; i + 1 < n; i++) { const k = o + i * 2; this.i.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } return this; }
  mesh(T, mat) { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(this.u, 2)); g.setAttribute("aC", new T.BufferAttribute(new Uint8Array(this.c), 4, true)); g.setAttribute("aF", new T.Float32BufferAttribute(this.f, 4)); g.setIndex(this.i); g.computeBoundingSphere(); return new T.Mesh(g, mat); }
}
export function panjaraMaterial(T, { env, tex }) {
  const m = new T.MeshLambertMaterial({ transparent: true, side: T.DoubleSide, depthWrite: false });
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = uT; s.uniforms.uSkyK = env.skyK; s.uniforms.tNz = { value: tex.nz };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aC; attribute vec4 aF; varying vec4 vC; varying vec4 vF; varying vec2 vU2;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vC=aC; vF=aF; vU2=uv;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vC; varying vec4 vF; varying vec2 vU2; uniform float uT; uniform float uSkyK; uniform sampler2D tNz; float l3(float d,float w,float f){ return clamp((w-abs(d))/f+.5,0.,1.)*min(1.,2.*w/f); }").replace("#include <map_fragment>", `vec2 fw=max(fwidth(vU2),vec2(.0005)); float st=vF.x, x=(fract(vU2.x/st)-.5)*st, y=vU2.y, h=vF.z, a=l3(x,vF.y,fw.x); vec3 col=pow(vC.rgb,vec3(2.2));
      if(vF.w<.5) a=max(a,max(l3(y-h+.03,.022,fw.y),l3(y-.12,.018,fw.y))); else if(vF.w<1.5){ float yy=(fract(y/(st*2.5))-.5)*st*2.5; a=max(a,l3(yy,vF.y,fw.y)); a=max(a,l3(y-h+.03,.025,fw.y)); float p=(fract(vU2.x/2.5)-.5)*2.5; a=max(a,l3(p,.03,fw.x)); } else if(vF.w<2.5){ float p=(fract(vU2.x/1.5)-.5)*1.5; a=max(max(.24,l3(y-h+.025,.028,fw.y)),l3(p,.02,fw.x)); if(a<.3) col=vec3(.62,.72,.74); }
      else if(vF.w>3.5){ float q=texture2D(tNz,vec2(vU2.x*.11+vF.z*.37,y*.045-uT*.16)).r, r=texture2D(tNz,vec2(vU2.x*.29-vF.z*.21,y*.13-uT*.31)).g, e=1.-vU2.x*vU2.x; a=vC.a*clamp(q*1.7+r*1.2-.84,0.,1.)*e*(1.-.45*y/h); col=vec3(.80+.25*r); }
      if(a<.02) discard; diffuseColor=vec4(col,a);`).replace("#include <opaque_fragment>", "if(vF.w>3.5) outgoingLight=diffuseColor.rgb*vec3(.95,.99,1.03)*(.24+.86*min(1.,uSkyK));\n#include <opaque_fragment>");
  };
  m.customProgramCacheKey = () => "panjara"; return m;
}

/** writings: every text once on one sheet, then as many plates with it as wanted. Plain letters only, no emblems of firms or clubs */
export class Yozuv {
  constructor(size = 1024) { this.cv = document.createElement("canvas"); this.cv.width = size; this.cv.height = size; this.x = this.cv.getContext("2d"); this.S = size; this.cy = 2; this.p = []; this.n = []; this.u = []; this.g = []; this.i = []; this.t = new Map(); }
  text(s, col = "#fff", { font = "700 {} Arial, sans-serif", h = 64, back = null, pad = .1 } = {}) { const key = s + col + font + back; if (this.t.has(key)) return this.t.get(key); const c = this.x, f = font.replace("{}", h * .8 + "px"); c.font = f; const w = Math.min(this.S - 4, Math.ceil(c.measureText(s).width + h * pad * 2)); if ((this.cx || 2) + w + 2 > this.S) { this.cx = 2; this.cy += (this.rh || 0) + 3; this.rh = 0; } const x = this.cx || 2, y = this.cy; if (y + h > this.S) console.warn("yozuvlar varag'i to'ldi: " + s); this.rh = Math.max(this.rh || 0, h); this.cx = x + w + 3; if (back) { c.fillStyle = back; c.fillRect(x, y, w, h); } c.fillStyle = col; c.textBaseline = "middle"; c.textAlign = "left"; c.font = f; c.fillText(s, x + h * pad, y + h * .53, w - h * pad * 2); const H = this.S, r = { u0: x / this.S, u1: (x + w) / this.S, v0: 1 - (y + h) / H, v1: 1 - y / H, k: w / h }; this.t.set(key, r); return r; }
  /** plate with the text r: centre x, y in the frame of the list g at depth z, h high; glow: its own light at night 0-1 */
  put(g, r, x, y, z, h, glow = .5) { const w = h * r.k / 2, b = this.p.length / 3, n = [g.s, 0, g.k]; for (const [i, j, u, v] of [[-1, -1, r.u0, r.v0], [1, -1, r.u1, r.v0], [1, 1, r.u1, r.v1], [-1, 1, r.u0, r.v1]]) { const [X, Z] = g.world(x + i * w, z); this.p.push(X, g.Y + y + j * h / 2, Z); this.n.push(...n); this.u.push(u, v); this.g.push(glow); } this.i.push(b, b + 1, b + 2, b, b + 2, b + 3); return this; }
  mesh(T, env) { const t = new T.CanvasTexture(this.cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = new T.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); m.onBeforeCompile = (s) => { s.uniforms.uN2 = env.night; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aG; varying float vG;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vG=aG;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vG; uniform float uN2;").replace("#include <opaque_fragment>", "outgoingLight+=diffuseColor.rgb*vG*(.10+uN2*1.5);\n#include <opaque_fragment>"); }; m.customProgramCacheKey = () => "yozuv"; const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(this.u, 2)); g.setAttribute("aG", new T.Float32BufferAttribute(this.g, 1)); g.setIndex(this.i); g.computeBoundingSphere(); return new T.Mesh(g, m); }
}
