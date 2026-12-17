function assert(x,m){if(!x)throw Error(m)}

function pop(x){let c=0;while(x){x&=x-1;c++}return c}

function pack(T,E,s){const C=[];for(let S=T;S;S=(S-1)&T){if(pop(S)<s)continue;let r=S&-S;for(;;){let z=r;for(const e of E)if((e&S)===e&&(e&r))z|=e;if(z===r)break;r=z}if(r===S)C.push(S)}const M=new Map();function f(B){if(!B)return 0;if(M.has(B))return M.get(B);const v=B&-B;let z=f(B^v);for(const a of C)if((a&v)&&(a&B)===a)z=Math.max(z,1+f(B^a));M.set(B,z);return z}return f(T)}

function greedyForest(n,E,T,s){const adj=Array.from({length:n},()=>[]);for(const e of E){const vs=Array.from({length:n},(_,i)=>i).filter(i=>e&(1<<i));const [u,v]=vs;if((T&(1<<u))&&(T&(1<<v))){adj[u].push(v);adj[v].push(u)}}const seen=new Set(),blocks=[];function dfs(v,p){seen.add(v);let m=1<<v;for(const u of adj[v])if(u!==p){assert(!seen.has(u),"not a forest");m|=dfs(u,v)}if(pop(m)>=s){blocks.push(m);return 0}return m}for(let v=0;v<n;v++)if((T&(1<<v))&&!seen.has(v))dfs(v,-1);return blocks}

function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};let cases=0;for(let i=0;i<2200;i++){const n=1+rand(10),E=[];for(let v=1;v<n;v++)if(rand(4))E.push((1<<v)|(1<<rand(v)));const T=rand(1<<n);for(let s=2;s<=n+1;s++){const P=greedyForest(n,E,T,s);assert(P.length===pack(T,E,s),"forest optimum");assert(P.every(a=>pop(a)>=s),"block size");assert(P.reduce((a,b)=>a|b,0)===P.reduce((a,b)=>a+b,0),"disjoint");cases++}}return {cases,forests:2200}}
console.log(JSON.stringify(run(), null, 2));
