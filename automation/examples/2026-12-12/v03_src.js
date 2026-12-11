// QORBOBO — dadam: Yangi yil kechasi Qorboboga eshik ochma; qop qimirlaydi; derazadan jilmaydi; qorda echki tuyog'i izi
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1630',fogD:.012,amb:'#5a6a98',sun:'#8a9ac8',lamp:'#ffe0a0',lampPos:[0,8,2]},o));
const SN=(T,o={})=>E('night',Object.assign({fog:'#1a2440',fogD:.014,amb:'#7a8ab8',sun:'#a8b8e0',lamp:'#ffe0a0',lampPos:[3,7,-1]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[3,8,0],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#e8eef6',fogD:.008,amb:'#c8d0e0',sun:'#fff4e0'});
const SANTA={skin:'#f0c8a0',shirt:'#c81e1e',coat:'#c81e1e',pants:'#c81e1e',shoes:'#1a1a1a',belt:'#1a1a1a',hat:'hood',hatCol:'#c81e1e',beard:'#f4f4f4'};
const SANTAE={...SANTA,eyeGlow:'#ff3030'};
const KIDP={...KID,shirt:'#2f7de1'};
function archa(x,z,T){B(x,0,z,.6,1.2,.6,'#5a3a20');for(let i=0;i<4;i++){const s=4-i*.9;B(x,1+i*1.4,z,s,1.5,s,'#1f6a32')}B(x,6.6,z,.6,.6,.6,'#ffd23a',1.6);
 for(let i=0;i<14;i++){const a=i*2.4,r=1.9-(i%4)*.42,y=1.6+(i%4)*1.4;const on=(Math.floor(T*3)+i)%3!==0;B(x+Math.cos(a)*r,y,z+Math.sin(a)*r,.3,.3,.3,['#ff3a3a','#3aa0ff','#ffe03a','#3aff7a'][i%4],on?1.6:.1)}}
function inside(T,o={}){livingRoom({night:1,table:false,door:o.door||0},T);archa(-6,-6,T);for(let i=0;i<3;i++)B(-3.6+i*1.4,0,-5,1,1,1,['#e84a4a','#3a6ac4','#f2c230'][i])}
function sack(x,z,T,mv){BM(chain(M.T(x,1.3,z),M.RZ(sin(T*11)*.16*mv),M.RX(sin(T*7)*.1*mv)),1.7,2.4,1.5,'#8a6a3a');BM(chain(M.T(x,2.7,z)),.6,.5,.6,'#6a4a2a')}
function outside(T,o={}){snowField();B(0,0,-4,18,7.5,.6,'#c9b48e');B(0,7.5,-3.6,19,.5,1.6,'#5a3a2a');door(3,-3.6,0,0,'#6b3f26');win(-4,3.8,-3.6,0,3,2.6,'#ffd27a',.9);bulb(3,7,-3,1);
 if(o.santa!==false)C(o.ev?SANTAE:SANTA,{x:o.sx===undefined?3:o.sx,z:o.sz===undefined?1.6:o.sz,yaw:o.yaw===undefined?PI:o.yaw,headYaw:o.hy||0,scale:.9,face:o.f||'happy',aR:o.aR||0},T);
 if(o.sack)sack((o.sx===undefined?3:o.sx)+1.8,o.sz===undefined?1.6:o.sz,T,o.mv||0)}
function hooves(x0,z0,x1,z1){for(let i=0;i<10;i++){const u=i/9,x=lerp(x0,x1,u)+(i%2?.5:-.5),z=lerp(z0,z1,u);B(x-.2,0,z,.3,.05,.6,'#3a2a1a');B(x+.2,0,z,.3,.05,.6,'#3a2a1a')}}
function peep(){const g=ctx.createRadialGradient(W2/2,700,220,W2/2,700,620);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.92)');ctx.fillStyle=g;ctx.fillRect(0,0,W2,2000)}
const PC=[[[3,4.6,-3],[3,3.8,4],44],[[3,4.5,-2.6],[3,3.9,4],38]];
const S=[
 [{noSplit:1,cam:[[[2,6,13],[-1,3,-2],50],[[1.6,5.6,11.4],[-1,3,-2],46]],env:(T)=>NB(T),draw:(T,u)=>{inside(T);C(DADA,{x:-1.6,z:1,yaw:.4,scale:.85,face:'angry',aR:-2.2},T);C(KIDP,{x:3,z:2.6,yaw:-.5,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['DADAM AYTARDI:','QORBOBOGA ESHIK OCHMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[2,5,4],[-6,3.4,-6],44],[[1,4.6,2.6],[-6,3.4,-6],38]],env:(T)=>NB(T),draw:(T,u)=>{inside(T);C(KIDP,{x:-3,z:-3.2,yaw:-2.2,scale:.65,face:'happy',aR:-2.4+sin(T*4)*.3},T)},ov:(T,u)=>bigTxt('YANGI YIL KECHASI 🎄',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'bell']]}],
 [{noSplit:1,cam:[[[-2,5.4,6],[12.6,3.6,4],44],[[-1,5,5.4],[12.6,3.6,4],38]],env:(T)=>NB(T),shake:.015,draw:(T,u)=>{inside(T,{door:u>.2?abs(sin(T*20))*.015:0});C(KIDP,{x:2,z:1,yaw:PI/2,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('TAQ! TAQ! TAQ!',230,'#ff2a2a',u,70),sfx:[[0,'knock'],[.25,'knock'],[.5,'knock']]}],
 [{noSplit:1,cam:[[[-2,5,8],[10,3,3],46],[[-1,4.6,7],[10,3,3],40]],env:(T)=>NB(T),draw:(T,u)=>{inside(T);C(KIDP,{x:lerp(2,8.6,u),z:3,yaw:PI/2,scale:.65,face:'scared',...walk(T,5,.4)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'step'],[.4,'heart']]}],
 [{noSplit:1,cam:PC,env:(T)=>SN(T),draw:(T,u)=>{outside(T,{sack:1,sz:5.2})},ov:(T,u)=>{peep();bigTxt('QIZIL KIYIMLI QORBOBO',230,'#ffe14d',u,58)},sfx:[[0,'bell'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[3.2,4.6,-3],[3.8,3.6,4.2],42],[[3.2,4.5,-2.6],[3.8,3.6,4.2],36]],env:(T)=>SN(T),draw:(T,u)=>{outside(T,{sack:1,sz:4.2,f:'smirk',aR:-1.6})},ov:(T,u)=>{peep();bigTxt('U ISMIMNI AYTDI...',230,'#ffffff',u,62)},sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[4.4,3.6,-2.4],[4.8,1.6,1.6],38],[[4.4,3.2,-2.2],[4.8,1.4,1.6],30]],env:(T)=>RED(T),shake:.025,draw:(T,u)=>{outside(T,{sack:1,mv:1,f:'evil',ev:1})},ov:(T,u)=>{peep();bigTxt('QOP QIMIRLADI!',230,'#ff2a2a',u,68)},flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.2,'thud'],[.5,'thud']]}],
 [{at:0,cam:[[[2,5,9],[11,3.4,4],44],[[2.6,4.8,8],[11,3.4,4],40]],env:(T)=>NB(T),draw:(T,u)=>{inside(T);C(KIDP,{x:9,z:4,yaw:-PI/2-.6,scale:.65,face:'scared',aL:-1.2,aR:-1.2},T)},ov:(T,u)=>bigTxt('ESHIKNI OCHMADIM!',230,'#ffffff',u,62),sfx:[[0,'heart']]},
  {at:.45,cam:[[[-7,4.6,8],[-4,4,-3],42],[[-6.4,4.4,6.6],[-4,4,-3],36]],env:(T)=>RED(T,{lampPos:[-4,8,4]}),shake:.02,draw:(T,u)=>{outside(T,{sx:-4,sz:-2.2,yaw:PI,hy:PI*.85,f:'evil',ev:1})},ov:(T,u)=>bigTxt('DERAZADAN JILMAYDI!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:[[[6,6,12],[2,1,0],46],[[5,5.4,10],[2,1,0],40]],env:MORN,draw:(T,u)=>{outside(T,{santa:false});hooves(3,-2.6,6,14);C(DADA,{x:.6,z:3.4,yaw:.5,scale:.85,face:'shock'},T);C(KIDP,{x:-1.4,z:4.4,yaw:.4,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB QOR USTIDA...',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[1,5,2],[4.6,0,8],46],[[1.4,4.6,3],[4.8,0,9],40]],env:(T)=>RED(T,{lampPos:[4,8,8]}),shake:.02,draw:(T,u)=>{outside(T,{santa:false});hooves(3,-2.6,6,14)},ov:(T,u)=>bigTxt('ECHKINING TUYOG‘I!',230,'#ff2a2a',u,64),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[6,4.6,9],[3,3.6,1.6],44],[[5.6,4.4,8],[3,3.6,1.6],40]],env:(T)=>RED(T),draw:(T,u)=>{outside(T,{sack:1,mv:1,yaw:0,f:'evil',ev:1})},ov:(T,u)=>ctaEnd(T,u,0,'Eshik ochmoqchi bo‘lsangiz','Ochmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[5.6,4.4,8],[3,3.6,1.6],40],[[5.5,4.4,7.9],[3,3.6,1.6],39]],env:(T)=>RED(T),draw:(T,u)=>{outside(T,{sack:1,mv:1,yaw:0,f:'evil',ev:1})},ov:(T,u)=>ctaEnd(T,u,1,'Eshik ochmoqchi bo‘lsangiz','Ochmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
