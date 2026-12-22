// Escultor de criaturas: volúmenes con mezcla suave -> sprite indexado 64x64 (material*5+tono)
import zlib from 'zlib';
const D=Math.PI/180;
function rotM(r){const[a,b,c]=r.map(v=>v*D),ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cc=Math.cos(c),sc=Math.sin(c);
 // R = Rz*Ry*Rx ; guardamos la traspuesta (mundo->local)
 const m=[cb*cc,sa*sb*cc-ca*sc,ca*sb*cc+sa*sc,cb*sc,sa*sb*sc+ca*cc,ca*sb*sc-sa*cc,-sb,sa*cb,ca*cb];
 return[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]];}
export class Model{
 constructor(){this.p=[];this.paints=[];this.eyes=[];}
 _add(o,opt={}){o.g=opt.g||0;o.k=opt.k;if(opt.r)o.R=rotM(opt.r);this.p.push(o);
  if(opt.m){const q=structuredClone(o);for(const f of['c','a','b'])if(q[f])q[f][0]*=-1;if(opt.r)q.R=rotM([opt.r[0],-opt.r[1],-opt.r[2]]);if(opt.mg)q.g=opt.mg;this.p.push(q);}return this;}
 E(mat,c,s,o){return this._add({t:0,mat,c:[...c],s:[...s]},o);}
 C(mat,a,b,ra,rb,o){return this._add({t:1,mat,a:[...a],b:[...b],ra,rb:rb??ra},o);}
 B(mat,c,s,rd=1,o){return this._add({t:2,mat,c:[...c],s:[...s],rd},o);}
 Y(mat,c,r,h,rd=.6,o){return this._add({t:3,mat,c:[...c],rr:r,h,rd},o);}
 path(mat,pts,r0,r1,o){for(let i=0;i<pts.length-1;i++){const n=pts.length-1;this.C(mat,pts[i],pts[i+1],r0+(r1-r0)*i/n,r0+(r1-r0)*(i+1)/n,o);}return this;}
 P(mat,c,s,o={}){const q={mat,c,s,R:o.r&&rotM(o.r),on:o.on};this.paints.push(q);if(o.m)this.paints.push({mat,c:[-c[0],c[1],c[2]],s,R:o.r&&rotM([o.r[0],-o.r[1],-o.r[2]]),on:o.on});return this;}
 eye(c,st='n',one){this.eyes.push({c,st});if(!one)this.eyes.push({c:[-c[0],c[1],c[2]],st,mir:1});return this;}
}
function dist(o,x,y,z){
 if(o.t===1){const[ax,ay,az]=o.a,bx=o.b[0]-ax,by=o.b[1]-ay,bz=o.b[2]-az,px=x-ax,py=y-ay,pz=z-az;let h=(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz||1);h=h<0?0:h>1?1:h;
  return Math.hypot(px-bx*h,py-by*h,pz-bz*h)-(o.ra+(o.rb-o.ra)*h);}
 let px=x-o.c[0],py=y-o.c[1],pz=z-o.c[2];const R=o.R;if(R){const a=R[0]*px+R[1]*py+R[2]*pz,b=R[3]*px+R[4]*py+R[5]*pz,c=R[6]*px+R[7]*py+R[8]*pz;px=a;py=b;pz=c;}
 if(o.t===0){const[s,t,u]=o.s,a=px/s,b=py/t,c=pz/u,k0=Math.sqrt(a*a+b*b+c*c),k1=Math.sqrt(a*a/s/s+b*b/t/t+c*c/u/u);return k1<1e-6?-Math.min(s,t,u):k0*(k0-1)/k1;}
 if(o.t===2){const q=Math.abs(px)-o.s[0]+o.rd,w=Math.abs(py)-o.s[1]+o.rd,e=Math.abs(pz)-o.s[2]+o.rd;return Math.hypot(Math.max(q,0),Math.max(w,0),Math.max(e,0))+Math.min(Math.max(q,w,e),0)-o.rd;}
 const q=Math.hypot(px,pz)-o.rr+o.rd,w=Math.abs(py)-o.h+o.rd;return Math.hypot(Math.max(q,0),Math.max(w,0))+Math.min(Math.max(q,w),0)-o.rd;
}
export function field(M,x,y,z,out){const gd=[],gm=[],gn=[];let G={};
 for(const o of M.p){const d=dist(o,x,y,z),g=G[o.g]||(G[o.g]={d:1e9,m:0,n:1e9});
  if(d<g.n){g.n=d;g.m=o.mat;}
  const k=o.k??2.2;if(k<=0||g.d>1e8)g.d=Math.min(g.d,d);else{const h=Math.max(k-Math.abs(g.d-d),0)/k;g.d=Math.min(g.d,d)-h*h*k*.25;}}
 let best=1e9,m=0,gi=0;for(const i in G)if(G[i].d<best){best=G[i].d;m=G[i].m;gi=+i;}
 if(out){out.m=m;out.g=gi;}return best;}
// vista: yaw/pitch
export function render(M,{yaw=-32,pitch=12,scale=1,cx=0,cy=20,size=64,SS=3}={}){
 const cyw=Math.cos(yaw*D),syw=Math.sin(yaw*D),cp=Math.cos(pitch*D),sp=Math.sin(pitch*D);
 const right=[cyw,0,-syw],up=[-syw*sp,cp,-cyw*sp],fwd=[syw*cp,sp,cyw*cp];// fwd apunta a cámara
 const N=size*SS,mat=new Int8Array(N*N).fill(-1),lit=new Float32Array(N*N),dep=new Float32Array(N*N).fill(-999),grp=new Int8Array(N*N);
 const L=(()=>{const l=[-.5,.78,.5],n=Math.hypot(...l);return l.map(v=>v/n);})();
 const out={};const wy=(size-5)/scale; // suelo a 5px del borde inferior
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const u=((i+.5)/SS-size/2)/scale+cx,v=(size-5-(j+.5)/SS)/scale;let t=60;let hit=false;
  const ox=right[0]*u+up[0]*v,oy=right[1]*u+up[1]*v,oz=right[2]*u+up[2]*v;
  for(let s=0;s<70&&t>-60;s++){const d=field(M,ox+fwd[0]*t,oy+fwd[1]*t,oz+fwd[2]*t);if(d<.08){hit=true;break;}t-=Math.max(d*.85,.06);}
  if(!hit)continue;const x=ox+fwd[0]*t,y=oy+fwd[1]*t,z=oz+fwd[2]*t,e=.35;field(M,x,y,z,out);let m=out.m;const g=out.g;
  let nx=field(M,x+e,y,z)-field(M,x-e,y,z),ny=field(M,x,y+e,z)-field(M,x,y-e,z),nz=field(M,x,y,z+e)-field(M,x,y,z-e);const nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
  for(const p of M.paints){if(p.on!==undefined&&!(Array.isArray(p.on)?p.on.includes(m):p.on===m))continue;let a=x-p.c[0],b=y-p.c[1],c=z-p.c[2];if(p.R){const R=p.R,a2=R[0]*a+R[1]*b+R[2]*c,b2=R[3]*a+R[4]*b+R[5]*c,c2=R[6]*a+R[7]*b+R[8]*c;a=a2;b=b2;c=c2;}
   if((a/p.s[0])**2+(b/p.s[1])**2+(c/p.s[2])**2<1)m=p.mat;}
  // luz en espacio de cámara
  const vx=nx*right[0]+ny*right[1]+nz*right[2],vy=nx*up[0]+ny*up[1]+nz*up[2],vz=nx*fwd[0]+ny*fwd[1]+nz*fwd[2];
  const ao=Math.min(1,Math.max(0,field(M,x+nx*3,y+ny*3,z+nz*3)/3));
  const q=j*N+i;mat[q]=m;dep[q]=t;grp[q]=g;lit[q]=(vx*L[0]+vy*L[1]+vz*L[2])*.5+.5-(1-ao)*.22;
 }
 const px=new Uint8Array(size*size),dz=new Float32Array(size*size).fill(-999),gg=new Int8Array(size*size).fill(-1);
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){const cnt={};let c=0,l=0,d=0;const gc={};
  for(let a=0;a<SS;a++)for(let b=0;b<SS;b++){const q=(j*SS+a)*N+i*SS+b;if(mat[q]>=0){cnt[mat[q]]=(cnt[mat[q]]||0)+1;gc[grp[q]]=(gc[grp[q]]||0)+1;c++;l+=lit[q];d+=dep[q];}}
  if(c<SS*SS*.45)continue;const m=+Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0];l/=c;d/=c;
  const tone=l>.93?4:l>.7?3:l>.45?2:1;px[j*size+i]=1+m*5+tone;dz[j*size+i]=d;gg[j*size+i]=+Object.entries(gc).sort((a,b)=>b[1]-a[1])[0][0];}
 // líneas interiores por salto de profundidad
 const o=px.slice();const th=3.2;
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){const q=j*size+i;if(!px[q])continue;const m=((px[q]-1)/5)|0;
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const r=(j+b)*size+i+a;if(i+a<0||j+b<0||i+a>=size||j+b>=size||!px[r])continue;if(dz[r]-dz[q]>th||(gg[r]!==gg[q]&&dz[r]-dz[q]>.9)){o[q]=1+m*5;break;}}}
 // contorno exterior
 const f=o.slice();for(let j=0;j<size;j++)for(let i=0;i<size;i++){const q=j*size+i;if(o[q])continue;for(const[a,b]of[[0,-1],[-1,0],[1,0],[0,1]]){const x=i+a,y=j+b;if(x<0||y<0||x>=size||y>=size)continue;const r=y*size+x;if(px[r]){f[q]=1+(((px[r]-1)/5)|0)*5;break;}}}
 // limpiar tonos huérfanos
 for(let j=1;j<size-1;j++)for(let i=1;i<size-1;i++){const q=j*size+i;if(!f[q]||f[q]!==o[q])continue;const n=[f[q-1],f[q+1],f[q-size],f[q+size]];if(!n.includes(f[q])){const a=n.filter(v=>v&&(v-1)%5>0);if(a.length>=3)f[q]=a.sort((x,y)=>a.filter(v=>v===y).length-a.filter(v=>v===x).length)[0];}}
 // ojos a píxel
 const EY={o:['k','k'],n:['.kk.','kwkk','kkkk','kkik','.kk.'],b:['.kkk.','kwwkk','kwkkk','kkkkk','kkkik','.kkk.'],s:['wk','kk','kk'],d:['kk','kk'],a:['kk..','kwkk','kikk','.kk.'],c:['k..k','.kk.'],t:['.k.','kwk','kkk','kik','.k.'],h:['kkkk','wwkk','iikk']};
 const vis=[];for(const e of M.eyes){const u=e.c[0]*right[0]+e.c[1]*right[1]+e.c[2]*right[2]-cx,v=e.c[0]*up[0]+e.c[1]*up[1]+e.c[2]*up[2],d=e.c[0]*fwd[0]+e.c[1]*fwd[1]+e.c[2]*fwd[2];
  const X=Math.round(u*scale+size/2-.5),Y=Math.round(size-5-v*scale-.5),q=Y*size+X;if(X<2||Y<2||X>size-3||Y>size-3||!px[q]||dz[q]-d>2.6)continue;vis.push([X,Y,e]);}
 for(const[X,Y,e]of vis){let S=EY[e.st]||EY.n;const w=S[0].length,flip=!!e.mir&&(e.st==='a'||e.st==='h');for(let b=0;b<S.length;b++)for(let a=0;a<w;a++){const ch=S[b][flip?w-1-a:a];if(ch==='.')continue;const x=X+a-(w>>1),y=Y+b-(S.length>>1);if(!px[y*size+x])continue;f[y*size+x]=ch==='k'?251:ch==='w'?252:253;}}
 return f;
}
export function hex(h){const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255];}
export function ramp(h){const[r,g,b]=hex(h);const mix=(c,t,k)=>c.map((v,i)=>Math.round(v+(t[i]-v)*k));const c=[r,g,b];const lum=(r*.3+g*.59+b*.11)/255;
 return[mix(c.map(v=>v*.34),[28,16,44],.45),mix(c.map(v=>v*.68),[60,30,90],.2),c,mix(c,[255,250,205],.32+.1*(1-lum)),mix(c,[255,255,240],.66)];}
export function png(w,h,rgba){const crcT=[...Array(256)].map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});const crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return(~c)>>>0;};
 const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(d.length);c.writeUInt32BE(crc(b));return Buffer.concat([l,b,c]);};
 const H=Buffer.alloc(13);H.writeUInt32BE(w);H.writeUInt32BE(h,4);H[8]=8;H[9]=6;const raw=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++)Buffer.from(rgba.buffer,rgba.byteOffset+y*w*4,w*4).copy(raw,y*(w*4+1)+1);
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',H),ch('IDAT',zlib.deflateSync(raw)),ch('IEND',Buffer.alloc(0))]);}
