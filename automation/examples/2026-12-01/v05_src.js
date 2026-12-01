// ARIQ BO'YI (1-qism, A/B) — qishloq hovlisi, ariq, onamning ovozi, suvdagi aks
const PART='1-QISM';
const kid={...LK.boy,shirt:'#d0602a',pants:'#2a2d3a',hair:'#1a120c'};
const bobo={...LK.guest,coat:'#5a4a2a',belt:'#2a5a3a'};
const shade={...LK.mom,shirt:'#1a1a22',dress:'#121218',hatCol:'#2a2a30',skin:'#9a9890'};
const DY=(T)=>E('day',{});
const NV=(T,o={})=>E('night',Object.assign({fog:'#0c1626',fogD:.018,amb:'#7080a8',sun:'#8a9ac8',lamp:'#c8d8ff',lampPos:[6,10,-4]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[4,7,4],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
const AX=6;
function village(T,o={}){B(0,-.5,0,90,.5,90,o.day?'#7a8a4a':'#2a3424');
 B(AX,-.3,-10,2.4,.4,90,'#3a2a1a');B(AX,-.12,-10,1.8,.2,90,o.day?'#5ab0e0':'#3a70c0',o.day?.2:.9+.2*sin(T*2));
 for(let i=0;i<6;i++)B(AX-.6+hash(i)*1.2,.02,((T*1.5+i*4)%24)-18,.5,.04,.12,'#8ab8ff',.6);
 B(-8,0,-10,14,8,8,'#d8c8a0');B(-8,8,-10,15,.5,9,'#7a4a2a');win(-11,4,-5.9,0,2.4,2.4,o.day?'#bfe6ff':'#ffd27a',o.day?.6:1);door(-5,-5.9,0,0,'#6b3f26');
 tree(AX+4,-4,1.2,o.day?'#3e8a3a':'#1a2e18');tree(AX+5,-16,1.3,o.day?'#3e8a3a':'#1a2e18');tree(AX-3.5,-22,1.1,o.day?'#3e8a3a':'#1a2e18');
 B(-2,0,4,3,1.2,6,'#8a5a32');B(-2,1.2,4,3.4,.2,6.4,'#a8784a');if(!o.day)streetLamp(-16,2,noise1(T*5)>-.4,'#ffd080')}
function refl(T,k){if(k<=0)return;B(AX,-.02,-3,.9*k,.02,.9*k,'#050508');B(AX,-.02,-4.6,1.3*k,.02,2.2*k,'#050508');B(AX,-.01,-6,.4*k,.02,1.4*k,'#050508')}
const S=[
 [{noSplit:1,cam:[[[1.5,6.4,13.5],[1.5,3.6,1],46],[[1.5,6,12],[1.5,3.6,1],42]],env:NV,draw:(T,u)=>{village(T);C(bobo,{x:0,z:1,yaw:.5,scale:.9,face:'angry',aR:-1.6},T);C(kid,{x:3,z:2,yaw:-.8,scale:.65,face:'calm'},T)},ov:(T,u)=>hookTitle(['BOBOM AYTDI:','ARIQDA JAVOB BERMA!'],u*.5+.35),sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:(u,T)=>[[[lerp(14,10,u),7,14],[0,3,-6],50]],env:DY,draw:(T,u)=>{village(T,{day:1});C(kid,{x:lerp(4,0,u),z:4,yaw:-PI/2,scale:.65,face:'happy',...walk(T,3,.25)},T)},ov:(T,u)=>bigTxt('☀️ YOZGI TA’TIL · QISHLOQ',230,'#ffe14d',u,64),sfx:[[0,'whoosh']]}],
 [{noSplit:1,cam:[[[-8,5.6,10],[-4,3,-4],46],[[-7,5.2,8],[-4,3,-4],42]],env:NV,draw:(T,u)=>{village(T);C({...kid,item:'cup'},{x:-4,z:lerp(-4,0,u),yaw:0,scale:.65,face:'calm',...walk(T,3,.25)},T)},ov:(T,u)=>{clockTxt('02:00',230,'#ffffff');bigTxt('SUV ICHGANI CHIQDIM',380,'#ffffff',u,62)},sfx:[[0,'door'],[.4,'step'],[.7,'step']]}],
 [{noSplit:1,cam:[[[-2,6,9],[2,2.6,-2],48],[[-1.4,5.6,8],[2,2.6,-2],44]],env:NV,draw:(T,u)=>{village(T);C(kid,{x:1,z:0,yaw:1.2,scale:.65,face:'calm'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[AX-4,4,4],[AX,0,-8],46],[[AX-3,3.4,2],[AX,0,-8],40]],env:NV,draw:(T,u)=>village(T),ov:(T,u)=>bigTxt('“JASUR... JASUR...”',230,'#ffe14d',u,86),sfx:[[0,'drone'],[.5,'whoosh']]}],
 [{noSplit:1,cam:[[[4.6,5.4,6.4],[2,3.8,1],40],[[4.2,5.2,5.6],[2,4,1],36]],env:NV,draw:(T,u)=>{village(T);C(kid,{x:2,z:1,yaw:.6,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('BU ONAMNING OVOZI EDI 😨',230,'#ffffff',u,66),sfx:[[0,'heart'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[AX-7,6.4,10],[AX-2,2,-4],46],[[AX-6.4,6.2,9],[AX-2,2,-4],44]],env:NV,draw:(T,u)=>{village(T);C(kid,{x:lerp(1,AX-2,u),z:lerp(0,-2,u),yaw:1.2,scale:.65,face:'scared',...walk(T,2,.2)},T)},ov:(T,u)=>bigTxt('“BOLAM, BU YOQQA KEL...”',230,'#ffe14d',u,70),sfx:[[0,'step'],[.4,'step'],[.8,'step']]}],
 [{noSplit:1,cam:[[[AX-2.6,7,1.6],[AX,0,-4.8],48],[[AX-2.2,6.6,.8],[AX,0,-4.8],44]],env:NV,shake:.03,draw:(T,u)=>{village(T);refl(T,clamp(u*2,0,1))},ov:(T,u)=>bigTxt('SUVDA AKS... LEKIN HECH KIM YO‘Q',230,'#ffffff',u,56),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[AX-10,6.6,8],[AX-2.6,3,-1.4],46],[[AX-9.2,6.4,7.2],[AX-2.6,3,-1.4],42]],env:RED,shake:.12,draw:(T,u)=>{village(T);refl(T,1);C(kid,{x:AX-2,z:-2,yaw:1.2,scale:.65,face:'shock',aL:-.8},T);C(shade,{x:AX-3.6,z:-.4,yaw:2.2,scale:.95,face:'none',aR:-1.2},T)},ov:(T,u)=>bigTxt('KIMDIR QO‘LIMNI USHLADI!',230,'#ff2a2a',u,72),flash:(u)=>u<.06?.6:0,sfx:[[0,'stinger'],[.2,'hit']]}],
 [{noSplit:1,cam:[[[AX+6,6.6,8],[AX-2.6,3,-1.5],48],[[AX+5.4,6.4,7.2],[AX-2.6,3,-1.5],46]],env:RED,draw:(T,u)=>{village(T);refl(T,1);C(kid,{x:AX-2,z:-2,yaw:1.2,scale:.65,face:'scared'},T);C(shade,{x:AX-3.6,z:-.4,yaw:2.2,scale:.95,face:'none'},T)},ov:(T,u)=>abCard(T,u,'OVOZGA JAVOB BERAMAN','ORQAMGA QARAYMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[-6,6.6,12],[0,3,-4],50],[[-5.4,6.4,11],[0,3,-4],46]],env:NV,draw:(T,u)=>{village(T);refl(T,1);C(kid,{x:AX-2,z:-2,yaw:1.2,scale:.65,face:'scared'},T)},ov:(T,u)=>askCmt(T,u,'QISHLOQDAGI DO‘STINGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[AX-4,4,4],[AX,0,-8],46],[[AX-3.4,3.6,3],[AX,0,-8],42]],env:RED,draw:(T,u)=>{village(T);refl(T,1)},ov:(T,u)=>endSub(T,u,'2-QISM ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
S.splice(3,1);S.splice(1,1);boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.4});
