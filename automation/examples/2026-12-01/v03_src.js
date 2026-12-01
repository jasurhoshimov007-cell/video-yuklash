// QOROVUL: 3-B SINF (2-qism; izohda 73% B -> derazadan qochdim; eski jurnal, 3-B chirog'i yana yondi) A/B
const PART='2-QISM';
const kid={...LK.kid,shirt:'#2a8ad6',pants:'#2a2d3a',hair:'#1a120c'};
const guard={...LK.guest,coat:'#3a4a3a'};
const NG=(T,o={})=>E('night',Object.assign({fog:'#0e1628',fogD:.016,amb:'#56628e',sun:'#7a88b8',lamp:'#ffd080',lampPos:[-2,8,2]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,7,2],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function school(T,o={}){B(0,-.5,0,90,.5,90,'#2a2c34');B(0,-.45,6,90,.5,6,'#3a3c46');
 B(0,0,-14,34,15,8,'#c8b890');B(0,15,-14,35,.6,9,'#6a3a2a');B(0,0,-9.8,4,6,.3,'#5a3a22');
 for(let i=-3;i<=3;i++)for(let j=0;j<2;j++){const is3b=(i==2&&j==1);const lit=is3b?(o.lit3b===undefined?1:o.lit3b):0;win(i*4.4,4+j*5.6,-9.9,0,2.6,2.6,lit?'#fff0b0':'#141a2a',lit?1.4:0)}
 B(10.9,0,-9.6,.35,14,.35,'#6a6a72');projTxt([8.8,12.6,-9.7],'3-B',56,'#ffe14d',8);
 streetLamp(-12,2,1);tree(-18,-2,1.1,'#22381e');tree(16,-1,1,'#22381e')}
function torch(T,x,z){for(let i=0;i<5;i++)B(x+.6+i*.5,3.8,z+.6+i*.3,.3+i*.2,.3+i*.2,.3,'#fff6c0',.25)}
const CM=['B❤️❤️🔥','B','B🔥🔥🔥','B','B😮','B'];
const S=[
 [{noSplit:1,cam:[[[4,7,22],[8.5,7,-9],46],[[5,7.4,19],[9.5,7.6,-9],42]],env:NG,draw:(T,u)=>{school(T);C(kid,{x:10.4,y:lerp(9,7,u),z:-9,yaw:PI,scale:.7,face:'scared',aR:-2.6,aL:-2.6},T)},ov:(T,u)=>{hookTitle(['73% B DEDI:','DERAZADAN QOCHDIM!'],u*.5+.35);cmtBubbles(T,u*1.6,CM)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[13,6,6],[10.4,5,-9.4],44],[[12.6,5,5],[10.4,3.6,-9.4],42]],env:NG,shake:.04,draw:(T,u)=>{school(T);C(kid,{x:10.4,y:lerp(7.5,.2,u),z:-9,yaw:PI,scale:.7,face:'scared',aR:-2.6,aL:-2.6},T)},ov:(T,u)=>bigTxt('2-QAVAT... TARNOV ⬇️',230,'#ffffff',u,78),sfx:[[0,'whoosh'],[.5,'step']]}],
 [{noSplit:1,cam:[[[2,6,12],[-2,4,0],48],[[1.4,5.6,10],[-2,4,0],42]],env:NG,draw:(T,u)=>{school(T);C({...guard,item:'flashlight'},{x:-2,z:0,yaw:.5,scale:.9,face:'angry',aR:-1.4},T);torch(T,-2,0)},ov:(T,u)=>bigTxt('QOROVUL BOBO 🔦',230,'#ffe14d',u,84),sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[6,5.6,10],[2,3.5,-1],48],[[5.4,5.4,9],[2,3.5,-1],44]],env:NG,draw:(T,u)=>{school(T);C({...guard,item:'flashlight'},{x:-1,z:0,yaw:.9,scale:.9,face:'calm'},T);C(kid,{x:4,z:-1,yaw:-1.2,scale:.7,face:'scared'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[3,6.2,7.4],[-1,4.6,0],40],[[2.6,6,6.6],[-1,4.8,0],36]],env:NG,draw:(T,u)=>{school(T);C({...guard,item:'flashlight'},{x:-1,z:0,yaw:.9,scale:.9,face:'angry'},T)},ov:(T,u)=>bigTxt('“DOSKADA ISMINGNI KO‘RDINGMI?”',230,'#ffffff',u,60),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[2,6.2,11.5],[1.5,3.4,-.5],44],[[2,6,10.5],[1.5,3.4,-.5],42]],env:NG,draw:(T,u)=>{school(T);C({...guard,item:'notebook'},{x:-1,z:0,yaw:.9,scale:.9,face:'calm',aR:-1.2},T);C(kid,{x:4,z:-1,yaw:-1.2,scale:.7,face:'scared',headPitch:.25*sin(T*6)},T)},ov:(T,u)=>bigTxt('ESKI JURNAL 📕',230,'#ffe14d',u,84),sfx:[[0,'whoosh'],[.4,'click']]}],
 [{noSplit:1,cam:[[[1,5.6,8],[1.5,3.4,-1],44],[[1,5.5,7.4],[1.5,3.4,-1],42]],env:NG,draw:(T,u)=>school(T),ov:(T,u)=>{paper(['3-B · DAVOMAT','1996 — ANVAR','2008 — DILNOZA','2019 — BOTIR'],u,-.04,'#3a2a1a');bigTxt('30 YIL · HAR YILI 1 ISM',1000,'#ffe14d',u,58)},sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[1,5.6,8],[1.5,3.4,-1],44],[[1,5.5,7.4],[1.5,3.4,-1],42]],env:RED,shake:.05,draw:(T,u)=>school(T),ov:(T,u)=>{paper(['OXIRGI SAHIFA','2026 — JASUR','01.12.2026'],u,.03,'#b01010');bigTxt('...MENING ISMIM!',1000,'#ff2a2a',u,76)},flash:(u)=>u<.05?.5:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[3,6.4,8],[-1,4.6,0],42],[[2.6,6.2,7.2],[-1,4.8,0],38]],env:RED,shake:.04,draw:(T,u)=>{school(T);C({...guard,item:'flashlight'},{x:-1,z:0,yaw:.9,scale:.9,face:'scared'},T)},ov:(T,u)=>bigTxt('“U SENI TASHQARIDA HAM QIDIRADI”',230,'#ffffff',u,56),sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[2,4,10],[8.8,10,-9.9],46],[[3,4.4,8],[8.8,10,-9.9],38]],env:NG,shake:.08,draw:(T,u)=>school(T,{lit3b:u>.3?1:0}),ov:(T,u)=>bigTxt('3-B CHIROG‘I YONDI!',230,'#ff2a2a',u,80),flash:(u)=>Math.abs(u-.3)<.04?.6:0,sfx:[[0,'heart'],[.3,'stinger']]}],
 [{noSplit:1,cam:[[[8,6.6,14],[0,4,-4],52],[[7,6.4,12],[0,4,-4],48]],env:RED,draw:(T,u)=>{school(T);C({...guard,item:'flashlight'},{x:-1,z:0,yaw:.9,scale:.9,face:'scared'},T);C(kid,{x:4,z:-1,yaw:-1.2,scale:.7,face:'scared'},T)},ov:(T,u)=>abCard(T,u,'ISMIMNI O‘CHIRAMAN','MAKTABGA BORMAYMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[-6,6.6,14],[2,5,-6],50],[[-5.4,6.4,12.6],[2,5,-6],46]],env:NG,draw:(T,u)=>{school(T);C(kid,{x:3,z:-1,yaw:-.4,scale:.7,face:'scared'},T)},ov:(T,u)=>{askCmt(T,u,'SINFDOSHINGGA YUBOR!','💬 IZOHDA A YOKI B 👇');subBtn(clamp((u-.5)*2,0,1),T,1180)},sfx:[[0,'whoosh'],[.3,'pop']]}],
];
S.splice(3,1);boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.6});
