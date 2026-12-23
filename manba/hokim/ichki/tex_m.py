#!/usr/bin/env python3
# Mahalla xonasi matolari (hammasi shu yerda chiziladi): python3 ichki/tex_m.py assets/mahalla; gilam, yog'och pol va so'zana rasmi assets/shahar dagi u_*.webp dan kichraytiriladi
import sys, os, numpy as np, cv2
from PIL import Image
O=sys.argv[1]; S=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","assets","shahar"); os.makedirs(O,exist_ok=True); R=np.random.default_rng(11); hx=lambda s: np.array([int(s[i:i+2],16) for i in (1,3,5)],float)
def save(n,a,q=78): Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(f"{O}/{n}.webp",quality=q,method=6); print(n,a.shape,os.path.getsize(f"{O}/{n}.webp"))
def adras(C,N=384): # ikat: long lozenges with feathered edges
    a=np.zeros((N,N,3)); y=np.arange(N)/N; W=N//3; jit=np.repeat(R.normal(0,.013,(N//3+1,)),3)[:N]+np.repeat(R.normal(0,.007,(N,)),1)
    for x in range(N):
        k=x//W; u=abs(((x%W)+.5)/W*2-1); v=(y+jit[x]+(.5 if k%2 else 0))%1; d=np.abs(v-.5)*2; e=1-u; idx=np.full(N,0); idx[d<.93*e+.02]=1; idx[d<.74*e]=2; idx[d<.52*e]=3; idx[d<.30*e]=4; idx[(d>.93)&(u<.42)]=5; idx[(d>.965)&(u<.24)]=2; a[:,x]=np.array(C)[idx]
    th=R.normal(0,1,(1,N,1))*4+R.normal(0,1,(N,1,1))*2.5; a=a*.94+th+8; return cv2.GaussianBlur(a,(0,0),.8)
save("adras",adras([hx(c) for c in ("#7d1530","#efe4c8","#1c5a55","#e0a32c","#b3232f","#22305c")])); save("adras2",adras([hx(c) for c in ("#1d4a7a","#f0e8d4","#8d1c3a","#e7b84a","#1f6a50","#3a1d4f")]))
def tul(h=512,w=640): # lace curtain with daylight behind it
    x=np.arange(w)/w; f=np.sin(x*2*np.pi*17+np.sin(x*9)*1.2)*.5+np.sin(x*2*np.pi*41+1)*.2; b=214+f*20; a=np.repeat(b[None,:,None],h,0)*np.array([1,1.005,1.015]); y=np.linspace(0,1,h)[:,None,None]; a*=1.06-.16*y
    m=np.zeros((h,w),np.float32)
    for r in range(3):
        for c in range(9):
            cx,cy=int((c+.5+(r%2)*.5)*w/9)%w,int(h*(.62+.13*r))
            for k in range(6): an=k*np.pi/3; cv2.ellipse(m,(int(cx+np.cos(an)*13),int(cy+np.sin(an)*13)),(10,5),np.degrees(an),0,360,1,-1,cv2.LINE_AA)
            cv2.circle(m,(cx,cy),5,.4,-1,cv2.LINE_AA)
    cv2.rectangle(m,(0,h-14),(w,h-8),1,-1); a+=cv2.GaussianBlur(m,(0,0),.8)[...,None]*26; g=np.exp(-((x-.5)/.42)**2)[None,:,None]; a*=.90+.14*g
    for px in (.335,.665): a[:, int(px*w)-7:int(px*w)+7]*=.90 # the window frame behind it
    a[int(.40*h)-6:int(.40*h)+6]*=.92; return cv2.GaussianBlur(a,(0,0),1.1)
save("x_tul",tul(),74)
def das(N=384): # tablecloth
    a=np.full((N,N,3),[238,231,214.])+R.normal(0,2.4,(N,N,1)); c1,c2=hx("#1b3479"),hx("#b3232f")
    for d,t,c in ((14,8,c1),(26,3,c2),(58,3,c2),(66,8,c1)): cv2.rectangle(a,(d,d),(N-1-d,N-1-d),tuple(c),t)
    for i in range(11):
        for (x,y) in ((44+i*(N-88)/10,42),(44+i*(N-88)/10,N-42),(42,44+i*(N-88)/10),(N-42,44+i*(N-88)/10)): cv2.ellipse(a,(int(x),int(y)),(8,8),45,0,360,tuple(c2 if i%2 else c1),-1,cv2.LINE_AA); cv2.circle(a,(int(x),int(y)),3,(238,231,214),-1,cv2.LINE_AA)
    cv2.circle(a,(N//2,N//2),52,tuple(c1),3,cv2.LINE_AA)
    for k in range(8): an=k*np.pi/4; cv2.ellipse(a,(int(N/2+np.cos(an)*30),int(N/2+np.sin(an)*30)),(17,8),np.degrees(an),0,360,tuple(c2 if k%2 else c1),-1,cv2.LINE_AA)
    return cv2.GaussianBlur(a,(0,0),.7)
save("das",das(),76)
def lagan(N=256): # a painted dish in the Rishton manner: turquoise rosette on blue
    M=N*3; a=np.full((M,M,3),[236,233,222.]); c=M//2; w,t,b=hx("#f1eee2"),hx("#2aa3b5"),hx("#1d3f86"); C=lambda r,k: cv2.circle(a,(c,c),int(r*c),tuple(k),-1,cv2.LINE_AA)
    C(.99,b*.8); C(.95,w); C(.90,t); C(.70,w); C(.665,b)
    for i in range(24): an=i*np.pi/12; cv2.ellipse(a,(int(c+np.cos(an)*.80*c),int(c+np.sin(an)*.80*c)),(int(.075*c),int(.038*c)),np.degrees(an),0,360,tuple(w if i%2 else b),-1,cv2.LINE_AA)
    for i in range(12): an=i*np.pi/6; cv2.ellipse(a,(int(c+np.cos(an)*.42*c),int(c+np.sin(an)*.42*c)),(int(.20*c),int(.075*c)),np.degrees(an),0,360,tuple(t if i%2 else w),-1,cv2.LINE_AA)
    for i in range(12): an=(i+.5)*np.pi/6; cv2.circle(a,(int(c+np.cos(an)*.585*c),int(c+np.sin(an)*.585*c)),int(.028*c),tuple(w),-1,cv2.LINE_AA)
    C(.19,w); C(.145,b); C(.07,hx("#d9a93a")); y,x=np.mgrid[0:M,0:M]/M; a*=(1.05-.12*((x-.38)**2+(y-.3)**2)**.5)[...,None]; return cv2.resize(a,(N,N),interpolation=cv2.INTER_AREA)
save("lagan",lagan(),80)
for n,o,w,h,q in (("gilam","x_gilam",1024,672,66),("suzani","x_suzani",512,384,70),("pol","xpol",512,512,74)): im=Image.open(f"{S}/u_{n}.webp").convert("RGB").resize((w,h),Image.LANCZOS); im.save(f"{O}/{o}.webp",quality=q,method=6); print(o,os.path.getsize(f"{O}/{o}.webp"))
