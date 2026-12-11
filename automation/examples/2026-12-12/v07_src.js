// BEKAT — opam: tunda bo'sh bekatda yolg'iz o'tirma; qora paltoli ayol yoniga o'tirdi; yuzi yo'q; haydovchi "orqaga qarama"; bekatdan qo'l silkitdi
const NB=(T,o={})=>E('night',Object.assign({fog:'#0c1426',fogD:.014,amb:'#5a6a98',sun:'#8a9ac8',lamp:'#ffe0a0',lampPos:[6,8,2]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.014,amb:'#a85058',sun:'#c05058',lampPos:[6,8,0],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const KIDB={...KID,shirt:'#2f7de1',item:'phone'};const KIDN={...KID,shirt:'#2f7de1'};
const OPA={...LK.girl,shirt:'#8a3ad0',dress:'#6a2ab0'};
const WOM={skin:'#0c0c0e',eye:'#0c0c0e',shirt:'#141418',coat:'#141418',dress:'#141418',shoes:'#0a0a0a',hat:'hood',hatCol:'#141418'};
const WOMF={...WOM,skin:'#dcd6cc',eye:'#dcd6cc'};
function stop(T,o={}){street({},T);const on=o.flick?(noise1(T*9)>-.1?1:0):1;B(8,0,0,.3,5.4,7,'#5a6a7a');B(7,5.4,0,3,.25,7.6,'#3a4a5a');B(6.6,1.4,0,1.4,.25,5.4,'#8a5a32');for(const z of[-2.4,2.4])B(6.6,0,z,.3,1.4,.3,'#333');
 B(7.9,2.6,-2.2,.1,2.4,1.8,'#e8d8a8',.4);streetLamp(5.4,4.6,on);if(o.wom)C(o.face?WOMF:WOM,{x:o.wx||6.6,z:o.wz===undefined?-1.4:o.wz,y:o.wsit===0?0:0,yaw:-PI/2,sit:o.wsit===0?0:1,headYaw:o.hy||0,scale:.85,face:o.wf||'calm',aR:o.wave?-2.6+sin(T*6)*.4:0},T);
 if(o.kid!==false)C(o.ph?KIDB:KIDN,{x:6.6,z:1.4,yaw:-PI/2,sit:1,headYaw:o.khy||0,scale:.65,face:o.kf||'calm',aR:o.ph?-1.4:0},T)}
function bus(x,z,T,o={}){B(x,.7,z,4.2,4.4,14,'#e8b030');B(x,.7,z,4.24,.6,14.04,'#c04020');for(let i=0;i<5;i++)B(x+2.12,2.8,z-5.2+i*2.6,.06,1.6,2.2,'#bfe6ff',.7);B(x,2.8,z+7.02,3.6,1.8,.06,'#bfe6ff',.5);
 for(const s of[-1,1])for(const w of[-4.4,4.4])B(x+s*2,0,z+w,.6,1.4,1.4,'#111');B(x-1.4,1.4,z+7.04,.6,.4,.06,'#fff6c0',2);B(x+1.4,1.4,z+7.04,.6,.4,.06,'#fff6c0',2);
 if(o.drv)C(DADA,{x:x+.6,z:z+5.6,y:1.2,yaw:o.dy||0,sit:1,scale:.7,face:'angry',aR:-2.2},T)}
const CS=[[[-3,4.4,7],[6.4,2.8,0],48],[[-2.4,4.2,6],[6.4,2.8,0],44]];
const S=[
 [{noSplit:1,cam:CS,env:(T)=>NB(T),draw:(T,u)=>{stop(T,{kf:'scared'});C(OPA,{x:3.2,z:3.4,yaw:-.9,scale:.8,face:'angry',aR:-2.2},T)},ov:(T,u)=>{hookTitle(['OPAM AYTDI:','BEKATDA YOLG‘IZ O‘TIRMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-2,5,16],[4,2.6,0],48],[[-1.4,4.6,14],[4.6,2.6,0],44]],env:(T)=>NB(T),draw:(T,u)=>{stop(T,{kid:false});C(KIDN,{x:lerp(5,6,u),z:lerp(10,3,u),yaw:PI,scale:.65,face:'calm',...walk(T,6,.5)},T)},ov:(T,u)=>bigTxt('KURSDAN QAYTDIM',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.3,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[-6,7,12],[5,2,-2],48],[[-5,6.4,10.6],[5,2,-2],44]],env:(T)=>NB(T),draw:(T,u)=>{stop(T,{kf:'calm',ph:1})},ov:(T,u)=>bigTxt('FAQAT MEN VA 1 CHIROQ',230,'#ffe14d',u,58),sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[1,3.6,4],[6.6,2.6,1],44],[[1.6,3.4,3],[6.6,2.6,1],38]],env:(T)=>NB(T),draw:(T,u)=>{stop(T,{kf:'calm',ph:1})},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:CS,env:(T)=>NB(T),draw:(T,u)=>{stop(T,{kf:'scared',wom:1,wsit:u>.5?1:0,wz:u>.5?-1.4:lerp(-9,-1.4,u*2)})},ov:(T,u)=>bigTxt('QORA PALTOLI AYOL',230,'#ffffff',u,62),sfx:[[0,'step'],[.25,'step'],[.5,'thud']]}],
 [{noSplit:1,cam:[[[.6,4.2,0],[6.6,2.8,0],50],[[1.2,4,0],[6.6,2.8,0],44]],env:(T)=>NB(T),shake:.01,draw:(T,u)=>{stop(T,{kf:'scared',wom:1,hy:-1.1,khy:.4})},ov:(T,u)=>bigTxt('U MENGA TIKILDI...',230,'#ffe14d',u,62),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[1.2,4.2,.6],[6.6,3,-.2],48],[[2,4,.2],[6.6,3.2,-.6],40]],env:(T)=>RED(T),shake:.03,draw:(T,u)=>{stop(T,{flick:1,wom:1,face:1,kf:'shock',khy:.5})},ov:(T,u)=>bigTxt('YUZI YO‘Q EDI!',230,'#ff2a2a',u,70),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[-4,5,14],[2,3,0],48],[[-3.4,4.6,12],[2,3,0],44]],env:(T)=>NB(T),draw:(T,u)=>{stop(T,{wom:1,kf:'shock'});bus(2,lerp(-30,-2,ease(clamp(u*1.6,0,1))),T,{drv:1})},ov:(T,u)=>bigTxt('“TEZ CHIQ! ORQAGA QARAMA!”',230,'#ff2a2a',u,52),sfx:[[0,'engine'],[.4,'bell']]}],
 [{noSplit:1,cam:[[[0,4.4,6],[5.2,3.4,0],44],[[0,4.4,-3],[5.2,3.4,0],42]],env:(T)=>RED(T),shake:.015,draw:(T,u)=>{stop(T,{kid:false,wom:1,wsit:0,wz:0,wx:5.2,wave:1,face:1})},ov:(T,u)=>bigTxt('U QO‘L SILKITARDI!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.2,'engine']]}],
 [{noSplit:1,cam:[[[0,4.4,5],[5.2,3.2,0],44],[[.6,4.2,4.4],[5.2,3.2,0],40]],env:(T)=>RED(T),draw:(T,u)=>{stop(T,{kid:false,wom:1,wsit:0,wz:0,wx:5.2,wave:1,face:1})},ov:(T,u)=>ctaEnd(T,u,0,'Bekatda o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[.6,4.2,4.4],[5.2,3.2,0],40],[[.7,4.2,4.3],[5.2,3.2,0],39]],env:(T)=>RED(T),draw:(T,u)=>{stop(T,{kid:false,wom:1,wsit:0,wz:0,wx:5.2,wave:1,face:1})},ov:(T,u)=>ctaEnd(T,u,1,'Bekatda o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
