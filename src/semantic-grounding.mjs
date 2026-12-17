// R29/R29B offline, model-relative semantic calibration.
// No physical device operations. The caller must independently validate model coverage,
// the discrepancy budget, local semantics, and safe repeatable grounding channels.
const natural=(x,n)=>{if(!Number.isSafeInteger(x)||x<0)throw new Error(n+" must be a nonnegative safe integer");return x};
const positive=(x,n)=>{natural(x,n);if(x===0)throw new Error(n+" must be positive");return x};
const add=(a,b)=>{const x=a+b;if(!Number.isSafeInteger(x))throw new Error("cost/budget overflow");return x};
const mul=(a,b)=>{const x=a*b;if(!Number.isSafeInteger(x))throw new Error("cost/budget overflow");return x};
export function projectSemantics({blocks,K}){
  natural(K,"K");
  if(!Array.isArray(blocks))throw new Error("blocks required");
  if(new Set(blocks.map(x=>x.id)).size!==blocks.length)throw new Error("duplicate block ID");
  const rows=blocks.map(b=>{
    if(typeof b.id!=="string"||!b.id)throw new Error("nonempty block ID required");
    positive(b.cost,"cost");
    if(!Array.isArray(b.candidates))throw new Error("candidates required");
    const minima=new Map();
    for(const h of b.candidates){
      if(typeof h.label!=="string"||!h.label)throw new Error("nonempty semantic label required");
      const w=natural(h.weight,"weight");
      minima.set(h.label,Math.min(w,minima.get(h.label)??Infinity));
    }
    const a=minima.size?Math.min(...minima.values()):Infinity;
    return {id:b.id,cost:b.cost,groundingAvailable:b.groundingAvailable===true,a,minima};
  });
  if(rows.some(r=>r.a===Infinity))return {status:"inconsistent",scope:"model-relative",actions:[]};
  const A=rows.reduce((s,r)=>add(s,r.a),0);
  if(A>K)return {status:"inconsistent",scope:"model-relative",actions:[]};
  const B=K-A;
  const P=rows.map(r=>({id:r.id,cost:r.cost,groundingAvailable:r.groundingAvailable,
    labels:[...r.minima].filter(([,w])=>w-r.a<=B).map(([l])=>l).sort()}));
  return {status:"consistent",scope:"model-relative",actions:[],minimumWeight:A,slack:B,blocks:P};
}
export function groundingBounds(costs,b){
  natural(b,"corruption budget");
  const sorted=[...costs].map(c=>positive(c,"cost")).sort((a,b)=>b-a);
  let S=0,D=0;
  for(let i=sorted.length-1;i>=0;i--){D=Math.max(D,sorted[i]-S);S=add(S,sorted[i]);}
  return {adaptive:add(mul(add(b,1),S),mul(b,D)),fixed:mul(add(mul(2,b),1),S),S,D};
}
// Pure state machine: the application supplies answers from independently grounded,
// authorized tests; no command is issued by this library. Arbitrary incorrect reports
// may be outside the known label alphabet and still consume the global error budget.
export function planGrounding(input,b,answers=[]){
  natural(b,"corruption budget");
  if(!Array.isArray(answers))throw new Error("answers array required");
  const P=projectSemantics(input);
  if(P.status!=="consistent")return P;
  const queue=P.blocks.filter(r=>r.labels.length>1).sort((a,b)=>b.cost-a.cost||a.id.localeCompare(b.id));
  const missing=queue.filter(r=>!r.groundingAvailable);
  if(missing.length)return {status:"unidentifiable",scope:"model-relative",actions:[],missing:missing.map(r=>r.id)};
  const bound=groundingBounds(queue.map(x=>x.cost),b);
  const known=new Map(P.blocks.filter(r=>r.labels.length===1).map(r=>[r.id,r.labels[0]]));
  let remaining=b,pos=0,spent=0;
  for(const block of queue){
    const freq=new Map();let count=0;
    for(;;){
      if(pos===answers.length)return {status:"needs_grounding",scope:"model-relative",actions:[],
        request:{block:block.id},remainingCorruptionBudget:remaining,spent,bound};
      const h=answers[pos++];
      if(h.block!==block.id||typeof h.label!=="string")throw new Error("answer does not match pending block");
      count++;spent=add(spent,block.cost);
      const n=(freq.get(h.label)??0)+1;freq.set(h.label,n);
      if(n===add(remaining,1)){
        if(!block.labels.includes(h.label))return {status:"inconsistent",scope:"model-relative",actions:[],spent};
        remaining-=count-n;
        if(remaining<0)return {status:"inconsistent",scope:"model-relative",actions:[],spent};
        known.set(block.id,h.label);
        break;
      }
      // A valid transcript must decide by 2*remaining+1 reports.
      if(count>=add(mul(2,remaining),1))return {status:"inconsistent",scope:"model-relative",actions:[],spent};
    }
  }
  if(pos!==answers.length)throw new Error("extra answers after completion");
  // Check that the selected labels can jointly satisfy the original shared budget.
  let w=0;
  for(const block of input.blocks){
    const label=known.get(block.id);
    const candidates=block.candidates.filter(x=>x.label===label);
    if(!candidates.length)return {status:"inconsistent",scope:"model-relative",actions:[],spent};
    w=add(w,Math.min(...candidates.map(x=>x.weight)));
  }
  if(w>input.K)return {status:"inconsistent",scope:"model-relative",actions:[],spent};
  return {status:"identified",scope:"model-relative",actions:[],spent,bound,
    labels:input.blocks.map(r=>({block:r.id,label:known.get(r.id)})),
    warning:"Not a verified actuator binding, controller, or safety certificate."};
}

// Standard split-conformal budget. Missing ground-truth candidates use
// Infinity; an infinite threshold must abstain. alpha = numerator/denominator.
export function calibratedBudget(scores,numerator,denominator){
  positive(numerator,"alpha numerator");positive(denominator,"alpha denominator");
  if(numerator>=denominator)throw new Error("risk must be strictly between zero and one");
  if(!Array.isArray(scores))throw new Error("calibration scores required");
  const values=scores.map(s=>s===Infinity?s:natural(s,"calibration score")).sort((a,b)=>a===b?0:a<b?-1:1);
  const N=BigInt(values.length),d=BigInt(denominator),p=BigInt(numerator);
  const rank=((N+1n)*(d-p)+d-1n)/d;
  const K=rank>N?Infinity:values[Number(rank)-1];
  return K===Infinity?{status:"abstain",reason:"infinite-calibration-threshold"}:{status:"finite",K,rank:Number(rank)};
}
