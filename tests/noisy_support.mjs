function assert(x,m){if(!x)throw Error(m)}

function vectors(n,k,A){const out=[];function go(a,w){if(a.length===n){out.push(a);return}for(const x of A)if(w+Number(x!==0)<=k)go([...a,x],w+Number(x!==0))}go([],0);return out}

function weight(x){return x.filter(z=>z!==0).length}

function pattern(x){return x.map(z=>Number(z!==0)).join("")}

function consistent(x,obs){return obs.every(o=>Math.abs((o.v===null?x[o.u]:x[o.v]-x[o.u])-o.y)<=o.err)}

function solve(n,k,A,blocks,obs,query){const V=blocks.map(C=>{const local=obs.filter(o=>C.includes(o.u)&&(o.v===null||C.includes(o.v))).map(o=>({...o,u:C.indexOf(o.u),v:o.v===null?null:C.indexOf(o.v)}));return vectors(C.length,k,A).filter(x=>consistent(x,local)).sort((a,b)=>weight(a)-weight(b))});if(V.some(v=>!v.length))return {status:"inconsistent"};const min=V.map(v=>weight(v[0])),a=min.reduce((s,x)=>s+x,0);if(a>k)return {status:"inconsistent"};const F=V.map((v,i)=>v.filter(x=>a-min[i]+weight(x)<=k));const ambiguous=F.map((v,i)=>new Set(v.map(pattern)).size>1?i:-1).filter(i=>i>=0);assert(ambiguous.length<=1,"multiple ambiguous blocks");if(ambiguous.length){const i=ambiguous[0],root=0,o=query(blocks[i][root]);F[i]=F[i].filter(x=>Math.abs(x[root]-o.y)<=o.err);if(!F[i].length)return {status:"inconsistent"};assert(new Set(F[i].map(pattern)).size===1,"anchor fails")}const ans=Array(n).fill(null);blocks.forEach((C,i)=>C.forEach((v,j)=>ans[v]=F[i][0][j]!==0));return {status:"ok",ans,extra:ambiguous.length}}

function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};let trials=0,ambiguous=0,zero=0,fullOracle=0;for(let i=0;i<1200;i++){const k=1+rand(3),n=(1+rand(2))*(k+1)+rand(2),D=2*(k+1)+1,A=[-D,0,D,2*D],blocks=[];for(let j=0;j<n;){const z=Math.min(k+1,n-j);if(z<k+1){blocks.push([j++]);continue}blocks.push(Array.from({length:z},(_,u)=>j+u));j+=z}const H=vectors(n,k,A),x=i%10===0?Array(n).fill(0):H[rand(H.length)];const obs=[];for(const C of blocks){if(C.length===1){const u=C[0];obs.push({u,v:null,y:x[u]+rand(3)-1,err:1})}else for(let j=1;j<C.length;j++){const u=C[j-1],v=C[j];obs.push({u,v,y:x[v]-x[u]+rand(3)-1,err:1})}}const allObs=[...obs];const r=solve(n,k,A,blocks,obs,u=>{const o={u,v:null,y:x[u]+rand(3)-1,err:1};allObs.push(o);return o});assert(r.status==="ok"&&r.ans.map(Number).join("")===pattern(x),"support incorrect");trials++;ambiguous+=r.extra;if(!weight(x)){zero++;assert(r.extra===0,"zero required anchor")}if(i%4===0){const F=H.filter(z=>consistent(z,allObs));assert(F.length&&new Set(F.map(pattern)).size===1,"full oracle mismatch");fullOracle++}}
const examples=[{x:[0,0],y:[2,0],o:[{u:0,v:1,y:-1,err:1}]},{x:[0],y:[2],o:[{u:0,v:null,y:1,err:1}]}];for(const e of examples)assert(consistent(e.x,e.o)&&consistent(e.y,e.o)&&pattern(e.x)!==pattern(e.y),"margin counterexample");return {trials,ambiguous,zero,fullOracle,marginCounterexamples:examples.length}}
console.log(JSON.stringify(run(), null, 2));
