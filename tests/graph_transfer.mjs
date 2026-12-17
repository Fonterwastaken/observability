function assert(x,msg){if(!x)throw Error(msg)}

function pop(x){let c=0;while(x){x&=x-1;c++}return c}

function bits(n){return Array.from({length:n},(_,i)=>1<<i)}

function edges(n){const a=bits(n),e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push(a[i]|a[j]);return e}

function subsets(mask){const out=[];for(let s=mask;s;s=(s-1)&mask)out.push(s);return out}

function connected(S,E){let reached=S&-S;for(;;){let next=reached;for(const e of E)if((e&S)===e&&(e&reached))next|=e;if(next===reached)return next===S;reached=next}}

function pack(T,E,s){const C=subsets(T).filter(a=>pop(a)>=s&&connected(a,E));const memo=new Map();function f(B){if(!B)return 0;if(memo.has(B))return memo.get(B);const v=B&-B;let z=f(B^v);for(const a of C)if((a&v)&&(a&B)===a)z=Math.max(z,1+f(B^a));memo.set(B,z);return z}return f(T)}

function exact(n,E,T,k){const H=Array.from({length:1<<n},(_,i)=>i).filter(x=>pop(x)<=k);const A=[...bits(n),...E];const memo=new Map();function f(H){const t=H[0]&T;if(H.every(x=>(x&T)===t))return 0;const key=H.join(",");if(memo.has(key))return memo.get(key);let v=pop(T);for(const a of A){const z=[],o=[];for(const x of H)(pop(x&a)%2?o:z).push(x);if(z.length&&o.length)v=Math.min(v,1+Math.max(f(z),f(o)))}memo.set(key,v);return v}return f(H)}

function zeroCost(n,E,T,k){const A=[...bits(n),...E],H=Array.from({length:1<<n},(_,i)=>i).filter(x=>pop(x)<=k&&(x&T));const memo=new Map();function f(H){if(!H.length)return 0;const key=H.join(",");if(memo.has(key))return memo.get(key);let v=pop(T);for(const a of A){const z=H.filter(x=>pop(x&a)%2===0);if(z.length<H.length)v=Math.min(v,1+f(z))}memo.set(key,v);return v}return f(H)}

function nonadaptive(n,E,T,k){const A=[...bits(n),...E];const D=Array.from({length:1<<n},(_,i)=>i).filter(d=>pop(d)<=2*k&&(d&T));let best=pop(T);for(let q=0;q<1<<A.length;q++){const c=pop(q);if(c>=best)continue;const Q=A.filter((_,i)=>q&(1<<i));if(D.every(d=>Q.some(a=>pop(a&d)%2)))best=c}return best}

function cutCheck(n,E,T,k,Q,b){const H=Array.from({length:1<<n},(_,i)=>i).filter(x=>pop(x)<=k);let valid=true;for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){if(!((H[i]^H[j])&T))continue;const d=Q.reduce((s,a)=>s+(pop(a&H[i])%2!==pop(a&H[j])%2),0);if(d<=2*b)valid=false}const D=Array.from({length:1<<n},(_,i)=>i).filter(d=>pop(d)<=2*k&&(d&T));const criterion=D.every(d=>Q.reduce((s,a)=>s+pop(a&d)%2,0)>=2*b+1);assert(valid===criterion,"cut criterion")}

function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};const out={exhaustive:0,random:0,nonadaptive:0,zero:0,singleFault:0,cutChecks:0,strictAdaptiveAdvantage:0,maxGap:0,equalPacking:0,perfectPacking:0,densePrior:0};function check(n,E,T,k,all){const l=pop(T)-pack(T,E,k+1),u=pop(T)-pack(T,E,2*k+1),a=exact(n,E,T,k);assert(l<=a&&a<=Math.min(u,l+1),`bounds n=${n} E=${E} T=${T} k=${k} a=${a} l=${l} u=${u}`);assert(zeroCost(n,E,T,k)===l,"zero path");out.zero++;if(all){assert(nonadaptive(n,E,T,k)===u,"nonadaptive");out.nonadaptive++}if(k===1){const p=pack(T,E,2);const expected=pop(T)-p+Number(T!==0&&2*p===pop(T));assert(a===expected,"matching formula");out.singleFault++}if(l===u){assert(a===l,"equal packing regime");out.equalPacking++}if(pop(T)>0&&pop(T)===(k+1)*pack(T,E,k+1)){assert(a===l+1,"perfect packing regime");out.perfectPacking++}if(k>=Math.ceil(pop(T)/2)){assert(a===pop(T),"dense binary prior");out.densePrior++}out.strictAdaptiveAdvantage+=a<u;out.maxGap=Math.max(out.maxGap,a-l)}
for(let n=1;n<=4;n++){const E=edges(n);for(let mask=0;mask<1<<E.length;mask++){const G=E.filter((_,i)=>mask&(1<<i));for(let T=0;T<1<<n;T++)for(let k=1;k<=n;k++){check(n,G,T,k,true);out.exhaustive++}}}
for(let j=0;j<350;j++){const n=4+rand(3),E=edges(n).filter(()=>rand(3)!==0),T=rand(1<<n),k=1+rand(Math.min(n,3));check(n,E,T,k,false);out.random++;const A=[...bits(n),...E],Q=Array.from({length:rand(20)},()=>A[rand(A.length)]);cutCheck(n,E,T,k,Q,rand(3));out.cutChecks++}return out}

console.log(JSON.stringify(run(), null, 2));
