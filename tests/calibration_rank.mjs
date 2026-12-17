import {calibratedBudget} from "../src/semantic-grounding.mjs";
function assert(x,m){if(!x)throw Error(m)}
function run(){let cases=0,finite=0,abstain=0,violations=0;
function check(xs){for(let q=2;q<=7;q++)for(let p=1;p<q;p++){let bad=0;for(let i=0;i<xs.length;i++){const cal=xs.filter((_,j)=>j!==i);const r=calibratedBudget(cal,p,q);if(r.status==="abstain"){abstain++;continue}finite++;if(xs[i]>r.K){bad++;violations++}}assert(bad*q<=p*xs.length,"rank bound");cases++}}
function gen(n,lo,xs){if(xs.length===n){check(xs);return}const A=[0,1,2,3,Infinity];for(let j=lo;j<A.length;j++)gen(n,j,[...xs,A[j]])}for(let n=1;n<=9;n++)gen(n,0,[]);
return {cases,finite,abstain,excludedRanks:violations}}
console.log(JSON.stringify(run(),null,2));
