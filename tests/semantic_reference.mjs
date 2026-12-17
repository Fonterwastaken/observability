import {projectSemantics,groundingBounds,planGrounding} from "../src/semantic-grounding.mjs";
function assert(x,m){if(!x)throw Error(m)}
function product(F){let out=[[]];for(const f of F)out=out.flatMap(a=>f.map(h=>[...a,h]));return out}
function run(){
  let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
  let cases=0,transcripts=0,groundings=0,maxCostReached=0,inconsistent=0,missing=0;
  for(let trial=0;trial<260;trial++){
    const n=1+rand(3),K=rand(11),blocks=Array.from({length:n},(_,i)=>({id:"b"+i,cost:1+rand(11),groundingAvailable:true,candidates:Array.from({length:1+rand(3)},()=>({label:"l"+rand(3),weight:rand(5)}))}));
    const input={K,blocks},H=product(blocks.map(x=>x.candidates)).filter(h=>h.reduce((s,x)=>s+x.weight,0)<=K);
    const P=projectSemantics(input);
    if(!H.length){assert(P.status==="inconsistent","empty model");inconsistent++;continue}
    assert(P.status==="consistent","nonempty");
    for(let i=0;i<n;i++)assert(JSON.stringify(P.blocks[i].labels)===JSON.stringify([...new Set(H.map(h=>h[i].label))].sort()),"projection differs");
    const b=rand(3),amb=P.blocks.filter(x=>x.labels.length>1);
    const bound=groundingBounds(amb.map(x=>x.cost),b);
    const trueLabels=H[rand(H.length)].map(x=>x.label);
    let worst=0;
    function explore(history,left){
      const q=planGrounding(input,b,history);
      assert(q.actions.length===0,"unexpected actuator");
      if(q.status==="identified"){
        assert(q.labels.map(x=>x.label).join("|")===trueLabels.join("|"),"wrong label");
        assert(q.spent<=bound.adaptive,"weighted cost exceeded");
        worst=Math.max(worst,q.spent);transcripts++;return;
      }
      assert(q.status==="needs_grounding","unexpected "+q.status);
      const i=blocks.findIndex(x=>x.id===q.request.block),truth=trueLabels[i];
      explore([...history,{block:q.request.block,label:truth}],left);groundings++;
      if(left){for(const other of [...new Set([...P.blocks[i].labels,"unknown"])].filter(x=>x!==truth))explore([...history,{block:q.request.block,label:other}],left-1)}
    }
    explore([],b);maxCostReached+=worst===bound.adaptive;cases++;
    if(amb.length){const unavailable={...input,blocks:blocks.map(x=>x.id===amb[0].id?{...x,groundingAvailable:false}:x)};assert(planGrounding(unavailable,b).status==="unidentifiable","missing anchor");missing++}
  }
  assert(groundingBounds([9,5,2],2).adaptive===54,"example");
  const contradictory={K:1,blocks:[0,1].map(i=>({id:"b"+i,cost:1,groundingAvailable:true,candidates:[{label:"zero",weight:0},{label:"one",weight:1}]}))};
  assert(planGrounding(contradictory,0,[{block:"b0",label:"one"},{block:"b1",label:"one"}]).status==="inconsistent","joint mismatch");
  return {cases,transcripts,groundings,maxCostReached,inconsistent,missing};
}
console.log(JSON.stringify(run(),null,2));
