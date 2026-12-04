// MUZ — bobom: qishda muzlagan hovuzda yurma; muz ostidan taqillatish; bola qo'l cho'zdi; "ERTAGA SEN"
const NB=(T,o={})=>E('nightCold',Object.assign({fog:'#1a2438',fogD:.012,amb:'#6a7aa4',sun:'#9aaad8',lamp:'#cfe0ff',lampPos:[0,10,0]},o));
const DUSK=(T)=>E('warm',{fog:'#d8b8a8',fogD:.01,amb:'#a89a9a',sun:'#ffd0a0',lamp:'#ffd8a0',lampPos:[0,9,0]});
const DAY=(T)=>E('day',{fog:'#dfe8f2',fogD:.008});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[0,8,0],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const PZ=-8;
function pond(T,o={}){snowField();B(0,0,PZ,18,.08,14,o.ice||'#a8d4ec',.15);for(let i=0;i<10;i++)B(-7+hash(i)*14,.09,PZ-5+hash(i+3)*10,1.4+hash(i+6)*2,.01,.08,'#e8f6ff',.3);
 if(o.under){const c='#0a1428';B(.4,.09,PZ,1.6,.01,2.4,c);B(.4,.09,PZ-1.6,1.2,.01,1,c);B(-.8,.09,PZ+.3,.5,.01,2.2,c);B(1.6,.09,PZ-2.3,.5,.01,2.4,c);B(1.6,.09,PZ-3.5,.7,.01,.6,c);
  if(o.eyes){B(.1,.1,PZ-1.7,.25,.01,.18,'#ff2020',2);B(.7,.1,PZ-1.7,.25,.01,.18,'#ff2020',2)}}
 if(o.crack)for(let i=0;i<7;i++){const a=i*.9;B(1+cos(a)*1.6,.1,PZ-1+sin(a)*1.6,.08,.01,2.6,'#1a2a40')}
 if(o.scratch){B(0,.1,PZ,7,.01,2.4,'#dfe8f0',.2)}}
const S=[
 [{noSplit:1,cam:[[[-1,5.4,10],[1,2.6,PZ+2],50],[[-.4,5,8],[1,2.8,PZ+2],44]],env:NB,draw:(T,u)=>{pond(T);C(BOBO,{x:-1.8,z:1,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:1.4,z:PZ+5,yaw:-.4,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['BOBOM AYTARDI:','MUZLAGAN HOVUZDA YURMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[10,8,10],[0,1,PZ],50],[[8,7,8],[0,1,PZ],44]],env:DUSK,draw:(T,u)=>{pond(T);[[-4,-6,'#d84a4a'],[3,-10,'#3aa65a'],[0,-7,'#2f7de1']].forEach(([x,z,c],i)=>C({...KID,shirt:c},{x:x+sin(T*1.5+i)*2,z,yaw:cos(T*1.5+i),scale:.65,face:'happy',aL:-1,aR:1},T))},ov:(T,u)=>bigTxt('QISH. QISHLOQ HOVUZI',230,'#ffffff',u,66),sfx:[[0,'whoosh'],[.4,'slide']]}],
 [{noSplit:1,cam:[[[-8,5,6],[0,2,PZ],48],[[-6,4.6,4],[0,2,PZ],42]],env:NB,draw:(T,u)=>{pond(T);C(KID,{x:sin(T*1.2)*3,z:PZ,yaw:cos(T*1.2)*1.2,scale:.65,face:'calm',aL:-1,aR:1},T);[[-14,4],[-17,6]].forEach(([x,z],i)=>C({...KID,shirt:i?'#d84a4a':'#3aa65a'},{x:x-u*4,z,yaw:-PI/2,scale:.65,face:'calm',...walk(T)},T))},ov:(T,u)=>bigTxt('MUZDA YOLG‘IZ QOLDIM',230,'#ffe14d',u,66),sfx:[[0,'slide'],[.5,'slide']]}],
 [{noSplit:1,cam:[[[3,3.4,PZ+5],[0,2.4,PZ],44],[[2.6,3.2,PZ+4.2],[0,2.4,PZ],40]],env:NB,draw:(T,u)=>{pond(T);C(KID,{x:0,z:PZ,yaw:.4,scale:.65,face:'scared'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[2,3,PZ+4],[-1,.6,PZ-1],46],[[1.6,2.6,PZ+3.2],[-1,.6,PZ-1],40]],env:NB,shake:.03,draw:(T,u)=>{pond(T);C(KID,{x:-2.6,z:PZ-1.4,yaw:.8,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('TAQ... TAQ... TAQ...',230,'#ffffff',u,80),sfx:[[0,'thud'],[.33,'thud'],[.66,'thud']]}],
 [{noSplit:1,cam:[[[.4,9,PZ+.3],[.4,0,PZ-1],46],[[.4,7.4,PZ+.2],[.4,0,PZ-1],40]],env:RED,shake:.04,draw:(T,u)=>{pond(T,{under:1,eyes:u>.35});C(KID,{x:-1.6,z:PZ+2.6,yaw:PI-.4,scale:.65,face:'shock',lean:.4},T)},ov:(T,u)=>bigTxt('MUZ OSTIDA BOLA!',230,'#ff2a2a',u,76),flash:(u)=>Math.abs(u-.37)<.04?.6:0,sfx:[[0,'heart'],[.37,'stinger'],[.45,'hit']]}],
 [{noSplit:1,cam:[[[-6,4,6],[0,2,PZ],48],[[-5,4,4],[-2,2,PZ+4],42]],env:NB,shake:.06,draw:(T,u)=>{pond(T,{crack:1});C(KID,{x:lerp(0,-6,u),z:lerp(PZ,4,u),yaw:-.6,scale:.65,face:'shock',...run(T)},T)},ov:(T,u)=>bigTxt('MUZ QARS ETDI! QOCHDIM!',230,'#ffffff',u,62),flash:(u)=>u<.05?.4:0,sfx:[[0,'hit'],[.15,'step'],[.3,'step'],[.45,'step']]}],
 [{noSplit:1,cam:[[[-11,5,11],[-4,3,2],46],[[-10,4.8,9.6],[-4,3,2],40]],env:NB,draw:(T,u)=>{pond(T);C(BOBO,{x:-4,z:2,yaw:PI*.85,scale:.9,face:'calm'},T);C(KID,{x:-6.4,z:1.6,yaw:.9,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('BOBOM INDAMADI...',230,'#ffffff',u,70),sfx:[[0,'drone']]}],
 [{at:0,cam:[[[0,9,PZ+5],[0,0,PZ],46],[[0,8,PZ+3.6],[0,0,PZ],40]],env:DAY,draw:(T,u)=>pond(T,{scratch:1}),ov:(T,u)=>{bigTxt('ERTALAB MUZDA YOZUV...',230,'#ffffff',u,62);const a=ease(clamp(u*3,0,1));ctx.save();ctx.globalAlpha=a*.9;ctx.translate(W2/2,H2*.52);ctx.rotate(-.06);txt('ERTAGA SEN',0,0,96,'#3a4a60',0,'center','Georgia',700);ctx.restore()},sfx:[[0,'whoosh'],[.3,'slide']]},
  {at:.55,cam:[[[.4,7,PZ+.3],[.4,0,PZ-1],44],[[.4,6,PZ+.2],[.4,0,PZ-1],38]],env:RED,shake:.05,draw:(T,u)=>pond(T,{under:1,eyes:1}),ov:(T,u)=>bigTxt('“ERTAGA SEN”',230,'#ff2a2a',u,90),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[5,6,PZ+7],[.4,0,PZ-1],46],[[4.6,5.6,PZ+6.4],[.4,0,PZ-1],42]],env:RED,draw:(T,u)=>pond(T,{under:1,eyes:1,crack:1}),ov:(T,u)=>ctaEnd(T,u,0,'Muzda yurmoqchi bo‘lsangiz','Yurmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[4.6,5.6,PZ+6.4],[.4,0,PZ-1],42],[[4.4,5.5,PZ+6.1],[.4,0,PZ-1],40]],env:RED,draw:(T,u)=>pond(T,{under:1,eyes:1,crack:1}),ov:(T,u)=>ctaEnd(T,u,1,'Muzda yurmoqchi bo‘lsangiz','Yurmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
