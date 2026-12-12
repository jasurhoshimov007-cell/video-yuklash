// MASHINA OYNASI — dadam: qishda tunda mashinada yolg'iz o'tirma; terlagan oynada ichkaridan qo'l izlari; orqada nafas; "KETMA" yozuvi
const NB=(T,o={})=>E('night',Object.assign({fog:'#141c34',fogD:.012,amb:'#6a7aa8',sun:'#98a8d0',lamp:'#ffe0a0',lampPos:[0,8,8]},o));
const RED=(T,o={})=>E('red',Object.assign({fog:'#1a080c',fogD:.012,amb:'#a85058',sun:'#c05058',lampPos:[0,7,2],lamp:noise1(T*8)>-.3?'#c02828':'#401010'},o));
const KIDP={...KID,shirt:'#2f7de1',hat:'cap',hatCol:'#c8382a'};
function fog(x,a){B(x,2.8,0,.06,2.2,8.6,'#c8d4e0',.15)}
function hands(x,n,k){for(let i=0;i<n;i++){const z=-2.6+i*2,y=3+(i%2)*.5;B(x-.06,y,z,.04,.9,.7,k?'#ff3030':'#3a4450',k?1:0);for(let f=0;f<4;f++)B(x-.06,y+.8,z-.27+f*.18,.04,.5,.12,k?'#ff3030':'#3a4450',k?1:0)}}
function car_(T,o={}){snowField();house(-14,-14,'#b8a07a');streetLamp(-6,10,1);
 const m=chain(M.T(0,0,0));cabin(T,{mirror:o.mirror});if((o.fog===undefined?1:o.fog)>.5)fog(2.5,1);
 if(o.hands)hands(2.42,o.hands,o.glow);if(o.ketma)projTxt([2.3,3.8,0],'KETMA',60,'#ff2020',10);
 if(o.exhaust)for(let i=0;i<6;i++){const ph=(T*.6+i/6)%1;B(1.6+ph*.6,.6+ph*2,-6-ph*2,.6+ph,.6+ph,.6+ph,'#c8d0dc',.1)}}
function kid(T,f,o={}){C(KIDP,{x:-1.2,z:1.4,y:2.2,yaw:o.yaw||0,headYaw:o.hy||0,sit:1,scale:.6,face:f,aL:o.aL===undefined?-1.3:o.aL,aR:o.aR===undefined?-1.3:o.aR},T)}
const S=[
 [{noSplit:1,cam:[[[-7,8,5],[1,3,1],46],[[-6.4,7.6,4.4],[1,3,1],42]],env:NB,draw:(T,u)=>{car_(T,{exhaust:1});kid(T,'happy');C(DADA,{x:-4.4,z:-1.6,yaw:-1.4,scale:.85,face:'angry',aR:-2.2},T)},ov:(T,u)=>{hookTitle(['DADAM AYTARDI:','MASHINADA YOLG‘IZ O‘TIRMA!'],u*.5+.35);hookPulse(T);motes(T,'#ffffff',40,.5)},sfx:[[0,'hit'],[.1,'engine']]}],
 [{noSplit:1,cam:[[[-7,8,3],[0,3.2,-1.4],46],[[-6.6,7.6,2.6],[0,3.2,-1.4],42]],env:NB,draw:(T,u)=>{car_(T,{exhaust:1,fog:.3});kid(T,'calm');C(DADA,{x:lerp(-4,-8,u),z:lerp(-2,-8,u),yaw:PI+.6,scale:.85,face:'calm',...walk(T,5,.4)},T)},ov:(T,u)=>{bigTxt('DADAMNI KUTDIM...',230,'#ffffff',u,62);motes(T,'#ffffff',40,.5)},sfx:[[0,'engine'],[.4,'step']]}],
 [{noSplit:1,cam:[[[-3.4,8.4,6],[1.4,3.4,0],46],[[-3,8,5.4],[1.4,3.4,0],42]],env:NB,draw:(T,u)=>{car_(T,{fog:.3+u*.7});kid(T,'calm',{hy:-.8})},ov:(T,u)=>bigTxt('OYNALAR TERLAB KETDI',230,'#ffe14d',u,60),sfx:[[0,'engine'],[.5,'drone']]}],
 [{noSplit:1,cam:[[[-6,9,6],[0,3,0],46],[[-5.4,8.6,5.4],[0,3,0],42]],env:NB,draw:(T,u)=>{car_(T);kid(T,'calm')},ov:(T,u)=>subPill(T,u),sfx:[[0,'heart']]}],
 [{noSplit:1,cam:[[[-2,6,3],[2.4,3.4,-1],46],[[-1.6,5.6,2.4],[2.4,3.4,-1],40]],env:NB,shake:.012,draw:(T,u)=>{car_(T,{hands:u>.3?1:0});kid(T,'shock',{hy:-1})},ov:(T,u)=>bigTxt('OYNADA QO‘L IZI!',230,'#ff2a2a',u,66),sfx:[[0,'drone'],[.3,'stinger']]}],
 [{noSplit:1,cam:[[[-2.4,6.4,3.6],[2.4,3.4,-.6],48],[[-2,6,3],[2.4,3.4,-.6],42]],env:NB,shake:.02,draw:(T,u)=>{car_(T,{hands:1+Math.floor(u*3)});kid(T,'shock',{hy:-1})},ov:(T,u)=>bigTxt('IZLAR ICHKARIDAN EDI!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.5:0,sfx:[[0,'thud'],[.33,'thud'],[.66,'thud']]}],
 [{noSplit:1,cam:[[[-1.2,5.2,4.6],[-.6,3.2,-2.6],46],[[-1.2,5,4.2],[-.6,3.2,-2.6],40]],env:RED,draw:(T,u)=>{car_(T,{hands:3});kid(T,'scared')},ov:(T,u)=>bigTxt('ORQADAN NAFAS...',230,'#ffffff',u,62),sfx:[[0,'drone'],[.4,'heart']]}],
 [{noSplit:1,cam:[[[0,6,3.4],[0,3,-3],44],[[0,5.8,2.8],[0,3,-3],38]],env:RED,shake:.02,draw:(T,u)=>{car_(T,{hands:3,mirror:'#1a1a2a'});kid(T,'shock')},ov:(T,u)=>bigTxt('KO‘ZGUDA HECH KIM YO‘Q!',230,'#ff2a2a',u,60),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{at:0,cam:[[[-7,8,4],[1,3,0],46],[[-6.4,7.6,3.4],[1,3,0],42]],env:NB,draw:(T,u)=>{car_(T,{hands:3});kid(T,'scared');C(DADA,{x:-3.8,z:1.4,yaw:PI/2,scale:.85,face:'shock',aR:-1.6},T)},ov:(T,u)=>bigTxt('DADAM QOTIB QOLDI...',230,'#ffffff',u,60),sfx:[[0,'door'],[.4,'heart']]},
  {at:.45,cam:[[[-2,5.6,1],[2.4,3.6,0],44],[[-1.6,5.2,.8],[2.4,3.6,0],36]],env:RED,shake:.02,draw:(T,u)=>{car_(T,{hands:3,ketma:1})},ov:(T,u)=>bigTxt('OYNADA: "KETMA"!',230,'#ff2a2a',u,64),flash:(u)=>u<.08?.6:0,sfx:[[0,'stinger'],[.1,'hit']]}],
 [{noSplit:1,cam:[[[-2,5.6,1.4],[2.4,3.6,0],44],[[-2,5.6,1.2],[2.4,3.6,0],42]],env:RED,draw:(T,u)=>{car_(T,{hands:3,ketma:1,glow:1})},ov:(T,u)=>ctaEnd(T,u,0,'Mashinada o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'whoosh'],[.25,'pop']]}],
 [{noSplit:1,cam:[[[-2,5.6,1.2],[2.4,3.6,0],42],[[-2,5.6,1.1],[2.4,3.6,0],41]],env:RED,draw:(T,u)=>{car_(T,{hands:3,ketma:1,glow:1})},ov:(T,u)=>ctaEnd(T,u,1,'Mashinada o‘tirmoqchi bo‘lsangiz','O‘tirmasangiz'),sfx:[[0,'pop'],[.5,'click']]}],
];
boot({horror:1,global:wm,subY:.72,fovK:1.5});build(TIMINGDATA,S,{tail:1.5});
