// OILAVIY SURAT (1-qism, A/B) — mehmonxona, devordagi surat, har kuni yaqinlashadigan qora odam
const PART='1-QISM';
const kid={...LK.kid,shirt:'#d6402a',pants:'#2a2d3a',hair:'#1a120c'};
const NL=(T,o={})=>E('night',Object.assign({fog:'#141a30',fogD:.018,amb:'#5a608a',sun:'#7a88b8',lamp:'#ffc070',lampPos:[0,8,2]},o));
const WM=(T)=>E('warm',{fog:'#e8cfa8',fogD:.01,amb:'#b09a80',sun:'#ffeccc',lamp:'#ffcf8a',lampPos:[0,8,0]});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,6,2],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function wallPhoto(T,o={}){B(0,5.2,-11.6,6.4,4.4,.3,'#5a3a22');B(0,5.2,-11.4,5.8,3.8,.1,o.dark?'#3a2a2a':'#d8c098',o.glow?.6:.1);
 for(let i=0;i<4;i++){B(-2.1+i*1.4,4.2,-11.3,.8,1.4,.06,['#3a6ab0','#a52a5a','#d6402a','#e07a2a'][i]);B(-2.1+i*1.4,5.3,-11.3,.6,.6,.06,'#e8b98a')}
 if(o.stage){const s=o.stage;B(lerp(1.8,-1.4,clamp((s-1)/2,0,1)),5.6+(s>2?-.3:.2),-11.32,.9,2.2,.05,'#0a0a0a');if(s>=3)B(lerp(1.8,-1.4,1)-.2,6.3,-11.28,.5,.12,.04,'#ff2020',1.6)}}
function livR(T,o={}){livingRoom({night:o.night},T);wallPhoto(T,o)}
function famPhoto(T,u,st,label){const s=ease(clamp(u*3,0,1));if(s<=0)return;ctx.save();ctx.translate(W2/2,o_y);ctx.rotate(-.03);ctx.scale(.6+.4*s,.6+.4*s);ctx.globalAlpha=s;
 ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=40;ctx.fillStyle='#5a3a22';ctx.fillRect(-300,-240,600,470);ctx.shadowBlur=0;ctx.fillStyle='#d8c8a0';ctx.fillRect(-270,-210,540,330);
 const g=ctx.createLinearGradient(0,-210,0,120);g.addColorStop(0,'#9ab8d0');g.addColorStop(1,'#c8b890');ctx.fillStyle=g;ctx.fillRect(-270,-210,540,330);
 if(st>0){const px=st==1?150:st==2?60:st==3?-60:0,py=st==1?-90:st==2?-70:st>=4?-40:-60,sc=st==1?.6:st==2?.8:st>=4?1.25:1;ctx.save();ctx.translate(px,py);ctx.scale(sc,sc);ctx.fillStyle='#050505';ctx.beginPath();ctx.arc(0,-60,42,0,7);ctx.fill();ctx.beginPath();ctx.roundRect(-55,-20,110,170,40);ctx.fill();
  if(st>=3){ctx.fillStyle='#ff2020';ctx.shadowColor='#ff2020';ctx.shadowBlur=st>=4?30:10;ctx.beginPath();ctx.arc(-14,-64,st>=4?9:6,0,7);ctx.arc(14,-64,st>=4?9:6,0,7);ctx.fill();ctx.shadowBlur=0}
  if(st==3){ctx.strokeStyle='#050505';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-40,10);ctx.lineTo(-120,60);ctx.stroke()}ctx.restore()}
 ctx.font='110px "Noto Color Emoji"';ctx.textAlign='center';ctx.textBaseline='middle';['👨','👩','👦','👧'].forEach((e,i)=>ctx.fillText(e,-195+i*130,40));
 txt(label||'',0,185,40,'#f0e0c0',0);ctx.restore()}
let o_y=640;
const fp=(st,label,y=640)=>(T,u)=>{o_y=y;famPhoto(T,u,st,label)};
const S=[
 [{noSplit:1,cam:[[[0,5.6,4],[0,5.2,-11.6],44],[[0,5.4,1],[0,5.2,-11.6],38]],env:NL,draw:(T,u)=>livR(T,{night:1,stage:2}),ov:(T,u)=>{hookTitle(['4 KISHI EDIK.','BUGUN — 5!'],u*.5+.35);fp(2,'',700)(T,u*2)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{cam:[[[8,7,14],[0,4,-8],50],[[6,6.6,12],[0,4,-8],46]],env:WM,draw:(T,u)=>livR(T,{}),ov:(T,u)=>bigTxt('10 YIL DEVORDA',230,'#ffe14d',u,86),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,5.4,2],[0,5.2,-11.6],40],[[0,5.3,0],[0,5.2,-11.6],36]],env:NL,draw:(T,u)=>livR(T,{night:1,stage:1}),ov:fp(1,'KECHA'),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[3,6.8,13],[0,3.6,-2],44],[[2.6,6.6,12],[0,3.6,-2],42]],env:NL,draw:(T,u)=>{livR(T,{night:1,stage:2});C(kid,{x:0,z:0,yaw:PI-.2,scale:.7,face:'scared',headYaw:.3*sin(T*2)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,5.4,2],[0,5.2,-11.6],40],[[0,5.3,0],[0,5.2,-11.6],36]],env:NL,shake:.04,draw:(T,u)=>livR(T,{night:1,stage:2}),ov:fp(2,'BUGUN: 1 QATOR OLDINDA'),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,5.4,2],[0,5.2,-11.6],40],[[0,5.3,.5],[0,5.2,-11.6],34]],env:RED,shake:.06,draw:(T,u)=>livR(T,{night:1,stage:3}),ov:fp(3,'DADAMNING YELKASIDA QO‘L'),flash:(u)=>u<.05?.4:0,sfx:[[0,'stinger'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[9,6.4,10],[-4,3,-8],50],[[8,6,9],[-4,3,-8],46]],env:NL,draw:(T,u)=>{livR(T,{night:1,stage:3});C({...kid,item:'cup'},{x:lerp(0,-5,u),z:lerp(-8,-9.5,u),yaw:PI+.6,scale:.7,face:'scared',aR:-1.2,...walk(T,4,.3)},T)},ov:(T,u)=>bigTxt('SHKAFGA YASHIRDIM 🔒',230,'#ffffff',u,74),sfx:[[0,'step'],[.3,'step'],[.6,'door']]}],
 [{noSplit:1,cam:[[[6,7,14],[0,4.6,-11],50],[[5,6.6,12],[0,4.8,-11],44]],env:WM,draw:(T,u)=>{livR(T,{stage:3,glow:1});C(kid,{x:3,z:2,yaw:PI-.3,scale:.7,face:'shock'},T)},ov:(T,u)=>bigTxt('ERTALAB... YANA DEVORDA!',230,'#ff2a2a',u,70),flash:(u)=>u<.05?.3:0,sfx:[[0,'stinger']]}],
 [{noSplit:1,cam:[[[0,5.3,-2],[0,5.2,-11.6],38],[[0,5.25,-4],[0,5.2,-11.6],32]],env:RED,shake:.12,draw:(T,u)=>livR(T,{night:1,stage:4,dark:1}),ov:fp(4,'...MENGA QARAB TURARDI'),flash:(u)=>u<.06?.5:0,sfx:[[0,'hit'],[.2,'stinger']]}],
 [{noSplit:1,cam:[[[6,7,14],[0,3,-4],50],[[5.4,6.8,13],[0,3,-4],48]],env:RED,draw:(T,u)=>{livR(T,{night:1,stage:4,dark:1});C(kid,{x:2,z:1,yaw:PI-.3,scale:.7,face:'scared'},T)},ov:(T,u)=>abCard(T,u,'SURATNI YOQIB YUBORAMAN','OILAMGA KO‘RSATAMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[-6,7,12],[0,3,-4],48],[[-5.4,6.8,11],[0,3,-4],46]],env:NL,draw:(T,u)=>{livR(T,{night:1,stage:4});C(kid,{x:1,z:0,yaw:-.4,scale:.7,face:'scared'},T)},ov:(T,u)=>askCmt(T,u,'OILANGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,5.6,4],[0,5.2,-11.6],44],[[0,5.4,1],[0,5.2,-11.6],38]],env:RED,draw:(T,u)=>livR(T,{night:1,stage:4,dark:1}),ov:(T,u)=>endSub(T,u,'2-QISM ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.8});
