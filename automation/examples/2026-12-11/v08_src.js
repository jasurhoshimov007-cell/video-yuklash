// TAJRIBA: SANASH TESTI — buvimning hovlisida nechta tovuq? 3 soniya; 6 ochiqda, 1 tovuqxona eshigida, 1 so'ri ostida = 8
const DAY=(T)=>E('warm',{fog:'#e8d8b8',fogD:.006,amb:'#b8b098',sun:'#fff0d0'});
const HN=[[-2.4,1.2,.4],[-.6,3.2,-.6],[1.6,1.6,2.2],[3,3.8,-2],[.4,5,1],[-3,4.4,.9]];
const HIDE=[[4.2,-3.9,0],[-3.6,-3,1.4]];
function scene(T,o={}){yard({},T);coop(4,-7.4,{open:1});sori(-3.6,-3,{kurpa:'#3a6ac4'});tut(-9,-6,T);
 HN.forEach(([x,z,r],i)=>hen(x,z,r+(o.still?0:sin(T*1.5+i)*.3),T,{col:i%3==1?'#a8682a':'#f2efe6'}));HIDE.forEach(([x,z,r],i)=>hen(x,z,r,T,{col:'#a8682a'}));
}
function marks(){{HN.forEach(([x,z],i)=>projTxt([x,2.4,z],String(i+1),46,'#ffe14d',8));HIDE.forEach(([x,z],i)=>projTxt([x,2.2,z],String(7+i),56,'#22c55e',10))}}
const CAM=[[[0,13,15],[0,1,-1],50],[[0,12.4,14],[0,1,-1],48]];
const L3=['1. OLTITA','2. YETTITA','3. SAKKIZTA'];
const S=[
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{scene(T);C(BUVI,{x:-5,z:2,yaw:.5,scale:.85,face:'happy',aR:-2.2},T)},ov:(T,u)=>{hookTitle(['SANASH TESTI:','NECHTA TOVUQ? 🐔'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[10,7,14],[0,1.6,0],46],[[8,6.4,12],[0,1.6,0],42]],env:DAY,draw:(T,u)=>{scene(T);C(BUVI,{x:-5,z:2,yaw:.5,scale:.85,face:'happy'},T)},ov:(T,u)=>bigTxt('BUVIMNING HOVLISI',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[-8,8,12],[0,1.6,-1],46],[[-6,7.4,11],[0,1.6,-1],42]],env:DAY,draw:(T,u)=>{scene(T)},ov:(T,u)=>bigTxt('BA’ZILARI YASHIRINGAN!',230,'#ffe14d',u,58),sfx:[[0,'ding']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{scene(T,{still:1})},ov:(T,u)=>{countRing(clamp(u*1.4+.4,0,1),330)},sfx:[[0,'tick'],[.33,'tick'],[.66,'tick']]}],
 [{noSplit:1,cam:[[[0,8,14],[0,1,-1],46],[[0,7.6,13],[0,1,-1],44]],env:(T)=>E('night',{fog:'#101a30',fogD:.04,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{yard({},T)},ov:(T,u)=>{bigTxt('NECHTA TOVUQ BOR EDI?',230,'#ffe14d',u,60);bigTxt('IZOHGA YOZ! 👇',360,'#ffffff',u,60)},sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,8,14],[0,1,-1],44],[[0,7.6,13],[0,1,-1],42]],env:(T)=>E('night',{fog:'#101a30',fogD:.04,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{yard({},T)},ov:(T,u)=>{fitTxt('NECHTA TOVUQ BOR EDI?',W2/2,200,58,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:[[[0,8,14],[0,1,-1],42],[[0,7.6,13],[0,1,-1],40]],env:(T)=>E('night',{fog:'#101a30',fogD:.04,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{yard({},T)},ov:(T,u)=>{qOpts(T,1,L3,-1,0,560);countRing(clamp(u*1.4+.4,0,1),330)},sfx:[[0,'tick'],[.33,'tick'],[.66,'tick']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{scene(T)},ov:(T,u)=>{marks();bigTxt('TO‘G‘RI JAVOB: 8!',200,'#22c55e',u,70);qBadge('3. SAKKIZTA','#22c55e',u,1040)},sfx:[[0,'tada']]}],
 [{at:0,cam:[[[6,3.6,1.6],[4.2,1.2,-3.9],40],[[5.6,3.2,.8],[4.2,1.2,-3.9],34]],env:DAY,draw:(T,u)=>{scene(T)},ov:(T,u)=>{marks();bigTxt('7 — TOVUQXONA ICHIDA',230,'#22c55e',u,58)},sfx:[[0,'pop']]},
  {at:.5,cam:[[[-1.4,3.4,2.4],[-3.6,1,-3],40],[[-1.8,3,1.6],[-3.6,1,-3],34]],env:DAY,draw:(T,u)=>{scene(T)},ov:(T,u)=>{marks();bigTxt('8 — SO‘RI OSTIDA',230,'#22c55e',u,62)},sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[6,7,12],[-2,2,0],46],[[5,6.6,11],[-2,2,0],42]],env:DAY,draw:(T,u)=>{scene(T);C(BUVI,{x:-5,z:2,yaw:.5,scale:.85,face:'happy',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'NATIJANGNI IZOHGA YOZ! 👇'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{scene(T);C(BUVI,{x:-5,z:2,yaw:.5,scale:.85,face:'happy'},T)},ov:(T,u)=>qEnd(T,u,'HAR KUNI YANGI TEST'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
