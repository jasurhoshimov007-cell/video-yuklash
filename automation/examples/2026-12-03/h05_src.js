// KECHASI SUPURMA — onam: supurma; supurgi o'zi yuradi, axlat yana uy ichida
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.018,amb:'#5a6494',sun:'#7a88b8',lamp:'#ffd890',lampPos:[0,8.5,0]},o));
const WM=(T)=>E('warm',{fog:'#e8dcc8',fogD:.012,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.018,amb:'#8a3a42',sun:'#b04850',lampPos:[4,7,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const DK=(T)=>E('night',{fog:'#0a0e1c',fogD:.025,amb:'#4a5878',sun:'#6a78a0',lamp:'#6a80c0',lampPos:[-6,8,-2]});
const DX=12.7,DZ=4;
function lr(T,o={}){livingRoom({night:o.night,door:o.door||0,table:false},T);if(o.hole)B(12.42,0,DZ,.12,6.5,3,'#05070c');if(o.trash)trash(9.5,DZ,10)}
function sweeper(T,x,z,yaw,face){C({...KID},{x,z,yaw,scale:.65,face,aR:-1.1+sin(T*5)*.25,aL:-1.1+sin(T*5)*.25},T);broom(x+Math.sin(yaw)*1.6,z+Math.cos(yaw)*1.6,T,{move:1})}
const S=[
 [{noSplit:1,cam:[[[0,5,9],[0,3,-2],50],[[0,4.6,6.5],[0,3,-2],44]],env:NB,draw:(T,u)=>{lr(T,{night:1});C(ONA,{x:2.2,z:-2.5,yaw:-.4,scale:.9,face:'angry',aR:-1.7},T);sweeper(T,-1.8,-.8,.5,'scared')},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','KECHASI UYNI SUPURMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-4,6,8],[1,2,-3],48],[[-2.5,5.4,6.5],[1,2,-3],44]],env:NB,draw:(T,u)=>{lr(T,{night:1,trash:0});sweeper(T,1,-3,-.8,'calm');trash(-1,-4,8)},ov:(T,u)=>{clockTxt('00:00',230,'#ffe14d');bigTxt('YARIM TUNDA SUPURDIM 🧹',360,'#ffffff',u,62)},sfx:[[0,'slide'],[.5,'slide']]}],
 [{noSplit:1,cam:[[[4,5,9],[DX,2.5,DZ],46],[[6,4.6,8],[DX,2.5,DZ],40]],env:NB,draw:(T,u)=>{lr(T,{night:1,hole:1});C({...KID,item:'box'},{x:lerp(8,10.5,u),z:DZ,yaw:PI/2,scale:.65,face:'calm',aR:-1.4},T)},ov:(T,u)=>bigTxt('AXLAT — ESHIKDAN TASHQARIGA',230,'#ffffff',u,58),sfx:[[0,'step'],[.6,'thud']]}],
 [{noSplit:1,cam:[[[0,5.4,8],[-5,2.6,-4],48],[[-1,5,6.5],[-5,2.6,-4],44]],env:DK,draw:(T,u)=>{kitchen({lit:0},T);broom(-6,-4,T,{})},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{cam:[[[-2,5,4],[-6,2,-4],46],[[-2.6,4.6,3],[-6,2,-4],40]],env:DK,shake:.03,draw:(T,u)=>{kitchen({lit:0},T);broom(-6,-4,T,{move:1})},ov:(T,u)=>{clockTxt('03:00',230,'#ff2a2a');bigTxt('SHITIR... SHITIR...',360,'#ffffff',u,74)},sfx:[[0,'tick'],[.3,'slide'],[.6,'slide']]}],
 [{noSplit:1,cam:[[[-2,4.4,3],[-6,2,-4.4],46],[[-2.6,4,2.2],[-6,2.2,-4.4],40]],env:(T)=>E('red',{fog:'#14060a',fogD:.02,amb:'#7a3a42',sun:'#a04850',lampPos:[0,9,-2],lamp:'#ff6040'}),shake:.06,draw:(T,u)=>{kitchen({lit:1},T);broom(-6,-4.4,T,{move:1});trash(-6.5,-3.4,6)},ov:(T,u)=>bigTxt('SUPURGI O‘ZI YURARDI!',230,'#ff2a2a',u,76),flash:(u)=>u<.06?.6:0,sfx:[[0,'click'],[.05,'stinger'],[.4,'slide']]}],
 [{noSplit:1,cam:[[[0,5.6,8],[0,3,-2],46],[[0,5.2,6.5],[0,3,-2],42]],env:WM,draw:(T,u)=>{lr(T,{});C(ONA,{x:1.8,z:-2.2,yaw:-.5,scale:.9,face:'calm'},T);C(KID,{x:-1.6,z:-.8,yaw:.6,scale:.65,face:'talk'},T)},ov:(T,u)=>bigTxt('ERTALAB ONAMGA AYTDIM',230,'#ffffff',u,64),sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:[[[-3.8,4.4,3],[1.8,3.6,-2.2],44],[[-3.2,4.3,2.4],[1.8,3.7,-2.2],40]],env:WM,draw:(T,u)=>{lr(T,{});C({...ONA,skin:'#e8e4dc'},{x:1.8,z:-2.2,yaw:-.9,scale:.9,face:'shock',headYaw:ramp(u,.3,.8)*1.2},T)},ov:(T,u)=>bigTxt('ONAMNING RANGI OQARDI...',230,'#ffffff',u,64),sfx:[[0,'heart'],[.5,'heart']]}],
 [{cam:[[[6,3.8,8.6],[10,1,DZ],42],[[6.8,3.4,7.6],[10,1,DZ],36]],env:RED,shake:.05,draw:(T,u)=>{lr(T,{night:1,trash:1});broom(DX-1.2,DZ+1.8,T,{})},ov:(T,u)=>bigTxt('AXLAT YANA UY ICHIDA!',230,'#ff2a2a',u,74),flash:(u)=>u<.06?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[5.6,4.4,8.6],[DX-1.6,2.2,DZ],46],[[6.2,4.2,8],[DX-1.6,2.2,DZ],42]],env:RED,draw:(T,u)=>{lr(T,{night:1,trash:1});broom(DX-1.2,DZ+1.8,T,{move:1})},ov:(T,u)=>ctaEnd(T,u,0,'Kechasi supurmoqchi bo‘lsangiz','Supurmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[6.2,4.2,8],[DX-1.6,2.2,DZ],42],[[6.5,4.2,7.7],[DX-1.6,2.2,DZ],40]],env:RED,draw:(T,u)=>{lr(T,{night:1,trash:1});broom(DX-1.2,DZ+1.8,T,{move:1})},ov:(T,u)=>ctaEnd(T,u,1,'Kechasi supurmoqchi bo‘lsangiz','Supurmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72});build(TIMINGDATA,S,{tail:1.5});
