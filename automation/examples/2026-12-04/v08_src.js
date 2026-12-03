// TAJRIBA: DETEKTIV JUMBOQ (3D) — "31-sentabr": taksichi yolg'on gapirdi
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.014,amb:'#6a74a4',sun:'#8a98c8',lamp:'#ffd890',lampPos:[0,9,0]},o));
const ROOM=(T)=>E('warm',{fog:'#d8ccb8',fogD:.012,amb:'#a8a090',sun:'#fff0d8',lamp:'#fff0c0',lampPos:[0,9,0]});
const PARTY=(T)=>E('party',{});
const MIL={...LK.teacher,coat:'#2a3a6a',tie:'#1a1a1a',hat:'cap',hatCol:'#1a2a5a'};
const OSH={...LK.man,shirt:'#f4f4f4',apron:'#ffffff',hat:'chef'};
const TAX={...LK.man,shirt:'#f2c230',pants:'#2a2a30',hat:'cap',hatCol:'#111'};
const SUS=['OSHPAZ','TAKSICHI','QOROVUL'];
function office(T){room({W:24,D:22,H:11,wall:'#c8c0a8',wall2:'#b8b098',floor:'#6a5a48'});B(0,0,-6,8,2.6,3,'#5a3a22');B(0,2.6,-6,8.4,.15,3.4,'#7a5232');bulb(0,9,-2,1)}
function line3(T,f){C(OSH,{x:-6,z:2,yaw:0,scale:.9,face:f&&f[0]||'calm'},T);C(TAX,{x:0,z:2.4,yaw:0,scale:.9,face:f&&f[1]||'calm'},T);C(QOR,{x:6,z:2,yaw:0,scale:.9,face:f&&f[2]||'calm'},T)}
const S=[
 [{noSplit:1,cam:[[[0,5,16],[0,3.6,0],50],[[0,4.8,13.6],[0,3.8,0],44]],env:ROOM,draw:(T,u)=>{office(T);line3(T);C(MIL,{x:-2,z:-6.4,yaw:0,scale:.9,face:'angry'},T)},ov:(T,u)=>{hookTitle(['MILITSIONER BIR GAPDAN','YOLG‘ONCHINI TOPDI!'],u*.5+.35,'#ffd23a');suspects(T,u,SUS)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[8,7,10],[0,2,-10],52],[[6,6.4,8],[0,2,-10],46]],env:PARTY,draw:(T,u)=>hall({},T),ov:(T,u)=>bigTxt('TO‘YDAN KEYIN OLTIN UZUK YO‘QOLDI 💍',230,'#ffe14d',u,50),sfx:[[0,'stinger'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,5.4,14],[0,3.6,0],48],[[0,5,12],[0,3.6,0],44]],env:ROOM,draw:(T,u)=>{office(T);line3(T,['scared','scared','scared'])},ov:(T,u)=>{bigTxt('3 KISHI SO‘ROQ QILINDI',230,'#ffffff',u,62);suspects(T,u,SUS)},sfx:[[0,'thud'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-8,4,10],[2,3.4,0],50],[[-7,4,9],[2,3.4,0],46]],env:ROOM,draw:(T,u)=>{office(T);line3(T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-5,4.4,8],[-6,4,2],44],[[-5.4,4.3,7],[-6,4,2],38]],env:ROOM,draw:(T,u)=>{office(T);line3(T,['talk'])},ov:(T,u)=>{bigTxt('OSHPAZ: “TO‘YDA OSH DAMLADIM”',230,'#ffffff',u,54);suspects(T,1,SUS,0)},sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[1,4.4,8.6],[0,4,2.4],44],[[.6,4.3,7.6],[0,4,2.4],38]],env:ROOM,draw:(T,u)=>{office(T);line3(T,[0,'talk'])},ov:(T,u)=>{bigTxt('TAKSICHI: “31-SENTABR KUNI',210,'#ffffff',u,52);bigTxt('ERTALABDAN ISHLADIM”',280,'#ffffff',u,52);suspects(T,1,SUS,1)},sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[6.4,4.4,8],[6,4,2],44],[[6.8,4.3,7],[6,4,2],38]],env:ROOM,draw:(T,u)=>{office(T);line3(T,[0,0,'talk'])},ov:(T,u)=>{bigTxt('QOROVUL: “TUN BO‘YI DARVOZADA”',230,'#ffffff',u,52);suspects(T,1,SUS,2)},sfx:[[0,'pop']]}],
 [{at:0,cam:[[[0,5.4,14],[0,3.6,0],48],[[0,5.2,13],[0,3.6,0],46]],env:ROOM,draw:(T,u)=>{office(T);line3(T)},ov:(T,u)=>{bigTxt('KIM YOLG‘ONCHI?',230,'#ffd23a',u,72);suspects(T,1,SUS)},sfx:[[0,'pop']]},
  {at:.4,cam:[[[0,5.2,13],[0,3.6,0],46],[[0,5,12],[0,3.6,0],44]],env:ROOM,draw:(T,u)=>{office(T);line3(T)},ov:(T,u)=>{countRing(u,380);suspects(T,1,SUS)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:[[[1,4.4,8.6],[0,4,2.4],44],[[.8,4.3,8],[0,4,2.4],40]],env:ROOM,draw:(T,u)=>{office(T);line3(T,[0,'shock'])},ov:(T,u)=>{calCard(T,u);suspects(T,1,SUS,1)},sfx:[[0,'tada'],[.35,'ding']]}],
 [{noSplit:1,cam:[[[0,5,15],[0,3.6,0],50],[[0,4.9,14.4],[0,3.6,0],48]],env:ROOM,draw:(T,u)=>{office(T);line3(T,['happy','scared','happy']);C(MIL,{x:-2,z:-6.4,yaw:0,scale:.9,face:'happy'},T)},ov:(T,u)=>endSub(T,u,'TOPDINGIZMI? 🕵️'),sfx:[[0,'whoosh'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[0,4.9,14.4],[0,3.6,0],48],[[0,4.9,14],[0,3.6,0],46]],env:ROOM,draw:(T,u)=>{office(T);line3(T,['happy','scared','happy']);C(MIL,{x:-2,z:-6.4,yaw:0,scale:.9,face:'happy'},T)},ov:(T,u)=>{endSub(T,1,'TOPDINGIZMI? 🕵️');const k=clamp(u*3,0,1);ctx.save();ctx.globalAlpha=k;pill(W2/2,760,600,84,'#3db4ff');txt('📤 Detektiv do‘stingga yubor',W2/2,762,38,'#fff',0);ctx.restore()},sfx:[[0,'pop'],[.5,'ding']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
