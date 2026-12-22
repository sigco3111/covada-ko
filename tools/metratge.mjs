// metraje para el escritorio de juegos: node tools/metratge.mjs pc|movil <carpeta de salida>. 6 s a 20 fps
import {open} from './t.mjs';import fs from 'fs';import os from 'os';import path from 'path';import {spawnSync} from 'child_process';
const[modo,out]=process.argv.slice(2),mv=modo==='movil',tmp=fs.mkdtempSync(path.join(os.tmpdir(),'cov-'));const t=await open();setTimeout(()=>{console.log('TIEMPO');process.exit(1);},100000);
if(mv){await t.p.setViewport({width:360,height:640,deviceScaleFactor:1,isMobile:true,hasTouch:true});await t.p.goto(new URL('../index.html?tactil',import.meta.url).href);await t.inj();}
let n=0;const foto=async()=>{const f=path.join(tmp,String(n++).padStart(4,'0')+'.png');if(mv)await t.p.screenshot({path:f});else fs.writeFileSync(f,Buffer.from((await t.ev(()=>{const c=document.createElement('canvas');c.width=240;c.height=160;const o=document.getElementById('c');const q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(o,0,0,240,160);return c.toDataURL();})).split(',')[1],'base64'));};
const roda=async(k,tecla)=>{for(let i=0;i<k;i++){await t.ev(async q=>{for(let j=0;j<3;j++){if(q)K.d[q]=1;tick();for(let z=0;z<8;z++)await 0;}if(q)K.d[q]=0;draw();},tecla);await foto();}};
await t.ev(async()=>{mkS();S.rep=9999;S.party=[makeMon('carxofi',14),makeMon('bernatell',12)];S.time=8*60;WD.go('prat',24,20,0);WD.title=null;await step(20);WD.title=null;});await roda(14,'o');await roda(22,'r');
await t.ev(async()=>{S.time=19.4*60;WD.go('montserrat',24,36,2);await step(4);WD.title=null;});await roda(34,'u');
await t.ev(async()=>{S.time=13*60;WD.go('riu',27,18,0);run(()=>battle({foe:[makeMon('reinet',9)]}));for(let i=0;i<60&&!MANDO.HOT.some(h=>h.ui===ui.length-1);i++)await mash(1);});await roda(6);await t.ev(()=>mash(1));await roda(4);await t.ev(()=>{K.h.a=1;});await roda(40);
const vf=mv?'fps=20':'scale=1920:1280:flags=neighbor,scale=640:-2:flags=area,crop=640:400';
const r=spawnSync('ffmpeg',['-y','-loglevel','error','-framerate','20','-i',path.join(tmp,'%04d.png'),'-vf',vf,'-t','6','-c:v','libx264','-profile:v','main','-pix_fmt','yuv420p','-crf','24','-preset','slow','-movflags','+faststart','-an',path.join(out,'covada.mp4')],{encoding:'utf8'});
spawnSync('ffmpeg',['-y','-loglevel','error','-framerate','20','-i',path.join(tmp,'%04d.png'),'-vf',(mv?'':vf+',')+'select=not(mod(n\\,15)),scale=240:-2,tile=8x1','-frames:v','1',new URL('../shots/met_'+modo+'.png',import.meta.url).pathname]);
fs.rmSync(tmp,{recursive:true});console.log(modo,n,'fotogramas',r.stderr||'ok',t.errs.join());process.exit(0);
