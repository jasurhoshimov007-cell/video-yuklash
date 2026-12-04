// KARAVOT TAGI — onam: kechasi karavot tagiga qarama; ikki ko'z; telefonda pastdan olingan surat
const NB=(T,o={})=>E('night',Object.assign({fog:'#101830',fogD:.016,amb:'#5a6494',sun:'#7a88b8',lamp:'#ffd890',lampPos:[0,8.5,-2]},o));
const DK=(T)=>NB(T,{amb:'#2a3050',sun:'#3a4470',lamp:'#202840'});
const LIT=(T)=>E('warm',{fog:'#e8dcc8',fogD:.01,amb:'#b8b0a0',sun:'#fff4dc',lamp:'#fff0c0',lampPos:[0,9,0]});
const RED=(T)=>E('red',{fog:'#16060a',fogD:.025,amb:'#6a2a32',sun:'#8a3a40',lampPos:[0,8,-4],lamp:noise1(T*8)>-.3?'#c02828':'#401010'});
const BX=4,BZ=-6;
function hiBed(o={}){for(const sx of[-1.8,1.8])for(const sz of[-3.1,3.1])B(BX+sx,0,BZ+sz,.35,1.7,.35,'#4a2e18');B(BX,1.7,BZ,4,.5,7,'#6a4426');B(BX,2.2,BZ,3.8,.5,6.8,'#f2efe8');B(BX,2.7,BZ+.8,3.9,.25,5,'#3d6fb6');B(BX,2.7,BZ-2.6,2.6,.5,1.2,'#ffffff');B(BX,0,BZ-3.5,4,4.6,.3,'#6a4426');
 B(BX,.01,BZ,3.6,.03,6.6,'#05060a');if(o.phone)B(BX-.9,.05,BZ+.8,.9,.08,.5,o.lit?'#9fd0ff':'#111',o.lit?1.6:0);
 if(o.eyes){B(BX+.6,.5,BZ+.3,.12,.26,.4,'#ff2020',2.4);B(BX+.6,.5,BZ+1.3,.12,.26,.4,'#ff2020',2.4)}}
function br(T,o={}){room({W:22,D:22,H:11,wall:'#9fb2d0',wall2:'#8fa2c0',floor:'#7a5a3a'});carpet(-3,2,8,6,'#3a4a8a','#c8a04a');win(-10.7,5.5,-2,PI/2,4,4,o.day?'#bfe6ff':'#1a2850',o.day?.9:.4);shelf(-6,-10.2,0);door(10.7,3,-PI/2,0,'#6b3f26');hiBed(o)}
function lie(T,f){C(KID,{x:BX,y:2.6,z:BZ-1.2,yaw:0,sit:1,scale:.65,face:f||'scared'},T)}
const S=[
 [{noSplit:1,cam:[[[-2,5.4,9],[1,3,-4],50],[[-1.4,5,7],[1.2,3,-4],44]],env:NB,draw:(T,u)=>{br(T);C(ONA,{x:-2,z:-2,yaw:.5,scale:.9,face:'angry',aR:-2.2},T);C(KID,{x:1.4,z:-.6,yaw:-.4,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['ONAM AYTARDI:','KARAVOT TAGIGA QARAMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[-3,7,3],[BX,2.4,BZ+1],48],[[-2,6.4,2],[BX,2,BZ+1],42]],env:DK,draw:(T,u)=>{br(T,{phone:u>.5});lie(T,u>.5?'shock':'calm')},ov:(T,u)=>bigTxt('YARIM TUN. TELEFON TUSHIB KETDI',230,'#ffffff',u,52),sfx:[[.5,'thud']]}],
 [{noSplit:1,cam:[[[-4,4.4,6],[BX-1,1,BZ+2],46],[[-3.4,3.8,5],[BX-1,.8,BZ+2],42]],env:DK,draw:(T,u)=>{br(T,{phone:1});C(KID,{x:BX-2.6,z:BZ+4.4,yaw:PI-.5,scale:.65,face:'calm',lean:lerp(.1,.8,ease(u)),headPitch:.6,aR:-1.2},T)},ov:(T,u)=>bigTxt('PASTGA EGILDIM...',230,'#ffe14d',u,70),sfx:[[0,'slide'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[-6,1.3,BZ+1],[BX,.6,BZ+.6],44],[[-5,1.2,BZ+.9],[BX,.6,BZ+.6],40]],env:DK,draw:(T,u)=>{br(T,{phone:1});C(KID,{x:BX-2.6,z:BZ+4.4,yaw:PI-.5,scale:.65,face:'scared',lean:.8,headPitch:.6},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-5,1.4,BZ+1.6],[BX-.9,.1,BZ+.8],40],[[-4,1.2,BZ+1.4],[BX-.9,.1,BZ+.8],34]],env:DK,draw:(T,u)=>br(T,{phone:1,lit:u>.2}),ov:(T,u)=>bigTxt('EKRAN YONDI...',230,'#ffffff',u,70),sfx:[[.2,'click'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[-5,1.3,BZ+.9],[BX+.6,.5,BZ+.8],40],[[-3.6,1.1,BZ+.8],[BX+.6,.5,BZ+.8],32]],env:RED,shake:.04,draw:(T,u)=>br(T,{phone:1,lit:1,eyes:u>.3}),ov:(T,u)=>bigTxt(u>.3?'IKKITA KO‘Z MENGA QARADI!':'YONIDA ESA...',230,u>.3?'#ff2a2a':'#ffffff',u>.3?(u-.3)*2:u,64),flash:(u)=>Math.abs(u-.32)<.04?.6:0,sfx:[[0,'heart'],[.3,'stinger'],[.4,'hit']]}],
 [{noSplit:1,cam:[[[-4,6,6],[BX,1.4,BZ+1],48],[[-3,5.6,5],[BX,1.2,BZ+1],42]],env:LIT,shake:.03,draw:(T,u)=>{br(T,{phone:1});C(KID,{x:-1,z:-1,yaw:-.4,scale:.65,face:'shock',aL:-2.6,aR:-2.6},T)},ov:(T,u)=>bigTxt('CHIROQ YONDI. HECH KIM YO‘Q',230,'#ffffff',u,58),sfx:[[0,'click'],[.3,'thud']]}],
 [{noSplit:1,cam:[[[0,5,4],[BX-1,3,BZ+3],46],[[.6,4.8,3],[BX-1,3.2,BZ+3],40]],env:(T)=>E('day',{fog:'#cfe4f0',fogD:.008}),draw:(T,u)=>{br(T,{day:1});C(KID,{x:BX-1.2,z:BZ+3.4,yaw:-.6,scale:.65,face:'calm',aR:-1.4,aL:-1.4,headPitch:.4},T);B(BX-1.2,2.6,BZ+4.2,.5,.8,.1,'#111');B(BX-1.2,2.65,BZ+4.26,.42,.7,.02,'#9fd0ff',1.4)},ov:(T,u)=>bigTxt('ERTALAB TELEFONNI OCHDIM',230,'#ffe14d',u,58),sfx:[[0,'whoosh'],[.4,'click']]}],
 [{at:0,cam:[[[0,5,4],[BX-1,3,BZ+3],46],[[.6,4.8,3],[BX-1,3.2,BZ+3],40]],env:(T)=>E('day',{fog:'#cfe4f0',fogD:.008}),draw:(T,u)=>{br(T,{day:1});C(KID,{x:BX-1.2,z:BZ+3.4,yaw:-.6,scale:.65,face:'shock',aR:-1.4,aL:-1.4},T)},ov:(T,u)=>{photoCard(T,u,{emoji:['🛏️','😴'],bg:'#1a2030',y:520});bigTxt('MENING SURATIM...',200,'#ffffff',u,72)},sfx:[[0,'click'],[.2,'heart']]},
  {at:.55,cam:[[[-5,1.3,BZ+.9],[BX+.6,.5,BZ+.8],40],[[-3.6,1.1,BZ+.8],[BX+.6,.5,BZ+.8],32]],env:RED,shake:.05,draw:(T,u)=>br(T,{eyes:1}),ov:(T,u)=>{recFrame(T);bigTxt('PASTDAN OLINGAN!',230,'#ff2a2a',u,80)},flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.15,'hit'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[-6,2.6,BZ+5],[BX,1.4,BZ],46],[[-5.6,2.4,BZ+4.6],[BX,1.4,BZ],42]],env:RED,draw:(T,u)=>{br(T,{eyes:1,phone:1,lit:1});lie(T)},ov:(T,u)=>ctaEnd(T,u,0,'Karavot tagiga qaramoqchi bo‘lsangiz','Qaramasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[-5.6,2.4,BZ+4.6],[BX,1.4,BZ],42],[[-5.4,2.4,BZ+4.4],[BX,1.4,BZ],40]],env:RED,draw:(T,u)=>{br(T,{eyes:1,phone:1,lit:1});lie(T)},ov:(T,u)=>ctaEnd(T,u,1,'Karavot tagiga qaramoqchi bo‘lsangiz','Qaramasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
