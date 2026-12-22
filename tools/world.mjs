// Personajes y elementos del paisaje, esculpidos igual que las criaturas
import {Model,render,ramp,png} from './sdf.mjs';import fs from 'fs';
const dir=new URL('..',import.meta.url).pathname,G=(g,o={})=>({m:1,g,mg:g+20,...o});
// materiales: 0 piel 1 pelo 2 torso 3 piernas 4 zapato 5 accesorio 6 accesorio2
export function human(o,t=0,big=0){const x=new Model(),{hair='s',hat,skirt,bag,beard,build=1,cape,prop}=o;
 // proporciones: mapa = cabezón; combate = alto
 const L=big?17:5,TH=big?16:7,hr=big?6.6:6.6,W=(big?6:4.6)*build,y0=L+TH,hy=y0+(big?hr*1.12:hr*.72);const sw=t?(t===1?1:-1):0,st=big?0:3.4*sw;
 const foot=(s)=>[s*(big?3.6:2.6),0,s*st];
 for(const s of[1,-1]){const f=foot(s),lift=(!big&&s*sw<0)?1.2:0;x.C(3,[s*2.4*(big?1.2:1),L+1,0],[f[0],2.2+lift,f[2]],big?3:2.3,big?2.2:2,{g:s>0?5:6});x.E(4,[f[0],1.2+lift,f[2]+.8],[big?2.6:2.2,big?1.8:1.5,big?3.8:2.8],{g:s>0?5:6});}
 if(big)x.C(2,[0,L+1,0],[0,y0-3,0],W*.86,W,{g:1}).E(2,[0,y0-3.4,0],[W*1.2,3,W*.8],{g:1});else x.C(2,[0,L+1.4,0],[0,y0-1,0],W*.9,W*.72,{g:1});
 if(skirt)x.C(3,[0,L*(big?.5:.75),0],[0,L+3,0],W*(big?1.4:1.15),W*.8,{g:1});
 if(cape)x.C(5,[0,big?6:3,-4],[0,y0-2,-2],W*1.3,W*.9,{g:12});
 const ah=y0-(big?3:1.6);for(const s of[1,-1]){const d=big?[s*(W+5),ah-9,s>0?5:1]:[s*(W+1.2),L+2,-s*st*.9+1];const e=big?[s*(W+3.4),ah-5,-1]:null;const g=s>0?7:8;if(big&&s<0&&o.pose!=='rest'){x.path(o.sleeve??2,[[s*W,ah,0],[s*(W+5),ah-5,0],[s*(W+9),ah-1,5]],2.5,2,{g});x.E(0,[s*(W+10),ah+1,6],[2.2,2.4,2.2],{g});}else{x.path(o.sleeve??2,big?[[s*W,ah,0],e,d]:[[s*W*.8,ah,0],d],big?2.6:2,big?2:1.7,{g});x.E(0,[d[0],d[1]-1,d[2]],[big?2.2:1.8,big?2.4:1.8,big?2.2:1.8],{g});}}
 if(big)x.C(0,[0,y0-2,0],[0,hy-3,0],2.4,2.4,{g:3});
 x.E(0,[0,hy,0],[hr*(big?.86:1),hr*.94,hr*.92],{g:3});const Y=hy;
 if(hair!=='0'){x.E(1,[0,Y+hr*.3,-hr*.2],[hr*1.06,hr*.88,hr*1.02],{g:4});x.P(0,[0,Y-hr*.3,hr*1.05],[hr*.86,hr*.72,hr*.7],{on:1});}
 if(hair==='l'){x.C(1,[0,Y,-hr*.6],[0,Y-hr*1.5,-hr*.8],hr*.85,hr*.6,{g:4});x.C(1,[hr*.86,Y+1,0],[hr*.9,Y-hr*.9,0],1.7,1,G(4));}
 if(hair==='p'){x.path(1,[[0,Y+hr*.4,-hr*.9],[0,Y+hr*.2,-hr*1.7],[0,Y-hr*.8,-hr*1.8]],hr*.36,hr*.2,{g:4});x.E(5,[0,Y+hr*.4,-hr*1.1],[1.4,1.8,1.2],{g:9});}
 if(hair==='b')x.E(1,[0,Y+hr*1.05,-hr*.5],[hr*.45,hr*.42,hr*.45],{g:4});
 if(hair==='c')for(let i=0;i<9;i++){const A=i/9*6.283;x.E(1,[Math.sin(A)*hr*.85,Y+hr*.5+(i%2),Math.cos(A)*hr*.7-1.4],[hr*.4,hr*.4,hr*.4],{g:4});}
 if(hair==='k')for(const[a,b,c]of[[-.6,1.1,.3],[0,1.25,.4],[.6,1.1,.2],[-.9,.8,-.3],[.9,.8,-.3],[0,1.1,-.6]])x.C(1,[a*hr*.6,Y+hr*.5,c*hr],[a*hr*1.1,Y+b*hr,c*hr+1],hr*.36,.5,{g:4});
 if(beard)x.E(1,[0,Y-hr*.62,hr*.5],[hr*.72,hr*(beard>1?.9:.5),hr*.5],{g:4});
 if(hat==='cap'){x.E(5,[0,Y+hr*.5,-.4],[hr*1.1,hr*.74,hr*1.08],{g:9});x.E(5,[0,Y+hr*.34,hr*1.05],[hr*.74,.9,hr*.6],{g:9});}
 if(hat==='barretina'){x.E(5,[0,Y+hr*.62,0],[hr*1.02,hr*.7,hr],{g:9}).C(5,[0,Y+hr*.9,0],[hr*1.05,Y+hr*.9,-1],hr*.55,hr*.32,{g:9}).Y(6,[0,Y+hr*.42,0],hr*1.08,1.2,.6,{g:10});}
 if(hat==='straw'){x.Y(5,[0,Y+hr*.5,0],hr*1.6,.8,.5,{g:9}).E(5,[0,Y+hr*.65,0],[hr*.95,hr*.7,hr*.95],{g:9}).Y(6,[0,Y+hr*.64,0],hr*.98,.8,.3,{g:10});}
 if(hat==='top'){x.Y(5,[0,Y+hr*.6,0],hr*1.4,.7,.4,{g:9}).Y(5,[0,Y+hr*1.3,0],hr*.85,hr*.75,.6,{g:9}).Y(6,[0,Y+hr*.85,0],hr*.9,.9,.3,{g:10});}
 if(hat==='hood')x.E(5,[0,Y+hr*.16,-hr*.3],[hr*1.14,hr*1.08,hr*1.02],{g:9}),x.P(0,[0,Y-hr*.2,hr],[hr*.76,hr*.74,hr*.8],{on:5});
 if(hat==='helm'){x.E(5,[0,Y+hr*.4,-.4],[hr*1.12,hr*.86,hr*1.1],{g:9});for(let i=0;i<4;i++)x.E(6,[0,Y+hr*1.25-i*.6,hr*.5-i*hr*.4],[.9,2,1.6],{g:10});}
 if(hat==='horn'){x.C(5,[hr*.5,Y+hr*.7,0],[hr*.9,Y+hr*1.5,0],1.5,.4,G(9));}
 if(o.scarf)x.E(6,[0,y0+(big?-.6:0),.6],[W*(big?.74:.86),big?2:1.5,W*.8],{g:11}).C(6,[0,y0-1,W*.8],[big?2:1,y0-(big?6:3),W*.9],big?1.7:1.2,.5,{g:11});
 if(bag)x.B(5,[0,L+TH*.55,-W-1],[W*.8,TH*.42,2],1.2,{g:12});
 if(big&&prop==='staff')x.C(6,[W+5.4,0,6],[W+5.4,46,6],.9,.9,{g:13}).E(6,[W+5.4,47,6],[2,2,2],{g:13});
 if(big&&prop==='rose')x.E(5,[-(W+10),ah+9,6],[2.6,2.6,2.6],{g:13}).C(6,[-(W+10),ah,6],[-(W+10),ah+7,6],.6,.6,{g:13});
 if(big&&prop==='guitar')x.E(5,[0,L+6,8],[6,5,2],{g:13,r:[0,0,30]}).C(6,[4,L+9,8],[14,L+16,8],1.1,1,{g:13});
 if(prop==='apron')x.P(5,[0,L+2,6],[W*.8,TH*.7,5],{on:[2,3]});
 if(big)x.eye([2.6,Y-.2,hr*.88],o.eye||'n');else x.eye([2.5,Y-hr*.18,hr*.92],'o');
 return x;}
const sk=['#f0c8a0','#d8a070','#a86c48'],P=(...p)=>p;
export const CH={
 nora:{o:{hair:'p',scarf:1,bag:1},pal:P(sk[0],'#6a3428','#f0ece0','#3a5a8c','#c8463c','#e8a838','#d84838')},
 nil:{o:{hair:'k',scarf:1,bag:1},pal:P(sk[0],'#3a2c34','#3f7a68','#4a4858','#e8e0d0','#d87838','#e8b038')},
 mare:{o:{hair:'b',skirt:1},pal:P(sk[0],'#5a3028','#b85c78','#4a4468','#38303c','#fff0d0','#fffaf0')},
 avi:{o:{hair:'0',beard:1,hat:'barretina'},pal:P(sk[0],'#e8e4dc','#6a5a4c','#4c4a54','#302830','#c03038','#28202c')},
 prof:{o:{hair:'l',scarf:1},pal:P(sk[1],'#4a4a5a','#f2f0ea','#6a4c5c','#38303c','#4a7ab0','#4a8a6a')},
 veina:{o:{hair:'c',skirt:1,prop:'apron'},pal:P(sk[1],'#d8d0c8','#5a7ab8','#5a7ab8','#4a3a3a','#f2e8dc','#fffaf0')},
 xaval:{o:{hair:'s',hat:'cap'},pal:P(sk[1],'#30242c','#e0803c','#384a68','#f0ece4','#3a78b8','#fffaf0')},
 noia:{o:{hair:'l'},pal:P(sk[2],'#201820','#e8c048','#7a4a78','#f0e8e0','#d04858','#fffaf0')},
 pages:{o:{hair:'s',hat:'straw'},pal:P(sk[1],'#5a4434','#e8e0c8','#54688c','#5a3c2c','#e8c878','#a84038')},
 pesca:{o:{hair:'s',beard:1,hat:'cap'},pal:P(sk[1],'#c8c0b8','#e0c040','#3a5470','#2a2c38','#2c4a6a','#fffaf0')},
 obrer:{o:{hair:'s',hat:'helm'},pal:P(sk[1],'#3a2a28','#e88030','#4a5468','#2c2630','#f0d040','#f0d040')},
 corredor:{o:{hair:'k'},pal:P(sk[2],'#241c20','#48a8b8','#2c3040','#e86048','#fffaf0','#fffaf0')},
 senyora:{o:{hair:'b',skirt:1},pal:P(sk[0],'#b8a8a0','#7a3a58','#7a3a58','#3a2830','#e8c878','#fffaf0')},
 diable:{o:{hair:'0',hat:'hood',sleeve:5,eye:'a',prop:'staff'},pal:P(sk[1],'#201818','#a02838','#38202c','#201820','#c03038','#f0b040')},
 canal:{o:{hair:'s',hat:'cap',eye:'a'},pal:P(sk[0],'#202830','#3c4c68','#2a3448','#181c28','#56b0b8','#fffaf0')},
 canalb:{o:{hair:'l',eye:'a'},pal:P(sk[0],'#7a8898','#2c3c5c','#20283c','#181c28','#50b8c0','#fffaf0')},
 director:{o:{hair:'0',hat:'top',beard:1,eye:'a',build:1.25,cape:1,prop:'staff'},pal:P(sk[0],'#484450','#2a2c40','#22222e','#14141c','#1f2434','#4cc0c8')},
 monjo:{o:{hair:'0',beard:2,skirt:1},pal:P(sk[0],'#e8e4e0','#4a3a38','#4a3a38','#30242a','#c8a870','#fffaf0')},
 infermera:{o:{hair:'b',skirt:1,hat:0,prop:'apron'},pal:P(sk[1],'#38242c','#58a098','#58a098','#f0ece4','#fffaf0','#fffaf0')},
 botiguer:{o:{hair:'s',beard:.5,prop:'apron'},pal:P(sk[0],'#6a4830','#e8dcc4','#54483c','#30282c','#3c7a58','#fffaf0')},
 // cabezas de colla
 onada:{o:{hair:'l',skirt:1,scarf:1},pal:P(sk[1],'#2a5878','#e4f0f0','#3a88a8','#28405c','#fffaf0','#50b8c8')},
 amaia:{o:{hair:'l',skirt:1,eye:'a',prop:'guitar'},pal:P(sk[2],'#181420','#d03040','#d03040','#281c24','#c88848','#5a3424')},
 vol:{o:{hair:'k',scarf:1,eye:'a'},pal:P(sk[0],'#c8a060','#7a5438','#d8ccb0','#4a3028','#fffaf0','#f0ece0')},
 quim:{o:{hair:'s',beard:1,hat:'helm',build:1.25},pal:P(sk[1],'#5a4438','#6a8a78','#54483c','#30282c','#48c098','#f8f0a0')},
 casanoves:{o:{hair:'l',cape:1,prop:'staff'},pal:P(sk[0],'#e8e4e0','#a02c3c','#e8dcc0','#38242c','#2c3c70','#e8b838')},
 dot:{o:{hair:'s',beard:.5,hat:'straw',prop:'rose'},pal:P(sk[0],'#b8b0a8','#5a8a58','#6a5a4c','#4a342c','#d83858','#4a8a48')},
 vella:{o:{hair:'b',skirt:1,scarf:1,prop:'staff',eye:'c'},pal:P(sk[0],'#d8d4d0','#4a3858','#38304c','#241c2c','#302438','#8a5c3c')},
 mestra:{o:{hair:'c',cape:1,skirt:1,eye:'a'},pal:P(sk[1],'#7a2838','#f0e4cc','#38284c','#281c30','#8a2848','#e8b848')},
 // los cuatro vientos y la campeona
 tramuntana:{o:{hair:'k',cape:1,scarf:1,eye:'a'},pal:P(sk[0],'#e4ecf4','#5870a0','#38446c','#242c48','#a8c8e0','#f0f4f8')},
 llevant:{o:{hair:'p',skirt:1,scarf:1},pal:P(sk[2],'#241c28','#f0a050','#c85838','#5a2c30','#f8d070','#f8e8c0')},
 garbi:{o:{hair:'0',hat:'straw',build:1.2,beard:1},pal:P(sk[1],'#6a4c38','#d8b070','#8a5a44','#4a3028','#e8d090','#c84838')},
 ponent:{o:{hair:'l',hat:'hood',cape:1,eye:'c'},pal:P(sk[0],'#483858','#6a3c70','#3c2850','#201830','#4c3064','#e88068')},
 serra:{o:{hair:'l',cape:1,scarf:1,prop:'staff',eye:'a'},pal:P(sk[1],'#e8b850','#f4ecd8','#7a6a78','#4c3a40','#b89078','#f0c048')},
};
const T=(f)=>({f});const M=()=>new Model();
export const PR={
 encina:{pal:['#4f8a48','#7a5a40'],size:48,f(){const x=M();x.C(1,[0,0,0],[0,14,0],3.4,3);for(const[X,Y,Z,r]of[[0,28,0,13],[-10,22,2,9.5],[10,22,2,9.5],[0,20,8,10],[-6,33,-2,9],[7,32,-1,9],[0,24,-8,10]])x.E(0,[X,Y,Z],[r,r*.86,r],{g:1,k:.8});return x;}},
 pi:{pal:['#3f7a50','#8a5840'],size:48,f(){const x=M();x.path(1,[[0,0,0],[1,14,0],[0,26,0]],2.8,2);for(const[X,Y,Z,r]of[[0,34,0,12],[-11,31,1,8],[11,32,0,8],[-4,30,8,8],[6,30,8,7.6],[0,39,-2,8]])x.E(0,[X,Y,Z],[r,r*.55,r],{g:1,k:.8});return x;}},
 xop:{pal:['#7aa84a','#8a7058'],size:56,f(){const x=M();x.C(1,[0,0,0],[0,12,0],2.4,2);for(let i=0;i<6;i++)x.E(0,[(i%2?2:-2),14+i*6.4,i%2?1:-1],[9-Math.abs(i-2)*1.3,6.4,8.6-Math.abs(i-2)*1.2],{g:1,k:.8});return x;}},
 platan:{pal:['#88b048','#c8bca0','#9a8a78'],size:56,f(){const x=M();x.C(1,[0,0,0],[0,20,0],3.2,2.6);x.P(2,[1,6,3],[2,2,3],{on:1});x.P(2,[-1,12,3],[2,2,3],{on:1});for(const[X,Y,Z,r]of[[0,36,0,13],[-12,30,2,10],[12,31,2,10],[-2,27,9,10],[7,40,-2,9],[-8,40,-1,9],[4,28,9,9]])x.E(0,[X,Y,Z],[r,r*.8,r],{g:1,k:.7});return x;}},
 palma:{pal:['#5fa050','#9a7850','#e0a040'],size:56,f(){const x=M();x.path(1,[[0,0,0],[2,16,0],[0,34,0]],2.8,2);for(let i=0;i<10;i++){const A=i/10*6.283+.2;x.path(0,[[0,35,0],[Math.sin(A)*9,40,Math.cos(A)*9],[Math.sin(A)*18,31,Math.cos(A)*18]],2.2,.8,{g:1+i%3,k:.5});}x.E(2,[2,33,4],[2.4,2.6,2],{g:9});return x;}},
 olivera:{pal:['#98a878','#80705c'],size:40,f(){const x=M();x.path(1,[[0,0,0],[-2,8,0],[2,14,0]],4,2.4);x.C(1,[-2,7,0],[-7,15,0],2.4,1.6);for(const[X,Y,Z,r]of[[0,24,0,9],[-9,20,1,7],[9,20,1,7],[0,18,6,7]])x.E(0,[X,Y,Z],[r,r*.8,r],{g:1,k:.7});return x;}},
 roser:{pal:['#4f8a48','#d84060','#f0a0b0'],size:24,f(){const x=M();for(const[X,Y,Z,r]of[[0,6,0,7],[-5,4,1,5],[5,4,1,5]])x.E(0,[X,Y,Z],[r,r*.9,r*.8],{g:1,k:.7});for(const[X,Y,Z]of[[-4,10,4],[4,8,5],[0,5,7],[1,12,1],[-7,5,4],[7,4,4]])x.E(1,[X,Y,Z],[2.2,2.2,2],{g:2,k:0}).P(2,[X-.6,Y+1,Z+1],[1,1,2],{on:1});return x;}},
 canya:{pal:['#a8b058','#8a6844'],size:32,f(){const x=M();for(const[X,H,Z]of[[-6,18,0],[-3,24,2],[1,21,-1],[4,26,1],[7,17,2]]){x.C(0,[X,0,Z],[X*1.2,H,Z],.9,.6,{g:1,k:0});x.C(1,[X*1.2,H,Z],[X*1.25,H+4,Z],1.4,1.2,{g:2,k:0});}return x;}},
 roca:{pal:['#a89a90'],size:24,f(){const x=M();x.E(0,[0,5,0],[9,7,7]).E(0,[-4,4,3],[5,5,5]);return x;}},
 agulla:{pal:['#cdb09a','#6f9458'],size:80,f(){const x=M();for(const[X,H,Z,r]of[[0,54,0,9],[-11,42,2,8],[11,45,1,8.4],[-5,34,8,8],[7,30,9,8]])x.C(0,[X*1.05,0,Z],[X,H,Z],r*1.1,r*.72,{g:1,k:1});for(const p of[[-14,26,9],[12,18,14],[2,12,17]])x.P(1,p,[5,2.4,5]);return x;}},
 agullab:{pal:['#c4a692','#6f9458'],size:56,f(){const x=M();for(const[X,H,Z,r]of[[-5,34,0,8.4],[7,28,2,8],[0,18,8,8]])x.C(0,[X,0,Z],[X,H,Z],r*1.1,r*.74,{g:1,k:1});x.P(1,[2,10,16],[6,2.4,4]);return x;}},
 estalag:{pal:['#8a7a88','#c8b8b8'],size:32,f(){const x=M();x.C(0,[0,0,0],[0,20,0],6,.8).C(0,[6,0,3],[7,11,3],4,.6).C(0,[-6,0,2],[-7,9,2],3.6,.6);x.P(1,[0,20,2],[4,7,6]);return x;}},
 vidre:{pal:['#3cc89c','#d8fff0','#7a8478'],size:24,f(){const x=M();x.E(2,[0,2,0],[8,3,6]);for(const[X,H,Z]of[[0,14,0],[-5,9,2],[5,10,1]])x.C(0,[X*.6,2,Z],[X,H,Z],2.6,.6,{g:1,k:0});x.P(1,[-1,8,3],[1.2,4,2],{on:0});return x;}},
 font:{pal:['#b8b0a8','#58b0d0','#8a8288'],size:40,f(){const x=M();x.Y(0,[0,3,0],14,3.4,1).Y(1,[0,6.4,0],12,.6,.2,{g:1,k:0}).C(0,[0,4,0],[0,17,0],3,2.4,{g:2}).Y(0,[0,17,0],6,1.4,.6,{g:2}).E(2,[0,20,0],[2.6,3.4,2.6],{g:3});for(let i=0;i<6;i++){const A=i/6*6.283;x.path(1,[[Math.sin(A)*5,18,Math.cos(A)*5],[Math.sin(A)*8,14,Math.cos(A)*8],[Math.sin(A)*9,7,Math.cos(A)*9]],.8,.7,{g:4,k:0});}return x;}},
 barca:{pal:['#c84838','#e8dcc0','#7a5440'],size:40,f(){const x=M();x.E(0,[0,4,0],[17,6,7]).P(2,[0,9,0],[14,4,5]).P(1,[0,6.4,0],[20,1,9]).C(2,[0,6,0],[0,24,0],1,.8,{g:2});x.C(1,[1,22,0],[11,9,0],.5,.5,{g:3});return x;}},
 capsa:{pal:['#c8965c','#8a5c3c','#f0e0c0'],size:20,f(){const x=M();x.B(0,[0,4.4,0],[6.4,4.4,5],1).P(1,[0,8,0],[1.4,9,9]).B(2,[0,8.6,0],[1.8,1,1.8],.6,{g:1,k:0});return x;}},
};
