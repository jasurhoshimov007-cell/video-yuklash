// 03:33 (1-qism, davomi Telegramda) — dadamning qoidasi, telefon, qo'shni xonadagi xurrak
const PART='1-QISM';
const kid={...LK.boy,shirt:'#5a3ab0',pants:'#2a2d3a',hair:'#1a120c'};
const dad={...LK.dad,shirt:'#e8e8e8'};
const fdad={...LK.dad,shirt:'#1a1a1e',pants:'#0a0a0c',skin:'#a8a098'};
const WM=(T)=>E('warm',{fog:'#e8dcc8',fogD:.012,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]});
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.018,amb:'#5a6494',sun:'#7a88b8',lamp:'#a0b8ff',lampPos:[-8,7,-2]},o));
const PH=(T)=>E('night',{fog:'#0c1830',fogD:.02,amb:'#4a6aa8',sun:'#6a8ad8',lamp:'#8ab8ff',lampPos:[4,4,-4]});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[6,7,2],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function kidBed(T,f,ph){C({...kid,item:ph?'phone':undefined},{x:4,y:1.6,z:-5,yaw:-.2,scale:.65,face:f||'scared',sit:1,aR:ph?-1.3:0},T);if(ph)B(4.2,3.6,-3.6,.5,.7,.1,'#8ab8ff',1.4*(0.6+.4*(Math.floor(T*4)%2)))}
function dadBed(T,f){C(dad,{x:4,y:1.6,z:-6,yaw:PI,lean:-PI/2,scale:.85,face:f||'sleep'},T)}
const S=[
 [{noSplit:1,cam:[[[.5,6.4,13],[.5,4.2,0],48],[[.5,6,11],[.5,4.2,0],44]],env:WM,draw:(T,u)=>{livingRoom({},T);C(dad,{x:-1.5,z:0,yaw:.4,scale:.9,face:'angry',aR:-1.6},T);C(kid,{x:2.5,z:1,yaw:-.6,scale:.65,face:'calm'},T)},ov:(T,u)=>hookTitle(['DADAM AYTDI:','03:33 DA KO‘TARMA!'],u*.5+.35),sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[3,5.2,6],[2.5,4,1],40],[[2.8,5,5],[2.5,4,1],36]],env:WM,draw:(T,u)=>{livingRoom({},T);C(kid,{x:2.5,z:1,yaw:.2,scale:.65,face:'happy',headYaw:.3*sin(T*3)},T)},ov:(T,u)=>bigTxt('ISHONMASDIM 🙄',230,'#ffffff',u,90),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[-2,6.4,8],[4,2.6,-5],46],[[-1.2,6,6.4],[4,2.6,-5],40]],env:PH,shake:.06,draw:(T,u)=>{bedroom({night:1},T);kidBed(T,'shock',1)},ov:(T,u)=>{clockTxt('03:33',230,'#ff5050');bigTxt('📳 JIRING... JIRING...',380,'#ffffff',u,66)},sfx:[[0,'ding'],[.25,'ding'],[.5,'ding'],[.75,'ding']]}],
 [{noSplit:1,cam:[[[-6,7,9],[3,2.5,-4],50],[[-5,6.6,8],[3,2.5,-4],46]],env:PH,draw:(T,u)=>{bedroom({night:1},T);kidBed(T,'scared',1)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,6.4,4],[4,3,-5],46],[[.6,6.2,3],[4,3,-5],42]],env:PH,draw:(T,u)=>{bedroom({night:1},T);kidBed(T,'shock',1)},ov:(T,u)=>phoneUI(T,u,null,'Dadam','03:33'),sfx:[[0,'ding'],[.5,'ding']]}],
 [{noSplit:1,cam:[[[-5,7,8],[3,2,-5],48],[[-4,6.6,7],[3,2,-5],44]],env:NB,draw:(T,u)=>{bedroom({night:1,wall:'#8a9a7a'},T);dadBed(T)},ov:(T,u)=>{zzz(520,640,T);bigTxt('DADAM QO‘SHNI XONADA UXLARDI 💤',230,'#ffe14d',u,56)},sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[0,6.4,4],[4,3,-5],46],[[.6,6.2,3],[4,3,-5],42]],env:PH,draw:(T,u)=>{bedroom({night:1},T);kidBed(T,'scared',1)},ov:(T,u)=>{phoneUI(T,u,['...'],'Dadam','03:34');bigTxt('XABAR KELDI 💬',1050,'#ffffff',u,70)},sfx:[[0,'ding']]}],
 [{noSplit:1,cam:[[[.4,6.2,3.4],[4,3,-5],44],[[1,6,2.4],[4,3,-5],40]],env:RED,shake:.1,draw:(T,u)=>{bedroom({night:1},T);kidBed(T,'shock',1)},ov:(T,u)=>phoneUI(T,.5+u*.5,['Eshikni och.','Men tashqarida qoldim.'],'Dadam','03:34'),flash:(u)=>u<.05?.5:0,sfx:[[0,'ding'],[.3,'stinger']]}],
 [{noSplit:1,cam:[[[-5,7,8],[3,2,-5],48],[[-4.4,6.8,7.4],[3,2,-5],46]],env:(T)=>NB(T,{lamp:'#203050'}),draw:(T,u)=>{bedroom({night:1,wall:'#8a9a7a'},T);dadBed(T)},ov:(T,u)=>{if(u<.35)zzz(520,640,T);bigTxt('XURRAK TO‘XTADI...',230,'#ff2a2a',u,80)},sfx:[[0,'heart'],[.35,'stinger']]}],
 [{noSplit:1,cam:[[[0,5.6,4],[10.7,4.4,3],48],[[-.6,5.4,3.4],[10.7,4.4,3],42]],env:RED,shake:.05,draw:(T,u)=>{bedroom({night:1,door:.8},T);kidBed(T,'shock',1);C(fdad,{x:10.2,z:3,yaw:-PI/2,scale:.9,face:'none'},T)},ov:(T,u)=>bigTxt('“O‘G‘LIM, TELEFONNI KO‘TAR”',230,'#ffffff',u,62),sfx:[[0,'door'],[.3,'drone']]}],
 [{noSplit:1,cam:[[[-2,6,7],[8,4,2],48],[[-1.4,5.8,6],[8,4,2],44]],env:RED,draw:(T,u)=>{bedroom({night:1,door:.8},T);kidBed(T,'scared',1);C(fdad,{x:10.2,z:3,yaw:-PI/2,scale:.9,face:'none'},T)},ov:(T,u)=>tgEnd(T,u),sfx:[[0,'whoosh'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[-6,7,9],[3,2.5,-4],50],[[-5.4,6.8,8.4],[3,2.5,-4],48]],env:PH,draw:(T,u)=>{bedroom({night:1,door:.8},T);kidBed(T,'scared',1)},ov:(T,u)=>askCmt(T,u,'DADANGGA YUBOR!','📤 U NIMA DERDI? 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
