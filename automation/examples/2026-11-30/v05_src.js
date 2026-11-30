// 13-STOL (1-qism, A/B) — to'yxona: oshpaz ogohlantirdi, bo'sh stul o'zi surildi, choy kamayadi
const PART='1-QISM';
const hero={...LK.man,shirt:'#ffffff',pants:'#23262e',hair:'#14100c',coat:'#2a2e3a'};
const cook={...LK.dad,shirt:'#f4f4f4',pants:'#3a3a3a'};
const gst=[{...LK.guest},{...LK.mom},{...LK.dad},{...LK.girl},{...LK.guest,coat:'#5a2a2a'}];
const PT=(T)=>E('party',{fog:'#2a1030',fogD:.008});
const DK=(T)=>E('night',{fog:'#100818',fogD:.02,amb:'#4a3a6a',sun:'#6a5a8a',lamp:'#c8a0ff',lampPos:[11,9,4]});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.022,amb:'#8a3a42',sun:'#b04850',lampPos:[11,7,4],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
const TX=11,TZ=4;
function chair(x,z,ry){B(x,0,z,1.4,1.6,1.4,'#e8d8f0');B(x+Math.sin(ry)*.6,1.6,z+Math.cos(ry)*.6,1.4,2.2,.2,'#e8d8f0')}
function toy(T,o={}){hall({},T);B(TX,2.7,TZ,.8,.9,.8,'#ffffff');
 chair(TX,TZ+3,0);chair(TX,TZ-3+(o.slide||0)*-1.8,PI);chair(TX-4.6,TZ,PI/2);
 if(o.guests)gst.forEach((g,i)=>C(g,{x:-11+(i%2?2.4:-2.4),z:4-Math.floor(i/2)*9+2.6,yaw:o.look?.9:0,scale:.85,face:o.look?'none':'happy',headYaw:o.look?.6:0},T))}
const S=[
 [{noSplit:1,cam:[[[4,6.4,16],[TX,3.2,TZ],48],[[6,5.8,12],[TX,3.2,TZ],40]],env:PT,draw:(T,u)=>{toy(T,{guests:1});C(cook,{x:6,z:7,yaw:.6,scale:.9,face:'angry',aR:-1.5},T)},ov:(T,u)=>{hookTitle(['OSHPAZ AYTDI:','13-STOLGA O‘TIRMA!'],u*.5+.35);projTxt([TX,3.7,TZ],'13',90,'#ffe14d',8)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[TX-1,5.6,TZ+7],[TX,3,TZ],40],[[TX-.6,5,TZ+5.6],[TX,3,TZ],34]],env:PT,draw:(T,u)=>toy(T,{guests:1}),ov:(T,u)=>{bigTxt('🎫 MENGA: STOL № 13',230,'#ffe14d',u,68);projTxt([TX,3.7,TZ],'13',110,'#ffe14d',8)},sfx:[[0,'pop'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[TX-6,6.6,TZ+8],[TX,2.8,TZ],46],[[TX-5,6.2,TZ+7],[TX,2.8,TZ],42]],env:PT,draw:(T,u)=>{toy(T,{guests:1});C(hero,{x:TX,z:TZ+3,yaw:PI,scale:.85,face:'scared'},T)},ov:(T,u)=>bigTxt('ODAMLAR YO‘Q...',230,'#ffffff',u,76),sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:[[[2,6.4,16],[4,3,0],50],[[2.6,6.2,14],[4,3,0],48]],env:PT,draw:(T,u)=>{toy(T,{guests:1});C(hero,{x:TX,z:TZ+3,yaw:PI-.5,scale:.85,face:'scared',headYaw:.3*sin(T*2)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[TX-2,5.4,TZ+9],[-8,4,0],52],[[TX-2.5,5.2,TZ+8],[-8,4,0],46]],env:DK,shake:.06,draw:(T,u)=>{toy(T,{guests:1,look:u>.3});C(hero,{x:TX,z:TZ+3,yaw:-PI/2,scale:.85,face:'shock'},T)},ov:(T,u)=>bigTxt('🎵 MUSIQA TO‘XTADI',230,'#ff2a2a',u,72),flash:(u)=>Math.abs(u-.3)<.04?.4:0,sfx:[[0,'hit'],[.3,'stinger']]}],
 [{noSplit:1,cam:[[[TX+1,5.6,TZ+6.5],[TX,2,TZ-3],40],[[TX+.8,5.2,TZ+5.5],[TX,2,TZ-3],34]],env:DK,draw:(T,u)=>{toy(T,{slide:ease(clamp(u*1.6-.2,0,1))})},ov:(T,u)=>bigTxt('STUL O‘ZI SURILDI!',230,'#ffffff',u,76),sfx:[[.2,'door'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[TX+.4,4.8,TZ+2.6],[TX-.5,2.7,TZ],34],[[TX+.3,4.4,TZ+2],[TX-.5,2.7,TZ],28]],env:DK,draw:(T,u)=>toy(T,{slide:1}),ov:(T,u)=>photoCard(T,u,{emoji:['🍵'],es:200,bg:'#4a2a5a',label:'CHOY KAMAYAYAPTI...',lc:'#3a2a1a'}),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[TX-5,6,TZ+9],[TX,3,TZ],46],[[TX-4.4,5.8,TZ+8],[TX,3,TZ],42]],env:DK,draw:(T,u)=>{toy(T,{slide:1,guests:1,look:1});C({...hero,item:'phone'},{x:TX,z:TZ+3.6,yaw:PI-.3,scale:.85,face:'scared',aR:-1.3},T)},ov:(T,u)=>phoneUI(T,u,['Mehmon ketguncha','o‘rningdan TURMA!'],'Noma’lum','23:13'),sfx:[[0,'ding'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[TX-3,5,TZ+8],[TX,4,TZ+3],44],[[TX-2.4,4.8,TZ+7],[TX,4.2,TZ+3],38]],env:RED,shake:.12,draw:(T,u)=>{toy(T,{slide:1,guests:1,look:1});C(hero,{x:TX,z:TZ+3.6,yaw:PI-.3,scale:.85,face:'shock'},T)},ov:(T,u)=>bigTxt('...MEN TURGAN EDIM!',230,'#ff2a2a',u,74),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[2,7,16],[6,3,2],52],[[2.6,6.8,15],[6,3,2],48]],env:RED,draw:(T,u)=>{toy(T,{slide:1,guests:1,look:1});C(hero,{x:TX,z:TZ+3.6,yaw:-.6,scale:.85,face:'scared'},T)},ov:(T,u)=>abCard(T,u,'QAYTIB O‘TIRAMAN','OSHPAZNI QIDIRAMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[TX-6,6.6,TZ+9],[TX,3,TZ],48],[[TX-5.4,6.4,TZ+8],[TX,3,TZ],46]],env:DK,draw:(T,u)=>{toy(T,{slide:1,guests:1,look:1});C(hero,{x:TX,z:TZ+3.6,yaw:-.4,scale:.85,face:'scared'},T)},ov:(T,u)=>askCmt(T,u,'TO‘YGA BORADIGAN DO‘STINGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[TX-1,5.6,TZ+7],[TX,3,TZ],40],[[TX-.6,5.2,TZ+6],[TX,3,TZ],36]],env:RED,draw:(T,u)=>{toy(T,{slide:1});projTxt([TX,4.6,TZ],'13',110,'#ff2a2a',8)},ov:(T,u)=>endSub(T,u,'2-QISM ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.2});
