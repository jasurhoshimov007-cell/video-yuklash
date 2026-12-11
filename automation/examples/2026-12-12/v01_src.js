// KIR MASHINASI — onam: yarim tunda kir mashinasini ochma; rozetkaga ulanmagan, o'zi aylanadi; ichida qo'l; "meni chiqar"; mashina o'tgan yili sotilgan
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1630',fogD:.012,amb:'#5a6a98',sun:'#8a9ac8',lamp:'#cfe0ff',lampPos:[0,8,2]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#f0d8b0',fogD:.008});
const KIDP={...KID,shirt:'#e8e8f0',pants:'#5a6a9a'};const KIDF={...KIDP,item:'flashlight'};
const HANDC='#d8d8cc';
function washer(x,z,T,o={}){B(x,0,z,3.4,3.8,3.2,'#ececec');B(x,3.8,z,3.4,.15,3.2,'#d0d0d0');B(x+1,3.2,z+1.62,.5,.4,.1,'#555');B(x-.6,3.3,z+1.62,1.2,.25,.06,'#3a8a3a',o.on?1:0);
 const sp=o.spin?T*9:0;const c=[x,1.8,z+1.8];
 if(!o.hand&&!o.open)for(let i=0;i<4;i++)BM(chain(M.T(...c),M.RZ(sp+i*PI/2),M.T(.5,0,0)),.45,.3,.05,['#c84a4a','#3a6ac4','#f2c230','#ffffff'][i]);
 if(o.hand&&!o.out&&!o.open){const a=sp;BM(chain(M.T(...c),M.RZ(a),M.T(.35,0,0)),.8,.32,.06,HANDC);for(let f=0;f<4;f++)BM(chain(M.T(...c),M.RZ(a),M.T(.85,-.15+f*.1,0)),.3,.07,.06,HANDC)}
 if(o.out){const L=2.6*o.out;BM(chain(M.T(x,1.8,z+1.6+L/2)),.42,.42,L,HANDC);for(let f=0;f<4;f++)BM(chain(M.T(x-.18+f*.12,1.8,z+1.7+L+.2)),.08,.08,.5,HANDC);BM(chain(M.T(x,1.8,z+1.7+L)),.5,.5,.2,HANDC)}
 const op=o.open||0;const d=chain(M.T(x-1.2,1.8,z+1.66),M.RY(-op*1.7),M.T(1.2,0,0));BM(d,2.4,2.4,.15,'#b0b4bc');BM(chain(d,M.T(0,0,.05)),1.8,1.8,.05,'#2a3a5a',.25);
 if(o.dark)BM(chain(M.T(x,1.8,z+1.62)),1.9,1.9,.05,'#05060a');
 if(o.eyes){for(const sx of[-.3,.3])BM(chain(M.T(x+sx,1.95,z+1.7)),.24,.16,.04,'#ffe060',1.6)}}
function cord(x,z){B(x+2.4,0,z+.6,.14,.1,3,'#222');B(x+2.4,0,z+2.2,.4,.3,.5,'#f0f0f0');B(x+2.35,.3,z+2.5,.08,.08,.35,'#c0a040')}
function bath(T,o={}){room({W:20,D:18,H:11,wall:'#bcd0d8',wall2:'#a8bcc8',floor:'#5a6a74'});for(let i=0;i<9;i++)B(-9+i*2.25,0,-8.7,.06,11,.06,'#e8f0f4');B(-6,0,-8,2.4,3,1.6,'#e8e8e8');B(-6,4.4,-8.8,2.2,2.6,.1,'#9ab8d0',.3);B(5,0,-6.4,1.4,1.6,1.4,'#3a7ad8');door(9.7,3,-PI/2,0,'#6b3f26');bulb(0,9.2,-2,o.lit===undefined?1:o.lit);
 if(!o.gone){washer(0,-6,T,o);cord(0,-6)}else{B(0,.01,-6,3.4,.02,3.2,'#3a4650')}}
const CW=[[[4,6,8],[0,2.4,-5],50],[[3.4,5.6,6.6],[0,2.4,-5],46]];
const S=[
 [{noSplit:1,cam:CW,env:(T)=>NB(T),draw:(T,u)=>{bath(T,{spin:1,on:1});C(ONA,{x:-2.8,z:-1.6,yaw:.6,scale:.85,face:'angry',aR:-2.2},T);C(KIDP,{x:3.2,z:-1.4,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','KIR MASHINASINI OCHMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[9,5.4,1],[4,2.4,-5.6],44],[[8.4,5,0],[4,2.4,-5.6],38]],env:(T)=>NB(T,{amb:'#4a5a88'}),draw:(T,u)=>{bedroom({night:1},T);C(KIDP,{x:4,z:-5.6,y:2.3,yaw:0,lean:-PI/2*(1-ease(u)),scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('HAMMOMDAN G‘ALATI OVOZ',230,'#ffffff',u,58),sfx:[[0,'whoosh'],[.3,'drone']]}],
 [{at:0,cam:[[[3,4.4,2],[0,2,-5],44],[[2.4,4,.6],[0,2,-5],38]],env:(T)=>NB(T),shake:.01,draw:(T,u)=>{bath(T,{spin:1,on:1})},ov:(T,u)=>bigTxt('O‘ZI AYLANIB TURARDI',230,'#ffe14d',u,60),sfx:[[0,'drone'],[.2,'engine']]},
  {at:.5,cam:[[[5.4,3.4,2],[1.6,.8,-4.4],42],[[5,3.2,1.2],[1.8,.6,-4.2],36]],env:(T)=>RED(T),shake:.015,draw:(T,u)=>{bath(T,{spin:1,on:1})},ov:(T,u)=>bigTxt('ROZETKAGA ULANMAGAN!',230,'#ff2a2a',u,60),flash:(u)=>u<.06?.5:0,sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[7,5.4,6],[0,2.4,-4],46],[[6,5,5],[0,2.4,-4],40]],env:(T)=>NB(T),draw:(T,u)=>{bath(T,{spin:1,on:1,lit:0});C(KIDF,{x:lerp(5,2.6,u),z:lerp(2,-.6,u),yaw:-2.4,scale:.65,face:'scared',aR:-1.4,...walk(T,5,.4)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'step'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-2.8,3.8,2.6],[.6,2.2,-4.4],42],[[-2.4,3.6,1.8],[.6,2.2,-4.4],36]],env:(T)=>NB(T),draw:(T,u)=>{bath(T,{spin:1,on:1,lit:0});C(KIDF,{x:2.4,z:-2.8,yaw:-2.2,scale:.65,face:'scared',aR:-1.4},T)},ov:(T,u)=>bigTxt('OYNASIGA QARADIM...',230,'#ffffff',u,62),sfx:[[0,'heart'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[.6,2.4,1.6],[0,1.8,-4.4],38],[[.4,2.2,.6],[0,1.8,-4.4],30]],env:(T)=>RED(T),shake:.025,draw:(T,u)=>{bath(T,{spin:1,hand:1,on:1})},ov:(T,u)=>bigTxt('ICHIDA QO‘L AYLANARDI!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[3,3.6,3],[0,1.8,-4.4],42],[[2.4,3.2,2],[0,1.8,-4.4],36]],env:(T)=>NB(T,{amb:'#3a4a78'}),shake:.01,draw:(T,u)=>{bath(T,{open:ease(u)*.6,dark:1,lit:0})},ov:(T,u)=>bigTxt('ESHIKCHASI OCHILDI...',230,'#ffe14d',u,60),sfx:[[0,'door'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[2.4,3.4,3.4],[0,1.8,-3],40],[[2,3.2,2.4],[0,1.8,-3],34]],env:(T)=>RED(T),shake:.03,draw:(T,u)=>{bath(T,{open:.7,dark:1,eyes:1,out:ease(clamp(u*1.6,0,1))});C(KIDF,{x:2.4,z:.4,yaw:-2.6,scale:.65,face:'shock',aR:-1.4},T)},ov:(T,u)=>bigTxt('“MENI CHIQAR!”',230,'#ff2a2a',u,72),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit']]}],
 [{at:0,cam:[[[4,6,8],[0,3,-4],46],[[3.4,5.6,6.6],[0,3,-4],40]],env:MORN,draw:(T,u)=>{bath(T,{gone:1});C(ONA,{x:-2.6,z:-2,yaw:.5,scale:.85,face:'calm',aR:-1.6},T);C(KIDP,{x:2.8,z:-1.2,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB ONAM AYTDI:',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[3,4.6,3],[0,.6,-6],44],[[2.6,4.4,2],[0,.6,-6],38]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{bath(T,{gone:1})},ov:(T,u)=>bigTxt('U MASHINANI SOTGANMIZ!',230,'#ff2a2a',u,58),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[3,4.6,6],[0,2.4,-4],44],[[2.6,4.4,5],[0,2.4,-4],40]],env:(T)=>RED(T),draw:(T,u)=>{bath(T,{open:.7,dark:1,eyes:1,out:.8})},ov:(T,u)=>ctaEnd(T,u,0,'Mashinani ochmoqchi bo‘lsangiz','Ochmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[2.6,4.4,5],[0,2.4,-4],40],[[2.5,4.4,4.9],[0,2.4,-4],39]],env:(T)=>RED(T),draw:(T,u)=>{bath(T,{open:.7,dark:1,eyes:1,out:.8})},ov:(T,u)=>ctaEnd(T,u,1,'Mashinani ochmoqchi bo‘lsangiz','Ochmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
