function assert(x,msg){if(!x)throw Error(msg)}

function split(B,t){const p=new Map();for(const h of B){const y=t.q[h];if(!p.has(y))p.set(y,[]);p.get(y).push(h)}return [...p.values()]}

function safe(B,t){return B.every(h=>t.s[h])}

function pure(B,L){return B.every(h=>L[h]===L[B[0]])}

function cost(B,L,T){const memo=new Map();function f(B){const k=B.join(",");if(memo.has(k))return memo.get(k);if(pure(B,L))return 0;let r=Infinity;for(const t of T){if(!safe(B,t))continue;const p=split(B,t);if(p.length>1)r=Math.min(r,t.c+Math.max(...p.map(f)))}memo.set(k,r);return r}return f(B)}

function closure(B,h,T,reverse=false){B=[...B];const ts=reverse?[...T].reverse():T;while(true){const t=ts.find(t=>safe(B,t)&&split(B,t).length>1);if(!t)return B;B=B.filter(g=>t.q[g]===t.q[h])}}

function trap(B,L,T){for(let m=1;m<2**B.length;m++){const S=B.filter((_,i)=>m&(1<<i));if(!pure(S,L)&&!T.some(t=>safe(S,t)&&split(S,t).length>1))return S}return null}

function partitions(B){if(!B.length)return [[]];const [h,...R]=B;const ans=[];for(const P of partitions(R)){ans.push([[h],...P]);for(let i=0;i<P.length;i++)ans.push(P.map((v,j)=>i===j?[h,...v]:v))}return ans}

function pd(P,Q,T){const L=[];Q.forEach((B,i)=>B.forEach(h=>L[h]=i));return Math.max(...P.map(B=>cost([...B].sort((a,b)=>a-b),L,T)))}

function run(){let seed=20261217;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};const out={exhaustive:0,random:0,impossible:0,closurePaths:0,geometryTriples:0,robustPairs:0,sparseVectors:0};function check(B,L,T){const d=cost(B,L,T),b=trap(B,L,T);assert((d===Infinity)===Boolean(b),"trap mismatch");out.impossible+=Boolean(b);for(const h of B){const a=closure(B,h,T),z=closure(B,h,T,true);assert(a.join(",")===z.join(","),"closure order");assert((d!==Infinity)||b!==null,"cost");out.closurePaths++}assert((d!==Infinity)===B.every(h=>pure(closure(B,h,T),L)),"closure purity")}
const B=[0,1,2],L=[0,1,0];const all=[];for(let s=1;s<8;s++)for(let q=1;q<7;q++)all.push({s:B.map(h=>Boolean(s&(1<<h))),q:B.map(h=>Number(Boolean(q&(1<<h)))),c:1});for(let i=0;i<all.length;i++)for(let j=i;j<all.length;j++){check(B,L,[all[i],all[j]]);out.exhaustive++}
for(let i=0;i<1000;i++){const n=2+rand(5),B=Array.from({length:n},(_,i)=>i),L=B.map(()=>rand(3)),T=Array.from({length:1+rand(9)},()=>({q:B.map(()=>rand(3)),s:B.map(()=>rand(5)!==0),c:1+rand(4)}));check(B,L,T);out.random++}
const P=partitions(B);for(let i=0;i<100;i++){const T=Array.from({length:5},()=>({q:B.map(()=>rand(3)),s:B.map(()=>rand(4)!==0),c:1+rand(5)}));const D=P.map(p=>P.map(q=>pd(p,q,T)));for(let a=0;a<P.length;a++)for(let b=0;b<P.length;b++)for(let c=0;c<P.length;c++){assert(D[a][c]<=D[a][b]+D[b][c],"triangle");out.geometryTriples++}}
for(let m=1;m<=5;m++)for(let a=0;a<2**m;a++)for(let b=a+1;b<2**m;b++){const pop=x=>x.toString(2).replace(/0/g,"").length;for(let r=0;r<=m;r++){let overlap=false;for(let y=0;y<2**m;y++)if(pop(a^y)<=r&&pop(b^y)<=r){overlap=true;break}assert(overlap===(pop(a^b)<=2*r),"hamming");out.robustPairs++}}
for(let n=1;n<=10;n++)for(let k=1;k<=n;k++){const size=Math.ceil(n/k);for(let x=0;x<2**n;x++){const D=Array.from({length:n},(_,i)=>i).filter(i=>x&(1<<i));if(D.length>k)continue;let count=0;const found=[];const test=A=>{count++;return A.some(i=>x&(1<<i))};for(let i=0;i<n;i+=size){let R=Array.from({length:Math.min(size,n-i)},(_,j)=>i+j);while(R.length&&test(R)){let A=R;while(A.length>1){const left=A.slice(0,Math.floor(A.length/2));A=test(left)?left:A.slice(left.length)}found.push(A[0]);R=R.filter(j=>j!==A[0])}}assert(found.sort((a,b)=>a-b).join(",")===D.join(","),"sparse decode");assert(count<=k*(Math.ceil(Math.log2(size))+2),"sparse cost");out.sparseVectors++}}
return out}

console.log(JSON.stringify(run(), null, 2));
