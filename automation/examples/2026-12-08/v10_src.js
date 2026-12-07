// JUMBOQ (3D): qizil uy qizil g'ishtdan, ko'k uy ko'k g'ishtdan, sariq uy sariq g'ishtdan — issiqxona nimadan? javob: shisha
const DAY=(T)=>E('day',{fog:'#cfe4f0',fogD:.006});
const L3=['1. YASHIL G‘ISHT','2. OQ G‘ISHT','3. SHISHA'];
const BOG={...LK.guest,hat:'doppi'};
function village(T,o={}){B(0,-.5,-10,120,.5,120,'#5a8a3a');B(0,-.45,4,80,.5,5,'#a89070');house(-14,-8,'#c83a2a');house(0,-10,'#2a5ac8');house(14,-8,'#e8c030');if(o.gh!==false)greenhouse(9,6,T);for(const x of[-24,24])tree(x,-14,1.3)}
const BASE=(T,f)=>{village(T);C(BOG,{x:-5,z:4,yaw:.4,scale:.85,face:f||'calm'},T)};
const W=[[[0,12,30],[0,3,-2],50],[[0,11,27],[0,3,-2],46]];
const S=[
 [{noSplit:1,cam:W,env:DAY,draw:(T,u)=>{BASE(T,'happy')},ov:(T,u)=>{hookTitle(['ISSIQXONA','NIMADAN QURILGAN? 🏠'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[12,9,22],[0,3,-6],48],[[9,8,19],[0,3,-6],44]],env:DAY,draw:(T,u)=>{village(T,{gh:false});C(BOG,{x:-5,z:4,yaw:.4,scale:.85,face:'talk',aR:-2.2},T)},ov:(T,u)=>bigTxt('QISHLOQDA 3 TA UY',230,'#ffffff',u,64),sfx:[[0,'whoosh'],[.4,'ding']]}],
 [{at:0,cam:[[[-10,5,4],[-14,3,-8],44],[[-9,4.6,2],[-14,3,-8],40]],env:DAY,draw:(T,u)=>{village(T)},ov:(T,u)=>bigTxt('QIZIL UY — QIZIL G‘ISHT',230,'#ff4a3a',u,60),sfx:[[0,'pop']]},
  {at:.5,cam:[[[4,5,4],[0,3,-10],44],[[3,4.6,2],[0,3,-10],40]],env:DAY,draw:(T,u)=>{village(T)},ov:(T,u)=>bigTxt('KO‘K UY — KO‘K G‘ISHT',230,'#3a8aff',u,60),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[18,5,3],[14,3,-8],44],[[17.4,4.6,2],[14,3,-8],40]],env:DAY,draw:(T,u)=>{village(T)},ov:(T,u)=>bigTxt('SARIQ UY — SARIQ G‘ISHT',230,'#ffd23a',u,60),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[2,6,22],[8,2.6,6],46],[[3,5.6,20],[8,2.6,6],42]],env:DAY,draw:(T,u)=>{BASE(T)},ov:(T,u)=>{fitTxt('ISSIQXONA NIMADAN QURILGAN?',W2/2,200,56,660,'#ffe14d',12);qOpts(T,u*1.3,L3,-1)},sfx:[[0,'pop'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[3,5.6,20],[8,2.6,6],42],[[3.6,5.4,18.6],[8,2.6,6],38]],env:DAY,draw:(T,u)=>{BASE(T)},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[-3,5.6,10],[-5,3.6,4],42],[[-3.4,5.4,9],[-5,3.6,4],36]],env:DAY,draw:(T,u)=>{BASE(T,'laugh')},ov:(T,u)=>{qOpts(T,1,L3,0);bigTxt('YASHIL G‘ISHT? NOTO‘G‘RI!',170,'#ff2a2a',u,56)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[2,6,22],[8,2.6,6],46],[[3,5.6,20],[8,2.6,6],42]],env:DAY,draw:(T,u)=>{BASE(T,'happy')},ov:(T,u)=>{qOpts(T,1,L3,2,1);bigTxt('TO‘G‘RI JAVOB: SHISHA!',170,'#22c55e',u,60)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[3,6.4,21],[9,2.4,6],42],[[3.6,6,20],[9,2.4,6],38]],env:DAY,draw:(T,u)=>{BASE(T,'happy')},ov:(T,u)=>{qNote(T,u,'ISSIQXONA DOIM SHISHADAN','QUYOSH O‘TISHI UCHUN ☀️','#22a04a')},sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-1,6,14],[-4,3,4],46],[[-1.4,5.6,13],[-4,3,4],42]],env:DAY,draw:(T,u)=>{village(T);C(BOG,{x:-5,z:4,yaw:.4,scale:.85,face:'happy',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:W,env:DAY,draw:(T,u)=>{BASE(T,'happy')},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
