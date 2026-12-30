# Hokim: avtobus va piyodalar. Avtobus har bir mahalla va joyga boradi: u faqat katta yo'lda (avtobus yo'lagi bor yo'lda) yurishi,
# hokim va yo'lovchilar uy ichidan yoki bekat oynasidan o'tmasligi kerak.
# dist/ ichida `python3 -m http.server 8777`, keyin: python3 test/hokim/avtobus.py [necha sayohat] [boshlanish]
import sys, json, subprocess, os
from playwright.sync_api import sync_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 14
K0=int(sys.argv[2]) if len(sys.argv)>2 else 0
PORT=os.environ.get("PORT","8777")
subprocess.run(["npx","esbuild","src/map.js","--bundle","--format=iife","--global-name=MAPA","--outfile=/tmp/mapa.js","--log-level=error"],check=True)
JS=r"""async([N,K0])=>{
 const W=HK_W,M=MAPA,WK=W._wk; W.pause();
 const mains=M.ROADS.filter(r=>r.kind!=="lane");
 const onMain=(x,z)=>mains.some(r=>{const L=Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1]),ux=(r.b[0]-r.a[0])/L,uz=(r.b[1]-r.a[1])/L,px=x-r.a[0],pz=z-r.a[1],t=px*ux+pz*uz;return t>=-r.hw-.12&&t<=L+r.hw+.18&&Math.abs(-px*uz+pz*ux)<=r.hw+.2});
 // turning right the rear wheel may touch the kerb at the very corner of a junction
 const JN=M.GRAPH.filter((n,i)=>n.main&&n.adj.map(j=>M.GRAPH[j]).some(a=>a.main&&a.x!==n.x)&&n.adj.map(j=>M.GRAPH[j]).some(a=>a.main&&a.z!==n.z));
 const kerb=(x,z)=>JN.some(n=>{const a=Math.abs(x-n.x)-1,b=Math.abs(z-n.z)-1;return a>-.05&&b>-.05&&a<.4&&b<.4&&Math.min(a,b)<.35});
 const corners=(g,L,Wd)=>{const f=[Math.sin(g.rotation.y),Math.cos(g.rotation.y)];return [[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,b])=>[g.position.x+f[0]*L/2*a-f[1]*Wd/2*b,g.position.z+f[1]*L/2*a+f[0]*Wd/2*b])};
 const inside=(A,B)=>{for(const P of [A,B])for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4],nx=-(q[1]-p[1]),nz=q[0]-p[0];let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const v of A){const d=v[0]*nx+v[1]*nz;a0=Math.min(a0,d);a1=Math.max(a1,d)}for(const v of B){const d=v[0]*nx+v[1]*nz;b0=Math.min(b0,d);b1=Math.max(b1,d)}if(a1<b0+1e-3||b1<a0+1e-3)return false}return true};
 // real walls of the town (metres): houses, public buildings and what the hokim has built
 const house=(x,z)=>W.town.M.inB(x*8,z*8)>=0||W.sites.inside(x*8,z*8);
 // the bench of a bus shelter and its back
 const glass=(x,z)=>M.STOPS.some(b=>{const ox=x-b.x,oz=z-b.z;if(Math.abs(ox)>1||Math.abs(oz)>1)return false;const u=ox*-b.nz+oz*b.nx,v=ox*b.nx+oz*b.nz;return Math.abs(u)<.22&&v>.156&&v<.178});
 const R={sayohat:0,avtobusli:0,avtobus_yoldan_tashqari:0,avtobus_mashina_ichida:0,qizilda:0,hokim_uy_ichida:0,yolovchi_uy_ichida:0,yolovchi_bekat_oynasida:0,piyoda_uy_ichida:0,eng_uzun_s:0,tugamadi:0,misol:[]};
 const cnt={};const note=m=>{const k=m.split(' ')[0]+m.split(' ')[1];cnt[k]=(cnt[k]||0)+1;if(cnt[k]%8===1&&cnt[k]<50)R.misol.push(m)};
 const places=[...M.MAHALLAS.map(m=>m.id),...Object.keys(M.PLACES)]; let t=1000,from="hokimiyat";
 for(let k=K0;k<K0+N;k++){
  const to=places[(k*7+3)%places.length]; if(to===from)continue;
  const s=M.siteFor("q"+k,to); W.walk.add({id:"x"+k,...s,npc:[s.x,s.z+.3]}); const site=WK.sites["x"+k]; if(!site){R.tugamadi++;note("joy yo'q "+to);continue}
  let done=false; const b=W.walk.takeBus("x"+k); b.done.then(()=>done=true); R.sayohat++; if(b.len)R.avtobusli++;
  let T=0,after=0; const was=new Map();
  while(T<400&&after<8){
   const dt=.05;t+=dt;T+=dt;if(done)after+=dt; W._sim(1,dt); W._walkStep(dt,t); if(((T/dt)|0)%40===0)await 0;
   for(const g of [WK.bus,...W._gone.map(q=>q.g)]){ if(!g||!g.parent)continue; const C=corners(g,...g.userData.dim);
    const bad=C.filter(([x,z])=>!onMain(x,z)&&!kerb(x,z));if(bad.length){R.avtobus_yoldan_tashqari++;note(`yo'ldan tashqari ${from}->${to} ${g.position.x.toFixed(1)},${g.position.z.toFixed(1)} burchak ${bad[0].map(v=>v.toFixed(2))}`)}
    for(const c of W._traffic){if(c.g===g)continue;if(Math.hypot(c.g.position.x-g.position.x,c.g.position.z-g.position.z)>1.7)continue;const d=c.g.userData.dim;if(inside(C,corners(c.g,d[0],d[1]))){R.avtobus_mashina_ichida++;note(`mashina ichida ${from}->${to} ${g.position.x.toFixed(1)},${g.position.z.toFixed(1)} ${c.kind} u${g.rotation.y.toFixed(1)} o${c.g.position.x.toFixed(1)},${c.g.position.z.toFixed(1)} r${c.g.rotation.y.toFixed(1)} v${c.v.toFixed(1)} ride${!!c.ride} dw${(c.dwell||0).toFixed(1)}`)}}
    if(W._simT){const f=[Math.sin(g.rotation.y),Math.cos(g.rotation.y)],was=g._w||(g._w=new Map());for(const L of M.LIGHTS){const al=(L.x-g.position.x)*f[0]+(L.z-g.position.z)*f[1],lat=Math.abs(-(L.x-g.position.x)*f[1]+(L.z-g.position.z)*f[0]);if(lat>1.1||Math.max(Math.abs(f[0]),Math.abs(f[1]))<.98||Math.max(Math.abs(L.x-g.position.x),Math.abs(L.z-g.position.z))<1.9){was.delete(L);continue}const o=was.get(L);const F=1.68+g.userData.dim[0]/2;if(o!==undefined&&o>F&&al<=F&&al>1){if(M.lightState(L,W._simT())[Math.abs(f[0])>.5?"x":"z"]==="r"){R.qizilda++;note("qizilda "+L.x+","+L.z)}}was.set(L,al)}}
   }
   const me=WK.me;if(me.visible&&house(me.position.x,me.position.z)){R.hokim_uy_ichida++;note(`hokim uyda ${from}->${to} ${me.position.x.toFixed(1)},${me.position.z.toFixed(1)}`)}
   for(const p of W._pax){const q=p.g.position;if(house(q.x,q.z)){R.yolovchi_uy_ichida++;note(`yo'lovchi uyda ${q.x.toFixed(1)},${q.z.toFixed(1)}`)} if(!p.board&&glass(q.x,q.z)){R.yolovchi_bekat_oynasida++;note(`oynada bekat ${q.x.toFixed(2)},${q.z.toFixed(2)} pts ${p.pts.map(v=>v.x.toFixed(2)+','+v.z.toFixed(2))} bekat ${M.STOPS.filter(b=>Math.hypot(b.x-q.x,b.z-q.z)<1).map(b=>[b.x.toFixed(2),b.z.toFixed(2),b.nx,b.nz])}`)}}
   for(const p of [...W._peds.map(p=>p.g),...W._walkers])if(house(p.position.x,p.position.z))R.piyoda_uy_ichida++;
  }
  if(!done){R.tugamadi++;const c=WK.busC;note("tugamadi "+from+"->"+to+" qadam "+JSON.stringify(WK.seq&&WK.seq.steps[0]&&WK.seq.steps[0].k)+(c?` avtobus ${c.g.position.x.toFixed(1)},${c.g.position.z.toFixed(1)} v${c.v.toFixed(1)} wait${c.wait.toFixed(1)} from ${JSON.stringify([c.from,c.next,c.nn,c.route.length])} why ${c.why} blk ${c.blk&&c.blk.kind+c.blk.g.position.x.toFixed(1)+','+c.blk.g.position.z.toFixed(1)} ry ${c.g.rotation.y.toFixed(1)} uturn ${c.uturn} wi ${c.wi} dwell ${c.dwell} nodes ${JSON.stringify([c.from,c.next,c.nn].map(i=>[M.GRAPH[i].x,M.GRAPH[i].z]))} yaqin ${W._traffic.filter(o=>o!==c&&Math.hypot(o.g.position.x-c.g.position.x,o.g.position.z-c.g.position.z)<3.5).map(o=>[o.kind,o.g.position.x.toFixed(1),o.g.position.z.toFixed(1),o.v.toFixed(1),(o.wait||0).toFixed(1),o.claim])} peds ${W._peds.filter(o=>Math.hypot(o.g.position.x-c.g.position.x,o.g.position.z-c.g.position.z)<2).length} jam ${!!WK.jam} car ${WK.car.position.x.toFixed(1)},${WK.car.position.z.toFixed(1)} goal ${c.goal&&[c.goal.bx,c.goal.bz,c.goal.bry.toFixed(1)]} claim ${c.claim}`:""));break} R.eng_uzun_s=Math.max(R.eng_uzun_s,Math.round(T)); from=to;
 }
 return JSON.stringify(R,null,1)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":640,"height":400}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:300]))
    pg.goto("http://localhost:"+PORT+"/scene.html#scene=@walk&m=6"); pg.wait_for_function("window.READY||window.HK_W&&HK_W._wk&&HK_W._wk.me",timeout=120000); pg.wait_for_timeout(1500)
    pg.add_script_tag(path="/tmp/mapa.js"); pg.set_default_timeout(560000)
    print(pg.evaluate(JS,[N,K0])); print("xato:",er or "yo'q"); b.close()
