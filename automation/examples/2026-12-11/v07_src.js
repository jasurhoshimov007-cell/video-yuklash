// DASTURXONDAGI NON — onam: yarim tunda dasturxondagi nonni yema; burchakda kimdir chaynadi "bu non meniki"; ikkinchi tishlangan non; kecha non yopilmagan
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1630',fogD:.012,amb:'#5a6a98',sun:'#8a9ac8',lamp:'#ffe0a0',lampPos:[0,7,2]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const LIT=(T)=>E('warm',{fog:'#2a1a10',fogD:.008,amb:'#9a8a70',sun:'#ffe0a8',lamp:'#ffd890',lampPos:[0,8,0]});
const MORN=(T)=>E('warm',{fog:'#f0d8b0',fogD:.008});
const KIDP={...KID,shirt:'#e8e8f0',pants:'#5a6a9a'};
function bread(x,y,z,bit,s=1.6){B(x,y,z,1.1*s,.22*s,1.1*s,'#d99a4a');B(x,y+.2*s,z,.55*s,.06*s,.55*s,'#b87a32');if(bit)B(x+.45*s,y-.01,z+.3*s,.5*s,.3*s,.5*s,'#6a5a48')}
function steamN(T,x,y,z){for(let i=0;i<3;i++)B(x+sin(T*2+i)*.3,y+((T*.8+i*.5)%1.6),z,.3,.3,.3,'#f0f0f0',.4)}
function ksh(T,o={}){kitchen({lit:o.lit||0},T);B(0,2.76,0,4.6,.04,2.8,'#c83a3a',.05);bread(-.8,2.8,.2,o.bit1);if(o.two)bread(1,2.8,-.2,1);if(o.steam)steamN(T,-.8,3.3,.2);if(o.gh)C(GHOST,{x:-9.6,z:-8.4,yaw:.7,scale:.85,face:o.gh,aR:o.gha||0},T)}
const S=[
 [{noSplit:1,cam:[[[4,6.4,9],[0,2.8,0],50],[[3.4,6,7.6],[0,2.8,0],46]],env:(T)=>NB(T),draw:(T,u)=>{ksh(T,{steam:1});C(ONA,{x:-3.6,z:2.2,yaw:.6,scale:.85,face:'angry',aR:-2.2},T);C(KIDP,{x:3,z:2.6,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','NONNI YEMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[9,5.4,1],[4,2.4,-5.6],44],[[8.4,5,0],[4,2.4,-5.6],38]],env:(T)=>NB(T,{amb:'#4a5a88'}),draw:(T,u)=>{bedroom({night:1},T);C(KIDP,{x:4,z:-5.6,y:2.3,yaw:0,lean:-PI/2*(1-ease(u)),scale:.65,face:'calm'},T)},ov:(T,u)=>bigTxt('QORNIM OCHIB UYG‘ONDIM',230,'#ffffff',u,58),sfx:[[0,'whoosh'],[.4,'thud']]}],
 [{noSplit:1,cam:[[[3,5.6,6],[0,2.8,0],44],[[2.4,5,4.6],[0,2.8,0],38]],env:(T)=>NB(T),draw:(T,u)=>{ksh(T,{steam:1})},ov:(T,u)=>bigTxt('DASTURXONDA ISSIQ NON',230,'#ffe14d',u,58),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[5,5,8],[0,2.8,0],46],[[4.4,4.8,6.8],[0,2.8,0],40]],env:(T)=>NB(T),draw:(T,u)=>{ksh(T,{steam:1});C(KIDP,{x:2.2,z:2.4,yaw:-2.5,scale:.65,face:'happy',aR:-1.2},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-1.4,5.4,6.4],[.6,3,.6],44],[[-1.2,5.2,5.6],[.6,3,.6],38]],env:(T)=>NB(T),draw:(T,u)=>{ksh(T,{bit1:u>.3,steam:1});C(KIDP,{x:2.6,z:1.4,yaw:-1.93,scale:.65,face:u>.3?'happy':'calm',aR:-1.6},T)},ov:(T,u)=>bigTxt('BIR TISHLAM OLDIM...',230,'#ffffff',u,62),sfx:[[.3,'click'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[-2,5.6,4],[-9,3.6,-8],42],[[-2.6,5.2,2.6],[-9,3.8,-8],36]],env:(T)=>NB(T,{amb:'#3a4a78'}),shake:.015,draw:(T,u)=>{ksh(T,{bit1:1,gh:'calm'})},ov:(T,u)=>bigTxt('BURCHAKDA KIMDIR CHAYNADI',230,'#ff2a2a',u,56),sfx:[[0,'click'],[.2,'click'],[.4,'click'],[.6,'heart']]}],
 [{noSplit:1,cam:[[[-6,5.2,-3],[-9.6,4.4,-8.4],40],[[-6.6,5,-4.2],[-9.6,4.6,-8.4],32]],env:(T)=>RED(T,{lampPos:[-8,8,-5]}),shake:.03,draw:(T,u)=>{ksh(T,{bit1:1,gh:'evil',gha:-1.4})},ov:(T,u)=>bigTxt('“BU NON MENIKI EDI!”',230,'#ff2a2a',u,64),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:[[[5,6,7],[0,3,0],46],[[4,5.6,6],[0,3,0],40]],env:LIT,draw:(T,u)=>{ksh(T,{bit1:1,two:1,lit:1});C(KIDP,{x:3,z:2.6,yaw:-.7,scale:.65,face:'shock',aR:-2.4},T)},ov:(T,u)=>bigTxt('CHIROQNI YOQDIM',230,'#ffffff',u,62),flash:(u)=>u<.06?.5:0,sfx:[[0,'click'],[.2,'whoosh']]},
  {at:.45,cam:[[[3,6.4,5.4],[0,2.8,0],42],[[2.6,6,4.6],[.2,2.8,0],38]],env:(T)=>RED(T),shake:.03,draw:(T,u)=>{ksh(T,{bit1:1,two:1})},ov:(T,u)=>bigTxt('IKKINCHI TISHLANGAN NON!',230,'#ff2a2a',u,58),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:[[[4,6,8],[0,3,0],46],[[3.4,5.6,6.6],[0,3,0],40]],env:MORN,draw:(T,u)=>{kitchen({},T);C(ONA,{x:-2.6,z:1.6,yaw:.6,scale:.85,face:'calm',aR:-1.6},T);C(KIDP,{x:2.6,z:2.4,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB ONAM AYTDI:',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[0,5.4,7],[-2.6,3.8,1.6],44],[[-.4,5.2,6.2],[-2.6,4,1.6],40]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{kitchen({},T);C(ONA,{x:-2.6,z:1.6,yaw:.6,scale:.85,face:'shock',aR:-1.6},T)},ov:(T,u)=>bigTxt('KECHA NON YOPMAGANMIZ!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[2,5.6,6],[-4,3.4,-3],44],[[1.6,5.4,5],[-4,3.4,-3],40]],env:(T)=>RED(T),draw:(T,u)=>{ksh(T,{bit1:1,two:1});C(GHOST,{x:-3.4,z:-2.4,yaw:.5,scale:.85,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,0,'Nonni yemoqchi bo‘lsangiz','Yemasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[1.6,5.4,5],[-4,3.4,-3],40],[[1.5,5.4,4.9],[-4,3.4,-3],39]],env:(T)=>RED(T),draw:(T,u)=>{ksh(T,{bit1:1,two:1});C(GHOST,{x:-3.4,z:-2.4,yaw:.5,scale:.85,face:'evil'},T)},ov:(T,u)=>ctaEnd(T,u,1,'Nonni yemoqchi bo‘lsangiz','Yemasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
