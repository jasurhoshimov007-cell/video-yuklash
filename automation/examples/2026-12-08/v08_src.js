// TAJRIBA: DIQQAT (XOTIRA) TESTI — onamning oshxonasi: choynak, non, olma, piyola, qozon; yo'qolgan: olma
const DAY=(T)=>E('warm',{fog:'#f6d9a8',fogD:.006,lampPos:[0,9,2]});
const BIG=1.8;
function items(o={}){const y=2.75;const S=(f,x,z)=>{f(x,y,z)};
 B(-1.8,y,0,.9*BIG,.8*BIG,.9*BIG,'#2f6ad0');B(-1.8,y+.35*BIG,0,.92*BIG,.12*BIG,.92*BIG,'#ffffff');B(-1.8+.6*BIG,y+.4*BIG,0,.5*BIG,.15*BIG,.15*BIG,'#2f6ad0');B(-1.8,y+.8*BIG,0,.3*BIG,.2*BIG,.3*BIG,'#ffffff');
 B(-.2,y,.6,1.4,.25,1.4,'#d99a4a');B(-.2,y+.22,.6,.7,.08,.7,'#b87a32');
 if(!o.noApple){B(.9,y,-.4,.8,.8,.8,'#e02a2a',o.glow?.8:.1);B(.9,y+.8,-.4,.12,.3,.12,'#5a3a1a');B(1.05,y+.95,-.4,.3,.12,.2,'#3aa63a')}
 B(1.9,y,.6,.7,.5,.7,'#ffffff');B(1.9,y+.44,.6,.56,.08,.56,'#2f8fd0',.2);
 B(-.2,y,-1,1.6,1,1.4,'#2a2a2e');B(-.2,y+1,-1,1.8,.15,1.6,'#3a3a40')}
function labels(o={}){[[[-1.8,5.1,0],'CHOYNAK'],[[-.2,3.4,1.2],'NON'],[[.9,4.5,-.4],'OLMA'],[[1.9,3.7,1.1],'PIYOLA'],[[-.2,4.6,-1],'QOZON']].forEach(([p,t])=>{if(t=='OLMA'&&o.noApple)return;projTxt(p,t,34,'#fff',8)})}
function K(T,o={}){kitchen({});items(o);C(ONA,{x:4,z:-3,yaw:-.6,scale:.85,face:o.face||'happy',aR:o.aR||0},T)}
function count3(u,y=330){const n=Math.max(1,3-Math.floor(u*3));const fr=1-(u*3%1);ctx.save();ctx.translate(W2/2,y);ctx.beginPath();ctx.arc(0,0,130,0,7);ctx.fillStyle='rgba(0,0,0,.6)';ctx.fill();ctx.beginPath();ctx.arc(0,0,130,-PI/2,-PI/2+PI*2*fr);ctx.lineWidth=20;ctx.strokeStyle='#ff3b4a';ctx.stroke();txt(String(n),0,6,150,'#fff',12);ctx.restore()}
const CT=[[[0,7.4,7],[0,3,0],42],[[0,7,6],[0,3,0],38]];
const S=[
 [{noSplit:1,cam:[[[3,8,10],[0,3,-1],48],[[2.4,7.4,8.4],[0,3,-1],44]],env:DAY,draw:(T,u)=>{K(T,{aR:-2.2})},ov:(T,u)=>{hookTitle(['DIQQAT TESTI 🧠','NIMA YO‘QOLADI?'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[6,6,8],[2,3.4,-2],46],[[5,5.6,7],[2,3.4,-2],42]],env:DAY,draw:(T,u)=>{K(T,{aR:-2.4})},ov:(T,u)=>bigTxt('HAMMASINI ESLAB QOL!',230,'#ffe14d',u,64),sfx:[[0,'whoosh'],[.4,'ding']]}],
 [{noSplit:1,cam:CT,env:DAY,draw:(T,u)=>{K(T)},ov:(T,u)=>{labels();emo(T,u*1.2,['🫖','🍞','🍎','🍵','🍲'],300,100)},sfx:[[0,'pop'],[.2,'pop'],[.4,'pop'],[.6,'pop'],[.8,'pop']]}],
 [{noSplit:1,cam:CT,env:DAY,draw:(T,u)=>{K(T)},ov:(T,u)=>{labels();countRing(u,300)},sfx:[[0,'tick'],[.2,'tick'],[.4,'tick'],[.6,'tick'],[.8,'tick']]}],
 [{noSplit:1,cam:CT,env:DAY,draw:(T,u)=>{K(T,{noApple:1})},ov:(T,u)=>bigTxt('ENDI YANA QARA! 👀',230,'#ffffff',u,66),flash:(u)=>u<.08?.8:0,sfx:[[0,'whoosh'],[.05,'hit']]}],
 [{noSplit:1,cam:[[[0,7,6],[0,3,0],38],[[0,6.6,5.2],[0,3,0],34]],env:DAY,draw:(T,u)=>{K(T,{noApple:1})},ov:(T,u)=>bigTxt('NIMA YO‘QOLDI? IZOHGA YOZ! 👇',230,'#ffe14d',u,52),sfx:[[0,'ding']]}],
 [{noSplit:1,cam:[[[0,6.6,5.2],[0,3,0],34],[[0,6.4,4.8],[0,3,0],32]],env:DAY,draw:(T,u)=>{K(T,{noApple:1})},ov:(T,u)=>count3(u),sfx:[[0,'tick'],[.33,'tick'],[.66,'tick']]}],
 [{noSplit:1,cam:CT,env:DAY,draw:(T,u)=>{K(T,{glow:1})},ov:(T,u)=>{bigTxt('TO‘G‘RI JAVOB: OLMA! 🍎',230,'#22c55e',u,62)},flash:(u)=>u<.06?.5:0,sfx:[[0,'tada']]}],
 [{noSplit:1,cam:[[[6,6,8],[3,3.6,-2],44],[[5.4,5.8,7],[3,3.6,-2],40]],env:DAY,draw:(T,u)=>{K(T,{face:'laugh',aR:-2.6})},ov:(T,u)=>bigTxt('XOTIRANG ZO‘R! 🔥',230,'#ffe14d',u,66),sfx:[[0,'cheer']]}],
 [{noSplit:1,cam:[[[3,8,10],[0,3,-1],46],[[2.6,7.6,9],[0,3,-1],42]],env:DAY,draw:(T,u)=>{K(T,{aR:-2.4})},ov:(T,u)=>qAsk(T,u,'NATIJANGNI IZOHGA YOZ! 👇','📤 Onangga yubor'),sfx:[[0,'ding'],[.4,'pop']]}],
 [{noSplit:1,cam:[[[2.6,7.6,9],[0,3,-1],42],[[2.4,7.4,8.6],[0,3,-1],40]],env:DAY,draw:(T,u)=>{K(T)},ov:(T,u)=>qEnd(T,u,'HAR KUNI YANGI TEST'),sfx:[[0,'whoosh'],[.3,'pop']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
