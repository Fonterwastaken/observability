// R39B exact fixed-schedule design on externally validated component weights.
// Does not perform measurements or issue physical commands.
import {validateGroup} from "./fleet-grounding.mjs";
const nat=x=>Number.isSafeInteger(x)&&x>=0;
export function fixedAnchorDesign({group,components,k,maxAvailable=16,maxStates=100000}){
 const G=validateGroup(group),{q,mul}=G;
 if(!nat(k)||!Array.isArray(components)||!nat(maxAvailable)||maxAvailable>20||!nat(maxStates)||maxStates<1||maxStates>1000000)throw Error("bad design input");
 const C=components.map((c,i)=>{
  if(!Array.isArray(c.weights)||c.weights.length!==q||!c.weights.every(nat)||
     !(c.cost===null||(nat(c.cost)&&c.cost>0)))throw Error("bad component weights/cost");
  const a=Math.min(...c.weights);return {i,cost:c.cost,target:c.target===true,a,e:c.weights.map(w=>w-a)}
 });
 const A=C.reduce((s,c)=>s+c.a,0);if(!nat(A))throw Error("weight overflow");
 const B=k-A,base={scope:"model-relative",actions:[]};
 if(B<0)return {...base,status:"inconsistent"};
 for(const c of C)c.ambiguous=c.e.filter(w=>w<=B).length>1;
 const mandatory=C.filter(c=>c.target&&c.ambiguous),knownTarget=C.some(c=>c.target&&!c.ambiguous);
 if(mandatory.some(c=>c.cost===null))return {...base,status:"unidentifiable"};
 const required=mandatory.reduce((s,c)=>s+c.cost,0);if(!nat(required))throw Error("cost overflow");
 if(!knownTarget)return {...base,status:"designed",cost:required,components:mandatory.map(c=>c.i)};
 const optional=C.filter(c=>c.cost!==null&&!mandatory.includes(c));
 if(optional.length>maxAvailable)return {...base,status:"unsupported",reason:"design search resource cap"};
 function grounded(J){
  for(let d=1;d<q;d++){
   let states=new Map([["0,0",[0,0]]]);
   for(const c of J){
    const next=new Map();
    for(const [a,b] of states.values())for(let s=0;s<q;s++){
     const x=c.e[s],y=c.e[mul[d][s]];
     if(x<=B-a&&y<=B-b){next.set((a+x)+","+(b+y),[a+x,b+y]);if(next.size>maxStates)throw Error("state cap")}
    }
    states=next;if(!states.size)break;
   }
   if(states.size)return false;
  }
  return true;
 }
 let best=Infinity,chosen=null,checked=0;
 try{
  for(let mask=0;mask<2**optional.length;mask++){
   const J=[...mandatory];let cost=required;
   for(let j=0;j<optional.length;j++)if(mask&(1<<j)){J.push(optional[j]);cost+=optional[j].cost}
   if(!nat(cost))throw Error("cost overflow");
   if(cost>=best)continue;
   checked++;if(grounded(J)){best=cost;chosen=J.map(c=>c.i)}
  }
 }catch(e){if(e.message==="state cap")return {...base,status:"unsupported",reason:"state cap"};throw e}
 return chosen===null?{...base,status:"unidentifiable",checked}:{...base,status:"designed",cost:best,components:chosen,checked};
}
