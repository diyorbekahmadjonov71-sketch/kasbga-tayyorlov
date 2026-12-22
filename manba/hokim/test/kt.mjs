import fs from "fs"; import { Story } from "inkjs";
const json = fs.readFileSync("/home/claude/hokim/build/story.json","utf8");
for(const y of [1,2,3,4,5]) for(const b of ["", "rad", "bajardi"]) for(const ci of [0,1,2]){
  const st = new Story(json); for(const n of ["m","g","pul","ko","qur","keyin","karta","sahna"]) st.BindExternalFunction(n,()=>0,false);
  let err=null; st.onError=m=>err=m;
  st.variablesState["yil"]=y; st.variablesState["buyruq"]=b;
  st.ChoosePathString("k_kengash"); let out=[];
  while(st.canContinue) out.push(st.Continue());
  const n=st.currentChoices.length; if(n) st.ChooseChoiceIndex(ci); while(st.canContinue) out.push(st.Continue());
  if(err) console.log(y,b,ci,n,err, out.slice(-2));
}
console.log("done");
