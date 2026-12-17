function assert(x,msg){if(!x)throw Error(msg)}

function subs(n){return Array.from({length:2**n-1},(_,i)=>i+1)}

function bits(mask,n){return Array.from({length:n},(_,i)=>i).filter(i=>mask&(1<<i))}

function split(B,t){const p=new Map();for(const h of B){const y=t.q[h];if(!p.has(y))p.set(y,[]);p.get(y).push(h)}return [...p.values()]}

function pure(B,L){return B.every(h=>L[h]===L[B[0]])}

function cover(B,t){return B.every(h=>t.s[h])&&split(B,t).length>1}

function oracle(B,L,T){if(pure(B,L))return null;const t=T.find(t=>cover(B,t));if(!t)return B;for(const child of split(B,t)){const b=oracle(child,L,T);if(b)return b}return null}

function allChoices(T){return Array.from({length:2**T.length},(_,mask)=>{const a=bits(mask,T.length);return {a,c:a.reduce((s,i)=>s+T[i].w,0)}}).sort((a,b)=>a.c-b.c)}

function full(B,L,T){for(const x of allChoices(T)){const A=x.a.map(i=>T[i]);let ok=true;for(const m of subs(B.length)){const V=bits(m,B.length);if(!pure(V,L)&&!A.some(t=>cover(V,t))){ok=false;break}}if(ok)return x.c}return Infinity}

function lazy(B,L,T){const choices=allChoices(T);const cuts=[];for(;;){const x=choices.find(x=>cuts.every(b=>x.a.some(i=>cover(b,T[i]))));if(!x)return {cost:Infinity,cuts:cuts.length};const b=oracle(B,L,x.a.map(i=>T[i]));if(!b)return {cost:x.c,cuts:cuts.length};cuts.push(b)}}

function successor(B,a,model){const P=new Map();for(const z of bits(B,model.n)){const R=model.R[z][a];if(!R||(R&~model.safe))return null;for(const u of bits(R,model.n)){const y=model.obs[u];P.set(y,(P.get(y)||0)|(1<<u))}}return [...P.values()]}

function ranks(model){const W=new Map();const beliefs=subs(model.n).filter(B=>!(B&~model.safe));for(const B of beliefs)if(model.goal(B))W.set(B,0);let r=0;for(;;){const add=beliefs.filter(B=>!W.has(B)&&Array.from({length:model.actions},(_,a)=>successor(B,a,model)).some(ch=>ch&&ch.every(C=>W.has(C))));if(!add.length)return W;r++;for(const B of add)W.set(B,r)}}

function horizon(model,B,r){if(model.goal(B))return true;if(!r)return false;for(let a=0;a<model.actions;a++){const ch=successor(B,a,model);if(ch&&ch.every(C=>horizon(model,C,r-1)))return true}return false}

function compile(models,possible,contracts,authorized,evidence){if(!possible.length||possible.some(i=>!models[i]))return {state:"model-failure",actions:[]};return {state:"model-consistent",actions:contracts.filter(c=>c.binding&&c.precondition&&c.envelope&&authorized.includes(c.id)&&evidence.includes(c.id)&&possible.every(i=>models[i].includes(c.id))).map(c=>c.id)}}

function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};let architectures=0,cuts=0,impossible=0,dynamic=0,api=0;for(let i=0;i<500;i++){const n=2+rand(5),B=Array.from({length:n},(_,i)=>i),L=B.map(()=>rand(3)),T=Array.from({length:1+rand(8)},()=>({q:B.map(()=>rand(3)),s:B.map(()=>rand(4)!==0),w:1+rand(8)}));const x=lazy(B,L,T);assert(x.cost===full(B,L,T),"lazy optimization");architectures++;cuts+=x.cuts;impossible+=x.cost===Infinity}for(let i=0;i<200;i++){const n=3+rand(2),model={n,actions:2,safe:1+rand(2**n-1),obs:Array.from({length:n},()=>rand(2)),R:Array.from({length:n},()=>Array.from({length:2},()=>rand(2**n))),goal:B=>bits(B,n).every(z=>z===0)};const W=ranks(model);for(const B of subs(n).filter(B=>!(B&~model.safe))){for(let r=0;r<=n;r++){assert(horizon(model,B,r)===((W.get(B)??Infinity)<=r),"belief horizon");dynamic++}}}
const staged={n:5,actions:2,safe:31,obs:[0,0,0,1,2],R:[[4,0],[4,0],[0,8|16],[8,8],[16,16]],goal:B=>B===8||B===16};assert(ranks(staged).get(3)===2,"state-changing exploration");dynamic++;
const contract=[{id:"start",binding:"synthetic",precondition:"idle",envelope:"abstract safe envelope"},{id:"speed",binding:"synthetic",precondition:"idle",envelope:"abstract safe envelope"},{id:"stop",binding:"",precondition:"any",envelope:"abstract safe envelope"}];const models=[["start","speed","stop"],["start","stop"]];const C=(v,a,e)=>compile(models,v,contract,a,e).actions.join(",");assert(C([0,1],["start","speed","stop"],["start","speed","stop"])==="start","intersection");api++;assert(C([0],["start","speed"],["start","speed"])==="start,speed","refinement");api++;assert(C([],["start"],["start"])==="","empty fail closed");api++;assert(C([0,1],[],["start"])==="","authorization");api++;assert(C([0,1],["start"],[])==="","evidence");api++;assert(C([9],["start"],["start"])==="","invalid model");api++;
return {architectures,cuts,impossible,dynamic,api}}

console.log(JSON.stringify(run(), null, 2));
