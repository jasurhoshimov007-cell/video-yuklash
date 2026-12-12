// JUMBOQ (3D): elektropoyezd shimolga, shamol janubga — tutun qayoqqa? javob: hech qayoqqa (elektropoyezdda tutun yo'q)
const DAY=(T)=>E('warm',{fog:'#e8e0c8',fogD:.006,amb:'#b8b8a8',sun:'#fff4d8'});
const KIDP={...KID,shirt:'#2f7de1'};
function rail(T){B(0,-.5,-20,160,.5,160,'#9ab060');B(0,-.4,0,160,.4,5,'#8a7a6a');for(let i=0;i<40;i++)B(-78+i*4,-.1,0,.6,.2,4.4,'#5a3a22');B(0,0,-1.4,160,.25,.25,'#9a9aa8');B(0,0,1.4,160,.25,.25,'#9a9aa8');
 for(let i=0;i<8;i++){const x=-56+i*16;B(x,0,-4,.4,10,.4,'#7a7a82');B(x,9.6,-2,.3,.3,4.4,'#7a7a82')}B(0,9.2,0,160,.08,.08,'#2a2a2a');
 for(let i=0;i<10;i++)tree(-60+i*13,-14-hash(i)*6,1.1,'#4a8a3a');sign(-18,6,'⬅ JANUB','#c0392b');sign(18,6,'SHIMOL ➡','#1a6ad0')}
function sign(x,z,t,col){B(x,0,z,.3,4,.3,'#888');B(x,4,z,6,1.6,.2,col);projTxt([x,4.8,z+.2],t,32,'#ffffff',4)}
function train(x,T){for(let k=0;k<3;k++){const cx=x-k*12.4;B(cx,.6,0,12,4.6,3.6,k==0?'#2a6ad0':'#3a7ae0');B(cx,5.2,0,12.2,.4,3.8,'#e8e8f0');B(cx,1.6,0,12.02,.5,3.62,'#f2c230');
 for(let w=0;w<4;w++)B(cx-4.2+w*2.8,3.2,1.82,1.8,1.2,.05,'#bfe6ff',.4);if(k==0){B(cx+6,2,0,.1,2.6,3,'#1a2a3a',.2);B(cx,5.4,0,.2,1.8,.2,'#333');BM(chain(M.T(cx-.5,7.2,0),M.RZ(.6)),.15,2.2,1.6,'#333');BM(chain(M.T(cx+.5,8.4,0),M.RZ(-.6)),.15,2.2,1.6,'#333')}}
 }
function ppl(T,f){B(0,-.3,6,60,.6,4,'#b8b0a0');C(KIDP,{x:1.6,z:6.4,yaw:-.3,scale:.62,face:f||'happy',aR:-2.2},T);C(BUVI,{x:-1.8,z:6.2,yaw:.3,scale:.85,face:f||'happy'},T)}
function windArrows(T,u){ctx.save();ctx.globalAlpha=ease(clamp(u*3,0,1));for(let i=0;i<3;i++){const y=520+i*70,x=((T*260+i*200)%900)-100;txt('⬅ 💨',W2-x,y,48,'#ffffff',6)}ctx.restore()}
function leg(u){const a=ease(clamp(u*4,0,1));ctx.save();ctx.globalAlpha=a;pill(W2/2-170,720,300,84,'rgba(0,0,0,.72)');fitTxt('🚆 SHIMOLGA ➡',W2/2-170,723,38,280,'#ffe14d',0);pill(W2/2+170,720,300,84,'rgba(0,0,0,.72)');fitTxt('💨 ⬅ JANUBGA',W2/2+170,723,38,280,'#ffffff',0);ctx.restore()}
const CAM=[[[0,4.6,17],[0,3.6,2],46],[[0,4.4,15.6],[0,3.6,2],42]];
const L3=['1. SHIMOLGA','2. JANUBGA','3. HECH QAYOQQA'];const Q='TUTUN QAYOQQA KETADI?';
const S=[
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(lerp(-4,6,u),T)},ov:(T,u)=>{leg(u);windArrows(T,u);hookTitle(['TUTUN QAYOQQA','KETADI? 🚆'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[3,4,13],[0,3,4],44],[[2.4,4,12],[0,3,4],40]],env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(lerp(0,3,u),T)},ov:(T,u)=>bigTxt('SEN BUVINGNIKIGA KETYAPSAN',230,'#ffffff',u,52),sfx:[[0,'engine'],[.4,'whoosh']]}],
 [{noSplit:1,cam:[[[-14,10,20],[0,4,0],46],[[-12,9,18],[2,4,0],42]],env:DAY,draw:(T,u)=>{rail(T);train(lerp(-6,8,u),T)},ov:(T,u)=>{windArrows(T,u);leg(u)},sfx:[[0,'whoosh'],[.5,'ding']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(4,T)},ov:(T,u)=>{fitTxt(Q,W2/2,200,58,660,'#ffe14d',12);bigTxt('🤔',330,'#ffffff',u,110);leg(1)},sfx:[[0,'pop'],[.4,'ding']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(4,T)},ov:(T,u)=>{fitTxt(Q,W2/2,200,58,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1);leg(1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:CAM,env:(T)=>E('night',{fog:'#101a30',fogD:.03,amb:'#2a3a5a',sun:'#3a4a6a'}),draw:(T,u)=>{rail(T);ppl(T);train(4,T)},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(4,T)},ov:(T,u)=>{qOpts(T,1,L3,1);bigTxt('JANUBGA? NOTO‘G‘RI!',170,'#ff2a2a',u,60)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(4,T)},ov:(T,u)=>{qOpts(T,1,L3,2,1);bigTxt('TO‘G‘RI: HECH QAYOQQA!',170,'#22c55e',u,58)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[8,7,14],[4,6,0],44],[[7,7.4,12],[4,6.6,0],38]],env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(4,T)},ov:(T,u)=>qNote(T,u,'ELEKTROPOYEZD TOK BILAN YURADI','UNDA TUTUN YO‘Q! ⚡','#16a34a'),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-3,4,13],[0,3,4],44],[[-2.6,4,12],[0,3,4],40]],env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(2,T)},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇','📤 Do‘stingga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:CAM,env:DAY,draw:(T,u)=>{rail(T);ppl(T);train(4,T)},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
