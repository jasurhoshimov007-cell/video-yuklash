// JUMBOQ (3D): 15 qo'y, 9 tasidan boshqasini bo'ri olib ketdi — nechta qoldi? javob 9
const DUSK=(T)=>E('warm',{fog:'#e8c8a0',fogD:.008,amb:'#a89480',sun:'#ffd8a8'});
const NBq=(T)=>E('night',{fog:'#101a30',fogD:.012,amb:'#8a9ac8',sun:'#b0c0e8',lamp:'#cfe0ff',lampPos:[0,10,0]});
const CHO={...QOR,coat:'#6a4a2a',hat:'doppi'};
const SP=[[-4,-2],[-1.5,-3],[1,-2.4],[3.6,-3],[-3,-6],[-.4,-6.4],[2.2,-6],[4.6,-6.6],[-5,-9.4],[-2.2,-9.6],[.6,-9.2],[3.2,-9.8],[5.6,-9.2],[-4.2,-12.4],[-1,-12.8]];
const KEEP=[0,1,2,3,4,5,6,7,8];
function flock(T,n,o={}){for(let i=0;i<n;i++){const k=o.idx?o.idx[i]:i;const [x,z]=SP[k];sheep(x,z,(hash(k)-.5)*1.2+(o.yaw||0),T,{s:.8})}}
function pen(T){pasture({ground:'#3a5a2a'});fence(3);fence(-15);B(-8,0,-6,.25,2.2,18,'#6a4a2a');B(8,0,-6,.25,2.2,18,'#6a4a2a')}
const L3=['1. OLTI','2. TO‘QQIZ','3. O‘N BESH'];
const BASE=(T,e)=>{pen(T);flock(T,9,{idx:KEEP});C(CHO,{x:-5.6,z:.6,yaw:.5,scale:.85,face:e||'calm'},T)};
const S=[
 [{noSplit:1,cam:[[[0,10,18],[0,1.6,-6],50],[[0,9,15],[0,1.6,-6],46]],env:DUSK,draw:(T,u)=>{pen(T);flock(T,15);C(CHO,{x:-5.6,z:.6,yaw:.5,scale:.85,face:'happy',aR:-2.2},T)},ov:(T,u)=>{hookTitle(['15 TA QO‘Y.','NECHTASI QOLDI? 🐑'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[14,7,12],[0,2,-4],46],[[11,6,10],[0,2,-4],42]],env:NBq,draw:(T,u)=>{pen(T);flock(T,15);wolf(lerp(14,6,ease(u)),1,-1.3,T,{run:1,s:1.5})},ov:(T,u)=>bigTxt('QO‘RAGA BO‘RI KIRDI!',230,'#ff2a2a',u,64),sfx:[[0,'whoosh'],[.3,'roar']]}],
 [{noSplit:1,cam:[[[0,10,18],[0,1.6,-6],48],[[0,9.4,16],[0,1.6,-6],44]],env:NBq,draw:(T,u)=>{pen(T);flock(T,9,{idx:KEEP});for(let i=9;i<15;i++){const [x,z]=SP[i];sheep(x+u*30,z,-1.57,T,{s:.8})}wolf(8+u*30,-8,-1.57,T,{run:1,s:1.5})},ov:(T,u)=>bigTxt('9 TASIDAN BOSHQASI KETDI',230,'#ffe14d',u,58),sfx:[[0,'whoosh'],[.3,'step'],[.5,'step']]}],
 [{noSplit:1,cam:[[[-8,8,18],[-1,2,-4],46],[[-7,7.4,16],[-1,2,-4],42]],env:DUSK,draw:(T,u)=>{BASE(T,'scared')},ov:(T,u)=>{fitTxt('CHO‘PONDA NECHTA QO‘Y QOLDI?',W2/2,200,56,660,'#ffe14d',12);qOpts(T,u,L3,-1)},sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-7,7.4,16],[-1,2,-4],42],[[-6.4,7,14.6],[-1,2,-4],38]],env:DUSK,draw:(T,u)=>{BASE(T)},ov:(T,u)=>{fitTxt('CHO‘PONDA NECHTA QO‘Y QOLDI?',W2/2,200,56,660,'#ffe14d',12);qOpts(T,1,L3,-1)},sfx:[[0,'pop'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[0,10,18],[0,1.6,-6],46],[[0,9,15],[0,1.6,-6],40]],env:DUSK,draw:(T,u)=>{BASE(T)},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[-3,6,14],[-5,3.4,.6],42],[[-3.4,5.8,12.6],[-5,3.4,.6],38]],env:DUSK,draw:(T,u)=>{BASE(T,'laugh')},ov:(T,u)=>{qOpts(T,1,L3,0);bigTxt('OLTI? NOTO‘G‘RI!',170,'#ff2a2a',u,66)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[0,10,18],[0,1.6,-6],48],[[0,9.4,16],[0,1.6,-6],44]],env:DUSK,draw:(T,u)=>{BASE(T,'happy')},ov:(T,u)=>{qOpts(T,1,L3,1,1);bigTxt('TO‘G‘RI JAVOB: 9!',170,'#22c55e',u,70)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[10,7,12],[0,2,-5],44],[[8.6,6.4,10.4],[0,2,-5],40]],env:DUSK,draw:(T,u)=>{BASE(T,'happy')},ov:(T,u)=>qNote(T,u,'“9 TASIDAN BOSHQASI KETDI”','DEMAK 9 TA QOLDI!'),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-2,6.4,15],[-4,3,0],46],[[-2.4,6,13.4],[-4,3,0],42]],env:DUSK,draw:(T,u)=>{pen(T);flock(T,9,{idx:KEEP});C(CHO,{x:-5.6,z:.6,yaw:.5,scale:.85,face:'happy',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[0,10,18],[0,1.6,-6],44],[[0,9.6,17],[0,1.6,-6],42]],env:DUSK,draw:(T,u)=>{BASE(T,'happy')},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
