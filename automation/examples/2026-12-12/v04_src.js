// TAJRIBA: QO'RQINCHLI DETALNI TOP — buvimning yotoqxonasida 1 ta qo'rqinchli narsa; javob: karavot ostida 2 ta yonib turgan ko'z
const DIM=(T)=>E('warm',{fog:'#2a2438',fogD:.006,amb:'#8a84a0',sun:'#d8d0f0',lamp:'#ffe0a8',lampPos:[0,9,2]});
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[4,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
function rm(T,o={}){bedroom({night:1},T);B(-5,0,-8.6,3.4,7.4,2,'#7a5232');B(-5,0,-7.58,.08,7.2,.06,'#3a2010');B(-4.6,3.6,-7.55,.2,.6,.1,'#e8c040');win(.4,5.8,-10.6,0,3.4,3,'#1a2850',.5);clock(7.8,-9.4,0,T);
 B(4,.05,-2.46,3.7,.8,.04,'#050507');const bl=o.blink?((T*1.3)%1<.12?0:1):1;for(const sx of[-.45,.45])B(4+sx,.38,-2.44,.36,.2,.04,'#ffe23a',bl*(o.bright?2.2:1.1))}
function tags(L,u){const P=[[4,3.2,-4],[-5,8.2,-8.6],[.4,8.4,-10.4],[7.8,9,-9]];P.forEach((p,i)=>{if(u>i*.25)projTxt(p,L[i],46,'#ffe14d',8)})}
const CAM=[[[.6,7.8,12.6],[.6,3.6,-5],54],[[.6,7.4,11.6],[.6,3.6,-5],52]];
const L3=['1. DERAZA','2. SOAT','3. KARAVOT'];
const S=[
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{hookTitle(['1 TA QO‘RQINCHLI NARSA.','TOPA OLASANMI? 👀'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-4,7,11],[0,3.4,-5],50],[[3,7,11],[0,3.4,-5],50]],env:DIM,draw:(T,u)=>{rm(T);C(BUVI,{x:-2,z:2,yaw:.3,scale:.85,face:'happy',aR:-2.2},T)},ov:(T,u)=>bigTxt('BUVIMNING YOTOQXONASI',230,'#ffffff',u,56),sfx:[[0,'whoosh'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{tags(['KARAVOT','SHKAF','DERAZA','SOAT'],u*1.3);bigTxt('HAMMASIGA QARA!',230,'#ffffff',u,60)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop'],[.75,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{countRing(clamp(u*1.4+.4,0,1),330)},sfx:[[0,'tick'],[.33,'tick'],[.66,'tick']]}],
 [{noSplit:1,cam:[[[0,8,14],[0,1,-1],46],[[0,7.6,13],[0,1,-1],44]],env:(T)=>E('night',{fog:'#101a30',fogD:.05,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{bedroom({night:1},T)},ov:(T,u)=>{bigTxt('TOPDINGMI? 🤔',230,'#ffe14d',u,66);bigTxt('IZOHGA YOZ! 👇',360,'#ffffff',u,60)},sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{fitTxt('QO‘RQINCHLI NARSA QAYERDA?',W2/2,200,54,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{qOpts(T,1,L3,-1,0,560);countRing(u,330)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[3,6,10],[4,1,-3],46],[[3.4,4.4,6],[4,.6,-2.6],42]],env:DIM,draw:(T,u)=>{rm(T,{bright:1})},ov:(T,u)=>{bigTxt('TO‘G‘RI JAVOB: 3!',200,'#22c55e',u,70);qBadge('3. KARAVOT','#22c55e',u,340)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[4,1.6,2.4],[4,.5,-2.5],40],[[4,1.2,.8],[4,.4,-2.5],32]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{rm(T,{bright:1,blink:1})},ov:(T,u)=>bigTxt('KARAVOT OSTIDA 2 TA KO‘Z!',230,'#ff2a2a',u,56),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[-3,7,11],[0,3,-4],48],[[-3.4,6.6,10],[0,3,-4],44]],env:DIM,draw:(T,u)=>{rm(T,{bright:1});C(BUVI,{x:-2,z:2,yaw:.3,scale:.85,face:'shock',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'TOPGAN BO‘LSANG, IZOHGA YOZ! 👇','📤 Do‘stingga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T,{bright:1})},ov:(T,u)=>qEnd(T,u,'HAR KUNI YANGI TEST'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
