// OILAVIY SURAT (2-qism, izohda B 74% -> oilamga ko'rsatdim; faqat buvim tushundi; u odam mening joyimda, A/B)
const PART='2-QISM';
const kid={...LK.kid,shirt:'#d6402a',pants:'#2a2d3a',hair:'#1a120c'};
const dad={...LK.dad},mom={...LK.mom},sis={...LK.girl,shirt:'#7a5ad6',dress:'#6a4ac6'},buvi={...LK.kampir};
const NL=(T,o={})=>E('night',Object.assign({fog:'#141a30',fogD:.018,amb:'#5a608a',sun:'#7a88b8',lamp:'#ffc070',lampPos:[0,8,2]},o));
const WM=(T)=>E('warm',{fog:'#e8cfa8',fogD:.01,amb:'#b09a80',sun:'#ffeccc',lamp:'#ffcf8a',lampPos:[0,8,0]});
const RED=(T)=>E('red',{fog:'#1c070a',fogD:.02,amb:'#8a3a42',sun:'#b04850',lampPos:[0,6,2],lamp:noise1(T*8)>-.3?'#ff4040':'#501010'});
function wallPhoto(T,o={}){B(0,5.2,-11.6,6.4,4.4,.3,'#5a3a22');B(0,5.2,-11.4,5.8,3.8,.1,o.dark?'#3a2a2a':'#d8c098',o.glow?.6:.1);
 for(let i=0;i<4;i++){if(o.swap&&i==2)continue;B(-2.1+i*1.4,4.2,-11.3,.8,1.4,.06,['#3a6ab0','#a52a5a','#d6402a','#e07a2a'][i]);B(-2.1+i*1.4,5.3,-11.3,.6,.6,.06,'#e8b98a')}
 if(o.swap){B(.7,4.2,-11.32,.9,2.2,.05,'#0a0a0a');B(.5,6,-11.28,.5,.12,.04,'#ff2020',1.6)}
 else if(o.stage){B(-.5,5.3,-11.32,.9,2.2,.05,'#0a0a0a');if(o.stage>=3)B(-.7,6.3,-11.28,.5,.12,.04,'#ff2020',1.6)}}
function livR(T,o={}){livingRoom({night:o.night},T);wallPhoto(T,o)}
let o_y=640;
function famPhoto(T,u,st,label,swap){const s=ease(clamp(u*3,0,1));if(s<=0)return;ctx.save();ctx.translate(W2/2,o_y);ctx.rotate(-.03);ctx.scale(.6+.4*s,.6+.4*s);ctx.globalAlpha=s;
 ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=40;ctx.fillStyle='#5a3a22';ctx.fillRect(-300,-240,600,470);ctx.shadowBlur=0;
 const g=ctx.createLinearGradient(0,-210,0,120);g.addColorStop(0,'#9ab8d0');g.addColorStop(1,'#c8b890');ctx.fillStyle=g;ctx.fillRect(-270,-210,540,330);
 const fig=(px,py,sc,eyes)=>{ctx.save();ctx.translate(px,py);ctx.scale(sc,sc);ctx.fillStyle='#050505';ctx.beginPath();ctx.arc(0,-60,42,0,7);ctx.fill();ctx.beginPath();ctx.roundRect(-55,-20,110,170,40);ctx.fill();
  if(eyes){ctx.fillStyle='#ff2020';ctx.shadowColor='#ff2020';ctx.shadowBlur=24;ctx.beginPath();ctx.arc(-14,-64,8,0,7);ctx.arc(14,-64,8,0,7);ctx.fill();ctx.shadowBlur=0}ctx.restore()};
 if(st>0&&!swap)fig(-60,-70,.95,st>=3);
 ctx.font='110px "Noto Color Emoji"';ctx.textAlign='center';ctx.textBaseline='middle';['👨','👩','👦','👧'].forEach((e,i)=>{if(swap&&i==2)return;ctx.fillText(e,-195+i*130,40)});
 if(swap)fig(65,10,.9,1);
 txt(label||'',0,185,40,'#f0e0c0',0);ctx.restore()}
const fp=(st,label,y=640,sw)=>(T,u)=>{o_y=y;famPhoto(T,u,st,label,sw)};
const CM=['B ❤️','BBBBB 🔥','B bo‘lsin!'];
const S=[
 [{noSplit:1,cam:[[[0,5.6,4],[0,5.2,-11.6],44],[[0,5.4,1],[0,5.2,-11.6],38]],env:NL,draw:(T,u)=>livR(T,{night:1,stage:3}),ov:(T,u)=>{hookTitle(['IZOHLARDA 74%','B DEDI!'],u*.5+.35);cmtBubbles(T,u*1.6,CM)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[6,6.6,12],[0,3.6,-2],46],[[5,6.2,10],[0,3.6,-2],42]],env:WM,draw:(T,u)=>{livR(T,{stage:3});C(dad,{x:-1.6,z:-1,yaw:.3,scale:.9,face:'happy'},T);C({...kid,item:'photo'},{x:1.4,z:0,yaw:-.5,scale:.7,face:'scared',aR:-1.2},T)},ov:(T,u)=>bigTxt('“TO‘RTTAMIZ-KU!” 😄',230,'#ffffff',u,76),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[0,6,10],[0,4,-2],48],[[0,5.8,9],[0,4,-2],46]],env:WM,draw:(T,u)=>{livR(T,{stage:3});C(mom,{x:-2.2,z:-1,yaw:.2,scale:.9,face:'happy'},T);C(sis,{x:2.2,z:-.5,yaw:-.2,scale:.65,face:'happy'},T);C({...kid,item:'photo'},{x:0,z:1.5,yaw:PI,scale:.7,face:'scared',aR:-1.2},T)},ov:fp(3,'FAQAT MEN KO‘RAMAN',660),sfx:[[0,'whoosh'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[3,6.8,13],[0,3.6,-2],44],[[2.6,6.6,12],[0,3.6,-2],42]],env:NL,draw:(T,u)=>{livR(T,{night:1,stage:3});C(kid,{x:0,z:0,yaw:PI-.2,scale:.7,face:'scared',headYaw:.3*sin(T*2)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'pop']]}],
 [{noSplit:1,cam:[[[1.5,5.4,6],[-.5,4.6,0],40],[[1.2,5.2,4.5],[-.5,4.8,0],32]],env:WM,shake:.04,draw:(T,u)=>{livR(T,{stage:3});C(buvi,{x:-.5,z:0,yaw:.2,scale:.85,face:u>.4?'shock':'scared'},T)},ov:(T,u)=>bigTxt('BUVIMNING RANGI OQARDI',230,'#ffffff',u,66),sfx:[[0,'whoosh'],[.4,'stinger']]}],
 [{noSplit:1,cam:[[[1.2,5.2,4.5],[-.5,4.8,0],32],[[1,5.1,3.8],[-.5,4.9,0],28]],env:NL,draw:(T,u)=>{livR(T,{night:1,stage:3});C(buvi,{x:-.5,z:0,yaw:.2,scale:.85,face:'scared'},T)},ov:(T,u)=>bigTxt('“SURATNI KIM OLGAN?”',230,'#ffe14d',u,70),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[8,7,12],[0,4,-4],52],[[7,6.6,11],[0,4,-4],48]],env:NL,draw:(T,u)=>{livR(T,{night:1,stage:3});C(dad,{x:-3,z:-2,yaw:.4,scale:.9,face:'scared'},T);C(mom,{x:-.8,z:-2.5,yaw:.2,scale:.9,face:'scared'},T);C(buvi,{x:1.4,z:-2,yaw:-.2,scale:.85,face:'scared'},T);C(kid,{x:3.4,z:-1,yaw:-.4,scale:.7,face:'scared'},T)},ov:(T,u)=>photoCard(T,u,{emoji:['📷'],es:200,bg:'#3a4a5a',label:'KAMERANI KIM USHLAGAN?',lc:'#3a2a1a'}),sfx:[[0,'whoosh'],[.3,'heart']]}],
 [{noSplit:1,cam:[[[0,5.6,6],[0,5.2,-11.6],44],[[0,5.4,2],[0,5.2,-11.6],38]],env:RED,shake:.05,draw:(T,u)=>livR(T,{night:1,stage:4,dark:1,swap:u>.6}),ov:(T,u)=>bigTxt('KECHASI SURAT O‘ZGARDI',230,'#ff2a2a',u,66),flash:(u)=>Math.abs(u-.6)<.04?.5:0,sfx:[[0,'whoosh'],[.6,'stinger']]}],
 [{noSplit:1,cam:[[[0,5.3,-2],[0,5.2,-11.6],38],[[0,5.25,-4],[0,5.2,-11.6],32]],env:RED,shake:.1,draw:(T,u)=>livR(T,{night:1,dark:1,swap:1}),ov:fp(4,'MEN SURATDA YO‘QMAN!',640,1),flash:(u)=>u<.06?.5:0,sfx:[[0,'hit'],[.2,'stinger']]}],
 [{noSplit:1,cam:[[[6,7,14],[0,3,-4],50],[[5.4,6.8,13],[0,3,-4],48]],env:RED,draw:(T,u)=>{livR(T,{night:1,dark:1,swap:1});C(kid,{x:2,z:1,yaw:PI-.3,scale:.7,face:'scared'},T);C(buvi,{x:-2,z:0,yaw:.3,scale:.85,face:'scared'},T)},ov:(T,u)=>abCard(T,u,'BUVIMGA BERAMAN','SURATDAGI ODAMGA GAPIRAMAN'),sfx:[[0,'whoosh'],[.3,'pop'],[.6,'pop']]}],
 [{noSplit:1,cam:[[[-6,7,12],[0,3,-4],48],[[-5.4,6.8,11],[0,3,-4],46]],env:NL,draw:(T,u)=>{livR(T,{night:1,swap:1});C(kid,{x:1,z:0,yaw:-.4,scale:.7,face:'scared'},T)},ov:(T,u)=>askCmt(T,u,'OILANGGA YUBOR!','💬 IZOHDA A YOKI B 👇'),sfx:[[0,'whoosh'],[.3,'pop']]}],
 [{noSplit:1,cam:[[[0,5.6,4],[0,5.2,-11.6],44],[[0,5.4,1],[0,5.2,-11.6],38]],env:RED,draw:(T,u)=>livR(T,{night:1,dark:1,swap:1}),ov:(T,u)=>endSub(T,u,'3-QISM ERTAGA!'),sfx:[[0,'whoosh'],[.4,'pop']]}],
];
boot({horror:1,global:partBadge,subY:.72});build(TIMINGDATA,S,{tail:1.4});
