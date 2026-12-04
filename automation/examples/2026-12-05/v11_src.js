// OSTONA — buvim: kechasi ostonada o'tirma; kampir: uyingda nechta odam? endi beshta; yalang oyoq izlar uyga
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1628',fogD:.014,amb:'#5a6494',sun:'#7a88b8',lamp:'#ffd890',lampPos:[-9,6,-13]},o));
const DAY=(T)=>E('day',{fog:'#cfe4f0',fogD:.008});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[-9,7,-12],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const KAMPIR={...GHOST,eyeGlow:'#ff2020'};
const DX=-9,DZ=-15.9;
function step(T,o={}){yard({dark:1},T);if(!o.day)moon();B(DX,0,DZ+1.1,5,.7,2,'#8a8478');bulb(DX,6.6,DZ+.6,o.lampOff?0:1,'#ffd890');gate(4,10,PI,0);if(o.prints)prints(2,8,DX+.6,DZ+2.2,14,'#1a1410',o.glow?.8:0)}
function kid(T,f){C(KID,{x:DX+1.2,y:.7,z:DZ+1.6,yaw:.3,sit:1,scale:.65,face:f||'calm'},T)}
function kamp(T,f,yaw){C(KAMPIR,{x:DX-1.4,y:.7,z:DZ+1.6,yaw:yaw===undefined?PI-.2:yaw,sit:1,scale:.85,face:f||'calm'},T)}
const S=[
 [{noSplit:1,cam:[[[-3,5,1],[DX,3,DZ],50],[[-4,4.8,-2],[DX,3,DZ],44]],env:NB,draw:(T,u)=>{step(T);C(BUVI,{x:DX-2.4,z:DZ+3,yaw:.6,scale:.85,face:'angry',aR:-2.2},T);kid(T,'scared')},ov:(T,u)=>{hookTitle(['BUVIM AYTARDI:','KECHASI OSTONADA O‘TIRMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[2,4,2],[DX+1,2,DZ+1],46],[[1,3.8,0],[DX+1,2,DZ+1],40]],env:NB,draw:(T,u)=>{step(T);kid(T,'calm')},ov:(T,u)=>bigTxt('DADAMNI KUTDIM...',230,'#ffffff',u,72),sfx:[[0,'whoosh'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[12,9,14],[DX,2,DZ],50],[[10,8,11],[DX,2,DZ],44]],env:(T)=>NB(T,{amb:'#3a4466'}),draw:(T,u)=>{step(T);kid(T,'calm')},ov:(T,u)=>bigTxt('KO‘CHA JIM. FAQAT BITTA CHIROQ',230,'#ffe14d',u,54),sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[DX+4,3,DZ+6],[DX+1.2,2.4,DZ+1.6],44],[[DX+3.4,2.9,DZ+5.2],[DX+1.2,2.4,DZ+1.6],40]],env:NB,draw:(T,u)=>{step(T);kid(T,'scared')},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,4.4,4],[DX,2.4,DZ+1],46],[[-1,4.2,2],[DX,2.4,DZ+1],40]],env:NB,draw:(T,u)=>{step(T);kid(T,'scared');if(u<.5)C(KAMPIR,{x:lerp(0,DX-1.4,u*2),z:lerp(0,DZ+1.6,u*2),yaw:PI+.6,scale:.85,face:'calm',...walk(T)},T);else kamp(T)},ov:(T,u)=>bigTxt('YONIMGA KAMPIR O‘TIRDI',230,'#ffffff',u,62),sfx:[[0,'step'],[.25,'step'],[.5,'thud']]}],
 [{noSplit:1,cam:[[[DX-5,4,DZ+8],[DX,2.6,DZ+1.6],44],[[DX-4.4,3.8,DZ+7],[DX,2.6,DZ+1.6],40]],env:NB,draw:(T,u)=>{step(T);kid(T,'scared');kamp(T,'calm',-.7)},ov:(T,u)=>bigTxt('“UYINGDA NECHTA ODAM BOR?”',230,'#ffe14d',u,56),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[DX-3.6,3.6,DZ+5],[DX-1.4,3.2,DZ+1.6],40],[[DX-3,3.4,DZ+4.2],[DX-1.4,3.4,DZ+1.6],34]],env:RED,shake:.05,draw:(T,u)=>{step(T);kid(T,'shock');kamp(T,u>.4?'evil':'calm',u>.4?.4:PI*.75)},ov:(T,u)=>bigTxt(u>.4?'“ENDI BESHTA BO‘LADI”':'“TO‘RTTA”',230,u>.4?'#ff2a2a':'#ffffff',u>.4?(u-.4)*2:u,70),flash:(u)=>Math.abs(u-.42)<.04?.6:0,sfx:[[0,'heart'],[.42,'stinger'],[.5,'hit']]}],
 [{noSplit:1,cam:[[[-2,4.6,2],[DX,3,DZ],48],[[-3,4.4,0],[DX,3,DZ],42]],env:NB,shake:.04,draw:(T,u)=>{step(T);door(DX,DZ,0,.9,'#6b3f26');C(BUVI,{x:DX,z:DZ+.6,yaw:.2,scale:.85,face:'angry',aR:-1.6},T);C(KID,{x:DX+1.4,z:lerp(DZ+2,DZ+.9,u),yaw:PI,scale:.65,face:'shock',...run(T)},T)},ov:(T,u)=>bigTxt('BUVIM MENI ICHKARIGA TORTDI',230,'#ffffff',u,54),sfx:[[0,'door'],[.3,'whoosh'],[.7,'door']]}],
 [{at:0,cam:[[[6,8,12],[DX,0,DZ],48],[[4,7,9],[DX,0,DZ],42]],env:DAY,draw:(T,u)=>step(T,{day:1,prints:1,lampOff:1}),ov:(T,u)=>bigTxt('ERTALAB: YALANG OYOQ IZLAR',230,'#ffffff',u,56),sfx:[[0,'whoosh'],[.3,'heart']]},
  {at:.55,cam:[[[DX+4,2.4,DZ+7],[DX,1,DZ],46],[[DX+3,2.2,DZ+5.6],[DX,1,DZ],40]],env:RED,shake:.05,draw:(T,u)=>{step(T,{prints:1,glow:1});door(DX,DZ,0,.3,'#6b3f26')},ov:(T,u)=>bigTxt('HAMMASI UYIMIZGA KIRGAN!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[DX+5,3,DZ+8],[DX,2,DZ],46],[[DX+4.6,2.9,DZ+7.4],[DX,2,DZ],42]],env:RED,draw:(T,u)=>{step(T,{prints:1,glow:1});kamp(T,'evil',.4)},ov:(T,u)=>ctaEnd(T,u,0,'Ostonada o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[DX+4.6,2.9,DZ+7.4],[DX,2,DZ],42],[[DX+4.4,2.9,DZ+7],[DX,2,DZ],40]],env:RED,draw:(T,u)=>{step(T,{prints:1,glow:1});kamp(T,'evil',.4)},ov:(T,u)=>ctaEnd(T,u,1,'Ostonada o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
