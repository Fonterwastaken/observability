// R38-R40 finite-group reference engine. Offline, read-only.
// Validated comparison model and hard shared-reference premise are EXTERNAL.
export function validateGroup(group){
 const {mul,action}=group,q=mul?.length;
 if(!Number.isInteger(q)||q<2||q>64||!Array.isArray(action)||action.length!==q)throw Error("group size/action");
 const L=action[0]?.length;
 if(!Number.isInteger(L)||L<1||L>4096)throw Error("signature size");
 const perm=p=>Array.isArray(p)&&p.length===L&&new Set(p).size===L&&p.every(i=>Number.isInteger(i)&&i>=0&&i<L);
 if(!mul.every(r=>Array.isArray(r)&&r.length===q&&r.every(x=>Number.isInteger(x)&&x>=0&&x<q))||!action.every(perm))throw Error("bad table");
 const inv=[];
 for(let a=0;a<q;a++){
  if(mul[a][0]!==a||mul[0][a]!==a)throw Error("identity must be 0");
  const i=mul[a].findIndex((x,b)=>x===0&&mul[b][a]===0);
  if(i<0)throw Error("inverse");inv.push(i);
  for(let b=0;b<q;b++){
   for(let c=0;c<q;c++)if(mul[mul[a][b]][c]!==mul[a][mul[b][c]])throw Error("associativity");
   for(let j=0;j<L;j++)if(action[mul[a][b]][j]!==action[a][action[b][j]])throw Error("not a group action");
  }
 }
 if(action[0].some((x,i)=>x!==i))throw Error("identity action");
 return {q,L,mul,action,inv};
}
export function applyAction(p,s){const out=Array(s.length);p.forEach((v,i)=>out[v]=s[i]);return out}
const hamming=(a,b)=>a.reduce((s,x,i)=>s+Number(x!==b[i]),0);
const vertex=(v,n)=>{if(!Number.isSafeInteger(v)||v<0||v>=n)throw Error("invalid vertex");return v};
const nat=(x)=>Number.isSafeInteger(x)&&x>=0;
const costOK=x=>Number.isSafeInteger(x)&&x>0;
const result=(status,extra={})=>({status,scope:"model-relative",actions:[],...extra});
export function relativeCandidates(G,left,right,eLeft=0,eRight=0){
 if(!Array.isArray(left)||!Array.isArray(right)||left.length!==G.L||right.length!==G.L||
 ![...left,...right].every(x=>typeof x==="string"||Number.isSafeInteger(x))||
 !nat(eLeft)||!nat(eRight)||eLeft>G.L||eRight>G.L)throw Error("bad signature/error");
 const out=[];
 for(let g=0;g<G.q;g++)if(hamming(applyAction(G.action[g],left),right)<=eLeft+eRight)out.push(G.inv[g]);
 return out;
}
export function planFleet(input,answers=[]){
 const {group,n,k,comparisons,targets,anchors}=input,G=validateGroup(group),{q,mul,inv}=G;
 if(!nat(n)||n<1||n>100000||!nat(k)||k>n||!Array.isArray(comparisons)||!Array.isArray(targets)||!Array.isArray(anchors)||!Array.isArray(answers))throw Error("bad fleet input");
 if(new Set(targets).size!==targets.length)throw Error("duplicate target");
 targets.forEach(v=>vertex(v,n));
 const adj=Array.from({length:n},()=>[]),omitted=[];
 for(let i=0;i<comparisons.length;i++){
  const e=comparisons[i],u=vertex(e.u,n),v=vertex(e.v,n);
  if(u===v)throw Error("self comparison");
  const r=relativeCandidates(G,e.left,e.right,e.eLeft??0,e.eRight??0);
  if(!r.length)return result("inconsistent",{reason:"comparison",edge:i});
  if(r.length!==1){omitted.push(i);continue}
  adj[u].push([v,r[0]]);adj[v].push([u,inv[r[0]]]);
 }
 const z=Array(n).fill(-1),comp=Array(n).fill(-1),C=[];
 for(let u=0;u<n;u++)if(z[u]<0){
  const vs=[u],id=C.length;z[u]=0;comp[u]=id;
  for(let i=0;i<vs.length;i++){const a=vs[i];for(const [v,r] of adj[a]){
   const b=mul[z[a]][r];
   if(z[v]<0){z[v]=b;comp[v]=id;vs.push(v)}else if(z[v]!==b)return result("inconsistent",{reason:"cycle"});
  }}
  const hist=Array(q).fill(0);for(const v of vs)hist[z[v]]++;
  const w=Array.from({length:q},(_,s)=>vs.length-hist[inv[s]]),a=Math.min(...w);
  C.push({id,vs,w,a,P:[],anchor:null,target:false});
 }
 for(const v of targets)C[comp[v]].target=true;
 for(const a of anchors){
  const v=vertex(a.vertex,n);if(!costOK(a.cost))throw Error("bad anchor cost");
  const c=C[comp[v]];if(!c.anchor||a.cost<c.anchor.cost)c.anchor={vertex:v,cost:a.cost};
 }
 const A=C.reduce((s,c)=>s+c.a,0),B=k-A;
 if(B<0)return result("inconsistent",{reason:"reference-budget",minimumDiscrepancy:A});
 for(const c of C)c.P=c.w.map((w,s)=>w<=c.a+B?s:-1).filter(s=>s>=0);
 const ambiguous=C.filter(c=>c.P.length>1),known=C.filter(c=>c.P.length===1),targetC=C.filter(c=>c.target);
 const base={minimumDiscrepancy:A,slack:B,omittedComparisons:omitted,componentCount:C.length,ambiguousComponents:ambiguous.map(c=>c.id)};
 if(!targetC.length){if(answers.length)throw Error("extra answers");return result("identified",{...base,anchorCost:0,labels:[]})}
 if(ambiguous.length>1)return result("unsupported",{...base,reason:"multiple ambiguous components"});
 const U=ambiguous[0],needsKnown=targetC.some(c=>c.P.length===1),needsU=!!U?.target;
 const cheap=known.filter(c=>c.anchor).sort((a,b)=>a.anchor.cost-b.anchor.cost||a.id-b.id)[0];
 if((needsKnown&&!cheap)||(needsU&&!U.anchor))return result("unidentifiable",{...base,reason:"missing anchor"});
 const plan=[...(needsKnown?[cheap]:[]),...(needsU?[U]:[])];
 const anchorCost=plan.reduce((s,c)=>s+c.anchor.cost,0);if(!Number.isSafeInteger(anchorCost))throw Error("cost overflow");
 if(answers.length>plan.length)throw Error("extra answers");
 let g=null,hU=null;
 for(let i=0;i<answers.length;i++){
  const c=plan[i],a=answers[i],v=c.anchor.vertex;
  if(a.vertex!==v||!nat(a.value)||a.value>=q)throw Error("bad anchor answer");
  const h=mul[a.value][inv[z[v]]];
  if(c===U)hU=h;else g=mul[h][inv[c.P[0]]];
 }
 if(g!==null&&hU!==null&&!U.P.includes(mul[inv[g]][hU]))return result("inconsistent",{...base,reason:"anchor-reference-budget"});
 if(answers.length<plan.length)return result("needs_anchor",{...base,anchorCost,anchorPlan:plan.map(c=>c.anchor),request:plan[answers.length].anchor});
 return result("identified",{...base,anchorCost,anchorPlan:plan.map(c=>c.anchor),labels:targets.map(v=>{
  const c=C[comp[v]],h=c===U?hU:mul[g][c.P[0]];
  return {vertex:v,frame:mul[h][z[v]]};
 }),warning:"Frame labels only. No verified physical capability or actuator binding."});
}

// Exact robust anchor schedule. Relative edges are assumed correct;
// the global corruption budget applies only to these absolute reports.
export function planFleetRobust(input,b,reports=[]){
 if(!nat(b)||b>Math.floor((Number.MAX_SAFE_INTEGER-1)/2)||!Array.isArray(reports))throw Error("bad error budget/reports");
 const first=planFleet(input);
 if(first.status!=="needs_anchor"){if(reports.length)throw Error("unexpected reports");return first}
 const canonical=first.anchorPlan,order=[...canonical].sort((a,b)=>b.cost-a.cost);
 const S=order.reduce((s,a)=>s+BigInt(a.cost),0n);
 let D=0n,tail=0n;
 for(const a of [...order].reverse()){const c=BigInt(a.cost);if(c-tail>D)D=c-tail;tail+=c}
 const worst=(BigInt(b)+1n)*S+BigInt(b)*D;
 if(worst>BigInt(Number.MAX_SAFE_INTEGER))throw Error("robust cost overflow");
 const bound=Number(worst),certified=new Map();let remaining=b,pos=0,spent=0;
 for(const anchor of order){
  const count=new Map();let n=0;
  for(;;){
   if(pos===reports.length)return result("needs_anchor",{anchorCostBound:bound,spent,remainingCorruptionBudget:remaining,request:anchor});
   const a=reports[pos++];
   if(a.vertex!==anchor.vertex||!Number.isSafeInteger(a.value))throw Error("unexpected anchor report");
   n++;spent+=anchor.cost;
   const votes=(count.get(a.value)??0)+1;count.set(a.value,votes);
   if(votes===remaining+1){
    if(a.value<0||a.value>=input.group.mul.length)return result("inconsistent",{reason:"anchor alphabet"});
    remaining-=n-votes;certified.set(anchor.vertex,a.value);break;
   }
   if(n>=2*remaining+1)return result("inconsistent",{reason:"corruption model"});
  }
 }
 if(pos!==reports.length)throw Error("extra reports");
 const r=planFleet(input,canonical.map(a=>({vertex:a.vertex,value:certified.get(a.vertex)})));
 return {...r,spent,anchorCostBound:bound,remainingCorruptionBudget:remaining};
}
