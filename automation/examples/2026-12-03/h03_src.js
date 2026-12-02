// BO'SH BESHIK — buvim: tebratma; o'zi tebranadi, ko'rpachada chuqurcha
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.018,amb:'#5a6494',sun:'#7a88b8',lamp:'#ffd890',lampPos:[-2,8,-2]},o));
const WM=(T)=>E('warm',{fog:'#e8dcc8',fogD:.012,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]});
const RED=(T)=>E('red',{fog:'#14060a',fogD:.02,amb:'#6a2a32',sun:'#8a3a40',lampPos:[-3,7,0],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const KX=-3,KZ=-5;
function br(T,o={}){bedroom({night:o.night,door:0},T);cradle(KX,KZ,T,{rock:o.rock,dent:o.dent,blanket:'#d84a7a'})}
function notes(T,u){for(let i=0;i<5;i++){const ph=(T*.5+i/5)%1;ctx.save();ctx.globalAlpha=(1-ph)*.9;txt(i%2?'♪':'♫',200+i*90+sin(T*2+i)*30,700-ph*400,60+i*6,'#ffe14d',6);ctx.restore()}}
const S=[
 [{noSplit:1,cam:[[[3.5,5.4,8],[-1,2.8,KZ],50],[[2.4,5,5.5],[-1,2.8,KZ],46]],env:NB,draw:(T,u)=>{br(T,{night:1});C(BUVI,{x:-.4,z:-3.4,yaw:-.3,scale:.9,face:'angry',aR:-1.7},T);C(KID,{x:1.9,z:-1.6,yaw:-.5,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['BUVIM AYTDI:','BO‘SH BESHIKNI TEBRATMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[0,5,4],[KX,2,KZ],46],[[-.8,4.4,2.5],[KX,2,KZ],40]],env:WM,draw:(T,u)=>br(T,{}),ov:(T,u)=>bigTxt('UKAMNING BESHIGI 👶',230,'#ffffff',u,72),sfx:[[0,'whoosh'],[.3,'ding']]}],
 [{noSplit:1,cam:[[[1.5,5,3],[KX+.5,2.5,KZ],48],[[.8,4.6,2],[KX+.5,2.5,KZ],42]],env:WM,draw:(T,u)=>{br(T,{rock:1});C(KID,{x:KX+2.4,z:KZ+.4,yaw:-PI/2,scale:.65,face:'laugh',aR:-1.3+sin(T*2.2)*.3},T)},ov:(T,u)=>bigTxt('HAZIL QILIB TEBRATDIM 😄',230,'#ffe14d',u,64),sfx:[[0,'laugh'],[.5,'slide']]}],
 [{noSplit:1,cam:[[[4,6,6],[KX,2,KZ],48],[[3,5.5,4.5],[KX,2,KZ],44]],env:NB,draw:(T,u)=>{br(T,{night:1});C(KID,{x:4,y:1.6,z:-6,yaw:PI,lean:-PI/2,scale:.65,face:'sleep'},T)},ov:(T,u)=>{subPill(T,u);zzz(470,700,T)},sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{cam:[[[-2,6.4,6],[3,2.4,-5],46],[[-1.4,6,4.6],[3,2.4,-5],40]],env:NB,draw:(T,u)=>{br(T,{night:1,rock:1});C(KID,{x:4,y:1.6,z:-6,yaw:PI,lean:-PI/2,scale:.65,face:'scared'},T)},ov:(T,u)=>{notes(T,u);bigTxt('🎵 ALLA... ALLA...',230,'#ffe14d',u,72)},sfx:[[0,'bell'],[.5,'heart']]}],
 [{cam:[[[KX+4.2,4.6,KZ+5.2],[KX,2,KZ],46],[[KX+3.4,4.2,KZ+4.4],[KX,2.2,KZ],40]],env:RED,shake:.05,draw:(T,u)=>br(T,{night:1,rock:1}),ov:(T,u)=>{notes(T,u);bigTxt(u<.5?'BESHIK O‘ZI TEBRANARDI':'ICHIDA HECH KIM YO‘Q!',230,u<.5?'#ffffff':'#ff2a2a',(u*2)%1,64)},sfx:[[0,'slide'],[.3,'heart'],[.5,'stinger'],[.8,'heart']]}],
 [{noSplit:1,cam:[[[1,5.6,4],[KX,2.5,KZ],48],[[.2,5,3],[KX,2.5,KZ],42]],env:WM,draw:(T,u)=>{br(T,{});C(BUVI,{x:KX+2.4,z:KZ+.6,yaw:-PI/2,scale:.9,face:'calm',aR:-1.2},T);C(KID,{x:1,z:-1,yaw:-.7,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB BUVIM KO‘RPACHANI KO‘TARDI',230,'#ffffff',u,54),sfx:[[0,'whoosh']]}],
 [{cam:[[[KX+1.4,5.6,KZ+4.6],[KX,1.9,KZ],42],[[KX+1,5.2,KZ+3.8],[KX,1.9,KZ],38]],env:WM,draw:(T,u)=>br(T,{dent:1}),ov:(T,u)=>bigTxt('KICHKINA CHUQURCHA...',230,'#ff2a2a',u,70),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[KX+6.8,4.2,KZ+4.4],[KX+2.4,3.6,KZ+.6],42],[[KX+6.2,4.2,KZ+4],[KX+2.4,3.6,KZ+.6],38]],env:RED,draw:(T,u)=>{br(T,{dent:1});C(BUVI,{x:KX+2.4,z:KZ+.6,yaw:.9,scale:.9,face:'scared'},T)},ov:(T,u)=>bigTxt('“ENDI U BU JOYNI BO‘SHATMAYDI”',230,'#ff2a2a',u,54),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[KX+3.6,3.4,KZ+4.4],[KX,2.4,KZ],46],[[KX+3.2,3.4,KZ+4],[KX,2.4,KZ],42]],env:RED,draw:(T,u)=>br(T,{rock:1,dent:1}),ov:(T,u)=>ctaEnd(T,u,0,'Beshikni tebratmoqchi bo‘lsangiz','Tebratmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[KX+3.2,3.4,KZ+4],[KX,2.4,KZ],42],[[KX+3,3.4,KZ+3.8],[KX,2.4,KZ],40]],env:RED,draw:(T,u)=>br(T,{rock:1,dent:1}),ov:(T,u)=>ctaEnd(T,u,1,'Beshikni tebratmoqchi bo‘lsangiz','Tebratmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72});build(TIMINGDATA,S,{tail:1.5});
