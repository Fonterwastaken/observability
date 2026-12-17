import {validateGroup,applyAction,relativeCandidates,planFleet,planFleetRobust} from "../src/fleet-grounding.mjs";
function assert(x,m){if(!x)throw Error(m)}
function cyclic(q){return {mul:Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>(a+b)%q)),action:Array.from({length:q},(_,a)=>Array.from({length:q},(_,i)=>(a+i)%q))}}
function symmetric3(){const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];return {action:P,mul:P.map(a=>P.map(b=>P.findIndex(p=>p.every((v,i)=>v===a[b[i]]))))}}
function all(q,n){let H=[[]];for(let i=0;i<n;i++)H=H.flatMap(x=>Array.from({length:q},(_,v)=>[...x,v]));return H}
function exact(H,T,A){const m=new Map();function dp(H){if(H.every(x=>T.every(v=>x[v]===H[0][v])))return 0;const key=H.map(x=>x.join(",")).join(";");if(m.has(key))return m.get(key);let best=Infinity;for(const {vertex:v,cost} of A){const P=new Map();for(const x of H){if(!P.has(x[v]))P.set(x[v],[]);P.get(x[v]).push(x)}if(P.size>1)best=Math.min(best,cost+Math.max(...[...P.values()].map(dp)))}m.set(key,best);return best}return dp(H)}
function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};let trials=0,solved=0,impossible=0,unsupported=0,nonabelian=0,allWorlds=0,two=0,one=0,noise=0,zero=0;
for(const group of [cyclic(2),cyclic(3),symmetric3()]){
const G=validateGroup(group),{q,L,mul,inv}=G;
for(let i=0;i<240;i++){
 const n=1+rand(q===6?4:6),k=rand(n+1),g=rand(q),x=Array(n).fill(g);
 for(let j=0;j<k;j++)x[rand(n)]=rand(q);
 const comparisons=[],rel=[];
 for(let v=1;v<n;v++)if(rand(3)!==0){const u=rand(v),t=Array.from({length:L},(_,j)=>j),left=applyAction(G.action[inv[x[u]]],t),right=applyAction(G.action[inv[x[v]]],t);comparisons.push({u,v,left,right});rel.push([u,v,mul[inv[x[u]]][x[v]]])}
 // A constant template is deliberately uninformative; omission is conservative.
 if(n>1&&i%7===0)comparisons.push({u:0,v:n-1,left:Array(L).fill(0),right:Array(L).fill(0)});
 const targets=Array.from({length:n},(_,j)=>j).filter(()=>rand(3)!==0);
 const anchors=Array.from({length:n},(_,vertex)=>({vertex,cost:1+rand(9)})).filter(()=>rand(4)!==0);
 const input={group,n,k,comparisons,targets,anchors};
 const H=all(q,n).filter(y=>Array.from({length:q},(_,a)=>a).some(a=>y.filter(v=>v!==a).length<=k)&&rel.every(([u,v,r])=>mul[inv[y[u]]][y[v]]===r));
 assert(H.some(y=>y.join(",")===x.join(",")),"true world absent");
 const start=planFleet(input);trials++;nonabelian+=q===6;
 if(start.status==="unsupported"){unsupported++;continue}
 const opt=exact(H,targets,anchors);
 if(opt===Infinity){assert(start.status==="unidentifiable","missing access");impossible++;continue}
 assert(start.anchorCost===opt,"cost differs from exact tree");
 for(const y of H){let answers=[],r=start;while(r.status==="needs_anchor"){const v=r.request.vertex;answers.push({vertex:v,value:y[v]});r=planFleet(input,answers);assert(answers.length<=2,"too many anchors")}assert(r.status==="identified"&&r.actions.length===0,"not identified");assert(r.labels.every(t=>y[t.vertex]===t.frame),"wrong label");allWorlds++}
 const ans=[];let rr=start;while(rr.status==="needs_anchor"){const v=rr.request.vertex;ans.push({vertex:v,value:x[v]});rr=planFleet(input,ans)}
 zero+=ans.length===0;one+=ans.length===1;two+=ans.length===2;solved++;
}
for(let j=0;j<300;j++){const a=rand(q),b=rand(q),t=Array.from({length:L},()=>rand(5)),u=applyAction(G.action[inv[a]],t),v=applyAction(G.action[inv[b]],t),eu=rand(2),ev=rand(2);if(eu)u[rand(L)]=99;if(ev)v[rand(L)]=98;const R=relativeCandidates(G,u,v,eu,ev);assert(R.includes(mul[inv[a]][b]),"noisy match lost truth");noise++}
}
const group=cyclic(2),p=planFleet({group,n:2,k:0,targets:[0,1],anchors:[{vertex:0,cost:1}],comparisons:[{u:0,v:1,left:[0,1],right:[1,0]}]});assert(p.status==="inconsistent","contradictory sparse prior");
const q=planFleet({group,n:3,k:2,targets:[0],anchors:[{vertex:0,cost:1}],comparisons:[{u:0,v:1,left:[0,1],right:[1,0]},{u:1,v:2,left:[0,1],right:[1,0]},{u:0,v:2,left:[0,1],right:[1,0]}]});assert(q.status==="inconsistent"&&q.reason==="cycle","cycle detection");
const big={group,n:100,k:2,targets:Array.from({length:100},(_,i)=>i),anchors:Array.from({length:100},(_,vertex)=>({vertex,cost:1})),comparisons:Array.from({length:100},(_,i)=>i).filter(i=>i%10).map(i=>({u:i-1,v:i,left:[0,1],right:[0,1]}))};const r=planFleet(big);assert(r.status==="needs_anchor"&&r.anchorCost===1,"100 device example");
return {trials,solved,impossible,unsupported,nonabelian,allWorlds,zero,one,two,noise,largeExample:100}}


function exactRobust(H,T,A,b){
 const memo=new Map();function dp(R){
  const I=R.map((r,j)=>r>=0?j:-1).filter(j=>j>=0);
  if(I.every(j=>T.every(v=>H[j][v]===H[I[0]][v])))return 0;
  const key=R.join(",");if(memo.has(key))return memo.get(key);
  let best=Infinity;
  for(const {vertex:v,cost} of A){const labels=[...new Set(I.map(j=>H[j][v]))];if(labels.length<2)continue;
   let worst=0;for(const y of labels){const r=R.map((a,j)=>a<0?-1:a-Number(H[j][v]!==y));if(r.some(a=>a>=0))worst=Math.max(worst,dp(r))}
   best=Math.min(best,cost+worst);
  }memo.set(key,best);return best;
 }return dp(H.map(()=>b))
}
function runRobust(){let seed=20261218;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};let exactChecks=0,transcripts=0,twoCases=0,oneCases=0,missing=0;
 for(const group of [cyclic(2),cyclic(3),symmetric3()]){const G=validateGroup(group),{q,L,mul,inv}=G;
 for(let i=0;i<120;i++){
  const n=1+rand(q===6?3:4),k=rand(n+1),g=rand(q),x=Array(n).fill(g);
  for(let j=0;j<k;j++)x[rand(n)]=rand(q);
  const comparisons=[],rel=[];for(let v=1;v<n;v++)if(rand(3)){const u=rand(v),t=Array.from({length:L},(_,j)=>j);comparisons.push({u,v,left:applyAction(G.action[inv[x[u]]],t),right:applyAction(G.action[inv[x[v]]],t)});rel.push([u,v,mul[inv[x[u]]][x[v]]])}
  const targets=Array.from({length:n},(_,j)=>j).filter(()=>rand(3)!==0),anchors=Array.from({length:n},(_,vertex)=>({vertex,cost:1+rand(9)})).filter(()=>rand(4)!==0);
  const input={group,n,k,comparisons,targets,anchors},H=all(q,n).filter(y=>Array.from({length:q},(_,a)=>a).some(a=>y.filter(v=>v!==a).length<=k)&&rel.every(([u,v,r])=>mul[inv[y[u]]][y[v]]===r));
  const first=planFleet(input);if(first.status==="unsupported"||H.length>36)continue;
  const b=1+(q===2?rand(2):0),opt=exactRobust(H,targets,anchors,b),start=planFleetRobust(input,b);
  if(opt===Infinity){assert(start.status==="unidentifiable","robust unavailable");missing++;exactChecks++;continue}
  if(!targets.length){assert(start.status==="identified"&&opt===0,"empty");exactChecks++;continue}
  assert(start.anchorCostBound===opt,"robust cost differs from exact minimax");
  exactChecks++;twoCases+=first.anchorPlan.length===2;oneCases+=first.anchorPlan.length===1;
  let max=0;
  function walk(hist,remaining){const p=planFleetRobust(input,b,hist);
   if(p.status==="identified"){assert(p.labels.every(t=>x[t.vertex]===t.frame)&&p.spent<=opt&&p.actions.length===0,"robust recovery");transcripts++;max=Math.max(max,p.spent);return}
   assert(p.status==="needs_anchor","valid transcript rejected");
   const v=p.request.vertex;walk([...hist,{vertex:v,value:x[v]}],remaining);
   if(remaining)for(let y=0;y<q;y++)if(y!==x[v])walk([...hist,{vertex:v,value:y}],remaining-1);
  }
  walk([],b);assert(max===opt,"worst case not reached");
 }}
 return {exactChecks,transcripts,twoCases,oneCases,missing}
}
console.log(JSON.stringify({noiseless:run(),robust:runRobust()},null,2));
