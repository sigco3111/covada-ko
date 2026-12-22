'use strict';
// El suelo del mundo, píxel a píxel: bordes redondeados, bordillos, taludes, orillas y sombras arrojadas
const H1=(x,y)=>{let h=Math.imul(x*374761393+y*668265263,1274126177);h^=h>>>13;return((Math.imul(h,1103515245)>>>8)&65535)/65536;};
const GR=['#83bf66','#93cb70','#6bab59','#4c8a50','#a9d97e'];
function renderMap(m){if(m.cv)return m.cv;const w=m.w*16,h=m.h*16,c=mk(w,h),im=c.g.createImageData(w,h),D=im.data,r=RNG(m.seed);
 const put=(x,y,v)=>{if(x<0||y<0||x>=w||y>=h)return;const i=(y*w+x)*4;D[i]=v[0];D[i+1]=v[1];D[i+2]=v[2];D[i+3]=255;};
 if(m.inside){const[fl,wl,tr]=m.room.map(ramp),mid=(a,b,k)=>a.map((q,i)=>q+(b[i]-q)*k),pl=mid(fl[2],fl[1],.32),ph=mid(fl[2],fl[3],.5),wp=mid(wl[2],wl[3],.55);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const tx=x>>4,ty=y>>4,t=m.get(tx,ty),fx=x&15,fy=y&15;let v;
   if(t==='#'){const below=m.get(tx,ty+1)!=='#',above=ty===0||m.get(tx,ty-1)!=='#';v=(x%8)<4?wl[2]:wp;if(!below&&fy>12&&ty===0&&0)v=wl[1];if(ty===0&&fy<2)v=tr[0];if(ty===0&&fy>=2&&fy<4)v=tr[2];if(ty===0&&fy===4)v=wl[1];
    if(below){if(fy>8)v=(x%8)===0?tr[1]:tr[2];if(fy===8)v=tr[3];if(fy===9)v=tr[1];if(fy>13)v=tr[1];if(fy===15)v=tr[0];}if(ty>1&&above&&fy<5)v=fy===0?tr[0]:fy<4?tr[3]:tr[0];}
   else{const row=y>>3,o=(row*13)%32,b=((x+o)%32),k=H1(row,Math.floor((x+o)/32));v=k<.3?mid(fl[2],pl,.5):k>.75?mid(fl[2],ph,.45):fl[2];if((y&7)===7)v=pl;else if(b===0)v=pl;else if((y&7)===0)v=ph;if(H1(x>>2,y)<.02)v=pl;
    if(m.get(tx,ty-1)==='#'&&fy<5)v=mid(v,fl[1],fy<3?.75:.4);if(tx===0&&fx<2)v=pl;}
   put(x,y,v);}
  c.g.putImageData(im,0,0);if(m.exitMat){const[x,y]=m.exitMat;bx(c,x*16-6,y*16+4,28,12,'#5a3440');bx(c,x*16-5,y*16+5,26,10,'#b84a4c');bx(c,x*16-3,y*16+7,22,6,'#d87a60');for(let i=0;i<5;i++)bx(c,x*16-1+i*4,y*16+9,2,2,'#f4c878');}castShadows(m,c);return m.cv=c;}
 const A=(set)=>(x,y)=>{const X=(x-7.5)/16,Y=(y-7.5)/16,i=Math.floor(X),j=Math.floor(Y),fx=X-i,fy=Y-j,q=(a,b)=>set.includes(m.get(a,b))?1:0,a=q(i,j),b=q(i+1,j),d=q(i,j+1),e=q(i+1,j+1);if(a===b&&b===d&&d===e)return a;return lerp(lerp(a,b,fx),lerp(d,e,fx),fy);};
 const has=new Set(m.t),G=(m.cave?GR:bioOf(m).g).map(hexRGB),R1=(h)=>ramp(h),mid=(a,b,k)=>[a[0]+(b[0]-a[0])*k|0,a[1]+(b[1]-a[1])*k|0,a[2]+(b[2]-a[2])*k|0];
 const dirt=R1('#dcc08c'),sand=R1('#f0dfae'),soil=R1('#a87850'),asp=R1('#85818f'),wat=R1('#4596cc'),slab=R1('#c4a88c'),rk=R1(m.rock||'#c0a288'),cav=R1(m.rock||'#8a7a80').map(v=>v.map(q=>Math.min(255,q*1.28+10|0))),pav=R1(m.pav||'#d6c4ac');
 const st0=[214,204,192],stB=mid(st0,pav[2],.30),st=[mid(stB,[90,76,92],.62),mid(stB,[120,100,112],.24),stB,mid(stB,[255,250,238],.42),mid(stB,[255,252,244],.75)];
 const K={p:A('p'),a:A('aw'),q:A('q'),s:A('s'),o:A('o'),k:A('k'),w:A('w'),b:A('b'),F:A('F'),W:A('W')},cave=m.base==='W';
 // piedrecitas y briznas colocadas por celdas, no al azar por píxel
 const speck=(x,y,S,p)=>{const i=Math.floor(x/S),j=Math.floor(y/S);if(H1(i+7,j+m.seed)>p)return 0;const a=x-i*S-(H1(i,j+3)*(S-4)|0),b=y-j*S-(H1(i+5,j)*(S-3)|0);if(b===0&&a>=0&&a<2)return 2;if(b===1&&a>=0&&a<3)return 1;return 0;};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v,k;
  if(cave){v=cav[2];const n=NS(x*.05+9,y*.05);if(n>.62)v=mid(cav[2],cav[3],.4);if(n<.3)v=mid(cav[2],cav[1],.35);const q=speck(x,y,13,.4);if(q)v=q===2?cav[3]:cav[1];}
  else{v=G[0];const nn=NS(x*.028+m.seed,y*.034)+((x+y)&1?.02:-.02);if(nn>.60)v=mid(G[0],G[1],.45);else if(nn<.36)v=mid(G[0],G[2],.42);const i=x>>4,j=y>>4,a=x&15,b=y&15,z=H1(i+3,j+m.seed);if(z<.42){const ox=2+(H1(i,j)*8|0),oy=5+(H1(j,i)*7|0),dx=a-ox,dy=oy-b;if(dy===0&&(dx===0||dx===3)||dy===1&&(dx===0||dx===1||dx===3||dx===4)||dy===2&&(dx===-1||dx===2||dx===5)&&0||dy===2&&(dx===1||dx===4))v=G[2];}else if(z>.7){const ox=3+(H1(i,j)*7|0),oy=3+(H1(j,i)*9|0);if(b===oy&&a>=ox&&a<ox+4||b===oy+1&&a>=ox+1&&a<ox+3)v=G[1];}}
  if(has.has('F')){k=K.F(x,y);if(k>.5){v=hexRGB('#5c9a52');if(((x>>1)*7+(y>>1)*11)%13<2)v=hexRGB('#4c8a50');}}
  if(has.has('q')){k=K.q(x,y);if(k>.5){const b=y&7;v=b===0?mid(soil[2],soil[3],.55):b<5?soil[2]:mid(soil[2],soil[1],.6);if(b===2&&((x+(y>>3)*5)%12)<2)v=hexRGB('#5ea64e');if(b===1&&((x+(y>>3)*5+1)%12)<4)v=hexRGB('#8ccc62');if(b===0&&((x+(y>>3)*5+1)%12)%3===0&&((x+(y>>3)*5+1)%12)<4)v=hexRGB('#8ccc62');if(k<.57)v=soil[1];}}
  for(const[c0,rp]of[['p',dirt],['a',sand]])if(has.has(c0)){k=K[c0](x,y);const jag=c0==='p'?((x*5+(y>>1)*3)%7<2?.035:0):0;if(k>.5+jag){v=rp[2];const q=speck(x,y,11,.42);if(q)v=q===2?rp[3]:mid(rp[2],rp[1],.7);if(c0==='a'&&(y+Math.round(Math.sin(x*.12+(y>>4))*1.5))%16===0&&H1(x>>3,y>>4)<.45)v=mid(rp[2],rp[1],.4);if(k<.9){const u=K[c0](x,y-3);if(u<=.5)v=mid(rp[2],rp[1],.75);else if(k<.58)v=mid(rp[2],rp[1],.45);}}else if(!cave&&k>.4)v=k>.46?G[3]:G[2];}
  if(has.has('s')){k=K.s(x,y);if(k>.5){const S=16,j=Math.floor(y/S),off=(j&1)*8,a=(x+off)%S,b=y%S,i=(x+off)/S|0;v=st[2];if(H1(i,j)<.16)v=mid(st[2],st[1],.35);else if(H1(i,j)>.86)v=mid(st[2],st[3],.5);if(a===0||b===0)v=st[1];else if(a===1||b===1)v=mid(st[2],st[3],.6);
     if((H1(i+31,j)<.09)&&a>2&&b>2){const p=Math.abs(a-8.5),q=Math.abs(b-8.5),d=p+q;if((p<1&&q<5&&q>1)||(q<1&&p<5&&p>1)||(Math.abs(p-q)<1&&d>3&&d<7))v=pav[2];}
     if(k<.62)v=st[3];if(k<.535)v=st[1];}else if(k>.3&&K.s(x,y-3)>.5)v=K.s(x,y-2)>.5&&K.s(x,y-1)<=.5?st[1]:st[0].map(q=>q);}
  if(has.has('o')){k=K.o(x,y);if(k>.5){// trencadís: celdas irregulares
     let d1=99,d2=99,id=0;const S=7,ci=Math.floor(x/S),cj=Math.floor(y/S);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=(ci+i+.15+H1(ci+i,cj+j)*.7)*S,Y=(cj+j+.15+H1(cj+j,ci+i+9)*.7)*S,d=Math.hypot(x-X,y-Y);if(d<d1){d2=d1;d1=d;id=H1(ci+i+3,cj+j+5);}else if(d<d2)d2=d;}
     const C=['#f2ead8','#e8dcc4','#ede2cc','#f6f0e2','#e2d4ba','#8cc0d4','#f0c884','#98c8a0','#e8a48c'];v=hexRGB(C[id<.8?id*6.2|0:5+((id-.8)*19.9|0)]);if(d2-d1<1.15)v=hexRGB('#b8a48c');if(k<.56)v=hexRGB('#a08a78');}}
  if(has.has('k')){k=K.k(x,y);if(k>.5){v=asp[2];const q=speck(x,y,12,.3);if(q)v=mid(asp[2],q===2?asp[3]:asp[1],.5);if(k<.62)v=mid(asp[2],asp[1],.6);const cx=x>>4,cy=y>>4,i=(a,b)=>m.get(cx+a,cy+b)==='k';if(i(0,-1)&&i(0,1)&&!i(0,-2)&&!i(0,2)&&i(-1,0)&&i(1,0)&&(y&15)>6&&(y&15)<9&&(x&15)<9)v=hexRGB('#f0e8d8');}}
  if(has.has('w')){k=K.w(x,y);if(k>.5){v=wat[2];const S=24,j=Math.floor(y/12),a=(x+(j%3)*9)%S,b=y%12,i=(x+(j%3)*9)/S|0;if(H1(i,j)<.6){if(b===5&&(a>3&&a<8||a>10&&a<15)||b===4&&(a===3||a===8||a===10||a===15))v=wat[3];if(b===6&&(a>4&&a<8||a>11&&a<15))v=mid(wat[2],wat[1],.35);}
     const up=K.w(x,y-5)<=.5,u2=K.w(x,y-7)<=.5,B=cave?cav:has.has('a')&&K.a(x,y-9)>.5?sand:soil;if(k<.68)v=mid(wat[2],wat[3],.55);if(k<.56)v=[232,248,246];if(up){const d=K.w(x,y-1)<=.5?0:K.w(x,y-2)<=.5?1:K.w(x,y-4)<=.5?2:3;v=B===sand?(d<2?B[1]:mid(B[1],wat[1],.5)):d===0?B[3]:d<3?B[1]:B[0];}else if(u2)v=[232,248,246];}
     else if(k>.4&&!cave&&!has.has('a'))v=k>.45?G[3]:G[2];}
  if(has.has('b')){k=K.b(x,y);if(k>.5){const j=y>>2,o=(j&1)*7;v=H1((x+o)/14|0,j)<.3?mid(slab[2],slab[1],.3):slab[2];if((y&3)===3||(x+o)%14===0)v=mid(slab[2],slab[1],.65);if((y&3)===0)v=mid(slab[2],slab[3],.5);if(k<.64)v=slab[3];if(k<.54)v=slab[0];}}
  if(has.has('W')){k=K.W(x,y);const FH=18;if(k>.5){const face=K.W(x,y+FH)<=.5;if(face){let d=0;while(d<FH&&K.W(x,y+d+1)>.5)d++;const col=(x+Math.round(NS(x*.1,y*.08)*5))%11,sr=(y+Math.round(NS(x*.07,3)*8))%9;v=rk[2];if(col<2)v=rk[1];if(col===2||col===3)v=mid(rk[2],rk[3],.7);if(sr===0&&H1(x>>2,y>>3)<.7)v=rk[1];if(d<4)v=mid(v,rk[0],.45);if(d<1)v=rk[0];if(d>=FH-3)v=!cave?(d===FH-3-(x*7%3===0?1:0)?G[3]:G[d===FH-1?1:0]):rk[4];}
       else{if(cave){v=rk.map(q=>q.map(z=>z*.34|0))[2];if(k<.6)v=rk[1].map(z=>z*.6|0);}else{v=G[0];if(((x>>2)*5+(y>>2)*3)%17===0)v=G[1];if(((x>>1)*5+(y>>1)*9)%31===0)v=G[2];if(k<.58)v=G[3];}}}
     else if(K.W(x,y-6)>.5)v=mid(v,[52,36,70],K.W(x,y-3)>.5?.42:.24);}
  put(x,y,v);}
 // flores en corros, no esparcidas
 if(!cave){const FC=[['#ffffff','#f4c84c'],['#f58aa6','#fff0b0'],['#b08ce0','#fff0ff'],['#f8d850','#e08838']],F=(x,y,q)=>{const a=hexRGB(q[0]);put(x+1,y,a);put(x,y+1,a);put(x+2,y+1,a);put(x+1,y+2,a);put(x+1,y+1,hexRGB(q[1]));put(x+1,y+3,G[3]);put(x+2,y+3,G[2]);};
  for(let i=0;i<m.w*m.h/34;i++){const X=r()*m.w|0,Y=r()*m.h|0,q=FC[(m.seed+(r()*2|0))%4];for(let j=0;j<4;j++){const x=X+(j&1),y=Y+(j>>1);if(m.get(x,y)!=='g'||m.s[m.i(clamp(x,0,m.w-1),clamp(y,0,m.h-1))]||r()<.25)continue;F(x*16+2+(r()*3|0),y*16+3+(r()*3|0),q);if(r()<.6)F(x*16+9+(r()*3|0),y*16+9+(r()*2|0),q);}}}
 if(!cave)decals(m,put,G);
 c.g.putImageData(im,0,0);
 if(!m.planted){m.planted=1;for(let y=0;y<m.h;y++)for(let x=0;x<m.w-1;x++)if(m.t[m.i(x,y)]==='F'&&m.t[m.i(x+1,y)]==='F'&&(x+(y%2))%2===0)m.objs.push({pr:m.trees[(x*3+y*5)%m.trees.length],x:x*16+16,b:(y+1)*16-1,wood:1});{// nada importante queda detrás de una copa: ahí va un arbusto
   const T=[...m.npcs,...m.signs,...m.items,...m.doors].map(t=>[t.x*16-2,t.y*16-12,20,28,(t.y+1)*16]);for(const o of m.objs){if(!o.pr||!PLANT[o.pr]||PLANT[o.pr].f)continue;const e=PLANT[o.pr],X=o.x-e.w/2,Y=o.b-e.h;if(T.some(([x,y,w,h,b])=>o.b>b&&X+4<x+w&&X+e.w-4>x&&Y+3<y+h&&o.b>y))o.pr=o.wood?'mata':'mataf';}}
  dress(m);m.objs.sort((a,b)=>a.b-b.b);}
 castShadows(m,c);return m.cv=c;}
// sombras arrojadas hacia la derecha, pegadas al suelo
function castShadows(m,c){const s=mk(c.width,c.height),q=s.g;q.fillStyle='#000';for(const o of m.objs){if(o.flat||o.pr==='rocariu')continue;if(o.pr){const e=prSprite(o.pr,o.pal);const rx=e.tree?e.width*.36:Math.min(12,e.width*.32),ry=e.tree?6:3.5,X=o.x+(e.tree?3:1),Y=o.b-1;for(let y=-ry;y<=ry;y++){const l=Math.round(rx*Math.sqrt(1-(y/ry)**2));q.fillRect(Math.round(X-l),Math.round(Y+y),l*2,1);}}
  else if(o.c&&!o.c.floor&&o.b>0&&!(o.o&&o.o.free)){const b=o.b,x=o.x+o.c.width,n=o.c.width>30?9:3,hh=Math.min(o.c.height*.55,m.inside?10:34);if(o.c.width<14){q.fillRect(o.x+3,b-3,9,3);continue;}for(let i=0;i<n;i++)q.fillRect(x-2+i,b-hh+i*1.2|0,1,hh-i*1.2);q.fillRect(o.x+2,b-1,o.c.width,2);}}
 c.g.globalAlpha=.24;q.globalCompositeOperation='source-in';q.fillStyle='#2a1844';q.fillRect(0,0,s.width,s.height);c.g.drawImage(s,0,0);c.g.globalAlpha=1;}
// Viste los claros: arbustos, macetas y piedras pegados a los bordes, sin cortar nunca un paso
function dress(m){const r=RNG(m.seed*7+3),keep=new Set();const kp=(x,y,n=1)=>{for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)keep.add((x+i)+','+(y+j));};
 for(const d of m.doors)for(let k=0;k<4;k++)kp(d.x,d.y+k);for(const n of m.npcs){kp(n.x,n.y,n.wander?3:1);if(n.sight)for(let k=1;k<=n.sight;k++)kp(n.x+DX[n.d]*k,n.y+DY[n.d]*k,0);}for(const s of m.signs)kp(s.x,s.y);for(const i of m.items)kp(i.x,i.y);for(const s in m.exits){const e=m.exits[s];for(let k=0;k<6;k++)kp(...(s==='n'?[e.at,k]:s==='s'?[e.at,m.h-1-k]:s==='w'?[k,e.at]:[m.w-1-k,e.at]),2);}
 for(const k in MAPS)for(const d of MAPS[k].doors)if(d.to===m.id&&d.at)kp(...d.at,2);
 const ring=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]],fr=(x,y)=>!m.solid(x,y);
 for(let y=2;y<m.h-2;y++)for(let x=2;x<m.w-2;x++){const t=m.get(x,y);if(!'gs'.includes(t)||!fr(x,y)||keep.has(x+','+y))continue;const f=ring.map(([a,b])=>fr(x+a,y+b));let ch=0;for(let i=0;i<8;i++)if(f[i]!==f[(i+1)%8])ch++;const n=f.filter(v=>!v).length;
  const nearT=ring.some(([a,b])=>m.get(x+a,y+b)!==t);const p=ch===0?(t==='g'?(nearT?.09:.045):0):ch===2&&n<=5?(t==='g'?.24:.05):0;if(r()>=p)continue;
  if(t==='g'){const L=bioOf(m).dr;let q=r()*L.reduce((a,e)=>a+e[1],0),k=L[0][0];for(const e of L){q-=e[1];if(q<0){k=e[0];break;}}m.p(k,x,y);}else m.p(r()<.6?'testos':'mataf2',x,y);}}
