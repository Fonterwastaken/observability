function assert(x,m){if(!x)throw Error(m)}

function exact(H,b,W){const n=W.length,memo=new Map();function dp(R){const I=R.map((r,j)=>r>=0?j:-1).filter(j=>j>=0);if(I.length<=1)return 0;const key=R.join(",");if(memo.has(key))return memo.get(key);let v=Infinity;for(let i=0;i<n;i++){if(I.every(j=>((H[j]>>i)&1)===((H[I[0]]>>i)&1)))continue;let worst=0;for(let y=0;y<2;y++){const r=R.map((a,j)=>a<0?-1:a-Number(((H[j]>>i)&1)!==y));if(r.some(a=>a>=0))worst=Math.max(worst,dp(r))}v=Math.min(v,W[i]+worst)}memo.set(key,v);return v}return dp(H.map(()=>b))}

function cost(W,b){let S=0,D=0;for(const c of [...W].sort((a,b)=>a-b)){D=Math.max(D,c-S);S+=c}return(b+1)*S+b*D}

function run(){let relations=0,stars=0,checks=0,nonstar=0,strict=0;for(let n=1;n<=3;n++){const X=Array.from({length:1<<n},(_,i)=>i);for(let m=1;m<(1<<X.length);m++){const H=X.filter(i=>m&(1<<i)),A=Array.from({length:n},(_,i)=>i).filter(i=>H.some(h=>((h^H[0])>>i)&1));const star=H.some(h=>A.every(i=>H.includes(h^(1<<i))));relations++;stars+=star;nonstar+=!star;for(let w=0;w<3**n;w++){const W=Array.from({length:n},(_,i)=>1+Math.floor(w/3**i)%3),C=A.map(i=>W[i]);for(let b=0;b<=2;b++){const a=exact(H,b,W),u=cost(C,b);assert(a<=u,"general upper");if(star){assert(a===u,"star equality");checks++}else strict+=a<u}}}}return {relations,stars,checks,nonstar,strictNonstarCases:strict}}
console.log(JSON.stringify(run(), null, 2));
