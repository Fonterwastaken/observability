import {projectMatching} from "../src/task-matching.mjs";
const assert=(x,m)=>{if(!x)throw Error(m)};
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function exact(H,T,L,C){const memo=new Map();function dp(H){if(H.every(p=>T.every(i=>L[p[i]]===L[H[0][i]])))return 0;const key=H.map(p=>p.join(",")).join(";");if(memo.has(key))return memo.get(key);let v=Infinity;for(let i=0;i<C.length;i++)if(C[i]!==null){const P=new Map();for(const p of H){if(!P.has(p[i]))P.set(p[i],[]);P.get(p[i]).push(p)}if(P.size>1)v=Math.min(v,C[i]+Math.max(...[...P.values()].map(dp)))}memo.set(key,v);return v}return dp(H)}
function run(){let cases=0,empty=0,edges=0,certified=0,exactChecks=0,impossible=0,unsupported=0;
function check(G,L,T,C,all){const H=all.filter(p=>p.every((j,i)=>G[i][j])),r=projectMatching({allowed:G,labels:L,targets:T,costs:C});cases++;
if(!H.length){assert(r.status==="inconsistent","Hall failure");empty++;return}
for(const p of r.projection){const columns=[...new Set(H.map(h=>h[p.row]))].sort((a,b)=>a-b);assert(JSON.stringify(p.columns)===JSON.stringify(columns),"wrong supported edges");assert(JSON.stringify(p.labels)===JSON.stringify([...new Set(columns.map(j=>L[j]))].sort()),"wrong label projection");edges+=columns.length;certified+=p.labels.length===1}
if(r.anchorDesign.status==="unsupported"){unsupported++;return}
const e=exact(H,T,L,C);assert((r.anchorDesign.status==="unidentifiable"?Infinity:r.anchorDesign.cost)===e,"incorrect block minimax");exactChecks++;impossible+=e===Infinity;
if(Number.isFinite(e)){const A=r.anchorDesign.rows;const map=new Map();for(const p of H){const a=A.map(i=>p[i]).join(","),l=T.map(i=>L[p[i]]).join(",");assert(!map.has(a)||map.get(a)===l,"fixed design does not identify");map.set(a,l)}}
}
for(let n=1;n<=3;n++){const X=Array.from({length:n},(_,i)=>i),all=perms(X);for(let m=0;m<2**(n*n);m++){const G=X.map(i=>X.map(j=>Boolean(m&(1<<(i*n+j)))));for(let t=0;t<1<<n;t++)check(G,X.map(i=>String(i%2)),X.filter(i=>t&(1<<i)),X.map(i=>i+1),all)}}
let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
for(let k=0;k<180;k++){const n=1+rand(5),X=Array.from({length:n},(_,i)=>i),all=perms(X),blocks=X.map(()=>rand(3)),G=X.map(i=>X.map(j=>blocks[i]===blocks[j]));check(G,X.map(()=>String(rand(3))),X.filter(()=>rand(2)),X.map(()=>rand(4)?1+rand(9):null),all)}
return {cases,empty,edges,certified,exactChecks,impossible,unsupported}}
console.log(JSON.stringify(run(),null,2));
