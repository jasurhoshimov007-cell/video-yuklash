// JUMBOQ (3D): to'yxonada 10 ta sham yonardi, shamol 3 tasini o'chirdi — ertalab nechtasi qoladi? javob 3 (yonganlari erib tugaydi)
const EVE=(T)=>E('night',{fog:'#20142a',fogD:.008,amb:'#a890b8',sun:'#e8d0f0',lamp:'#ffd890',lampPos:[0,10,6]});
const MORN=(T)=>E('warm',{fog:'#f0dcc0',fogD:.006,amb:'#c0b098',sun:'#fff0d0'});
const OUT=[2,5,8];
function candle(x,z,T,h,lit,smoke){B(x,2.6,z,.3,h,.3,'#f4f0e0');B(x,2.6+h,z,.05,.16,.05,'#222');if(lit){const f=1+.15*sin(T*18+x*3);B(x,2.72+h,z,.3,.6*f,.3,'#ff9a10',2.2);B(x,2.8+h,z,.14,.32*f,.14,'#fff2a0',2.6)}else if(smoke){for(let k=0;k<3;k++)B(x+sin(T*2+k)*.15,2.9+h+((T*.9+k*.5)%1.5),z,.18,.18,.18,'#9a9aa8',.2)}}
function tbl(T,o={}){hall({},T);B(0,0,6,11,2.6,2.6,'#f2eee6');B(0,2.6,6,11.4,.06,3,'#c83a5a',.05);
 for(let i=0;i<10;i++){const x=-4.5+i,out=o.out&&OUT.includes(i);const h=o.morn?(out?1:.08):1;candle(x,6,T,h,!o.morn&&!out,out&&!o.morn)}
 if(o.tag)for(let i=0;i<10;i++)projTxt([-4.5+i,4.8,6],String(i+1),34,'#ffe14d',6)}
const KIDA={...KID,shirt:'#2a2a3a',tie:'#c02a2a'};const GIRL={...LK.girl,shirt:'#f2c94c',dress:'#e0a830'};
const PPL=(T,f,o={})=>{C(KIDA,{x:-2.4,z:3.2,yaw:.2,scale:.62,face:f||'happy',aR:o.ar||0},T);C(GIRL,{x:2.4,z:3.2,yaw:-.2,scale:.6,face:f||'happy'},T)};
const L3=['1. UCHTA','2. YETTITA','3. O‘NTA'];
const Q='ERTALAB NECHTA SHAM QOLADI?';
const CAM=[[[0,7,19],[0,3.2,5],48],[[0,6.6,17.6],[0,3.2,5],44]];
const S=[
 [{noSplit:1,cam:[[[0,6.4,16],[0,3.4,5],50],[[0,6,14.4],[0,3.4,5],46]],env:EVE,draw:(T,u)=>{tbl(T);PPL(T,'happy')},ov:(T,u)=>{hookTitle(['10 TA SHAM YONARDI.','NECHTASI QOLADI? 🕯️'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{at:0,cam:[[[10,8,18],[0,2.4,0],48],[[8,7,15],[0,2.4,2],44]],env:EVE,draw:(T,u)=>{tbl(T);PPL(T,'happy')},ov:(T,u)=>bigTxt('TO‘YXONA, KECHA',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'cheer']]},
  {at:.5,cam:[[[0,5,11],[0,3.4,6],46],[[0,4.8,10],[0,3.4,6],42]],env:EVE,draw:(T,u)=>{tbl(T,{tag:1})},ov:(T,u)=>bigTxt('STOLDA 10 TA SHAM',230,'#ffe14d',u,64),sfx:[[0,'pop'],[.3,'ding']]}],
 [{noSplit:1,cam:[[[-5,5,11],[0,3.4,6],46],[[-4,4.8,10],[0,3.4,6],40]],env:EVE,draw:(T,u)=>{tbl(T,{out:u>.4});if(u<.6)for(let i=0;i<6;i++)B(-9+u*20+i*1.6,4+sin(i)*1.2,6+hash(i)*2,1.2,.06,.06,'#ffffff',.8)},ov:(T,u)=>bigTxt('SHAMOL 3 TASINI O‘CHIRDI!',230,'#ffffff',u,58),sfx:[[0,'whoosh'],[.4,'whoosh']]}],
 [{noSplit:1,cam:CAM,env:EVE,draw:(T,u)=>{tbl(T,{out:1});PPL(T,'calm')},ov:(T,u)=>{fitTxt(Q,W2/2,200,52,660,'#ffe14d',12);qOpts(T,u*1.4,L3,-1)},sfx:[[0,'pop'],[.25,'pop'],[.5,'pop']]}],
 [{noSplit:1,cam:[[[0,6.6,17.6],[0,3.2,5],44],[[0,6.4,16.6],[0,3.2,5],40]],env:EVE,draw:(T,u)=>{tbl(T,{out:1});PPL(T,'calm')},ov:(T,u)=>{fitTxt(Q,W2/2,200,52,660,'#ffe14d',12);qOpts(T,1,L3,-1)},sfx:[[0,'pop'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:CAM,env:EVE,draw:(T,u)=>{tbl(T,{out:1})},ov:(T,u)=>{countRing(u,330);fitTxt('IZOHGA YOZ! 👇',W2/2,560,56,660,'#ffe14d',12)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[-1,5.6,12],[-2.4,4,3.2],42],[[-1.2,5.4,11],[-2.4,4.2,3.2],38]],env:EVE,draw:(T,u)=>{tbl(T,{out:1});PPL(T,'laugh')},ov:(T,u)=>{qOpts(T,1,L3,1);bigTxt('YETTI? NOTO‘G‘RI!',170,'#ff2a2a',u,66)},sfx:[[0,'error']]}],
 [{noSplit:1,cam:[[[0,6,14],[0,3,5],46],[[0,5.8,13],[0,3,5],40]],env:MORN,draw:(T,u)=>{tbl(T,{out:1,morn:1})},ov:(T,u)=>{qOpts(T,1,L3,0,1);bigTxt('TO‘G‘RI JAVOB: 3!',170,'#22c55e',u,70)},sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[4,6,15],[0,3,5],44],[[3.4,5.8,14],[0,3,5],40]],env:MORN,draw:(T,u)=>{tbl(T,{out:1,morn:1});PPL(T,'happy')},ov:(T,u)=>qNote(T,u,'YONGAN 7 TASI ERIB TUGADI','O‘CHGAN 3 TASI QOLDI!','#22a055'),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,7,19],[0,3,5],46],[[0,6.6,18],[0,3,5],42]],env:MORN,draw:(T,u)=>{tbl(T,{out:1,morn:1});PPL(T,'happy',{ar:-2.4})},ov:(T,u)=>qAsk(T,u,'JAVOBINGNI IZOHGA YOZ! 👇'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[0,7,19],[0,3,5],44],[[0,6.8,18.4],[0,3,5],42]],env:MORN,draw:(T,u)=>{tbl(T,{out:1,morn:1});PPL(T,'happy')},ov:(T,u)=>qEnd(T,u),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
