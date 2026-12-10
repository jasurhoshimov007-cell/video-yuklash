// QO'RQINCHOQ — bobom: tunda daladagi qo'rqinchoqqa qarama; har safar yaqinlashadi, boshini burdi; dalada hech qachon qo'rqinchoq bo'lmagan
const NB=(T,o={})=>E('night',Object.assign({fog:'#0c1426',fogD:.014,amb:'#5a6a94',sun:'#8a9ac8',lamp:'#ffe0a0',lampPos:[0,8,6]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#16060a',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,8,4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const DUSK=(T)=>E('warm',{fog:'#e0a878',fogD:.01,amb:'#a88470',sun:'#ffc890'});
const MORN=(T)=>E('warm',{fog:'#f0d8b0',fogD:.008});
const KIDF={...KID,item:'flashlight'};
function scare(x,z,T,o={}){const t=o.turn||0,ev=o.evil;B(x,0,z,.35,6.4,.35,'#5a3a1a');B(x,4.4,z,5.4,.3,.3,'#5a3a1a');
 B(x,2.4,z,1.9,2.4,1.1,'#6a5a3a');B(x,4.1,z,5.6,.8,.9,'#6a5a3a');B(x-2.9,3.7,z,.4,.8,.4,'#d8c08a');B(x+2.9,3.7,z,.4,.8,.4,'#d8c08a');
 const h=chain(M.T(x,5.7,z),M.RY(t+(o.sway?sin(T*1.3)*.08:0)));BM(h,1.5,1.5,1.5,'#d8c08a');
 BM(chain(h,M.T(-.35,.15,.76)),.3,.3,.06,ev?'#ff2020':'#141414',ev?1.6:0);BM(chain(h,M.T(.35,.15,.76)),.3,.3,.06,ev?'#ff2020':'#141414',ev?1.6:0);
 BM(chain(h,M.T(0,-.4,.76)),.8,.12,.06,'#141414');BM(chain(h,M.T(0,.85,0)),2.6,.18,2.6,'#8a6a2a');BM(chain(h,M.T(0,1.25,0)),1.4,.7,1.4,'#8a6a2a')}
function farm(T,o={}){fields(T);house(-9,10,'#c9b48e');sori(-3,12,{kurpa:'#a83a3a'});streetLamp(-6,14,o.lamp===undefined?1:o.lamp)}
const S=[
 [{noSplit:1,cam:[[[6,5.4,9],[0,3.6,-3],50],[[5,5,7.6],[0,3.6,-3],46]],env:(T)=>NB(T),draw:(T,u)=>{fields(T);scare(0,-6,T,{sway:1});C(BOBO,{x:-3.4,z:1,yaw:.6,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:2.4,z:2.4,yaw:-.4,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['BOBOM AYTARDI:','QO‘RQINCHOQQA QARAMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[8,5,24],[-3,2.4,12],46],[[6.6,4.6,21],[-3,2.6,12],42]],env:DUSK,draw:(T,u)=>{farm(T);C(BOBO,{x:-7,z:15,yaw:.4,scale:.9,face:'calm',aR:-1.6},T);C(KID,{x:-2,z:12.6,y:1.9,yaw:0,sit:1,scale:.65,face:'happy'},T)},ov:(T,u)=>bigTxt('DALADA QO‘RIQCHI BO‘LDIM',230,'#ffffff',u,58),sfx:[[0,'whoosh'],[.3,'click']]}],
 [{noSplit:1,cam:[[[4,5,-18],[0,4,-30],46],[[3,4.6,-21],[0,4.2,-30],40]],env:(T)=>NB(T,{lampPos:[0,8,-24]}),draw:(T,u)=>{fields(T);scare(0,-30,T,{sway:1});moon()},ov:(T,u)=>bigTxt('ESKI QO‘RQINCHOQ...',230,'#ffe14d',u,64),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[3.4,4.4,17],[-.6,3,-4],46],[[3,4.2,15.6],[-.6,3,-4],42]],env:(T)=>NB(T),draw:(T,u)=>{farm(T);scare(0,-30,T);C(KIDF,{x:1.5,z:10,yaw:PI-.5,scale:.65,face:'scared',aR:-1.4},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[3.4,4.4,17],[-.4,3,-10],46],[[3,4.2,15.6],[-.4,3,-12],40]],env:(T)=>NB(T),draw:(T,u)=>{farm(T);scare(0,-44,T);C(KIDF,{x:1.5,z:10,yaw:PI-.5,scale:.65,face:'calm',aR:-1.4},T)},ov:(T,u)=>bigTxt('U DALA CHETIDA EDI',230,'#ffffff',u,62),sfx:[[0,'whoosh'],[.4,'tick']]}],
 [{noSplit:1,cam:[[[3.4,4.4,17],[0,3,-4],44],[[2.6,4.2,15],[0,3.4,-8],38]],env:(T)=>RED(T,{lampPos:[0,8,-6]}),shake:.02,draw:(T,u)=>{farm(T);scare(0,-12,T);C(KIDF,{x:1.5,z:10,yaw:PI-.5,scale:.65,face:'shock',aR:-1.4},T)},ov:(T,u)=>bigTxt('YARIM YO‘LGACHA KELIBDI!',230,'#ff2a2a',u,60),flash:(u)=>u<.06?.5:0,sfx:[[0,'stinger'],[.4,'drone']]}],
 [{at:0,cam:[[[5,5,18],[-1,3,0],46],[[4.4,4.8,16.6],[-1,3,0],42]],env:(T)=>NB(T),draw:(T,u)=>{farm(T);scare(0,-8,T);C(KIDF,{x:1.8,z:10,yaw:PI-.4,scale:.65,face:'scared',aR:-1.6},T);beam(T,1.8,9,PI,14)},ov:(T,u)=>bigTxt('FONARNI YOQDIM',230,'#ffe14d',u,62),sfx:[[0,'click'],[.3,'heart']]},
  {at:.4,cam:[[[3.4,6.2,1],[0,5,-8],46],[[2.8,6,-.4],[0,5.2,-8],42]],env:(T)=>RED(T,{lampPos:[0,8,-4]}),shake:.04,draw:(T,u)=>{fields(T);scare(0,-8,T,{turn:lerp(-PI/2,.35,ease(clamp(u*2.5,0,1))),evil:u>.3})},ov:(T,u)=>bigTxt('BOSHINI MENGA BURDI!',230,'#ff2a2a',u,62),flash:(u)=>u<.06?.6:0,sfx:[[0,'slide'],[.3,'stinger'],[.35,'hit']]}],
 [{noSplit:1,cam:[[[10,5,20],[-4,2.6,8],46],[[8,4.6,22],[-5,2.6,12],42]],env:(T)=>NB(T),draw:(T,u)=>{farm(T);scare(0,-6,T,{turn:.35,evil:1});C(KID,{x:lerp(-1,-7,u),z:lerp(6,15,u),yaw:-.6,scale:.65,face:'shock',...run(T)},T)},ov:(T,u)=>bigTxt('UYGA YUGURDIM!',230,'#ffffff',u,64),sfx:[[0,'whoosh'],[.2,'step'],[.4,'step'],[.6,'step'],[.8,'step']]}],
 [{at:0,cam:[[[6,5,12],[-2,3,0],46],[[5,4.6,10],[-2,3,0],40]],env:MORN,draw:(T,u)=>{fields(T);house(-9,10,'#c9b48e');C(BOBO,{x:-3,z:2,yaw:.3,scale:.9,face:'shock',aR:-1.8},T);C(KID,{x:1,z:4,yaw:-.3,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB DALA BO‘M-BO‘SH',230,'#ffffff',u,58),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.5,cam:[[[-1,5,7],[-3,4.2,2],42],[[-1.4,4.8,6],[-3,4.4,2],36]],env:(T)=>RED(T,{lampPos:[-3,8,4]}),shake:.03,draw:(T,u)=>{fields(T);C(BOBO,{x:-3,z:2,yaw:.3,scale:.9,face:'shock',aR:-1.8},T)},ov:(T,u)=>bigTxt('HECH QACHON BO‘LMAGAN!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[5,6,4],[0,4.6,-8],44],[[4.4,5.8,3],[0,4.6,-8],40]],env:(T)=>RED(T,{lampPos:[2,8,-4]}),draw:(T,u)=>{fields(T);scare(0,-8,T,{turn:.35,evil:1,sway:1})},ov:(T,u)=>ctaEnd(T,u,0,'Qo‘rqinchoqqa qaramoqchi bo‘lsangiz','Qaramasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[4.4,5.8,3],[0,4.6,-8],40],[[4.3,5.8,2.9],[0,4.6,-8],39]],env:(T)=>RED(T,{lampPos:[2,8,-4]}),draw:(T,u)=>{fields(T);scare(0,-8,T,{turn:.35,evil:1,sway:1})},ov:(T,u)=>ctaEnd(T,u,1,'Qo‘rqinchoqqa qaramoqchi bo‘lsangiz','Qaramasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
