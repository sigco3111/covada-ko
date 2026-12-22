'use strict';
const W=240,H=160,TS=16,RENDER_SCALE=3;
let koFontReady=false;
// Keep the game coordinates unchanged, but rasterize Korean on the larger backing canvas.
const koFont=new FontFace('Covada Korean','url(fonts/covada-ko.woff)');
koFont.load().then(font=>{document.fonts.add(font);koFontReady=true;}).catch(()=>{});
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;c.g=g;return c;};
let g;
const hexRGB=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255];};
function ramp(h){const c=hexRGB(h),mix=(c,t,k)=>c.map((v,i)=>Math.round(v+(t[i]-v)*k)),lum=(c[0]*.3+c[1]*.59+c[2]*.11)/255;
 return[mix(c.map(v=>v*.34),[28,16,44],.45),mix(c.map(v=>v*.68),[60,30,90],.2),c,mix(c,[255,250,205],.32+.1*(1-lum)),mix(c,[255,255,240],.66)];}
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
function RNG(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
function unrle(s){const b=atob(s),o=[];for(let i=0;i<b.length;i+=2){const n=b.charCodeAt(i),v=b.charCodeAt(i+1);for(let k=0;k<n;k++)o.push(v);}return o;}
const cache={};
function paintSprite(key,data,size,pal){if(cache[key])return cache[key];const c=mk(size,size),im=c.g.createImageData(size,size),P=pal.map(ramp),b=unrle(data);
 for(let i=0;i<b.length;i++){const q=b[i];if(!q)continue;const v=q===251?[24,16,32]:q===252?[255,255,255]:q===253?[110,80,130]:P[((q-1)/5)|0][(q-1)%5];im.data.set([v[0],v[1],v[2],255],i*4);}c.g.putImageData(im,0,0);
 let bot=0,top=size;for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(b[y*size+x]){bot=y;if(y<top)top=y;}c.bot=bot;c.top=top;return cache[key]=c;}
function monSprite(id,o={}){const m=MONART[id],k=(o.back?'b':'f')+(o.sex==='f'?1:0);return paintSprite('m'+id+k+(o.shiny?1:0),m[k],64,m.pal.map((c,i)=>o.shiny?(m.sh[i]||c):c));}
function chSprite(ch,f){const c=WORLDART.c[ch],flip=f[0]==='r',q=c[flip?'l'+f[1]:f];const s=paintSprite('c'+ch+(flip?'l'+f[1]:f),q[1],q[0],c.pal);if(!flip)return s;const k='c'+ch+f;if(cache[k])return cache[k];const n=mk(s.width,s.height);n.g.translate(s.width,0);n.g.scale(-1,1);n.g.drawImage(s,0,0);n.bot=s.bot;return cache[k]=n;}
function prSprite(k,pal){if(PLANT[k])return plantSprite(k,pal);const p=WORLDART.p[k];return paintSprite('p'+k+(pal?pal.join():''),p.a[1],p.a[0],pal||p.pal);}
function tint(src,color,key){const k='t'+key+color;if(cache[k])return cache[k];const c=mk(src.width,src.height);c.g.drawImage(src,0,0);c.g.globalCompositeOperation='source-in';c.g.fillStyle=color;c.g.fillRect(0,0,c.width,c.height);c.bot=src.bot;c.top=src.top;return cache[k]=c;}
// icono 24x24 de la criatura, sacado del sprite
function monIcon(id,sh){const k='i'+id+(sh?1:0);if(cache[k])return cache[k];const s=monSprite(id,{shiny:sh}),c=mk(28,28),d=s.g.getImageData(0,0,64,64).data;let x0=64,x1=0;for(let i=0;i<4096;i++)if(d[i*4+3]){const x=i%64;x0=Math.min(x0,x);x1=Math.max(x1,x);}const w=x1-x0+1,h=s.bot-s.top+1,z=Math.min(1,26/Math.max(w,h));const im=c.g.createImageData(28,28),W2=Math.round(w*z),H2=Math.round(h*z);for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const q=((s.top+Math.floor((y+.5)/z))*64+x0+Math.floor((x+.5)/z))*4;if(d[q+3])im.data.set([d[q],d[q+1],d[q+2],255],((27-H2+y)*28+x+((28-W2)>>1))*4);}c.g.putImageData(im,0,0);return cache[k]=c;}
// ── fuente proporcional
const FD='0000000000|00005F0000|0007000700|147F147F14|242A7F2A12|2313086462|3649552250|0005030000|001C224100|0041221C00|14083E0814|08083E0808|0050300000|0808080808|0060600000|2010080402|3E5149453E|00427F4000|4261514946|2141454B31|1814127F10|2745454539|3C4A494930|0171090503|3649494936|064949291E|0036360000|0056360000|0814224100|1414141414|0041221408|0201510906|324979413E|7E1111117E|7F49494936|3E41414122|7F4141221C|7F49494941|7F09090901|3E4149497A|7F0808087F|00417F4100|2040413F01|7F08142241|7F40404040|7F020C027F|7F0408107F|3E4141413E|7F09090906|3E4151215E|7F09192946|4649494931|01017F0101|3F4040403F|1F2040201F|3F4038403F|6314081463|0708700807|6151494543|007F414100|0204081020|0041417F00|0402010204|4040404040|0001020400|2054545478|7F48444438|3844444420|384444487F|3854545418|00087E0901|0C5252523E|7F08040478|00007D0000|0020403D00|007F102844|00003F4000|7C04180478|7C08040478|3844444438|7C14141408|081414187C|007C080408|4854545424|00043F4420|3C4040207C|1C2040201C|3C4030403C|4428102844|0C5050503C|4464544C44|0008364100|00007F0000|0041360800|1008081008'.split('|');
const GL={};FD.forEach((h,i)=>{let c=[];for(let k=0;k<5;k++)c.push(parseInt(h.substr(k*2,2),16));while(c.length>1&&!c[0])c.shift();while(c.length>1&&!c[c.length-1])c.pop();if(i===0)c=[0,0];GL[String.fromCharCode(32+i)]=c;});
GL['ı']=[0x7c];GL.p=[0x1fc,0x44,0x44,0x38];GL.q=[0x38,0x44,0x44,0x1fc];GL.g=[0x38,0x144,0x144,0xfc];GL.y=[0x3c,0x140,0x140,0xfc];GL.j=[0x100,0xfd];GL['¡']=[0x7d];GL['¿']=[0x30,0x48,0x45,0x40,0x20];GL['·']=[8];GL['—']=[8,8,8,8,8,8];GL['…']=[0x40,0,0x40,0,0x40];GL['♂']=[0x30,0x48,0x4a,0x36,0x0e];GL['♀']=[0x06,0x29,0x79,0x29,0x06];GL['×']=[0x44,0x28,0x10,0x28,0x44];GL['►']=[0x3e,0x1c,8];GL['«']=[8,0x14,8,0x14];GL['»']=[0x14,8,0x14,8];GL['ª']=[2,5,7];GL['’']=[3];GL['♥']=[0x0e,0x1f,0x3e,0x1f,0x0e];GL['★']=[0x24,0x1c,0x3f,0x1c,0x24];GL['→']=[8,8,0x2a,0x1c,8];GL['º']=[2,5,2];
const gcache={};
function glyph(ch){
 if(Object.prototype.hasOwnProperty.call(KO_GLYPHS,ch)){if(gcache[ch])return gcache[ch];const px=[];for(const [y,row] of KO_GLYPHS[ch].entries())for(let x=0;x<9;x++)if(row&(1<<x))px.push([x,y+1]);return gcache[ch]={w:9,px};}
if(gcache[ch])return gcache[ch];let base=ch,mark='';if(!GL[ch]){const n=ch.normalize('NFD');base=n[0];mark=n[1]||'';if(base==='i'&&mark)base='ı';}const cols=GL[base]||GL['?'],up=base>='A'&&base<='Z',px=[];let w=cols.length;const off=(mark&&w<3)?1:0;
 cols.forEach((c,x)=>{for(let y=0;y<9;y++)if(c>>y&1)px.push([x+off,y+2]);});if(off)w=3;const m=w>>1;
 const t=up?0:2;if(mark==='\u0301')px.push([m,t+(up?1:0)],[m+1,up?0:t-1]);if(mark==='\u0300')px.push([m,t+(up?1:0)],[m-1,up?0:t-1]);if(mark==='\u0303')px.push([m-1,t],[m,t-(up?0:1)],[m+1,t],[m+2,t-(up?0:1)]);if(mark==='\u0308')px.push([m-1,t],[m+1,t]);if(mark==='\u0327')px.push([m,9],[m-1,10]);
 return gcache[ch]={w,px};}
const textW=s=>{let w=0;for(const c of String(s))w+=glyph(c).w+1;return w-1;};
const COL={ink:'#3a2c40',sh:'#d8c8b0',paper:'#fbf4e2',red:'#c03848',dim:'#94829a',wh:'#ffffff',gold:'#d89020',blue:'#3a6ab0',green:'#3f8a58'};
function text(s,x,y,col=COL.ink,sh=null,ctx=g){x=Math.round(x);y=Math.round(y);for(const c of String(s)){const q=glyph(c);
 if(koFontReady&&ctx===g&&/[가-힣]/.test(c)){
  ctx.font='10px "Covada Korean"';ctx.textAlign='left';ctx.textBaseline='alphabetic';
  if(sh){ctx.fillStyle=sh;ctx.fillText(c,x+.4,y+9.4);}
  ctx.fillStyle=col;ctx.fillText(c,x,y+9);x+=q.w+1;continue;
 }
 if(sh){ctx.fillStyle=sh;for(const p of q.px)ctx.fillRect(x+p[0]+1,y+p[1]-1,1,1),ctx.fillRect(x+p[0],y+p[1],1,1),ctx.fillRect(x+p[0]+1,y+p[1],1,1);}ctx.fillStyle=col;for(const p of q.px)ctx.fillRect(x+p[0],y+p[1]-1,1,1);x+=q.w+1;}return x;}
const textR=(s,x,y,c,sh)=>text(s,x-textW(s),y,c,sh),textC=(s,x,y,c,sh)=>text(s,x-textW(s)/2,y,c,sh);
function wrap(s,w){const out=[];for(const par of String(s).split('\n')){let l='';for(const word of par.split(' ')){const t=l?l+' '+word:word;if(textW(t)>w&&l){out.push(l);l=word;}else l=t;}out.push(l);}return out;}
const box=(x,y,w,h,c,ctx=g)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
function rbox(x,y,w,h,c,ctx=g){box(x+2,y,w-4,h,c,ctx);box(x+1,y+1,w-2,h-2,c,ctx);box(x,y+2,w,h-4,c,ctx);}
// papel con ribete de pañuelo
function panel(x,y,w,h,o={}){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);g.globalAlpha=.28;rbox(x+1,y+2,w,h,'#1c1028');g.globalAlpha=1;rbox(x,y,w,h,o.b||'#4a3450');rbox(x+1,y+1,w-2,h-2,o.r||'#c84450');rbox(x+3,y+3,w-6,h-6,o.p||COL.paper);if(!o.plain){g.fillStyle='#f4d8a0';for(let i=x+4;i<x+w-4;i+=4){g.fillRect(i,y+1,1,1);g.fillRect(i,y+h-2,1,1);}}}
function typeTag(t,x,y,w=36){const T=TYPES[t];rbox(x,y,w,11,T.d);rbox(x,y,w,10,T.c);textC(T.n,x+w/2,y+1,'#fff',T.d);}
function bar(x,y,w,f,c1,c2){box(x-1,y-1,w+2,5,'#3a2c40');box(x,y,w,3,'#6a5870');const n=Math.max(f>0?1:0,Math.round(w*f));box(x,y,n,3,c1);box(x,y+2,n,1,c2);}
const hpCol=f=>f>.5?['#58c070','#38905c']:f>.2?['#f0b840','#c08028']:['#e85850','#b03048'];
// ruido suave
const NS=(()=>{const r=RNG(77),a=[];for(let i=0;i<4096;i++)a.push(r());return(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),f=x-X,h=y-Y,q=(i,j)=>a[((i&63)+(j&63)*64)],u=f*f*(3-2*f),v=h*h*(3-2*h);return lerp(lerp(q(X,Y),q(X+1,Y),u),lerp(q(X,Y+1),q(X+1,Y+1),u),v);};})();
