function assert(x,msg){if(!x)throw Error(msg)}

function pop(x){let c=0;while(x){x&=x-1;c++}return c}

function bits(n){return Array.from({length:n},(_,i)=>1<<i)}

function edges(n){const e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e}

function subsets(mask){const out=[];for(let s=mask;s;s=(s-1)&mask)out.push(s);return out}

function tree(S,E){let reached=S&-S;const out=[];for(;;){let changed=false;for(const e of E){const [u,v]=e,a=1<<u,b=1<<v;if((S&a)&&(S&b)&&Boolean(reached&a)!==Boolean(reached&b)){out.push(e);reached|=a|b;changed=true}}if(!changed)return reached===S?out:null}}

function packing(T,E,s){const C=subsets(T).filter(a=>pop(a)>=s&&tree(a,E)!==null);const memo=new Map();function f(B){if(!B)return [];if(memo.has(B))return memo.get(B);const v=B&-B;let z=f(B^v);for(const a of C)if((a&v)&&(a&B)===a){const y=[a,...f(B^a)];if(y.length>z.length)z=y}memo.set(B,z);return z}return f(T)}

function cyclic(q){return {q,mul:(a,b)=>(a+b)%q,inv:a=>(q-a)%q}}

function s3(){const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];const idx=p=>P.findIndex(x=>x.every((z,i)=>z===p[i]));const M=P.map(a=>P.map(b=>idx(b.map(i=>a[i]))));return {q:6,mul:(a,b)=>M[a][b],inv:a=>M[a].indexOf(0)}}

function vectors(n,k,q){const out=[];function go(a,w){if(a.length===n){out.push(a);return}for(let x=0;x<q;x++)if(w+Number(x!==0)<=k)go([...a,x],w+Number(x!==0))}go([],0);return out}

function weight(a){return a.filter(x=>x!==0).length}

function sig(x,a,g){return a.length===1?x[a[0]]:g.mul(g.inv(x[a[0]]),x[a[1]])}

function recover(x,T,E,k,g,P){const n=x.length,ans=Array(n).fill(null),blocks=[];let tests=0,used=0;for(const S of P){used|=S;const C=bits(n).map((b,i)=>S&b?i:-1).filter(i=>i>=0);const tr=tree(S,E);const obs=tr.map(e=>{tests++;return sig(x,e,g)});const root=C[0];let base=Array(n).fill(null);base[root]=0;while(C.some(i=>base[i]===null)){for(let j=0;j<tr.length;j++){const [u,v]=tr[j],z=obs[j];if(base[u]!==null&&base[v]===null)base[v]=g.mul(base[u],z);if(base[v]!==null&&base[u]===null)base[u]=g.mul(base[v],g.inv(z))}}const shifts=Array.from({length:g.q},(_,s)=>C.map(i=>g.mul(s,base[i])));shifts.sort((a,b)=>weight(a)-weight(b));const a=weight(shifts[0]);blocks.push({C,shifts,a});}let a0=0;for(let i=0;i<n;i++)if((T&(1<<i))&&!(used&(1<<i))){ans[i]=x[i];tests++;a0+=Number(x[i]!==0)}const total=a0+blocks.reduce((s,b)=>s+b.a,0);assert(total<=k,"prior");const amb=blocks.filter(b=>b.shifts.slice(1).some(y=>total-b.a+weight(y)<=k));assert(amb.length<=1,"multiple ambiguous blocks");for(const b of blocks){let chosen=b.shifts[0];if(amb.includes(b)){tests++;chosen=b.shifts.find(y=>y[0]===x[b.C[0]])}b.C.forEach((v,i)=>ans[v]=chosen[i]);}for(let i=0;i<n;i++)if(T&(1<<i))assert(ans[i]===x[i],"wrong target label");return {tests,amb:amb.length}}

function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};let architectures=0,vectorsChecked=0,ambiguous=0,zeroChecked=0,nonabelian=0,cutChecks=0;for(const g of [cyclic(2),cyclic(3),cyclic(4),s3()]){for(let j=0;j<90;j++){const n=2+rand(g.q===6?3:5),E=edges(n).filter(()=>rand(3)!==0),T=rand(1<<n),k=1+rand(n),P=packing(T,E,k+1),Z=pop(T)-P.length;let H=vectors(n,k,g.q);if(H.length>300){H=[Array(n).fill(0),...Array.from({length:299},()=>H[rand(H.length)])]}for(const x of H){const r=recover(x,T,E,k,g,P);assert(r.tests<=Z+1,"one-extra");if(weight(x)===0){assert(r.tests===Z,"zero cost");zeroChecked++}vectorsChecked++;ambiguous+=r.amb;nonabelian+=g.q===6}architectures++;const n2=2+rand(3),T2=1+rand((1<<n2)-1),k2=1+rand(Math.min(2,n2));const E2=edges(n2).filter(()=>rand(2));const A=[...Array.from({length:n2},(_,i)=>[i]),...E2];const Q=Array.from({length:1+rand(12)},()=>A[rand(A.length)]);const H2=vectors(n2,k2,g.q);let min=Infinity;const signatures=H2.map(x=>Q.map(a=>sig(x,a,g)));for(let i=0;i<H2.length;i++)for(let j=i+1;j<H2.length;j++){if(!H2[i].some((x,v)=>(T2&(1<<v))&&x!==H2[j][v]))continue;min=Math.min(min,signatures[i].reduce((s,x,z)=>s+Number(x!==signatures[j][z]),0))}let cut=Infinity;for(let D=1;D<1<<n2;D++)if((D&T2)&&pop(D)<=2*k2){cut=Math.min(cut,Q.reduce((s,a)=>s+(a.length===1?Number(Boolean(D&(1<<a[0]))):Number(Boolean(D&(1<<a[0]))!==Boolean(D&(1<<a[1])))),0))}assert(min===cut,"group cut distance");cutChecks++}}return {architectures,vectorsChecked,ambiguous,zeroChecked,nonabelian,cutChecks}}

console.log(JSON.stringify(run(), null, 2));
