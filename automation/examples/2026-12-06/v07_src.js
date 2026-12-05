// TIKUV MASHINASI — onam: kechasi tikuv mashinasini yurgizma; chiroq o'chdi, mashina o'zi tikdi; kichkina qora ko'ylak, yoqasida mening ismim
const NB=(T,o={})=>E('night',Object.assign({fog:'#141022',fogD:.014,amb:'#6a6088',sun:'#9a90b8',lamp:'#ffd890',lampPos:[-2,8.5,-2]},o));
const DARK=(T)=>E('night',{fog:'#08060e',fogD:.03,amb:'#2a2438',sun:'#3a3450',lamp:'#5a4a8a',lampPos:[-2,6,-4]});
const RED=(T,o={})=>E('red',Object.assign({fog:'#16060a',fogD:.02,amb:'#7a3038',sun:'#a04048',lampPos:[-2,8,-2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const QIZ={...LK.girl,shirt:'#3a8ad6',dress:'#2a6ab0'};
const GQ={...GHGIRL};
function smach(x,z,T,o={}){const y=2.6;B(x,0,z,5,2.6,3,'#6a4428');B(x,2.6,z,5.4,.15,3.2,'#8a5a32');
 B(x,y+.15,z,3.2,.5,1.4,'#1a1a1a');B(x+1.2,y+.65,z,.8,2.2,1.2,'#1a1a1a');B(x-.2,y+2.5,z,3.2,.7,1,'#1a1a1a');B(x-1.4,y+1.4,z,.6,1.1,.8,'#1a1a1a');
 B(x-.2,y+2.6,z+.52,2.2,.12,.04,'#d8b040',.5);B(x+1.9,y+2.3,z,.2,.9,.9,'#b0b0b0');
 const run=o.run?Math.abs(sin(T*28))*.35:0;B(x-1.4,y+.65+run,z,.06,.8,.06,'#e8e8e8',.4);
 const fx=o.fab?((T*o.fab)%3)-1.5:0;if(o.cloth!==false)B(x-1.4+fx,y+.42,z,2.6,.04,1.6,o.cloth||'#101014');
 if(o.glow)B(x-1.4,y+.5,z,.4,.04,.4,'#ff3030',1.5)}
function dressS(x,y,z,s=1,c='#101014'){B(x,y,z,1.2*s,.1,1.6*s,c);B(x,y,z+.5*s,2.2*s,.1,1.2*s,c);B(x,y+.05,z-.75*s,.7*s,.08,.2*s,'#d02020',.6)}
function rm(T,o={}){room({W:22,D:20,H:10,wall:o.wall||'#b8a0b8',wall2:'#a890a8',floor:'#6a4a3a'});carpet(0,2,12,8,'#6a2a4a','#c8a04a');win(-10.7,5.5,-3,PI/2,3,3,'#1a2040',.3);
 B(6,0,-9,3,7,1.6,'#7a5232');B(6,4.5,-8.2,2.6,.15,.1,'#ddd');if(o.hang){B(6,2.4,-8.1,2,3.6,.3,'#f2f2f2',.1);B(6,4.3,-8.1,.1,.5,.1,'#aaa')}
 if(o.lamp!==false)bulb(-2,8.6,-2,o.lit===undefined?1:o.lit)}
const S=[
 [{noSplit:1,cam:[[[-2,5,10],[0,3.2,-3],50],[[-1.4,4.6,8],[0,3.2,-3],44]],env:(T)=>NB(T),draw:(T,u)=>{rm(T);smach(-2,-5,T);C(ONA,{x:-3.4,z:-1.4,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(QIZ,{x:1.8,z:0,yaw:-.4,scale:.7,face:'scared'},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','MASHINANI YURGIZMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-3,5,6],[4.6,3,-6],46],[[-2,4.8,4.6],[4.6,3,-6],40]],env:(T)=>NB(T),draw:(T,u)=>{rm(T,{hang:1});C(QIZ,{x:3,z:-3.6,yaw:-.6,scale:.7,face:'scared',aR:-1.8},T)},ov:(T,u)=>bigTxt('ERTAGA TO‘Y! KO‘YLAK YO‘Q',230,'#ffe14d',u,60),sfx:[[0,'whoosh'],[.5,'ding']]}],
 [{noSplit:1,cam:[[[-9,6,1],[-2,3.2,-4],46],[[-8,5.6,0],[-2,3.2,-4],40]],env:(T)=>NB(T),draw:(T,u)=>{rm(T);smach(-2,-5,T,{run:u>.3,fab:u>.3?1:0});C(QIZ,{x:-2,z:-2.4,y:.2,yaw:PI,scale:.7,sit:1,face:'calm',aL:-1.4,aR:-1.4},T)},ov:(T,u)=>{bigTxt('YARIM TUNDA YURGIZDIM',230,'#ffffff',u,62);clockTxt('00:00',330)},sfx:[[0,'whoosh'],[.3,'click'],[.5,'tick'],[.7,'tick']]}],
 [{noSplit:1,cam:[[[3.4,5.8,-1],[-2,3.6,-5],36],[[2.8,5.6,-1.8],[-2,3.6,-5],30]],env:(T)=>NB(T),draw:(T,u)=>{rm(T);smach(-2,-5,T,{run:1,fab:1})},ov:(T,u)=>subPill(T,u),sfx:[[0,'tick'],[.25,'tick'],[.5,'tick'],[.75,'tick']]}],
 [{noSplit:1,cam:[[[7,5.6,7],[-.5,3,-3.5],46],[[6.2,5.4,6],[-.5,3,-3.5],40]],env:DARK,draw:(T,u)=>{rm(T,{lit:0});smach(-2,-5,T,{run:1,fab:1.6,glow:1});C(QIZ,{x:2,z:-1,yaw:-1.6,scale:.7,face:'shock'},T)},ov:(T,u)=>bigTxt(u<.45?'CHIROQ O‘CHDI...':'MASHINA O‘ZI TIKARDI!',230,u<.45?'#ffffff':'#ff2a2a',u<.45?u*2:(u-.45)*2,62),flash:(u)=>u<.05?.3:0,sfx:[[0,'thud'],[.3,'tick'],[.45,'stinger'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[3.4,5.6,-1.4],[-2,3.4,-5],32],[[2.9,5.4,-2],[-2,3.4,-5],28]],env:(T)=>RED(T,{lampPos:[-2,6,-3]}),shake:.03,draw:(T,u)=>{rm(T,{lit:0});smach(-2,-5,T,{run:1,fab:2.2,glow:1})},ov:(T,u)=>bigTxt('QORA MATO O‘ZI SILJIRDI',230,'#ff2a2a',u,60),sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'drone']]}],
 [{noSplit:1,cam:[[[8,6,8],[0,2.4,-3],46],[[7.4,5.8,7.2],[0,2.4,-3],42]],env:(T)=>NB(T),draw:(T,u)=>{rm(T);smach(-2,-5,T,{cloth:false});dressS(-2,2.78,-3.95,.7,'#1a1a28');C(QIZ,{x:2.4,z:-.6,yaw:-1.2,scale:.7,face:'shock'},T)},ov:(T,u)=>bigTxt('CHIROQNI YOQDIM. TO‘XTADI',230,'#ffffff',u,58),sfx:[[0,'click'],[.2,'thud']]}],
 [{noSplit:1,cam:[[[-2.4,9,-.6],[-2,2.8,-4.2],40],[[-2.5,8.4,-1.4],[-2,2.8,-4.2],34]],env:(T)=>NB(T),draw:(T,u)=>{rm(T);smach(-2,-5,T,{cloth:false});dressS(-2,2.78,-3.95,.7,'#1a1a28')},ov:(T,u)=>bigTxt('KICHKINA QORA KO‘YLAK',230,'#ffe14d',u,62),sfx:[[0,'whoosh'],[.5,'heart']]}],
 [{at:0,cam:[[[-2,7.4,-1.4],[-2,2.8,-4],30],[[-2,6.8,-2],[-2,2.8,-4],24]],env:(T)=>RED(T,{lampPos:[-2,7,-3]}),draw:(T,u)=>{rm(T,{lit:0});smach(-2,-5,T,{cloth:false});dressS(-2,2.78,-3.95,.7,'#1a1a28')},ov:(T,u)=>bigTxt('YOQASIDA — MENING ISMIM!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.5:0,sfx:[[0,'stinger'],[.4,'heart']]},
  {at:.55,cam:[[[4.4,4.6,7],[0,3.2,-3],42],[[3.8,4.4,5.6],[0,3.2,-3],36]],env:(T)=>RED(T,{lampPos:[-2,7,-2]}),shake:.04,draw:(T,u)=>{rm(T,{lit:0});smach(-2,-5,T,{cloth:false});dressS(-2,2.78,-3.95,.7,'#1a1a28');C(GQ,{x:1.6,z:-2,yaw:.4,scale:.65,face:'evil'},T)},ov:(T,u)=>bigTxt('KIM UCHUN TIKILDI?',230,'#ff2a2a',u,66),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[3.8,4.4,5.6],[0,3.2,-3],36],[[3.7,4.4,5.4],[0,3.2,-3],37]],env:(T)=>RED(T,{lampPos:[-2,7,-2]}),draw:(T,u)=>{rm(T,{lit:0});smach(-2,-5,T,{cloth:false});dressS(-2,2.78,-3.95,.7,'#1a1a28');C(GQ,{x:1.6,z:-2,yaw:.4,scale:.65,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,0,'Mashinani yurgizmoqchi bo‘lsangiz','Yurgizmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[3.7,4.4,5.4],[0,3.2,-3],37],[[3.65,4.4,5.3],[0,3.2,-3],38]],env:(T)=>RED(T,{lampPos:[-2,7,-2]}),draw:(T,u)=>{rm(T,{lit:0});smach(-2,-5,T,{cloth:false});dressS(-2,2.78,-3.95,.7,'#1a1a28');C(GQ,{x:1.6,z:-2,yaw:.4,scale:.65,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,1,'Mashinani yurgizmoqchi bo‘lsangiz','Yurgizmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
