(function(root){
'use strict';
function predict(input,sex,model){
 if(!Array.isArray(input)||input.length<3)throw Error('Enter at least three measurements.');
 const ordered=input.slice().sort((a,b)=>a.age-b.age);
 if(ordered.some((p,i)=>!Number.isFinite(p.age)||p.age<0||!Number.isFinite(p.h)||p.h<50||p.h>220||(i&&p.age<=ordered[i-1].age)))throw Error('Check the heights and use distinct dates after birth.');
 const data=ordered.slice(-3),[a,b,c]=data,d1=b.age-a.age,d2=c.age-b.age;
 if(a.age<7.99||c.age<9.99||c.age>16.01||[d1,d2].some(d=>d<.75||d>1.1))throw Error('SLOfit requires the latest age to be 10–16 and both visit gaps to be about 9–13 months. Use the previous calculator for other spacing.');
 const vel=[(b.h-a.h)/d1,(c.h-b.h)/d2];
 if(vel.some(v=>v<-.5||v>18))throw Error('Recheck the entered heights and dates: an interval gives an implausible growth rate.');
 const forest=model[sex]?.trees;
 if(!Array.isArray(forest)||forest.length===0)throw Error('Select a reference sex and check that the model loaded.');
 const x=[c.age,c.h,vel[0],vel[1],vel[1]-vel[0]].map(Math.fround);
 const peak=forest.reduce((sum,t)=>{let i=0;while(t.left[i]!==-1)i=x[t.feature[i]]<=t.threshold[i]?t.left[i]:t.right[i];return sum+t.value[i];},0)/forest.length;
 return {peak,latest:c.age,phase:c.age<peak-.5?'Before estimated peak':c.age>peak+.5?'After estimated peak':'Near estimated peak',vel,data,omitted:ordered.length-3};
}
const api={predict};if(typeof module==='object'&&module.exports)module.exports=api;else root.PHV={predict};
})(typeof globalThis==='object'?globalThis:this);
