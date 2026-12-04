// SPORT ZALI — ustoz: yolg'iz to'p tepma; to'p qaytadi; kulgi; qo'l izlari; 10 yil oldin yo'qolgan to'p
const NB=(T,o={})=>E('night',Object.assign({fog:'#141a28',fogD:.02,amb:'#5a6074',sun:'#7a8098',lamp:'#ffe8b0',lampPos:[0,12,4]},o));
const DAY=(T)=>E('warm',{fog:'#e8dcc8',fogD:.008,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,12,0]});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.025,amb:'#7a3038',sun:'#a04048',lampPos:[0,10,-10],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const TRENER={...LK.man,shirt:'#d02a2a',pants:'#202024',hair:'#2a1a10'};
const SHADE={...LK.boy,skin:'#1a1a22',shirt:'#0e0e14',pants:'#0e0e14',hair:'#050508',eyeGlow:'#ff2020'};
function gym(T,o={}){B(0,-.5,-8,30,.5,40,'#c89a5a');B(0,0,-28,30,14,.5,'#6a7a8a');B(-15,0,-8,.5,14,40,'#7a8a9a');B(15,0,-8,.5,14,40,'#7a8a9a');
 B(0,-.02,-8,.2,.06,40,'#f2f2f2');B(0,-.02,-8,30,.06,.2,'#f2f2f2');B(0,-.02,-22,10,.06,.2,'#f2f2f2');
 B(0,0,-27.4,.5,9,.5,'#444');B(0,8,-26.9,4,2.6,.2,'#f2f2f2');B(0,8.2,-26,1.6,.12,1.6,'#ff5a1a',.4);
 for(let i=0;i<4;i++)B(-14.4,0,-2-i*5,.8,4+i*.1,3,'#5a7a5a');
 const on=o.dark?0:1;for(const z of[0,-10,-20])B(0,13.4,z,3,.3,1,on||z==0?'#fff2c0':'#333',on||z==0?1.5:0);
 if(o.corner)B(11,0,-24,6,14,6,'#05060a')}
function ball(x,y,z,T,o={}){const m=chain(M.T(x,y+.55,z),M.RX(o.spin?T*8:0));BM(m,1.1,1.1,1.1,'#e8701a');BM(m,1.12,.12,1.12,'#1a1a1a');BM(m,.12,1.12,1.12,'#1a1a1a');
 if(o.prints){for(let i=0;i<4;i++)BM(chain(m,M.T(-.2+(i%2)*.4,-.1+Math.floor(i/2)*.35,.57)),.16,.2,.02,'#050505')}}
const S=[
 [{noSplit:1,cam:[[[-2,5.4,10],[1,3,-4],50],[[-1.4,5,8],[1,3.2,-4],44]],env:NB,draw:(T,u)=>{gym(T);C(TRENER,{x:-2,z:-2,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:2,z:-1,yaw:-.4,scale:.65,face:'scared'},T);ball(3.4,0,0,T)},ov:(T,u)=>{hookTitle(['USTOZ AYTDI:','ZALDA YOLG‘IZ TO‘P TEPMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[8,9,10],[0,1,-10],50],[[6,8,8],[0,1,-10],44]],env:(T)=>NB(T,{amb:'#3a4058'}),draw:(T,u)=>{gym(T,{dark:1});C(KID,{x:-2.5,z:-4,yaw:.3,scale:.65,face:'calm'},T);ball(1.2,0,-3,T)},ov:(T,u)=>bigTxt('DARSDAN KEYIN. YOLG‘IZ',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[-7,5.4,7],[4,2,-16],48],[[-6,5,5],[6,2,-18],42]],env:(T)=>NB(T,{amb:'#3a4058'}),draw:(T,u)=>{gym(T,{dark:1,corner:1});C(KID,{x:-2.5,z:-4,yaw:PI-.6,scale:.65,face:'angry',lR:u<.3?-1.2:0},T);const k=ease(clamp((u-.25)*2,0,1));ball(lerp(.6,10,k),sin(k*PI)*3,lerp(-5,-21,k),T,{spin:1})},ov:(T,u)=>bigTxt('BURCHAKKA TEPDIM!',230,'#ffe14d',u,70),sfx:[[.25,'hit'],[.7,'thud']]}],
 [{noSplit:1,cam:[[[-6,4.4,2],[8,2.5,-20],46],[[-5,4.2,0],[8,2.5,-20],40]],env:(T)=>NB(T,{amb:'#2a3048'}),draw:(T,u)=>{gym(T,{dark:1,corner:1});C(KID,{x:-2.5,z:-4,yaw:PI-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[2.4,1.6,0],[4,.6,-14],46],[[2.2,1.4,-1],[3,.6,-12],42]],env:(T)=>NB(T,{amb:'#2a3048'}),draw:(T,u)=>{gym(T,{dark:1,corner:1});ball(lerp(9,1.4,u),0,lerp(-20,-5.5,u),T,{spin:1});C(KID,{x:-2.5,z:-4,yaw:PI-.3,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('TO‘P QAYTIB KELDI...',230,'#ffffff',u,66),sfx:[[0,'slide'],[.4,'slide'],[.8,'heart']]}],
 [{noSplit:1,cam:[[[3,4.5,2],[9,2.6,-21],44],[[3.4,4.2,0],[10,2.6,-22],38]],env:RED,shake:.04,draw:(T,u)=>{gym(T,{dark:1,corner:1});C(KID,{x:-2.5,z:-4,yaw:PI-.6,scale:.65,face:'scared'},T);if(u>.4)C(SHADE,{x:9.4,z:-20,yaw:-.6,scale:.55,face:'evil'},T)},ov:(T,u)=>bigTxt(u>.4?'BURCHAKDAN KULGI!':'YANA TEPDIM',230,u>.4?'#ff2a2a':'#ffffff',u>.4?(u-.4)*2:u,70),flash:(u)=>Math.abs(u-.42)<.04?.6:0,sfx:[[0,'hit'],[.42,'stinger'],[.5,'hit']]}],
 [{noSplit:1,cam:[[[3,1.4,0],[-.4,.8,-5],46],[[2.6,1.2,-1],[-.4,.8,-5],40]],env:(T)=>NB(T,{amb:'#2a3048'}),draw:(T,u)=>{gym(T,{dark:1,corner:1});ball(lerp(3,.6,ease(u)),0,lerp(-9,-5.2,ease(u)),T,{spin:u<.9});C(KID,{x:-2.5,z:-4,yaw:PI-.3,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('OYOG‘IM OLDIDA TO‘XTADI',230,'#ffe14d',u,58),sfx:[[0,'slide'],[.7,'thud']]}],
 [{noSplit:1,cam:[[[.6,1.4,-2.4],[.6,.7,-5.2],40],[[.6,1.1,-3.4],[.6,.7,-5.2],32]],env:RED,shake:.03,draw:(T,u)=>{gym(T,{dark:1});ball(.6,0,-5.2,T,{prints:1})},ov:(T,u)=>bigTxt('KICHKINA QO‘L IZLARI!',230,'#ff2a2a',u,66),flash:(u)=>u<.06?.6:0,sfx:[[0,'stinger'],[.2,'heart']]}],
 [{at:0,cam:[[[2,5,6],[-1,3,-4],46],[[1.4,4.6,4.6],[-1,3.2,-4],40]],env:DAY,draw:(T,u)=>{gym(T);C(TRENER,{x:-2,z:-4,yaw:.4,scale:.9,face:'shock'},T);C(KID,{x:1.4,z:-2.6,yaw:-.6,scale:.65,face:'scared'},T);ball(.2,0,-1.6,T,{prints:1})},ov:(T,u)=>bigTxt('USTOZ PICHIRLADI...',230,'#ffffff',u,66),sfx:[[0,'whoosh']]},
  {at:.5,cam:[[[6,4,-12],[10,2.4,-22],44],[[6.6,3.8,-14],[10,2.4,-22],38]],env:RED,shake:.05,draw:(T,u)=>{gym(T,{dark:1,corner:1});C(SHADE,{x:9.4,z:-20,yaw:-.6,scale:.55,face:'evil'},T)},ov:(T,u)=>bigTxt('10 YIL OLDIN YO‘QOLGAN TO‘P!',230,'#ff2a2a',u,56),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[3,4,-8],[10,2.4,-22],44],[[3.6,3.9,-9],[10,2.4,-22],40]],env:RED,draw:(T,u)=>{gym(T,{dark:1,corner:1});C(SHADE,{x:9.4,z:-20,yaw:-.6,scale:.55,face:'evil'},T);ball(5,0,-12,T,{prints:1})},ov:(T,u)=>ctaEnd(T,u,0,'To‘p tepmoqchi bo‘lsangiz','Tepmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[3.6,3.9,-9],[10,2.4,-22],40],[[3.8,3.9,-9.4],[10,2.4,-22],38]],env:RED,draw:(T,u)=>{gym(T,{dark:1,corner:1});C(SHADE,{x:9.4,z:-20,yaw:-.6,scale:.55,face:'evil'},T);ball(5,0,-12,T,{prints:1})},ov:(T,u)=>ctaEnd(T,u,1,'To‘p tepmoqchi bo‘lsangiz','Tepmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
