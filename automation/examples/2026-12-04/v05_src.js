// QUDUQ — bobom: tunda quduqqa qarama; aksim jilmaydi; quduq 20 yil oldin ko'milgan
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1628',fogD:.014,amb:'#5a6a94',sun:'#8a9ac8',lamp:'#c0d0ff',lampPos:[4,8,0]},o));
const DUSK=(T)=>E('warm',{fog:'#e8b888',fogD:.01,amb:'#a88a70',sun:'#ffcf90',lamp:'#ffcf8a',lampPos:[0,9,0]});
const DAY=(T)=>E('day',{fog:'#cfe4f0',fogD:.008});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[4,8,0],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const WX=4,WZ=-4;
function y5(T,o={}){yard({dark:!o.day},T);moon();well(WX,WZ,T,{filled:o.filled});tree(-6,-8,1.2);tree(14,-14,1)}
function down(T,m){y5(T);faceUp(WX-.1,1.2,WZ+.1,1,m,T)}
const S=[
 [{noSplit:1,cam:[[[-1,5.4,12],[3,3,-4],50],[[-.4,5,9.5],[3,3.2,-4],44]],env:NB,draw:(T,u)=>{y5(T);C(BOBO,{x:.2,z:-1.4,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:2.6,z:-.2,yaw:-.5,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['BOBOM AYTARDI:','TUNDA QUDUQQA QARAMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[8,6,12],[-6,3,-14],52],[[6,5.6,9],[-6,3,-14],46]],env:DUSK,draw:(T,u)=>{y5(T,{day:1});C(BOBO,{x:-6,z:-10,yaw:.3,scale:.9,face:'happy'},T);C(KID,{x:-3,z:-9,yaw:-.3,scale:.65,face:'happy'},T)},ov:(T,u)=>bigTxt('YOZ. BOBOMNING QISHLOG‘I',230,'#ffffff',u,62),sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:[[[-4,5,8],[WX,2,WZ],48],[[-3,4.6,6],[WX,2,WZ],42]],env:NB,draw:(T,u)=>{y5(T);C(KID,{x:lerp(-6,WX-2.4,u),z:lerp(-12,WZ+.4,u),yaw:lerp(.4,PI/2,u),scale:.65,face:'calm',...walk(T)},T)},ov:(T,u)=>bigTxt('YARIM TUN. QUDUQQA BORDIM',230,'#ffe14d',u,58),sfx:[[0,'step'],[.3,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[WX+5,1.6,WZ+6],[WX,2.4,WZ],48],[[WX+4.2,1.8,WZ+5],[WX,2.4,WZ],44]],env:NB,draw:(T,u)=>{y5(T);C(KID,{x:WX-2.4,z:WZ+.4,yaw:PI/2,scale:.65,face:'calm',headPitch:.5,lean:.15},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[WX+.1,6.5,WZ+.6],[WX,1.2,WZ],48],[[WX+.1,5.6,WZ+.4],[WX,1.2,WZ],44]],env:NB,draw:(T,u)=>down(T,'calm'),ov:(T,u)=>bigTxt('SUVDA OY VA MENING AKSIM',230,'#ffffff',u,62),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[WX+.1,5.4,WZ+.4],[WX,1.2,WZ],44],[[WX+.1,4.4,WZ+.3],[WX,1.2,WZ],40]],env:RED,shake:.05,draw:(T,u)=>down(T,u>.35?'evil':'calm'),ov:(T,u)=>bigTxt(u>.35?'AKSIM JILMAYDI!':'MEN QIMIRLAMADIM...',230,u>.35?'#ff2a2a':'#ffffff',u>.35?(u-.35)*2:u,72),flash:(u)=>Math.abs(u-.37)<.04?.6:0,sfx:[[0,'heart'],[.37,'stinger'],[.45,'hit']]}],
 [{noSplit:1,cam:[[[8,4,2],[0,2.4,-8],50],[[6,4,0],[-4,2.4,-12],46]],env:NB,shake:.06,draw:(T,u)=>{y5(T);C(KID,{x:lerp(WX-2,-9,u),z:lerp(WZ,-14,u),yaw:PI+.6,scale:.65,face:'shock',...run(T)},T)},ov:(T,u)=>bigTxt('QOCHDIM!',230,'#ffffff',u,90),sfx:[[0,'step'],[.15,'step'],[.3,'step'],[.45,'step'],[.6,'door']]}],
 [{noSplit:1,cam:[[[2,5,6],[-1,3,-4],46],[[1.4,4.6,4.6],[-1,3.2,-4],40]],env:NB,draw:(T,u)=>{livingRoom({night:1,table:false},T);C(BOBO,{x:-2,z:-4,yaw:.4,scale:.9,face:'shock'},T);C(KID,{x:1,z:-2.6,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('“QAYSI QUDUQ?”',230,'#ffe14d',u,82),sfx:[[0,'whoosh'],[.3,'thud']]}],
 [{at:0,cam:[[[0,6,10],[WX,1,WZ],48],[[.6,5.6,8.4],[WX,1,WZ],42]],env:DAY,draw:(T,u)=>{y5(T,{day:1,filled:1});C(BOBO,{x:WX-3,z:WZ+2.6,yaw:.6,scale:.9,face:'calm',aR:-1.4},T);C(KID,{x:WX+2.4,z:WZ+2.8,yaw:-.4,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('20 YIL OLDIN KO‘MILGAN!',230,'#ff2a2a',u,66),sfx:[[0,'stinger']]},
  {at:.6,cam:[[[WX+.1,5,WZ+.4],[WX,1.2,WZ],44],[[WX+.1,4,WZ+.3],[WX,1.2,WZ],40]],env:RED,shake:.05,draw:(T,u)=>down(T,'evil'),ov:(T,u)=>bigTxt('UNDA MEN NIMAGA QARADIM?',230,'#ff2a2a',u,58),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[WX+5,5,WZ+7],[WX,1.6,WZ],46],[[WX+4.6,4.8,WZ+6.4],[WX,1.6,WZ],42]],env:RED,draw:(T,u)=>down(T,'evil'),ov:(T,u)=>ctaEnd(T,u,0,'Quduqqa qaramoqchi bo‘lsangiz','Qaramasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[WX+4.6,4.8,WZ+6.4],[WX,1.6,WZ],42],[[WX+4.4,4.8,WZ+6.1],[WX,1.6,WZ],40]],env:RED,draw:(T,u)=>down(T,'evil'),ov:(T,u)=>ctaEnd(T,u,1,'Quduqqa qaramoqchi bo‘lsangiz','Qaramasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
