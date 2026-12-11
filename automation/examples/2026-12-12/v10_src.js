// JUMBOQ (3D): yuk mashinasi ko'prik ostida tiqildi — qanday chiqarasan? javob 2: g'ildirak havosini chiqarasan
const DAY=(T)=>E('warm',{fog:'#e8d8b8',fogD:.0025,amb:'#b8b098',sun:'#fff0d0'});
function truck(z,T,o={}){const lw=(o.low||0)*.45,y=.8-lw;B(0,y,z,3.8,5.6,8,'#f2a020');B(0,y+.01,z,3.84,.5,8.04,'#e84a2a');B(0,y+5.6,z,3.84,.06,8.04,'#cfcfcf');
 B(0,y,z-5.6,3.6,3.4,3,'#2f7de1');B(0,y+1.8,z-7.12,3,1.3,.06,'#bfe6ff',.6);B(-1.3,y+.6,z-7.12,.6,.4,.06,'#fff6c0',1.5);B(1.3,y+.6,z-7.12,.6,.4,.06,'#fff6c0',1.5);
 for(const s of[-1,1])for(const w of[-5.6,-2.4,2.4])B(s*1.9,0,z+w,.7,1.5-lw*1.3,1.5+lw*.8,'#1a1a1a');}
function bridge(){B(0,-.5,-10,60,.5,70,'#7a9a5a');B(0,-.45,-10,7,.5,70,'#4a4a50');for(let z=20;z>-40;z-=6)B(0,-.4,z,.3,.42,2.4,'#f2f2f2');
 B(0,6.4,0,26,1.2,3,'#5a5a66');B(0,7.6,0,26,.8,.4,'#4a4a52');for(const s of[-1,1])B(s*5.2,0,0,1.4,6.4,2.6,'#6a6a74');B(0,7,1.55,6,.7,.08,'#f2c230',.3);}
function lab(){projTxt([0,7,1.7],'3.6 m',40,'#1a1a1a',0)}
const SZ=5.6;
function scene(T,o={}){bridge();truck(o.z===undefined?SZ:o.z,T,o);if(o.dad!==false)C(DADA,{x:o.dx||5,z:o.dz||9,yaw:o.dy||1.2,scale:.85,face:o.df||'scared',aR:o.daR||0,aL:o.daL||0},T)}
const CAM=[[[24,7,5],[0,4.6,3],50],[[22,6.6,5],[0,4.6,3],46]];
const L3=['1. KO‘PRIKNI BUZASAN','2. G‘ILDIRAK HAVOSINI CHIQARASAN','3. YUKNI TUSHIRASAN'];const Q='MASHINANI QANDAY CHIQARASAN?';
const S=[
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{scene(T,{daR:-2.6,daL:-2.6})},ov:(T,u)=>{hookTitle(['YUK MASHINASI TIQILDI!','NIMA QILASAN? 🚚'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[22,6,28],[0,3.4,22],48],[[22,6,18],[0,3.4,12],48]],env:DAY,draw:(T,u)=>{scene(T,{z:lerp(30,16,u),dad:false})},ov:(T,u)=>bigTxt('DADAMNING YUK MASHINASI',230,'#ffffff',u,56),sfx:[[0,'engine'],[.5,'whoosh']]}],
 [{noSplit:1,cam:[[[18,6,8],[0,5,3],46],[[15,6.4,6],[0,6,2.4],40]],env:DAY,shake:.02,draw:(T,u)=>{scene(T,{z:lerp(12,SZ,ease(clamp(u*1.8,0,1))),dad:false})},ov:(T,u)=>bigTxt('TIQILIB QOLDI!',230,'#ff2a2a',u,66),flash:(u)=>abs(u-.55)<.05?.5:0,sfx:[[0,'engine'],[.55,'crash']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{scene(T,{daR:-2.6})},ov:(T,u)=>{fitTxt(Q,W2/2,200,58,680,'#ffe14d',12);bigTxt('🤔',330,'#ffffff',u,110)},sfx:[[0,'pop'],[.4,'ding']]}],
 [{noSplit:1,cam:[[[24,9,-2],[0,4.6,3],50],[[22,8.6,-1],[0,4.6,3],46]],env:DAY,draw:(T,u)=>{scene(T,{})},ov:(T,u)=>{fitTxt(Q,W2/2,200,58,680,'#ffe14d',12);qOpts(T,u*1.2,L3,-1)},sfx:[[0,'pop'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:CAM,env:(T)=>E('night',{fog:'#101a30',fogD:.03,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{scene(T,{dad:false})},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[22,6,8],[0,4.6,3],48],[[20,5.8,8],[0,4.6,3],44]],env:DAY,draw:(T,u)=>{scene(T,{df:'laugh'})},ov:(T,u)=>{qOpts(T,1,L3,2);bigTxt('UCH? NOTO‘G‘RI!',170,'#ff2a2a',u,66)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[12,2.6,8],[0,1.2,6],46],[[10,2.2,8],[0,1,6],40]],env:DAY,draw:(T,u)=>{scene(T,{low:ease(u),df:'happy',dx:5,dz:11})},ov:(T,u)=>{qOpts(T,1,L3,1,1);bigTxt('TO‘G‘RI JAVOB: 2!',170,'#22c55e',u,70)},sfx:[[0,'tada'],[.2,'slide']]}],
 [{noSplit:1,cam:[[[24,7,2],[0,4.4,0],50],[[22,6.6,0],[0,4.4,-2],46]],env:DAY,draw:(T,u)=>{scene(T,{low:1,z:lerp(SZ,-6,ease(u)),df:'laugh',daR:-2.6})},ov:(T,u)=>qNote(T,u,'HAVO CHIQSA, MASHINA PASTLAYDI','VA KO‘PRIK OSTIDAN O‘TADI! ✅','#16a34a'),sfx:[[0,'engine'],[.5,'ding']]}],
 [{noSplit:1,cam:[[[20,6.6,10],[0,4,2],48],[[18,6.2,10],[0,4,2],44]],env:DAY,draw:(T,u)=>{scene(T,{low:1,z:-6,dx:6,dz:8,dy:1.3,df:'laugh',daR:-2.6})},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇','📤 Dadangga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{scene(T,{df:'happy'})},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
