// JUMBOQ (3D): buvimning 5 o'g'il nevarasi, har birining 1 singlisi — jami nechta nevara? javob 6
const DAY=(T)=>E('warm',{fog:'#e8d0b0',fogD:.006,amb:'#b8a890',sun:'#ffe8c8'});
const BOYS=[{...LK.boy,shirt:'#2f7de1'},{...LK.kid,shirt:'#e84a4a'},{...LK.boy,shirt:'#2ea84a'},{...LK.kid,shirt:'#f2a020'},{...LK.boy,shirt:'#8a4ad0'}];
const SIS={...LK.girl,shirt:'#ff6aa8',dress:'#e8508a'};
function boys(T,n,o={}){for(let i=0;i<n;i++){const x=-3.6+i*1.8;C(BOYS[i],{x,z:o.z||1,yaw:0,scale:.6,face:o.f||'happy',aR:o.wave&&i%2?-2.4:0,...(o.walk?walk(T):{})},T);if(o.tag)projTxt([x,4.4,o.z||1],String(i+1),54,'#ffe14d',10)}}
const BASE=(T,o={})=>{livingRoom({table:false},T);boys(T,5,o);C(SIS,{x:0,z:4.6,yaw:0,scale:.6,face:'happy',aR:o.sw?-2.4:0},T);C(BUVI,{x:0,z:-3.6,yaw:0,scale:.85,face:o.bf||'happy',aR:o.bar||0},T)};
const L3=['1. OLTITA','2. O‘NTA','3. O‘N BITTA'];
const Q='JAMI NECHTA NEVARA?';
const S=[
 [{noSplit:1,cam:[[[0,7,15],[0,2.8,-1],50],[[0,6.4,13],[0,2.8,-1],46]],env:DAY,draw:(T,u)=>{BASE(T,{bar:-2.2})},ov:(T,u)=>{hookTitle(['BUVIMNING 5 NEVARASI.','NECHTA NEVARASI BOR? 👵'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{at:0,cam:[[[6,6,13],[0,2.8,0],46],[[4,5.6,11.6],[0,2.8,0],42]],env:DAY,draw:(T,u)=>{livingRoom({table:false},T);boys(T,5,{tag:1});C(BUVI,{x:0,z:-3.6,yaw:0,scale:.85,face:'happy'},T)},ov:(T,u)=>bigTxt('5 TA O‘G‘IL NEVARA',230,'#ffffff',u,62),sfx:[[0,'pop'],[.15,'pop'],[.3,'pop'],[.45,'pop'],[.6,'pop']]},
  {at:.55,cam:[[[-4,6,12],[0,2.8,0],46],[[-3,5.6,10.6],[0,2.8,0],42]],env:DAY,draw:(T,u)=>{livingRoom({table:false},T);boys(T,5,{f:'calm'});C(BUVI,{x:0,z:-3.6,yaw:0,scale:.85,face:'calm',aR:-2},T)},ov:(T,u)=>bigTxt('DIQQAT BILAN ESHIT!',230,'#ffe14d',u,62),sfx:[[0,'ding']]}],
 [{noSplit:1,cam:[[[3,5,13],[0,2.4,3],46],[[2.6,4.6,11.6],[0,2.4,3.4],40]],env:DAY,draw:(T,u)=>{BASE(T,{sw:1});projTxt([0,4.2,4.6],'SINGLISI',40,'#ff6aa8',8)},ov:(T,u)=>bigTxt('HAR BIRINING 1 SINGLISI BOR',230,'#ffffff',u,54),sfx:[[0,'pop'],[.3,'ding']]}],
 [{noSplit:1,cam:[[[-5,7,13],[0,2.8,-1],46],[[-4,6.6,11],[0,2.8,-1],42]],env:DAY,draw:(T,u)=>{BASE(T,{bf:'calm'})},ov:(T,u)=>{fitTxt(Q,W2/2,200,60,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:[[[-4,6.6,11],[0,2.8,-1],42],[[-3.6,6.2,10],[0,2.8,-1],38]],env:DAY,draw:(T,u)=>{BASE(T,{bf:'calm'})},ov:(T,u)=>{fitTxt(Q,W2/2,200,60,660,'#ffe14d',12);qOpts(T,1,L3,-1)},sfx:[[0,'pop'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[0,7,15],[0,2.8,-1],46],[[0,6.4,13],[0,2.8,-1],40]],env:DAY,draw:(T,u)=>{BASE(T,{bf:'calm'})},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[-2,6.6,4],[0,4,-3.6],42],[[-2.2,6.4,3],[0,4.2,-3.6],38]],env:DAY,draw:(T,u)=>{BASE(T,{bf:'laugh'})},ov:(T,u)=>{qOpts(T,1,L3,1);bigTxt('O‘N? NOTO‘G‘RI!',170,'#ff2a2a',u,66)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[2,6,10],[0,2.6,-1],46],[[1.6,5.6,8.6],[0,2.6,-1],40]],env:DAY,draw:(T,u)=>{BASE(T,{wave:1,sw:1})},ov:(T,u)=>{qOpts(T,1,L3,0,1);bigTxt('TO‘G‘RI JAVOB: 6!',170,'#22c55e',u,70)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[0,7,14],[0,2.6,-1],46],[[0,6.4,12],[0,2.6,-1],42]],env:DAY,draw:(T,u)=>{BASE(T,{sw:1});projTxt([0,4.4,4.6],'1 SINGIL',44,'#ff6aa8',8)},ov:(T,u)=>qNote(T,u,'5 AKANING SINGLISI — BITTA!','5 + 1 = 6 NEVARA'),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-3,6.6,12],[0,2.8,-1],46],[[-3.4,6.2,10.6],[0,2.8,-1],42]],env:DAY,draw:(T,u)=>{BASE(T,{wave:1,bar:-2.4})},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇','📤 Buvingga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[0,7,15],[0,2.8,-1],44],[[0,6.8,14],[0,2.8,-1],42]],env:DAY,draw:(T,u)=>{BASE(T,{wave:1})},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
