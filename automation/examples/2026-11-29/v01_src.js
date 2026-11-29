// 7-PALATA (2-qism, B tanlandi -> 8-palata, A/B) — kasalxona koridori
const PART='2-QISM';
const hero={...LK.man,shirt:'#3a6ab0',pants:'#23262e',hair:'#14100c'};
const nurse={...LK.girl,shirt:'#ffffff',dress:'#dfeaf0',hat:'scarf',hatCol:'#ffffff',longhair:'#2a170f'};
const HN=(T,o={})=>E('nightCold',Object.assign({fog:'#0f1a24',fogD:.016,amb:'#5a7088',sun:'#8aa0b8',lamp:'#d8f0ff',lampPos:[0,9,-6]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[-3,7,-12],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
const DZ=-14;
function hosp(T,o={}){corridor({L:60,wall:'#cfd8d4',floor:'#7a8a86',door:'#e8ecea',flick:o.flick},T);
 B(0,0,-40,12,1.4,0.3,'#9aa8a4');for(let z=8;z>-46;z-=3)B(-5.7,1.2,z,.1,.25,2.6,'#5aa0a0');for(let z=8;z>-46;z-=3)B(5.7,1.2,z,.1,.25,2.6,'#5aa0a0');
 B(-5.4,7.4,DZ,.12,1,1.8,o.red?'#ff2020':'#a01010',o.red?1.6:.4);
 if(o.gap){B(-5.5,.1,DZ+1.5,.08,6.3,.12,'#fff2c0',1.4*(.6+.4*noise1(T*5)))}
 B(3.6,0,3,3,3.2,1.6,'#e8e8e8');B(3.6,3.2,3,3.2,.2,1.8,'#a8c8d0');B(4.6,3.4,3,.8,1.2,.8,'#2a3038');B(4.6,4,3.4,.7,.6,.05,o.panel?'#ff3030':'#3a6a8a',o.panel?1.4:.6);
 B(-3.5,0,6,1.4,2.6,3,'#d8d8d8');B(-3.5,2.6,6,1.6,.3,3.2,'#f4f4f4')}
function callPanel(T,u,txtL,LIT=6){const s=ease(clamp(u*4,0,1));if(s<=0)return;ctx.save();ctx.globalAlpha=s;ctx.translate(W2/2,H2*.36+(1-s)*80);
 ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=30;ctx.beginPath();ctx.roundRect(-300,-190,600,380,30);ctx.fillStyle='#10161e';ctx.fill();ctx.shadowBlur=0;ctx.lineWidth=5;ctx.strokeStyle='#3a5a6a';ctx.stroke();
 txt('QO‘NG‘IROQ PANELI',0,-140,32,'#9fd0e0',0);for(let i=0;i<8;i++){const x=-225+(i%4)*150,y=-50+Math.floor(i/4)*100,on=i==LIT&&sin(T*14)>-.2;ctx.beginPath();ctx.roundRect(x-55,y-38,110,76,16);ctx.fillStyle=on?'#ff2a2a':'#1e2a36';ctx.fill();if(on){ctx.shadowColor='#ff2a2a';ctx.shadowBlur=40;ctx.fill();ctx.shadowBlur=0}txt(String(i+1),x,y+2,44,on?'#fff':'#5a7a8a',0)}
 if(txtL){const k=clamp((u-.25)*3,0,1);ctx.globalAlpha=s*k;fitTxt(txtL,0,150,36,560,'#ffe14d',6)}ctx.restore()}
const CM=['B❤️❤️❤️','B yaxshi','B deganlar ❤️'];
const S=[
 [{noSplit:1,cam:[[[0,5.2,8],[-2,4.6,DZ],50],[[-.5,5,0],[-3,5.4,DZ],44]],env:(T)=>HN(T,{lamp:noise1(T*7)>-.2?'#d8f0ff':'#203040'}),draw:(T,u)=>hosp(T,{flick:1,red:1}),ov:(T,u)=>{hookTitle(['IZOHLARDA 72%','B DEDI!'],u*.5+.35);cmtBubbles(T,u*1.6,CM)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{cam:(u,T)=>[[[3,5.6,lerp(-24,-12,u)+14],[0,4,lerp(-24,-6,u)],46]],env:HN,draw:(T,u)=>{hosp(T,{red:1});C(nurse,{x:0,z:lerp(-24,-6,u),yaw:0,scale:.85,face:'scared',...run(T)},T)},ov:(T,u)=>bigTxt('HAMSHIRA YUGURIB KELDI',230,'#ffffff',u,70),sfx:[[0,'step'],[.2,'step'],[.4,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[3,5.6,3],[-1,4,-6],42],[[2.6,5.4,2],[-1,4,-6],38]],env:HN,draw:(T,u)=>{hosp(T,{red:1});C({...nurse,item:'phone'},{x:-1,z:-6,yaw:.4,scale:.85,face:'scared',aR:-1.3},T)},ov:(T,u)=>bigTxt('🔑 KALIT FAQAT MENDA',230,'#ffe14d',u,76),sfx:[[0,'click'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[1.5,5.4,8],[0,3.6,-1],42],[[1.2,5.2,7],[0,3.6,-1],40]],env:HN,draw:(T,u)=>{hosp(T,{red:1});C(hero,{x:0,z:-1,yaw:0,scale:.85,face:'scared',headYaw:.35*sin(T*2)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[2,5.6,DZ+13],[-2.5,3.6,DZ+3],44],[[1.6,5.4,DZ+12],[-3.5,3.7,DZ+2],40]],env:RED,draw:(T,u)=>{hosp(T,{red:1,gap:1});C({...hero,item:'flashlight'},{x:-2.2,z:DZ+3.4,yaw:.5,scale:.85,face:'scared',aR:-1.4},T);C(nurse,{x:-.6,z:DZ+4.6,yaw:.3,scale:.85,face:'scared'},T)},ov:(T,u)=>bigTxt('ICHKARI BO‘M-BO‘SH...',230,'#ffffff',u,74),sfx:[[0,'door'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[3.6,5.6,6],[3.6,3.3,3],40],[[3.6,5,4.8],[3.6,3.3,3],32]],env:RED,draw:(T,u)=>{hosp(T,{red:1,gap:1});B(3.2,3.25,3,.5,.08,.2,'#111');B(4,3.25,3,.5,.08,.2,'#111');B(3.6,3.25,3,.3,.05,.06,'#111')},ov:(T,u)=>photoCard(T,u,{emoji:['👓'],es:200,bg:'#4a5a5a',label:'BOBOMNING KO‘ZOYNAGI',lc:'#3a2a1a'}),sfx:[[0,'whoosh'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[2,5,7],[4.2,4,3],34],[[2.6,4.8,6],[4.4,4,3],28]],env:RED,shake:.08,draw:(T,u)=>hosp(T,{panel:sin(T*14)>-.2,red:1}),ov:(T,u)=>callPanel(T,u,'8-PALATA CHAQIRYAPTI!',7),flash:(u)=>u<.05?.3:0,sfx:[[0,'ding'],[.3,'ding'],[.6,'ding']]}],
 [{noSplit:1,cam:[[[0,5.5,10],[-2,4.6,DZ],50],[[0,5.3,8],[-2,4.6,DZ],46]],env:RED,shake:.12,draw:(T,u)=>hosp(T,{flick:1,red:1,gap:1}),ov:(T,u)=>{bigTxt('8-PALATA = MENING XONAM!',230,'#ff2a2a',u,70);projTxt([-5.3,7.4,DZ],'8',90,'#fff',10)},flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[-3,5,9],[2,3.5,-4],52],[[-2.5,4.7,7.5],[2,3.5,-4],46]],env:RED,shake:.1,draw:(T,u)=>{hosp(T,{flick:1,red:1});C(hero,{x:-1,z:-3,yaw:.3,scale:.85,face:'shock'},T);C(nurse,{x:1.4,z:-3.6,yaw:-.3,scale:.85,face:'shock'},T)},ov:(T,u)=>bigTxt('“HAMSHIRA...” — MENING OVOZIM',230,'#ffe14d',u,62),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[2,5.4,DZ+10],[-5,4,DZ],50],[[1.5,5.2,DZ+9],[-5,4,DZ],48]],env:RED,draw:(T,u)=>{hosp(T,{red:1,gap:1});C({...hero,item:'flashlight'},{x:-2.5,z:DZ+3,yaw:-PI/2-.3,scale:.85,face:'scared',aR:-1.4},T)},ov:(T,u)=>abCard(T,u,'XONAMGA KIRAMAN','HAMSHIRA BILAN QOCHAMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[0,5,6],[0,4,-6],46],[[0,4.8,5],[0,4,-6],42]],env:HN,draw:(T,u)=>{hosp(T,{red:1});C(hero,{x:0,z:-1,yaw:0,scale:.85,face:'scared'},T);C(nurse,{x:2.5,z:-3,yaw:-.3,scale:.85,face:'scared'},T)},ov:(T,u)=>askCmt(T,u,'QO‘RQOQ DO‘STINGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,5.5,10],[-2,4.6,DZ],50],[[0,5.3,8],[-2,4.6,DZ],46]],env:RED,draw:(T,u)=>hosp(T,{flick:1,red:1,gap:1}),ov:(T,u)=>endSub(T,u,'3-QISM ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.1});
