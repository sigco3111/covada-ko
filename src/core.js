'use strict';
let S=null,TK=0,mode='boot',busy=0;const ui=[],waiters=[];let fade=0,fadeCol='#140c1c';
const K={d:{},h:{}},KM={ArrowUp:'u',ArrowDown:'o',ArrowLeft:'l',ArrowRight:'r',KeyW:'u',KeyS:'o',KeyA:'l',KeyD:'r',KeyZ:'a',Space:'a',KeyX:'b',Escape:'b',Backspace:'b',ShiftLeft:'run',ShiftRight:'run',Enter:'st',KeyM:'mute'};
const P=(k)=>K.h[k],eat=()=>{K.h={};};
const rep=k=>K.h[k]||(K.d[k]>18&&K.d[k]%5===0);
const until=f=>new Promise(r=>waiters.push(()=>{const v=f();if(v){r(v);return true;}}));
const tw=(n,f)=>{let i=0;return until(()=>{i++;f&&f(Math.min(1,i/n),i);return i>=n;});};
const wait=n=>tw(n);
const fadeOut=(n=14,c='#140c1c')=>{fadeCol=c;return tw(n,t=>fade=t);},fadeIn=(n=14)=>tw(n,t=>fade=1-t);
const ease=t=>t*t*(3-2*t),back=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;
function push(o){ui.push(o);return o;}function drop(o){const i=ui.indexOf(o);if(i>=0)ui.splice(i,1);}
const fmt=s=>String(s).replace(/\$N/g,S?S.name:'').replace(/\$R/g,S?S.rn:'');
// bocadillo del tamaño de la frase; si no habla nadie, tira de papel abajo
async function say(t,who,o={}){for(const page of[].concat(t))await say1(fmt(page),who,o);}
async function say1(t,who,o){const inB=mode==='battle';const mw=who&&!inB?148:206,L=wrap(t,mw),per=who&&!inB?3:2;for(let k=0;k<L.length;k+=per){const ls=L.slice(k,k+per),tot=ls.join('').length,w=Math.max(...ls.map(textW),16)+16,h=ls.length*11+11;let n=0,done=false,age=0;eat();
  const e=push({draw(){let x,y,tx;age++;const pop=Math.min(1,age/6);if(who&&!inB){const s=scrOf(who);tx=clamp(s.x,14,W-14);x=clamp(Math.round(s.x-w/2),4,W-w-4);y=s.y-h-7;const below=y<-10;if(below)y=s.y+24;else y=Math.max(2,y);const H2=Math.max(6,Math.round(h*back(pop)));const Y=below?y:y+h-H2;g.globalAlpha=.25;rbox(x+1,Y+2,w,H2,'#1c1028');g.globalAlpha=1;rbox(x,Y,w,H2,'#4a3450');rbox(x+1,Y+1,w-2,H2-2,COL.paper);for(let i=0;i<5;i++){const yy=below?Y-i:Y+H2-1+i;box(tx-4+i,yy,9-i*2,1,'#4a3450');if(i<4)box(tx-3+i,yy,7-i*2,1,COL.paper);}if(pop<1)return;}
    else{const H2=inB?40:h+2;x=inB?6:(W-w)/2-2;y=inB?116:H-H2-7;const ww=inB?228:w+4;if(inB){g.fillStyle='#0000';}panel(x,y,ww,H2,{plain:!inB&&0});}
    let left=Math.floor(n);const X=x+8+(who&&!inB?0:inB?2:2),Y0=y+(who&&!inB?5:inB?9:6);ls.forEach((l,i)=>{const p=l.slice(0,Math.max(0,left));left-=l.length;text(p,X,Y0+i*(inB?13:11),COL.ink);});
    if(done&&!o.auto){const bx0=x+(who&&!inB?w:inB?228:w+4)-10,by=y+(who&&!inB?h:inB?40:h+2)-7+((TK>>4)&1);box(bx0,by,5,1,COL.red);box(bx0+1,by+1,3,1,COL.red);box(bx0+2,by+2,1,1,COL.red);}}});
  await until(()=>{if(n<tot){n+=(K.d.a||K.d.b)?2.4:S&&S.opt.txt?1.6:.75;if(TK%4===0)AU.sfx('parla');if(n>=tot)done=true;if(P('a')&&n>6)n=tot,done=true;return false;}done=true;if(o.auto)return(o.t=(o.t||0)+1)>o.auto;if(P('a')||P('b')){AU.sfx('mou');return true;}});eat();o.t=0;drop(e);}}
// lista de opciones
async function choose(opts,o={}){const w=Math.max(...opts.map(textW))+26,h=opts.length*13+11;let c=o.def||0;const x=o.x??W-w-8,y=o.y??Math.max(6,H-h-50);let a=0;eat();const e=push({draw(){a=Math.min(1,a+.18);panel(x,y+(1-ease(a))*8,w,h);opts.forEach((t,i)=>{hot(x,y+4+i*13,w,13,()=>{c=i;polsa('a');});if(i===c)rbox(x+5,y+5+i*13,w-10,12,'#f0dcc0');text(t,x+16,y+6+i*13,i===c?COL.red:COL.ink);});cursor(x+7,y+7+c*13);},fora:!o.force});
 const r=await until(()=>{if(rep('u')){c=(c+opts.length-1)%opts.length;AU.sfx('mou');}if(rep('o')){c=(c+1)%opts.length;AU.sfx('mou');}if(P('a')){AU.sfx('ok');return{c};}if(P('b')&&!o.force){AU.sfx('no');return{c:-1};}});eat();drop(e);return r.c;}
const yes=async(q,who)=>{const ls=wrap(fmt(q),148);const e=push({draw(){const w=Math.max(...ls.map(textW))+16,h=ls.length*11+10;const s=who?scrOf(who):{x:W/2,y:60};const x=clamp(Math.round(s.x-w/2),4,W-w-4),y=Math.max(4,s.y-h-7);rbox(x,y,w,h,'#4a3450');rbox(x+1,y+1,w-2,h-2,COL.paper);ls.forEach((l,i)=>text(l,x+8,y+5+i*11));}});const r=await choose(['Sí','No'],{x:172,y:108});drop(e);return r===0;};
function cursor(x,y){const b=(TK>>3)&1;for(let i=0;i<4;i++)box(x+b,y+i,4-Math.abs(i*2-3)/2+1|0,1,'#0000');box(x+b,y,1,7,COL.red);box(x+1+b,y+1,1,5,COL.red);box(x+2+b,y+2,1,3,COL.red);box(x+3+b,y+3,1,1,COL.red);}
// pantalla completa: upd devuelve valor distinto de undefined para salir
async function screen(draw,upd){eat();const e=push({draw,full:1});const r=await until(()=>{const v=upd();return v!==undefined?{v}:0;});eat();drop(e);return r.v;}
// objeto conseguido: el pañuelo se despliega y lo enseña
async function got(it,n=1){S.bag[it]=(S.bag[it]||0)+n;AU.jing('captura',.075);let a=0;const I=ITEMS[it],tx=I.n+(n>1?' ×'+n:''),w=Math.max(84,textW(tx)+40);const e=push({draw(){a++;const t=ease(Math.min(1,a/16)),hw=w/2*t;const y=54;g.fillStyle='#b83848';for(let i=0;i<hw;i++){const s=Math.sin(i*.16+a*.09)*1.6;for(const q of[-1,1])box(W/2+q*i-(q<0?1:0),y+s,1,30,(i>>2)%4===0?'#c84858':'#b83848');}for(const q of[-1,1])for(let i=0;i<7;i++)box(W/2+q*(hw+i)-(q<0?1:0),y+3+i+Math.sin(hw*.16+a*.09)*1.6,1,Math.max(1,24-i*3),'#8a2840');if(t>=1){itemIcon(it,W/2-w/2+12,y+7);text(tx,W/2-w/2+32,y+10,'#fff','#7a2038');}}});await wait(24);eat();await until(()=>a>60&&(P('a')||P('b'))||a>170);drop(e);eat();}
function itemIcon(it,x,y){const k=ITEMS[it].k,p={mocador:'#d84858',mocadorv:'#f0a838',mocadors:'#8a68c0',mocadorl:'#4a6ac0'}[it];
 if(p){box(x+1,y+3,14,2,'#3a2c40');for(let i=0;i<8;i++)box(x+1+i,y+4+i,14-i*2,1,i%3===2?'#fff':p);box(x+2,y+3,12,1,p);box(x+7,y+12,2,2,'#3a2c40');return;}
 const C={heal:['#58a068','#a8e0a0'],cure:['#e0c060','#fff0b0'],rev:['#c87848','#f8dca8'],rep:['#c8d850','#f4fac0'],lvl:['#c88c50','#f0d0a0'],key:['#4a80b0','#c0e4f4']}[k];
 if(it==='carquinyoli'){box(x+2,y+5,12,7,'#5a3c30');box(x+3,y+6,10,5,C[0]);for(const q of[4,7,10])box(x+q,y+7,2,2,C[1]);}else if(k==='key'&&it==='tmet'||it==='mapa'){box(x+1,y+3,14,10,'#3a2c40');box(x+2,y+4,12,8,it==='tmet'?'#d83c48':'#f0e0b8');box(x+3,y+8,10,1,it==='tmet'?'#fff':'#4a90c0');box(x+4,y+5,5,1,it==='tmet'?'#fff':'#58a068');}else if(it==='barca'){box(x+1,y+8,14,2,'#3a2c40');box(x+2,y+9,12,3,'#c84838');box(x+7,y+1,1,8,'#5a3c30');box(x+8,y+2,4,5,'#f0e4d0');}else if(it==='llum'){box(x+5,y+1,6,2,'#3a2c40');box(x+4,y+3,8,10,'#3a2c40');box(x+5,y+4,6,7,'#ffe080');box(x+7,y+6,2,4,'#f08030');}
 else{box(x+6,y+1,4,3,'#7a5a48');box(x+4,y+4,8,10,'#3a2c40');box(x+5,y+5,6,8,C[0]);box(x+5,y+5,2,7,C[1]);box(x+5,y+8,6,3,'#fff6e4');}}
function drawHeart(x,y,f){box(x,y+1,7,3,f?'#e05068':'#c8b8b0');box(x+1,y,2,6,f?'#e05068':'#c8b8b0');box(x+4,y,2,6,f?'#e05068':'#c8b8b0');box(x+2,y+4,3,2,f?'#e05068':'#c8b8b0');box(x+3,y+6,1,1,f?'#e05068':'#c8b8b0');if(f)box(x+1,y+1,1,1,'#ffc0c8');}
function tick(){TK++;for(const k in K.d)if(K.d[k])K.d[k]++;for(let i=0;i<waiters.length;){const w=waiters[i];if(w())waiters.splice(waiters.indexOf(w),1);else i++;}if(mode==='world')WD.update();AU.night=S&&moment(S.time)===3&&mode==='world';AU.tick();AU.amb();K.h={};}
function draw(){MANDO.HOT.length=0;MANDO.ui=-1;let base=true;for(const e of ui)if(e.full)base=false;g.globalAlpha=1;if(base){if(mode==='world')WD.draw();else if(mode==='battle')BT.draw();else box(0,0,W,H,'#140c1c');}let from=0;ui.forEach((e,i)=>{if(e.full)from=i;});for(let i=from;i<ui.length;i++){MANDO.ui=i;ui[i]&&ui[i].draw();}if(fade>0){g.globalAlpha=fade;box(0,0,W,H,fadeCol);g.globalAlpha=1;}}
const SAVEK='covada.partida';
// guardado a mano y, al salir de la app, una copia aparte; se continúa por la más nueva
const save=(au)=>{try{S.ts=Date.now();localStorage.setItem(SAVEK+(au===true?'.auto':''),JSON.stringify(S));return true;}catch(e){return false;}};
const load=()=>{const L=['','.auto'].map(k=>{try{return JSON.parse(localStorage.getItem(SAVEK+k));}catch(e){return null;}}).filter(Boolean);return L.sort((a,b)=>(b.ts||0)-(a.ts||0))[0]||null;};
const scrOf=n=>WD.scr(n);
