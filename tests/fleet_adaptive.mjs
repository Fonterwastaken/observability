import {adaptiveAnchorPlan} from "../src/fleet-adaptive.mjs";
import {fixedAnchorDesign} from "../src/fleet-design.mjs";
function assert(x,m){if(!x)throw Error(m)}
function cyclic(q){return {mul:Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>(a+b)%q)),action:Array.from({length:q},(_,a)=>Array.from({length:q},(_,i)=>(a+i)%q))}}
function symmetric3(){const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];return {action:P,mul:P.map(a=>P.map(b=>P.findIndex(p=>p.every((v,i)=>v===a[b[i]]))))}}
function worlds(group,C,k){const q=group.mul.length,seen=new Map();function go(s,w){if(w>k)return;if(s.length===C.length){for(let g=0;g<q;g++){const h=s.map(x=>group.mul[g][x]);seen.set(h.join(","),h)}return}for(let a=0;a<q;a++)go([...s,a],w+C[s.length].weights[a])}go([],0);return [...seen.values()]}
function exact(H,C){const memo=new Map();function dp(H){if(H.every(x=>C.every((c,i)=>!c.target||x[i]===H[0][i])))return 0;const key=H.map(h=>h.join(",")).join(";");if(memo.has(key))return memo.get(key);let best=Infinity;for(let i=0;i<C.length;i++)if(C[i].cost!==null){const P=new Map();for(const h of H){if(!P.has(h[i]))P.set(h[i],[]);P.get(h[i]).push(h)}if(P.size>1)best=Math.min(best,C[i].cost+Math.max(...[...P.values()].map(dp)))}memo.set(key,best);return best}return dp(H)}
function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};let trials=0,solved=0,empty=0,impossible=0,recoveries=0,strict=0,maxStates=0,example=null;
for(const group of [cyclic(2),cyclic(3),symmetric3()]){const q=group.mul.length;for(let t=0;t<80;t++){const C=Array.from({length:1+rand(q===6?3:4)},()=>({weights:Array.from({length:q},()=>rand(5)),cost:rand(4)?1+rand(9):null,target:rand(3)!==0})),k=rand(12);const input={group,components:C,k},H=worlds(group,C,k),r=adaptiveAnchorPlan(input);trials++;if(!H.length){assert(r.status==="inconsistent","empty");empty++;continue}
const a=exact(H,C),f=fixedAnchorDesign(input);if(a===Infinity){assert(r.status==="unidentifiable","impossible");impossible++;continue}
assert(r.initialOptimum===a,"exact adaptive cost");assert(f.status==="designed"&&a<=f.cost,"fixed upper");if(a<f.cost){strict++;if(!example)example={group:q,components:C,k,adaptive:a,fixed:f.cost}}
maxStates=Math.max(maxStates,r.states);let worst=0;
const selected=H.length<=16?H:[H[0],...Array.from({length:5},()=>H[rand(H.length)])];
for(const x of selected){let p=r,A=[];while(p.status==="needs_anchor"){const i=p.request.component;A.push({component:i,value:x[i]});p=adaptiveAnchorPlan(input,A)}assert(p.status==="identified"&&p.labels.every(l=>x[l.component]===l.frame),"recovery");worst=Math.max(worst,p.spent);recoveries++}assert(worst<=a,"worst cost");if(selected===H)assert(worst===a,"exact worst cost");solved++;
}}
const group=cyclic(2),cap=adaptiveAnchorPlan({group,components:[{weights:[0,0],target:true,cost:1}],k:0,maxStates:1});assert(cap.status==="unsupported","cap");
return {trials,solved,empty,impossible,recoveries,strict,maxStates,example}}
console.log(JSON.stringify(run(),null,2));
