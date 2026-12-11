// JUMBOQ (3D): bozorda tarozi — bitta g'isht = 1 kg + yarim g'isht. Bitta g'isht necha kilo? javob 2 kg
const DAY=(T)=>E('warm',{fog:'#e8d8b8',fogD:.006,amb:'#b8b098',sun:'#fff0d0'});
const Y=2.4;
function brick(x,y,z,half){B(x,y,z,half?.62:1.25,.5,.62,'#b84a2a');B(x,y+.5,z,half?.62:1.25,.04,.62,'#9a3a20')}
function scale3(T,o={}){B(0,Y,0,2,.4,1.2,'#5a5a62');B(0,Y+.4,0,.25,3.2,.25,'#7a7a82');const t=o.tilt||0;BM(chain(M.T(0,Y+3.7,0),M.RZ(t)),6.2,.18,.3,'#8a8a92');
 for(const s of[-1,1]){const px=s*2.9*Math.cos(t),py=Y+3.7+s*2.9*Math.sin(t)-1.6;B(px,py+.1,0,.06,1.5,.06,'#333');B(px,py,0,2.1,.12,1.5,'#c9a24a');
  if(s<0){brick(px,py+.12,0,0)}else{B(px-.45,py+.12,0,.6,.6,.6,'#3a3a42');brick(px+.5,py+.12,0,1);if(o.lab){projTxt([px-.45,py+1.3,.4],'1 KG',40,'#ffffff',8);projTxt([px+.5,py+1.3,.4],'½',56,'#ffe14d',8)}}}
 if(o.lab)projTxt([-2.9,Y+3.7-1.6+1.4,.4],'1 G‘ISHT',40,'#ffe14d',8)}
function stall(T,o={}){B(0,-.5,-4,60,.5,40,'#8a7a62');B(0,0,-8,30,8,.5,'#c9b48e');B(0,0,0,9,Y,3.2,'#8a5a32');for(let i=0;i<6;i++)B(-7.5+i*3,7,-4,3,.3,8,i%2?'#e84a4a':'#f2f2f2');
 for(let i=0;i<4;i++){B(-12+i*2.4,0,-5,2.2,1.6,2,'#a07a42');for(let k=0;k<4;k++)B(-12.6+i*2.4+(k%2)*1.1,1.6,-5.5+Math.floor(k/2)*1,.8,.8,.8,['#e84a2a','#f2a020','#5aa02a','#d8c040'][i])}
 for(let i=0;i<5;i++)brick(8+(i%3)*1.3,Math.floor(i/3)*.55,-2,0);scale3(T,o)}
function leg(u){const a=ease(clamp(u*4,0,1));ctx.save();ctx.globalAlpha=a;pill(W2/2-170,720,300,84,'rgba(0,0,0,.72)');fitTxt('🧱 1 G‘ISHT',W2/2-170,723,40,280,'#ffe14d',0);pill(W2/2+170,720,300,84,'rgba(0,0,0,.72)');fitTxt('1 KG + ½ 🧱',W2/2+170,723,40,280,'#ffffff',0);txt('=',W2/2,723,60,'#ffffff',8);ctx.restore()}
const CAM=[[[0,6.6,12],[0,4.4,0],48],[[0,6.2,10.6],[0,4.4,0],44]];
const L3=['1. BIR YARIM KILO','2. IKKI KILO','3. UCH KILO'];const Q='BITTA G‘ISHT NECHA KILO?';
const S=[
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{stall(T,{lab:1});C(DADA,{x:-3.6,z:-2.4,yaw:.2,scale:.85,face:'happy',aR:-2.2},T)},ov:(T,u)=>{leg(u);hookTitle(['BITTA G‘ISHT','NECHA KILO? 🧱'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[7,6,12],[0,3.6,0],46],[[6,5.6,10.6],[0,3.6,0],42]],env:DAY,draw:(T,u)=>{stall(T,{tilt:-.25*(1-ease(u))});C(DADA,{x:-3.6,z:-2.4,yaw:.3,scale:.85,face:'happy',aR:-1.6},T)},ov:(T,u)=>bigTxt('DADAM BOZORDA TORTDI',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'thud']]}],
 [{noSplit:1,cam:[[[0,6,8],[0,4.6,0],46],[[0,5.8,7],[0,4.6,0],42]],env:DAY,draw:(T,u)=>{stall(T,{lab:1})},ov:(T,u)=>{bigTxt('TAROZI TENG TURIBDI',230,'#ffe14d',u,56);leg(u)},sfx:[[0,'pop'],[.4,'ding']]}],
 [{noSplit:1,cam:[[[-4,6.4,11],[0,4.4,0],46],[[-3.4,6.2,10],[0,4.4,0],42]],env:DAY,draw:(T,u)=>{stall(T,{lab:1})},ov:(T,u)=>{fitTxt(Q,W2/2,200,60,660,'#ffe14d',12);bigTxt('🤔',330,'#ffffff',u,110);leg(1)},sfx:[[0,'pop'],[.4,'ding']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{stall(T,{lab:1})},ov:(T,u)=>{fitTxt(Q,W2/2,200,60,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1);leg(1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:CAM,env:(T)=>E('night',{fog:'#101a30',fogD:.03,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{stall(T)},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[4,6,10],[0,4.4,0],44],[[3.6,5.8,9],[0,4.4,0],40]],env:DAY,draw:(T,u)=>{stall(T,{lab:1});C(DADA,{x:-3.6,z:-2.4,yaw:.3,scale:.85,face:'laugh'},T)},ov:(T,u)=>{qOpts(T,1,L3,0);bigTxt('BIR YARIM? NOTO‘G‘RI!',170,'#ff2a2a',u,60)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{stall(T,{lab:1});C(DADA,{x:-3.6,z:-2.4,yaw:.2,scale:.85,face:'happy',aR:-2.4},T)},ov:(T,u)=>{qOpts(T,1,L3,1,1);bigTxt('TO‘G‘RI JAVOB: 2 KG!',170,'#22c55e',u,66)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[2.6,6,6.4],[2.6,3.6,0],42],[[2.4,5.8,5.6],[2.6,3.6,0],38]],env:DAY,draw:(T,u)=>{stall(T,{lab:1})},ov:(T,u)=>qNote(T,u,'YARIM G‘ISHT = 1 KG','DEMAK BUTUN G‘ISHT = 2 KG','#16a34a'),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-4,6.4,12],[-1,4,0],46],[[-4.4,6,10.6],[-1,4,0],42]],env:DAY,draw:(T,u)=>{stall(T,{lab:1});C(DADA,{x:-3.6,z:-2.4,yaw:.3,scale:.85,face:'laugh',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇','📤 Dadangga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{stall(T,{lab:1});C(DADA,{x:-3.6,z:-2.4,yaw:.2,scale:.85,face:'happy'},T)},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
