// ORTIQCHA PIYOLA (1-qism, A/B) — buvining mehmonxonasi
const PART='1-QISM';
const kid={...LK.kid,shirt:'#2fa36a',pants:'#2a2d3a',hair:'#1a120c'};
const buvi={...LK.kampir,dress:'#3a5a8a',shirt:'#4a6a9a',hatCol:'#f2f0e8'};
const WM=(T)=>E('warm',{fog:'#e8cfa8',fogD:.01,amb:'#b09a80',sun:'#ffeccc',lamp:'#ffcf8a',lampPos:[0,8,0]});
const NL=(T,o={})=>E('night',Object.assign({fog:'#141a30',fogD:.02,amb:'#56608a',sun:'#7a88b8',lamp:'#ffc070',lampPos:[0,7,0]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[-6,6,0],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function cups(T,o={}){[-2,-.7,.6].forEach(x=>piyola(x,1.3,.4));if(o.extra!==false){piyola(1.9,1.3,.4);if(o.glow)B(1.9,1.25,.4,.7,.06,.7,'#ffe08a',1.4)}
 teapot(-1,1.3,-.8);non(1,1.3,-.8);if(o.steam)for(let i=0;i<6;i++){const k=(T*.6+i/6)%1;B(1.9+sin(T*3+i)*.2,1.9+k*2.4,.4,.1*(1-k)+.04,.1*(1-k)+.04,.1,'#ffffff',.5*(1-k))}}
function lroom(T,o={}){livingRoom({night:o.night,door:o.door||0},T);cups(T,o);
 if(o.shadow){const k=o.shadow;B(-12.3,3.4,-3,.08,3.2*k,1.3,'#050505');if(k>.6){B(-12.3,6.2,-3,.08,1.3,1.1,'#050505');B(-12.22,6.9,-2.65,.05,.22,.22,'#ff2020',1.8);B(-12.22,6.9,-3.35,.05,.22,.22,'#ff2020',1.8)}}}
const S=[
 [{noSplit:1,cam:[[[0,6,7],[1.2,1.4,0],46],[[.6,4.6,4.5],[1.6,1.4,.3],36]],env:NL,draw:(T,u)=>lroom(T,{night:1,glow:1}),ov:(T,u)=>hookTitle(['BITTA ORTIQCHA','PIYOLA...'],u*.5+.35),sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{cam:[[[0,8,15],[0,3,-2],50],[[1,7.4,13],[0,3,-2],46]],env:WM,draw:(T,u)=>{lroom(T,{});C(buvi,{x:0,z:-3,yaw:0,scale:.8,face:'calm',sit:1},T);C(kid,{x:3.5,z:2.5,yaw:-.8,scale:.7,face:'talk'},T)},ov:(T,u)=>bigTxt('KIM UCHUN?',230,'#ffe14d',u,90),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[6,6,12],[-4,3,-9],50],[[5,5.6,10],[-4,3,-9],46]],env:WM,draw:(T,u)=>{lroom(T,{extra:false});C({...kid,item:'cup'},{x:lerp(1,-4,u),z:lerp(2,-7.5,u),yaw:PI+.4,scale:.7,face:'smirk',aR:-1.2,...walk(T,4,.3)},T)},ov:(T,u)=>bigTxt('MEN UNI YASHIRDIM 🤫',230,'#ffffff',u,74),sfx:[[0,'step'],[.3,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[0,3.8,5.6],[0,3,0],40],[[0,3.7,4.8],[0,3,0],36]],env:WM,draw:(T,u)=>{lroom(T,{extra:false});C(kid,{x:0,z:0,yaw:0,scale:.7,face:'happy'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[10,6,10],[0,2,0],52],[[9,5.6,8.5],[0,2,0],48]],env:(T)=>NL(T,{lamp:'#203050'}),shake:.06,draw:(T,u)=>lroom(T,{night:1,extra:false,door:.15}),ov:(T)=>clockTxt('02:00',120,'#ff5050'),sfx:[[0,'drone'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[-4,6.5,10],[3.2,2.6,2],48],[[-3,6,8.8],[3.4,2.6,2],42]],env:NL,draw:(T,u)=>{lroom(T,{night:1,glow:1,door:.8});C(kid,{x:5.5,z:3,yaw:-PI/2-.3,scale:.7,face:'shock'},T)},ov:(T,u)=>bigTxt('PIYOLA JOYIDA!',230,'#ff2a2a',u,86),flash:(u)=>u<.05?.3:0,sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[2.4,3,3],[1.9,1.8,.4],40],[[2.2,2.8,2.4],[1.9,1.9,.4],34]],env:NL,draw:(T,u)=>lroom(T,{night:1,glow:1,steam:1}),ov:(T,u)=>bigTxt('CHOY HALI ISSIQ...',230,'#ffe14d',u,80),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[7,4.2,9],[4,3,3],40],[[6.4,4,8],[4,3,3],34]],env:RED,shake:.1,draw:(T,u)=>{lroom(T,{night:1,glow:1});C(kid,{x:4,z:4,yaw:.4,scale:.7,face:'scared'},T);C(buvi,{x:2.2,z:1.8,yaw:.6,scale:.8,face:'smirk'},T)},ov:(T,u)=>bigTxt('ENDI U XAFA BO‘LDI',230,'#ff2a2a',u,76),sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[0,5.6,4],[-12.7,5.4,-3],46],[[-2,5.5,2.4],[-12.7,5.5,-3],40]],env:RED,shake:.15,draw:(T,u)=>lroom(T,{night:1,glow:1,shadow:clamp(.4+u*1.2,0,1)}),ov:(T,u)=>bigTxt('DERAZADA... SOYA!',230,'#ffffff',u,80),flash:(u)=>u<.06?.5:0,sfx:[[0,'hit'],[.3,'drone']]}],
 [{noSplit:1,cam:[[[6,7,14],[0,2,0],50],[[5,6.6,12.5],[0,2,0],48]],env:RED,draw:(T,u)=>{lroom(T,{night:1,glow:1,shadow:1});C(kid,{x:3,z:4,yaw:-.6,scale:.7,face:'scared'},T)},ov:(T,u)=>abCard(T,u,'PIYOLANI QAYTARAMAN','SOYADAN SO‘RAYMAN: KIMSAN?'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[0,6,12],[0,3,0],46],[[0,5.8,11],[0,3,0],44]],env:NL,draw:(T,u)=>{lroom(T,{night:1,glow:1});C(kid,{x:-1,z:3,yaw:0,scale:.7,face:'scared'},T);C(buvi,{x:1.6,z:2.4,yaw:-.2,scale:.8,face:'calm'},T)},ov:(T,u)=>askCmt(T,u,'BUVISI BOR DO‘STINGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,6,7],[1.2,1.4,0],46],[[.4,5,5],[1.6,1.4,.3],40]],env:RED,draw:(T,u)=>lroom(T,{night:1,glow:1,steam:1,shadow:1}),ov:(T,u)=>endSub(T,u,'DAVOMI ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
