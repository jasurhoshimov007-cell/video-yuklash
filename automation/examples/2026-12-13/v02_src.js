// JUMBOQ (3D): Toshkent->Samarqand 3 soat, qaytish 180 daqiqa. Qaysi tezroq? javob: bir xil
const DAY=(T)=>E('warm',{fog:'#f0dcb8',fogD:.006,amb:'#b8b098',sun:'#fff0d0'});
const DUSK=(T)=>E('warm',{fog:'#e0a070',fogD:.007,amb:'#a88878',sun:'#ffc890'});
const KIDP={...KID,shirt:'#2f7de1'};
function road(T){B(0,-.5,-20,140,.5,140,'#c8b080');B(0,-.44,-20,8,.5,140,'#4a4a50');for(let i=0;i<14;i++)B(0,-.18,30-i*8,.4,.05,3,'#f4f4f4');
 for(let i=0;i<8;i++){tree(-9,24-i*9,1,'#4a8a3a');tree(9,20-i*9,1,'#4a8a3a')}
 sign(-6,10,'TOSHKENT','#1a6ad0');sign(6,-18,'SAMARQAND','#1a8a4a');
 B(-24,0,-50,10,10,10,'#3a8ad0');BM(chain(M.T(-24,10,-50)),7,6,7,'#3aa0e0',.1);B(24,0,-56,8,14,8,'#d0b070')}
function sign(x,z,t,col){B(x,0,z,.3,5,.3,'#888');B(x,5,z,5.4,1.6,.2,col);projTxt([x,5.8,z+.2],t,30,'#ffffff',4)}
function carGo(z,ry,T){car(1.6*(ry?-1:1),z,ry||0,'#f4f4f4',1,0)}
function kids(T,f){C(DADA,{x:-2,z:14,yaw:.3,scale:.85,face:f||'happy',aR:-2.2},T);C(KIDP,{x:1.4,z:15,yaw:-.3,scale:.62,face:f||'happy'},T)}
function leg(u){const a=ease(clamp(u*4,0,1));ctx.save();ctx.globalAlpha=a;pill(W2/2-170,720,300,84,'rgba(0,0,0,.72)');fitTxt('➡️ 3 SOAT',W2/2-170,723,42,280,'#ffe14d',0);pill(W2/2+170,720,300,84,'rgba(0,0,0,.72)');fitTxt('⬅️ 180 DAQIQA',W2/2+170,723,40,280,'#ffffff',0);ctx.restore()}
const CAM=[[[2,6.6,28],[0,3.4,8],46],[[1.8,6.4,26.4],[0,3.4,8],42]];
const L3=['1. BORISH','2. QAYTISH','3. BIR XIL'];const Q='QAYSI YO‘L TEZROQ?';
const S=[
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{road(T);carGo(lerp(8,4,u),0,T);kids(T)},ov:(T,u)=>{leg(u);hookTitle(['3 SOAT YOKI','180 DAQIQA? 🚗'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[6,6,20],[0,2,4],46],[[6,5.6,16],[0,2,0],42]],env:DAY,draw:(T,u)=>{road(T);carGo(lerp(12,-6,u),0,T)},ov:(T,u)=>bigTxt('DADAM BILAN SAMARQANDGA',230,'#ffffff',u,56),sfx:[[0,'engine'],[.4,'whoosh']]}],
 [{noSplit:1,cam:[[[-5,7,0],[3,3,-18],46],[[-4.6,6.6,-2],[3,3,-18],42]],env:DUSK,draw:(T,u)=>{road(T);carGo(lerp(-20,-8,u),PI,T)},ov:(T,u)=>{bigTxt('QAYTISH — 180 DAQIQA',230,'#ffe14d',u,58);leg(1)},sfx:[[0,'engine'],[.5,'ding']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{road(T);carGo(5,0,T);kids(T,'shock')},ov:(T,u)=>{fitTxt(Q,W2/2,200,60,660,'#ffe14d',12);bigTxt('🤔',330,'#ffffff',u,110);leg(1)},sfx:[[0,'pop'],[.4,'ding']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{road(T);carGo(5,0,T);kids(T)},ov:(T,u)=>{fitTxt(Q,W2/2,200,60,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1);leg(1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:CAM,env:(T)=>E('night',{fog:'#101a30',fogD:.03,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{road(T);carGo(5,0,T)},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{road(T);carGo(5,0,T);kids(T,'laugh')},ov:(T,u)=>{qOpts(T,1,L3,1);bigTxt('QAYTISH? NOTO‘G‘RI!',170,'#ff2a2a',u,60)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{road(T);carGo(5,0,T);kids(T,'happy')},ov:(T,u)=>{qOpts(T,1,L3,2,1);bigTxt('TO‘G‘RI JAVOB: BIR XIL!',170,'#22c55e',u,62)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[0,6,20],[0,4,4],44],[[0,5.8,18.6],[0,4,4],40]],env:DAY,draw:(T,u)=>{road(T);carGo(5,0,T)},ov:(T,u)=>qNote(T,u,'3 SOAT = 3 × 60','= 180 DAQIQA ✅','#16a34a'),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{road(T);carGo(5,0,T);kids(T,'laugh')},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇','📤 Dadangga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{road(T);carGo(5,0,T);kids(T)},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
