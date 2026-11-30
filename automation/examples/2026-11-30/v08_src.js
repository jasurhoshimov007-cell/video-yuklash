// KO'ZGU (yakuni Telegramda) — yotoqxona, ko'zgu oldida ismni 3 marta aytish; aks kech jilmayadi, birinchi aytadi
const PART='SIR';
const kid={...LK.kid,shirt:'#2fa36a',pants:'#2a2d3a',hair:'#1a120c'};
const buvi={...LK.kampir};
const NB=(T,o={})=>E('night',Object.assign({fog:'#0c1224',fogD:.016,amb:'#4a5280',sun:'#6a78a8',lamp:'#8aa0d8',lampPos:[-2,8,-4]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[-1.5,7,-6],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
const MX=-1.5,MZ=-10.6;
function broom(T,o={}){bedroom({night:1,door:o.door||0},T);B(MX,1,MZ-.15,3.6,7.6,.25,'#5a3a22');B(MX,1.4,MZ,3,6.8,.06,o.red?'#5a1a2a':'#8aa8c8',o.red?.5:.25)}
// ko'zgu ichi: kamera ko'zgu tekisligida, bolaning yuziga qaraydi
const KZ=1;const mirCam=(z1=.0,z2=.0,f1=50,f2=44)=>[[[MX,3.1,MZ+.9+z1],[MX,2.5,KZ],f1],[[MX,3.1,MZ+.9+z2],[MX,2.6,KZ],f2]];
function hand(u){const s=ease(clamp(u*3,0,1));if(s<=0)return;ctx.save();ctx.globalAlpha=s*.9;ctx.translate(W2/2,640);ctx.scale(.6+.6*s,.6+.6*s);ctx.font='260px "Noto Color Emoji"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🖐️',0,0);ctx.restore()}
const S=[
 [{noSplit:1,cam:[[[4,6,6],[MX,4.6,MZ],46],[[3,5.6,3],[MX,4.6,MZ],40]],env:NB,draw:(T,u)=>{broom(T);C(kid,{x:MX,z:-6,yaw:PI,scale:.7,face:'scared'},T)},ov:(T,u)=>hookTitle(['ISMINGNI 3 MARTA','AYTMA!'],u*.5+.35),sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[5,6.4,8],[2,3,-4],48],[[4.4,6,7],[2,3,-4],44]],env:NB,draw:(T,u)=>{broom(T);C({...kid,item:'phone'},{x:2,z:-2,yaw:-.3,scale:.7,face:'angry',aR:-1.3},T)},ov:(T,u)=>phoneUI(T,u,['Qo‘rqoq 😂','Qila olmaysan!'],'Sinf chati','21:40'),sfx:[[0,'ding'],[.4,'ding']]}],
 [{noSplit:1,cam:[[[6,7,8],[MX,4,MZ],50],[[5,6.6,6],[MX,4,MZ],46]],env:(T)=>NB(T,{lamp:T%1<.1?'#d8e0ff':'#3a4870'}),draw:(T,u)=>{broom(T);C(kid,{x:MX,z:-6,yaw:PI,scale:.7,face:'scared'},T)},ov:(T,u)=>bigTxt('🕛 00:00',230,'#ffe14d',u,110),sfx:[[0,'click'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[3,5.6,2],[MX,4.4,MZ],44],[[2.6,5.4,1],[MX,4.4,MZ],42]],env:NB,draw:(T,u)=>{broom(T);C(kid,{x:MX,z:-6,yaw:PI-.2,scale:.7,face:'scared',headYaw:.3*sin(T*2)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:mirCam(0,-.2),env:NB,draw:(T,u)=>{broom(T);C(kid,{x:MX,z:KZ,yaw:PI,scale:.7,face:'scared'},T)},ov:(T,u)=>{mirrorMask();bigTxt('1...',200,'#ffffff',u,120)},sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:mirCam(-.1,-.3,28,24),env:NB,draw:(T,u)=>{broom(T);C(kid,{x:MX,z:KZ,yaw:PI,scale:.7,face:u>.55?'happy':'scared'},T)},ov:(T,u)=>{mirrorMask();bigTxt('2... U KECH JILMAYDI',200,'#ffe14d',u,64)},sfx:[[0,'whoosh'],[.55,'stinger']]}],
 [{noSplit:1,cam:[[[2,5.4,0],[MX,4.6,MZ],40],[[1.6,5.2,-1.5],[MX,4.6,MZ],34]],env:NB,shake:.05,draw:(T,u)=>{broom(T);C(kid,{x:MX,z:-6,yaw:PI-.15,scale:.7,face:'scared'},T)},ov:(T,u)=>bigTxt('3...',200,'#ffffff',u,140),sfx:[[0,'heart'],[.5,'heart']]}],
 [{noSplit:1,cam:mirCam(-.3,-.6,24,20),env:RED,shake:.12,draw:(T,u)=>{broom(T,{red:1});C(kid,{x:MX,z:KZ,yaw:PI,scale:.7,face:'evil'},T)},ov:(T,u)=>{mirrorMask();bigTxt('U BIRINCHI AYTDI!',200,'#ff2a2a',u,74)},flash:(u)=>u<.06?.5:0,sfx:[[0,'stinger'],[.2,'hit']]}],
 [{noSplit:1,cam:mirCam(-.4,-.6,22,20),env:RED,shake:.06,draw:(T,u)=>{broom(T,{red:1});C(kid,{x:MX,z:KZ,yaw:PI,scale:.7,face:'evil',aR:-2.4,aL:-.2},T)},ov:(T,u)=>{mirrorMask();hand(u);bigTxt('ICHKARIDAN!',200,'#ffffff',u,90)},sfx:[[0,'hit'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[MX-1,5.6,-2],[9,3.6,3],50],[[MX-.6,5.4,-3],[9,3.6,3],44]],env:NB,draw:(T,u)=>{broom(T,{door:.9});C(buvi,{x:9,z:3,yaw:-PI/2,scale:.85,face:'shock',aR:-1.6},T);C(kid,{x:MX,z:-6,yaw:PI,scale:.7,face:'shock'},T)},ov:(T,u)=>bigTxt('“QARAMA!”',230,'#ffe14d',u,110),flash:(u)=>u<.05?.3:0,sfx:[[0,'door'],[.2,'stinger']]}],
 [{noSplit:1,cam:[[[4,6,6],[MX,4.6,MZ],46],[[3.6,5.8,5],[MX,4.6,MZ],44]],env:RED,draw:(T,u)=>{broom(T,{red:1});C(kid,{x:MX,z:-6,yaw:PI,scale:.7,face:'scared'},T)},ov:(T,u)=>tgEnd(T,u),sfx:[[0,'whoosh'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[-5,6.6,8],[0,3.4,-4],50],[[-4.4,6.4,7],[0,3.4,-4],46]],env:NB,draw:(T,u)=>{broom(T,{door:.9});C(kid,{x:0,z:-3,yaw:.3,scale:.7,face:'scared'},T);C(buvi,{x:3,z:-1,yaw:-.4,scale:.85,face:'scared'},T)},ov:(T,u)=>askCmt(T,u,'QO‘RQOQ DO‘STINGGA YUBOR!','📤 U NIMA QILARDI? 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.4});
