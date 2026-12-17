import {discoverSupport,readOnlyDescription,feasibleDifferenceConstraints} from "../src/noisy-support.mjs";

function assert(x,m){if(!x)throw Error(m)}
function brute(b,k,D){
  // Finite bound for integer representatives: an unanchored block must
  // have at least one zero, and each edge bounds the difference.
  // Singletons have a bounded absolute interval.
  const M=b.size===1?Math.abs(b.direct.value)+b.direct.error:b.edges.reduce((s,e)=>s+Math.abs(e.value)+e.error,0);
  const alphabet=[0,...Array.from({length:Math.max(0,M-D+1)},(_,i)=>D+i).flatMap(x=>[x,-x])];
  const found=new Map();
  function go(x,w){
    if(x.length===b.size){
      const valid=b.size===1?Math.abs(x[0]-b.direct.value)<=b.direct.error:b.edges.every(e=>Math.abs(x[e.v]-x[e.u]-e.value)<=e.error)&&(b.anchor.value===undefined||Math.abs(x[b.anchor.v]-b.anchor.value)<=b.anchor.error);
      if(valid)found.set(x.map(z=>Number(z!==0)).join(""),w);
      return;
    }
    for(const z of alphabet)if(w+Number(z!==0)<=k)go([...x,z],w+Number(z!==0));
  }
  go([],0);return [...found].map(([p,w])=>({p,w}));
}
function oracle(blocks,k,D){
  const V=blocks.map(b=>brute(b,k,D));if(V.some(v=>!v.length))return {status:"inconsistent"};
  const m=V.map(v=>Math.min(...v.map(x=>x.w))),a=m.reduce((s,x)=>s+x,0);if(a>k)return {status:"inconsistent"};
  const F=V.map((v,i)=>v.filter(x=>a-m[i]+x.w<=k));
  const amb=F.map((v,i)=>v.length>1?i:-1).filter(i=>i>=0);
  return amb.length?{status:"needs_anchor",i:amb[0]}:{status:"identified",p:F.map(v=>v[0].p)};
}
function run(){
  let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
  let cases=0,anchors=0,identified=0,inconsistent=0,rejected=0;
  const check=(blocks,k,D)=>{const a=discoverSupport({blocks,k,delta:D}),o=oracle(blocks,k,D);assert(a.status===o.status,"status differs");if(a.status==="needs_anchor"){assert(a.request.block===blocks[o.i].id,"wrong request");anchors++}if(a.status==="identified"){const p=a.supports.map((s,i)=>Array.from({length:blocks[i].size},(_,j)=>Number(s.changed.includes(j))).join(""));assert(p.join("|")===o.p.join("|"),"wrong support");identified++}if(a.status==="inconsistent")inconsistent++;assert(a.actions.length===0&&readOnlyDescription(a).actions.length===0,"unsafe write");cases++;return a};
  for(let i=0;i<240;i++){
    const k=1+rand(2),D=7,blocks=[],truth=[];let budget=k;
    for(let b=0;b<2;b++){const n=k+1,x=Array(n).fill(0);for(let v=0;v<n;v++)if(budget&&rand(3)===0){x[v]=(rand(2)?1:-1)*(D+rand(3));budget--}
      const edges=Array.from({length:n-1},(_,u)=>({u,v:u+1,value:x[u+1]-x[u]+rand(3)-1,error:1}));
      if(i%11===0)edges[0].value+=50;
      truth.push(x);blocks.push({id:"b"+b,size:n,edges,anchor:{v:0,error:1}});
    }
    const a=check(blocks,k,D);if(a.status==="needs_anchor"){const b=blocks.findIndex(b=>b.id===a.request.block);blocks[b].anchor.value=truth[b][0]+rand(3)-1;check(blocks,k,D)}
  }
  for(const blocks of [[{id:"s",size:1,direct:{value:0,error:4}}],[{id:"x",size:2,edges:[{u:0,v:1,value:0,error:4}],anchor:{v:0,error:1}}]]){
    try{discoverSupport({blocks,k:1,delta:7});throw Error("accepted bad margin")}catch(e){assert(e.message!=="accepted bad margin","invalid margin accepted");rejected++}
  }
  assert(!feasibleDifferenceConstraints(2,[[0,1,-1n],[1,0,-1n]]),"negative cycle");
  assert(feasibleDifferenceConstraints(2,[[0,1,1n],[1,0,-1n]]),"zero cycle");
  return {cases,anchors,identified,inconsistent,rejected};
}
console.log(JSON.stringify(run(),null,2));
