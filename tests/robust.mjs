function assert(x,msg){if(!x)throw Error(msg)}

function robustCost(T,L,R){const m=new Map();function f(R){const B=R.map((r,h)=>r>=0?h:-1).filter(h=>h>=0);assert(B.length,"empty support");if(B.every(h=>L[h]===L[B[0]]))return 0;const key=R.join(",");if(m.has(key))return m.get(key);let best=Infinity;for(const t of T){if(!B.every(h=>t.s[h])||B.every(h=>t.q[h]===t.q[B[0]]))continue;const children=[0,1].map(y=>R.map((r,h)=>r<0?-1:r-Number(t.q[h]!==y))).filter(r=>r.some(x=>x>=0));best=Math.min(best,t.c+Math.max(...children.map(f)))}m.set(key,best);return best}return f(R)}

function robustHorizon(T,L,R,depth){const B=R.map((r,h)=>r>=0?h:-1).filter(h=>h>=0);if(B.every(h=>L[h]===L[B[0]]))return true;if(!depth)return false;return T.some(t=>t.c<=depth&&B.every(h=>t.s[h])&&[0,1].map(y=>R.map((r,h)=>r<0?-1:r-Number(t.q[h]!==y))).filter(r=>r.some(x=>x>=0)).every(r=>robustHorizon(T,L,r,depth-t.c)))}

function run(){let seed=20261218;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};let cases=0,impossible=0,horizons=0;for(let i=0;i<600;i++){const n=2+rand(4),B=Array.from({length:n},(_,i)=>i),L=B.map(()=>rand(3)),T=Array.from({length:1+rand(6)},()=>({q:B.map(()=>rand(2)),s:B.map(()=>rand(4)!==0),c:1}));const base=robustCost(T,L,B.map(()=>0));for(let b=1;b<=2;b++){const R=B.map(()=>b),j=robustCost(T,L,R);assert((j===Infinity)===(base===Infinity),"robust feasibility");assert(j>=base&&j<=(base===0?0:(b+1)*base+b),"robust bound");cases++;impossible+=j===Infinity;if(i<50&&b===1)for(let d=0;d<=4;d++){assert(robustHorizon(T,L,R,d)===(j<=d),"robust horizon");horizons++}}}return {cases,impossible,horizons}}

console.log(JSON.stringify(run(), null, 2));
