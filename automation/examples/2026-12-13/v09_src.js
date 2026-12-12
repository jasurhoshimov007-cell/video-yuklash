// MASKARAD — ustoz: Yangi yil bazmidan keyin maktab zalida qolma; niqobimni taqqan bola raqsga tushadi; niqob ostida yuz yo'q
const DIM=(T,o={})=>E('night',Object.assign({fog:'#140c24',fogD:.012,amb:'#5a4a80',sun:'#7a6ab0',lamp:'#ffd090',lampPos:[-6,7,-6]},o));
const PARTY=(T)=>E('warm',{fog:'#3a2050',fogD:.006,amb:'#c0a0d0',sun:'#ffe0f0',lamp:'#ffd090',lampPos:[0,9,2]});
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#e8e0d0',fogD:.006,amb:'#d0c8c0',sun:'#fff4e0'});
const KIDP={...KID,shirt:'#2f7de1'};const DANC={...KID,shirt:'#e8e8f0',pants:'#2a2a3a',hair:'#101010'};const VOID={...DANC,skin:'#050507',hair:'#050507'};
function archa(x,z,T){B(x,0,z,.8,1.4,.8,'#5a3a20');for(let i=0;i<5;i++){const s=6-i*1.1;B(x,1.4+i*1.6,z,s,1.7,s,'#1f6a32')}B(x,9.6,z,.8,.8,.8,'#ffd23a',1.6);
 for(let i=0;i<20;i++){const a=i*2.4,r=2.6-(i%5)*.45,y=2+(i%5)*1.6;const on=(Math.floor(T*3)+i)%3!==0;B(x+Math.cos(a)*r,y,z+Math.sin(a)*r,.36,.36,.36,['#ff3a3a','#3aa0ff','#ffe03a','#3aff7a'][i%4],on?1.6:.1)}}
function zal(T,o={}){room({W:32,D:30,H:13,wall:'#4a3a6a',wall2:'#3e3060',floor:'#9a7a5a'});B(0,0,-13,22,1.6,4,'#7a4a2a');B(0,1.6,-14.6,22,9,.3,'#8a1a2a');
 archa(-9,-8,T);for(let i=0;i<24;i++)B(-15+i*1.3,11.6,-14.6,.4,.4,.2,['#ff3a3a','#3aa0ff','#ffe03a','#3aff7a'][i%4],(Math.floor(T*4)+i)%2?1.6:.2);
 for(let i=0;i<6;i++)B(-14+i*.1,0,-4+i*3,.1,.1,.1,'#000');if(o.chairs!==false)for(let i=0;i<8;i++)chair?0:0;
 for(let i=0;i<5;i++){B(12,0,-8+i*3.4,1.6,1.8,1.6,'#6a4a2a');B(12.7,1.8,-8+i*3.4,.2,2,1.6,'#6a4a2a')}}
function mask(x,y,z,yaw,col){BM(chain(M.T(x,y,z),M.RY(yaw),M.T(0,0,.62)),1.3,.6,.12,col||'#ffd23a',.4);BM(chain(M.T(x,y,z),M.RY(yaw),M.T(0,.5,.6)),.3,.5,.1,'#ff3a8a',.4)}
function dancer(T,o={}){const x=o.x||0,z=o.z===undefined?-2:o.z,yw=o.yaw===undefined?sin(T*2)*1.2:o.yaw,s=.62;C(o.void?VOID:DANC,{x,z,yaw:yw,scale:s,face:o.void?'calm':'happy',aL:o.aL===undefined?-2.4+sin(T*6)*.6:o.aL,aR:o.aR===undefined?-2.4-sin(T*6)*.6:o.aR,y:o.void?0:abs(sin(T*6))*.2},T);
 if(o.mask!==false)mask(x,(o.void?0:abs(sin(T*6))*.2)+2.8+(o.my||0),z,yw,'#ffd23a')}
const CAM=[[[3,5.4,12],[-1,3,-3],48],[[2.6,5,10.6],[-1,3,-3],44]];
const S=[
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{zal(T);dancer(T,{x:-1,z:-3});C(USTOZA,{x:1.8,z:-.4,yaw:-.5,scale:.85,face:'angry',aR:-2.2},T)},ov:(T,u)=>{hookTitle(['USTOZ AYTDI:','BAZMDAN KEYIN ZALDA QOLMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[0,6,14],[0,3,-4],50],[[0,5.6,12.6],[0,3,-4],46]],env:PARTY,draw:(T,u)=>{zal(T);for(let i=0;i<4;i++)C(i%2?KID:KIDP,{x:-4.5+i*3,z:-1+(i%2),yaw:sin(T*3+i)*.6,scale:.6,face:'laugh',aL:-2.4+sin(T*6+i)*.5,aR:-2.4},T)},ov:(T,u)=>bigTxt('BAZM TUGADI 🎉',230,'#ffffff',u,64),sfx:[[0,'whoosh'],[.4,'bell']]}],
 [{noSplit:1,cam:[[[0,5,13],[2,3,0],46],[[0,4.8,12],[2,3,0],42]],env:DIM,draw:(T,u)=>{zal(T);C(KIDP,{x:lerp(3,-.6,u),z:3,yaw:-PI/2-.3,scale:.62,face:'scared',...walk(T,5,.4)},T)},ov:(T,u)=>bigTxt('CHIROQ O‘CHGAN, ARCHA YONIQ',230,'#ffe14d',u,54),sfx:[[0,'door'],[.4,'step']]}],
 [{noSplit:1,cam:CAM,env:DIM,draw:(T,u)=>{zal(T);dancer(T,{x:-1,z:-3})},ov:(T,u)=>subPill(T,u),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[1,4,5],[-1,2.6,-3],44],[[.6,3.8,4],[-1,2.6,-3],38]],env:DIM,draw:(T,u)=>{zal(T);dancer(T,{x:-1,z:-3})},ov:(T,u)=>bigTxt('NIQOBLI BOLA RAQSDA...',230,'#ffffff',u,60),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[-1,3.6,1.6],[-1,3.4,-3],40],[[-1,3.5,.6],[-1,3.4,-3],32]],env:DIM,shake:.012,draw:(T,u)=>{zal(T);dancer(T,{x:-1,z:-3,yaw:0,aL:0,aR:0})},ov:(T,u)=>bigTxt('BU MENING NIQOBIM!',230,'#ff2a2a',u,64),sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[4,4.4,4],[-1,3,-3],44],[[3.4,4.2,3],[-1,3,-3],38]],env:DIM,draw:(T,u)=>{zal(T);dancer(T,{x:-1,z:-3,yaw:.5,aL:0,aR:-1.2-u*1.2,my:u*.5});C(KIDP,{x:2.6,z:.6,yaw:-2.4,scale:.62,face:'scared',aR:-1.4},T)},ov:(T,u)=>bigTxt('U SEKIN YECHDI...',230,'#ffffff',u,62),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[-1,3.4,1.2],[-1,3.2,-3],40],[[-1,3.3,.2],[-1,3.2,-3],30]],env:RED,shake:.03,draw:(T,u)=>{zal(T);dancer(T,{void:1,x:-1,z:-3,yaw:0,aL:-1,aR:-2.6,mask:false});mask(-.2,2.4,-3,0)},ov:(T,u)=>bigTxt('YUZ YO‘Q — QORA BO‘SHLIQ!',230,'#ff2a2a',u,58),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:CAM,env:MORN,draw:(T,u)=>{zal(T);C(USTOZA,{x:0,z:0,yaw:0,scale:.85,face:'shock'},T);C(KIDP,{x:3,z:1.4,yaw:-.6,scale:.62,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB USTOZ AYTDI...',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[0,3,4],[-1,1,-3],40],[[0,2.8,3],[-1,.8,-3],34]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{zal(T);mask(-1,.1,-3,0,'#ffd23a')},ov:(T,u)=>bigTxt('HECH KIM TAQMAGAN!',230,'#ff2a2a',u,64),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[-1,3.6,2.4],[-1,3.2,-3],40],[[-1,3.6,2],[-1,3.2,-3],38]],env:RED,draw:(T,u)=>{zal(T);dancer(T,{void:1,x:-1,z:-3,yaw:0,aL:-1,aR:-2.6,mask:false});mask(-.2,2.4,-3,0)},ov:(T,u)=>ctaEnd(T,u,0,'Zalda qolmoqchi bo‘lsangiz','Qolmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[-1,3.6,2],[-1,3.2,-3],38],[[-1,3.6,1.9],[-1,3.2,-3],37]],env:RED,draw:(T,u)=>{zal(T);dancer(T,{void:1,x:-1,z:-3,yaw:0,aL:-1,aR:-2.6,mask:false});mask(-.2,2.4,-3,0)},ov:(T,u)=>ctaEnd(T,u,1,'Zalda qolmoqchi bo‘lsangiz','Qolmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
