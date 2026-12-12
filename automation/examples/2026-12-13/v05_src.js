// PECHKA MO'RISI — buvim: qish kechasi mo'ridan kelgan ovozga javob berma; buvim ovozi, lekin u yonimda; kulda qora barmoqlar; mo'ri ustida qo'l izlari
const NB=(T,o={})=>E('night',Object.assign({fog:'#141020',fogD:.01,amb:'#6a6080',sun:'#8a80a8',lamp:'#ff9a50',lampPos:[-5,4,-6]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[-5,6,-4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#e8eef6',fogD:.008,amb:'#c8d0e0',sun:'#fff4e0'});
const KIDP={...KID,shirt:'#2f7de1'};
function pechka(T,o={}){const x=-6,z=-8;B(x,0,z,4,3.4,3,'#a84a2a');for(let i=0;i<4;i++)B(x,.8*i+.4,z+1.52,4.02,.06,.02,'#7a3a1a');B(x,3.4,z,4.4,.3,3.4,'#5a2a1a');
 B(x+.8,3.7,z-.6,1,7.6,1,'#8a3a22');// mo'ri
 const op=o.open||0;const m=chain(M.T(x-.6,1,z+1.52),M.RY(-op*1.6),M.T(.6,.6,0));BM(m,1.2,1.2,.12,'#2a2a2a');
 const g=.6+.4*sin(T*9);B(x,1,z+1.4,1.1,1.1,.1,'#ff6a1a',op?0:1.4*g);
 if(o.ash)for(let i=0;i<16;i++){const a=i*1.7,r=(T*1.6+hash(i))%3;B(x+cos(a)*r*.8,1.6+r*.9,z+1.8+sin(a)*r*.5,.15,.15,.15,'#8a8a8a')}
 if(o.fing)for(let i=0;i<4;i++)BM(chain(M.T(x-.3+i*.2,1.3,z+1.7+o.fing*.6),M.RX(-.4)),.14,.14,.9,'#0a0a0a')}
function rm(T,o={}){room({W:22,D:20,H:9,wall:'#c8b090',wall2:'#bca484',floor:'#7a5a3a',ceil:1});carpet(1,1,12,9,'#8a2a2a','#d8a84a');
 win(10.7,4.6,-2,-PI/2,3,3,'#1a2850',.4);pechka(T,o);kurpacha(1,-1,0,'#c43a6a');kurpacha(1,3,0,'#3a6ac4')}
function buvi(T,f){C(BUVI,{x:1,z:-1,y:.3,yaw:0,lean:-PI/2,scale:.85,face:f||'sleep'},T)}
function kid(T,f,o={}){C(KIDP,{x:o.x===undefined?1:o.x,z:o.z===undefined?3:o.z,y:o.y===undefined?.3:o.y,yaw:o.yaw||0,lean:o.lean===undefined?-PI/2:o.lean,scale:.62,face:f,aL:o.aL||0,aR:o.aR||0},T)}
function roof(T){snowField();B(0,0,-2,14,7,10,'#c8b090');BM(chain(M.T(0,7.6,-4.5),M.RX(.5)),15,.4,6,'#e8eef6');BM(chain(M.T(0,7.6,.5),M.RX(-.5)),15,.4,6,'#e8eef6');
 B(2,8,-2.5,1.2,4,1.2,'#8a3a22');B(2,12,-2.5,1.4,.3,1.4,'#e8eef6');for(let i=0;i<6;i++)B(1.2+hash(i)*1.6,8.6+i*.55,-1.6+(i%2)*.3,.3,.04,.36,'#1a1a1a')}
const S=[
 [{noSplit:1,cam:[[[3,4.6,8],[-3,2.6,-5],48],[[2.4,4.2,6.8],[-3,2.6,-5],44]],env:NB,draw:(T,u)=>{rm(T);C(BUVI,{x:-1.6,z:-3,yaw:.5,scale:.85,face:'angry',aR:-2.2},T);C(KIDP,{x:2,z:-1.6,yaw:-.6,scale:.62,face:'scared'},T)},ov:(T,u)=>{hookTitle(['BUVIM AYTARDI:','MO‘RIGA JAVOB BERMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[6,6,8],[-1,1,-2],46],[[5,5.4,6.4],[-1,1,-2],42]],env:NB,draw:(T,u)=>{rm(T);buvi(T);kid(T,'sleep')},ov:(T,u)=>{bigTxt('QISH. BUVIMNING UYI ❄️',230,'#ffffff',u,60);zzz(420,620,T)},sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[-2,3.6,1],[-5.2,7,-8.6],46],[[-2.4,3.4,0],[-5.2,7.4,-8.6],40]],env:NB,shake:.01,draw:(T,u)=>{rm(T)},ov:(T,u)=>bigTxt('MO‘RIDAN INGICHKA OVOZ...',230,'#ffe14d',u,58),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[4,5,8],[-2,1,-3],46],[[3.4,4.6,7],[-2,1,-3],42]],env:NB,draw:(T,u)=>{rm(T);buvi(T);kid(T,'scared',{lean:-.4,y:.2,yaw:-.6})},ov:(T,u)=>subPill(T,u),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[2,2.6,6],[-4,3,-7],44],[[1.6,2.4,5],[-4,3,-7],38]],env:NB,shake:.012,draw:(T,u)=>{rm(T);kid(T,'shock',{lean:-.2,y:.2,yaw:-.7})},ov:(T,u)=>bigTxt('"BU YOQQA KEL..."',230,'#ff2a2a',u,66),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[5.6,4.6,1.4],[.6,.6,-1.4],42],[[5,4.2,.8],[.6,.6,-1.4],36]],env:NB,draw:(T,u)=>{rm(T);buvi(T);kid(T,'shock',{lean:-.2,y:.2,yaw:-.7})},ov:(T,u)=>bigTxt('BUVIM YONIMDA UXLAYAPTI!',230,'#ffe14d',u,56),sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[-3,3,0],[-6,1.6,-6.6],42],[[-3.6,2.6,-1.6],[-6,1.6,-6.6],36]],env:NB,shake:.02,draw:(T,u)=>{rm(T,{open:ease(clamp(u*3,0,1)),ash:1})},ov:(T,u)=>bigTxt('ESHIKCHA O‘ZI OCHILDI!',230,'#ffffff',u,58),sfx:[[0,'door'],[.3,'whoosh']]}],
 [{noSplit:1,cam:[[[-5.4,2,-2.6],[-6,1.4,-6.6],38],[[-5.6,1.8,-3.6],[-6,1.4,-6.6],30]],env:RED,shake:.03,draw:(T,u)=>{rm(T,{open:1,ash:1,fing:ease(clamp(u*2,0,1))})},ov:(T,u)=>bigTxt('KULDA QORA BARMOQLAR!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:[[[6,11,7],[2,9.4,-2],44],[[5.4,10.6,6],[2,9.4,-2],40]],env:MORN,draw:(T,u)=>{roof(T)},ov:(T,u)=>bigTxt('ERTALAB MO‘RI USTIDA...',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.45,cam:[[[3.4,12,2.6],[2,9.6,-2],40],[[3,11.4,1.6],[2,9.6,-2],34]],env:(T)=>RED(T,{lampPos:[2,14,2]}),shake:.02,draw:(T,u)=>{roof(T)},ov:(T,u)=>bigTxt('KICHKINA QO‘L IZLARI!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[-3,3,0],[-6,1.6,-6.6],42],[[-3.2,2.9,-.4],[-6,1.6,-6.6],40]],env:RED,draw:(T,u)=>{rm(T,{open:1,ash:1,fing:1})},ov:(T,u)=>ctaEnd(T,u,0,'Javob bermoqchi bo‘lsangiz','Javob bermasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[-3.2,2.9,-.4],[-6,1.6,-6.6],40],[[-3.2,2.9,-.5],[-6,1.6,-6.6],39]],env:RED,draw:(T,u)=>{rm(T,{open:1,ash:1,fing:1})},ov:(T,u)=>ctaEnd(T,u,1,'Javob bermoqchi bo‘lsangiz','Javob bermasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
