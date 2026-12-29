import re
import os
d=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(d+'src.html',encoding='utf-8').read()
data='\n'.join(open(d+f,encoding='utf-8').read() for f in ['d1.js','d2.js','d3.js','mnj.js','til.js'])
eng=open(d+'engine.js',encoding='utf-8').read()
scn=open(d+'sc.js',encoding='utf-8').read()+'\n'+open(d+'scenes.js',encoding='utf-8').read()
out=src.replace('/*DATA*/',data).replace('/*SCENES*/','').replace('/*ENGINE*/','{\n'+scn+'\n'+eng[1:])
OK='ʻ'; TUT='ʼ'
out=re.sub(r"([oOgG])'(?=[A-Za-z])", lambda m:m.group(1)+OK, out)
out=re.sub(r"([A-Za-z])'(?=[A-Za-z])", lambda m:m.group(1)+TUT, out)
out=re.sub(r"([gG])'(?=[\s,.;:!?»\"\)])", lambda m:m.group(1)+OK, out)
open(d+'kasb-sinovi.html','w',encoding='utf-8').write(out)
print(len(out.encode('utf-8')),'bytes')
left=[m.start() for m in re.finditer("'",out)]
print('remaining apostrophes:',len(left))
for p in left: print(repr(out[p-30:p+20]))
