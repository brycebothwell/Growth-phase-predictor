(function(root){
'use strict';
function quantile(sorted,p){const i=(sorted.length-1)*p,lo=Math.floor(i),hi=Math.ceil(i);return sorted[lo]+(sorted[hi]-sorted[lo])*(i-lo);}
function predict(input,sex,model){
 if(!Array.isArray(input)||input.length<3)throw Error('Enter at least three measurements.');
 const ordered=input.slice().sort((a,b)=>a.age-b.age);
 if(ordered.some((p,i)=>!Number.isFinite(p.age)||p.age<0||!Number.isFinite(p.h)||p.h<50||p.h>220||(i&&p.age<=ordered[i-1].age)))throw Error('Check the heights and use distinct dates after birth.');
 const data=ordered.slice(-3),[a,b,c]=data,d1=b.age-a.age,d2=c.age-b.age;
 if(a.age<7.99||c.age<9.99||c.age>16.01||[d1,d2].some(d=>d<.75||d>1.1))throw Error('These observations are outside the model’s training domain. Use a latest age of 10–16 with visit gaps of about 9–13 months, or open the previous calculator for other spacing.');
 const vel=[(b.h-a.h)/d1,(c.h-b.h)/d2];
 if(vel.some(v=>v<-.5||v>18))throw Error('Recheck the entered heights and dates: an interval gives an implausible growth rate.');
 const forest=model[sex]?.trees;
 if(!Array.isArray(forest)||forest.length===0)throw Error('Select a reference sex and check that the model loaded.');
 const x=[c.age,c.h,vel[0],vel[1],vel[1]-vel[0]].map(Math.fround);
 const estimates=forest.map(t=>{let i=0;while(t.left[i]!==-1)i=x[t.feature[i]]<=t.threshold[i]?t.left[i]:t.right[i];return t.value[i];});
 const peak=estimates.reduce((sum,z)=>sum+z,0)/estimates.length,ph=[0,0,0];
 estimates.forEach(z=>{ph[c.age<z-.5?0:c.age>z+.5?2:1]+=1/estimates.length;});
 const sorted=estimates.slice().sort((a,b)=>a-b),q=[quantile(sorted,.05),quantile(sorted,.5),quantile(sorted,.95)],labels=['Pre-PHV','Near PHV','Post-PHV'];
 const maximum=Math.max(...ph),winners=ph.map((v,i)=>Math.abs(v-maximum)<1e-12?i:-1).filter(i=>i>=0);
 const phase=winners.length===1?labels[winners[0]]:'Indeterminate (tied model support)';
 return {peak,latest:c.age,phase,pointPhase:labels[c.age<peak-.5?0:c.age>peak+.5?2:1],ph,q,vel,data,observations:ordered,omitted:ordered.length-3,treeCount:estimates.length};
}
const api={predict};if(typeof module==='object'&&module.exports)module.exports=api;else root.PHV={predict};
})(typeof globalThis==='object'?globalThis:this);
