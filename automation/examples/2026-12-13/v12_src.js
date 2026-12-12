// PODYEZD ZINASI — opam: tunda zinani sanama; 13 o'rniga 14; ortiqcha zinadan oyog'imni ushladi; oyog'imda qora barmoq izlari
const NB=(T,o={})=>E('night',Object.assign({fog:'#141420',fogD:.014,amb:'#6a6a88',sun:'#8a8ab0',lamp:'#fff0c0',lampPos:[0,9,0]},o));
const DARK=(T)=>E('night',{fog:'#0c0c16',fogD:.02,amb:'#4a4a68',sun:'#5a5a80',lamp:'#6a6a90',lampPos:[0,12,-8]});
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.014,amb:'#a85058',sun:'#c05058',lampPos:[0,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#e0dcd0',fogD:.008,amb:'#c8c4b8',sun:'#fff4e0'});
const KIDP={...KID,shirt:'#2f7de1'};const OPA={...LK.girl,shirt:'#3aa66a',dress:'#2a8a5a'};
const N=14,H=.62,D=1;// zina: z=-i*D, y=i*H
function stairs(T,o={}){B(0,-.5,4,10,.5,10,'#6a6a72');B(-4.2,0,-6,.4,16,26,'#8a9a8a');B(4.2,0,-6,.4,16,26,'#7a8a7a');
 const n=o.n||13;for(let i=0;i<n;i++){const ex=(i==n-1&&n==14);B(0,0,-i*D,7.6,(i+1)*H,D,ex?'#3a2a2a':(i%2?'#6a6a78':'#7a7a88'),ex&&o.glow?.6:0);if(o.lab&&i<n)projTxt([2.8,(i+1)*H+.3,-i*D+.3],String(i+1),34,ex?'#ff2a2a':'#ffe14d',6)}
 B(0,n*H,-n*D-3,7.6,.3,6,'#9a9aa2');door(-2,-n*D-5.6,0,0,'#6b3f26');projTxt([-2,n*H+7.4,-n*D-5.4],'4',60,'#ffffff',8);
 const on=o.light===undefined?1:o.light;B(0,12,-4,1.2,.3,1.2,on?'#fff2c0':'#333',on?1.6:0);B(4,1,-2,.2,1.4,.6,'#2a2a2a');
 if(o.hand){const k=o.hand;for(const sx of[-.3,.3])BM(chain(M.T(.8+sx,(n-1)*H+.1,-(n-1)*D+.5),M.RX(-.3)),.22,.22,.9*k,'#0a0a0a');BM(chain(M.T(.8,(n-1)*H+.1,-(n-1)*D+.2)),1,.3,.5*k,'#0a0a0a')}}
function kidAt(T,i,f,o={}){const w=o.walk?walk(T,5,.4):{y:0};C(KIDP,{x:.8,z:-i*D,yaw:o.yaw===undefined?PI:o.yaw,scale:.62,face:f,aL:o.aL||0,aR:o.aR||0,...w,y:(i+1)*H+w.y},T)}
const S=[
 [{noSplit:1,cam:[[[1,4.6,10],[0,3.2,-1],46],[[.8,4.4,8.8],[0,3.2,-1],42]],env:NB,draw:(T,u)=>{stairs(T,{lab:1});C(KIDP,{x:1.2,z:2,yaw:-.3,scale:.62,face:'happy'},T);C(OPA,{x:-1.6,z:2.4,yaw:.4,scale:.8,face:'angry',aR:-2.2},T)},ov:(T,u)=>{hookTitle(['OPAM AYTDI:','TUNDA ZINANI SANAMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[3,4,6],[0,5,-8],48],[[3,6,5],[0,6,-8],46]],env:NB,draw:(T,u)=>{stairs(T,{lab:u>.3})},ov:(T,u)=>{bigTxt('4-QAVAT. HAR QAVATDA 13 ZINA',230,'#ffffff',u,50)},sfx:[[0,'whoosh'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[1.6,6.4,-7],[.6,2.4,-1.4],46],[[1.6,6.8,-7.6],[.6,3,-2.4],44]],env:DARK,draw:(T,u)=>{stairs(T,{light:0,lab:1});kidAt(T,Math.floor(u*4),'scared',{walk:1})},ov:(T,u)=>bigTxt('CHIROQ O‘CHDI...',230,'#ffe14d',u,62),sfx:[[0,'click'],[.3,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[1.6,9.4,-12],[.6,4.8,-6],46],[[1.6,9.6,-12.4],[.6,5,-6.6],44]],env:DARK,draw:(T,u)=>{stairs(T,{light:0,lab:1});kidAt(T,5+Math.floor(u*3),'scared',{walk:1})},ov:(T,u)=>subPill(T,u),sfx:[[0,'step'],[.5,'step']]}],
 [{noSplit:1,cam:[[[2,12.4,-17],[.6,8.4,-11.6],46],[[2,12.6,-17.4],[.6,8.8,-12.2],44]],env:DARK,draw:(T,u)=>{stairs(T,{n:14,light:0,lab:1});kidAt(T,10+Math.min(3,Math.floor(u*4)),'scared',{walk:1})},ov:(T,u)=>{const n=11+Math.min(3,Math.floor(u*4));bigTxt(String(n)+'...',260,n>13?'#ff2a2a':'#ffffff',u,120)},sfx:[[0,'step'],[.25,'step'],[.5,'step'],[.75,'stinger']]}],
 [{noSplit:1,cam:[[[2.6,12.6,-18.6],[.6,9.4,-13],44],[[2.2,12.4,-18],[.6,9.4,-13],40]],env:RED,shake:.015,draw:(T,u)=>{stairs(T,{n:14,light:0,lab:1,glow:1});kidAt(T,13,'shock')},ov:(T,u)=>bigTxt('BITTA ZINA ORTIQCHA!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.5:0,sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[3,11.2,-17.6],[.8,8.6,-12.6],42],[[2.6,10.8,-17],[.8,8.4,-12.6],38]],env:RED,shake:.03,draw:(T,u)=>{stairs(T,{n:14,light:0,glow:1,hand:ease(clamp(u*2,0,1))});kidAt(T,13,'shock',{aL:-2.4,aR:-2.4})},ov:(T,u)=>bigTxt('OYOG‘IMNI USHLAB OLDI!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[0,12,-6],[0,7,-13],44],[[0,12.4,-7],[0,7.4,-13],38]],env:RED,shake:.02,draw:(T,u)=>{stairs(T,{n:14,light:0,glow:1,hand:1});kidAt(T,13,'scared')},ov:(T,u)=>bigTxt('"SEN MENI BOSIB TURIBSAN!"',230,'#ff2a2a',u,54),sfx:[[0,'drone'],[.4,'heart']]}],
 [{at:0,cam:[[[3,4,6],[0,5,-8],48],[[3,6,5],[0,6,-8],46]],env:MORN,draw:(T,u)=>{stairs(T,{lab:1});kidAt(T,1,'scared',{yaw:0})},ov:(T,u)=>bigTxt('ERTALAB YANA 13 TA...',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[1.6,3.6,4.4],[.8,1,0],40],[[1.4,3.2,3.6],[.8,.8,0],34]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{stairs(T,{lab:0});C(KIDP,{x:.8,z:1,y:0,yaw:0,scale:.62,face:'shock'},T);for(const sx of[-.25,.15])for(let f=0;f<3;f++)B(.8+sx+f*.06,.5+f*.18,1.32,.05,.1,.04,'#0a0a0a')},ov:(T,u)=>bigTxt('OYOG‘IMDA QORA IZLAR!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[2.4,9.6,-9.6],[.8,8.4,-13],40],[[2.4,9.6,-9.8],[.8,8.4,-13],38]],env:RED,draw:(T,u)=>{stairs(T,{n:14,light:0,glow:1,hand:1})},ov:(T,u)=>ctaEnd(T,u,0,'Zinani sanamoqchi bo‘lsangiz','Sanamasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[2.4,9.6,-9.8],[.8,8.4,-13],38],[[2.4,9.6,-9.9],[.8,8.4,-13],37]],env:RED,draw:(T,u)=>{stairs(T,{n:14,light:0,glow:1,hand:1})},ov:(T,u)=>ctaEnd(T,u,1,'Zinani sanamoqchi bo‘lsangiz','Sanamasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
