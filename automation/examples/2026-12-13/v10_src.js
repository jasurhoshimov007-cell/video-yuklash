// TAJRIBA: SOXTA BUVI — eshikda 3 ta bir xil buvi, bittasi soxta (oyoqlari teskari). javob: 3
const NB=(T,o={})=>E('night',Object.assign({fog:'#141c34',fogD:.012,amb:'#7a8ab0',sun:'#a8b8e0',lamp:'#ffe0a0',lampPos:[0,8,4]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[3,8,4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const KIDP={...KID,shirt:'#2f7de1'};
function porch(T,o={}){snowField();B(0,0,-6,18,8,.6,'#c9b48e');B(0,8,-5.6,19,.5,1.6,'#5a3a2a');door(0,-5.6,0,1,'#6b3f26',4.4,6.6);B(0,0,-5.4,4.2,6.4,.1,'#ffd890',.6);bulb(0,7.2,-5,1);B(0,-.3,-2,10,.4,7,'#8a8a8a')}
function grannies(T,o={}){for(let i=0;i<3;i++){const x=-3.2+i*3.2,fake=i==2;C(BUVI,{x,z:-1.6,yaw:0,scale:.85,face:fake&&o.ev?'evil':'calm',aR:sin(T*2+i)*.1},T);
 if(!fake){B(x-.4,0,-.7,.6,.34,1.2,'#2a1a10');B(x+.4,0,-.7,.6,.34,1.2,'#2a1a10')}
 if(fake){B(x-.4,0,-2.8,.6,.34,1.4,'#2a1a10',o.glow?.8:0);B(x+.4,0,-2.8,.6,.34,1.4,'#2a1a10',o.glow?.8:0)}
 if(o.lab)projTxt([x,6.2,-1.6],String(i+1),70,'#ffe14d',10)}}
function feet(T,u){ctx.save();ctx.globalAlpha=ease(clamp(u*3,0,1));txt('👣 OYOQLARIGA QARA!',W2/2,640,46,'#ffe14d',10);ctx.restore()}
const CAM=[[[0,5.4,13],[0,3,-2],50],[[0,5.2,12],[0,3,-2],46]];
const L3=['1. BIRINCHI BUVI','2. IKKINCHI BUVI','3. UCHINCHI BUVI'];
const S=[
 [{noSplit:1,cam:CAM,env:NB,draw:(T,u)=>{porch(T);grannies(T,{lab:1})},ov:(T,u)=>{hookTitle(['3 TA BUVI. BITTASI','HAQIQIY EMAS! 👵'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[0,4.6,4],[0,3.4,-6],46],[[0,4.4,3],[0,3.4,-6],40]],env:NB,shake:.012,draw:(T,u)=>{porch(T);C(KIDP,{x:1.6,z:1,yaw:PI,scale:.62,face:'scared'},T)},ov:(T,u)=>bigTxt('TAQ! TAQ! TAQ!',230,'#ff2a2a',u,70),sfx:[[0,'knock'],[.25,'knock'],[.5,'knock']]}],
 [{noSplit:1,cam:[[[-6,5,10],[0,3,-2],48],[[6,5,10],[0,3,-2],48]],env:NB,draw:(T,u)=>{porch(T);grannies(T,{lab:1})},ov:(T,u)=>bigTxt('UCHALASI BIR XIL!',230,'#ffe14d',u,64),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[7,2.4,1.6],[0,.4,-2],46],[[6.4,2.2,1.2],[0,.4,-2],42]],env:NB,draw:(T,u)=>{porch(T);grannies(T,{lab:1})},ov:(T,u)=>{feet(T,u);countRing(clamp(u*1.4+.4,0,1),330)},sfx:[[0,'tick'],[.33,'tick'],[.66,'tick']]}],
 [{noSplit:1,cam:CAM,env:NB,draw:(T,u)=>{porch(T);grannies(T,{lab:1})},ov:(T,u)=>{fitTxt('QAYSI BIRI SOXTA?',W2/2,200,58,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:CAM,env:(T)=>E('night',{fog:'#101a30',fogD:.03,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{porch(T);grannies(T)},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:CAM,env:NB,draw:(T,u)=>{porch(T);grannies(T,{lab:1})},ov:(T,u)=>{qOpts(T,1,L3,0);bigTxt('BIRINCHI? NOTO‘G‘RI!',170,'#ff2a2a',u,60)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[3.2,5,8],[3.2,3,-2],46],[[3.2,4.6,7],[3.2,3,-2],42]],env:NB,draw:(T,u)=>{porch(T);grannies(T,{lab:1})},ov:(T,u)=>{qBadge('3. UCHINCHI!','#22c55e',u,340);bigTxt('TO‘G‘RI JAVOB: 3!',200,'#22c55e',u,66)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[7,1.8,-4.4],[3.2,.3,-2.4],42],[[6.2,1.4,-4],[3.2,.3,-2.4],34]],env:RED,shake:.02,draw:(T,u)=>{porch(T);grannies(T,{ev:1,glow:1})},ov:(T,u)=>bigTxt('OYOQLARI TESKARI!',230,'#ff2a2a',u,66),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:CAM,env:RED,draw:(T,u)=>{porch(T);grannies(T,{ev:1,glow:1})},ov:(T,u)=>qAsk(T,u,'TOPGAN BO‘LSANG, IZOHGA YOZ! 👇','📤 Buvingga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:NB,draw:(T,u)=>{porch(T);grannies(T,{lab:1})},ov:(T,u)=>qEnd(T,u,'HAR KUNI YANGI TEST'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
