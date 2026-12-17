import {projectRegret} from "../src/assignment-regret.mjs";
const assert=(x,m)=>{if(!x)throw Error(m)};
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
let cases=0,empty=0,edges=0,projections=0;
for(let n=1;n<=6;n++){
 const X=Array.from({length:n},(_,i)=>i),all=perms(X);
 for(let z=0;z<140;z++){
  const W=X.map(()=>X.map(()=>rand(5)?rand(20):null)),L=X.map(()=>String(rand(3))),B=rand(30);
  const H=all.filter(p=>p.every((j,i)=>W[i][j]!==null)).map(p=>({p,c:p.reduce((s,j,i)=>s+W[i][j],0)}));
  const r=projectRegret({costs:W,labels:L,budget:B});cases++;
  if(!H.length){assert(r.status==="inconsistent","empty");empty++;continue}
  const opt=Math.min(...H.map(h=>h.c));assert(r.optimalCost===opt,"optimum");
  for(let i=0;i<n;i++){
   for(let j=0;j<n;j++){const C=H.filter(h=>h.p[i]===j).map(h=>h.c-opt);assert(r.regrets[i][j]===(C.length?Math.min(...C):null),"edge regret");edges++}
   const labels=[...new Set(H.filter(h=>h.c-opt<=B).map(h=>L[h.p[i]]))].sort();
   assert(JSON.stringify(r.projection[i].labels)===JSON.stringify(labels),"projection");projections++;
  }
 }
}
console.log(JSON.stringify({cases,empty,edges,projections},null,2));
