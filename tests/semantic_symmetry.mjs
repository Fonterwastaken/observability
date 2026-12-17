function assert(x,m){if(!x)throw Error(m)}

function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}

function exact(H,T,W){const memo=new Map();function dp(H){if(H.every(h=>T.every(i=>h[i]===H[0][i])))return 0;const key=H.map(h=>h.join(",")).join(";");if(memo.has(key))return memo.get(key);let v=Infinity;for(let i=0;i<W.length;i++){if(!Number.isFinite(W[i]))continue;const P=new Map();for(const h of H){if(!P.has(h[i]))P.set(h[i],[]);P.get(h[i]).push(h)}if(P.size>1)v=Math.min(v,W[i]+Math.max(...[...P.values()].map(dp)))}memo.set(key,v);return v}return dp(H)}

function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};let permutations=0,symmetries=0,robust=0,impossible=0;for(let trial=0;trial<260;trial++){const n=1+rand(5),X=Array.from({length:n},(_,i)=>i),H=perms(X),T=X.filter(()=>rand(2)),k=rand(n+1),W=X.map(()=>rand(5)===0?Infinity:1+rand(9));const F=H.filter(h=>h.filter((v,i)=>v!==i).length<=k);const direct=T.reduce((s,i)=>s+W[i],0),all=[...W].sort((a,b)=>a-b).slice(0,n-1).reduce((s,c)=>s+c,0);const expected=k<2?0:Math.min(direct,all);const a=exact(F,T,W);assert(a===expected,"sparse permutation");permutations++;impossible+=a===Infinity;
const G=trial%2===0?X.map(s=>X.map(i=>(i+s)%n)):H;let best=Infinity;for(let m=0;m<1<<n;m++){const A=X.filter(i=>m&(1<<i));const c=A.reduce((s,i)=>s+W[i],0);if(G.every(h=>!A.every(i=>h[i]===i)||T.every(i=>h[i]===i)))best=Math.min(best,c)}assert(exact(G,T,W)===best,"stabilizer optimum");symmetries++;
const A=Array.from({length:rand(12)},()=>rand(n)),b=rand(3);const min=G.filter(h=>T.some(i=>h[i]!==i)).reduce((d,h)=>Math.min(d,A.filter(i=>h[i]!==i).length),Infinity);let pair=Infinity;for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){if(T.some(v=>G[i][v]!==G[j][v]))pair=Math.min(pair,A.filter(v=>G[i][v]!==G[j][v]).length)}assert(min===pair&&((min>=2*b+1)===(pair>=2*b+1)),"robust stabilizer distance");robust++}
return {permutations,symmetries,robust,impossible}}
console.log(JSON.stringify(run(), null, 2));
