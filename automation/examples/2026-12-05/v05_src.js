// QARSHI UYDAGI DERAZA — onam: qo'l silkitma; bola qo'l silkitdi; uy 10 yil bo'sh; endi bizning derazamizdan, ichkaridan
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1628',fogD:.012,amb:'#5a6494',sun:'#7a88b8',lamp:'#ffd890',lampPos:[0,8.5,0]},o));
const DAY=(T)=>E('day',{fog:'#cfe4f0',fogD:.008});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[0,8,-4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const PALE={...LK.boy,skin:'#cfd6dc',shirt:'#3a3a48',pants:'#2a2a34',hair:'#101010',eyeGlow:'#ff2020'};
function fWin(x,y,z,w,h,c='#e8e2d4'){B(x-w/2,y-h/2,z,.3,h,.3,c);B(x+w/2,y-h/2,z,.3,h,.3,c);B(x,y-h/2,z,w+.3,.3,.3,c);B(x,y+h/2-.3,z,w+.3,.3,.3,c);B(x,y-h/2,z,.15,h,.15,c)}
// bizning xona: deraza -z devorda (z=-11), qarshi uy z=-34 da
function myRoom(T,o={}){B(0,-.5,0,22,.5,22,'#7a5a3a');B(-11,0,0,.5,11,22,'#8fa2c0');B(11,0,0,.5,11,22,'#8fa2c0');B(0,11,0,22,.5,22,'#8a90a0');bulb(0,9.4,-4,1,'#ffe6b0');B(-6.5,0,-11,9,11,.6,'#9fb2d0');B(6.5,0,-11,9,11,.6,'#9fb2d0');B(0,0,-11,4,3.4,.6,'#9fb2d0');B(0,7.6,-11,4,3.4,.6,'#9fb2d0');fWin(0,5.5,-10.8,4,4.2);
 bed(7,-4,0,'#3d6fb6');carpet(-2,2,8,6,'#3a4a8a','#c8a04a');opp(T,o)}
function opp(T,o={}){B(0,-.5,-24,60,.5,30,'#3a3a40');B(0,0,-36,30,14,2,o.old?'#6a645a':'#a89a80');B(0,14,-36,32,.6,3,'#5a3a2a');
 B(0,4,-34.95,4,4,.1,o.lit?'#ffd27a':'#141824',o.lit?.9:0);fWin(0,6,-34.8,4,4.2,'#d8d0c0');B(-9,4,-34.95,3,3,.1,'#141824');fWin(-9,5.5,-34.8,3,3,'#d8d0c0');B(9,4,-34.95,3,3,.1,'#141824');fWin(9,5.5,-34.8,3,3,'#d8d0c0');
 if(o.old){for(const xx of[0,-9,9]){B(xx,4.4,-34.6,4.4,.35,.2,'#5a3a1a');B(xx,6.2,-34.6,4.4,.35,.2,'#5a3a1a')}}
 if(o.boy)C(PALE,{x:0,z:-34.2,y:1.4,yaw:0,scale:.65,face:o.bf||'calm',aR:o.wave?-2.8+sin(T*8)*.35:0},T);streetLamp(-12,-26,1)}
const S=[
 [{noSplit:1,cam:[[[-2,5.4,9],[0,3,-4],50],[[-1.4,5,7],[0,3.2,-4],44]],env:NB,draw:(T,u)=>{myRoom(T);C(ONA,{x:-3,z:-3,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:1.6,z:-2,yaw:-.4,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','DERAZAGA QO‘L SILKITMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[3,5,2],[0,4,-11],46],[[2.4,4.8,0],[0,4.4,-11],40]],env:NB,draw:(T,u)=>{myRoom(T);C(KID,{x:0,z:-8.6,yaw:PI,scale:.65,face:'calm'},T)},ov:(T,u)=>bigTxt('UXLAY OLMADIM...',230,'#ffffff',u,72),sfx:[[0,'whoosh'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[0,6,-9],[0,4.6,-34],40],[[0,5.6,-14],[0,4.6,-34],34]],env:NB,draw:(T,u)=>{myRoom(T,{lit:1,boy:1})},ov:(T,u)=>bigTxt('QARSHI DERAZADA BOLA',230,'#ffe14d',u,64),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[1.6,4.6,-4],[0,3.4,-8.6],44],[[1.2,4.4,-5],[0,3.4,-8.6],40]],env:NB,draw:(T,u)=>{myRoom(T,{lit:1,boy:1});C(KID,{x:0,z:-8.6,yaw:PI-.2,scale:.65,face:'scared'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[1.8,5.4,-4],[0,4.4,-34],40],[[1.4,5.2,-6],[0,4.4,-34],34]],env:NB,draw:(T,u)=>{myRoom(T,{lit:1,boy:1,wave:1});C(KID,{x:0,z:-8.6,yaw:PI,scale:.65,face:'calm',aR:u>.5?-2.8+sin(T*8)*.35:0},T)},ov:(T,u)=>bigTxt(u>.5?'MEN HAM SILKITDIM':'U QO‘L SILKITDI',230,'#ffffff',u>.5?(u-.5)*2:u,66),sfx:[[0,'whoosh'],[.5,'pop']]}],
 [{noSplit:1,cam:[[[0,5.6,-13],[0,4.4,-34],32],[[0,5.4,-18],[0,4.4,-34],26]],env:NB,draw:(T,u)=>myRoom(T,{lit:1,boy:u<.5,bf:'evil'}),ov:(T,u)=>bigTxt(u<.5?'U JILMAYDI...':'VA G‘OYIB BO‘LDI',230,u<.5?'#ffe14d':'#ff2a2a',u<.5?u:(u-.5)*2,66),flash:(u)=>Math.abs(u-.5)<.04?.4:0,sfx:[[0,'heart'],[.5,'stinger']]}],
 [{noSplit:1,cam:[[[2,5,6],[-1,3,-4],46],[[1.4,4.6,4.6],[-1,3.2,-4],40]],env:(T)=>E('warm',{fog:'#e8dcc8',fogD:.01,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]}),draw:(T,u)=>{kitchen({},T);C(ONA,{x:-2,z:-4,yaw:.4,scale:.9,face:'shock'},T);C(KID,{x:1.6,z:-2.6,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ONAMNING RANGI OQARDI',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.3,'thud']]}],
 [{noSplit:1,cam:[[[6,7,-12],[0,5,-35],44],[[4,6.4,-16],[0,5,-35],38]],env:DAY,draw:(T,u)=>{opp(T,{old:1});C(KID,{x:-3,z:-20,yaw:PI+.3,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('10 YILDAN BERI BO‘SH UY!',230,'#ff2a2a',u,62),sfx:[[0,'stinger'],[.3,'drone']]}],
 [{at:0,cam:[[[0,5.6,-30],[0,5,-11],44],[[0,5.4,-26],[0,5,-11],38]],env:NB,draw:(T,u)=>{myRoom(T,{lit:0});C(PALE,{x:.9,z:-9.4,y:2.6,yaw:PI,scale:.65,face:'evil',aR:-2.8+sin(T*8)*.35},T)},ov:(T,u)=>bigTxt('O‘SHA KECHA...',230,'#ffffff',u,70),sfx:[[0,'heart'],[.4,'heart']]},
  {at:.5,cam:[[[0,5,-15],[.9,5,-9.6],40],[[0,4.8,-13.5],[.9,5,-9.6],34]],env:RED,shake:.05,draw:(T,u)=>{myRoom(T);C(PALE,{x:.9,z:-9.4,y:2.6,yaw:PI,scale:.65,face:'evil',aR:-2.8+sin(T*8)*.35},T)},ov:(T,u)=>bigTxt('BIZNING DERAZADAN. ICHKARIDAN!',230,'#ff2a2a',u,52),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[0,5,-16],[.9,5,-9.6],40],[[0,5,-15.4],[.9,5,-9.6],38]],env:RED,draw:(T,u)=>{myRoom(T);C(PALE,{x:.9,z:-9.4,y:2.6,yaw:PI,scale:.65,face:'evil',aR:-2.8+sin(T*8)*.35},T)},ov:(T,u)=>ctaEnd(T,u,0,'Qo‘l silkitmoqchi bo‘lsangiz','Silkitmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[0,5,-15.4],[.9,5,-9.6],38],[[0,5,-15.1],[.9,5,-9.6],36]],env:RED,draw:(T,u)=>{myRoom(T);C(PALE,{x:.9,z:-9.4,y:2.6,yaw:PI,scale:.65,face:'evil',aR:-2.8+sin(T*8)*.35},T)},ov:(T,u)=>ctaEnd(T,u,1,'Qo‘l silkitmoqchi bo‘lsangiz','Silkitmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
