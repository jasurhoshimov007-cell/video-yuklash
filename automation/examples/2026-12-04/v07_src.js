// TELEVIZOR — buvim: tunda o'zi yonsa o'chirma; kursidan kimdir turdi; vilka ulanmagan
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.016,amb:'#4a5484',sun:'#6a78a8',lamp:'#c8d0ff',lampPos:[5,6,-8]},o));
const TVL=(T)=>NB(T,{lamp:noise1(T*30)>0?'#dce0ff':'#8088b0',amb:'#3a4470'});
const WARM=(T)=>E('warm',{fog:'#e8dcc8',fogD:.012,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.025,amb:'#6a2a32',sun:'#8a3a40',lampPos:[5,6,-8],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const TX=5,TZ=-10.6;
function lr(T,o={}){livingRoom({night:!o.day,table:false},T);tv(TX,3.2,TZ,T,{on:o.on});socket(10.6,1.2,-11.7);if(o.plug){B(7,0,-9.9,3.4,.08,.14,'#111');B(9,0,-10.2,.5,.3,.35,'#e8e8e8')};chair(4.4,-3,PI,{})}
const SIT=(T,o={})=>C({...GHOST,eyeGlow:'#ff2020'},{x:4.4,y:o.y||.6,z:-3.1,yaw:PI,scale:.9,sit:1,face:o.face||'glow',headYaw:o.hy||0},T);
const S=[
 [{noSplit:1,cam:[[[-2,5.4,9],[2,3,-6],50],[[-1.4,5,7],[2,3.2,-6],44]],env:TVL,draw:(T,u)=>{lr(T,{on:1});C(BUVI,{x:-2,z:-2,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:1,z:0,yaw:-.5,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['BUVIM AYTARDI:','TELEVIZORNI O‘CHIRMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-3,6,5],[4,1.8,-6],48],[[-2.4,5.6,4],[4,1.8,-6],44]],env:NB,draw:(T,u)=>{bedroom({night:1,bedCol:'#d84a7a'},T);C(KID,{x:4,y:2.1,z:-5.6,yaw:0,lean:-PI/2,scale:.65,face:u>.4?'scared':'sleep'},T)},ov:(T,u)=>{clockTxt('03:00',120,'#ff2a2a');bigTxt('MEHMONXONADAN SHOVQIN',250,'#ffffff',u,60)},sfx:[[0,'tick'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[TX,4.6,-4],[TX,4.4,TZ],48],[[TX,4.5,-5.6],[TX,4.4,TZ],40]],env:TVL,draw:(T,u)=>lr(T,{on:1}),ov:(T,u)=>bigTxt('TELEVIZOR O‘ZI YONDI 📺',230,'#ffe14d',u,66),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[-6,6,8],[3,2.6,-6],50],[[-5,5.6,6.6],[3,2.6,-6],46]],env:TVL,draw:(T,u)=>{lr(T,{on:1});C(KID,{x:-1,z:-1,yaw:2.4,scale:.65,face:'scared'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[1,4.4,-2],[TX,3,TZ],48],[[1.6,4.2,-3.4],[TX,3,TZ],42]],env:(T,u)=>u<.6?TVL(T):NB(T,{lamp:'#202840',amb:'#2a3050'}),draw:(T,u)=>{lr(T,{on:u<.6});C(KID,{x:TX-1,z:TZ+3.4,yaw:PI-.3,scale:.65,face:'laugh',aR:-1.6},T)},ov:(T,u)=>bigTxt(u<.6?'KULIB QO‘YDIM...':'O‘CHIRDIM!',230,'#ffffff',u<.6?u:(u-.6)*2,72),sfx:[[0,'laugh'],[.6,'click']]}],
 [{noSplit:1,cam:[[[1,4.4,-8.6],[4.4,3,-3],46],[[1.4,4.2,-8],[4.4,3,-3],40]],env:RED,shake:.06,draw:(T,u)=>{lr(T);C(KID,{x:TX-1,z:TZ+3.4,yaw:.4,scale:.65,face:'shock',headYaw:.8},T);SIT(T,{face:'none'})},ov:(T,u)=>bigTxt('ORQADA KURSI G‘ICHIRLADI',230,'#ff2a2a',u,62),flash:(u)=>u<.05?.4:0,sfx:[[0,'slide'],[.3,'stinger']]}],
 [{noSplit:1,cam:[[[TX-1.4,3.6,TZ+2],[4.4,3.6,-3],50],[[TX-1.2,3.4,TZ+1.6],[4.4,3.6,-3],44]],env:RED,shake:.05,draw:(T,u)=>{lr(T);C({...GHOST,eyeGlow:'#ff2020'},{x:4.4,z:lerp(-3.4,-5.6,u),yaw:PI,scale:.95,face:'glow',...walk(T,4,.3)},T)},ov:(T,u)=>bigTxt('KIMDIR YAQINLASHDI...',230,'#ffffff',u,66),sfx:[[0,'step'],[.35,'step'],[.7,'step'],[.8,'heart']]}],
 [{noSplit:1,cam:[[[-4,6,8],[3,2.6,-6],50],[[-3.4,5.6,7],[3,2.6,-6],46]],env:WARM,draw:(T,u)=>{lr(T,{day:1});C(KID,{x:TX-1,z:TZ+3.4,yaw:.6,scale:.65,face:'shock',headYaw:sin(T*3)*.6},T)},ov:(T,u)=>bigTxt('CHIROQ YONDI. HECH KIM YO‘Q',230,'#ffffff',u,58),flash:(u)=>u<.06?.7:0,sfx:[[0,'click'],[.3,'heart']]}],
 [{at:0,cam:[[[9.6,4.4,-5],[9.6,.6,-10.6],46],[[9.8,3.8,-6.4],[9.8,.6,-10.8],40]],env:WARM,draw:(T,u)=>lr(T,{day:1,plug:1}),ov:(T,u)=>bigTxt('VILKA ROZETKADA EMAS!',230,'#ff2a2a',u,66),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.4,'heart']]},
  {at:.55,cam:[[[2,4.6,-8],[4.4,3.4,-3],44],[[2.4,4.4,-7],[4.4,3.4,-3],38]],env:RED,shake:.05,draw:(T,u)=>{lr(T,{on:1});SIT(T,{face:'evil',hy:0})},ov:(T,u)=>bigTxt('U TOMOSHA QILAYOTGAN EDI',230,'#ff2a2a',u,58),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[2,4.6,-8.4],[4.4,3.4,-3],46],[[2.2,4.5,-8],[4.4,3.4,-3],42]],env:RED,draw:(T,u)=>{lr(T,{on:1});SIT(T,{face:'evil',hy:0})},ov:(T,u)=>ctaEnd(T,u,0,'Televizorni o‘chirmoqchi bo‘lsangiz','O‘chirmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[2.2,4.5,-8],[4.4,3.4,-3],42],[[2.3,4.5,-7.8],[4.4,3.4,-3],40]],env:RED,draw:(T,u)=>{lr(T,{on:1});SIT(T,{face:'evil',hy:0})},ov:(T,u)=>ctaEnd(T,u,1,'Televizorni o‘chirmoqchi bo‘lsangiz','O‘chirmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
