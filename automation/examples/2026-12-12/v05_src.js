// SANDAL — buvim: qishda tunda sandal ostiga oyoq tiqma; ichida kimdir oyog'imni ushladi; buvim "sana!"; ko'rpa ostida bir juft ortiqcha oyoq
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1630',fogD:.012,amb:'#5a6a98',sun:'#8a9ac8',lamp:'#ffb070',lampPos:[0,6,0]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,6,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const SN=(T)=>E('night',{fog:'#1a2440',fogD:.012,amb:'#7a8ab8',sun:'#a8b8e0',lamp:'#ffe0a0',lampPos:[0,7,4]});
const KIDP={...KID,shirt:'#e8e8f0',pants:'#5a6a9a'};const PALE='#6fa08a';const UND=(T)=>E('night',{fog:'#100808',fogD:.01,amb:'#7a6a6a',sun:'#c08060',lamp:'#ff8a3a',lampPos:[0,1.2,0]});
function sandal(T,o={}){B(0,0,0,5,1.8,5,'#6a4426');B(0,1.8,0,7.8,.25,7.8,'#c43a6a');for(const s of[-1,1]){B(0,0,s*3.85,7.8,1.8,.12,'#b02a5a');B(s*3.85,0,0,.12,1.8,7.8,'#b02a5a')}
 for(let i=0;i<4;i++)B(-2.7+i*1.8,1.82,3.92,.9,.2,.05,'#f2c94c');B(0,2.05,0,4.4,.06,4.4,'#e8d8a8');non(-.8,2.1,0);piyola(.8,2.1,.4);
 if(o.hands){const k=o.hands;for(const sx of[-1,1]){B(sx,.1,3.9+k,.7,.5,k*2.2,PALE);for(let f=0;f<4;f++)B(sx-.27+f*.18,.2,3.9+k*2.2+.3,.12,.15,.7,PALE)}}}
function sit(look,x,z,ry,T,o={}){C(look,{x,z,y:0,yaw:ry,sit:1,scale:o.s||.8,face:o.f||'calm',blink:o.f?undefined:1,aR:o.aR||0},T)}
function rm(T,o={}){livingRoom({night:1,table:false},T);sandal(T,o);sit(BUVI,-4.7,0,PI/2,T,{f:o.bf,aR:o.bar});sit(DADA,0,-4.7,0,T);sit(ONA,4.7,0,-PI/2,T);
 if(o.kid!==false)C(KIDP,{x:0,z:o.kz||4.7,y:0,yaw:PI,sit:1,scale:.65,face:o.kf||'calm',blink:o.kf?undefined:1},T)}
function under(T,o={}){B(0,-.5,0,10,.5,10,'#2a1810');B(-5,0,0,.2,1.9,10,'#3a1018');B(0,0,-5,10,1.9,.2,'#3a1018');B(0,0,0,2,1,2,'#ff6a1a',1.4);if(!o.all)B(0,1.9,0,10,.2,10,'#5a1a2a');
 const feet=(x,z,ry,col)=>{const m=chain(M.T(x,.3,z),M.RY(ry));for(const s of[-.35,.35]){BM(chain(m,M.T(s,0,0)),.5,.5,2.6,col);BM(chain(m,M.T(s,.1,-1.4)),.55,.6,.4,col)}};
 feet(0,4.2-(o.pull||0),0,'#f1c99a');if(o.all){feet(-4.2,0,-PI/2,'#e9c7a4');feet(0,-4.2,PI,'#e2b088');feet(4.2,0,PI/2,'#f1c9a0');feet(-2.8,-3,-2.4,PALE)}
 if(o.grab){const g=o.grab,zf=2.6-(o.pull||0);for(const s of[-.35,.35]){B(s,.15,zf-1.6+g*.8,.62,.5,3.2,PALE);for(let f=0;f<3;f++)B(s-.2+f*.2,.45,zf+.1,.1,.3,.9*g,PALE)}}
 if(o.tags){[[-5,2,-1],[0,2,-5],[5,2,-1],[0,2,5.6]].forEach((p,i)=>projTxt(p,String(i+1),56,'#ffe14d',8));projTxt([-3.4,2.2,-4],'5?!',64,'#ff2a2a',10)}}
const CW=[[[3,7,12],[0,1.6,0],50],[[2.6,6.4,10.4],[0,1.6,0],46]];
const S=[
 [{noSplit:1,cam:[[[5.6,5.6,8.6],[-2,2.4,0],48],[[5,5.2,7.6],[-2,2.4,0],44]],env:(T)=>NB(T),draw:(T,u)=>{rm(T,{bf:'angry',bar:-2.2,kf:'scared'})},ov:(T,u)=>{hookTitle(['BUVIM AYTARDI:','SANDALGA OYOQ TIQMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[6,6,18],[0,3,-6],48],[[5,5.4,16],[0,3,-6],44]],env:SN,draw:(T,u)=>{snowField();house(0,-6,'#c9b48e',{s:1.4});C(KIDP,{x:lerp(4,1,u),z:3,yaw:-2.6,scale:.65,face:'calm',...walk(T,5,.4)},T)},ov:(T,u)=>bigTxt('QISHDA QISHLOQDA ❄️',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'step']]}],
 [{noSplit:1,cam:[[[.6,14,9],[0,0,0],50],[[.4,12.6,8],[0,0,0],46]],env:(T)=>NB(T),draw:(T,u)=>{rm(T)},ov:(T,u)=>bigTxt('HAMMA SANDAL ATROFIDA',230,'#ffe14d',u,58),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[3,5,11],[0,2,4],44],[[2.6,4.6,9.6],[0,2,4],38]],env:(T)=>NB(T),draw:(T,u)=>{rm(T,{kf:'scared'})},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-3,5,11],[0,2,4],44],[[-2.6,4.6,9.6],[0,2,4],38]],env:(T)=>NB(T),draw:(T,u)=>{rm(T,{kf:'scared',kz:4.7-ease(u)*.6})},ov:(T,u)=>bigTxt('OYOG‘IM MUZLADI...',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'slide']]}],
 [{noSplit:1,cam:[[[5.6,1.5,3.6],[0,.6,2.6],48],[[4.8,1.4,3.4],[0,.6,2.6],42]],env:UND,shake:.025,draw:(T,u)=>{under(T,{grab:ease(clamp(u*2,0,1))})},ov:(T,u)=>bigTxt('KIMDIR USHLAB OLDI!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:[[[4.8,1.4,3.4],[0,.6,2.4],42],[[4.2,1.3,3.2],[0,.6,2.2],36]],env:UND,shake:.03,draw:(T,u)=>{under(T,{grab:1,pull:ease(u)*1.4})},ov:(T,u)=>bigTxt('QO‘LLARI MUZDAY!',230,'#ff2a2a',u,64),sfx:[[0,'slide'],[.4,'heart']]},
  {at:.5,cam:[[[3.6,5,11],[0,2,3],44],[[3,4.6,10],[0,2,3],38]],env:(T)=>RED(T),shake:.04,draw:(T,u)=>{rm(T,{kf:'shock',kz:4.1-ease(u)*.9})},ov:(T,u)=>bigTxt('PASTGA TORTDI!',230,'#ff2a2a',u,66),sfx:[[0,'slide'],[.3,'thud']]}],
 [{noSplit:1,cam:[[[3,5.4,5],[-4.7,2.8,0],44],[[2.4,5,4],[-4.7,3,0],38]],env:(T)=>NB(T),shake:.01,draw:(T,u)=>{rm(T,{bf:'shock',kf:'shock'})},ov:(T,u)=>bigTxt('BUVIM PICHIRLADI: “SANA!”',230,'#ffe14d',u,54),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[0,9,7],[0,0,-.4],50],[[0,8.4,6],[0,0,-.4],46]],env:(T)=>RED(T,{lampPos:[0,5,0]}),shake:.02,draw:(T,u)=>{under(T,{all:1,tags:u>.3})},ov:(T,u)=>bigTxt('BIR JUFT ORTIQCHA OYOQ!',230,'#ff2a2a',u,58),flash:(u)=>abs(u-.3)<.05?.6:0,sfx:[[0,'drone'],[.3,'stinger'],[.35,'hit']]}],
 [{noSplit:1,cam:[[[3,5,11],[0,1.4,1],44],[[2.6,4.8,10],[0,1.4,1],40]],env:(T)=>RED(T),draw:(T,u)=>{livingRoom({night:1,table:false},T);sandal(T,{hands:.8})},ov:(T,u)=>ctaEnd(T,u,0,'Sandalga oyoq tiqmoqchi bo‘lsangiz','Tiqmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[2.6,4.8,10],[0,1.4,1],40],[[2.5,4.8,9.9],[0,1.4,1],39]],env:(T)=>RED(T),draw:(T,u)=>{livingRoom({night:1,table:false},T);sandal(T,{hands:.8})},ov:(T,u)=>ctaEnd(T,u,1,'Sandalga oyoq tiqmoqchi bo‘lsangiz','Tiqmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
