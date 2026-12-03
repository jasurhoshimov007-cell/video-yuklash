// OXIRGI PARTA — ustoz: oxirgi partaga o'tirma; yelkamdan turtdi, "Tur. Bu mening joyim", jurnalda ismim o'chirilgan
const NB=(T,o={})=>E('night',Object.assign({fog:'#1a2028',fogD:.014,amb:'#7a8494',sun:'#a0a8b8',lamp:'#f0f4ff',lampPos:[0,10,0]},o));
const DAYC=(T)=>E('day',{fog:'#dfe8f0',fogD:.008,amb:'#9aa3b8',sun:'#fff1d0',lamp:'#ffffff',lampPos:[0,10,0]});
const COLD=(T)=>E('nightCold',{fog:'#9ab8d8',fogD:.02,amb:'#7a90b8',sun:'#a8c8f0',lamp:'#c8e0ff',lampPos:[7,9,8]});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[7,9,6],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const PX=7,PZ=8;
function cls(T){classroom({winGlow:'#9ac8ff'},T)}
function pupils(T){const L=[LK.boy,LK.girl,LK.kid,{...LK.girl,shirt:'#3aa65a',dress:'#2a8a4a'},{...LK.boy,shirt:'#e8c040'},LK.kid];let k=0;
 for(let r=0;r<3;r++)for(let c=0;c<3;c++){if(r==2&&c==2)continue;C(L[k%6],{x:-7+c*7,y:1.5,z:-4+r*6+2,yaw:PI,scale:.6,sit:1,face:'calm',seed:k},T);k++}}
const ME=(T,o={})=>C(KID,Object.assign({x:PX,y:1.5,z:PZ+2,yaw:PI,scale:.62,sit:1,face:'calm'},o),T);
const S=[
 [{noSplit:1,cam:[[[-6,6,6],[2,3,-8],50],[[-5,5.6,4],[2,3.2,-8],44]],env:DAYC,draw:(T,u)=>{cls(T);C(USTOZA,{x:-1,z:-9,yaw:.3,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:2.6,z:-7.4,yaw:-.4,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['USTOZ AYTDI:','OXIRGI PARTAGA O‘TIRMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-2,6,-11],[4,2,8],52],[[-1,5.6,-10],[5,2,8],46]],env:DAYC,draw:(T,u)=>{cls(T);pupils(T);C(KID,{x:lerp(-11,PX-2,u),z:lerp(-9,PZ+.4,u),yaw:lerp(PI/2,.6,u),scale:.65,face:'calm',...walk(T)},T)},ov:(T,u)=>bigTxt('BO‘SH JOY — FAQAT OXIRGI PARTA',230,'#ffffff',u,54),sfx:[[0,'door'],[.3,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[PX-4,5,PZ-3],[PX,2.4,PZ+1.4],46],[[PX-3.4,4.8,PZ-2],[PX,2.4,PZ+1.4],42]],env:COLD,draw:(T,u)=>{cls(T);ME(T,{face:'scared'})},ov:(T,u)=>{bigTxt('PARTA MUZDEK ❄️',230,'#bfe6ff',u,76);motes(T,'#e8f4ff',40,.5)},sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,7,-12],[2,2.4,6],52],[[0,6.6,-11],[2,2.4,6],48]],env:DAYC,draw:(T,u)=>{cls(T);pupils(T);ME(T);C(USTOZA,{x:-2,z:-10,yaw:.2,scale:.9,face:'talk'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[PX+3.6,4.6,PZ-1.6],[PX,3,PZ+2.6],46],[[PX+3.2,4.4,PZ-1],[PX,3,PZ+2.6],42]],env:NB,shake:.03,draw:(T,u)=>{cls(T);ME(T,{face:u>.4?'shock':'calm'});C(GHGIRL,{x:PX,z:PZ+4.4,yaw:PI,scale:.62,face:'glow',aL:-1.4},T)},ov:(T,u)=>bigTxt('KIMDIR YELKAMDAN TURTDI',230,'#ffffff',u,60),sfx:[[0,'thud'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[PX-3,4.4,PZ-2],[PX,3,PZ+4.5],48],[[PX-2.6,4.2,PZ-1.4],[PX,3,PZ+4.5],42]],env:NB,shake:.05,draw:(T,u)=>{cls(T);ME(T,{face:'shock',headYaw:PI*.8})},ov:(T,u)=>bigTxt('ORQAMDA — FAQAT DEVOR',230,'#ff2a2a',u,66),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[PX,6,PZ+1.4],[PX,2.2,PZ-.4],44],[[PX,5.4,PZ+1],[PX,2.2,PZ-.2],38]],env:NB,draw:(T,u)=>{cls(T);openBook(PX,2.38,PZ)},ov:(T,u)=>textCard(T,u,['Daftarimda','begona xat...'],{y:440}),sfx:[[0,'slide'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[PX,6,PZ+1.4],[PX,2.2,PZ-.4],40],[[PX,5.2,PZ+.8],[PX,2.2,PZ-.2],34]],env:RED,shake:.05,draw:(T,u)=>{cls(T);openBook(PX,2.38,PZ)},ov:(T,u)=>textCard(T,u,['TUR.','BU MENING JOYIM.'],{y:440,redLast:1}),flash:(u)=>u<.06?.5:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{at:0,cam:[[[-2,5,-4],[-1,3.8,-10],46],[[-1.6,4.8,-5],[-1,3.8,-10],40]],env:DAYC,draw:(T,u)=>{cls(T);C(USTOZA,{x:-1,z:-10,yaw:0,scale:.9,face:'shock',item:'notebook',aR:-1.4},T)},ov:(T,u)=>textCard(T,u,['7-B SINF JURNALI','13. Jasur  ✗','13. Nodira (1999)'],{y:430,redLast:1}),sfx:[[0,'slide'],[.4,'stinger']]},
  {at:.6,cam:[[[PX-1.6,3.8,PZ-3],[PX,3,PZ+2],44],[[PX-1.2,3.6,PZ-2.2],[PX,3,PZ+2],38]],env:RED,shake:.05,draw:(T,u)=>{cls(T);C(GHGIRL,{x:PX,y:1.5,z:PZ+2,yaw:PI,scale:.62,sit:1,face:'evil'},T)},ov:(T,u)=>bigTxt('ENDI U MENING JOYIMDA',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[PX-3,4.6,PZ-5],[PX,2.8,PZ+2],46],[[PX-2.8,4.5,PZ-4.6],[PX,2.8,PZ+2],42]],env:RED,draw:(T,u)=>{cls(T);C(GHGIRL,{x:PX,y:1.5,z:PZ+2,yaw:PI,scale:.62,sit:1,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,0,'Oxirgi partaga o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[PX-2.8,4.5,PZ-4.6],[PX,2.8,PZ+2],42],[[PX-2.7,4.5,PZ-4.4],[PX,2.8,PZ+2],40]],env:RED,draw:(T,u)=>{cls(T);C(GHGIRL,{x:PX,y:1.5,z:PZ+2,yaw:PI,scale:.62,sit:1,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,1,'Oxirgi partaga o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
