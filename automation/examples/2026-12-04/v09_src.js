// KIR — onam: kechasi hovlida kir yoyib qo'yma; dadamning ko'ylagi qo'l silkitdi, ho'l izlar eshigimizgacha
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1628',fogD:.014,amb:'#5a6a94',sun:'#8a9ac8',lamp:'#c0d0ff',lampPos:[0,9,-2]},o));
const DUSK=(T)=>E('warm',{fog:'#e8b888',fogD:.01,amb:'#a88a70',sun:'#ffcf90',lamp:'#ffcf8a',lampPos:[0,9,0]});
const DAY=(T)=>E('day',{fog:'#cfe4f0',fogD:.008});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[0,9,-2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const LX=2,LZ=-6;
function y9(T,o={}){yard({dark:!o.day},T);moon();clothesline(LX,LZ,T,{wave:o.wave,alive:o.alive,missing:o.missing});tree(14,-14,1.1);if(o.prints)prints(LX+1.2,LZ+1,-9,-15.4,9,'#1a3a6a',.2)}
const SHIRTMAN={...GHOST,shirt:'#f2f2f2',coat:undefined,dress:'#101018',hat:undefined,hair:'#050505',skin:'#9a9890',eyeGlow:'#ff2020'};
const S=[
 [{noSplit:1,cam:[[[-2,5.4,12],[1,3,-5],50],[[-1.4,5,9.5],[1,3.2,-5],44]],env:DUSK,draw:(T,u)=>{y9(T,{day:1});C(ONA,{x:-1.6,z:-1.6,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:1.4,z:-.4,yaw:-.5,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','KECHASI KIR YOYMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[8,5,10],[LX,3,LZ],50],[[6.4,4.8,8.4],[LX,3,LZ],46]],env:DUSK,draw:(T,u)=>{y9(T,{day:1});C(KID,{x:lerp(LX+3,-6,u),z:LZ+4,yaw:-PI/2,scale:.65,face:'happy',...walk(T)},T)},ov:(T,u)=>bigTxt('KIRNI YIG‘ISHNI UNUTDIM',230,'#ffffff',u,62),sfx:[[0,'step'],[.3,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[-5,4.6,1],[-10.7,4,-2],48],[[-6,4.4,0],[-10.7,4,-2],44]],env:NB,draw:(T,u)=>{bedroom({night:1,bedCol:'#d84a7a'},T);C(KID,{x:-8.4,z:-1.6,yaw:-PI/2,scale:.65,face:'calm',aR:-2.4},T)},ov:(T,u)=>bigTxt('YARIM TUN. DERAZADAN QARADIM',230,'#ffe14d',u,54),sfx:[[0,'slide'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[-8,4,10],[LX,4,LZ],50],[[-6.6,4,8.6],[LX,4,LZ],46]],env:NB,draw:(T,u)=>y9(T),ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[LX+1.2,4.6,LZ+7],[LX+1.2,4.8,LZ],46],[[LX+1.2,4.7,LZ+5.6],[LX+1.2,4.9,LZ],40]],env:NB,draw:(T,u)=>y9(T,{alive:1}),ov:(T,u)=>bigTxt('SHAMOL YO‘Q... KO‘YLAK QIMIRLARDI',230,'#ffffff',u,52),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[LX+1.4,4.8,LZ+5.4],[LX+1.4,5,LZ],44],[[LX+1.4,4.9,LZ+4.6],[LX+1.4,5,LZ],38]],env:RED,shake:.05,draw:(T,u)=>y9(T,{alive:1,wave:1}),ov:(T,u)=>bigTxt('YENGI QO‘L SILKITDI 👋',230,'#ff2a2a',u,70),flash:(u)=>u<.05?.45:0,sfx:[[0,'stinger'],[.3,'whoosh'],[.6,'whoosh']]}],
 [{noSplit:1,cam:[[[-1,6,2],[4,1.8,-6],48],[[-.4,5.6,1],[4,1.8,-6],44]],env:(T)=>NB(T,{lamp:'#202840',amb:'#2a3050'}),draw:(T,u)=>{bedroom({night:1,bedCol:'#d84a7a'},T);C(KID,{x:4,y:2.1,z:-5.6,yaw:0,lean:-PI/2,scale:.65,face:'scared'},T);B(4,1.9,-4.6,3.9,.6,4.2,'#d84a7a')},ov:(T,u)=>bigTxt('KO‘RPAGA BURKANDIM',230,'#ffffff',u,66),sfx:[[0,'slide'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[-2,5.4,10],[LX,4,LZ],48],[[-1.4,5,8.4],[LX,4,LZ],44]],env:DAY,draw:(T,u)=>{y9(T,{day:1,missing:1});C(ONA,{x:-3,z:-2,yaw:PI-.3,scale:.9,face:'shock'},T);C(KID,{x:0,z:-1.4,yaw:PI+.3,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('ERTALAB KO‘YLAK YO‘Q!',230,'#ff2a2a',u,70),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.4,'heart']]}],
 [{at:0,cam:[[[0,9,2],[-6,0,-12],50],[[-1,8,0],[-7,0,-13],46]],env:DAY,draw:(T,u)=>y9(T,{day:1,missing:1,prints:1}),ov:(T,u)=>bigTxt('HO‘L IZLAR — ESHIGIMIZGACHA 👣',230,'#ffffff',u,56),sfx:[[0,'whoosh'],[.4,'heart']]},
  {at:.6,cam:[[[-7,4.4,-6],[-9,3.6,-15],46],[[-7.4,4.2,-7.4],[-9,3.6,-15],40]],env:RED,shake:.05,draw:(T,u)=>{y9(T,{missing:1,prints:1});C(SHIRTMAN,{x:-9,z:-14.6,yaw:0,scale:.95,face:'evil'},T)},ov:(T,u)=>bigTxt('U ICHKARIDA...',230,'#ff2a2a',u,80),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[-4,5,-3],[-9,3.6,-15],46],[[-4.4,4.9,-3.8],[-9,3.6,-15],42]],env:RED,draw:(T,u)=>{y9(T,{missing:1,prints:1});C(SHIRTMAN,{x:-9,z:-14.6,yaw:.3,scale:.95,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,0,'Kir yoymoqchi bo‘lsangiz','Yoymasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[-4.4,4.9,-3.8],[-9,3.6,-15],42],[[-4.6,4.9,-4.2],[-9,3.6,-15],40]],env:RED,draw:(T,u)=>{y9(T,{missing:1,prints:1});C(SHIRTMAN,{x:-9,z:-14.6,yaw:.3,scale:.95,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,1,'Kir yoymoqchi bo‘lsangiz','Yoymasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
