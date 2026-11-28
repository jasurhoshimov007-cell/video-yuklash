// ONAMNING OVOZI (1-qism, A/B) — yotoqxona + oshxona
const PART='1-QISM';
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
const S=[
 [{noSplit:1,cam:[[[-6,6,9],[8,3.5,2],50],[[-5,5.6,7.5],[8,3.5,2.5],44]],env:NB,draw:(T,u)=>{broom(T,{door:.25});inBed(T,{kf:'sleep',ky:0})},ov:(T,u)=>{hookTitle(['03:00','ONAM CHAQIRDI...'],u*.5+.35)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[0,6,9],[0,4,-8],50],[[0,5.6,7],[0,4,-8],44]],env:(T)=>NB(T,{lamp:noise1(T*9)>-.2?'#ffd080':'#101010',lampPos:[0,8,0]}),draw:(T,u)=>kitchen(T),ov:(T,u)=>bigTxt('“BOLAM, BU YOQQA KEL!”',230,'#ffe14d',u,74),sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[1,4.6,0],[2.8,3,-4.5],40],[[1.3,4.4,-.8],[2.8,3,-4.5],34]],env:NB,draw:(T,u)=>{broom(T,{door:.25});inBed(T,{kf:'shock',ky:-.3})},ov:(T,u)=>bigTxt('...QOTIB QOLDIM',230,'#ffffff',u,80),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[1.2,4.2,-.5],[2.8,3.2,-4.5],36],[[1.4,4.1,-1.2],[2.8,3.2,-4.5],32]],env:NB,draw:(T,u)=>{broom(T,{door:.25});inBed(T,{kf:'scared',ky:-.3,hy:.3*sin(T*2)})},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,9,4],[4,1.5,-6],50],[[.5,8.4,3],[4,1.5,-6],44]],env:NB,draw:(T,u)=>{broom(T,{door:.25});inBed(T,{kf:'shock',ky:.6})},ov:(T,u)=>bigTxt('ONAM YONIMDA EDI!',230,'#ff2a2a',u,84),flash:(u)=>u<.05?.35:0,sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[5.4,4.4,-.6],[5.2,2,-4.2],42],[[5.4,4.2,-1.3],[5.2,2,-4.2],36]],env:NB,draw:(T,u)=>{broom(T,{door:.25});inBed(T,{kf:'shock'})},ov:(T,u)=>bigTxt('“BORMA...”',230,'#ffffff',u,96),sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[8,4.6,-1.5],[4.2,2.4,-4.4],44],[[7.6,4.5,-2],[4.2,2.4,-4.4],40]],env:NB,shake:.05,draw:(T,u)=>{broom(T,{door:.25});inBed(T,{kf:'scared',ky:.4})},ov:(T,u)=>bigTxt('“BU MEN EMAS”',230,'#ff2a2a',u,90),sfx:[[0,'heart'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,5.5,19],[0,4,0],46],[[0,5.2,17],[0,4,0],42]],env:RED,shake:.08,draw:(T,u)=>{kitchen(T);C(fake,{x:0,z:5,yaw:0,scale:1.05,face:'glow',aL:-.3,aR:-.3},T)},ov:(T,u)=>bigTxt('NEGA KELMAYAPSAN?',230,'#ff2a2a',u,80),sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[-4,5.4,6],[10.6,3.5,3],46],[[-3,5.2,5],[10.6,3.5,3],40]],env:RED,shake:.12,draw:(T,u)=>{broom(T,{door:lerp(.25,.9,u)});inBed(T,{kf:'scared',ky:1})},sfx:[[0,'door'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[-6,7,10],[4,2.5,-3],50],[[-5,6.6,9],[4,2.5,-3],48]],env:RED,draw:(T,u)=>{broom(T,{door:.9});inBed(T,{kf:'scared',ky:1})},ov:(T,u)=>abCard(T,u,'KO‘RPAGA YASHIRINAMAN','CHIROQNI YOQAMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[0,8,6],[4,2,-5],48],[[.4,7.6,5],[4,2,-5],44]],env:NB,draw:(T,u)=>{broom(T,{door:.9});inBed(T,{kf:'scared',ky:.3})},ov:(T,u)=>askCmt(T,u,'ONANGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,5.5,19],[0,4,0],46],[[0,5.3,17.5],[0,4,0],44]],env:RED,draw:(T,u)=>{kitchen(T);C(fake,{x:0,z:5,yaw:0,scale:1.05,face:'glow'},T)},ov:(T,u)=>endSub(T,u,'DAVOMI ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
