// MAKTAB OSHXONASI — oshpaz opa: kechasi maktab oshxonasiga kirma; qozonda osh; eski formadagi bolalar; "sen ham bizning sinfdasan"; 50 yil oldingi bitiruv surati
const NB=(T,o={})=>E('night',Object.assign({fog:'#0e1630',fogD:.012,amb:'#5a6a98',sun:'#8a9ac8',lamp:'#cfe0ff',lampPos:[0,8,2]},o));
const WARMN=(T)=>E('warm',{fog:'#2a1a10',fogD:.01,amb:'#8a7a60',sun:'#ffd8a0',lamp:'#ffc880',lampPos:[-4,8,-4]});
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[2,8,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const MORN=(T)=>E('warm',{fog:'#f0d8b0',fogD:.008});
const KIDP={...KID,shirt:'#e8e8f0',pants:'#2a2d3a'};const KIDF={...KIDP,item:'flashlight'};
const OSH={...LK.mom,shirt:'#f4f4f4',dress:'#e8e8e8',hatCol:'#ffffff',apron:'#ffffff'};
const OB={skin:'#d8d0c4',shirt:'#2a2a4a',pants:'#22223a',shoes:'#111',hair:'#1a1410'};const OG={skin:'#d8d0c4',shirt:'#4a2818',dress:'#4a2818',apron:'#f4f4f4',shoes:'#111',longhair:'#1a1410',hair:'#1a1410'};
const OBE={...OB,eyeGlow:'#ffe060'},OGE={...OG,eyeGlow:'#ffe060'};const OBC={...OB,item:'cup'};
function canteen(T,o={}){room({W:26,D:24,H:11,wall:'#d8e0d0',wall2:'#c8d0c0',floor:'#7a6a5a'});B(-7,0,-10,6,2.6,2.4,'#8a8a90');B(-7,2.6,-10,3.2,1.8,3.2,'#2a2a2a');
 if(o.osh){B(-7,4.4,-10,2.8,.1,2.8,'#e8a040',.4);for(let i=0;i<4;i++)B(-7+sin(T*2+i)*.6,4.6+((T*.8+i*.45)%1.8),-10,.4,.4,.4,'#f0f0f0',.4)}
 B(2,0,-1,12,2.4,3,'#8a5a32');B(2,0,-3.4,12,1.1,1,'#6a4020');B(2,0,1.4,12,1.1,1,'#6a4020');for(let i=0;i<5;i++)piyola(-2+i*2,2.4,-.6);
 B(8,4,-11.7,4.4,3.2,.1,'#efe6d2');B(8,4.3,-11.62,3.8,2.4,.06,'#8a6a42');for(let i=0;i<5;i++)B(6.6+i*.7,4.5,-11.56,.4,1.2,.04,'#3a2a1a');
 door(12.7,3,-PI/2,o.door||0,'#6b3f26');bulb(2,9.2,-1,o.lit===undefined?1:o.lit);
 if(o.kids){const ev=o.ev;[-2,.6,3.2,5.8].forEach((x,i)=>C(i%2?(ev?OGE:OG):(ev?OBE:OB),{x,z:-3.4,y:1.1,yaw:0,sit:1,scale:.62,face:ev?'evil':'calm',headYaw:o.look?.4:0},T));
  C(o.cup?OBC:(ev?OBE:OB),{x:4,z:1.4,y:1.1,yaw:PI+(o.cup?.6:0),sit:1,scale:.62,face:ev?'evil':(o.cup?'smirk':'calm'),aR:o.cup?-1.4:0},T);C(ev?OGE:OG,{x:-.6,z:1.4,y:1.1,yaw:PI,sit:1,scale:.62,face:ev?'evil':'calm'},T)}}
const CW=[[[6,6.4,12],[0,2.8,-3],50],[[5,6,10.6],[0,2.8,-3],46]];
const S=[
 [{noSplit:1,cam:CW,env:WARMN,draw:(T,u)=>{canteen(T,{osh:1});C(OSH,{x:-.8,z:3.2,yaw:.5,scale:.85,face:'angry',aR:-2.2},T);C(KIDP,{x:3.4,z:5,yaw:-.6,scale:.65,face:'scared'},T)},ov:(T,u)=>{hookTitle(['OSHPAZ OPA AYTDI:','OSHXONAGA KIRMA!'],u*.5+.35);hookPulse(T)},sfx:[[0,'hit'],[.1,'whoosh']]}],
 [{noSplit:1,cam:[[[0,5,12],[0,3,-6],46],[[0,4.6,10],[0,3,-6],42]],env:(T)=>NB(T),draw:(T,u)=>{corridor({flick:0},T);C(KIDP,{x:lerp(1,0,u),z:lerp(4,-1,u),yaw:PI,scale:.65,face:'calm',...walk(T,5,.4)},T)},ov:(T,u)=>bigTxt('DARSDAN KEYIN QOLDIM',230,'#ffffff',u,60),sfx:[[0,'whoosh'],[.3,'step'],[.6,'step']]}],
 [{noSplit:1,cam:[[[2,4.6,6],[0,3.4,-20],46],[[1.6,4.4,4],[0,3.4,-20],40]],env:(T)=>NB(T),shake:.015,draw:(T,u)=>{corridor({flick:1},T);C(KIDP,{x:1,z:1,yaw:PI,headYaw:.3,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('QOZON TAQILLADI!',230,'#ff2a2a',u,64),sfx:[[0,'knock'],[.3,'knock'],[.6,'knock']]}],
 [{noSplit:1,cam:[[[-2,5,12],[10,3,2],46],[[-1,4.6,11],[10,3,2],40]],env:(T)=>NB(T),draw:(T,u)=>{canteen(T,{lit:0,door:.8});C(KIDF,{x:lerp(14,10,u),z:3,yaw:-PI/2,scale:.65,face:'scared',aR:-1.4,...walk(T,5,.4)},T)},ov:(T,u)=>subPill(T,u),sfx:[[0,'door'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[-2,6.4,-1],[-7,4,-10],44],[[-3,6,-3],[-7,4.2,-10],38]],env:WARMN,draw:(T,u)=>{canteen(T,{osh:1})},ov:(T,u)=>bigTxt('QOZONDA OSH QAYNARDI',230,'#ffe14d',u,58),sfx:[[0,'whoosh'],[.4,'drone']]}],
 [{noSplit:1,cam:[[[2,5.6,9],[2,2.6,-2],48],[[2,5.2,7.6],[2,2.6,-2],42]],env:WARMN,draw:(T,u)=>{canteen(T,{osh:1,kids:1})},ov:(T,u)=>bigTxt('BOLALAR JIM O‘TIRARDI',230,'#ffffff',u,58),sfx:[[0,'drone'],[.5,'heart']]}],
 [{noSplit:1,cam:[[[1.6,4.4,4],[1.6,3,-3.4],40],[[1.6,4.2,3],[1.6,3.1,-3.4],34]],env:(T)=>RED(T),shake:.02,draw:(T,u)=>{canteen(T,{kids:1,look:1})},ov:(T,u)=>bigTxt('ESKI MAKTAB FORMASI!',230,'#ff2a2a',u,62),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[8,4.6,6],[4,3,1.4],42],[[7.2,4.4,5],[4,3,1.4],36]],env:(T)=>RED(T),shake:.015,draw:(T,u)=>{canteen(T,{kids:1,cup:1});C(KIDP,{x:6.8,z:3.4,yaw:-2.4,scale:.65,face:'shock'},T)},ov:(T,u)=>bigTxt('“SEN HAM BIZNING SINFDASAN!”',230,'#ff2a2a',u,48),sfx:[[0,'drone'],[.3,'stinger']]}],
 [{at:0,cam:[[[6,5,0],[8,4.4,-11.6],44],[[6.6,4.8,-3],[8,4.4,-11.6],38]],env:MORN,draw:(T,u)=>{canteen(T,{});C(KIDP,{x:6,z:-7,yaw:PI-.3,scale:.65,face:'scared'},T)},ov:(T,u)=>bigTxt('ERTALAB DEVORDA SURAT...',230,'#ffffff',u,58),sfx:[[0,'whoosh'],[.4,'ding']]},
  {at:.4,cam:[[[6.6,4.8,-3],[8,4.4,-11.6],38],[[6.8,4.7,-4],[8,4.4,-11.6],34]],env:MORN,draw:(T,u)=>{canteen(T,{})},ov:(T,u)=>{photoCard(T,u,{y:520,emoji:['🧒','👧','🧒','👧'],es:100,sp:105,sepia:1,label:'BITIRUV — 1975'});bigTxt('50 YIL OLDIN!',230,'#ff2a2a',u,66)},flash:(u)=>u<.08?.5:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[2,5.6,9],[2,2.6,-2],46],[[2,5.4,8.2],[2,2.6,-2],42]],env:(T)=>RED(T),draw:(T,u)=>{canteen(T,{kids:1,ev:1,osh:1})},ov:(T,u)=>ctaEnd(T,u,0,'Oshxonaga kirmoqchi bo‘lsangiz','Kirmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[2,5.4,8.2],[2,2.6,-2],42],[[2,5.4,8.1],[2,2.6,-2],41]],env:(T)=>RED(T),draw:(T,u)=>{canteen(T,{kids:1,ev:1,osh:1})},ov:(T,u)=>ctaEnd(T,u,1,'Oshxonaga kirmoqchi bo‘lsangiz','Kirmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
