// TAJRIBA: 3 SOVG'A — birini tanla, yangi yilingni aytadi (izohga 1/2/3); 10 gap
const WARM=(T)=>E('warm',{fog:'#3a2a40',fogD:.006,amb:'#c0a8b0',sun:'#ffe8d0',lamp:'#ffd090',lampPos:[0,8,4]});
const KIDP={...KID,shirt:'#2f7de1'};
const BX=[['#e02a3a','#ffe14d'],['#2a6ad0','#ffffff'],['#e8b020','#c0392b']];
function archa(x,z,T){B(x,0,z,.6,1.2,.6,'#5a3a20');for(let i=0;i<4;i++){const s=4.4-i*.9;B(x,1.2+i*1.4,z,s,1.5,s,'#1f6a32')}B(x,6.8,z,.6,.6,.6,'#ffd23a',1.6);
 for(let i=0;i<14;i++){const a=i*2.4,r=2-(i%4)*.42,y=1.8+(i%4)*1.4;const on=(Math.floor(T*3)+i)%3!==0;B(x+Math.cos(a)*r,y,z+Math.sin(a)*r,.3,.3,.3,['#ff3a3a','#3aa0ff','#ffe03a','#3aff7a'][i%4],on?1.6:.1)}}
function boxes(T,o={}){for(let i=0;i<3;i++){const x=-4.2+i*4.2,[c,r]=BX[i],op=o.open===i,hl=o.sel===i?(.4+.4*sin(T*8)):0;const by=op?0:sin(T*3+i)*.1;
 B(x,by,0,2.6,2.6,2.6,c,hl);B(x,by,0,.4,2.62,2.62,r);B(x,by,0,2.62,2.62,.4,r);
 if(op){BM(chain(M.T(x-1.6,3.4,0),M.RZ(.8)),2.9,.4,2.9,c)}else{B(x,2.6+by,0,2.9,.4,2.9,c);B(x,3+by,0,.9,.5,.9,r)}
 if(o.lab)projTxt([x,4.6,0],String(i+1),70,'#ffffff',10)}}
function scene(T,o={}){room({W:26,D:24,H:11,wall:'#3a2a5a',wall2:'#32244e',floor:'#6a4a3a'});carpet(0,0,16,10,'#7a1a3a','#e8b04a');archa(-8,-8,T);archa(8,-8,T);
 for(let i=0;i<20;i++)B(-12+i*1.25,9.6,-11.6,.4,.4,.2,['#ff3a3a','#3aa0ff','#ffe03a','#3aff7a'][i%4],(Math.floor(T*4)+i)%2?1.6:.2);boxes(T,o)}
function reveal(T,u,em,t1,t2,col){const a=ease(clamp(u*4,0,1));ctx.save();ctx.globalAlpha=a;ctx.font='180px "Noto Color Emoji"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(em,W2/2,430+(1-a)*80);ctx.restore();bigTxt(t1,200,col,u,64);if(t2)bigTxt(t2,620,'#ffffff',clamp(u-.15,0,1),50)}
const CAM=[[[0,6.6,17],[0,3,0],48],[[0,6.4,15.6],[0,3,0],46]];
const S=[
 [{noSplit:1,cam:CAM,env:WARM,draw:(T,u)=>{scene(T,{lab:1})},ov:(T,u)=>{hookTitle(['BIRINI TANLA! 🎁','YANGI YILINGNI AYTADI'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-8,6,10],[0,2.6,0],46],[[8,6,10],[0,2.6,0],46]],env:WARM,draw:(T,u)=>{scene(T,{lab:1})},ov:(T,u)=>bigTxt('QIZIL, KO‘K VA OLTIN 🎁',230,'#ffe14d',u,60),sfx:[[0,'whoosh'],[.4,'bell']]}],
 [{noSplit:1,cam:CAM,env:WARM,draw:(T,u)=>{scene(T,{lab:1});C(KIDP,{x:0,z:4.4,yaw:0,scale:.62,face:'happy',aR:-2.4},T)},ov:(T,u)=>bigTxt('RAQAMINI YODDA TUT! 🧠',230,'#ffffff',u,58),sfx:[[0,'pop'],[.5,'ding']]}],
 [{noSplit:1,cam:CAM,env:WARM,draw:(T,u)=>{scene(T,{lab:1})},ov:(T,u)=>subPill(T,u),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[-4.2,5,7],[-4.2,2.4,0],44],[[-4.2,4.6,6],[-4.2,2.4,0],40]],env:WARM,draw:(T,u)=>{scene(T,{open:0,sel:0})},ov:(T,u)=>reveal(T,u,'❤️','1 — QIZIL QUTI','KATTA SEVGI KELADI!','#ff4a5a'),sfx:[[0,'pop'],[.2,'tada']]}],
 [{noSplit:1,cam:[[[0,5,7],[0,2.4,0],44],[[0,4.6,6],[0,2.4,0],40]],env:WARM,draw:(T,u)=>{scene(T,{open:1,sel:1})},ov:(T,u)=>reveal(T,u,'✈️','2 — KO‘K QUTI','SAYOHAT VA YANGI DO‘STLAR!','#4ab0ff'),sfx:[[0,'pop'],[.2,'tada']]}],
 [{noSplit:1,cam:[[[4.2,5,7],[4.2,2.4,0],44],[[4.2,4.6,6],[4.2,2.4,0],40]],env:WARM,draw:(T,u)=>{scene(T,{open:2,sel:2})},ov:(T,u)=>reveal(T,u,'💰','3 — OLTIN QUTI','KO‘P PUL VA OMAD!','#ffd23a'),sfx:[[0,'pop'],[.2,'tada']]}],
 [{noSplit:1,cam:CAM,env:WARM,draw:(T,u)=>{scene(T,{lab:1});C(KIDP,{x:0,z:4.4,yaw:0,scale:.62,face:'laugh',aR:-2.4},T)},ov:(T,u)=>{bigTxt('QAYSINI TANLADING?',200,'#ffe14d',u,60);emo(T,u,['1️⃣','2️⃣','3️⃣'],380,110);bigTxt('IZOHGA YOZ! 👇',560,'#ffffff',u,56)},sfx:[[0,'ding'],[.3,'pop'],[.5,'pop'],[.7,'pop']]}],
 [{noSplit:1,cam:[[[3,5.6,12],[0,2.6,0],46],[[2.4,5.2,10.6],[0,2.6,0],42]],env:WARM,draw:(T,u)=>{scene(T,{lab:1});C(KIDP,{x:-1,z:4.4,yaw:.3,scale:.62,face:'happy',aR:-2.4},T)},ov:(T,u)=>qAsk(T,u,'DO‘STING QAYSINI TANLAYDI?','📤 Do‘stingga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:WARM,draw:(T,u)=>{scene(T,{lab:1})},ov:(T,u)=>qEnd(T,u,'HAR KUNI YANGI TEST'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
