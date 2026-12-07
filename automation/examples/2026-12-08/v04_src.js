// TAJRIBA: SEN NIMA QILASAN — tunda mashinada orqa o'rindiqdan nafas; 1 to'xtaysan 2 qaraysan 3 chiroqli shoxobchagacha haydaysan; javob 3
const NB=(T,o={})=>E('night',Object.assign({fog:'#0c1426',fogD:.012,amb:'#6a7aa8',sun:'#8a9ac8',lamp:'#cfe0ff',lampPos:[0,8,2]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.014,amb:'#a85058',sun:'#c05058',lampPos:[0,8,0],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const LIT=(T)=>E('night',{fog:'#141a30',fogD:.01,amb:'#9aa8d0',sun:'#c8d0f0',lamp:'#fff2c0',lampPos:[0,8,10]});
const DRV2={...LK.man,shirt:'#c8602a'};const TWIN={...DRV2,skin:'#b8c0c8',eyeGlow:'#ff2020'};const SHD={...LK.man,shirt:'#0c0c10',pants:'#0c0c10',skin:'#15151c',hair:'#050505',eyeGlow:'#ff2020'};
const L3=['1. TO‘XTAYSAN','2. ORQAGA QARAYSAN','3. CHIROQQACHA HAYDAYSAN'];
function inCar(T,o={}){desert(T,o.stop?0:1);cabin(T);C(DRV2,{x:-1.2,z:1.4,y:2.5,yaw:0,sit:1,scale:.8,face:o.face||'calm',aL:-1.3,aR:-1.3},T);if(o.sh)C(o.sh,{x:1.1,z:-2.8,y:2.5,yaw:0,sit:1,scale:.8,face:o.shf||'glow'},T)}
const S=[
 [{noSplit:1,cam:[[[7,10,8],[0,2.6,-.6],50],[[6.2,9.4,7],[0,2.6,-.6],46]],env:(T)=>NB(T),draw:(T,u)=>{inCar(T,{face:'scared',sh:SHD})},ov:(T,u)=>{hookTitle(['ORQADAN NAFAS...','SEN NIMA QILASAN?'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[9,6,14],[0,2,0],46],[[7.6,5.4,12],[0,2,0],42]],env:(T)=>NB(T),draw:(T,u)=>{desert(T);car(0,0,0,'#2a4a8a',1,0)},ov:(T,u)=>bigTxt('TUN. CHO‘L YO‘LI. YOLG‘IZSAN',230,'#ffffff',u,56),sfx:[[0,'whoosh'],[.2,'engine']]}],
 [{at:0,cam:[[[3,7.6,8],[-.6,3.4,1],46],[[2.4,7,6.6],[-.6,3.4,1],40]],env:(T)=>NB(T),draw:(T,u)=>{inCar(T,{face:'scared'})},ov:(T,u)=>bigTxt('ORQADAN KIMDIR NAFAS OLDI',230,'#ffe14d',u,56),sfx:[[0,'whoosh'],[.3,'drone']]},
  {at:.5,cam:[[[-7,8,3],[0,3.2,-1.4],46],[[-6.4,7.6,2.4],[0,3.2,-1.4],40]],env:(T)=>NB(T),draw:(T,u)=>{inCar(T,{face:'scared'})},ov:(T,u)=>bigTxt('KO‘ZGUDA HECH KIM YO‘Q!',230,'#ff2a2a',u,62),sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[7,10,8],[0,2.6,-.6],48],[[6.6,9.6,7.4],[0,2.6,-.6],44]],env:(T)=>RED(T),draw:(T,u)=>{inCar(T,{face:'scared',sh:SHD})},ov:(T,u)=>{fitTxt('SEN NIMA QILASAN?',W2/2,200,60,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:[[[6.6,9.6,7.4],[0,2.6,-.6],44],[[6.2,9.2,6.8],[0,2.6,-.6],40]],env:(T)=>RED(T),draw:(T,u)=>{inCar(T,{face:'scared',sh:SHD})},ov:(T,u)=>{qOpts(T,1,L3,-1);bigTxt('IZOHGA RAQAM YOZ! 👇',200,'#ffe14d',u,58)},sfx:[[0,'ding']]}],
 [{noSplit:1,cam:[[[6.2,9.2,6.8],[0,2.6,-.6],40],[[5.6,8.8,6],[0,2.6,-.6],36]],env:(T)=>RED(T),draw:(T,u)=>{inCar(T,{face:'scared',sh:SHD})},ov:(T,u)=>countRing(u,330),sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[12,6,10],[0,2,0],46],[[10,5.6,8.6],[0,2,0],42]],env:(T)=>RED(T),draw:(T,u)=>{desert(T,0);car(0,0,0,'#2a4a8a',0,0);for(const sx of[-1.95,1.95])B(sx,2.2,-.5,.1,.4,.4,'#ff2020',2)},ov:(T,u)=>{qOpts(T,1,L3,0);bigTxt('ESHIKLAR O‘ZI QULFLANADI!',170,'#ff2a2a',u,56)},flash:(u)=>u<.06?.5:0,sfx:[[0,'click'],[.1,'stinger']]}],
 [{noSplit:1,cam:[[[3,9.6,8],[.8,3.4,-2.4],42],[[2.6,9,6.8],[.8,3.6,-2.4],36]],env:(T)=>RED(T),shake:.03,draw:(T,u)=>{desert(T);cabin(T);C(DRV2,{x:-1.2,z:1.4,y:2.5,yaw:PI-.5,sit:1,scale:.8,face:'shock'},T);C(TWIN,{x:.2,z:-.4,y:2.2,yaw:0,scale:.8,lean:.35,face:'smirk'},T)},ov:(T,u)=>{qOpts(T,1,L3,1);bigTxt('U SENING YUZINGDA JILMAYADI',170,'#ff2a2a',u,52)},flash:(u)=>u<.06?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[12,4.4,22],[0,3,5],46],[[10,4.2,19],[0,3,5],42]],env:LIT,draw:(T,u)=>{desert(T,0);station(0,6,1);car(-.6,lerp(-8,5,ease(u)),0,'#2a4a8a',1,0)},ov:(T,u)=>{qOpts(T,1,L3,2,1);bigTxt('TO‘G‘RI JAVOB: 3!',170,'#22c55e',u,70)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[10,4.2,19],[0,3,5],42],[[9.4,4.2,18],[0,3,5],40]],env:LIT,draw:(T,u)=>{desert(T,0);station(0,6,1);car(-.6,5,0,'#2a4a8a',1,0);C(DRV2,{x:-5.6,z:10,yaw:.8,scale:.8,face:'happy'},T)},ov:(T,u)=>qAsk(T,u,'RAQAMINGNI IZOHGA YOZ! 👇'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[9.4,4.2,18],[0,3,5],40],[[9.2,4.2,17.6],[0,3,5],39]],env:LIT,draw:(T,u)=>{desert(T,0);station(0,6,1);car(-.6,5,0,'#2a4a8a',1,0);C(DRV2,{x:-5.6,z:10,yaw:.8,scale:.8,face:'happy'},T)},ov:(T,u)=>qEnd(T,u,'HAR KUNI YANGI SAVOL'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
