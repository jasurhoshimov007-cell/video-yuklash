// QORA KITOB — kutubxonachi: ochma; kitobda mening kunim, sumkada qaytib chiqdi
const NB=(T,o={})=>E('night',Object.assign({fog:'#1a1410',fogD:.02,amb:'#6a5a50',sun:'#a08870',lamp:'#ffd890',lampPos:[0,10,-6]},o));
const DIM=(T)=>NB(T,{amb:'#3a3440',sun:'#5a5060',lamp:noise1(T*7)>-.25?'#ffc070':'#201008'});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.018,amb:'#8a3a42',sun:'#b04850',lampPos:[0,8,-6],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const LIB={...LK.teacher,coat:'#5a2a4a',hair:'#2a1a12',longhair:'#2a1a12',tie:undefined,dress:'#3a2440'};
function lib(T,o={}){library({glow:o.glow,noBook:o.noBook,lit:o.lit},T);if(o.glow&&!o.noBook)B(1.5,6.7,-14.45,.95,1.9,.9,'#ff2020',1.2+.6*sin(T*6))}
function bag(x,z,o={}){B(x,0,z,2.6,1.6,1.4,'#2f6fd6');B(x,1.6,z,2.6,.2,1.4,'#244ea8');if(o.book){B(x,1.8,z,1.1,1.3,.55,'#0a0a0a',.2);B(x,2.3,z+.29,.7,.12,.02,'#ff2020',1.5)}}
const S=[
 [{noSplit:1,cam:[[[0,5.4,9],[0,4.2,-10],50],[[0,5,5],[0,4.6,-12],44]],env:NB,draw:(T,u)=>{lib(T,{glow:1});C(LIB,{x:-2.2,z:-3,yaw:.5,scale:.9,face:'angry',aR:-2},T);C(KID,{x:1.8,z:-1.4,yaw:-.3,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['KUTUBXONACHI AYTDI:','QORA KITOBNI OCHMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[3,7,8],[0,2,-6],50],[[2,6,6],[0,2,-6],44]],env:DIM,draw:(T,u)=>{lib(T,{});C(KID,{x:0,z:-3,yaw:.4,scale:.65,face:'scared',headYaw:sin(T*1.5)*.6},T)},ov:(T,u)=>bigTxt('KUTUBXONADA YOLG‘IZ QOLDIM',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'door']]}],
 [{noSplit:1,cam:[[[1,6.8,-6],[1.5,6.9,-14.2],44],[[1.2,6.9,-8],[1.5,6.9,-14.2],36]],env:DIM,draw:(T,u)=>lib(T,{glow:1}),ov:(T,u)=>bigTxt('NOMSIZ QORA KITOB 📕',230,'#ff2a2a',u,70),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[3,5,4],[0,2.5,-6],46],[[2.4,4.6,3],[0,2.5,-6],42]],env:DIM,draw:(T,u)=>{lib(T,{noBook:1});C(KID,{x:0,z:-4,yaw:.3,scale:.65,face:'scared',item:'notebook',aR:-1.3},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{cam:[[[0,5,-1.4],[0,2.2,-4],46],[[0,4.6,-2.2],[0,2.2,-4],40]],env:DIM,draw:(T,u)=>{lib(T,{noBook:1});B(0,0,-4,4,2,2.6,'#6a4426');openBook(0,2.1,-4)},ov:(T,u)=>textCard(T,u,['Bu kitob haqida:','JASUR'],{y:420,redLast:1}),sfx:[[0,'slide'],[.4,'stinger']]}],
 [{cam:[[[0,5,-1.4],[0,2.2,-4],44],[[0,4.4,-2.4],[0,2.2,-4],38]],env:DIM,draw:(T,u)=>{lib(T,{noBook:1});B(0,0,-4,4,2,2.6,'#6a4426');openBook(0,2.1,-4)},ov:(T,u)=>textCard(T,u,u<.5?['15:31 — kitobni ochdi.','15:32 — o‘qiyapti...']:['15:33 — hozir shu','gapni o‘qiyapti.'],{y:420,redLast:u>=.5}),sfx:[[0,'slide'],[.5,'heart']]}],
 [{at:0,cam:[[[0,5,-1.4],[0,2.2,-4],44],[[0,4.6,-2],[0,2.2,-4],40]],env:RED,draw:(T,u)=>{lib(T,{noBook:1});B(0,0,-4,4,2,2.6,'#6a4426');openBook(0,2.1,-4)},ov:(T,u)=>textCard(T,u,['Oxirgi gap:','U ORQASIGA O‘GIRILDI.'],{y:420,redLast:1}),flash:(u)=>u<.06?.4:0,sfx:[[0,'stinger']]},
  {at:.5,cam:[[[0,5.6,6],[0,3,-6],50],[[0,5.2,4.5],[0,3,-6],46]],env:RED,shake:.06,draw:(T,u)=>{lib(T,{noBook:1});C(KID,{x:lerp(-1,1.5,u),z:lerp(-4,1,u),yaw:.2,scale:.65,face:'shock',...run(T)},T);C({...GHOST,skin:'#d8d0c6'},{x:0,z:-9,yaw:0,scale:1.05,face:'glow'},T)},ov:(T,u)=>bigTxt('O‘GIRILMADIM — QOCHDIM!',230,'#ffffff',u,66),sfx:[[0,'step'],[.2,'step'],[.4,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[0,6,7],[0,2,-2],46],[[0,5.4,5.4],[0,2,-2],42]],env:WM_,draw:(T,u)=>{bedroom({},T);bag(0,-2,{});C(KID,{x:-2.2,z:-1,yaw:.8,scale:.65,face:'calm',aR:-1.2},T)},ov:(T,u)=>bigTxt('UYDA SUMKAMNI OCHDIM...',230,'#ffffff',u,64),sfx:[[0,'whoosh'],[.5,'click']]}],
 [{noSplit:1,cam:[[[1.2,4.2,1.4],[0,2,-2],42],[[.8,3.8,.6],[0,2,-2],36]],env:RED,shake:.06,draw:(T,u)=>{bedroom({night:1},T);bag(0,-2,{book:1})},ov:(T,u)=>bigTxt('QORA KITOB ICHIDA!',230,'#ff2a2a',u,78),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[2.4,4.8,4.4],[-.4,3.2,-3],46],[[2.2,4.8,4],[-.4,3.2,-3],42]],env:RED,draw:(T,u)=>{bedroom({night:1},T);bag(0,-2,{book:1});C({...GHOST,skin:'#d8d0c6'},{x:-2.6,z:-5,yaw:.5,scale:1.05,face:'glow'},T)},ov:(T,u)=>ctaEnd(T,u,0,'Kitobni ochmoqchi bo‘lsangiz','Ochmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[2.2,4.8,4],[-.4,3.2,-3],42],[[2,4.8,3.8],[-.4,3.2,-3],40]],env:RED,draw:(T,u)=>{bedroom({night:1},T);bag(0,-2,{book:1});C({...GHOST,skin:'#d8d0c6'},{x:-2.6,z:-5,yaw:.5,scale:1.05,face:'glow'},T)},ov:(T,u)=>ctaEnd(T,u,1,'Kitobni ochmoqchi bo‘lsangiz','Ochmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
function WM_(T){return E('warm',{fog:'#e8dcc8',fogD:.012,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]})}
boot({horror:1,global:wm,subY:.72});build(TIMINGDATA,S,{tail:1.5});
