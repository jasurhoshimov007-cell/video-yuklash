// QO'SHNI KARIM AKA (1-qism, davomi Telegramda) — darvoza
const PART='1-QISM';
const hero={...LK.man,shirt:'#2f6a4a',pants:'#23262e',hair:'#14100c'};
const karim={...LK.guest,coat:'#3a3a3a',belt:'#5a2a2a',beard:'#2a2a2a',skin:'#c8b0a0'};
const NG=(T,o={})=>E('night',Object.assign({fog:'#0e1628',fogD:.02,amb:'#56628e',sun:'#7a88b8',lamp:'#ffd080',lampPos:[0,8,4]},o));
const CC=(T)=>E('green',{fog:'#0a1a10',fogD:.02,amb:'#4e6a58',sun:'#8ab096',lamp:'#c0ffd0',lampPos:[0,8,4]});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,6,4],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function yard(T,o={}){B(0,-.5,0,80,.5,80,'#2a2c34');B(0,-.45,8,80,.5,8,'#3a3c46');
 B(-12,0,0,17,6,.8,'#c9b48e');B(12,0,0,17,6,.8,'#c9b48e');const sh=o.knock?Math.sin(T*60)*.04*(Math.floor(T*3)%2):0;gate(sh,0,0,o.open||0,'#2f5a8a');
 B(0,0,-14,18,10,8,'#cdbd9c');B(0,10,-14,19,.6,9,'#6a3a2a');win(-5,5,-9.9,0,2.6,2.6,o.lit?'#ffd27a':'#141a2a',o.lit?1:0);win(5,5,-9.9,0,2.6,2.6,'#141a2a',0);
 B(22,0,-10,14,9,10,'#a89070');B(22,9,-10,15,.5,11,'#4a2a2a');[18,26].forEach(x=>{B(x,4.5,-4.9,2.6,2.6,.1,'#0a0a10');B(x,4.5,-4.85,2.8,.3,.1,'#6a4a2a');B(x,5.3,-4.85,2.8,.3,.1,'#6a4a2a')});
 streetLamp(-8,9,1);streetLamp(14,9,noise1(T*6)>-.3);tree(-20,12,1.1,'#22381e');B(3.6,6.6,.5,.6,.4,.6,'#222');B(3.6,6.6,.82,.25,.25,.1,'#ff2020',1.5*(Math.floor(T*2)%2))}
function camHud(T){recFrame(T);ctx.save();txt('KAMERA 1 · DARVOZA',W2/2,H2-150,30,'#c0ffd0',6);ctx.restore()}
const S=[
 [{noSplit:1,cam:[[[7,8,24],[0,3.2,0],48],[[5,6.5,17],[0,3.2,0],42]],env:NG,shake:.08,draw:(T,u)=>yard(T,{knock:1}),ov:(T,u)=>hookTitle(['03:00','KIM TAQILLATYAPTI?'],u*.5+.35),sfx:[[0,'knock'],[.35,'knock'],[.7,'knock']]}],
 [{noSplit:1,cam:[[[4,5,13],[0,3,0],44],[[3.4,4.6,11],[0,3,0],38]],env:NG,shake:.15,draw:(T,u)=>yard(T,{knock:1}),ov:(T,u)=>bigTxt('TAQ! TAQ! TAQ!',230,'#ffe14d',u,96),sfx:[[0,'knock'],[.3,'knock'],[.6,'knock']]}],
 [{noSplit:1,cam:[[[3,7.2,1.4],[0,2.6,8],56],[[3,7.2,1.4],[-.2,2.8,7.6],50]],env:CC,draw:(T,u)=>{yard(T);C(karim,{x:0,z:7.5,yaw:PI+.3,scale:.9,face:'none'},T)},ov:(T,u)=>{camHud(T);bigTxt('KARIM AKA?!',230,'#ffffff',u,86)},sfx:[[0,'click'],[.3,'stinger']]}],
 [{noSplit:1,cam:[[[0,4.8,-.8],[0,3.4,-7],42],[[0,4.7,-1.4],[0,3.4,-7],38]],env:NG,draw:(T,u)=>{yard(T,{lit:1});C({...hero,item:'phone'},{x:0,z:-7,yaw:0,scale:.85,face:'scared',aR:-1.3,headPitch:.2},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,5,12],[0,3,0],48],[[0,4.8,11],[0,3,0],46]],env:NG,draw:(T,u)=>yard(T),ov:(T,u)=>photoCard(T,u,{emoji:['🧔'],es:200,bg:'#5a6a7a',label:'KARIM AKA · KO‘CHIB KETDI',lc:'#3a2a1a'}),sfx:[[0,'whoosh'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[12,11,12],[22,4,-8],48],[[13,10.5,10],[22,4,-8],44]],env:NG,draw:(T,u)=>yard(T),ov:(T,u)=>bigTxt('UYI BO‘M-BO‘SH...',230,'#ffffff',u,84),sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[-4,6,16],[0,3,0],48],[[-3,5.6,14],[0,3,0],44]],env:NG,draw:(T,u)=>yard(T),ov:(T)=>clockTxt('03:00',120,'#ff5050'),sfx:[[0,'tick'],[.5,'tick']]}],
 [{noSplit:1,cam:[[[0,4.8,-1],[0,3.4,-7],42],[[0,4.7,-1.6],[0,3.4,-7],38]],env:NG,draw:(T,u)=>{yard(T,{lit:1});C({...hero,item:'phone'},{x:0,z:-7,yaw:0,scale:.85,face:'calm',aR:-1.3,headPitch:.3},T)},ov:(T,u)=>phoneUI(T,u,null,'Karim aka','03:01'),sfx:[[0,'ding']]}],
 [{noSplit:1,cam:[[[0,4.7,-1.4],[0,3.5,-7],40],[[0,4.6,-2.2],[0,3.5,-7],35]],env:RED,shake:.15,draw:(T,u)=>{yard(T,{lit:1});C({...hero,item:'phone'},{x:0,z:-7,yaw:0,scale:.85,face:'shock',aR:-1.3},T)},ov:(T,u)=>phoneUI(T,.5+u*.5,['Darvozani och.','Men allaqachon hovlidaman.'],'Karim aka','03:01'),flash:(u)=>u<.05?.4:0,sfx:[[0,'ding'],[.3,'stinger']]}],
 [{noSplit:1,cam:[[[-6,6,-1],[1,3.4,-7],46],[[-5,5.8,-2],[1,3.4,-7],42]],env:RED,draw:(T,u)=>{yard(T,{lit:1});C(hero,{x:0,z:-7.5,yaw:.3,scale:.85,face:'scared'},T);C(karim,{x:3.5,z:-3,yaw:-1,scale:.95,face:'glow'},T)},ov:(T,u)=>askCmt(T,u,'QO‘SHNISI G‘ALATI DO‘STINGGA YUBOR!','📤 ULASHING 👇'),sfx:[[0,'stinger'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,5,14],[0,3.2,0],48],[[0,4.8,12],[0,3.2,0],44]],env:RED,draw:(T,u)=>yard(T,{open:.3}),ov:(T,u)=>tgEnd(T,u),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
