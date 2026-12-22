import {render,ramp,png} from './sdf.mjs';import {CH,PR} from './world.mjs';import * as W0 from './world.mjs';import {person,FR} from './people.mjs';import {portrait,backview} from './portrait.mjs';import fs from 'fs';import os from 'os';import {Worker,isMainThread,workerData,parentPort} from 'worker_threads';
const human=W0.human,dir=new URL('..',import.meta.url).pathname;
const jobs=[...Object.keys(CH).flatMap(k=>[['c',k]]),...Object.keys(PR).map(k=>['p',k])];
if(!isMainThread){for(const[t,k]of workerData.jobs){const r={};if(t==='c'){const c=CH[k];for(const[v,f]of FR)r[v+f]=[32,person(c.o,v,f)];r.big=[64,portrait(c.o,k)];if(k==='nora'||k==='nil')r.back=[64,backview(c.o)];}
  else{const p=PR[k];r.a=[p.size,render(p.f(),{yaw:0,pitch:28,scale:1,size:p.size})];}parentPort.postMessage({t,k,r});}
}else{const n=Math.min(os.cpus().length,12),out={c:{},p:{}};let left=n;for(let i=0;i<n;i++){const w=new Worker(new URL(import.meta.url),{workerData:{jobs:jobs.filter((_,j)=>j%n===i)}});w.on('message',m=>out[m.t][m.k]=m.r);w.on('error',e=>{console.error(e);process.exit(1)});w.on('exit',()=>--left||done());}
 function rle(b){let s=[];for(let i=0;i<b.length;){let j=i;while(j<b.length&&b[j]===b[i]&&j-i<255)j++;s.push(j-i,b[i]);i=j;}return Buffer.from(s).toString('base64');}
 function done(){const J={c:{},p:{}};for(const k in CH){J.c[k]={pal:CH[k].pal};for(const f in out.c[k])J.c[k][f]=[out.c[k][f][0],rle(out.c[k][f][1])];}for(const k in PR)J.p[k]={pal:PR[k].pal,a:[out.p[k].a[0],rle(out.p[k].a[1])]};
  fs.writeFileSync(dir+'src/world.gen.js','// generado por tools/bakeworld.mjs\nconst WORLDART='+JSON.stringify(J)+';\n');
  const W=1320,H=1000,im=new Uint8Array(W*H*4);for(let i=0;i<W*H;i++)im.set([150,196,140,255],i*4);
  const put=(b,S,pal,X,Y,z)=>{const P=pal.map(ramp);for(let y=0;y<S*z;y++)for(let x=0;x<S*z;x++){const q=b[(y/z|0)*S+(x/z|0)];if(!q||X+x>=W||Y+y>=H)continue;im.set([...(q===251?[24,16,32]:q===252?[255,255,255]:q===253?[110,80,130]:P[((q-1)/5)|0][(q-1)%5]),255],((Y+y)*W+X+x)*4);}};
  let i=0;for(const k in CH){const X=(i%11)*120,Y=(i/11|0)*190,o=out.c[k];put(o.big[1],64,CH[k].pal,X,Y,2);put(o.d0[1],32,CH[k].pal,X-10,Y+126,2);put(o.l1[1],32,CH[k].pal,X+30,Y+126,2);put(o.u2[1],32,CH[k].pal,X+66,Y+126,2);i++;}
  let X=0,Y=600;for(const k in PR){const S=PR[k].size;if(X+S*2>W){X=0;Y+=170;}put(out.p[k].a[1],S,PR[k].pal,X,Y,2);X+=S*2+4;}
  fs.writeFileSync(dir+'shots/world.png',png(W,H,im));console.log('ok');}}
