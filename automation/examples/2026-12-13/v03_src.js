// ARCHA SOVG'ASI — onam: Yangi yil kechasi archa ostidagi ortiqcha sovg'ani ochma; 3 kishi, 4 sovg'a; ichida menga o'xshagan qo'g'irchoq
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1630',fogD:.012,amb:'#6a7aa8',sun:'#8a9ac8',lamp:'#ffe0a0',lampPos:[-4,8,0]},o));
const WARM=(T)=>E('warm',{fog:'#3a2a30',fogD:.006,amb:'#b8a090',sun:'#ffe0c0',lamp:'#ffd090',lampPos:[-4,8,0]});
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[-4,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#f0e8e0',fogD:.006,amb:'#d0c8c0',sun:'#fff4e0'});
const KIDP={...KID,shirt:'#2f7de1'};const DOLL={...KID,shirt:'#2f7de1',skin:'#e8d8c8'};
function archa(x,z,T){B(x,0,z,.6,1.2,.6,'#5a3a20');for(let i=0;i<4;i++){const s=4-i*.9;B(x,1+i*1.4,z,s,1.5,s,'#1f6a32')}B(x,6.6,z,.6,.6,.6,'#ffd23a',1.6);
 for(let i=0;i<14;i++){const a=i*2.4,r=1.9-(i%4)*.42,y=1.6+(i%4)*1.4;const on=(Math.floor(T*3)+i)%3!==0;B(x+Math.cos(a)*r,y,z+Math.sin(a)*r,.3,.3,.3,['#ff3a3a','#3aa0ff','#ffe03a','#3aff7a'][i%4],on?1.6:.1)}}
const GC=['#e84a4a','#3a6ac4','#f2c230','#2a2a2a'];
function gifts(o={}){for(let i=0;i<4;i++){const x=-3.6+i*1.5,z=-3.2+(i%2)*.6;if(i==3&&o.open){B(x,0,z,1.1,1.1,1.1,GC[i]);B(x+.9,0,z+.4,1.2,.15,1.2,GC[i]);continue}B(x,0,z,1.1,1.1,1.1,GC[i]);B(x,0,z,.2,1.12,1.12,i==3?'#a01010':'#f4f4f4');B(x,1.1,z,.5,.3,.5,i==3?'#a01010':'#f4f4f4')}
 if(o.lab)for(let i=0;i<4;i++)projTxt([-3.6+i*1.5,2.1,-3],String(i+1),56,i==3?'#ff2a2a':'#ffe14d',8)}
function inside(T,o={}){livingRoom({night:1,table:false},T);archa(-1.4,-6,T);gifts(o)}
const CAM=[[[2,5.6,9],[-1.4,2.2,-4],46],[[1.6,5.2,7.6],[-1.4,2.2,-4],42]];
const S=[
 [{noSplit:1,cam:[[[3,5.6,10],[-1,3,-3],48],[[2.4,5.2,8.6],[-1,3,-3],44]],env:WARM,draw:(T,u)=>{inside(T,{lab:1});C(ONA,{x:2.6,z:-.6,yaw:-.6,scale:.85,face:'angry',aR:-2.2},T);C(KIDP,{x:-4.6,z:-.4,yaw:.4,scale:.62,face:'scared'},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','ORTIQCHA SOVG‘ANI OCHMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:CAM,env:WARM,draw:(T,u)=>{inside(T,{lab:u>.4})},ov:(T,u)=>bigTxt('ARCHA OSTIDA 4 TA SOVG‘A 🎁',230,'#ffffff',u,56),sfx:[[0,'whoosh'],[.4,'bell']]}],
 [{noSplit:1,cam:[[[0,5.6,12],[-1,3,-3],50],[[0,5.4,11],[-1,3,-3],46]],env:WARM,draw:(T,u)=>{inside(T,{lab:1});C(DADA,{x:-5,z:1,yaw:.4,scale:.85,face:'happy'},T);C(ONA,{x:-1,z:1.6,yaw:0,scale:.85,face:'happy'},T);C(KIDP,{x:3,z:1.4,yaw:-.4,scale:.62,face:'shock'},T)},ov:(T,u)=>{bigTxt('BIZ 3 KISHI. SOVG‘A 4 TA!',230,'#ffe14d',u,58)},sfx:[[0,'pop'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[1,3.6,4],[.9,1,-2.6],40],[[.9,3.2,3],[.9,1,-2.6],36]],env:NB,draw:(T,u)=>{inside(T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[1.4,3,2.4],[.9,1,-2.6],38],[[1.2,2.8,1.6],[.9,1,-2.6],32]],env:NB,draw:(T,u)=>{inside(T);projTxt([.9,1.8,-2.6],'MENING ISMIM',40,'#ffe14d',8)},ov:(T,u)=>bigTxt('QUTIDA MENING ISMIM!',230,'#ff2a2a',u,62),sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[4,4.4,5],[0,1.4,-2.6],42],[[3.4,4,4],[0,1.4,-2.6],38]],env:NB,draw:(T,u)=>{inside(T,{open:u>.6});C(KIDP,{x:2.2,z:-1.4,yaw:-1.2,scale:.62,face:'scared',aL:-1.4,aR:-1.4},T)},ov:(T,u)=>{bigTxt('YARIM TUN. SEKIN OCHDIM...',230,'#ffffff',u,56)},sfx:[[0,'heart'],[.6,'door']]}],
 [{noSplit:1,cam:[[[1.2,2.8,1.4],[.9,1.4,-2.6],36],[[1,2.6,.8],[.9,1.4,-2.6],30]],env:NB,shake:.012,draw:(T,u)=>{inside(T,{open:1});C(DOLL,{x:.9,z:-2.6,y:.9,yaw:0,scale:.32,face:'sleep'},T)},ov:(T,u)=>bigTxt('QO‘G‘IRCHOQ — XUDDI MEN!',230,'#ffe14d',u,58),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[1.1,2.6,.6],[.9,1.6,-2.6],30],[[1,2.4,0],[.9,1.6,-2.6],24]],env:RED,shake:.03,draw:(T,u)=>{inside(T,{open:1});C({...DOLL,eyeGlow:'#ff2020'},{x:.9,z:-2.6,y:.9,yaw:0,scale:.32,face:'evil',aL:-1.6,aR:-1.6},T)},ov:(T,u)=>bigTxt('ENDI SEN QUTIDASAN!',230,'#ff2a2a',u,64),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:CAM,env:MORN,draw:(T,u)=>{inside(T,{lab:1});C(ONA,{x:2.6,z:-.6,yaw:-.6,scale:.85,face:'happy',aR:-2},T)},ov:(T,u)=>bigTxt('ERTALAB ONAM SANADI...',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.5,cam:[[[1,3.6,4],[.9,1,-2.6],40],[[.9,3.2,3],[.9,1,-2.6],34]],env:RED,shake:.02,draw:(T,u)=>{inside(T,{lab:1})},ov:(T,u)=>bigTxt('YANA 4 TA SOVG‘A!',230,'#ff2a2a',u,66),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[1.2,3.4,3.4],[.9,1.2,-2.6],38],[[1.1,3.2,3],[.9,1.2,-2.6],36]],env:RED,draw:(T,u)=>{inside(T,{open:1});C({...DOLL,eyeGlow:'#ff2020'},{x:.9,z:-2.6,y:.9,yaw:0,scale:.32,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,0,'Sovg‘ani ochmoqchi bo‘lsangiz','Ochmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[1.1,3.2,3],[.9,1.2,-2.6],36],[[1.1,3.2,2.9],[.9,1.2,-2.6],35]],env:RED,draw:(T,u)=>{inside(T,{open:1});C({...DOLL,eyeGlow:'#ff2020'},{x:.9,z:-2.6,y:.9,yaw:0,scale:.32,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,1,'Sovg‘ani ochmoqchi bo‘lsangiz','Ochmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
