// ONAMNING OVOZI (2-qism, izohda B -> chiroqni yoqdim; oshxonadagi 'onam' yuzsiz; yakuni Telegramda)
const PART='2-QISM';
const kid={...LK.kid,shirt:'#e8a23a',pants:'#2a2d3a',hair:'#1a120c'};
const mom={...LK.mom,shirt:'#8a3a6a',dress:'#7a2a5a',hatCol:'#e8d27a'};
const fake={...LK.mom,shirt:'#2a1a2a',dress:'#1a0a1a',hatCol:'#e8d27a',skin:'#b8a898'};
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.02,amb:'#56608e',sun:'#7a88b8',lamp:'#a0b8ff',lampPos:[-8,7,-2]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[8,6,3],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function kitchen(T,o={}){room({W:22,D:20,H:11,wall:'#e6dcc4',wall2:'#d8ccb0',floor:'#7a6a5a'});
 for(let i=-5;i<=5;i++)for(let j=0;j<3;j++)B(i*2,3.6+j*.9,-9.7,1.9,.85,.05,(i+j)%2?'#f4f0e8':'#cfe0e8');
 B(-1,0,-8.6,14,3.4,2.2,'#8a5a3a');B(-1,3.4,-8.6,14.2,.25,2.4,'#d8d4cc');B(6.8,0,-8.4,3,8,2.6,'#e8eef2');teapot(-4,3.65,-8.2);
 B(0,0,1.5,6,3.2,3,'#9a6a40');B(0,3.2,1.5,6.4,.2,3.4,'#b88a5a');bulb(0,9,0,noise1(T*9)>-.2)}
function broom(T,o={}){bedroom({night:1,door:o.door||0},T);B(10.6,0,3,.2,6.5,2.8,'#ff4040',o.door?1.2*o.door:0)}
function inBed(T,o={}){C(mom,{x:5.2,y:1.6,z:-6.5,yaw:PI,lean:-PI/2,scale:.75,face:o.mf||'sleep'},T);C(kid,{x:2.8,y:1.6,z:-4.5,yaw:o.ky||.2,scale:.65,face:o.kf||'scared',sit:1,headYaw:o.hy||0},T)}
const CM=['B❤️','B😂','Bbbbbbbbbbbbbbbbb'];
const LT=(T)=>E('warm',{fog:'#e8dcc8',fogD:.012,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]});
function cups2(T,u){piyola(-1,3.6,1.5);piyola(1,3.6,1.5);for(let i=0;i<6;i++){const k=(T*.6+i/6)%1;B(1+sin(T*3+i)*.2,4.1+k*2.4,1.5,.1*(1-k)+.04,.1*(1-k)+.04,.1,'#ffffff',.5*(1-k))}}
const S=[
 [{noSplit:1,cam:[[[-6,6,9],[8,3.5,2],50],[[-5,5.6,7.5],[8,3.5,2.5],44]],env:LT,draw:(T,u)=>{broom(T,{door:.9});inBed(T,{kf:'scared',ky:1})},ov:(T,u)=>{hookTitle(['B DEDINGIZ:','CHIROQNI YOQDIM!'],u*.5+.35);cmtBubbles(T,u*1.6,CM)},flash:(u)=>u<.06?.6:0,sfx:[[0,'click'],[.05,'hit']]}],
 [{noSplit:1,cam:[[[-3,6.4,9],[10.6,3.5,3],48],[[-2.4,6.2,8.4],[10.6,3.5,3],44]],env:LT,draw:(T,u)=>broom(T,{door:.9}),ov:(T,u)=>bigTxt('OSTONADA HECH KIM YO‘Q',230,'#ffffff',u,72),sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[6.4,6.4,3.4],[5.2,2,-5],46],[[6.4,6.2,2.6],[5.2,2,-5],42]],env:LT,draw:(T,u)=>{broom(T,{door:.9});inBed(T,{kf:'scared'})},ov:(T,u)=>bigTxt('“BORMA...”',230,'#ff2a2a',u,96),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[0,9,6],[4,1.5,-5],50],[[.4,8.6,5],[4,1.5,-5],46]],env:LT,draw:(T,u)=>{broom(T,{door:.9});inBed(T,{kf:'scared',ky:.6,hy:.3*sin(T*2)})},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,6,9],[0,4,-8],50],[[0,5.6,7],[0,4,-8],44]],env:(T)=>NB(T,{lamp:noise1(T*9)>-.2?'#ffd080':'#101010',lampPos:[0,8,0]}),draw:(T,u)=>{kitchen(T);cups2(T,u)},ov:(T,u)=>bigTxt('“BOLAM, CHOY SOVIYAPTI...”',230,'#ffe14d',u,66),sfx:[[0,'drone'],[.3,'click']]}],
 [{noSplit:1,cam:[[[-4,6,10],[6,3,2],50],[[-3,5.8,9],[7,3,2],46]],env:NB,draw:(T,u)=>{broom(T,{door:.9});C(kid,{x:lerp(3,8.6,u),z:3,yaw:PI/2,scale:.7,face:'scared',...walk(T,3,.25)},T)},ov:(T,u)=>bigTxt('SEKIN QARADIM...',230,'#ffffff',u,80),sfx:[[0,'step'],[.35,'step'],[.7,'step']]}],
 [{noSplit:1,cam:[[[0,7.4,10],[0,3.6,1.5],42],[[0,7.1,9],[0,3.6,1.5],38]],env:NB,draw:(T,u)=>{kitchen(T);cups2(T,u)},ov:(T,u)=>bigTxt('IKKITA PIYOLA ☕☕',230,'#ffe14d',u,80),sfx:[[0,'pop'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[0,5.6,12],[0,6,-9.7],44],[[0,5.8,10.5],[0,6.2,-9.7],38]],env:NB,shake:.04,draw:(T,u)=>{kitchen(T);cups2(T,u)},ov:(T)=>clockTxt('03:03',230,'#ff5050'),sfx:[[0,'tick'],[.25,'tick'],[.5,'tick'],[.75,'tick']]}],
 [{noSplit:1,cam:[[[0,5.5,17],[0,4,-4],44],[[0,5.3,15],[0,4,-4],40]],env:RED,shake:.06,draw:(T,u)=>{kitchen(T);cups2(T,u);C(fake,{x:0,z:5.5,yaw:lerp(PI,0,ease(clamp(u*1.3,0,1))),scale:1.05,face:'none'},T)},ov:(T,u)=>bigTxt('...ORQASINI O‘GIRDI',230,'#ff2a2a',u,78),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[0,6.6,13.5],[0,5.4,5.5],40],[[0,6.5,12.5],[0,5.5,5.5],36]],env:RED,shake:.12,draw:(T,u)=>{kitchen(T);C(fake,{x:0,z:5.5,yaw:0,scale:1.05,face:'none'},T)},ov:(T,u)=>bigTxt('YUZI YO‘Q EDI!',230,'#ffffff',u,96),flash:(u)=>u<.06?.6:0,sfx:[[0,'stinger'],[.2,'hit']]}],
 [{noSplit:1,cam:[[[-6,7,10],[4,2.5,-3],50],[[-5,6.6,9],[4,2.5,-3],48]],env:NB,draw:(T,u)=>{broom(T,{door:.9});inBed(T,{kf:'scared',ky:1})},ov:(T,u)=>askCmt(T,u,'ONANGGA YUBOR!','📤 U NIMA QILARDI? 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,5.5,19],[0,4,0],46],[[0,5.3,17.5],[0,4,0],44]],env:RED,draw:(T,u)=>{kitchen(T);C(fake,{x:0,z:5.5,yaw:0,scale:1.05,face:'none'},T)},ov:(T,u)=>tgEnd(T,u),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
