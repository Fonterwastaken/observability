function assert(x,msg){if(!x)throw Error(msg)}

function pop(x){let c=0;while(x){x&=x-1;c++}return c}

function model(n,k,T){const H=Array.from({length:1<<n},(_,i)=>i).filter(x=>pop(x)<=k);return {H,T}}

function exact(H,T,A){const m=new Map();function f(H){if(H.every(x=>(x&T)===(H[0]&T)))return 0;const key=H.join(",");if(m.has(key))return m.get(key);let v=Infinity;for(const a of A){const z=[],o=[];for(const x of H)(pop(x&a.mask)%2?o:z).push(x);if(z.length&&o.length)v=Math.min(v,a.cost+Math.max(f(z),f(o)))}m.set(key,v);return v}return f(H)}

function coverCost(n,T,k,A,H){let zero=Infinity,non=Infinity,upper=Infinity;const allD=Array.from({length:1<<n},(_,i)=>i).filter(d=>pop(d)<=2*k&&(d&T));const zeroD=H.filter(x=>x&T);for(let q=0;q<1<<A.length;q++){const Q=A.filter((_,i)=>q&(1<<i)),c=Q.reduce((s,t)=>s+t.cost,0);const good=D=>D.every(d=>Q.some(a=>pop(a.mask&d)%2));if(good(allD))non=Math.min(non,c);if(good(zeroD)){zero=Math.min(zero,c);const comps=Array.from({length:n},(_,i)=>1<<i);for(const a of Q.filter(a=>pop(a.mask)===2)){let m=0;for(let i=comps.length-1;i>=0;i--)if(comps[i]&a.mask){m|=comps[i];comps.splice(i,1)}comps.push(m)}let h=0;for(const C of comps){if(!(C&T)||pop(C)>2*k||Q.some(a=>pop(a.mask)===1&&(a.mask&C)))continue;const direct=A.filter(a=>pop(a.mask)===1&&(a.mask&C));h=Math.max(h,Math.min(...direct.map(a=>a.cost)))}upper=Math.min(upper,c+h)}}return {zero,non,upper}}

function run(){let seed=20261217;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};let cases=0,allAnchors=0,missing=0,impossible=0,strict=0;for(let j=0;j<600;j++){const n=2+rand(3),k=1+rand(n),T=rand(1<<n),{H}=model(n,k,T);const A=[];for(let i=0;i<n;i++)if(j%2===0||rand(3))A.push({mask:1<<i,cost:1+rand(9)});for(let i=0;i<n;i++)for(let v=i+1;v<n;v++)if(rand(3))A.push({mask:(1<<i)|(1<<v),cost:1+rand(9)});const a=exact(H,T,A),{zero,non,upper}=coverCost(n,T,k,A,H);assert(zero<=a&&a<=Math.min(non,upper),"weighted bounds");assert((a===Infinity)===(non===Infinity),"feasibility");if(j%2===0){assert(a<=zero+Math.max(...A.filter(a=>pop(a.mask)===1).map(a=>a.cost)),"weighted one anchor");allAnchors++}else missing++;impossible+=a===Infinity;strict+=a<non;cases++}return {cases,allAnchors,missing,impossible,strict}}

console.log(JSON.stringify(run(), null, 2));
