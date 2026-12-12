// QO'RQINCHLI DETALNI TOP 2 — Yangi yil kechasi mehmonxona; javob: 1. ARCHA (orqasida 2 ta oyoq)
const DIM=(T)=>E('warm',{fog:'#2a2438',fogD:.006,amb:'#9a90a8',sun:'#e0d8f0',lamp:'#ffe0a8',lampPos:[0,9,2]});
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[-3,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
function archa(x,z,T){B(x,0,z,.6,1.2,.6,'#5a3a20');for(let i=0;i<4;i++){const s=4.4-i*.9;B(x,1.2+i*1.4,z,s,1.5,s,'#1f6a32')}B(x,6.8,z,.6,.6,.6,'#ffd23a',1.6);
 for(let i=0;i<14;i++){const a=i*2.4,r=2-(i%4)*.42,y=1.8+(i%4)*1.4;const on=(Math.floor(T*3)+i)%3!==0;B(x+Math.cos(a)*r,y,z+Math.sin(a)*r,.3,.3,.3,['#ff3a3a','#3aa0ff','#ffe03a','#3aff7a'][i%4],on?1.6:.1)}}
function sofa(x,z){B(x,0,z,6,1.6,2.4,'#5a3a7a');B(x,1.6,z-1,6,2,.6,'#4a2a6a');B(x-3,0,z,.6,2.4,2.4,'#4a2a6a');B(x+3,0,z,.6,2.4,2.4,'#4a2a6a')}
function rm(T,o={}){room({W:26,D:24,H:11,wall:'#e8d0b0',wall2:'#dcc4a4',floor:'#8a5a3a'});carpet(0,0,14,10,'#a8262e','#e8b04a');
 win(.6,5.8,-11.6,0,3.6,3,'#1a2850',.5);archa(-6,-7,T);sofa(4.6,-8.4);tv(.6,1.4,-10.6,T,{on:1});
 // archa ortidagi 2 ta oyoq
 const k=o.bright?1:0;for(const sx of[-.3,.3]){B(-3.5+sx,0,-9.4,.45,2.1,.45,'#1a1a22');B(-3.5+sx,0,-9,.5,.28,.9,'#0a0a0e')}
 if(o.glow){B(-3.5,.05,-9.2,2,.04,1.4,'#ff2020',1.2*k)}}
function tags(L,u){const P=[[-6,8.4,-7],[.6,8.2,-11],[4.6,4.6,-8.4],[.6,5.4,-10.4]];P.forEach((p,i)=>{if(u>i*.25)projTxt(p,L[i],46,'#ffe14d',8)})}
const CAM=[[[-2.4,5.4,7.6],[-2.6,2.8,-7],52],[[-2.4,5.2,6.8],[-2.6,2.8,-7],50]];
const L3=['1. ARCHA','2. DERAZA','3. DIVAN'];
const S=[
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{hookTitle(['KIMDIR YASHIRINDI!','TOPA OLASANMI? 👀'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-5,7,11],[-1,3.4,-6],50],[[4,7,11],[-1,3.4,-6],50]],env:DIM,draw:(T,u)=>{rm(T);C(KID,{x:-1,z:1.6,yaw:.2,scale:.65,face:'happy',aR:-2.2},T)},ov:(T,u)=>bigTxt('YANGI YIL KECHASI 🎄',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'bell']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{tags(['ARCHA','DERAZA','DIVAN','TV'],u*1.3);bigTxt('HAMMASIGA QARA!',230,'#ffffff',u,60)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop'],[.75,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{countRing(clamp(u*1.4+.4,0,1),330)},sfx:[[0,'tick'],[.33,'tick'],[.66,'tick']]}],
 [{noSplit:1,cam:[[[0,8,14],[0,1,-1],46],[[0,7.6,13],[0,1,-1],44]],env:(T)=>E('night',{fog:'#101a30',fogD:.05,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{rm(T)},ov:(T,u)=>{bigTxt('TOPDINGMI? 🤔',230,'#ffe14d',u,66);bigTxt('IZOHGA YOZ! 👇',360,'#ffffff',u,60)},sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{fitTxt('QO‘RQINCHLI NARSA QAYERDA?',W2/2,200,54,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T)},ov:(T,u)=>{qOpts(T,1,L3,-1,0,560);countRing(u,330)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[-2,6,8],[-4.6,2,-7.6],46],[[-2.6,4.4,4],[-4,1.4,-8.4],42]],env:DIM,draw:(T,u)=>{rm(T,{bright:1})},ov:(T,u)=>{bigTxt('TO‘G‘RI JAVOB: 1!',200,'#22c55e',u,70);qBadge('1. ARCHA','#22c55e',u,340)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[-2.4,1.4,-2],[-3.5,1,-9.4],40],[[-2.8,1.2,-4],[-3.5,1,-9.4],32]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{rm(T,{bright:1,glow:1})},ov:(T,u)=>bigTxt('ARCHA ORTIDA 2 TA OYOQ!',230,'#ff2a2a',u,56),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[3,7,11],[0,3,-4],48],[[3.4,6.6,10],[0,3,-4],44]],env:DIM,draw:(T,u)=>{rm(T,{bright:1});C(KID,{x:1,z:1.6,yaw:-.2,scale:.65,face:'shock',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'TOPGAN BO‘LSANG, IZOHGA YOZ! 👇','📤 Do‘stingga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{rm(T,{bright:1})},ov:(T,u)=>qEnd(T,u,'HAR KUNI YANGI TEST'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
