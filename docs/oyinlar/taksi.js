(()=>{var Ng=Object.defineProperty;var Fg=(s,t)=>{for(var e in t)Ng(s,e,{get:t[e],enumerable:!0})};var _f=`/* Hokim: 5 yil \u2014 overlay UI on top of the 3D district */
.hk{position:fixed;inset:0;z-index:50;font:15px/1.5 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#10242a;background:#a9d6ea;overflow:hidden;--t:#0d6b74;--t2:#0a5259;--acc:#e0483e;--gold:#f0b429;--g:#1b8a4c;--b:#c9372f;--m:#b37609;--paper:#fffdf6;--glass:rgba(255,253,246,.93);--line:rgba(16,36,42,.12)}
.hk *{box-sizing:border-box;min-width:0}
.hk button{font:inherit;color:inherit;cursor:pointer}
.hk h2,.hk h3,.hk .rb{font-family:Rubik,Inter,sans-serif;letter-spacing:-.01em;margin:0}
.hk-cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none}
.w-tag{position:absolute;left:0;top:0;pointer-events:none;background:#10242a;color:#fff;padding:5px 11px;border-radius:10px;font:600 13px Inter,sans-serif;white-space:nowrap;box-shadow:0 6px 16px -8px rgba(0,0,0,.6);transition:opacity .3s}
.w-tag::after{content:"";position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-bottom:0;border-top-color:#10242a}
/* top bar */
.hk-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:12px;padding:10px 14px;background:linear-gradient(180deg,rgba(10,82,89,.96),rgba(13,107,116,.9));color:#fff;box-shadow:0 8px 24px -16px rgba(0,0,0,.6);z-index:3;flex-wrap:wrap}
.hk-me{display:flex;align-items:center;gap:10px}
.hk-me img{width:44px;height:44px;border-radius:50%;background:#e6f0f1;border:2px solid rgba(255,255,255,.6);object-fit:cover}
.hk-me b{display:block;font:700 16px Rubik,sans-serif;line-height:1.1}
.hk-me span{font-size:12.5px;opacity:.85}
.hk-ms{display:flex;gap:6px;flex:1;justify-content:center;flex-wrap:wrap}
.hk-m{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:5px 9px;min-width:104px;position:relative}
.hk-m small{display:flex;justify-content:space-between;font-size:11.5px;opacity:.9;gap:8px}
.hk-m small b{font:700 14px Rubik,sans-serif}
.hk-m .sh{display:none}
.hk-m i{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.2);margin-top:4px;overflow:hidden}
.hk-m i u{display:block;height:100%;background:#fff;border-radius:3px;transition:width .8s cubic-bezier(.2,.8,.2,1)}
.hk-m.bad i u{background:#ff8a7a}.hk-m.ok i u{background:#8ff0b8}
.hk-m.flash{animation:hkflash .9s}
@keyframes hkflash{30%{background:rgba(255,255,255,.4);transform:scale(1.04)}}
.hk-m em{position:absolute;right:6px;top:-12px;font:800 12px Rubik,sans-serif;font-style:normal;padding:1px 6px;border-radius:8px;background:#fff;animation:hkfloat 1.6s forwards}
.hk-m em.up{color:var(--g)}.hk-m em.dn{color:var(--b)}
@keyframes hkfloat{from{opacity:0;transform:translateY(6px)}20%{opacity:1;transform:none}80%{opacity:1}to{opacity:0;transform:translateY(-8px)}}
.hk-btns{display:flex;gap:6px}
.hk-b{min-height:40px;padding:6px 10px;border-radius:11px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#fff;font-weight:600;font-size:13.5px}
.hk-b:hover{background:rgba(255,255,255,.22)}
.hk-b[aria-pressed=true]{background:#fff;color:var(--t)}
/* side data panel */
.hk-side{position:absolute;left:16px;top:86px;bottom:16px;width:340px;background:var(--glass);backdrop-filter:blur(8px);border-radius:18px;box-shadow:0 18px 40px -24px rgba(0,0,0,.55);overflow:auto;padding:16px 16px 20px;z-index:2;transform:translateX(-380px);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.hk-side.on{transform:none}
.hk-side h3{font-size:17px;margin:2px 0 10px}
.hk-side h4{font:700 13px Inter,sans-serif;margin:16px 0 6px;color:#45606a;text-transform:none}
.kp{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.kp div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 10px}
.kp small{display:block;font-size:11.5px;color:#56707a;line-height:1.3}
.kp b{font:700 17px Rubik,sans-serif}
.kp em{font-style:normal;font-size:11.5px;margin-left:4px}
.kp em.up{color:var(--g)}.kp em.dn{color:var(--b)}
.bars{display:flex;align-items:flex-end;gap:6px;height:92px;padding:6px 2px 0;border-bottom:1px solid var(--line)}
.bars div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:10.5px;color:#56707a}
.bars i{display:block;width:100%;border-radius:5px 5px 0 0;background:var(--t);min-height:2px}
.bars i.sim{background:repeating-linear-gradient(135deg,var(--t) 0 4px,#3a9aa3 4px 8px)}
.bars b{font:600 10.5px Inter,sans-serif;color:#10242a}
.pyr{display:grid;gap:4px}
.pyr div{display:grid;grid-template-columns:52px 1fr 40px;gap:6px;align-items:center;font-size:12px}
.pyr i{display:block;height:10px;border-radius:4px;background:#d9a43b}
.meter{height:9px;border-radius:5px;background:#e3ebec;overflow:hidden;position:relative}
.meter i{display:block;height:100%;background:var(--t);border-radius:5px}
.meter s{position:absolute;top:-3px;bottom:-3px;width:2px;background:#10242a}
.row{display:flex;justify-content:space-between;gap:8px;font-size:13px;margin:8px 0 4px}
.note{font-size:11.5px;color:#56707a;margin-top:12px;line-height:1.4}
.grp{display:grid;gap:7px}
.grp div{display:grid;grid-template-columns:96px 1fr 30px;gap:8px;align-items:center;font-size:12.5px}
.grp div span{font-weight:600}
.grp div small{grid-column:1/-1;color:#56707a;margin-top:-6px;font-size:11px}
/* case header */
.hk-case{position:absolute;left:16px;top:calc(var(--topH,72px) + 12px);z-index:3;display:flex;align-items:center;gap:10px;max-width:min(560px,calc(100vw - 32px));padding:8px 10px 8px 8px;border-radius:16px;background:rgba(255,253,246,.9);backdrop-filter:blur(10px);box-shadow:0 12px 30px -18px rgba(0,0,0,.6);animation:mdin .4s cubic-bezier(.2,.8,.2,1)}
.hk-case[hidden]{display:none}
.hk-case .chip{font:700 11.5px Inter,sans-serif;padding:5px 10px;border-radius:999px;background:var(--t);color:#fff;white-space:nowrap}
.hk-case .ct{display:grid;line-height:1.15}.hk-case b{font:700 16px Rubik,sans-serif}.hk-case small{font-size:11.5px;color:#56707a}
.hk-case.k-inqiroz .chip{background:var(--b)}.hk-case.k-qongiroq .chip{background:#10242a}.hk-case.k-oila .chip{background:#8a5a2b}.hk-case.k-kengash .chip{background:#6b4fa0}.hk-case.k-qabul .chip{background:#0f7c74}.hk-case.k-masala .chip{background:#2a5ea8}.hk-case.k-kirish .chip{background:#9a6a12}.hk-case.k-majlis .chip{background:#34495e}.hk-case.k-loyiha .chip{background:#1b7a5a}.hk-case.k-mavsum .chip{background:#c46a1a}.hk-case.k-bayram .chip{background:#b0283a}
.hk-case.k-qongiroq .chip::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#e0483e;margin-right:6px;animation:ring .8s infinite}
@keyframes ring{50%{opacity:.2}}
.hk-b2{min-height:36px;padding:4px 12px;border-radius:10px;border:1.5px solid var(--t);background:#fff;color:var(--t2);font:700 13px Inter,sans-serif;margin-left:4px}
.hk-b2[hidden]{display:none}
/* speech bubble above the speaker */
.hk-bub{position:absolute;left:0;top:0;z-index:4;width:max-content;max-width:min(440px,calc(100vw - 16px));background:#fff;border-radius:18px;padding:10px 15px 12px;box-shadow:0 18px 40px -16px rgba(0,0,0,.55),0 0 0 1px rgba(16,36,42,.06);cursor:pointer;will-change:transform}
.hk-bub[hidden]{display:none}
.hk-bub .nm{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:3px}
.hk-bub .nm b{font:700 14.5px Rubik,sans-serif;color:#0a5259}
.hk-bub .nm span{font-size:12px;color:#647a82}
.hk-bub .tx{font-size:16px;line-height:1.5;color:#10242a}
.hk-bub .tl{position:absolute;bottom:-9px;width:18px;height:18px;background:inherit;transform:rotate(45deg);border-radius:3px;box-shadow:4px 4px 6px -3px rgba(0,0,0,.18)}
.hk-bub .tl[hidden]{display:none}
.hk-bub.m-angry{box-shadow:0 18px 40px -16px rgba(0,0,0,.55),0 0 0 2px #f0a79d}.hk-bub.m-angry .nm b{color:var(--b)}
.hk-bub.m-happy{box-shadow:0 18px 40px -16px rgba(0,0,0,.55),0 0 0 2px #9fdcb8}.hk-bub.m-happy .nm b{color:var(--g)}
.hk-bub.m-worried .nm b{color:#a3630a}
.hk-bub.me{background:#0d6b74}.hk-bub.me .tx,.hk-bub.me .nm b{color:#fff}.hk-bub.me .nm span{color:#bfe3e6}
.hk-bub.call{background:#14212c}.hk-bub.call .tx{color:#fff}.hk-bub.call .nm b{color:#8ff0b8}.hk-bub.call .nm span{color:#9fb3c8}
.hk-bub.call .nm b::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#2ecc71;margin-right:6px;vertical-align:1px}
/* bottom: caption + choices */
.hk-bot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:grid;justify-items:center;gap:10px;padding:0 16px 16px;pointer-events:none}
.hk-bot>*{pointer-events:auto}
.hk-cap{width:min(780px,calc(100% - 330px));background:rgba(10,22,28,.84);backdrop-filter:blur(8px);color:#fff;border-radius:16px;padding:12px 18px;box-shadow:0 18px 40px -20px rgba(0,0,0,.7);cursor:pointer;animation:lnin .3s ease-out}
.hk-cap[hidden]{display:none}
.hk-cap p{margin:0;font-size:16.5px;line-height:1.5}
@keyframes lnin{from{opacity:0;transform:translateY(6px)}}
.hk-ch{width:min(1100px,100%);background:rgba(255,253,246,.94);backdrop-filter:blur(10px);border-radius:20px;padding:12px;box-shadow:0 24px 50px -24px rgba(0,0,0,.7);animation:lnin .3s ease-out}
.hk-ch[hidden]{display:none}
.chh{font:700 12px Inter,sans-serif;color:#56707a;margin:0 4px 8px;letter-spacing:.02em;text-transform:uppercase}
.ops{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.ops.n4{grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
.op{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;align-items:start;text-align:left;width:100%;min-height:52px;padding:11px 12px;border-radius:14px;border:2px solid var(--line);background:#fff;font-size:14.5px;line-height:1.4;transition:border-color .15s,transform .15s,box-shadow .15s}
.op:hover{border-color:var(--t);transform:translateY(-2px);box-shadow:0 10px 20px -14px rgba(13,107,116,.8)}
.op i{font:800 13px Rubik,sans-serif;font-style:normal;width:26px;height:26px;border-radius:8px;background:#e3f1f2;color:var(--t2);display:grid;place-items:center}
.tm{height:7px;border-radius:4px;background:#e3ebec;overflow:hidden;margin:0 4px 9px}
.tm i{display:block;height:100%;background:linear-gradient(90deg,var(--b),var(--gold));transform-origin:left}
.tml{display:flex;justify-content:space-between;font:700 12px Inter,sans-serif;color:var(--b);margin:0 4px 4px}
.typing::after{content:"\u258D";animation:ring .9s infinite;color:var(--t)}
.hk-next{position:absolute;right:16px;bottom:16px;z-index:5;min-height:48px;padding:10px 20px;border-radius:999px;border:0;background:var(--t);color:#fff;font:700 15px Rubik,sans-serif;box-shadow:0 14px 30px -14px rgba(13,107,116,.9);animation:lnin .3s ease-out}
.hk-next::after{content:" \u203A";font-size:18px}
.hk-next:hover{background:var(--t2)}
.hk-next[hidden]{display:none}
.hk[data-mode] .hk-cap:not([hidden])~.hk-next{bottom:16px}
/* effect chips + learning cards */
.hk-fxs{position:absolute;left:50%;top:calc(var(--topH,72px) + 12px);transform:translateX(-50%);z-index:5;display:grid;gap:6px;justify-items:center;pointer-events:none;width:min(640px,calc(100vw - 32px))}
.fxr{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;animation:hkfloat2 4.2s forwards}
.fxr span,.fx span{font:600 12.5px Inter,sans-serif;padding:5px 10px;border-radius:999px;background:#fff;box-shadow:0 8px 20px -12px rgba(0,0,0,.6);white-space:nowrap}
.fxr span b,.fx span b{font-weight:800}
.fxr span.up,.fx span.up{color:var(--g)}.fxr span.dn,.fx span.dn{color:var(--b)}
@keyframes hkfloat2{from{opacity:0;transform:translateY(-8px)}8%{opacity:1;transform:none}85%{opacity:1}to{opacity:0}}
.fx{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0 0}
.fx span{border:1px solid var(--line);box-shadow:none}
.hk-cards{position:absolute;left:16px;top:calc(var(--topH,72px) + 84px);z-index:3;display:grid;gap:8px;width:min(330px,calc(100vw - 32px))}
.card{position:relative;border-radius:14px;background:#fef6dc;border:1px solid #f0d98a;padding:10px 34px 10px 12px;font-size:13.5px;box-shadow:0 12px 28px -18px rgba(0,0,0,.6);animation:lnin .4s ease-out}
.card b{display:block;font:700 13.5px Rubik,sans-serif;margin-bottom:2px;cursor:pointer}
.card b::before{content:"Bilasizmi? ";color:#b37609}
.card a{color:#0a5259;font-size:12px;word-break:break-word}
.card .x{position:absolute;right:6px;top:6px;width:26px;height:26px;border-radius:8px;border:0;background:rgba(0,0,0,.06);font-size:16px;line-height:1}
.hk-fade{position:absolute;inset:0;background:#0b1116;opacity:0;pointer-events:none;z-index:8;transition:opacity .22s}
.hk-fade.on{opacity:1}
.hk .go{width:100%;min-height:48px;border-radius:13px;border:0;background:var(--t);color:#fff;font:700 15px Rubik,sans-serif}
.go:focus-visible,.op:focus-visible,.hk-b:focus-visible,.mbtn:focus-visible,.hk-next:focus-visible,.hk-b2:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.hk-b.vo::before{content:"";display:inline-block;width:14px;height:12px;margin-right:6px;vertical-align:-1px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 14'%3E%3Cpath d='M0 4h4l5-4v14l-5-4H0z'/%3E%3Cpath d='M11 3.5c1.6 1.8 1.6 5.2 0 7M13 1.5c2.7 3 2.7 8 0 11' stroke='black' stroke-width='1.6' fill='none'/%3E%3C/svg%3E") no-repeat center/contain;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 14'%3E%3Cpath d='M0 4h4l5-4v14l-5-4H0z'/%3E%3Cpath d='M11 3.5c1.6 1.8 1.6 5.2 0 7M13 1.5c2.7 3 2.7 8 0 11' stroke='black' stroke-width='1.6' fill='none'/%3E%3C/svg%3E") no-repeat center/contain}
.hk-b.vo[aria-pressed=false]{opacity:.7;text-decoration:line-through}
.hk-b.vo.na{opacity:.6}
.doc .docm{border-top:6px solid var(--kc);padding-top:10px}
.docm .dhd{display:block;text-align:center;color:#6b6b6b;font-size:11.5px;letter-spacing:.04em;text-transform:uppercase}
.docm .dk{display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px}
.docm .dk span{background:var(--kc);color:#fff;font:700 12px Inter,sans-serif;padding:4px 10px;border-radius:999px}
.docm ul{margin:8px 0 10px;padding-left:20px}.docm li{margin:5px 0}
.hist p{margin:0 0 8px;font-size:14.5px}.hist b{color:#0a5259}
/* overlay modals */
.hk-ov{position:absolute;inset:0;background:rgba(6,26,30,.55);display:grid;place-items:center;padding:16px;z-index:6;overflow:auto}
.hk-ov[hidden]{display:none}
.md{width:min(560px,100%);background:var(--paper);border-radius:22px;box-shadow:0 30px 70px -30px rgba(0,0,0,.7);padding:22px 22px 20px;animation:mdin .35s cubic-bezier(.2,.8,.2,1);max-height:calc(100vh - 32px);overflow:auto}
@keyframes mdin{from{opacity:0;transform:translateY(14px) scale(.98)}}
.md h2{font-size:clamp(22px,3.4vw,28px);line-height:1.1;margin-bottom:8px}
.md p{margin:0 0 10px}
.md .sub{color:#56707a;font-size:13.5px;margin-bottom:12px}
.md .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.mbtn{min-height:48px;padding:10px 18px;border-radius:13px;border:2px solid var(--t);background:#fff;font:700 15px Rubik,sans-serif;color:var(--t2)}
.mbtn.pri{background:var(--t);color:#fff}
.news{background:#fffdf6;font-family:Georgia,"Times New Roman",serif}
.news .mast{display:flex;justify-content:space-between;border-bottom:3px double #10242a;padding-bottom:6px;margin-bottom:12px;font:700 13px Inter,sans-serif}
.news h2{font-family:Georgia,"Times New Roman",serif;font-size:clamp(24px,3.6vw,32px)}
.news p{font-size:16px}
.rep .kp{grid-template-columns:repeat(3,minmax(0,1fr))}
.yr{font:800 13px Inter,sans-serif;color:var(--m);letter-spacing:.02em;margin-bottom:4px}
.rest{display:grid;gap:8px}
.quiz .op.ok{border-color:var(--g);background:#effaf3}.quiz .op.no{border-color:var(--b);background:#fff3f1}
/* start + ending */
.st{width:min(620px,100%)}
.st h2{font-size:clamp(28px,5vw,44px)}
.st .lead{font-size:16px;color:#2c434a}
.gsel{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.gsel button{border:2px solid var(--line);border-radius:16px;background:#fff;padding:10px;display:grid;justify-items:center;gap:6px;font-weight:700}
.gsel button[aria-pressed=true]{border-color:var(--t);background:#e9f5f6}
.gsel img{width:96px;height:96px;border-radius:18px;background:#e3f1f2}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0;font-size:13.5px}
.feat div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 10px}
.feat b{display:block;font:700 13.5px Rubik,sans-serif}
.end h2{color:var(--ec,#0d6b74)}
.ach{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.ach span{background:#e9f5f6;border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:600}
.log{font-size:13px;margin:6px 0 0;padding-left:18px}
.log li{margin:3px 0}
.flashmsg{position:absolute;left:50%;top:96px;transform:translateX(-50%);background:#10242a;color:#fff;padding:8px 16px;border-radius:12px;font-weight:600;z-index:7;animation:hkfloat 2.4s forwards;pointer-events:none}
/* mobile */
@media (max-width:760px){
  .hk-top{padding:8px 10px;gap:6px;display:grid;grid-template-columns:minmax(0,1fr) auto;background:linear-gradient(180deg,rgba(10,82,89,.97),rgba(13,107,116,.92))}
  .hk-me img{width:34px;height:34px}.hk-me b{font-size:13.5px}
  .hk-me div span{font-size:10.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .hk-me b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hk-me>div{min-width:0}
  .hk-ms{order:3;grid-column:1/-1;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
  .hk-m{min-width:0;padding:3px 6px;border-radius:9px}.hk-m small{display:block;font-size:10px;line-height:1.2}.hk-m small b{display:block;font-size:13px}
  .hk-m .lg{display:none}.hk-m .sh{display:block}
  .hk-m i{margin-top:2px;height:4px}
  .hk-btns{margin-left:auto;gap:4px}.hk-b{min-height:34px;padding:3px 8px;font-size:12px}
  .hk-b.vo{font-size:0;padding:3px 10px}.hk-b[data-a="hist"]{display:none}.hk-b.vo::before{margin:0;width:16px;height:14px}
  .hk-side{top:0;left:0;bottom:0;width:100%;border-radius:0;z-index:7;transform:translateY(105%)}
  .hk-side.on{transform:none}
  .hk-case{left:8px;right:8px;top:calc(var(--topH,100px) + 6px);max-width:none;padding:6px 8px 6px 6px;gap:8px;border-radius:13px}
  .hk-case b{font-size:14px}.hk-case .chip{font-size:10.5px;padding:4px 8px}.hk-b2{min-height:32px;padding:2px 9px;font-size:12px}
  .hk-cards{left:8px;top:calc(var(--topH,100px) + 62px);width:calc(100vw - 16px)}
  .card{padding:7px 34px 7px 10px;font-size:12.5px}.card .cx{display:none}.card.open .cx{display:block}
  .card b{margin:0}
  .hk-bub{padding:8px 12px 10px;border-radius:15px}.hk-bub .tx{font-size:15px}.hk-bub .nm b{font-size:13.5px}.hk-bub .nm span{font-size:11px}
  .hk-bot{padding:0 8px 8px;gap:8px}
  .hk-cap{width:100%;padding:10px 14px;border-radius:14px}.hk-cap p{font-size:15px}
  .hk-ch{padding:10px;border-radius:16px;max-height:52vh;overflow:auto}
  .ops,.ops.n4{grid-template-columns:1fr;gap:6px}
  .op{min-height:46px;padding:9px 10px;font-size:14px}
  .hk-next{right:8px;bottom:8px;min-height:44px;padding:8px 16px}
  .hk-cap:not([hidden]){margin-bottom:52px}
  .rep .kp{grid-template-columns:repeat(2,minmax(0,1fr))}
  .w-tag{font-size:11.5px;padding:3px 8px}
  .hk-fxs{top:calc(var(--topH,100px) + 58px)}
}
@media (prefers-reduced-motion:reduce){.hk *,.hk *::before,.hk *::after{animation:none!important;transition:none!important}}
@media (max-width:1240px) and (min-width:761px){.hk-m{min-width:92px}.hk-m small{font-size:11px}.hk-me div span{display:none}}

/* month banner, sanction chip */
.hk-month{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);z-index:6;background:rgba(10,22,28,.86);color:#fff;border-radius:18px;padding:14px 26px;text-align:center;pointer-events:none;animation:hkfloat2 2.6s forwards}
.hk-month small{display:block;font:600 12px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#9fd6da}.hk-month b{font:800 28px Rubik,sans-serif}
.hk-jazo{font:700 10.5px Inter,sans-serif;font-style:normal;background:#c0392b;color:#fff;border-radius:999px;padding:2px 8px;margin-left:6px;vertical-align:2px}
.hk-jazo[hidden]{display:none}
/* walk bar */
.hk-walk{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:4;width:min(1020px,calc(100% - 24px));display:grid;grid-template-columns:220px minmax(0,1fr) auto;gap:12px;align-items:center;background:rgba(255,253,246,.94);backdrop-filter:blur(10px);border-radius:18px;padding:10px 12px;box-shadow:0 20px 44px -22px rgba(0,0,0,.7)}
.hk-walk[hidden]{display:none}
.wk-h b{font:700 16px Rubik,sans-serif;margin-right:8px}.wk-c{font:800 18px Rubik,sans-serif;color:var(--t2)}.wk-h small{display:block;font-size:11.5px;color:#56707a;line-height:1.3;margin-top:2px}
.wk-l{display:flex;gap:6px;flex-wrap:wrap}
.wk-l button{display:flex;align-items:center;gap:7px;min-height:40px;padding:5px 10px 5px 5px;border-radius:12px;border:1.5px solid var(--line);background:#fff;font:600 13px Inter,sans-serif;text-align:left}
.wk-l button:hover:not(:disabled){border-color:var(--t)}.wk-l button:disabled{opacity:.45;text-decoration:line-through}
.wk-l i{font-style:normal;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:14px}
.wk-a{display:grid;gap:6px}.wk-a button{min-height:38px;padding:4px 12px;border-radius:11px;border:1.5px solid var(--t);background:#fff;color:var(--t2);font:700 13px Inter,sans-serif}
.wk-a button[data-w="end"]{background:var(--t);color:#fff}.wk-a button[aria-pressed="true"]{background:#10242a;color:#fff;border-color:#10242a}
/* panels */
.hk-ov2{position:absolute;inset:0;z-index:9;background:rgba(8,16,20,.55);display:grid;place-items:center;padding:16px}
.hk-ov2[hidden]{display:none}
.md.pn{width:min(860px,100%);max-height:calc(100vh - 32px);overflow:auto;position:relative}
.pn-x{position:absolute;right:12px;top:12px;width:36px;height:36px;border-radius:10px;border:0;background:#eef2f3;font-size:20px}
.pn h3{font:700 15px Rubik,sans-serif;margin:16px 0 6px}
.pmsg{background:#e3f1f2;border-radius:10px;padding:8px 12px;font-size:14px;color:#0a5259}
.ass{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}
.as{border:1px solid var(--line);border-radius:12px;padding:9px;display:grid;gap:3px;background:#fff}.as b{font:700 13.5px Rubik,sans-serif}.as span{font:800 17px Rubik,sans-serif;color:var(--t2)}.as small{font-size:11.5px;color:#56707a;line-height:1.3}
.as div{display:flex;gap:4px;margin-top:4px}.as button,.row2 button,.row3 button,.tabs button{min-height:36px;border-radius:9px;border:1.5px solid var(--line);background:#fff;font:600 12.5px Inter,sans-serif;padding:4px 8px}
.as button:hover:not(:disabled),.row2 button:hover,.row3 button:hover{border-color:var(--t)}
.row2,.row3{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.row3 button{flex:1;min-width:150px;text-align:left;display:grid}.row3 button small{font-weight:500;color:#56707a;font-size:11.5px}
.row3 button[aria-pressed="true"],.tabs button[aria-pressed="true"]{border-color:var(--t);background:#e3f1f2;color:var(--t2)}
.row2 .warn{border-color:#c0392b;color:#c0392b}
.tabs{display:flex;gap:6px;margin:12px 0 4px;flex-wrap:wrap}
.br{display:grid;grid-template-columns:150px minmax(0,1fr) 34px;gap:8px;align-items:center;font-size:13px;margin:4px 0}.br i{height:8px;background:#e3ebec;border-radius:4px;overflow:hidden}.br u{display:block;height:100%;background:var(--g)}.br u.bad{background:var(--b)}
.ch{width:100%;height:auto;display:block;margin:6px 0}.ch text{font:500 10.5px Inter,sans-serif;fill:#647a82}.ch .gr{stroke:#e3ebec}.ch .band{fill:rgba(13,107,116,.14)}.ch .now{stroke:#c0392b;stroke-dasharray:3 3}
.gd{border-top:1px solid var(--line);margin-top:8px}
.lg2{display:grid;grid-template-columns:1fr 1fr;gap:16px}.lg2 h3{font:700 15px Rubik,sans-serif;margin:6px 0}.lg2 h4{font:700 13px Inter,sans-serif;margin:10px 0 4px;color:#56707a}
.tb{width:100%;border-collapse:collapse;font-size:13.5px}.tb td{padding:4px 2px;border-bottom:1px solid #eef2f3;vertical-align:top}.tb td:last-child{text-align:right;font-weight:700;white-space:nowrap}
.pos{color:var(--g)}.neg{color:var(--b)}.tot{margin:8px 0 0;font-size:14px}
.md.ledger{width:min(900px,100%)}
@media (max-width:760px){
  .hk-walk{display:flex}
  .wk-h small{display:none}.wk-a{grid-template-columns:1fr 1fr}
  .lg2{grid-template-columns:1fr}.br{grid-template-columns:110px minmax(0,1fr) 30px}
  .hk-b[data-a="notes"]{display:none}
}
@media (max-width:1440px) and (min-width:761px){.hk-m{min-width:88px;padding:4px 7px}.hk-m small{font-size:10.5px}.hk-b{padding:5px 8px;font-size:13px}.hk-top{gap:8px}.hk-ms{gap:4px}.hk-me b{font-size:14px}.hk-me div span{font-size:11px}}
@media (max-width:760px){.hk-me>div>b{display:none}.hk-btns .hk-b{padding:3px 7px;font-size:11.5px}}
.wk-c.over{color:#b37609}.wk-c.late{color:#c0392b}
.wk-l button span small{display:block;font-size:11px;font-weight:500;color:#647a82}
.wk-l button.must{border-color:#c0392b;background:#fff4f2}.wk-l button em{font-style:normal;font-size:10.5px;font-weight:800;color:#fff;background:#c0392b;border-radius:999px;padding:1px 6px;margin-left:4px}
.wk-a button:disabled{background:#eef2f3;color:#8a9aa0;border-color:#d5dde0;cursor:not-allowed}
/* walk panel layout: see the driving section below */
.wk-l em.fl{background:#2a5ea8}
/* ---- driving: panel at the top left, pedals at the bottom ---- */
.hk-walk{left:12px;top:calc(var(--topH,56px) + 10px);bottom:auto;transform:none;width:300px;max-height:calc(100% - var(--topH,56px) - 130px);overflow:auto;display:flex;flex-direction:column;gap:8px;align-items:stretch;padding:10px}
.hk-walk .wk-l{flex-direction:column;flex-wrap:nowrap}
.wk-l button{width:100%}
.wk-l button.sel{border-color:#14a3ad;box-shadow:0 0 0 2px rgba(20,196,207,.35);background:#effbfc}
.wk-k{margin:0;font-size:11px;color:#647a82}
.hk-drive{position:absolute;left:14px;right:14px;bottom:16px;z-index:4;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}
.hk-drive[hidden]{display:none}
.hk-drive button{pointer-events:auto;width:66px;height:66px;border-radius:50%;border:2px solid rgba(255,255,255,.85);background:rgba(16,36,42,.55);color:#fff;font:700 24px Inter,sans-serif;backdrop-filter:blur(6px);touch-action:none;user-select:none;-webkit-user-select:none}
.hk-drive button.on{background:rgba(20,163,173,.85)}
.hk-drive button[data-k="gas"]{background:rgba(31,122,76,.7)}.hk-drive button[data-k="brake"]{background:rgba(160,44,36,.65)}
.hk-drive button[data-k="gas"].on{background:#1f7a4c}.hk-drive button[data-k="brake"].on{background:#a02c24}
.dv-l,.dv-r{display:flex;gap:12px}
.dv-c{pointer-events:none;display:grid;justify-items:center;background:rgba(16,36,42,.7);color:#fff;border-radius:16px;padding:6px 14px;min-width:96px;margin-bottom:6px}
.dv-s{font:800 26px Rubik,sans-serif;line-height:1}.dv-c small{font-size:11px;opacity:.8}.dv-h{font:700 12px Inter,sans-serif;color:#7ff0f6;min-height:15px}
.hk:has(.hk-ch:not([hidden])) .hk-drive,.hk:has(.hk-bub:not([hidden])) .hk-drive{display:none}
.hk-zone{position:absolute;left:50%;top:calc(var(--topH,56px) + 12px);transform:translateX(-50%);z-index:5;background:#1f5fa8;color:#fff;font:800 15px Rubik,sans-serif;padding:8px 16px 8px 34px;border-radius:999px;box-shadow:0 10px 26px -12px rgba(0,0,0,.6);animation:zoneIn .35s ease}
.hk-zone::before{content:"";position:absolute;left:13px;top:50%;width:10px;height:10px;margin-top:-7px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#fff}
.hk-zone[hidden]{display:none}
@keyframes zoneIn{from{opacity:0;transform:translate(-50%,-8px)}to{opacity:1;transform:translate(-50%,0)}}
.hk-sms{position:absolute;right:14px;top:calc(var(--topH,56px) + 12px);z-index:6;width:min(320px,calc(100% - 28px));background:#fff;border-radius:16px;padding:10px 14px;font:500 13px/1.35 Inter,sans-serif;color:#1d2b30;box-shadow:0 16px 36px -14px rgba(0,0,0,.6);border-left:5px solid #c0392b;animation:zoneIn .35s ease}
.hk-sms b{display:block;font:800 13px Rubik,sans-serif;color:#c0392b;margin-bottom:2px}
.hk-sms[hidden]{display:none}
.fxr .pend{background:#eef6fb;color:#2a5ea8;border-color:#b8d3ea}
.md.resm{max-width:640px}
.res{display:grid;gap:8px;max-height:56vh;overflow:auto;margin:10px 0}
.rs{border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;background:#fff}
.rs.ok{border-color:#9fd3b4;background:#f3fbf6}.rs.no{border-color:#e8b4ae;background:#fdf4f3}
.rs .rh{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.rs .rh em{font-style:normal;font:800 12px Inter,sans-serif;color:#1f7a4c}.rs.no .rh em{color:#b0362c}
.rs small{display:block;color:#647a82;font-size:12px;margin-top:2px}.rs p{margin:6px 0 4px;font-size:13.5px}.rs .fx{margin:0}
@media (max-width:760px){
  .hk-walk{left:8px;right:8px;width:auto;top:calc(var(--topH,56px) + 6px);max-height:none;padding:6px 8px;gap:6px}
  .hk-walk .wk-h small,.wk-k{display:none}
  .hk-walk .wk-l{flex-direction:row;overflow-x:auto;gap:6px}
  .wk-l button{min-width:210px;width:auto}
  .wk-a{grid-template-columns:1fr}
  .hk-drive{left:8px;right:8px;bottom:10px}
  .hk-drive button{width:58px;height:58px;font-size:21px}
  .dv-l,.dv-r{gap:8px}.dv-c{min-width:78px;padding:5px 8px}.dv-s{font-size:21px}
  .hk-zone{top:auto;bottom:92px;font-size:14px}
}
/* light ahead, crash flash, steering toggle */
.dv-t{display:flex;align-items:center;gap:4px;background:#111;border-radius:10px;padding:3px 6px;margin-bottom:4px}
.dv-t[hidden]{display:none}
.dv-t i{width:12px;height:12px;border-radius:50%;background:#333}
.dv-t[data-st="r"] i.r{background:#ff3b2a;box-shadow:0 0 8px #ff3b2a}.dv-t[data-st="y"] i.y{background:#ffc21a;box-shadow:0 0 8px #ffc21a}.dv-t[data-st="g"] i.g{background:#25e06a;box-shadow:0 0 8px #25e06a}
.dv-t b{font:800 15px Rubik,sans-serif;color:#fff;min-width:18px;text-align:center}
.dv-t[data-st="r"] b{color:#ff8a80}.dv-t[data-st="g"] b{color:#9df5bd}
.hk-hit{position:absolute;inset:0;z-index:7;pointer-events:none;box-shadow:inset 0 0 160px 40px rgba(200,20,10,.75);opacity:0}
.hk-hit.on{animation:hitF .9s ease-out}
.hk-hit[hidden]{display:none}
@keyframes hitF{0%{opacity:1}100%{opacity:0}}
.wk-a{grid-template-columns:1fr 1fr}.wk-a button.rul{background:#fff;color:var(--t2);border-color:var(--t2)}
.wk-a.one{grid-template-columns:1fr}
`;var D={};Fg(D,{ACESFilmicToneMapping:()=>Am,AddEquation:()=>Zi,AddOperation:()=>Sm,AdditiveAnimationBlendMode:()=>Ku,AdditiveBlending:()=>md,AgXToneMapping:()=>Cm,AlphaFormat:()=>Xu,AlwaysCompare:()=>Ym,AlwaysDepth:()=>fl,AlwaysStencilFunc:()=>vd,AmbientLight:()=>Xc,AnimationAction:()=>eh,AnimationClip:()=>qs,AnimationLoader:()=>Zd,AnimationMixer:()=>uu,AnimationObjectGroup:()=>du,AnimationUtils:()=>b1,ArcCurve:()=>hc,ArrayCamera:()=>Jl,ArrowHelper:()=>Uu,AttachedBindMode:()=>yd,Audio:()=>Qc,AudioAnalyser:()=>cu,AudioContext:()=>to,AudioListener:()=>ou,AudioLoader:()=>ru,AxesHelper:()=>zu,BackSide:()=>_n,BasicDepthPacking:()=>Fm,BasicShadowMap:()=>Gg,BatchedMesh:()=>rc,Bone:()=>za,BooleanKeyframeTrack:()=>Di,Box2:()=>Mu,Box3:()=>on,Box3Helper:()=>Lu,BoxGeometry:()=>Kn,BoxHelper:()=>ku,BufferAttribute:()=>ve,BufferGeometry:()=>he,BufferGeometryLoader:()=>Kc,ByteType:()=>Hu,Cache:()=>Ei,Camera:()=>Pr,CameraHelper:()=>Pu,CanvasTexture:()=>Fa,CapsuleGeometry:()=>gc,CatmullRomCurve3:()=>dc,CineonToneMapping:()=>Tm,CircleGeometry:()=>xc,ClampToEdgeWrapping:()=>Bn,Clock:()=>jc,Color:()=>Ot,ColorKeyframeTrack:()=>Ja,ColorManagement:()=>ye,CompressedArrayTexture:()=>Gd,CompressedCubeTexture:()=>Wd,CompressedTexture:()=>Dr,CompressedTextureLoader:()=>Jd,ConeGeometry:()=>zr,ConstantAlphaFactor:()=>_m,ConstantColorFactor:()=>ym,Controls:()=>Fu,CubeCamera:()=>$l,CubeReflectionMapping:()=>Pi,CubeRefractionMapping:()=>Ki,CubeTexture:()=>Us,CubeTextureLoader:()=>Kd,CubeUVReflectionMapping:()=>Nr,CubicBezierCurve:()=>Oa,CubicBezierCurve3:()=>uc,CubicInterpolant:()=>Fc,CullFaceBack:()=>pd,CullFaceFront:()=>nm,CullFaceFrontBack:()=>Hg,CullFaceNone:()=>em,Curve:()=>Un,CurvePath:()=>mc,CustomBlending:()=>sm,CustomToneMapping:()=>Rm,CylinderGeometry:()=>ts,Cylindrical:()=>_u,Data3DTexture:()=>Ra,DataArrayTexture:()=>Rr,DataTexture:()=>Vn,DataTextureLoader:()=>jd,DataUtils:()=>j0,DecrementStencilOp:()=>t0,DecrementWrapStencilOp:()=>n0,DefaultLoadingManager:()=>dg,DepthFormat:()=>Is,DepthStencilFormat:()=>Ds,DepthTexture:()=>ka,DetachedBindMode:()=>Pm,DirectionalLight:()=>Wc,DirectionalLightHelper:()=>Iu,DiscreteInterpolant:()=>Oc,DodecahedronGeometry:()=>yc,DoubleSide:()=>ri,DstAlphaFactor:()=>fm,DstColorFactor:()=>mm,DynamicCopyUsage:()=>x0,DynamicDrawUsage:()=>d0,DynamicReadUsage:()=>p0,EdgesGeometry:()=>vc,EllipseCurve:()=>Ur,EqualCompare:()=>Gm,EqualDepth:()=>ml,EqualStencilFunc:()=>a0,EquirectangularReflectionMapping:()=>va,EquirectangularRefractionMapping:()=>_a,Euler:()=>bn,EventDispatcher:()=>Hn,ExtrudeGeometry:()=>_c,FileLoader:()=>jn,Float16BufferAttribute:()=>Rd,Float32BufferAttribute:()=>Wt,FloatType:()=>Tn,Fog:()=>jl,FogExp2:()=>Kl,FramebufferTexture:()=>Hd,FrontSide:()=>Ii,Frustum:()=>zs,GLBufferAttribute:()=>gu,GLSL1:()=>v0,GLSL3:()=>_d,GreaterCompare:()=>Wm,GreaterDepth:()=>xl,GreaterEqualCompare:()=>qm,GreaterEqualDepth:()=>gl,GreaterEqualStencilFunc:()=>h0,GreaterStencilFunc:()=>l0,GridHelper:()=>Ru,Group:()=>Ji,HalfFloatType:()=>Fr,HemisphereLight:()=>Vc,HemisphereLightHelper:()=>Au,IcosahedronGeometry:()=>bc,ImageBitmapLoader:()=>su,ImageLoader:()=>Ys,ImageUtils:()=>ql,IncrementStencilOp:()=>Qg,IncrementWrapStencilOp:()=>e0,InstancedBufferAttribute:()=>Li,InstancedBufferGeometry:()=>Jc,InstancedInterleavedBuffer:()=>mu,InstancedMesh:()=>sc,Int16BufferAttribute:()=>Td,Int32BufferAttribute:()=>Ad,Int8BufferAttribute:()=>Sd,IntType:()=>sh,InterleavedBuffer:()=>Ns,InterleavedBufferAttribute:()=>Qi,Interpolant:()=>Hs,InterpolateDiscrete:()=>Sa,InterpolateLinear:()=>Xl,InterpolateSmooth:()=>cl,InvertStencilOp:()=>i0,KeepStencilOp:()=>Ss,KeyframeTrack:()=>zn,LOD:()=>ec,LatheGeometry:()=>Wa,Layers:()=>Cr,LessCompare:()=>Hm,LessDepth:()=>pl,LessEqualCompare:()=>ju,LessEqualDepth:()=>ks,LessEqualStencilFunc:()=>o0,LessStencilFunc:()=>r0,Light:()=>fi,LightProbe:()=>$c,Line:()=>ui,Line3:()=>Su,LineBasicMaterial:()=>ln,LineCurve:()=>Ba,LineCurve3:()=>fc,LineDashedMaterial:()=>Nc,LineLoop:()=>lc,LineSegments:()=>Gn,LinearFilter:()=>Je,LinearInterpolant:()=>Za,LinearMipMapLinearFilter:()=>Yg,LinearMipMapNearestFilter:()=>qg,LinearMipmapLinearFilter:()=>oi,LinearMipmapNearestFilter:()=>ca,LinearSRGBColorSpace:()=>$s,LinearToneMapping:()=>wm,LinearTransfer:()=>io,Loader:()=>fn,LoaderUtils:()=>Qa,LoadingManager:()=>Ka,LoopOnce:()=>km,LoopPingPong:()=>Dm,LoopRepeat:()=>Lm,LuminanceAlphaFormat:()=>$u,LuminanceFormat:()=>Yu,MOUSE:()=>Bg,Material:()=>nn,MaterialLoader:()=>Zc,MathUtils:()=>z0,Matrix2:()=>bu,Matrix3:()=>ce,Matrix4:()=>ne,MaxEquation:()=>lm,Mesh:()=>Fe,MeshBasicMaterial:()=>di,MeshDepthMaterial:()=>La,MeshDistanceMaterial:()=>Da,MeshLambertMaterial:()=>Uc,MeshMatcapMaterial:()=>zc,MeshNormalMaterial:()=>Dc,MeshPhongMaterial:()=>kc,MeshPhysicalMaterial:()=>Pc,MeshStandardMaterial:()=>Vs,MeshToonMaterial:()=>Lc,MinEquation:()=>om,MirroredRepeatWrapping:()=>Ma,MixOperation:()=>Mm,MultiplyBlending:()=>xd,MultiplyOperation:()=>eo,NearestFilter:()=>an,NearestMipMapLinearFilter:()=>Xg,NearestMipMapNearestFilter:()=>Wg,NearestMipmapLinearFilter:()=>_r,NearestMipmapNearestFilter:()=>Vu,NeutralToneMapping:()=>Im,NeverCompare:()=>Vm,NeverDepth:()=>ul,NeverStencilFunc:()=>s0,NoBlending:()=>Ti,NoColorSpace:()=>Mi,NoToneMapping:()=>Ai,NormalAnimationBlendMode:()=>hh,NormalBlending:()=>Cs,NotEqualCompare:()=>Xm,NotEqualDepth:()=>yl,NotEqualStencilFunc:()=>c0,NumberKeyframeTrack:()=>Gs,Object3D:()=>Se,ObjectLoader:()=>iu,ObjectSpaceNormalMap:()=>Bm,OctahedronGeometry:()=>$a,OneFactor:()=>hm,OneMinusConstantAlphaFactor:()=>bm,OneMinusConstantColorFactor:()=>vm,OneMinusDstAlphaFactor:()=>pm,OneMinusDstColorFactor:()=>gm,OneMinusSrcAlphaFactor:()=>dl,OneMinusSrcColorFactor:()=>um,OrthographicCamera:()=>Lr,PCFShadowMap:()=>Bu,PCFSoftShadowMap:()=>im,PMREMGenerator:()=>Pa,Path:()=>Fs,PerspectiveCamera:()=>Ze,Plane:()=>si,PlaneGeometry:()=>kr,PlaneHelper:()=>Du,PointLight:()=>Gc,PointLightHelper:()=>Tu,Points:()=>cc,PointsMaterial:()=>Na,PolarGridHelper:()=>Cu,PolyhedronGeometry:()=>es,PositionalAudio:()=>lu,PropertyBinding:()=>Ce,PropertyMixer:()=>th,QuadraticBezierCurve:()=>Va,QuadraticBezierCurve3:()=>Ha,Quaternion:()=>tn,QuaternionKeyframeTrack:()=>Ws,QuaternionLinearInterpolant:()=>Bc,RED_GREEN_RGTC2_Format:()=>Gl,RED_RGTC1_Format:()=>Ju,REVISION:()=>nh,RGBADepthPacking:()=>Om,RGBAFormat:()=>vn,RGBAIntegerFormat:()=>ch,RGBA_ASTC_10x10_Format:()=>Nl,RGBA_ASTC_10x5_Format:()=>Dl,RGBA_ASTC_10x6_Format:()=>Ul,RGBA_ASTC_10x8_Format:()=>zl,RGBA_ASTC_12x10_Format:()=>Fl,RGBA_ASTC_12x12_Format:()=>Ol,RGBA_ASTC_4x4_Format:()=>Tl,RGBA_ASTC_5x4_Format:()=>Al,RGBA_ASTC_5x5_Format:()=>Rl,RGBA_ASTC_6x5_Format:()=>Cl,RGBA_ASTC_6x6_Format:()=>Il,RGBA_ASTC_8x5_Format:()=>Pl,RGBA_ASTC_8x6_Format:()=>kl,RGBA_ASTC_8x8_Format:()=>Ll,RGBA_BPTC_Format:()=>pa,RGBA_ETC2_EAC_Format:()=>El,RGBA_PVRTC_2BPPV1_Format:()=>Ml,RGBA_PVRTC_4BPPV1_Format:()=>bl,RGBA_S3TC_DXT1_Format:()=>da,RGBA_S3TC_DXT3_Format:()=>ua,RGBA_S3TC_DXT5_Format:()=>fa,RGBDepthPacking:()=>Zg,RGBFormat:()=>qu,RGBIntegerFormat:()=>$g,RGB_BPTC_SIGNED_Format:()=>Bl,RGB_BPTC_UNSIGNED_Format:()=>Vl,RGB_ETC1_Format:()=>Sl,RGB_ETC2_Format:()=>wl,RGB_PVRTC_2BPPV1_Format:()=>_l,RGB_PVRTC_4BPPV1_Format:()=>vl,RGB_S3TC_DXT1_Format:()=>ha,RGDepthPacking:()=>Jg,RGFormat:()=>Zu,RGIntegerFormat:()=>lh,RawShaderMaterial:()=>Ic,Ray:()=>ji,Raycaster:()=>xu,RectAreaLight:()=>qc,RedFormat:()=>oh,RedIntegerFormat:()=>no,ReinhardToneMapping:()=>Em,RenderTarget:()=>Yl,RepeatWrapping:()=>ba,ReplaceStencilOp:()=>jg,ReverseSubtractEquation:()=>am,RingGeometry:()=>Mc,SIGNED_RED_GREEN_RGTC2_Format:()=>Wl,SIGNED_RED_RGTC1_Format:()=>Hl,SRGBColorSpace:()=>un,SRGBTransfer:()=>Re,Scene:()=>Ql,ShaderChunk:()=>pe,ShaderLib:()=>Jn,ShaderMaterial:()=>Dn,ShadowMaterial:()=>Cc,Shape:()=>Ci,ShapeGeometry:()=>Sc,ShapePath:()=>Nu,ShapeUtils:()=>ci,ShortType:()=>Gu,Skeleton:()=>ic,SkeletonHelper:()=>Eu,SkinnedMesh:()=>nc,Source:()=>wi,Sphere:()=>en,SphereGeometry:()=>Bs,Spherical:()=>vu,SphericalHarmonics3:()=>Yc,SplineCurve:()=>Ga,SpotLight:()=>Hc,SpotLightHelper:()=>wu,Sprite:()=>tc,SpriteMaterial:()=>Ua,SrcAlphaFactor:()=>hl,SrcAlphaSaturateFactor:()=>xm,SrcColorFactor:()=>dm,StaticCopyUsage:()=>g0,StaticDrawUsage:()=>Ea,StaticReadUsage:()=>f0,StereoCamera:()=>au,StreamCopyUsage:()=>y0,StreamDrawUsage:()=>u0,StreamReadUsage:()=>m0,StringKeyframeTrack:()=>Ui,SubtractEquation:()=>rm,SubtractiveBlending:()=>gd,TOUCH:()=>Vg,TangentSpaceNormalMap:()=>ns,TetrahedronGeometry:()=>wc,Texture:()=>Ye,TextureLoader:()=>Qd,TextureUtils:()=>Ib,TorusGeometry:()=>Ec,TorusKnotGeometry:()=>Tc,Triangle:()=>ai,TriangleFanDrawMode:()=>Nm,TriangleStripDrawMode:()=>zm,TrianglesDrawMode:()=>Um,TubeGeometry:()=>Ac,UVMapping:()=>ih,Uint16BufferAttribute:()=>Ca,Uint32BufferAttribute:()=>Ia,Uint8BufferAttribute:()=>wd,Uint8ClampedBufferAttribute:()=>Ed,Uniform:()=>fu,UniformsGroup:()=>pu,UniformsLib:()=>Lt,UniformsUtils:()=>jm,UnsignedByteType:()=>hi,UnsignedInt248Type:()=>Ls,UnsignedInt5999Type:()=>Wu,UnsignedIntType:()=>ki,UnsignedShort4444Type:()=>rh,UnsignedShort5551Type:()=>ah,UnsignedShortType:()=>Tr,VSMShadowMap:()=>ii,Vector2:()=>bt,Vector3:()=>L,Vector4:()=>_e,VectorKeyframeTrack:()=>Xs,VideoTexture:()=>Vd,WebGL3DRenderTarget:()=>Md,WebGLArrayRenderTarget:()=>bd,WebGLCoordinateSystem:()=>li,WebGLCubeRenderTarget:()=>Zl,WebGLMultipleRenderTargets:()=>Ou,WebGLRenderTarget:()=>Ln,WebGLRenderer:()=>Fd,WebGLUtils:()=>sg,WebGPUCoordinateSystem:()=>Ta,WireframeGeometry:()=>Rc,WrapAroundEnding:()=>wa,ZeroCurvatureEnding:()=>Ts,ZeroFactor:()=>cm,ZeroSlopeEnding:()=>As,ZeroStencilOp:()=>Kg,createCanvasElement:()=>Zm});var nh="170",Bg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},em=0,pd=1,nm=2,Hg=3,Gg=0,Bu=1,im=2,ii=3,Ii=0,_n=1,ri=2,Ti=0,Cs=1,md=2,gd=3,xd=4,sm=5,Zi=100,rm=101,am=102,om=103,lm=104,cm=200,hm=201,dm=202,um=203,hl=204,dl=205,fm=206,pm=207,mm=208,gm=209,xm=210,ym=211,vm=212,_m=213,bm=214,ul=0,fl=1,pl=2,ks=3,ml=4,gl=5,xl=6,yl=7,eo=0,Mm=1,Sm=2,Ai=0,wm=1,Em=2,Tm=3,Am=4,Rm=5,Cm=6,Im=7,yd="attached",Pm="detached",ih=300,Pi=301,Ki=302,va=303,_a=304,Nr=306,ba=1e3,Bn=1001,Ma=1002,an=1003,Vu=1004,Wg=1004,_r=1005,Xg=1005,Je=1006,ca=1007,qg=1007,oi=1008,Yg=1008,hi=1009,Hu=1010,Gu=1011,Tr=1012,sh=1013,ki=1014,Tn=1015,Fr=1016,rh=1017,ah=1018,Ls=1020,Wu=35902,Xu=1021,qu=1022,vn=1023,Yu=1024,$u=1025,Is=1026,Ds=1027,oh=1028,no=1029,Zu=1030,lh=1031,$g=1032,ch=1033,ha=33776,da=33777,ua=33778,fa=33779,vl=35840,_l=35841,bl=35842,Ml=35843,Sl=36196,wl=37492,El=37496,Tl=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,kl=37814,Ll=37815,Dl=37816,Ul=37817,zl=37818,Nl=37819,Fl=37820,Ol=37821,pa=36492,Bl=36494,Vl=36495,Ju=36283,Hl=36284,Gl=36285,Wl=36286,km=2200,Lm=2201,Dm=2202,Sa=2300,Xl=2301,cl=2302,Ts=2400,As=2401,wa=2402,hh=2500,Ku=2501,Um=0,zm=1,Nm=2,Fm=3200,Om=3201,Zg=3202,Jg=3203,ns=0,Bm=1,Mi="",un="srgb",$s="srgb-linear",io="linear",Re="srgb",Kg=0,Ss=7680,jg=7681,Qg=7682,t0=7683,e0=34055,n0=34056,i0=5386,s0=512,r0=513,a0=514,o0=515,l0=516,c0=517,h0=518,vd=519,Vm=512,Hm=513,Gm=514,ju=515,Wm=516,Xm=517,qm=518,Ym=519,Ea=35044,d0=35048,u0=35040,f0=35045,p0=35049,m0=35041,g0=35046,x0=35050,y0=35042,v0="100",_d="300 es",li=2e3,Ta=2001,Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,Ps=Math.PI/180,Ar=180/Math.PI;function kn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Ve(s,t,e){return Math.max(t,Math.min(e,s))}function Qu(s,t){return(s%t+t)%t}function _0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function b0(s,t,e){return s!==t?(e-s)/(t-s):0}function ma(s,t,e){return(1-e)*s+e*t}function M0(s,t,e,n){return ma(s,t,1-Math.exp(-e*n))}function S0(s,t=1){return t-Math.abs(Qu(s,t*2)-t)}function w0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function E0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function T0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function A0(s,t){return s+Math.random()*(t-s)}function R0(s){return s*(.5-Math.random())}function C0(s){s!==void 0&&(bf=s);let t=bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function I0(s){return s*Ps}function P0(s){return s*Ar}function k0(s){return(s&s-1)===0&&s!==0}function L0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function D0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function U0(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var z0={DEG2RAD:Ps,RAD2DEG:Ar,generateUUID:kn,clamp:Ve,euclideanModulo:Qu,mapLinear:_0,inverseLerp:b0,lerp:ma,damp:M0,pingpong:S0,smoothstep:w0,smootherstep:E0,randInt:T0,randFloat:A0,randFloatSpread:R0,seededRandom:C0,degToRad:I0,radToDeg:P0,isPowerOfTwo:k0,ceilPowerOfTwo:L0,floorPowerOfTwo:D0,setQuaternionFromProperEuler:U0,normalize:fe,denormalize:yn},bt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],y=i[4],v=i[7],P=i[2],b=i[5],I=i[8];return r[0]=a*x+o*_+l*P,r[3]=a*g+o*y+l*b,r[6]=a*p+o*v+l*I,r[1]=c*x+h*_+d*P,r[4]=c*g+h*y+d*b,r[7]=c*p+h*v+d*I,r[2]=u*x+f*_+m*P,r[5]=u*g+f*y+m*b,r[8]=u*p+f*v+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new ce;function $m(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var N0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function br(s,t){return new N0[s](t)}function Aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zm(){let s=Aa("canvas");return s.style.display="block",s}var Mf={};function aa(s){s in Mf||(Mf[s]=!0,console.warn(s))}function F0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function O0(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function B0(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ye={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?io:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Sf=[.64,.33,.3,.6,.15,.06],wf=[.2126,.7152,.0722],Ef=[.3127,.329],Tf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[$s]:{primaries:Sf,whitePoint:Ef,transfer:io,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:wf,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:Sf,whitePoint:Ef,transfer:Re,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:wf,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});var nr,ql=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{nr===void 0&&(nr=Aa("canvas")),nr.width=t.width,nr.height=t.height;let n=nr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=nr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,wi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Rh(i[a].image)):r.push(Rh(i[a]))}else r=Rh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ql.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H0=0,Ye=class s extends Hn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Bn,i=Bn,r=Je,a=oi,o=vn,l=hi,c=s.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=kn(),this.name="",this.source=new wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=ih;Ye.DEFAULT_ANISOTROPY=1;var _e=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,P=(p+1)/2,b=(h+u)/4,I=(d+x)/4,C=(m+g)/4;return y>v&&y>P?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=I/n):v>P?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=C/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=I/r,i=C/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends Hn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ye(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new wi(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},bd=class extends Ln{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Rr(null,t,e,n),this.texture.isRenderTargetTexture=!0}},Ra=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=class extends Ln{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ra(null,t,e,n),this.texture.isRenderTargetTexture=!0}},tn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-o,p=l*u+c*f+h*m+d*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),b=Math.atan2(P,p*_);g=Math.sin(g*b)/P,o=Math.sin(o*b)/P}let v=o*_;if(l=l*g+u*v,c=c*g+f*v,h=h*g+m*v,d=d*g+x*v,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ch.copy(this).projectOnVector(t),this.sub(Ch)}reflect(t){return this.sub(Ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ch=new L,Rf=new tn,on=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),vo.subVectors(this.max,$r),ir.subVectors(t.a,$r),sr.subVectors(t.b,$r),rr.subVectors(t.c,$r),Hi.subVectors(sr,ir),Gi.subVectors(rr,sr),hs.subVectors(ir,rr);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-hs.z,hs.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,hs.z,0,-hs.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-hs.y,hs.x,0];return!Ih(e,ir,sr,rr,vo)||(e=[1,0,0,0,1,0,0,0,1],!Ih(e,ir,sr,rr,vo))?!1:(_o.crossVectors(Hi,Gi),e=[_o.x,_o.y,_o.z],Ih(e,ir,sr,rr,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gi=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,yo=new on,ir=new L,sr=new L,rr=new L,Hi=new L,Gi=new L,hs=new L,$r=new L,vo=new L,_o=new L,ds=new L;function Ih(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ds.fromArray(s,r);let o=i.x*Math.abs(ds.x)+i.y*Math.abs(ds.y)+i.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var G0=new on,Zr=new L,Ph=new L,en=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):G0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Ph)),this.expandByPoint(Zr.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new L,kh=new L,bo=new L,Wi=new L,Lh=new L,Mo=new L,Dh=new L,ji=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){kh.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(kh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=Wi.dot(this.direction),l=-Wi.dot(bo),c=Wi.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(kh).addScaledVector(bo,u),f}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,i,r){Lh.subVectors(e,t),Mo.subVectors(n,t),Dh.crossVectors(Lh,Mo);let a=this.direction.dot(Dh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,t);let l=o*this.direction.dot(Mo.crossVectors(Wi,Mo));if(l<0)return null;let c=o*this.direction.dot(Lh.cross(Wi));if(c<0||l+c>a)return null;let h=-o*Wi.dot(Dh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class s{constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,m,x,g)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),a=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,X0)}lookAt(t,e,n){let i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Xi.crossVectors(n,In),Xi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Xi.crossVectors(n,In)),Xi.normalize(),So.crossVectors(In,Xi),i[0]=Xi.x,i[4]=So.x,i[8]=In.x,i[1]=Xi.y,i[5]=So.y,i[9]=In.y,i[2]=Xi.z,i[6]=So.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],P=n[15],b=i[0],I=i[4],C=i[8],E=i[12],S=i[1],w=i[5],N=i[9],B=i[13],X=i[2],k=i[6],Q=i[10],pt=i[14],G=i[3],mt=i[7],Ct=i[11],it=i[15];return r[0]=a*b+o*S+l*X+c*G,r[4]=a*I+o*w+l*k+c*mt,r[8]=a*C+o*N+l*Q+c*Ct,r[12]=a*E+o*B+l*pt+c*it,r[1]=h*b+d*S+u*X+f*G,r[5]=h*I+d*w+u*k+f*mt,r[9]=h*C+d*N+u*Q+f*Ct,r[13]=h*E+d*B+u*pt+f*it,r[2]=m*b+x*S+g*X+p*G,r[6]=m*I+x*w+g*k+p*mt,r[10]=m*C+x*N+g*Q+p*Ct,r[14]=m*E+x*B+g*pt+p*it,r[3]=_*b+y*S+v*X+P*G,r[7]=_*I+y*w+v*k+P*mt,r[11]=_*C+y*N+v*Q+P*Ct,r[15]=_*E+y*B+v*pt+P*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*f-n*l*f)+x*(+e*l*f-e*c*u+r*a*u-i*a*f+i*c*h-r*l*h)+g*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=d*g*c-x*u*c+x*l*f-o*g*f-d*l*p+o*u*p,y=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,v=h*x*c-m*d*c+m*o*f-a*x*f-h*o*p+a*d*p,P=m*d*l-h*x*l-m*o*u+a*x*u+h*o*g-a*d*g,b=e*_+n*y+i*v+r*P;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/b;return t[0]=_*I,t[1]=(x*u*r-d*g*r-x*i*f+n*g*f+d*i*p-n*u*p)*I,t[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*p+n*l*p)*I,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*f-n*l*f)*I,t[4]=y*I,t[5]=(h*g*r-m*u*r+m*i*f-e*g*f-h*i*p+e*u*p)*I,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*I,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*f+e*l*f)*I,t[8]=v*I,t[9]=(m*d*r-h*x*r-m*n*f+e*x*f+h*n*p-e*d*p)*I,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*I,t[12]=P*I,t[13]=(h*x*i-m*d*i+m*n*u-e*x*u-h*n*g+e*d*g)*I,t[14]=(m*o*i-a*x*i-m*n*l+e*x*l+a*n*g-e*o*g)*I,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,g=a*d,p=o*d,_=l*c,y=l*h,v=l*d,P=n.x,b=n.y,I=n.z;return i[0]=(1-(x+p))*P,i[1]=(f+v)*P,i[2]=(m-y)*P,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(u+p))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(m+y)*I,i[9]=(g-_)*I,i[10]=(1-(u+x))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ar.set(i[0],i[1],i[2]).length(),a=ar.set(i[4],i[5],i[6]).length(),o=ar.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],$n.copy(this);let c=1/r,h=1/a,d=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,e.setFromRotationMatrix($n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=li){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,m;if(o===li)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ta)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=li){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*c,f=(n+i)*h,m,x;if(o===li)m=(a+r)*d,x=-2*d;else if(o===Ta)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ar=new L,$n=new ne,W0=new L(0,0,0),X0=new L(1,1,1),Xi=new L,So=new L,In=new L,Cf=new ne,If=new tn,bn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q0=0,Pf=new L,or=new tn,yi=new ne,wo=new L,Jr=new L,Y0=new L,$0=new tn,kf=new L(1,0,0),Lf=new L(0,1,0),Df=new L(0,0,1),Uf={type:"added"},Z0={type:"removed"},lr={type:"childadded",child:null},Uh={type:"childremoved",child:null},Se=class s extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new bn,n=new tn,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new ce}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(kf,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Df,t)}translateOnAxis(t,e){return Pf.copy(t).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kf,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Jr,wo,this.up):yi.lookAt(wo,Jr,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),or.setFromRotationMatrix(yi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Z0),Uh.child=t,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,Y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,$0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Se.DEFAULT_UP=new L(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new L,vi=new L,zh=new L,_i=new L,cr=new L,hr=new L,zf=new L,Nh=new L,Fh=new L,Oh=new L,Bh=new _e,Vh=new _e,Hh=new _e,ai=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Zn.subVectors(t,e),i.cross(Zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Zn.subVectors(i,e),vi.subVectors(n,e),zh.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(vi),l=Zn.dot(zh),c=vi.dot(vi),h=vi.dot(zh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Bh.setScalar(0),Vh.setScalar(0),Hh.setScalar(0),Bh.fromBufferAttribute(t,e),Vh.fromBufferAttribute(t,n),Hh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Bh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Hh,r.z),a}static isFrontFacing(t,e,n,i){return Zn.subVectors(n,e),vi.subVectors(t,e),Zn.cross(vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Zn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;cr.subVectors(i,n),hr.subVectors(r,n),Nh.subVectors(t,n);let l=cr.dot(Nh),c=hr.dot(Nh);if(l<=0&&c<=0)return e.copy(n);Fh.subVectors(t,i);let h=cr.dot(Fh),d=hr.dot(Fh);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(cr,a);Oh.subVectors(t,r);let f=cr.dot(Oh),m=hr.dot(Oh);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(hr,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return zf.subVectors(r,i),o=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(zf,o);let p=1/(g+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(cr,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Gh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=Qu(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gh(a,r,t+1/3),this.g=Gh(a,r,t),this.b=Gh(a,r,t-1/3)}return ye.toWorkingColorSpace(this,i),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=Jm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ye.fromWorkingColorSpace(hn.copy(this),t),Math.round(Ve(hn.r*255,0,255))*65536+Math.round(Ve(hn.g*255,0,255))*256+Math.round(Ve(hn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,i=hn.g,r=hn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=un){ye.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,i=hn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Eo);let n=ma(qi.h,Eo.h,e),i=ma(qi.s,Eo.s,e),r=ma(qi.l,Eo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ot;Ot.NAMES=Jm;var J0=0,nn=class extends Hn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=kn(),this.name="",this.blending=Cs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=dl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hl&&(n.blendSrc=this.blendSrc),this.blendDst!==dl&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},di=class extends nn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Si=K0();function K0(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function En(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ve(s,-65504,65504),Si.floatView[0]=s;let t=Si.uint32View[0],e=t>>23&511;return Si.baseTable[e]+((t&8388607)>>Si.shiftTable[e])}function oa(s){let t=s>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[t]+(s&1023)]+Si.exponentTable[t],Si.floatView[0]}var j0={toHalfFloat:En,fromHalfFloat:oa},qe=new L,To=new bt,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}},Sd=class extends ve{constructor(t,e,n){super(new Int8Array(t),e,n)}},wd=class extends ve{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Ed=class extends ve{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Td=class extends ve{constructor(t,e,n){super(new Int16Array(t),e,n)}},Ca=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ad=class extends ve{constructor(t,e,n){super(new Int32Array(t),e,n)}},Ia=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Rd=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=oa(this.array[t*this.itemSize]);return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=En(e),this}getY(t){let e=oa(this.array[t*this.itemSize+1]);return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=En(e),this}getZ(t){let e=oa(this.array[t*this.itemSize+2]);return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=En(e),this}getW(t){let e=oa(this.array[t*this.itemSize+3]);return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=En(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=En(e),this.array[t+1]=En(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=En(e),this.array[t+1]=En(n),this.array[t+2]=En(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.array[t+0]=En(e),this.array[t+1]=En(n),this.array[t+2]=En(i),this.array[t+3]=En(r),this}},Wt=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Q0=0,On=new ne,Wh=new Se,dr=new L,Pn=new on,Kr=new on,Qe=new L,he=class s extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($m(t)?Ia:Ca)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Wh.lookAt(t),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(Pn.min,Kr.min),Pn.expandByPoint(Qe),Qe.addVectors(Pn.max,Kr.max),Pn.expandByPoint(Qe)):(Pn.expandByPoint(Kr.min),Pn.expandByPoint(Kr.max))}Pn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(t,c),Qe.add(dr)),i=Math.max(i,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let c=new L,h=new L,d=new L,u=new bt,f=new bt,m=new bt,x=new L,g=new L;function p(C,E,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let w=1/(f.x*m.y-m.x*f.y);isFinite(w)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(w),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(w),o[C].add(x),o[E].add(x),o[S].add(x),l[C].add(g),l[E].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,E=_.length;C<E;++C){let S=_[C],w=S.start,N=S.count;for(let B=w,X=w+N;B<X;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new L,v=new L,P=new L,b=new L;function I(C){P.fromBufferAttribute(i,C),b.copy(P);let E=o[C];y.copy(E),y.sub(P.multiplyScalar(P.dot(E))).normalize(),v.crossVectors(b,E);let w=v.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,w)}for(let C=0,E=_.length;C<E;++C){let S=_[C],w=S.start,N=S.count;for(let B=w,X=w+N;B<X;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new ve(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nf=new ne,us=new ji,Ao=new en,Ff=new L,Ro=new L,Co=new L,Io=new L,Xh=new L,Po=new L,Of=new L,ko=new L,Fe=class extends Se{constructor(t=new he,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Xh.fromBufferAttribute(d,t),a?Po.addScaledVector(Xh,h):Po.addScaledVector(Xh.sub(e),h))}e.add(Po)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Ao.containsPoint(us.origin)===!1&&(us.intersectSphere(Ao,Ff)===null||us.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),us.copy(t.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,P=y;v<P;v+=3){let b=o.getX(v),I=o.getX(v+1),C=o.getX(v+2);i=Lo(this,p,t,n,c,h,d,b,I,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);i=Lo(this,a,t,n,c,h,d,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,P=y;v<P;v+=3){let b=v,I=v+1,C=v+2;i=Lo(this,p,t,n,c,h,d,b,I,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;i=Lo(this,a,t,n,c,h,d,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function tx(s,t,e,n,i,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ii,o),l===null)return null;ko.copy(o),ko.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:s}}function Lo(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ro),s.getVertexPosition(l,Co),s.getVertexPosition(c,Io);let h=tx(s,t,e,n,Ro,Co,Io,Of);if(h){let d=new L;ai.getBarycoord(Of,Ro,Co,Io,d),i&&(h.uv=ai.getInterpolatedAttribute(i,o,l,c,d,new bt)),r&&(h.uv1=ai.getInterpolatedAttribute(r,o,l,c,d,new bt)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};ai.getNormal(Ro,Co,Io,u.normal),h.face=u,h.barycoord=d}return h}var Kn=class s extends he{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2));function m(x,g,p,_,y,v,P,b,I,C,E){let S=v/I,w=P/C,N=v/2,B=P/2,X=b/2,k=I+1,Q=C+1,pt=0,G=0,mt=new L;for(let Ct=0;Ct<Q;Ct++){let it=Ct*w-B;for(let Rt=0;Rt<k;Rt++){let It=Rt*S-N;mt[x]=It*_,mt[g]=it*y,mt[p]=X,c.push(mt.x,mt.y,mt.z),mt[x]=0,mt[g]=0,mt[p]=b>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(Rt/I),d.push(1-Ct/C),pt+=1}}for(let Ct=0;Ct<C;Ct++)for(let it=0;it<I;it++){let Rt=u+it+k*Ct,It=u+it+k*(Ct+1),st=u+(it+1)+k*(Ct+1),F=u+(it+1)+k*Ct;l.push(Rt,It,F),l.push(It,st,F),G+=6}o.addGroup(f,G,E),f+=G,u+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function xn(s){let t={};for(let e=0;e<s.length;e++){let n=Ir(s[e]);for(let i in n)t[i]=n[i]}return t}function ex(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Km(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var jm={clone:Ir,merge:xn},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends nn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=ex(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pr=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new L,Bf=new bt,Vf=new bt,Ze=class extends Pr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Bf,Vf),e.subVectors(Vf,Bf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,fr=1,$l=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ze(ur,fr,t,e);i.layers=this.layers,this.add(i);let r=new Ze(ur,fr,t,e);r.layers=this.layers,this.add(r);let a=new Ze(ur,fr,t,e);a.layers=this.layers,this.add(a);let o=new Ze(ur,fr,t,e);o.layers=this.layers,this.add(o);let l=new Ze(ur,fr,t,e);l.layers=this.layers,this.add(l);let c=new Ze(ur,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Us=class extends Ye{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zl=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Us(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Kn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ti});r.uniforms.tEquirect.value=e;let a=new Fe(i,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Je),new $l(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},qh=new L,sx=new L,rx=new ce,si=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=qh.subVectors(n,e).cross(sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rx.getNormalMatrix(t),i=this.coplanarPoint(qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new en,Do=new L,zs=class{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],_=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-r,u-c,g-f,v-p).normalize(),n[1].setComponents(l+r,u+c,g+f,v+p).normalize(),n[2].setComponents(l+a,u+h,g+m,v+_).normalize(),n[3].setComponents(l-a,u-h,g-m,v-_).normalize(),n[4].setComponents(l-o,u-d,g-x,v-y).normalize(),e===li)n[5].setComponents(l+o,u+d,g+x,v+y).normalize();else if(e===Ta)n[5].setComponents(o,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Do.x=i.normal.x>0?t.max.x:t.min.x,Do.y=i.normal.y>0?t.max.y:t.min.y,Do.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qm(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ax(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var kr=class s extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-a;for(let y=0;y<c;y++){let v=y*d-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+c*p,v=_+c*(p+1),P=_+1+c*(p+1),b=_+1+c*p;f.push(y,v,b),f.push(v,P,b)}this.setIndex(f),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_x=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ix=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ry=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ay=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,my=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,by=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ev=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_v=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ev=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Av=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Pv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Uv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:ox,alphahash_pars_fragment:lx,alphamap_fragment:cx,alphamap_pars_fragment:hx,alphatest_fragment:dx,alphatest_pars_fragment:ux,aomap_fragment:fx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:xx,beginnormal_vertex:yx,bsdfs:vx,iridescence_fragment:_x,bumpmap_pars_fragment:bx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Ex,color_fragment:Tx,color_pars_fragment:Ax,color_pars_vertex:Rx,color_vertex:Cx,common:Ix,cube_uv_reflection_fragment:Px,defaultnormal_vertex:kx,displacementmap_pars_vertex:Lx,displacementmap_vertex:Dx,emissivemap_fragment:Ux,emissivemap_pars_fragment:zx,colorspace_fragment:Nx,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:Bx,envmap_pars_fragment:Vx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Qx,envmap_vertex:Gx,fog_vertex:Wx,fog_pars_vertex:Xx,fog_fragment:qx,fog_pars_fragment:Yx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Zx,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:Kx,lights_pars_begin:jx,lights_toon_fragment:ty,lights_toon_pars_fragment:ey,lights_phong_fragment:ny,lights_phong_pars_fragment:iy,lights_physical_fragment:sy,lights_physical_pars_fragment:ry,lights_fragment_begin:ay,lights_fragment_maps:oy,lights_fragment_end:ly,logdepthbuf_fragment:cy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:uy,map_fragment:fy,map_pars_fragment:py,map_particle_fragment:my,map_particle_pars_fragment:gy,metalnessmap_fragment:xy,metalnessmap_pars_fragment:yy,morphinstance_vertex:vy,morphcolor_vertex:_y,morphnormal_vertex:by,morphtarget_pars_vertex:My,morphtarget_vertex:Sy,normal_fragment_begin:wy,normal_fragment_maps:Ey,normal_pars_fragment:Ty,normal_pars_vertex:Ay,normal_vertex:Ry,normalmap_pars_fragment:Cy,clearcoat_normal_fragment_begin:Iy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:ky,iridescence_pars_fragment:Ly,opaque_fragment:Dy,packing:Uy,premultiplied_alpha_fragment:zy,project_vertex:Ny,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:Vy,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:Gy,shadowmap_vertex:Wy,shadowmask_pars_fragment:Xy,skinbase_vertex:qy,skinning_pars_vertex:Yy,skinning_vertex:$y,skinnormal_vertex:Zy,specularmap_fragment:Jy,specularmap_pars_fragment:Ky,tonemapping_fragment:jy,tonemapping_pars_fragment:Qy,transmission_fragment:tv,transmission_pars_fragment:ev,uv_pars_fragment:nv,uv_pars_vertex:iv,uv_vertex:sv,worldpos_vertex:rv,background_vert:av,background_frag:ov,backgroundCube_vert:lv,backgroundCube_frag:cv,cube_vert:hv,cube_frag:dv,depth_vert:uv,depth_frag:fv,distanceRGBA_vert:pv,distanceRGBA_frag:mv,equirect_vert:gv,equirect_frag:xv,linedashed_vert:yv,linedashed_frag:vv,meshbasic_vert:_v,meshbasic_frag:bv,meshlambert_vert:Mv,meshlambert_frag:Sv,meshmatcap_vert:wv,meshmatcap_frag:Ev,meshnormal_vert:Tv,meshnormal_frag:Av,meshphong_vert:Rv,meshphong_frag:Cv,meshphysical_vert:Iv,meshphysical_frag:Pv,meshtoon_vert:kv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Uv,shadow_vert:zv,shadow_frag:Nv,sprite_vert:Fv,sprite_frag:Ov},Lt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Jn={basic:{uniforms:xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:xn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:xn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:xn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:xn([Lt.points,Lt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:xn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:xn([Lt.common,Lt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:xn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:xn([Lt.sprite,Lt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:xn([Lt.common,Lt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:xn([Lt.lights,Lt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Jn.physical={uniforms:xn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Uo={r:0,b:0,g:0},ps=new bn,Bv=new ne;function Vv(s,t,e,n,i,r,a){let o=new Ot(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,v=m(_);v===null?p(o,l):v&&v.isColor&&(p(v,1),y=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===Nr)?(h===void 0&&(h=new Fe(new Kn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Ir(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,b,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ps.copy(y.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(ps)),h.material.toneMapped=ye.getTransfer(v.colorSpace)!==Re,(d!==v||u!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Fe(new kr(2,2),new Dn({name:"BackgroundMaterial",uniforms:Ir(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(Uo,Km(s)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:g}}function Hv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(S,w,N,B,X){let k=!1,Q=d(B,N,w);r!==Q&&(r=Q,c(r.object)),k=f(S,B,N,X),k&&m(S,B,N,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(S,w,N,B),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,w,N){let B=N.wireframe===!0,X=n[S.id];X===void 0&&(X={},n[S.id]=X);let k=X[w.id];k===void 0&&(k={},X[w.id]=k);let Q=k[B];return Q===void 0&&(Q=u(l()),k[B]=Q),Q}function u(S){let w=[],N=[],B=[];for(let X=0;X<e;X++)w[X]=0,N[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:B,object:S,attributes:{},index:null}}function f(S,w,N,B){let X=r.attributes,k=w.attributes,Q=0,pt=N.getAttributes();for(let G in pt)if(pt[G].location>=0){let Ct=X[G],it=k[G];if(it===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),Ct===void 0||Ct.attribute!==it||it&&Ct.data!==it.data)return!0;Q++}return r.attributesNum!==Q||r.index!==B}function m(S,w,N,B){let X={},k=w.attributes,Q=0,pt=N.getAttributes();for(let G in pt)if(pt[G].location>=0){let Ct=k[G];Ct===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Ct=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Ct=S.instanceColor));let it={};it.attribute=Ct,Ct&&Ct.data&&(it.data=Ct.data),X[G]=it,Q++}r.attributes=X,r.attributesNum=Q,r.index=B}function x(){let S=r.newAttributes;for(let w=0,N=S.length;w<N;w++)S[w]=0}function g(S){p(S,0)}function p(S,w){let N=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;N[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),X[S]!==w&&(s.vertexAttribDivisor(S,w),X[S]=w)}function _(){let S=r.newAttributes,w=r.enabledAttributes;for(let N=0,B=w.length;N<B;N++)w[N]!==S[N]&&(s.disableVertexAttribArray(N),w[N]=0)}function y(S,w,N,B,X,k,Q){Q===!0?s.vertexAttribIPointer(S,w,N,X,k):s.vertexAttribPointer(S,w,N,B,X,k)}function v(S,w,N,B){x();let X=B.attributes,k=N.getAttributes(),Q=w.defaultAttributeValues;for(let pt in k){let G=k[pt];if(G.location>=0){let mt=X[pt];if(mt===void 0&&(pt==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),pt==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor)),mt!==void 0){let Ct=mt.normalized,it=mt.itemSize,Rt=t.get(mt);if(Rt===void 0)continue;let It=Rt.buffer,st=Rt.type,F=Rt.bytesPerElement,z=st===s.INT||st===s.UNSIGNED_INT||mt.gpuType===sh;if(mt.isInterleavedBufferAttribute){let j=mt.data,Tt=j.stride,kt=mt.offset;if(j.isInstancedInterleavedBuffer){for(let Xt=0;Xt<G.locationSize;Xt++)p(G.location+Xt,j.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Xt=0;Xt<G.locationSize;Xt++)g(G.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,It);for(let Xt=0;Xt<G.locationSize;Xt++)y(G.location+Xt,it/G.locationSize,st,Ct,Tt*F,(kt+it/G.locationSize*Xt)*F,z)}else{if(mt.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)p(G.location+j,mt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let j=0;j<G.locationSize;j++)g(G.location+j);s.bindBuffer(s.ARRAY_BUFFER,It);for(let j=0;j<G.locationSize;j++)y(G.location+j,it/G.locationSize,st,Ct,it*F,it/G.locationSize*j*F,z)}}else if(Q!==void 0){let Ct=Q[pt];if(Ct!==void 0)switch(Ct.length){case 2:s.vertexAttrib2fv(G.location,Ct);break;case 3:s.vertexAttrib3fv(G.location,Ct);break;case 4:s.vertexAttrib4fv(G.location,Ct);break;default:s.vertexAttrib1fv(G.location,Ct)}}}}_()}function P(){C();for(let S in n){let w=n[S];for(let N in w){let B=w[N];for(let X in B)h(B[X].object),delete B[X];delete w[N]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let w=n[S.id];for(let N in w){let B=w[N];for(let X in B)h(B[X].object),delete B[X];delete w[N]}delete n[S.id]}function I(S){for(let w in n){let N=n[w];if(N[S.id]===void 0)continue;let B=N[S.id];for(let X in B)h(B[X].object),delete B[X];delete N[S.id]}}function C(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Gv(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(I){return!(I!==vn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let C=I===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==hi&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Tn&&!C)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:P,maxSamples:b}}function Xv(s){let t=this,e=null,n=0,i=!1,r=!1,a=new si,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,y=_*4,v=p.clippingState||null;l.value=v,v=h(m,u,y,f);for(let P=0;P!==y;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)a.copy(d[y]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function qv(s){let t=new WeakMap;function e(a,o){return o===va?a.mapping=Pi:o===_a&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===va||o===_a)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Zl(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lr=class extends Pr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mr=4,Hf=[.125,.215,.35,.446,.526,.582],Es=20,Yh=new Lr,Gf=new Ot,$h=null,Zh=0,Jh=0,Kh=!1,ws=(1+Math.sqrt(5))/2,pr=1/ws,Wf=[new L(-ws,pr,0),new L(ws,pr,0),new L(-pr,0,ws),new L(pr,0,ws),new L(0,ws,-pr),new L(0,ws,pr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){$h=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($h,Zh,Jh),this._renderer.xr.enabled=Kh,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$h=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Fr,format:vn,colorSpace:$s,depthBuffer:!1},i=Xf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yv(r)),this._blurMaterial=$v(r,t,e)}return i}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,Yh)}_sceneToCubeUV(t,e,n,i){let o=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Gf),h.toneMapping=Ai,h.autoClear=!1;let f=new di({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new Fe(new Kn,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Gf),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;zo(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Pi||t.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;zo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Yh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wf[(i-r-1)%Wf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Fe(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Es-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Es;g>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);let p=[],_=0;for(let I=0;I<Es;++I){let C=I/x,E=Math.exp(-C*C/2);p.push(E),I===0?_+=E:I<g&&(_+=2*E)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;let v=this._sizeLods[i],P=3*v*(i>y-Mr?i-y+Mr:0),b=4*(this._cubeSize-v);zo(e,P,b,3*v,2*v),l.setRenderTarget(e),l.render(d,Yh)}};function Yv(s){let t=[],e=[],n=[],i=s,r=s-Mr+1+Hf.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Mr?l=Hf[a-s+Mr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){let I=b%3*2/3-1,C=b>2?0:-1,E=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];_.set(E,x*m*b),y.set(u,g*m*b);let S=[b,b,b,b,b,b];v.set(S,p*m*b)}let P=new he;P.setAttribute("position",new ve(_,x)),P.setAttribute("uv",new ve(y,g)),P.setAttribute("faceIndex",new ve(v,p)),t.push(P),i>Mr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xf(s,t,e){let n=new Ln(s,t,e);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function $v(s,t,e){let n=new Float32Array(Es),i=new L(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function qf(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Yf(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function tf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zv(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===va||l===_a,h=l===Pi||l===Ki;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Pa(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Pa(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Jv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&aa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Kv(s,t,e,n){let i={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",a),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let P=_[y+0],b=_[y+1],I=_[y+2];u.push(P,b,b,I,I,P)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let P=y+0,b=y+1,I=y+2;u.push(P,b,b,I,I,P)}}else return;let g=new($m(u)?Ia:Ca)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function jv(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Qv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function t_(s,t,e){let n=new WeakMap,i=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*P*4*d),I=new Rr(b,v,P,d);I.type=Tn,I.needsUpdate=!0;let C=y*4;for(let S=0;S<d;S++){let w=g[S],N=p[S],B=_[S],X=v*P*4*S;for(let k=0;k<w.count;k++){let Q=k*C;f===!0&&(i.fromBufferAttribute(w,k),b[X+Q+0]=i.x,b[X+Q+1]=i.y,b[X+Q+2]=i.z,b[X+Q+3]=0),m===!0&&(i.fromBufferAttribute(N,k),b[X+Q+4]=i.x,b[X+Q+5]=i.y,b[X+Q+6]=i.z,b[X+Q+7]=0),x===!0&&(i.fromBufferAttribute(B,k),b[X+Q+8]=i.x,b[X+Q+9]=i.y,b[X+Q+10]=i.z,b[X+Q+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new bt(v,P)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function e_(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ka=class extends Ye{constructor(t,e,n,i,r,a,o,l,c,h=Is){if(h!==Is&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Is&&(n=ki),n===void 0&&h===Ds&&(n=Ls),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tg=new Ye,$f=new ka(1,1),eg=new Rr,ng=new Ra,ig=new Us,Zf=[],Jf=[],Kf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function Or(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Zf[i];if(r===void 0&&(r=new Float32Array(i),Zf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function dh(s,t){let e=Jf[t];e===void 0&&(e=new Int32Array(t),Jf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function n_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),je(e,t)}}function s_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),je(e,t)}}function r_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),je(e,t)}}function a_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Qf.set(n),s.uniformMatrix2fv(this.addr,!1,Qf),je(e,n)}}function o_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;jf.set(n),s.uniformMatrix3fv(this.addr,!1,jf),je(e,n)}}function l_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Kf.set(n),s.uniformMatrix4fv(this.addr,!1,Kf),je(e,n)}}function c_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),je(e,t)}}function d_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),je(e,t)}}function u_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),je(e,t)}}function f_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function p_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),je(e,t)}}function m_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),je(e,t)}}function g_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),je(e,t)}}function x_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?($f.compareFunction=ju,r=$f):r=tg,e.setTexture2D(t||r,i)}function y_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ng,i)}function v_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ig,i)}function __(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||eg,i)}function b_(s){switch(s){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return d_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return __}}function M_(s,t){s.uniform1fv(this.addr,t)}function S_(s,t){let e=Or(t,this.size,2);s.uniform2fv(this.addr,e)}function w_(s,t){let e=Or(t,this.size,3);s.uniform3fv(this.addr,e)}function E_(s,t){let e=Or(t,this.size,4);s.uniform4fv(this.addr,e)}function T_(s,t){let e=Or(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function A_(s,t){let e=Or(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function R_(s,t){let e=Or(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function C_(s,t){s.uniform1iv(this.addr,t)}function I_(s,t){s.uniform2iv(this.addr,t)}function P_(s,t){s.uniform3iv(this.addr,t)}function k_(s,t){s.uniform4iv(this.addr,t)}function L_(s,t){s.uniform1uiv(this.addr,t)}function D_(s,t){s.uniform2uiv(this.addr,t)}function U_(s,t){s.uniform3uiv(this.addr,t)}function z_(s,t){s.uniform4uiv(this.addr,t)}function N_(s,t,e){let n=this.cache,i=t.length,r=dh(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||tg,r[a])}function F_(s,t,e){let n=this.cache,i=t.length,r=dh(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ng,r[a])}function O_(s,t,e){let n=this.cache,i=t.length,r=dh(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||ig,r[a])}function B_(s,t,e){let n=this.cache,i=t.length,r=dh(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||eg,r[a])}function V_(s){switch(s){case 5126:return M_;case 35664:return S_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return I_;case 35668:case 35672:return P_;case 35669:case 35673:return k_;case 5125:return L_;case 36294:return D_;case 36295:return U_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}var Cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b_(e.type)}},Id=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},Pd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;function tp(s,t){s.seq.push(t),s.map[t.id]=t}function H_(s,t,e){let n=s.name,i=n.length;for(jh.lastIndex=0;;){let r=jh.exec(n),a=jh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){tp(e,c===void 0?new Cd(o,s,t):new Id(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Pd(o),tp(e,d)),e=d}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);H_(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ep(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var G_=37297,W_=0;function X_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var np=new ce;function q_(s){ye._getMatrix(np,ye.workingColorSpace,s);let t=`mat3( ${np.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(s)){case io:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ip(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+X_(s.getShaderSource(t),a)}else return i}function Y_(s,t){let e=q_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $_(s,t){let e;switch(t){case wm:e="Linear";break;case Em:e="Reinhard";break;case Tm:e="Cineon";break;case Am:e="ACESFilmic";break;case Cm:e="AgX";break;case Im:e="Neutral";break;case Rm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new L;function Z_(){ye.getLuminanceCoefficients(No);let s=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function K_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function la(s){return s!==""}function sp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(s){return s.replace(Q_,eb)}var tb=new Map;function eb(s,t){let e=pe[t];if(e===void 0){let n=tb.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kd(e)}var nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(s){return s.replace(nb,ib)}function ib(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function op(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sb(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===im?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function rb(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Pi:case Ki:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ab(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ki:t="ENVMAP_MODE_REFRACTION";break}return t}function ob(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case eo:t="ENVMAP_BLENDING_MULTIPLY";break;case Mm:t="ENVMAP_BLENDING_MIX";break;case Sm:t="ENVMAP_BLENDING_ADD";break}return t}function lb(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function cb(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sb(e),c=rb(e),h=ab(e),d=ob(e),u=lb(e),f=J_(e),m=K_(r),x=i.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(la).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(la).join(`
`),p.length>0&&(p+=`
`)):(g=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ai?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),Z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),a=kd(a),a=sp(a,e),a=rp(a,e),o=kd(o),o=sp(o,e),o=rp(o,e),a=ap(a),o=ap(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+a,v=_+p+o,P=ep(i,i.VERTEX_SHADER,y),b=ep(i,i.FRAGMENT_SHADER,v);i.attachShader(x,P),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function I(w){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x).trim(),B=i.getShaderInfoLog(P).trim(),X=i.getShaderInfoLog(b).trim(),k=!0,Q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,P,b);else{let pt=ip(i,P,"vertex"),G=ip(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+pt+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||X==="")&&(Q=!1);Q&&(w.diagnostics={runnable:k,programLog:N,vertexShader:{log:B,prefix:g},fragmentShader:{log:X,prefix:p}})}i.deleteShader(P),i.deleteShader(b),C=new Er(i,x),E=j_(i,x)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,G_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=b,this}var hb=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dd(t),e.set(t,n)),n}},Dd=class{constructor(t){this.id=hb++,this.code=t,this.usedTimes=0}};function db(s,t,e,n,i,r,a){let o=new Cr,l=new Ld,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,S,w,N,B){let X=N.fog,k=B.geometry,Q=E.isMeshStandardMaterial?N.environment:null,pt=(E.isMeshStandardMaterial?e:t).get(E.envMap||Q),G=pt&&pt.mapping===Nr?pt.image.height:null,mt=m[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let Ct=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,it=Ct!==void 0?Ct.length:0,Rt=0;k.morphAttributes.position!==void 0&&(Rt=1),k.morphAttributes.normal!==void 0&&(Rt=2),k.morphAttributes.color!==void 0&&(Rt=3);let It,st,F,z;if(mt){let me=Jn[mt];It=me.vertexShader,st=me.fragmentShader}else It=E.vertexShader,st=E.fragmentShader,l.update(E),F=l.getVertexShaderID(E),z=l.getFragmentShaderID(E);let j=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,Xt=B.isBatchedMesh===!0,Gt=!!E.map,dt=!!E.matcap,Et=!!pt,U=!!E.aoMap,O=!!E.lightMap,H=!!E.bumpMap,rt=!!E.normalMap,tt=!!E.displacementMap,ft=!!E.emissiveMap,$=!!E.metalnessMap,T=!!E.roughnessMap,M=E.anisotropy>0,V=E.clearcoat>0,K=E.dispersion>0,et=E.iridescence>0,W=E.sheen>0,gt=E.transmission>0,At=M&&!!E.anisotropyMap,Mt=V&&!!E.clearcoatMap,se=V&&!!E.clearcoatNormalMap,_t=V&&!!E.clearcoatRoughnessMap,Dt=et&&!!E.iridescenceMap,jt=et&&!!E.iridescenceThicknessMap,ee=W&&!!E.sheenColorMap,Ht=W&&!!E.sheenRoughnessMap,ge=!!E.specularMap,oe=!!E.specularColorMap,Pe=!!E.specularIntensityMap,Y=gt&&!!E.transmissionMap,Ut=gt&&!!E.thicknessMap,ct=!!E.gradientMap,yt=!!E.alphaMap,Nt=E.alphaTest>0,Ft=!!E.alphaHash,ae=!!E.extensions,ze=Ai;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ze=s.toneMapping);let Ne={shaderID:mt,shaderType:E.type,shaderName:E.name,vertexShader:It,fragmentShader:st,defines:E.defines,customVertexShaderID:F,customFragmentShaderID:z,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:$s,alphaToCoverage:!!E.alphaToCoverage,map:Gt,matcap:dt,envMap:Et,envMapMode:Et&&pt.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:O,bumpMap:H,normalMap:rt,displacementMap:u&&tt,emissiveMap:ft,normalMapObjectSpace:rt&&E.normalMapType===Bm,normalMapTangentSpace:rt&&E.normalMapType===ns,metalnessMap:$,roughnessMap:T,anisotropy:M,anisotropyMap:At,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:se,clearcoatRoughnessMap:_t,dispersion:K,iridescence:et,iridescenceMap:Dt,iridescenceThicknessMap:jt,sheen:W,sheenColorMap:ee,sheenRoughnessMap:Ht,specularMap:ge,specularColorMap:oe,specularIntensityMap:Pe,transmission:gt,transmissionMap:Y,thicknessMap:Ut,gradientMap:ct,opaque:E.transparent===!1&&E.blending===Cs&&E.alphaToCoverage===!1,alphaMap:yt,alphaTest:Nt,alphaHash:Ft,combine:E.combine,mapUv:Gt&&x(E.map.channel),aoMapUv:U&&x(E.aoMap.channel),lightMapUv:O&&x(E.lightMap.channel),bumpMapUv:H&&x(E.bumpMap.channel),normalMapUv:rt&&x(E.normalMap.channel),displacementMapUv:tt&&x(E.displacementMap.channel),emissiveMapUv:ft&&x(E.emissiveMap.channel),metalnessMapUv:$&&x(E.metalnessMap.channel),roughnessMapUv:T&&x(E.roughnessMap.channel),anisotropyMapUv:At&&x(E.anisotropyMap.channel),clearcoatMapUv:Mt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(E.sheenRoughnessMap.channel),specularMapUv:ge&&x(E.specularMap.channel),specularColorMapUv:oe&&x(E.specularColorMap.channel),specularIntensityMapUv:Pe&&x(E.specularIntensityMap.channel),transmissionMapUv:Y&&x(E.transmissionMap.channel),thicknessMapUv:Ut&&x(E.thicknessMap.channel),alphaMapUv:yt&&x(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(rt||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Gt||yt),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Tt,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Rt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,decodeVideoTexture:Gt&&E.map.isVideoTexture===!0&&ye.getTransfer(E.map.colorSpace)===Re,decodeVideoTextureEmissive:ft&&E.emissiveMap.isVideoTexture===!0&&ye.getTransfer(E.emissiveMap.colorSpace)===Re,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ri,flipSided:E.side===_n,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ae&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&E.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let w in E.defines)S.push(w),S.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(_(S,E),y(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function _(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){let S=m[E.type],w;if(S){let N=Jn[S];w=jm.clone(N.uniforms)}else w=E.uniforms;return w}function P(E,S){let w;for(let N=0,B=h.length;N<B;N++){let X=h[N];if(X.cacheKey===S){w=X,++w.usedTimes;break}}return w===void 0&&(w=new cb(s,S,E,r),h.push(w)),w}function b(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function I(E){l.remove(E)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:b,releaseShaderCache:I,programs:h,dispose:C}}function ub(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function fb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function lp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,m,x,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function o(d,u,f,m,x,g){let p=a(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,m,x,g){let p=a(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||fb),n.length>1&&n.sort(u||lp),i.length>1&&i.sort(u||lp)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function pb(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new cp,s.set(n,[a])):i>=r.length?(a=new cp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function mb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ot};break;case"SpotLight":e={position:new L,direction:new L,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function gb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var xb=0;function yb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function vb(s){let t=new mb,e=gb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new ne,a=new ne;function o(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,P=0,b=0,I=0;c.sort(yb);for(let E=0,S=c.length;E<S;E++){let w=c[E],N=w.color,B=w.intensity,X=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=N.r*B,d+=N.g*B,u+=N.b*B;else if(w.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(w.sh.coefficients[Q],B);I++}else if(w.isDirectionalLight){let Q=t.get(w);if(Q.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let pt=w.shadow,G=e.get(w);G.shadowIntensity=pt.intensity,G.shadowBias=pt.bias,G.shadowNormalBias=pt.normalBias,G.shadowRadius=pt.radius,G.shadowMapSize=pt.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=w.shadow.matrix,_++}n.directional[f]=Q,f++}else if(w.isSpotLight){let Q=t.get(w);Q.position.setFromMatrixPosition(w.matrixWorld),Q.color.copy(N).multiplyScalar(B),Q.distance=X,Q.coneCos=Math.cos(w.angle),Q.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),Q.decay=w.decay,n.spot[x]=Q;let pt=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,pt.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[x]=pt.matrix,w.castShadow){let G=e.get(w);G.shadowIntensity=pt.intensity,G.shadowBias=pt.bias,G.shadowNormalBias=pt.normalBias,G.shadowRadius=pt.radius,G.shadowMapSize=pt.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=k,v++}x++}else if(w.isRectAreaLight){let Q=t.get(w);Q.color.copy(N).multiplyScalar(B),Q.halfWidth.set(w.width*.5,0,0),Q.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=Q,g++}else if(w.isPointLight){let Q=t.get(w);if(Q.color.copy(w.color).multiplyScalar(w.intensity),Q.distance=w.distance,Q.decay=w.decay,w.castShadow){let pt=w.shadow,G=e.get(w);G.shadowIntensity=pt.intensity,G.shadowBias=pt.bias,G.shadowNormalBias=pt.normalBias,G.shadowRadius=pt.radius,G.shadowMapSize=pt.mapSize,G.shadowCameraNear=pt.camera.near,G.shadowCameraFar=pt.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=w.shadow.matrix,y++}n.point[m]=Q,m++}else if(w.isHemisphereLight){let Q=t.get(w);Q.skyColor.copy(w.color).multiplyScalar(B),Q.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[p]=Q,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==P||C.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+P-b,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=I,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=P,C.numLightProbes=I,n.version=xb++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function hp(s){let t=new vb(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _b(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new hp(s),t.set(i,[o])):r>=a.length?(o=new hp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var La=class extends nn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends nn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Sb(s,t,e){let n=new zs,i=new bt,r=new bt,a=new _e,o=new La({depthPacking:Om}),l=new Da,c={},h=e.maxTextureSize,d={[Ii]:_n,[_n]:Ii,[ri]:ri},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:bb,fragmentShader:Mb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new he;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let p=this.type;this.render=function(b,I,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let E=s.getRenderTarget(),S=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Ti),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==ii&&this.type===ii,X=p===ii&&this.type!==ii;for(let k=0,Q=b.length;k<Q;k++){let pt=b[k],G=pt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let mt=G.getFrameExtents();if(i.multiply(mt),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/mt.x),i.x=r.x*mt.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/mt.y),i.y=r.y*mt.y,G.mapSize.y=r.y)),G.map===null||B===!0||X===!0){let it=this.type!==ii?{minFilter:an,magFilter:an}:{};G.map!==null&&G.map.dispose(),G.map=new Ln(i.x,i.y,it),G.map.texture.name=pt.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let Ct=G.getViewportCount();for(let it=0;it<Ct;it++){let Rt=G.getViewport(it);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),N.viewport(a),G.updateMatrices(pt,it),n=G.getFrustum(),v(I,C,G.camera,pt,this.type)}G.isPointLightShadow!==!0&&this.type===ii&&_(G,C),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(E,S,w)};function _(b,I){let C=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ln(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(I,null,C,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(I,null,C,f,x,null)}function y(b,I,C,E){let S=null,w=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)S=w;else if(S=C.isPointLight===!0?l:o,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let N=S.uuid,B=I.uuid,X=c[N];X===void 0&&(X={},c[N]=X);let k=X[B];k===void 0&&(k=S.clone(),X[B]=k,I.addEventListener("dispose",P)),S=k}if(S.visible=I.visible,S.wireframe=I.wireframe,E===ii?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:d[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=s.properties.get(S);N.light=C}return S}function v(b,I,C,E,S){if(b.visible===!1)return;if(b.layers.test(I.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let B=t.update(b),X=b.material;if(Array.isArray(X)){let k=B.groups;for(let Q=0,pt=k.length;Q<pt;Q++){let G=k[Q],mt=X[G.materialIndex];if(mt&&mt.visible){let Ct=y(b,mt,E,S);b.onBeforeShadow(s,b,I,C,B,Ct,G),s.renderBufferDirect(C,null,B,Ct,b,G),b.onAfterShadow(s,b,I,C,B,Ct,G)}}}else if(X.visible){let k=y(b,X,E,S);b.onBeforeShadow(s,b,I,C,B,k,null),s.renderBufferDirect(C,null,B,k,b,null),b.onAfterShadow(s,b,I,C,B,k,null)}}let N=b.children;for(let B=0,X=N.length;B<X;B++)v(N[B],I,C,E,S)}function P(b){b.target.removeEventListener("dispose",P);for(let C in c){let E=c[C],S=b.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var wb={[ul]:fl,[pl]:xl,[ml]:yl,[ks]:gl,[fl]:ul,[xl]:pl,[yl]:ml,[gl]:ks};function Eb(s,t){function e(){let Y=!1,Ut=new _e,ct=null,yt=new _e(0,0,0,0);return{setMask:function(Nt){ct!==Nt&&!Y&&(s.colorMask(Nt,Nt,Nt,Nt),ct=Nt)},setLocked:function(Nt){Y=Nt},setClear:function(Nt,Ft,ae,ze,Ne){Ne===!0&&(Nt*=ze,Ft*=ze,ae*=ze),Ut.set(Nt,Ft,ae,ze),yt.equals(Ut)===!1&&(s.clearColor(Nt,Ft,ae,ze),yt.copy(Ut))},reset:function(){Y=!1,ct=null,yt.set(-1,0,0,0)}}}function n(){let Y=!1,Ut=!1,ct=null,yt=null,Nt=null;return{setReversed:function(Ft){if(Ut!==Ft){let ae=t.get("EXT_clip_control");Ut?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);let ze=Nt;Nt=null,this.setClear(ze)}Ut=Ft},getReversed:function(){return Ut},setTest:function(Ft){Ft?j(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(Ft){ct!==Ft&&!Y&&(s.depthMask(Ft),ct=Ft)},setFunc:function(Ft){if(Ut&&(Ft=wb[Ft]),yt!==Ft){switch(Ft){case ul:s.depthFunc(s.NEVER);break;case fl:s.depthFunc(s.ALWAYS);break;case pl:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case ml:s.depthFunc(s.EQUAL);break;case gl:s.depthFunc(s.GEQUAL);break;case xl:s.depthFunc(s.GREATER);break;case yl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Ft}},setLocked:function(Ft){Y=Ft},setClear:function(Ft){Nt!==Ft&&(Ut&&(Ft=1-Ft),s.clearDepth(Ft),Nt=Ft)},reset:function(){Y=!1,ct=null,yt=null,Nt=null,Ut=!1}}}function i(){let Y=!1,Ut=null,ct=null,yt=null,Nt=null,Ft=null,ae=null,ze=null,Ne=null;return{setTest:function(me){Y||(me?j(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(me){Ut!==me&&!Y&&(s.stencilMask(me),Ut=me)},setFunc:function(me,$e,Cn){(ct!==me||yt!==$e||Nt!==Cn)&&(s.stencilFunc(me,$e,Cn),ct=me,yt=$e,Nt=Cn)},setOp:function(me,$e,Cn){(Ft!==me||ae!==$e||ze!==Cn)&&(s.stencilOp(me,$e,Cn),Ft=me,ae=$e,ze=Cn)},setLocked:function(me){Y=me},setClear:function(me){Ne!==me&&(s.clearStencil(me),Ne=me)},reset:function(){Y=!1,Ut=null,ct=null,yt=null,Nt=null,Ft=null,ae=null,ze=null,Ne=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,P=null,b=null,I=new Ot(0,0,0),C=0,E=!1,S=null,w=null,N=null,B=null,X=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,pt=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(G)[1]),Q=pt>=1):G.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Q=pt>=2);let mt=null,Ct={},it=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),It=new _e().fromArray(it),st=new _e().fromArray(Rt);function F(Y,Ut,ct,yt){let Nt=new Uint8Array(4),Ft=s.createTexture();s.bindTexture(Y,Ft),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<ct;ae++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Ut,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,Nt):s.texImage2D(Ut+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Nt);return Ft}let z={};z[s.TEXTURE_2D]=F(s.TEXTURE_2D,s.TEXTURE_2D,1),z[s.TEXTURE_CUBE_MAP]=F(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[s.TEXTURE_2D_ARRAY]=F(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),z[s.TEXTURE_3D]=F(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(s.DEPTH_TEST),a.setFunc(ks),H(!1),rt(pd),j(s.CULL_FACE),U(Ti);function j(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function Tt(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function kt(Y,Ut){return d[Y]!==Ut?(s.bindFramebuffer(Y,Ut),d[Y]=Ut,Y===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Ut),Y===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Xt(Y,Ut){let ct=f,yt=!1;if(Y){ct=u.get(Ut),ct===void 0&&(ct=[],u.set(Ut,ct));let Nt=Y.textures;if(ct.length!==Nt.length||ct[0]!==s.COLOR_ATTACHMENT0){for(let Ft=0,ae=Nt.length;Ft<ae;Ft++)ct[Ft]=s.COLOR_ATTACHMENT0+Ft;ct.length=Nt.length,yt=!0}}else ct[0]!==s.BACK&&(ct[0]=s.BACK,yt=!0);yt&&s.drawBuffers(ct)}function Gt(Y){return m!==Y?(s.useProgram(Y),m=Y,!0):!1}let dt={[Zi]:s.FUNC_ADD,[rm]:s.FUNC_SUBTRACT,[am]:s.FUNC_REVERSE_SUBTRACT};dt[om]=s.MIN,dt[lm]=s.MAX;let Et={[cm]:s.ZERO,[hm]:s.ONE,[dm]:s.SRC_COLOR,[hl]:s.SRC_ALPHA,[xm]:s.SRC_ALPHA_SATURATE,[mm]:s.DST_COLOR,[fm]:s.DST_ALPHA,[um]:s.ONE_MINUS_SRC_COLOR,[dl]:s.ONE_MINUS_SRC_ALPHA,[gm]:s.ONE_MINUS_DST_COLOR,[pm]:s.ONE_MINUS_DST_ALPHA,[ym]:s.CONSTANT_COLOR,[vm]:s.ONE_MINUS_CONSTANT_COLOR,[_m]:s.CONSTANT_ALPHA,[bm]:s.ONE_MINUS_CONSTANT_ALPHA};function U(Y,Ut,ct,yt,Nt,Ft,ae,ze,Ne,me){if(Y===Ti){x===!0&&(Tt(s.BLEND),x=!1);return}if(x===!1&&(j(s.BLEND),x=!0),Y!==sm){if(Y!==g||me!==E){if((p!==Zi||v!==Zi)&&(s.blendEquation(s.FUNC_ADD),p=Zi,v=Zi),me)switch(Y){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case md:s.blendFunc(s.ONE,s.ONE);break;case gd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case md:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}_=null,y=null,P=null,b=null,I.set(0,0,0),C=0,g=Y,E=me}return}Nt=Nt||Ut,Ft=Ft||ct,ae=ae||yt,(Ut!==p||Nt!==v)&&(s.blendEquationSeparate(dt[Ut],dt[Nt]),p=Ut,v=Nt),(ct!==_||yt!==y||Ft!==P||ae!==b)&&(s.blendFuncSeparate(Et[ct],Et[yt],Et[Ft],Et[ae]),_=ct,y=yt,P=Ft,b=ae),(ze.equals(I)===!1||Ne!==C)&&(s.blendColor(ze.r,ze.g,ze.b,Ne),I.copy(ze),C=Ne),g=Y,E=!1}function O(Y,Ut){Y.side===ri?Tt(s.CULL_FACE):j(s.CULL_FACE);let ct=Y.side===_n;Ut&&(ct=!ct),H(ct),Y.blending===Cs&&Y.transparent===!1?U(Ti):U(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let yt=Y.stencilWrite;o.setTest(yt),yt&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ft(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function H(Y){S!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),S=Y)}function rt(Y){Y!==em?(j(s.CULL_FACE),Y!==w&&(Y===pd?s.cullFace(s.BACK):Y===nm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),w=Y}function tt(Y){Y!==N&&(Q&&s.lineWidth(Y),N=Y)}function ft(Y,Ut,ct){Y?(j(s.POLYGON_OFFSET_FILL),(B!==Ut||X!==ct)&&(s.polygonOffset(Ut,ct),B=Ut,X=ct)):Tt(s.POLYGON_OFFSET_FILL)}function $(Y){Y?j(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function T(Y){Y===void 0&&(Y=s.TEXTURE0+k-1),mt!==Y&&(s.activeTexture(Y),mt=Y)}function M(Y,Ut,ct){ct===void 0&&(mt===null?ct=s.TEXTURE0+k-1:ct=mt);let yt=Ct[ct];yt===void 0&&(yt={type:void 0,texture:void 0},Ct[ct]=yt),(yt.type!==Y||yt.texture!==Ut)&&(mt!==ct&&(s.activeTexture(ct),mt=ct),s.bindTexture(Y,Ut||z[Y]),yt.type=Y,yt.texture=Ut)}function V(){let Y=Ct[mt];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function W(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function se(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function jt(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(Y){It.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),It.copy(Y))}function Ht(Y){st.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),st.copy(Y))}function ge(Y,Ut){let ct=c.get(Ut);ct===void 0&&(ct=new WeakMap,c.set(Ut,ct));let yt=ct.get(Y);yt===void 0&&(yt=s.getUniformBlockIndex(Ut,Y.name),ct.set(Y,yt))}function oe(Y,Ut){let yt=c.get(Ut).get(Y);l.get(Ut)!==yt&&(s.uniformBlockBinding(Ut,yt,Y.__bindingPointIndex),l.set(Ut,yt))}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},mt=null,Ct={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,P=null,b=null,I=new Ot(0,0,0),C=0,E=!1,S=null,w=null,N=null,B=null,X=null,It.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:Tt,bindFramebuffer:kt,drawBuffers:Xt,useProgram:Gt,setBlending:U,setMaterial:O,setFlipSided:H,setCullFace:rt,setLineWidth:tt,setPolygonOffset:ft,setScissorTest:$,activeTexture:T,bindTexture:M,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:et,texImage2D:Dt,texImage3D:jt,updateUBOMapping:ge,uniformBlockBinding:oe,texStorage2D:se,texStorage3D:_t,texSubImage2D:W,texSubImage3D:gt,compressedTexSubImage2D:At,compressedTexSubImage3D:Mt,scissor:ee,viewport:Ht,reset:Pe}}function Tb(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Ab(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Rb(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Ud(s,t,e,n){let i=Cb(n);switch(e){case Xu:return s*t;case Yu:return s*t;case $u:return s*t*2;case oh:return s*t/i.components*i.byteLength;case no:return s*t/i.components*i.byteLength;case Zu:return s*t*2/i.components*i.byteLength;case lh:return s*t*2/i.components*i.byteLength;case qu:return s*t*3/i.components*i.byteLength;case vn:return s*t*4/i.components*i.byteLength;case ch:return s*t*4/i.components*i.byteLength;case ha:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ua:case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:case Ml:return Math.max(s,16)*Math.max(t,8)/4;case vl:case bl:return Math.max(s,8)*Math.max(t,8)/2;case Sl:case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case pa:case Bl:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ju:case Hl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Gl:case Wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cb(s){switch(s){case hi:case Hu:return{byteLength:1,components:1};case Tr:case Gu:case Fr:return{byteLength:2,components:1};case rh:case ah:return{byteLength:2,components:4};case ki:case sh:case Tn:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Ib={contain:Tb,cover:Ab,fill:Rb,getByteLength:Ud};function Pb(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,M){return f?new OffscreenCanvas(T,M):Aa("canvas")}function x(T,M,V){let K=1,et=$(T);if((et.width>V||et.height>V)&&(K=V/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let W=Math.floor(K*et.width),gt=Math.floor(K*et.height);d===void 0&&(d=m(W,gt));let At=M?m(W,gt):d;return At.width=W,At.height=gt,At.getContext("2d").drawImage(T,0,0,W,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+W+"x"+gt+")."),At}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(T,M,V,K,et=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let W=M;if(M===s.RED&&(V===s.FLOAT&&(W=s.R32F),V===s.HALF_FLOAT&&(W=s.R16F),V===s.UNSIGNED_BYTE&&(W=s.R8)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(W=s.R8UI),V===s.UNSIGNED_SHORT&&(W=s.R16UI),V===s.UNSIGNED_INT&&(W=s.R32UI),V===s.BYTE&&(W=s.R8I),V===s.SHORT&&(W=s.R16I),V===s.INT&&(W=s.R32I)),M===s.RG&&(V===s.FLOAT&&(W=s.RG32F),V===s.HALF_FLOAT&&(W=s.RG16F),V===s.UNSIGNED_BYTE&&(W=s.RG8)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(W=s.RG8UI),V===s.UNSIGNED_SHORT&&(W=s.RG16UI),V===s.UNSIGNED_INT&&(W=s.RG32UI),V===s.BYTE&&(W=s.RG8I),V===s.SHORT&&(W=s.RG16I),V===s.INT&&(W=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(W=s.RGB8UI),V===s.UNSIGNED_SHORT&&(W=s.RGB16UI),V===s.UNSIGNED_INT&&(W=s.RGB32UI),V===s.BYTE&&(W=s.RGB8I),V===s.SHORT&&(W=s.RGB16I),V===s.INT&&(W=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),V===s.UNSIGNED_INT&&(W=s.RGBA32UI),V===s.BYTE&&(W=s.RGBA8I),V===s.SHORT&&(W=s.RGBA16I),V===s.INT&&(W=s.RGBA32I)),M===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),M===s.RGBA){let gt=et?io:ye.getTransfer(K);V===s.FLOAT&&(W=s.RGBA32F),V===s.HALF_FLOAT&&(W=s.RGBA16F),V===s.UNSIGNED_BYTE&&(W=gt===Re?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(T,M){let V;return T?M===null||M===ki||M===Ls?V=s.DEPTH24_STENCIL8:M===Tn?V=s.DEPTH32F_STENCIL8:M===Tr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===Ls?V=s.DEPTH_COMPONENT24:M===Tn?V=s.DEPTH_COMPONENT32F:M===Tr&&(V=s.DEPTH_COMPONENT16),V}function P(T,M){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==an&&T.minFilter!==Je?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function b(T){let M=T.target;M.removeEventListener("dispose",b),C(M),M.isVideoTexture&&h.delete(M)}function I(T){let M=T.target;M.removeEventListener("dispose",I),S(M)}function C(T){let M=n.get(T);if(M.__webglInit===void 0)return;let V=T.source,K=u.get(V);if(K){let et=K[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&E(T),Object.keys(K).length===0&&u.delete(V)}n.remove(T)}function E(T){let M=n.get(T);s.deleteTexture(M.__webglTexture);let V=T.source,K=u.get(V);delete K[M.__cacheKey],a.memory.textures--}function S(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let et=0;et<M.__webglFramebuffer[K].length;et++)s.deleteFramebuffer(M.__webglFramebuffer[K][et]);else s.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)s.deleteFramebuffer(M.__webglFramebuffer[K]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=T.textures;for(let K=0,et=V.length;K<et;K++){let W=n.get(V[K]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(T)}let w=0;function N(){w=0}function B(){let T=w;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),w+=1,T}function X(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function k(T,M){let V=n.get(T);if(T.isVideoTexture&&tt(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(V,T,M);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function Q(T,M){let V=n.get(T);if(T.version>0&&V.__version!==T.version){st(V,T,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function pt(T,M){let V=n.get(T);if(T.version>0&&V.__version!==T.version){st(V,T,M);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function G(T,M){let V=n.get(T);if(T.version>0&&V.__version!==T.version){F(V,T,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}let mt={[ba]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[Ma]:s.MIRRORED_REPEAT},Ct={[an]:s.NEAREST,[Vu]:s.NEAREST_MIPMAP_NEAREST,[_r]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[ca]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},it={[Vm]:s.NEVER,[Ym]:s.ALWAYS,[Hm]:s.LESS,[ju]:s.LEQUAL,[Gm]:s.EQUAL,[qm]:s.GEQUAL,[Wm]:s.GREATER,[Xm]:s.NOTEQUAL};function Rt(T,M){if(M.type===Tn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Je||M.magFilter===ca||M.magFilter===_r||M.magFilter===oi||M.minFilter===Je||M.minFilter===ca||M.minFilter===_r||M.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,mt[M.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,mt[M.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,mt[M.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,Ct[M.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,Ct[M.minFilter]),M.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,it[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==_r&&M.minFilter!==oi||M.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function It(T,M){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",b));let K=M.source,et=u.get(K);et===void 0&&(et={},u.set(K,et));let W=X(M);if(W!==T.__cacheKey){et[W]===void 0&&(et[W]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[W].usedTimes++;let gt=et[T.__cacheKey];gt!==void 0&&(et[T.__cacheKey].usedTimes--,gt.usedTimes===0&&E(M)),T.__cacheKey=W,T.__webglTexture=et[W].texture}return V}function st(T,M,V){let K=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=s.TEXTURE_3D);let et=It(T,M),W=M.source;e.bindTexture(K,T.__webglTexture,s.TEXTURE0+V);let gt=n.get(W);if(W.version!==gt.__version||et===!0){e.activeTexture(s.TEXTURE0+V);let At=ye.getPrimaries(ye.workingColorSpace),Mt=M.colorSpace===Mi?null:ye.getPrimaries(M.colorSpace),se=M.colorSpace===Mi||At===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let _t=x(M.image,!1,i.maxTextureSize);_t=ft(M,_t);let Dt=r.convert(M.format,M.colorSpace),jt=r.convert(M.type),ee=y(M.internalFormat,Dt,jt,M.colorSpace,M.isVideoTexture);Rt(K,M);let Ht,ge=M.mipmaps,oe=M.isVideoTexture!==!0,Pe=gt.__version===void 0||et===!0,Y=W.dataReady,Ut=P(M,_t);if(M.isDepthTexture)ee=v(M.format===Ds,M.type),Pe&&(oe?e.texStorage2D(s.TEXTURE_2D,1,ee,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,ee,_t.width,_t.height,0,Dt,jt,null));else if(M.isDataTexture)if(ge.length>0){oe&&Pe&&e.texStorage2D(s.TEXTURE_2D,Ut,ee,ge[0].width,ge[0].height);for(let ct=0,yt=ge.length;ct<yt;ct++)Ht=ge[ct],oe?Y&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Ht.width,Ht.height,Dt,jt,Ht.data):e.texImage2D(s.TEXTURE_2D,ct,ee,Ht.width,Ht.height,0,Dt,jt,Ht.data);M.generateMipmaps=!1}else oe?(Pe&&e.texStorage2D(s.TEXTURE_2D,Ut,ee,_t.width,_t.height),Y&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t.width,_t.height,Dt,jt,_t.data)):e.texImage2D(s.TEXTURE_2D,0,ee,_t.width,_t.height,0,Dt,jt,_t.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&Pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,ee,ge[0].width,ge[0].height,_t.depth);for(let ct=0,yt=ge.length;ct<yt;ct++)if(Ht=ge[ct],M.format!==vn)if(Dt!==null)if(oe){if(Y)if(M.layerUpdates.size>0){let Nt=Ud(Ht.width,Ht.height,M.format,M.type);for(let Ft of M.layerUpdates){let ae=Ht.data.subarray(Ft*Nt/Ht.data.BYTES_PER_ELEMENT,(Ft+1)*Nt/Ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Ft,Ht.width,Ht.height,1,Dt,ae)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Ht.width,Ht.height,_t.depth,Dt,Ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,ee,Ht.width,Ht.height,_t.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Y&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Ht.width,Ht.height,_t.depth,Dt,jt,Ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,ee,Ht.width,Ht.height,_t.depth,0,Dt,jt,Ht.data)}else{oe&&Pe&&e.texStorage2D(s.TEXTURE_2D,Ut,ee,ge[0].width,ge[0].height);for(let ct=0,yt=ge.length;ct<yt;ct++)Ht=ge[ct],M.format!==vn?Dt!==null?oe?Y&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,Ht.width,Ht.height,Dt,Ht.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,ee,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Y&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Ht.width,Ht.height,Dt,jt,Ht.data):e.texImage2D(s.TEXTURE_2D,ct,ee,Ht.width,Ht.height,0,Dt,jt,Ht.data)}else if(M.isDataArrayTexture)if(oe){if(Pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,ee,_t.width,_t.height,_t.depth),Y)if(M.layerUpdates.size>0){let ct=Ud(_t.width,_t.height,M.format,M.type);for(let yt of M.layerUpdates){let Nt=_t.data.subarray(yt*ct/_t.data.BYTES_PER_ELEMENT,(yt+1)*ct/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,yt,_t.width,_t.height,1,Dt,jt,Nt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Dt,jt,_t.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,_t.width,_t.height,_t.depth,0,Dt,jt,_t.data);else if(M.isData3DTexture)oe?(Pe&&e.texStorage3D(s.TEXTURE_3D,Ut,ee,_t.width,_t.height,_t.depth),Y&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Dt,jt,_t.data)):e.texImage3D(s.TEXTURE_3D,0,ee,_t.width,_t.height,_t.depth,0,Dt,jt,_t.data);else if(M.isFramebufferTexture){if(Pe)if(oe)e.texStorage2D(s.TEXTURE_2D,Ut,ee,_t.width,_t.height);else{let ct=_t.width,yt=_t.height;for(let Nt=0;Nt<Ut;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,ee,ct,yt,0,Dt,jt,null),ct>>=1,yt>>=1}}else if(ge.length>0){if(oe&&Pe){let ct=$(ge[0]);e.texStorage2D(s.TEXTURE_2D,Ut,ee,ct.width,ct.height)}for(let ct=0,yt=ge.length;ct<yt;ct++)Ht=ge[ct],oe?Y&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Dt,jt,Ht):e.texImage2D(s.TEXTURE_2D,ct,ee,Dt,jt,Ht);M.generateMipmaps=!1}else if(oe){if(Pe){let ct=$(_t);e.texStorage2D(s.TEXTURE_2D,Ut,ee,ct.width,ct.height)}Y&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Dt,jt,_t)}else e.texImage2D(s.TEXTURE_2D,0,ee,Dt,jt,_t);g(M)&&p(K),gt.__version=W.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function F(T,M,V){if(M.image.length!==6)return;let K=It(T,M),et=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+V);let W=n.get(et);if(et.version!==W.__version||K===!0){e.activeTexture(s.TEXTURE0+V);let gt=ye.getPrimaries(ye.workingColorSpace),At=M.colorSpace===Mi?null:ye.getPrimaries(M.colorSpace),Mt=M.colorSpace===Mi||gt===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let se=M.isCompressedTexture||M.image[0].isCompressedTexture,_t=M.image[0]&&M.image[0].isDataTexture,Dt=[];for(let yt=0;yt<6;yt++)!se&&!_t?Dt[yt]=x(M.image[yt],!0,i.maxCubemapSize):Dt[yt]=_t?M.image[yt].image:M.image[yt],Dt[yt]=ft(M,Dt[yt]);let jt=Dt[0],ee=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type),ge=y(M.internalFormat,ee,Ht,M.colorSpace),oe=M.isVideoTexture!==!0,Pe=W.__version===void 0||K===!0,Y=et.dataReady,Ut=P(M,jt);Rt(s.TEXTURE_CUBE_MAP,M);let ct;if(se){oe&&Pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,ge,jt.width,jt.height);for(let yt=0;yt<6;yt++){ct=Dt[yt].mipmaps;for(let Nt=0;Nt<ct.length;Nt++){let Ft=ct[Nt];M.format!==vn?ee!==null?oe?Y&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,0,0,Ft.width,Ft.height,ee,Ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,ge,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,0,0,Ft.width,Ft.height,ee,Ht,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,ge,Ft.width,Ft.height,0,ee,Ht,Ft.data)}}}else{if(ct=M.mipmaps,oe&&Pe){ct.length>0&&Ut++;let yt=$(Dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,ge,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(_t){oe?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Dt[yt].width,Dt[yt].height,ee,Ht,Dt[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ge,Dt[yt].width,Dt[yt].height,0,ee,Ht,Dt[yt].data);for(let Nt=0;Nt<ct.length;Nt++){let ae=ct[Nt].image[yt].image;oe?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,0,0,ae.width,ae.height,ee,Ht,ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,ge,ae.width,ae.height,0,ee,Ht,ae.data)}}else{oe?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ee,Ht,Dt[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ge,ee,Ht,Dt[yt]);for(let Nt=0;Nt<ct.length;Nt++){let Ft=ct[Nt];oe?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,0,0,ee,Ht,Ft.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,ge,ee,Ht,Ft.image[yt])}}}g(M)&&p(s.TEXTURE_CUBE_MAP),W.__version=et.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function z(T,M,V,K,et,W){let gt=r.convert(V.format,V.colorSpace),At=r.convert(V.type),Mt=y(V.internalFormat,gt,At,V.colorSpace),se=n.get(M),_t=n.get(V);if(_t.__renderTarget=M,!se.__hasExternalTextures){let Dt=Math.max(1,M.width>>W),jt=Math.max(1,M.height>>W);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,W,Mt,Dt,jt,M.depth,0,gt,At,null):e.texImage2D(et,W,Mt,Dt,jt,0,gt,At,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),rt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,et,_t.__webglTexture,0,H(M)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,et,_t.__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function j(T,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,T),M.depthBuffer){let K=M.depthTexture,et=K&&K.isDepthTexture?K.type:null,W=v(M.stencilBuffer,et),gt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=H(M);rt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,W,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,W,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,W,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,T)}else{let K=M.textures;for(let et=0;et<K.length;et++){let W=K[et],gt=r.convert(W.format,W.colorSpace),At=r.convert(W.type),Mt=y(W.internalFormat,gt,At,W.colorSpace),se=H(M);V&&rt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,Mt,M.width,M.height):rt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,Mt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let et=K.__webglTexture,W=H(M);if(M.depthTexture.format===Is)rt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(M.depthTexture.format===Ds)rt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function kt(T){let M=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=K}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Tt(M.__webglFramebuffer,T)}else if(V){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=s.createRenderbuffer(),j(M.__webglDepthbuffer[K],T,!1);else{let et=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,W)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),j(M.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(T,M,V){let K=n.get(T);M!==void 0&&z(K.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&kt(T)}function Gt(T){let M=T.texture,V=n.get(T),K=n.get(M);T.addEventListener("dispose",I);let et=T.textures,W=T.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=M.version,a.memory.textures++),W){V.__webglFramebuffer=[];for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[At]=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)V.__webglFramebuffer[At][Mt]=s.createFramebuffer()}else V.__webglFramebuffer[At]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let At=0;At<M.mipmaps.length;At++)V.__webglFramebuffer[At]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(gt)for(let At=0,Mt=et.length;At<Mt;At++){let se=n.get(et[At]);se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&rt(T)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let At=0;At<et.length;At++){let Mt=et[At];V.__webglColorRenderbuffer[At]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[At]);let se=r.convert(Mt.format,Mt.colorSpace),_t=r.convert(Mt.type),Dt=y(Mt.internalFormat,se,_t,Mt.colorSpace,T.isXRRenderTarget===!0),jt=H(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,jt,Dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,V.__webglColorRenderbuffer[At])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),j(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,M);for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)z(V.__webglFramebuffer[At][Mt],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Mt);else z(V.__webglFramebuffer[At],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let At=0,Mt=et.length;At<Mt;At++){let se=et[At],_t=n.get(se);e.bindTexture(s.TEXTURE_2D,_t.__webglTexture),Rt(s.TEXTURE_2D,se),z(V.__webglFramebuffer,T,se,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,0),g(se)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let At=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(At=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,K.__webglTexture),Rt(At,M),M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)z(V.__webglFramebuffer[Mt],T,M,s.COLOR_ATTACHMENT0,At,Mt);else z(V.__webglFramebuffer,T,M,s.COLOR_ATTACHMENT0,At,0);g(M)&&p(At),e.unbindTexture()}T.depthBuffer&&kt(T)}function dt(T){let M=T.textures;for(let V=0,K=M.length;V<K;V++){let et=M[V];if(g(et)){let W=_(T),gt=n.get(et).__webglTexture;e.bindTexture(W,gt),p(W),e.unbindTexture()}}}let Et=[],U=[];function O(T){if(T.samples>0){if(rt(T)===!1){let M=T.textures,V=T.width,K=T.height,et=s.COLOR_BUFFER_BIT,W=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(T),At=M.length>1;if(At)for(let Mt=0;Mt<M.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Mt=0;Mt<M.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),At){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let se=n.get(M[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,V,K,0,0,V,K,et,s.NEAREST),l===!0&&(Et.length=0,U.length=0,Et.push(s.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Et.push(W),U.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),At)for(let Mt=0;Mt<M.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[Mt]);let se=n.get(M[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,se,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function H(T){return Math.min(i.maxSamples,T.samples)}function rt(T){let M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function tt(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function ft(T,M){let V=T.colorSpace,K=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==$s&&V!==Mi&&(ye.getTransfer(V)===Re?(K!==vn||et!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function $(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=Q,this.setTexture3D=pt,this.setTextureCube=G,this.rebindTextures=Xt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=z,this.useMultisampledRTT=rt}function sg(s,t){function e(n,i=Mi){let r,a=ye.getTransfer(i);if(n===hi)return s.UNSIGNED_BYTE;if(n===rh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ah)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return s.BYTE;if(n===Gu)return s.SHORT;if(n===Tr)return s.UNSIGNED_SHORT;if(n===sh)return s.INT;if(n===ki)return s.UNSIGNED_INT;if(n===Tn)return s.FLOAT;if(n===Fr)return s.HALF_FLOAT;if(n===Xu)return s.ALPHA;if(n===qu)return s.RGB;if(n===vn)return s.RGBA;if(n===Yu)return s.LUMINANCE;if(n===$u)return s.LUMINANCE_ALPHA;if(n===Is)return s.DEPTH_COMPONENT;if(n===Ds)return s.DEPTH_STENCIL;if(n===oh)return s.RED;if(n===no)return s.RED_INTEGER;if(n===Zu)return s.RG;if(n===lh)return s.RG_INTEGER;if(n===ch)return s.RGBA_INTEGER;if(n===ha||n===da||n===ua||n===fa)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===_l||n===bl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===wl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===kl||n===Ll||n===Dl||n===Ul||n===zl||n===Nl||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===Bl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===Hl||n===Gl||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Jl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ji=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},kb={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kb)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ji;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Db=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ye,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:Lb,fragmentShader:Db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new kr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends Hn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=new zd,g=e.getContextAttributes(),p=null,_=null,y=[],v=[],P=new bt,b=null,I=new Ze;I.viewport=new _e;let C=new Ze;C.viewport=new _e;let E=[I,C],S=new Jl,w=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let F=y[st];return F===void 0&&(F=new ga,y[st]=F),F.getTargetRaySpace()},this.getControllerGrip=function(st){let F=y[st];return F===void 0&&(F=new ga,y[st]=F),F.getGripSpace()},this.getHand=function(st){let F=y[st];return F===void 0&&(F=new ga,y[st]=F),F.getHandSpace()};function B(st){let F=v.indexOf(st.inputSource);if(F===-1)return;let z=y[F];z!==void 0&&(z.update(st.inputSource,st.frame,c||a),z.dispatchEvent({type:st.type,data:st.inputSource}))}function X(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",k);for(let st=0;st<y.length;st++){let F=v[st];F!==null&&(v[st]=null,y[st].disconnect(F))}w=null,N=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,_=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(st){if(i=st,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",X),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){let F={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,F),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ln(f.framebufferWidth,f.framebufferHeight,{format:vn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let F=null,z=null,j=null;g.depth&&(j=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=g.stencil?Ds:Is,z=g.stencil?Ls:ki);let Tt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Tt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ln(u.textureWidth,u.textureHeight,{format:vn,type:hi,depthTexture:new ka(u.textureWidth,u.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),It.setContext(i),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(st){for(let F=0;F<st.removed.length;F++){let z=st.removed[F],j=v.indexOf(z);j>=0&&(v[j]=null,y[j].disconnect(z))}for(let F=0;F<st.added.length;F++){let z=st.added[F],j=v.indexOf(z);if(j===-1){for(let kt=0;kt<y.length;kt++)if(kt>=v.length){v.push(z),j=kt;break}else if(v[kt]===null){v[kt]=z,j=kt;break}if(j===-1)break}let Tt=y[j];Tt&&Tt.connect(z)}}let Q=new L,pt=new L;function G(st,F,z){Q.setFromMatrixPosition(F.matrixWorld),pt.setFromMatrixPosition(z.matrixWorld);let j=Q.distanceTo(pt),Tt=F.projectionMatrix.elements,kt=z.projectionMatrix.elements,Xt=Tt[14]/(Tt[10]-1),Gt=Tt[14]/(Tt[10]+1),dt=(Tt[9]+1)/Tt[5],Et=(Tt[9]-1)/Tt[5],U=(Tt[8]-1)/Tt[0],O=(kt[8]+1)/kt[0],H=Xt*U,rt=Xt*O,tt=j/(-U+O),ft=tt*-U;if(F.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(ft),st.translateZ(tt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Tt[10]===-1)st.projectionMatrix.copy(F.projectionMatrix),st.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let $=Xt+tt,T=Gt+tt,M=H-ft,V=rt+(j-ft),K=dt*Gt/T*$,et=Et*Gt/T*$;st.projectionMatrix.makePerspective(M,V,K,et,$,T),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function mt(st,F){F===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(F.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(i===null)return;let F=st.near,z=st.far;x.texture!==null&&(x.depthNear>0&&(F=x.depthNear),x.depthFar>0&&(z=x.depthFar)),S.near=C.near=I.near=F,S.far=C.far=I.far=z,(w!==S.near||N!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),w=S.near,N=S.far),I.layers.mask=st.layers.mask|2,C.layers.mask=st.layers.mask|4,S.layers.mask=I.layers.mask|C.layers.mask;let j=st.parent,Tt=S.cameras;mt(S,j);for(let kt=0;kt<Tt.length;kt++)mt(Tt[kt],j);Tt.length===2?G(S,I,C):S.projectionMatrix.copy(I.projectionMatrix),Ct(st,S,j)};function Ct(st,F,z){z===null?st.matrix.copy(F.matrixWorld):(st.matrix.copy(z.matrixWorld),st.matrix.invert(),st.matrix.multiply(F.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(F.projectionMatrix),st.projectionMatrixInverse.copy(F.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Ar*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(st){l=st,u!==null&&(u.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let it=null;function Rt(st,F){if(h=F.getViewerPose(c||a),m=F,h!==null){let z=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let j=!1;z.length!==S.cameras.length&&(S.cameras.length=0,j=!0);for(let kt=0;kt<z.length;kt++){let Xt=z[kt],Gt=null;if(f!==null)Gt=f.getViewport(Xt);else{let Et=d.getViewSubImage(u,Xt);Gt=Et.viewport,kt===0&&(t.setRenderTargetTextures(_,Et.colorTexture,u.ignoreDepthValues?void 0:Et.depthStencilTexture),t.setRenderTarget(_))}let dt=E[kt];dt===void 0&&(dt=new Ze,dt.layers.enable(kt),dt.viewport=new _e,E[kt]=dt),dt.matrix.fromArray(Xt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Xt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),kt===0&&(S.matrix.copy(dt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),j===!0&&S.cameras.push(dt)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let kt=d.getDepthInformation(z[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,i.renderState)}}for(let z=0;z<y.length;z++){let j=v[z],Tt=y[z];j!==null&&Tt!==void 0&&Tt.update(j,F,c||a)}it&&it(st,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),m=null}let It=new Qm;It.setAnimationLoop(Rt),this.setAnimationLoop=function(st){it=st},this.dispose=function(){}}},ms=new bn,Ub=new ne;function zb(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Km(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,ms.copy(v),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(ms)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nb(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(m(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));let P=y.program;n.updateUBOMapping(_,P);let b=t.render.frame;r[_.id]!==b&&(u(_),r[_.id]=b)}function h(_){let y=d();_.__bindingPointIndex=y;let v=s.createBuffer(),P=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,P,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=i[_.id],v=_.uniforms,P=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,I=v.length;b<I;b++){let C=Array.isArray(v[b])?v[b]:[v[b]];for(let E=0,S=C.length;E<S;E++){let w=C[E];if(f(w,b,E,P)===!0){let N=w.__offset,B=Array.isArray(w.value)?w.value:[w.value],X=0;for(let k=0;k<B.length;k++){let Q=B[k],pt=x(Q);typeof Q=="number"||typeof Q=="boolean"?(w.__data[0]=Q,s.bufferSubData(s.UNIFORM_BUFFER,N+X,w.__data)):Q.isMatrix3?(w.__data[0]=Q.elements[0],w.__data[1]=Q.elements[1],w.__data[2]=Q.elements[2],w.__data[3]=0,w.__data[4]=Q.elements[3],w.__data[5]=Q.elements[4],w.__data[6]=Q.elements[5],w.__data[7]=0,w.__data[8]=Q.elements[6],w.__data[9]=Q.elements[7],w.__data[10]=Q.elements[8],w.__data[11]=0):(Q.toArray(w.__data,X),X+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,v,P){let b=_.value,I=y+"_"+v;if(P[I]===void 0)return typeof b=="number"||typeof b=="boolean"?P[I]=b:P[I]=b.clone(),!0;{let C=P[I];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return P[I]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function m(_){let y=_.uniforms,v=0,P=16;for(let I=0,C=y.length;I<C;I++){let E=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,w=E.length;S<w;S++){let N=E[S],B=Array.isArray(N.value)?N.value:[N.value];for(let X=0,k=B.length;X<k;X++){let Q=B[X],pt=x(Q),G=v%P,mt=G%pt.boundary,Ct=G+mt;v+=mt,Ct!==0&&P-Ct<pt.storage&&(v+=P-Ct),N.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=pt.storage}}}let b=v%P;return b>0&&(v+=P-b),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Fd=class{constructor(t={}){let{canvas:e=Zm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=Ai,this.toneMappingExposure=1;let v=this,P=!1,b=0,I=0,C=null,E=-1,S=null,w=new _e,N=new _e,B=null,X=new Ot(0),k=0,Q=e.width,pt=e.height,G=1,mt=null,Ct=null,it=new _e(0,0,Q,pt),Rt=new _e(0,0,Q,pt),It=!1,st=new zs,F=!1,z=!1,j=new ne,Tt=new ne,kt=new L,Xt=new _e,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function Et(){return C===null?G:1}let U=n;function O(R,Z){return e.getContext(R,Z)}try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nh}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),U===null){let Z="webgl2";if(U=O(Z,R),U===null)throw O(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let H,rt,tt,ft,$,T,M,V,K,et,W,gt,At,Mt,se,_t,Dt,jt,ee,Ht,ge,oe,Pe,Y;function Ut(){H=new Jv(U),H.init(),oe=new sg(U,H),rt=new Wv(U,H,t,oe),tt=new Eb(U,H),rt.reverseDepthBuffer&&u&&tt.buffers.depth.setReversed(!0),ft=new Qv(U),$=new ub,T=new Pb(U,H,tt,$,rt,oe,ft),M=new qv(v),V=new Zv(v),K=new ax(U),Pe=new Hv(U,K),et=new Kv(U,K,ft,Pe),W=new e_(U,et,K,ft),ee=new t_(U,rt,T),_t=new Xv($),gt=new db(v,M,V,H,rt,Pe,_t),At=new zb(v,$),Mt=new pb,se=new _b(H),jt=new Vv(v,M,V,tt,W,f,l),Dt=new Sb(v,W,rt),Y=new Nb(U,ft,rt,tt),Ht=new Gv(U,H,ft),ge=new jv(U,H,ft),ft.programs=gt.programs,v.capabilities=rt,v.extensions=H,v.properties=$,v.renderLists=Mt,v.shadowMap=Dt,v.state=tt,v.info=ft}Ut();let ct=new Nd(v,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=H.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=H.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(Q,pt,!1))},this.getSize=function(R){return R.set(Q,pt)},this.setSize=function(R,Z,at=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,pt=Z,e.width=Math.floor(R*G),e.height=Math.floor(Z*G),at===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(Q*G,pt*G).floor()},this.setDrawingBufferSize=function(R,Z,at){Q=R,pt=Z,G=at,e.width=Math.floor(R*at),e.height=Math.floor(Z*at),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(it)},this.setViewport=function(R,Z,at,ot){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,Z,at,ot),tt.viewport(w.copy(it).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Rt)},this.setScissor=function(R,Z,at,ot){R.isVector4?Rt.set(R.x,R.y,R.z,R.w):Rt.set(R,Z,at,ot),tt.scissor(N.copy(Rt).multiplyScalar(G).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(R){tt.setScissorTest(It=R)},this.setOpaqueSort=function(R){mt=R},this.setTransparentSort=function(R){Ct=R},this.getClearColor=function(R){return R.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(R=!0,Z=!0,at=!0){let ot=0;if(R){let J=!1;if(C!==null){let ht=C.texture.format;J=ht===ch||ht===lh||ht===no}if(J){let ht=C.texture.type,zt=ht===hi||ht===ki||ht===Tr||ht===Ls||ht===rh||ht===ah,Yt=jt.getClearColor(),qt=jt.getClearAlpha(),ie=Yt.r,Qt=Yt.g,Bt=Yt.b;zt?(m[0]=ie,m[1]=Qt,m[2]=Bt,m[3]=qt,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=ie,x[1]=Qt,x[2]=Bt,x[3]=qt,U.clearBufferiv(U.COLOR,0,x))}else ot|=U.COLOR_BUFFER_BIT}Z&&(ot|=U.DEPTH_BUFFER_BIT),at&&(ot|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Mt.dispose(),se.dispose(),$.dispose(),M.dispose(),V.dispose(),W.dispose(),Pe.dispose(),Y.dispose(),gt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Xr),ct.removeEventListener("sessionend",js),pn.stop()};function yt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=ft.autoReset,Z=Dt.enabled,at=Dt.autoUpdate,ot=Dt.needsUpdate,J=Dt.type;Ut(),ft.autoReset=R,Dt.enabled=Z,Dt.autoUpdate=at,Dt.needsUpdate=ot,Dt.type=J}function Ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){let Z=R.target;Z.removeEventListener("dispose",ae),ze(Z)}function ze(R){Ne(R),$.remove(R)}function Ne(R){let Z=$.get(R).programs;Z!==void 0&&(Z.forEach(function(at){gt.releaseProgram(at)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,at,ot,J,ht){Z===null&&(Z=Gt);let zt=J.isMesh&&J.matrixWorld.determinant()<0,Yt=mo(R,Z,at,ot,J);tt.setMaterial(ot,zt);let qt=at.index,ie=1;if(ot.wireframe===!0){if(qt=et.getWireframeAttribute(at),qt===void 0)return;ie=2}let Qt=at.drawRange,Bt=at.attributes.position,xe=Qt.start*ie,ke=(Qt.start+Qt.count)*ie;ht!==null&&(xe=Math.max(xe,ht.start*ie),ke=Math.min(ke,(ht.start+ht.count)*ie)),qt!==null?(xe=Math.max(xe,0),ke=Math.min(ke,qt.count)):Bt!=null&&(xe=Math.max(xe,0),ke=Math.min(ke,Bt.count));let Ee=ke-xe;if(Ee<0||Ee===1/0)return;Pe.setup(J,ot,Yt,at,qt);let sn,Me=Ht;if(qt!==null&&(sn=K.get(qt),Me=ge,Me.setIndex(sn)),J.isMesh)ot.wireframe===!0?(tt.setLineWidth(ot.wireframeLinewidth*Et()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(J.isLine){let $t=ot.linewidth;$t===void 0&&($t=1),tt.setLineWidth($t*Et()),J.isLineSegments?Me.setMode(U.LINES):J.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else J.isPoints?Me.setMode(U.POINTS):J.isSprite&&Me.setMode(U.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Me.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))Me.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let $t=J._multiDrawStarts,mn=J._multiDrawCounts,A=J._multiDrawCount,q=qt?K.get(qt).bytesPerElement:1,nt=$.get(ot).currentProgram.getUniforms();for(let lt=0;lt<A;lt++)nt.setValue(U,"_gl_DrawID",lt),Me.render($t[lt]/q,mn[lt])}else if(J.isInstancedMesh)Me.renderInstances(xe,Ee,J.count);else if(at.isInstancedBufferGeometry){let $t=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,mn=Math.min(at.instanceCount,$t);Me.renderInstances(xe,Ee,mn)}else Me.render(xe,Ee)};function me(R,Z,at){R.transparent===!0&&R.side===ri&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,ls(R,Z,at),R.side=Ii,R.needsUpdate=!0,ls(R,Z,at),R.side=ri):ls(R,Z,at)}this.compile=function(R,Z,at=null){at===null&&(at=R),p=se.get(at),p.init(Z),y.push(p),at.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),R!==at&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ot=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ht=J.material;if(ht)if(Array.isArray(ht))for(let zt=0;zt<ht.length;zt++){let Yt=ht[zt];me(Yt,at,J),ot.add(Yt)}else me(ht,at,J),ot.add(ht)}),y.pop(),p=null,ot},this.compileAsync=function(R,Z,at=null){let ot=this.compile(R,Z,at);return new Promise(J=>{function ht(){if(ot.forEach(function(zt){$.get(zt).currentProgram.isReady()&&ot.delete(zt)}),ot.size===0){J(R);return}setTimeout(ht,10)}H.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let $e=null;function Cn(R){$e&&$e(R)}function Xr(){pn.stop()}function js(){pn.start()}let pn=new Qm;pn.setAnimationLoop(Cn),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(R){$e=R,ct.setAnimationLoop(R),R===null?pn.stop():pn.start()},ct.addEventListener("sessionstart",Xr),ct.addEventListener("sessionend",js),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Z),Z=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,Z,C),p=se.get(R,y.length),p.init(Z),y.push(p),Tt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),st.setFromProjectionMatrix(Tt),z=this.localClippingEnabled,F=_t.init(this.clippingPlanes,z),g=Mt.get(R,_.length),g.init(),_.push(g),ct.enabled===!0&&ct.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&Qs(ht,Z,-1/0,v.sortObjects)}Qs(R,Z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(mt,Ct),dt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,dt&&jt.addToRenderList(g,R),this.info.render.frame++,F===!0&&_t.beginShadows();let at=p.state.shadowsArray;Dt.render(at,R,Z),F===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=g.opaque,J=g.transmissive;if(p.setupLights(),Z.isArrayCamera){let ht=Z.cameras;if(J.length>0)for(let zt=0,Yt=ht.length;zt<Yt;zt++){let qt=ht[zt];Fi(ot,J,R,qt)}dt&&jt.render(R);for(let zt=0,Yt=ht.length;zt<Yt;zt++){let qt=ht[zt];os(g,R,qt,qt.viewport)}}else J.length>0&&Fi(ot,J,R,Z),dt&&jt.render(R),os(g,R,Z);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,Z),Pe.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],F===!0&&_t.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Qs(R,Z,at,ot){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||st.intersectsSprite(R)){ot&&Xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let zt=W.update(R),Yt=R.material;Yt.visible&&g.push(R,zt,Yt,at,Xt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||st.intersectsObject(R))){let zt=W.update(R),Yt=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xt.copy(R.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Xt.copy(zt.boundingSphere.center)),Xt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Yt)){let qt=zt.groups;for(let ie=0,Qt=qt.length;ie<Qt;ie++){let Bt=qt[ie],xe=Yt[Bt.materialIndex];xe&&xe.visible&&g.push(R,zt,xe,at,Xt.z,Bt)}}else Yt.visible&&g.push(R,zt,Yt,at,Xt.z,null)}}let ht=R.children;for(let zt=0,Yt=ht.length;zt<Yt;zt++)Qs(ht[zt],Z,at,ot)}function os(R,Z,at,ot){let J=R.opaque,ht=R.transmissive,zt=R.transparent;p.setupLightsView(at),F===!0&&_t.setGlobalState(v.clippingPlanes,at),ot&&tt.viewport(w.copy(ot)),J.length>0&&Oi(J,Z,at),ht.length>0&&Oi(ht,Z,at),zt.length>0&&Oi(zt,Z,at),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Fi(R,Z,at,ot){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new Ln(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Fr:hi,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let ht=p.state.transmissionRenderTarget[ot.id],zt=ot.viewport||w;ht.setSize(zt.z,zt.w);let Yt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(X),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),dt&&jt.render(at);let qt=v.toneMapping;v.toneMapping=Ai;let ie=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),F===!0&&_t.setGlobalState(v.clippingPlanes,ot),Oi(R,at,ot),T.updateMultisampleRenderTarget(ht),T.updateRenderTargetMipmap(ht),H.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,xe=Z.length;Bt<xe;Bt++){let ke=Z[Bt],Ee=ke.object,sn=ke.geometry,Me=ke.material,$t=ke.group;if(Me.side===ri&&Ee.layers.test(ot.layers)){let mn=Me.side;Me.side=_n,Me.needsUpdate=!0,po(Ee,at,ot,sn,Me,$t),Me.side=mn,Me.needsUpdate=!0,Qt=!0}}Qt===!0&&(T.updateMultisampleRenderTarget(ht),T.updateRenderTargetMipmap(ht))}v.setRenderTarget(Yt),v.setClearColor(X,k),ie!==void 0&&(ot.viewport=ie),v.toneMapping=qt}function Oi(R,Z,at){let ot=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,ht=R.length;J<ht;J++){let zt=R[J],Yt=zt.object,qt=zt.geometry,ie=ot===null?zt.material:ot,Qt=zt.group;Yt.layers.test(at.layers)&&po(Yt,Z,at,qt,ie,Qt)}}function po(R,Z,at,ot,J,ht){R.onBeforeRender(v,Z,at,ot,J,ht),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(v,Z,at,ot,R,ht),J.transparent===!0&&J.side===ri&&J.forceSinglePass===!1?(J.side=_n,J.needsUpdate=!0,v.renderBufferDirect(at,Z,ot,J,R,ht),J.side=Ii,J.needsUpdate=!0,v.renderBufferDirect(at,Z,ot,J,R,ht),J.side=ri):v.renderBufferDirect(at,Z,ot,J,R,ht),R.onAfterRender(v,Z,at,ot,J,ht)}function ls(R,Z,at){Z.isScene!==!0&&(Z=Gt);let ot=$.get(R),J=p.state.lights,ht=p.state.shadowsArray,zt=J.state.version,Yt=gt.getParameters(R,J.state,ht,Z,at),qt=gt.getProgramCacheKey(Yt),ie=ot.programs;ot.environment=R.isMeshStandardMaterial?Z.environment:null,ot.fog=Z.fog,ot.envMap=(R.isMeshStandardMaterial?V:M).get(R.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,ie===void 0&&(R.addEventListener("dispose",ae),ie=new Map,ot.programs=ie);let Qt=ie.get(qt);if(Qt!==void 0){if(ot.currentProgram===Qt&&ot.lightsStateVersion===zt)return Yr(R,Yt),Qt}else Yt.uniforms=gt.getUniforms(R),R.onBeforeCompile(Yt,v),Qt=gt.acquireProgram(Yt,qt),ie.set(qt,Qt),ot.uniforms=Yt.uniforms;let Bt=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=_t.uniform),Yr(R,Yt),ot.needsLights=xo(R),ot.lightsStateVersion=zt,ot.needsLights&&(Bt.ambientLightColor.value=J.state.ambient,Bt.lightProbe.value=J.state.probe,Bt.directionalLights.value=J.state.directional,Bt.directionalLightShadows.value=J.state.directionalShadow,Bt.spotLights.value=J.state.spot,Bt.spotLightShadows.value=J.state.spotShadow,Bt.rectAreaLights.value=J.state.rectArea,Bt.ltc_1.value=J.state.rectAreaLTC1,Bt.ltc_2.value=J.state.rectAreaLTC2,Bt.pointLights.value=J.state.point,Bt.pointLightShadows.value=J.state.pointShadow,Bt.hemisphereLights.value=J.state.hemi,Bt.directionalShadowMap.value=J.state.directionalShadowMap,Bt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Bt.spotShadowMap.value=J.state.spotShadowMap,Bt.spotLightMatrix.value=J.state.spotLightMatrix,Bt.spotLightMap.value=J.state.spotLightMap,Bt.pointShadowMap.value=J.state.pointShadowMap,Bt.pointShadowMatrix.value=J.state.pointShadowMatrix),ot.currentProgram=Qt,ot.uniformsList=null,Qt}function qr(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Er.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Yr(R,Z){let at=$.get(R);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function mo(R,Z,at,ot,J){Z.isScene!==!0&&(Z=Gt),T.resetTextureUnits();let ht=Z.fog,zt=ot.isMeshStandardMaterial?Z.environment:null,Yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$s,qt=(ot.isMeshStandardMaterial?V:M).get(ot.envMap||zt),ie=ot.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Qt=!!at.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Bt=!!at.morphAttributes.position,xe=!!at.morphAttributes.normal,ke=!!at.morphAttributes.color,Ee=Ai;ot.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ee=v.toneMapping);let sn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Me=sn!==void 0?sn.length:0,$t=$.get(ot),mn=p.state.lights;if(F===!0&&(z===!0||R!==S)){let Zt=R===S&&ot.id===E;_t.setState(ot,R,Zt)}let A=!1;ot.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==mn.state.version||$t.outputColorSpace!==Yt||J.isBatchedMesh&&$t.batching===!1||!J.isBatchedMesh&&$t.batching===!0||J.isBatchedMesh&&$t.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&$t.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&$t.instancing===!1||!J.isInstancedMesh&&$t.instancing===!0||J.isSkinnedMesh&&$t.skinning===!1||!J.isSkinnedMesh&&$t.skinning===!0||J.isInstancedMesh&&$t.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$t.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$t.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$t.instancingMorph===!1&&J.morphTexture!==null||$t.envMap!==qt||ot.fog===!0&&$t.fog!==ht||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==_t.numPlanes||$t.numIntersection!==_t.numIntersection)||$t.vertexAlphas!==ie||$t.vertexTangents!==Qt||$t.morphTargets!==Bt||$t.morphNormals!==xe||$t.morphColors!==ke||$t.toneMapping!==Ee||$t.morphTargetsCount!==Me)&&(A=!0):(A=!0,$t.__version=ot.version);let q=$t.currentProgram;A===!0&&(q=ls(ot,Z,J));let nt=!1,lt=!1,xt=!1,St=q.getUniforms(),wt=$t.uniforms;if(tt.useProgram(q.program)&&(nt=!0,lt=!0,xt=!0),ot.id!==E&&(E=ot.id,lt=!0),nt||S!==R){tt.buffers.depth.getReversed()?(j.copy(R.projectionMatrix),O0(j),B0(j),St.setValue(U,"projectionMatrix",j)):St.setValue(U,"projectionMatrix",R.projectionMatrix),St.setValue(U,"viewMatrix",R.matrixWorldInverse);let Jt=St.map.cameraPosition;Jt!==void 0&&Jt.setValue(U,kt.setFromMatrixPosition(R.matrixWorld)),rt.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&St.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,lt=!0,xt=!0)}if(J.isSkinnedMesh){St.setOptional(U,J,"bindMatrix"),St.setOptional(U,J,"bindMatrixInverse");let Zt=J.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),St.setValue(U,"boneTexture",Zt.boneTexture,T))}J.isBatchedMesh&&(St.setOptional(U,J,"batchingTexture"),St.setValue(U,"batchingTexture",J._matricesTexture,T),St.setOptional(U,J,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",J._indirectTexture,T),St.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",J._colorsTexture,T));let Vt=at.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&ee.update(J,at,q),(lt||$t.receiveShadow!==J.receiveShadow)&&($t.receiveShadow=J.receiveShadow,St.setValue(U,"receiveShadow",J.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(wt.envMap.value=qt,wt.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Z.environment!==null&&(wt.envMapIntensity.value=Z.environmentIntensity),lt&&(St.setValue(U,"toneMappingExposure",v.toneMappingExposure),$t.needsLights&&go(wt,xt),ht&&ot.fog===!0&&At.refreshFogUniforms(wt,ht),At.refreshMaterialUniforms(wt,ot,G,pt,p.state.transmissionRenderTarget[R.id]),Er.upload(U,qr($t),wt,T)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Er.upload(U,qr($t),wt,T),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&St.setValue(U,"center",J.center),St.setValue(U,"modelViewMatrix",J.modelViewMatrix),St.setValue(U,"normalMatrix",J.normalMatrix),St.setValue(U,"modelMatrix",J.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Zt=ot.uniformsGroups;for(let Jt=0,de=Zt.length;Jt<de;Jt++){let ue=Zt[Jt];Y.update(ue,q),Y.bind(ue,q)}}return q}function go(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function xo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,Z,at){$.get(R.texture).__webglTexture=Z,$.get(R.depthTexture).__webglTexture=at;let ot=$.get(R);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=at===void 0,ot.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Z){let at=$.get(R);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,at=0){C=R,b=Z,I=at;let ot=!0,J=null,ht=!1,zt=!1;if(R){let qt=$.get(R);if(qt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(U.FRAMEBUFFER,null),ot=!1;else if(qt.__webglFramebuffer===void 0)T.setupRenderTarget(R);else if(qt.__hasExternalTextures)T.rebindTextures(R,$.get(R.texture).__webglTexture,$.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Bt=R.depthTexture;if(qt.__boundDepthTexture!==Bt){if(Bt!==null&&$.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(R)}}let ie=R.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(zt=!0);let Qt=$.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[Z])?J=Qt[Z][at]:J=Qt[Z],ht=!0):R.samples>0&&T.useMultisampledRTT(R)===!1?J=$.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[at]:J=Qt,w.copy(R.viewport),N.copy(R.scissor),B=R.scissorTest}else w.copy(it).multiplyScalar(G).floor(),N.copy(Rt).multiplyScalar(G).floor(),B=It;if(tt.bindFramebuffer(U.FRAMEBUFFER,J)&&ot&&tt.drawBuffers(R,J),tt.viewport(w),tt.scissor(N),tt.setScissorTest(B),ht){let qt=$.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,qt.__webglTexture,at)}else if(zt){let qt=$.get(R.texture),ie=Z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.__webglTexture,at||0,ie)}E=-1},this.readRenderTargetPixels=function(R,Z,at,ot,J,ht,zt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Yt=Yt[zt]),Yt){tt.bindFramebuffer(U.FRAMEBUFFER,Yt);try{let qt=R.texture,ie=qt.format,Qt=qt.type;if(!rt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-ot&&at>=0&&at<=R.height-J&&U.readPixels(Z,at,ot,J,oe.convert(ie),oe.convert(Qt),ht)}finally{let qt=C!==null?$.get(C).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,Z,at,ot,J,ht,zt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Yt=Yt[zt]),Yt){let qt=R.texture,ie=qt.format,Qt=qt.type;if(!rt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=R.width-ot&&at>=0&&at<=R.height-J){tt.bindFramebuffer(U.FRAMEBUFFER,Yt);let Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(Z,at,ot,J,oe.convert(ie),oe.convert(Qt),0);let xe=C!==null?$.get(C).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,xe);let ke=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await F0(U,ke,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(Bt),U.deleteSync(ke),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Z=null,at=0){R.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1]);let ot=Math.pow(2,-at),J=Math.floor(R.image.width*ot),ht=Math.floor(R.image.height*ot),zt=Z!==null?Z.x:0,Yt=Z!==null?Z.y:0;T.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,at,0,0,zt,Yt,J,ht),tt.unbindTexture()},this.copyTextureToTexture=function(R,Z,at=null,ot=null,J=0){R.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,R=arguments[1],Z=arguments[2],J=arguments[3]||0,at=null);let ht,zt,Yt,qt,ie,Qt,Bt,xe,ke,Ee=R.isCompressedTexture?R.mipmaps[J]:R.image;at!==null?(ht=at.max.x-at.min.x,zt=at.max.y-at.min.y,Yt=at.isBox3?at.max.z-at.min.z:1,qt=at.min.x,ie=at.min.y,Qt=at.isBox3?at.min.z:0):(ht=Ee.width,zt=Ee.height,Yt=Ee.depth||1,qt=0,ie=0,Qt=0),ot!==null?(Bt=ot.x,xe=ot.y,ke=ot.z):(Bt=0,xe=0,ke=0);let sn=oe.convert(Z.format),Me=oe.convert(Z.type),$t;Z.isData3DTexture?(T.setTexture3D(Z,0),$t=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(T.setTexture2DArray(Z,0),$t=U.TEXTURE_2D_ARRAY):(T.setTexture2D(Z,0),$t=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);let mn=U.getParameter(U.UNPACK_ROW_LENGTH),A=U.getParameter(U.UNPACK_IMAGE_HEIGHT),q=U.getParameter(U.UNPACK_SKIP_PIXELS),nt=U.getParameter(U.UNPACK_SKIP_ROWS),lt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),U.pixelStorei(U.UNPACK_SKIP_ROWS,ie),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);let xt=R.isDataArrayTexture||R.isData3DTexture,St=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let wt=$.get(R),Vt=$.get(Z),Zt=$.get(wt.__renderTarget),Jt=$.get(Vt.__renderTarget);tt.bindFramebuffer(U.READ_FRAMEBUFFER,Zt.__webglFramebuffer),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let de=0;de<Yt;de++)xt&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$.get(R).__webglTexture,J,Qt+de),R.isDepthTexture?(St&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$.get(Z).__webglTexture,J,ke+de),U.blitFramebuffer(qt,ie,ht,zt,Bt,xe,ht,zt,U.DEPTH_BUFFER_BIT,U.NEAREST)):St?U.copyTexSubImage3D($t,J,Bt,xe,ke+de,qt,ie,ht,zt):U.copyTexSubImage2D($t,J,Bt,xe,ke+de,qt,ie,ht,zt);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else St?R.isDataTexture||R.isData3DTexture?U.texSubImage3D($t,J,Bt,xe,ke,ht,zt,Yt,sn,Me,Ee.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D($t,J,Bt,xe,ke,ht,zt,Yt,sn,Ee.data):U.texSubImage3D($t,J,Bt,xe,ke,ht,zt,Yt,sn,Me,Ee):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,J,Bt,xe,ht,zt,sn,Me,Ee.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,J,Bt,xe,Ee.width,Ee.height,sn,Ee.data):U.texSubImage2D(U.TEXTURE_2D,J,Bt,xe,ht,zt,sn,Me,Ee);U.pixelStorei(U.UNPACK_ROW_LENGTH,mn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,A),U.pixelStorei(U.UNPACK_SKIP_PIXELS,q),U.pixelStorei(U.UNPACK_SKIP_ROWS,nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,lt),J===0&&Z.generateMipmaps&&U.generateMipmap($t),tt.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,at=null,ot=null,J=0){return R.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ot=arguments[1]||null,R=arguments[2],Z=arguments[3],J=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Z,at,ot,J)},this.initRenderTarget=function(R){$.get(R).__webglFramebuffer===void 0&&T.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){b=0,I=0,C=null,tt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}},Kl=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},jl=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ql=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ns=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new L,Qi=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ua=class extends nn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mr,jr=new L,gr=new L,xr=new L,yr=new bt,Qr=new bt,rg=new ne,Fo=new L,ta=new L,Oo=new L,dp=new bt,Qh=new bt,up=new bt,tc=class extends Se{constructor(t=new Ua){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ns(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Qi(n,3,0,!1)),mr.setAttribute("uv",new Qi(n,2,3,!1))}this.geometry=mr,this.material=t,this.center=new bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),rg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Bo(Fo.set(-.5,-.5,0),xr,a,gr,i,r),Bo(ta.set(.5,-.5,0),xr,a,gr,i,r),Bo(Oo.set(.5,.5,0),xr,a,gr,i,r),dp.set(0,0),Qh.set(1,0),up.set(1,1);let o=t.ray.intersectTriangle(Fo,ta,Oo,!1,jr);if(o===null&&(Bo(ta.set(-.5,.5,0),xr,a,gr,i,r),Qh.set(0,1),o=t.ray.intersectTriangle(Fo,Oo,ta,!1,jr),o===null))return;let l=t.ray.origin.distanceTo(jr);l<t.near||l>t.far||e.push({distance:l,point:jr.clone(),uv:ai.getInterpolation(jr,Fo,ta,Oo,dp,Qh,up,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Bo(s,t,e,n,i,r){yr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Qr.x=r*yr.x-i*yr.y,Qr.y=i*yr.x+r*yr.y):Qr.copy(yr),s.copy(t),s.x+=Qr.x,s.y+=Qr.y,s.applyMatrix4(rg)}var Vo=new L,fp=new L,ec=class extends Se{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Vo.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Vo);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Vo.setFromMatrixPosition(t.matrixWorld),fp.setFromMatrixPosition(this.matrixWorld);let n=Vo.distanceTo(fp)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},pp=new L,mp=new _e,gp=new _e,Fb=new L,xp=new ne,Ho=new L,td=new en,yp=new ne,ed=new ji,nc=class extends Fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yd,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ho),this.boundingSphere.expandByPoint(Ho)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),td.copy(this.boundingSphere),td.applyMatrix4(i),t.ray.intersectsSphere(td)!==!1&&(yp.copy(i).invert(),ed.copy(t.ray).applyMatrix4(yp),!(this.boundingBox!==null&&ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ed)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;mp.fromBufferAttribute(i.attributes.skinIndex,t),gp.fromBufferAttribute(i.attributes.skinWeight,t),pp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=gp.getComponent(r);if(a!==0){let o=mp.getComponent(r);xp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Fb.copy(pp).applyMatrix4(xp),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},za=class extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vn=class extends Ye{constructor(t=null,e=1,n=1,i,r,a,o,l,c=an,h=an,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vp=new ne,Ob=new ne,ic=class s{constructor(t=[],e=[]){this.uuid=kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ne;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ob;vp.multiplyMatrices(o,e[r]),vp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Vn(e,t,t,vn,Tn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new za),this.bones.push(a),this.boneInverses.push(new ne().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},Li=class extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new ne,_p=new ne,Go=[],bp=new on,Bb=new ne,ea=new Fe,na=new en,sc=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),bp.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(bp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),na.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vr),_p.multiplyMatrices(n,vr),ea.matrixWorld=_p,ea.raycast(t,Go);for(let a=0,o=Go.length;a<o;a++){let l=Go[a];l.instanceId=r,l.object=this,e.push(l)}Go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(i*this.count),i,this.count,oh,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function nd(s,t){return s-t}function Vb(s,t){return s.z-t.z}function Hb(s,t){return t.z-s.z}var Od=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},wn=new ne,Gb=new Ot(1,1,1),id=new zs,Wo=new on,gs=new en,ia=new L,Mp=new L,Wb=new L,sd=new Od,dn=new Fe,Xo=[];function Xb(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function xs(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var rc=class extends Fe{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,i){super(new he,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Vn(e,t,t,vn,Tn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Vn(e,t,t,no,ki);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Vn(e,t,t,vn,Tn);n.colorSpace=ye.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),d=new ve(h,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new ve(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,wn),this.getBoundingBoxAt(r,Wo).applyMatrix4(wn),t.union(Wo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,wn),this.getBoundingSphereAt(r,gs).applyMatrix4(wn),t.union(gs)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(nd),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;wn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Gb.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(nd),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),u=n.getAttribute(h);Xb(d,u,l);let f=d.itemSize;for(let m=d.count,x=c;m<x;m++){let g=l+m;for(let p=0;p<f;p++)u.setComponent(g,p,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(i){let h=o.indexStart,d=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,f=d;u<f;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,f=r.index,m=f.array,x=t-d;for(let g=h;g<h+u;g++)m[g]=m[g]+x;f.array.copyWithin(e,h,h+u),f.addUpdateRange(e,u),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let f in u){let m=u[f],{array:x,itemSize:g}=m;x.copyWithin(t*g,h*g,(h+d)*g),m.addUpdateRange(t*g,d*g)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new on,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(ia.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new en;this.getBoundingBoxAt(t,Wo),Wo.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let d=c;a&&(d=a.getX(d)),ia.fromBufferAttribute(o,d),l=Math.max(l,r.center.distanceToSquared(ia))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(i,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return t>=r.length||r[t].active===!1?this:(e.toArray(i,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){let n=this._colorsTexture.image.data,i=this._instanceInfo;return t>=i.length||i[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){let n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){let n=this._instanceInfo,i=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=i.length||i[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(nd);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);xs(this._multiDrawCounts,i),xs(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),xs(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),xs(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),xs(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new he,this._initializeGeometry(r));let a=this.geometry;r.index&&xs(r.index.array,a.index.array);for(let o in r.attributes)xs(r.attributes[o].array,a.attributes[o].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;dn.material=this.material,dn.geometry.index=a.index,dn.geometry.attributes=a.attributes,dn.geometry.boundingBox===null&&(dn.geometry.boundingBox=new on),dn.geometry.boundingSphere===null&&(dn.geometry.boundingSphere=new en);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];dn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,dn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,dn.geometry.boundingBox),this.getBoundingSphereAt(c,dn.geometry.boundingSphere),dn.raycast(t,Xo);for(let d=0,u=Xo.length;d<u;d++){let f=Xo[d];f.object=this,f.batchId=o,e.push(f)}Xo.length=0}dn.material=null,dn.geometry.index=null,dn.geometry.attributes={},dn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,d=this._geometryInfo,u=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data;u&&(wn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),id.setFromProjectionMatrix(wn,t.coordinateSystem));let x=0;if(this.sortObjects){wn.copy(this.matrixWorld).invert(),ia.setFromMatrixPosition(n.matrixWorld).applyMatrix4(wn),Mp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(wn);for(let _=0,y=l.length;_<y;_++)if(l[_].visible&&l[_].active){let v=l[_].geometryIndex;this.getMatrixAt(_,wn),this.getBoundingSphereAt(v,gs).applyMatrix4(wn);let P=!1;if(u&&(P=!id.intersectsSphere(gs)),!P){let b=d[v],I=Wb.subVectors(gs.center,ia).dot(Mp);sd.push(b.start,b.count,I,_)}}let g=sd.list,p=this.customSort;p===null?g.sort(r.transparent?Hb:Vb):p.call(this,g,n);for(let _=0,y=g.length;_<y;_++){let v=g[_];c[x]=v.start*o,h[x]=v.count,m[x]=v.index,x++}sd.reset()}else for(let g=0,p=l.length;g<p;g++)if(l[g].visible&&l[g].active){let _=l[g].geometryIndex,y=!1;if(u&&(this.getMatrixAt(g,wn),this.getBoundingSphereAt(_,gs).applyMatrix4(wn),y=!id.intersectsSphere(gs)),!y){let v=d[_];c[x]=v.start*o,h[x]=v.count,m[x]=g,x++}}f.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,a){this.onBeforeRender(t,null,i,r,a)}},ln=class extends nn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ac=new L,oc=new L,Sp=new ne,sa=new ji,qo=new en,rd=new L,wp=new L,ui=class extends Se{constructor(t=new he,e=new ln){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ac.fromBufferAttribute(e,i-1),oc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ac.distanceTo(oc);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(i),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Sp.copy(i).invert(),sa.copy(t.ray).applyMatrix4(Sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),_=h.getX(x+1),y=Yo(this,t,sa,l,p,_);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Yo(this,t,sa,l,x,g);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=Yo(this,t,sa,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Yo(this,t,sa,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yo(s,t,e,n,i,r){let a=s.geometry.attributes.position;if(ac.fromBufferAttribute(a,i),oc.fromBufferAttribute(a,r),e.distanceSqToSegment(ac,oc,rd,wp)>n)return;rd.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(rd);if(!(l<t.near||l>t.far))return{distance:l,point:wp.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Ep=new L,Tp=new L,Gn=class extends ui{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ep.fromBufferAttribute(e,i),Tp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ep.distanceTo(Tp);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lc=class extends ui{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Na=class extends nn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ap=new ne,Bd=new ji,$o=new en,Zo=new L,cc=class extends Se{constructor(t=new he,e=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(i),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;Ap.copy(i).invert(),Bd.copy(t.ray).applyMatrix4(Ap);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,x=f;m<x;m++){let g=c.getX(m);Zo.fromBufferAttribute(d,g),Rp(Zo,g,l,i,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,x=f;m<x;m++)Zo.fromBufferAttribute(d,m),Rp(Zo,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rp(s,t,e,n,i,r,a){let o=Bd.distanceSqToPoint(s);if(o<e){let l=new L;Bd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Vd=class extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Je,this.magFilter=r!==void 0?r:Je,this.generateMipmaps=!1;let h=this;function d(){h.needsUpdate=!0,t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},Hd=class extends Ye{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=an,this.minFilter=an,this.generateMipmaps=!1,this.needsUpdate=!0}},Dr=class extends Ye{constructor(t,e,n,i,r,a,o,l,c,h,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Gd=class extends Dr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Bn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Wd=class extends Dr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Pi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Fa=class extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new bt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,i=[],r=[],a=[],o=new L,l=new ne;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ve(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ve(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ur=class extends Un{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends Ur{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Jo=new L,ad=new ef,od=new ef,ld=new ef,dc=class extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Jo.subVectors(i[0],i[1]).add(i[0]),c=Jo);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Jo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ad.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),od.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),ld.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ad.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),od.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ld.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ad.calc(l),od.calc(l),ld.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cp(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function qb(s,t){let e=1-s;return e*e*t}function Yb(s,t){return 2*(1-s)*s*t}function $b(s,t){return s*s*t}function xa(s,t,e,n){return qb(s,t)+Yb(s,e)+$b(s,n)}function Zb(s,t){let e=1-s;return e*e*e*t}function Jb(s,t){let e=1-s;return 3*e*e*s*t}function Kb(s,t){return 3*(1-s)*s*s*t}function jb(s,t){return s*s*s*t}function ya(s,t,e,n,i){return Zb(s,t)+Jb(s,e)+Kb(s,n)+jb(s,i)}var Oa=class extends Un{constructor(t=new bt,e=new bt,n=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new bt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ya(t,i.x,r.x,a.x,o.x),ya(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends Un{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ya(t,i.x,r.x,a.x,o.x),ya(t,i.y,r.y,a.y,o.y),ya(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends Un{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends Un{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Un{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,i.x,r.x,a.x),xa(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Un{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,i.x,r.x,a.x),xa(t,i.y,r.y,a.y),xa(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Cp(o,l.x,c.x,h.x,d.x),Cp(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new bt().fromArray(i))}return this}},pc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:dc,CubicBezierCurve:Oa,CubicBezierCurve3:uc,EllipseCurve:Ur,LineCurve:Ba,LineCurve3:fc,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ha,SplineCurve:Ga}),mc=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new pc[i.type]().fromJSON(i))}return this}},Fs=class extends mc{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ba(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Va(this.currentPoint.clone(),new bt(t,e),new bt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Oa(this.currentPoint.clone(),new bt(t,e),new bt(n,i),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ur(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wa=class s extends he{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ve(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new L,u=new bt,f=new L,m=new L,x=new L,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=e;_++){let y=n+_*h*i,v=Math.sin(y),P=Math.cos(y);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*v,d.y=t[b].y,d.z=t[b].x*P,a.push(d.x,d.y,d.z),u.x=_/e,u.y=b/(t.length-1),o.push(u.x,u.y);let I=l[3*b+0]*v,C=l[3*b+1],E=l[3*b+0]*P;c.push(I,C,E)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,P=v,b=v+t.length,I=v+t.length+1,C=v+1;r.push(P,b,C),r.push(I,C,b)}this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},gc=class s extends Wa{constructor(t=1,e=1,n=4,i=8){let r=new Fs;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},xc=class s extends he{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ts=class s extends he{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=n/2,p=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function _(){let v=new L,P=new L,b=0,I=(e-t)/n;for(let C=0;C<=r;C++){let E=[],S=C/r,w=S*(e-t)+t;for(let N=0;N<=i;N++){let B=N/i,X=B*l+o,k=Math.sin(X),Q=Math.cos(X);P.x=w*k,P.y=-S*n+g,P.z=w*Q,d.push(P.x,P.y,P.z),v.set(k,I,Q).normalize(),u.push(v.x,v.y,v.z),f.push(B,1-S),E.push(m++)}x.push(E)}for(let C=0;C<i;C++)for(let E=0;E<r;E++){let S=x[E][C],w=x[E+1][C],N=x[E+1][C+1],B=x[E][C+1];(t>0||E!==0)&&(h.push(S,w,B),b+=3),(e>0||E!==r-1)&&(h.push(w,N,B),b+=3)}c.addGroup(p,b,0),p+=b}function y(v){let P=m,b=new bt,I=new L,C=0,E=v===!0?t:e,S=v===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;let w=m;for(let N=0;N<=i;N++){let X=N/i*l+o,k=Math.cos(X),Q=Math.sin(X);I.x=E*Q,I.y=g*S,I.z=E*k,d.push(I.x,I.y,I.z),u.push(0,S,0),b.x=k*.5+.5,b.y=Q*.5*S+.5,f.push(b.x,b.y),m++}for(let N=0;N<i;N++){let B=P+N,X=w+N;v===!0?h.push(X,X+1,B):h.push(X+1,X,B),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zr=class s extends ts{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class s extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new L,v=new L,P=new L;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],v),f(e[b+2],P),l(y,v,P,_)}function l(_,y,v,P){let b=P+1,I=[];for(let C=0;C<=b;C++){I[C]=[];let E=_.clone().lerp(v,C/b),S=y.clone().lerp(v,C/b),w=b-C;for(let N=0;N<=w;N++)N===0&&C===b?I[C][N]=E:I[C][N]=E.clone().lerp(S,N/w)}for(let C=0;C<b;C++)for(let E=0;E<2*(b-C)-1;E++){let S=Math.floor(E/2);E%2===0?(u(I[C][S+1]),u(I[C+1][S]),u(I[C][S])):(u(I[C][S+1]),u(I[C+1][S+1]),u(I[C+1][S]))}}function c(_){let y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new L;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;a.push(v,1-P)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],P=a[_+4],b=Math.max(y,v,P),I=Math.min(y,v,P);b>.9&&I<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let _=new L,y=new L,v=new L,P=new L,b=new bt,I=new bt,C=new bt;for(let E=0,S=0;E<r.length;E+=9,S+=6){_.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),b.set(a[S+0],a[S+1]),I.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),P.copy(_).add(y).add(v).divideScalar(3);let w=g(P);x(b,S+0,_,w),x(I,S+2,y,w),x(C,S+4,v,w)}}function x(_,y,v,P){P<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=P/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},yc=class s extends es{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ko=new L,jo=new L,cd=new L,Qo=new ai,vc=class extends he{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Ps*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Qo;if(x.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Qo.getNormal(cd),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=d[_],P=d[y],b=Qo[h[_]],I=Qo[h[y]],C=`${v}_${P}`,E=`${P}_${v}`;E in u&&u[E]?(cd.dot(u[E].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(I.x,I.y,I.z)),u[E]=null):C in u||(u[C]={index0:c[_],index1:c[y],normal:cd.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:g}=u[m];Ko.fromBufferAttribute(o,x),jo.fromBufferAttribute(o,g),f.push(Ko.x,Ko.y,Ko.z),f.push(jo.x,jo.y,jo.z)}this.setAttribute("position",new Wt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ci=class extends Fs{constructor(t){super(t),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Fs().fromJSON(i))}return this}},Qb={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ag(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(n&&(r=s1(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)d=s[m],u=s[m+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Xa(r,a,e,o,l,f,0),a}};function ag(s,t,e,n,i){let r,a;if(i===m1(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Ip(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Ip(r,s[r],s[r+1],a);return a&&uh(a,a.next)&&(Ya(a),a=a.next),a}function Os(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(uh(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(s,t,e,n,i,r,a){if(!s)return;!a&&r&&c1(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?e1(s,n,i,r):t1(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Ya(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=n1(Os(s),t,e),Xa(s,t,e,n,i,r,2)):a===2&&i1(s,t,e,n,i,r):Xa(Os(s),t,e,n,i,r,1);break}}}function t1(s){let t=s.prev,e=s,n=s.next;if(Oe(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Sr(i,o,r,l,a,c,m.x,m.y)&&Oe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function e1(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Oe(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,p=Xd(f,m,t,e,n),_=Xd(x,g,t,e,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Sr(o,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Sr(o,h,l,d,c,u,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==a&&Sr(o,h,l,d,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Sr(o,h,l,d,c,u,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function n1(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!uh(i,r)&&og(i,n,n.next,r)&&qa(i,r)&&qa(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ya(n),Ya(n.next),n=s=r),n=n.next}while(n!==s);return Os(n)}function i1(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u1(a,o)){let l=lg(a,o);a=Os(a,a.next),l=Os(l,l.next),Xa(a,t,e,n,i,r,0),Xa(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function s1(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=ag(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(d1(c));for(i.sort(r1),r=0;r<i.length;r++)e=a1(i[r],e);return e}function r1(s,t){return s.x-t.x}function a1(s,t){let e=o1(s,t);if(!e)return t;let n=lg(e,s);return Os(n,n.next),Os(e,e.next)}function o1(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Sr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),qa(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&l1(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function l1(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function c1(s,t,e,n){let i=s;do i.z===0&&(i.z=Xd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,h1(i)}function h1(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Xd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function d1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Sr(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function u1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!f1(s,t)&&(qa(s,t)&&qa(t,s)&&p1(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||uh(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function uh(s,t){return s.x===t.x&&s.y===t.y}function og(s,t,e,n){let i=el(Oe(s,t,e)),r=el(Oe(s,t,n)),a=el(Oe(e,n,s)),o=el(Oe(e,n,t));return!!(i!==r&&a!==o||i===0&&tl(s,e,t)||r===0&&tl(s,n,t)||a===0&&tl(e,s,n)||o===0&&tl(e,t,n))}function tl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function el(s){return s>0?1:s<0?-1:0}function f1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&og(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qa(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function p1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function lg(s,t){let e=new qd(s.i,s.x,s.y),n=new qd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ip(s,t,e,n){let i=new qd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ya(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qd(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function m1(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ci=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Pp(t),kp(n,t);let a=t.length;e.forEach(Pp);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,kp(n,e[l]);let o=Qb.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function kp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var _c=class s extends he{constructor(t=new Ci([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Wt(i,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:g1,y,v=!1,P,b,I,C;p&&(y=p.getSpacedPoints(h),v=!0,u=!1,P=p.computeFrenetFrames(h,!1),b=new L,I=new L,C=new L),u||(g=0,f=0,m=0,x=0);let E=o.extractPoints(c),S=E.shape,w=E.holes;if(!ci.isClockWise(S)){S=S.reverse();for(let dt=0,Et=w.length;dt<Et;dt++){let U=w[dt];ci.isClockWise(U)&&(w[dt]=U.reverse())}}let B=ci.triangulateShape(S,w),X=S;for(let dt=0,Et=w.length;dt<Et;dt++){let U=w[dt];S=S.concat(U)}function k(dt,Et,U){return Et||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(Et,U)}let Q=S.length,pt=B.length;function G(dt,Et,U){let O,H,rt,tt=dt.x-Et.x,ft=dt.y-Et.y,$=U.x-dt.x,T=U.y-dt.y,M=tt*tt+ft*ft,V=tt*T-ft*$;if(Math.abs(V)>Number.EPSILON){let K=Math.sqrt(M),et=Math.sqrt($*$+T*T),W=Et.x-ft/K,gt=Et.y+tt/K,At=U.x-T/et,Mt=U.y+$/et,se=((At-W)*T-(Mt-gt)*$)/(tt*T-ft*$);O=W+tt*se-dt.x,H=gt+ft*se-dt.y;let _t=O*O+H*H;if(_t<=2)return new bt(O,H);rt=Math.sqrt(_t/2)}else{let K=!1;tt>Number.EPSILON?$>Number.EPSILON&&(K=!0):tt<-Number.EPSILON?$<-Number.EPSILON&&(K=!0):Math.sign(ft)===Math.sign(T)&&(K=!0),K?(O=-ft,H=tt,rt=Math.sqrt(M)):(O=tt,H=ft,rt=Math.sqrt(M/2))}return new bt(O/rt,H/rt)}let mt=[];for(let dt=0,Et=X.length,U=Et-1,O=dt+1;dt<Et;dt++,U++,O++)U===Et&&(U=0),O===Et&&(O=0),mt[dt]=G(X[dt],X[U],X[O]);let Ct=[],it,Rt=mt.concat();for(let dt=0,Et=w.length;dt<Et;dt++){let U=w[dt];it=[];for(let O=0,H=U.length,rt=H-1,tt=O+1;O<H;O++,rt++,tt++)rt===H&&(rt=0),tt===H&&(tt=0),it[O]=G(U[O],U[rt],U[tt]);Ct.push(it),Rt=Rt.concat(it)}for(let dt=0;dt<g;dt++){let Et=dt/g,U=f*Math.cos(Et*Math.PI/2),O=m*Math.sin(Et*Math.PI/2)+x;for(let H=0,rt=X.length;H<rt;H++){let tt=k(X[H],mt[H],O);j(tt.x,tt.y,-U)}for(let H=0,rt=w.length;H<rt;H++){let tt=w[H];it=Ct[H];for(let ft=0,$=tt.length;ft<$;ft++){let T=k(tt[ft],it[ft],O);j(T.x,T.y,-U)}}}let It=m+x;for(let dt=0;dt<Q;dt++){let Et=u?k(S[dt],Rt[dt],It):S[dt];v?(I.copy(P.normals[0]).multiplyScalar(Et.x),b.copy(P.binormals[0]).multiplyScalar(Et.y),C.copy(y[0]).add(I).add(b),j(C.x,C.y,C.z)):j(Et.x,Et.y,0)}for(let dt=1;dt<=h;dt++)for(let Et=0;Et<Q;Et++){let U=u?k(S[Et],Rt[Et],It):S[Et];v?(I.copy(P.normals[dt]).multiplyScalar(U.x),b.copy(P.binormals[dt]).multiplyScalar(U.y),C.copy(y[dt]).add(I).add(b),j(C.x,C.y,C.z)):j(U.x,U.y,d/h*dt)}for(let dt=g-1;dt>=0;dt--){let Et=dt/g,U=f*Math.cos(Et*Math.PI/2),O=m*Math.sin(Et*Math.PI/2)+x;for(let H=0,rt=X.length;H<rt;H++){let tt=k(X[H],mt[H],O);j(tt.x,tt.y,d+U)}for(let H=0,rt=w.length;H<rt;H++){let tt=w[H];it=Ct[H];for(let ft=0,$=tt.length;ft<$;ft++){let T=k(tt[ft],it[ft],O);v?j(T.x,T.y+y[h-1].y,y[h-1].x+U):j(T.x,T.y,d+U)}}}st(),F();function st(){let dt=i.length/3;if(u){let Et=0,U=Q*Et;for(let O=0;O<pt;O++){let H=B[O];Tt(H[2]+U,H[1]+U,H[0]+U)}Et=h+g*2,U=Q*Et;for(let O=0;O<pt;O++){let H=B[O];Tt(H[0]+U,H[1]+U,H[2]+U)}}else{for(let Et=0;Et<pt;Et++){let U=B[Et];Tt(U[2],U[1],U[0])}for(let Et=0;Et<pt;Et++){let U=B[Et];Tt(U[0]+Q*h,U[1]+Q*h,U[2]+Q*h)}}n.addGroup(dt,i.length/3-dt,0)}function F(){let dt=i.length/3,Et=0;z(X,Et),Et+=X.length;for(let U=0,O=w.length;U<O;U++){let H=w[U];z(H,Et),Et+=H.length}n.addGroup(dt,i.length/3-dt,1)}function z(dt,Et){let U=dt.length;for(;--U>=0;){let O=U,H=U-1;H<0&&(H=dt.length-1);for(let rt=0,tt=h+g*2;rt<tt;rt++){let ft=Q*rt,$=Q*(rt+1),T=Et+O+ft,M=Et+H+ft,V=Et+H+$,K=Et+O+$;kt(T,M,V,K)}}}function j(dt,Et,U){l.push(dt),l.push(Et),l.push(U)}function Tt(dt,Et,U){Xt(dt),Xt(Et),Xt(U);let O=i.length/3,H=_.generateTopUV(n,i,O-3,O-2,O-1);Gt(H[0]),Gt(H[1]),Gt(H[2])}function kt(dt,Et,U,O){Xt(dt),Xt(Et),Xt(O),Xt(Et),Xt(U),Xt(O);let H=i.length/3,rt=_.generateSideWallUV(n,i,H-6,H-3,H-2,H-1);Gt(rt[0]),Gt(rt[1]),Gt(rt[3]),Gt(rt[1]),Gt(rt[2]),Gt(rt[3])}function Xt(dt){i.push(l[dt*3+0]),i.push(l[dt*3+1]),i.push(l[dt*3+2])}function Gt(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return x1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pc[i.type]().fromJSON(i)),new s(n,t.options)}},g1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new bt(r,a),new bt(o,l),new bt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-d),new bt(u,1-m),new bt(x,1-p)]:[new bt(o,1-l),new bt(h,1-d),new bt(f,1-m),new bt(g,1-p)]}};function x1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bc=class s extends es{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},$a=class s extends es{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Mc=class s extends he{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new L,m=new bt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,y=_,v=_+n+1,P=_+n+2,b=_+1;o.push(y,v,b),o.push(v,P,b)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sc=class s extends he{constructor(t=new Ci([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(i,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(a,2));function c(h){let d=i.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;ci.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];ci.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=ci.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){let _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],y=_[0]+d,v=_[1]+d,P=_[2]+d;n.push(y,v,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return y1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function y1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Bs=class s extends he{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let b=P/e;d.x=-t*Math.cos(i+b*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(i+b*r)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(b+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],P=h[p+1][_],b=h[p+1][_+1];(p!==0||a>0)&&f.push(y,v,b),(p!==n-1||l<Math.PI)&&f.push(v,P,b)}this.setIndex(f),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wc=class s extends es{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ec=class s extends he{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new L,d=new L,u=new L;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,_=(i+1)*f+m;a.push(x,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Tc=class s extends he{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new L,u=new L,f=new L,m=new L,x=new L,g=new L,p=new L;for(let y=0;y<=n;++y){let v=y/n*r*Math.PI*2;_(v,r,a,t,f),_(v+.01,r,a,t,m),g.subVectors(m,f),p.addVectors(m,f),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let P=0;P<=i;++P){let b=P/i*Math.PI*2,I=-e*Math.cos(b),C=e*Math.sin(b);d.x=f.x+(I*p.x+C*x.x),d.y=f.y+(I*p.y+C*x.y),d.z=f.z+(I*p.z+C*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(y/n),h.push(P/i)}}for(let y=1;y<=n;y++)for(let v=1;v<=i;v++){let P=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),I=(i+1)*y+v,C=(i+1)*(y-1)+v;o.push(P,b,C),o.push(b,I,C)}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2));function _(y,v,P,b,I){let C=Math.cos(y),E=Math.sin(y),S=P/v*y,w=Math.cos(S);I.x=b*(2+w)*.5*C,I.y=b*(2+w)*E*.5,I.z=b*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Ac=class s extends he{constructor(t=new Ha(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new bt,h=new L,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),p()}function g(y){h=t.getPointAt(y/e,h);let v=a.normals[y],P=a.binormals[y];for(let b=0;b<=i;b++){let I=b/i*Math.PI*2,C=Math.sin(I),E=-Math.cos(I);l.x=E*v.x+C*P.x,l.y=E*v.y+C*P.y,l.z=E*v.z+C*P.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){let P=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),I=(i+1)*y+v,C=(i+1)*(y-1)+v;m.push(P,b,C),m.push(b,I,C)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)c.x=y/e,c.y=v/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new pc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Rc=class extends he{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new L,r=new L;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let m=u,x=u+f;m<x;m+=3)for(let g=0;g<3;g++){let p=o.getX(m+g),_=o.getX(m+(g+1)%3);i.fromBufferAttribute(a,p),r.fromBufferAttribute(a,_),Lp(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),Lp(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Wt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Lp(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Dp=Object.freeze({__proto__:null,BoxGeometry:Kn,CapsuleGeometry:gc,CircleGeometry:xc,ConeGeometry:zr,CylinderGeometry:ts,DodecahedronGeometry:yc,EdgesGeometry:vc,ExtrudeGeometry:_c,IcosahedronGeometry:bc,LatheGeometry:Wa,OctahedronGeometry:$a,PlaneGeometry:kr,PolyhedronGeometry:es,RingGeometry:Mc,ShapeGeometry:Sc,SphereGeometry:Bs,TetrahedronGeometry:wc,TorusGeometry:Ec,TorusKnotGeometry:Tc,TubeGeometry:Ac,WireframeGeometry:Rc}),Cc=class extends nn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Ot(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Ic=class extends Dn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Vs=class extends nn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pc=class extends Vs{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},kc=class extends nn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lc=class extends nn{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Ot(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dc=class extends nn{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Uc=class extends nn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zc=class extends nn{static get type(){return"MeshMatcapMaterial"}constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new Ot(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ns,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nc=class extends ln{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Rs(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function cg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function hg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Yd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function nf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function v1(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){let m=c.times[f]*i;if(!(m<e||m>=n)){d.push(c.times[f]);for(let x=0;x<h;++x)u.push(c.values[f*h+x])}}d.length!==0&&(c.times=Rs(d,c.times.constructor),c.values=Rs(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function _1(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(p){return p.name===o.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let m=o.times.length-1,x;if(r<=o.times[0]){let p=h,_=d-h;x=o.values.slice(p,_)}else if(r>=o.times[m]){let p=m*d+h,_=p+d-h;x=o.values.slice(p,_)}else{let p=o.createInterpolant(),_=h,y=d-h;p.evaluate(r),x=p.resultBuffer.slice(_,y)}l==="quaternion"&&new tn().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let p=0;p<g;++p){let _=p*f+u;if(l==="quaternion")tn.multiplyQuaternionsFlat(c.values,_,x,0,c.values,_);else{let y=f-u*2;for(let v=0;v<y;++v)c.values[_+v]-=x[v]}}}return s.blendMode=Ku,s}var b1={convertArray:Rs,isTypedArray:cg,getKeyframeOrder:hg,sortedArray:Yd,flattenJSON:nf,subclip:v1,makeClipAdditive:_1},Hs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fc=class extends Hs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ts,endingEnd:Ts}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case As:r=t,o=2*e-n;break;case wa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case As:a=t,l=2*n-e;break;case wa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+_*a[c+P]+y*a[l+P]+v*a[d+P];return r}},Za=class extends Hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Oc=class extends Hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rs(e,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rs(t.times,Array),values:Rs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case Xl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&cg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===cl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Xl;var Di=class extends zn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Sa;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends zn{};Ja.prototype.ValueTypeName="color";var Gs=class extends zn{};Gs.prototype.ValueTypeName="number";var Bc=class extends Hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ws=class extends zn{InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends zn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Sa;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends zn{};Xs.prototype.ValueTypeName="vector";var qs=class{constructor(t="",e=-1,n=[],i=hh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=kn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(S1(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=hg(l);l=Yd(l,1,h),c=Yd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Gs(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,m,x){if(f.length!==0){let g=[],p=[];nf(f,g,p,m),g.length!==0&&x.push(new d(u,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)f[u[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let _=0;_!==u[m].morphTargets.length;++_){let y=u[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Gs(".morphTargetInfluence["+x+"]",g,p))}l=f.length*a}else{let f=".bones["+e[d].name+"]";n(Xs,f+".position",u,"pos",i),n(Ws,f+".quaternion",u,"rot",i),n(Xs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function M1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return Xs;case"color":return Ja;case"quaternion":return Ws;case"bool":case"boolean":return Di;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function S1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=M1(s.type);if(s.times===void 0){let e=[],n=[];nf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Ei={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ka=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},dg=new Ka,fn=class{constructor(t){this.manager=t!==void 0?t:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},$d=class extends Error{constructor(t,e){super(t),this.response=e}},jn=class extends fn{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ei.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(bi[t]!==void 0){bi[t].push({onLoad:e,onProgress:n,onError:i});return}bi[t]=[],bi[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=bi[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){d.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,I=h.length;b<I;b++){let C=h[b];C.onProgress&&C.onProgress(P)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new $d(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ei.add(t,c);let h=bi[t];delete bi[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=bi[t];if(h===void 0)throw this.manager.itemError(t),c;delete bi[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},Zd=class extends fn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new jn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=qs.parse(t[n]);e.push(i)}return e}},Jd=class extends fn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Dr,l=new jn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(d){l.load(t[d],function(u){let f=r.parse(u,!0);a[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Je),o.image=a,o.format=f.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let d=0,u=t.length;d<u;++d)h(d);else l.load(t,function(d){let u=r.parse(d,!0);if(u.isCubemap){let f=u.mipmaps.length/u.mipmapCount;for(let m=0;m<f;m++){a[m]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)a[m].mipmaps.push(u.mipmaps[m*u.mipmapCount+x]),a[m].format=u.format,a[m].width=u.width,a[m].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=Je),o.format=u.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},Ys=class extends fn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ei.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Aa("img");function l(){h(),Ei.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),i&&i(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}},Kd=class extends fn{constructor(t){super(t)}load(t,e,n,i){let r=new Us;r.colorSpace=un;let a=new Ys(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},jd=class extends fn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Vn,o=new jn(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Bn,a.wrapT=c.wrapT!==void 0?c.wrapT:Bn,a.magFilter=c.magFilter!==void 0?c.magFilter:Je,a.minFilter=c.minFilter!==void 0?c.minFilter:Je,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=oi),c.mipmapCount===1&&(a.minFilter=Je),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,i),a}},Qd=class extends fn{constructor(t){super(t)}load(t,e,n,i){let r=new Ye,a=new Ys(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},fi=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vc=class extends fi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hd=new ne,Up=new L,zp=new L,ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Up.setFromMatrixPosition(t.matrixWorld),e.position.copy(Up),zp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zp),e.updateMatrixWorld(),hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tu=class extends ja{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ar*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Hc=class extends fi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Np=new ne,ra=new L,dd=new L,eu=class extends ja{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ra.setFromMatrixPosition(t.matrixWorld),n.position.copy(ra),dd.copy(n.position),dd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dd),n.updateMatrixWorld(),i.makeTranslation(-ra.x,-ra.y,-ra.z),Np.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Np)}},Gc=class extends fi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},nu=class extends ja{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wc=class extends fi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new nu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Xc=class extends fi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},qc=class extends fi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Yc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new L)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},$c=class extends fi{constructor(t=new Yc,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Zc=class s extends fn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new jn(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let a=t.uniforms[r];switch(i.uniforms[r]={},a.type){case"t":i.uniforms[r].value=n(a.value);break;case"c":i.uniforms[r].value=new Ot().setHex(a.value);break;case"v2":i.uniforms[r].value=new bt().fromArray(a.value);break;case"v3":i.uniforms[r].value=new L().fromArray(a.value);break;case"v4":i.uniforms[r].value=new _e().fromArray(a.value);break;case"m3":i.uniforms[r].value=new ce().fromArray(a.value);break;case"m4":i.uniforms[r].value=new ne().fromArray(a.value);break;default:i.uniforms[r].value=a.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new bt().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:Cc,SpriteMaterial:Ua,RawShaderMaterial:Ic,ShaderMaterial:Dn,PointsMaterial:Na,MeshPhysicalMaterial:Pc,MeshStandardMaterial:Vs,MeshPhongMaterial:kc,MeshToonMaterial:Lc,MeshNormalMaterial:Dc,MeshLambertMaterial:Uc,MeshDepthMaterial:La,MeshDistanceMaterial:Da,MeshBasicMaterial:di,MeshMatcapMaterial:zc,LineDashedMaterial:Nc,LineBasicMaterial:ln,Material:nn};return new e[t]}},Qa=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Jc=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Kc=class extends fn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new jn(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,m){if(e[m]!==void 0)return e[m];let g=f.interleavedBuffers[m],p=r(f,g.buffer),_=br(g.type,p),y=new Ns(_,g.stride);return y.uuid=g.uuid,e[m]=y,y}function r(f,m){if(n[m]!==void 0)return n[m];let g=f.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let a=t.isInstancedBufferGeometry?new Jc:new he,o=t.data.index;if(o!==void 0){let f=br(o.type,o.array);a.setIndex(new ve(f,1))}let l=t.data.attributes;for(let f in l){let m=l[f],x;if(m.isInterleavedBufferAttribute){let g=i(t.data,m.data);x=new Qi(g,m.itemSize,m.offset,m.normalized)}else{let g=br(m.type,m.array),p=m.isInstancedBufferAttribute?Li:ve;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),a.setAttribute(f,x)}let c=t.data.morphAttributes;if(c)for(let f in c){let m=c[f],x=[];for(let g=0,p=m.length;g<p;g++){let _=m[g],y;if(_.isInterleavedBufferAttribute){let v=i(t.data,_.data);y=new Qi(v,_.itemSize,_.offset,_.normalized)}else{let v=br(_.type,_.array);y=new ve(v,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),x.push(y)}a.morphAttributes[f]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let d=t.data.groups||t.data.drawcalls||t.data.offsets;if(d!==void 0)for(let f=0,m=d.length;f!==m;++f){let x=d[f];a.addGroup(x.start,x.count,x.materialIndex)}let u=t.data.boundingSphere;if(u!==void 0){let f=new L;u.center!==void 0&&f.fromArray(u.center),a.boundingSphere=new en(f,u.radius)}return t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},iu=class extends fn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?Qa.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new jn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),console.error("THREE:ObjectLoader: Can't parse "+t+".",d.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?Qa.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new jn(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o=JSON.parse(a),l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let d=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){d=!0;break}d===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Ci().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new ic().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Kc;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Dp?o=Dp[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Zc;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=qs.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:br(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Ka(e);r=new Ys(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let d=t[c],u=d.url;if(Array.isArray(u)){let f=[];for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o(g);p!==null&&(p instanceof HTMLImageElement?f.push(p):f.push(new Vn(p.data,p.width,p.height)))}i[d.uuid]=new wi(f)}else{let f=o(d.url);i[d.uuid]=new wi(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:br(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Ys(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d],m=await r(f);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new Vn(m.data,m.width,m.height)))}n[l.uuid]=new wi(h)}else{let h=await r(l.url);n[l.uuid]=new wi(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Us,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Vn:h=new Ye,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,w1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Fp),h.wrapT=n(o.wrap[1],Fp)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Op)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Op)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(u){return e[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),e[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let f=[];for(let m=0,x=u.length;m<x;m++){let g=u[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),i[u]}let h,d;switch(t.type){case"Scene":a=new Ql,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Ot(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new jl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Kl(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Ze(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new Lr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new Xc(t.color,t.intensity);break;case"DirectionalLight":a=new Wc(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Gc(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new qc(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Hc(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"";break;case"HemisphereLight":a=new Vc(t.color,t.groundColor,t.intensity);break;case"LightProbe":a=new $c().fromJSON(t);break;case"SkinnedMesh":h=o(t.geometry),d=l(t.material),a=new nc(h,d),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),d=l(t.material),a=new Fe(h,d);break;case"InstancedMesh":h=o(t.geometry),d=l(t.material);let u=t.count,f=t.instanceMatrix,m=t.instanceColor;a=new sc(h,d,u),a.instanceMatrix=new Li(new Float32Array(f.array),16),m!==void 0&&(a.instanceColor=new Li(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=o(t.geometry),d=l(t.material),a=new rc(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,d),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._visibility=t.visibility,a._active=t.active,a._bounds=t.bounds.map(x=>{let g=new on;g.min.fromArray(x.boxMin),g.max.fromArray(x.boxMax);let p=new en;return p.radius=x.sphereRadius,p.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:g,sphereInitialized:x.sphereInitialized,sphere:p}}),a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._geometryCount=t.geometryCount,a._matricesTexture=c(t.matricesTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid));break;case"LOD":a=new ec;break;case"Line":a=new ui(o(t.geometry),l(t.material));break;case"LineLoop":a=new lc(o(t.geometry),l(t.material));break;case"LineSegments":a=new Gn(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new cc(o(t.geometry),l(t.material));break;case"Sprite":a=new tc(l(t.material));break;case"Group":a=new Ji;break;case"Bone":a=new za;break;default:a=new Se}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let f=0;f<u.length;f++)a.add(this.parseObject(u[f],e,n,i,r))}if(t.animations!==void 0){let u=t.animations;for(let f=0;f<u.length;f++){let m=u[f];a.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);let u=t.levels;for(let f=0;f<u.length;f++){let m=u[f],x=a.getObjectByProperty("uuid",m.object);x!==void 0&&a.addLevel(x,m.distance,m.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new Se}})}},w1={UVMapping:ih,CubeReflectionMapping:Pi,CubeRefractionMapping:Ki,EquirectangularReflectionMapping:va,EquirectangularRefractionMapping:_a,CubeUVReflectionMapping:Nr},Fp={RepeatWrapping:ba,ClampToEdgeWrapping:Bn,MirroredRepeatWrapping:Ma},Op={NearestFilter:an,NearestMipmapNearestFilter:Vu,NearestMipmapLinearFilter:_r,LinearFilter:Je,LinearMipmapNearestFilter:ca,LinearMipmapLinearFilter:oi},su=class extends fn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ei.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Ei.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ei.add(t,l),r.manager.itemStart(t)}},nl,to=class{static getContext(){return nl===void 0&&(nl=new(window.AudioContext||window.webkitAudioContext)),nl}static setContext(t){nl=t}},ru=class extends fn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new jn(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0);to.getContext().decodeAudioData(c,function(d){e(d)}).catch(o)}catch(c){o(c)}},n,i);function o(l){i?i(l):console.error(l),r.manager.itemError(t)}}},Bp=new ne,Vp=new ne,ys=new ne,au=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ze,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ze,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,ys.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(Ps*e.fov*.5)/e.zoom,o,l;Vp.elements[12]=-i,Bp.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,ys.elements[0]=2*e.near/(l-o),ys.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(ys),o=-a*e.aspect-r,l=a*e.aspect-r,ys.elements[0]=2*e.near/(l-o),ys.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(ys)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Vp),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Bp)}},jc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Hp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Hp(){return performance.now()}var vs=new L,Gp=new tn,E1=new L,_s=new L,ou=class extends Se{constructor(){super(),this.type="AudioListener",this.context=to.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new jc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(vs,Gp,E1),_s.set(0,0,-1).applyQuaternion(Gp),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(vs.x,i),e.positionY.linearRampToValueAtTime(vs.y,i),e.positionZ.linearRampToValueAtTime(vs.z,i),e.forwardX.linearRampToValueAtTime(_s.x,i),e.forwardY.linearRampToValueAtTime(_s.y,i),e.forwardZ.linearRampToValueAtTime(_s.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(vs.x,vs.y,vs.z),e.setOrientation(_s.x,_s.y,_s.z,n.x,n.y,n.z)}},Qc=class extends Se{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}},bs=new L,Wp=new tn,T1=new L,Ms=new L,lu=class extends Qc{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(bs,Wp,T1),Ms.set(0,0,1).applyQuaternion(Wp);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(bs.x,n),e.positionY.linearRampToValueAtTime(bs.y,n),e.positionZ.linearRampToValueAtTime(bs.z,n),e.orientationX.linearRampToValueAtTime(Ms.x,n),e.orientationY.linearRampToValueAtTime(Ms.y,n),e.orientationZ.linearRampToValueAtTime(Ms.z,n)}else e.setPosition(bs.x,bs.y,bs.z),e.setOrientation(Ms.x,Ms.y,Ms.z)}},cu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},th=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){tn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;tn.multiplyQuaternionsFlat(t,a,t,e,t,n),tn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},sf="\\[\\]\\.:\\/",A1=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",R1="[^"+sf.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",rf),I1=/(WCOD+)?/.source.replace("WCOD",R1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),k1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),L1=new RegExp("^"+C1+I1+P1+k1+"$"),D1=["material","materials","bones","map"],hu=class{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(t){let e=L1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);D1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=hu;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var du=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=kn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let u=arguments[h],f=u.uuid,m=e[f];if(m===void 0){m=l++,e[f]=m,t.push(u);for(let x=0,g=a;x!==g;++x)r[x].push(new Ce(u,n[x],i[x]))}else if(m<c){o=t[m];let x=--c,g=t[x];e[g.uuid]=m,t[m]=g,e[f]=x,t[x]=u;for(let p=0,_=a;p!==_;++p){let y=r[p],v=y[x],P=y[m];y[m]=v,P===void 0&&(P=new Ce(u,n[p],i[p])),y[x]=P}}else t[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let d=r++,u=t[d];e[u.uuid]=h,t[h]=u,e[c]=d,t[d]=l;for(let f=0,m=i;f!==m;++f){let x=n[f],g=x[d],p=x[h];x[h]=g,x[d]=p}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,d=e[h];if(d!==void 0)if(delete e[h],d<r){let u=--r,f=t[u],m=--a,x=t[m];e[f.uuid]=d,t[d]=f,e[x.uuid]=u,t[u]=x,t.pop();for(let g=0,p=i;g!==p;++g){let _=n[g],y=_[u],v=_[m];_[d]=y,_[u]=v,_.pop()}}else{let u=--a,f=t[u];u>0&&(e[f.uuid]=d),t[d]=f,t.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[d]=g[u],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,d=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(d);for(let u=h,f=l.length;u!==f;++u){let m=l[u];d[u]=new Ce(m,t,e)}return d}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=t[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},eh=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Ts,endingEnd:Ts};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Lm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ku:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case hh:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===Dm;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===km){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=As,i.endingEnd=As):(t?i.endingStart=this.zeroSlopeAtStart?As:Ts:i.endingStart=wa,e?i.endingEnd=this.zeroSlopeAtEnd?As:Ts:i.endingEnd=wa)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},U1=new Float32Array(1),uu=class extends Hn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){let u=i[d],f=u.name,m=h[f];if(m!==void 0)++m.referenceCount,a[d]=m;else{if(m=a[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let x=e&&e._propertyBindings[d].binding.parsedPath;m=new th(Ce.create(n,f,x),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[d]=m}o[d].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let d=o.actionByRoot,u=(t._localRoot||this._root).uuid;delete d[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Za(new Float32Array(2),new Float32Array(2),1,U1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?qs.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=hh),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new eh(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?qs.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},fu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},z1=0,pu=class extends Hn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:z1++}),this.name="",this.usage=Ea,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}},mu=class extends Ns{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},gu=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Xp=new ne,xu=class{constructor(t,e,n=0,i=1/0){this.ray=new ji(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xp),this}intersectObject(t,e=!0,n=[]){return yu(t,this,n,e),n.sort(qp),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)yu(t[i],this,n,e);return n.sort(qp),n}};function qp(s,t){return s.distance-t.distance}function yu(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)yu(r[a],t,e,!0)}}var vu=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},_u=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},bu=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},Yp=new bt,Mu=class{constructor(t=new bt(1/0,1/0),e=new bt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yp.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yp).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$p=new L,il=new L,Su=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){$p.subVectors(t,this.start),il.subVectors(this.end,this.start);let n=il.dot(il),r=il.dot($p)/n;return e&&(r=Ve(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Zp=new L,wu=class extends Se{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new he,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Wt(i,3));let r=new ln({fog:!1,toneMapped:!1});this.cone=new Gn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Zp.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Zp),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},$i=new L,sl=new ne,ud=new ne,Eu=class extends Gn{constructor(t){let e=ug(t),n=new he,i=[],r=[],a=new Ot(0,0,1),o=new Ot(0,1,0);for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(a.r,a.g,a.b),r.push(o.r,o.g,o.b))}n.setAttribute("position",new Wt(i,3)),n.setAttribute("color",new Wt(r,3));let l=new ln({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");ud.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(sl.multiplyMatrices(ud,o.matrixWorld),$i.setFromMatrixPosition(sl),i.setXYZ(a,$i.x,$i.y,$i.z),sl.multiplyMatrices(ud,o.parent.matrixWorld),$i.setFromMatrixPosition(sl),i.setXYZ(a+1,$i.x,$i.y,$i.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}};function ug(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,ug(s.children[e]));return t}var Tu=class extends Fe{constructor(t,e,n){let i=new Bs(e,4,2),r=new di({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},N1=new L,Jp=new Ot,Kp=new Ot,Au=class extends Se{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new $a(e);i.rotateY(Math.PI*.5),this.material=new di({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new ve(a,3)),this.add(new Fe(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Jp.copy(this.light.color),Kp.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Jp:Kp;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(N1.setFromMatrixPosition(this.light.matrixWorld).negate())}},Ru=class extends Gn{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ot(n),i=new Ot(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let u=0,f=0,m=-o;u<=e;u++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let x=u===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new he;h.setAttribute("position",new Wt(l,3)),h.setAttribute("color",new Wt(c,3));let d=new ln({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Cu=class extends Gn{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Ot(r),a=new Ot(a);let o=[],l=[];if(e>1)for(let d=0;d<e;d++){let u=d/e*(Math.PI*2),f=Math.sin(u)*t,m=Math.cos(u)*t;o.push(0,0,0),o.push(f,0,m);let x=d&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let d=0;d<n;d++){let u=d&1?r:a,f=t-t/n*d;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*f,p=Math.cos(x)*f;o.push(g,0,p),l.push(u.r,u.g,u.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*f,p=Math.cos(x)*f,o.push(g,0,p),l.push(u.r,u.g,u.b)}}let c=new he;c.setAttribute("position",new Wt(o,3)),c.setAttribute("color",new Wt(l,3));let h=new ln({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},jp=new L,rl=new L,Qp=new L,Iu=class extends Se{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new he;i.setAttribute("position",new Wt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new ln({fog:!1,toneMapped:!1});this.lightPlane=new ui(i,r),this.add(this.lightPlane),i=new he,i.setAttribute("position",new Wt([0,0,0,0,0,1],3)),this.targetLine=new ui(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),jp.setFromMatrixPosition(this.light.matrixWorld),rl.setFromMatrixPosition(this.light.target.matrixWorld),Qp.subVectors(rl,jp),this.lightPlane.lookAt(rl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(rl),this.targetLine.scale.z=Qp.length()}},al=new L,Be=new Pr,Pu=class extends Gn{constructor(t){let e=new he,n=new ln({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,x){l(m),l(x)}function l(m){i.push(0,0,0),r.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}e.setAttribute("position",new Wt(i,3)),e.setAttribute("color",new Wt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Ot(16755200),h=new Ot(16711680),d=new Ot(43775),u=new Ot(16777215),f=new Ot(3355443);this.setColors(c,h,d,u,f)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0}update(){let t=this.geometry,e=this.pointMap,n=1,i=1;Be.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),He("c",e,t,Be,0,0,-1),He("t",e,t,Be,0,0,1),He("n1",e,t,Be,-n,-i,-1),He("n2",e,t,Be,n,-i,-1),He("n3",e,t,Be,-n,i,-1),He("n4",e,t,Be,n,i,-1),He("f1",e,t,Be,-n,-i,1),He("f2",e,t,Be,n,-i,1),He("f3",e,t,Be,-n,i,1),He("f4",e,t,Be,n,i,1),He("u1",e,t,Be,n*.7,i*1.1,-1),He("u2",e,t,Be,-n*.7,i*1.1,-1),He("u3",e,t,Be,0,i*2,-1),He("cf1",e,t,Be,-n,0,1),He("cf2",e,t,Be,n,0,1),He("cf3",e,t,Be,0,-i,1),He("cf4",e,t,Be,0,i,1),He("cn1",e,t,Be,-n,0,-1),He("cn2",e,t,Be,n,0,-1),He("cn3",e,t,Be,0,-i,-1),He("cn4",e,t,Be,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function He(s,t,e,n,i,r,a){al.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],al.x,al.y,al.z)}}var ol=new on,ku=class extends Gn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(8*3),r=new he;r.setIndex(new ve(n,1)),r.setAttribute("position",new ve(i,3)),super(r,new ln({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ol.setFromObject(this.object),ol.isEmpty())return;let e=ol.min,n=ol.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Lu=class extends Gn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new he;r.setIndex(new ve(n,1)),r.setAttribute("position",new Wt(i,3)),super(r,new ln({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},Du=class extends ui{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new he;a.setAttribute("position",new Wt(r,3)),a.computeBoundingSphere(),super(a,new ln({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new he;l.setAttribute("position",new Wt(o,3)),l.computeBoundingSphere(),this.add(new Fe(l,new di({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},tm=new L,ll,fd,Uu=class extends Se{constructor(t=new L(0,0,1),e=new L(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",ll===void 0&&(ll=new he,ll.setAttribute("position",new Wt([0,0,0,0,1,0],3)),fd=new ts(0,.5,1,5,1),fd.translate(0,-.5,0)),this.position.copy(e),this.line=new ui(ll,new ln({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Fe(fd,new di({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{tm.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(tm,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},zu=class extends Gn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new he;i.setAttribute("position",new Wt(e,3)),i.setAttribute("color",new Wt(n,3));let r=new ln({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Ot,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Nu=class{constructor(){this.type="ShapePath",this.color=new Ot,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Fs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let _=[];for(let y=0,v=p.length;y<v;y++){let P=p[y],b=new Ci;b.curves=P.curves,_.push(b)}return _}function n(p,_){let y=_.length,v=!1;for(let P=y-1,b=0;b<y;P=b++){let I=_[P],C=_[b],E=C.x-I.x,S=C.y-I.y;if(Math.abs(S)>Number.EPSILON){if(S<0&&(I=_[b],E=-E,C=_[P],S=-S),p.y<I.y||p.y>C.y)continue;if(p.y===I.y){if(p.x===I.x)return!0}else{let w=S*(p.x-I.x)-E*(p.y-I.y);if(w===0)return!0;if(w<0)continue;v=!v}}else{if(p.y!==I.y)continue;if(C.x<=p.x&&p.x<=I.x||I.x<=p.x&&p.x<=C.x)return!0}}return v}let i=ci.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l,c=[];if(r.length===1)return o=r[0],l=new Ci,l.curves=o.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;let d=[],u=[],f=[],m=0,x;u[m]=void 0,f[m]=[];for(let p=0,_=r.length;p<_;p++)o=r[p],x=o.getPoints(),a=i(x),a=t?!a:a,a?(!h&&u[m]&&m++,u[m]={s:new Ci,p:x},u[m].s.curves=o.curves,h&&m++,f[m]=[]):f[m].push({h:o,p:x[0]});if(!u[0])return e(r);if(u.length>1){let p=!1,_=0;for(let y=0,v=u.length;y<v;y++)d[y]=[];for(let y=0,v=u.length;y<v;y++){let P=f[y];for(let b=0;b<P.length;b++){let I=P[b],C=!0;for(let E=0;E<u.length;E++)n(I.p,u[E].p)&&(y!==E&&_++,C?(C=!1,d[E].push(I)):p=!0);C&&d[y].push(I)}}_>0&&p===!1&&(f=d)}let g;for(let p=0,_=u.length;p<_;p++){l=u[p].s,c.push(l),g=f[p];for(let y=0,v=g.length;y<v;y++)l.holes.push(g[y].h)}return c}},Fu=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},Ou=class extends Ln{constructor(t=1,e=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nh);var so=new L;function Wn(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;so.copy(t),so[n]=0,so.normalize();let c=.5*a/(a+o),h=1-so.angleTo(s)/l;return Math.sign(so[e])===1?h*c:o/(a+o)+c+c*(1-h)}var fh=class extends Kn{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,m=new L,x=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),u[p+0]=Wn(m,l,"z","y",r,n),u[p+1]=1-Wn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[p+0]=1-Wn(m,l,"z","y",r,n),u[p+1]=1-Wn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[p+0]=1-Wn(m,l,"x","z",r,t),u[p+1]=Wn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[p+0]=1-Wn(m,l,"x","z",r,t),u[p+1]=1-Wn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[p+0]=1-Wn(m,l,"x","y",r,t),u[p+1]=1-Wn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[p+0]=Wn(m,l,"x","y",r,t),u[p+1]=1-Wn(m,l,"y","x",r,e);break}}};function ph(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new he,c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=fg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let m=fg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function fg(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ve(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var af=new Map;function vt(s,t={}){let e=s+JSON.stringify(t);if(af.has(e))return af.get(e);let n=new Vs({color:s,roughness:t.r??.85,metalness:t.m??0,emissive:t.e||"#000000",emissiveIntensity:t.ei??1,transparent:!!t.op,opacity:t.op??1,flatShading:!!t.flat});return af.set(e,n),n}var of=new Map;function Le(s,t,e,n=.04){let i=[s,t,e,n].join(",");return of.has(i)||of.set(i,new fh(s,t,e,2,Math.min(n,s/2.2,t/2.2,e/2.2))),of.get(i)}var ut=(s,t,e)=>new Kn(s,t,e),te=(s,t,e,n=12)=>new ts(s,t,e,n),De=(s,t=12,e=10,...n)=>new Bs(s,t,e,...n),lf=(s,t,e=8)=>new zr(s,t,e),Xn=class{constructor(){this.groups=new Map}add(t,e,n=0,i=0,r=0,a=0,o=1,l=1,c=1){let h=new ne().compose(new L(n,i,r),new tn().setFromEuler(new bn(0,a,0)),new L(o,l,c));this.addM(t,e,h)}addM(t,e,n){let i=t.index?t.toNonIndexed():t.clone();i.applyMatrix4(n);for(let r of Object.keys(i.attributes))["position","normal","uv"].includes(r)||i.deleteAttribute(r);i.attributes.uv||i.setAttribute("uv",new ve(new Float32Array(i.attributes.position.count*2),2)),this.groups.has(e)||this.groups.set(e,[]),this.groups.get(e).push(i)}build(t,{cast:e=!0,receive:n=!0}={}){let i=[];for(let[r,a]of this.groups){let o=ph(a,!1);if(!o)continue;let l=new Fe(o,r);l.castShadow=e,l.receiveShadow=n,t.add(l),i.push(l),a.forEach(c=>c.dispose())}return this.groups.clear(),i}};function pi(s,t={}){let e=t.w||512,n=t.h||160,i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d");r.fillStyle=t.bg||"#ffffff",r.fillRect(0,0,e,n),t.border&&(r.strokeStyle=t.border,r.lineWidth=12,r.strokeRect(6,6,e-12,n-12)),r.fillStyle=t.fg||"#10242a",r.textAlign="center",r.textBaseline="middle";let a=Array.isArray(s)?s:[s],o=t.fs||Math.floor(n/(a.length+.4)*.78);r.font=`800 ${o}px Rubik, Inter, sans-serif`;let l=Math.max(...a.map(h=>r.measureText(h).width));l>e*.9&&(o=Math.floor(o*e*.9/l),r.font=`800 ${o}px Rubik, Inter, sans-serif`),a.forEach((h,d)=>r.fillText(h,e/2,n/2+(d-(a.length-1)/2)*o*1.12));let c=new Fa(i);return c.colorSpace=un,c.anisotropy=4,c}function is(s){let t=s>>>0||1;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function mh(s){let t=new Map;for(let e of s.children)if(e.isMesh&&!e.userData.keep&&e.visible){e.updateMatrix();let n=e.material.uuid;t.has(n)||t.set(n,[]),t.get(n).push(e)}for(let e of t.values()){if(e.length<2)continue;let n=e.map(a=>{let o=(a.geometry.index,a.geometry.clone());o=(o.index,o),o.applyMatrix4(a.matrix);for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&o.deleteAttribute(l);return o.attributes.uv||o.setAttribute("uv",new D.BufferAttribute(new Float32Array(o.attributes.position.count*2),2)),o.index?o.toNonIndexed():o}),i=ph(n,!1);if(!i)continue;let r=new D.Mesh(i,e[0].material);r.castShadow=!0,e.forEach(a=>s.remove(a)),s.add(r)}}var F1=["#f6d9c0","#efc9a8","#e3b48e","#d2a07a","#b98763","#9c6c4b"],O1=["#2f6f8f","#c0504d","#3f8f6b","#d9a43b","#6b5b95","#e07a5f","#4a7fb5","#8d6e63","#f2efe6","#2d3a4a"],B1=["#e2662f","#11867f","#d43d5a","#7a3fb0","#e0a020","#2e6fb5","#c2367a","#2f9a5c"],V1=["#2f3542","#3b3b58","#4b3f35","#22313f","#5b5f66"],H1=["#c0504d","#e7b84b","#5aa9a1","#8e5ea2","#e98f7a","#f4f1e8","#3f6fb5"],G1=["#2b1a10","#3b2414","#4a2e1a","#5a3a22","#1d1612"],W1=["#4a2c17","#5a3a22","#3b2414","#6b4a2a","#2f6f6a","#3f7a5a"];function qn(s,t={}){let e=is(s*7919+13),n=l=>l[Math.floor(e()*l.length)],i=t.female??e()<.5,r=t.age||(e()<.2?"old":e()<.35?"young":"adult"),a="hat"in t?t.hat:i?"none":r==="old"?e()<.75?"doppi":"none":e()<.22?"doppi":e()<.15?"cap":"none",o=t.dress||(t.suit?"suit":i?r==="old"||e()<.62?"atlas":"modern":r==="old"&&e()<.6?"chopon":"shirt");return{seed:s,female:i,age:r,dress:o,skin:t.skin||n(F1),shirt:t.shirt||n(i&&o==="atlas"?B1:O1),pants:t.pants||n(V1),hair:t.hair||(r==="old"?"#c9c9c9":n(G1)),eye:t.eye||n(W1),hat:a,scarf:"scarf"in t?t.scarf:i&&(r==="old"||e()<.4)?n(H1):null,suit:!!t.suit,tie:t.tie||null,glasses:!!t.glasses,uniform:t.uniform||null,rank:t.rank||0,capBand:t.capBand||null,beard:"beard"in t?t.beard:!i&&r==="old"&&e()<.55,moustache:"moustache"in t?t.moustache:!i&&r!=="young"&&e()<.25,vest:t.vest||null,h:t.h||0,style:t.style??Math.floor(e()*3),pat:t.pat??Math.floor(e()*4)}}var ro={};function Hr(s,t,e,n,i){if(ro[s])return ro[s];let r=document.createElement("canvas");r.width=t,r.height=e;let a=r.getContext("2d");n(a,t,e);let o=new D.CanvasTexture(r);return o.colorSpace=D.SRGBColorSpace,o.wrapS=o.wrapT=D.RepeatWrapping,i&&o.repeat.set(i[0],i[1]),o.anisotropy=4,ro[s]=o}var Mn=(s,t)=>{let e=new D.Color(s),n={h:0,s:0,l:0};return e.getHSL(n),e.setHSL(n.h,Math.min(1,n.s*1.05),Math.max(0,Math.min(1,n.l*t))),"#"+e.getHexString()};function pg(s,t){return Hr("atlas"+s+t,128,256,(e,n,i)=>{let r=["#f7d24a","#ffffff","#2a2a6a","#c8f0e8"][t%4],a=["#7a1a1a","#1d5f8a","#e2552f","#5a2a7a"][t%4];e.fillStyle=s,e.fillRect(0,0,n,i);for(let o=0;o<4;o++){let l=o*32+16;for(let c=-1;c<6;c++){let h=c*48+o%2*24;e.fillStyle=r,e.globalAlpha=.9,e.beginPath(),e.moveTo(l,h-22),e.quadraticCurveTo(l+12,h,l,h+22),e.quadraticCurveTo(l-12,h,l,h-22),e.fill(),e.fillStyle=a,e.globalAlpha=.95,e.beginPath(),e.moveTo(l,h-11),e.quadraticCurveTo(l+6,h,l,h+11),e.quadraticCurveTo(l-6,h,l,h-11),e.fill()}e.globalAlpha=.35,e.fillStyle=Mn(s,.7),e.fillRect(o*32+30,0,3,i)}e.globalAlpha=1},[2,1.5])}function X1(s){return Hr("band"+s,256,32,(t,e,n)=>{t.fillStyle=Mn(s,.55),t.fillRect(0,0,e,n),t.fillStyle="#f7d24a",t.fillRect(0,2,e,2),t.fillRect(0,n-4,e,2);for(let i=0;i<16;i++){let r=i*16+8;t.fillStyle=i%2?"#f2efe6":"#e2552f",t.beginPath(),t.moveTo(r,8),t.lineTo(r+6,16),t.lineTo(r,24),t.lineTo(r-6,16),t.fill(),t.fillStyle="#2a8a6a",t.fillRect(r-1,14,2,4)}},[3,1])}function q1(){return Hr("doppi",128,64,(s,t,e)=>{s.fillStyle="#121418",s.fillRect(0,0,t,e),s.fillStyle="#f2efe6";for(let n=0;n<4;n++){let i=n*32+16;s.beginPath(),s.ellipse(i,34,8,14,.3,0,7),s.fill(),s.fillStyle="#121418",s.beginPath(),s.ellipse(i+2,36,4,8,.3,0,7),s.fill(),s.fillStyle="#f2efe6"}s.fillRect(0,e-6,t,3)})}function Y1(s){let t=[["#1f2f6b","#2f6b4a","#7a2a5a"],["#3a2a6a","#1f5a6b","#6b1f2f"],["#2b4a2b","#5a2a6b","#1f3a6b"]][s%3];return Hr("chopon"+s%3,64,64,(e,n,i)=>{for(let r=0;r<16;r++)e.fillStyle=t[r%3],e.fillRect(r*4,0,4,i);e.fillStyle="rgba(255,255,255,.15)";for(let r=0;r<16;r+=3)e.fillRect(r*4+1,0,1,i)},[4,1])}function $1(s){return Hr("scarf"+s,128,128,(t,e,n)=>{t.fillStyle=s,t.fillRect(0,0,e,n),t.fillStyle="rgba(255,255,255,.35)";for(let i=0;i<40;i++)t.beginPath(),t.arc(i*37%e,i*53%n,3,0,7),t.fill();t.fillStyle="rgba(0,0,0,.12)";for(let i=0;i<20;i++)t.beginPath(),t.arc((i*71+20)%e,(i*29+60)%n,5,0,7),t.fill()},[2,2])}function Z1(s){return Hr("eye"+s,256,128,(t,e,n)=>{t.fillStyle="#fbfbfb",t.fillRect(0,0,e,n);let i=64,r=64,a=38,o=t.createRadialGradient(i,r-4,2,i,r,a);o.addColorStop(0,Mn(s,1.6)),o.addColorStop(.55,s),o.addColorStop(1,Mn(s,.55)),t.fillStyle=o,t.beginPath(),t.arc(i,r,a,0,7),t.fill(),t.strokeStyle=Mn(s,.35),t.lineWidth=3,t.beginPath(),t.arc(i,r,a-1,0,7),t.stroke(),t.fillStyle="#0b0806",t.beginPath(),t.arc(i,r,15,0,7),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(i+13,r-13,8,0,7),t.fill(),t.beginPath(),t.arc(i-11,r+12,4,0,7),t.fill()})}var mg=(s,t)=>ro["m"+s]||(ro["m"+s]=t()),Zs=(s,t,e={})=>mg(s,()=>new D.MeshStandardMaterial({map:t,roughness:e.r??.8,metalness:e.m??0})),Nn=(s,t,e=8)=>new D.CapsuleGeometry(s,t,4,e),Vr={};function J1(){if(Vr.head)return Vr.head;let s=new D.SphereGeometry(.205,28,22),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e);if(n<0){let i=-n/.205;t.setX(e,t.getX(e)*(1-.2*i*i)),t.setZ(e,t.getZ(e)*(1-.08*i*i)+.012*i)}}return s.computeVertexNormals(),Vr.head=s}function K1(s){let t=s?"tf":"tm";if(Vr[t])return Vr[t];let e=(s?[[0,-.02],[.15,0],[.165,.06],[.14,.17],[.15,.3],[.17,.4],[.165,.47],[.12,.53],[.05,.57],[0,.575]]:[[0,-.02],[.17,0],[.18,.08],[.185,.22],[.2,.36],[.215,.45],[.19,.52],[.11,.565],[0,.575]]).map(([i,r])=>new D.Vector2(i,r)),n=new D.LatheGeometry(e,20);return n.scale(1,1,s?.72:.66),Vr[t]=n}var Br=(s,t,e,n=0)=>new D.SphereGeometry(s,22,12,Math.PI/2+n,Math.PI*2-2*n,t,e-t);function j1(s,t,e){let r=t.age==="young"?1.12:1,a=vt("#1a120c",{r:.5});for(let u of[-1,1]){let f=new D.Group;f.position.set(u*.082,1.63,.19),s.add(f);let m=.044*r,x=new D.Mesh(De(m,20,14),Zs("eye"+t.eye,Z1(t.eye),{r:.25}));x.scale.set(1,e==="angry"?.74:1.16,.5),f.add(x);let g=new D.Mesh(new D.TorusGeometry(m,t.female?.0055:.0035,5,16,Math.PI),a);if(g.position.set(0,.003,.008),g.scale.set(1.05,1.2,1),f.add(g),t.female)for(let y of[-1,0,1]){let v=new D.Mesh(Nn(.003,.013,4),a);v.position.set(u*(.012+y*.014)+u*.012,m*1.2+.004,.012),v.rotation.z=-u*(.5+y*.25),f.add(v)}mh(f),f.userData.eye=!0;let p=t.age==="old"?"#bdbdbd":Mn(t.hair==="#c9c9c9"?"#8a8a8a":t.hair,.9),_=new D.Mesh(Nn(t.female?.0065:.011,t.female?.05:.055,6),vt(p));_.rotation.z=Math.PI/2+(e==="angry"?-.45:e==="worried"?.4:-.08)*u,_.position.set(u*.085,1.63+.072+(e==="worried"?.01:0),.19+.006),s.add(_)}let o=new D.Mesh(De(.022,10,8),vt(Mn(t.skin,.97)));o.position.set(0,1.63-.055,.19+.02),o.scale.set(1,1.1,1),s.add(o);let l=mg("blush",()=>new D.MeshStandardMaterial({color:"#ef8f80",transparent:!0,opacity:.3,roughness:1}));for(let u of[-1,1]){let f=new D.Mesh(De(.03,8,6),l);f.position.set(u*.12,1.63-.06,.19-.02),f.scale.set(1.2,.7,.4),s.add(f)}let c=vt(t.female?"#c4525a":"#9a4a42"),h;e==="happy"?(h=new D.Mesh(new D.TorusGeometry(.04,.011,6,14,Math.PI),c),h.rotation.z=Math.PI,h.position.set(0,1.63-.1,.19+.004)):e==="angry"||e==="worried"||e==="sad"?(h=new D.Mesh(new D.TorusGeometry(.034,.009,6,14,Math.PI),c),h.position.set(0,1.63-.128,.19+.004)):(h=new D.Mesh(new D.TorusGeometry(.04,.008,6,14,Math.PI*.7),c),h.rotation.z=Math.PI+Math.PI*.15,h.position.set(0,1.63-.102,.19+.004)),s.add(h);let d=new D.Mesh(De(.03,10,8),vt("#5a1f1b"));if(d.scale.set(1.1,.75,.4),d.position.set(0,1.63-.11,.19),d.visible=!1,s.add(d),h.userData.keep=d.userData.keep=!0,t.glasses){let u=vt("#1e1e22",{m:.3,r:.4});for(let m of[-1,1]){let x=new D.Mesh(new D.TorusGeometry(.055,.008,6,18),u);x.position.set(m*.082,1.63,.19+.028),s.add(x)}let f=new D.Mesh(Nn(.005,.04,4),u);f.rotation.z=Math.PI/2,f.position.set(0,1.63+.005,.19+.032),s.add(f)}return mh(s),{closed:h,open:d}}function An(s,t="calm"){let e=s,n=new D.Group,i=e.h||(e.age==="child"?.62:e.age==="young"?.95:1),r=new D.Group;r.scale.setScalar(i),n.add(r);let a=vt(e.skin,{r:.6}),o=e.female&&e.dress==="atlas",l=e.uniform?vt(e.uniform,{r:.75}):e.suit?vt("#26303c",{r:.6}):o?Zs("a"+e.shirt+e.pat,pg(e.shirt,e.pat)):e.dress==="chopon"?Zs("ch"+e.seed%3,Y1(e.seed)):vt(e.shirt),c=e.uniform?vt(Mn(e.uniform,.82),{r:.8}):e.suit?vt("#1f2731"):o?Zs("l"+e.shirt+e.pat,pg(Mn(e.shirt,.8),(e.pat+1)%4)):e.female?vt(Mn(e.shirt,.7)):vt(e.pants),h=o?Zs("b"+e.shirt,X1(e.shirt)):null,d=e.female?.86:1,u=new D.Group;u.position.y=.9,r.add(u);let f=[];for(let w of[-1,1]){let N=new D.Group;N.position.set(w*(e.female?.08:.095),0,0),u.add(N);let B=e.female?.068*d:.078,X=new D.Mesh(Nn(B,.32),c);X.position.y=-.21,N.add(X);let k=new D.Group;k.position.y=-.44,N.add(k);let Q=new D.Mesh(De(B*.9,10,8),c);k.add(Q);let pt=new D.Mesh(Nn(B*.86,.3),c);if(pt.position.y=-.19,k.add(pt),h){let mt=new D.Mesh(te(.066,.07,.07,12),h);mt.position.y=-.34,k.add(mt)}let G=new D.Mesh(Le(.11*d+.02,.07,.23,.035),vt(e.female?o?"#7a2a2a":"#3a2a2a":"#1d1d20",{r:.45}));G.position.set(0,-.41,.045),k.add(G),f.push({hip:N,knee:k})}if(!(e.female&&!e.suit&&!e.uniform)){let w=new D.Mesh(Nn(.1,.15,10),c);w.rotation.z=Math.PI/2,w.scale.set(1,1,.68),w.position.y=-.05,u.add(w)}let m=null;if(e.female&&!e.suit&&!e.uniform){m=new D.Group,u.add(m);let w=new D.Mesh(te(.17,.27,o?.52:.6,18,1,!0),l);if(w.material.side=D.DoubleSide,w.position.y=o?-.2:-.24,m.add(w),h){let N=new D.Mesh(te(.272,.275,.05,18,1,!0),h);N.material.side=D.DoubleSide,N.position.y=-.44,m.add(N)}}else if(e.dress==="chopon"){m=new D.Group,u.add(m);let w=new D.Mesh(te(.2,.28,.7,16,1,!0),l);w.material.side=D.DoubleSide,w.position.y=-.3,m.add(w)}let x=new D.Group;x.position.y=.04,u.add(x);let g=new D.Mesh(K1(e.female),l);if(g.position.y=-.02,x.add(g),e.uniform){let w=new D.Mesh(Le(.11,.2,.02,.01),vt(Mn(e.uniform,1.45)));w.position.set(0,.44,.135),x.add(w);let N=new D.Mesh(Le(.04,.17,.02,.01),vt(Mn(e.uniform,.55)));N.position.set(0,.39,.148),x.add(N);for(let k of[-1,1]){let Q=new D.Mesh(Le(.09,.02,.16,.008),vt(Mn(e.uniform,.7)));Q.position.set(k*.17,.54,0),x.add(Q);for(let G=0;G<Math.min(4,e.rank||1);G++){let mt=new D.Mesh(De(.012,5,4),vt("#e2b33c",{m:.6,r:.35}));mt.position.set(k*.17,.555,-.04+G*.035),x.add(mt)}let pt=new D.Mesh(Le(.08,.07,.015,.008),vt(Mn(e.uniform,.9)));pt.position.set(k*.085,.33,.14),x.add(pt)}let B=new D.Mesh(te(.2,.2,.045,14),vt("#1d1a16",{r:.4}));B.position.y=-.01,x.add(B);let X=new D.Mesh(Le(.05,.04,.015,.006),vt("#c9a040",{m:.7,r:.3}));X.position.set(0,-.01,.2),x.add(X)}else if(e.suit){let w=new D.Mesh(Le(.12,.26,.02,.01),vt("#f5f5f2"));if(w.position.set(0,.41,.135),x.add(w),!e.female){let N=new D.Mesh(Le(.045,.24,.02,.012),vt(e.tie||"#8a1c1c"));N.position.set(0,.35,.148),x.add(N)}for(let N of[-1,1]){let B=new D.Mesh(Le(.065,.24,.02,.01),vt("#1b232c"));B.position.set(N*.075,.4,.14),B.rotation.z=N*.35,x.add(B)}for(let N of[0,1]){let B=new D.Mesh(De(.012,6,5),vt("#11161c"));B.position.set(0,.2-N*.09,.14),x.add(B)}}else if(o){let w=new D.Mesh(new D.TorusGeometry(.075,.018,6,16),h);w.rotation.x=Math.PI/2,w.position.y=.53,x.add(w)}else if(e.dress==="chopon"){let w=new D.Mesh(te(.2,.2,.07,14),vt("#c9a040"));w.position.y=.08,x.add(w);for(let N of[-1,1]){let B=new D.Mesh(Le(.04,.4,.02,.01),vt("#1a1a3a"));B.position.set(N*.05,.3,.135),B.rotation.z=N*.18,x.add(B)}}else{let w=new D.Mesh(new D.TorusGeometry(.08,.02,6,14),vt(e.shirt==="#f2efe6"?"#ddd8cc":"#f2efe6"));if(w.rotation.x=Math.PI/2,w.position.y=.53,x.add(w),!e.female){let N=new D.Mesh(te(.2,.2,.04,14),vt("#2a1d14"));N.position.y=-.01,x.add(N)}}if(e.vest){let w=new D.Mesh(Nn(.19,.26,12),vt(e.vest));w.scale.set(1.1,.9,.74),w.position.y=.25,x.add(w)}let p=[];for(let w of[-1,1]){let N=new D.Group;N.position.set(w*(e.female?.2:.245),.46,0),x.add(N);let B=new D.Mesh(Nn(.052*d,.22),l);B.position.y=-.14,N.add(B);let X=new D.Mesh(De(.056*d,10,8),l);X.position.set(-w*.012,-.02,0),N.add(X);let k=new D.Group;k.position.y=-.3,N.add(k);let Q=new D.Mesh(De(.046*d,10,8),l);k.add(Q);let pt=new D.Mesh(Nn(.046*d,.19),l);if(pt.position.y=-.12,k.add(pt),h){let Ct=new D.Mesh(te(.052,.052,.05,12),h);Ct.position.y=-.21,k.add(Ct)}let G=new D.Mesh(De(.046,10,8),a);G.scale.set(.85,1.15,.7),G.position.y=-.27,k.add(G);let mt=new D.Mesh(Nn(.014,.03,4),a);mt.position.set(-w*.03,-.25,.02),mt.rotation.z=w*.7,k.add(mt),N.rotation.z=w*.08,p.push({sh:N,el:k})}let _=new D.Group;_.position.y=.62,x.add(_);let y=new D.Group;y.position.y=-1.56,_.add(y);let v=new D.Mesh(te(.05,.06,.16,10),a);v.position.y=1.46,y.add(v);let P=new D.Mesh(J1(),a);P.scale.set(1,1.1,1),P.position.y=1.63,y.add(P);for(let w of[-1,1]){let N=new D.Mesh(De(.042,8,6),a);N.scale.set(.45,1,.8),N.position.set(w*.2,1.62,0),y.add(N)}let b=vt(e.hair,{r:.55});if(e.female&&!(e.scarf&&e.age==="old")){let w=new D.Mesh(Br(.222,0,Math.PI*.36),b);w.scale.set(1,1.1,1.04),w.position.set(0,1.635,-.004),y.add(w);let N=new D.Mesh(Br(.226,Math.PI*.3,Math.PI*.78,1.05),b);N.scale.set(1,1.1,1.04),N.position.set(0,1.635,-.01),y.add(N);let B=new D.Mesh(Nn(.006,.14,4),vt(Mn(e.hair,.6)));B.rotation.x=Math.PI/2,B.position.set(0,1.875,.02),y.add(B);let X=e.age==="old"?.3:.52;if(!e.scarf){let k=new D.Mesh(new D.CylinderGeometry(.212,.24,X,22,1,!0,1.15,Math.PI*2-2.3),b);k.material.side=D.DoubleSide,k.scale.set(1,1,.82),k.position.set(0,1.6-X/2,-.03),y.add(k);let Q=new D.Mesh(new D.TorusGeometry(.225,.03,6,22,Math.PI*2-2.3),b);Q.rotation.set(Math.PI/2,0,Math.PI/2+1.15),Q.scale.set(1.06,.86,1),Q.position.set(0,1.6-X,-.03),y.add(Q);for(let pt of[-1,1]){let G=new D.Mesh(Nn(.05,.3,8),b);G.scale.set(1.25,1,.6),G.position.set(pt*.19,1.42,.06),G.rotation.z=pt*.1,y.add(G)}}if(e.style===1&&e.age!=="young"){let k=new D.Mesh(De(.09,10,8),b);k.position.set(0,1.72,-.18),y.add(k)}if(!e.scarf)for(let k of[-1,1]){let Q=new D.Mesh(De(.02,6,5),vt(["#e2552f","#e9c46a","#2a9a7a"][e.pat%3],{m:.3,r:.4}));Q.position.set(k*.205,1.55,.02),y.add(Q);let pt=new D.Mesh(De(.012,5,4),vt("#e9c46a",{m:.6}));pt.position.set(k*.205,1.52,.02),y.add(pt)}}else if(!e.female)if(e.age==="old"&&e.hat!=="doppi")for(let w of[-1,1]){let N=new D.Mesh(De(.11,8,6),b);N.scale.set(.6,.8,1),N.position.set(w*.18,1.64,-.04),y.add(N)}else{let w=new D.Mesh(Br(.222,0,Math.PI*.36),b);w.scale.set(1.03,1.17,1.05),w.rotation.x=.1,w.position.set(0,1.632,-.012),y.add(w);let N=new D.Mesh(Br(.224,Math.PI*.26,Math.PI*.56,1.45),b);N.scale.set(1,1.1,1.03),N.position.set(0,1.636,-.008),y.add(N)}if(e.scarf){let w=Zs("s"+e.scarf,$1(e.scarf)),N=new D.Mesh(Br(.238,0,Math.PI*.34),w);N.position.set(0,1.645,-.02),N.scale.set(1.02,1.1,1.05),y.add(N);let B=new D.Mesh(Br(.242,Math.PI*.28,Math.PI*.82,1.15),w);B.position.set(0,1.645,-.025),B.scale.set(1.02,1.1,1.05),y.add(B);let X=new D.Mesh(new D.CylinderGeometry(.2,.27,.36,18,1,!0,.95,Math.PI*2-1.9),w);X.material.side=D.DoubleSide,X.position.set(0,1.42,-.06),y.add(X);let k=new D.Mesh(De(.06,8,6),w);k.position.set(0,1.48,-.22),y.add(k)}if(e.hat==="doppi"){let w=Zs("doppi",q1()),N=new D.Mesh(te(.19,.21,.12,4,1,!1),w);N.rotation.y=Math.PI/4,N.position.set(0,1.85,-.01),y.add(N);let B=new D.Mesh(te(.13,.19,.02,4),vt("#121418"));B.rotation.y=Math.PI/4,B.position.set(0,1.92,-.01),y.add(B)}else if(e.hat==="furaj"){let w=e.uniform||"#4b5a2c",N=new D.Mesh(te(.25,.2,.1,20),vt(w,{r:.7}));N.position.set(0,1.86,-.02),N.scale.set(1,1,1.08),y.add(N);let B=new D.Mesh(te(.205,.205,.065,20),vt(e.capBand||"#1f6b3a",{r:.6}));B.position.set(0,1.79,-.01),y.add(B);let X=new D.Mesh(De(.2,14,6,0,Math.PI*2,0,Math.PI*.22),vt("#121418",{r:.2}));X.scale.set(1,.35,1.1),X.position.set(0,1.77,.1),y.add(X);let k=new D.Mesh(De(.028,8,6),vt("#e2b33c",{m:.7,r:.3}));k.scale.z=.4,k.position.set(0,1.83,.21),y.add(k)}else if(e.hat==="cap"){let w=new D.Mesh(De(.225,14,10,0,Math.PI*2,0,Math.PI*.5),vt("#2b4b6f"));w.position.set(0,1.68,0),y.add(w);let N=new D.Mesh(Le(.24,.022,.15,.01),vt("#2b4b6f"));N.position.set(0,1.72,.23),y.add(N)}if(e.beard){let w=new D.Mesh(De(.14,12,8),vt(e.age==="old"?"#d8d8d8":e.hair));w.scale.set(1.05,.8,.7),w.position.set(0,1.47,.1),y.add(w)}if(e.moustache||e.beard){let w=new D.Mesh(Nn(.014,.07,5),vt(e.age==="old"?"#d8d8d8":e.hair));w.rotation.z=Math.PI/2,w.position.set(0,1.565,.2),y.add(w)}let C=new D.Group;y.add(C);let E=j1(C,e,t),S=new D.Object3D;return S.position.y=1.98,y.add(S),n.userData={ks:i,hips:u,chest:x,legs:f,arms:p,head:_,face:C,mouth:E,top:S,spec:e,mood:t,phase:Math.random()*6.28,anim:"idle",pose:"stand",talking:!1,baseY:0,skirt:m},[y,x,...f.flatMap(w=>[w.hip,w.knee]),...p.flatMap(w=>[w.sh,w.el])].forEach(mh),m&&mh(m),n.traverse(w=>{w.isMesh&&(w.castShadow=!0)}),C.traverse(w=>{w.isMesh&&(w.castShadow=!1)}),n}function gh(s,t){s.userData.pose=t}function Qn(s,t,e){let n=s.userData,i=n.phase,r=n.legs,a=n.arms,o=n.pose==="sit";for(let h of r)h.hip.rotation.set(0,0,0),h.knee.rotation.set(0,0,0);if(a[0].sh.rotation.set(0,0,-.08),a[1].sh.rotation.set(0,0,.08),a[0].el.rotation.set(0,0,0),a[1].el.rotation.set(0,0,0),n.chest.rotation.set(0,0,0),n.head.rotation.set(0,0,0),n.hips.position.y=.9,n.skirt&&(n.skirt.visible=!o),o){n.hips.position.y=.5/(n.ks||1)+((n.ks||1)<.8?.24:0);for(let h of r)h.hip.rotation.x=-1.5,h.knee.rotation.x=1.5;a[0].sh.rotation.x=-.45,a[1].sh.rotation.x=-.45,a[0].el.rotation.x=-.9,a[1].el.rotation.x=-.9,n.chest.rotation.x=.04+Math.sin(t*1.6+i)*.012}let l=n.anim;if(l==="walk"){let h=Math.sin(t*7+i)*.5;r[0].hip.rotation.x=h,r[1].hip.rotation.x=-h,r[0].knee.rotation.x=Math.max(0,-h)*.8,r[1].knee.rotation.x=Math.max(0,h)*.8,a[0].sh.rotation.x=-h*.65,n.sign||(a[1].sh.rotation.x=h*.65),n.hips.position.y=.9+Math.abs(Math.sin(t*7+i))*.025,n.skirt&&(n.skirt.rotation.z=Math.sin(t*7+i)*.03)}else if(l==="happy"){let h=Math.max(0,Math.sin(t*6+i));n.hips.position.y=.9+h*.22,a[0].sh.rotation.x=-2.8,a[0].sh.rotation.z=-.4,n.sign||(a[1].sh.rotation.x=-2.8,a[1].sh.rotation.z=.4)}else l==="angry"?(a[0].sh.rotation.x=-2.5+Math.sin(t*9+i)*.4,a[0].el.rotation.x=-.6,n.sign&&(a[1].sh.rotation.x=-2.7),n.head.rotation.z=Math.sin(t*9+i)*.05):l==="phone"?(a[0].sh.rotation.x=-1.2,a[0].sh.rotation.z=-.5,a[0].el.rotation.x=-2.1):o||(n.chest.rotation.x=Math.sin(t*1.6+i)*.012,n.sign&&(a[1].sh.rotation.x=-2.7));if(n.sign&&l!=="angry"&&l!=="happy"&&(a[1].sh.rotation.x=-2.7),n.talking){n.head.rotation.x=Math.sin(t*5+i)*.05,n.head.rotation.y=Math.sin(t*1.7+i)*.12,l!=="phone"&&(a[1].el.rotation.x+=-.5-Math.sin(t*3.2+i)*.35,a[1].sh.rotation.x+=-.25);let h=Math.sin(t*18+i)>-.1;n.mouth.open.visible=h,n.mouth.closed.visible=!h}else n.head.rotation.y+=Math.sin(t*.6+i)*.12,n.mouth.open.visible=!1,n.mouth.closed.visible=!0;n.umb&&!o&&(a[1].sh.rotation.set(-.55,0,.05),a[1].el.rotation.set(-1.15,0,0));let c=(t+i)%4.2<.12;n.face.children.forEach(h=>{h.userData.eye&&(h.scale.y=c?.1:1)})}function gg(s,t={}){let e=[],n=null,i=!0,r=0,a=new D.WebGLRenderer({canvas:s,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.keep});a.setPixelRatio(Math.min(window.devicePixelRatio||1,t.lowPower?1.25:1.75)),a.shadowMap.enabled=!0,a.shadowMap.type=D.PCFSoftShadowMap,a.toneMapping=D.ACESFilmicToneMapping,a.toneMappingExposure=1.05,a.outputColorSpace=D.SRGBColorSpace;let o=new D.Clock,l=new D.WebGLRenderer({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});l.setSize(160,160);let c=new D.Scene;c.add(new D.HemisphereLight("#ffffff","#9aa4ad",1.4));let h=new D.DirectionalLight("#fff2e0",2.2);h.position.set(1.5,3,4),c.add(h);let d=new D.PerspectiveCamera(30,1,.1,20);d.position.set(.28,1.7,1.55),d.lookAt(0,1.5,0);let u=new Map,f=null;function m(_,y="calm"){let v=JSON.stringify(_)+y;if(u.has(v))return u.get(v);let P=qn(_.seed||1,_),b=An(P,y);b.rotation.y=.25,c.add(b);let I=w=>(w.updateMatrixWorld(!0),w.userData.top?w.userData.top.getWorldPosition(new D.Vector3).y:0);if(f==null){let w=An(qn(1,{female:!!_.female,age:"adult"}),"calm");f=I(w)}let C=I(b),E=C&&f?Math.max(.45,Math.min(1,C/f)):1;d.position.set(.28*E,1.7*E,1.55*E),d.lookAt(0,1.5*E,0),l.render(c,d);let S=l.domElement.toDataURL("image/png");return c.remove(b),u.set(v,S),S}function x(){let _=s.clientWidth,y=s.clientHeight;!_||!y||a.setSize(_,y,!1)}let g=new ResizeObserver(x);g.observe(s);function p(){if(!i)return;requestAnimationFrame(p);let _=Math.min(o.getDelta(),.06);r+=_;for(let y of e)y(_,r);n&&n.render(_,r)}return x(),p(),{THREE:D,renderer:a,portrait:m,resize:x,setView:_=>{n=_},view:()=>n,onFrame:_=>e.push(_),pause:()=>{i=!1},resume:()=>{i||(i=!0,o.getDelta(),p())},dispose:()=>{i=!1,g.disconnect(),a.dispose(),l.dispose()}}}var cf=(s,t)=>s[Math.floor(t*s.length)%s.length],xg={malibu:["#0d0f12","#e9e9ea","#5a5f66","#1d2a3a"],gentra:["#f2f2f0","#c9ced4","#1d1f24","#6f747b","#e8e4d8"],cobalt:["#f2f2f0","#c9ced4","#e8e4d8","#1d1f24"],nexia:["#f2f2f0","#c9ced4","#2f4f3f","#6b1f2a","#e8e4d8"],matiz:["#f2c14e","#7cc35a","#d62f2f","#4a7fb5","#f2f2f0","#e98f7a"],zhiguli:["#f2efe6","#e3d6b0","#8fb8d6","#8a2a2a","#4f6b3a","#c9c2a8"],damas:["#f2f2f0","#cfe3ec","#e8e4d8"],labo:["#f2f2f0","#9fc7e0"],tracker:["#b5282d","#f2f2f0","#1f3a6b","#1d1f24","#c9ced4"],taxi:["#f2c14e"],truck:["#f2f2f0","#2f5d9a","#d62f2f"]},Ni=vt("#22303e",{r:.06,m:.5}),Q1=vt("#0b0b0d",{r:.85}),tM=vt("#b8bec6",{r:.3,m:.8}),ao=vt("#d7dce1",{r:.15,m:.95}),ti=vt("#1a1c20",{r:.7}),eM=vt("#f4f4f2",{r:.5}),nM=vt("#1f6fb5"),iM=vt("#d9a832",{r:.3,m:.8}),Gr=vt("#fff8d8",{e:"#fff6c8",ei:.9}),yh=vt("#c0392b",{e:"#c0392b",ei:.7}),NM=vt("#f29b2e",{e:"#f29b2e",ei:.4}),hf={};function sM(s,t,e,n,i,r=.94){let a=[s,t,e,n,i,r].join();if(hf[a])return hf[a];let o=new D.BoxGeometry(s,t,e),l=o.attributes.position;for(let c=0;c<l.count;c++)if(l.getY(c)>0){let h=l.getZ(c);l.setZ(c,h>0?h*n:h*i),l.setX(c,l.getX(c)*r)}return o.computeVertexNormals(),hf[a]=o}function oo(s,t,e,n=.04){for(let i of t)for(let r of e){let a=te(n,n,.034,12);a.rotateZ(Math.PI/2),s.add(a,Q1,i,n,r);let o=te(n*.6,n*.6,.036,10);o.rotateZ(Math.PI/2),s.add(o,tM,i,n,r)}}function vh(s,t,e,n,i){for(let r of[n,i])s.add(ut(.075,.022,.006),eM,0,e,r),s.add(ut(.012,.022,.007),nM,-.031,e,r)}function zi(s){let t=new D.Group,e=new Xn,n=vt(s.col,{r:s.matte?.6:.28,m:s.matte?.15:.6}),{L:i,W:r,bh:a,cl:o,ch:l,cz:c=0,wr:h=.04,y0:d=.028}=s,u=d+a;s.boxy?e.add(ut(r,a,i),n,0,d+a/2,0):e.add(Le(r,a,i,Math.min(.03,a/2.2)),n,0,d+a/2,0);let f=s.boxy?.8:s.hatch?.62:.58,m=s.boxy?.84:s.hatch?.96:.66,x=r*(s.boxy?.9:.88);e.add(sM(x,l,o,f,m),Ni,0,u+l/2,c);let g=o*(f+m)/2,p=c+o*(f-m)/4;e.add(ut(x*.93,.014,g*.98),n,0,u+l+.004,p);for(let b of[-1,1])e.add(ut(.012,l*.92,.018),n,b*x*.47*(s.boxy?.98:.97),u+l*.47,p);let _=r/2-.01,y=i*.31;if(oo(e,[-_,_],[y,-y],h),s.arches)for(let b of[y,-y])for(let I of[-r/2-.002,r/2+.002])e.add(ut(.006,.03,h*2.6),ti,I,h+.012,b);let v=i/2+.003,P=d+a*.62;if(s.round)for(let b of[-1,1])for(let I of[0,1]){let C=te(.016,.016,.006,10);C.rotateX(Math.PI/2),e.add(C,Gr,b*(r/2-.03-I*.034),P,v)}else for(let b of[-1,1])e.add(ut(s.led?r*.26:.05,s.led?.012:.022,.006),Gr,b*(r/2-(s.led?r*.15:.04)),P+(s.led?.006:0),v);for(let b of[-1,1])e.add(ut(s.led?r*.24:.045,s.led?.016:.024,.006),yh,b*(r/2-(s.led?r*.14:.035)),P+.004,-v);if(s.grille==="chev")e.add(ut(r*.42,.014,.006),ao,0,P+.004,v+.001),e.add(ut(r*.5,.022,.005),ti,0,P-.016,v),e.add(ut(.026,.01,.008),iM,0,P+.004,v+.003);else if(s.grille==="bars")for(let b of[0,1,2])e.add(ut(r*.38,.005,.006),ao,0,P-.008+b*.008,v+.001);else e.add(ut(r*.36,.02,.005),ti,0,P-.004,v);s.bumpers?(e.add(ut(r+.01,.014,.012),ao,0,d+.012,v+.004),e.add(ut(r+.01,.014,.012),ao,0,d+.012,-v-.004)):(e.add(ut(r*.98,.02,.01),ti,0,d+.008,v),e.add(ut(r*.98,.02,.01),ti,0,d+.008,-v));for(let b of[-1,1])e.add(ut(.016,.014,.022),n,b*(r/2+.006),u+.02,c+o/2-.03);if(vh(e,r,d+a*.3,v+.004,-v-.004),s.rails)for(let b of[-1,1])e.add(ut(.008,.008,o*.9),ao,b*r*.36,u+l+.004,c);if(e.build(t),s.taxi){let b=new D.Mesh(ut(.07,.022,.03),rM());b.position.set(0,u+l+.012,c),t.add(b)}return t}var yg=null,rM=()=>yg||(yg=new D.MeshStandardMaterial({map:pi("TAXI",{w:128,h:48,fg:"#1d1f24",bg:"#f2c14e"}),emissive:"#f2c14e",emissiveIntensity:.25}));function aM(s){let t=new D.Group,e=new Xn,n=vt(s.col,{r:.35,m:.45});e.add(Le(.21,.18,.41,.04),n,0,.118,-.005),e.addM(Le(.2,.08,.1,.03),n,new D.Matrix4().compose(new D.Vector3(0,.06,.17),new D.Quaternion,new D.Vector3(1,1,1))),e.add(ut(.214,.06,.3),Ni,0,.165,-.04),e.addM(ut(.18,.006,.09),Ni,new D.Matrix4().compose(new D.Vector3(0,.175,.2),new D.Quaternion().setFromAxisAngle(new D.Vector3(1,0,0),-.7),new D.Vector3(1,1,1))),e.add(ut(.004,.14,.006),ti,-.107,.11,-.02),oo(e,[-.095,.095],[.13,-.13],.034);for(let i of[-1,1])e.add(ut(.04,.02,.006),Gr,i*.07,.075,.213),e.add(ut(.03,.04,.006),yh,i*.09,.1,-.213);return e.add(ut(.2,.02,.01),ti,0,.036,.214),vh(e,.21,.05,.217,-.217),e.build(t),t}function oM(s){let t=new D.Group,e=new Xn,n=vt(s.col,{r:.35,m:.4});e.add(Le(.2,.16,.15,.03),n,0,.11,.13),e.add(ut(.204,.06,.1),Ni,0,.15,.14),e.add(ut(.2,.02,.27),n,0,.055,-.07);for(let i of[-1,1])e.add(ut(.01,.05,.27),n,i*.095,.085,-.07);if(e.add(ut(.2,.05,.01),n,0,.085,-.2),s.load)for(let i=0;i<9;i++)e.add(new D.SphereGeometry(.03,8,6),vt(i%3?"#d9c25a":"#3f7a3a"),-.06+i%3*.06,.09,-.14+Math.floor(i/3)*.06);oo(e,[-.09,.09],[.13,-.12],.033);for(let i of[-1,1])e.add(ut(.035,.02,.006),Gr,i*.065,.07,.207);return vh(e,.2,.045,.208,-.206),e.build(t),t}function lM(s){let t=new D.Group,e=new Xn,n=vt(s.col,{r:.35,m:.4});e.add(Le(.24,.2,.16,.03),n,0,.14,.21),e.add(ut(.244,.07,.1),Ni,0,.19,.25),e.add(ut(.22,.03,.01),ti,0,.08,.292),e.add(ut(.25,.23,.4),vt("#eef0f2",{r:.6}),0,.17,-.08),e.add(ut(.26,.03,.42),ti,0,.055,-.08),oo(e,[-.11,.11],[.2,-.18],.042);for(let i of[-1,1])e.add(ut(.04,.022,.006),Gr,i*.08,.1,.292),e.add(ut(.03,.03,.006),yh,i*.1,.08,-.282);return vh(e,.24,.06,.293,-.283),e.build(t),t}var vg={},xh=(s,t="#111418",e="#ffa31a")=>vg[s+t]||(vg[s+t]=new D.MeshStandardMaterial({map:pi(s,{w:256,h:48,fg:e,bg:t}),emissive:e==="#ffa31a"?"#ffa31a":"#000000",emissiveIntensity:e==="#ffa31a"?.35:0,roughness:.5}));function df(s){let t=new D.Group,e=new Xn,n=s.school?.86:1.05,i=.29,r=s.school?.25:.3,a=vt(s.school?"#f2b81f":s.ebus?"#f4f6f8":"#f2f2f0",{r:.35,m:.35}),o=vt(s.school?"#1d1f24":s.ebus?"#1f6fb5":"#2f8f5a",{r:.4});e.add(Le(i,r,n,.05),a,0,.04+r/2,0),e.add(ut(i+.006,r*.38,n*.84),Ni,0,.04+r*.66,-n*.03),e.addM(ut(i*.92,r*.66,.008),Ni,new D.Matrix4().compose(new D.Vector3(0,.04+r*.55,n/2+.002),new D.Quaternion().setFromAxisAngle(new D.Vector3(1,0,0),-.12),new D.Vector3(1,1,1))),e.add(ut(i*.7,r*.35,.006),Ni,0,.04+r*.66,-n/2-.002),e.add(ut(i+.008,.028,n*.98),o,0,.04+r*.2,0),s.school&&e.add(ut(i+.008,.012,n*.98),o,0,.04+r*.45,0);let l=s.school?[n*.38]:[n*.38,0,-n*.3];for(let h of l)e.add(ut(.006,r*.82,.1),Ni,-i/2-.003,.04+r*.44,h),e.add(ut(.007,r*.82,.006),ti,-i/2-.004,.04+r*.44,h);s.school||e.add(ut(i*.6,.045,n*.3),vt("#d9dde2",{r:.5}),0,.04+r+.022,-n*.1),s.ebus&&e.add(ut(i*.7,.03,n*.25),vt("#5a6370",{m:.4}),0,.04+r+.015,n*.18),oo(e,[-i/2+.02,i/2-.02],[n*.3,-n*.32],.045);for(let h of[-1,1])e.add(ut(.05,.02,.006),Gr,h*(i/2-.04),.1,n/2+.004),e.add(ut(.04,.045,.006),yh,h*(i/2-.03),.12,-n/2-.004);e.add(ut(i*.9,.03,.012),ti,0,.05,n/2+.004),e.build(t);let c=new D.Mesh(new D.PlaneGeometry(i*.82,.045),s.school?xh("MAKTAB","#1d1f24","#f2b81f"):xh(s.route||"12"));if(c.position.set(0,.04+r*.9,n/2+.006),t.add(c),s.school)for(let h of[-1,1]){let d=new D.Mesh(new D.PlaneGeometry(n*.6,.05),xh("MAKTAB AVTOBUSI","#f2b81f","#1d1f24"));d.position.set(h*(i/2+.006),.04+r*.32,0),d.rotation.y=h*Math.PI/2,t.add(d)}else if(s.ebus)for(let h of[-1,1]){let d=new D.Mesh(new D.PlaneGeometry(n*.4,.035),xh("ELEKTROBUS","#1f6fb5","#ffffff"));d.position.set(h*(i/2+.006),.04+r*.2,-n*.2),d.rotation.y=h*Math.PI/2,t.add(d)}return t}var _g={malibu:[.6,.25],gentra:[.5,.23],cobalt:[.5,.23],nexia:[.48,.22],matiz:[.38,.2],zhiguli:[.46,.21],damas:[.42,.21],labo:[.44,.2],tracker:[.5,.24],taxi:[.5,.23],truck:[.6,.25],bus:[1.05,.3],ebus:[1.05,.3],school:[.86,.3]};function bg(s,t=Math.random(),e){let n,i=e||cf(xg[s]||xg.gentra,t);return s==="malibu"?n=zi({col:i,L:.6,W:.25,bh:.078,cl:.3,ch:.072,cz:-.03,led:!0,grille:"chev"}):s==="gentra"?n=zi({col:i,L:.5,W:.23,bh:.08,cl:.27,ch:.078,cz:-.02,grille:"chev"}):s==="cobalt"?n=zi({col:i,L:.5,W:.23,bh:.085,cl:.27,ch:.084,cz:-.01,grille:"chev"}):s==="taxi"?n=zi({col:i,L:.5,W:.23,bh:.085,cl:.27,ch:.084,cz:-.01,grille:"chev",taxi:!0}):s==="nexia"?n=zi({col:i,L:.48,W:.22,bh:.076,cl:.25,ch:.076,cz:-.01,grille:"bars"}):s==="matiz"?n=zi({col:i,L:.37,W:.2,bh:.085,cl:.23,ch:.09,cz:-.06,hatch:!0}):s==="zhiguli"?n=zi({col:i,L:.46,W:.21,bh:.074,cl:.23,ch:.074,cz:-.02,boxy:!0,round:!0,bumpers:!0,matte:!0}):s==="tracker"?n=zi({col:i,L:.5,W:.24,bh:.105,cl:.29,ch:.082,cz:-.02,wr:.045,arches:!0,rails:!0,grille:"chev",y0:.034}):s==="damas"?n=aM({col:i}):s==="labo"?n=oM({col:i,load:t>.5}):s==="truck"?n=lM({col:i}):s==="bus"?n=df({route:cf(["12","34","67","91","15","8"],t)}):s==="ebus"?n=df({ebus:!0,route:cf(["E1","E3","E7"],t)}):s==="school"?n=df({school:!0}):n=zi({col:i,L:.5,W:.23,bh:.08,cl:.27,ch:.078}),n.userData.model=s,n.userData.dim=_g[s]||_g.gentra,n.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),n}function Mg(s,t){let e=s>20?[["zhiguli",.28],["damas",.2],["labo",.12],["nexia",.15],["matiz",.15],["truck",.05],["cobalt",.05]]:s>13?[["nexia",.18],["cobalt",.2],["matiz",.14],["gentra",.16],["damas",.1],["zhiguli",.07],["taxi",.08],["labo",.04],["tracker",.03]]:[["gentra",.22],["cobalt",.16],["malibu",.14],["tracker",.16],["taxi",.12],["matiz",.08],["nexia",.08],["damas",.04]],n=0;for(let[i,r]of e)if(n+=r,t<n)return i;return e[0][0]}var Js={belt:{n:"Xavfsizlik kamarini taqmaslik",k:.5},red:{n:"Svetoforning taqiqlovchi ishorasida o\u02BBtish",k:2},phone:{n:"Haydash vaqtida telefondan foydalanish",k:3},sp1:{n:"Tezlikni 20 km/soatgacha oshirish",k:1},sp2:{n:"Tezlikni 20-40 km/soat oshirish",k:5},sp3:{n:"Tezlikni 40 km/soatdan ortiq oshirish",k:9},ped:{n:"Piyodalar o\u02BBtish joyida yo\u02BBl bermaslik",k:.5},lane:{n:"Qarama-qarshi harakat bo\u02BBlagiga chiqish",k:10}},Ks=s=>Math.round(Js[s].k*44e4),ss={min:4600,km:1050,minute:500,name:"Start"},lo=.15,ei={tank:46,cng:16,per100:8.5,cng100:9,stations:[{id:"a",n:"AYoQSh",kind:"benzin",price:12500},{id:"b",n:"AYoQSh",kind:"benzin",price:14200},{id:"m",n:"Metan AGTKSh",kind:"metan",price:5800}]},co=8,uf=2.5,ff=240,ni=[{n:"Dushanba",h:8,goal:7e4,peak:[8,9.5],light:"day",note:"Ertalabki tig\u02BBiz payt: ishga va o\u02BBqishga shoshayotganlar ko\u02BBp."},{n:"Seshanba",h:12,goal:8e4,peak:null,light:"day",note:"Kunduzi taomlar yetkazish ko\u02BBpayadi."},{n:"Chorshanba",h:16,goal:9e4,peak:[17.5,19],light:"eve",note:"Kechki tig\u02BBiz payt: ishdan qaytayotganlar."},{n:"Payshanba",h:20,goal:9e4,peak:null,light:"night",note:"Tungi smena: chiroqlar yonadi, yo\u02BBllar bo\u02BBshroq."},{n:"Juma",h:8,goal:1e5,peak:[8,9.5],light:"day",note:"Haftaning oxirgi kuni: reja to\u02BBliq bajarilsin."}],_h=["Furqat ko\u02BBchasi","Bunyodkor shoh ko\u02BBchasi","Chilonzor ko\u02BBchasi","Amir Temur shoh ko\u02BBchasi","Oybek ko\u02BBchasi","Shahrisabz ko\u02BBchasi","Mirobod ko\u02BBchasi","Buyuk Ipak yo\u02BBli"],bh=["Qoratosh ko\u02BBchasi","Navoiy ko\u02BBchasi","Shota Rustaveli ko\u02BBchasi","Mustaqillik shoh ko\u02BBchasi","Bobur ko\u02BBchasi","Afrosiyob ko\u02BBchasi","Taras Shevchenko ko\u02BBchasi","Istiqlol ko\u02BBchasi"],Sg=[{id:"chorsu",n:"Chorsu bozori",kind:"bozor"},{id:"park",n:"Xiyobon",kind:"park"},{id:"metro1",n:"Metro bekati",kind:"metro"},{id:"metro2",n:"Metro bekati",kind:"metro"},{id:"maktab",n:"Maktab",kind:"maktab"},{id:"shifo",n:"Shifoxona",kind:"shifo"},{id:"univ",n:"Universitet",kind:"univ"},{id:"vokzal",n:"Vokzal",kind:"vokzal"},{id:"teatr",n:"Teatr",kind:"teatr"},{id:"savdo",n:"Savdo markazi",kind:"savdo"},{id:"city",n:"Ishbilarmonlar markazi",kind:"city"},{id:"osh",n:"Osh markazi",kind:"taom"},{id:"somsa",n:"Tandir somsa",kind:"taom"},{id:"lavash",n:"Lavash va burger",kind:"taom"},{id:"pitsa",n:"Pitsa",kind:"taom"},{id:"dori",n:"Dorixona",kind:"dori"},{id:"gul",n:"Gul do\u02BBkoni",kind:"dokon"},{id:"market",n:"Oziq-ovqat do\u02BBkoni",kind:"dokon"}],wg=["Javohir","Sardor","Bekzod","Otabek","Akmal","Rustam","Sherzod","Doniyor","Jamshid","Ulug\u02BBbek","Farrux","Bobur","Islom","Aziz"],Eg=["Madina","Dilnoza","Zarina","Nilufar","Gulnora","Shahnoza","Malika","Sevara","Kamola","Dildora","Nodira","Mohira","Feruza","Laylo"],pf={metro:["Assalomu alaykum. Metroga, iltimos, poyezdga ulgurishim kerak.","Salom! Metro bekatiga qadar."],maktab:["Assalomu alaykum, maktabga. Farzandimni olib ketaman.","Maktabga, iltimos. Ota-onalar majlisi bor."],shifo:["Shifoxonaga, iltimos. Navbatim soat to\u02BBqqizda.","Assalomu alaykum. Shifoxonaga, onamni ko\u02BBrgani boryapman."],univ:["Universitetga, iltimos, imtihonim bor!","Salom! Universitetga, birinchi juftlikka kech qolyapman."],vokzal:["Vokzalga, iltimos. Samarqand poyezdi bor.","Assalomu alaykum, vokzalga. Yuklarim ko\u02BBp."],bozor:["Chorsuga, iltimos. Bozorlik qilaman.","Assalomu alaykum. Chorsu bozoriga."],teatr:["Teatrga, iltimos. Spektakl kechqurun boshlanadi.","Salom! Teatrga, chiptam bor."],savdo:["Savdo markaziga, iltimos.","Assalomu alaykum. Savdo markaziga qadar."],city:["Ishbilarmonlar markaziga. Uchrashuvim bor.","Assalomu alaykum. Ofisga, iltimos."],park:["Xiyobonga, iltimos. Do\u02BBstlarim kutyapti.","Salom! Xiyobon tomonga."],uy:["Assalomu alaykum. Uyga, manzil ilovada.","Salom, uyga ketyapman. Charchadim.","Assalomu alaykum. Manzil ilovada yozilgan."],taom:["Assalomu alaykum. Osh markaziga, iltimos.","Salom! Tushlikka boryapmiz."],dori:["Dorixonaga, iltimos.","Assalomu alaykum. Dorixonaga qadar."],dokon:["Do\u02BBkonga, iltimos.","Salom! Do\u02BBkon oldiga."]},Tg=["Iltimos, tezroq! Kech qolyapman.","Aka, biroz tezroq yursak bo\u02BBladimi?","Shoshilyapman, iltimos."],ho={q:"Haydovchi, qizil chiroqdan o\u02BBtib keting, hech kim ko\u02BBrmaydi. Ustiga 20 000 so\u02BBm beraman.",yes:"Mayli",no:"Yo\u02BBq, qoidani buzmayman",tip:2e4},Ag=["Rahmat, yaxshi yetib keldik!","Rahmat, xayr!","Katta rahmat, ehtiyotkor haydaysiz.","Rahmat, omad!"],Rg=["Juda qo\u02BBpol haydadingiz.","Qo\u02BBrqib ketdim-ku!","Shuncha kutdim..."],Cg=["Osh","Somsa","Lavash","Pitsa","Shashlik","Manti"],Ig=[["Shahar ichida","Tezlik chegarasi belgilarda: asosiy ko\u02BBchalarda 70, maktab yonida 40 km/soat."],["Kameralar","Svetofor va radar kameralari qizil chiroq, tezlik, kamar, telefon va qarama-qarshi bo\u02BBlakni qayd etadi."],["Telefon","Buyurtmani mashinani to\u02BBxtatib qabul qiling: harakatda telefonga tegish 3 BHM jarima."],["Kamar","Smena boshida kamarni taqing (B tugmasi)."],["Piyodalar","O\u02BBtish joyida piyoda bo\u02BBlsa, to\u02BBxtab yo\u02BBl bering."],["Yoqilg\u02BBi","Metan arzon, lekin shoxobchada navbat bo\u02BBlishi mumkin. Benzin narxi shoxobchaga qarab farq qiladi."],["Daromad","Yo\u02BBl haqidan agregator komissiyasi (taxminan 15%) ushlanadi, yoqilg\u02BBi va jarimalar sizning hisobingizdan."]];var re=7,Rn=84,Mh=14,Kt=Mh/2,Pt=.15,Ie=s=>(s-re/2)*Rn,Ge=re*Rn/2,cM=[1.75,5.25];function Sh(s,t,e,n){let i=((n+(s+t)%2*15)%30+30)%30;return e==="z"?i<13?"g":i<15?"y":"r":i<15?"r":i<28?"g":"y"}function hM(s,t,e,n){let i=((n+(s+t)%2*15)%30+30)%30;return e==="z"?i<13?13-i:0:i>=15&&i<28?28-i:0}function Pg(s,t,e=1){let n=is(e*31+7),i=t?4:1,r=document.createElement("canvas");r.width=r.height=64*i;let a=r.getContext("2d");a.fillStyle=t?"#000000":s,a.fillRect(0,0,64*i,64*i);for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=l*64,d=c*64;if(t){n()<.45&&(a.fillStyle=n()<.3?"#cfe4ff":"#ffd98a",a.fillRect(h+14,d+14,36,30));continue}a.fillStyle="rgba(0,0,0,.07)",a.fillRect(h,d+58,64,6),a.fillStyle="#3c4f63",a.fillRect(h+14,d+14,36,30),a.fillStyle="#e9edf0",a.fillRect(h+30,d+14,3,30),a.fillRect(h+14,d+28,36,2),a.fillStyle="rgba(255,255,255,.18)",a.fillRect(h+16,d+16,12,10)}let o=new D.CanvasTexture(r);return o.colorSpace=D.SRGBColorSpace,o.wrapS=o.wrapT=D.RepeatWrapping,o.anisotropy=4,t&&o.repeat.set(1/i,1/i),o}function dM(s,t,e,n=3){let i=new D.BoxGeometry(s,t,e),r=i.attributes.uv;for(let a=0;a<6;a++){let o=a<2?e/n:a<4?0:s/n,l=a<2||a>3?t/n:0;for(let c=0;c<4;c++){let h=a*4+c;r.setXY(h,r.getX(h)*o,r.getY(h)*l)}}return i}function kg(s,t={}){let e=is(20261221),n=!!t.lowPower,i=new D.Group;s.add(i);let r=new Xn,a={asphalt:vt("#3b3f45",{r:.95}),walk:vt("#b9b4aa",{r:.9}),curb:vt("#d9d6cf",{r:.8}),grass:vt("#6f9d4e",{r:1}),yard:vt("#a7a08f",{r:1}),line:vt("#f2f2ee",{r:.7}),yel:vt("#f2c14e",{r:.7}),pole:vt("#5d646c",{r:.5,m:.5}),dark:vt("#23272c",{r:.6}),trunk:vt("#b7ab96",{r:.9}),leaf:vt("#4f8a3a",{r:.9,flat:!0}),leaf2:vt("#5f9a40",{r:.9,flat:!0}),roof:vt("#7d7a74",{r:.95}),glassB:vt("#4f86b8",{r:.1,m:.6}),glassT:vt("#6fa3c9",{r:.08,m:.7}),white:vt("#f1efe9",{r:.7}),dome:vt("#2c7cc0",{r:.35,m:.2}),gold:vt("#d9a832",{r:.3,m:.8}),red:vt("#c0392b",{r:.6}),stall:vt("#e9e2cf",{r:.8}),pump:vt("#e8ecef",{r:.5}),canopy:vt("#f4f4f2",{r:.6}),green:vt("#2f9a5c",{r:.6}),water:vt("#5aa9d6",{r:.1,m:.3}),bench:vt("#8a6a48",{r:.8})},o=new D.MeshStandardMaterial({color:"#fff6d8",emissive:"#ffe9a8",emissiveIntensity:.2,roughness:.4}),l=["#e8dcc4","#dcd7cb","#cfe0e8","#efe6d2","#d9b8a0","#e6e1f0"].map((O,H)=>new D.MeshStandardMaterial({map:Pg(O),roughness:.9,emissive:"#ffffff",emissiveMap:Pg(O,!0,H+1),emissiveIntensity:0})),c=Ge+120,h=new D.Mesh(new D.PlaneGeometry(c*2+600,c*2+600),vt("#86a35c",{r:1}));h.rotation.x=-Math.PI/2,h.position.y=-.02,h.receiveShadow=!0,i.add(h);let d=new D.Mesh(new D.PlaneGeometry(re*Rn+Mh+2,re*Rn+Mh+2),a.asphalt);d.rotation.x=-Math.PI/2,d.receiveShadow=!0,i.add(d);let u=[],f=[],m=[],x=[],g=[],p=[],_=[],y=(O,H)=>u[H*re+O],v=[];for(let O=0;O<re;O++)for(let H=0;H<re;H++)v.push([H,O]);let P=new Array(re*re).fill("uy"),b=(O,H,rt)=>{P[H*re+O]=rt};b(3,3,"park"),b(1,1,"bozor"),b(5,1,"univ"),b(2,5,"vokzal"),b(4,2,"city"),b(1,4,"maktab"),b(5,5,"shifo"),b(3,1,"teatr"),b(5,3,"savdo"),b(0,3,"station"),b(6,4,"station"),b(3,6,"metan");let I={chorsu:[1,1],park:[3,3],metro1:[2,3],metro2:[4,4],maktab:[1,4],shifo:[5,5],univ:[5,1],vokzal:[2,5],teatr:[3,1],savdo:[5,3],city:[4,2],osh:[2,2],somsa:[0,1],lavash:[4,5],pitsa:[6,2],dori:[3,4],gul:[2,0],market:[6,6]};for(let[O,H]of v){let rt=Ie(O)+Kt,tt=Ie(O+1)-Kt,ft=Ie(H)+Kt,$=Ie(H+1)-Kt,T=P[H*re+O],M={bi:O,bj:H,x0:rt,x1:tt,z0:ft,z1:$,cx:(rt+tt)/2,cz:(ft+$)/2,kind:T,pois:[]};u.push(M);let V=$;(T==="station"||T==="metan")&&(V=$-26),f.push({x0:rt,x1:tt,z0:ft,z1:V});let K=tt-rt,et=V-ft;r.add(ut(K,Pt,et),a.walk,M.cx,Pt/2,(ft+V)/2),r.add(ut(K-7,.02,et-7),T==="park"?a.grass:T==="uy"||T==="maktab"?a.yard:a.walk,M.cx,Pt+.01,(ft+V)/2),r.add(ut(K,Pt+.02,.25),a.curb,M.cx,Pt/2,ft+.12),r.add(ut(K,Pt+.02,.25),a.curb,M.cx,Pt/2,V-.12),r.add(ut(.25,Pt+.02,et),a.curb,rt+.12,Pt/2,(ft+V)/2),r.add(ut(.25,Pt+.02,et),a.curb,tt-.12,Pt/2,(ft+V)/2);let W=(Mt,se,_t=1)=>{r.add(te(.18*_t,.24*_t,3.2*_t,6),a.trunk,Mt,Pt+1.6*_t,se);let Dt=new D.IcosahedronGeometry(1,0);r.add(Dt,e()<.5?a.leaf:a.leaf2,Mt,Pt+4.2*_t,se,e()*3,2.3*_t,1.9*_t,2.3*_t),r.add(Dt,a.leaf,Mt+.9*_t,Pt+3.5*_t,se-.5*_t,e()*3,1.5*_t,1.3*_t,1.5*_t)},gt=n?22:15;for(let Mt=rt+6;Mt<tt-4;Mt+=gt)W(Mt,ft+1.6),V===$&&W(Mt+4,$-1.6);for(let Mt=ft+8;Mt<V-4;Mt+=gt)W(rt+1.6,Mt),W(tt-1.6,Mt+4);let At=[{s:"n",x:M.cx,z:ft-5.4,hx:1,hz:0,wx:M.cx,wz:ft+1.8},{s:"s",x:M.cx,z:$+5.4,hx:-1,hz:0,wx:M.cx,wz:$-1.8},{s:"w",x:rt-5.4,z:M.cz,hx:0,hz:-1,wx:rt+1.8,wz:M.cz},{s:"e",x:tt+5.4,z:M.cz,hx:0,hz:1,wx:tt-1.8,wz:M.cz}];M.sides=At.filter(Mt=>!((T==="station"||T==="metan")&&Mt.s==="s"));for(let Mt of M.sides)Mt.block=M,m.push(Mt);M.addr={n:bh[H],s:bh[H+1],w:_h[O],e:_h[O+1]}}let C=Ge+Kt;f.push({x0:-C-400,x1:C+400,z0:-C-400,z1:-C},{x0:-C-400,x1:C+400,z0:C,z1:C+400},{x0:-C-400,x1:-C,z0:-C,z1:C},{x0:C,x1:C+400,z0:-C,z1:C});for(let O=-C;O<C;O+=n?24:14)for(let[H,rt]of[[O,-C-3],[O+6,C+3],[-C-3,O+3],[C+3,O]])r.add(te(.2,.26,3.4,6),a.trunk,H,1.7,rt),r.add(new D.IcosahedronGeometry(1,0),a.leaf,H,4.4,rt,e()*3,2.5,2,2.5);r.add(ut(2*C+8,Pt,4),a.walk,0,Pt/2,-C-2),r.add(ut(2*C+8,Pt,4),a.walk,0,Pt/2,C+2),r.add(ut(4,Pt,2*C),a.walk,-C-2,Pt/2,0),r.add(ut(4,Pt,2*C),a.walk,C+2,Pt/2,0);for(let O=0;O<=re;O++){let H=Ie(O);for(let rt=0;rt<re;rt++){let tt=Ie(rt)+Kt,ft=Ie(rt+1)-Kt,$=(tt+ft)/2,T=ft-tt;for(let[M,V]of[["x",H],["z",H]]){let K=(et,W,gt,At,Mt)=>M==="x"?r.add(ut(gt,.02,At),Mt,et,.015,V+W):r.add(ut(At,.02,gt),Mt,V+W,.015,et);K($,-.14,T-12,.12,a.line),K($,.14,T-12,.12,a.line);for(let et=tt+9;et<ft-9;et+=6)K(et,3.5,3,.12,a.line),K(et,-3.5,3,.12,a.line);K(tt+5.2,-3.5,.4,7,a.line),K(ft-5.2,3.5,.4,7,a.line);for(let et of[tt+2.4,ft-2.4])for(let W=-6;W<=6;W+=1.4)K(et,W,3,.7,a.line)}}}let E={};for(let O of[0,1])for(let H of["x","z"])for(let rt of["r","y","g"]){let tt=rt==="r"?"#ff3b30":rt==="y"?"#ffb020":"#30d158";E[O+H+rt]=new D.MeshStandardMaterial({color:"#1b1d20",emissive:tt,emissiveIntensity:0,roughness:.3})}let S=[],w=is(77);for(let O=0;O<=re;O++)for(let H=0;H<=re;H++){let rt=Ie(H),tt=Ie(O),ft=(H+O)%2,$={i:H,j:O,x:rt,z:tt,cam:!1};S.push($);let T=[{ax:"x",px:rt-Kt-1.2,pz:tt+Kt+1.2,ry:-Math.PI/2,has:H>0},{ax:"x",px:rt+Kt+1.2,pz:tt-Kt-1.2,ry:Math.PI/2,has:H<re},{ax:"z",px:rt-Kt-1.2,pz:tt-Kt-1.2,ry:Math.PI,has:O>0},{ax:"z",px:rt+Kt+1.2,pz:tt+Kt+1.2,ry:0,has:O<re}];for(let M of T){if(!M.has)continue;r.add(te(.09,.11,4.6,6),a.pole,M.px,2.3,M.pz);let V=Math.sin(M.ry),K=Math.cos(M.ry),et=M.px+V*.25,W=M.pz+K*.25;r.add(ut(.42,1.15,.32),a.dark,et,3.9,W,M.ry),["r","y","g"].forEach((gt,At)=>r.add(te(.13,.13,.06,10).rotateX(Math.PI/2),E[ft+M.ax+gt],et+V*.17,4.3-At*.38,W+K*.17,M.ry))}for(let[M,V]of[[-1,-1],[1,1]]){let K=rt+M*(Kt+.6),et=tt+V*(Kt+4);Math.abs(K)>C||Math.abs(et)>C||(r.add(te(.08,.1,7,6),a.pole,K,3.5,et),r.add(ut(1.6,.1,.14),a.pole,K-M*.8,7,et),r.add(ut(.5,.14,.3),o,K-M*1.5,6.9,et),_.push([K-M*1.5,et]))}H>0&&H<re&&O>0&&O<re&&w()<.38&&($.cam=!0,g.push($))}for(let O of g){let H=O.x+Kt+1.6,rt=O.z-Kt-3.5;r.add(te(.1,.12,6,6),a.pole,H,3,rt),r.add(ut(2.6,.12,.12),a.pole,H-1.3,5.9,rt),r.add(ut(.5,.3,.7),a.white,H-2.4,5.7,rt),r.add(ut(.3,.2,.1),a.dark,H-2.4,5.7,rt+.38)}let N=(O,H)=>S[H*(re+1)+O],B=[];for(let O=0;O<=re;O++)for(let H=0;H<re;H++)for(let rt of["x","z"]){let tt=O===0||O===re||O===3||O===4,ft={ax:rt,c:Ie(O),n:O,s:H,a:Ie(H),b:Ie(H+1),name:rt==="x"?bh[O]:_h[O],limit:tt?70:60};B.push(ft)}let X=y(1,4);for(let O of B){let H=O.ax==="x"&&(O.n===4||O.n===5)&&O.s===1,rt=O.ax==="z"&&(O.n===1||O.n===2)&&O.s===4;(H||rt)&&(O.limit=40,O.school=!0)}let k=(O,H,rt)=>B.find(tt=>tt.ax===O&&tt.n===H&&tt.s===rt),Q=[k("x",3,1),k("x",3,5),k("z",4,2),k("z",4,5),k("x",0,3),k("z",7,3),k("x",4,1),k("z",3,0),k("x",7,4),k("z",0,5)],pt={},G=O=>pt[O]||(pt[O]=new D.MeshStandardMaterial({map:uM(O),roughness:.6})),mt=new D.MeshStandardMaterial({map:fM(),roughness:.6});for(let O of Q){if(!O)continue;let H=(O.a+O.b)/2,rt=O.ax==="x"?H:O.c+Kt+1.5,tt=O.ax==="x"?O.c-Kt-1.5:H;p.push({seg:O,x:O.ax==="x"?H:O.c,z:O.ax==="x"?O.c:H,px:rt,pz:tt}),r.add(te(.1,.12,5.5,6),a.pole,rt,2.75,tt),r.add(ut(.55,.42,.55),a.white,rt,5.6,tt),r.add(ut(.3,.2,.6),a.dark,rt,5.6,tt)}let Ct=new D.Group;i.add(Ct);let it=new D.CircleGeometry(.42,20),Rt=new D.PlaneGeometry(.7,.7),It=(O,H,rt,tt,ft,$=2.4)=>{r.add(te(.04,.04,$,5),a.pole,rt,$/2,tt);let T=new D.Mesh(O,H);T.position.set(rt,$+.2,tt),T.rotation.y=ft,Ct.add(T)};for(let O of B)O.ax==="x"?(It(it,G(O.limit),O.a+Kt+7,O.c+Kt+1.2,-Math.PI/2),It(it,G(O.limit),O.b-Kt-7,O.c-Kt-1.2,Math.PI/2)):(It(it,G(O.limit),O.c-Kt-1.2,O.a+Kt+7,Math.PI),It(it,G(O.limit),O.c+Kt+1.2,O.b-Kt-7,0));for(let O of p){let H=O.seg,rt=(H.a+H.b)/2;H.ax==="x"?(It(Rt,mt,rt-24,H.c+Kt+1.2,-Math.PI/2,2.9),It(Rt,mt,rt+24,H.c-Kt-1.2,Math.PI/2,2.9)):(It(Rt,mt,H.c-Kt-1.2,rt-24,Math.PI,2.9),It(Rt,mt,H.c+Kt+1.2,rt+24,0,2.9))}for(let O of g)It(Rt,mt,O.x-Kt-1.2,O.z+Kt+12,-Math.PI/2,2.9);let st=new D.Group;i.add(st);let F={},z=(O,H,rt,tt,ft,$=6,T=1.3,M="#ffffff",V="#1f5f8b")=>{let K=O+M+V,et=F[K]||(F[K]=pi(O,{w:512,h:Math.round(512*T/$),fg:M,bg:V})),W=new D.Mesh(new D.PlaneGeometry($,T),new D.MeshStandardMaterial({map:et,roughness:.6,emissive:"#ffffff",emissiveMap:et,emissiveIntensity:.15}));return W.position.set(H,rt,tt),W.rotation.y=ft,st.add(W),W},j=(O,H,rt,tt,ft,$,T=0)=>{let M=ft*3+.6;return r.addM(dM(rt,M,tt),l[$%l.length],new D.Matrix4().compose(new D.Vector3(O,Pt+M/2,H),new D.Quaternion().setFromEuler(new D.Euler(0,T,0)),new D.Vector3(1,1,1))),r.add(ut(rt+.4,.5,tt+.4),a.roof,O,Pt+M+.25,H,T),M},Tt=(O,H)=>O.sides.find(rt=>rt.s===H)||O.sides[0];for(let O of u){let{x0:H,x1:rt,z0:tt,z1:ft,cx:$,cz:T}=O,M=rt-H,V=ft-tt,K=O.kind,et=()=>Math.floor(e()*6);if(K==="uy"){let W=[5,5,7,9,9,12][Math.floor(e()*6)];j($,tt+12,M-16,12,W,et()),e()<.7&&j($,ft-12,M-16,12,[5,7,9][Math.floor(e()*3)],et()),e()<.5&&j(H+12,T,12,V-40,[4,5,9][Math.floor(e()*3)],et());for(let gt=0;gt<4;gt++){let At=$-12+e()*24,Mt=T-8+e()*16;r.add(te(.2,.25,3,6),a.trunk,At,Pt+1.5,Mt),r.add(new D.IcosahedronGeometry(1,0),a.leaf2,At,Pt+4,Mt,e()*3,2.2,1.8,2.2)}}else if(K==="park"){r.add(te(7,7.4,.6,24),a.white,$,Pt+.3,T),r.add(te(6.3,6.3,.2,24),a.water,$,Pt+.55,T),r.add(te(.8,1.1,2.2,12),a.white,$,Pt+1.4,T),r.add(De(.9,12,8),a.water,$,Pt+2.8,T),r.add(ut(M-8,.03,3),a.walk,$,Pt+.03,T),r.add(ut(3,.03,V-8),a.walk,$,Pt+.03,T);for(let W=0;W<(n?14:30);W++){let gt=H+6+e()*(M-12),At=tt+6+e()*(V-12);Math.abs(gt-$)<9&&Math.abs(At-T)<9||Math.abs(gt-$)<3||Math.abs(At-T)<3||(r.add(te(.2,.26,3.4,6),a.trunk,gt,Pt+1.7,At),r.add(new D.IcosahedronGeometry(1,0),e()<.5?a.leaf:a.leaf2,gt,Pt+4.5,At,e()*3,2.6,2.1,2.6))}for(let[W,gt]of[[$-12,T+2.4],[$+12,T-2.4],[$+2.4,T-14],[$-2.4,T+14]])r.add(ut(2,.5,.6),a.bench,W,Pt+.25,gt)}else if(K==="bozor"){r.add(te(19,19,6,32),a.white,$,Pt+3,T),r.add(te(19.6,19.6,.6,32),a.dome,$,Pt+6.2,T),r.add(De(18,32,14,0,Math.PI*2,0,Math.PI/2),a.dome,$,Pt+6.4,T),r.add(te(.3,.3,3,6),a.gold,$,Pt+25.5,T);for(let W=0;W<12;W++){let gt=W/12*Math.PI*2;r.add(ut(4,2.6,3),a.stall,$+Math.cos(gt)*27,Pt+1.3,T+Math.sin(gt)*27,-gt),r.add(ut(4.6,.2,3.6),W%2?a.red:a.dome,$+Math.cos(gt)*27,Pt+2.7,T+Math.sin(gt)*27,-gt)}}else if(K==="univ"){j($,tt+16,M-14,16,4,3);for(let W=-5;W<=5;W++)r.add(te(.5,.5,10,10),a.white,$+W*4.2,Pt+5,tt+7.2);r.add(ut(M-12,1.2,4),a.white,$,Pt+10.6,tt+7.6)}else if(K==="vokzal"){r.add(ut(M-10,12,18),a.white,$,Pt+6,tt+16),r.add(ut(M-8,.8,19),a.roof,$,Pt+12.4,tt+16),r.add(ut(6,26,6),a.white,$,Pt+13,tt+9),r.add(lf(4.6,6,4).rotateY(Math.PI/4),a.dome,$,Pt+29,tt+9),r.add(te(1.6,1.6,.3,20).rotateX(Math.PI/2),a.dark,$,Pt+21,tt+5.9);for(let W=0;W<6;W++)r.add(ut(M-10,.3,.3),a.pole,$,Pt+.3,ft-6-W*2.4)}else if(K==="city")r.add(ut(16,78,16),a.glassT,$-14,Pt+78/2,T-10),r.add(ut(14,58,14),a.glassB,$+14,Pt+58/2,T-6),r.add(ut(20,42,12),a.glassT,$,Pt+42/2,T+18),r.add(ut(16.4,1.2,16.4),a.white,$-14,Pt+78+.6,T-10),r.add(ut(14.4,1.2,14.4),a.white,$+14,Pt+58+.6,T-6);else if(K==="maktab")j($,tt+14,M-18,14,3,3),j(rt-14,T+8,12,28,3,3),r.add(ut(24,.03,16),a.green,$-6,Pt+.03,T+14);else if(K==="shifo")j($,T-6,M-16,18,6,1),j($+14,ft-12,22,12,3,1);else if(K==="teatr"){r.add(ut(34,12,26),a.white,$,Pt+6,T),r.add(De(11,24,10,0,Math.PI*2,0,Math.PI/2),a.dome,$,Pt+12,T);for(let W=-3;W<=3;W++)r.add(te(.6,.6,11,10),a.white,$+W*4.6,Pt+5.5,T-15);r.add(ut(34,1.4,4),a.white,$,Pt+11.6,T-15)}else if(K==="savdo")r.add(ut(M-12,16,V-20),a.glassB,$,Pt+8,T+2),r.add(ut(M-11,1,V-19),a.white,$,Pt+16.5,T+2),r.add(ut(M-12,3,1),a.white,$,Pt+13,tt+9.5);else if(K==="station"||K==="metan"){j($,tt+12,M-30,10,1,3);let W=ft-13;r.add(ut(M-4,.02,26),a.asphalt,$,.01,W),r.add(ut(26,.5,12),a.canopy,$,5.6,W);for(let Mt of[-10,10])r.add(te(.25,.25,5.4,8),a.pole,$+Mt,2.7,W);r.add(ut(26.2,.9,12.2),K==="metan"?a.green:a.red,$,6.2,W);let gt=[];for(let Mt of[-6,6])r.add(ut(1.4,.25,4),a.curb,$+Mt,.12,W),r.add(ut(.9,1.7,.7),a.pump,$+Mt,1.1,W),r.add(ut(.92,.4,.72),K==="metan"?a.green:a.red,$+Mt,1.8,W),gt.push({x:$+Mt,z:W});f.push({x0:$-6.7,x1:$-5.3,z0:W-2,z1:W+2},{x0:$+5.3,x1:$+6.7,z0:W-2,z1:W+2});let At=ei.stations.find(Mt=>Mt.id===(K==="metan"?"m":x.some(se=>se.id==="a")?"b":"a"));x.push({...At,x:$,z:W,x0:H+2,x1:rt-2,z0:ft-26,z1:ft,pumps:gt,block:O}),z(At.kind==="metan"?"METAN":"AYoQSh",$,6.2,W+6.15,0,10,1.1,"#ffffff",At.kind==="metan"?"#2f9a5c":"#c0392b"),z((At.kind==="metan"?"Metan ":"AI-92 ")+At.price.toLocaleString("ru-RU")+" so\u02BBm",$+18,4.6,ft-3,0,9,1.8,"#10242a","#ffd54a"),r.add(te(.12,.12,3.6,6),a.pole,$+18,1.8,ft-3.1)}}let kt=[];for(let O of Sg){let[H,rt]=I[O.id],tt=y(H,rt);if(!tt)continue;let ft=O.kind==="metro"?Tt(tt,"e"):O.kind==="taom"||O.kind==="dori"||O.kind==="dokon"?Tt(tt,["n","s","w","e"][H%4]):Tt(tt,"n"),$={...O,block:tt,spot:ft};tt.pois.push($),kt.push($);let T=ft.wx+(ft.s==="w"?3.5:ft.s==="e"?-3.5:0),M=ft.wz+(ft.s==="n"?3.5:ft.s==="s"?-3.5:0),V=ft.s==="n"?Math.PI:ft.s==="s"?0:ft.s==="w"?-Math.PI/2:Math.PI/2;if(O.kind==="metro"){r.add(ut(7,3.6,5),a.white,T,Pt+1.8,M,V),r.add(ut(7.6,.5,5.6),a.dome,T,Pt+3.8,M,V);let K=new D.Mesh(new D.PlaneGeometry(1.8,1.8),new D.MeshStandardMaterial({map:pi("M",{w:128,h:128,fg:"#ffffff",bg:"#1f6fb5"}),emissive:"#ffffff",emissiveIntensity:.2,roughness:.5})),et=Math.sin(V),W=Math.cos(V),gt=new D.Mesh(te(.08,.08,5,6),a.pole);gt.position.set(T+et*3.4+4*Math.cos(V),Pt+2.5,M+W*3.4-4*Math.sin(V)),st.add(gt),K.position.set(gt.position.x,Pt+5.4,gt.position.z),K.rotation.y=V,st.add(K),z(O.n,T+et*2.55,Pt+3.1,M+W*2.55,V,6,1,"#ffffff","#1f6fb5")}else if(O.kind==="taom"||O.kind==="dori"||O.kind==="dokon"){let K=Math.sin(V),et=Math.cos(V),W=O.kind==="dori"?"#2f9a5c":O.kind==="dokon"?"#7a3fb0":"#c0392b";r.add(ut(9,.2,2.2),vt(W,{r:.7}),T+K*1.1,Pt+3.1,M+et*1.1,V),r.add(ut(9,3.4,4),a.white,T-K*2,Pt+1.7,M-et*2,V),z(O.n,T+K*.02,Pt+4,M+et*.02,V,8,1.2,"#ffffff",W)}else{let K=Math.sin(V),et=Math.cos(V),W={bozor:[16,2.2,26,"#2c7cc0"],univ:[14,1.6,12,"#1f4f7a"],vokzal:[16,2,13,"#1f4f7a"],city:[18,2,8,"#10242a"],maktab:[10,1.5,10.2,"#1b6e3c"],shifo:[12,1.6,19.6,"#c0392b"],teatr:[12,1.6,13.6,"#7a2f2f"],savdo:[16,2,14.5,"#7a3fb0"],park:[8,1.3,2.4,"#2f6b4a"]}[O.kind]||[10,1.5,4,"#1f5f8b"],gt=O.kind==="park"?1:O.kind==="bozor"?8:O.kind==="univ"?5.4:O.kind==="teatr"?14:O.kind==="savdo"?9.3:O.kind==="city"?6:O.kind==="vokzal"?6.9:O.kind==="maktab"?7:O.kind==="shifo"?16:4;z(O.n,T+K*(3.5-gt),Pt+W[2],M+et*(3.5-gt),V,W[0],W[1],"#ffffff",W[3])}}r.add(te(1.6,5,150,8),a.white,Ge+170,75,-Ge-150),r.add(De(7,16,10),a.red,Ge+170,112,-Ge-150),r.add(te(.6,1.2,40,6),a.red,Ge+170,170,-Ge-150);for(let O=0;O<3;O++)r.add(te(.5,3.5,70,4).rotateZ(.35*(O-1)),a.white,Ge+170+(O-1)*9,30,-Ge-150+6);let Xt=vt("#8fa2b3",{r:1,flat:!0});for(let O=0;O<14;O++){let H=-1.4+O*.16;r.add(lf(70+e()*50,50+e()*50,5),Xt,Math.cos(H)*1100,20,Math.sin(H)*1100-200)}r.build(i);let Gt="";function dt(O){let H=Math.floor(O*4);if(H!==Gt){Gt=H;for(let rt of[0,1])for(let tt of["x","z"]){let ft=Sh(rt,0,tt,O);for(let $ of["r","y","g"])E[rt+tt+$].emissiveIntensity=ft===$?2.4:0}}}function Et(O){o.emissiveIntensity=.2+O*2.2,l.forEach(H=>H.emissiveIntensity=O*.9),st.children.forEach(H=>{H.material&&H.material.emissiveMap&&(H.material.emissiveIntensity=.15+O*.8)})}function U(O,H){let rt=(O+Ge)/Rn,tt=(H+Ge)/Rn,ft=Math.round(rt),$=Math.round(tt),T=Math.abs(H-Ie($))<Kt+.5&&$>=0&&$<=re,M=Math.abs(O-Ie(ft))<Kt+.5&&ft>=0&&ft<=re;if(T&&M)return{cross:!0,i:ft,j:$};if(T){let V=Math.floor(rt);if(V>=0&&V<re)return{seg:k("x",$,V),i:V,j:$}}if(M){let V=Math.floor(tt);if(V>=0&&V<re)return{seg:k("z",ft,V),i:ft,j:V}}return{}}return{root:i,blocks:u,blockAt:y,colliders:f,spots:m,stations:x,cams:g,radars:p,nodes:S,nodeAt:N,segs:B,segAt:k,pois:kt,locate:U,updateLights:dt,setNight:Et,lampsAt:_,school:X,kinds:P}}function uM(s){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#ffffff",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.strokeStyle="#d62f2f",e.lineWidth=14,e.beginPath(),e.arc(64,64,54,0,7),e.stroke(),e.fillStyle="#111",e.font="800 52px Rubik, Inter, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(s),64,68);let n=new D.CanvasTexture(t);return n.colorSpace=D.SRGBColorSpace,n}function fM(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");t.fillStyle="#1f6fb5",t.fillRect(0,0,128,128),t.fillStyle="#ffffff",t.fillRect(8,8,112,112),t.fillStyle="#1f6fb5",t.fillRect(14,14,100,100),t.fillStyle="#ffffff",t.fillRect(30,50,52,32),t.beginPath(),t.moveTo(82,58),t.lineTo(100,48),t.lineTo(100,84),t.lineTo(82,74),t.fill(),t.fillStyle="#1f6fb5",t.beginPath(),t.arc(56,66,9,0,7),t.fill();let e=new D.CanvasTexture(s);return e.colorSpace=D.SRGBColorSpace,e}function Lg(s,t,e,n={}){let i=is(99),r=[],a=9,o={E:[1,0],W:[-1,0],S:[0,1],N:[0,-1]},l=(p,_,y,v)=>{let P=cM[y];return p==="E"?[v,_+P]:p==="W"?[v,_-P]:p==="S"?[_-P,v]:[_+P,v]},c=p=>p==="E"||p==="W"?"x":"z";function h(p){for(let _=0;_<50;_++){let y=["E","W","S","N"][Math.floor(i()*4)],v=Math.floor(i()*(re+1)),P=Math.floor(i()*re),b=Ie(P)+Kt+4,I=Ie(P+1)-Kt-8,C=b+i()*(I-b),E=i()<.5?0:1;if(!r.some(S=>S.d===y&&S.line===v&&S.lane===E&&Math.abs(S.p-C)<14)){Object.assign(p,{d:y,line:v,lane:E,p:C,v:6+i()*4,turn:null,wait:0});return}}}for(let p=0;p<e;p++){let _=Mg(i()*18,i()),y=bg(_,i());y.scale.setScalar(a),s.add(y),y.traverse(P=>{P.isMesh&&(P.castShadow=!n.lowPower,P.receiveShadow=!1)});let v={g:y,model:_,len:y.userData.dim[0]*a,wid:y.userData.dim[1]*a,pace:.78+i()*.2};h(v),r.push(v)}let d=(p,_,y)=>{let v=c(p),P=Math.max(0,Math.min(re-1,Math.floor((y+Ge)/Rn))),b=t.segAt(v,_,P);return b?b.limit:60},u=(p,_,y)=>{let v=(y+Ge)/Rn;return p==="E"||p==="S"?Math.floor(v+1e-6)+1:Math.ceil(v-1e-6)-1};function f(p,_){let[y,v]=o[p.d],P=[],b=c(p.d)==="x"?_:p.line,I=c(p.d)==="x"?p.line:_,C=B=>{let[X,k]=o[B],Q=b+X,pt=I+k;return Q>=0&&Q<=re&&pt>=0&&pt<=re},E=Object.keys(o).find(B=>o[B][0]===-v&&o[B][1]===y),S=Object.keys(o).find(B=>o[B][0]===v&&o[B][1]===-y);C(p.d)&&P.push([p.d,.55]),C(E)&&P.push([E,.28]),C(S)&&P.push([S,.17]);let w=P.reduce((B,X)=>B+X[1],0),N=i()*w;for(let[B,X]of P)if(N-=X,N<=0)return{d:B,ni:b,nj:I,kind:B===p.d?"s":B===E?"r":"l"};return{d:P[0][0],ni:b,nj:I,kind:"s"}}let m=new D.Vector3;function x(p,_,y,v){let P=new Map;for(let b of r){if(b.turn)continue;let I=b.d+b.line+":"+b.lane;P.has(I)||P.set(I,[]),P.get(I).push(b)}for(let b of P.values())b.sort((I,C)=>(o[I.d][0]+o[I.d][1])*(I.p-C.p));for(let b of r){if(b.turn){let j=b.turn;if(j.u+=b.v*p/j.len,j.u>=1)b.d=j.d,b.line=j.line,b.lane=j.lane,b.p=j.p1,b.turn=null;else{let Tt=j.u,kt=1-Tt,Xt=kt*kt*j.x0+2*kt*Tt*j.cx+Tt*Tt*j.x1,Gt=kt*kt*j.z0+2*kt*Tt*j.cz+Tt*Tt*j.z1,dt=2*kt*(j.cx-j.x0)+2*Tt*(j.x1-j.cx),Et=2*kt*(j.cz-j.z0)+2*Tt*(j.z1-j.cz);b.g.position.set(Xt,0,Gt),b.g.rotation.y=Math.atan2(dt,Et);let O=Math.hypot(y.x-Xt,y.z-Gt)<6?0:j.kind==="s"?Math.min(b.vmax||12,12):6;b.v+=Math.max(-8*p,Math.min(3*p,O-b.v));continue}}let[I,C]=o[b.d],E=I+C,S=d(b.d,b.line,b.p)/3.6*b.pace;b.vmax=S;let w=u(b.d,b.line,b.p),N=Ie(w),B=w<0||w>re,X=N-E*(Kt+5.6),k=S,Q=P.get(b.d+b.line+":"+b.lane),pt=Q?Q.indexOf(b):-1,G=pt>=0?Q[pt+1]:null;if(G){let j=E*(G.p-b.p)-(G.len+b.len)/2-2.5;k=Math.min(k,Math.max(0,j*.9))}let[mt,Ct]=l(b.d,Ie(b.line),b.lane,b.p),it=I*(y.x-mt)+C*(y.z-Ct),Rt=Math.abs(-C*(y.x-mt)+I*(y.z-Ct));if(it>0&&it<30&&Rt<2.4){let j=it-(b.len+4.5)/2-2.5;k=Math.min(k,Math.max(0,j*.9))}if(v)for(let j of v.crossing()){let Tt=I*(j.x-mt)+C*(j.z-Ct),kt=Math.abs(-C*(j.x-mt)+I*(j.z-Ct));Tt>0&&Tt<14&&kt<3.5&&(k=Math.min(k,Math.max(0,(Tt-5)*.8)))}let It=E*(X-b.p);if(!B){let j=c(b.d)==="x"?w:b.line,Tt=c(b.d)==="x"?b.line:w,kt=Sh(j,Tt,c(b.d),_);kt!=="g"&&It>-.5&&!(kt==="y"&&It<4)&&(k=Math.min(k,Math.max(0,(It-.5)*1.1)))}b.v+=Math.max(-9*p,Math.min(2.6*p,k-b.v)),b.v<0&&(b.v=0),b.p+=E*b.v*p;let st=N-E*Kt;if(!B&&E*(b.p-st)>=0){let j=f(b,w),[Tt,kt]=l(b.d,Ie(b.line),b.lane,st),Xt=j.kind==="r"?1:j.kind==="l"?0:b.lane,Gt=c(j.d),dt=Gt==="x"?j.nj:j.ni,[Et,U]=o[j.d],O=Ie(Gt==="x"?j.ni:j.nj),H=O+(Et+U)*Kt,[rt,tt]=l(j.d,Ie(dt),Xt,H),ft,$;j.kind==="s"?(ft=(Tt+rt)/2,$=(kt+tt)/2):c(b.d)==="x"?(ft=rt,$=kt):(ft=Tt,$=tt);let T=Math.hypot(ft-Tt,$-kt)+Math.hypot(rt-ft,tt-$);b.turn={u:0,x0:Tt,z0:kt,cx:ft,cz:$,x1:rt,z1:tt,len:Math.max(1,T),d:j.d,line:dt,lane:Xt,p1:H,kind:j.kind}}else B&&E*(b.p-(N-E*(Kt+6)))>0&&(b.v=0,h(b));let[F,z]=l(b.d,Ie(b.line),b.lane,b.p);b.g.position.set(F,0,z),b.g.rotation.y=Math.atan2(I,C)}}function g(){return r.map(p=>({c:p,x:p.g.position.x,z:p.g.position.z,ry:p.g.rotation.y,len:p.len,wid:p.wid}))}return{cars:r,update:x,bodies:g,setVisible:p=>r.forEach(_=>_.g.visible=p),dispose:()=>r.forEach(p=>s.remove(p.g))}}function Dg(s,t,e,n={}){let i=is(4242),r=[],a=.86;for(let h=0;h<e;h++){let d=An(qn(300+h),"calm");d.scale.setScalar(a),s.add(d),d.userData.anim="walk";let u=t.blocks[Math.floor(i()*t.blocks.length)];r.push({g:d,b:u,t:i()*4,sp:1.1+i()*.4,cross:null,cw:i()<.5?1:-1,wait:0})}let o=h=>[[h.x0+1.9,h.z0+1.9],[h.x1-1.9,h.z0+1.9],[h.x1-1.9,h.z1-1.9],[h.x0+1.9,h.z1-1.9]];function l(h,d,u,f){for(let m of r){let x=m.g;if(m.cross){let N=m.cross,B=x.position.x+N.dx*m.sp*h,X=x.position.z+N.dz*m.sp*h;if(Math.hypot(f.x-B,f.z-X)<3.2){x.userData.anim="idle",Qn(x,u,h);continue}x.userData.anim="walk",x.position.x=B,x.position.z=X,N.left-=m.sp*h,N.left<=0&&(m.cross=null,m.b=N.to,m.t=N.t2,x.position.y=Pt),Qn(x,u,h);continue}let g=o(m.b),p=4,_=Math.floor(m.t)%p,y=m.t-Math.floor(m.t),v=g[_],P=g[(_+1)%p],b=Math.hypot(P[0]-v[0],P[1]-v[1]);if(m.wait>0){m.wait-=h,x.userData.anim="idle",Qn(x,u,h);continue}m.t+=m.cw*m.sp*h/b,m.t<0&&(m.t+=p*100);let I=v[0]+(P[0]-v[0])*y,C=v[1]+(P[1]-v[1])*y;x.position.set(I,Pt,C);let E=(P[0]-v[0])*m.cw,S=(P[1]-v[1])*m.cw;x.rotation.y=Math.atan2(E,S),x.userData.anim="walk",Qn(x,u,h);let w=m.t-Math.floor(m.t);if((m.cw>0?w<.02:w>.98)&&i()<.5&&!m.justCrossed){let N=m.cw>0?Math.floor(m.t)%p:(Math.floor(m.t)+1)%p;c(m,N,d)}w>.1&&w<.9&&(m.justCrossed=!1)}}function c(h,d,u){let f=h.b,m=[],x=d===0||d===3,g=d===0||d===1,p=f.bi+(x?-1:1),_=f.bj+(g?-1:1);if(p>=0&&p<re){let S=x?f.bi:f.bi+1,w=g?f.bj:f.bj+1;m.push({to:t.blockAt(p,f.bj),node:[S,w],ax:"z",dx:x?-1:1,dz:0})}if(_>=0&&_<re){let S=x?f.bi:f.bi+1,w=g?f.bj:f.bj+1;m.push({to:t.blockAt(f.bi,_),node:[S,w],ax:"x",dx:0,dz:g?-1:1})}if(!m.length)return;let y=m[Math.floor(i()*m.length)],v=y.ax==="z"?"x":"z";if(hM(y.node[0],y.node[1],v,u)<9){h.wait=.5+i();return}let P=h.g,b=Mh+3.8,[I,C]=[Ie(y.node[0]),Ie(y.node[1])];y.ax==="z"?(P.position.z=C+(g?Kt+2.4:-(Kt+2.4)),P.position.x=I+(x?Kt+1.9:-Kt-1.9)):(P.position.x=I+(x?Kt+2.4:-(Kt+2.4)),P.position.z=C+(g?Kt+1.9:-Kt-1.9)),P.rotation.y=Math.atan2(y.dx,y.dz),P.position.y=0;let E={0:[1,3],1:[0,2],2:[3,1],3:[2,0]}[d];h.cross={dx:y.dx,dz:y.dz,left:b,to:y.to,t2:(y.ax==="z"?E[0]:E[1])+1e-4+Math.floor(h.t/4)*4,ax:y.ax},h.justCrossed=!0}return{peds:r,update:l,crossing:()=>r.filter(h=>h.cross).map(h=>({x:h.g.position.x,z:h.g.position.z,ax:h.cross.ax})),dispose:()=>r.forEach(h=>s.remove(h.g))}}var uo=vt("#f3f3f1",{r:.25,m:.55}),rs=vt("#1c1e22",{r:.6}),Wr=vt("#2a2d33",{r:.5}),mf=vt("#d7dce1",{r:.15,m:.95}),fo=vt("#3a3530",{r:.9}),pM=vt("#26282c",{r:.7}),mM=vt("#0b0b0d",{r:.85}),gM=vt("#b8bec6",{r:.3,m:.8}),gf=new D.MeshStandardMaterial({color:"#1f2f3a",roughness:.06,metalness:.4,transparent:!0,opacity:.62,depthWrite:!1}),xM=(()=>{let s=document.createElement("canvas");s.width=256,s.height=32;let t=s.getContext("2d");for(let n=0;n<16;n++)for(let i=0;i<2;i++)t.fillStyle=(n+i)%2?"#111":"#f2c14e",t.fillRect(n*16,i*16,16,16);let e=new D.CanvasTexture(s);return e.colorSpace=D.SRGBColorSpace,new D.MeshStandardMaterial({map:e,roughness:.5})})();var wh={m:{seed:21,female:!1,age:"adult",skin:"#e0ac83",hair:"#2b211b",shirt:"#2f6f8f",pants:"#2f3542",hat:"none",eye:"#4a2c17",moustache:!1,beard:!1,dress:"shirt"},f:{seed:22,female:!0,age:"adult",skin:"#efc9a8",hair:"#3b2414",shirt:"#c0504d",pants:"#2f3542",hat:"none",scarf:null,eye:"#4a2c17",dress:"modern"}};function Ug(s,t,e={}){let n=new D.Group;s.add(n);let i=new Xn,r=(it,Rt)=>{let It=new D.Shape;It.moveTo(it[0][0],it[0][1]);for(let[st,F,z]of it.slice(1))if(z==="arch"){let Tt=Math.sqrt(.13599999999999998);It.lineTo(st-Tt,.28),It.absarc(st,.31,.37,Math.PI-.08,.08,!0),It.lineTo(st+Tt,.28)}else It.lineTo(st,F);return It.closePath(),It},a=(it,Rt,It,st=0,F=It)=>{let z=new D.ExtrudeGeometry(it,{depth:Rt-2*It,bevelEnabled:It>0,bevelThickness:It,bevelSize:F,bevelSegments:3,curveSegments:10});if(z.rotateY(-Math.PI/2),z.translate((Rt-2*It)/2,0,0),st){let j=z.attributes.position;for(let Tt=0;Tt<j.count;Tt++){let kt=j.getY(Tt);j.setX(Tt,j.getX(Tt)*(1-Math.max(0,kt-1)*st))}}return z.computeVertexNormals(),z},o=r([[-2.2,.3],[-1.31,0,"arch"],[1.31,0,"arch"],[2.2,.3],[2.27,.42],[2.29,.62],[2.22,.79],[1.75,.89],[1.06,.99],[-1.5,1.01],[-1.98,1],[-2.2,.95],[-2.28,.78],[-2.28,.45]]);{let it=new D.Mesh(a(o,1.76,.09,0,.03),uo);n.add(it)}let l=r([[1.07,.985],[.42,1.45],[-.92,1.47],[-1.5,1]]),c=new D.Mesh(a(l,1.46,.05,.42),gf);c.renderOrder=2,n.add(c);let h=r([[.47,1.43],[.38,1.5],[-.93,1.52],[-1.02,1.43]]);{let it=new D.Mesh(a(h,1.44,.05,.42),uo);n.add(it)}for(let it of[-1,1]){let Rt=(It,st)=>{let F=r(It),z=new D.ExtrudeGeometry(F,{depth:st,bevelEnabled:!1});z.rotateY(-Math.PI/2);let j=z.attributes.position;for(let Tt=0;Tt<j.count;Tt++){let kt=j.getY(Tt),Xt=1-Math.max(0,kt-1)*.42;j.setX(Tt,(j.getX(Tt)*(it>0?-1:1)+.735)*it*Xt)}z.computeVertexNormals(),n.add(new D.Mesh(z,uo))};Rt([[1.07,.985],[.42,1.45],[.34,1.45],[.96,.985]],.03),Rt([[-.2,1],[-.2,1.46],[-.34,1.46],[-.34,1]],.03),Rt([[-.86,1],[-.82,1.47],[-.94,1.47],[-1.5,1]],.03),i.add(ut(.025,.04,2.5),rs,it*.745,1.005,-.22)}i.add(ut(.8,.17,.03),rs,0,.63,2.32),i.add(ut(.46,.04,.035),mf,0,.69,2.335),i.add(ut(1.66,.15,.1),Wr,0,.4,2.28),i.add(ut(1.66,.15,.1),Wr,0,.42,-2.3);for(let it of[-1,1])i.add(ut(.03,.56,.012),rs,it*.9,.67,.2),i.add(ut(.03,.56,.012),rs,it*.9,.67,-.95),i.add(ut(.1,.07,.1),rs,it*.95,1.04,.9),i.add(ut(.07,.11,.17),uo,it*.99,1.06,.9),i.add(ut(.04,.03,.14),mf,it*.905,.87,-.3),i.add(ut(.04,.03,.14),mf,it*.905,.87,.9);let d=pi("01 T 777 AA",{w:256,h:56,fg:"#111",bg:"#ffffff",border:"#111"}),u=new D.MeshStandardMaterial({map:d,roughness:.5});for(let[it,Rt,It]of[[2.335,.5,0],[-2.355,.6,Math.PI]]){let st=new D.Mesh(new D.PlaneGeometry(.52,.12),u);st.position.set(0,Rt,it),st.rotation.y=It,n.add(st)}for(let it of[-1,1]){let Rt=new D.Mesh(new D.PlaneGeometry(2.3,.13),xM);Rt.position.set(it*.905,.74,-.38),Rt.rotation.y=it*Math.PI/2,n.add(Rt)}i.add(Le(.46,.13,.17,.03),vt("#f2c14e",{r:.5}),0,1.6,-.3);let f=pi("TAXI",{w:256,h:72,fg:"#111",bg:"#f2c14e"}),m=new D.MeshStandardMaterial({map:f,roughness:.5,emissive:"#ffffff",emissiveMap:f,emissiveIntensity:.1});for(let[it,Rt]of[[-.087,Math.PI],[.087,0]]){let It=new D.Mesh(new D.PlaneGeometry(.42,.11),m);It.position.set(0,1.6,-.3+it),It.rotation.y=Rt,n.add(It)}i.add(ut(1.5,.05,3.2),rs,0,.33,-.1),i.add(Le(1.5,.26,.5,.08),pM,0,.9,.82),i.add(ut(1.4,.04,.3),Wr,0,1.04,.93);for(let it of[-1,1])i.add(Le(.5,.14,.52,.05),fo,it*.37,.45,.1),i.add(Le(.5,.62,.14,.05),fo,it*.37,.78,-.2),i.add(Le(.3,.16,.1,.04),fo,it*.37,1.17,-.22);i.add(Le(1.4,.14,.55,.05),fo,0,.45,-.85),i.add(Le(1.4,.6,.14,.05),fo,0,.77,-1.15),i.build(n);let x=new D.Group;x.position.set(.37,.96,.58),x.rotation.x=-1.05,n.add(x);let g=new D.Mesh(new D.TorusGeometry(.17,.022,8,24),rs);x.add(g);let p=new D.Mesh(te(.05,.05,.04,10).rotateX(Math.PI/2),Wr);x.add(p);for(let it of[0,2.1,4.2]){let Rt=new D.Mesh(ut(.02,.16,.015),Wr);Rt.position.set(Math.sin(it)*.08,Math.cos(it)*.08,0),Rt.rotation.z=-it,x.add(Rt)}let _=new D.Mesh(te(.03,.03,.3),Wr);_.position.set(.37,.9,.72),_.rotation.x=-1.05+Math.PI/2,n.add(_);let y=new D.MeshStandardMaterial({color:"#fffbe8",emissive:"#fff6c8",emissiveIntensity:.5,roughness:.2}),v=new D.MeshStandardMaterial({color:"#8a1a14",emissive:"#ff2a1a",emissiveIntensity:.4,roughness:.3});for(let it of[-1,1]){let Rt=new D.Mesh(ut(.4,.13,.06),y);Rt.position.set(it*.58,.76,2.29),Rt.rotation.y=it*-.12,n.add(Rt);let It=new D.Mesh(ut(.36,.14,.06),v);It.position.set(it*.6,.82,-2.3),n.add(It)}let P=[];for(let[it,Rt,It]of[[.78,1.31,1],[-.78,1.31,1],[.78,-1.31,0],[-.78,-1.31,0]]){let st=new D.Group;st.position.set(it,.31,Rt),n.add(st);let F=new D.Group;st.add(F);let z=new D.Mesh(te(.31,.31,.21,18).rotateZ(Math.PI/2),mM);F.add(z);let j=new D.Mesh(te(.19,.19,.215,12).rotateZ(Math.PI/2),gM);F.add(j);let Tt=new D.Mesh(te(.07,.07,.22,8).rotateZ(Math.PI/2),rs);F.add(Tt),P.push({pivot:st,spin:F,front:It})}let b=new D.Group;b.position.set(.85,.34,.62),n.add(b);let I=new D.Mesh(ut(.04,.58,1.08),uo);I.position.set(0,.28,-.54),b.add(I);let C=new D.Mesh(ut(.02,.42,.9),gf);C.position.set(-.01,.84,-.5),C.renderOrder=2,b.add(C),C.visible=!1;let E=.8,S=qn(t.seed||21,t),w=An(S,"calm");w.scale.setScalar(E),gh(w,"sit"),w.position.set(.37,.1,-.02),n.add(w);let N=An(S,"calm");N.scale.setScalar(.86),N.visible=!1,s.add(N);function B(it){n.remove(w),s.remove(N),S=qn(it.seed||21,it),w=An(S,"calm"),w.scale.setScalar(E),gh(w,"sit"),w.position.set(.37,.1,-.02),n.add(w),N=An(S,"calm"),N.scale.setScalar(.86),N.visible=!1,s.add(N),Ct.driver=w,Ct.walker=N}let X=null,k=new D.Group;k.position.set(-.37,.52,.14),k.visible=!1,n.add(k);{let it=new D.Mesh(Le(.38,.34,.3,.04),vt("#f2c14e",{r:.7}));it.position.y=.17,k.add(it);let Rt=new D.Mesh(ut(.39,.05,.31),vt("#1c1e22"));Rt.position.y=.26,k.add(Rt)}let Q=new D.SpotLight("#fff2d0",0,46,.55,.5,1.2);Q.position.set(0,.8,2.1),n.add(Q);let pt=new D.Object3D;pt.position.set(0,0,14),n.add(pt),Q.target=pt,n.traverse(it=>{it.isMesh&&it.material!==gf&&(it.castShadow=!0)});let G=0,mt=0,Ct={group:n,driver:w,walker:N,door:b,wheel:x,bag:k,spot:Q,setSteer(it){G=it;for(let Rt of P)Rt.front&&(Rt.pivot.rotation.y=it*.5);x.rotation.z=-it*2.2},roll(it){mt+=it/.31;for(let Rt of P)Rt.spin.rotation.x=mt},setBrake(it){v.emissiveIntensity=it?2.4:.4},setNight(it){y.emissiveIntensity=.5+it*2.5,Q.intensity=it*60,m.emissiveIntensity=.1+it*1.2},setDoor(it){b.rotation.y=-1.1*it},setDriverVisible(it){w.visible=it},seatPassenger(it){return X&&n.remove(X),X=An(qn(it.seed,it),"happy"),X.scale.setScalar(E),gh(X,"sit"),X.position.set(-.38,.1,-.88),n.add(X),X},clearPassenger(){X&&(n.remove(X),X=null)},get pax(){return X},setDriver:B,anim(it,Rt,It={}){Qn(w,it,Rt);let st=w.userData,F=st.arms;for(let z of[0,1])F[z].sh.rotation.x=-1.18,F[z].el.rotation.x=-.45,F[z].sh.rotation.z=(z?-1:1)*(.28-G*.35*(z?-1:1));st.head.rotation.y=It.look||Math.sin(it*.4)*.08,X&&Qn(X,it,Rt)},world(it,Rt,It){return new D.Vector3(it,Rt,It).applyMatrix4(n.matrixWorld)},dispose(){s.remove(n),s.remove(N)}};return Ct}var zg="kasb-taksi-v1",be=s=>Math.round(s).toLocaleString("ru-RU"),xf=s=>(s*co/1e3).toFixed(1).replace(".",","),as=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),mi=(s,t,e)=>Math.max(t,Math.min(e,s)),yf=s=>{let t=Math.floor(s/60)%24,e=Math.floor(s%60);return String(t).padStart(2,"0")+":"+String(e).padStart(2,"0")},vM=s=>Math.round(s/100)*100;function Eh(){return{v:1,day:0,ayol:!1,petrol:5,cng:1.5,pp:12500,cp:5800,rating:4.86,rn:30,belt:!1,days:[],ended:!1}}async function _M(s,t={}){if(!document.getElementById("hk-css")){let A=document.createElement("style");A.id="hk-css",A.textContent=_f,document.head.appendChild(A)}let e=document.createElement("div");e.className="hk tk",e.setAttribute("role","application"),e.setAttribute("aria-label","Taksi haydovchisi: 5 kun"),e.innerHTML=`
  <canvas class="hk-cv" tabindex="0" aria-label="Shahar ko\u02BBchalari va taksi mashinasining 3D ko\u02BBrinishi"></canvas>
  <header class="hk-top">
    <div class="hk-me"><img alt=""><div><b>Taksi haydovchisi</b><span class="tk-date">Yuklanmoqda\u2026</span></div></div>
    <div class="hk-ms tk-ms"></div>
    <div class="hk-btns"><button class="hk-b" data-a="belt" aria-pressed="false">Kamar (B)</button><button class="hk-b" data-a="cam">Kamera (C)</button><button class="hk-b" data-a="help">Qoidalar</button><button class="hk-b" data-a="exit">Chiqish</button></div>
  </header>
  <canvas class="tk-map" width="340" height="340" aria-label="Shahar xaritasi"></canvas>
  <div class="tk-nav" hidden><b></b><span></span></div>
  <div class="tk-dash">
    <div class="tk-spd"><b>0</b><small>km/soat</small></div>
    <div class="tk-lim" title="Tezlik chegarasi"><span>60</span></div>
    <div class="tk-fuel"><div><small>Benzin</small><i><u></u></i><em></em></div><div><small>Metan</small><i><u></u></i><em></em></div></div>
    <div class="tk-belt" title="Xavfsizlik kamari">Kamar</div>
  </div>
  <section class="tk-phone" aria-live="polite"><div class="tk-ph-h"><b>Buyurtmalar</b><span class="tk-ph-s">Liniyada</span></div><div class="tk-ph-b"></div></section>
  <div class="hk-fxs tk-toasts" aria-live="assertive"></div>
  <div class="tk-bub" hidden><b></b><span></span></div>
  <button class="tk-act" hidden></button>
  <div class="tk-touch" hidden><div class="l"><button data-k="left" aria-label="Chapga">\u25C0</button><button data-k="right" aria-label="O\u02BBngga">\u25B6</button></div><div class="r"><button data-k="brake" aria-label="Tormoz">Tormoz</button><button data-k="gas" aria-label="Gaz">Gaz</button></div></div>
  <div class="hk-fade"></div>
  <div class="hk-ov" hidden></div>`,s.appendChild(e);let n=document.createElement("style");n.textContent=`.tk{--t:#1d4f91;--t2:#163c6e;--gold:#f2c14e;background:#a9d6ea}
  .tk .hk-top{background:linear-gradient(180deg,rgba(18,40,72,.95),rgba(24,56,98,.86))}
  .tk-ms .hk-m{min-width:96px}.tk-ms .hk-m b{font:700 15px Rubik,sans-serif}
  .tk-map{position:absolute;right:12px;top:calc(var(--topH,64px) + 10px);width:170px;height:170px;border-radius:16px;background:#dfe6ea;box-shadow:0 10px 26px -12px rgba(0,0,0,.55);z-index:2;border:3px solid rgba(255,255,255,.9)}
  .tk-nav{position:absolute;left:50%;top:calc(var(--topH,64px) + 10px);transform:translateX(-50%);z-index:3;background:#10242a;color:#fff;border-radius:14px;padding:7px 14px;display:flex;gap:10px;align-items:center;font:600 14px Inter,sans-serif;box-shadow:0 10px 24px -12px rgba(0,0,0,.6);white-space:nowrap}
  .tk-nav b{font:800 22px Rubik,sans-serif;line-height:1}.tk-nav[hidden]{display:none}
  .tk-dash{position:absolute;left:12px;bottom:12px;z-index:3;display:flex;gap:8px;align-items:flex-end;pointer-events:none}
  .tk-spd{width:92px;height:92px;border-radius:50%;background:rgba(16,24,34,.88);color:#fff;display:grid;place-items:center;align-content:center;box-shadow:0 10px 24px -10px rgba(0,0,0,.6);border:3px solid rgba(255,255,255,.25)}
  .tk-spd b{font:800 32px Rubik,sans-serif;line-height:1}.tk-spd small{font-size:11px;opacity:.8}.tk-spd.over{border-color:#ff5a4a;background:rgba(120,20,16,.9)}
  .tk-lim{width:52px;height:52px;border-radius:50%;background:#fff;border:7px solid #d62f2f;display:grid;place-items:center;font:800 19px Rubik,sans-serif;color:#111;box-shadow:0 6px 16px -8px rgba(0,0,0,.6)}
  .tk-fuel{background:rgba(255,253,246,.94);border-radius:14px;padding:7px 10px;display:grid;gap:5px;min-width:150px;box-shadow:0 10px 24px -14px rgba(0,0,0,.6)}
  .tk-fuel div{display:grid;grid-template-columns:48px 1fr auto;gap:6px;align-items:center;font-size:11.5px}.tk-fuel i{height:7px;border-radius:4px;background:#e1e6ea;overflow:hidden;display:block}.tk-fuel u{display:block;height:100%;background:#1d4f91;border-radius:4px}
  .tk-fuel div:nth-child(2) u{background:#2f9a5c}.tk-fuel em{font-style:normal;font-weight:700;font-size:11.5px}.tk-fuel .low u{background:#d62f2f}
  .tk-belt{background:#d62f2f;color:#fff;border-radius:12px;padding:8px 10px;font:700 12.5px Rubik,sans-serif}.tk-belt.on{background:#2f9a5c}
  .tk-phone{position:absolute;right:12px;top:calc(var(--topH,64px) + 192px);width:250px;z-index:3;background:#111820;color:#fff;border-radius:20px;padding:8px;box-shadow:0 14px 34px -12px rgba(0,0,0,.7);border:3px solid #2a3440}
  .tk-ph-h{display:flex;justify-content:space-between;align-items:center;padding:2px 6px 6px;font-size:12px}.tk-ph-h b{font:700 13.5px Rubik,sans-serif}.tk-ph-s{color:#8ff0b8}
  .tk-ph-b{background:#f6f8fa;color:#10242a;border-radius:14px;padding:10px;font-size:13px;min-height:70px}
  .tk-ph-b .ty{display:flex;gap:6px;align-items:center;font:800 13px Rubik,sans-serif;margin-bottom:4px}.tk-ph-b .ty i{font-style:normal;border-radius:7px;padding:1px 7px;color:#fff;background:#1d4f91;font-size:11.5px}.tk-ph-b .ty i.f{background:#c0392b}
  .tk-ph-b .pr{font:800 22px Rubik,sans-serif;margin:4px 0}.tk-ph-b .sg{background:#ffe7a3;border-radius:6px;padding:0 6px;font-size:11.5px;font-weight:700;margin-left:4px}
  .tk-ph-b .ln{display:flex;justify-content:space-between;color:#45606a;font-size:12px;margin:2px 0;gap:8px}.tk-ph-b .ln b{color:#10242a;text-align:right}
  .tk-ph-b .tm{height:5px;background:#dfe5ea;border-radius:3px;overflow:hidden;margin:6px 0}.tk-ph-b .tm u{display:block;height:100%;background:#1d4f91}
  .tk-ph-b .bt{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}.tk-ph-b button{min-height:40px;border-radius:11px;border:2px solid #1d4f91;background:#fff;font:700 13px Rubik,sans-serif;color:#1d4f91}.tk-ph-b button.ok{background:#1d4f91;color:#fff}
  .tk-ph-b .st{font:700 14px Rubik,sans-serif}.tk-ph-b .mu{color:#56707a;font-size:12px}
  .tk-bub{position:absolute;left:50%;bottom:120px;transform:translateX(-50%);z-index:3;background:#fff;border-radius:16px;padding:9px 14px;max-width:min(520px,calc(100vw - 32px));box-shadow:0 12px 30px -14px rgba(0,0,0,.6);font-size:14px}
  .tk-bub b{display:block;font:700 12.5px Rubik,sans-serif;color:#1d4f91}.tk-bub[hidden]{display:none}
  .tk-act{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:4;min-height:52px;padding:10px 22px;border-radius:16px;border:0;background:#f2c14e;color:#10242a;font:800 16px Rubik,sans-serif;box-shadow:0 10px 24px -10px rgba(0,0,0,.6)}.tk-act[hidden]{display:none}
  .tk-toasts{top:calc(var(--topH,64px) + 64px)}
  .tk-fine{background:#fff;border-left:6px solid #d62f2f;border-radius:12px;padding:8px 12px;box-shadow:0 12px 30px -14px rgba(0,0,0,.7);font-size:13.5px;animation:hkfx 4.2s forwards;max-width:520px}
  .tk-fine b{display:block;font:800 14px Rubik,sans-serif;color:#a32b22}.tk-fine.w{border-left-color:#e0952a}.tk-fine.w b{color:#9a5a00}.tk-fine.ok{border-left-color:#2f9a5c}.tk-fine.ok b{color:#1b6e3c}
  @keyframes hkfx{0%{opacity:0;transform:translateY(-6px)}8%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}
  .tk-touch{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;justify-content:space-between;padding:10px;pointer-events:none}.tk-touch[hidden]{display:none}
  .tk-touch .l,.tk-touch .r{display:flex;gap:10px;pointer-events:auto}.tk-touch button{width:76px;height:76px;border-radius:22px;border:2px solid rgba(255,255,255,.6);background:rgba(16,24,34,.62);color:#fff;font:800 20px Rubik,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
  .tk-touch .r button{width:84px;font-size:14px}.tk-touch button[data-k=gas]{background:rgba(29,79,145,.8)}.tk-touch button.on{background:#f2c14e;color:#10242a}
  .tk .md table{width:100%;border-collapse:collapse;font-size:14px;margin:8px 0}.tk .md td{padding:5px 6px;border-bottom:1px solid #e3e7ea}.tk .md td:last-child{text-align:right;font-weight:700;white-space:nowrap}.tk .md tr.t td{font:800 15px Rubik,sans-serif;border-top:2px solid #10242a}.tk .md .neg{color:#a32b22}.tk .md .pos{color:#1b6e3c}
  .tk .md .src{font-size:11.5px;color:#56707a;margin-top:10px}.tk .md .opts{display:grid;gap:8px;margin:10px 0}.tk .md .opts button{min-height:48px;border-radius:13px;border:2px solid var(--line);background:#fff;font:700 14px Rubik,sans-serif;display:flex;justify-content:space-between;align-items:center;padding:8px 14px}
  .tk .md .opts button:disabled{opacity:.45}.tk .md kbd{font:700 12px ui-monospace,monospace;background:#eef2f5;border:1px solid #cfd8de;border-radius:5px;padding:1px 5px}
  .tk .md .keys{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:13.5px;margin:8px 0}
  @media (max-width:900px),(pointer:coarse){.tk-map{width:120px;height:120px;top:auto;bottom:100px;right:8px}.tk-phone{top:calc(var(--topH,64px) + 8px);right:8px;width:min(240px,calc(100vw - 16px))}.tk-dash{bottom:auto;top:calc(var(--topH,64px) + 8px);left:8px;flex-wrap:wrap;max-width:46vw}.tk-spd{width:70px;height:70px}.tk-spd b{font-size:24px}.tk-lim{width:42px;height:42px;font-size:15px;border-width:5px}.tk-fuel{min-width:0;width:150px}.tk-act{bottom:102px}.tk-bub{bottom:190px}.tk .hk-btns .hk-b{min-height:34px;padding:4px 8px;font-size:12px}.tk-nav{top:auto;bottom:196px;font-size:12.5px}}`,e.appendChild(n);let i=A=>e.querySelector(A),r=i(".hk-cv"),a=i(".hk-ov"),o=i(".hk-top"),l=i(".tk-ms"),c=i(".tk-ph-b"),h=i(".tk-ph-s"),d=i(".tk-toasts"),u=i(".tk-act"),f=i(".tk-bub"),m=i(".tk-map"),x=i(".tk-nav"),g=i(".hk-fade");a.hidden=!1,a.innerHTML='<div class="md"><h2>Shahar yuklanmoqda\u2026</h2><p class="sub">Ko\u02BBchalar, svetoforlar va taksi mashinasi tayyorlanmoqda.</p></div>';try{await document.fonts.load("800 40px Rubik")}catch{}let p=()=>e.style.setProperty("--topH",o.offsetHeight+"px");new ResizeObserver(p).observe(o),p();let _=window.innerWidth<760||/Android|iPhone|iPad/i.test(navigator.userAgent),y=matchMedia("(pointer: coarse)").matches||t.touch,v=gg(r,{lowPower:_,keep:!!t.keep}),P=v.renderer;P.shadowMap.type=D.PCFShadowMap;let b=new D.Scene;b.background=new D.Color("#a9d6ea"),b.fog=new D.Fog("#a9d6ea",160,620);let I=new D.HemisphereLight("#eaf4ff","#6b7a55",1.15);b.add(I);let C=new D.DirectionalLight("#fff3dc",2.3);C.castShadow=!0,C.shadow.mapSize.set(_?1024:2048,_?1024:2048);let E=C.shadow.camera;E.left=-70,E.right=70,E.top=70,E.bottom=-70,E.near=10,E.far=260,C.shadow.bias=-6e-4,b.add(C),b.add(C.target);let S=new D.PerspectiveCamera(60,1,.1,2400),w=kg(b,{lowPower:_}),N=Lg(b,w,_?18:34,{lowPower:_}),B=Dg(b,w,_?10:24,{lowPower:_}),X=null;try{X=JSON.parse(localStorage.getItem(zg)||"null")}catch{}let k=Eh(),Q=()=>{try{localStorage.setItem(zg,JSON.stringify(k))}catch{}},pt=()=>wh[k.ayol?"f":"m"],G=Ug(b,pt(),{lowPower:_}),mt=new D.Group;b.add(mt),mt.visible=!1;let Ct=new D.MeshBasicMaterial({color:"#30d158",transparent:!0,opacity:.32,depthWrite:!1}),it=new D.Mesh(new D.CylinderGeometry(1.6,1.6,26,20,1,!0),Ct);it.position.y=13,mt.add(it);let Rt=new D.MeshBasicMaterial({color:"#30d158",transparent:!0,opacity:.7,depthWrite:!1,side:D.DoubleSide}),It=new D.Mesh(new D.RingGeometry(4.2,5,36),Rt);It.rotation.x=-Math.PI/2,It.position.y=.06,mt.add(It);let st=(A,q,nt)=>{mt.visible=A!=null,A!=null&&(mt.position.set(A,0,q),Ct.color.set(nt),Rt.color.set(nt))},F={x:0,z:0,h:0,v:0,steer:0},z=null,j=!1,Tt=!1,kt=0,Xt=0,Gt=0,dt={},Et=[],U=(A,q)=>new Promise(nt=>Et.push({t:0,sec:t.fast?.01:A,fn:q,res:nt})),O=A=>U(A,()=>{}),H=!1;function rt(){let A=ni[k.day];z={day:k.day,t:0,h0:A.h,gross:0,comm:0,fuel:0,tips:0,fines:[],warns:{},trips:0,food:0,ratings:[],order:null,offer:null,offerT:4,lastFine:{},wrongT:0,inBox:null,radarIn:{},crossHit:new Set,refuels:0,over:!1},k.belt=!1;let q=w.blockAt(2,4).sides.find(nt=>nt.s==="n");F.x=q.x-14,F.z=q.z,F.h=Math.PI/2,F.v=0,F.steer=0,tt(A.light)}function tt(A){let q=A==="night"?1:0,nt=A==="eve"?1:0,lt=q?"#0d1828":nt?"#e9b98f":"#a9d6ea";b.background.set(lt),b.fog.color.set(lt),e.style.background=lt,I.intensity=q?.28:nt?.85:1.15,I.color.set(q?"#7f9cc9":nt?"#ffd9b8":"#eaf4ff"),C.intensity=q?.25:nt?1.6:2.3,C.color.set(q?"#9fb6ff":nt?"#ffb070":"#fff3dc"),k._sunDir=q?[-.3,1,-.4]:nt?[-1,.38,.3]:[.5,1,.35],w.setNight(q?1:nt?.35:0),G.setNight(q?1:nt?.3:0),P.toneMappingExposure=q?1.25:1.05}function ft(A,q,nt=""){let lt=document.createElement("div");for(lt.className="tk-fine "+nt,lt.innerHTML=`<b>${as(A)}</b>${as(q)}`,d.prepend(lt),setTimeout(()=>lt.remove(),4300);d.children.length>3;)d.lastChild.remove()}let $=0;function T(A,q,nt=4){f.hidden=!1,f.querySelector("b").textContent=A,f.querySelector("span").textContent=q,$=nt}function M(A,q){let nt=Ks(A);z.fines.push({id:A,sum:nt,why:q}),ft("Kamera qayd etdi: "+Js[A].n,`${be(nt)} so\u02BBm (${String(Js[A].k).replace(".",",")} BHM). ${q||""}`),pn(!0)}function V(A,q,nt){z.warns[A]&&Gt-z.warns[A]<12||(z.warns[A]=Gt,ft(q,nt,"w"))}let K=(A,q,nt)=>w.cams.some(lt=>Math.hypot(lt.x-A,lt.z-q)<nt)||w.radars.some(lt=>Math.hypot(lt.x-A,lt.z-q)<nt*.7),et=Math.random,W=A=>A[Math.floor(et()*A.length)],gt=(A,q)=>Math.abs(A.x-q.x)+Math.abs(A.z-q.z),At=()=>(z.h0*60+z.t)/60;function Mt(){let A=et()<(k.day===1?.45:.3),q=w.pois,nt,lt,xt=null,St="uy",wt={x:F.x,z:F.z};if(A){let rn=q.filter(Xe=>Xe.kind==="taom"||Xe.kind==="dori"&&et()<.5||Xe.kind==="dokon"),Ae=W(rn.filter(Xe=>gt(Xe.spot,wt)>60&&gt(Xe.spot,wt)<420))||W(rn);nt=Ae.spot,xt=Ae;let Ue=w.spots.filter(Xe=>Xe.block.kind==="uy"&&gt(Xe,nt)>170&&gt(Xe,nt)<560);lt=W(Ue)}else{let rn=w.spots.filter(Ae=>gt(Ae,wt)>50&&gt(Ae,wt)<300);if(nt=W(rn),et()<.6){let Ae=W(q.filter(Ue=>gt(Ue.spot,nt)>180&&gt(Ue.spot,nt)<620));Ae&&(lt=Ae.spot,xt=Ae,St=Ae.kind)}lt||(lt=W(w.spots.filter(Ae=>Ae.block.kind==="uy"&&gt(Ae,nt)>180&&gt(Ae,nt)<620)),St="uy")}if(!nt||!lt)return null;let Vt=gt(nt,lt)*1.08,Zt=Vt*co/1e3,Jt=Zt/21*60,de=At(),ue=ni[k.day].peak,we=ue&&de>=ue[0]&&de<ue[1]?[1.2,1.3,1.4][Math.floor(et()*3)]:1,Te=vM((ss.min+Zt*ss.km+Jt*ss.minute)*we),le=et()<.5,We=W(A?Cg:le?Eg:wg);return{food:A,from:nt,to:lt,dest:xt,kind:St,d:Vt,mins:Jt,price:Te,surge:we,cash:et()<.45,who:We,female:le,seed:500+Math.floor(et()*900),t:15,toPick:gt(wt,nt)*1.1,rush:!A&&et()<.25,bribe:!A&&et()<.14}}function se(A){let q=A.block,nt=q.addr[A.s],lt=q.pois.find(xt=>xt.spot===A);return lt?lt.n+", "+nt:nt+", "+(q.bi*7+q.bj+3)+"-uy"}function _t(){let A=z.offer;c.innerHTML=`<div class="ty">${A.food?`<i class="f">Yetkazish</i>${as(A.who)}`:`<i>Yo\u02BBlovchi</i>${as(A.who)}`}</div>
      <div class="pr">${be(A.price)} so\u02BBm${A.surge>1?`<span class="sg">talab \xD7${String(A.surge).replace(".",",")}</span>`:""}</div>
      <div class="ln"><span>${A.food?"Do\u02BBkongacha":"Mijozgacha"}</span><b>${xf(A.toPick)} km</b></div>
      <div class="ln"><span>Safar</span><b>${xf(A.d)} km \xB7 ~${Math.round(A.mins)} daq</b></div>
      <div class="ln"><span>Qayerdan</span><b>${as(se(A.from))}</b></div>
      <div class="ln"><span>To\u02BBlov</span><b>${A.cash?"Naqd":"Karta"}</b></div>
      <div class="tm"><u style="width:${A.t/15*100}%"></u></div>
      <div class="bt"><button data-a="no">Rad etish (Q)</button><button class="ok" data-a="yes">Qabul (E)</button></div>`,h.textContent="Yangi buyurtma"}function Dt(A){c.innerHTML=`<div class="st">${A||"Buyurtma kutilmoqda\u2026"}</div><div class="mu">Tarif \xAB${ss.name}\xBB: ${be(ss.min)} so\u02BBm + ${be(ss.km)} so\u02BBm/km + ${be(ss.minute)} so\u02BBm/daq. Komissiya taxminan ${Math.round(lo*100)}%.</div>`,h.textContent="Liniyada"}function jt(){let A=z.order;if(!A)return Dt();let q={pick:A.food?"Do\u02BBkonga boring":"Mijozga boring",board:A.food?"Buyurtma olinmoqda\u2026":"Mijoz o\u02BBtirmoqda\u2026",drop:A.food?"Mijozga yetkazing":"Manzilga olib boring",out:"Yakunlanmoqda\u2026"}[A.st],nt=A.st==="pick"||A.st==="board"?A.from:A.to;c.innerHTML=`<div class="ty">${A.food?`<i class="f">Yetkazish</i>${as(A.who)}`:`<i>Yo\u02BBlovchi</i>${as(A.who)}`}</div><div class="st">${q}</div>
      <div class="ln"><span>Manzil</span><b>${as(se(nt))}</b></div><div class="ln"><span>Narx</span><b>${be(A.price)} so\u02BBm \xB7 ${A.cash?"naqd":"karta"}</b></div>
      <div class="ln"><span>Qoldi</span><b class="tk-left">\u2026</b></div>${A.st==="pick"?'<div class="bt" style="grid-template-columns:1fr"><button data-a="cancel">Bekor qilish</button></div>':""}`,h.textContent=A.st==="drop"?"Safarda":"Buyurtmada"}function ee(){Math.abs(F.v)<1.5||(K(F.x,F.z,45)&&(!z.lastFine.phone||Gt-z.lastFine.phone>60)?(z.lastFine.phone=Gt,M("phone","Buyurtmani mashinani to\u02BBxtatib qabul qiling.")):V("phone","Harakatda telefon: xavfli",`Kamera ko\u02BBrsa ${be(Ks("phone"))} so\u02BBm jarima. Avval to\u02BBxtang.`))}function Ht(){if(!z.offer||z.order)return;ee();let A=z.offer;z.offer=null,A.st="pick",A.t0=z.t,A.pickBy=z.t+A.toPick*co/1e3/20*60*2+12,A.ev={hit:0,red:0,speed:0,late:!1},z.order=A,A.food||(A.ped=An(qn(A.seed,{female:A.female}),"calm"),A.ped.scale.setScalar(.86),A.ped.position.set(A.from.wx,Pt,A.from.wz),A.ped.rotation.y=Math.atan2(A.from.x-A.from.wx,A.from.z-A.from.wz),b.add(A.ped)),st(A.from.x,A.from.z,"#30d158"),jt()}function ge(){z.offer&&(ee(),z.offer=null,z.offerT=5+et()*5,Dt())}function oe(A){let q=z.order;q&&(q.ped&&b.remove(q.ped),z.order=null,st(null),z.offerT=6,Dt(A))}async function Pe(){let A=z.order;if(H=!0,A.st="board",jt(),F.v=0,A.food)await Nt(new D.Vector3(A.from.wx,Pt,A.from.wz),2.2,()=>T(A.dest?A.dest.n:"Do\u02BBkon","Buyurtma tayyor, mana sumkangiz!",2.5)),G.bag.visible=!0;else{let q=A.ped,nt=G.world(-1.25,0,-.88);T(A.who,A.rush?W(Tg):W(pf[A.kind]||pf.uy),4),await ct(q,nt.x,nt.z,1.6),b.remove(q),A.ped=null,G.seatPassenger({seed:A.seed,female:A.female}),await O(.4)}A.st="drop",A.t1=z.t,st(A.to.x,A.to.z,"#2f8cff"),jt(),H=!1,A.bribe&&setTimeout(()=>{z.order===A&&A.st==="drop"&&Y(A)},6e3)}function Y(A){T(A.who,ho.q,7),c.insertAdjacentHTML("beforeend",`<div class="bt tk-br"><button data-a="br-no">${ho.no}</button><button data-a="br-yes">${ho.yes}</button></div>`)}async function Ut(){let A=z.order;H=!0,A.st="out",jt(),F.v=0;let q=z.t-A.t1,nt=q>A.mins*(A.food?1.5:1.8)+6,lt=5-Math.min(2,A.ev.hit)-(A.ev.red?1:0)-(A.ev.speed>4?.5:0)-(nt?1:0)-(A.rush&&q>A.mins*1.2+3?.5:0);if(lt=mi(Math.round(lt*2)/2,1,5),A.food)await Nt(new D.Vector3(A.to.wx,Pt,A.to.wz),1.4,()=>T(A.who+" buyurtmachisi",lt>=4?"Rahmat, issiqqina ekan!":"Biroz sovib qolibdi\u2026",2.5)),G.bag.visible=!1;else{G.clearPassenger();let St=An(qn(A.seed,{female:A.female}),lt>=4?"happy":"calm");St.scale.setScalar(.86);let wt=G.world(-1.25,0,-.88);St.position.set(wt.x,Pt,wt.z),b.add(St),T(A.who,lt>=4?W(Ag):W(Rg),3);let Vt=A.to.wx+(A.to.s==="w"?6:A.to.s==="e"?-6:0),Zt=A.to.wz+(A.to.s==="n"?6:A.to.s==="s"?-6:0);ct(St,Vt,Zt,1.4).then(()=>b.remove(St)),await O(.8)}let xt=A.bribeOk&&A.ev.red?ho.tip:0;z.gross+=A.price,z.comm+=A.price*lo,z.tips+=xt,z.trips++,A.food&&z.food++,z.ratings.push(lt),k.rating=(k.rating*k.rn+lt)/(k.rn+1),k.rn=Math.min(60,k.rn+1),ft(`+${be(A.price)} so\u02BBm ${A.cash?"naqd":"kartaga"}`,`Komissiya ${be(A.price*lo)} so\u02BBm ushlandi. Baho: ${"\u2605".repeat(Math.floor(lt))}${lt%1?"\xBD":""} (${String(lt).replace(".",",")})${xt?`. Choychaqa: ${be(xt)} so\u02BBm`:""}`,"ok"),z.order=null,st(null),z.offerT=3+et()*4,Dt(),pn(!0),H=!1}function ct(A,q,nt,lt=1.4){let xt=A.position.x,St=A.position.z,wt=Math.hypot(q-xt,nt-St);return A.rotation.y=Math.atan2(q-xt,nt-St),A.userData.anim="walk",U(Math.max(.3,wt/lt),Vt=>{A.position.x=xt+(q-xt)*Vt,A.position.z=St+(nt-St)*Vt,A.position.y=yt(A.position.x,A.position.z)?Pt:0}).then(()=>{A.userData.anim="idle"})}let yt=(A,q)=>w.colliders.some(nt=>A>nt.x0&&A<nt.x1&&q>nt.z0&&q<nt.z1);async function Nt(A,q,nt){let lt=G.walker;G.group.updateMatrixWorld(!0),await U(.35,wt=>G.setDoor(wt));let xt=G.world(1.35,0,.05);G.setDriverVisible(!1),lt.visible=!0,lt.position.set(xt.x,0,xt.z),await ct(lt,A.x,A.z,1.8),nt&&nt(),await O(q),G.group.updateMatrixWorld(!0);let St=G.world(1.35,0,.05);await ct(lt,St.x,St.z,1.8),lt.visible=!1,G.setDriverVisible(!0),await U(.35,wt=>G.setDoor(1-wt))}function Ft(){return w.stations.find(A=>F.x>A.x0&&F.x<A.x1&&F.z>A.z0-2&&F.z<A.z1+1)}async function ae(A){if(H||!j)return;j=!1;let q=A.kind==="metan",nt=q?ei.cng-k.cng:ei.tank-k.petrol,lt=q?2+Math.floor(et()*5):0,xt=q?[["full",nt]]:[["10",Math.min(10,nt)],["20",Math.min(20,nt)],["full",nt]],St=Ne(`<div class="yr">${q?"METAN SHOXOBCHASI":"YOQILG\u02BBI QUYISH SHOXOBCHASI"}</div><h2>${q?"Metan quyish":"Benzin AI-92"}</h2>
      <p>Narx: <b>${be(A.price)} so\u02BBm</b> ${q?"1 kub metr":"1 litr"}. ${q?`Ballonda: ${k.cng.toFixed(1).replace(".",",")} / ${ei.cng} m\xB3.`:`Bakda: ${k.petrol.toFixed(1).replace(".",",")} / ${ei.tank} litr.`}</p>
      ${q?`<p class="sub">Navbatda ${lt} ta mashina turibdi: taxminan ${lt*5} daqiqa kutasiz. Bu vaqtda buyurtma olmaysiz.</p>`:`<p class="sub">Toshkentda 14-dekabr holatiga AI-92 narxi shoxobchaga qarab ${be(12300)} \u2013 ${be(14800)} so\u02BBm.</p>`}
      <div class="opts">${xt.map(([ue,we])=>`<button data-v="${ue}" ${we<.5||q&&z.order&&z.order.st==="drop"&&!z.order.food?"disabled":""}><span>${ue==="full"?"To\u02BBldirish":ue+" litr"} (${we.toFixed(1).replace(".",",")} ${q?"m\xB3":"l"})</span><b>${be(we*A.price)} so\u02BBm</b></button>`).join("")}</div>
      ${q&&z.order&&z.order.st==="drop"&&!z.order.food?'<p class="sub">Yo\u02BBlovchi bilan metan shoxobchasida navbat kutib bo\u02BBlmaydi: avval uni manzilga yetkazing.</p>':""}
      <div class="acts"><button class="mbtn" data-v="x">Ortga</button></div>`),wt=await $e(St,"[data-v]");if(me(),wt==="x"){j=!0;return}let Vt=xt.find(ue=>ue[0]===wt)[1],Zt=Vt*A.price;j=!0,H=!0,F.v=0;let Jt=A.pumps.reduce((ue,we)=>Math.hypot(we.x-F.x,we.z-F.z)<Math.hypot(ue.x-F.x,ue.z-F.z)?we:ue),de=q?k.cng:k.petrol;await Nt(new D.Vector3(Jt.x+(F.x>Jt.x?1.1:-1.1),0,Jt.z),2.4,()=>{U(2.2,ue=>{q?k.cng=de+Vt*ue:k.petrol=de+Vt*ue})}),q?(k.cp=(de*k.cp+Vt*A.price)/(de+Vt),k.cng=de+Vt):(k.pp=(de*k.pp+Vt*A.price)/(de+Vt),k.petrol=de+Vt),z.refuels++,z.t+=q?lt*5+6:5,ft((q?"Metan quyildi: ":"Benzin quyildi: ")+Vt.toFixed(1).replace(".",",")+(q?" m\xB3":" litr"),`${be(Zt)} so\u02BBm to\u02BBlandi${q?`, navbatda ${lt*5} daqiqa ketdi`:""}. Kunlik hisobga faqat sarflangan yoqilg\u02BBi yoziladi.`,"ok"),H=!1,pn(!0)}async function ze(){j=!1;let A=w.stations.find(lt=>lt.id==="b"),q=5,nt=Ne(`<h2>Yoqilg\u02BBi tugadi</h2><p>Mashina yo\u02BBlda to\u02BBxtab qoldi. Tanish haydovchi kanistrda 5 litr benzin olib keladi: benzin narxi ${be(A.price*q)} so\u02BBm, kutish taxminan 20 daqiqa.</p><div class="acts"><button class="mbtn pri" data-v="ok">Kutaman</button></div>`);await $e(nt,"[data-v]"),me(),k.pp=(k.petrol*k.pp+q*A.price)/(k.petrol+q),k.petrol+=q,z.t+=20,j=!0,pn(!0)}function Ne(A,q=""){return a.hidden=!1,a.innerHTML=`<div class="md ${q}">${A}</div>`,a.firstElementChild}function me(){a.hidden=!0,a.innerHTML="",r.focus()}function $e(A,q){return new Promise(nt=>{A.querySelectorAll(q).forEach(xt=>xt.onclick=()=>nt(xt.dataset.v));let lt=A.querySelector(q+":not([disabled])");lt&&!t.fast&&lt.focus()})}function Cn(){let A=j;j=!1;let q=Ne(`<div class="yr">QOIDALAR VA RAQAMLAR</div><h2>Taksi haydovchisi</h2>
      <div class="keys"><kbd>W / \u2191</kbd><span>gaz</span><kbd>S / \u2193</kbd><span>tormoz, to\u02BBxtaganda orqaga</span><kbd>A D / \u2190 \u2192</kbd><span>rul</span><kbd>E</kbd><span>buyurtmani qabul qilish, yoqilg\u02BBi quyish</span><kbd>Q</kbd><span>buyurtmani rad etish</span><kbd>B</kbd><span>xavfsizlik kamari</span><kbd>C</kbd><span>kamera: orqadan yoki salondan</span></div>
      <table>${Ig.map(([nt,lt])=>`<tr><td><b>${nt}</b></td><td style="text-align:left;font-weight:400;white-space:normal">${lt}</td></tr>`).join("")}</table>
      <table><tr><td colspan="2"><b>Jarimalar (1 BHM = ${be(44e4)} so\u02BBm, 2026-yil 1-sentabrdan)</b></td></tr>${Object.keys(Js).map(nt=>`<tr><td>${Js[nt].n}</td><td>${be(Ks(nt))} so\u02BBm</td></tr>`).join("")}</table>
      <p class="src">Manbalar: BHM (2026-yil 1-sentabrdan) va jarimalar jadvali (kursiv.media, 25.06.2026), piyodalar o\u02BBtish joyi va 15 kunlik 50% chegirma (osonprava.uz), Yandex Go \xABStart\xBB tarifi Toshkentda (voyage.uz, 20.10.2026), servis komissiyasi 14,6% (spot.uz), benzin narxlari (kursiv.media, 14.12.2026), metan narxi (spot.uz, 1.06.2026). Yoqilg\u02BBi sarfi va yetkazish to\u02BBlovi o\u02BByin uchun taxminiy. Shahar xaritasi shartli: ko\u02BBcha nomlari Toshkentdan olingan, joylashuvi o\u02BByin uchun.</p>
      <div class="acts"><button class="mbtn pri" data-v="ok">Davom etish</button></div>`,"pn");$e(q,"[data-v]").then(()=>{me(),j=A})}let Xr="";function js(){return z?z.gross-z.comm-z.fuel+z.tips-z.fines.reduce((A,q)=>A+q.sum/2,0):0}function pn(A){if(!z)return;let q=ni[k.day]||ni[4];i(".tk-date").textContent=`${k.day+1}-kun \xB7 ${q.n}, ${yf(z.h0*60+z.t)}`;let nt=[Math.round(js()),z.trips,k.rating.toFixed(2),z.fines.length].join();nt===Xr&&!A||(Xr=nt,l.innerHTML=[["Bugun sof",be(js())+" so\u02BBm",js()>=q.goal?"ok":""],["Reja",be(q.goal),""],["Reyting","\u2605 "+k.rating.toFixed(2).replace(".",","),k.rating<4.6?"bad":""],["Safarlar",z.trips,""],["Jarimalar",z.fines.length,z.fines.length?"bad":""]].map(([lt,xt,St])=>`<div class="hk-m ${St}"><small><span>${lt}</span><b>${xt}</b></small></div>`).join(""))}let Qs={ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"brake"},os=A=>{if(!e.isConnected)return;let q=A.type==="keydown";Qs[A.code]&&(dt[Qs[A.code]]=q,a.hidden&&A.preventDefault()),!(!q||!a.hidden)&&(A.code==="KeyE"&&Oi(),A.code==="KeyQ"&&ge(),A.code==="KeyB"&&Fi(),A.code==="KeyC"&&(kt=(kt+1)%2),A.code==="Escape"&&Cn())};window.addEventListener("keydown",os),window.addEventListener("keyup",os),e.querySelectorAll(".tk-touch button").forEach(A=>{let q=A.dataset.k,nt=xt=>{xt.preventDefault(),dt[q]=!0,A.classList.add("on")},lt=xt=>{xt.preventDefault(),dt[q]=!1,A.classList.remove("on")};A.addEventListener("pointerdown",nt),A.addEventListener("pointerup",lt),A.addEventListener("pointercancel",lt),A.addEventListener("pointerleave",lt)}),y&&(i(".tk-touch").hidden=!1);function Fi(){k.belt=!k.belt,e.querySelector("[data-a=belt]").setAttribute("aria-pressed",k.belt),i(".tk-belt").classList.toggle("on",k.belt),i(".tk-belt").textContent=k.belt?"Kamar taqilgan":"Kamar!"}function Oi(){if(!j||H)return;let A=Ft();if(A&&Math.abs(F.v)<1)return ae(A);if(z.offer&&!z.order)return Ht()}e.addEventListener("click",A=>{let q=A.target.closest("[data-a]");if(!q)return;let nt=q.dataset.a;if(nt==="yes"&&Ht(),nt==="no"&&ge(),nt==="cancel"&&oe("Buyurtma bekor qilindi."),nt==="br-yes"||nt==="br-no"){let lt=z.order;lt&&(lt.bribeOk=nt==="br-yes",T(lt.who,nt==="br-yes"?"Rahmat, tez yuraylik!":"Mayli, tushundim.",2.5)),q.parentElement.remove(),ee()}nt==="belt"&&a.hidden&&Fi(),nt==="cam"&&(kt=(kt+1)%2),nt==="help"&&a.hidden&&Cn(),nt==="exit"&&mn()}),u.onclick=()=>Oi();let po=2.62,ls=[-1.45,0,1.45],qr=0,Yr=0;function mo(A){let q=k.petrol<=0&&k.cng<=0,nt=dt.gas&&!H&&!q?1:0,lt=dt.brake&&!H?1:0,xt=(dt.left?1:0)-(dt.right?1:0),St=0,wt=F.v;nt&&(St+=wt<-.3?7:3.2*Math.max(.15,1-wt/40)),lt&&(St-=wt>.3?8:2.6),H&&(St-=Math.sign(wt)*8),Math.abs(wt)>.05&&(St-=Math.sign(wt)*(.3+7e-4*wt*wt)),wt+=St*A,!nt&&!lt&&Math.abs(wt)<.15&&(wt=0),lt&&!nt&&wt<0&&wt>-.2&&St>0&&(wt=0),wt=mi(wt,-5,40);let Vt=xt*.62/(1+Math.abs(wt)/11);F.steer+=(Vt-F.steer)*Math.min(1,A*7),F.h+=wt/po*Math.tan(F.steer)*A;let Zt=Math.sin(F.h)*wt*A,Jt=Math.cos(F.h)*wt*A;F.x+=Zt,F.z+=Jt,F.v=wt,G.setBrake(lt&&wt>.2),G.setSteer(F.steer),G.roll(wt*A);let de=Math.abs(wt*A)*co/1e3;if(k.cng>0){let le=Math.min(k.cng,de*ei.cng100/100);k.cng-=le,z.fuel+=le*k.cp}else{let le=Math.min(k.petrol,de*ei.per100/100);k.petrol-=le,z.fuel+=le*k.pp}let ue=Math.sin(F.h),we=Math.cos(F.h),Te=0;for(let le of ls){let We=F.x+ue*le,rn=F.z+we*le,Ae=.95;for(let Ue of w.colliders){if(We<Ue.x0-Ae||We>Ue.x1+Ae||rn<Ue.z0-Ae||rn>Ue.z1+Ae)continue;let Xe=mi(We,Ue.x0,Ue.x1),cs=mi(rn,Ue.z0,Ue.z1),Bi=We-Xe,Vi=rn-cs,Fn=Math.hypot(Bi,Vi);if(Fn===0){let Sn=We-Ue.x0,tr=Ue.x1-We,er=rn-Ue.z0,vf=Ue.z1-rn,Th=Math.min(Sn,tr,er,vf);Th===Sn?(Bi=-1,Vi=0,Fn=0,F.x-=Sn+Ae):Th===tr?F.x+=tr+Ae:Th===er?F.z-=er+Ae:F.z+=vf+Ae,Te=Math.max(Te,Math.abs(F.v));continue}if(Fn<Ae){let Sn=Ae-Fn;F.x+=Bi/Fn*Sn,F.z+=Vi/Fn*Sn,We+=Bi/Fn*Sn,rn+=Vi/Fn*Sn,Te=Math.max(Te,Math.abs(F.v)*Math.abs((Bi*ue+Vi*we)/Fn))}}}Te>0&&(Te>4&&Gt-qr>1.5&&(qr=Gt,z.order&&z.order.st==="drop"&&(z.order.ev.hit+=.5),V("curb","Bordyurga urildingiz","Ehtiyot bo\u02BBling: yo\u02BBlovchi bahoni pasaytiradi.")),F.v*=.55);for(let le of N.bodies()){let We=Math.sin(le.ry),rn=Math.cos(le.ry),Ae=le.wid/2+.1;for(let Ue of ls){let Xe=F.x+ue*Ue,cs=F.z+we*Ue;for(let Bi of[-le.len/4,le.len/4]){let Vi=le.x+We*Bi,Fn=le.z+rn*Bi,Sn=Math.hypot(Xe-Vi,cs-Fn),tr=.95+Ae;if(Sn<tr&&Sn>0){let er=tr-Sn;F.x+=(Xe-Vi)/Sn*er,F.z+=(cs-Fn)/Sn*er,Math.abs(F.v)>2.5&&Gt-Yr>2&&(Yr=Gt,le.c.v=0,z.order&&z.order.st==="drop"&&z.order.ev.hit++,k.rating=Math.max(3,k.rating-.02),V("hit","To\u02BBqnashuv!","Mashinalar shikastlandi. Yo\u02BBlovchi qo\u02BBrqib ketdi.")),F.v*=.3}}}}}function go(A){let q=w.locate(F.x,F.z),nt=Math.abs(F.v)*3.6,lt=z.order,xt=lt&&lt.st==="drop";if(q.cross){let wt=q.i+","+q.j;if(z.inBox!==wt){z.inBox=wt;let Vt=Math.abs(Math.sin(F.h))>Math.abs(Math.cos(F.h))?"x":"z",Zt=Sh(q.i,q.j,Vt,Gt),Jt=w.nodeAt(q.i,q.j);Zt==="r"&&Math.abs(F.v)>2&&(xt&&lt.ev.red++,Jt.cam?M("red","Qizil chiroqda chorrahaga kirdingiz."):V("red","Qizil chiroq!","Bu chorrahada kamera yo\u02BBq edi, lekin bu juda xavfli.")),Jt.cam&&!k.belt&&!z.lastFine.belt&&(z.lastFine.belt=Gt,M("belt","Smena boshida kamarni taqing (B)."))}}else z.inBox=null;for(let wt of w.radars){let Vt=Math.hypot(F.x-wt.x,F.z-wt.z),Zt=wt.x+","+wt.z;if(Vt<8&&!z.radarIn[Zt]){z.radarIn[Zt]=!0;let Jt=nt-wt.seg.limit;Jt>2&&M(Jt<=20?"sp1":Jt<=40?"sp2":"sp3",`Radar: ${Math.round(nt)} km/soat, chegara ${wt.seg.limit}.`),!k.belt&&!z.lastFine.belt&&(z.lastFine.belt=Gt,M("belt","Smena boshida kamarni taqing (B)."))}else Vt>20&&(z.radarIn[Zt]=!1)}q.seg&&(z.limit=q.seg.limit);let St=z.limit||60;if(xt&&nt>St+10&&(lt.ev.speed+=A),q.seg&&nt>15){let wt=q.seg,Vt=Math.sin(F.h),Zt=Math.cos(F.h),Jt=wt.ax==="x"?F.x:F.z,de=Math.min(Math.abs(Jt-Ie(Math.round((Jt+Ge)/Rn))),99),ue=!1;if(de>Kt+6)if(wt.ax==="x"){let we=F.z-wt.c;ue=Vt>.5&&we<-.8||Vt<-.5&&we>.8}else{let we=F.x-wt.c;ue=Zt>.5&&we>.8||Zt<-.5&&we<-.8}z.wrongT=ue?z.wrongT+A:0,z.wrongT>1.3&&(z.wrongT=-3,K(F.x,F.z,70)&&(!z.lastFine.lane||Gt-z.lastFine.lane>30)?(z.lastFine.lane=Gt,M("lane","Qarama-qarshi yo\u02BBnalishda harakatlandingiz.")):V("lane","Qarama-qarshi bo\u02BBlak!","Kamera ko\u02BBrsa "+be(Ks("lane"))+" so\u02BBm. O\u02BBng tomondan yuring."),xt&&(lt.ev.hit+=.5))}if(nt>7){for(let wt of B.crossing())if(Math.hypot(wt.x-F.x,wt.z-F.z)<5.5){let Zt=Math.round(wt.x)+":"+Math.round(wt.z/20);if(z.crossHit.has(Zt))continue;z.crossHit.add(Zt),K(F.x,F.z,40)?M("ped","O\u02BBtish joyida piyoda bor edi."):V("ped","Piyodaga yo\u02BBl bering!","O\u02BBtish joyida odam bor edi."),xt&&lt.ev.red++}}}function xo(A){let q=z.order;if(!q){if(z.offer){z.offer.t-=A;let St=c.querySelector(".tm u");St&&(St.style.width=z.offer.t/15*100+"%"),z.offer.t<=0&&(z.offer=null,z.offerT=4+et()*4,Dt("Buyurtma boshqa haydovchiga o\u02BBtdi."))}else if(!z.over&&(z.offerT-=A,z.offerT<=0)){let St=Mt();St?(z.offer=St,_t()):z.offerT=2}return}if(H)return;let nt=q.st==="pick"?q.from:q.to,lt=Math.hypot(F.x-nt.x,F.z-nt.z),xt=c.querySelector(".tk-left");if(xt&&(xt.textContent=xf(lt)+" km"),q.st==="pick"&&z.t>q.pickBy)return oe(q.food?"Do\u02BBkon buyurtmani boshqa kuryerga berdi.":"Mijoz kutib charchadi va buyurtmani bekor qildi.");q.ped&&(q.ped.userData.anim=lt<40?"happy":"idle",Qn(q.ped,Gt,A)),lt<9&&Math.abs(F.v)<1.2&&(q.st==="pick"?Pe():q.st==="drop"&&Ut())}let R=[],Z=0;function at(A,q){return q*(re+1)+A}function ot(A,q){let nt=Math.sin(F.h),lt=Math.cos(F.h),xt=(F.x+Ge)/Rn,St=(F.z+Ge)/Rn,wt,Vt;Math.abs(nt)>Math.abs(lt)?(wt=mi(nt>0?Math.floor(xt)+1:Math.ceil(xt)-1,0,re),Vt=mi(Math.round(St),0,re)):(Vt=mi(lt>0?Math.floor(St)+1:Math.ceil(St)-1,0,re),wt=mi(Math.round(xt),0,re));let Zt=mi(Math.round((A+Ge)/Rn),0,re),Jt=mi(Math.round((q+Ge)/Rn),0,re),de=new Map,ue=[[wt,Vt]];for(de.set(at(wt,Vt),null);ue.length;){let[le,We]=ue.shift();if(le===Zt&&We===Jt)break;for(let[rn,Ae]of[[1,0],[-1,0],[0,1],[0,-1]]){let Ue=le+rn,Xe=We+Ae;if(Ue<0||Xe<0||Ue>re||Xe>re)continue;let cs=at(Ue,Xe);de.has(cs)||(de.set(cs,[le,We]),ue.push([Ue,Xe]))}}let we=[],Te=[Zt,Jt];for(;Te;)we.unshift(Te),Te=de.get(at(Te[0],Te[1]));if(R=we.map(([le,We])=>({x:Ie(le),z:Ie(We)})),R.length>1){let le=R[R.length-2],We=R[R.length-1];(A-le.x)*(A-We.x)<=0&&(q-le.z)*(q-We.z)<=0&&R.pop()}R.push({x:A,z:q})}function J(){if(!R.length||!mt.visible){x.hidden=!0;return}let A=R[0],q=R[1],nt=Math.hypot(A.x-F.x,A.z-F.z);if(!q||R.length===1){x.hidden=!1,x.querySelector("b").textContent="\u25CE",x.querySelector("span").textContent=Math.round(nt)+" m dan keyin manzil";return}let lt=A.x-F.x,xt=A.z-F.z,St=q.x-A.x,wt=q.z-A.z,Vt=lt*wt-xt*St,Zt=lt*St+xt*wt,Jt=Math.abs(Vt)<.001*Math.hypot(lt,xt)*Math.hypot(St,wt)+1&&Zt>0?"s":Vt>0?"r":"l";x.hidden=!1,x.querySelector("b").textContent=Jt==="s"?"\u2191":Jt==="r"?"\u21B1":"\u21B0",x.querySelector("span").textContent=Math.round(nt)+" m dan keyin "+(Jt==="s"?"to\u02BBg\u02BBriga":Jt==="r"?"o\u02BBngga":"chapga")}let ht=m.getContext("2d"),zt=Ge+Kt+4;function Yt(){let A=m.width,q=A/(2*zt),nt=xt=>(xt+zt)*q,lt=xt=>(xt+zt)*q;ht.fillStyle="#4a5058",ht.fillRect(0,0,A,A);for(let xt of w.blocks)ht.fillStyle=xt.kind==="park"?"#8dbb6a":xt.kind==="uy"?"#d9dccf":"#e9e4d6",ht.fillRect(nt(xt.x0),lt(xt.z0),(xt.x1-xt.x0)*q,(xt.z1-xt.z0)*q);for(let xt of w.stations)ht.fillStyle=xt.kind==="metan"?"#2f9a5c":"#d62f2f",ht.beginPath(),ht.arc(nt(xt.x),lt(xt.z),9,0,7),ht.fill(),ht.fillStyle="#fff",ht.font="800 11px Rubik,sans-serif",ht.textAlign="center",ht.textBaseline="middle",ht.fillText(xt.kind==="metan"?"M":"B",nt(xt.x),lt(xt.z)+1);for(let xt of w.cams)ht.fillStyle="#ffffff",ht.fillRect(nt(xt.x)-3,lt(xt.z)-3,6,6);for(let xt of w.radars)ht.fillStyle="#ffd54a",ht.fillRect(nt(xt.x)-3,lt(xt.z)-3,6,6);if(mt.visible&&R.length){ht.strokeStyle=z.order&&z.order.st!=="pick"?"#2f8cff":"#30d158",ht.lineWidth=6,ht.lineJoin="round",ht.beginPath(),ht.moveTo(nt(F.x),lt(F.z));for(let xt of R)ht.lineTo(nt(xt.x),lt(xt.z));ht.stroke(),ht.fillStyle=ht.strokeStyle,ht.beginPath(),ht.arc(nt(mt.position.x),lt(mt.position.z),9,0,7),ht.fill()}ht.save(),ht.translate(nt(F.x),lt(F.z)),ht.rotate(-F.h+Math.PI),ht.fillStyle="#f2c14e",ht.strokeStyle="#10242a",ht.lineWidth=2.5,ht.beginPath(),ht.moveTo(0,-12),ht.lineTo(8,9),ht.lineTo(0,4),ht.lineTo(-8,9),ht.closePath(),ht.fill(),ht.stroke(),ht.restore()}let qt=0;function ie(){let A=Math.abs(F.v)*3.6,q=z.limit||60;i(".tk-spd b").textContent=Math.round(A),i(".tk-spd").classList.toggle("over",A>q+2),i(".tk-lim span").textContent=q;let nt=e.querySelectorAll(".tk-fuel div");nt[0].querySelector("u").style.width=k.petrol/ei.tank*100+"%",nt[0].querySelector("em").textContent=k.petrol.toFixed(1).replace(".",",")+" l",nt[0].classList.toggle("low",k.petrol<3),nt[1].querySelector("u").style.width=k.cng/ei.cng*100+"%",nt[1].querySelector("em").textContent=k.cng.toFixed(1).replace(".",",")+" m\xB3",nt[1].classList.toggle("low",k.cng<1);let lt=Ft(),xt="";j&&!H&&(lt&&Math.abs(F.v)<1?xt=(lt.kind==="metan"?"Metan quyish":"Benzin quyish")+" (E)":lt?xt="To\u02BBxtang: yoqilg\u02BBi quyish":z.offer&&!z.order&&(xt="Qabul qilish (E)")),u.hidden=!xt||xt==="Qabul qilish (E)"&&!y,u.textContent=xt,pn(!1)}let Qt=new D.Vector3,Bt=new D.Vector3,xe=0;function ke(A){let q=Math.sin(F.h),nt=Math.cos(F.h);Xt=Math.abs(F.v)>.5||dt.gas||dt.brake?0:Xt+A;let xt,St,wt,Vt,Zt,Jt;if(kt===1&&!H){let Te=G.world(.37,1.22,.05),le=G.world(.37,1.05,6);xt=Te.x,St=Te.y,wt=Te.z,Vt=le.x,Zt=le.y,Jt=le.z,G.setDriverVisible(!1),Qt.set(xt,St,wt),Bt.set(Vt,Zt,Jt)}else{if(kt===1?G.setDriverVisible(!G.walker.visible):G.walker.visible||G.setDriverVisible(!0),Xt>2.5||H){xe+=A*.18;let le=F.h+1+Math.sin(xe)*.35;xt=F.x+Math.sin(le)*7.2,wt=F.z+Math.cos(le)*7.2,St=2.6,Vt=F.x,Zt=1,Jt=F.z}else{xe=0;let le=7.6+Math.abs(F.v)*.06;xt=F.x-q*le,wt=F.z-nt*le,St=3.4+Math.abs(F.v)*.02,Vt=F.x+q*4,Zt=1.2,Jt=F.z+nt*4}let Te=Math.min(1,A*(Xt>2.5?1.6:4.5));Qt.x+=(xt-Qt.x)*Te,Qt.y+=(St-Qt.y)*Te,Qt.z+=(wt-Qt.z)*Te,Bt.x+=(Vt-Bt.x)*Te*1.4,Bt.y+=(Zt-Bt.y)*Te*1.4,Bt.z+=(Jt-Bt.z)*Te*1.4}if(S.position.copy(Qt),S.lookAt(Bt),t.test&&window.TKG&&window.TKG.camAt){let[Te,le]=window.TKG.camAt;S.position.set(Te[0],Te[1],Te[2]),S.lookAt(le[0],le[1],le[2])}let de=r.clientWidth,ue=r.clientHeight;de&&ue&&Math.abs(S.aspect-de/ue)>.001&&(S.aspect=de/ue,S.fov=de/ue<1?72:60,S.updateProjectionMatrix());let we=k._sunDir||[.5,1,.35];C.position.set(F.x+we[0]*90,we[1]*90,F.z+we[2]*90),C.target.position.set(F.x,0,F.z)}v.setView({render(A,q){if(!Tt){for(let nt=Et.length-1;nt>=0;nt--){let lt=Et[nt];lt.t+=A;let xt=Math.min(1,lt.t/lt.sec);lt.fn(xt),xt>=1&&(Et.splice(nt,1),lt.res())}G.walker.visible&&Qn(G.walker,q,A),z&&(j&&(Gt+=A,mo(A),go(A),xo(A),z.t+=A/uf,k.petrol<=0&&k.cng<=0&&Math.abs(F.v)<.3&&!H&&ze(),z.t>=ff&&!z.over&&(z.over=!0,z.offer&&(z.offer=null,Dt("Smena tugadi.")),ft("Smena vaqti tugadi",z.order?"Joriy buyurtmani yakunlang, keyin kun hisobi chiqadi.":"Kun hisobi chiqmoqda.","w")),z.over&&!z.order&&!H&&!z.ending&&(z.ending=!0,setTimeout(sn,900))),N.update(A,Gt,F,B),B.update(A,Gt,q,F),w.updateLights(Gt),G.group.position.set(F.x,0,F.z),G.group.rotation.y=F.h,G.group.updateMatrixWorld(!0),G.anim(q,A,{look:z.order&&z.order.st==="drop"&&$>0?-.6:0}),mt.visible&&(it.rotation.y+=A,It.scale.setScalar(1+Math.sin(q*3)*.06)),ke(A),qt-=A,qt<=0&&(qt=.1,ie()),Z-=A,Z<=0&&(Z=.25,mt.visible&&ot(mt.position.x,mt.position.z),J(),Yt()),$>0&&($-=A,$<=0&&(f.hidden=!0))),P.render(b,S)}}});async function Ee(){let A=ni[k.day];rt(),pn(!0),Dt(),st(null),G.group.position.set(F.x,0,F.z),G.group.rotation.y=F.h,G.group.updateMatrixWorld(!0),Qt.copy(G.world(5.5,2.6,4)),Bt.set(F.x,1,F.z);let q=Ne(`<div class="yr">${k.day+1}-KUN \xB7 ${A.n.toUpperCase()} \xB7 ${yf(A.h*60)}\u2013${yf(A.h*60+ff)}</div><h2>${k.day===0?"Birinchi smena":"Yangi smena"}</h2>
      <p>${A.note}</p>
      <table><tr><td>Bugungi reja (sof daromad)</td><td>${be(A.goal)} so\u02BBm</td></tr><tr><td>Bakda benzin</td><td>${k.petrol.toFixed(1).replace(".",",")} l</td></tr><tr><td>Ballonda metan</td><td>${k.cng.toFixed(1).replace(".",",")} m\xB3</td></tr><tr><td>Reyting</td><td>\u2605 ${k.rating.toFixed(2).replace(".",",")}</td></tr></table>
      <p class="sub">${k.day===0?"Avval kamarni taqing (B). Buyurtmalar telefonda chiqadi: mashinani to\u02BBxtatib qabul qiling. Yoqilg\u02BBi kam: xaritadagi B (benzin) yoki M (metan) shoxobchasiga kiring.":"Kamarni unutmang (B)."}</p>
      <div class="acts"><button class="mbtn pri" data-v="go">Smenani boshlash</button><button class="mbtn" data-v="help">Qoidalar</button></div>`);await $e(q,"[data-v]")==="help"&&(me(),Cn(),await new Promise(St=>{let wt=setInterval(()=>{a.hidden&&(clearInterval(wt),St())},200)})),me(),H=!0;let lt=G.walker,xt=G.world(-3.4,0,-2.6);lt.visible=!0,G.setDriverVisible(!1),lt.position.set(xt.x,Pt,xt.z);for(let[St,wt]of[[-.4,-3.4],[1.4,-2.2],[1.35,.05]]){let Vt=G.world(St,0,wt);await ct(lt,Vt.x,Vt.z,1.6)}await U(.35,St=>G.setDoor(St)),lt.visible=!1,G.setDriverVisible(!0),await U(.35,St=>G.setDoor(1-St)),H=!1,j=!0,z.offerT=3,Fi(),Fi(),T("Dispetcher",k.day===0?"Xush kelibsiz! Kamarni taqing (B) va liniyaga chiqing.":"Xayrli kun! Liniyaga chiqdingiz.",3.5)}async function sn(){j=!1,st(null);let A=ni[k.day],q=z.fines.reduce((Jt,de)=>Jt+de.sum,0),nt=q/2,lt=z.gross-z.comm-z.fuel+z.tips-nt,xt=lt>=A.goal,St={day:k.day,gross:z.gross,comm:z.comm,fuel:z.fuel,tips:z.tips,fines:q,net:lt,trips:z.trips,food:z.food,goal:A.goal,ok:xt,rating:k.rating};k.days[k.day]=St,k.day++;let wt=k.day>=ni.length;Q();let Vt=Ne(`<div class="yr">${St.day+1}-KUN YAKUNI \xB7 ${A.n.toUpperCase()}</div><h2>${xt?"Reja bajarildi":"Reja bajarilmadi"}</h2>
      <table>
        <tr><td>Yo\u02BBl haqi (${z.trips} ta safar, shundan ${z.food} ta yetkazish)</td><td class="pos">+${be(z.gross)}</td></tr>
        ${z.tips?`<tr><td>Choychaqa</td><td class="pos">+${be(z.tips)}</td></tr>`:""}
        <tr><td>Agregator komissiyasi (taxminan ${Math.round(lo*100)}%)</td><td class="neg">\u2212${be(z.comm)}</td></tr>
        <tr><td>Sarflangan yoqilg\u02BBi<br><small>bakda qolgani ertangi kunga o\u02BBtadi</small></td><td class="neg">\u2212${be(z.fuel)}</td></tr>
        ${z.fines.map(Jt=>`<tr><td>Jarima: ${Js[Jt.id].n}<br><small>${be(Jt.sum)} so\u02BBm, 15 kun ichida to\u02BBlansa 50% chegirma</small></td><td class="neg">\u2212${be(Jt.sum/2)}</td></tr>`).join("")}
        <tr class="t"><td>Sof daromad</td><td class="${lt>=0?"pos":"neg"}">${lt>=0?"":"\u2212"}${be(Math.abs(lt))} so\u02BBm</td></tr>
        <tr><td>Reja</td><td>${be(A.goal)} so\u02BBm</td></tr>
        <tr><td>Reyting</td><td>\u2605 ${k.rating.toFixed(2).replace(".",",")}</td></tr>
      </table>
      ${q?`<p class="sub">Bitta jarima bir necha kunlik daromadni olib ketadi: ${be(Ks("sp1"))} so\u02BBm (eng kichik tezlik jarimasi) bu taxminan ${Math.max(1,Math.round(Ks("sp1")/Math.max(2e4,z.gross/Math.max(1,z.trips))))} ta safar haqi.</p>`:'<p class="sub">Bugun birorta ham jarima yo\u02BBq: barakalla.</p>'}
      <div class="acts">${wt?'<button class="mbtn pri" data-v="week">Hafta yakuni</button>':'<button class="mbtn pri" data-v="next">Keyingi kun</button>'}<button class="mbtn" data-v="exit">Chiqish</button></div>`,"resm"),Zt=await $e(Vt,"[data-v]");if(me(),Zt==="exit")return mn();if(Zt==="week")return Me();Ee()}async function Me(){let A=k.days.reduce((Vt,Zt)=>Vt+Zt.net,0),q=k.days.filter(Vt=>Vt.ok).length,nt=k.days.reduce((Vt,Zt)=>Vt+(Zt.fines?1:0),0),lt=q>=5&&k.rating>=4.7&&!nt?3:q>=3?2:1;k.ended=!0,Q(),t.onFinish&&t.onFinish({score:Math.round(A/1e3),stars:lt,net:A});let xt=Ne(`<div class="yr">HAFTA YAKUNI</div><h2>${"\u2605".repeat(lt)}${"\u2606".repeat(3-lt)} Haftalik natija</h2>
      <table>${k.days.map(Vt=>`<tr><td>${Vt.day+1}-kun, ${ni[Vt.day].n}: ${Vt.trips} ta safar${Vt.fines?", jarima bor":""}</td><td class="${Vt.ok?"pos":"neg"}">${be(Vt.net)} so\u02BBm</td></tr>`).join("")}<tr class="t"><td>Jami sof daromad</td><td>${be(A)} so\u02BBm</td></tr><tr><td>Reyting</td><td>\u2605 ${k.rating.toFixed(2).replace(".",",")}</td></tr></table>
      <p>Taksi haydovchisi o\u02BBz vaqtini o\u02BBzi boshqaradi, lekin daromad yo\u02BBl haqi, komissiya, yoqilg\u02BBi va jarimalar orasidagi farqdan iborat. Xavfsiz va qoidaga muvofiq haydash eng foydali yo\u02BBl.</p>
      <div class="acts"><button class="mbtn pri" data-v="new">Yangi hafta</button><button class="mbtn" data-v="exit">Chiqish</button></div>`,"resm"),St=await $e(xt,"[data-v]");if(me(),St==="exit")return mn();let wt=k.ayol;k=Eh(),k.ayol=wt,Q(),Ee()}async function $t(){rt(),pn(!0),Dt(),G.group.position.set(F.x,0,F.z),G.group.rotation.y=F.h,G.group.updateMatrixWorld(!0),Qt.copy(G.world(6,2.8,5)),Bt.set(F.x,1,F.z),t.test&&(window.TKG={info:()=>P.info.render,sim(St,wt={}){Object.assign(dt,wt);let Vt=Math.round(St*30);for(let Zt=0;Zt<Vt;Zt++){let Jt=.03333333333333333;for(let de=Et.length-1;de>=0;de--){let ue=Et[de];ue.t+=Jt;let we=Math.min(1,ue.t/ue.sec);ue.fn(we),we>=1&&(Et.splice(de,1),ue.res())}j&&(Gt+=Jt,mo(Jt),go(Jt),xo(Jt),z.t+=Jt/uf),N.update(Jt,Gt,F,B),B.update(Jt,Gt,Gt,F)}for(let Zt of Object.keys(wt))dt[Zt]=!1},get S(){return k},get D(){return z},PL:F,city:w,car:G,traffic:N,keys:dt,accept:Ht,act:Oi,refuel:ae,dayEnd:sn,makeOffer:Mt,toggleBelt:Fi,setRun:St=>{j=St},get busy(){return H}});let A=X&&X.v===1&&!X.ended&&X.day>0&&X.day<ni.length,q=v.portrait(wh.m,"happy"),nt=v.portrait(wh.f,"happy");i(".hk-me img").src=k.ayol?nt:q;let lt=Ne(`<div class="yr">KASB SINOVI \xB7 5 KUNLIK ISH HAFTASI</div><h2>Taksi haydovchisi</h2>
      <p class="lead">Siz Toshkentda taksi va yetkazib berish xizmatida ishlaysiz. Telefonda buyurtmalar chiqadi: yo\u02BBlovchini olib boring yoki taomni mijozga yetkazing. Yoqilg\u02BBini o\u02BBzingiz quyasiz, jarimalarni ham o\u02BBzingiz to\u02BBlaysiz.</p>
      <div class="feat"><div><b>Haqiqiy narxlar</b>Toshkentdagi \xABStart\xBB taksi tarifi, benzin va metan narxlari</div><div><b>Jarimalar</b>2026-yil BHM bo\u02BByicha: tezlik, qizil chiroq, kamar, telefon</div><div><b>Ikki xil ish</b>Yo\u02BBlovchi tashish va taom yetkazish</div><div><b>Shahar</b>Svetoforlar, kameralar, piyodalar, tirbandlik</div></div>
      <p class="sub">Haydovchini tanlang:</p>
      <div class="gsel"><button data-g="m" aria-pressed="${!k.ayol}"><img alt="" src="${q}">Erkak</button><button data-g="f" aria-pressed="${!!k.ayol}"><img alt="" src="${nt}">Ayol</button></div>
      <div class="acts">${A?`<button class="mbtn" data-v="cont">Davom ettirish (${X.day+1}-kun)</button>`:""}<button class="mbtn pri" data-v="new">Yangi hafta</button><button class="mbtn" data-v="exit">Chiqish</button></div>`,"start");lt.querySelectorAll("[data-g]").forEach(St=>St.onclick=()=>{k.ayol=St.dataset.g==="f",lt.querySelectorAll("[data-g]").forEach(wt=>wt.setAttribute("aria-pressed",wt===St)),G.setDriver(pt()),i(".hk-me img").src=k.ayol?nt:q});let xt=await $e(lt,"[data-v]");if(me(),xt==="exit")return mn();if(xt==="cont"&&A){let St=k.ayol;k=Object.assign(Eh(),X),St!==X.ayol&&(k.ayol=St)}else{let St=k.ayol;k=Eh(),k.ayol=St}G.setDriver(pt()),i(".hk-me img").src=k.ayol?nt:q,Q(),Ee()}function mn(){Tt=!0,j=!1,z&&k.day<ni.length&&z.t>0&&Q(),window.removeEventListener("keydown",os),window.removeEventListener("keyup",os),v.dispose(),e.remove(),t.onExit&&t.onExit()}return await $t(),{exit:mn}}typeof window<"u"&&(window.TaksiGame={start:_M});})();
