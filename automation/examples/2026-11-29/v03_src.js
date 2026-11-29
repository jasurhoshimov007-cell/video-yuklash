// ORTIQCHA PIYOLA (2-qism YAKUN, izohda B 67% -> soyadan so'radim: bobom)
const PART='YAKUN';
const kid={...LK.kid,shirt:'#2fa36a',pants:'#2a2d3a',hair:'#1a120c'};
const buvi={...LK.kampir,dress:'#3a5a8a',shirt:'#4a6a9a',hatCol:'#f2f0e8'};
const WM=(T)=>E('warm',{fog:'#e8cfa8',fogD:.01,amb:'#b09a80',sun:'#ffeccc',lamp:'#ffcf8a',lampPos:[0,8,0]});
const NL=(T,o={})=>E('night',Object.assign({fog:'#141a30',fogD:.02,amb:'#56608a',sun:'#7a88b8',lamp:'#ffc070',lampPos:[0,7,0]},o));
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[-6,6,0],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function cups(T,o={}){[-2,-.7,.6].forEach(x=>piyola(x,1.3,.4));if(o.extra!==false){piyola(1.9,1.3,.4);if(o.glow)B(1.9,1.25,.4,.7,.06,.7,'#ffe08a',1.4)}
 teapot(-1,1.3,-.8);non(1,1.3,-.8);if(o.steam)for(let i=0;i<6;i++){const k=(T*.6+i/6)%1;B(1.9+sin(T*3+i)*.2,1.9+k*2.4,.4,.1*(1-k)+.04,.1*(1-k)+.04,.1,'#ffffff',.5*(1-k))}}
function lroom(T,o={}){livingRoom({night:o.night,door:o.door||0},T);cups(T,o);
 if(o.shadow){const k=o.shadow;B(-12.3,3.4,-3,.08,3.2*k,1.3,'#050505');if(k>.6){B(-12.3,6.2,-3,.08,1.3,1.1,'#050505');B(-12.22,6.9,-2.65,.05,.22,.22,'#ff2020',1.8);B(-12.22,6.9,-3.35,.05,.22,.22,'#ff2020',1.8)}}}
function winTxt(T,u,l1,l2){const a=ease(clamp(u*3,0,1));if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(W2/2,300);ctx.beginPath();ctx.roundRect(-300,-150,600,300,20);ctx.fillStyle='rgba(200,215,230,.82)';ctx.fill();ctx.lineWidth=12;ctx.strokeStyle='#5a3a22';ctx.stroke();
 const k=clamp((u-.15)*2.2,0,1);ctx.save();ctx.beginPath();ctx.rect(-280,-140,560*k,280);ctx.clip();ctx.font='italic 900 64px Inter';ctx.textAlign='center';ctx.fillStyle='rgba(60,70,90,.95)';ctx.fillText(l1,0,-20);ctx.fillStyle='#b01010';ctx.fillText(l2,0,70);ctx.restore();ctx.restore()}
const S=[
 [{noSplit:1,cam:[[[0,5.6,4],[-12.7,5.4,-3],46],[[-2,5.5,2.4],[-12.7,5.5,-3],40]],env:RED,draw:(T,u)=>lroom(T,{night:1,glow:1,shadow:1}),ov:(T,u)=>hookTitle(['67% DEDI:','SOYADAN SO‘RA!'],u*.5+.35),sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[4,6,8],[-10,4,-3],48],[[3,5.8,7],[-10,4,-3],44]],env:NL,draw:(T,u)=>{lroom(T,{night:1,glow:1,shadow:1});C(kid,{x:-4,z:1,yaw:-PI/2-.4,scale:.7,face:'scared'},T)},ov:(T,u)=>bigTxt('“KIMSAN?”',230,'#ffffff',u,96),sfx:[[0,'drone']]}],
 [{noSplit:1,cam:[[[-6,5.6,1],[-12.7,5.4,-3],40],[[-7,5.5,.2],[-12.7,5.5,-3],34]],env:RED,shake:.05,draw:(T,u)=>lroom(T,{night:1,glow:1,shadow:1}),ov:(T,u)=>winTxt(T,u,'MEN','BOBONGMAN'),flash:(u)=>u<.05?.3:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[2,6.4,11],[0,3,0],44],[[1.8,6.2,10],[0,3,0],42]],env:NL,draw:(T,u)=>{lroom(T,{night:1,glow:1});C(kid,{x:0,z:0,yaw:0,scale:.7,face:'shock'},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[3,6.6,9],[0,3,-3],46],[[2.6,6.4,8],[0,3,-3],42]],env:WM,draw:(T,u)=>{lroom(T,{night:1});C(buvi,{x:-1,z:-3,yaw:.1,scale:.8,face:'calm',sit:1},T);C(kid,{x:2.6,z:-1,yaw:-.9,scale:.7,face:'scared'},T)},ov:(T,u)=>bigTxt('“QIRQ YIL BO‘LDI...”',230,'#ffe14d',u,80),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[3.4,4,5],[1.9,1.6,.4],42],[[3,3.8,4.2],[1.9,1.7,.4],38]],env:WM,draw:(T,u)=>lroom(T,{night:1,glow:1}),ov:(T,u)=>bigTxt('U UYGA QAYTSIN, DEB...',230,'#ffffff',u,74),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[6,6,12],[0,3,0],50],[[5,5.6,10],[0,3,0],46]],env:WM,draw:(T,u)=>{lroom(T,{night:1,glow:1,steam:u>.5});C({...kid,item:'cup'},{x:lerp(5,2.6,u),z:lerp(3,1.4,u),yaw:PI+.6,scale:.7,face:'calm',aR:-1.2,...walk(T,4,.3)},T)},ov:(T,u)=>bigTxt('🫖 CHOY QUYDIM',230,'#ffe14d',u,84),sfx:[[0,'step'],[.4,'step'],[.7,'click']]}],
 [{noSplit:1,cam:[[[0,5.6,4],[-12.7,5.4,-3],46],[[-2,5.5,2.4],[-12.7,5.5,-3],40]],env:(T)=>E('warm',{fog:'#e8e0d8',fogD:.012,amb:'#c0b8c8',sun:'#ffffff',lamp:'#ffffff',lampPos:[-8,7,-3]}),draw:(T,u)=>lroom(T,{night:1,glow:1,shadow:clamp(1-u*1.3,0,1)}),ov:(T,u)=>bigTxt('...G‘OYIB BO‘LDI',230,'#ffffff',u,80),flash:(u)=>u>.6&&u<.7?.5:0,sfx:[[0,'whoosh'],[.6,'ding']]}],
 [{noSplit:1,cam:[[[0,6,7],[1.2,1.4,0],46],[[.6,4.6,4.5],[1.6,1.4,.3],36]],env:WM,draw:(T,u)=>lroom(T,{}),ov:(T,u)=>photoCard(T,u,{emoji:['✉️'],es:200,bg:'#c8a878',label:'PIYOLA OSTIDA ESKI XAT',lc:'#3a2a1a',sepia:1}),sfx:[[0,'whoosh'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[0,6,7],[1.2,1.4,0],46],[[.4,5,5],[1.6,1.4,.3],40]],env:WM,draw:(T,u)=>lroom(T,{}),ov:(T,u)=>paper(['RAHMAT,','NEVARAM.'],u,-.04,'#2a3a7a'),sfx:[[0,'pop'],[.4,'ding']]}],
 [{noSplit:1,cam:[[[0,7,17],[0,3,1],46],[[0,6.8,16],[0,3,1],44]],env:WM,draw:(T,u)=>{lroom(T,{});C(kid,{x:-1,z:3,yaw:.2,scale:.7,face:'happy'},T);C(buvi,{x:1.6,z:2.4,yaw:-.3,scale:.8,face:'happy'},T)},ov:(T,u)=>askCmt(T,u,'BUVISINI SOG‘INGAN DO‘STINGGA YUBOR!','📤 ULASHING 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,6,7],[1.2,1.4,0],46],[[.4,5,5],[1.6,1.4,.3],40]],env:WM,draw:(T,u)=>lroom(T,{glow:1,steam:1}),ov:(T,u)=>endSub(T,u,'SIZ YIG‘LADINGIZMI?'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
