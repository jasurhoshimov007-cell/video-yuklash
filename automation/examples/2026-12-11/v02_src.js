// JUMBOQ (3D): qozonda 3 ta olma, sen 2 tasini olding — sende nechta olma bor? javob 2
const DAY=(T)=>E('warm',{fog:'#e8d0b0',fogD:.006,amb:'#b8a890',sun:'#ffe8c8'});
const BZ=(T)=>E('warm',{fog:'#f0dcb8',fogD:.006,amb:'#c0b098',sun:'#fff0d0'});
function apple(x,y,z,c){B(x,y,z,.7,.7,.7,c||'#d42a2a');B(x,y+.7,z,.12,.3,.12,'#5a3a1a');B(x+.2,y+.85,z,.3,.12,.2,'#3a9a3a')}
function qozon(x,z,n,o={}){B(x,2.75,z,3,1.6,3,'#2a2a2e');B(x,4.3,z,3.4,.2,3.4,'#3a3a40');B(x-1.9,3.6,z,.4,.3,.4,'#3a3a40');B(x+1.9,3.6,z,.4,.3,.4,'#3a3a40');
 const P=[[-.6,0],[.6,.1],[0,-.6]];for(let i=0;i<n;i++)apple(x+P[i][0],4.2,z+P[i][1])}
const BASE=(T,n,e,o={})=>{kitchen({},T);qozon(0,0,n);C(ONA,{x:-3,z:2.8,yaw:.6,scale:.85,face:o.of||'happy',aR:o.oar||0},T);C(KID,{x:2.6,z:3,yaw:-.7,scale:.65,face:e||'calm',aR:o.kar||0,aL:o.kal||0},T);if(o.hold)for(let i=0;i<2;i++)apple(3.5-i*.1,o.hold+i*.75,3.9)};
const L3=['1. BITTA','2. IKKITA','3. UCHTA'];
const Q='SENDA NECHTA OLMA BOR?';
const S=[
 [{noSplit:1,cam:[[[0,9,12],[0,3.4,0],50],[[0,8,10],[0,3.6,0],44]],env:DAY,draw:(T,u)=>{BASE(T,3,'happy',{oar:-2.2})},ov:(T,u)=>{hookTitle(['QOZONDA 3 TA OLMA.','SENDA NECHTA? 🍎'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[10,6,16],[0,3,4],46],[[8,5.4,13],[0,3,4],42]],env:BZ,draw:(T,u)=>{yard();house(-8,-4,'#c9b48e');C(ONA,{x:lerp(10,2,u),z:6,yaw:-PI/2,scale:.85,face:'happy',...walk(T),aR:-1.2},T);for(let i=0;i<3;i++)apple(lerp(10,2,u)+.6-i*.6,2.6,7)},ov:(T,u)=>bigTxt('ONAM 3 TA OLMA OLIB KELDI',230,'#ffffff',u,56),sfx:[[0,'whoosh'],[.3,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[3,7,6],[0,4,0],44],[[2.4,6.4,4.6],[0,4,0],38]],env:DAY,draw:(T,u)=>{kitchen({},T);qozon(0,0,3);C(ONA,{x:-3,z:1.6,yaw:.8,scale:.85,face:'happy',aR:-1.4},T)},ov:(T,u)=>{bigTxt('HAMMASI QOZONDA',230,'#ffe14d',u,62);emo(T,u,['🍎','🍎','🍎'],420,110)},sfx:[[0,'pop'],[.2,'pop'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[6,7,9],[1.6,3.6,1],44],[[5,6.4,7.6],[1.6,3.6,1],38]],env:DAY,draw:(T,u)=>{kitchen({},T);qozon(0,0,u<.4?3:1);C(KID,{x:2.8,z:2,yaw:-.8,scale:.65,face:'happy',aR:-1.6},T);if(u>=.4)for(let i=0;i<2;i++)apple(3.8,3.4+i*.75,2.8)},ov:(T,u)=>bigTxt('SEN 2 TASINI OLDING!',230,'#ffffff',u,64),sfx:[[.4,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:[[[-6,8,13],[0,3.4,0],46],[[-5,7.4,11],[0,3.4,0],42]],env:DAY,draw:(T,u)=>{BASE(T,1,'calm',{hold:3.4,kar:-1.6})},ov:(T,u)=>{fitTxt(Q,W2/2,200,58,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:[[[0,9,12],[0,3.4,0],46],[[0,8,10],[0,3.4,0],40]],env:DAY,draw:(T,u)=>{BASE(T,1,'calm',{hold:3.4,kar:-1.6})},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[-1,6.6,10],[-2.6,3.4,2],42],[[-1.2,6.2,9],[-2.8,3.6,2],38]],env:DAY,draw:(T,u)=>{BASE(T,1,'calm',{of:'laugh',hold:3.4,kar:-1.6})},ov:(T,u)=>{qOpts(T,1,L3,0);bigTxt('BITTA? NOTO‘G‘RI!',170,'#ff2a2a',u,66)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[6,6.6,9],[3,3.4,2],44],[[5.4,6.2,8],[3,3.6,2],38]],env:DAY,draw:(T,u)=>{BASE(T,1,'happy',{hold:3.4,kar:-1.6})},ov:(T,u)=>{qOpts(T,1,L3,1,1);bigTxt('TO‘G‘RI JAVOB: 2!',170,'#22c55e',u,70)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[8,7,10],[1,3,1],44],[[7,6.4,8.6],[1,3,1],40]],env:DAY,draw:(T,u)=>{BASE(T,1,'happy',{hold:3.4,kar:-1.6})},ov:(T,u)=>qNote(T,u,'“SEN 2 TASINI OLDING”','DEMAK SENDA 2 TA OLMA!'),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-2,7,11],[0,3.4,0],46],[[-2.4,6.6,9.6],[0,3.4,0],42]],env:DAY,draw:(T,u)=>{BASE(T,1,'happy',{oar:-2.4,hold:3.4,kar:-1.6})},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇','📤 Onangga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[0,9,12],[0,3.4,0],44],[[0,8.6,11],[0,3.4,0],42]],env:DAY,draw:(T,u)=>{BASE(T,1,'happy',{hold:3.4,kar:-1.6})},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
