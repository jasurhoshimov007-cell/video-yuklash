// MAKTAB SAHNASI — ustoz: kechasi maktab sahnasiga chiqma; bo'sh zaldan qarsak; o'rindiqlarda qora odamlar "yana ayt!"; zal 30 yildan beri yopiq
const DARK=(T,o={})=>E('night',Object.assign({fog:'#0c1020',fogD:.016,amb:'#3a4468',sun:'#5a6a98',lamp:'#fff0c8',lampPos:[0,12,-9]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#16060a',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,10,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const LIT=(T)=>E('night',{fog:'#141018',fogD:.008,amb:'#8a7a90',sun:'#c8b8d0',lamp:'#fff0c8',lampPos:[0,12,4]});
const MORN=(T)=>E('warm',{fog:'#f0d8b0',fogD:.006});
const SHD={...LK.man,shirt:'#0c0c10',pants:'#0c0c10',skin:'#15151c',hair:'#050505',eyeGlow:'#ff2020'};
const KIDS={...KID,shirt:'#f2f2f2',pants:'#1a1a2a',tie:'#c02a2a'};
const SEATS=[];for(let r=0;r<4;r++)for(let c=0;c<5;c++)SEATS.push([-8+c*4,2+r*4.4]);
function zal(T,o={}){room({W:30,D:34,H:14,wall:'#4a2a3a',wall2:'#3a2232',floor:'#5a3a2a'});B(0,0,-13,26,2,7,'#6a3a22');B(0,2,-16.4,26,12,.4,'#8a1020');
 for(const sx of[-12,12])B(sx,2,-12,2,12,1,'#a01828');B(0,13,-12,26,1.2,1,'#a01828');SEATS.forEach(([x,z])=>chair(x,z,PI));
 if(o.spot!==false){B(0,2.02,-12,4,.05,4,'#fff4c8',1.2)}if(o.ppl)SEATS.forEach(([x,z],i)=>{if(hash(i)<o.ppl)C(SHD,{x,z:z-.2,y:2.1,yaw:PI,sit:1,scale:.7,face:'glow',aL:o.clap?-1.4+sin(T*14+i)*.3:0,aR:o.clap?-1.4-sin(T*14+i)*.3:0},T)})}
const S=[
 [{noSplit:1,cam:[[[5,7,4],[0,3.6,-11],50],[[4.4,6.6,2.4],[0,3.6,-11],46]],env:(T)=>DARK(T),draw:(T,u)=>{zal(T);C(USTOZA,{x:-2.2,z:-5,yaw:.5,scale:.85,face:'angry',aR:-2.2},T);C(KIDS,{x:0,z:-12,y:2,yaw:0,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['USTOZ AYTDI:','SAHNAGA CHIQMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[0,9,16],[0,2,-6],48],[[0,8,13],[0,2,-6],44]],env:(T)=>LIT(T),draw:(T,u)=>{zal(T,{spot:false});C(KIDS,{x:-2,z:-12,y:2,yaw:.2,scale:.65,face:'happy',aR:-1.8},T);C(USTOZA,{x:3,z:-6,yaw:-.4,scale:.85,face:'happy'},T)},ov:(T,u)=>bigTxt('BAYRAMGA TAYYORLANDIM',230,'#ffffff',u,58),sfx:[[0,'whoosh'],[.3,'bell']]}],
 [{noSplit:1,cam:[[[0,10,15],[0,2,-4],48],[[0,9.4,13],[0,2,-6],42]],env:(T)=>DARK(T),draw:(T,u)=>{zal(T)},ov:(T,u)=>bigTxt('ZAL BO‘M-BO‘SH...',230,'#ffe14d',u,64),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[4,5,-2],[0,3.6,-12],44],[[3.4,4.8,-3.4],[0,3.6,-12],38]],env:(T)=>DARK(T),draw:(T,u)=>{zal(T);C(KIDS,{x:0,z:-12,y:2,yaw:.3,scale:.65,face:'scared'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,5.6,-1],[0,4,-12],44],[[0,5.2,-3],[0,4,-12],38]],env:(T)=>DARK(T),draw:(T,u)=>{zal(T);C(KIDS,{x:0,z:-12,y:2,yaw:0,scale:.65,face:'talk',aR:-1.4+sin(T*3)*.3},T)},ov:(T,u)=>bigTxt('SHE’RIMNI AYTDIM',230,'#ffffff',u,62),sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:[[[0,6,-10],[0,2.6,8],46],[[0,5.6,-9],[0,2.6,8],40]],env:(T)=>DARK(T,{lampPos:[0,10,4]}),shake:.015,draw:(T,u)=>{zal(T,{spot:false})},ov:(T,u)=>bigTxt('BO‘SH ZALDAN QARSAK!',230,'#ff2a2a',u,62),sfx:[[0,'stinger'],[.1,'cheer']]}],
 [{noSplit:1,cam:[[[0,6.4,-10],[0,2.6,8],46],[[0,6,-8.6],[0,2.6,8],38]],env:(T)=>RED(T),shake:.03,draw:(T,u)=>{zal(T,{spot:false,ppl:1,clap:1})},ov:(T,u)=>bigTxt('HAMMA O‘RINDIQDA QORA ODAMLAR!',230,'#ff2a2a',u,50),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit'],[.3,'cheer']]}],
 [{noSplit:1,cam:[[[2,5,-6],[-1,3.2,4],40],[[1.6,4.6,-4.6],[-1,3,4],32]],env:(T)=>RED(T),shake:.03,draw:(T,u)=>{zal(T,{spot:false,ppl:1})},ov:(T,u)=>bigTxt('“YANA AYT!”',230,'#ff2a2a',u,76),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.3,'drone']]}],
 [{at:0,cam:[[[5,6.4,3],[0,3,-7.6],46],[[4.4,6,1.8],[0,3,-7.6],40]],env:MORN,draw:(T,u)=>{zal(T,{spot:false});C(USTOZA,{x:-2,z:-7.6,yaw:.4,scale:.85,face:'calm',aR:-1.6},T);C(KIDS,{x:2,z:-6.6,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB USTOZ AYTDI:',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[0,5.6,-1.4],[-2,4.2,-7.6],42],[[-.4,5.4,-2.4],[-2,4.4,-7.6],36]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{zal(T,{spot:false});C(USTOZA,{x:-2,z:-7.6,yaw:.4,scale:.85,face:'shock',aR:-1.6},T)},ov:(T,u)=>bigTxt('ZAL 30 YILDAN BERI YOPIQ!',230,'#ff2a2a',u,58),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[3,6,-8],[0,2.6,6],44],[[2.6,5.8,-7],[0,2.6,6],40]],env:(T)=>RED(T),draw:(T,u)=>{zal(T,{spot:false,ppl:1})},ov:(T,u)=>ctaEnd(T,u,0,'Sahnaga chiqmoqchi bo‘lsangiz','Chiqmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[2.6,5.8,-7],[0,2.6,6],40],[[2.5,5.8,-6.9],[0,2.6,6],39]],env:(T)=>RED(T),draw:(T,u)=>{zal(T,{spot:false,ppl:1})},ov:(T,u)=>ctaEnd(T,u,1,'Sahnaga chiqmoqchi bo‘lsangiz','Chiqmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
