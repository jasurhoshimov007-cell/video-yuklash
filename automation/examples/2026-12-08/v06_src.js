// JUMBOQ (3D): 3 ta dori, har yarim soatda bittadan — necha daqiqada tugaydi? javob 60
const DAY=(T)=>E('warm',{fog:'#f6d9a8',fogD:.006});
const DOC={...LK.teacher,coat:'#f4f4f4',tie:undefined,shirt:'#8ac8e8'};
const L3=['1. 60 DAQIQA','2. 90 DAQIQA','3. 120 DAQIQA'];
function pills(n,o={}){for(let i=0;i<3;i++){if(i<3-n)continue;B(-5.8+i*.8,2.75,.2,.5,.3,.5,i%2?'#ff4a6a':'#f4f4f4',.4)}B(-3.8,2.75,.2,.6,1.2,.6,'#bfe6ff',.3)}
function room1(T,n=3){bedroom({});pills(n);C(BUVI,{x:2.4,z:-4.4,y:1.4,yaw:-.2,sit:1,scale:.85,face:'calm'},T)}
function clockBig(t,u,col='#ffffff'){const a=ease(clamp(u*4,0,1));ctx.save();ctx.globalAlpha=a;pill(W2/2,700,380,110,'rgba(0,0,0,.72)');txt('⏰ '+t,W2/2,704,64,col,0);ctx.restore()}
const BASE=(T,f)=>{room1(T);C(DOC,{x:-1,z:-1,yaw:.9,scale:.85,face:f||'calm'},T)};
const S=[
 [{noSplit:1,cam:[[[-4,7,12],[0,3,-3],50],[[-3.4,6.6,10.4],[0,3,-3],46]],env:DAY,draw:(T,u)=>{BASE(T,'happy')},ov:(T,u)=>{hookTitle(['3 TA DORI.','NECHA DAQIQADA? 💊'],u*.5+.35);hookPulse(T);emo(T,u,['💊','💊','💊'],560,110)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[2,5.6,6],[-1,4,-1],44],[[1.4,5.4,5],[-1,4.2,-1],38]],env:DAY,draw:(T,u)=>{BASE(T,'talk')},ov:(T,u)=>bigTxt('HAR 30 DAQIQADA BITTA!',230,'#ffe14d',u,62),sfx:[[0,'whoosh'],[.4,'ding']]}],
 [{noSplit:1,cam:[[[-2,5,4],[2.4,3.6,-4.4],44],[[-1.4,4.8,3],[2.4,3.8,-4.4],38]],env:DAY,draw:(T,u)=>{room1(T,2);C(BUVI,{x:2.4,z:-4.4,y:1.4,yaw:-.2,sit:1,scale:.85,face:'happy',aR:-2.4},T)},ov:(T,u)=>{bigTxt('1-DORI: DARHOL',230,'#ffffff',u,64);clockBig('00:00',u)},sfx:[[0,'pop'],[.4,'ding']]}],
 [{noSplit:1,cam:[[[-4,7,12],[0,3,-3],46],[[-3.6,6.8,11],[0,3,-3],42]],env:DAY,draw:(T,u)=>{BASE(T)},ov:(T,u)=>{fitTxt('3 TA DORI NECHA DAQIQADA TUGAYDI?',W2/2,200,54,660,'#ffe14d',12);qOpts(T,u,L3,-1)},sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-3.6,6.8,11],[0,3,-3],42],[[-3.2,6.6,10],[0,3,-3],38]],env:DAY,draw:(T,u)=>{BASE(T)},ov:(T,u)=>{fitTxt('3 TA DORI NECHA DAQIQADA TUGAYDI?',W2/2,200,54,660,'#ffe14d',12);qOpts(T,1,L3,-1)},sfx:[[0,'pop'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[-4,7,12],[0,3,-3],46],[[-3.4,6.4,10],[0,3,-3],40]],env:DAY,draw:(T,u)=>{BASE(T)},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[2,5.6,6],[-1,4,-1],42],[[1.6,5.4,5.2],[-1,4.2,-1],36]],env:DAY,draw:(T,u)=>{BASE(T,'laugh')},ov:(T,u)=>{qOpts(T,1,L3,1);bigTxt('90? NOTO‘G‘RI!',170,'#ff2a2a',u,68)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[-4,7,12],[0,3,-3],48],[[-3.6,6.8,11],[0,3,-3],44]],env:DAY,draw:(T,u)=>{room1(T,0);C(DOC,{x:-1,z:-1,yaw:.9,scale:.85,face:'happy',aR:-2.4},T)},ov:(T,u)=>{qOpts(T,1,L3,0,1);bigTxt('TO‘G‘RI JAVOB: 60!',170,'#22c55e',u,70)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[-2,5,4],[2.4,3.6,-4.4],42],[[-1.6,4.8,3.4],[2.4,3.8,-4.4],38]],env:DAY,draw:(T,u)=>{room1(T,0);C(BUVI,{x:2.4,z:-4.4,y:1.4,yaw:-.2,sit:1,scale:.85,face:'happy',aR:-2.4},T)},ov:(T,u)=>{const k=Math.min(2,Math.floor(u*3));clockBig(['00:00 💊','00:30 💊','01:00 💊'][k],1,'#ffe14d');qNote(T,u,'DARHOL + 30 + 30','= 60 DAQIQA!','#22a04a')},sfx:[[0,'pop'],[.33,'pop'],[.66,'pop']]}],
 [{noSplit:1,cam:[[[-4,6.4,10],[0,3.4,-3],46],[[-3.6,6,9],[0,3.4,-3],42]],env:DAY,draw:(T,u)=>{room1(T,0);C(DOC,{x:-1,z:-1,yaw:.9,scale:.85,face:'happy',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇','📤 Buvingga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[-3.6,6,9],[0,3.4,-3],42],[[-3.4,5.8,8.4],[0,3.4,-3],40]],env:DAY,draw:(T,u)=>{room1(T,0);C(DOC,{x:-1,z:-1,yaw:.9,scale:.85,face:'happy'},T)},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
