import {render,ramp,png,Model} from './sdf.mjs';import {SP} from './species.mjs';import fs from 'fs';import os from 'os';import {Worker,isMainThread,workerData,parentPort} from 'worker_threads';
const dir=new URL('..',import.meta.url).pathname,ids=Object.keys(SP),only=(process.argv[2]||'').split(',').filter(Boolean);
if(!isMainThread){for(const id of workerData.ids){const S=SP[id],r={};for(const g of[0,1]){const M=S.f(!!g);
   r['f'+g]=render(M,{yaw:-34,scale:S.sc});r['b'+g]=render(M,{yaw:180-36,pitch:14,scale:S.sc});}parentPort.postMessage({id,r});}
}else{const list=only.length?ids.filter(i=>only.includes(i)):ids,n=Math.min(os.cpus().length,list.length);const cacheF=dir+'tools/.cache.json';const all=only.length&&fs.existsSync(cacheF)?JSON.parse(fs.readFileSync(cacheF)):{};let left=n;const t=Date.now();
 for(let i=0;i<n;i++){const w=new Worker(new URL(import.meta.url),{workerData:{ids:list.filter((_,k)=>k%n===i)}});w.on('message',({id,r})=>{all[id]={};for(const k in r)all[id][k]=Buffer.from(r[k]).toString('base64');});w.on('error',e=>{console.error(e);process.exit(1);});w.on('exit',()=>{if(--left===0)done();});}
 function rle(b){let s=[];for(let i=0;i<b.length;){let j=i;while(j<b.length&&b[j]===b[i]&&j-i<255)j++;s.push(j-i,b[i]);i=j;}return Buffer.from(s).toString('base64');}
 function done(){fs.writeFileSync(cacheF,JSON.stringify(all));const out={};for(const id of ids)if(all[id]){const S=SP[id];out[id]={pal:S.pal,sh:S.sh};for(const k in all[id])out[id][k]=rle(Buffer.from(all[id][k],'base64'));}
  fs.writeFileSync(dir+'src/mons.gen.js','// generado por tools/bake.mjs\nconst MONART='+JSON.stringify(out)+';\n');
  const sh=list,cols=only.length?4:10,cell=66,z=only.length?4:2,vs=only.length?['f0','f1','b0','sh']:['f0'];const cells=[];for(const id of sh)for(const v of vs)cells.push([id,v]);const rows=Math.ceil(cells.length/cols),W=cols*cell*z,H=rows*cell*z,im=new Uint8Array(W*H*4);for(let i=0;i<W*H;i++)im.set([168,200,176,255],i*4);
  cells.forEach(([id,v],n)=>{const b=Buffer.from(all[id][v==='sh'?'f0':v],'base64'),S=SP[id],P=S.pal.map((c,i)=>ramp(v==='sh'?S.sh[i]||c:c));for(let y=0;y<64;y++)for(let x=0;x<64;x++){const q=b[y*64+x];if(!q)continue;const c=q===251?[24,16,32]:q===252?[255,255,255]:q===253?[110,80,130]:P[((q-1)/5)|0][(q-1)%5];for(let a=0;a<z;a++)for(let d=0;d<z;d++)im.set([...c,255],(((n/cols|0)*cell+y)*z+a)*W*4+((n%cols*cell+x)*z+d)*4);}});
  fs.writeFileSync(dir+'shots/mons.png',png(W,H,im));console.log(ids.length,'especies',Date.now()-t,'ms');}
}
