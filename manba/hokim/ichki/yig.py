#!/usr/bin/env python3
# Hisoblangan yorug'likni tozalaydi va ixchamlaydi: python3 ichki/yig.py natija.bin sahna.bin assets/klinika/yorug  ->  yorug.webp (rasm) va yorug.bin (uchlar)
import sys, numpy as np, zlib, os
from PIL import Image
import cv2
RANGE=2.4; f=open(sys.argv[1],"rb"); h=np.fromfile(f,np.int32,7); W,H,nV,nC=h[5],h[6],h[4],h[3]; A=np.fromfile(f,np.float32,W*H*4).reshape(H,W,4); Q=np.fromfile(f,np.float32,nV*4).reshape(nV,4)
s=open(sys.argv[2],"rb"); hd=np.fromfile(s,np.int32,7); s.seek(28+48+hd[0]*52+hd[1]*48+hd[2]*36); C=np.fromfile(s,np.float32,nC*13).reshape(nC,13); L=np.zeros((H,W,3),np.float32)
for c in C: # every rectangle on its own, so that light does not leak from one wall to another
    x,y,w,hh=[int(v) for v in c[9:]]; a=A[y:y+hh,x:x+w]; m=(a[...,3]>.5).astype(np.float32); r=np.sqrt(np.maximum(a[...,:3],0)); n=0
    while m.min()<1 and m.max()>0 and n<400: # places under furniture take the light of their neighbours
        k=cv2.blur(m,(3,3),borderType=cv2.BORDER_CONSTANT); b=cv2.blur(r*m[...,None],(3,3),borderType=cv2.BORDER_CONSTANT); z=(m<.5)&(k>0); r[z]=b[z]/k[z][:,None]; m[z]=1; n+=1
    # everything but floors and table tops (their sun and shadows stay sharp): lone bright specks, a ray that happened to find a lamp, take the light around them
    n3=np.cross(c[3:6],c[6:9]); area=np.linalg.norm(n3); up=n3[1]>.3*area
    if min(w,hh)>8 and not up:
        for _ in range(4): b=cv2.medianBlur(r.astype(np.float32),5); z=np.abs(r-b).max(2)>.008+.02*b.max(2); z&=r.max(2)<b.max(2)*1.6; r[z]=b[z]
    if area>.8 and min(w,hh)>7 and not up: # walls and ceilings: the light changes slowly there, so the grain of the lamps goes
        for ks in (9,7): b=np.dstack([cv2.medianBlur(np.clip(r[...,q]*150,0,255).astype(np.uint8),ks) for q in range(3)]).astype(np.float32)/150; z=(np.abs(r-b).max(2)>.02)&(r.max(2)<b.max(2)*1.6); r[z]=b[z]
        r=cv2.bilateralFilter(r.astype(np.float32),17,.16,5,borderType=cv2.BORDER_REPLICATE)
    if min(w,hh)>6:
        for d,sg in ((5,.075),(7,.05)): r=cv2.bilateralFilter(r.astype(np.float32),d,sg,2.2,borderType=cv2.BORDER_REPLICATE)
    L[y-1:y+hh+1,x-1:x+w+1]=np.pad(r,((1,1),(1,1),(0,0)),"edge")
# the empty places take the nearest colour: smaller file
k=(L.sum(2)>0).astype(np.uint8); _,lb=cv2.distanceTransformWithLabels(1-k,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); y,x=np.nonzero(k); lut=np.zeros((lb.max()+1,3),np.float32); lut[lb[y,x]]=L[y,x]; L=lut[lb]
im=np.clip(L/np.sqrt(RANGE)*255+.5,0,255).astype(np.uint8); os.makedirs(os.path.dirname(sys.argv[3]),exist_ok=True); Image.fromarray(im[::-1]).save(sys.argv[3]+".webp",quality=int(os.environ.get("SIFAT","88")),method=6)
s.seek(28+48+hd[0]*52+hd[1]*48+hd[2]*36+nC*52); X=np.fromfile(s,np.float32,nV*6).reshape(nV,6); bad=Q[:,3]<.5
if bad.any(): # corners that ended up inside another thing take the light next to them
    from scipy.spatial import cKDTree
    g=np.nonzero(~bad)[0]; d,i=cKDTree(X[g,:3]+X[g,3:]*.06).query(X[bad,:3]+X[bad,3:]*.06,k=5); w=1/(d+.01); Q[bad,:3]=(Q[g[i],:3]*w[...,None]).sum(1)/w.sum(1)[:,None]
v=np.sqrt(np.maximum(Q[:,:3],0)); b=np.clip(v/np.sqrt(RANGE)*255+.5,0,255).astype(np.uint8); d=b.copy(); d[1:]=(b[1:].astype(int)-b[:-1]).astype(np.uint8); z=zlib.compress(d.T.tobytes(),9); open(sys.argv[3]+".bin","wb").write(z)
print("rasm",os.path.getsize(sys.argv[3]+".webp"),"uchlar",len(z),"ichida qolgan",int((A[...,3]<.5).sum()),"o'rtacha",L.mean().round(3),"eng yorug'",A[...,:3].max().round(2))
