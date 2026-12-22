import sys,json,struct,numpy as np
def load(f):
    b=open(f,"rb").read(); n=struct.unpack("<I",b[12:16])[0]; j=json.loads(b[20:20+n]); o=20+n+8; B=b[o:]
    T={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; C={"SCALAR":1,"VEC2":2,"VEC3":3,"VEC4":4,"MAT4":16}
    def acc(i):
        a=j["accessors"][i]; v=j["bufferViews"][a["bufferView"]]; t=T[a["componentType"]]; c=C[a["type"]]; s=v.get("byteOffset",0)+a.get("byteOffset",0); st=v.get("byteStride",0); w=np.dtype(t).itemsize*c
        if st and st!=w: r=np.stack([np.frombuffer(B,t,c,s+k*st) for k in range(a["count"])])
        else: r=np.frombuffer(B,t,c*a["count"],s).reshape(a["count"],c)
        return r
    return j,acc
if __name__=="__main__":
    R={}
    for f in sys.argv[1:]:
        j,acc=load(f); N=j["nodes"]; s=j["skins"][0]; par={c:i for i,n in enumerate(N) for c in n.get("children",[])}
        R[f]={N[i]["name"]:(N[i].get("rotation",[0,0,0,1]),N[i].get("translation",[0,0,0]),N[i].get("scale",[1,1,1]),N[par[i]]["name"] if i in par else None) for i in s["joints"]}
        root=[ (n.get("name"),n.get("scale"),n.get("rotation"),n.get("translation")) for i,n in enumerate(N) if i not in s["joints"]]
        a=j["animations"][0]; print(f,a["name"],"root",root, "keys",len(a["channels"]), "dur",max(j["accessors"][q["input"]]["max"][0] for q in a["samplers"]))
        p=acc(j["meshes"][0]["primitives"][0]["attributes"]["POSITION"]); print("  pos",p.min(0).round(3),p.max(0).round(3))
    F=list(R); 
    for b in ("Hips","Spine","LeftArm","LeftForeArm","LeftUpLeg","LeftLeg","LeftFoot","Head"):
        for f in F[:4]: q=R[f][b]; print(b,f,np.round(q[0],3),np.round(q[1],3),q[3])
