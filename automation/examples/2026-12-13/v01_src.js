// CHANA — bobom: tunda qorli tepalikdan chana uchma; orqadan ikkinchi chana, oq kiyimli qora ko'zli bola; 50 yil oldin yo'qolgan
const NB=(T,o={})=>E('night',Object.assign({fog:'#16203c',fogD:.014,amb:'#7a8ab8',sun:'#b0c0e8',lamp:'#ffe0a0',lampPos:[0,9,4]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.014,amb:'#a85058',sun:'#c05058',lampPos:[0,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#e8eef6',fogD:.008,amb:'#c8d0e0',sun:'#fff4e0'});
const KIDW={...KID,shirt:'#c8382a',pants:'#2b2f3a',hat:'cap',hatCol:'#2a6ad0'};
const PALE={...LK.kid,skin:'#e8eef2',shirt:'#f4f6f8',pants:'#e8ecf0',shoes:'#d8dce0',hair:'#d8dce0',eyeGlow:'#050505'};
const SL=-.32; // qiyalik
function hill(){snowField();BM(chain(M.T(0,4,-14),M.RX(-SL)),22,.6,40,'#e8eef6');for(let i=0;i<6;i++){const z=-30+i*6;tree(-9+hash(i)*2,z,.9,'#2a4a3a');tree(9-hash(i+4)*2,z+3,.9,'#2a4a3a')}
 house(-16,10,'#b8a07a');win(-13.4,3,10,PI/2,2,1.8,'#ffd27a',.9);streetLamp(5,14,1)}
// sl: qiyalik bo'ylab z, y balandlik
function hy(z){return Math.max(0,4.3-(z+14)*Math.tan(SL)*-1)}
function sled(x,z,col){BM(chain(M.T(x,hy(z)+.35,z),M.RX(-SL)),1.8,.3,3.2,col||'#a83a22');BM(chain(M.T(x-.8,hy(z)+.1,z),M.RX(-SL)),.15,.2,3.6,'#555');BM(chain(M.T(x+.8,hy(z)+.1,z),M.RX(-SL)),.15,.2,3.6,'#555')}
function rider(L,x,z,T,f,o={}){sled(x,z,o.col);C(L,{x,z,y:hy(z)+1.9,yaw:o.yaw===undefined?0:o.yaw,sit:1,scale:.62,face:f,aL:o.aL||-.6,aR:o.aR||-.6,lean:o.lean||0},T)}
const S=[
 [{noSplit:1,cam:[[[1,5.4,18],[0,3.2,8],46],[[.6,5,16.4],[0,3.2,8],42]],env:NB,draw:(T,u)=>{hill();sled(2,9.4);C(KIDW,{x:1.8,z:8.4,yaw:-.3,scale:.62,face:'happy',aR:-1.8},T);C(BOBO,{x:-2,z:8.4,yaw:.4,scale:.85,face:'angry',aR:-2.2},T)},ov:(T,u)=>{hookTitle(['BOBOM AYTARDI:','TUNDA CHANA UCHMA!'],u*.5+.35);hookPulse(T);motes(T,'#ffffff',50,.5)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-4,5,22],[-12,3,12],44],[[-4.6,4.8,20],[-12,3,12],40]],env:NB,draw:(T,u)=>{hill();C(KIDW,{x:-12,z:13,yaw:-1.2,scale:.62,face:'happy',...walk(T,5,.4)},T);C(BOBO,{x:-14.6,z:14.4,yaw:2.2,scale:.85,face:'calm'},T)},ov:(T,u)=>{bigTxt('QISHLOQDA, BOBOMNIKIDA ❄️',230,'#ffffff',u,56);motes(T,'#ffffff',50,.5)},sfx:[[0,'whoosh'],[.4,'step']]}],
 [{noSplit:1,cam:[[[5,14,-24],[0,10,-30],46],[[4,13.4,-22],[0,10.4,-30],42]],env:NB,draw:(T,u)=>{hill();rider(KIDW,0,-29,T,'happy',{yaw:0})},ov:(T,u)=>{bigTxt('YARIM TUN. TEPALIK.',230,'#ffe14d',u,62);motes(T,'#ffffff',50,.5)},sfx:[[0,'drone'],[.5,'step']]}],
 [{noSplit:1,cam:[[[7,12,-12],[0,7,-20],46],[[7,8,-2],[0,4,-8],46]],env:NB,draw:(T,u)=>{hill();rider(KIDW,0,lerp(-24,-6,u),T,'laugh',{lean:.2})},ov:(T,u)=>{subPill(T,u);motes(T,'#ffffff',60,.5)},sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:[[[-6,7,2],[0,3,-4],46],[[-5.6,6.6,1],[0,3,-4],42]],env:NB,shake:.012,draw:(T,u)=>{hill();rider(KIDW,0,-4,T,'scared',{yaw:PI*.85})},ov:(T,u)=>{bigTxt('ORQAMDAN OVOZ KELDI...',230,'#ffffff',u,60);motes(T,'#ffffff',60,.5)},sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[5,8.4,-6],[0,6,-18],44],[[4.4,8.2,-7],[0,6.4,-18],40]],env:(T)=>NB(T,{amb:'#5a6a98'}),shake:.02,draw:(T,u)=>{hill();rider(KIDW,0,-5,T,'shock',{yaw:PI*.9});rider(PALE,.4,lerp(-28,-16,u),T,'glow',{col:'#d8dce0'})},ov:(T,u)=>{bigTxt('IKKINCHI CHANA!',230,'#ff2a2a',u,70);motes(T,'#ffffff',60,.5)},flash:(u)=>u<.08?.5:0,sfx:[[0,'stinger'],[.2,'whoosh']]}],
 [{noSplit:1,cam:[[[2.6,9.4,-8],[.4,7.6,-14],40],[[2.2,9,-9.4],[.4,7.6,-14],34]],env:RED,shake:.02,draw:(T,u)=>{hill();rider(PALE,.4,-14,T,'glow',{col:'#d8dce0'})},ov:(T,u)=>{bigTxt('KO‘ZLARI QOP-QORA!',230,'#ff2a2a',u,66)},sfx:[[0,'stinger'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[-5,9,-2],[0,7,-12],44],[[-4,8.6,-4],[0,7,-12],38]],env:RED,shake:.03,draw:(T,u)=>{hill();rider(KIDW,0,-6,T,'shock',{yaw:PI*.9,aL:-2.4,aR:-2.4});rider(PALE,.4,-11.5,T,'evil',{col:'#d8dce0',aL:-1.6,aR:-1.6})},ov:(T,u)=>{bigTxt('CHANAMNI QAYTAR!',230,'#ff2a2a',u,68)},flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.2,'hit']]}],
 [{at:0,cam:[[[-8,5,22],[-12,3,13],44],[[-8.4,4.8,20.6],[-12,3,13],40]],env:MORN,draw:(T,u)=>{hill();C(BOBO,{x:-14,z:13,yaw:.6,scale:.85,face:'shock',aR:-1.4},T);C(KIDW,{x:-11,z:14.4,yaw:-.8,scale:.62,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB BOBOM AYTDI...',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[2,5,6],[0,3,-6],44],[[1.6,4.6,4.6],[0,3,-6],38]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{hill();sled(.4,-6,'#d8dce0')},ov:(T,u)=>{bigTxt('50 YIL OLDIN YO‘QOLGAN!',230,'#ff2a2a',u,58)},flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[6,9.6,-4],[0,7,-14],44],[[5.6,9.2,-5],[0,7,-14],40]],env:RED,draw:(T,u)=>{hill();rider(PALE,.4,-14,T,'evil',{col:'#d8dce0'})},ov:(T,u)=>ctaEnd(T,u,0,'Chana uchmoqchi bo‘lsangiz','Uchmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[5.6,9.2,-5],[0,7,-14],40],[[5.5,9.2,-5.1],[0,7,-14],39]],env:RED,draw:(T,u)=>{hill();rider(PALE,.4,-14,T,'evil',{col:'#d8dce0'})},ov:(T,u)=>ctaEnd(T,u,1,'Chana uchmoqchi bo‘lsangiz','Uchmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
