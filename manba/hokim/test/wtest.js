import { createWorld } from '../src/world.js';
import { personSpec } from '../src/people.js';
(async()=>{
  const cv=document.getElementById('c');
  const w=await createWorld(cv,{keep:true});
  window.W=w; window.DONE=1;
})();
