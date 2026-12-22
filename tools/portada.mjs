// portada a 240×160 → png grande: node tools/portada.mjs salida.png
import {open} from './t.mjs';import fs from 'fs';const t=await open(true);setTimeout(()=>process.exit(1),30000);
const u=await t.ev(async()=>{await step(200);const o=document.getElementById('c'),c=document.createElement('canvas');c.width=960;c.height=640;const q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(o,0,0,960,640);return c.toDataURL();});fs.writeFileSync(process.argv[2],Buffer.from(u.split(',')[1],'base64'));process.exit(0);
