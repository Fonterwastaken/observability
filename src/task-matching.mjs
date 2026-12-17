// Read-only model-relative matching projection. No hardware commands.
export function projectMatching({allowed,labels,targets=null,costs=null}){
 const n=allowed?.length;
 if(!Number.isInteger(n)||n<1||n>256||!Array.isArray(labels)||labels.length!==n||labels.some(x=>typeof x!=="string"))throw Error("bad graph/labels");
 if(!allowed.every(r=>Array.isArray(r)&&r.length===n&&r.every(x=>typeof x==="boolean")))throw Error("bad allowed matrix");
 targets=targets??Array.from({length:n},(_,i)=>i);
 costs=costs??Array(n).fill(1);
 if(!Array.isArray(targets)||new Set(targets).size!==targets.length||targets.some(i=>!Number.isInteger(i)||i<0||i>=n)||!Array.isArray(costs)||costs.length!==n||costs.some(c=>c!==null&&(!Number.isSafeInteger(c)||c<=0)))throw Error("bad targets/costs");
 const owner=Array(n).fill(-1);
 function aug(i,seen){
  for(let j=0;j<n;j++)if(allowed[i][j]&&!seen[j]){
   seen[j]=true;
   if(owner[j]<0||aug(owner[j],seen)){owner[j]=i;return true}
  }
  return false
 }
 const base={scope:"model-relative",actions:[]};
 for(let i=0;i<n;i++)if(!aug(i,Array(n).fill(false)))return {...base,status:"inconsistent"};
 const p=Array(n);owner.forEach((i,j)=>p[i]=j);
 const adj=allowed.map(r=>r.flatMap((ok,j)=>ok?[owner[j]]:[]));
 // Tarjan SCC of the contracted matching graph.
 let idx=0;const num=Array(n).fill(-1),low=Array(n),stack=[],on=Array(n).fill(false),block=Array(n).fill(-1),blocks=[];
 function dfs(i){
  num[i]=low[i]=idx++;stack.push(i);on[i]=true;
  for(const j of adj[i]){
   if(num[j]<0){dfs(j);low[i]=Math.min(low[i],low[j])}
   else if(on[j])low[i]=Math.min(low[i],num[j])
  }
  if(low[i]===num[i]){
   const rows=[];for(;;){const j=stack.pop();on[j]=false;block[j]=blocks.length;rows.push(j);if(j===i)break}
   blocks.push(rows)
  }
 }
 for(let i=0;i<n;i++)if(num[i]<0)dfs(i);
 const support=allowed.map((r,i)=>r.flatMap((ok,j)=>ok&&block[i]===block[owner[j]]?[j]:[]));
 const projection=targets.map(i=>({row:i,columns:support[i],labels:[...new Set(support[i].map(j=>labels[j]))].sort()}));
 let total=0,plan=[],exact=true;
 const sum=rows=>rows.reduce((s,i)=>s+(costs[i]??Infinity),0);
 for(const rows of blocks){
  const ts=rows.filter(i=>targets.includes(i));
  if(!ts.length||ts.every(i=>new Set(support[i].map(j=>labels[j])).size===1))continue;
  if(!rows.every(i=>support[i].length===rows.length)){exact=false;continue}
  let choice=ts,c=sum(ts);
  for(const v of rows){const a=rows.filter(i=>i!==v),z=sum(a);if(z<c){c=z;choice=a}}
  total+=c;plan.push(...choice)
 }
 if(Number.isFinite(total)&&!Number.isSafeInteger(total))throw Error("cost overflow");
 const known=projection.filter(p=>p.labels.length===1).map(p=>({row:p.row,label:p.labels[0]}));
 const status=known.length===targets.length?"identified":"ambiguous";
 return {...base,status,known,projection,blocks:blocks.map(rows=>({rows,columns:rows.map(i=>p[i])})),
   anchorDesign:exact?(Number.isFinite(total)?{status:"exact",cost:total,rows:plan}:{status:"unidentifiable"}):{status:"unsupported"}};
}
