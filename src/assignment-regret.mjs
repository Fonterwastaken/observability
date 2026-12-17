// Exact integer assignment-regret projection. Offline research; no physical writes.
// Costs: nonnegative safe integers; null forbids an edge.
export function projectRegret({costs,labels,budget}){
 const n=costs?.length,base={scope:"model-relative",actions:[]};
 if(!Number.isInteger(n)||n<1||n>128||!Array.isArray(labels)||labels.length!==n||labels.some(x=>typeof x!=="string")||!Number.isSafeInteger(budget)||budget<0||!costs.every(r=>Array.isArray(r)&&r.length===n&&r.every(x=>x===null||(Number.isSafeInteger(x)&&x>=0))))throw Error("bad assignment input");
 const W=costs.map(r=>r.map(x=>x===null?null:BigInt(x)));
 let max=0n;for(const r of W)for(const x of r)if(x!==null&&x>max)max=x;
 const penalty=BigInt(n)*max+1n;
 const A=W.map(r=>r.map(x=>x??penalty));
 // Hungarian algorithm with exact integer potentials.
 const u=Array(n+1).fill(0n),v=Array(n+1).fill(0n),p=Array(n+1).fill(0),way=Array(n+1).fill(0);
 for(let i=1;i<=n;i++){
  p[0]=i;let j0=0;const minv=Array(n+1).fill(null),used=Array(n+1).fill(false);
  do{
   used[j0]=true;const i0=p[j0];let delta=null,j1=0;
   for(let j=1;j<=n;j++)if(!used[j]){
    const cur=A[i0-1][j-1]-u[i0]-v[j];
    if(minv[j]===null||cur<minv[j]){minv[j]=cur;way[j]=j0}
    if(delta===null||minv[j]<delta){delta=minv[j];j1=j}
   }
   for(let j=0;j<=n;j++)if(used[j]){u[p[j]]+=delta;v[j]-=delta}else if(j>0)minv[j]-=delta;
   j0=j1;
  }while(p[j0]!==0);
  do{const j1=way[j0];p[j0]=p[j1];j0=j1}while(j0!==0)
 }
 const match=Array(n);for(let j=1;j<=n;j++)match[p[j]-1]=j-1;
 if(match.some((j,i)=>W[i][j]===null))return {...base,status:"inconsistent"};
 const opt=match.reduce((s,j,i)=>s+W[i][j],0n);
 // Contract optimum matching edges; alternative matchings are cycle rotations.
 const E=W.map((r,i)=>match.map(j=>r[j]===null?null:r[j]-W[i][match[i]]));
 const D=E.map(r=>[...r]);
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(D[i][k]!==null)for(let j=0;j<n;j++)if(D[k][j]!==null){
  const z=D[i][k]+D[k][j];if(D[i][j]===null||z<D[i][j])D[i][j]=z
 }
 if(D.some((r,i)=>r[i]!==0n))throw Error("negative cycle contradicts optimum");
 const owner=Array(n);match.forEach((j,i)=>owner[j]=i);
 const safe=x=>{if(x>BigInt(Number.MAX_SAFE_INTEGER)||x<0n)throw Error("cost range");return Number(x)};
 const regrets=W.map((r,i)=>r.map((x,j)=>{const k=owner[j];return x===null||D[k][i]===null?null:safe(E[i][k]+D[k][i])}));
 const projection=regrets.map((r,i)=>{const columns=r.flatMap((z,j)=>z!==null&&z<=budget?[j]:[]);return {row:i,columns,labels:[...new Set(columns.map(j=>labels[j]))].sort()}});
 return {...base,status:projection.every(x=>x.labels.length===1)?"identified":"ambiguous",optimalCost:safe(opt),optimalMatching:match,regrets,projection,known:projection.filter(x=>x.labels.length===1).map(x=>({row:x.row,label:x.labels[0]}))};
}
