// Exact finite, noiseless R41A adaptive oracle. Offline model-relative.
import {validateGroup} from "./fleet-grounding.mjs";
const nat=x=>Number.isSafeInteger(x)&&x>=0;
export function adaptiveAnchorPlan({group,components,k,maxComponents=18,maxStates=50000},answers=[]){
 const {q,mul,inv}=validateGroup(group),base={scope:"model-relative",actions:[]};
 if(!nat(k)||!Array.isArray(components)||!nat(maxComponents)||maxComponents>24||!nat(maxStates)||maxStates<1||maxStates>1000000||!Array.isArray(answers))throw Error("bad input");
 const n=components.length;
 if(n>maxComponents)return {...base,status:"unsupported",reason:"component cap"};
 const C=components.map((c,i)=>{
  if(!Array.isArray(c.weights)||c.weights.length!==q||!c.weights.every(nat)||!(c.cost===null||(nat(c.cost)&&c.cost>0)))throw Error("bad component");
  const a=Math.min(...c.weights);return {i,a,e:c.weights.map(w=>w-a),target:c.target===true,cost:c.cost};
 });
 const A=C.reduce((s,c)=>s+c.a,0);if(!nat(A))throw Error("weight overflow");
 if(A>k)return {...base,status:"inconsistent",reason:"reference budget"};
 let U=(1<<n)-1,R=Array(q).fill(k-A),spent=0;
 const known=new Map();
 function possible(i,R){
  const out=new Set();for(let g=0;g<q;g++)if(R[g]>=0)for(let s=0;s<q;s++)if(C[i].e[s]<=R[g])out.add(mul[g][s]);return [...out].sort((a,b)=>a-b);
 }
 function update(i,h,R){return R.map((r,g)=>r<0?-1:Math.max(-1,r-C[i].e[mul[inv[g]][h]]))}
 const memo=new Map();let visited=0;
 function dp(U,R){
  const key=U+"|"+R.join(",");if(memo.has(key))return memo.get(key);
  if(++visited>maxStates)throw Error("state cap");
  const P=C.map((c,i)=>(U&(1<<i))?possible(i,R):[]);
  if(C.every((c,i)=>!c.target||!(U&(1<<i))||P[i].length===1)){const z={cost:0,next:null};memo.set(key,z);return z}
  let best={cost:Infinity,next:null};
  for(let i=0;i<n;i++)if((U&(1<<i))&&C[i].cost!==null&&P[i].length>1){
   let worst=0;
   for(const h of P[i]){
    worst=Math.max(worst,dp(U^(1<<i),update(i,h,R)).cost);
    if(worst===Infinity)break;
   }
   const v=C[i].cost+worst;if(Number.isFinite(v)&&!nat(v))throw Error("cost overflow");
   if(v<best.cost)best={cost:v,next:i};
  }
  memo.set(key,best);return best;
 }
 try{
  const root=dp(U,R);
  if(root.cost===Infinity)return {...base,status:"unidentifiable",states:visited};
  for(const a of answers){
   const now=dp(U,R);
   if(now.next===null||a.component!==now.next||!nat(a.value)||a.value>=q)throw Error("answer does not match pending anchor");
   if(!possible(a.component,R).includes(a.value))return {...base,status:"inconsistent",reason:"anchor"};
   const i=a.component;spent+=C[i].cost;if(!nat(spent))throw Error("cost overflow");
   known.set(i,a.value);R=update(i,a.value,R);U^=1<<i;
  }
  const now=dp(U,R),common={...base,initialOptimum:root.cost,remainingOptimum:now.cost,spent,states:visited};
  if(now.next!==null)return {...common,status:"needs_anchor",request:{component:now.next,cost:C[now.next].cost}};
  return {...common,status:"identified",labels:C.filter(c=>c.target).map(c=>({component:c.i,frame:known.has(c.i)?known.get(c.i):possible(c.i,R)[0]}))};
 }catch(e){if(e.message==="state cap")return {...base,status:"unsupported",reason:"state cap",states:visited};throw e}
}
