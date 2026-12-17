// Reference implementation for R22A, offline/model-relative only.
// Integer-scaled observations; exact BigInt difference constraints.
// No device discovery, actuation, or hardware safety certificate.
const integer=(x,name)=>{if(typeof x==="bigint")return x;if(!Number.isSafeInteger(x))throw new Error(name+" must be a safe integer or bigint");return BigInt(x)};
const nonneg=(x,name)=>{const a=integer(x,name);if(a<0n)throw new Error(name+" must be nonnegative");return a};
const index=(x,n)=>{if(!Number.isSafeInteger(x)||x<0||x>=n)throw new Error("invalid vertex");return x};
const abs=x=>x<0n?-x:x;

// x_v - x_u <= c. A super-source with zero arcs to all vertices
// is implicit in zero initialization. Negative cycle = infeasible.
export function feasibleDifferenceConstraints(n, arcs){
  const d=Array(n).fill(0n);
  for(let i=0;i<n;i++){
    let changed=false;
    for(const [u,v,c] of arcs){if(d[v]>d[u]+c){d[v]=d[u]+c;changed=true}}
    if(!changed)return true;
  }
  return false;
}
function interval(arcs,u,v,lo,hi){
  arcs.push([u,v,hi],[v,u,-lo]);
}
function normalize(b,k,delta,maxBlock){
  const n=b.size;
  if(!Number.isSafeInteger(n)||n<1||n>maxBlock)throw new Error("block size outside configured resource limit");
  if(n===1){
    const value=integer(b.direct?.value,"direct.value"),err=nonneg(b.direct?.error,"direct.error");
    if(delta<=2n*err)throw new Error("direct separation margin not met");
    return {n,arcs:[[n,0,value+err],[0,n,-value+err]],anchor:null};
  }
  if(n<k+1)throw new Error("block too small for sparse ambiguity guarantee");
  if(!Array.isArray(b.edges)||b.edges.length!==n-1)throw new Error("require spanning tree");
  const adj=Array.from({length:n},()=>[]),arcs=[];
  for(const e of b.edges){
    const u=index(e.u,n),v=index(e.v,n),r=integer(e.value,"edge.value"),err=nonneg(e.error,"edge.error");
    if(u===v)throw new Error("self-loop");
    adj[u].push([v,err]);adj[v].push([u,err]);
    interval(arcs,u,v,r-err,r+err);
  }
  function dist(root){const d=Array(n).fill(null),todo=[root];d[root]=0n;for(let i=0;i<todo.length;i++){const u=todo[i];for(const [v,w] of adj[u])if(d[v]===null){d[v]=d[u]+w;todo.push(v)}}if(todo.length!==n)throw new Error("disconnected tree");return d}
  let diam=0n;
  for(let u=0;u<n;u++)for(const r of dist(u))if(r>diam)diam=r;
  const v=index(b.anchor?.v,n),err=nonneg(b.anchor?.error,"anchor.error");
  const radius=dist(v).reduce((a,c)=>a>c?a:c,0n);
  if(delta<=2n*diam||delta<=2n*(err+radius))throw new Error("tree or anchor separation margin not met");
  const anchor={v,err};
  if(b.anchor.value!==undefined){
    const a=integer(b.anchor.value,"anchor.value");interval(arcs,n,v,a-err,a+err);
  }
  return {n,arcs,anchor};
}
// For each support choose signs of nonzeros. Difference constraints with
// integral bounds are feasible over the reals iff feasible over integers.
// Return one support mask per feasible pattern, not guessed amplitudes.
function possibleSupports(b,k,delta){
  const n=b.n,result=new Map();
  function dfs(v,w,mask,arcs){
    if(v===n){if(!result.has(mask)&&feasibleDifferenceConstraints(n+1,arcs))result.set(mask,w);return}
    dfs(v+1,w,mask,[...arcs,[n,v,0n],[v,n,0n]]);
    if(w<k){
      const m=mask|(1n<<BigInt(v));
      dfs(v+1,w+1,m,[...arcs,[v,n,-delta]]);
      dfs(v+1,w+1,m,[...arcs,[n,v,-delta]]);
    }
  }
  dfs(0,0,0n,b.arcs);
  return [...result].map(([mask,w])=>({mask,w})).sort((a,b)=>a.w-b.w);
}
export function discoverSupport({blocks,k,delta,maxBlock=9}){
  if(!Number.isSafeInteger(k)||k<0)throw new Error("invalid sparsity budget");
  if(!Number.isSafeInteger(maxBlock)||maxBlock<1||maxBlock>13)throw new Error("invalid resource limit");
  delta=integer(delta,"delta");if(delta<=0n)throw new Error("delta must be positive");
  if(!Array.isArray(blocks)||new Set(blocks.map(b=>b.id)).size!==blocks.length||blocks.some(b=>typeof b.id!=="string"||!b.id))throw new Error("unique block IDs required");
  const B=blocks.map(b=>normalize(b,k,delta,maxBlock));
  const V=B.map(b=>possibleSupports(b,k,delta));
  if(V.some(v=>!v.length))return {status:"inconsistent",scope:"model-relative",actions:[]};
  const a=V.reduce((s,v)=>s+v[0].w,0);
  if(a>k)return {status:"inconsistent",scope:"model-relative",actions:[]};
  const F=V.map(v=>v.filter(c=>a-v[0].w+c.w<=k));
  const ambiguous=F.map((v,i)=>v.length>1?i:-1).filter(i=>i>=0);
  if(ambiguous.length>1)throw new Error("internal theorem invariant violated");
  if(ambiguous.length){
    const i=ambiguous[0],anchor=B[i].anchor;
    if(!anchor||blocks[i].anchor.value!==undefined)throw new Error("internal anchor invariant violated");
    return {status:"needs_anchor",scope:"model-relative",actions:[],request:{block:blocks[i].id,vertex:anchor.v}};
  }
  return {status:"identified",scope:"model-relative",actions:[],supports:F.map((v,i)=>({block:blocks[i].id,changed:Array.from({length:B[i].n},(_,j)=>j).filter(j=>Boolean(v[0].mask&(1n<<BigInt(j))))}))};
}

// Deliberately fail-closed read-only interface; even a successful support
// inference cannot authorize an actuator or infer a capability contract.
export function readOnlyDescription(result){
  return {status:result.status,scope:"model-relative",properties:{support:result.status==="identified"?result.supports:null},actions:[],warning:"Not an actuation or safety certificate."};
}
