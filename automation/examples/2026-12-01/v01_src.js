// TIRNOQ (1-qism, A/B) — buvi taqiqi, yotoqxona, deraza tagidagi qog'oz, karavot chetidagi soya
const PART='1-QISM';
const kid={...LK.boy,shirt:'#3a8a5a',pants:'#2a2d3a',hair:'#1a120c'};
const buvi={...LK.kampir,shirt:'#6a3a5e',dress:'#5a2d4c'};
const ghost={...LK.kampir,shirt:'#1a141c',dress:'#120c14',hatCol:'#3a3438',skin:'#b0a8a0'};
const WM=(T)=>E('warm',{fog:'#e8dcc8',fogD:.012,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]});
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.018,amb:'#5a6494',sun:'#7a88b8',lamp:'#a0b8ff',lampPos:[-8,7,-2]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[-6,7,0],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function sill(T,o={}){B(-10.1,3.4,-2,1.2,.12,3.2,'#d8cfc0');if(!o.empty){B(-10.1,3.55,-2,1,.04,1.4,'#f6f2e6');for(let i=0;i<10;i++)B(-10.2+hash(i)*.6,3.6,-2.5+hash(i+4)*1,.12,.04,.08,'#f2dcc8')}}
function shadowWin(T,k){if(k<=0)return;const z=-2+.25*sin(T*1.3);B(-10.3,5.7,z,.06,1.1*k,.9*k,'#05060a');B(-10.3,4.2,z,.06,2*k,1.6*k,'#05060a');B(-10.3,4.6,z+1.1*k,.06,.18,1.2*k,'#05060a')}
function br(T,o={}){bedroom({night:o.night,door:0},T);sill(T,o);shadowWin(T,o.sh||0);if(o.lamp)bulb(0,9,0,noise1(T*7)>-.3)}
function lying(T,f){C(kid,{x:4,y:1.6,z:-6,yaw:PI,lean:-PI/2,scale:.65,face:f||'scared'},T)}
const S=[
 [{noSplit:1,cam:[[[.5,6.4,13],[.5,4,0],48],[[.5,6,11],[.5,4,0],44]],env:WM,draw:(T,u)=>{livingRoom({},T);C(buvi,{x:-1.5,z:0,yaw:.4,scale:.9,face:'angry',aR:-1.6},T);C(kid,{x:2.5,z:1,yaw:-.6,scale:.65,face:'calm'},T)},ov:(T,u)=>hookTitle(['BUVIM AYTDI:','KECHASI TIRNOQ OLMA!'],u*.5+.35),sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-2,6.4,8],[4,2.4,-5],46],[[-1.4,6,6.4],[4,2.4,-5],40]],env:(T)=>NB(T,{lamp:'#ffd890',lampPos:[2,8,-2]}),draw:(T,u)=>{br(T,{night:1,lamp:1});C(kid,{x:3.4,y:1.6,z:-4,yaw:-.3,scale:.65,face:'calm',sit:1,aR:-1.2},T)},ov:(T,u)=>{clockTxt('00:00',230,'#ffe14d');bigTxt('✂️ QAYCHINI OLDIM',380,'#ffffff',u,66)},sfx:[[0,'tick'],[.4,'click'],[.7,'click']]}],
 [{noSplit:1,cam:[[[-5,5.8,1.5],[-10.4,3.5,-2],44],[[-6.2,5.2,.4],[-10.4,3.5,-2],38]],env:(T)=>NB(T,{lamp:'#ffd890',lampPos:[-6,7,0]}),draw:(T,u)=>br(T,{night:1}),ov:(T,u)=>bigTxt('DERAZA TAGIGA QO‘YDIM',230,'#ffe14d',u,66),sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:[[[-6,7,9],[3,2.5,-4],50],[[-5,6.6,8],[3,2.5,-4],46]],env:NB,draw:(T,u)=>{br(T,{night:1});lying(T,'sleep')},ov:(T,u)=>{subPill(T,u);zzz(470,700,T)},sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-5,5.6,1.2],[-10.4,3.5,-2],42],[[-6,5.3,.2],[-10.4,3.5,-2],36]],env:WM,draw:(T,u)=>br(T,{empty:1}),ov:(T,u)=>bigTxt('QOG‘OZ BO‘M-BO‘SH!',230,'#ff2a2a',u,84),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[-2,6,6],[-10.6,4.8,-2],46],[[-4,5.8,3.5],[-10.6,4.8,-2],40]],env:NB,shake:.05,draw:(T,u)=>{br(T,{night:1,empty:1,sh:clamp(u*2,0,1)});lying(T)},ov:(T,u)=>bigTxt('CHIQ... CHIQ... ✂️',230,'#ffffff',u,90),sfx:[[0,'click'],[.3,'click'],[.6,'click'],[.8,'heart']]}],
 [{noSplit:1,cam:(u,T)=>[[[lerp(-6,-2,u),6.2,lerp(9,4,u)],[3,2,-5],46]],env:NB,draw:(T,u)=>{br(T,{night:1,empty:1,sh:1});lying(T)},ov:(T,u)=>bigTxt(['1-KECHA','2-KECHA','3-KECHA'][Math.min(2,Math.floor(u*3))],230,'#ffe14d',(u*3)%1,96),sfx:[[0,'heart'],[.33,'heart'],[.66,'heart']]}],
 [{noSplit:1,cam:[[[-6,8.4,7],[2.6,2.2,-5],46],[[-5.2,8,6],[2.6,2.2,-5],42]],env:RED,shake:.04,draw:(T,u)=>{br(T,{night:1,empty:1});lying(T,'shock');C(ghost,{x:1.6,y:1.2,z:-4.2,yaw:PI/2,scale:.85,face:'none',sit:1},T)},ov:(T,u)=>bigTxt('KARAVOT CHETIDA KIMDIR...',230,'#ffffff',u,64),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-4.6,6.2,.6],[1.6,3.8,-4.2],42],[[-3.8,6,0],[1.6,4,-4.2],38]],env:RED,shake:.1,draw:(T,u)=>{br(T,{night:1,empty:1});lying(T,'shock');C(ghost,{x:1.6,y:1.2,z:-4.2,yaw:-PI/2-.3,scale:.85,face:'glow',sit:1,aR:-1.4},T)},ov:(T,u)=>bigTxt('QO‘LIDA QAYCHI ✂️',230,'#ff2a2a',u,90),flash:(u)=>u<.06?.6:0,sfx:[[0,'stinger'],[.2,'hit']]}],
 [{noSplit:1,cam:[[[-7,7,8],[2,2.5,-4],50],[[-6,6.6,7],[2,2.5,-4],46]],env:RED,draw:(T,u)=>{br(T,{night:1,empty:1});lying(T,'scared');C(ghost,{x:1.6,y:1.2,z:-4.2,yaw:PI/2,scale:.85,face:'none',sit:1},T)},ov:(T,u)=>abCard(T,u,'BUVIMNI CHAQIRAMAN','UXLAGANDEK YOTAMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[-5,6.6,9],[0,3,-3],50],[[-4.4,6.4,8],[0,3,-3],46]],env:NB,draw:(T,u)=>{br(T,{night:1,empty:1,sh:1});lying(T)},ov:(T,u)=>askCmt(T,u,'TIRNOQ OLADIGAN DO‘STINGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[-4,5.6,0],[-10.4,4.4,-2],44],[[-4.8,5.4,-.6],[-10.4,4.4,-2],40]],env:RED,draw:(T,u)=>br(T,{night:1,empty:1,sh:1}),ov:(T,u)=>endSub(T,u,'2-QISM ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.4});
