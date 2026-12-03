// SOCH — onam: kechasi sochingni tarama; tunda kimdir taradi, taroqda oppoq sochlar
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.016,amb:'#5a6494',sun:'#7a88b8',lamp:'#ffd890',lampPos:[0,8.5,-2]},o));
const DK=(T)=>NB(T,{amb:'#2a3050',sun:'#3a4470',lamp:'#202840'});
const DAY=(T)=>E('warm',{fog:'#e8dcc8',fogD:.01,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.025,amb:'#6a2a32',sun:'#8a3a40',lampPos:[0,8,-4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
function br(T,o={}){bedroom({night:!o.day,bedCol:'#d84a7a'},T);B(-6,0,-9.6,3,.1,.6,'#5a3a22');if(o.comb!==false){B(-5.6,7.35,-9.7,1,.22,.35,'#c0392b');if(o.hair)for(let i=0;i<5;i++)B(-6.2+i*.3,6.2+hash(i)*.3,-9.55,.05,1.3+hash(i+2)*.4,.05,'#f6f6f6',.5)}}
function lie(T,f){C(KID,{x:4,y:2.1,z:-5.6,yaw:0,lean:-PI/2,scale:.65,face:f||'sleep'},T)}
function ghost(T,o={}){C({...WHITEHAIR,eyeGlow:'#ff2020'},{x:4,z:-10.2,yaw:0,scale:.9,face:o.face||'calm',headPitch:.5,aL:-1.3,aR:-1.3+sin(T*3)*.25},T)}
const S=[
 [{noSplit:1,cam:[[[-2,5.4,9],[1,3,-4],50],[[-1.4,5,7],[1.2,3,-4],44]],env:NB,draw:(T,u)=>{br(T);C(ONA,{x:-1.5,z:-2,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:2,z:-1,yaw:-.4,scale:.65,face:'scared',aL:-2.8+sin(T*8)*.2},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','KECHASI SOCHINGNI TARAMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-1,4,3],[3,2.4,-4],48],[[-.4,3.8,2],[3,2.4,-4],42]],env:NB,draw:(T,u)=>{br(T,{comb:false});C(KID,{x:1.2,z:-3,yaw:-.5,scale:.65,face:'calm',aR:-2.9+sin(T*6)*.25,aL:-.3},T)},ov:(T,u)=>bigTxt('KECHASI SOCHIMNI TARADIM',230,'#ffffff',u,62),sfx:[[0,'slide'],[.4,'slide'],[.7,'slide']]}],
 [{noSplit:1,cam:[[[-2,6,2],[-5.6,6.8,-9.7],44],[[-3,6.4,-2],[-5.6,7,-9.7],38]],env:DK,draw:(T,u)=>br(T),ov:(T,u)=>bigTxt('TAROQ — TOKCHADA. CHIROQ O‘CHDI',230,'#ffe14d',u,52),sfx:[[0,'click'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[-4,7,6],[3,1.6,-5],48],[[-3.4,6.6,5],[3,1.6,-5],44]],env:DK,draw:(T,u)=>{br(T);lie(T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,5.4,-2],[4,2.2,-7.6],50],[[.8,5,-3],[4,2.2,-7.6],44]],env:DK,shake:.03,draw:(T,u)=>{br(T);lie(T,'scared')},ov:(T,u)=>bigTxt('BOSHIMDA NIMADIR YURDI...',230,'#ffffff',u,64),sfx:[[0,'slide'],[.4,'slide'],[.7,'heart']]}],
 [{noSplit:1,cam:[[[-1.4,7,1.6],[4,3,-8.4],50],[[-.6,6.6,0],[4,3.2,-8.4],44]],env:RED,draw:(T,u)=>{br(T);lie(T,'scared');ghost(T,{face:'glow'})},ov:(T,u)=>bigTxt('KIMDIR SOCHIMNI TARARDI!',230,'#ff2a2a',u,66),flash:(u)=>u<.05?.45:0,sfx:[[0,'stinger'],[.3,'slide'],[.6,'slide']]}],
 [{noSplit:1,cam:[[[6.4,5.4,-2],[4,2.2,-7.6],46],[[6,5,-3],[4,2.2,-7.6],40]],env:DK,draw:(T,u)=>{br(T);lie(T,'sleep')},ov:(T,u)=>bigTxt('KO‘ZIMNI OCHOLMADIM',230,'#ffffff',u,66),sfx:[[0,'heart'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[-3.4,7,-5.4],[-5.8,6.6,-9.7],40],[[-4,7,-6.6],[-5.8,6.7,-9.7],32]],env:DAY,draw:(T,u)=>br(T,{day:1,hair:1}),ov:(T,u)=>bigTxt('TAROQDA OPPOQ SOCHLAR!',230,'#ff2a2a',u,66),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.4,'heart']]}],
 [{at:0,cam:[[[-1,5.4,6],[-4,3,-6],46],[[-1.4,5,4.6],[-4,3,-6],42]],env:DAY,draw:(T,u)=>{br(T,{day:1,hair:1});C(ONA,{x:-5.4,z:-5,yaw:.3,scale:.9,face:'shock'},T);C(KID,{x:-2.6,z:-4,yaw:-.4,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('UYDA HECH KIM OQ SOCHLI EMAS',230,'#ffffff',u,56),sfx:[[0,'whoosh']]},
  {at:.55,cam:[[[2,5,8.6],[9.4,3.6,3],44],[[3,4.8,8],[9.4,3.8,3],38]],env:RED,shake:.05,draw:(T,u)=>{br(T,{hair:1});C({...WHITEHAIR,eyeGlow:'#ff2020'},{x:9.4,z:3,yaw:-PI/2-.5,scale:.9,face:'evil'},T)},ov:(T,u)=>bigTxt('...HOZIRCHA',230,'#ff2a2a',u,80),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[1,5,9],[9.4,3.4,3],46],[[1.6,4.9,8.6],[9.4,3.4,3],42]],env:RED,draw:(T,u)=>{br(T,{hair:1});C({...WHITEHAIR,eyeGlow:'#ff2020'},{x:9.4,z:3,yaw:-PI/2-.5,scale:.9,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,0,'Kechasi taramoqchi bo‘lsangiz','Taramasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[1.6,4.9,8.6],[9.4,3.4,3],42],[[1.9,4.9,8.4],[9.4,3.4,3],40]],env:RED,draw:(T,u)=>{br(T,{hair:1});C({...WHITEHAIR,eyeGlow:'#ff2020'},{x:9.4,z:3,yaw:-PI/2-.5,scale:.9,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,1,'Kechasi taramoqchi bo‘lsangiz','Taramasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.4});
